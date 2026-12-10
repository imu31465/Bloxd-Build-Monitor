export const id = 322;
export const ids = [322];
export const modules = {
  53225: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => hW,
      e: () => FW,
      i: () => DW,
      k: () => Rr,
      o: () => cW,
      p: () => gr,
      q: () => SW
    });
    var mr = or(53231),
      xr = or(53233),
      Vr = or(53246);
    class Zr {
      constructor(rr, Wr, or, mr) {
        this.state = rr, this.pos = Wr, this.explicit = or, this.view = mr, this.abortListeners = [], this.abortOnDocChange = !1
      }
      tokenBefore(rr) {
        let Wr = (0, Vr.sb)(this.state).resolveInner(this.pos, -1);
        for (; Wr && rr.indexOf(Wr.name) < 0;) Wr = Wr.parent;
        return Wr ? {
          from: Wr.from,
          to: this.pos,
          text: this.state.sliceDoc(Wr.from, this.pos),
          type: Wr.type
        } : null
      }
      matchBefore(rr) {
        let Wr = this.state.doc.lineAt(this.pos),
          or = Math.max(Wr.from, this.pos - 250),
          mr = Wr.text.slice(or - Wr.from, this.pos - Wr.from),
          xr = mr.search(Sr(rr, !1));
        return xr < 0 ? null : {
          from: or + xr,
          to: this.pos,
          text: mr.slice(xr)
        }
      }
      get aborted() {
        return null == this.abortListeners
      }
      addEventListener(rr, Wr, or) {
        "abort" == rr && this.abortListeners && (this.abortListeners.push(Wr), or && or.onDocChange && (this.abortOnDocChange = !0))
      }
    }

    function dr(rr) {
      let Wr = Object.keys(rr).join(""),
        or = /\w/.test(Wr);
      return or && (Wr = Wr.replace(/\w/g, "")), `[${or?"\\w":""}${Wr.replace(/[^\w\s]/g,"\\$&")}]`
    }

    function Rr(rr) {
      let Wr = rr.map((rr => "string" == typeof rr ? {
          label: rr
        } : rr)),
        [or, mr] = Wr.every((rr => /^\w+$/.test(rr.label))) ? [/\w*$/, /\w+$/] : function(rr) {
          let Wr = Object.create(null),
            or = Object.create(null);
          for (let {
              label: xr
            }
            of rr) {
            Wr[xr[0]] = !0;
            for (let rr = 1; rr < xr.length; rr++) or[xr[rr]] = !0
          }
          let mr = dr(Wr) + dr(or) + "*$";
          return [new RegExp("^" + mr), new RegExp(mr)]
        }(Wr);
      return rr => {
        let xr = rr.matchBefore(mr);
        return xr || rr.explicit ? {
          from: xr ? xr.from : rr.pos,
          options: Wr,
          validFor: or
        } : null
      }
    }

    function gr(rr, Wr) {
      return or => {
        for (let Wr = (0, Vr.sb)(or.state).resolveInner(or.pos, -1); Wr; Wr = Wr.parent) {
          if (rr.indexOf(Wr.name) > -1) return null;
          if (Wr.type.isTop) break
        }
        return Wr(or)
      }
    }
    class Xr {
      constructor(rr, Wr, or, mr) {
        this.completion = rr, this.source = Wr, this.match = or, this.score = mr
      }
    }

    function nr(rr) {
      return rr.selection.main.from
    }

    function Sr(rr, Wr) {
      var or;
      let {
        source: mr
      } = rr, xr = Wr && "^" != mr[0], Vr = "$" != mr[mr.length - 1];
      return xr || Vr ? new RegExp(`${xr?"^":""}(?:${mr})${Vr?"$":""}`, null !== (or = rr.flags) && void 0 !== or ? or : rr.ignoreCase ? "i" : "") : rr
    }
    const Er = mr.c.define();

    function Br(rr, Wr, or, xr) {
      let {
        main: Vr
      } = rr.selection, Zr = or - Vr.from, dr = xr - Vr.from;
      return {
        ...rr.changeByRange((Rr => {
          if (Rr != Vr && or != xr && rr.sliceDoc(Rr.from + Zr, Rr.from + dr) != rr.sliceDoc(or, xr)) return {
            range: Rr
          };
          let gr = rr.toText(Wr);
          return {
            changes: {
              from: Rr.from + Zr,
              to: xr == Vr.from ? Rr.to : Rr.from + dr,
              insert: gr
            },
            range: mr.n.cursor(Rr.from + Zr + gr.length)
          }
        })),
        scrollIntoView: !0,
        userEvent: "input.complete"
      }
    }
    const Nr = new WeakMap;

    function Ur(rr) {
      if (!Array.isArray(rr)) return rr;
      let Wr = Nr.get(rr);
      return Wr || Nr.set(rr, Wr = Rr(rr)), Wr
    }
    const zr = mr.H.define(),
      Dr = mr.H.define();
    class pr {
      constructor(rr) {
        this.pattern = rr, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
        for (let Wr = 0; Wr < rr.length;) {
          let or = (0, mr.R)(rr, Wr),
            xr = (0, mr.V)(or);
          this.chars.push(or);
          let Vr = rr.slice(Wr, Wr + xr),
            Zr = Vr.toUpperCase();
          this.folded.push((0, mr.R)(Zr == Vr ? Vr.toLowerCase() : Zr, 0)), Wr += xr
        }
        this.astral = rr.length != this.chars.length
      }
      ret(rr, Wr) {
        return this.score = rr, this.matched = Wr, this
      }
      match(rr) {
        if (0 == this.pattern.length) return this.ret(-100, []);
        if (rr.length < this.pattern.length) return null;
        let {
          chars: Wr,
          folded: or,
          any: xr,
          precise: Vr,
          byWord: Zr
        } = this;
        if (1 == Wr.length) {
          let xr = (0, mr.R)(rr, 0),
            Vr = (0, mr.V)(xr),
            Zr = Vr == rr.length ? 0 : -100;
          if (xr == Wr[0]);
          else {
            if (xr != or[0]) return null;
            Zr += -200
          }
          return this.ret(Zr, [0, Vr])
        }
        let dr = rr.indexOf(this.pattern);
        if (0 == dr) return this.ret(rr.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
        let Rr = Wr.length,
          gr = 0;
        if (dr < 0) {
          for (let Vr = 0, Zr = Math.min(rr.length, 200); Vr < Zr && gr < Rr;) {
            let Zr = (0, mr.R)(rr, Vr);
            Zr != Wr[gr] && Zr != or[gr] || (xr[gr++] = Vr), Vr += (0, mr.V)(Zr)
          }
          if (gr < Rr) return null
        }
        let Xr = 0,
          nr = 0,
          Sr = !1,
          Er = 0,
          Br = -1,
          Nr = -1,
          Ur = /[a-z]/.test(rr),
          zr = !0;
        for (let Dr = 0, pr = Math.min(rr.length, 200), Kr = 0; Dr < pr && nr < Rr;) {
          let xr = (0, mr.R)(rr, Dr);
          dr < 0 && (Xr < Rr && xr == Wr[Xr] && (Vr[Xr++] = Dr), Er < Rr && (xr == Wr[Er] || xr == or[Er] ? (0 == Er && (Br = Dr), Nr = Dr + 1, Er++) : Er = 0));
          let gr, pr = xr < 255 ? xr >= 48 && xr <= 57 || xr >= 97 && xr <= 122 ? 2 : xr >= 65 && xr <= 90 ? 1 : 0 : (gr = (0, mr.cb)(xr)) != gr.toLowerCase() ? 1 : gr != gr.toUpperCase() ? 2 : 0;
          (!Dr || 1 == pr && Ur || 0 == Kr && 0 != pr) && (Wr[nr] == xr || or[nr] == xr && (Sr = !0) ? Zr[nr++] = Dr : Zr.length && (zr = !1)), Kr = pr, Dr += (0, mr.V)(xr)
        }
        return nr == Rr && 0 == Zr[0] && zr ? this.result((Sr ? -200 : 0) - 100, Zr, rr) : Er == Rr && 0 == Br ? this.ret(-200 - rr.length + (Nr == rr.length ? 0 : -100), [0, Nr]) : dr > -1 ? this.ret(-700 - rr.length, [dr, dr + this.pattern.length]) : Er == Rr ? this.ret(-900 - rr.length, [Br, Nr]) : nr == Rr ? this.result((Sr ? -200 : 0) - 100 - 700 + (zr ? 0 : -1100), Zr, rr) : 2 == Wr.length ? null : this.result((xr[0] ? -700 : 0) - 200 - 1100, xr, rr)
      }
      result(rr, Wr, or) {
        let xr = [],
          Vr = 0;
        for (let Zr of Wr) {
          let rr = Zr + (this.astral ? (0, mr.V)((0, mr.R)(or, Zr)) : 1);
          Vr && xr[Vr - 1] == Zr ? xr[Vr - 1] = rr : (xr[Vr++] = Zr, xr[Vr++] = rr)
        }
        return this.ret(rr - or.length, xr)
      }
    }
    class Kr {
      constructor(rr) {
        this.pattern = rr, this.matched = [], this.score = 0, this.folded = rr.toLowerCase()
      }
      match(rr) {
        if (rr.length < this.pattern.length) return null;
        let Wr = rr.slice(0, this.pattern.length),
          or = Wr == this.pattern ? 0 : Wr.toLowerCase() == this.folded ? -200 : null;
        return null == or ? null : (this.matched = [0, Wr.length], this.score = or + (rr.length == this.pattern.length ? 0 : -100), this)
      }
    }
    const Lr = mr.r.define({
      combine: rr => (0, mr.X)(rr, {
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
        positionInfo: Qr,
        filterStrict: !1,
        compareCompletions: (rr, Wr) => (rr.sortText || rr.label).localeCompare(Wr.sortText || Wr.label),
        interactionDelay: 75,
        updateSyncTime: 100
      }, {
        defaultKeymap: (rr, Wr) => rr && Wr,
        closeOnBlur: (rr, Wr) => rr && Wr,
        icons: (rr, Wr) => rr && Wr,
        tooltipClass: (rr, Wr) => or => lr(rr(or), Wr(or)),
        optionClass: (rr, Wr) => or => lr(rr(or), Wr(or)),
        addToOptions: (rr, Wr) => rr.concat(Wr),
        filterStrict: (rr, Wr) => rr || Wr
      })
    });

    function lr(rr, Wr) {
      return rr ? Wr ? rr + " " + Wr : rr : Wr
    }

    function Qr(rr, Wr, or, mr, Vr, Zr) {
      let dr, Rr, gr = rr.textDirection == xr.f.RTL,
        Xr = gr,
        nr = !1,
        Sr = "top",
        Er = Wr.left - Vr.left,
        Br = Vr.right - Wr.right,
        Nr = mr.right - mr.left,
        Ur = mr.bottom - mr.top;
      if (Xr && Er < Math.min(Nr, Br) ? Xr = !1 : !Xr && Br < Math.min(Nr, Er) && (Xr = !0), Nr <= (Xr ? Er : Br)) dr = Math.max(Vr.top, Math.min(or.top, Vr.bottom - Ur)) - Wr.top, Rr = Math.min(400, Xr ? Er : Br);
      else {
        nr = !0, Rr = Math.min(400, (gr ? Wr.right : Vr.right - Wr.left) - 30);
        let rr = Vr.bottom - Wr.bottom;
        rr >= Ur || rr > Wr.top ? dr = or.bottom - Wr.top : (Sr = "bottom", dr = Wr.bottom - or.top)
      }
      return {
        style: `${Sr}: ${dr/((Wr.bottom-Wr.top)/Zr.offsetHeight)}px; max-width: ${Rr/((Wr.right-Wr.left)/Zr.offsetWidth)}px`,
        class: "cm-completionInfo-" + (nr ? gr ? "left-narrow" : "right-narrow" : Xr ? "left" : "right")
      }
    }
    const Fr = mr.H.define();

    function ar(rr, Wr, or) {
      if (rr <= or) return {
        from: 0,
        to: rr
      };
      if (Wr < 0 && (Wr = 0), Wr <= rr >> 1) {
        let rr = Math.floor(Wr / or);
        return {
          from: rr * or,
          to: (rr + 1) * or
        }
      }
      let mr = Math.floor((rr - Wr) / or);
      return {
        from: rr - (mr + 1) * or,
        to: rr - mr * or
      }
    }
    class Cr {
      constructor(rr, Wr, or) {
        this.view = rr, this.stateField = Wr, this.applyCompletion = or, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
          read: () => this.measureInfo(),
          write: rr => this.placeInfo(rr),
          key: this
        }, this.space = null, this.currentClass = "";
        let mr = rr.state.field(Wr),
          {
            options: xr,
            selected: Vr
          } = mr.open,
          Zr = rr.state.facet(Lr);
        this.optionContent = function(rr) {
          let Wr = rr.addToOptions.slice();
          return rr.icons && Wr.push({
            render(rr) {
              let Wr = document.createElement("div");
              return Wr.classList.add("cm-completionIcon"), rr.type && Wr.classList.add(...rr.type.split(/\s+/g).map((rr => "cm-completionIcon-" + rr))), Wr.setAttribute("aria-hidden", "true"), Wr
            },
            position: 20
          }), Wr.push({
            render(rr, Wr, or, mr) {
              let xr = document.createElement("span");
              xr.className = "cm-completionLabel";
              let Vr = rr.displayLabel || rr.label,
                Zr = 0;
              for (let dr = 0; dr < mr.length;) {
                let rr = mr[dr++],
                  Wr = mr[dr++];
                rr > Zr && xr.appendChild(document.createTextNode(Vr.slice(Zr, rr)));
                let or = xr.appendChild(document.createElement("span"));
                or.appendChild(document.createTextNode(Vr.slice(rr, Wr))), or.className = "cm-completionMatchedText", Zr = Wr
              }
              return Zr < Vr.length && xr.appendChild(document.createTextNode(Vr.slice(Zr))), xr
            },
            position: 50
          }, {
            render(rr) {
              if (!rr.detail) return null;
              let Wr = document.createElement("span");
              return Wr.className = "cm-completionDetail", Wr.textContent = rr.detail, Wr
            },
            position: 80
          }), Wr.sort(((rr, Wr) => rr.position - Wr.position)).map((rr => rr.render))
        }(Zr), this.optionClass = Zr.optionClass, this.tooltipClass = Zr.tooltipClass, this.range = ar(xr.length, Vr, Zr.maxRenderedOptions), this.dom = document.createElement("div"), this.dom.className = "cm-tooltip-autocomplete", this.updateTooltipClass(rr.state), this.dom.addEventListener("mousedown", (or => {
          let {
            options: mr
          } = rr.state.field(Wr).open;
          for (let Wr, xr = or.target; xr && xr != this.dom; xr = xr.parentNode)
            if ("LI" == xr.nodeName && (Wr = /-(\d+)$/.exec(xr.id)) && +Wr[1] < mr.length) return this.applyCompletion(rr, mr[+Wr[1]]), void or.preventDefault();
          if (or.target == this.list) {
            let Wr = this.list.classList.contains("cm-completionListIncompleteTop") && or.clientY < this.list.firstChild.getBoundingClientRect().top ? this.range.from - 1 : this.list.classList.contains("cm-completionListIncompleteBottom") && or.clientY > this.list.lastChild.getBoundingClientRect().bottom ? this.range.to : null;
            null != Wr && (rr.dispatch({
              effects: Fr.of(Wr)
            }), or.preventDefault())
          }
        })), this.dom.addEventListener("focusout", (Wr => {
          let or = rr.state.field(this.stateField, !1);
          or && or.tooltip && rr.state.facet(Lr).closeOnBlur && Wr.relatedTarget != rr.contentDOM && rr.dispatch({
            effects: Dr.of(null)
          })
        })), this.showOptions(xr, mr.id)
      }
      mount() {
        this.updateSel()
      }
      showOptions(rr, Wr) {
        this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(rr, Wr, this.range)), this.list.addEventListener("scroll", (() => {
          this.info && this.view.requestMeasure(this.placeInfoReq)
        }))
      }
      update(rr) {
        var Wr;
        let or = rr.state.field(this.stateField),
          mr = rr.startState.field(this.stateField);
        if (this.updateTooltipClass(rr.state), or != mr) {
          let {
            options: xr,
            selected: Vr,
            disabled: Zr
          } = or.open;
          mr.open && mr.open.options == xr || (this.range = ar(xr.length, Vr, rr.state.facet(Lr).maxRenderedOptions), this.showOptions(xr, or.id)), this.updateSel(), Zr != (null === (Wr = mr.open) || void 0 === Wr ? void 0 : Wr.disabled) && this.dom.classList.toggle("cm-tooltip-autocomplete-disabled", !!Zr)
        }
      }
      updateTooltipClass(rr) {
        let Wr = this.tooltipClass(rr);
        if (Wr != this.currentClass) {
          for (let rr of this.currentClass.split(" ")) rr && this.dom.classList.remove(rr);
          for (let rr of Wr.split(" ")) rr && this.dom.classList.add(rr);
          this.currentClass = Wr
        }
      }
      positioned(rr) {
        this.space = rr, this.info && this.view.requestMeasure(this.placeInfoReq)
      }
      updateSel() {
        let rr = this.view.state.field(this.stateField),
          Wr = rr.open;
        (Wr.selected > -1 && Wr.selected < this.range.from || Wr.selected >= this.range.to) && (this.range = ar(Wr.options.length, Wr.selected, this.view.state.facet(Lr).maxRenderedOptions), this.showOptions(Wr.options, rr.id));
        let or = this.updateSelectedOption(Wr.selected);
        if (or) {
          this.destroyInfo();
          let {
            completion: mr
          } = Wr.options[Wr.selected], {
            info: Vr
          } = mr;
          if (!Vr) return;
          let Zr = "string" === typeof Vr ? document.createTextNode(Vr) : Vr(mr);
          if (!Zr) return;
          "then" in Zr ? Zr.then((Wr => {
            Wr && this.view.state.field(this.stateField, !1) == rr && this.addInfoPane(Wr, mr)
          })).catch((rr => (0, xr.cb)(this.view.state, rr, "completion info"))) : (this.addInfoPane(Zr, mr), or.setAttribute("aria-describedby", this.info.id))
        }
      }
      addInfoPane(rr, Wr) {
        this.destroyInfo();
        let or = this.info = document.createElement("div");
        if (or.className = "cm-tooltip cm-completionInfo", or.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != rr.nodeType) or.appendChild(rr), this.infoDestroy = null;
        else {
          let {
            dom: Wr,
            destroy: mr
          } = rr;
          or.appendChild(Wr), this.infoDestroy = mr || null
        }
        this.dom.appendChild(or), this.view.requestMeasure(this.placeInfoReq)
      }
      updateSelectedOption(rr) {
        let Wr = null;
        for (let or = this.list.firstChild, mr = this.range.from; or; or = or.nextSibling, mr++) "LI" == or.nodeName && or.id ? mr == rr ? or.hasAttribute("aria-selected") || (or.setAttribute("aria-selected", "true"), Wr = or) : or.hasAttribute("aria-selected") && (or.removeAttribute("aria-selected"), or.removeAttribute("aria-describedby")) : mr--;
        return Wr && function(rr, Wr) {
          let or = rr.getBoundingClientRect(),
            mr = Wr.getBoundingClientRect(),
            xr = or.height / rr.offsetHeight;
          mr.top < or.top ? rr.scrollTop -= (or.top - mr.top) / xr : mr.bottom > or.bottom && (rr.scrollTop += (mr.bottom - or.bottom) / xr)
        }(this.list, Wr), Wr
      }
      measureInfo() {
        let rr = this.dom.querySelector("[aria-selected]");
        if (!rr || !this.info) return null;
        let Wr = this.dom.getBoundingClientRect(),
          or = this.info.getBoundingClientRect(),
          mr = rr.getBoundingClientRect(),
          xr = this.space;
        if (!xr) {
          let rr = this.dom.ownerDocument.documentElement;
          xr = {
            left: 0,
            top: 0,
            right: rr.clientWidth,
            bottom: rr.clientHeight
          }
        }
        return mr.top > Math.min(xr.bottom, Wr.bottom) - 10 || mr.bottom < Math.max(xr.top, Wr.top) + 10 ? null : this.view.state.facet(Lr).positionInfo(this.view, Wr, mr, or, xr, this.dom)
      }
      placeInfo(rr) {
        this.info && (rr ? (rr.style && (this.info.style.cssText = rr.style), this.info.className = "cm-tooltip cm-completionInfo " + (rr.class || "")) : this.info.style.cssText = "top: -1e6px")
      }
      createListBox(rr, Wr, or) {
        const mr = document.createElement("ul");
        mr.id = Wr, mr.setAttribute("role", "listbox"), mr.setAttribute("aria-expanded", "true"), mr.setAttribute("aria-label", this.view.state.phrase("Completions")), mr.addEventListener("mousedown", (rr => {
          rr.target == mr && rr.preventDefault()
        }));
        let xr = null;
        for (let Vr = or.from; Vr < or.to; Vr++) {
          let {
            completion: Zr,
            match: dr
          } = rr[Vr], {
            section: Rr
          } = Zr;
          if (Rr) {
            let rr = "string" == typeof Rr ? Rr : Rr.name;
            if (rr != xr && (Vr > or.from || 0 == or.from))
              if (xr = rr, "string" != typeof Rr && Rr.header) mr.appendChild(Rr.header(Rr));
              else {
                mr.appendChild(document.createElement("completion-section")).textContent = rr
              }
          }
          const gr = mr.appendChild(document.createElement("li"));
          gr.id = Wr + "-" + Vr, gr.setAttribute("role", "option");
          let Xr = this.optionClass(Zr);
          Xr && (gr.className = Xr);
          for (let rr of this.optionContent) {
            let Wr = rr(Zr, this.view.state, this.view, dr);
            Wr && gr.appendChild(Wr)
          }
        }
        return or.from && mr.classList.add("cm-completionListIncompleteTop"), or.to < rr.length && mr.classList.add("cm-completionListIncompleteBottom"), mr
      }
      destroyInfo() {
        this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
      }
      destroy() {
        this.destroyInfo()
      }
    }

    function Ar(rr, Wr) {
      return or => new Cr(or, rr, Wr)
    }

    function fr(rr) {
      return 100 * (rr.boost || 0) + (rr.apply ? 10 : 0) + (rr.info ? 5 : 0) + (rr.type ? 1 : 0)
    }
    class wr {
      constructor(rr, Wr, or, mr, xr, Vr) {
        this.options = rr, this.attrs = Wr, this.tooltip = or, this.timestamp = mr, this.selected = xr, this.disabled = Vr
      }
      setSelected(rr, Wr) {
        return rr == this.selected || rr >= this.options.length ? this : new wr(this.options, cr(Wr, rr), this.tooltip, this.timestamp, rr, this.disabled)
      }
      static build(rr, Wr, or, mr, xr, Vr) {
        if (mr && !Vr && rr.some((rr => rr.isPending))) return mr.setDisabled();
        let Zr = function(rr, Wr) {
          let or = [],
            mr = null,
            xr = null,
            Vr = rr => {
              or.push(rr);
              let {
                section: Wr
              } = rr.completion;
              if (Wr) {
                mr || (mr = []);
                let rr = "string" == typeof Wr ? Wr : Wr.name;
                mr.some((Wr => Wr.name == rr)) || mr.push("string" == typeof Wr ? {
                  name: rr
                } : Wr)
              }
            },
            Zr = Wr.facet(Lr);
          for (let nr of rr)
            if (nr.hasResult()) {
              let rr = nr.result.getMatch;
              if (!1 === nr.result.filter)
                for (let Wr of nr.result.options) Vr(new Xr(Wr, nr.source, rr ? rr(Wr) : [], 1e9 - or.length));
              else {
                let or, mr = Wr.sliceDoc(nr.from, nr.to),
                  dr = Zr.filterStrict ? new Kr(mr) : new pr(mr);
                for (let Wr of nr.result.options)
                  if (or = dr.match(Wr.label)) {
                    let mr = Wr.displayLabel ? rr ? rr(Wr, or.matched) : [] : or.matched,
                      Zr = or.score + (Wr.boost || 0);
                    if (Vr(new Xr(Wr, nr.source, mr, Zr)), "object" == typeof Wr.section && "dynamic" === Wr.section.rank) {
                      let {
                        name: rr
                      } = Wr.section;
                      xr || (xr = Object.create(null)), xr[rr] = Math.max(Zr, xr[rr] || -1e9)
                    }
                  }
              }
            } if (mr) {
            let rr = Object.create(null),
              Wr = 0,
              Vr = (rr, Wr) => ("dynamic" === rr.rank && "dynamic" === Wr.rank ? xr[Wr.name] - xr[rr.name] : 0) || ("number" == typeof rr.rank ? rr.rank : 1e9) - ("number" == typeof Wr.rank ? Wr.rank : 1e9) || (rr.name < Wr.name ? -1 : 1);
            for (let or of mr.sort(Vr)) Wr -= 1e5, rr[or.name] = Wr;
            for (let mr of or) {
              let {
                section: Wr
              } = mr.completion;
              Wr && (mr.score += rr["string" == typeof Wr ? Wr : Wr.name])
            }
          }
          let dr = [],
            Rr = null,
            gr = Zr.compareCompletions;
          for (let Xr of or.sort(((rr, Wr) => Wr.score - rr.score || gr(rr.completion, Wr.completion)))) {
            let rr = Xr.completion;
            !Rr || Rr.label != rr.label || Rr.detail != rr.detail || null != Rr.type && null != rr.type && Rr.type != rr.type || Rr.apply != rr.apply || Rr.boost != rr.boost ? dr.push(Xr) : fr(Xr.completion) > fr(Rr) && (dr[dr.length - 1] = Xr), Rr = Xr.completion
          }
          return dr
        }(rr, Wr);
        if (!Zr.length) return mr && rr.some((rr => rr.isPending)) ? mr.setDisabled() : null;
        let dr = Wr.facet(Lr).selectOnOpen ? 0 : -1;
        if (mr && mr.selected != dr && -1 != mr.selected) {
          let rr = mr.options[mr.selected].completion;
          for (let Wr = 0; Wr < Zr.length; Wr++)
            if (Zr[Wr].completion == rr) {
              dr = Wr;
              break
            }
        }
        return new wr(Zr, cr(or, dr), {
          pos: rr.reduce(((rr, Wr) => Wr.hasResult() ? Math.min(rr, Wr.from) : rr), 1e8),
          create: Jr,
          above: xr.aboveCursor
        }, mr ? mr.timestamp : Date.now(), dr, !1)
      }
      map(rr) {
        return new wr(this.options, this.attrs, {
          ...this.tooltip,
          pos: rr.mapPos(this.tooltip.pos)
        }, this.timestamp, this.selected, this.disabled)
      }
      setDisabled() {
        return new wr(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
      }
    }
    class Or {
      constructor(rr, Wr, or) {
        this.active = rr, this.id = Wr, this.open = or
      }
      static start() {
        return new Or(br, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
      }
      update(rr) {
        let {
          state: Wr
        } = rr, or = Wr.facet(Lr), mr = (or.override || Wr.languageDataAt("autocomplete", nr(Wr)).map(Ur)).map((Wr => (this.active.find((rr => rr.source == Wr)) || new tr(Wr, this.active.some((rr => 0 != rr.state)) ? 1 : 0)).update(rr, or)));
        mr.length == this.active.length && mr.every(((rr, Wr) => rr == this.active[Wr])) && (mr = this.active);
        let xr = this.open,
          Vr = rr.effects.some((rr => rr.is(Ir)));
        xr && rr.docChanged && (xr = xr.map(rr.changes)), rr.selection || mr.some((Wr => Wr.hasResult() && rr.changes.touchesRange(Wr.from, Wr.to))) || ! function(rr, Wr) {
          if (rr == Wr) return !0;
          for (let or = 0, mr = 0;;) {
            for (; or < rr.length && !rr[or].hasResult();) or++;
            for (; mr < Wr.length && !Wr[mr].hasResult();) mr++;
            let xr = or == rr.length,
              Vr = mr == Wr.length;
            if (xr || Vr) return xr == Vr;
            if (rr[or++].result != Wr[mr++].result) return !1
          }
        }(mr, this.active) || Vr ? xr = wr.build(mr, Wr, this.id, xr, or, Vr) : xr && xr.disabled && !mr.some((rr => rr.isPending)) && (xr = null), !xr && mr.every((rr => !rr.isPending)) && mr.some((rr => rr.hasResult())) && (mr = mr.map((rr => rr.hasResult() ? new tr(rr.source, 0) : rr)));
        for (let Zr of rr.effects) Zr.is(Fr) && (xr = xr && xr.setSelected(Zr.value, this.id));
        return mr == this.active && xr == this.open ? this : new Or(mr, this.id, xr)
      }
      get tooltip() {
        return this.open ? this.open.tooltip : null
      }
      get attrs() {
        return this.open ? this.open.attrs : this.active.length ? kr : hr
      }
    }
    const kr = {
        "aria-autocomplete": "list"
      },
      hr = {};

    function cr(rr, Wr) {
      let or = {
        "aria-autocomplete": "list",
        "aria-haspopup": "listbox",
        "aria-controls": rr
      };
      return Wr > -1 && (or["aria-activedescendant"] = rr + "-" + Wr), or
    }
    const br = [];

    function Gr(rr, Wr) {
      if (rr.isUserEvent("input.complete")) {
        let or = rr.annotation(Er);
        if (or && Wr.activateOnCompletion(or)) return 12
      }
      let or = rr.isUserEvent("input.type");
      return or && Wr.activateOnTyping ? 5 : or ? 1 : rr.isUserEvent("delete.backward") ? 2 : rr.selection ? 8 : rr.docChanged ? 16 : 0
    }
    class tr {
      constructor(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.source = rr, this.state = Wr, this.explicit = or
      }
      hasResult() {
        return !1
      }
      get isPending() {
        return 1 == this.state
      }
      update(rr, Wr) {
        let or = Gr(rr, Wr),
          mr = this;
        (8 & or || 16 & or && this.touches(rr)) && (mr = new tr(mr.source, 0)), 4 & or && 0 == mr.state && (mr = new tr(this.source, 1)), mr = mr.updateFor(rr, or);
        for (let xr of rr.effects)
          if (xr.is(zr)) mr = new tr(mr.source, 1, xr.value);
          else if (xr.is(Dr)) mr = new tr(mr.source, 0);
        else if (xr.is(Ir))
          for (let rr of xr.value) rr.source == mr.source && (mr = rr);
        return mr
      }
      updateFor(rr, Wr) {
        return this.map(rr.changes)
      }
      map(rr) {
        return this
      }
      touches(rr) {
        return rr.changes.touchesRange(nr(rr.state))
      }
    }
    class er extends tr {
      constructor(rr, Wr, or, mr, xr, Vr) {
        super(rr, 3, Wr), this.limit = or, this.result = mr, this.from = xr, this.to = Vr
      }
      hasResult() {
        return !0
      }
      updateFor(rr, Wr) {
        var or;
        if (!(3 & Wr)) return this.map(rr.changes);
        let mr = this.result;
        mr.map && !rr.changes.empty && (mr = mr.map(mr, rr.changes));
        let xr = rr.changes.mapPos(this.from),
          Vr = rr.changes.mapPos(this.to, 1),
          dr = nr(rr.state);
        if (dr > Vr || !mr || 2 & Wr && (nr(rr.startState) == this.from || dr < this.limit)) return new tr(this.source, 4 & Wr ? 1 : 0);
        let Rr = rr.changes.mapPos(this.limit);
        return function(rr, Wr, or, mr) {
          if (!rr) return !1;
          let xr = Wr.sliceDoc(or, mr);
          return "function" == typeof rr ? rr(xr, or, mr, Wr) : Sr(rr, !0).test(xr)
        }(mr.validFor, rr.state, xr, Vr) ? new er(this.source, this.explicit, Rr, mr, xr, Vr) : mr.update && (mr = mr.update(mr, xr, Vr, new Zr(rr.state, dr, !1))) ? new er(this.source, this.explicit, Rr, mr, mr.from, null !== (or = mr.to) && void 0 !== or ? or : nr(rr.state)) : new tr(this.source, 1, this.explicit)
      }
      map(rr) {
        if (rr.empty) return this;
        return (this.result.map ? this.result.map(this.result, rr) : this.result) ? new er(this.source, this.explicit, rr.mapPos(this.limit), this.result, rr.mapPos(this.from), rr.mapPos(this.to, 1)) : new tr(this.source, 0)
      }
      touches(rr) {
        return rr.changes.touchesRange(this.from, this.to)
      }
    }
    const Ir = mr.H.define({
        map: (rr, Wr) => rr.map((rr => rr.map(Wr)))
      }),
      vr = mr.I.define({
        create: () => Or.start(),
        update: (rr, Wr) => rr.update(Wr),
        provide: rr => [xr.ub.from(rr, (rr => rr.tooltip)), xr.i.contentAttributes.from(rr, (rr => rr.attrs))]
      });

    function Mr(rr, Wr) {
      const or = Wr.completion.apply || Wr.completion.label;
      let mr = rr.state.field(vr).active.find((rr => rr.source == Wr.source));
      return mr instanceof er && ("string" == typeof or ? rr.dispatch({
        ...Br(rr.state, or, mr.from, mr.to),
        annotations: Er.of(Wr.completion)
      }) : or(rr, Wr.completion, mr.from, mr.to), !0)
    }
    const Jr = Ar(vr, Mr);

    function qr(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
      return or => {
        let mr = or.state.field(vr, !1);
        if (!mr || !mr.open || mr.open.disabled || Date.now() - mr.open.timestamp < or.state.facet(Lr).interactionDelay) return !1;
        let Vr, Zr = 1;
        "page" == Wr && (Vr = (0, xr.H)(or, mr.open.tooltip)) && (Zr = Math.max(2, Math.floor(Vr.dom.offsetHeight / Vr.dom.querySelector("li").offsetHeight) - 1));
        let {
          length: dr
        } = mr.open.options, Rr = mr.open.selected > -1 ? mr.open.selected + Zr * (rr ? 1 : -1) : rr ? 0 : dr - 1;
        return Rr < 0 ? Rr = "page" == Wr ? 0 : dr - 1 : Rr >= dr && (Rr = "page" == Wr ? dr - 1 : 0), or.dispatch({
          effects: Fr.of(Rr)
        }), !0
      }
    }
    const Hr = rr => !!rr.state.field(vr, !1) && (rr.dispatch({
      effects: zr.of(!0)
    }), !0);
    class ur {
      constructor(rr, Wr) {
        this.active = rr, this.context = Wr, this.time = Date.now(), this.updates = [], this.done = void 0
      }
    }
    const Tr = xr.o.fromClass(class {
        constructor(rr) {
          this.view = rr, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
          for (let Wr of rr.state.field(vr).active) Wr.isPending && this.startQuery(Wr)
        }
        update(rr) {
          let Wr = rr.state.field(vr),
            or = rr.state.facet(Lr);
          if (!rr.selectionSet && !rr.docChanged && rr.startState.field(vr) == Wr) return;
          let mr = rr.transactions.some((rr => {
            let Wr = Gr(rr, or);
            return 8 & Wr || (rr.selection || rr.docChanged) && !(3 & Wr)
          }));
          for (let dr = 0; dr < this.running.length; dr++) {
            let Wr = this.running[dr];
            if (mr || Wr.context.abortOnDocChange && rr.docChanged || Wr.updates.length + rr.transactions.length > 50 && Date.now() - Wr.time > 1e3) {
              for (let rr of Wr.context.abortListeners) try {
                rr()
              } catch (Zr) {
                (0, xr.cb)(this.view.state, Zr)
              }
              Wr.context.abortListeners = null, this.running.splice(dr--, 1)
            } else Wr.updates.push(...rr.transactions)
          }
          this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), rr.transactions.some((rr => rr.effects.some((rr => rr.is(zr))))) && (this.pendingStart = !0);
          let Vr = this.pendingStart ? 50 : or.activateOnTypingDelay;
          if (this.debounceUpdate = Wr.active.some((rr => rr.isPending && !this.running.some((Wr => Wr.active.source == rr.source)))) ? setTimeout((() => this.startUpdate()), Vr) : -1, 0 != this.composing)
            for (let xr of rr.transactions) xr.isUserEvent("input.type") ? this.composing = 2 : 2 == this.composing && xr.selection && (this.composing = 3)
        }
        startUpdate() {
          this.debounceUpdate = -1, this.pendingStart = !1;
          let {
            state: rr
          } = this.view, Wr = rr.field(vr);
          for (let or of Wr.active) or.isPending && !this.running.some((rr => rr.active.source == or.source)) && this.startQuery(or);
          this.running.length && Wr.open && Wr.open.disabled && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(Lr).updateSyncTime))
        }
        startQuery(rr) {
          let {
            state: Wr
          } = this.view, or = nr(Wr), mr = new Zr(Wr, or, rr.explicit, this.view), Vr = new ur(rr, mr);
          this.running.push(Vr), Promise.resolve(rr.source(mr)).then((rr => {
            Vr.context.aborted || (Vr.done = rr || null, this.scheduleAccept())
          }), (rr => {
            this.view.dispatch({
              effects: Dr.of(null)
            }), (0, xr.cb)(this.view.state, rr)
          }))
        }
        scheduleAccept() {
          this.running.every((rr => void 0 !== rr.done)) ? this.accept() : this.debounceAccept < 0 && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(Lr).updateSyncTime))
        }
        accept() {
          var rr;
          this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
          let Wr = [],
            or = this.view.state.facet(Lr),
            mr = this.view.state.field(vr);
          for (let xr = 0; xr < this.running.length; xr++) {
            let Vr = this.running[xr];
            if (void 0 === Vr.done) continue;
            if (this.running.splice(xr--, 1), Vr.done) {
              let mr = nr(Vr.updates.length ? Vr.updates[0].startState : this.view.state),
                xr = Math.min(mr, Vr.done.from + (Vr.active.explicit ? 0 : 1)),
                Zr = new er(Vr.active.source, Vr.active.explicit, xr, Vr.done, Vr.done.from, null !== (rr = Vr.done.to) && void 0 !== rr ? rr : mr);
              for (let rr of Vr.updates) Zr = Zr.update(rr, or);
              if (Zr.hasResult()) {
                Wr.push(Zr);
                continue
              }
            }
            let Zr = mr.active.find((rr => rr.source == Vr.active.source));
            if (Zr && Zr.isPending)
              if (null == Vr.done) {
                let rr = new tr(Vr.active.source, 0);
                for (let Wr of Vr.updates) rr = rr.update(Wr, or);
                rr.isPending || Wr.push(rr)
              } else this.startQuery(Zr)
          }(Wr.length || mr.open && mr.open.disabled) && this.view.dispatch({
            effects: Ir.of(Wr)
          })
        }
      }, {
        eventHandlers: {
          blur(rr) {
            let Wr = this.view.state.field(vr, !1);
            if (Wr && Wr.tooltip && this.view.state.facet(Lr).closeOnBlur) {
              let or = Wr.open && (0, xr.H)(this.view, Wr.open.tooltip);
              or && or.dom.contains(rr.relatedTarget) || setTimeout((() => this.view.dispatch({
                effects: Dr.of(null)
              })), 10)
            }
          },
          compositionstart() {
            this.composing = 1
          },
          compositionend() {
            3 == this.composing && setTimeout((() => this.view.dispatch({
              effects: zr.of(!1)
            })), 20), this.composing = 0
          }
        }
      }),
      Yr = "object" == typeof navigator && /Win/.test(navigator.platform),
      sr = mr.y.highest(xr.i.domEventHandlers({
        keydown(rr, Wr) {
          let or = Wr.state.field(vr, !1);
          if (!or || !or.open || or.open.disabled || or.open.selected < 0 || rr.key.length > 1 || rr.ctrlKey && (!Yr || !rr.altKey) || rr.metaKey) return !1;
          let mr = or.open.options[or.open.selected],
            xr = or.active.find((rr => rr.source == mr.source)),
            Vr = mr.completion.commitCharacters || xr.result.commitCharacters;
          return Vr && Vr.indexOf(rr.key) > -1 && Mr(Wr, mr), !1
        }
      })),
      yr = xr.i.baseTheme({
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
    class ir {
      constructor(rr, Wr, or, mr) {
        this.field = rr, this.line = Wr, this.from = or, this.to = mr
      }
    }
    class Pr {
      constructor(rr, Wr, or) {
        this.field = rr, this.from = Wr, this.to = or
      }
      map(rr) {
        let Wr = rr.mapPos(this.from, -1, mr.v.TrackDel),
          or = rr.mapPos(this.to, 1, mr.v.TrackDel);
        return null == Wr || null == or ? null : new Pr(this.field, Wr, or)
      }
    }
    class jr {
      constructor(rr, Wr) {
        this.lines = rr, this.fieldPositions = Wr
      }
      instantiate(rr, Wr) {
        let or = [],
          mr = [Wr],
          xr = rr.doc.lineAt(Wr),
          Zr = /^\s*/.exec(xr.text)[0];
        for (let Rr of this.lines) {
          if (or.length) {
            let or = Zr,
              xr = /^\t*/.exec(Rr)[0].length;
            for (let Wr = 0; Wr < xr; Wr++) or += rr.facet(Vr.hb);
            mr.push(Wr + or.length - xr), Rr = or + Rr.slice(xr)
          }
          or.push(Rr), Wr += Rr.length + 1
        }
        let dr = this.fieldPositions.map((rr => new Pr(rr.field, mr[rr.line] + rr.from, mr[rr.line] + rr.to)));
        return {
          text: or,
          zS: dr
        }
      }
      static parse(rr) {
        let Wr, or = [],
          mr = [],
          xr = [];
        for (let Vr of rr.split(/\r\n?|\n/)) {
          for (; Wr = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(Vr);) {
            let rr = Wr[1] ? +Wr[1] : null,
              Zr = Wr[2] || Wr[3] || "",
              dr = -1,
              Rr = Zr.replace(/\\[{}]/g, (rr => rr[1]));
            for (let Wr = 0; Wr < or.length; Wr++)(null != rr ? or[Wr].seq == rr : Rr && or[Wr].name == Rr) && (dr = Wr);
            if (dr < 0) {
              let Wr = 0;
              for (; Wr < or.length && (null == rr || null != or[Wr].seq && or[Wr].seq < rr);) Wr++;
              or.splice(Wr, 0, {
                seq: rr,
                name: Rr
              }), dr = Wr;
              for (let rr of xr) rr.field >= dr && rr.field++
            }
            for (let or of xr)
              if (or.line == mr.length && or.from > Wr.index) {
                let rr = Wr[2] ? 3 + (Wr[1] || "").length : 2;
                or.from -= rr, or.to -= rr
              } xr.push(new ir(dr, mr.length, Wr.index, Wr.index + Rr.length)), Vr = Vr.slice(0, Wr.index) + Zr + Vr.slice(Wr.index + Wr[0].length)
          }
          Vr = Vr.replace(/\\([{}])/g, ((rr, Wr, or) => {
            for (let Vr of xr) Vr.line == mr.length && Vr.from > or && (Vr.from--, Vr.to--);
            return Wr
          })), mr.push(Vr)
        }
        return new jr(mr, xr)
      }
    }
    let rW = xr.d.widget({
        widget: new class extends xr.s {
          toDOM() {
            let rr = document.createElement("span");
            return rr.className = "cm-snippetFieldPosition", rr
          }
          ignoreEvent() {
            return !1
          }
        }
      }),
      WW = xr.d.mark({
        class: "cm-snippetField"
      });
    class oW {
      constructor(rr, Wr) {
        this.zS = rr, this.active = Wr, this.deco = xr.d.set(rr.map((rr => (rr.from == rr.to ? rW : WW).range(rr.from, rr.to))), !0)
      }
      map(rr) {
        let Wr = [];
        for (let or of this.zS) {
          let mr = or.map(rr);
          if (!mr) return null;
          Wr.push(mr)
        }
        return new oW(Wr, this.active)
      }
      selectionInsideField(rr) {
        return rr.zS.every((rr => this.zS.some((Wr => Wr.field == this.active && Wr.from <= rr.from && Wr.to >= rr.to))))
      }
    }
    const mW = mr.H.define({
        map: (rr, Wr) => rr && rr.map(Wr)
      }),
      xW = mr.H.define(),
      VW = mr.I.define({
        create: () => null,
        update(rr, Wr) {
          for (let or of Wr.effects) {
            if (or.is(mW)) return or.value;
            if (or.is(xW) && rr) return new oW(rr.zS, or.value)
          }
          return rr && Wr.docChanged && (rr = rr.map(Wr.changes)), rr && Wr.selection && !rr.selectionInsideField(Wr.selection) && (rr = null), rr
        },
        provide: rr => xr.i.nm.from(rr, (rr => rr ? rr.deco : xr.d.none))
      });

    function ZW(rr, Wr) {
      return mr.n.create(rr.filter((rr => rr.field == Wr)).map((rr => mr.n.range(rr.from, rr.to))))
    }

    function dW(rr) {
      let Wr = jr.parse(rr);
      return (rr, or, xr, Vr) => {
        let {
          text: Zr,
          zS: dr
        } = Wr.instantiate(rr.state, xr), {
          main: Rr
        } = rr.state.selection, gr = {
          changes: {
            from: xr,
            to: Vr == Rr.from ? Rr.to : Vr,
            insert: mr.M.of(Zr)
          },
          scrollIntoView: !0,
          annotations: or ? [Er.of(or), mr.P.userEvent.of("input.complete")] : void 0
        };
        if (dr.length && (gr.selection = ZW(dr, 0)), dr.some((rr => rr.field > 0))) {
          let Wr = new oW(dr, 0),
            or = gr.effects = [mW.of(Wr)];
          void 0 === rr.state.field(VW, !1) && or.push(mr.H.appendConfig.of([VW, nW, EW, yr]))
        }
        rr.dispatch(rr.state.update(gr))
      }
    }

    function RW(rr) {
      return Wr => {
        let {
          state: or,
          dispatch: mr
        } = Wr, xr = or.field(VW, !1);
        if (!xr || rr < 0 && 0 == xr.active) return !1;
        let Vr = xr.active + rr,
          Zr = rr > 0 && !xr.zS.some((Wr => Wr.field == Vr + rr));
        return mr(or.update({
          selection: ZW(xr.zS, Vr),
          effects: mW.of(Zr ? null : new oW(xr.zS, Vr)),
          scrollIntoView: !0
        })), !0
      }
    }
    const gW = [{
        key: "Tab",
        run: RW(1),
        shift: RW(-1)
      }, {
        key: "Escape",
        run: rr => {
          let {
            state: Wr,
            dispatch: or
          } = rr;
          return !!Wr.field(VW, !1) && (or(Wr.update({
            effects: mW.of(null)
          })), !0)
        }
      }],
      XW = mr.r.define({
        combine: rr => rr.length ? rr[0] : gW
      }),
      nW = mr.y.highest(xr.ab.compute([XW], (rr => rr.facet(XW))));

    function SW(rr, Wr) {
      return {
        ...Wr,
        apply: dW(rr)
      }
    }
    const EW = xr.i.domEventHandlers({
      mousedown(rr, Wr) {
        let or, mr = Wr.state.field(VW, !1);
        if (!mr || null == (or = Wr.posAtCoords({
            x: rr.clientX,
            y: rr.clientY
          }))) return !1;
        let xr = mr.zS.find((rr => rr.from <= or && rr.to >= or));
        return !(!xr || xr.field == mr.active) && (Wr.dispatch({
          selection: ZW(mr.zS, xr.field),
          effects: mW.of(mr.zS.some((rr => rr.field > xr.field)) ? new oW(mr.zS, xr.field) : null),
          scrollIntoView: !0
        }), !0)
      }
    });
    const BW = {
        brackets: ["(", "[", "{", "'", '"'],
        before: ")]}:;>",
        stringPrefixes: []
      },
      NW = mr.H.define({
        map(rr, Wr) {
          let or = Wr.mapPos(rr, -1, mr.v.TrackAfter);
          return null == or ? void 0 : or
        }
      }),
      UW = new class extends mr.F {};
    UW.startSide = 1, UW.endSide = -1;
    const zW = mr.I.define({
      create: () => mr.E.empty,
      update(rr, Wr) {
        if (rr = rr.map(Wr.changes), Wr.selection) {
          let or = Wr.state.doc.lineAt(Wr.selection.main.head);
          rr = rr.update({
            filter: rr => rr >= or.from && rr <= or.to
          })
        }
        for (let or of Wr.effects) or.is(NW) && (rr = rr.update({
          add: [UW.range(or.value, or.value + 1)]
        }));
        return rr
      }
    });

    function DW() {
      return [QW, zW]
    }
    const pW = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";

    function KW(rr) {
      for (let Wr = 0; Wr < 16; Wr += 2)
        if (pW.charCodeAt(Wr) == rr) return pW.charAt(Wr + 1);
      return (0, mr.cb)(rr < 128 ? rr : rr + 1)
    }

    function LW(rr, Wr) {
      return rr.languageDataAt("closeBrackets", Wr)[0] || BW
    }
    const lW = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      QW = xr.i.inputHandler.of(((rr, Wr, or, xr) => {
        if ((lW ? rr.composing : rr.compositionStarted) || rr.state.readOnly) return !1;
        let Vr = rr.state.selection.main;
        if (xr.length > 2 || 2 == xr.length && 1 == (0, mr.V)((0, mr.R)(xr, 0)) || Wr != Vr.from || or != Vr.to) return !1;
        let Zr = function(rr, Wr) {
          let or = LW(rr, rr.selection.main.head),
            xr = or.brackets || BW.brackets;
          for (let Vr of xr) {
            let Zr = KW((0, mr.R)(Vr, 0));
            if (Wr == Vr) return Zr == Vr ? wW(rr, Vr, xr.indexOf(Vr + Vr + Vr) > -1, or) : AW(rr, Vr, Zr, or.before || BW.before);
            if (Wr == Zr && aW(rr, rr.selection.main.from)) return fW(rr, Vr, Zr)
          }
          return null
        }(rr.state, xr);
        return !!Zr && (rr.dispatch(Zr), !0)
      })),
      FW = [{
        key: "Backspace",
        run: rr => {
          let {
            state: Wr,
            dispatch: or
          } = rr;
          if (Wr.readOnly) return !1;
          let xr = LW(Wr, Wr.selection.main.head).brackets || BW.brackets,
            Vr = null,
            Zr = Wr.changeByRange((rr => {
              if (rr.empty) {
                let or = function(rr, Wr) {
                  let or = rr.sliceString(Wr - 2, Wr);
                  return (0, mr.V)((0, mr.R)(or, 0)) == or.length ? or : or.slice(1)
                }(Wr.doc, rr.head);
                for (let Vr of xr)
                  if (Vr == or && CW(Wr.doc, rr.head) == KW((0, mr.R)(Vr, 0))) return {
                    changes: {
                      from: rr.head - Vr.length,
                      to: rr.head + Vr.length
                    },
                    range: mr.n.cursor(rr.head - Vr.length)
                  }
              }
              return {
                range: Vr = rr
              }
            }));
          return Vr || or(Wr.update(Zr, {
            scrollIntoView: !0,
            userEvent: "delete.backward"
          })), !Vr
        }
      }];

    function aW(rr, Wr) {
      let or = !1;
      return rr.field(zW).between(0, rr.doc.length, (rr => {
        rr == Wr && (or = !0)
      })), or
    }

    function CW(rr, Wr) {
      let or = rr.sliceString(Wr, Wr + 2);
      return or.slice(0, (0, mr.V)((0, mr.R)(or, 0)))
    }

    function AW(rr, Wr, or, xr) {
      let Vr = null,
        Zr = rr.changeByRange((Zr => {
          if (!Zr.empty) return {
            changes: [{
              insert: Wr,
              from: Zr.from
            }, {
              insert: or,
              from: Zr.to
            }],
            effects: NW.of(Zr.to + Wr.length),
            range: mr.n.range(Zr.anchor + Wr.length, Zr.head + Wr.length)
          };
          let dr = CW(rr.doc, Zr.head);
          return !dr || /\s/.test(dr) || xr.indexOf(dr) > -1 ? {
            changes: {
              insert: Wr + or,
              from: Zr.head
            },
            effects: NW.of(Zr.head + Wr.length),
            range: mr.n.cursor(Zr.head + Wr.length)
          } : {
            range: Vr = Zr
          }
        }));
      return Vr ? null : rr.update(Zr, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function fW(rr, Wr, or) {
      let xr = null,
        Vr = rr.changeByRange((Wr => Wr.empty && CW(rr.doc, Wr.head) == or ? {
          changes: {
            from: Wr.head,
            to: Wr.head + or.length,
            insert: or
          },
          range: mr.n.cursor(Wr.head + or.length)
        } : xr = {
          range: Wr
        }));
      return xr ? null : rr.update(Vr, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function wW(rr, Wr, or, xr) {
      let Zr = xr.stringPrefixes || BW.stringPrefixes,
        dr = null,
        Rr = rr.changeByRange((xr => {
          if (!xr.empty) return {
            changes: [{
              insert: Wr,
              from: xr.from
            }, {
              insert: Wr,
              from: xr.to
            }],
            effects: NW.of(xr.to + Wr.length),
            range: mr.n.range(xr.anchor + Wr.length, xr.head + Wr.length)
          };
          let Rr, gr = xr.head,
            Xr = CW(rr.doc, gr);
          if (Xr == Wr) {
            if (OW(rr, gr)) return {
              changes: {
                insert: Wr + Wr,
                from: gr
              },
              effects: NW.of(gr + Wr.length),
              range: mr.n.cursor(gr + Wr.length)
            };
            if (aW(rr, gr)) {
              let xr = or && rr.sliceDoc(gr, gr + 3 * Wr.length) == Wr + Wr + Wr ? Wr + Wr + Wr : Wr;
              return {
                changes: {
                  from: gr,
                  to: gr + xr.length,
                  insert: xr
                },
                range: mr.n.cursor(gr + xr.length)
              }
            }
          } else {
            if (or && rr.sliceDoc(gr - 2 * Wr.length, gr) == Wr + Wr && (Rr = kW(rr, gr - 2 * Wr.length, Zr)) > -1 && OW(rr, Rr)) return {
              changes: {
                insert: Wr + Wr + Wr + Wr,
                from: gr
              },
              effects: NW.of(gr + Wr.length),
              range: mr.n.cursor(gr + Wr.length)
            };
            if (rr.charCategorizer(gr)(Xr) != mr.j.Word && kW(rr, gr, Zr) > -1 && ! function(rr, Wr, or, mr) {
                let xr = (0, Vr.sb)(rr).resolveInner(Wr, -1),
                  Zr = mr.reduce(((rr, Wr) => Math.max(rr, Wr.length)), 0);
                for (let Vr = 0; Vr < 5; Vr++) {
                  let Vr = rr.sliceDoc(xr.from, Math.min(xr.to, xr.from + or.length + Zr)),
                    dr = Vr.indexOf(or);
                  if (!dr || dr > -1 && mr.indexOf(Vr.slice(0, dr)) > -1) {
                    let Wr = xr.firstChild;
                    for (; Wr && Wr.from == xr.from && Wr.to - Wr.from > or.length + dr;) {
                      if (rr.sliceDoc(Wr.to - or.length, Wr.to) == or) return !1;
                      Wr = Wr.firstChild
                    }
                    return !0
                  }
                  let Rr = xr.to == Wr && xr.parent;
                  if (!Rr) break;
                  xr = Rr
                }
                return !1
              }(rr, gr, Wr, Zr)) return {
              changes: {
                insert: Wr + Wr,
                from: gr
              },
              effects: NW.of(gr + Wr.length),
              range: mr.n.cursor(gr + Wr.length)
            }
          }
          return {
            range: dr = xr
          }
        }));
      return dr ? null : rr.update(Rr, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function OW(rr, Wr) {
      let or = (0, Vr.sb)(rr).resolveInner(Wr + 1);
      return or.parent && or.from == Wr
    }

    function kW(rr, Wr, or) {
      let xr = rr.charCategorizer(Wr);
      if (xr(rr.sliceDoc(Wr - 1, Wr)) != mr.j.Word) return Wr;
      for (let Vr of or) {
        let or = Wr - Vr.length;
        if (rr.sliceDoc(or, Wr) == Vr && xr(rr.sliceDoc(or - 1, or)) != mr.j.Word) return or
      }
      return -1
    }

    function hW() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [sr, vr, Lr.of(rr), Tr, bW, yr]
    }
    const cW = [{
        key: "Ctrl-Space",
        run: Hr
      }, {
        mac: "Alt-`",
        run: Hr
      }, {
        mac: "Alt-i",
        run: Hr
      }, {
        key: "Escape",
        run: rr => {
          let Wr = rr.state.field(vr, !1);
          return !(!Wr || !Wr.active.some((rr => 0 != rr.state))) && (rr.dispatch({
            effects: Dr.of(null)
          }), !0)
        }
      }, {
        key: "ArrowDown",
        run: qr(!0)
      }, {
        key: "ArrowUp",
        run: qr(!1)
      }, {
        key: "PageDown",
        run: qr(!0, "page")
      }, {
        key: "PageUp",
        run: qr(!1, "page")
      }, {
        key: "Enter",
        run: rr => {
          let Wr = rr.state.field(vr, !1);
          return !(rr.state.readOnly || !Wr || !Wr.open || Wr.open.selected < 0 || Wr.open.disabled || Date.now() - Wr.open.timestamp < rr.state.facet(Lr).interactionDelay) && Mr(rr, Wr.open.options[Wr.open.selected])
        }
      }],
      bW = mr.y.highest(xr.ab.computeN([Lr], (rr => rr.facet(Lr).defaultKeymap ? [cW] : [])))
  },
  53375: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => gr,
      h: () => Sr,
      i: () => Xr,
      k: () => nr
    });
    var mr = or(53231);
    class xr {
      constructor(rr, Wr, or, mr) {
        this.origin = rr, this.changes = Wr, this.effects = or, this.clientID = mr
      }
    }
    class Vr {
      constructor(rr, Wr) {
        this.version = rr, this.unconfirmed = Wr
      }
    }
    const Zr = mr.r.define({
        combine(rr) {
          let Wr = (0, mr.X)(rr, {
            startVersion: 0,
            clientID: null,
            sharedEffects: () => []
          }, {
            generatedID: rr => rr
          });
          return null == Wr.clientID && (Wr.clientID = rr.length && rr[0].generatedID || ""), Wr
        }
      }),
      dr = mr.c.define(),
      Rr = mr.I.define({
        create: rr => new Vr(rr.facet(Zr).startVersion, []),
        update(rr, Wr) {
          let or = Wr.annotation(dr);
          if (or) return or;
          let {
            sharedEffects: mr,
            clientID: Rr
          } = Wr.startState.facet(Zr), gr = mr(Wr);
          return gr.length || !Wr.changes.empty ? new Vr(rr.version, rr.unconfirmed.concat(new xr(Wr, Wr.changes, gr, Rr))) : rr
        }
      });

    function gr() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Rr, Zr.of(Object.assign({
        generatedID: Math.floor(1e9 * Math.random()).toString(36)
      }, rr))]
    }

    function Xr(rr, Wr) {
      let {
        version: or,
        unconfirmed: gr
      } = rr.field(Rr), {
        clientID: Xr
      } = rr.facet(Zr);
      or += Wr.length;
      let nr = [],
        Sr = null,
        Er = 0;
      for (let xr of Wr) {
        let rr = Er < gr.length ? gr[Er] : null;
        rr && rr.clientID == xr.clientID ? (Sr && (Sr = Sr.map(rr.changes, !0)), nr = mr.H.mapEffects(nr, xr.changes), Er++) : (nr = mr.H.mapEffects(nr, xr.changes), xr.effects && (nr = nr.concat(xr.effects)), Sr = Sr ? Sr.compose(xr.changes) : xr.changes)
      }
      if (Er && (gr = gr.slice(Er)), gr.length && (Sr && (gr = gr.map((rr => {
          let Wr = rr.changes.map(Sr);
          return Sr = Sr.map(rr.changes, !0), new xr(rr.origin, Wr, mr.H.mapEffects(rr.effects, Sr), Xr)
        }))), nr.length)) {
        let rr = gr.reduce(((rr, Wr) => rr.compose(Wr.changes)), mr.ChangeSet.empty(gr[0].changes.length));
        nr = mr.H.mapEffects(nr, rr)
      }
      return Sr ? rr.update({
        changes: Sr,
        effects: nr,
        annotations: [mr.P.addToHistory.of(!1), mr.P.remote.of(!0), dr.of(new Vr(or, gr))],
        filter: !1
      }) : rr.update({
        annotations: [dr.of(new Vr(or, gr))]
      })
    }

    function nr(rr) {
      return rr.field(Rr).unconfirmed
    }

    function Sr(rr) {
      return rr.field(Rr).version
    }
  },
  53265: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => NW
    });
    var mr = or(53252);
    class xr {
      constructor(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr) {
        let gr = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          Xr = arguments.length > 10 ? arguments[10] : void 0;
        this.p = rr, this.stack = Wr, this.state = or, this.reducePos = mr, this.pos = xr, this.score = Vr, this.buffer = Zr, this.bufferBase = dr, this.curContext = Rr, this.lookAhead = gr, this.parent = Xr
      }
      toString() {
        return `[${this.stack.filter(((rr,Wr)=>Wr%3==0)).concat(this.state)}]@${this.pos}${this.score?"!"+this.score:""}`
      }
      static start(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          mr = rr.parser.context;
        return new xr(rr, [], Wr, or, or, 0, [], 0, mr ? new Vr(mr, mr.start) : null, 0, null)
      }
      get context() {
        return this.curContext ? this.curContext.context : null
      }
      pushState(rr, Wr) {
        this.stack.push(this.state, Wr, this.bufferBase + this.buffer.length), this.state = rr
      }
      reduce(rr) {
        var Wr;
        let or = rr >> 19,
          mr = 65535 & rr,
          {
            parser: xr
          } = this.p,
          Vr = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos),
          Zr = xr.dynamicPrecedence(mr);
        if (Zr && (this.score += Zr), 0 == or) return this.pushState(xr.getGoto(this.state, mr, !0), this.reducePos), mr < xr.minRepeatTerm && this.storeNode(mr, this.reducePos, this.reducePos, Vr ? 8 : 4, !0), void this.reduceContext(mr, this.reducePos);
        let dr = this.stack.length - 3 * (or - 1) - (262144 & rr ? 6 : 0),
          Rr = dr ? this.stack[dr - 2] : this.p.zS[0].from,
          gr = this.reducePos - Rr;
        gr >= 2e3 && !(null === (Wr = this.p.parser.nodeSet.types[mr]) || void 0 === Wr ? void 0 : Wr.isAnonymous) && (Rr == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = gr) : this.p.lastBigReductionSize < gr && (this.p.bigReductionCount = 1, this.p.lastBigReductionStart = Rr, this.p.lastBigReductionSize = gr));
        let Xr = dr ? this.stack[dr - 1] : 0,
          nr = this.bufferBase + this.buffer.length - Xr;
        if (mr < xr.minRepeatTerm || 131072 & rr) {
          let rr = xr.stateFlag(this.state, 1) ? this.pos : this.reducePos;
          this.storeNode(mr, Rr, rr, nr + 4, !0)
        }
        if (262144 & rr) this.state = this.stack[dr];
        else {
          let rr = this.stack[dr - 3];
          this.state = xr.getGoto(rr, mr, !0)
        }
        for (; this.stack.length > dr;) this.stack.pop();
        this.reduceContext(mr, Rr)
      }
      storeNode(rr, Wr, or) {
        let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
          xr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (0 == rr && (!this.stack.length || this.stack[this.stack.length - 1] < this.buffer.length + this.bufferBase)) {
          let rr = this,
            mr = this.buffer.length;
          if (0 == mr && rr.parent && (mr = rr.bufferBase - rr.parent.bufferBase, rr = rr.parent), mr > 0 && 0 == rr.buffer[mr - 4] && rr.buffer[mr - 1] > -1) {
            if (Wr == or) return;
            if (rr.buffer[mr - 2] >= Wr) return void(rr.buffer[mr - 2] = or)
          }
        }
        if (xr && this.pos != or) {
          let xr = this.buffer.length;
          if (xr > 0 && (0 != this.buffer[xr - 4] || this.buffer[xr - 1] < 0)) {
            let rr = !1;
            for (let Wr = xr; Wr > 0 && this.buffer[Wr - 2] > or; Wr -= 4)
              if (this.buffer[Wr - 1] >= 0) {
                rr = !0;
                break
              } if (rr)
              for (; xr > 0 && this.buffer[xr - 2] > or;) this.buffer[xr] = this.buffer[xr - 4], this.buffer[xr + 1] = this.buffer[xr - 3], this.buffer[xr + 2] = this.buffer[xr - 2], this.buffer[xr + 3] = this.buffer[xr - 1], xr -= 4, mr > 4 && (mr -= 4)
          }
          this.buffer[xr] = rr, this.buffer[xr + 1] = Wr, this.buffer[xr + 2] = or, this.buffer[xr + 3] = mr
        } else this.buffer.push(rr, Wr, or, mr)
      }
      shift(rr, Wr, or, mr) {
        if (131072 & rr) this.pushState(65535 & rr, this.pos);
        else if (0 == (262144 & rr)) {
          let xr = rr,
            {
              parser: Vr
            } = this.p;
          this.pos = mr;
          let Zr = Vr.stateFlag(xr, 1);
          !Zr && (mr > or || Wr <= Vr.maxNode) && (this.reducePos = mr), this.pushState(xr, Zr ? or : Math.min(or, this.reducePos)), this.shiftContext(Wr, or), Wr <= Vr.maxNode && this.buffer.push(Wr, or, mr, 4)
        } else this.pos = mr, this.shiftContext(Wr, or), Wr <= this.p.parser.maxNode && this.buffer.push(Wr, or, mr, 4)
      }
      apply(rr, Wr, or, mr) {
        65536 & rr ? this.reduce(rr) : this.shift(rr, Wr, or, mr)
      }
      useNode(rr, Wr) {
        let or = this.p.reused.length - 1;
        (or < 0 || this.p.reused[or] != rr) && (this.p.reused.push(rr), or++);
        let mr = this.pos;
        this.reducePos = this.pos = mr + rr.length, this.pushState(Wr, mr), this.buffer.push(or, mr, this.reducePos, -1), this.curContext && this.updateContext(this.curContext.tracker.reuse(this.curContext.context, rr, this, this.p.stream.reset(this.pos - rr.length)))
      }
      split() {
        let rr = this,
          Wr = rr.buffer.length;
        for (; Wr > 0 && rr.buffer[Wr - 2] > rr.reducePos;) Wr -= 4;
        let or = rr.buffer.slice(Wr),
          mr = rr.bufferBase + Wr;
        for (; rr && mr == rr.bufferBase;) rr = rr.parent;
        return new xr(this.p, this.stack.slice(), this.state, this.reducePos, this.pos, this.score, or, mr, this.curContext, this.lookAhead, rr)
      }
      recoverByDelete(rr, Wr) {
        let or = rr <= this.p.parser.maxNode;
        or && this.storeNode(rr, this.pos, Wr, 4), this.storeNode(0, this.pos, Wr, or ? 8 : 4), this.pos = this.reducePos = Wr, this.score -= 190
      }
      canShift(rr) {
        for (let Wr = new Zr(this);;) {
          let or = this.p.parser.stateSlot(Wr.state, 4) || this.p.parser.hasAction(Wr.state, rr);
          if (0 == or) return !1;
          if (0 == (65536 & or)) return !0;
          Wr.reduce(or)
        }
      }
      recoverByInsert(rr) {
        if (this.stack.length >= 300) return [];
        let Wr = this.p.parser.nextStates(this.state);
        if (Wr.length > 8 || this.stack.length >= 120) {
          let or = [];
          for (let mr, xr = 0; xr < Wr.length; xr += 2)(mr = Wr[xr + 1]) != this.state && this.p.parser.hasAction(mr, rr) && or.push(Wr[xr], mr);
          if (this.stack.length < 120)
            for (let rr = 0; or.length < 8 && rr < Wr.length; rr += 2) {
              let mr = Wr[rr + 1];
              or.some(((rr, Wr) => 1 & Wr && rr == mr)) || or.push(Wr[rr], mr)
            }
          Wr = or
        }
        let or = [];
        for (let mr = 0; mr < Wr.length && or.length < 4; mr += 2) {
          let rr = Wr[mr + 1];
          if (rr == this.state) continue;
          let xr = this.split();
          xr.pushState(rr, this.pos), xr.storeNode(0, xr.pos, xr.pos, 4, !0), xr.shiftContext(Wr[mr], this.pos), xr.reducePos = this.pos, xr.score -= 200, or.push(xr)
        }
        return or
      }
      forceReduce() {
        let {
          parser: rr
        } = this.p, Wr = rr.stateSlot(this.state, 5);
        if (0 == (65536 & Wr)) return !1;
        if (!rr.validAction(this.state, Wr)) {
          let or = Wr >> 19,
            mr = 65535 & Wr,
            xr = this.stack.length - 3 * or;
          if (xr < 0 || rr.getGoto(this.stack[xr], mr, !1) < 0) {
            let rr = this.findForcedReduction();
            if (null == rr) return !1;
            Wr = rr
          }
          this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100
        }
        return this.reducePos = this.pos, this.reduce(Wr), !0
      }
      findForcedReduction() {
        let {
          parser: rr
        } = this.p, Wr = [], or = (mr, xr) => {
          if (!Wr.includes(mr)) return Wr.push(mr), rr.allActions(mr, (Wr => {
            if (393216 & Wr);
            else if (65536 & Wr) {
              let or = (Wr >> 19) - xr;
              if (or > 1) {
                let mr = 65535 & Wr,
                  xr = this.stack.length - 3 * or;
                if (xr >= 0 && rr.getGoto(this.stack[xr], mr, !1) >= 0) return or << 19 | 65536 | mr
              }
            } else {
              let rr = or(Wr, xr + 1);
              if (null != rr) return rr
            }
          }))
        };
        return or(this.state, 0)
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
          parser: rr
        } = this.p;
        return 65535 == rr.data[rr.stateSlot(this.state, 1)] && !rr.stateSlot(this.state, 4)
      }
      restart() {
        this.storeNode(0, this.pos, this.pos, 4, !0), this.state = this.stack[0], this.stack.length = 0
      }
      sameState(rr) {
        if (this.state != rr.state || this.stack.length != rr.stack.length) return !1;
        for (let Wr = 0; Wr < this.stack.length; Wr += 3)
          if (this.stack[Wr] != rr.stack[Wr]) return !1;
        return !0
      }
      get parser() {
        return this.p.parser
      }
      dialectEnabled(rr) {
        return this.p.parser.dialect.flags[rr]
      }
      shiftContext(rr, Wr) {
        this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, rr, this, this.p.stream.reset(Wr)))
      }
      reduceContext(rr, Wr) {
        this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, rr, this, this.p.stream.reset(Wr)))
      }
      emitContext() {
        let rr = this.buffer.length - 1;
        (rr < 0 || -3 != this.buffer[rr]) && this.buffer.push(this.curContext.hash, this.pos, this.pos, -3)
      }
      emitLookAhead() {
        let rr = this.buffer.length - 1;
        (rr < 0 || -4 != this.buffer[rr]) && this.buffer.push(this.lookAhead, this.pos, this.pos, -4)
      }
      updateContext(rr) {
        if (rr != this.curContext.context) {
          let Wr = new Vr(this.curContext.tracker, rr);
          Wr.hash != this.curContext.hash && this.emitContext(), this.curContext = Wr
        }
      }
      setLookAhead(rr) {
        return !(rr <= this.lookAhead) && (this.emitLookAhead(), this.lookAhead = rr, !0)
      }
      close() {
        this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead()
      }
    }
    class Vr {
      constructor(rr, Wr) {
        this.tracker = rr, this.context = Wr, this.hash = rr.strict ? rr.hash(Wr) : 0
      }
    }
    class Zr {
      constructor(rr) {
        this.start = rr, this.state = rr.state, this.stack = rr.stack, this.base = this.stack.length
      }
      reduce(rr) {
        let Wr = 65535 & rr,
          or = rr >> 19;
        0 == or ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= 3 * (or - 1);
        let mr = this.start.p.parser.getGoto(this.stack[this.base - 3], Wr, !0);
        this.state = mr
      }
    }
    class dr {
      constructor(rr, Wr, or) {
        this.stack = rr, this.pos = Wr, this.index = or, this.buffer = rr.buffer, 0 == this.index && this.maybeNext()
      }
      static create(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rr.bufferBase + rr.buffer.length;
        return new dr(rr, Wr, Wr - rr.bufferBase)
      }
      maybeNext() {
        let rr = this.stack.parent;
        null != rr && (this.index = this.stack.bufferBase - rr.bufferBase, this.stack = rr, this.buffer = rr.buffer)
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
        return new dr(this.stack, this.pos, this.index)
      }
    }

    function Rr(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uint16Array;
      if ("string" != typeof rr) return rr;
      let or = null;
      for (let mr = 0, xr = 0; mr < rr.length;) {
        let Vr = 0;
        for (;;) {
          let Wr = rr.charCodeAt(mr++),
            or = !1;
          if (126 == Wr) {
            Vr = 65535;
            break
          }
          Wr >= 92 && Wr--, Wr >= 34 && Wr--;
          let xr = Wr - 32;
          if (xr >= 46 && (xr -= 46, or = !0), Vr += xr, or) break;
          Vr *= 46
        }
        or ? or[xr++] = Vr : or = new Wr(Vr)
      }
      return or
    }
    class gr {
      constructor() {
        this.start = -1, this.value = -1, this.end = -1, this.extended = -1, this.lookAhead = 0, this.mask = 0, this.context = 0
      }
    }
    const Xr = new gr;
    class nr {
      constructor(rr, Wr) {
        this.input = rr, this.zS = Wr, this.chunk = "", this.chunkOff = 0, this.chunk2 = "", this.chunk2Pos = 0, this.next = -1, this.token = Xr, this.rangeIndex = 0, this.pos = this.chunkPos = Wr[0].from, this.range = Wr[0], this.end = Wr[Wr.length - 1].to, this.readNext()
      }
      resolveOffset(rr, Wr) {
        let or = this.range,
          mr = this.rangeIndex,
          xr = this.pos + rr;
        for (; xr < or.from;) {
          if (!mr) return null;
          let rr = this.zS[--mr];
          xr -= or.from - rr.to, or = rr
        }
        for (; Wr < 0 ? xr > or.to : xr >= or.to;) {
          if (mr == this.zS.length - 1) return null;
          let rr = this.zS[++mr];
          xr += rr.from - or.to, or = rr
        }
        return xr
      }
      clipPos(rr) {
        if (rr >= this.range.from && rr < this.range.to) return rr;
        for (let Wr of this.zS)
          if (Wr.to > rr) return Math.max(rr, Wr.from);
        return this.end
      }
      peek(rr) {
        let Wr, or, mr = this.chunkOff + rr;
        if (mr >= 0 && mr < this.chunk.length) Wr = this.pos + rr, or = this.chunk.charCodeAt(mr);
        else {
          let mr = this.resolveOffset(rr, 1);
          if (null == mr) return -1;
          if (Wr = mr, Wr >= this.chunk2Pos && Wr < this.chunk2Pos + this.chunk2.length) or = this.chunk2.charCodeAt(Wr - this.chunk2Pos);
          else {
            let rr = this.rangeIndex,
              mr = this.range;
            for (; mr.to <= Wr;) mr = this.zS[++rr];
            this.chunk2 = this.input.chunk(this.chunk2Pos = Wr), Wr + this.chunk2.length > mr.to && (this.chunk2 = this.chunk2.slice(0, mr.to - Wr)), or = this.chunk2.charCodeAt(0)
          }
        }
        return Wr >= this.token.lookAhead && (this.token.lookAhead = Wr + 1), or
      }
      acceptToken(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          or = Wr ? this.resolveOffset(Wr, -1) : this.pos;
        if (null == or || or < this.token.start) throw new RangeError("Token end out of bounds");
        this.token.value = rr, this.token.end = or
      }
      acceptTokenTo(rr, Wr) {
        this.token.value = rr, this.token.end = Wr
      }
      getChunk() {
        if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
          let {
            chunk: rr,
            chunkPos: Wr
          } = this;
          this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = rr, this.chunk2Pos = Wr, this.chunkOff = this.pos - this.chunkPos
        } else {
          this.chunk2 = this.chunk, this.chunk2Pos = this.chunkPos;
          let rr = this.input.chunk(this.pos),
            Wr = this.pos + rr.length;
          this.chunk = Wr > this.range.to ? rr.slice(0, this.range.to - this.pos) : rr, this.chunkPos = this.pos, this.chunkOff = 0
        }
      }
      readNext() {
        return this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? this.next = -1 : this.next = this.chunk.charCodeAt(this.chunkOff)
      }
      advance() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        for (this.chunkOff += rr; this.pos + rr >= this.range.to;) {
          if (this.rangeIndex == this.zS.length - 1) return this.setDone();
          rr -= this.range.to - this.pos, this.range = this.zS[++this.rangeIndex], this.pos = this.range.from
        }
        return this.pos += rr, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext()
      }
      setDone() {
        return this.pos = this.chunkPos = this.end, this.range = this.zS[this.rangeIndex = this.zS.length - 1], this.chunk = "", this.next = -1
      }
      reset(rr, Wr) {
        if (Wr ? (this.token = Wr, Wr.start = rr, Wr.lookAhead = rr + 1, Wr.value = Wr.extended = -1) : this.token = Xr, this.pos != rr) {
          if (this.pos = rr, rr == this.end) return this.setDone(), this;
          for (; rr < this.range.from;) this.range = this.zS[--this.rangeIndex];
          for (; rr >= this.range.to;) this.range = this.zS[++this.rangeIndex];
          rr >= this.chunkPos && rr < this.chunkPos + this.chunk.length ? this.chunkOff = rr - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext()
        }
        return this
      }
      read(rr, Wr) {
        if (rr >= this.chunkPos && Wr <= this.chunkPos + this.chunk.length) return this.chunk.slice(rr - this.chunkPos, Wr - this.chunkPos);
        if (rr >= this.chunk2Pos && Wr <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(rr - this.chunk2Pos, Wr - this.chunk2Pos);
        if (rr >= this.range.from && Wr <= this.range.to) return this.input.read(rr, Wr);
        let or = "";
        for (let mr of this.zS) {
          if (mr.from >= Wr) break;
          mr.to > rr && (or += this.input.read(Math.max(mr.from, rr), Math.min(mr.to, Wr)))
        }
        return or
      }
    }
    class Sr {
      constructor(rr, Wr) {
        this.data = rr, this.id = Wr
      }
      token(rr, Wr) {
        let {
          parser: or
        } = Wr.p;
        Nr(this.data, rr, Wr, this.id, or.data, or.tokenPrecTable)
      }
    }
    Sr.prototype.contextual = Sr.prototype.fallback = Sr.prototype.extend = !1;
    class Er {
      constructor(rr, Wr, or) {
        this.precTable = Wr, this.elseToken = or, this.data = "string" == typeof rr ? Rr(rr) : rr
      }
      token(rr, Wr) {
        let or = rr.pos,
          mr = 0;
        for (;;) {
          let or = rr.next < 0,
            xr = rr.resolveOffset(1, 1);
          if (Nr(this.data, rr, Wr, 0, this.data, this.precTable), rr.token.value > -1) break;
          if (null == this.elseToken) return;
          if (or || mr++, null == xr) break;
          rr.reset(xr, rr.token)
        }
        mr && (rr.reset(or, rr.token), rr.acceptToken(this.elseToken, mr))
      }
    }
    Er.prototype.contextual = Sr.prototype.fallback = Sr.prototype.extend = !1;
    class Br {
      constructor(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.token = rr, this.contextual = !!Wr.contextual, this.fallback = !!Wr.fallback, this.extend = !!Wr.extend
      }
    }

    function Nr(rr, Wr, or, mr, xr, Vr) {
      let Zr = 0,
        dr = 1 << mr,
        {
          dialect: Rr
        } = or.p.parser;
      rr: for (; 0 != (dr & rr[Zr]);) {
        let or = rr[Zr + 1];
        for (let nr = Zr + 3; nr < or; nr += 2)
          if ((rr[nr + 1] & dr) > 0) {
            let or = rr[nr];
            if (Rr.allows(or) && (-1 == Wr.token.value || Wr.token.value == or || zr(or, Wr.token.value, xr, Vr))) {
              Wr.acceptToken(or);
              break
            }
          } let mr = Wr.next,
          gr = 0,
          Xr = rr[Zr + 2];
        if (!(Wr.next < 0 && Xr > gr && 65535 == rr[or + 3 * Xr - 3])) {
          for (; gr < Xr;) {
            let xr = gr + Xr >> 1,
              Vr = or + xr + (xr << 1),
              dr = rr[Vr],
              Rr = rr[Vr + 1] || 65536;
            if (mr < dr) Xr = xr;
            else {
              if (!(mr >= Rr)) {
                Zr = rr[Vr + 2], Wr.advance();
                continue rr
              }
              gr = xr + 1
            }
          }
          break
        }
        Zr = rr[or + 3 * Xr - 1]
      }
    }

    function Ur(rr, Wr, or) {
      for (let mr, xr = Wr; 65535 != (mr = rr[xr]); xr++)
        if (mr == or) return xr - Wr;
      return -1
    }

    function zr(rr, Wr, or, mr) {
      let xr = Ur(or, mr, Wr);
      return xr < 0 || Ur(or, mr, rr) < xr
    }
    const Dr = "undefined" != typeof process && {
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
    let pr = null;

    function Kr(rr, Wr, or) {
      let xr = rr.cursor(mr.e.IncludeAnonymous);
      for (xr.moveTo(Wr);;)
        if (!(or < 0 ? xr.childBefore(Wr) : xr.childAfter(Wr)))
          for (;;) {
            if ((or < 0 ? xr.to < Wr : xr.from > Wr) && !xr.type.isError) return or < 0 ? Math.max(0, Math.min(xr.to - 1, Wr - 25)) : Math.min(rr.length, Math.max(xr.from + 1, Wr + 25));
            if (or < 0 ? xr.prevSibling() : xr.nextSibling()) break;
            if (!xr.parent()) return or < 0 ? 0 : rr.length
          }
    }
    class Lr {
      constructor(rr, Wr) {
        this.fragments = rr, this.nodeSet = Wr, this.i = 0, this.fragment = null, this.safeFrom = -1, this.safeTo = -1, this.trees = [], this.start = [], this.index = [], this.nextFragment()
      }
      nextFragment() {
        let rr = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
        if (rr) {
          for (this.safeFrom = rr.openStart ? Kr(rr.tree, rr.from + rr.offset, 1) - rr.offset : rr.from, this.safeTo = rr.openEnd ? Kr(rr.tree, rr.to + rr.offset, -1) - rr.offset : rr.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
          this.trees.push(rr.tree), this.start.push(-rr.offset), this.index.push(0), this.nextStart = this.safeFrom
        } else this.nextStart = 1e9
      }
      nodeAt(rr) {
        if (rr < this.nextStart) return null;
        for (; this.fragment && this.safeTo <= rr;) this.nextFragment();
        if (!this.fragment) return null;
        for (;;) {
          let Wr = this.trees.length - 1;
          if (Wr < 0) return this.nextFragment(), null;
          let or = this.trees[Wr],
            xr = this.index[Wr];
          if (xr == or.children.length) {
            this.trees.pop(), this.start.pop(), this.index.pop();
            continue
          }
          let Vr = or.children[xr],
            Zr = this.start[Wr] + or.positions[xr];
          if (Zr > rr) return this.nextStart = Zr, null;
          if (Vr instanceof mr.z) {
            if (Zr == rr) {
              if (Zr < this.safeFrom) return null;
              let rr = Zr + Vr.length;
              if (rr <= this.safeTo) {
                let Wr = Vr.prop(mr.h.lookAhead);
                if (!Wr || rr + Wr < this.fragment.to) return Vr
              }
            }
            this.index[Wr]++, Zr + Vr.length >= Math.max(this.safeFrom, rr) && (this.trees.push(Vr), this.start.push(Zr), this.index.push(0))
          } else this.index[Wr]++, this.nextStart = Zr + Vr.length
        }
      }
    }
    class lr {
      constructor(rr, Wr) {
        this.stream = Wr, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = rr.tokenizers.map((rr => new gr))
      }
      getActions(rr) {
        let Wr = 0,
          or = null,
          {
            parser: mr
          } = rr.p,
          {
            tokenizers: xr
          } = mr,
          Vr = mr.stateSlot(rr.state, 3),
          Zr = rr.curContext ? rr.curContext.hash : 0,
          dr = 0;
        for (let Rr = 0; Rr < xr.length; Rr++) {
          if (0 == (1 << Rr & Vr)) continue;
          let mr = xr[Rr],
            gr = this.tokens[Rr];
          if ((!or || mr.fallback) && ((mr.contextual || gr.start != rr.pos || gr.mask != Vr || gr.context != Zr) && (this.updateCachedToken(gr, mr, rr), gr.mask = Vr, gr.context = Zr), gr.lookAhead > gr.end + 25 && (dr = Math.max(gr.lookAhead, dr)), 0 != gr.value)) {
            let xr = Wr;
            if (gr.extended > -1 && (Wr = this.addActions(rr, gr.extended, gr.end, Wr)), Wr = this.addActions(rr, gr.value, gr.end, Wr), !mr.extend && (or = gr, Wr > xr)) break
          }
        }
        for (; this.actions.length > Wr;) this.actions.pop();
        return dr && rr.setLookAhead(dr), or || rr.pos != this.stream.end || (or = new gr, or.value = rr.p.parser.eofTerm, or.start = or.end = rr.pos, Wr = this.addActions(rr, or.value, or.end, Wr)), this.mainToken = or, this.actions
      }
      getMainToken(rr) {
        if (this.mainToken) return this.mainToken;
        let Wr = new gr,
          {
            pos: or,
            p: mr
          } = rr;
        return Wr.start = or, Wr.end = Math.min(or + 1, mr.stream.end), Wr.value = or == mr.stream.end ? mr.parser.eofTerm : 0, Wr
      }
      updateCachedToken(rr, Wr, or) {
        let mr = this.stream.clipPos(or.pos);
        if (Wr.token(this.stream.reset(mr, rr), or), rr.value > -1) {
          let {
            parser: Wr
          } = or.p;
          for (let mr = 0; mr < Wr.specialized.length; mr++)
            if (Wr.specialized[mr] == rr.value) {
              let xr = Wr.specializers[mr](this.stream.read(rr.start, rr.end), or);
              if (xr >= 0 && or.p.parser.dialect.allows(xr >> 1)) {
                0 == (1 & xr) ? rr.value = xr >> 1 : rr.extended = xr >> 1;
                break
              }
            }
        } else rr.value = 0, rr.end = this.stream.clipPos(mr + 1)
      }
      putAction(rr, Wr, or, mr) {
        for (let xr = 0; xr < mr; xr += 3)
          if (this.actions[xr] == rr) return mr;
        return this.actions[mr++] = rr, this.actions[mr++] = Wr, this.actions[mr++] = or, mr
      }
      addActions(rr, Wr, or, mr) {
        let {
          state: xr
        } = rr, {
          parser: Vr
        } = rr.p, {
          data: Zr
        } = Vr;
        for (let dr = 0; dr < 2; dr++)
          for (let rr = Vr.stateSlot(xr, dr ? 2 : 1);; rr += 3) {
            if (65535 == Zr[rr]) {
              if (1 != Zr[rr + 1]) {
                0 == mr && 2 == Zr[rr + 1] && (mr = this.putAction(fr(Zr, rr + 2), Wr, or, mr));
                break
              }
              rr = fr(Zr, rr + 2)
            }
            Zr[rr] == Wr && (mr = this.putAction(fr(Zr, rr + 1), Wr, or, mr))
          }
        return mr
      }
    }
    class Qr {
      constructor(rr, Wr, or, mr) {
        this.parser = rr, this.input = Wr, this.zS = mr, this.recovering = 0, this.nextStackID = 9812, this.minStackPos = 0, this.reused = [], this.stoppedAt = null, this.lastBigReductionStart = -1, this.lastBigReductionSize = 0, this.bigReductionCount = 0, this.stream = new nr(Wr, mr), this.tokens = new lr(rr, this.stream), this.topTerm = rr.top[1];
        let {
          from: Vr
        } = mr[0];
        this.stacks = [xr.start(this, rr.top[0], Vr)], this.fragments = or.length && this.stream.end - Vr > 4 * rr.bufferLength ? new Lr(or, rr.nodeSet) : null
      }
      get parsedPos() {
        return this.minStackPos
      }
      advance() {
        let rr, Wr, or = this.stacks,
          mr = this.minStackPos,
          xr = this.stacks = [];
        if (this.bigReductionCount > 300 && 1 == or.length) {
          let [rr] = or;
          for (; rr.forceReduce() && rr.stack.length && rr.stack[rr.stack.length - 2] >= this.lastBigReductionStart;);
          this.bigReductionCount = this.lastBigReductionSize = 0
        }
        for (let Vr = 0; Vr < or.length; Vr++) {
          let Zr = or[Vr];
          for (;;) {
            if (this.tokens.mainToken = null, Zr.pos > mr) xr.push(Zr);
            else {
              if (this.advanceStack(Zr, xr, or)) continue;
              {
                rr || (rr = [], Wr = []), rr.push(Zr);
                let or = this.tokens.getMainToken(Zr);
                Wr.push(or.value, or.end)
              }
            }
            break
          }
        }
        if (!xr.length) {
          let Wr = rr && function(rr) {
            let Wr = null;
            for (let or of rr) {
              let rr = or.p.stoppedAt;
              (or.pos == or.p.stream.end || null != rr && or.pos > rr) && or.p.parser.stateFlag(or.state, 2) && (!Wr || Wr.score < or.score) && (Wr = or)
            }
            return Wr
          }(rr);
          if (Wr) return Dr && console.log("Finish with " + this.stackID(Wr)), this.stackToTree(Wr);
          if (this.parser.strict) throw Dr && rr && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), new SyntaxError("No parse at " + mr);
          this.recovering || (this.recovering = 5)
        }
        if (this.recovering && rr) {
          let or = null != this.stoppedAt && rr[0].pos > this.stoppedAt ? rr[0] : this.runRecovery(rr, Wr, xr);
          if (or) return Dr && console.log("Force-finish " + this.stackID(or)), this.stackToTree(or.forceAll())
        }
        if (this.recovering) {
          let rr = 1 == this.recovering ? 1 : 3 * this.recovering;
          if (xr.length > rr)
            for (xr.sort(((rr, Wr) => Wr.score - rr.score)); xr.length > rr;) xr.pop();
          xr.some((rr => rr.reducePos > mr)) && this.recovering--
        } else if (xr.length > 1) {
          rr: for (let rr = 0; rr < xr.length - 1; rr++) {
            let Wr = xr[rr];
            for (let or = rr + 1; or < xr.length; or++) {
              let mr = xr[or];
              if (Wr.sameState(mr) || Wr.buffer.length > 500 && mr.buffer.length > 500) {
                if (!((Wr.score - mr.score || Wr.buffer.length - mr.buffer.length) > 0)) {
                  xr.splice(rr--, 1);
                  continue rr
                }
                xr.splice(or--, 1)
              }
            }
          }
          xr.length > 12 && (xr.sort(((rr, Wr) => Wr.score - rr.score)), xr.splice(12, xr.length - 12))
        }
        this.minStackPos = xr[0].pos;
        for (let Vr = 1; Vr < xr.length; Vr++) xr[Vr].pos < this.minStackPos && (this.minStackPos = xr[Vr].pos);
        return null
      }
      stopAt(rr) {
        if (null != this.stoppedAt && this.stoppedAt < rr) throw new RangeError("Can't move stoppedAt forward");
        this.stoppedAt = rr
      }
      advanceStack(rr, Wr, or) {
        let xr = rr.pos,
          {
            parser: Vr
          } = this,
          Zr = Dr ? this.stackID(rr) + " -> " : "";
        if (null != this.stoppedAt && xr > this.stoppedAt) return rr.forceReduce() ? rr : null;
        if (this.fragments) {
          let Wr = rr.curContext && rr.curContext.tracker.strict,
            or = Wr ? rr.curContext.hash : 0;
          for (let dr = this.fragments.nodeAt(xr); dr;) {
            let xr = this.parser.nodeSet.types[dr.type.id] == dr.type ? Vr.getGoto(rr.state, dr.type.id) : -1;
            if (xr > -1 && dr.length && (!Wr || (dr.prop(mr.h.contextHash) || 0) == or)) return rr.useNode(dr, xr), Dr && console.log(Zr + this.stackID(rr) + ` (via reuse of ${Vr.getName(dr.type.id)})`), !0;
            if (!(dr instanceof mr.z) || 0 == dr.children.length || dr.positions[0] > 0) break;
            let Rr = dr.children[0];
            if (!(Rr instanceof mr.z && 0 == dr.positions[0])) break;
            dr = Rr
          }
        }
        let dr = Vr.stateSlot(rr.state, 4);
        if (dr > 0) return rr.reduce(dr), Dr && console.log(Zr + this.stackID(rr) + ` (via always-reduce ${Vr.getName(65535&dr)})`), !0;
        if (rr.stack.length >= 8400)
          for (; rr.stack.length > 6e3 && rr.forceReduce(););
        let Rr = this.tokens.getActions(rr);
        for (let mr = 0; mr < Rr.length;) {
          let dr = Rr[mr++],
            gr = Rr[mr++],
            Xr = Rr[mr++],
            nr = mr == Rr.length || !or,
            Sr = nr ? rr : rr.split(),
            Er = this.tokens.mainToken;
          if (Sr.apply(dr, gr, Er ? Er.start : Sr.pos, Xr), Dr && console.log(Zr + this.stackID(Sr) + ` (via ${0==(65536&dr)?"shift":`reduce of ${Vr.getName(65535&dr)}`} for ${Vr.getName(gr)} @ ${xr}${Sr==rr?"":", split"})`), nr) return !0;
          Sr.pos > xr ? Wr.push(Sr) : or.push(Sr)
        }
        return !1
      }
      advanceFully(rr, Wr) {
        let or = rr.pos;
        for (;;) {
          if (!this.advanceStack(rr, null, null)) return !1;
          if (rr.pos > or) return Fr(rr, Wr), !0
        }
      }
      runRecovery(rr, Wr, or) {
        let mr = null,
          xr = !1;
        for (let Vr = 0; Vr < rr.length; Vr++) {
          let Zr = rr[Vr],
            dr = Wr[Vr << 1],
            Rr = Wr[1 + (Vr << 1)],
            gr = Dr ? this.stackID(Zr) + " -> " : "";
          if (Zr.deadEnd) {
            if (xr) continue;
            if (xr = !0, Zr.restart(), Dr && console.log(gr + this.stackID(Zr) + " (restarted)"), this.advanceFully(Zr, or)) continue
          }
          let Xr = Zr.split(),
            nr = gr;
          for (let rr = 0; rr < 10 && Xr.forceReduce(); rr++) {
            if (Dr && console.log(nr + this.stackID(Xr) + " (via force-reduce)"), this.advanceFully(Xr, or)) break;
            Dr && (nr = this.stackID(Xr) + " -> ")
          }
          for (let rr of Zr.recoverByInsert(dr)) Dr && console.log(gr + this.stackID(rr) + " (via recover-insert)"), this.advanceFully(rr, or);
          this.stream.end > Zr.pos ? (Rr == Zr.pos && (Rr++, dr = 0), Zr.recoverByDelete(dr, Rr), Dr && console.log(gr + this.stackID(Zr) + ` (via recover-delete ${this.parser.getName(dr)})`), Fr(Zr, or)) : (!mr || mr.score < Xr.score) && (mr = Xr)
        }
        return mr
      }
      stackToTree(rr) {
        return rr.close(), mr.z.build({
          buffer: dr.create(rr),
          nodeSet: this.parser.nodeSet,
          topID: this.topTerm,
          maxBufferLength: this.parser.bufferLength,
          reused: this.reused,
          start: this.zS[0].from,
          length: rr.pos - this.zS[0].from,
          minRepeatType: this.parser.minRepeatTerm
        })
      }
      stackID(rr) {
        let Wr = (pr || (pr = new WeakMap)).get(rr);
        return Wr || pr.set(rr, Wr = String.fromCodePoint(this.nextStackID++)), Wr + rr
      }
    }

    function Fr(rr, Wr) {
      for (let or = 0; or < Wr.length; or++) {
        let mr = Wr[or];
        if (mr.pos == rr.pos && mr.sameState(rr)) return void(Wr[or].score < rr.score && (Wr[or] = rr))
      }
      Wr.push(rr)
    }
    class ar {
      constructor(rr, Wr, or) {
        this.source = rr, this.flags = Wr, this.disabled = or
      }
      allows(rr) {
        return !this.disabled || 0 == this.disabled[rr]
      }
    }
    const Cr = rr => rr;
    class Ar extends mr.s {
      constructor(rr) {
        if (super(), this.wrappers = [], 14 != rr.version) throw new RangeError(`Parser version (${rr.version}) doesn't match runtime version (14)`);
        let Wr = rr.nodeNames.split(" ");
        this.minRepeatTerm = Wr.length;
        for (let mr = 0; mr < rr.repeatNodeCount; mr++) Wr.push("");
        let or = Object.keys(rr.topRules).map((Wr => rr.topRules[Wr][1])),
          xr = [];
        for (let mr = 0; mr < Wr.length; mr++) xr.push([]);

        function Vr(rr, Wr, or) {
          xr[rr].push([Wr, Wr.deserialize(String(or))])
        }
        if (rr.nodeProps)
          for (let dr of rr.nodeProps) {
            let rr = dr[0];
            "string" == typeof rr && (rr = mr.h[rr]);
            for (let Wr = 1; Wr < dr.length;) {
              let or = dr[Wr++];
              if (or >= 0) Vr(or, rr, dr[Wr++]);
              else {
                let mr = dr[Wr + -or];
                for (let xr = -or; xr > 0; xr--) Vr(dr[Wr++], rr, mr);
                Wr++
              }
            }
          }
        this.nodeSet = new mr.i(Wr.map(((Wr, Vr) => mr.l.define({
          name: Vr >= this.minRepeatTerm ? void 0 : Wr,
          id: Vr,
          props: xr[Vr],
          top: or.indexOf(Vr) > -1,
          error: 0 == Vr,
          skipped: rr.skippedNodes && rr.skippedNodes.indexOf(Vr) > -1
        })))), rr.propSources && (this.nodeSet = this.nodeSet.extend(...rr.propSources)), this.strict = !1, this.bufferLength = mr.d;
        let Zr = Rr(rr.tokenData);
        this.context = rr.context, this.specializerSpecs = rr.specialized || [], this.specialized = new Uint16Array(this.specializerSpecs.length);
        for (let mr = 0; mr < this.specializerSpecs.length; mr++) this.specialized[mr] = this.specializerSpecs[mr].term;
        this.specializers = this.specializerSpecs.map(wr), this.states = Rr(rr.states, Uint32Array), this.data = Rr(rr.stateData), this.goto = Rr(rr.goto), this.maxTerm = rr.maxTerm, this.tokenizers = rr.tokenizers.map((rr => "number" == typeof rr ? new Sr(Zr, rr) : rr)), this.topRules = rr.topRules, this.dialects = rr.dialects || {}, this.dynamicPrecedences = rr.dynamicPrecedences || null, this.tokenPrecTable = rr.tokenPrec, this.termNames = rr.termNames || null, this.maxNode = this.nodeSet.types.length - 1, this.dialect = this.parseDialect(), this.top = this.topRules[Object.keys(this.topRules)[0]]
      }
      createParse(rr, Wr, or) {
        let mr = new Qr(this, rr, Wr, or);
        for (let xr of this.wrappers) mr = xr(mr, rr, Wr, or);
        return mr
      }
      getGoto(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          mr = this.goto;
        if (Wr >= mr[0]) return -1;
        for (let xr = mr[Wr + 1];;) {
          let Wr = mr[xr++],
            Vr = 1 & Wr,
            Zr = mr[xr++];
          if (Vr && or) return Zr;
          for (let or = xr + (Wr >> 1); xr < or; xr++)
            if (mr[xr] == rr) return Zr;
          if (Vr) return -1
        }
      }
      hasAction(rr, Wr) {
        let or = this.data;
        for (let mr = 0; mr < 2; mr++)
          for (let xr, Vr = this.stateSlot(rr, mr ? 2 : 1);; Vr += 3) {
            if (65535 == (xr = or[Vr])) {
              if (1 != or[Vr + 1]) {
                if (2 == or[Vr + 1]) return fr(or, Vr + 2);
                break
              }
              xr = or[Vr = fr(or, Vr + 2)]
            }
            if (xr == Wr || 0 == xr) return fr(or, Vr + 1)
          }
        return 0
      }
      stateSlot(rr, Wr) {
        return this.states[6 * rr + Wr]
      }
      stateFlag(rr, Wr) {
        return (this.stateSlot(rr, 0) & Wr) > 0
      }
      validAction(rr, Wr) {
        return !!this.allActions(rr, (rr => rr == Wr || null))
      }
      allActions(rr, Wr) {
        let or = this.stateSlot(rr, 4),
          mr = or ? Wr(or) : void 0;
        for (let xr = this.stateSlot(rr, 1); null == mr; xr += 3) {
          if (65535 == this.data[xr]) {
            if (1 != this.data[xr + 1]) break;
            xr = fr(this.data, xr + 2)
          }
          mr = Wr(fr(this.data, xr + 1))
        }
        return mr
      }
      nextStates(rr) {
        let Wr = [];
        for (let or = this.stateSlot(rr, 1);; or += 3) {
          if (65535 == this.data[or]) {
            if (1 != this.data[or + 1]) break;
            or = fr(this.data, or + 2)
          }
          if (0 == (1 & this.data[or + 2])) {
            let rr = this.data[or + 1];
            Wr.some(((Wr, or) => 1 & or && Wr == rr)) || Wr.push(this.data[or], rr)
          }
        }
        return Wr
      }
      configure(rr) {
        let Wr = Object.assign(Object.create(Ar.prototype), this);
        if (rr.props && (Wr.nodeSet = this.nodeSet.extend(...rr.props)), rr.top) {
          let or = this.topRules[rr.top];
          if (!or) throw new RangeError(`Invalid top rule name ${rr.top}`);
          Wr.top = or
        }
        return rr.tokenizers && (Wr.tokenizers = this.tokenizers.map((Wr => {
          let or = rr.tokenizers.find((rr => rr.from == Wr));
          return or ? or.to : Wr
        }))), rr.specializers && (Wr.specializers = this.specializers.slice(), Wr.specializerSpecs = this.specializerSpecs.map(((or, mr) => {
          let xr = rr.specializers.find((rr => rr.from == or.external));
          if (!xr) return or;
          let Vr = Object.assign(Object.assign({}, or), {
            external: xr.to
          });
          return Wr.specializers[mr] = wr(Vr), Vr
        }))), rr.contextTracker && (Wr.context = rr.contextTracker), rr.dialect && (Wr.dialect = this.parseDialect(rr.dialect)), null != rr.strict && (Wr.strict = rr.strict), rr.wrap && (Wr.wrappers = Wr.wrappers.concat(rr.wrap)), null != rr.bufferLength && (Wr.bufferLength = rr.bufferLength), Wr
      }
      hasWrappers() {
        return this.wrappers.length > 0
      }
      getName(rr) {
        return this.termNames ? this.termNames[rr] : String(rr <= this.maxNode && this.nodeSet.types[rr].name || rr)
      }
      get eofTerm() {
        return this.maxNode + 1
      }
      get topNode() {
        return this.nodeSet.types[this.top[1]]
      }
      dynamicPrecedence(rr) {
        let Wr = this.dynamicPrecedences;
        return null == Wr ? 0 : Wr[rr] || 0
      }
      parseDialect(rr) {
        let Wr = Object.keys(this.dialects),
          or = Wr.map((() => !1));
        if (rr)
          for (let xr of rr.split(" ")) {
            let rr = Wr.indexOf(xr);
            rr >= 0 && (or[rr] = !0)
          }
        let mr = null;
        for (let xr = 0; xr < Wr.length; xr++)
          if (!or[xr])
            for (let rr, or = this.dialects[Wr[xr]]; 65535 != (rr = this.data[or++]);)(mr || (mr = new Uint8Array(this.maxTerm + 1)))[rr] = 1;
        return new ar(rr, or, mr)
      }
      static deserialize(rr) {
        return new Ar(rr)
      }
    }

    function fr(rr, Wr) {
      return rr[Wr] | rr[Wr + 1] << 16
    }

    function wr(rr) {
      if (rr.external) {
        let Wr = rr.extend ? 1 : 0;
        return (or, mr) => rr.external(or, mr) << 1 | Wr
      }
      return rr.get
    }
    var Or = or(53261);
    const kr = [9, 10, 11, 12, 13, 32, 133, 160, 5760, 8192, 8193, 8194, 8195, 8196, 8197, 8198, 8199, 8200, 8201, 8202, 8232, 8233, 8239, 8287, 12288],
      hr = new class {
        constructor(rr) {
          this.start = rr.start, this.shift = rr.shift || Cr, this.reduce = rr.reduce || Cr, this.reuse = rr.reuse || Cr, this.hash = rr.hash || (() => 0), this.strict = !1 !== rr.strict
        }
      }({
        start: !1,
        shift: (rr, Wr) => 5 == Wr || 6 == Wr || 320 == Wr ? rr : 321 == Wr,
        strict: !1
      }),
      cr = new Br(((rr, Wr) => {
        let {
          next: or
        } = rr;
        (125 == or || -1 == or || Wr.context) && rr.acceptToken(318)
      }), {
        contextual: !0,
        fallback: !0
      }),
      br = new Br(((rr, Wr) => {
        let or, {
          next: mr
        } = rr;
        kr.indexOf(mr) > -1 || (47 != mr || 47 != (or = rr.peek(1)) && 42 != or) && (125 == mr || 59 == mr || -1 == mr || Wr.context || rr.acceptToken(316))
      }), {
        contextual: !0
      }),
      Gr = new Br(((rr, Wr) => {
        91 != rr.next || Wr.context || rr.acceptToken(317)
      }), {
        contextual: !0
      }),
      tr = new Br(((rr, Wr) => {
        let {
          next: or
        } = rr;
        if (43 == or || 45 == or) {
          if (rr.advance(), or == rr.next) {
            rr.advance();
            let or = !Wr.context && Wr.canShift(1);
            rr.acceptToken(or ? 1 : 2)
          }
        } else 63 == or && 46 == rr.peek(1) && (rr.advance(), rr.advance(), (rr.next < 48 || rr.next > 57) && rr.acceptToken(3))
      }), {
        contextual: !0
      });

    function er(rr, Wr) {
      return rr >= 65 && rr <= 90 || rr >= 97 && rr <= 122 || 95 == rr || rr >= 192 || !Wr && rr >= 48 && rr <= 57
    }
    const Ir = new Br(((rr, Wr) => {
        if (60 != rr.next || !Wr.dialectEnabled(0)) return;
        if (rr.advance(), 47 == rr.next) return;
        let or = 0;
        for (; kr.indexOf(rr.next) > -1;) rr.advance(), or++;
        if (er(rr.next, !0)) {
          for (rr.advance(), or++; er(rr.next, !1);) rr.advance(), or++;
          for (; kr.indexOf(rr.next) > -1;) rr.advance(), or++;
          if (44 == rr.next) return;
          for (let Wr = 0;; Wr++) {
            if (7 == Wr) {
              if (!er(rr.next, !0)) return;
              break
            }
            if (rr.next != "extends".charCodeAt(Wr)) break;
            rr.advance(), or++
          }
        }
        rr.acceptToken(4, -or)
      })),
      vr = (0, Or.g)({
        "get set async static": Or.k.modifier,
        "for while do if else switch try catch finally return throw break continue default case defer": Or.k.controlKeyword,
        "in of await yield void typeof delete instanceof as satisfies": Or.k.operatorKeyword,
        "let var const using function class extends": Or.k.definitionKeyword,
        "import export from": Or.k.moduleKeyword,
        "with debugger new": Or.k.keyword,
        TemplateString: Or.k.special(Or.k.string),
        super: Or.k.atom,
        BooleanLiteral: Or.k.bool,
        this: Or.k.self,
        null: Or.k.null,
        Star: Or.k.modifier,
        VariableName: Or.k.variableName,
        "CallExpression/VariableName TaggedTemplateExpression/VariableName": Or.k.function(Or.k.variableName),
        VariableDefinition: Or.k.definition(Or.k.variableName),
        Label: Or.k.labelName,
        PropertyName: Or.k.propertyName,
        PrivatePropertyName: Or.k.special(Or.k.propertyName),
        "CallExpression/MemberExpression/PropertyName": Or.k.function(Or.k.propertyName),
        "FunctionDeclaration/VariableDefinition": Or.k.function(Or.k.definition(Or.k.variableName)),
        "ClassDeclaration/VariableDefinition": Or.k.definition(Or.k.className),
        "NewExpression/VariableName": Or.k.className,
        PropertyDefinition: Or.k.definition(Or.k.propertyName),
        PrivatePropertyDefinition: Or.k.definition(Or.k.special(Or.k.propertyName)),
        UpdateOp: Or.k.updateOperator,
        "LineComment Hashbang": Or.k.lineComment,
        BlockComment: Or.k.blockComment,
        Number: Or.k.number,
        String: Or.k.string,
        Escape: Or.k.escape,
        ArithOp: Or.k.arithmeticOperator,
        LogicOp: Or.k.logicOperator,
        BitOp: Or.k.bitwiseOperator,
        CompareOp: Or.k.compareOperator,
        RegExp: Or.k.regexp,
        Equals: Or.k.definitionOperator,
        Arrow: Or.k.function(Or.k.punctuation),
        ": Spread": Or.k.punctuation,
        "( )": Or.k.paren,
        "[ ]": Or.k.squareBracket,
        "{ }": Or.k.brace,
        "InterpolationStart InterpolationEnd": Or.k.special(Or.k.brace),
        ".": Or.k.derefOperator,
        ", ;": Or.k.separator,
        "@": Or.k.meta,
        TypeName: Or.k.typeName,
        TypeDefinition: Or.k.definition(Or.k.typeName),
        "type enum interface implements namespace module declare": Or.k.definitionKeyword,
        "abstract global Privacy readonly override": Or.k.modifier,
        "is keyof unique infer asserts": Or.k.operatorKeyword,
        JSXAttributeValue: Or.k.attributeValue,
        JSXText: Or.k.content,
        "JSXStartTag JSXStartCloseTag JSXSelfCloseEndTag JSXEndTag": Or.k.angleBracket,
        "JSXIdentifier JSXNameSpacedName": Or.k.tagName,
        "JSXAttribute/JSXIdentifier JSXAttribute/JSXNameSpacedName": Or.k.attributeName,
        "JSXBuiltin/JSXIdentifier": Or.k.standard(Or.k.tagName)
      }),
      Mr = {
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
      Jr = {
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
      qr = {
        __proto__: null,
        "<": 193
      },
      Hr = Ar.deserialize({
        version: 14,
        states: "$F|Q%TQlOOO%[QlOOO'_QpOOP(lO`OOO*zQ!0MxO'#CiO+RO#tO'#CjO+aO&jO'#CjO+oO#@ItO'#DaO.QQlO'#DgO.bQlO'#DrO%[QlO'#DzO0fQlO'#ESOOQ!0Lf'#E['#E[O1PQ`O'#EXOOQO'#Ep'#EpOOQO'#Il'#IlO1XQ`O'#GsO1dQ`O'#EoO1iQ`O'#EoO3hQ!0MxO'#JrO6[Q!0MxO'#JsO6uQ`O'#F]O6zQ,UO'#FtOOQ!0Lf'#Ff'#FfO7VO7dO'#FfO9XQMhO'#F|O9`Q`O'#F{OOQ!0Lf'#Js'#JsOOQ!0Lb'#Jr'#JrO9eQ`O'#GwOOQ['#K_'#K_O9pQ`O'#IYO9uQ!0LrO'#IZOOQ['#J`'#J`OOQ['#I_'#I_Q`QlOOQ`QlOOO9}Q!L^O'#DvO:UQlO'#EOO:]QlO'#EQO9kQ`O'#GsO:dQMhO'#CoO:rQ`O'#EnO:}Q`O'#EyO;hQMhO'#FeO;xQ`O'#GsOOQO'#K`'#K`O;}Q`O'#K`O<]Q`O'#G{O<]Q`O'#G|O<]Q`O'#HOO9kQ`O'#HRO=SQ`O'#HUO>kQ`O'#CeO>{Q`O'#HcO?TQ`O'#HiO?TQ`O'#HkO`QlO'#HmO?TQ`O'#HoO?TQ`O'#HrO?YQ`O'#HxO?_Q!0LsO'#IOO%[QlO'#IQO?jQ!0LsO'#ISO?uQ!0LsO'#IUO9uQ!0LrO'#IWO@QQ!0MxO'#CiOASQpO'#DlQOQ`OOO%[QlO'#EQOAjQ`O'#ETO:dQMhO'#EnOAuQ`O'#EnOBQQ!bO'#FeOOQ['#Cg'#CgOOQ!0Lb'#Dq'#DqOOQ!0Lb'#Jv'#JvO%[QlO'#JvOOQO'#Jy'#JyOOQO'#Ih'#IhOCQQpO'#EgOOQ!0Lb'#Ef'#EfOOQ!0Lb'#J}'#J}OC|Q!0MSO'#EgODWQpO'#EWOOQO'#Jx'#JxODlQpO'#JyOEyQpO'#EWODWQpO'#EgPFWO&2DjO'#CbPOOO)CD})CD}OOOO'#I`'#I`OFcO#tO,59UOOQ!0Lh,59U,59UOOOO'#Ia'#IaOFqO&jO,59UOGPQ!L^O'#DcOOOO'#Ic'#IcOGWO#@ItO,59{OOQ!0Lf,59{,59{OGfQlO'#IdOGyQ`O'#JtOIxQ!fO'#JtO+}QlO'#JtOJPQ`O,5:ROJgQ`O'#EpOJtQ`O'#KTOKPQ`O'#KSOKPQ`O'#KSOKXQ`O,5;^OK^Q`O'#KROOQ!0Ln,5:^,5:^OKeQlO,5:^OMcQ!0MxO,5:fONSQ`O,5:nONmQ!0LrO'#KQONtQ`O'#KPO9eQ`O'#KPO! YQ`O'#KPO! bQ`O,5;]O! gQ`O'#KPO!#lQ!fO'#JsOOQ!0Lh'#Ci'#CiO%[QlO'#ESO!$[Q!fO,5:sOOQS'#Jz'#JzOOQO-E<j-E<jO9kQ`O,5=_O!$rQ`O,5=_O!$wQlO,5;ZO!&zQMhO'#EkO!(eQ`O,5;ZO!(jQlO'#DyO!(tQpO,5;dO!(|QpO,5;dO%[QlO,5;dOOQ['#FT'#FTOOQ['#FV'#FVO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eOOQ['#FZ'#FZO!)[QlO,5;tOOQ!0Lf,5;y,5;yOOQ!0Lf,5;z,5;zOOQ!0Lf,5;|,5;|O%[QlO'#IpO!+_Q!0LrO,5<iO%[QlO,5;eO!&zQMhO,5;eO!+|QMhO,5;eO!-nQMhO'#E^O%[QlO,5;wOOQ!0Lf,5;{,5;{O!-uQ,UO'#FjO!.rQ,UO'#KXO!.^Q,UO'#KXO!.yQ,UO'#KXOOQO'#KX'#KXO!/_Q,UO,5<SOOOW,5<`,5<`O!/pQlO'#FvOOOW'#Io'#IoO7VO7dO,5<QO!/wQ,UO'#FxOOQ!0Lf,5<Q,5<QO!0hQ$IUO'#CyOOQ!0Lh'#C}'#C}O!0{O#@ItO'#DRO!1iQMjO,5<eO!1pQ`O,5<hO!3YQ(CWO'#GXO!3jQ`O'#GYO!3oQ`O'#GYO!5_Q(CWO'#G^O!6dQpO'#GbOOQO'#Gn'#GnO!,TQMhO'#GmOOQO'#Gp'#GpO!,TQMhO'#GoO!7VQ$IUO'#JlOOQ!0Lh'#Jl'#JlO!7aQ`O'#JkO!7oQ`O'#JjO!7wQ`O'#CuOOQ!0Lh'#C{'#C{O!8YQ`O'#C}OOQ!0Lh'#DV'#DVOOQ!0Lh'#DX'#DXO!8_Q`O,5<eO1SQ`O'#DZO!,TQMhO'#GPO!,TQMhO'#GRO!8gQ`O'#GTO!8lQ`O'#GUO!3oQ`O'#G[O!,TQMhO'#GaO<]Q`O'#JkO!8qQ`O'#EqO!9`Q`O,5<gOOQ!0Lb'#Cr'#CrO!9hQ`O'#ErO!:bQpO'#EsOOQ!0Lb'#KR'#KRO!:iQ!0LrO'#KaO9uQ!0LrO,5=cO`QlO,5>tOOQ['#Jh'#JhOOQ[,5>u,5>uOOQ[-E<]-E<]O!<hQ!0MxO,5:bO!:]QpO,5:`O!?RQ!0MxO,5:jO%[QlO,5:jO!AiQ!0MxO,5:lOOQO,5@z,5@zO!BYQMhO,5=_O!BhQ!0LrO'#JiO9`Q`O'#JiO!ByQ!0LrO,59ZO!CUQpO,59ZO!C^QMhO,59ZO:dQMhO,59ZO!CiQ`O,5;ZO!CqQ`O'#HbO!DVQ`O'#KdO%[QlO,5;}O!:]QpO,5<PO!D_Q`O,5=zO!DdQ`O,5=zO!DiQ`O,5=zO!DwQ`O,5=zO9uQ!0LrO,5=zO<]Q`O,5=jOOQO'#Cy'#CyO!EOQpO,5=gO!EWQMhO,5=hO!EcQ`O,5=jO!EhQ!bO,5=mO!EpQ`O'#K`O?YQ`O'#HWO9kQ`O'#HYO!EuQ`O'#HYO:dQMhO'#H[O!EzQ`O'#H[OOQ[,5=p,5=pO!FPQ`O'#H]O!FbQ`O'#CoO!FgQ`O,59PO!FqQ`O,59PO!HvQlO,59POOQ[,59P,59PO!IWQ!0LrO,59PO%[QlO,59PO!KcQlO'#HeOOQ['#Hf'#HfOOQ['#Hg'#HgO`QlO,5=}O!KyQ`O,5=}O`QlO,5>TO`QlO,5>VO!LOQ`O,5>XO`QlO,5>ZO!LTQ`O,5>^O!LYQlO,5>dOOQ[,5>j,5>jO%[QlO,5>jO9uQ!0LrO,5>lOOQ[,5>n,5>nO#!dQ`O,5>nOOQ[,5>p,5>pO#!dQ`O,5>pOOQ[,5>r,5>rO##QQpO'#D_O%[QlO'#JvO##sQpO'#JvO##}QpO'#DmO#$`QpO'#DmO#&qQlO'#DmO#&xQ`O'#JuO#'QQ`O,5:WO#'VQ`O'#EtO#'eQ`O'#KUO#'mQ`O,5;_O#'rQpO'#DmO#(PQpO'#EVOOQ!0Lf,5:o,5:oO%[QlO,5:oO#(WQ`O,5:oO?YQ`O,5;YO!CUQpO,5;YO!C^QMhO,5;YO:dQMhO,5;YO#(`Q`O,5@bO#(eQ07dO,5:sOOQO-E<f-E<fO#)kQ!0MSO,5;RODWQpO,5:rO#)uQpO,5:rODWQpO,5;RO!ByQ!0LrO,5:rOOQ!0Lb'#Ej'#EjOOQO,5;R,5;RO%[QlO,5;RO#*SQ!0LrO,5;RO#*_Q!0LrO,5;RO!CUQpO,5:rOOQO,5;X,5;XO#*mQ!0LrO,5;RPOOO'#I^'#I^P#+RO&2DjO,58|POOO,58|,58|OOOO-E<^-E<^OOQ!0Lh1G.p1G.pOOOO-E<_-E<_OOOO,59},59}O#+^Q!bO,59}OOOO-E<a-E<aOOQ!0Lf1G/g1G/gO#+cQ!fO,5?OO+}QlO,5?OOOQO,5?U,5?UO#+mQlO'#IdOOQO-E<b-E<bO#+zQ`O,5@`O#,SQ!fO,5@`O#,ZQ`O,5@nOOQ!0Lf1G/m1G/mO%[QlO,5@oO#,cQ`O'#IjOOQO-E<h-E<hO#,ZQ`O,5@nOOQ!0Lb1G0x1G0xOOQ!0Ln1G/x1G/xOOQ!0Ln1G0Y1G0YO%[QlO,5@lO#,wQ!0LrO,5@lO#-YQ!0LrO,5@lO#-aQ`O,5@kO9eQ`O,5@kO#-iQ`O,5@kO#-wQ`O'#ImO#-aQ`O,5@kOOQ!0Lb1G0w1G0wO!(tQpO,5:uO!)PQpO,5:uOOQS,5:w,5:wO#.iQdO,5:wO#.qQMhO1G2yO9kQ`O1G2yOOQ!0Lf1G0u1G0uO#/PQ!0MxO1G0uO#0UQ!0MvO,5;VOOQ!0Lh'#GW'#GWO#0rQ!0MzO'#JlO!$wQlO1G0uO#2}Q!fO'#JwO%[QlO'#JwO#3XQ`O,5:eOOQ!0Lh'#D_'#D_OOQ!0Lf1G1O1G1OO%[QlO1G1OOOQ!0Lf1G1f1G1fO#3^Q`O1G1OO#5rQ!0MxO1G1PO#5yQ!0MxO1G1PO#8aQ!0MxO1G1PO#8hQ!0MxO1G1PO#;OQ!0MxO1G1PO#=fQ!0MxO1G1PO#=mQ!0MxO1G1PO#=tQ!0MxO1G1PO#@[Q!0MxO1G1PO#@cQ!0MxO1G1PO#BpQ?MtO'#CiO#DkQ?MtO1G1`O#DrQ?MtO'#JsO#EVQ!0MxO,5?[OOQ!0Lb-E<n-E<nO#GdQ!0MxO1G1PO#HaQ!0MzO1G1POOQ!0Lf1G1P1G1PO#IdQMjO'#J|O#InQ`O,5:xO#IsQ!0MxO1G1cO#JgQ,UO,5<WO#JoQ,UO,5<XO#JwQ,UO'#FoO#K`Q`O'#FnOOQO'#KY'#KYOOQO'#In'#InO#KeQ,UO1G1nOOQ!0Lf1G1n1G1nOOOW1G1y1G1yO#KvQ?MtO'#JrO#LQQ`O,5<bO!)[QlO,5<bOOOW-E<m-E<mOOQ!0Lf1G1l1G1lO#LVQpO'#KXOOQ!0Lf,5<d,5<dO#L_QpO,5<dO#LdQMhO'#DTOOOO'#Ib'#IbO#LkO#@ItO,59mOOQ!0Lh,59m,59mO%[QlO1G2PO!8lQ`O'#IrO#LvQ`O,5<zOOQ!0Lh,5<w,5<wO!,TQMhO'#IuO#MdQMjO,5=XO!,TQMhO'#IwO#NVQMjO,5=ZO!&zQMhO,5=]OOQO1G2S1G2SO#NaQ!dO'#CrO#NtQ(CWO'#ErO$ |QpO'#GbO$!dQ!dO,5<sO$!kQ`O'#K[O9eQ`O'#K[O$!yQ`O,5<uO$#aQ!dO'#C{O!,TQMhO,5<tO$#kQ`O'#GZO$$PQ`O,5<tO$$UQ!dO'#GWO$$cQ!dO'#K]O$$mQ`O'#K]O!&zQMhO'#K]O$$rQ`O,5<xO$$wQlO'#JvO$%RQpO'#GcO#$`QpO'#GcO$%dQ`O'#GgO!3oQ`O'#GkO$%iQ!0LrO'#ItO$%tQpO,5<|OOQ!0Lp,5<|,5<|O$%{QpO'#GcO$&YQpO'#GdO$&kQpO'#GdO$&pQMjO,5=XO$'QQMjO,5=ZOOQ!0Lh,5=^,5=^O!,TQMhO,5@VO!,TQMhO,5@VO$'bQ`O'#IyO$'vQ`O,5@UO$(OQ`O,59aOOQ!0Lh,59i,59iO$(TQ`O,5@VO$)TQ$IYO,59uOOQ!0Lh'#Jp'#JpO$)vQMjO,5<kO$*iQMjO,5<mO@zQ`O,5<oOOQ!0Lh,5<p,5<pO$*sQ`O,5<vO$*xQMjO,5<{O$+YQ`O'#KPO!$wQlO1G2RO$+_Q`O1G2RO9eQ`O'#KSO9eQ`O'#EtO%[QlO'#EtO9eQ`O'#I{O$+dQ!0LrO,5@{OOQ[1G2}1G2}OOQ[1G4`1G4`OOQ!0Lf1G/|1G/|OOQ!0Lf1G/z1G/zO$-fQ!0MxO1G0UOOQ[1G2y1G2yO!&zQMhO1G2yO%[QlO1G2yO#.tQ`O1G2yO$/jQMhO'#EkOOQ!0Lb,5@T,5@TO$/wQ!0LrO,5@TOOQ[1G.u1G.uO!ByQ!0LrO1G.uO!CUQpO1G.uO!C^QMhO1G.uO$0YQ`O1G0uO$0_Q`O'#CiO$0jQ`O'#KeO$0rQ`O,5=|O$0wQ`O'#KeO$0|Q`O'#KeO$1[Q`O'#JRO$1jQ`O,5AOO$1rQ!fO1G1iOOQ!0Lf1G1k1G1kO9kQ`O1G3fO@zQ`O1G3fO$1yQ`O1G3fO$2OQ`O1G3fO!DiQ`O1G3fO9uQ!0LrO1G3fOOQ[1G3f1G3fO!EcQ`O1G3UO!&zQMhO1G3RO$2TQ`O1G3ROOQ[1G3S1G3SO!&zQMhO1G3SO$2YQ`O1G3SO$2bQpO'#HQOOQ[1G3U1G3UO!6_QpO'#I}O!EhQ!bO1G3XOOQ[1G3X1G3XOOQ[,5=r,5=rO$2jQMhO,5=tO9kQ`O,5=tO$%dQ`O,5=vO9`Q`O,5=vO!CUQpO,5=vO!C^QMhO,5=vO:dQMhO,5=vO$2xQ`O'#KcO$3TQ`O,5=wOOQ[1G.k1G.kO$3YQ!0LrO1G.kO@zQ`O1G.kO$3eQ`O1G.kO9uQ!0LrO1G.kO$5mQ!fO,5AQO$5zQ`O,5AQO9eQ`O,5AQO$6VQlO,5>PO$6^Q`O,5>POOQ[1G3i1G3iO`QlO1G3iOOQ[1G3o1G3oOOQ[1G3q1G3qO?TQ`O1G3sO$6cQlO1G3uO$:gQlO'#HtOOQ[1G3x1G3xO$:tQ`O'#HzO?YQ`O'#H|OOQ[1G4O1G4OO$:|QlO1G4OO9uQ!0LrO1G4UOOQ[1G4W1G4WOOQ!0Lb'#G_'#G_O9uQ!0LrO1G4YO9uQ!0LrO1G4[O$?TQ`O,5@bO!)[QlO,5;`O9eQ`O,5;`O?YQ`O,5:XO!)[QlO,5:XO!CUQpO,5:XO$?YQ?MtO,5:XOOQO,5;`,5;`O$?dQpO'#IeO$?zQ`O,5@aOOQ!0Lf1G/r1G/rO$@SQpO'#IkO$@^Q`O,5@pOOQ!0Lb1G0y1G0yO#$`QpO,5:XOOQO'#Ig'#IgO$@fQpO,5:qOOQ!0Ln,5:q,5:qO#(ZQ`O1G0ZOOQ!0Lf1G0Z1G0ZO%[QlO1G0ZOOQ!0Lf1G0t1G0tO?YQ`O1G0tO!CUQpO1G0tO!C^QMhO1G0tOOQ!0Lb1G5|1G5|O!ByQ!0LrO1G0^OOQO1G0m1G0mO%[QlO1G0mO$@mQ!0LrO1G0mO$@xQ!0LrO1G0mO!CUQpO1G0^ODWQpO1G0^O$AWQ!0LrO1G0mOOQO1G0^1G0^O$AlQ!0MxO1G0mPOOO-E<[-E<[POOO1G.h1G.hOOOO1G/i1G/iO$AvQ!bO,5<iO$BOQ!fO1G4jOOQO1G4p1G4pO%[QlO,5?OO$BYQ`O1G5zO$BbQ`O1G6YO$BjQ!fO1G6ZO9eQ`O,5?UO$BtQ!0MxO1G6WO%[QlO1G6WO$CUQ!0LrO1G6WO$CgQ`O1G6VO$CgQ`O1G6VO9eQ`O1G6VO$CoQ`O,5?XO9eQ`O,5?XOOQO,5?X,5?XO$DTQ`O,5?XO$+YQ`O,5?XOOQO-E<k-E<kOOQS1G0a1G0aOOQS1G0c1G0cO#.lQ`O1G0cOOQ[7+(e7+(eO!&zQMhO7+(eO%[QlO7+(eO$DcQ`O7+(eO$DnQMhO7+(eO$D|Q!0MzO,5=XO$GXQ!0MzO,5=ZO$IdQ!0MzO,5=XO$KuQ!0MzO,5=ZO$NWQ!0MzO,59uO%!]Q!0MzO,5<kO%$hQ!0MzO,5<mO%&sQ!0MzO,5<{OOQ!0Lf7+&a7+&aO%)UQ!0MxO7+&aO%)xQlO'#IfO%*VQ`O,5@cO%*_Q!fO,5@cOOQ!0Lf1G0P1G0PO%*iQ`O7+&jOOQ!0Lf7+&j7+&jO%*nQ?MtO,5:fO%[QlO7+&zO%*xQ?MtO,5:bO%+VQ?MtO,5:jO%+aQ?MtO,5:lO%+kQMhO'#IiO%+uQ`O,5@hOOQ!0Lh1G0d1G0dOOQO1G1r1G1rOOQO1G1s1G1sO%+}Q!jO,5<ZO!)[QlO,5<YOOQO-E<l-E<lOOQ!0Lf7+'Y7+'YOOOW7+'e7+'eOOOW1G1|1G1|O%,YQ`O1G1|OOQ!0Lf1G2O1G2OOOOO,59o,59oO%,_Q!dO,59oOOOO-E<`-E<`OOQ!0Lh1G/X1G/XO%,fQ!0MxO7+'kOOQ!0Lh,5?^,5?^O%-YQMhO1G2fP%-aQ`O'#IrPOQ!0Lh-E<p-E<pO%-}QMjO,5?aOOQ!0Lh-E<s-E<sO%.pQMjO,5?cOOQ!0Lh-E<u-E<uO%.zQ!dO1G2wO%/RQ!dO'#CrO%/iQMhO'#KSO$$wQlO'#JvOOQ!0Lh1G2_1G2_O%/sQ`O'#IqO%0[Q`O,5@vO%0[Q`O,5@vO%0dQ`O,5@vO%0oQ`O,5@vOOQO1G2a1G2aO%0}QMjO1G2`O$+YQ`O'#K[O!,TQMhO1G2`O%1_Q(CWO'#IsO%1lQ`O,5@wO!&zQMhO,5@wO%1tQ!dO,5@wOOQ!0Lh1G2d1G2dO%4UQ!fO'#CiO%4`Q`O,5=POOQ!0Lb,5<},5<}O%4hQpO,5<}OOQ!0Lb,5=O,5=OOCwQ`O,5<}O%4sQpO,5<}OOQ!0Lb,5=R,5=RO$+YQ`O,5=VOOQO,5?`,5?`OOQO-E<r-E<rOOQ!0Lp1G2h1G2hO#$`QpO,5<}O$$wQlO,5=PO%5RQ`O,5=OO%5^QpO,5=OO!,TQMhO'#IuO%6WQMjO1G2sO!,TQMhO'#IwO%6yQMjO1G2uO%7TQMjO1G5qO%7_QMjO1G5qOOQO,5?e,5?eOOQO-E<w-E<wOOQO1G.{1G.{O!,TQMhO1G5qO!,TQMhO1G5qO!:]QpO,59wO%[QlO,59wOOQ!0Lh,5<j,5<jO%7lQ`O1G2ZO!,TQMhO1G2bO%7qQ!0MxO7+'mOOQ!0Lf7+'m7+'mO!$wQlO7+'mO%8eQ`O,5;`OOQ!0Lb,5?g,5?gOOQ!0Lb-E<y-E<yO%8jQ!dO'#K^O#(ZQ`O7+(eO4UQ!fO7+(eO$DfQ`O7+(eO%8tQ!0MvO'#CiO%9XQ!0MvO,5=SO%9lQ`O,5=SO%9tQ`O,5=SOOQ!0Lb1G5o1G5oOOQ[7+$a7+$aO!ByQ!0LrO7+$aO!CUQpO7+$aO!$wQlO7+&aO%9yQ`O'#JQO%:bQ`O,5APOOQO1G3h1G3hO9kQ`O,5APO%:bQ`O,5APO%:jQ`O,5APOOQO,5?m,5?mOOQO-E=P-E=POOQ!0Lf7+'T7+'TO%:oQ`O7+)QO9uQ!0LrO7+)QO9kQ`O7+)QO@zQ`O7+)QO%:tQ`O7+)QOOQ[7+)Q7+)QOOQ[7+(p7+(pO%:yQ!0MvO7+(mO!&zQMhO7+(mO!E^Q`O7+(nOOQ[7+(n7+(nO!&zQMhO7+(nO%;TQ`O'#KbO%;`Q`O,5=lOOQO,5?i,5?iOOQO-E<{-E<{OOQ[7+(s7+(sO%<rQpO'#HZOOQ[1G3`1G3`O!&zQMhO1G3`O%[QlO1G3`O%<yQ`O1G3`O%=UQMhO1G3`O9uQ!0LrO1G3bO$%dQ`O1G3bO9`Q`O1G3bO!CUQpO1G3bO!C^QMhO1G3bO%=dQ`O'#JPO%=xQ`O,5@}O%>QQpO,5@}OOQ!0Lb1G3c1G3cOOQ[7+$V7+$VO@zQ`O7+$VO9uQ!0LrO7+$VO%>]Q`O7+$VO%[QlO1G6lO%[QlO1G6mO%>bQ!0LrO1G6lO%>lQlO1G3kO%>sQ`O1G3kO%>xQlO1G3kOOQ[7+)T7+)TO9uQ!0LrO7+)_O`QlO7+)aOOQ['#Kh'#KhOOQ['#JS'#JSO%?PQlO,5>`OOQ[,5>`,5>`O%[QlO'#HuO%?^Q`O'#HwOOQ[,5>f,5>fO9eQ`O,5>fOOQ[,5>h,5>hOOQ[7+)j7+)jOOQ[7+)p7+)pOOQ[7+)t7+)tOOQ[7+)v7+)vO%?cQpO1G5|O%?}Q?MtO1G0zO%@XQ`O1G0zOOQO1G/s1G/sO%@dQ?MtO1G/sO?YQ`O1G/sO!)[QlO'#DmOOQO,5?P,5?POOQO-E<c-E<cOOQO,5?V,5?VOOQO-E<i-E<iO!CUQpO1G/sOOQO-E<e-E<eOOQ!0Ln1G0]1G0]OOQ!0Lf7+%u7+%uO#(ZQ`O7+%uOOQ!0Lf7+&`7+&`O?YQ`O7+&`O!CUQpO7+&`OOQO7+%x7+%xO$AlQ!0MxO7+&XOOQO7+&X7+&XO%[QlO7+&XO%@nQ!0LrO7+&XO!ByQ!0LrO7+%xO!CUQpO7+%xO%@yQ!0LrO7+&XO%AXQ!0MxO7++rO%[QlO7++rO%AiQ`O7++qO%AiQ`O7++qOOQO1G4s1G4sO9eQ`O1G4sO%AqQ`O1G4sOOQS7+%}7+%}O#(ZQ`O<<LPO4UQ!fO<<LPO%BPQ`O<<LPOOQ[<<LP<<LPO!&zQMhO<<LPO%[QlO<<LPO%BXQ`O<<LPO%BdQ!0MzO,5?aO%DoQ!0MzO,5?cO%FzQ!0MzO1G2`O%I]Q!0MzO1G2sO%KhQ!0MzO1G2uO%MsQ!fO,5?QO%[QlO,5?QOOQO-E<d-E<dO%M}Q`O1G5}OOQ!0Lf<<JU<<JUO%NVQ?MtO1G0uO&!^Q?MtO1G1PO&!eQ?MtO1G1PO&$fQ?MtO1G1PO&$mQ?MtO1G1PO&&nQ?MtO1G1PO&(oQ?MtO1G1PO&(vQ?MtO1G1PO&(}Q?MtO1G1PO&+OQ?MtO1G1PO&+VQ?MtO1G1PO&+^Q!0MxO<<JfO&-UQ?MtO1G1PO&.RQ?MvO1G1PO&/UQ?MvO'#JlO&1[Q?MtO1G1cO&1iQ?MtO1G0UO&1sQMjO,5?TOOQO-E<g-E<gO!)[QlO'#FqOOQO'#KZ'#KZOOQO1G1u1G1uO&1}Q`O1G1tO&2SQ?MtO,5?[OOOW7+'h7+'hOOOO1G/Z1G/ZO&2^Q!dO1G4xOOQ!0Lh7+(Q7+(QP!&zQMhO,5?^O!,TQMhO7+(cO&2eQ`O,5?]O9eQ`O,5?]O$+YQ`O,5?]OOQO-E<o-E<oO&2sQ`O1G6bO&2sQ`O1G6bO&2{Q`O1G6bO&3WQMjO7+'zO&3hQ!dO,5?_O&3rQ`O,5?_O!&zQMhO,5?_OOQO-E<q-E<qO&3wQ!dO1G6cO&4RQ`O1G6cO&4ZQ`O1G2kO!&zQMhO1G2kOOQ!0Lb1G2i1G2iOOQ!0Lb1G2j1G2jO%4hQpO1G2iO!CUQpO1G2iOCwQ`O1G2iOOQ!0Lb1G2q1G2qO&4`QpO1G2iO&4nQ`O1G2kO$+YQ`O1G2jOCwQ`O1G2jO$$wQlO1G2kO&4vQ`O1G2jO&5jQMjO,5?aOOQ!0Lh-E<t-E<tO&6]QMjO,5?cOOQ!0Lh-E<v-E<vO!,TQMhO7++]O&6gQMjO7++]O&6qQMjO7++]OOQ!0Lh1G/c1G/cO&7OQ`O1G/cOOQ!0Lh7+'u7+'uO&7TQMjO7+'|O&7eQ!0MxO<<KXOOQ!0Lf<<KX<<KXO&8XQ`O1G0zO!&zQMhO'#IzO&8^Q`O,5@xO&:`Q!fO<<LPO!&zQMhO1G2nO&:gQ!0LrO1G2nOOQ[<<G{<<G{O!ByQ!0LrO<<G{O&:xQ!0MxO<<I{OOQ!0Lf<<I{<<I{OOQO,5?l,5?lO&;lQ`O,5?lO&;qQ`O,5?lOOQO-E=O-E=OO&<PQ`O1G6kO&<PQ`O1G6kO9kQ`O1G6kO@zQ`O<<LlOOQ[<<Ll<<LlO&<XQ`O<<LlO9uQ!0LrO<<LlO9kQ`O<<LlOOQ[<<LX<<LXO%:yQ!0MvO<<LXOOQ[<<LY<<LYO!E^Q`O<<LYO&<^QpO'#I|O&<iQ`O,5@|O!)[QlO,5@|OOQ[1G3W1G3WOOQO'#JO'#JOO9uQ!0LrO'#JOO&<qQpO,5=uOOQ[,5=u,5=uO&<xQpO'#EgO&=PQpO'#GeO&=UQ`O7+(zO&=ZQ`O7+(zOOQ[7+(z7+(zO!&zQMhO7+(zO%[QlO7+(zO&=cQ`O7+(zOOQ[7+(|7+(|O9uQ!0LrO7+(|O$%dQ`O7+(|O9`Q`O7+(|O!CUQpO7+(|O&=nQ`O,5?kOOQO-E<}-E<}OOQO'#H^'#H^O&=yQ`O1G6iO9uQ!0LrO<<GqOOQ[<<Gq<<GqO@zQ`O<<GqO&>RQ`O7+,WO&>WQ`O7+,XO%[QlO7+,WO%[QlO7+,XOOQ[7+)V7+)VO&>]Q`O7+)VO&>bQlO7+)VO&>iQ`O7+)VOOQ[<<Ly<<LyOOQ[<<L{<<L{OOQ[-E=Q-E=QOOQ[1G3z1G3zO&>nQ`O,5>aOOQ[,5>c,5>cO&>sQ`O1G4QO9eQ`O7+&fO!)[QlO7+&fOOQO7+%_7+%_O&>xQ?MtO1G6ZO?YQ`O7+%_OOQ!0Lf<<Ia<<IaOOQ!0Lf<<Iz<<IzO?YQ`O<<IzOOQO<<Is<<IsO$AlQ!0MxO<<IsO%[QlO<<IsOOQO<<Id<<IdO!ByQ!0LrO<<IdO&?SQ!0LrO<<IsO&?_Q!0MxO<= ^O&?oQ`O<= ]OOQO7+*_7+*_O9eQ`O7+*_OOQ[ANAkANAkO&?wQ!fOANAkO!&zQMhOANAkO#(ZQ`OANAkO4UQ!fOANAkO&@OQ`OANAkO%[QlOANAkO&@WQ!0MzO7+'zO&BiQ!0MzO,5?aO&DtQ!0MzO,5?cO&GPQ!0MzO7+'|O&IbQ!fO1G4lO&IlQ?MtO7+&aO&KpQ?MvO,5=XO&MwQ?MvO,5=ZO&NXQ?MvO,5=XO&NiQ?MvO,5=ZO&NyQ?MvO,59uO'#PQ?MvO,5<kO'%SQ?MvO,5<mO''hQ?MvO,5<{O')^Q?MtO7+'kO')kQ?MtO7+'mO')xQ`O,5<]OOQO7+'`7+'`OOQ!0Lh7+*d7+*dO')}QMjO<<K}OOQO1G4w1G4wO'*UQ`O1G4wO'*aQ`O1G4wO'*oQ`O7++|O'*oQ`O7++|O!&zQMhO1G4yO'*wQ!dO1G4yO'+RQ`O7++}O'+ZQ`O7+(VO'+fQ!dO7+(VOOQ!0Lb7+(T7+(TOOQ!0Lb7+(U7+(UO!CUQpO7+(TOCwQ`O7+(TO'+pQ`O7+(VO!&zQMhO7+(VO$+YQ`O7+(UO'+uQ`O7+(VOCwQ`O7+(UO'+}QMjO<<NwO!,TQMhO<<NwOOQ!0Lh7+$}7+$}O',XQ!dO,5?fOOQO-E<x-E<xO',cQ!0MvO7+(YO!&zQMhO7+(YOOQ[AN=gAN=gO9kQ`O1G5WOOQO1G5W1G5WO',sQ`O1G5WO',xQ`O7+,VO',xQ`O7+,VO9uQ!0LrOANBWO@zQ`OANBWOOQ[ANBWANBWO'-QQ`OANBWOOQ[ANAsANAsOOQ[ANAtANAtO'-VQ`O,5?hOOQO-E<z-E<zO'-bQ?MtO1G6hOOQO,5?j,5?jOOQO-E<|-E<|OOQ[1G3a1G3aO'-lQ`O,5=POOQ[<<Lf<<LfO!&zQMhO<<LfO&=UQ`O<<LfO'-qQ`O<<LfO%[QlO<<LfOOQ[<<Lh<<LhO9uQ!0LrO<<LhO$%dQ`O<<LhO9`Q`O<<LhO'-yQpO1G5VO'.UQ`O7+,TOOQ[AN=]AN=]O9uQ!0LrOAN=]OOQ[<= r<= rOOQ[<= s<= sO'.^Q`O<= rO'.cQ`O<= sOOQ[<<Lq<<LqO'.hQ`O<<LqO'.mQlO<<LqOOQ[1G3{1G3{O?YQ`O7+)lO'.tQ`O<<JQO'/PQ?MtO<<JQOOQO<<Hy<<HyOOQ!0LfAN?fAN?fOOQOAN?_AN?_O$AlQ!0MxOAN?_OOQOAN?OAN?OO%[QlOAN?_OOQO<<My<<MyOOQ[G27VG27VO!&zQMhOG27VO#(ZQ`OG27VO'/ZQ!fOG27VO4UQ!fOG27VO'/bQ`OG27VO'/jQ?MtO<<JfO'/wQ?MvO1G2`O'1mQ?MvO,5?aO'3pQ?MvO,5?cO'5sQ?MvO1G2sO'7vQ?MvO1G2uO'9yQ?MtO<<KXO':WQ?MtO<<I{OOQO1G1w1G1wO!,TQMhOANAiOOQO7+*c7+*cO':eQ`O7+*cO':pQ`O<= hO':xQ!dO7+*eOOQ!0Lb<<Kq<<KqO$+YQ`O<<KqOCwQ`O<<KqO';SQ`O<<KqO!&zQMhO<<KqOOQ!0Lb<<Ko<<KoO!CUQpO<<KoO';_Q!dO<<KqOOQ!0Lb<<Kp<<KpO';iQ`O<<KqO!&zQMhO<<KqO$+YQ`O<<KpO';nQMjOANDcO';xQ!0MvO<<KtOOQO7+*r7+*rO9kQ`O7+*rO'<YQ`O<= qOOQ[G27rG27rO9uQ!0LrOG27rO@zQ`OG27rO!)[QlO1G5SO'<bQ`O7+,SO'<jQ`O1G2kO&=UQ`OANBQOOQ[ANBQANBQO!&zQMhOANBQO'<oQ`OANBQOOQ[ANBSANBSO9uQ!0LrOANBSO$%dQ`OANBSOOQO'#H_'#H_OOQO7+*q7+*qOOQ[G22wG22wOOQ[ANE^ANE^OOQ[ANE_ANE_OOQ[ANB]ANB]O'<wQ`OANB]OOQ[<<MW<<MWO!)[QlOAN?lOOQOG24yG24yO$AlQ!0MxOG24yO#(ZQ`OLD,qOOQ[LD,qLD,qO!&zQMhOLD,qO'<|Q!fOLD,qO'=TQ?MvO7+'zO'>yQ?MvO,5?aO'@|Q?MvO,5?cO'CPQ?MvO7+'|O'DuQMjOG27TOOQO<<M}<<M}OOQ!0LbANA]ANA]O$+YQ`OANA]OCwQ`OANA]O'EVQ!dOANA]OOQ!0LbANAZANAZO'E^Q`OANA]O!&zQMhOANA]O'EiQ!dOANA]OOQ!0LbANA[ANA[OOQO<<N^<<N^OOQ[LD-^LD-^O9uQ!0LrOLD-^O'EsQ?MtO7+*nOOQO'#Gf'#GfOOQ[G27lG27lO&=UQ`OG27lO!&zQMhOG27lOOQ[G27nG27nO9uQ!0LrOG27nOOQ[G27wG27wO'E}Q?MtOG25WOOQOLD*eLD*eOOQ[!$(!]!$(!]O#(ZQ`O!$(!]O!&zQMhO!$(!]O'FXQ!0MzOG27TOOQ!0LbG26wG26wO$+YQ`OG26wO'HjQ`OG26wOCwQ`OG26wO'HuQ!dOG26wO!&zQMhOG26wOOQ[!$(!x!$(!xOOQ[LD-WLD-WO&=UQ`OLD-WOOQ[LD-YLD-YOOQ[!)9Ew!)9EwO#(ZQ`O!)9EwOOQ!0LbLD,cLD,cO$+YQ`OLD,cOCwQ`OLD,cO'H|Q`OLD,cO'IXQ!dOLD,cOOQ[!$(!r!$(!rOOQ[!.K;c!.K;cO'I`Q?MvOG27TOOQ!0Lb!$( }!$( }O$+YQ`O!$( }OCwQ`O!$( }O'KUQ`O!$( }OOQ!0Lb!)9Ei!)9EiO$+YQ`O!)9EiOCwQ`O!)9EiOOQ!0Lb!.K;T!.K;TO$+YQ`O!.K;TOOQ!0Lb!4/0o!4/0oO!)[QlO'#DzO1PQ`O'#EXO'KaQ!fO'#JrO'KhQ!L^O'#DvO'KoQlO'#EOO'KvQ!fO'#CiO'N^Q!fO'#CiO!)[QlO'#EQO'NnQlO,5;ZO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO'#IpO(!qQ`O,5<iO!)[QlO,5;eO(!yQMhO,5;eO($dQMhO,5;eO!)[QlO,5;wO!&zQMhO'#GmO(!yQMhO'#GmO!&zQMhO'#GoO(!yQMhO'#GoO1SQ`O'#DZO1SQ`O'#DZO!&zQMhO'#GPO(!yQMhO'#GPO!&zQMhO'#GRO(!yQMhO'#GRO!&zQMhO'#GaO(!yQMhO'#GaO!)[QlO,5:jO($kQpO'#D_O($uQpO'#JvO!)[QlO,5@oO'NnQlO1G0uO(%PQ?MtO'#CiO!)[QlO1G2PO!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO(%ZQ!dO'#CrO!&zQMhO,5<tO(!yQMhO,5<tO'NnQlO1G2RO!)[QlO7+&zO!&zQMhO1G2`O(!yQMhO1G2`O!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO!&zQMhO1G2bO(!yQMhO1G2bO'NnQlO7+'mO'NnQlO7+&aO!&zQMhOANAiO(!yQMhOANAiO(%nQ`O'#EoO(%sQ`O'#EoO(%{Q`O'#F]O(&QQ`O'#EyO(&VQ`O'#KTO(&bQ`O'#KRO(&mQ`O,5;ZO(&rQMjO,5<eO(&yQ`O'#GYO('OQ`O'#GYO('TQ`O,5<eO(']Q`O,5<gO('eQ`O,5;ZO('mQ?MtO1G1`O('tQ`O,5<tO('yQ`O,5<tO((OQ`O,5<vO((TQ`O,5<vO((YQ`O1G2RO((_Q`O1G0uO((dQMjO<<K}O((kQMjO<<K}O((rQMhO'#F|O9`Q`O'#F{OAuQ`O'#EnO!)[QlO,5;tO!3oQ`O'#GYO!3oQ`O'#GYO!3oQ`O'#G[O!3oQ`O'#G[O!,TQMhO7+(cO!,TQMhO7+(cO%.zQ!dO1G2wO%.zQ!dO1G2wO!&zQMhO,5=]O!&zQMhO,5=]",
        stateData: "()x~O'|OS'}OSTOS(ORQ~OPYOQYOSfOY!VOaqOdzOeyOl!POpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!uwO!xxO!|]O$W|O$niO%h}O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO&W!WO&^!XO&`!YO&b!ZO&d![O&g!]O&m!^O&s!_O&u!`O&w!aO&y!bO&{!cO(TSO(VTO(YUO(aVO(o[O~OWtO~P`OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa!wOs!nO!S!oO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!xO#W!pO#X!pO#[!zO#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O(O!{O~OP]XR]X[]Xa]Xj]Xr]X!Q]X!S]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X'z]X(a]X(r]X(y]X(z]X~O!g%RX~P(qO_!}O(V#PO(W!}O(X#PO~O_#QO(X#PO(Y#PO(Z#QO~Ox#SO!U#TO(b#TO(c#VO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T<ZO(VTO(YUO(aVO(o[O~O![#ZO!]#WO!Y(hP!Y(vP~P+}O!^#cO~P`OPYOQYOSfOd!jOe!iOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(VTO(YUO(aVO(o[O~Op#mO![#iO!|]O#i#lO#j#iO(T<[O!k(sP~P.iO!l#oO(T#nO~O!x#sO!|]O%h#tO~O#k#uO~O!g#vO#k#uO~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!]$_O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa(fX'z(fX'w(fX!k(fX!Y(fX!_(fX%i(fX!g(fX~P1qO#S$dO#`$eO$Q$eOP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX!_(gX%i(gX~Oa(gX'z(gX'w(gX!Y(gX!k(gXv(gX!g(gX~P4UO#`$eO~O$]$hO$_$gO$f$mO~OSfO!_$nO$i$oO$k$qO~Oh%VOj%dOk%dOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T$sO(VTO(YUO(a$uO(y$}O(z%POg(^P~Ol%[O~P7eO!l%eO~O!S%hO!_%iO(T%gO~O!g%mO~Oa%nO'z%nO~O!Q%rO~P%[O(U!lO~P%[O%n%vO~P%[Oh%VO!l%eO(T%gO(U!lO~Oe%}O!l%eO(T%gO~Oj$RO~O!_&PO(T%gO(U!lO(VTO(YUO`)WP~O!Q&SO!l&RO%j&VO&T&WO~P;SO!x#sO~O%s&YO!S)SX!_)SX(T)SX~O(T&ZO~Ol!PO!u&`O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO~Od&eOe&dO!x&bO%h&cO%{&aO~P<bOd&hOeyOl!PO!_&gO!u&`O!xxO!|]O%h}O%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO~Ob&kO#`&nO%j&iO(U!lO~P=gO!l&oO!u&sO~O!l#oO~O!_XO~Oa%nO'x&{O'z%nO~Oa%nO'x'OO'z%nO~Oa%nO'x'QO'z%nO~O'w]X!Y]Xv]X!k]X&[]X!_]X%i]X!g]X~P(qO!b'_O!c'WO!d'WO(U!lO(VTO(YUO~Os'UO!S'TO!['XO(e'SO!^(iP!^(xP~P@nOn'bO!_'`O(T%gO~Oe'gO!l%eO(T%gO~O!Q&SO!l&RO~Os!nO!S!oO!|<VO#T!pO#U!pO#W!pO#X!pO(U!lO(VTO(YUO(e!mO(o!sO~O!b'mO!c'lO!d'lO#V!pO#['nO#]'nO~PBYOa%nOh%VO!g#vO!l%eO'z%nO(r'pO~O!p'tO#`'rO~PChOs!nO!S!oO(VTO(YUO(e!mO(o!sO~O!_XOs(mX!S(mX!b(mX!c(mX!d(mX!|(mX#T(mX#U(mX#V(mX#W(mX#X(mX#[(mX#](mX(U(mX(V(mX(Y(mX(e(mX(o(mX~O!c'lO!d'lO(U!lO~PDWO(P'xO(Q'xO(R'zO~O_!}O(V'|O(W!}O(X'|O~O_#QO(X'|O(Y'|O(Z#QO~Ov(OO~P%[Ox#SO!U#TO(b#TO(c(RO~O![(TO!Y'WX!Y'^X!]'WX!]'^X~P+}O!](VO!Y(hX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!](VO!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~O!Y(hX~PHRO!Y([O~O!Y(uX!](uX!g(uX!k(uX(r(uX~O#`(uX#k#dX!^(uX~PJUO#`(]O!Y(wX!](wX~O!](^O!Y(vX~O!Y(aO~O#`$eO~PJUO!^(bO~P`OR#zO!Q#yO!S#{O!l#xO(aVOP!na[!naj!nar!na!]!na!p!na#R!na#n!na#o!na#p!na#q!na#r!na#s!na#t!na#u!na#v!na#x!na#z!na#{!na(r!na(y!na(z!na~Oa!na'z!na'w!na!Y!na!k!nav!na!_!na%i!na!g!na~PKlO!k(cO~O!g#vO#`(dO(r'pO!](tXa(tX'z(tX~O!k(tX~PNXO!S%hO!_%iO!|]O#i(iO#j(hO(T%gO~O!](jO!k(sX~O!k(lO~O!S%hO!_%iO#j(hO(T%gO~OP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~O!g#vO!k(gX~P! uOR(nO!Q(mO!l#xO#S$dO!|!{a!S!{a~O!x!{a%h!{a!_!{a#i!{a#j!{a(T!{a~P!#vO!x(rO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~O#k(xO~O![(zO!k(kP~P%[O(e(|O(o[O~O!S)OO!l#xO(e(|O(o[O~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]$_Oa$qa'z$qa'w$qa!k$qa!Y$qa!_$qa%i$qa!g$qa~Ol)dO~P!&zOh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Og(pP~P!,TO!Q)iO!g)hO!_$^X$Z$^X$]$^X$_$^X$f$^X~O!g)hO!_({X$Z({X$]({X$_({X$f({X~O!Q)iO~P!.^O!Q)iO!_({X$Z({X$]({X$_({X$f({X~O!_)kO$Z)oO$])jO$_)jO$f)pO~O![)sO~P!)[O$]$hO$_$gO$f)wO~On$zX!Q$zX#S$zX'y$zX(y$zX(z$zX~OgmXg$zXnmX!]mX#`mX~P!0SOx)yO(b)zO(c)|O~On*VO!Q*OO'y*PO(y$}O(z%PO~Og)}O~P!1WOg*WO~Oh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S*YO!_*ZO!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op*`O![*^O(T*XO!k)OP~P!1uO#k*aO~O!l*bO~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T*dO(VTO(YUO(a$uO(y$}O(z%PO~O![*gO!Y)PP~P!3tOr*sOs!nO!S*iO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO(e!mO~O!^*pO~P!5iO#S$dOn(`X!Q(`X'y(`X(y(`X(z(`X!](`X#`(`X~Og(`X$O(`X~P!6kOn*xO#`*wOg(_X!](_X~O!]*yOg(^X~Oj%dOk%dOl%dO(T&ZOg(^P~Os*|O~Og)}O(T&ZO~O!l+SO~O(T(vO~Op+WO!S%hO![#iO!_%iO!|]O#i#lO#j#iO(T%gO!k(sP~O!g#vO#k+XO~O!S%hO![+ZO!](^O!_%iO(T%gO!Y(vP~Os'[O!S+]O![+[O(VTO(YUO(e(|O~O!^(xP~P!9|O!]+^Oa)TX'z)TX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa!ja!]!ja'z!ja'w!ja!Y!ja!k!jav!ja!_!ja%i!ja!g!ja~P!:tOR#zO!Q#yO!S#{O!l#xO(aVOP!ra[!raj!rar!ra!]!ra!p!ra#R!ra#n!ra#o!ra#p!ra#q!ra#r!ra#s!ra#t!ra#u!ra#v!ra#x!ra#z!ra#{!ra(r!ra(y!ra(z!ra~Oa!ra'z!ra'w!ra!Y!ra!k!rav!ra!_!ra%i!ra!g!ra~P!=[OR#zO!Q#yO!S#{O!l#xO(aVOP!ta[!taj!tar!ta!]!ta!p!ta#R!ta#n!ta#o!ta#p!ta#q!ta#r!ta#s!ta#t!ta#u!ta#v!ta#x!ta#z!ta#{!ta(r!ta(y!ta(z!ta~Oa!ta'z!ta'w!ta!Y!ta!k!tav!ta!_!ta%i!ta!g!ta~P!?rOh%VOn+gO!_'`O%i+fO~O!g+iOa(]X!_(]X'z(]X!](]X~Oa%nO!_XO'z%nO~Oh%VO!l%eO~Oh%VO!l%eO(T%gO~O!g#vO#k(xO~Ob+tO%j+uO(T+qO(VTO(YUO!^)XP~O!]+vO`)WX~O[+zO~O`+{O~O!_&PO(T%gO(U!lO`)WP~O%j,OO~P;SOh%VO#`,SO~Oh%VOn,VO!_$|O~O!_,XO~O!Q,ZO!_XO~O%n%vO~O!x,`O~Oe,eO~Ob,fO(T#nO(VTO(YUO!^)VP~Oe%}O~O%j!QO(T&ZO~P=gO[,kO`,jO~OPYOQYOSfOdzOeyOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!iuO!lZO!oYO!pYO!qYO!svO!xxO!|]O$niO%h}O(VTO(YUO(aVO(o[O~O!_!eO!u!gO$W!kO(T!dO~P!FyO`,jOa%nO'z%nO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa,pOl!OO!uwO%l!OO%m!OO%n!OO~P!IcO!l&oO~O&^,vO~O!_,xO~O&o,zO&q,{OP&laQ&laS&laY&laa&lad&lae&lal&lap&lar&las&lat&laz&la|&la!O&la!S&la!W&la!X&la!_&la!i&la!l&la!o&la!p&la!q&la!s&la!u&la!x&la!|&la$W&la$n&la%h&la%j&la%l&la%m&la%n&la%q&la%s&la%v&la%w&la%y&la&W&la&^&la&`&la&b&la&d&la&g&la&m&la&s&la&u&la&w&la&y&la&{&la'w&la(T&la(V&la(Y&la(a&la(o&la!^&la&e&lab&la&j&la~O(T-QO~Oh!eX!]!RX!^!RX!g!RX!g!eX!l!eX#`!RX~O!]!eX!^!eX~P#!iO!g-VO#`-UOh(jX!]#hX!^#hX!g(jX!l(jX~O!](jX!^(jX~P##[Oh%VO!g-XO!l%eO!]!aX!^!aX~Os!nO!S!oO(VTO(YUO(e!mO~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(VTO(YUO(aVO(o[O~O(T=QO~P#$qO!]-]O!^(iX~O!^-_O~O!g-VO#`-UO!]#hX!^#hX~O!]-`O!^(xX~O!^-bO~O!c-cO!d-cO(U!lO~P#$`O!^-fO~P'_On-iO!_'`O~O!Y-nO~Os!{a!b!{a!c!{a!d!{a#T!{a#U!{a#V!{a#W!{a#X!{a#[!{a#]!{a(U!{a(V!{a(Y!{a(e!{a(o!{a~P!#vO!p-sO#`-qO~PChO!c-uO!d-uO(U!lO~PDWOa%nO#`-qO'z%nO~Oa%nO!g#vO#`-qO'z%nO~Oa%nO!g#vO!p-sO#`-qO'z%nO(r'pO~O(P'xO(Q'xO(R-zO~Ov-{O~O!Y'Wa!]'Wa~P!:tO![.PO!Y'WX!]'WX~P%[O!](VO!Y(ha~O!Y(ha~PHRO!](^O!Y(va~O!S%hO![.TO!_%iO(T%gO!Y'^X!]'^X~O#`.VO!](ta!k(taa(ta'z(ta~O!g#vO~P#,wO!](jO!k(sa~O!S%hO!_%iO#j.ZO(T%gO~Op.`O!S%hO![.]O!_%iO!|]O#i._O#j.]O(T%gO!]'aX!k'aX~OR.dO!l#xO~Oh%VOn.gO!_'`O%i.fO~Oa#ci!]#ci'z#ci'w#ci!Y#ci!k#civ#ci!_#ci%i#ci!g#ci~P!:tOn>]O!Q*OO'y*PO(y$}O(z%PO~O#k#_aa#_a#`#_a'z#_a!]#_a!k#_a!_#_a!Y#_a~P#/sO#k(`XP(`XR(`X[(`Xa(`Xj(`Xr(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X'z(`X(a(`X(r(`X!k(`X!Y(`X'w(`Xv(`X!_(`X%i(`X!g(`X~P!6kO!].tO!k(kX~P!:tO!k.wO~O!Y.yO~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mia#mij#mir#mi!]#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#n#mi~P#3cO#n$OO~P#3cOP$[OR#zOr$aO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO[#mia#mij#mi!]#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#r#mi~P#6QO#r$QO~P#6QOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO(aVOa#mi!]#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#v#mi~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO(aVO(z#}Oa#mi!]#mi#z#mi#{#mi'z#mi(r#mi(y#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#x$UO~P#;VO#x#mi~P#;VO#v$SO~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO(aVO(y#|O(z#}Oa#mi!]#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#z#mi~P#={O#z$WO~P#={OP]XR]X[]Xj]Xr]X!Q]X!S]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X!]]X!^]X~O$O]X~P#@jOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO#z<gO#{<hO(aVO(r$YO(y#|O(z#}O~O$O.{O~P#BwO#S$dO#`<nO$Q<nO$O(gX!^(gX~P! uOa'da!]'da'z'da'w'da!k'da!Y'dav'da!_'da%i'da!g'da~P!:tO[#mia#mij#mir#mi!]#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO(y#mi(z#mi~P#EyOn>]O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P#EyO!]/POg(pX~P!1WOg/RO~Oa$Pi!]$Pi'z$Pi'w$Pi!Y$Pi!k$Piv$Pi!_$Pi%i$Pi!g$Pi~P!:tO$]/SO$_/SO~O$]/TO$_/TO~O!g)hO#`/UO!_$cX$Z$cX$]$cX$_$cX$f$cX~O![/VO~O!_)kO$Z/XO$])jO$_)jO$f/YO~O!]<iO!^(fX~P#BwO!^/ZO~O!g)hO$f({X~O$f/]O~Ov/^O~P!&zOx)yO(b)zO(c/aO~O!S/dO~O(y$}On%aa!Q%aa'y%aa(z%aa!]%aa#`%aa~Og%aa$O%aa~P#L{O(z%POn%ca!Q%ca'y%ca(y%ca!]%ca#`%ca~Og%ca$O%ca~P#MnO!]fX!gfX!kfX!k$zX(rfX~P!0SOp%WO![/mO!](^O(T/lO!Y(vP!Y)PP~P!1uOr*sO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO~Os<}O!S/nO![+[O!^*pO(e<|O!^(xP~P$ [O!k/oO~P#/sO!]/pO!g#vO(r'pO!k)OX~O!k/uO~OnoX!QoX'yoX(yoX(zoX~O!g#vO!koX~P$#OOp/wO!S%hO![*^O!_%iO(T%gO!k)OP~O#k/xO~O!Y$zX!]$zX!g%RX~P!0SO!]/yO!Y)PX~P#/sO!g/{O~O!Y/}O~OpkO(T0OO~P.iOh%VOr0TO!g#vO!l%eO(r'pO~O!g+iO~Oa%nO!]0XO'z%nO~O!^0ZO~P!5iO!c0[O!d0[O(U!lO~P#$`Os!nO!S0]O(VTO(YUO(e!mO~O#[0_O~Og%aa!]%aa#`%aa$O%aa~P!1WOg%ca!]%ca#`%ca$O%ca~P!1WOj%dOk%dOl%dO(T&ZOg'mX!]'mX~O!]*yOg(^a~Og0hO~On0jO#`0iOg(_a!](_a~OR0kO!Q0kO!S0lO#S$dOn}a'y}a(y}a(z}a!]}a#`}a~Og}a$O}a~P$(cO!Q*OO'y*POn$sa(y$sa(z$sa!]$sa#`$sa~Og$sa$O$sa~P$)_O!Q*OO'y*POn$ua(y$ua(z$ua!]$ua#`$ua~Og$ua$O$ua~P$*QO#k0oO~Og%Ta!]%Ta#`%Ta$O%Ta~P!1WO!g#vO~O#k0rO~O!]+^Oa)Ta'z)Ta~OR#zO!Q#yO!S#{O!l#xO(aVOP!ri[!rij!rir!ri!]!ri!p!ri#R!ri#n!ri#o!ri#p!ri#q!ri#r!ri#s!ri#t!ri#u!ri#v!ri#x!ri#z!ri#{!ri(r!ri(y!ri(z!ri~Oa!ri'z!ri'w!ri!Y!ri!k!riv!ri!_!ri%i!ri!g!ri~P$+oOh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op0{O%]0|O(T0zO~P$.VO!g+iOa(]a!_(]a'z(]a!](]a~O#k1SO~O[]X!]fX!^fX~O!]1TO!^)XX~O!^1VO~O[1WO~Ob1YO(T+qO(VTO(YUO~O!_&PO(T%gO`'uX!]'uX~O!]+vO`)Wa~O!k1]O~P!:tO[1`O~O`1aO~O#`1fO~On1iO!_$|O~O(e(|O!^)UP~Oh%VOn1rO!_1oO%i1qO~O[1|O!]1zO!^)VX~O!^1}O~O`2POa%nO'z%nO~O(T#nO(VTO(YUO~O#S$dO#`$eO$Q$eOP(gXR(gX[(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~Oj2SO&[2TOa(gX~P$3pOj2SO#`$eO&[2TO~Oa2VO~P%[Oa2XO~O&e2[OP&ciQ&ciS&ciY&cia&cid&cie&cil&cip&cir&cis&cit&ciz&ci|&ci!O&ci!S&ci!W&ci!X&ci!_&ci!i&ci!l&ci!o&ci!p&ci!q&ci!s&ci!u&ci!x&ci!|&ci$W&ci$n&ci%h&ci%j&ci%l&ci%m&ci%n&ci%q&ci%s&ci%v&ci%w&ci%y&ci&W&ci&^&ci&`&ci&b&ci&d&ci&g&ci&m&ci&s&ci&u&ci&w&ci&y&ci&{&ci'w&ci(T&ci(V&ci(Y&ci(a&ci(o&ci!^&cib&ci&j&ci~Ob2bO!^2`O&j2aO~P`O!_XO!l2dO~O&q,{OP&liQ&liS&liY&lia&lid&lie&lil&lip&lir&lis&lit&liz&li|&li!O&li!S&li!W&li!X&li!_&li!i&li!l&li!o&li!p&li!q&li!s&li!u&li!x&li!|&li$W&li$n&li%h&li%j&li%l&li%m&li%n&li%q&li%s&li%v&li%w&li%y&li&W&li&^&li&`&li&b&li&d&li&g&li&m&li&s&li&u&li&w&li&y&li&{&li'w&li(T&li(V&li(Y&li(a&li(o&li!^&li&e&lib&li&j&li~O!Y2jO~O!]!aa!^!aa~P#BwOs!nO!S!oO![2pO(e!mO!]'XX!^'XX~P@nO!]-]O!^(ia~O!]'_X!^'_X~P!9|O!]-`O!^(xa~O!^2wO~P'_Oa%nO#`3QO'z%nO~Oa%nO!g#vO#`3QO'z%nO~Oa%nO!g#vO!p3UO#`3QO'z%nO(r'pO~Oa%nO'z%nO~P!:tO!]$_Ov$qa~O!Y'Wi!]'Wi~P!:tO!](VO!Y(hi~O!](^O!Y(vi~O!Y(wi!](wi~P!:tO!](ti!k(tia(ti'z(ti~P!:tO#`3WO!](ti!k(tia(ti'z(ti~O!](jO!k(si~O!S%hO!_%iO!|]O#i3]O#j3[O(T%gO~O!S%hO!_%iO#j3[O(T%gO~On3dO!_'`O%i3cO~Oh%VOn3dO!_'`O%i3cO~O#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aav%aa!_%aa%i%aa!g%aa~P#L{O#k%caP%caR%ca[%caa%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%cav%ca!_%ca%i%ca!g%ca~P#MnO#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!]%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aa#`%aav%aa!_%aa%i%aa!g%aa~P#/sO#k%caP%caR%ca[%caa%caj%car%ca!S%ca!]%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%ca#`%cav%ca!_%ca%i%ca!g%ca~P#/sO#k}aP}a[}aa}aj}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a'z}a(a}a(r}a!k}a!Y}a'w}av}a!_}a%i}a!g}a~P$(cO#k$saP$saR$sa[$saa$saj$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa'z$sa(a$sa(r$sa!k$sa!Y$sa'w$sav$sa!_$sa%i$sa!g$sa~P$)_O#k$uaP$uaR$ua[$uaa$uaj$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua'z$ua(a$ua(r$ua!k$ua!Y$ua'w$uav$ua!_$ua%i$ua!g$ua~P$*QO#k%TaP%TaR%Ta[%Taa%Taj%Tar%Ta!S%Ta!]%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta'z%Ta(a%Ta(r%Ta!k%Ta!Y%Ta'w%Ta#`%Tav%Ta!_%Ta%i%Ta!g%Ta~P#/sOa#cq!]#cq'z#cq'w#cq!Y#cq!k#cqv#cq!_#cq%i#cq!g#cq~P!:tO![3lO!]'YX!k'YX~P%[O!].tO!k(ka~O!].tO!k(ka~P!:tO!Y3oO~O$O!na!^!na~PKlO$O!ja!]!ja!^!ja~P#BwO$O!ra!^!ra~P!=[O$O!ta!^!ta~P!?rOg']X!]']X~P!,TO!]/POg(pa~OSfO!_4TO$d4UO~O!^4YO~Ov4ZO~P#/sOa$mq!]$mq'z$mq'w$mq!Y$mq!k$mqv$mq!_$mq%i$mq!g$mq~P!:tO!Y4]O~P!&zO!S4^O~O!Q*OO'y*PO(z%POn'ia(y'ia!]'ia#`'ia~Og'ia$O'ia~P%-fO!Q*OO'y*POn'ka(y'ka(z'ka!]'ka#`'ka~Og'ka$O'ka~P%.XO(r$YO~P#/sO!YfX!Y$zX!]fX!]$zX!g%RX#`fX~P!0SOp%WO(T=WO~P!1uOp4bO!S%hO![4aO!_%iO(T%gO!]'eX!k'eX~O!]/pO!k)Oa~O!]/pO!g#vO!k)Oa~O!]/pO!g#vO(r'pO!k)Oa~Og$|i!]$|i#`$|i$O$|i~P!1WO![4jO!Y'gX!]'gX~P!3tO!]/yO!Y)Pa~O!]/yO!Y)Pa~P#/sOP]XR]X[]Xj]Xr]X!Q]X!S]X!Y]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~Oj%YX!g%YX~P%2OOj4oO!g#vO~Oh%VO!g#vO!l%eO~Oh%VOr4tO!l%eO(r'pO~Or4yO!g#vO(r'pO~Os!nO!S4zO(VTO(YUO(e!mO~O(y$}On%ai!Q%ai'y%ai(z%ai!]%ai#`%ai~Og%ai$O%ai~P%5oO(z%POn%ci!Q%ci'y%ci(y%ci!]%ci#`%ci~Og%ci$O%ci~P%6bOg(_i!](_i~P!1WO#`5QOg(_i!](_i~P!1WO!k5VO~Oa$oq!]$oq'z$oq'w$oq!Y$oq!k$oqv$oq!_$oq%i$oq!g$oq~P!:tO!Y5ZO~O!]5[O!_)QX~P#/sOa$zX!_$zX%^]X'z$zX!]$zX~P!0SO%^5_OaoX!_oX'zoX!]oX~P$#OOp5`O(T#nO~O%^5_O~Ob5fO%j5gO(T+qO(VTO(YUO!]'tX!^'tX~O!]1TO!^)Xa~O[5kO~O`5lO~O[5pO~Oa%nO'z%nO~P#/sO!]5uO#`5wO!^)UX~O!^5xO~Or6OOs!nO!S*iO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!pO#W!pO#X!pO#[5}O#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O!^5|O~P%;eOn6TO!_1oO%i6SO~Oh%VOn6TO!_1oO%i6SO~Ob6[O(T#nO(VTO(YUO!]'sX!^'sX~O!]1zO!^)Va~O(VTO(YUO(e6^O~O`6bO~Oj6eO&[6fO~PNXO!k6gO~P%[Oa6iO~Oa6iO~P%[Ob2bO!^6nO&j2aO~P`O!g6pO~O!g6rOh(ji!](ji!^(ji!g(ji!l(jir(ji(r(ji~O!]#hi!^#hi~P#BwO#`6sO!]#hi!^#hi~O!]!ai!^!ai~P#BwOa%nO#`6|O'z%nO~Oa%nO!g#vO#`6|O'z%nO~O!](tq!k(tqa(tq'z(tq~P!:tO!](jO!k(sq~O!S%hO!_%iO#j7TO(T%gO~O!_'`O%i7WO~On7[O!_'`O%i7WO~O#k'iaP'iaR'ia['iaa'iaj'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia'z'ia(a'ia(r'ia!k'ia!Y'ia'w'iav'ia!_'ia%i'ia!g'ia~P%-fO#k'kaP'kaR'ka['kaa'kaj'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka'z'ka(a'ka(r'ka!k'ka!Y'ka'w'kav'ka!_'ka%i'ka!g'ka~P%.XO#k$|iP$|iR$|i[$|ia$|ij$|ir$|i!S$|i!]$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i'z$|i(a$|i(r$|i!k$|i!Y$|i'w$|i#`$|iv$|i!_$|i%i$|i!g$|i~P#/sO#k%aiP%aiR%ai[%aia%aij%air%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai'z%ai(a%ai(r%ai!k%ai!Y%ai'w%aiv%ai!_%ai%i%ai!g%ai~P%5oO#k%ciP%ciR%ci[%cia%cij%cir%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci'z%ci(a%ci(r%ci!k%ci!Y%ci'w%civ%ci!_%ci%i%ci!g%ci~P%6bO!]'Ya!k'Ya~P!:tO!].tO!k(ki~O$O#ci!]#ci!^#ci~P#BwOP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mij#mir#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#n#mi~P%NdO#n<_O~P%NdOP$[OR#zOr<kO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO[#mij#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#r#mi~P&!lO#r<aO~P&!lOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO(aVO#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#v#mi~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO(aVO(z#}O#z#mi#{#mi$O#mi(r#mi(y#mi!]#mi!^#mi~O#x<eO~P&&uO#x#mi~P&&uO#v<cO~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO(aVO(y#|O(z#}O#{#mi$O#mi(r#mi!]#mi!^#mi~O#z#mi~P&)UO#z<gO~P&)UOa#|y!]#|y'z#|y'w#|y!Y#|y!k#|yv#|y!_#|y%i#|y!g#|y~P!:tO[#mij#mir#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi!]#mi!^#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO(y#mi(z#mi~P&,QOn>^O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P&,QO#S$dOP(`XR(`X[(`Xj(`Xn(`Xr(`X!Q(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X$O(`X'y(`X(a(`X(r(`X(y(`X(z(`X!](`X!^(`X~O$O$Pi!]$Pi!^$Pi~P#BwO$O!ri!^!ri~P$+oOg']a!]']a~P!1WO!^7nO~O!]'da!^'da~P#BwO!Y7oO~P#/sO!g#vO(r'pO!]'ea!k'ea~O!]/pO!k)Oi~O!]/pO!g#vO!k)Oi~Og$|q!]$|q#`$|q$O$|q~P!1WO!Y'ga!]'ga~P#/sO!g7vO~O!]/yO!Y)Pi~P#/sO!]/yO!Y)Pi~O!Y7yO~Oh%VOr8OO!l%eO(r'pO~Oj8QO!g#vO~Or8TO!g#vO(r'pO~O!Q*OO'y*PO(z%POn'ja(y'ja!]'ja#`'ja~Og'ja$O'ja~P&5RO!Q*OO'y*POn'la(y'la(z'la!]'la#`'la~Og'la$O'la~P&5tOg(_q!](_q~P!1WO#`8VOg(_q!](_q~P!1WO!Y8WO~Og%Oq!]%Oq#`%Oq$O%Oq~P!1WOa$oy!]$oy'z$oy'w$oy!Y$oy!k$oyv$oy!_$oy%i$oy!g$oy~P!:tO!g6rO~O!]5[O!_)Qa~O!_'`OP$TaR$Ta[$Taj$Tar$Ta!Q$Ta!S$Ta!]$Ta!l$Ta!p$Ta#R$Ta#n$Ta#o$Ta#p$Ta#q$Ta#r$Ta#s$Ta#t$Ta#u$Ta#v$Ta#x$Ta#z$Ta#{$Ta(a$Ta(r$Ta(y$Ta(z$Ta~O%i7WO~P&8fO%^8[Oa%[i!_%[i'z%[i!]%[i~Oa#cy!]#cy'z#cy'w#cy!Y#cy!k#cyv#cy!_#cy%i#cy!g#cy~P!:tO[8^O~Ob8`O(T+qO(VTO(YUO~O!]1TO!^)Xi~O`8dO~O(e(|O!]'pX!^'pX~O!]5uO!^)Ua~O!^8nO~P%;eO(o!sO~P$&YO#[8oO~O!_1oO~O!_1oO%i8qO~On8tO!_1oO%i8qO~O[8yO!]'sa!^'sa~O!]1zO!^)Vi~O!k8}O~O!k9OO~O!k9RO~O!k9RO~P%[Oa9TO~O!g9UO~O!k9VO~O!](wi!^(wi~P#BwOa%nO#`9_O'z%nO~O!](ty!k(tya(ty'z(ty~P!:tO!](jO!k(sy~O%i9bO~P&8fO!_'`O%i9bO~O#k$|qP$|qR$|q[$|qa$|qj$|qr$|q!S$|q!]$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q'z$|q(a$|q(r$|q!k$|q!Y$|q'w$|q#`$|qv$|q!_$|q%i$|q!g$|q~P#/sO#k'jaP'jaR'ja['jaa'jaj'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja'z'ja(a'ja(r'ja!k'ja!Y'ja'w'jav'ja!_'ja%i'ja!g'ja~P&5RO#k'laP'laR'la['laa'laj'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la'z'la(a'la(r'la!k'la!Y'la'w'lav'la!_'la%i'la!g'la~P&5tO#k%OqP%OqR%Oq[%Oqa%Oqj%Oqr%Oq!S%Oq!]%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq'z%Oq(a%Oq(r%Oq!k%Oq!Y%Oq'w%Oq#`%Oqv%Oq!_%Oq%i%Oq!g%Oq~P#/sO!]'Yi!k'Yi~P!:tO$O#cq!]#cq!^#cq~P#BwO(y$}OP%aaR%aa[%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa$O%aa(a%aa(r%aa!]%aa!^%aa~On%aa!Q%aa'y%aa(z%aa~P&IyO(z%POP%caR%ca[%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca$O%ca(a%ca(r%ca!]%ca!^%ca~On%ca!Q%ca'y%ca(y%ca~P&LQOn>^O!Q*OO'y*PO(z%PO~P&IyOn>^O!Q*OO'y*PO(y$}O~P&LQOR0kO!Q0kO!S0lO#S$dOP}a[}aj}an}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a$O}a'y}a(a}a(r}a(y}a(z}a!]}a!^}a~O!Q*OO'y*POP$saR$sa[$saj$san$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa$O$sa(a$sa(r$sa(y$sa(z$sa!]$sa!^$sa~O!Q*OO'y*POP$uaR$ua[$uaj$uan$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua$O$ua(a$ua(r$ua(y$ua(z$ua!]$ua!^$ua~On>^O!Q*OO'y*PO(y$}O(z%PO~OP%TaR%Ta[%Taj%Tar%Ta!S%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta$O%Ta(a%Ta(r%Ta!]%Ta!^%Ta~P''VO$O$mq!]$mq!^$mq~P#BwO$O$oq!]$oq!^$oq~P#BwO!^9oO~O$O9pO~P!1WO!g#vO!]'ei!k'ei~O!g#vO(r'pO!]'ei!k'ei~O!]/pO!k)Oq~O!Y'gi!]'gi~P#/sO!]/yO!Y)Pq~Or9wO!g#vO(r'pO~O[9yO!Y9xO~P#/sO!Y9xO~Oj:PO!g#vO~Og(_y!](_y~P!1WO!]'na!_'na~P#/sOa%[q!_%[q'z%[q!]%[q~P#/sO[:UO~O!]1TO!^)Xq~O`:YO~O#`:ZO!]'pa!^'pa~O!]5uO!^)Ui~P#BwO!S:]O~O!_1oO%i:`O~O(VTO(YUO(e:eO~O!]1zO!^)Vq~O!k:hO~O!k:iO~O!k:jO~O!k:jO~P%[O#`:mO!]#hy!^#hy~O!]#hy!^#hy~P#BwO%i:rO~P&8fO!_'`O%i:rO~O$O#|y!]#|y!^#|y~P#BwOP$|iR$|i[$|ij$|ir$|i!S$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i$O$|i(a$|i(r$|i!]$|i!^$|i~P''VO!Q*OO'y*PO(z%POP'iaR'ia['iaj'ian'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia$O'ia(a'ia(r'ia(y'ia!]'ia!^'ia~O!Q*OO'y*POP'kaR'ka['kaj'kan'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka$O'ka(a'ka(r'ka(y'ka(z'ka!]'ka!^'ka~O(y$}OP%aiR%ai[%aij%ain%air%ai!Q%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai$O%ai'y%ai(a%ai(r%ai(z%ai!]%ai!^%ai~O(z%POP%ciR%ci[%cij%cin%cir%ci!Q%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci$O%ci'y%ci(a%ci(r%ci(y%ci!]%ci!^%ci~O$O$oy!]$oy!^$oy~P#BwO$O#cy!]#cy!^#cy~P#BwO!g#vO!]'eq!k'eq~O!]/pO!k)Oy~O!Y'gq!]'gq~P#/sOr:|O!g#vO(r'pO~O[;QO!Y;PO~P#/sO!Y;PO~Og(_!R!](_!R~P!1WOa%[y!_%[y'z%[y!]%[y~P#/sO!]1TO!^)Xy~O!]5uO!^)Uq~O(T;XO~O!_1oO%i;[O~O!k;_O~O%i;dO~P&8fOP$|qR$|q[$|qj$|qr$|q!S$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q$O$|q(a$|q(r$|q!]$|q!^$|q~P''VO!Q*OO'y*PO(z%POP'jaR'ja['jaj'jan'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja$O'ja(a'ja(r'ja(y'ja!]'ja!^'ja~O!Q*OO'y*POP'laR'la['laj'lan'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la$O'la(a'la(r'la(y'la(z'la!]'la!^'la~OP%OqR%Oq[%Oqj%Oqr%Oq!S%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq$O%Oq(a%Oq(r%Oq!]%Oq!^%Oq~P''VOg%e!Z!]%e!Z#`%e!Z$O%e!Z~P!1WO!Y;hO~P#/sOr;iO!g#vO(r'pO~O[;kO!Y;hO~P#/sO!]'pq!^'pq~P#BwO!]#h!Z!^#h!Z~P#BwO#k%e!ZP%e!ZR%e!Z[%e!Za%e!Zj%e!Zr%e!Z!S%e!Z!]%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z'z%e!Z(a%e!Z(r%e!Z!k%e!Z!Y%e!Z'w%e!Z#`%e!Zv%e!Z!_%e!Z%i%e!Z!g%e!Z~P#/sOr;tO!g#vO(r'pO~O!Y;uO~P#/sOr;|O!g#vO(r'pO~O!Y;}O~P#/sOP%e!ZR%e!Z[%e!Zj%e!Zr%e!Z!S%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z$O%e!Z(a%e!Z(r%e!Z!]%e!Z!^%e!Z~P''VOr<QO!g#vO(r'pO~Ov(fX~P1qO!Q%rO~P!)[O(U!lO~P!)[O!YfX!]fX#`fX~P%2OOP]XR]X[]Xj]Xr]X!Q]X!S]X!]]X!]fX!l]X!p]X#R]X#S]X#`]X#`fX#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~O!gfX!k]X!kfX(rfX~P'LTOP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_XO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]<iO!^$qa~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<tO!S${O!_$|O!i>WO!l$xO#j<zO$W%`O$t<vO$v<xO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Ol)dO~P(!yOr!eX(r!eX~P#!iOr(jX(r(jX~P##[O!^]X!^fX~P'LTO!YfX!Y$zX!]fX!]$zX#`fX~P!0SO#k<^O~O!g#vO#k<^O~O#`<nO~Oj<bO~O#`=OO!](wX!^(wX~O#`<nO!](uX!^(uX~O#k=PO~Og=RO~P!1WO#k=XO~O#k=YO~Og=RO(T&ZO~O!g#vO#k=ZO~O!g#vO#k=PO~O$O=[O~P#BwO#k=]O~O#k=^O~O#k=cO~O#k=dO~O#k=eO~O#k=fO~O$O=gO~P!1WO$O=hO~P!1WOl=sO~P7eOk#S#T#U#W#X#[#i#j#u$n$t$v$y%]%^%h%i%j%q%s%v%w%y%{~(OT#o!X'|(U#ps#n#qr!Q'}$]'}(T$_(e~",
        goto: "$9Y)]PPPPPP)^PP)aP)rP+W/]PPPP6mPP7TPP=QPPP@tPA^PA^PPPA^PCfPA^PA^PA^PCjPCoPD^PIWPPPI[PPPPI[L_PPPLeMVPI[PI[PP! eI[PPPI[PI[P!#lI[P!'S!(X!(bP!)U!)Y!)U!,gPPPPPPP!-W!(XPP!-h!/YP!2iI[I[!2n!5z!:h!:h!>gPPP!>oI[PPPPPPPPP!BOP!C]PPI[!DnPI[PI[I[I[I[I[PI[!FQP!I[P!LbP!Lf!Lp!Lt!LtP!IXP!Lx!LxP#!OP#!SI[PI[#!Y#%_CjA^PA^PA^A^P#&lA^A^#)OA^#+vA^#.SA^A^#.r#1W#1W#1]#1f#1W#1qPP#1WPA^#2ZA^#6YA^A^6mPPP#:_PPP#:x#:xP#:xP#;`#:xPP#;fP#;]P#;]#;y#;]#<e#<k#<n)aP#<q)aP#<z#<z#<zP)aP)aP)aP)aPP)aP#=Q#=TP#=T)aP#=XP#=[P)aP)aP)aP)aP)aP)a)aPP#=b#=h#=s#=y#>P#>V#>]#>k#>q#>{#?R#?]#?c#?s#?y#@k#@}#AT#AZ#Ai#BO#Cs#DR#DY#Et#FS#Gt#HS#HY#H`#Hf#Hp#Hv#H|#IW#Ij#IpPPPPPPPPPPP#IvPPPPPPP#Jk#Mx$ b$ i$ qPPP$']P$'f$*_$0x$0{$1O$1}$2Q$2X$2aP$2g$2jP$3W$3[$4S$5b$5g$5}PP$6S$6Y$6^$6a$6e$6i$7e$7|$8e$8i$8l$8o$8y$8|$9Q$9UR!|RoqOXst!Z#d%m&r&t&u&w,s,x2[2_Y!vQ'`-e1o5{Q%tvQ%|yQ&T|Q&j!VS'W!e-]Q'f!iS'l!r!yU*k$|*Z*oQ+o%}S+|&V&WQ,d&dQ-c'_Q-m'gQ-u'mQ0[*qQ1b,OQ1y,eR<{<Y%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_S#q]<V!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU+P%]<s<tQ+t&PQ,f&gQ,m&oQ0x+gQ0}+iQ1Y+uQ2R,kQ3`.gQ5`0|Q5f1TQ6[1zQ7Y3dQ8`5gR9e7['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S!S!nQ!r!v!y!z$|'W'_'`'l'm'n*k*o*q*r-]-c-e-u0[0_1o5{5}%[$ti#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q&X|Q'U!eS'[%i-`Q+t&PQ,P&WQ,f&gQ0n+SQ1Y+uQ1_+{Q2Q,jQ2R,kQ5f1TQ5o1aQ6[1zQ6_1|Q6`2PQ8`5gQ8c5lQ8|6bQ:X8dQ:f8yQ;V:YR<}*ZrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R,h&k&z^OPXYstuvwz!Z!`!g!j!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'b'r(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>R>S[#]WZ#W#Z'X(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ%wxQ%{yW&Q|&V&W,OQ&_!TQ'c!hQ'e!iQ(q#sS+n%|%}Q+r&PQ,_&bQ,c&dS-l'f'gQ.i(rQ1R+oQ1X+uQ1Z+vQ1^+zQ1t,`S1x,d,eQ2|-mQ5e1TQ5i1WQ5n1`Q6Z1yQ8_5gQ8b5kQ8f5pQ:T8^R;T:U!U$zi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y!^%yy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{Q+h%wQ,T&[Q,W&]Q,b&dQ.h(qQ1s,_U1w,c,d,eQ3e.iQ6U1tS6Y1x1yQ8x6Z#f>T#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o>U<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hW%Ti%V*y>PS&[!Q&iQ&]!RQ&^!SU*}%[%d=sR,R&Y%]%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^T)z$u){V+P%]<s<tW'[!e%i*Z-`S(}#y#zQ+c%rQ+y&SS.b(m(nQ1j,XQ5T0kR8i5u'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S$i$^c#Y#e%q%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.|.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vT#TV#U'RkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ'Y!eR2q-]!W!nQ!e!r!v!y!z$|'W'_'`'l'm'n*Z*k*o*q*r-]-c-e-u0[0_1o5{5}R1l,ZnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&y!^Q'v!xS(s#u<^Q+l%zQ,]&_Q,^&aQ-j'dQ-w'oS.r(x=PS0q+X=ZQ1P+mQ1n,[Q2c,zQ2e,{Q2m-WQ2z-kQ2}-oS5Y0r=eQ5a1QS5d1S=fQ6t2oQ6x2{Q6}3SQ8]5bQ9Y6vQ9Z6yQ9^7OR:l9V$d$]c#Y#e%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vS(o#p'iQ)P#zS+b%q.|S.c(n(pR3^.d'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS#q]<VQ&t!XQ&u!YQ&w![Q&x!]R2Z,vQ'a!hQ+e%wQ-h'cS.e(q+hQ2x-gW3b.h.i0w0yQ6w2yW7U3_3a3e5^U9a7V7X7ZU:q9c9d9fS;b:p:sQ;p;cR;x;qU!wQ'`-eT5y1o5{!Q_OXZ`st!V!Z#d#h%e%m&i&k&r&t&u&w(j,s,x.[2[2_]!pQ!r'`-e1o5{T#q]<V%^{OPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S(}#y#zS.b(m(n!s=l$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU$fd)_,mS(p#p'iU*v%R(w4OU0m+O.n7gQ5^0xQ7V3`Q9d7YR:s9em!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}Q't!uS(f#g2US-s'k'wQ/s*]Q0R*jQ3U-vQ4f/tQ4r0TQ4s0UQ4x0^Q7r4`S7}4t4vS8R4y4{Q9r7sQ9v7yQ9{8OQ:Q8TS:{9w9xS;g:|;PS;s;h;iS;{;t;uS<P;|;}R<S<QQ#wbQ's!uS(e#g2US(g#m+WQ+Y%fQ+j%xQ+p&OU-r'k't'wQ.W(fU/r*]*`/wQ0S*jQ0V*lQ1O+kQ1u,aS3R-s-vQ3Z.`S4e/s/tQ4n0PS4q0R0^Q4u0WQ6W1vQ7P3US7q4`4bQ7u4fU7|4r4x4{Q8P4wQ8v6XS9q7r7sQ9u7yQ9}8RQ:O8SQ:c8wQ:y9rS:z9v9xQ;S:QQ;^:dS;f:{;PS;r;g;hS;z;s;uS<O;{;}Q<R<PQ<T<SQ=o=jQ={=tR=|=uV!wQ'`-e%^aOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S#wz!j!r=i$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=o>R%^bOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Q%fj!^%xy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{S&Oz!jQ+k%yQ,a&dW1v,b,c,d,eU6X1w1x1yS8w6Y6ZQ:d8x!r=j$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ=t>QR=u>R%QeOPXYstuvw!Z!`!g!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Y#bWZ#W#Z(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ,n&o!p=k$Z$n)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=n'XU']!e%i*ZR2s-`%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ,m&oQ0x+gQ3`.gQ7Y3dR9e7[!b$Tc#Y%q(S(Y(t(y)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!P<d)^)q-Z.|2k2n3p3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!f$Vc#Y%q(S(Y(t(y)W)X)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!T<f)^)q-Z.|2k2n3p3v3w3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!^$Zc#Y%q(S(Y(t(y)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<WQ4_/kz>S)^)q-Z.|2k2n3p4P4X6u7b7k7l8k9X9g9m9n;W;`=vQ>X>ZR>Y>['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS$oh$pR4U/U'XgOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$kf$qQ$ifS)j$l)nR)v$qT$jf$qT)l$l)n'XhOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$oh$pQ$rhR)u$p%^jOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_!s>Q$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S#glOPXZst!Z!`!o#S#d#o#{$n%m&k&n&o&r&t&u&w&{'T'b)O)s*i+]+g,p,s,x-i.g/V/n0]0l1r2S2T2V2X2[2_2a3d4T4z6T6e6f6i7[8t9T!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^Q+T%aQ/c*Oo4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!U$yi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>YQ*c$zU*l$|*Z*oQ+U%bQ0W*m#f=q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n=r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hQ=w>TQ=x>UQ=y>VR=z>W!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hnoOXst!Z#d%m&r&t&u&w,s,x2[2_S*f${*YQ-R'OQ-S'QR4i/y%[%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q,U&]Q1h,WQ5s1gR8h5tV*n$|*Z*oU*n$|*Z*oT5z1o5{S0P*i/nQ4w0]T8S4z:]Q+j%xQ0V*lQ1O+kQ1u,aQ6W1vQ8v6XQ:c8wR;^:d!U%Oi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Yx*R$v)e*S*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>OS0`*t0a#f<o#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<p<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!d=S(u)c*[*e.j.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[`=T3}7c7f7j9h:t:w;yS=_.l3iT=`7e9k!U%Qi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y|*T$v)e*U*t+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>OS0b*u0c#f<q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!h=U(u)c*[*e.k.l.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[d=V3}7d7e7j9h9i:t:u:w;yS=a.m3jT=b7f9lrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q&f!UR,p&ornOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R&f!UQ,Y&^R1d,RsnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q1p,_S6R1s1tU8p6P6Q6US:_8r8sS;Y:^:aQ;m;ZR;w;nQ&m!VR,i&iR6_1|R:f8yW&Q|&V&W,OR1Z+vQ&r!WR,s&sR,y&xT2],x2_R,}&yQ,|&yR2f,}Q'y!{R-y'ySsOtQ#dXT%ps#dQ#OTR'{#OQ#RUR'}#RQ){$uR/`){Q#UVR(Q#UQ#XWU(W#X(X.QQ(X#YR.Q(YQ-^'YR2r-^Q.u(yS3m.u3nR3n.vQ-e'`R2v-eY!rQ'`-e1o5{R'j!rQ/Q)eR4S/QU#_W%h*YU(_#_(`.RQ(`#`R.R(ZQ-a']R2t-at`OXst!V!Z#d%m&i&k&r&t&u&w,s,x2[2_S#hZ%eU#r`#h.[R.[(jQ(k#jQ.X(gW.a(k.X3X7RQ3X.YR7R3YQ)n$lR/W)nQ$phR)t$pQ$`cU)a$`-|<jQ-|<WR<j)qQ/q*]W4c/q4d7t9sU4d/r/s/tS7t4e4fR9s7u$e*Q$v(u)c)e*[*e*t*u+Q+R+V.l.m.o.p.q/_/g/i/k/v/|0d0e0v1e3f3g3h3}4R4[4g4h4l4|5O5R5S5W5r7]7^7_7`7e7f7h7i7j7p7w7z8U8X8Z9h9i9j9t9|:R:S:t:u:v:w:x:};R;e;j;v;y=p=}>O>Z>[Q/z*eU4k/z4m7xQ4m/|R7x4lS*o$|*ZR0Y*ox*S$v)e*t*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>O!d.j(u)c*[*e.l.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/h*S.j7ca7c3}7e7f7j9h:t:w;yQ0a*tQ3i.lU4}0a3i9kR9k7e|*U$v)e*t*u+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>O!h.k(u)c*[*e.l.m.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/j*U.k7de7d3}7e7f7j9h9i:t:u:w;yQ0c*uQ3j.mU5P0c3j9lR9l7fQ*z%UR0g*zQ5]0vR8Y5]Q+_%kR0u+_Q5v1jS8j5v:[R:[8kQ,[&_R1m,[Q5{1oR8m5{Q1{,fS6]1{8zR8z6_Q1U+rW5h1U5j8a:VQ5j1XQ8a5iR:V8bQ+w&QR1[+wQ2_,xR6m2_YrOXst#dQ&v!ZQ+a%mQ,r&rQ,t&tQ,u&uQ,w&wQ2Y,sS2],x2_R6l2[Q%opQ&z!_Q&}!aQ'P!bQ'R!cQ'q!uQ+`%lQ+l%zQ,Q&XQ,h&mQ-P&|W-p'k's't'wQ-w'oQ0X*nQ1P+mQ1c,PS2O,i,lQ2g-OQ2h-RQ2i-SQ2}-oW3P-r-s-v-xQ5a1QQ5m1_Q5q1eQ6V1uQ6a2QQ6k2ZU6z3O3R3UQ6}3SQ8]5bQ8e5oQ8g5rQ8l5zQ8u6WQ8{6`S9[6{7PQ9^7OQ:W8cQ:b8vQ:g8|Q:n9]Q;U:XQ;]:cQ;a:oQ;l;VR;o;^Q%zyQ'd!iQ'o!uU+m%{%|%}Q-W'VU-k'e'f'gS-o'k'uQ0Q*jS1Q+n+oQ2o-YS2{-l-mQ3S-tS4p0R0UQ5b1RQ6v2uQ6y2|Q7O3TU7{4r4s4vQ9z7}R;O9{S$wi>PR*{%VU%Ui%V>PR0f*yQ$viS(u#v+iS)c$b$cQ)e$dQ*[$xS*e${*YQ*t%OQ*u%QQ+Q%^Q+R%_Q+V%cQ.l<oQ.m<qQ.o<uQ.p<wQ.q<yQ/_)yQ/g*RQ/i*TQ/k*VQ/v*aS/|*g/mQ0d*wQ0e*xl0v+f,V.f1i1q3c6S7W8q9b:`:r;[;dQ1e,SQ3f=SQ3g=UQ3h=XS3}<l<mQ4R/PS4[/d4^Q4g/xQ4h/yQ4l/{Q4|0`Q5O0bQ5R0iQ5S0jQ5W0oQ5r1fQ7]=]Q7^=_Q7_=aQ7`=cQ7e<pQ7f<rQ7h<vQ7i<xQ7j<zQ7p4_Q7w4jQ7z4oQ8U5QQ8X5[Q8Z5_Q9h=YQ9i=TQ9j=VQ9t7vQ9|8QQ:R8VQ:S8[Q:t=^Q:u=`Q:v=bQ:w=dQ:x9pQ:}9yQ;R:PQ;e=gQ;j;QQ;v;kQ;y=hQ=p>PQ=}>XQ>O>YQ>Z>]R>[>^Q+O%]Q.n<sR7g<tnpOXst!Z#d%m&r&t&u&w,s,x2[2_Q!fPS#fZ#oQ&|!`W'h!o*i0]4zQ(P#SQ)Q#{Q)r$nS,l&k&nQ,q&oQ-O&{S-T'T/nQ-g'bQ.x)OQ/[)sQ0s+]Q0y+gQ2W,pQ2y-iQ3a.gQ4W/VQ5U0lQ6Q1rQ6c2SQ6d2TQ6h2VQ6j2XQ6o2aQ7Z3dQ7m4TQ8s6TQ9P6eQ9Q6fQ9S6iQ9f7[Q:a8tR:k9T#[cOPXZst!Z!`!o#d#o#{%m&k&n&o&r&t&u&w&{'T'b)O*i+]+g,p,s,x-i.g/n0]0l1r2S2T2V2X2[2_2a3d4z6T6e6f6i7[8t9TQ#YWQ#eYQ%quQ%svS%uw!gS(S#W(VQ(Y#ZQ(t#uQ(y#xQ)R$OQ)S$PQ)T$QQ)U$RQ)V$SQ)W$TQ)X$UQ)Y$VQ)Z$WQ)[$XQ)^$ZQ)`$_Q)b$aQ)g$eW)q$n)s/V4TQ+d%tQ+x&RS-Z'X2pQ-x'rS-}(T.PQ.S(]Q.U(dQ.s(xQ.v(zQ.z<UQ.|<XQ.}<YQ/O<]Q/b)}Q0p+XQ2k-UQ2n-XQ3O-qQ3V.VQ3k.tQ3p<^Q3q<_Q3r<`Q3s<aQ3t<bQ3u<cQ3v<dQ3w<eQ3x<fQ3y<gQ3z<hQ3{.{Q3|<kQ4P<nQ4Q<{Q4X<iQ5X0rQ5c1SQ6u=OQ6{3QQ7Q3WQ7a3lQ7b=PQ7k=RQ7l=ZQ8k5wQ9X6sQ9]6|Q9g=[Q9m=eQ9n=fQ:o9_Q;W:ZQ;`:mQ<W#SR=v>SR#[WR'Z!el!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}S'V!e-]U*j$|*Z*oS-Y'W'_S0U*k*qQ0^*rQ2u-cQ4v0[R4{0_R({#xQ!fQT-d'`-e]!qQ!r'`-e1o5{Q#p]R'i<VR)f$dY!uQ'`-e1o5{Q'k!rS'u!v!yS'w!z5}S-t'l'mQ-v'nR3T-uT#kZ%eS#jZ%eS%km,oU(g#h#i#lS.Y(h(iQ.^(jQ0t+^Q3Y.ZU3Z.[.]._S7S3[3]R9`7Td#^W#W#Z%h(T(^*Y+Z.T/mr#gZm#h#i#l%e(h(i(j+^.Z.[.]._3[3]7TS*]$x*bQ/t*^Q2U,oQ2l-VQ4`/pQ6q2dQ7s4aQ9W6rT=m'X+[V#aW%h*YU#`W%h*YS(U#W(^U(Z#Z+Z/mS-['X+[T.O(T.TV'^!e%i*ZQ$lfR)x$qT)m$l)nR4V/UT*_$x*bT*h${*YQ0w+fQ1g,VQ3_.fQ5t1iQ6P1qQ7X3cQ8r6SQ9c7WQ:^8qQ:p9bQ;Z:`Q;c:rQ;n;[R;q;dnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&l!VR,h&itmOXst!U!V!Z#d%m&i&r&t&u&w,s,x2[2_R,o&oT%lm,oR1k,XR,g&gQ&U|S+}&V&WR1^,OR+s&PT&p!W&sT&q!W&sT2^,x2_",
        nodeNames: "\u26a0 ArithOp ArithOp ?. JSXStartTag LineComment BlockComment Script Hashbang ExportDeclaration export Star as VariableName String Escape from ; default FunctionDeclaration async function VariableDefinition > < TypeParamList in out const TypeDefinition extends ThisType this LiteralType ArithOp Number BooleanLiteral TemplateType InterpolationEnd Interpolation InterpolationStart NullType null VoidType void TypeofType typeof MemberExpression . PropertyName [ TemplateString Escape Interpolation super RegExp ] ArrayExpression Spread , } { ObjectExpression Property async get set PropertyDefinition Block : NewTarget new NewExpression ) ( ArgList UnaryExpression delete LogicOp BitOp YieldExpression yield AwaitExpression await ParenthesizedExpression ClassExpression class ClassBody MethodDeclaration Decorator @ MemberExpression PrivatePropertyName CallExpression TypeArgList CompareOp < declare Privacy static abstract override PrivatePropertyDefinition PropertyDeclaration readonly accessor Optional TypeAnnotation Equals StaticBlock FunctionExpression ArrowFunction ParamList ParamList ArrayPattern ObjectPattern PatternProperty Privacy readonly Arrow MemberExpression BinaryExpression ArithOp ArithOp ArithOp ArithOp BitOp CompareOp instanceof satisfies CompareOp BitOp BitOp BitOp LogicOp LogicOp ConditionalExpression LogicOp LogicOp AssignmentExpression UpdateOp PostfixExpression CallExpression InstantiationExpression TaggedTemplateExpression DynamicImport import ImportMeta JSXElement JSXSelfCloseEndTag JSXSelfClosingTag JSXIdentifier JSXBuiltin JSXIdentifier JSXNamespacedName JSXMemberExpression JSXSpreadAttribute JSXAttribute JSXAttributeValue JSXEscape JSXEndTag JSXOpenTag JSXFragmentTag JSXText JSXEscape JSXStartCloseTag JSXCloseTag PrefixCast < ArrowFunction TypeParamList SequenceExpression InstantiationExpression KeyofType keyof UniqueType unique ImportType InferredType infer TypeName ParenthesizedType FunctionSignature ParamList NewSignature IndexedType TupleType Label ArrayType ReadonlyType ObjectType MethodType PropertyType IndexSignature PropertyDefinition CallSignature TypePredicate asserts is NewSignature new UnionType LogicOp IntersectionType LogicOp ConditionalType ParameterizedType ClassDeclaration abstract implements type VariableDeclaration let var using TypeAliasDeclaration InterfaceDeclaration interface EnumDeclaration enum EnumBody NamespaceDeclaration namespace module AmbientDeclaration declare GlobalDeclaration global ClassDeclaration ClassBody AmbientFunctionDeclaration ExportGroup VariableName VariableName ImportDeclaration defer ImportGroup ForStatement for ForSpec ForInSpec ForOfSpec of WhileStatement while WithStatement with DoStatement do IfStatement if else SwitchStatement switch SwitchBody CaseLabel case DefaultLabel TryStatement try CatchClause catch FinallyClause finally ReturnStatement return ThrowStatement throw BreakStatement break ContinueStatement continue DebuggerStatement debugger LabeledStatement ExpressionStatement SingleExpression SingleClassItem",
        maxTerm: 380,
        context: hr,
        nodeProps: [
          ["isolate", -8, 5, 6, 14, 37, 39, 51, 53, 55, ""],
          ["group", -26, 9, 17, 19, 68, 207, 211, 215, 216, 218, 221, 224, 234, 237, 243, 245, 247, 249, 252, 258, 264, 266, 268, 270, 272, 274, 275, "Statement", -34, 13, 14, 32, 35, 36, 42, 51, 54, 55, 57, 62, 70, 72, 76, 80, 82, 84, 85, 110, 111, 120, 121, 136, 139, 141, 142, 143, 144, 145, 147, 148, 167, 169, 171, "Expression", -23, 31, 33, 37, 41, 43, 45, 173, 175, 177, 178, 180, 181, 182, 184, 185, 186, 188, 189, 190, 201, 203, 205, 206, "Type", -3, 88, 103, 109, "ClassItem"],
          ["openedBy", 23, "<", 38, "InterpolationStart", 56, "[", 60, "{", 73, "(", 160, "JSXStartCloseTag"],
          ["closedBy", -2, 24, 168, ">", 40, "InterpolationEnd", 50, "]", 61, "}", 74, ")", 165, "JSXEndTag"]
        ],
        propSources: [vr],
        skippedNodes: [0, 5, 6, 278],
        repeatNodeCount: 37,
        tokenData: "$Fq07[R!bOX%ZXY+gYZ-yZ[+g[]%Z]^.c^p%Zpq+gqr/mrs3cst:_tuEruvJSvwLkwx! Yxy!'iyz!(sz{!)}{|!,q|}!.O}!O!,q!O!P!/Y!P!Q!9j!Q!R#:O!R![#<_![!]#I_!]!^#Jk!^!_#Ku!_!`$![!`!a$$v!a!b$*T!b!c$,r!c!}Er!}#O$-|#O#P$/W#P#Q$4o#Q#R$5y#R#SEr#S#T$7W#T#o$8b#o#p$<r#p#q$=h#q#r$>x#r#s$@U#s$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$I|Er$I|$I}$Dk$I}$JO$Dk$JO$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr(n%d_$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z&j&hT$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c&j&zP;=`<%l&c'|'U]$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!b(SU(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!b(iP;=`<%l'}'|(oP;=`<%l&}'[(y]$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(rp)wU(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)rp*^P;=`<%l)r'[*dP;=`<%l(r#S*nX(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g#S+^P;=`<%l*g(n+dP;=`<%l%Z07[+rq$i&j(Wp(Z!b'|0/lOX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p$f%Z$f$g+g$g#BY%Z#BY#BZ+g#BZ$IS%Z$IS$I_+g$I_$JT%Z$JT$JU+g$JU$KV%Z$KV$KW+g$KW&FU%Z&FU&FV+g&FV;'S%Z;'S;=`+a<%l?HT%Z?HT?HU+g?HUO%Z07[.ST(X#S$i&j'}0/lO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c07[.n_$i&j(Wp(Z!b'}0/lOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)3p/x`$i&j!p),Q(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW1V`#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`2X!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW2d_#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At3l_(V':f$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k(^4r_$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k&z5vX$i&jOr5qrs6cs!^5q!^!_6y!_#o5q#o#p6y#p;'S5q;'S;=`7h<%lO5q&z6jT$d`$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c`6|TOr6yrs7]s;'S6y;'S;=`7b<%lO6y`7bO$d``7eP;=`<%l6y&z7kP;=`<%l5q(^7w]$d`$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!r8uZ(Z!bOY8pYZ6yZr8prs9hsw8pwx6yx#O8p#O#P6y#P;'S8p;'S;=`:R<%lO8p!r9oU$d`(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!r:UP;=`<%l8p(^:[P;=`<%l4k%9[:hh$i&j(Wp(Z!bOY%ZYZ&cZq%Zqr<Srs&}st%ZtuCruw%Zwx(rx!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr(r<__WS$i&j(Wp(Z!bOY<SYZ&cZr<Srs=^sw<Swx@nx!^<S!^!_Bm!_#O<S#O#P>`#P#o<S#o#pBm#p;'S<S;'S;=`Cl<%lO<S(Q=g]WS$i&j(Z!bOY=^YZ&cZw=^wx>`x!^=^!^!_?q!_#O=^#O#P>`#P#o=^#o#p?q#p;'S=^;'S;=`@h<%lO=^&n>gXWS$i&jOY>`YZ&cZ!^>`!^!_?S!_#o>`#o#p?S#p;'S>`;'S;=`?k<%lO>`S?XSWSOY?SZ;'S?S;'S;=`?e<%lO?SS?hP;=`<%l?S&n?nP;=`<%l>`!f?xWWS(Z!bOY?qZw?qwx?Sx#O?q#O#P?S#P;'S?q;'S;=`@b<%lO?q!f@eP;=`<%l?q(Q@kP;=`<%l=^'`@w]WS$i&j(WpOY@nYZ&cZr@nrs>`s!^@n!^!_Ap!_#O@n#O#P>`#P#o@n#o#pAp#p;'S@n;'S;=`Bg<%lO@ntAwWWS(WpOYApZrAprs?Ss#OAp#O#P?S#P;'SAp;'S;=`Ba<%lOAptBdP;=`<%lAp'`BjP;=`<%l@n#WBvYWS(Wp(Z!bOYBmZrBmrs?qswBmwxApx#OBm#O#P?S#P;'SBm;'S;=`Cf<%lOBm#WCiP;=`<%lBm(rCoP;=`<%l<S%9[C}i$i&j(o%1l(Wp(Z!bOY%ZYZ&cZr%Zrs&}st%ZtuCruw%Zwx(rx!Q%Z!Q![Cr![!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr%9[EoP;=`<%lCr07[FRk$i&j(Wp(Z!b$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr+dHRk$i&j(Wp(Z!b$]#tOY%ZYZ&cZr%Zrs&}st%ZtuGvuw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Gv![!^%Z!^!_*g!_!c%Z!c!}Gv!}#O%Z#O#P&c#P#R%Z#R#SGv#S#T%Z#T#oGv#o#p*g#p$g%Z$g;'SGv;'S;=`Iv<%lOGv+dIyP;=`<%lGv07[JPP;=`<%lEr(KWJ_`$i&j(Wp(Z!b#p(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWKl_$i&j$Q(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,#xLva(z+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sv%ZvwM{wx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWNW`$i&j#z(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At! c_(Y';W$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b'l!!i_$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b&z!#mX$i&jOw!#hwx6cx!^!#h!^!_!$Y!_#o!#h#o#p!$Y#p;'S!#h;'S;=`!$r<%lO!#h`!$]TOw!$Ywx7]x;'S!$Y;'S;=`!$l<%lO!$Y`!$oP;=`<%l!$Y&z!$uP;=`<%l!#h'l!%R]$d`$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r!Q!&PZ(WpOY!%zYZ!$YZr!%zrs!$Ysw!%zwx!&rx#O!%z#O#P!$Y#P;'S!%z;'S;=`!']<%lO!%z!Q!&yU$d`(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)r!Q!'`P;=`<%l!%z'l!'fP;=`<%l!!b/5|!'t_!l/.^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#&U!)O_!k!Lf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z-!n!*[b$i&j(Wp(Z!b(U%&f#q(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rxz%Zz{!+d{!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW!+o`$i&j(Wp(Z!b#n(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;x!,|`$i&j(Wp(Z!br+4YOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,$U!.Z_!]+Jf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!/ec$i&j(Wp(Z!b!Q.2^OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!0p!P!Q%Z!Q![!3Y![!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!0ya$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!2O!P!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!2Z_![!L^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!3eg$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!3Y![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S!3Y#S#X%Z#X#Y!4|#Y#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!5Vg$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx{%Z{|!6n|}%Z}!O!6n!O!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!6wc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!8_c$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!9uf$i&j(Wp(Z!b#o(ChOY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcxz!;Zz{#-}{!P!;Z!P!Q#/d!Q!^!;Z!^!_#(i!_!`#7S!`!a#8i!a!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z?O!;fb$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z>^!<w`$i&j(Z!b!X7`OY!<nYZ&cZw!<nwx!=yx!P!<n!P!Q!Eq!Q!^!<n!^!_!Gr!_!}!<n!}#O!KS#O#P!Dy#P#o!<n#o#p!Gr#p;'S!<n;'S;=`!L]<%lO!<n<z!>Q^$i&j!X7`OY!=yYZ&cZ!P!=y!P!Q!>|!Q!^!=y!^!_!@c!_!}!=y!}#O!CW#O#P!Dy#P#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!?Td$i&j!X7`O!^&c!_#W&c#W#X!>|#X#Z&c#Z#[!>|#[#]&c#]#^!>|#^#a&c#a#b!>|#b#g&c#g#h!>|#h#i&c#i#j!>|#j#k!>|#k#m&c#m#n!>|#n#o&c#p;'S&c;'S;=`&w<%lO&c7`!@hX!X7`OY!@cZ!P!@c!P!Q!AT!Q!}!@c!}#O!Ar#O#P!Bq#P;'S!@c;'S;=`!CQ<%lO!@c7`!AYW!X7`#W#X!AT#Z#[!AT#]#^!AT#a#b!AT#g#h!AT#i#j!AT#j#k!AT#m#n!AT7`!AuVOY!ArZ#O!Ar#O#P!B[#P#Q!@c#Q;'S!Ar;'S;=`!Bk<%lO!Ar7`!B_SOY!ArZ;'S!Ar;'S;=`!Bk<%lO!Ar7`!BnP;=`<%l!Ar7`!BtSOY!@cZ;'S!@c;'S;=`!CQ<%lO!@c7`!CTP;=`<%l!@c<z!C][$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#O!CW#O#P!DR#P#Q!=y#Q#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DWX$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DvP;=`<%l!CW<z!EOX$i&jOY!=yYZ&cZ!^!=y!^!_!@c!_#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!EnP;=`<%l!=y>^!Ezl$i&j(Z!b!X7`OY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#W&}#W#X!Eq#X#Z&}#Z#[!Eq#[#]&}#]#^!Eq#^#a&}#a#b!Eq#b#g&}#g#h!Eq#h#i&}#i#j!Eq#j#k!Eq#k#m&}#m#n!Eq#n#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}8r!GyZ(Z!b!X7`OY!GrZw!Grwx!@cx!P!Gr!P!Q!Hl!Q!}!Gr!}#O!JU#O#P!Bq#P;'S!Gr;'S;=`!J|<%lO!Gr8r!Hse(Z!b!X7`OY'}Zw'}x#O'}#P#W'}#W#X!Hl#X#Z'}#Z#[!Hl#[#]'}#]#^!Hl#^#a'}#a#b!Hl#b#g'}#g#h!Hl#h#i'}#i#j!Hl#j#k!Hl#k#m'}#m#n!Hl#n;'S'};'S;=`(f<%lO'}8r!JZX(Z!bOY!JUZw!JUwx!Arx#O!JU#O#P!B[#P#Q!Gr#Q;'S!JU;'S;=`!Jv<%lO!JU8r!JyP;=`<%l!JU8r!KPP;=`<%l!Gr>^!KZ^$i&j(Z!bOY!KSYZ&cZw!KSwx!CWx!^!KS!^!_!JU!_#O!KS#O#P!DR#P#Q!<n#Q#o!KS#o#p!JU#p;'S!KS;'S;=`!LV<%lO!KS>^!LYP;=`<%l!KS>^!L`P;=`<%l!<n=l!Ll`$i&j(Wp!X7`OY!LcYZ&cZr!Lcrs!=ys!P!Lc!P!Q!Mn!Q!^!Lc!^!_# o!_!}!Lc!}#O#%P#O#P!Dy#P#o!Lc#o#p# o#p;'S!Lc;'S;=`#&Y<%lO!Lc=l!Mwl$i&j(Wp!X7`OY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#W(r#W#X!Mn#X#Z(r#Z#[!Mn#[#](r#]#^!Mn#^#a(r#a#b!Mn#b#g(r#g#h!Mn#h#i(r#i#j!Mn#j#k!Mn#k#m(r#m#n!Mn#n#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r8Q# vZ(Wp!X7`OY# oZr# ors!@cs!P# o!P!Q#!i!Q!}# o!}#O#$R#O#P!Bq#P;'S# o;'S;=`#$y<%lO# o8Q#!pe(Wp!X7`OY)rZr)rs#O)r#P#W)r#W#X#!i#X#Z)r#Z#[#!i#[#])r#]#^#!i#^#a)r#a#b#!i#b#g)r#g#h#!i#h#i)r#i#j#!i#j#k#!i#k#m)r#m#n#!i#n;'S)r;'S;=`*Z<%lO)r8Q#$WX(WpOY#$RZr#$Rrs!Ars#O#$R#O#P!B[#P#Q# o#Q;'S#$R;'S;=`#$s<%lO#$R8Q#$vP;=`<%l#$R8Q#$|P;=`<%l# o=l#%W^$i&j(WpOY#%PYZ&cZr#%Prs!CWs!^#%P!^!_#$R!_#O#%P#O#P!DR#P#Q!Lc#Q#o#%P#o#p#$R#p;'S#%P;'S;=`#&S<%lO#%P=l#&VP;=`<%l#%P=l#&]P;=`<%l!Lc?O#&kn$i&j(Wp(Z!b!X7`OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#W%Z#W#X#&`#X#Z%Z#Z#[#&`#[#]%Z#]#^#&`#^#a%Z#a#b#&`#b#g%Z#g#h#&`#h#i%Z#i#j#&`#j#k#&`#k#m%Z#m#n#&`#n#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z9d#(r](Wp(Z!b!X7`OY#(iZr#(irs!Grsw#(iwx# ox!P#(i!P!Q#)k!Q!}#(i!}#O#+`#O#P!Bq#P;'S#(i;'S;=`#,`<%lO#(i9d#)th(Wp(Z!b!X7`OY*gZr*grs'}sw*gwx)rx#O*g#P#W*g#W#X#)k#X#Z*g#Z#[#)k#[#]*g#]#^#)k#^#a*g#a#b#)k#b#g*g#g#h#)k#h#i*g#i#j#)k#j#k#)k#k#m*g#m#n#)k#n;'S*g;'S;=`+Z<%lO*g9d#+gZ(Wp(Z!bOY#+`Zr#+`rs!JUsw#+`wx#$Rx#O#+`#O#P!B[#P#Q#(i#Q;'S#+`;'S;=`#,Y<%lO#+`9d#,]P;=`<%l#+`9d#,cP;=`<%l#(i?O#,o`$i&j(Wp(Z!bOY#,fYZ&cZr#,frs!KSsw#,fwx#%Px!^#,f!^!_#+`!_#O#,f#O#P!DR#P#Q!;Z#Q#o#,f#o#p#+`#p;'S#,f;'S;=`#-q<%lO#,f?O#-tP;=`<%l#,f?O#-zP;=`<%l!;Z07[#.[b$i&j(Wp(Z!b(O0/l!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z07[#/o_$i&j(Wp(Z!bT0/lOY#/dYZ&cZr#/drs#0nsw#/dwx#4Ox!^#/d!^!_#5}!_#O#/d#O#P#1p#P#o#/d#o#p#5}#p;'S#/d;'S;=`#6|<%lO#/d06j#0w]$i&j(Z!bT0/lOY#0nYZ&cZw#0nwx#1px!^#0n!^!_#3R!_#O#0n#O#P#1p#P#o#0n#o#p#3R#p;'S#0n;'S;=`#3x<%lO#0n05W#1wX$i&jT0/lOY#1pYZ&cZ!^#1p!^!_#2d!_#o#1p#o#p#2d#p;'S#1p;'S;=`#2{<%lO#1p0/l#2iST0/lOY#2dZ;'S#2d;'S;=`#2u<%lO#2d0/l#2xP;=`<%l#2d05W#3OP;=`<%l#1p01O#3YW(Z!bT0/lOY#3RZw#3Rwx#2dx#O#3R#O#P#2d#P;'S#3R;'S;=`#3r<%lO#3R01O#3uP;=`<%l#3R06j#3{P;=`<%l#0n05x#4X]$i&j(WpT0/lOY#4OYZ&cZr#4Ors#1ps!^#4O!^!_#5Q!_#O#4O#O#P#1p#P#o#4O#o#p#5Q#p;'S#4O;'S;=`#5w<%lO#4O00^#5XW(WpT0/lOY#5QZr#5Qrs#2ds#O#5Q#O#P#2d#P;'S#5Q;'S;=`#5q<%lO#5Q00^#5tP;=`<%l#5Q05x#5zP;=`<%l#4O01p#6WY(Wp(Z!bT0/lOY#5}Zr#5}rs#3Rsw#5}wx#5Qx#O#5}#O#P#2d#P;'S#5};'S;=`#6v<%lO#5}01p#6yP;=`<%l#5}07[#7PP;=`<%l#/d)3h#7ab$i&j$Q(Ch(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;ZAt#8vb$Z#t$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z'Ad#:Zp$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#U%Z#U#V#?i#V#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#d#Bq#d#l%Z#l#m#Es#m#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#<jk$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#>j_$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#?rd$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#A]f$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Bzc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Dbe$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#E|g$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Gpi$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x#Il_!g$b$i&j$O)Lv(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)[#Jv_al$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f#LS^h#)`#R-<U(Wp(Z!b$n7`OY*gZr*grs'}sw*gwx)rx!P*g!P!Q#MO!Q!^*g!^!_#Mt!_!`$ f!`#O*g#P;'S*g;'S;=`+Z<%lO*g(n#MXX$k&j(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El#M}Z#r(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx!_*g!_!`#Np!`#O*g#P;'S*g;'S;=`+Z<%lO*g(El#NyX$Q(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El$ oX#s(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g*)x$!ga#`*!Y$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`!a$#l!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(K[$#w_#k(Cl$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x$%Vag!*r#s(Ch$f#|$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`$&[!`!a$'f!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$&g_#s(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$'qa#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`!a$(v!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$)R`#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(Kd$*`a(r(Ct$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!a%Z!a!b$+e!b#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$+p`$i&j#{(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z%#`$,}_!|$Ip$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f$.X_!S0,v$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(n$/]Z$i&jO!^$0O!^!_$0f!_#i$0O#i#j$0k#j#l$0O#l#m$2^#m#o$0O#o#p$0f#p;'S$0O;'S;=`$4i<%lO$0O(n$0VT_#S$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c#S$0kO_#S(n$0p[$i&jO!Q&c!Q![$1f![!^&c!_!c&c!c!i$1f!i#T&c#T#Z$1f#Z#o&c#o#p$3|#p;'S&c;'S;=`&w<%lO&c(n$1kZ$i&jO!Q&c!Q![$2^![!^&c!_!c&c!c!i$2^!i#T&c#T#Z$2^#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$2cZ$i&jO!Q&c!Q![$3U![!^&c!_!c&c!c!i$3U!i#T&c#T#Z$3U#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$3ZZ$i&jO!Q&c!Q![$0O![!^&c!_!c&c!c!i$0O!i#T&c#T#Z$0O#Z#o&c#p;'S&c;'S;=`&w<%lO&c#S$4PR!Q![$4Y!c!i$4Y#T#Z$4Y#S$4]S!Q![$4Y!c!i$4Y#T#Z$4Y#q#r$0f(n$4lP;=`<%l$0O#1[$4z_!Y#)l$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$6U`#x(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;p$7c_$i&j(Wp(Z!b(a+4QOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$8qk$i&j(Wp(Z!b(T,2j$_#t(e$I[OY%ZYZ&cZr%Zrs&}st%Ztu$8buw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$8b![!^%Z!^!_*g!_!c%Z!c!}$8b!}#O%Z#O#P&c#P#R%Z#R#S$8b#S#T%Z#T#o$8b#o#p*g#p$g%Z$g;'S$8b;'S;=`$<l<%lO$8b+d$:qk$i&j(Wp(Z!b$_#tOY%ZYZ&cZr%Zrs&}st%Ztu$:fuw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$:f![!^%Z!^!_*g!_!c%Z!c!}$:f!}#O%Z#O#P&c#P#R%Z#R#S$:f#S#T%Z#T#o$:f#o#p*g#p$g%Z$g;'S$:f;'S;=`$<f<%lO$:f+d$<iP;=`<%l$:f07[$<oP;=`<%l$8b#Jf$<{X!_#Hb(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g,#x$=sa(y+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p#q$+e#q;'S%Z;'S;=`+a<%lO%Z)>v$?V_!^(CdvBr$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z?O$@a_!q7`$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$Aq|$i&j(Wp(Z!b'|0/l$]#t(T,2j(e$I[OX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr07[$D|k$i&j(Wp(Z!b'}0/l$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr",
        tokenizers: [br, Gr, tr, Ir, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, cr, new Er("$S~RRtu[#O#Pg#S#T#|~_P#o#pb~gOx~~jVO#i!P#i#j!U#j#l!P#l#m!q#m;'S!P;'S;=`#v<%lO!P~!UO!U~~!XS!Q![!e!c!i!e#T#Z!e#o#p#Z~!hR!Q![!q!c!i!q#T#Z!q~!tR!Q![!}!c!i!}#T#Z!}~#QR!Q![!P!c!i!P#T#Z!P~#^R!Q![#g!c!i#g#T#Z#g~#jS!Q![#g!c!i#g#T#Z#g#q#r!P~#yP;=`<%l!P~$RO(c~~", 141, 340), new Er("j~RQYZXz{^~^O(Q~~aP!P!Qd~iO(R~~", 25, 323)],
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
          get: rr => Mr[rr] || -1
        }, {
          term: 343,
          get: rr => Jr[rr] || -1
        }, {
          term: 95,
          get: rr => qr[rr] || -1
        }],
        tokenPrec: 15201
      });
    var ur = or(53246),
      Tr = or(53231),
      Yr = or(53233),
      sr = or(53225);
    const yr = [(0, sr.q)("function ${name}(${params}) {\n\t${}\n}", {
        label: "function",
        detail: "definition",
        type: "keyword"
      }), (0, sr.q)("for (let ${index} = 0; ${index} < ${bound}; ${index}++) {\n\t${}\n}", {
        label: "for",
        detail: "loop",
        type: "keyword"
      }), (0, sr.q)("for (let ${name} of ${collection}) {\n\t${}\n}", {
        label: "for",
        detail: "of loop",
        type: "keyword"
      }), (0, sr.q)("do {\n\t${}\n} while (${})", {
        label: "do",
        detail: "loop",
        type: "keyword"
      }), (0, sr.q)("while (${}) {\n\t${}\n}", {
        label: "while",
        detail: "loop",
        type: "keyword"
      }), (0, sr.q)("try {\n\t${}\n} catch (${error}) {\n\t${}\n}", {
        label: "try",
        detail: "/ catch block",
        type: "keyword"
      }), (0, sr.q)("if (${}) {\n\t${}\n}", {
        label: "if",
        detail: "block",
        type: "keyword"
      }), (0, sr.q)("if (${}) {\n\t${}\n} else {\n\t${}\n}", {
        label: "if",
        detail: "/ else block",
        type: "keyword"
      }), (0, sr.q)("class ${name} {\n\tconstructor(${params}) {\n\t\t${}\n\t}\n}", {
        label: "class",
        detail: "definition",
        type: "keyword"
      }), (0, sr.q)('import {${names}} from "${module}"\n${}', {
        label: "import",
        detail: "named",
        type: "keyword"
      }), (0, sr.q)('import ${name} from "${module}"\n${}', {
        label: "import",
        detail: "default",
        type: "keyword"
      })],
      ir = yr.concat([(0, sr.q)("interface ${name} {\n\t${}\n}", {
        label: "interface",
        detail: "definition",
        type: "keyword"
      }), (0, sr.q)("type ${name} = ${type}", {
        label: "type",
        detail: "definition",
        type: "keyword"
      }), (0, sr.q)("enum ${name} {\n\t${}\n}", {
        label: "enum",
        detail: "definition",
        type: "keyword"
      })]),
      Pr = new mr.p,
      jr = new Set(["Script", "Block", "FunctionExpression", "FunctionDeclaration", "ArrowFunction", "MethodDeclaration", "ForStatement"]);

    function rW(rr) {
      return (Wr, or) => {
        let mr = Wr.node.getChild("VariableDefinition");
        return mr && or(mr, rr), !0
      }
    }
    const WW = ["FunctionDeclaration"],
      oW = {
        FunctionDeclaration: rW("function"),
        ClassDeclaration: rW("class"),
        ClassExpression: () => !0,
        EnumDeclaration: rW("constant"),
        TypeAliasDeclaration: rW("type"),
        NamespaceDeclaration: rW("namespace"),
        VariableDefinition(rr, Wr) {
          rr.matchContext(WW) || Wr(rr, "variable")
        },
        TypeDefinition(rr, Wr) {
          Wr(rr, "type")
        },
        __proto__: null
      };

    function mW(rr, Wr) {
      let or = Pr.get(Wr);
      if (or) return or;
      let xr = [],
        Vr = !0;

      function Zr(Wr, or) {
        let mr = rr.sliceString(Wr.from, Wr.to);
        xr.push({
          label: mr,
          type: or
        })
      }
      return Wr.cursor(mr.e.IncludeAnonymous).iterate((Wr => {
        if (Vr) Vr = !1;
        else if (Wr.name) {
          let rr = oW[Wr.name];
          if (rr && rr(Wr, Zr) || jr.has(Wr.name)) return !1
        } else if (Wr.to - Wr.from > 8192) {
          for (let or of mW(rr, Wr.node)) xr.push(or);
          return !1
        }
      })), Pr.set(Wr, xr), xr
    }
    const xW = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,
      VW = ["TemplateString", "String", "RegExp", "LineComment", "BlockComment", "VariableDefinition", "TypeDefinition", "Label", "PropertyDefinition", "PropertyName", "PrivatePropertyDefinition", "PrivatePropertyName", "JSXText", "JSXAttributeValue", "JSXOpenTag", "JSXCloseTag", "JSXSelfClosingTag", ".", "?."];

    function ZW(rr) {
      let Wr = (0, ur.sb)(rr.state).resolveInner(rr.pos, -1);
      if (VW.indexOf(Wr.name) > -1) return null;
      let or = "VariableName" == Wr.name || Wr.to - Wr.from < 20 && xW.test(rr.state.sliceDoc(Wr.from, Wr.to));
      if (!or && !rr.explicit) return null;
      let mr = [];
      for (let xr = Wr; xr; xr = xr.parent) jr.has(xr.name) && (mr = mr.concat(mW(rr.state.doc, xr)));
      return {
        options: mr,
        from: or ? Wr.from : rr.pos,
        validFor: xW
      }
    }
    const dW = ur.k.define({
        name: "javascript",
        parser: Hr.configure({
          props: [ur.$.add({
            IfStatement: (0, ur.u)({
              except: /^\s*({|else\b)/
            }),
            TryStatement: (0, ur.u)({
              except: /^\s*({|catch\b|finally\b)/
            }),
            LabeledStatement: ur.H,
            SwitchBody: rr => {
              let Wr = rr.textAfter,
                or = /^\s*\}/.test(Wr),
                mr = /^\s*(case|default)\b/.test(Wr);
              return rr.baseIndent + (or ? 0 : mr ? 1 : 2) * rr.unit
            },
            Block: (0, ur.D)({
              closing: "}"
            }),
            ArrowFunction: rr => rr.baseIndent + rr.unit,
            "TemplateString BlockComment": () => null,
            "Statement Property": (0, ur.u)({
              except: /^\s*{/
            }),
            JSXElement(rr) {
              let Wr = /^\s*<\//.test(rr.textAfter);
              return rr.lineIndent(rr.node.from) + (Wr ? 0 : rr.unit)
            },
            JSXEscape(rr) {
              let Wr = /\s*\}/.test(rr.textAfter);
              return rr.lineIndent(rr.node.from) + (Wr ? 0 : rr.unit)
            },
            "JSXOpenTag JSXSelfClosingTag": rr => rr.column(rr.node.from) + rr.unit
          }), ur.Q.add({
            "Block ClassBody SwitchBody EnumBody ObjectExpression ArrayExpression ObjectType": ur.L,
            BlockComment: rr => ({
              from: rr.from + 2,
              to: rr.to - 2
            }),
            JSXElement(rr) {
              let Wr = rr.firstChild;
              if (!Wr || "JSXSelfClosingTag" == Wr.name) return null;
              let or = rr.lastChild;
              return {
                from: Wr.to,
                to: or.type.isError ? rr.to : or.from
              }
            },
            "JSXSelfClosingTag JSXOpenTag"(rr) {
              var Wr;
              let or = null === (Wr = rr.firstChild) || void 0 === Wr ? void 0 : Wr.nextSibling,
                mr = rr.lastChild;
              return !or || or.type.isError ? null : {
                from: or.to,
                to: mr.type.isError ? rr.to : mr.from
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
      RW = {
        test: rr => /^JSX/.test(rr.name),
        facet: (0, ur.B)({
          commentTokens: {
            block: {
              open: "{/*",
              close: "*/}"
            }
          }
        })
      },
      gW = dW.configure({
        dialect: "ts"
      }, "typescript"),
      XW = dW.configure({
        dialect: "jsx",
        props: [ur.lb.add((rr => rr.isTop ? [RW] : void 0))]
      }),
      nW = dW.configure({
        dialect: "jsx ts",
        props: [ur.lb.add((rr => rr.isTop ? [RW] : void 0))]
      }, "typescript");
    let SW = rr => ({
      label: rr,
      type: "keyword"
    });
    const EW = "break case const continue default delete export extends false finally in instanceof let new return static super switch this throw true typeof var yield".split(" ").map(SW),
      BW = EW.concat(["declare", "implements", "private", "protected", "public"].map(SW));

    function NW() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        Wr = rr.jsx ? rr.typescript ? nW : XW : rr.typescript ? gW : dW,
        or = rr.typescript ? ir.concat(BW) : yr.concat(EW);
      return new ur.o(Wr, [dW.data.of({
        autocomplete: (0, sr.p)(VW, (0, sr.k)(or))
      }), dW.data.of({
        autocomplete: ZW
      }), rr.jsx ? DW : []])
    }

    function UW(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rr.length;
      for (let mr = null === Wr || void 0 === Wr ? void 0 : Wr.firstChild; mr; mr = mr.nextSibling)
        if ("JSXIdentifier" == mr.name || "JSXBuiltin" == mr.name || "JSXNamespacedName" == mr.name || "JSXMemberExpression" == mr.name) return rr.sliceString(mr.from, Math.min(mr.to, or));
      return ""
    }
    const zW = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      DW = Yr.i.inputHandler.of(((rr, Wr, or, mr, xr) => {
        if ((zW ? rr.composing : rr.compositionStarted) || rr.state.readOnly || Wr != or || ">" != mr && "/" != mr || !dW.isActiveAt(rr.state, Wr, -1)) return !1;
        let Vr = xr(),
          {
            state: Zr
          } = Vr,
          dr = Zr.changeByRange((rr => {
            var Wr;
            let or, {
                head: xr
              } = rr,
              Vr = (0, ur.sb)(Zr).resolveInner(xr - 1, -1);
            if ("JSXStartTag" == Vr.name && (Vr = Vr.parent), Zr.doc.sliceString(xr - 1, xr) != mr || "JSXAttributeValue" == Vr.name && Vr.to > xr);
            else {
              if (">" == mr && "JSXFragmentTag" == Vr.name) return {
                range: rr,
                changes: {
                  from: xr,
                  insert: "</>"
                }
              };
              if ("/" == mr && "JSXStartCloseTag" == Vr.name) {
                let rr = Vr.parent,
                  mr = rr.parent;
                if (mr && rr.from == xr - 2 && ((or = UW(Zr.doc, mr.firstChild, xr)) || "JSXFragmentTag" == (null === (Wr = mr.firstChild) || void 0 === Wr ? void 0 : Wr.name))) {
                  let rr = `${or}>`;
                  return {
                    range: Tr.n.cursor(xr + rr.length, -1),
                    changes: {
                      from: xr,
                      insert: rr
                    }
                  }
                }
              } else if (">" == mr) {
                let Wr = function(rr) {
                  for (;;) {
                    if ("JSXOpenTag" == rr.name || "JSXSelfClosingTag" == rr.name || "JSXFragmentTag" == rr.name) return rr;
                    if ("JSXEscape" == rr.name || !rr.parent) return null;
                    rr = rr.parent
                  }
                }(Vr);
                if (Wr && "JSXOpenTag" == Wr.name && !/^\/?>|^<\//.test(Zr.doc.sliceString(xr, xr + 2)) && (or = UW(Zr.doc, Wr, xr))) return {
                  range: rr,
                  changes: {
                    from: xr,
                    insert: `</${or}>`
                  }
                }
              }
            }
            return {
              range: rr
            }
          }));
        return !dr.changes.empty && (rr.dispatch([Vr, Zr.update(dr, {
          userEvent: "input.complete",
          scrollIntoView: !0
        })]), !0)
      }))
  },
  53246: (rr, Wr, or) => {
    or.d(Wr, {
      $: () => br,
      B: () => Xr,
      D: () => Mr,
      H: () => qr,
      I: () => DW,
      L: () => yr,
      N: () => gW,
      Q: () => sr,
      U: () => zr,
      X: () => Or,
      Z: () => hr,
      c: () => KW,
      cb: () => Tr,
      db: () => kr,
      g: () => cr,
      hb: () => wr,
      jb: () => JW,
      k: () => Br,
      lb: () => nr,
      o: () => Ar,
      pb: () => FW,
      q: () => eW,
      qb: () => Ur,
      sb: () => Nr,
      u: () => Hr,
      y: () => AW
    });
    var mr, xr = or(53252),
      Vr = or(53231),
      Zr = or(53233),
      dr = or(53261),
      Rr = or(53236);
    const gr = new xr.h;

    function Xr(rr) {
      return Vr.r.define({
        combine: rr ? Wr => Wr.concat(rr) : void 0
      })
    }
    const nr = new xr.h;
    class Sr {
      constructor(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this.data = rr, this.name = mr, Vr.q.prototype.hasOwnProperty("tree") || Object.defineProperty(Vr.q.prototype, "tree", {
          get() {
            return Nr(this)
          }
        }), this.parser = Wr, this.extension = [Cr.of(this), Vr.q.languageData.of(((rr, Wr, or) => {
          let mr = Er(rr, Wr, or),
            xr = mr.type.prop(gr);
          if (!xr) return [];
          let Vr = rr.facet(xr),
            Zr = mr.type.prop(nr);
          if (Zr) {
            let xr = mr.resolve(Wr - mr.from, or);
            for (let Wr of Zr)
              if (Wr.test(xr, rr)) {
                let or = rr.facet(Wr.facet);
                return "replace" == Wr.type ? or : or.concat(Vr)
              }
          }
          return Vr
        }))].concat(or)
      }
      isActiveAt(rr, Wr) {
        return Er(rr, Wr, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1).type.prop(gr) == this.data
      }
      findRegions(rr) {
        let Wr = rr.facet(Cr);
        if ((null === Wr || void 0 === Wr ? void 0 : Wr.data) == this.data) return [{
          from: 0,
          to: rr.doc.length
        }];
        if (!Wr || !Wr.allowsNesting) return [];
        let or = [],
          mr = (rr, Wr) => {
            if (rr.prop(gr) == this.data) return void or.push({
              from: Wr,
              to: Wr + rr.length
            });
            let Vr = rr.prop(xr.h.mounted);
            if (Vr) {
              if (Vr.tree.prop(gr) == this.data) {
                if (Vr.overlay)
                  for (let rr of Vr.overlay) or.push({
                    from: rr.from + Wr,
                    to: rr.to + Wr
                  });
                else or.push({
                  from: Wr,
                  to: Wr + rr.length
                });
                return
              }
              if (Vr.overlay) {
                let rr = or.length;
                if (mr(Vr.tree, Vr.overlay[0].from + Wr), or.length > rr) return
              }
            }
            for (let or = 0; or < rr.children.length; or++) {
              let Vr = rr.children[or];
              Vr instanceof xr.z && mr(Vr, rr.positions[or] + Wr)
            }
          };
        return mr(Nr(rr), 0), or
      }
      get allowsNesting() {
        return !0
      }
    }

    function Er(rr, Wr, or) {
      let mr = rr.facet(Cr),
        Vr = Nr(rr).topNode;
      if (!mr || mr.allowsNesting)
        for (let Zr = Vr; Zr; Zr = Zr.enter(Wr, or, xr.e.ExcludeBuffers | xr.e.EnterBracketed)) Zr.type.isTop && (Vr = Zr);
      return Vr
    }
    Sr.setState = Vr.H.define();
    class Br extends Sr {
      constructor(rr, Wr, or) {
        super(rr, Wr, [], or), this.parser = Wr
      }
      static define(rr) {
        let Wr = Xr(rr.languageData);
        return new Br(Wr, rr.parser.configure({
          props: [gr.add((rr => rr.isTop ? Wr : void 0))]
        }), rr.name)
      }
      configure(rr, Wr) {
        return new Br(this.data, this.parser.configure(rr), Wr || this.name)
      }
      get allowsNesting() {
        return this.parser.hasWrappers()
      }
    }

    function Nr(rr) {
      let Wr = rr.field(Sr.state, !1);
      return Wr ? Wr.tree : xr.z.empty
    }

    function Ur(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rr.doc.length;
      var or;
      return (null === (or = rr.field(Sr.state, !1)) || void 0 === or ? void 0 : or.context.isDone(Wr)) || !1
    }

    function zr(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rr.viewport.to,
        or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        mr = function(rr, Wr) {
          let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
          var mr;
          let xr = null === (mr = rr.field(Sr.state, !1)) || void 0 === mr ? void 0 : mr.context;
          if (!xr) return null;
          let Vr = xr.viewport;
          xr.updateViewport({
            from: 0,
            to: Wr
          });
          let Zr = xr.isDone(Wr) || xr.work(or, Wr) ? xr.tree : null;
          return xr.updateViewport(Vr), Zr
        }(rr.state, Wr, or);
      return mr != Nr(rr.state) && rr.dispatch({}), !!mr
    }
    class Dr {
      constructor(rr) {
        this.doc = rr, this.cursorPos = 0, this.string = "", this.cursor = rr.iter()
      }
      get length() {
        return this.doc.length
      }
      syncTo(rr) {
        return this.string = this.cursor.next(rr - this.cursorPos).value, this.cursorPos = rr + this.string.length, this.cursorPos - this.string.length
      }
      chunk(rr) {
        return this.syncTo(rr), this.string
      }
      get lineChunks() {
        return !0
      }
      read(rr, Wr) {
        let or = this.cursorPos - this.string.length;
        return rr < or || Wr >= this.cursorPos ? this.doc.sliceString(rr, Wr) : this.string.slice(rr - or, Wr - or)
      }
    }
    let pr = null;
    class Kr {
      constructor(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          mr = arguments.length > 3 ? arguments[3] : void 0,
          xr = arguments.length > 4 ? arguments[4] : void 0,
          Vr = arguments.length > 5 ? arguments[5] : void 0,
          Zr = arguments.length > 6 ? arguments[6] : void 0,
          dr = arguments.length > 7 ? arguments[7] : void 0;
        this.parser = rr, this.state = Wr, this.fragments = or, this.tree = mr, this.treeLen = xr, this.viewport = Vr, this.skipped = Zr, this.scheduleOn = dr, this.parse = null, this.tempSkipped = []
      }
      static create(rr, Wr, or) {
        return new Kr(rr, Wr, [], xr.z.empty, 0, or, [], null)
      }
      startParse() {
        return this.parser.startParse(new Dr(this.state.doc), this.fragments)
      }
      work(rr, Wr) {
        return null != Wr && Wr >= this.state.doc.length && (Wr = void 0), this.tree != xr.z.empty && this.isDone(null !== Wr && void 0 !== Wr ? Wr : this.state.doc.length) ? (this.takeTree(), !0) : this.withContext((() => {
          var or;
          if ("number" == typeof rr) {
            let Wr = Date.now() + rr;
            rr = () => Date.now() > Wr
          }
          for (this.parse || (this.parse = this.startParse()), null != Wr && (null == this.parse.stoppedAt || this.parse.stoppedAt > Wr) && Wr < this.state.doc.length && this.parse.stopAt(Wr);;) {
            let mr = this.parse.advance();
            if (mr) {
              if (this.fragments = this.withoutTempSkipped(xr.w.addTree(mr, this.fragments, null != this.parse.stoppedAt)), this.treeLen = null !== (or = this.parse.stoppedAt) && void 0 !== or ? or : this.state.doc.length, this.tree = mr, this.parse = null, !(this.treeLen < (null !== Wr && void 0 !== Wr ? Wr : this.state.doc.length))) return !0;
              this.parse = this.startParse()
            }
            if (rr()) return !1
          }
        }))
      }
      takeTree() {
        let rr, Wr;
        this.parse && (rr = this.parse.parsedPos) >= this.treeLen && ((null == this.parse.stoppedAt || this.parse.stoppedAt > rr) && this.parse.stopAt(rr), this.withContext((() => {
          for (; !(Wr = this.parse.advance()););
        })), this.treeLen = rr, this.tree = Wr, this.fragments = this.withoutTempSkipped(xr.w.addTree(this.tree, this.fragments, !0)), this.parse = null)
      }
      withContext(rr) {
        let Wr = pr;
        pr = this;
        try {
          return rr()
        } finally {
          pr = Wr
        }
      }
      withoutTempSkipped(rr) {
        for (let Wr; Wr = this.tempSkipped.pop();) rr = Lr(rr, Wr.from, Wr.to);
        return rr
      }
      changes(rr, Wr) {
        let {
          fragments: or,
          tree: mr,
          treeLen: Vr,
          viewport: Zr,
          skipped: dr
        } = this;
        if (this.takeTree(), !rr.empty) {
          let Wr = [];
          if (rr.iterChangedRanges(((rr, or, mr, xr) => Wr.push({
              fromA: rr,
              toA: or,
              fromB: mr,
              toB: xr
            }))), or = xr.w.applyChanges(or, Wr), mr = xr.z.empty, Vr = 0, Zr = {
              from: rr.mapPos(Zr.from, -1),
              to: rr.mapPos(Zr.to, 1)
            }, this.skipped.length) {
            dr = [];
            for (let Wr of this.skipped) {
              let or = rr.mapPos(Wr.from, 1),
                mr = rr.mapPos(Wr.to, -1);
              or < mr && dr.push({
                from: or,
                to: mr
              })
            }
          }
        }
        return new Kr(this.parser, Wr, or, mr, Vr, Zr, dr, this.scheduleOn)
      }
      updateViewport(rr) {
        if (this.viewport.from == rr.from && this.viewport.to == rr.to) return !1;
        this.viewport = rr;
        let Wr = this.skipped.length;
        for (let or = 0; or < this.skipped.length; or++) {
          let {
            from: Wr,
            to: mr
          } = this.skipped[or];
          Wr < rr.to && mr > rr.from && (this.fragments = Lr(this.fragments, Wr, mr), this.skipped.splice(or--, 1))
        }
        return !(this.skipped.length >= Wr) && (this.reset(), !0)
      }
      reset() {
        this.parse && (this.takeTree(), this.parse = null)
      }
      skipUntilInView(rr, Wr) {
        this.skipped.push({
          from: rr,
          to: Wr
        })
      }
      static getSkippingParser(rr) {
        return new class extends xr.s {
          createParse(Wr, or, mr) {
            let Vr = mr[0].from,
              Zr = mr[mr.length - 1].to;
            return {
              parsedPos: Vr,
              advance() {
                let Wr = pr;
                if (Wr) {
                  for (let rr of mr) Wr.tempSkipped.push(rr);
                  rr && (Wr.scheduleOn = Wr.scheduleOn ? Promise.all([Wr.scheduleOn, rr]) : rr)
                }
                return this.parsedPos = Zr, new xr.z(xr.l.none, [], [], Zr - Vr)
              },
              stoppedAt: null,
              stopAt() {}
            }
          }
        }
      }
      isDone(rr) {
        rr = Math.min(rr, this.state.doc.length);
        let Wr = this.fragments;
        return this.treeLen >= rr && Wr.length && 0 == Wr[0].from && Wr[0].to >= rr
      }
      static get() {
        return pr
      }
    }

    function Lr(rr, Wr, or) {
      return xr.w.applyChanges(rr, [{
        fromA: Wr,
        toA: or,
        fromB: Wr,
        toB: or
      }])
    }
    class lr {
      constructor(rr) {
        this.context = rr, this.tree = rr.tree
      }
      apply(rr) {
        if (!rr.docChanged && this.tree == this.context.tree) return this;
        let Wr = this.context.changes(rr.changes, rr.state),
          or = this.context.treeLen == rr.startState.doc.length ? void 0 : Math.max(rr.changes.mapPos(this.context.treeLen), Wr.viewport.to);
        return Wr.work(20, or) || Wr.takeTree(), new lr(Wr)
      }
      static init(rr) {
        let Wr = Math.min(3e3, rr.doc.length),
          or = Kr.create(rr.facet(Cr).parser, rr, {
            from: 0,
            to: Wr
          });
        return or.work(20, Wr) || or.takeTree(), new lr(or)
      }
    }
    Sr.state = Vr.I.define({
      create: lr.init,
      update(rr, Wr) {
        for (let or of Wr.effects)
          if (or.is(Sr.setState)) return or.value;
        return Wr.startState.facet(Cr) != Wr.state.facet(Cr) ? lr.init(Wr.state) : rr.apply(Wr)
      }
    });
    let Qr = rr => {
      let Wr = setTimeout((() => rr()), 500);
      return () => clearTimeout(Wr)
    };
    "undefined" != typeof requestIdleCallback && (Qr = rr => {
      let Wr = -1,
        or = setTimeout((() => {
          Wr = requestIdleCallback(rr, {
            timeout: 400
          })
        }), 100);
      return () => Wr < 0 ? clearTimeout(or) : cancelIdleCallback(Wr)
    });
    const Fr = "undefined" != typeof navigator && (null === (mr = navigator.scheduling) || void 0 === mr ? void 0 : mr.isInputPending) ? () => navigator.scheduling.isInputPending() : null,
      ar = Zr.o.fromClass(class {
        constructor(rr) {
          this.view = rr, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork()
        }
        update(rr) {
          let Wr = this.view.state.field(Sr.state).context;
          (Wr.updateViewport(rr.view.viewport) || this.view.viewport.to > Wr.treeLen) && this.scheduleWork(), (rr.docChanged || rr.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(Wr)
        }
        scheduleWork() {
          if (this.working) return;
          let {
            state: rr
          } = this.view, Wr = rr.field(Sr.state);
          Wr.tree == Wr.context.tree && Wr.context.isDone(rr.doc.length) || (this.working = Qr(this.work))
        }
        work(rr) {
          this.working = null;
          let Wr = Date.now();
          if (this.chunkEnd < Wr && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = Wr + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return;
          let {
            state: or,
            viewport: {
              to: mr
            }
          } = this.view, xr = or.field(Sr.state);
          if (xr.tree == xr.context.tree && xr.context.isDone(mr + 1e5)) return;
          let Vr = Date.now() + Math.min(this.chunkBudget, 100, rr && !Fr ? Math.max(25, rr.timeRemaining() - 5) : 1e9),
            Zr = xr.context.treeLen < mr && or.doc.length > mr + 1e3,
            dr = xr.context.work((() => Fr && Fr() || Date.now() > Vr), mr + (Zr ? 0 : 1e5));
          this.chunkBudget -= Date.now() - Wr, (dr || this.chunkBudget <= 0) && (xr.context.takeTree(), this.view.dispatch({
            effects: Sr.setState.of(new lr(xr.context))
          })), this.chunkBudget > 0 && (!dr || Zr) && this.scheduleWork(), this.checkAsyncSchedule(xr.context)
        }
        checkAsyncSchedule(rr) {
          rr.scheduleOn && (this.workScheduled++, rr.scheduleOn.then((() => this.scheduleWork())).catch((rr => (0, Zr.cb)(this.view.state, rr))).then((() => this.workScheduled--)), rr.scheduleOn = null)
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
      Cr = Vr.r.define({
        combine: rr => rr.length ? rr[0] : null,
        enables: rr => [Sr.state, ar, Zr.i.contentAttributes.compute([rr], (Wr => {
          let or = Wr.facet(rr);
          return or && or.name ? {
            "data-language": or.name
          } : {}
        }))]
      });
    class Ar {
      constructor(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        this.language = rr, this.support = Wr, this.extension = [rr, Wr]
      }
    }
    const fr = Vr.r.define(),
      wr = Vr.r.define({
        combine: rr => {
          if (!rr.length) return "  ";
          let Wr = rr[0];
          if (!Wr || /\S/.test(Wr) || Array.from(Wr).some((rr => rr != Wr[0]))) throw new Error("Invalid indent unit: " + JSON.stringify(rr[0]));
          return Wr
        }
      });

    function Or(rr) {
      let Wr = rr.facet(wr);
      return 9 == Wr.charCodeAt(0) ? rr.tabSize * Wr.length : Wr.length
    }

    function kr(rr, Wr) {
      let or = "",
        mr = rr.tabSize,
        xr = rr.facet(wr)[0];
      if ("\t" == xr) {
        for (; Wr >= mr;) or += "\t", Wr -= mr;
        xr = " "
      }
      for (let Vr = 0; Vr < Wr; Vr++) or += xr;
      return or
    }

    function hr(rr, Wr) {
      rr instanceof Vr.q && (rr = new cr(rr));
      for (let mr of rr.state.facet(fr)) {
        let or = mr(rr, Wr);
        if (void 0 !== or) return or
      }
      let or = Nr(rr.state);
      return or.length >= Wr ? function(rr, Wr, or) {
        let mr = Wr.resolveStack(or),
          xr = Wr.resolveInner(or, -1).resolve(or, 0).enterUnfinishedNodesBefore(or);
        if (xr != mr.node) {
          let rr = [];
          for (let Wr = xr; Wr && !(Wr.from < mr.node.from || Wr.to > mr.node.to || Wr.from == mr.node.from && Wr.type == mr.node.type); Wr = Wr.parent) rr.push(Wr);
          for (let Wr = rr.length - 1; Wr >= 0; Wr--) mr = {
            node: rr[Wr],
            next: mr
          }
        }
        return Gr(mr, rr, or)
      }(rr, or, Wr) : null
    }
    class cr {
      constructor(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.state = rr, this.options = Wr, this.unit = Or(rr)
      }
      lineAt(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          or = this.state.doc.lineAt(rr),
          {
            simulateBreak: mr,
            simulateDoubleBreak: xr
          } = this.options;
        return null != mr && mr >= or.from && mr <= or.to ? xr && mr == rr ? {
          text: "",
          from: rr
        } : (Wr < 0 ? mr < rr : mr <= rr) ? {
          text: or.text.slice(mr - or.from),
          from: mr
        } : {
          text: or.text.slice(0, mr - or.from),
          from: or.from
        } : or
      }
      textAfterPos(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        if (this.options.simulateDoubleBreak && rr == this.options.simulateBreak) return "";
        let {
          text: or,
          from: mr
        } = this.lineAt(rr, Wr);
        return or.slice(rr - mr, Math.min(or.length, rr + 100 - mr))
      }
      column(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: or,
            from: mr
          } = this.lineAt(rr, Wr),
          xr = this.countColumn(or, rr - mr),
          Vr = this.options.overrideIndentation ? this.options.overrideIndentation(mr) : -1;
        return Vr > -1 && (xr += Vr - this.countColumn(or, or.search(/\S|$/))), xr
      }
      countColumn(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rr.length;
        return (0, Vr.Z)(rr, this.state.tabSize, Wr)
      }
      lineIndent(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: or,
            from: mr
          } = this.lineAt(rr, Wr),
          xr = this.options.overrideIndentation;
        if (xr) {
          let rr = xr(mr);
          if (rr > -1) return rr
        }
        return this.countColumn(or, or.search(/\S|$/))
      }
      get simulatedBreak() {
        return this.options.simulateBreak || null
      }
    }
    const br = new xr.h;

    function Gr(rr, Wr, or) {
      for (let mr = rr; mr; mr = mr.next) {
        let rr = tr(mr.node);
        if (rr) return rr(Ir.create(Wr, or, mr))
      }
      return 0
    }

    function tr(rr) {
      let Wr = rr.type.prop(br);
      if (Wr) return Wr;
      let or, mr = rr.firstChild;
      if (mr && (or = mr.type.prop(xr.h.closedBy))) {
        let Wr = rr.lastChild,
          mr = Wr && or.indexOf(Wr.name) > -1;
        return rr => Jr(rr, !0, 1, void 0, mr && ! function(rr) {
          return rr.pos == rr.options.simulateBreak && rr.options.simulateDoubleBreak
        }(rr) ? Wr.from : void 0)
      }
      return null == rr.parent ? er : null
    }

    function er() {
      return 0
    }
    class Ir extends cr {
      constructor(rr, Wr, or) {
        super(rr.state, rr.options), this.base = rr, this.pos = Wr, this.context = or
      }
      get node() {
        return this.context.node
      }
      static create(rr, Wr, or) {
        return new Ir(rr, Wr, or)
      }
      get textAfter() {
        return this.textAfterPos(this.pos)
      }
      get baseIndent() {
        return this.baseIndentFor(this.node)
      }
      baseIndentFor(rr) {
        let Wr = this.state.doc.lineAt(rr.from);
        for (;;) {
          let or = rr.resolve(Wr.from);
          for (; or.parent && or.parent.from == or.from;) or = or.parent;
          if (vr(or, rr)) break;
          Wr = this.state.doc.lineAt(or.from)
        }
        return this.lineIndent(Wr.from)
      }
      continue () {
        return Gr(this.context.next, this.base, this.pos)
      }
    }

    function vr(rr, Wr) {
      for (let or = Wr; or; or = or.parent)
        if (rr == or) return !0;
      return !1
    }

    function Mr(rr) {
      let {
        closing: Wr,
        align: or = !0,
        units: mr = 1
      } = rr;
      return rr => Jr(rr, or, mr, Wr)
    }

    function Jr(rr, Wr, or, mr, xr) {
      let Vr = rr.textAfter,
        Zr = Vr.match(/^\s*/)[0].length,
        dr = mr && Vr.slice(Zr, Zr + mr.length) == mr || xr == rr.pos + Zr,
        Rr = Wr ? function(rr) {
          let Wr = rr.node,
            or = Wr.childAfter(Wr.from),
            mr = Wr.lastChild;
          if (!or) return null;
          let xr = rr.options.simulateBreak,
            Vr = rr.state.doc.lineAt(or.from),
            Zr = null == xr || xr <= Vr.from ? Vr.to : Math.min(Vr.to, xr);
          for (let dr = or.to;;) {
            let rr = Wr.childAfter(dr);
            if (!rr || rr == mr) return null;
            if (!rr.type.isSkipped) {
              if (rr.from >= Zr) return null;
              let Wr = /^ */.exec(Vr.text.slice(or.to - Vr.from))[0].length;
              return {
                from: or.from,
                to: or.to + Wr
              }
            }
            dr = rr.to
          }
        }(rr) : null;
      return Rr ? dr ? rr.column(Rr.from) : rr.column(Rr.to) : rr.baseIndent + (dr ? 0 : rr.unit * or)
    }
    const qr = rr => rr.baseIndent;

    function Hr() {
      let {
        except: rr,
        units: Wr = 1
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return or => {
        let mr = rr && rr.test(or.textAfter);
        return or.baseIndent + (mr ? 0 : Wr * or.unit)
      }
    }
    const ur = 200;

    function Tr() {
      return Vr.q.transactionFilter.of((rr => {
        if (!rr.docChanged || !rr.isUserEvent("input.type") && !rr.isUserEvent("input.complete")) return rr;
        let Wr = rr.startState.languageDataAt("indentOnInput", rr.startState.selection.main.head);
        if (!Wr.length) return rr;
        let or = rr.newDoc,
          {
            head: mr
          } = rr.newSelection.main,
          xr = or.lineAt(mr);
        if (mr > xr.from + ur) return rr;
        let Vr = or.sliceString(xr.from, mr);
        if (!Wr.some((rr => rr.test(Vr)))) return rr;
        let {
          state: Zr
        } = rr, dr = -1, Rr = [];
        for (let {
            head: gr
          }
          of Zr.selection.zS) {
          let rr = Zr.doc.lineAt(gr);
          if (rr.from == dr) continue;
          dr = rr.from;
          let Wr = hr(Zr, rr.from);
          if (null == Wr) continue;
          let or = /^\s*/.exec(rr.text)[0],
            mr = kr(Zr, Wr);
          or != mr && Rr.push({
            from: rr.from,
            to: rr.from + or.length,
            insert: mr
          })
        }
        return Rr.length ? [rr, {
          changes: Rr,
          sequential: !0
        }] : rr
      }))
    }
    const Yr = Vr.r.define(),
      sr = new xr.h;

    function yr(rr) {
      let Wr = rr.firstChild,
        or = rr.lastChild;
      return Wr && Wr.to < or.from ? {
        from: Wr.to,
        to: or.type.isError ? rr.to : or.from
      } : null
    }

    function ir(rr) {
      let Wr = rr.lastChild;
      return Wr && Wr.to == rr.to && Wr.type.isError
    }

    function Pr(rr, Wr, or) {
      for (let mr of rr.facet(Yr)) {
        let xr = mr(rr, Wr, or);
        if (xr) return xr
      }
      return function(rr, Wr, or) {
        let mr = Nr(rr);
        if (mr.length < or) return null;
        let xr = null;
        for (let Vr = mr.resolveStack(or, 1); Vr; Vr = Vr.next) {
          let Zr = Vr.node;
          if (Zr.to <= or || Zr.from > or) continue;
          if (xr && Zr.from < Wr) break;
          let dr = Zr.type.prop(sr);
          if (dr && (Zr.to < mr.length - 50 || mr.length == rr.doc.length || !ir(Zr))) {
            let mr = dr(Zr, rr);
            mr && mr.from <= or && mr.from >= Wr && mr.to > or && (xr = mr)
          }
        }
        return xr
      }(rr, Wr, or)
    }

    function jr(rr, Wr) {
      let or = Wr.mapPos(rr.from, 1),
        mr = Wr.mapPos(rr.to, -1);
      return or >= mr ? void 0 : {
        from: or,
        to: mr
      }
    }
    const rW = Vr.H.define({
        map: jr
      }),
      WW = Vr.H.define({
        map: jr
      });

    function oW(rr) {
      let Wr = [];
      for (let {
          head: or
        }
        of rr.state.selection.zS) Wr.some((rr => rr.from <= or && rr.to >= or)) || Wr.push(rr.lineBlockAt(or));
      return Wr
    }
    const mW = Vr.I.define({
      create: () => Zr.d.none,
      update(rr, Wr) {
        Wr.isUserEvent("delete") && Wr.changes.iterChangedRanges(((Wr, or) => rr = xW(rr, Wr, or))), rr = rr.map(Wr.changes);
        for (let or of Wr.effects)
          if (or.is(rW) && !ZW(rr, or.value.from, or.value.to)) {
            let {
              preparePlaceholder: mr
            } = Wr.state.facet(nW), xr = mr ? Zr.d.replace({
              widget: new NW(mr(Wr.state, or.value))
            }) : BW;
            rr = rr.update({
              add: [xr.range(or.value.from, or.value.to)]
            })
          } else or.is(WW) && (rr = rr.update({
            filter: (rr, Wr) => or.value.from != rr || or.value.to != Wr,
            filterFrom: or.value.from,
            filterTo: or.value.to
          }));
        return Wr.selection && (rr = xW(rr, Wr.selection.main.head)), rr
      },
      provide: rr => Zr.i.nm.from(rr),
      toJSON(rr, Wr) {
        let or = [];
        return rr.between(0, Wr.doc.length, ((rr, Wr) => {
          or.push(rr, Wr)
        })), or
      },
      fromJSON(rr) {
        if (!Array.isArray(rr) || rr.length % 2) throw new RangeError("Invalid JSON for fold state");
        let Wr = [];
        for (let or = 0; or < rr.length;) {
          let mr = rr[or++],
            xr = rr[or++];
          if ("number" != typeof mr || "number" != typeof xr) throw new RangeError("Invalid JSON for fold state");
          Wr.push(BW.range(mr, xr))
        }
        return Zr.d.set(Wr, !0)
      }
    });

    function xW(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Wr,
        mr = !1;
      return rr.between(Wr, or, ((rr, xr) => {
        rr < or && xr > Wr && (mr = !0)
      })), mr ? rr.update({
        filterFrom: Wr,
        filterTo: or,
        filter: (rr, mr) => rr >= or || mr <= Wr
      }) : rr
    }

    function VW(rr, Wr, or) {
      var mr;
      let xr = null;
      return null === (mr = rr.field(mW, !1)) || void 0 === mr || mr.between(Wr, or, ((rr, Wr) => {
        (!xr || xr.from > rr) && (xr = {
          from: rr,
          to: Wr
        })
      })), xr
    }

    function ZW(rr, Wr, or) {
      let mr = !1;
      return rr.between(Wr, Wr, ((rr, xr) => {
        rr == Wr && xr == or && (mr = !0)
      })), mr
    }

    function dW(rr, Wr) {
      return rr.field(mW, !1) ? Wr : Wr.concat(Vr.H.appendConfig.of(SW()))
    }

    function RW(rr, Wr) {
      let or = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
        mr = rr.state.doc.lineAt(Wr.from).number,
        xr = rr.state.doc.lineAt(Wr.to).number;
      return Zr.i.announce.of(`${rr.state.phrase(or?"Folded lines":"Unfolded lines")} ${mr} ${rr.state.phrase("to")} ${xr}.`)
    }
    const gW = [{
        key: "Ctrl-Shift-[",
        mac: "Cmd-Alt-[",
        run: rr => {
          for (let Wr of oW(rr)) {
            let or = Pr(rr.state, Wr.from, Wr.to);
            if (or) return rr.dispatch({
              effects: dW(rr.state, [rW.of(or), RW(rr, or)])
            }), !0
          }
          return !1
        }
      }, {
        key: "Ctrl-Shift-]",
        mac: "Cmd-Alt-]",
        run: rr => {
          if (!rr.state.field(mW, !1)) return !1;
          let Wr = [];
          for (let or of oW(rr)) {
            let mr = VW(rr.state, or.from, or.to);
            mr && Wr.push(WW.of(mr), RW(rr, mr, !1))
          }
          return Wr.length && rr.dispatch({
            effects: Wr
          }), Wr.length > 0
        }
      }, {
        key: "Ctrl-Alt-[",
        run: rr => {
          let {
            state: Wr
          } = rr, or = [];
          for (let mr = 0; mr < Wr.doc.length;) {
            let xr = rr.lineBlockAt(mr),
              Vr = Pr(Wr, xr.from, xr.to);
            Vr && or.push(rW.of(Vr)), mr = (Vr ? rr.lineBlockAt(Vr.to) : xr).to + 1
          }
          return or.length && rr.dispatch({
            effects: dW(rr.state, or)
          }), !!or.length
        }
      }, {
        key: "Ctrl-Alt-]",
        run: rr => {
          let Wr = rr.state.field(mW, !1);
          if (!Wr || !Wr.size) return !1;
          let or = [];
          return Wr.between(0, rr.state.doc.length, ((rr, Wr) => {
            or.push(WW.of({
              from: rr,
              to: Wr
            }))
          })), rr.dispatch({
            effects: or
          }), !0
        }
      }],
      XW = {
        placeholderDOM: null,
        preparePlaceholder: null,
        placeholderText: "\u2026"
      },
      nW = Vr.r.define({
        combine: rr => (0, Vr.X)(rr, XW)
      });

    function SW(rr) {
      let Wr = [mW, pW];
      return rr && Wr.push(nW.of(rr)), Wr
    }

    function EW(rr, Wr) {
      let {
        state: or
      } = rr, mr = or.facet(nW), xr = Wr => {
        let or = rr.lineBlockAt(rr.posAtDOM(Wr.target)),
          mr = VW(rr.state, or.from, or.to);
        mr && rr.dispatch({
          effects: WW.of(mr)
        }), Wr.preventDefault()
      };
      if (mr.placeholderDOM) return mr.placeholderDOM(rr, xr, Wr);
      let Vr = document.createElement("span");
      return Vr.textContent = mr.placeholderText, Vr.setAttribute("aria-label", or.phrase("folded code")), Vr.title = or.phrase("unfold"), Vr.className = "cm-foldPlaceholder", Vr.onclick = xr, Vr
    }
    const BW = Zr.d.replace({
      widget: new class extends Zr.s {
        toDOM(rr) {
          return EW(rr, null)
        }
      }
    });
    class NW extends Zr.s {
      constructor(rr) {
        super(), this.value = rr
      }
      eq(rr) {
        return this.value == rr.value
      }
      toDOM(rr) {
        return EW(rr, this.value)
      }
    }
    const UW = {
      openText: "\u2304",
      closedText: "\u203a",
      markerDOM: null,
      domEventHandlers: {},
      foldingChanged: () => !1
    };
    class zW extends Zr.m {
      constructor(rr, Wr) {
        super(), this.config = rr, this.open = Wr
      }
      eq(rr) {
        return this.config == rr.config && this.open == rr.open
      }
      toDOM(rr) {
        if (this.config.markerDOM) return this.config.markerDOM(this.open);
        let Wr = document.createElement("span");
        return Wr.textContent = this.open ? this.config.openText : this.config.closedText, Wr.title = rr.state.phrase(this.open ? "Fold line" : "Unfold line"), Wr
      }
    }

    function DW() {
      let rr = {
          ...UW,
          ...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
        },
        Wr = new zW(rr, !0),
        or = new zW(rr, !1),
        mr = Zr.o.fromClass(class {
          constructor(rr) {
            this.from = rr.viewport.from, this.markers = this.buildMarkers(rr)
          }
          update(Wr) {
            (Wr.docChanged || Wr.viewportChanged || Wr.startState.facet(Cr) != Wr.state.facet(Cr) || Wr.startState.field(mW, !1) != Wr.state.field(mW, !1) || Nr(Wr.startState) != Nr(Wr.state) || rr.foldingChanged(Wr)) && (this.markers = this.buildMarkers(Wr.view))
          }
          buildMarkers(rr) {
            let mr = new Vr.A;
            for (let xr of rr.viewportLineBlocks) {
              let Vr = VW(rr.state, xr.from, xr.to) ? or : Pr(rr.state, xr.from, xr.to) ? Wr : null;
              Vr && mr.add(xr.from, xr.from, Vr)
            }
            return mr.finish()
          }
        }),
        {
          domEventHandlers: xr
        } = rr;
      return [mr, (0, Zr.L)({
        class: "cm-foldGutter",
        markers(rr) {
          var Wr;
          return (null === (Wr = rr.plugin(mr)) || void 0 === Wr ? void 0 : Wr.markers) || Vr.E.empty
        },
        initialSpacer: () => new zW(rr, !1),
        domEventHandlers: {
          ...xr,
          click: (rr, Wr, or) => {
            if (xr.click && xr.click(rr, Wr, or)) return !0;
            let mr = VW(rr.state, Wr.from, Wr.to);
            if (mr) return rr.dispatch({
              effects: WW.of(mr)
            }), !0;
            let Vr = Pr(rr.state, Wr.from, Wr.to);
            return !!Vr && (rr.dispatch({
              effects: rW.of(Vr)
            }), !0)
          }
        }
      }), SW()]
    }
    const pW = Zr.i.baseTheme({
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
    class KW {
      constructor(rr, Wr) {
        let or;

        function mr(rr) {
          let Wr = Rr.b.newName();
          return (or || (or = Object.create(null)))["." + Wr] = rr, Wr
        }
        this.specs = rr;
        const xr = "string" == typeof Wr.all ? Wr.all : Wr.all ? mr(Wr.all) : void 0,
          Vr = Wr.scope;
        this.scope = Vr instanceof Sr ? rr => rr.prop(gr) == Vr.data : Vr ? rr => rr == Vr : void 0, this.style = (0, dr.h)(rr.map((rr => ({
          tag: rr.tag,
          class: rr.class || mr(Object.assign({}, rr, {
            tag: null
          }))
        }))), {
          all: xr
        }).style, this.module = or ? new Rr.b(or) : null, this.themeType = Wr.themeType
      }
      static define(rr, Wr) {
        return new KW(rr, Wr || {})
      }
    }
    const LW = Vr.r.define(),
      lW = Vr.r.define({
        combine: rr => rr.length ? [rr[0]] : null
      });

    function QW(rr) {
      let Wr = rr.facet(LW);
      return Wr.length ? Wr : rr.facet(lW)
    }

    function FW(rr, Wr) {
      let or, mr = [CW];
      return rr instanceof KW && (rr.module && mr.push(Zr.i.styleModule.of(rr.module)), or = rr.themeType), (null === Wr || void 0 === Wr ? void 0 : Wr.fallback) ? mr.push(lW.of(rr)) : or ? mr.push(LW.computeN([Zr.i.darkTheme], (Wr => Wr.facet(Zr.i.darkTheme) == ("dark" == or) ? [rr] : []))) : mr.push(LW.of(rr)), mr
    }
    class aW {
      constructor(rr) {
        this.markCache = Object.create(null), this.tree = Nr(rr.state), this.nm = this.buildDeco(rr, QW(rr.state)), this.decoratedTo = rr.viewport.to
      }
      update(rr) {
        let Wr = Nr(rr.state),
          or = QW(rr.state),
          mr = or != QW(rr.startState),
          {
            viewport: xr
          } = rr.view,
          Vr = rr.changes.mapPos(this.decoratedTo, 1);
        Wr.length < xr.to && !mr && Wr.type == this.tree.type && Vr >= xr.to ? (this.nm = this.nm.map(rr.changes), this.decoratedTo = Vr) : (Wr != this.tree || rr.viewportChanged || mr) && (this.tree = Wr, this.nm = this.buildDeco(rr.view, or), this.decoratedTo = xr.to)
      }
      buildDeco(rr, Wr) {
        if (!Wr || !this.tree.length) return Zr.d.none;
        let or = new Vr.A;
        for (let {
            from: mr,
            to: xr
          }
          of rr.Pxr)(0, dr.c)(this.tree, Wr, ((rr, Wr, mr) => {
          or.add(rr, Wr, this.markCache[mr] || (this.markCache[mr] = Zr.d.mark({
            class: mr
          })))
        }), mr, xr);
        return or.finish()
      }
    }
    const CW = Vr.y.high(Zr.o.fromClass(aW, {
        nm: rr => rr.nm
      })),
      AW = KW.define([{
        tag: dr.k.meta,
        color: "#404740"
      }, {
        tag: dr.k.link,
        textDecoration: "underline"
      }, {
        tag: dr.k.heading,
        textDecoration: "underline",
        fontWeight: "bold"
      }, {
        tag: dr.k.emphasis,
        fontStyle: "italic"
      }, {
        tag: dr.k.strong,
        fontWeight: "bold"
      }, {
        tag: dr.k.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: dr.k.keyword,
        color: "#708"
      }, {
        tag: [dr.k.atom, dr.k.bool, dr.k.url, dr.k.contentSeparator, dr.k.labelName],
        color: "#219"
      }, {
        tag: [dr.k.literal, dr.k.inserted],
        color: "#164"
      }, {
        tag: [dr.k.string, dr.k.deleted],
        color: "#a11"
      }, {
        tag: [dr.k.regexp, dr.k.escape, dr.k.special(dr.k.string)],
        color: "#e40"
      }, {
        tag: dr.k.definition(dr.k.variableName),
        color: "#00f"
      }, {
        tag: dr.k.local(dr.k.variableName),
        color: "#30a"
      }, {
        tag: [dr.k.typeName, dr.k.namespace],
        color: "#085"
      }, {
        tag: dr.k.className,
        color: "#167"
      }, {
        tag: [dr.k.special(dr.k.variableName), dr.k.macroName],
        color: "#256"
      }, {
        tag: dr.k.definition(dr.k.propertyName),
        color: "#00c"
      }, {
        tag: dr.k.comment,
        color: "#940"
      }, {
        tag: dr.k.invalid,
        color: "#f00"
      }]),
      fW = Zr.i.baseTheme({
        "&.cm-focused .cm-matchingBracket": {
          backgroundColor: "#328c8252"
        },
        "&.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#bb555544"
        }
      }),
      wW = 1e4,
      OW = "()[]{}",
      kW = Vr.r.define({
        combine: rr => (0, Vr.X)(rr, {
          afterCursor: !0,
          brackets: OW,
          maxScanDistance: wW,
          renderMatch: bW
        })
      }),
      hW = Zr.d.mark({
        class: "cm-matchingBracket"
      }),
      cW = Zr.d.mark({
        class: "cm-nonmatchingBracket"
      });

    function bW(rr) {
      let Wr = [],
        or = rr.matched ? hW : cW;
      return Wr.push(or.range(rr.start.from, rr.start.to)), rr.end && Wr.push(or.range(rr.end.from, rr.end.to)), Wr
    }

    function GW(rr) {
      let Wr = [],
        or = rr.facet(kW);
      for (let mr of rr.selection.zS) {
        if (!mr.empty) continue;
        let xr = JW(rr, mr.head, -1, or) || mr.head > 0 && JW(rr, mr.head - 1, 1, or) || or.afterCursor && (JW(rr, mr.head, 1, or) || mr.head < rr.doc.length && JW(rr, mr.head + 1, -1, or));
        xr && (Wr = Wr.concat(or.renderMatch(xr, rr)))
      }
      return Zr.d.set(Wr, !0)
    }
    const tW = [Zr.o.fromClass(class {
      constructor(rr) {
        this.paused = !1, this.nm = GW(rr.state)
      }
      update(rr) {
        (rr.docChanged || rr.selectionSet || this.paused) && (rr.view.composing ? (this.nm = this.nm.map(rr.changes), this.paused = !0) : (this.nm = GW(rr.state), this.paused = !1))
      }
    }, {
      nm: rr => rr.nm
    }), fW];

    function eW() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [kW.of(rr), tW]
    }
    const IW = new xr.h;

    function vW(rr, Wr, or) {
      let mr = rr.prop(Wr < 0 ? xr.h.openedBy : xr.h.closedBy);
      if (mr) return mr;
      if (1 == rr.name.length) {
        let mr = or.indexOf(rr.name);
        if (mr > -1 && mr % 2 == (Wr < 0 ? 1 : 0)) return [or[mr + Wr]]
      }
      return null
    }

    function MW(rr) {
      let Wr = rr.type.prop(IW);
      return Wr ? Wr(rr.node) : rr
    }

    function JW(rr, Wr, or) {
      let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        xr = mr.maxScanDistance || wW,
        Vr = mr.brackets || OW,
        Zr = Nr(rr),
        dr = Zr.resolveInner(Wr, or);
      for (let Rr = dr; Rr; Rr = Rr.parent) {
        let mr = vW(Rr.type, or, Vr);
        if (mr && Rr.from < Rr.to) {
          let xr = MW(Rr);
          if (xr && (or > 0 ? Wr >= xr.from && Wr < xr.to : Wr > xr.from && Wr <= xr.to)) return qW(rr, Wr, or, Rr, xr, mr, Vr)
        }
      }
      return function(rr, Wr, or, mr, xr, Vr, Zr) {
        if (or < 0 ? !Wr : Wr == rr.doc.length) return null;
        let dr = or < 0 ? rr.sliceDoc(Wr - 1, Wr) : rr.sliceDoc(Wr, Wr + 1),
          Rr = Zr.indexOf(dr);
        if (Rr < 0 || Rr % 2 == 0 != or > 0) return null;
        let gr = {
            from: or < 0 ? Wr - 1 : Wr,
            to: or > 0 ? Wr + 1 : Wr
          },
          Xr = rr.doc.iterRange(Wr, or > 0 ? rr.doc.length : 0),
          nr = 0;
        for (let Sr = 0; !Xr.next().done && Sr <= Vr;) {
          let rr = Xr.value;
          or < 0 && (Sr += rr.length);
          let Vr = Wr + Sr * or;
          for (let Wr = or > 0 ? 0 : rr.length - 1, dr = or > 0 ? rr.length : -1; Wr != dr; Wr += or) {
            let dr = Zr.indexOf(rr[Wr]);
            if (!(dr < 0 || mr.resolveInner(Vr + Wr, 1).type != xr))
              if (dr % 2 == 0 == or > 0) nr++;
              else {
                if (1 == nr) return {
                  start: gr,
                  end: {
                    from: Vr + Wr,
                    to: Vr + Wr + 1
                  },
                  matched: dr >> 1 == Rr >> 1
                };
                nr--
              }
          }
          or > 0 && (Sr += rr.length)
        }
        return Xr.done ? {
          start: gr,
          matched: !1
        } : null
      }(rr, Wr, or, Zr, dr.type, xr, Vr)
    }

    function qW(rr, Wr, or, mr, xr, Vr, Zr) {
      let dr = mr.parent,
        Rr = {
          from: xr.from,
          to: xr.to
        },
        gr = 0,
        Xr = null === dr || void 0 === dr ? void 0 : dr.cursor();
      if (Xr && (or < 0 ? Xr.childBefore(mr.from) : Xr.childAfter(mr.to)))
        do {
          if (or < 0 ? Xr.to <= mr.from : Xr.from >= mr.to) {
            if (0 == gr && Vr.indexOf(Xr.type.name) > -1 && Xr.from < Xr.to) {
              let rr = MW(Xr);
              return {
                start: Rr,
                end: rr ? {
                  from: rr.from,
                  to: rr.to
                } : void 0,
                matched: !0
              }
            }
            if (vW(Xr.type, or, Zr)) gr++;
            else if (vW(Xr.type, -or, Zr)) {
              if (0 == gr) {
                let rr = MW(Xr);
                return {
                  start: Rr,
                  end: rr && rr.from < rr.to ? {
                    from: rr.from,
                    to: rr.to
                  } : void 0,
                  matched: !1
                }
              }
              gr--
            }
          }
        } while (or < 0 ? Xr.prevSibling() : Xr.nextSibling());
      return {
        start: Rr,
        matched: !1
      }
    }
    const HW = Object.create(null),
      uW = [xr.l.none],
      TW = [],
      YW = Object.create(null),
      sW = Object.create(null);
    for (let [PW, jW] of [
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
      ]) sW[PW] = iW(HW, jW);

    function yW(rr, Wr) {
      TW.indexOf(rr) > -1 || (TW.push(rr), console.warn(Wr))
    }

    function iW(rr, Wr) {
      let or = [];
      for (let xr of Wr.split(" ")) {
        let Wr = [];
        for (let or of xr.split(".")) {
          let mr = rr[or] || dr.k[or];
          mr ? "function" == typeof mr ? Wr.length ? Wr = Wr.map(mr) : yW(or, `Modifier ${or} used at start of tag`) : Wr.length ? yW(or, `Tag ${or} used as modifier`) : Wr = Array.isArray(mr) ? mr : [mr] : yW(or, `Unknown highlighting tag ${or}`)
        }
        for (let rr of Wr) or.push(rr)
      }
      if (!or.length) return 0;
      let mr = Wr.replace(/ /g, "_"),
        Vr = mr + " " + or.map((rr => rr.id)),
        Zr = YW[Vr];
      if (Zr) return Zr.id;
      let Rr = YW[Vr] = xr.l.define({
        id: uW.length,
        name: mr,
        props: [(0, dr.g)({
          [mr]: or
        })]
      });
      return uW.push(Rr), Rr.id
    }
    Zr.f.RTL, Zr.f.LTR
  },
  53283: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => pr,
      e: () => Qr
    });
    var mr = or(53233),
      xr = or(53231),
      Vr = or(53244);
    class Zr {
      constructor(rr, Wr, or) {
        this.from = rr, this.to = Wr, this.diagnostic = or
      }
    }
    class dr {
      constructor(rr, Wr, or) {
        this.diagnostics = rr, this.panel = Wr, this.selected = or
      }
      static init(rr, Wr, or) {
        let Vr = or.facet(Lr).markerFilter;
        Vr && (rr = Vr(rr, or));
        let Zr = rr.slice().sort(((rr, Wr) => rr.from - Wr.from || rr.to - Wr.to)),
          gr = new xr.A,
          Xr = [],
          nr = 0,
          Sr = or.doc.iter(),
          Er = 0,
          Br = or.doc.length;
        for (let xr = 0;;) {
          let rr, Wr, or = xr == Zr.length ? null : Zr[xr];
          if (!or && !Xr.length) break;
          if (Xr.length) rr = nr, Wr = Xr.reduce(((rr, Wr) => Math.min(rr, Wr.to)), or && or.from > rr ? or.from : 1e8);
          else {
            if (rr = or.from, rr > Br) break;
            Wr = or.to, Xr.push(or), xr++
          }
          for (; xr < Zr.length;) {
            let or = Zr[xr];
            if (or.from != rr || !(or.to > or.from || or.to == rr)) {
              Wr = Math.min(or.from, Wr);
              break
            }
            Xr.push(or), xr++, Wr = Math.min(or.to, Wr)
          }
          Wr = Math.min(Wr, Br);
          let Vr = !1;
          if (Xr.some((or => or.from == rr && (or.to == Wr || Wr == Br))) && (Vr = rr == Wr, !Vr && Wr - rr < 10)) {
            let or = rr - (Er + Sr.value.length);
            or > 0 && (Sr.next(or), Er = rr);
            for (let mr = rr;;) {
              if (mr >= Wr) {
                Vr = !0;
                break
              }
              if (!Sr.lineBreak && Er + Sr.value.length > mr) break;
              mr = Er + Sr.value.length, Er += Sr.value.length, Sr.next()
            }
          }
          let dr = cr(Xr);
          if (Vr) gr.add(rr, rr, mr.d.widget({
            widget: new Cr(dr),
            diagnostics: Xr.slice()
          }));
          else {
            let or = Xr.reduce(((rr, Wr) => Wr.markClass ? rr + " " + Wr.markClass : rr), "");
            gr.add(rr, Wr, mr.d.mark({
              class: "cm-lintRange cm-lintRange-" + dr + or,
              diagnostics: Xr.slice(),
              inclusiveEnd: Xr.some((rr => rr.to > Wr))
            }))
          }
          if (nr = Wr, nr == Br) break;
          for (let mr = 0; mr < Xr.length; mr++) Xr[mr].to <= nr && Xr.splice(mr--, 1)
        }
        let Nr = gr.finish();
        return new dr(Nr, Wr, Rr(Nr))
      }
    }

    function Rr(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        mr = null;
      return rr.between(or, 1e9, ((rr, or, xr) => {
        let {
          spec: Vr
        } = xr;
        if (!(Wr && Vr.diagnostics.indexOf(Wr) < 0))
          if (mr) {
            if (Vr.diagnostics.indexOf(mr.diagnostic) < 0) return !1;
            mr = new Zr(mr.from, or, mr.diagnostic)
          } else mr = new Zr(rr, or, Wr || Vr.diagnostics[0])
      })), mr
    }

    function gr(rr, Wr) {
      let or = Wr.pos,
        mr = Wr.end || or,
        xr = rr.state.facet(Lr).hideOn(rr, or, mr);
      if (null != xr) return xr;
      let Vr = rr.startState.doc.lineAt(Wr.pos);
      return !(!rr.effects.some((rr => rr.is(nr))) && !rr.changes.touchesRange(Vr.from, Math.max(Vr.to, mr)))
    }

    function Xr(rr, Wr) {
      return rr.field(Br, !1) ? Wr : Wr.concat(xr.H.appendConfig.of(br))
    }
    const nr = xr.H.define(),
      Sr = xr.H.define(),
      Er = xr.H.define(),
      Br = xr.I.define({
        create: () => new dr(mr.d.none, null, null),
        update(rr, Wr) {
          if (Wr.docChanged && rr.diagnostics.size) {
            let or = rr.diagnostics.map(Wr.changes),
              mr = null,
              xr = rr.panel;
            if (rr.selected) {
              let xr = Wr.changes.mapPos(rr.selected.from, 1);
              mr = Rr(or, rr.selected.diagnostic, xr) || Rr(or, null, xr)
            }!or.size && xr && Wr.state.facet(Lr).autoPanel && (xr = null), rr = new dr(or, xr, mr)
          }
          for (let or of Wr.effects)
            if (or.is(nr)) {
              let mr = Wr.state.facet(Lr).autoPanel ? or.value.length ? fr.open : null : rr.panel;
              rr = dr.init(or.value, mr, Wr.state)
            } else or.is(Sr) ? rr = new dr(rr.diagnostics, or.value ? fr.open : null, rr.selected) : or.is(Er) && (rr = new dr(rr.diagnostics, rr.panel, or.value));
          return rr
        },
        provide: rr => [mr.tb.from(rr, (rr => rr.panel)), mr.i.nm.from(rr, (rr => rr.diagnostics))]
      });
    const Nr = mr.d.mark({
      class: "cm-lintRange cm-lintRange-active"
    });

    function Ur(rr, Wr, or) {
      let mr, {
          diagnostics: xr
        } = rr.state.field(Br),
        Vr = -1,
        Zr = -1;
      xr.between(Wr - (or < 0 ? 1 : 0), Wr + (or > 0 ? 1 : 0), ((rr, xr, dr) => {
        let {
          spec: Rr
        } = dr;
        if (Wr >= rr && Wr <= xr && (rr == xr || (Wr > rr || or > 0) && (Wr < xr || or < 0))) return mr = Rr.diagnostics, Vr = rr, Zr = xr, !1
      }));
      let dr = rr.state.facet(Lr).tooltipFilter;
      return mr && dr && (mr = dr(mr, rr.state)), mr ? {
        pos: Vr,
        end: Zr,
        above: rr.state.doc.lineAt(Vr).to < Zr,
        create: () => ({
          dom: zr(rr, mr)
        })
      } : null
    }

    function zr(rr, Wr) {
      return (0, Vr.c)("ul", {
        class: "cm-tooltip-lint"
      }, Wr.map((Wr => ar(rr, Wr, !1))))
    }
    const Dr = rr => {
        let Wr = rr.state.field(Br, !1);
        return !(!Wr || !Wr.panel) && (rr.dispatch({
          effects: Sr.of(!1)
        }), !0)
      },
      pr = [{
        key: "Mod-Shift-m",
        run: rr => {
          let Wr = rr.state.field(Br, !1);
          Wr && Wr.panel || rr.dispatch({
            effects: Xr(rr.state, [Sr.of(!0)])
          });
          let or = (0, mr.D)(rr, fr.open);
          return or && or.dom.querySelector(".cm-panel-lint ul").focus(), !0
        },
        preventDefault: !0
      }, {
        key: "F8",
        run: rr => {
          let Wr = rr.state.field(Br, !1);
          if (!Wr) return !1;
          let or = rr.state.selection.main,
            mr = Rr(Wr.diagnostics, null, or.to + 1);
          return !(!mr && (mr = Rr(Wr.diagnostics, null, 0), !mr || mr.from == or.from && mr.to == or.to)) && (rr.dispatch({
            selection: {
              anchor: mr.from,
              head: mr.to
            },
            scrollIntoView: !0
          }), !0)
        }
      }],
      Kr = mr.o.fromClass(class {
        constructor(rr) {
          this.view = rr, this.timeout = -1, this.set = !0;
          let {
            delay: Wr
          } = rr.state.facet(Lr);
          this.lintTime = Date.now() + Wr, this.run = this.run.bind(this), this.timeout = setTimeout(this.run, Wr)
        }
        run() {
          clearTimeout(this.timeout);
          let rr = Date.now();
          if (rr < this.lintTime - 10) this.timeout = setTimeout(this.run, this.lintTime - rr);
          else {
            this.set = !1;
            let {
              state: rr
            } = this.view, {
              sources: Wr
            } = rr.facet(Lr);
            Wr.length && function(rr, Wr, or) {
              let mr = [],
                xr = -1;
              for (let Vr of rr) Vr.then((or => {
                mr.push(or), clearTimeout(xr), mr.length == rr.length ? Wr(mr) : xr = setTimeout((() => Wr(mr)), 200)
              }), or)
            }(Wr.map((rr => Promise.resolve(rr(this.view)))), (Wr => {
              this.view.state.doc == rr.doc && this.view.dispatch(function(rr, Wr) {
                return {
                  effects: Xr(rr, [nr.of(Wr)])
                }
              }(this.view.state, Wr.reduce(((rr, Wr) => rr.concat(Wr)))))
            }), (rr => {
              (0, mr.cb)(this.view.state, rr)
            }))
          }
        }
        update(rr) {
          let Wr = rr.state.facet(Lr);
          (rr.docChanged || Wr != rr.startState.facet(Lr) || Wr.needsRefresh && Wr.needsRefresh(rr)) && (this.lintTime = Date.now() + Wr.delay, this.set || (this.set = !0, this.timeout = setTimeout(this.run, Wr.delay)))
        }
        force() {
          this.set && (this.lintTime = Date.now(), this.run())
        }
        destroy() {
          clearTimeout(this.timeout)
        }
      });
    const Lr = xr.r.define({
      combine: rr => ({
        sources: rr.map((rr => rr.source)).filter((rr => null != rr)),
        ...(0, xr.X)(rr.map((rr => rr.config)), {
          delay: 750,
          markerFilter: null,
          tooltipFilter: null,
          needsRefresh: null,
          hideOn: () => null
        }, {
          delay: Math.max,
          markerFilter: lr,
          tooltipFilter: lr,
          needsRefresh: (rr, Wr) => rr ? Wr ? or => rr(or) || Wr(or) : rr : Wr,
          hideOn: (rr, Wr) => rr ? Wr ? (or, mr, xr) => rr(or, mr, xr) || Wr(or, mr, xr) : rr : Wr,
          autoPanel: (rr, Wr) => rr || Wr
        })
      })
    });

    function lr(rr, Wr) {
      return rr ? Wr ? (or, mr) => Wr(rr(or, mr), mr) : rr : Wr
    }

    function Qr(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return [Lr.of({
        source: rr,
        config: Wr
      }), Kr, br]
    }

    function Fr(rr) {
      let Wr = [];
      if (rr) rr: for (let {
          name: or
        }
        of rr) {
        for (let rr = 0; rr < or.length; rr++) {
          let mr = or[rr];
          if (/[a-zA-Z]/.test(mr) && !Wr.some((rr => rr.toLowerCase() == mr.toLowerCase()))) {
            Wr.push(mr);
            continue rr
          }
        }
        Wr.push("")
      }
      return Wr
    }

    function ar(rr, Wr, or) {
      var mr;
      let xr = or ? Fr(Wr.actions) : [];
      return (0, Vr.c)("li", {
        class: "cm-diagnostic cm-diagnostic-" + Wr.severity
      }, (0, Vr.c)("span", {
        class: "cm-diagnosticText"
      }, Wr.renderMessage ? Wr.renderMessage(rr) : Wr.message), null === (mr = Wr.actions) || void 0 === mr ? void 0 : mr.map(((or, mr) => {
        let Zr = !1,
          dr = mr => {
            if (mr.preventDefault(), Zr) return;
            Zr = !0;
            let xr = Rr(rr.state.field(Br).diagnostics, Wr);
            xr && or.apply(rr, xr.from, xr.to)
          },
          {
            name: gr
          } = or,
          Xr = xr[mr] ? gr.indexOf(xr[mr]) : -1,
          nr = Xr < 0 ? gr : [gr.slice(0, Xr), (0, Vr.c)("u", gr.slice(Xr, Xr + 1)), gr.slice(Xr + 1)],
          Sr = or.markClass ? " " + or.markClass : "";
        return (0, Vr.c)("button", {
          type: "button",
          class: "cm-diagnosticAction" + Sr,
          onclick: dr,
          onmousedown: dr,
          "aria-label": ` Action: ${gr}${Xr<0?"":` (access key "${xr[mr]})"`}.`
        }, nr)
      })), Wr.source && (0, Vr.c)("div", {
        class: "cm-diagnosticSource"
      }, Wr.source))
    }
    class Cr extends mr.s {
      constructor(rr) {
        super(), this.sev = rr
      }
      eq(rr) {
        return rr.sev == this.sev
      }
      toDOM() {
        return (0, Vr.c)("span", {
          class: "cm-lintPoint cm-lintPoint-" + this.sev
        })
      }
    }
    class Ar {
      constructor(rr, Wr) {
        this.diagnostic = Wr, this.id = "item_" + Math.floor(4294967295 * Math.random()).toString(16), this.dom = ar(rr, Wr, !0), this.dom.id = this.id, this.dom.setAttribute("role", "option")
      }
    }
    class fr {
      constructor(rr) {
        this.view = rr, this.items = [];
        this.list = (0, Vr.c)("ul", {
          tabIndex: 0,
          role: "listbox",
          "aria-label": this.view.state.phrase("Diagnostics"),
          onkeydown: Wr => {
            if (!(Wr.ctrlKey || Wr.altKey || Wr.metaKey)) {
              if (27 == Wr.keyCode) Dr(this.view), this.view.focus();
              else if (38 == Wr.keyCode || 33 == Wr.keyCode) this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
              else if (40 == Wr.keyCode || 34 == Wr.keyCode) this.moveSelection((this.selectedIndex + 1) % this.items.length);
              else if (36 == Wr.keyCode) this.moveSelection(0);
              else if (35 == Wr.keyCode) this.moveSelection(this.items.length - 1);
              else if (13 == Wr.keyCode) this.view.focus();
              else {
                if (!(Wr.keyCode >= 65 && Wr.keyCode <= 90 && this.selectedIndex >= 0)) return;
                {
                  let {
                    diagnostic: or
                  } = this.items[this.selectedIndex], mr = Fr(or.actions);
                  for (let xr = 0; xr < mr.length; xr++)
                    if (mr[xr].toUpperCase().charCodeAt(0) == Wr.keyCode) {
                      let Wr = Rr(this.view.state.field(Br).diagnostics, or);
                      Wr && or.actions[xr].apply(rr, Wr.from, Wr.to)
                    }
                }
              }
              Wr.preventDefault()
            }
          },
          onclick: rr => {
            for (let Wr = 0; Wr < this.items.length; Wr++) this.items[Wr].dom.contains(rr.target) && this.moveSelection(Wr)
          }
        }), this.dom = (0, Vr.c)("div", {
          class: "cm-panel-lint"
        }, this.list, (0, Vr.c)("button", {
          type: "button",
          name: "close",
          "aria-label": this.view.state.phrase("close"),
          onclick: () => Dr(this.view)
        }, "\xd7")), this.update()
      }
      get selectedIndex() {
        let rr = this.view.state.field(Br).selected;
        if (!rr) return -1;
        for (let Wr = 0; Wr < this.items.length; Wr++)
          if (this.items[Wr].diagnostic == rr.diagnostic) return Wr;
        return -1
      }
      update() {
        let {
          diagnostics: rr,
          selected: Wr
        } = this.view.state.field(Br), or = 0, mr = !1, xr = null, Vr = new Set;
        for (rr.between(0, this.view.state.doc.length, ((rr, Zr, dr) => {
            let {
              spec: Rr
            } = dr;
            for (let gr of Rr.diagnostics) {
              if (Vr.has(gr)) continue;
              Vr.add(gr);
              let rr, Zr = -1;
              for (let Wr = or; Wr < this.items.length; Wr++)
                if (this.items[Wr].diagnostic == gr) {
                  Zr = Wr;
                  break
                } Zr < 0 ? (rr = new Ar(this.view, gr), this.items.splice(or, 0, rr), mr = !0) : (rr = this.items[Zr], Zr > or && (this.items.splice(or, Zr - or), mr = !0)), Wr && rr.diagnostic == Wr.diagnostic ? rr.dom.hasAttribute("aria-selected") || (rr.dom.setAttribute("aria-selected", "true"), xr = rr) : rr.dom.hasAttribute("aria-selected") && rr.dom.removeAttribute("aria-selected"), or++
            }
          })); or < this.items.length && !(1 == this.items.length && this.items[0].diagnostic.from < 0);) mr = !0, this.items.pop();
        0 == this.items.length && (this.items.push(new Ar(this.view, {
          from: -1,
          to: -1,
          severity: "info",
          message: this.view.state.phrase("No diagnostics")
        })), mr = !0), xr ? (this.list.setAttribute("aria-activedescendant", xr.id), this.view.requestMeasure({
          key: this,
          read: () => ({
            sel: xr.dom.getBoundingClientRect(),
            panel: this.list.getBoundingClientRect()
          }),
          write: rr => {
            let {
              sel: Wr,
              panel: or
            } = rr, mr = or.height / this.list.offsetHeight;
            Wr.top < or.top ? this.list.scrollTop -= (or.top - Wr.top) / mr : Wr.bottom > or.bottom && (this.list.scrollTop += (Wr.bottom - or.bottom) / mr)
          }
        })) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), mr && this.sync()
      }
      sync() {
        let rr = this.list.firstChild;

        function Wr() {
          let Wr = rr;
          rr = Wr.nextSibling, Wr.remove()
        }
        for (let or of this.items)
          if (or.dom.parentNode == this.list) {
            for (; rr != or.dom;) Wr();
            rr = or.dom.nextSibling
          } else this.list.insertBefore(or.dom, rr);
        for (; rr;) Wr()
      }
      moveSelection(rr) {
        if (this.selectedIndex < 0) return;
        let Wr = Rr(this.view.state.field(Br).diagnostics, this.items[rr].diagnostic);
        Wr && this.view.dispatch({
          selection: {
            anchor: Wr.from,
            head: Wr.to
          },
          scrollIntoView: !0,
          effects: Er.of(Wr)
        })
      }
      static open(rr) {
        return new fr(rr)
      }
    }

    function wr(rr) {
      return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(rr)}</svg>')`
    }

    function Or(rr) {
      return wr(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${rr}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
    }
    const kr = mr.i.baseTheme({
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
        backgroundImage: Or("#d11")
      },
      ".cm-lintRange-warning": {
        backgroundImage: Or("orange")
      },
      ".cm-lintRange-info": {
        backgroundImage: Or("#999")
      },
      ".cm-lintRange-hint": {
        backgroundImage: Or("#66d")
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

    function hr(rr) {
      return "error" == rr ? 4 : "warning" == rr ? 3 : "info" == rr ? 2 : 1
    }

    function cr(rr) {
      let Wr = "hint",
        or = 1;
      for (let mr of rr) {
        let rr = hr(mr.severity);
        rr > or && (or = rr, Wr = mr.severity)
      }
      return Wr
    }
    mr.m;
    const br = [Br, mr.i.nm.compute([Br], (rr => {
      let {
        selected: Wr,
        panel: or
      } = rr.field(Br);
      return Wr && or && Wr.from != Wr.to ? mr.d.set([Nr.range(Wr.from, Wr.to)]) : mr.d.none
    })), (0, mr.Y)(Ur, {
      hideOn: gr
    }), kr]
  },
  53277: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Pr,
      f: () => zr,
      i: () => jr
    });
    var mr = or(53233),
      xr = or(53231),
      Vr = or(53244);
    const Zr = "function" == typeof String.prototype.normalize ? rr => rr.normalize("NFKD") : rr => rr;
    class dr {
      constructor(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : rr.length,
          xr = arguments.length > 4 ? arguments[4] : void 0,
          Vr = arguments.length > 5 ? arguments[5] : void 0;
        this.test = Vr, this.value = {
          from: 0,
          to: 0
        }, this.done = !1, this.matches = [], this.buffer = "", this.bufferPos = 0, this.iter = rr.iterRange(or, mr), this.bufferStart = or, this.normalize = xr ? rr => xr(Zr(rr)) : Zr, this.query = this.normalize(Wr)
      }
      peek() {
        if (this.bufferPos == this.buffer.length) {
          if (this.bufferStart += this.buffer.length, this.iter.next(), this.iter.done) return -1;
          this.bufferPos = 0, this.buffer = this.iter.value
        }
        return (0, xr.R)(this.buffer, this.bufferPos)
      }
      next() {
        for (; this.matches.length;) this.matches.pop();
        return this.nextOverlapping()
      }
      nextOverlapping() {
        for (;;) {
          let rr = this.peek();
          if (rr < 0) return this.done = !0, this;
          let Wr = (0, xr.cb)(rr),
            or = this.bufferStart + this.bufferPos;
          this.bufferPos += (0, xr.V)(rr);
          let mr = this.normalize(Wr);
          if (mr.length)
            for (let xr = 0, Vr = or;; xr++) {
              let rr = mr.charCodeAt(xr),
                Zr = this.match(rr, Vr, this.bufferPos + this.bufferStart);
              if (xr == mr.length - 1) {
                if (Zr) return this.value = Zr, this;
                break
              }
              Vr == or && xr < Wr.length && Wr.charCodeAt(xr) == rr && Vr++
            }
        }
      }
      match(rr, Wr, or) {
        let mr = null;
        for (let xr = 0; xr < this.matches.length; xr += 2) {
          let Wr = this.matches[xr],
            Vr = !1;
          this.query.charCodeAt(Wr) == rr && (Wr == this.query.length - 1 ? mr = {
            from: this.matches[xr + 1],
            to: or
          } : (this.matches[xr]++, Vr = !0)), Vr || (this.matches.splice(xr, 2), xr -= 2)
        }
        return this.query.charCodeAt(0) == rr && (1 == this.query.length ? mr = {
          from: Wr,
          to: or
        } : this.matches.push(1, Wr)), mr && this.test && !this.test(mr.from, mr.to, this.buffer, this.bufferStart) && (mr = null), mr
      }
    }
    "undefined" != typeof Symbol && (dr.prototype[Symbol.iterator] = function() {
      return this
    });
    const Rr = {
        from: -1,
        to: -1,
        match: /.*/.exec("")
      },
      gr = "gm" + (null == /x/.unicode ? "" : "u");
    class Xr {
      constructor(rr, Wr, or) {
        let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          xr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : rr.length;
        if (this.text = rr, this.to = xr, this.curLine = "", this.done = !1, this.value = Rr, /\\[sWDnr]|\n|\r|\[\^/.test(Wr)) return new Er(rr, Wr, or, mr, xr);
        this.re = new RegExp(Wr, gr + ((null === or || void 0 === or ? void 0 : or.ignoreCase) ? "i" : "")), this.test = null === or || void 0 === or ? void 0 : or.test, this.iter = rr.iter();
        let Vr = rr.lineAt(mr);
        this.curLineStart = Vr.from, this.matchPos = Br(rr, mr), this.getLine(this.curLineStart)
      }
      getLine(rr) {
        this.iter.next(rr), this.iter.lineBreak ? this.curLine = "" : (this.curLine = this.iter.value, this.curLineStart + this.curLine.length > this.to && (this.curLine = this.curLine.slice(0, this.to - this.curLineStart)), this.iter.next())
      }
      nextLine() {
        this.curLineStart = this.curLineStart + this.curLine.length + 1, this.curLineStart > this.to ? this.curLine = "" : this.getLine(0)
      }
      next() {
        for (let rr = this.matchPos - this.curLineStart;;) {
          this.re.lastIndex = rr;
          let Wr = this.matchPos <= this.to && this.re.exec(this.curLine);
          if (Wr) {
            let or = this.curLineStart + Wr.index,
              mr = or + Wr[0].length;
            if (this.matchPos = Br(this.text, mr + (or == mr ? 1 : 0)), or == this.curLineStart + this.curLine.length && this.nextLine(), (or < mr || or > this.value.to) && (!this.test || this.test(or, mr, Wr))) return this.value = {
              from: or,
              to: mr,
              match: Wr
            }, this;
            rr = this.matchPos - this.curLineStart
          } else {
            if (!(this.curLineStart + this.curLine.length < this.to)) return this.done = !0, this;
            this.nextLine(), rr = 0
          }
        }
      }
    }
    const nr = new WeakMap;
    class Sr {
      constructor(rr, Wr) {
        this.from = rr, this.text = Wr
      }
      get to() {
        return this.from + this.text.length
      }
      static get(rr, Wr, or) {
        let mr = nr.get(rr);
        if (!mr || mr.from >= or || mr.to <= Wr) {
          let mr = new Sr(Wr, rr.sliceString(Wr, or));
          return nr.set(rr, mr), mr
        }
        if (mr.from == Wr && mr.to == or) return mr;
        let {
          text: xr,
          from: Vr
        } = mr;
        return Vr > Wr && (xr = rr.sliceString(Wr, Vr) + xr, Vr = Wr), mr.to < or && (xr += rr.sliceString(mr.to, or)), nr.set(rr, new Sr(Vr, xr)), new Sr(Wr, xr.slice(Wr - Vr, or - Vr))
      }
    }
    class Er {
      constructor(rr, Wr, or, mr, xr) {
        this.text = rr, this.to = xr, this.done = !1, this.value = Rr, this.matchPos = Br(rr, mr), this.re = new RegExp(Wr, gr + ((null === or || void 0 === or ? void 0 : or.ignoreCase) ? "i" : "")), this.test = null === or || void 0 === or ? void 0 : or.test, this.flat = Sr.get(rr, mr, this.chunkEnd(mr + 5e3))
      }
      chunkEnd(rr) {
        return rr >= this.to ? this.to : this.text.lineAt(rr).to
      }
      next() {
        for (;;) {
          let rr = this.re.lastIndex = this.matchPos - this.flat.from,
            Wr = this.re.exec(this.flat.text);
          if (Wr && !Wr[0] && Wr.index == rr && (this.re.lastIndex = rr + 1, Wr = this.re.exec(this.flat.text)), Wr) {
            let rr = this.flat.from + Wr.index,
              or = rr + Wr[0].length;
            if ((this.flat.to >= this.to || Wr.index + Wr[0].length <= this.flat.text.length - 10) && (!this.test || this.test(rr, or, Wr))) return this.value = {
              from: rr,
              to: or,
              match: Wr
            }, this.matchPos = Br(this.text, or + (rr == or ? 1 : 0)), this
          }
          if (this.flat.to == this.to) return this.done = !0, this;
          this.flat = Sr.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + 2 * this.flat.text.length))
        }
      }
    }

    function Br(rr, Wr) {
      if (Wr >= rr.length) return Wr;
      let or, mr = rr.lineAt(Wr);
      for (; Wr < mr.to && (or = mr.text.charCodeAt(Wr - mr.from)) >= 56320 && or < 57344;) Wr++;
      return Wr
    }
    "undefined" != typeof Symbol && (Xr.prototype[Symbol.iterator] = Er.prototype[Symbol.iterator] = function() {
      return this
    });
    const Nr = {
        highlightWordAroundCursor: !1,
        minSelectionLength: 1,
        maxMatches: 100,
        wholeWords: !1
      },
      Ur = xr.r.define({
        combine: rr => (0, xr.X)(rr, Nr, {
          highlightWordAroundCursor: (rr, Wr) => rr || Wr,
          minSelectionLength: Math.min,
          maxMatches: Math.min
        })
      });

    function zr(rr) {
      let Wr = [lr, Lr];
      return rr && Wr.push(Ur.of(rr)), Wr
    }
    const Dr = mr.d.mark({
        class: "cm-selectionMatch"
      }),
      pr = mr.d.mark({
        class: "cm-selectionMatch cm-selectionMatch-main"
      });

    function Kr(rr, Wr, or, mr) {
      return (0 == or || rr(Wr.sliceDoc(or - 1, or)) != xr.j.Word) && (mr == Wr.doc.length || rr(Wr.sliceDoc(mr, mr + 1)) != xr.j.Word)
    }
    const Lr = mr.o.fromClass(class {
        constructor(rr) {
          this.nm = this.getDeco(rr)
        }
        update(rr) {
          (rr.selectionSet || rr.docChanged || rr.viewportChanged) && (this.nm = this.getDeco(rr.view))
        }
        getDeco(rr) {
          let Wr = rr.state.facet(Ur),
            {
              state: or
            } = rr,
            Vr = or.selection;
          if (Vr.zS.length > 1) return mr.d.none;
          let Zr, Rr = Vr.main,
            gr = null;
          if (Rr.empty) {
            if (!Wr.highlightWordAroundCursor) return mr.d.none;
            let rr = or.wordAt(Rr.head);
            if (!rr) return mr.d.none;
            gr = or.charCategorizer(Rr.head), Zr = or.sliceDoc(rr.from, rr.to)
          } else {
            let rr = Rr.to - Rr.from;
            if (rr < Wr.minSelectionLength || rr > 200) return mr.d.none;
            if (Wr.wholeWords) {
              if (Zr = or.sliceDoc(Rr.from, Rr.to), gr = or.charCategorizer(Rr.head), !Kr(gr, or, Rr.from, Rr.to) || ! function(rr, Wr, or, mr) {
                  return rr(Wr.sliceDoc(or, or + 1)) == xr.j.Word && rr(Wr.sliceDoc(mr - 1, mr)) == xr.j.Word
                }(gr, or, Rr.from, Rr.to)) return mr.d.none
            } else if (Zr = or.sliceDoc(Rr.from, Rr.to), !Zr) return mr.d.none
          }
          let Xr = [];
          for (let xr of rr.Pxr) {
            let rr = new dr(or.doc, Zr, xr.from, xr.to);
            for (; !rr.next().done;) {
              let {
                from: xr,
                to: Vr
              } = rr.value;
              if ((!gr || Kr(gr, or, xr, Vr)) && (Rr.empty && xr <= Rr.from && Vr >= Rr.to ? Xr.push(pr.range(xr, Vr)) : (xr >= Rr.to || Vr <= Rr.from) && Xr.push(Dr.range(xr, Vr)), Xr.length > Wr.maxMatches)) return mr.d.none
            }
          }
          return mr.d.set(Xr)
        }
      }, {
        nm: rr => rr.nm
      }),
      lr = mr.i.baseTheme({
        ".cm-selectionMatch": {
          backgroundColor: "#99ff7780"
        },
        ".cm-searchMatch .cm-selectionMatch": {
          backgroundColor: "transparent"
        }
      });
    const Qr = xr.r.define({
      combine: rr => (0, xr.X)(rr, {
        top: !1,
        caseSensitive: !1,
        literal: !1,
        regexp: !1,
        wholeWord: !1,
        createPanel: rr => new rW(rr),
        scrollToMatch: rr => mr.i.scrollIntoView(rr)
      })
    });
    class Fr {
      constructor(rr) {
        this.search = rr.search, this.caseSensitive = !!rr.caseSensitive, this.literal = !!rr.literal, this.regexp = !!rr.regexp, this.replace = rr.replace || "", this.valid = !!this.search && (!this.regexp || function(rr) {
          try {
            return new RegExp(rr, gr), !0
          } catch (Wr) {
            return !1
          }
        }(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!rr.wholeWord, this.test = rr.test
      }
      unquote(rr) {
        return this.literal ? rr : rr.replace(/\\([nrt\\])/g, ((rr, Wr) => "n" == Wr ? "\n" : "r" == Wr ? "\r" : "t" == Wr ? "\t" : "\\"))
      }
      eq(rr) {
        return this.search == rr.search && this.replace == rr.replace && this.caseSensitive == rr.caseSensitive && this.regexp == rr.regexp && this.wholeWord == rr.wholeWord && this.test == rr.test
      }
      create() {
        return this.regexp ? new kr(this) : new Ar(this)
      }
      getCursor(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          or = arguments.length > 2 ? arguments[2] : void 0,
          mr = rr.doc ? rr : xr.q.create({
            doc: rr
          });
        return null == or && (or = mr.doc.length), this.regexp ? fr(this, mr, Wr, or) : Cr(this, mr, Wr, or)
      }
    }
    class ar {
      constructor(rr) {
        this.spec = rr
      }
    }

    function Cr(rr, Wr, or, mr) {
      let Vr;
      var Zr, Rr;
      return rr.wholeWord && (Zr = Wr.doc, Rr = Wr.charCategorizer(Wr.selection.main.head), Vr = (rr, Wr, or, mr) => ((mr > rr || mr + or.length < Wr) && (mr = Math.max(0, rr - 2), or = Zr.sliceString(mr, Math.min(Zr.length, Wr + 2))), (Rr(wr(or, rr - mr)) != xr.j.Word || Rr(Or(or, rr - mr)) != xr.j.Word) && (Rr(Or(or, Wr - mr)) != xr.j.Word || Rr(wr(or, Wr - mr)) != xr.j.Word))), rr.test && (Vr = function(rr, Wr, or) {
        return (mr, xr, Vr, Zr) => {
          if (or && !or(mr, xr, Vr, Zr)) return !1;
          let dr = mr >= Zr && xr <= Zr + Vr.length ? Vr.slice(mr - Zr, xr - Zr) : Wr.doc.sliceString(mr, xr);
          return rr(dr, Wr, mr, xr)
        }
      }(rr.test, Wr, Vr)), new dr(Wr.doc, rr.unquoted, or, mr, rr.caseSensitive ? void 0 : rr => rr.toLowerCase(), Vr)
    }
    class Ar extends ar {
      constructor(rr) {
        super(rr)
      }
      nextMatch(rr, Wr, or) {
        let mr = Cr(this.spec, rr, or, rr.doc.length).nextOverlapping();
        if (mr.done) {
          let or = Math.min(rr.doc.length, Wr + this.spec.unquoted.length);
          mr = Cr(this.spec, rr, 0, or).nextOverlapping()
        }
        return mr.done || mr.value.from == Wr && mr.value.to == or ? null : mr.value
      }
      prevMatchInRange(rr, Wr, or) {
        for (let mr = or;;) {
          let or = Math.max(Wr, mr - 1e4 - this.spec.unquoted.length),
            xr = Cr(this.spec, rr, or, mr),
            Vr = null;
          for (; !xr.nextOverlapping().done;) Vr = xr.value;
          if (Vr) return Vr;
          if (or == Wr) return null;
          mr -= 1e4
        }
      }
      prevMatch(rr, Wr, or) {
        let mr = this.prevMatchInRange(rr, 0, Wr);
        return mr || (mr = this.prevMatchInRange(rr, Math.max(0, or - this.spec.unquoted.length), rr.doc.length)), !mr || mr.from == Wr && mr.to == or ? null : mr
      }
      getReplacement(rr) {
        return this.spec.unquote(this.spec.replace)
      }
      matchAll(rr, Wr) {
        let or = Cr(this.spec, rr, 0, rr.doc.length),
          mr = [];
        for (; !or.next().done;) {
          if (mr.length >= Wr) return null;
          mr.push(or.value)
        }
        return mr
      }
      highlight(rr, Wr, or, mr) {
        let xr = Cr(this.spec, rr, Math.max(0, Wr - this.spec.unquoted.length), Math.min(or + this.spec.unquoted.length, rr.doc.length));
        for (; !xr.next().done;) mr(xr.value.from, xr.value.to)
      }
    }

    function fr(rr, Wr, or, mr) {
      let Vr;
      var Zr;
      return rr.wholeWord && (Zr = Wr.charCategorizer(Wr.selection.main.head), Vr = (rr, Wr, or) => !or[0].length || (Zr(wr(or.input, or.index)) != xr.j.Word || Zr(Or(or.input, or.index)) != xr.j.Word) && (Zr(Or(or.input, or.index + or[0].length)) != xr.j.Word || Zr(wr(or.input, or.index + or[0].length)) != xr.j.Word)), rr.test && (Vr = function(rr, Wr, or) {
        return (mr, xr, Vr) => (!or || or(mr, xr, Vr)) && rr(Vr[0], Wr, mr, xr)
      }(rr.test, Wr, Vr)), new Xr(Wr.doc, rr.search, {
        ignoreCase: !rr.caseSensitive,
        test: Vr
      }, or, mr)
    }

    function wr(rr, Wr) {
      return rr.slice((0, xr._)(rr, Wr, !1), Wr)
    }

    function Or(rr, Wr) {
      return rr.slice(Wr, (0, xr._)(rr, Wr))
    }
    class kr extends ar {
      nextMatch(rr, Wr, or) {
        let mr = fr(this.spec, rr, or, rr.doc.length).next();
        return mr.done && (mr = fr(this.spec, rr, 0, Wr).next()), mr.done ? null : mr.value
      }
      prevMatchInRange(rr, Wr, or) {
        for (let mr = 1;; mr++) {
          let xr = Math.max(Wr, or - 1e4 * mr),
            Vr = fr(this.spec, rr, xr, or),
            Zr = null;
          for (; !Vr.next().done;) Zr = Vr.value;
          if (Zr && (xr == Wr || Zr.from > xr + 10)) return Zr;
          if (xr == Wr) return null
        }
      }
      prevMatch(rr, Wr, or) {
        return this.prevMatchInRange(rr, 0, Wr) || this.prevMatchInRange(rr, or, rr.doc.length)
      }
      getReplacement(rr) {
        return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g, ((Wr, or) => {
          if ("&" == or) return rr.match[0];
          if ("$" == or) return "$";
          for (let mr = or.length; mr > 0; mr--) {
            let Wr = +or.slice(0, mr);
            if (Wr > 0 && Wr < rr.match.length) return rr.match[Wr] + or.slice(mr)
          }
          return Wr
        }))
      }
      matchAll(rr, Wr) {
        let or = fr(this.spec, rr, 0, rr.doc.length),
          mr = [];
        for (; !or.next().done;) {
          if (mr.length >= Wr) return null;
          mr.push(or.value)
        }
        return mr
      }
      highlight(rr, Wr, or, mr) {
        let xr = fr(this.spec, rr, Math.max(0, Wr - 250), Math.min(or + 250, rr.doc.length));
        for (; !xr.next().done;) mr(xr.value.from, xr.value.to)
      }
    }
    const hr = xr.H.define(),
      cr = xr.H.define(),
      br = xr.I.define({
        create: rr => new Gr(Yr(rr).create(), null),
        update(rr, Wr) {
          for (let or of Wr.effects) or.is(hr) ? rr = new Gr(or.value.create(), rr.panel) : or.is(cr) && (rr = new Gr(rr.query, or.value ? Tr : null));
          return rr
        },
        provide: rr => mr.tb.from(rr, (rr => rr.panel))
      });
    class Gr {
      constructor(rr, Wr) {
        this.query = rr, this.panel = Wr
      }
    }
    const tr = mr.d.mark({
        class: "cm-searchMatch"
      }),
      er = mr.d.mark({
        class: "cm-searchMatch cm-searchMatch-selected"
      }),
      Ir = mr.o.fromClass(class {
        constructor(rr) {
          this.view = rr, this.nm = this.highlight(rr.state.field(br))
        }
        update(rr) {
          let Wr = rr.state.field(br);
          (Wr != rr.startState.field(br) || rr.docChanged || rr.selectionSet || rr.viewportChanged) && (this.nm = this.highlight(Wr))
        }
        highlight(rr) {
          let {
            query: Wr,
            panel: or
          } = rr;
          if (!or || !Wr.spec.valid) return mr.d.none;
          let {
            view: Vr
          } = this, Zr = new xr.A;
          for (let mr = 0, xr = Vr.Pxr, dr = xr.length; mr < dr; mr++) {
            let {
              from: rr,
              to: or
            } = xr[mr];
            for (; mr < dr - 1 && or > xr[mr + 1].from - 500;) or = xr[++mr].to;
            Wr.highlight(Vr.state, rr, or, ((rr, Wr) => {
              let or = Vr.state.selection.zS.some((or => or.from == rr && or.to == Wr));
              Zr.add(rr, Wr, or ? er : tr)
            }))
          }
          return Zr.finish()
        }
      }, {
        nm: rr => rr.nm
      });

    function vr(rr) {
      return Wr => {
        let or = Wr.state.field(br, !1);
        return or && or.query.spec.valid ? rr(Wr, or) : ir(Wr)
      }
    }
    const Mr = vr(((rr, Wr) => {
        let {
          query: or
        } = Wr, {
          to: mr
        } = rr.state.selection.main, Vr = or.nextMatch(rr.state, mr, mr);
        if (!Vr) return !1;
        let Zr = xr.n.single(Vr.from, Vr.to),
          dr = rr.state.facet(Qr);
        return rr.dispatch({
          selection: Zr,
          effects: [xW(rr, Vr), dr.scrollToMatch(Zr.main, rr)],
          userEvent: "select.search"
        }), yr(rr), !0
      })),
      Jr = vr(((rr, Wr) => {
        let {
          query: or
        } = Wr, {
          state: mr
        } = rr, {
          from: Vr
        } = mr.selection.main, Zr = or.prevMatch(mr, Vr, Vr);
        if (!Zr) return !1;
        let dr = xr.n.single(Zr.from, Zr.to),
          Rr = rr.state.facet(Qr);
        return rr.dispatch({
          selection: dr,
          effects: [xW(rr, Zr), Rr.scrollToMatch(dr.main, rr)],
          userEvent: "select.search"
        }), yr(rr), !0
      })),
      qr = vr(((rr, Wr) => {
        let {
          query: or
        } = Wr, mr = or.matchAll(rr.state, 1e3);
        return !(!mr || !mr.length) && (rr.dispatch({
          selection: xr.n.create(mr.map((rr => xr.n.range(rr.from, rr.to)))),
          userEvent: "select.search.matches"
        }), !0)
      })),
      Hr = vr(((rr, Wr) => {
        let {
          query: or
        } = Wr, {
          state: Vr
        } = rr, {
          from: Zr,
          to: dr
        } = Vr.selection.main;
        if (Vr.readOnly) return !1;
        let Rr = or.nextMatch(Vr, Zr, Zr);
        if (!Rr) return !1;
        let gr, Xr, nr = Rr,
          Sr = [],
          Er = [];
        nr.from == Zr && nr.to == dr && (Xr = Vr.toText(or.getReplacement(nr)), Sr.push({
          from: nr.from,
          to: nr.to,
          insert: Xr
        }), nr = or.nextMatch(Vr, nr.from, nr.to), Er.push(mr.i.announce.of(Vr.phrase("replaced match on line $", Vr.doc.lineAt(Zr).number) + ".")));
        let Br = rr.state.changes(Sr);
        return nr && (gr = xr.n.single(nr.from, nr.to).map(Br), Er.push(xW(rr, nr)), Er.push(Vr.facet(Qr).scrollToMatch(gr.main, rr))), rr.dispatch({
          changes: Br,
          selection: gr,
          effects: Er,
          userEvent: "input.replace"
        }), !0
      })),
      ur = vr(((rr, Wr) => {
        let {
          query: or
        } = Wr;
        if (rr.state.readOnly) return !1;
        let xr = or.matchAll(rr.state, 1e9).map((rr => {
          let {
            from: Wr,
            to: mr
          } = rr;
          return {
            from: Wr,
            to: mr,
            insert: or.getReplacement(rr)
          }
        }));
        if (!xr.length) return !1;
        let Vr = rr.state.phrase("replaced $ matches", xr.length) + ".";
        return rr.dispatch({
          changes: xr,
          effects: mr.i.announce.of(Vr),
          userEvent: "input.replace.all"
        }), !0
      }));

    function Tr(rr) {
      return rr.state.facet(Qr).createPanel(rr)
    }

    function Yr(rr, Wr) {
      var or, mr, xr, Vr, Zr;
      let dr = rr.selection.main,
        Rr = dr.empty || dr.to > dr.from + 100 ? "" : rr.sliceDoc(dr.from, dr.to);
      if (Wr && !Rr) return Wr;
      let gr = rr.facet(Qr);
      return new Fr({
        search: (null !== (or = null === Wr || void 0 === Wr ? void 0 : Wr.literal) && void 0 !== or ? or : gr.literal) ? Rr : Rr.replace(/\n/g, "\\n"),
        caseSensitive: null !== (mr = null === Wr || void 0 === Wr ? void 0 : Wr.caseSensitive) && void 0 !== mr ? mr : gr.caseSensitive,
        literal: null !== (xr = null === Wr || void 0 === Wr ? void 0 : Wr.literal) && void 0 !== xr ? xr : gr.literal,
        regexp: null !== (Vr = null === Wr || void 0 === Wr ? void 0 : Wr.regexp) && void 0 !== Vr ? Vr : gr.regexp,
        wholeWord: null !== (Zr = null === Wr || void 0 === Wr ? void 0 : Wr.wholeWord) && void 0 !== Zr ? Zr : gr.wholeWord
      })
    }

    function sr(rr) {
      let Wr = (0, mr.D)(rr, Tr);
      return Wr && Wr.dom.querySelector("[main-field]")
    }

    function yr(rr) {
      let Wr = sr(rr);
      Wr && Wr == rr.root.activeElement && Wr.select()
    }
    const ir = rr => {
        let Wr = rr.state.field(br, !1);
        if (Wr && Wr.panel) {
          let or = sr(rr);
          if (or && or != rr.root.activeElement) {
            let mr = Yr(rr.state, Wr.query.spec);
            mr.valid && rr.dispatch({
              effects: hr.of(mr)
            }), or.focus(), or.select()
          }
        } else rr.dispatch({
          effects: [cr.of(!0), Wr ? hr.of(Yr(rr.state, Wr.query.spec)) : xr.H.appendConfig.of(ZW)]
        });
        return !0
      },
      Pr = rr => {
        let Wr = rr.state.field(br, !1);
        if (!Wr || !Wr.panel) return !1;
        let or = (0, mr.D)(rr, Tr);
        return or && or.dom.contains(rr.root.activeElement) && rr.focus(), rr.dispatch({
          effects: cr.of(!1)
        }), !0
      },
      jr = [{
        key: "Mod-f",
        run: ir,
        scope: "editor search-panel"
      }, {
        key: "F3",
        run: Mr,
        shift: Jr,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Mod-g",
        run: Mr,
        shift: Jr,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Escape",
        run: Pr,
        scope: "editor search-panel"
      }, {
        key: "Mod-Shift-l",
        run: rr => {
          let {
            state: Wr,
            dispatch: or
          } = rr, mr = Wr.selection;
          if (mr.zS.length > 1 || mr.main.empty) return !1;
          let {
            from: Vr,
            to: Zr
          } = mr.main, Rr = [], gr = 0;
          for (let Xr = new dr(Wr.doc, Wr.sliceDoc(Vr, Zr)); !Xr.next().done;) {
            if (Rr.length > 1e3) return !1;
            Xr.value.from == Vr && (gr = Rr.length), Rr.push(xr.n.range(Xr.value.from, Xr.value.to))
          }
          return or(Wr.update({
            selection: xr.n.create(Rr, gr),
            userEvent: "select.search.matches"
          })), !0
        }
      }, {
        key: "Mod-Alt-g",
        run: rr => {
          let {
            state: Wr
          } = rr, or = String(Wr.doc.lineAt(rr.state.selection.main.head).number), {
            close: Vr,
            result: Zr
          } = (0, mr.pb)(rr, {
            label: Wr.phrase("Go to line"),
            input: {
              type: "text",
              name: "line",
              value: or
            },
            focus: !0,
            submitLabel: Wr.phrase("go")
          });
          return Zr.then((or => {
            let Zr = or && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(or.elements.line.value);
            if (!Zr) return void rr.dispatch({
              effects: Vr
            });
            let dr = Wr.doc.lineAt(Wr.selection.main.head),
              [, Rr, gr, Xr, nr] = Zr,
              Sr = Xr ? +Xr.slice(1) : 0,
              Er = gr ? +gr : dr.number;
            if (gr && nr) {
              let rr = Er / 100;
              Rr && (rr = rr * ("-" == Rr ? -1 : 1) + dr.number / Wr.doc.lines), Er = Math.round(Wr.doc.lines * rr)
            } else gr && Rr && (Er = Er * ("-" == Rr ? -1 : 1) + dr.number);
            let Br = Wr.doc.line(Math.max(1, Math.min(Wr.doc.lines, Er))),
              Nr = xr.n.cursor(Br.from + Math.max(0, Math.min(Sr, Br.length)));
            rr.dispatch({
              effects: [Vr, mr.i.scrollIntoView(Nr.from, {
                y: "center"
              })],
              selection: Nr
            })
          })), !0
        }
      }, {
        key: "Mod-d",
        run: rr => {
          let {
            state: Wr,
            dispatch: or
          } = rr, {
            zS: Vr
          } = Wr.selection;
          if (Vr.some((rr => rr.from === rr.to))) return (rr => {
            let {
              state: Wr,
              dispatch: or
            } = rr, {
              selection: mr
            } = Wr, Vr = xr.n.create(mr.zS.map((rr => Wr.wordAt(rr.head) || xr.n.cursor(rr.head))), mr.mainIndex);
            return !Vr.eq(mr) && (or(Wr.update({
              selection: Vr
            })), !0)
          })({
            state: Wr,
            dispatch: or
          });
          let Zr = Wr.sliceDoc(Vr[0].from, Vr[0].to);
          if (Wr.selection.zS.some((rr => Wr.sliceDoc(rr.from, rr.to) != Zr))) return !1;
          let Rr = function(rr, Wr) {
            let {
              main: or,
              zS: mr
            } = rr.selection, xr = rr.wordAt(or.head), Vr = xr && xr.from == or.from && xr.to == or.to;
            for (let Zr = !1, Rr = new dr(rr.doc, Wr, mr[mr.length - 1].to);;) {
              if (Rr.next(), !Rr.done) {
                if (Zr && mr.some((rr => rr.from == Rr.value.from))) continue;
                if (Vr) {
                  let Wr = rr.wordAt(Rr.value.from);
                  if (!Wr || Wr.from != Rr.value.from || Wr.to != Rr.value.to) continue
                }
                return Rr.value
              }
              if (Zr) return null;
              Rr = new dr(rr.doc, Wr, 0, Math.max(0, mr[mr.length - 1].from - 1)), Zr = !0
            }
          }(Wr, Zr);
          return !!Rr && (or(Wr.update({
            selection: Wr.selection.addRange(xr.n.range(Rr.from, Rr.to), !1),
            effects: mr.i.scrollIntoView(Rr.to)
          })), !0)
        },
        preventDefault: !0
      }];
    class rW {
      constructor(rr) {
        this.view = rr;
        let Wr = this.query = rr.state.field(br).query.spec;

        function or(rr, Wr, or) {
          return (0, Vr.c)("button", {
            class: "cm-button",
            name: rr,
            onclick: Wr,
            type: "button"
          }, or)
        }
        this.commit = this.commit.bind(this), this.searchField = (0, Vr.c)("input", {
          value: Wr.search,
          placeholder: WW(rr, "Find"),
          "aria-label": WW(rr, "Find"),
          class: "cm-textfield",
          name: "search",
          form: "",
          "main-field": "true",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.replaceField = (0, Vr.c)("input", {
          value: Wr.replace,
          placeholder: WW(rr, "Replace"),
          "aria-label": WW(rr, "Replace"),
          class: "cm-textfield",
          name: "replace",
          form: "",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.caseField = (0, Vr.c)("input", {
          type: "checkbox",
          name: "case",
          form: "",
          checked: Wr.caseSensitive,
          onchange: this.commit
        }), this.reField = (0, Vr.c)("input", {
          type: "checkbox",
          name: "re",
          form: "",
          checked: Wr.regexp,
          onchange: this.commit
        }), this.wordField = (0, Vr.c)("input", {
          type: "checkbox",
          name: "word",
          form: "",
          checked: Wr.wholeWord,
          onchange: this.commit
        }), this.dom = (0, Vr.c)("div", {
          onkeydown: rr => this.keydown(rr),
          class: "cm-search"
        }, [this.searchField, or("next", (() => Mr(rr)), [WW(rr, "next")]), or("prev", (() => Jr(rr)), [WW(rr, "previous")]), or("select", (() => qr(rr)), [WW(rr, "all")]), (0, Vr.c)("label", null, [this.caseField, WW(rr, "match case")]), (0, Vr.c)("label", null, [this.reField, WW(rr, "regexp")]), (0, Vr.c)("label", null, [this.wordField, WW(rr, "by word")]), ...rr.state.readOnly ? [] : [(0, Vr.c)("br"), this.replaceField, or("replace", (() => Hr(rr)), [WW(rr, "replace")]), or("replaceAll", (() => ur(rr)), [WW(rr, "replace all")])], (0, Vr.c)("button", {
          name: "close",
          onclick: () => Pr(rr),
          "aria-label": WW(rr, "close"),
          type: "button"
        }, ["\xd7"])])
      }
      commit() {
        let rr = new Fr({
          search: this.searchField.value,
          caseSensitive: this.caseField.checked,
          regexp: this.reField.checked,
          wholeWord: this.wordField.checked,
          replace: this.replaceField.value
        });
        rr.eq(this.query) || (this.query = rr, this.view.dispatch({
          effects: hr.of(rr)
        }))
      }
      keydown(rr) {
        (0, mr.mb)(this.view, rr, "search-panel") ? rr.preventDefault(): 13 == rr.keyCode && rr.target == this.searchField ? (rr.preventDefault(), (rr.shiftKey ? Jr : Mr)(this.view)) : 13 == rr.keyCode && rr.target == this.replaceField && (rr.preventDefault(), Hr(this.view))
      }
      update(rr) {
        for (let Wr of rr.transactions)
          for (let rr of Wr.effects) rr.is(hr) && !rr.value.eq(this.query) && this.setQuery(rr.value)
      }
      setQuery(rr) {
        this.query = rr, this.searchField.value = rr.search, this.replaceField.value = rr.replace, this.caseField.checked = rr.caseSensitive, this.reField.checked = rr.regexp, this.wordField.checked = rr.wholeWord
      }
      mount() {
        this.searchField.select()
      }
      get pos() {
        return 80
      }
      get top() {
        return this.view.state.facet(Qr).top
      }
    }

    function WW(rr, Wr) {
      return rr.state.phrase(Wr)
    }
    const oW = 30,
      mW = /[\s\.,:;?!]/;

    function xW(rr, Wr) {
      let {
        from: or,
        to: xr
      } = Wr, Vr = rr.state.doc.lineAt(or), Zr = rr.state.doc.lineAt(xr).to, dr = Math.max(Vr.from, or - oW), Rr = Math.min(Zr, xr + oW), gr = rr.state.sliceDoc(dr, Rr);
      if (dr != Vr.from)
        for (let mr = 0; mr < oW; mr++)
          if (!mW.test(gr[mr + 1]) && mW.test(gr[mr])) {
            gr = gr.slice(mr);
            break
          } if (Rr != Zr)
        for (let mr = gr.length - 1; mr > gr.length - oW; mr--)
          if (!mW.test(gr[mr - 1]) && mW.test(gr[mr])) {
            gr = gr.slice(0, mr);
            break
          } return mr.i.announce.of(`${rr.state.phrase("current match")}. ${gr} ${rr.state.phrase("on line")} ${Vr.number}.`)
    }
    const VW = mr.i.baseTheme({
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
      ZW = [br, xr.y.low(Ir), VW]
  },
  53233: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => kr,
      f: () => gW,
      i: () => fx,
      m: () => RZ,
      o: () => yW,
      s: () => wr,
      u: () => kV,
      w: () => jx,
      A: () => RV,
      D: () => jV,
      H: () => yV,
      L: () => EZ,
      R: () => KV,
      N: () => hZ,
      V: () => UV,
      Y: () => sV,
      ab: () => tx,
      bb: () => fZ,
      cb: () => uW,
      gb: () => FV,
      ib: () => fV,
      mb: () => vx,
      pb: () => xZ,
      tb: () => mZ,
      ub: () => JV
    });
    for (var mr = or(53231), xr = or(53236), Vr = {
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
      }, Zr = {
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
      }, dr = "undefined" != typeof navigator && /Mac/.test(navigator.platform), Rr = "undefined" != typeof navigator && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent), gr = 0; gr < 10; gr++) Vr[48 + gr] = Vr[96 + gr] = String(gr);
    for (gr = 1; gr <= 24; gr++) Vr[gr + 111] = "F" + gr;
    for (gr = 65; gr <= 90; gr++) Vr[gr] = String.fromCharCode(gr + 32), Zr[gr] = String.fromCharCode(gr);
    for (var Xr in Vr) Zr.hasOwnProperty(Xr) || (Zr[Xr] = Vr[Xr]);
    var nr = or(53244);
    let Sr = "undefined" != typeof navigator ? navigator : {
        userAgent: "",
        vendor: "",
        platform: ""
      },
      Er = "undefined" != typeof document ? document : {
        documentElement: {
          style: {}
        }
      };
    const Br = /Edge\/(\d+)/.exec(Sr.userAgent),
      Nr = /MSIE \d/.test(Sr.userAgent),
      Ur = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(Sr.userAgent),
      zr = !!(Nr || Ur || Br),
      Dr = !zr && /gecko\/(\d+)/i.test(Sr.userAgent),
      pr = !zr && /Chrome\/(\d+)/.exec(Sr.userAgent),
      Kr = "webkitFontSmoothing" in Er.documentElement.style,
      Lr = !zr && /Apple Computer/.test(Sr.vendor),
      lr = Lr && (/Mobile\/\w+/.test(Sr.userAgent) || Sr.maxTouchPoints > 2);
    var Qr = {
      mac: lr || /Mac/.test(Sr.platform),
      windows: /Win/.test(Sr.platform),
      linux: /Linux|X11/.test(Sr.platform),
      ie: zr,
      ie_version: Nr ? Er.documentMode || 6 : Ur ? +Ur[1] : Br ? +Br[1] : 0,
      gecko: Dr,
      gecko_version: Dr ? +(/Firefox\/(\d+)/.exec(Sr.userAgent) || [0, 0])[1] : 0,
      chrome: !!pr,
      chrome_version: pr ? +pr[1] : 0,
      ios: lr,
      android: /Android\b/.test(Sr.userAgent),
      webkit: Kr,
      webkit_version: Kr ? +(/\bAppleWebKit\/(\d+)/.exec(Sr.userAgent) || [0, 0])[1] : 0,
      safari: Lr,
      safari_version: Lr ? +(/\bVersion\/(\d+(\.\d+)?)/.exec(Sr.userAgent) || [0, 0])[1] : 0,
      tabSize: null != Er.documentElement.style.tabSize ? "tab-size" : "-moz-tab-size"
    };

    function Fr(rr, Wr) {
      for (let or in rr) "class" == or && Wr.class ? Wr.class += " " + rr.class : "style" == or && Wr.style ? Wr.style += ";" + rr.style : Wr[or] = rr[or];
      return Wr
    }
    const ar = Object.create(null);

    function Cr(rr, Wr, or) {
      if (rr == Wr) return !0;
      rr || (rr = ar), Wr || (Wr = ar);
      let mr = Object.keys(rr),
        xr = Object.keys(Wr);
      if (mr.length - (or && mr.indexOf(or) > -1 ? 1 : 0) != xr.length - (or && xr.indexOf(or) > -1 ? 1 : 0)) return !1;
      for (let Vr of mr)
        if (Vr != or && (-1 == xr.indexOf(Vr) || rr[Vr] !== Wr[Vr])) return !1;
      return !0
    }

    function Ar(rr, Wr, or) {
      let mr = !1;
      if (Wr)
        for (let xr in Wr) or && xr in or || (mr = !0, "style" == xr ? rr.style.cssText = "" : rr.removeAttribute(xr));
      if (or)
        for (let xr in or) Wr && Wr[xr] == or[xr] || (mr = !0, "style" == xr ? rr.style.cssText = or[xr] : rr.setAttribute(xr, or[xr]));
      return mr
    }

    function fr(rr) {
      let Wr = Object.create(null);
      for (let or = 0; or < rr.attributes.length; or++) {
        let mr = rr.attributes[or];
        Wr[mr.name] = mr.value
      }
      return Wr
    }
    class wr {
      eq(rr) {
        return !1
      }
      updateDOM(rr, Wr, or) {
        return !1
      }
      compare(rr) {
        return this == rr || this.constructor == rr.constructor && this.eq(rr)
      }
      get estimatedHeight() {
        return -1
      }
      get lineBreaks() {
        return 0
      }
      ignoreEvent(rr) {
        return !0
      }
      coordsAt(rr, Wr, or) {
        return null
      }
      get isHidden() {
        return !1
      }
      get editable() {
        return !1
      }
      destroy(rr) {}
    }
    var Or = function(rr) {
      return rr[rr.Text = 0] = "Text", rr[rr.WidgetBefore = 1] = "WidgetBefore", rr[rr.WidgetAfter = 2] = "WidgetAfter", rr[rr.WidgetRange = 3] = "WidgetRange", rr
    }(Or || (Or = {}));
    class kr extends mr.F {
      constructor(rr, Wr, or, mr) {
        super(), this.startSide = rr, this.endSide = Wr, this.widget = or, this.spec = mr
      }
      get heightRelevant() {
        return !1
      }
      static mark(rr) {
        return new hr(rr)
      }
      static widget(rr) {
        let Wr = Math.max(-1e4, Math.min(1e4, rr.side || 0)),
          or = !!rr.block;
        return Wr += or && !rr.inlineOrder ? Wr > 0 ? 3e8 : -4e8 : Wr > 0 ? 1e8 : -1e8, new br(rr, Wr, Wr, or, rr.widget || null, !1)
      }
      static replace(rr) {
        let Wr, or, mr = !!rr.block;
        if (rr.isBlockGap) Wr = -5e8, or = 4e8;
        else {
          let {
            start: xr,
            end: Vr
          } = Gr(rr, mr);
          Wr = (xr ? mr ? -3e8 : -1 : 5e8) - 1, or = 1 + (Vr ? mr ? 2e8 : 1 : -6e8)
        }
        return new br(rr, Wr, or, mr, rr.widget || null, !0)
      }
      static line(rr) {
        return new cr(rr)
      }
      static set(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return mr.E.of(rr, Wr)
      }
      hasHeight() {
        return !!this.widget && this.widget.estimatedHeight > -1
      }
    }
    kr.none = mr.E.empty;
    class hr extends kr {
      constructor(rr) {
        let {
          start: Wr,
          end: or
        } = Gr(rr);
        super(Wr ? -1 : 5e8, or ? 1 : -6e8, null, rr), this.tagName = rr.tagName || "span", this.attrs = rr.class && rr.attributes ? Fr(rr.attributes, {
          class: rr.class
        }) : rr.class ? {
          class: rr.class
        } : rr.attributes || ar
      }
      eq(rr) {
        return this == rr || rr instanceof hr && this.tagName == rr.tagName && Cr(this.attrs, rr.attrs)
      }
      range(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rr;
        if (rr >= Wr) throw new RangeError("Mark decorations may not be empty");
        return super.range(rr, Wr)
      }
    }
    hr.prototype.point = !1;
    class cr extends kr {
      constructor(rr) {
        super(-2e8, -2e8, null, rr)
      }
      eq(rr) {
        return rr instanceof cr && this.spec.class == rr.spec.class && Cr(this.spec.attributes, rr.spec.attributes)
      }
      range(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rr;
        if (Wr != rr) throw new RangeError("Line decoration ranges must be zero-length");
        return super.range(rr, Wr)
      }
    }
    cr.prototype.mapMode = mr.v.TrackBefore, cr.prototype.point = !0;
    class br extends kr {
      constructor(rr, Wr, or, xr, Vr, Zr) {
        super(Wr, or, Vr, rr), this.block = xr, this.isReplace = Zr, this.mapMode = xr ? Wr <= 0 ? mr.v.TrackBefore : mr.v.TrackAfter : mr.v.TrackDel
      }
      get type() {
        return this.startSide != this.endSide ? Or.WidgetRange : this.startSide <= 0 ? Or.WidgetBefore : Or.WidgetAfter
      }
      get heightRelevant() {
        return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0)
      }
      eq(rr) {
        return rr instanceof br && (Wr = this.widget, or = rr.widget, Wr == or || !!(Wr && or && Wr.compare(or))) && this.block == rr.block && this.startSide == rr.startSide && this.endSide == rr.endSide;
        var Wr, or
      }
      range(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rr;
        if (this.isReplace && (rr > Wr || rr == Wr && this.startSide > 0 && this.endSide <= 0)) throw new RangeError("Invalid range for replacement decoration");
        if (!this.isReplace && Wr != rr) throw new RangeError("Widget decorations can only have zero-length ranges");
        return super.range(rr, Wr)
      }
    }

    function Gr(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        {
          inclusiveStart: or,
          inclusiveEnd: mr
        } = rr;
      return null == or && (or = rr.inclusive), null == mr && (mr = rr.inclusive), {
        start: null !== or && void 0 !== or ? or : Wr,
        end: null !== mr && void 0 !== mr ? mr : Wr
      }
    }

    function tr(rr, Wr, or) {
      let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        xr = or.length - 1;
      xr >= 0 && or[xr] + mr >= rr ? or[xr] = Math.max(or[xr], Wr) : or.push(rr, Wr)
    }
    br.prototype.point = !0;
    class er extends mr.F {
      constructor(rr, Wr) {
        super(), this.tagName = rr, this.attributes = Wr
      }
      eq(rr) {
        return rr == this || rr instanceof er && this.tagName == rr.tagName && Cr(this.attributes, rr.attributes)
      }
      static create(rr) {
        return new er(rr.tagName, rr.attributes || ar)
      }
      static set(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return mr.E.of(rr, Wr)
      }
    }

    function Ir(rr) {
      let Wr;
      return Wr = 11 == rr.nodeType ? rr.getSelection ? rr : rr.ownerDocument : rr, Wr.getSelection()
    }

    function vr(rr, Wr) {
      return !!Wr && (rr == Wr || rr.contains(1 != Wr.nodeType ? Wr.parentNode : Wr))
    }

    function Mr(rr, Wr) {
      if (!Wr.anchorNode) return !1;
      try {
        return vr(rr, Wr.anchorNode)
      } catch (or) {
        return !1
      }
    }

    function Jr(rr) {
      return 3 == rr.nodeType ? mW(rr, 0, rr.nodeValue.length).getClientRects() : 1 == rr.nodeType ? rr.getClientRects() : []
    }

    function qr(rr, Wr, or, mr) {
      return !!or && (Tr(rr, Wr, or, mr, -1) || Tr(rr, Wr, or, mr, 1))
    }

    function Hr(rr) {
      for (var Wr = 0;; Wr++)
        if (!(rr = rr.previousSibling)) return Wr
    }

    function ur(rr) {
      return 1 == rr.nodeType && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(rr.nodeName)
    }

    function Tr(rr, Wr, or, mr, xr) {
      for (;;) {
        if (rr == or && Wr == mr) return !0;
        if (Wr == (xr < 0 ? 0 : Yr(rr))) {
          if ("DIV" == rr.nodeName) return !1;
          let or = rr.parentNode;
          if (!or || 1 != or.nodeType) return !1;
          Wr = Hr(rr) + (xr < 0 ? 0 : 1), rr = or
        } else {
          if (1 != rr.nodeType) return !1;
          if (1 == (rr = rr.childNodes[Wr + (xr < 0 ? -1 : 0)]).nodeType && "false" == rr.contentEditable) return !1;
          Wr = xr < 0 ? Yr(rr) : 0
        }
      }
    }

    function Yr(rr) {
      return 3 == rr.nodeType ? rr.nodeValue.length : rr.childNodes.length
    }

    function sr(rr, Wr) {
      let or = Wr ? rr.left : rr.right;
      return {
        left: or,
        right: or,
        top: rr.top,
        bottom: rr.bottom
      }
    }

    function yr(rr) {
      let Wr = rr.visualViewport;
      return Wr ? {
        left: 0,
        right: Wr.width,
        top: 0,
        bottom: Wr.height
      } : {
        left: 0,
        right: rr.innerWidth,
        top: 0,
        bottom: rr.innerHeight
      }
    }

    function ir(rr, Wr) {
      let or = Wr.width / rr.offsetWidth,
        mr = Wr.height / rr.offsetHeight;
      return (or > .995 && or < 1.005 || !isFinite(or) || Math.abs(Wr.width - rr.offsetWidth) < 1) && (or = 1), (mr > .995 && mr < 1.005 || !isFinite(mr) || Math.abs(Wr.height - rr.offsetHeight) < 1) && (mr = 1), {
        scaleX: or,
        scaleY: mr
      }
    }

    function Pr(rr) {
      let Wr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
        or = rr.ownerDocument,
        mr = null,
        xr = null;
      for (let Vr = rr.parentNode; Vr && (Vr != or.body && (Wr && !mr || !xr));)
        if (1 == Vr.nodeType) !xr && Vr.scrollHeight > Vr.clientHeight && (xr = Vr), Wr && !mr && Vr.scrollWidth > Vr.clientWidth && (mr = Vr), Vr = Vr.assignedSlot || Vr.parentNode;
        else {
          if (11 != Vr.nodeType) break;
          Vr = Vr.host
        } return {
        x: mr,
        y: xr
      }
    }
    er.prototype.startSide = er.prototype.endSide = -1;
    class jr {
      constructor() {
        this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0
      }
      eq(rr) {
        return this.anchorNode == rr.anchorNode && this.anchorOffset == rr.anchorOffset && this.focusNode == rr.focusNode && this.focusOffset == rr.focusOffset
      }
      setRange(rr) {
        let {
          anchorNode: Wr,
          focusNode: or
        } = rr;
        this.set(Wr, Math.min(rr.anchorOffset, Wr ? Yr(Wr) : 0), or, Math.min(rr.focusOffset, or ? Yr(or) : 0))
      }
      set(rr, Wr, or, mr) {
        this.anchorNode = rr, this.anchorOffset = Wr, this.focusNode = or, this.focusOffset = mr
      }
    }
    let rW, WW = null;

    function oW(rr) {
      if (rr.setActive) return rr.setActive();
      if (WW) return rr.focus(WW);
      let Wr = [];
      for (let or = rr; or && (Wr.push(or, or.scrollTop, or.scrollLeft), or != or.ownerDocument); or = or.parentNode);
      if (rr.focus(null == WW ? {
          get preventScroll() {
            return WW = {
              preventScroll: !0
            }, !0
          }
        } : void 0), !WW) {
        WW = !1;
        for (let rr = 0; rr < Wr.length;) {
          let or = Wr[rr++],
            mr = Wr[rr++],
            xr = Wr[rr++];
          or.scrollTop != mr && (or.scrollTop = mr), or.scrollLeft != xr && (or.scrollLeft = xr)
        }
      }
    }

    function mW(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Wr,
        mr = rW || (rW = document.createRange());
      return mr.setEnd(rr, or), mr.setStart(rr, Wr), mr
    }

    function xW(rr, Wr, or, mr) {
      let xr = {
        key: Wr,
        code: Wr,
        keyCode: or,
        which: or,
        cancelable: !0
      };
      mr && ({
        altKey: xr.altKey,
        ctrlKey: xr.ctrlKey,
        shiftKey: xr.shiftKey,
        metaKey: xr.metaKey
      } = mr);
      let Vr = new KeyboardEvent("keydown", xr);
      Vr.synthetic = !0, rr.dispatchEvent(Vr);
      let Zr = new KeyboardEvent("keyup", xr);
      return Zr.synthetic = !0, rr.dispatchEvent(Zr), Vr.defaultPrevented || Zr.defaultPrevented
    }

    function VW(rr) {
      return rr instanceof Window ? rr.pageYOffset > Math.max(0, rr.document.documentElement.scrollHeight - rr.innerHeight - 4) : rr.scrollTop > Math.max(1, rr.scrollHeight - rr.clientHeight - 4)
    }

    function ZW(rr, Wr) {
      for (let or = rr, mr = Wr;;) {
        if (3 == or.nodeType && mr > 0) return {
          node: or,
          offset: mr
        };
        if (1 == or.nodeType && mr > 0) {
          if ("false" == or.contentEditable) return null;
          or = or.childNodes[mr - 1], mr = Yr(or)
        } else {
          if (!or.parentNode || ur(or)) return null;
          mr = Hr(or), or = or.parentNode
        }
      }
    }

    function dW(rr, Wr) {
      for (let or = rr, mr = Wr;;) {
        if (3 == or.nodeType && mr < or.nodeValue.length) return {
          node: or,
          offset: mr
        };
        if (1 == or.nodeType && mr < or.childNodes.length) {
          if ("false" == or.contentEditable) return null;
          or = or.childNodes[mr], mr = 0
        } else {
          if (!or.parentNode || ur(or)) return null;
          mr = Hr(or) + 1, or = or.parentNode
        }
      }
    }
    Qr.safari && Qr.safari_version >= 26 && (WW = !1);
    class RW {
      constructor(rr, Wr) {
        let or = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.node = rr, this.offset = Wr, this.precise = or
      }
      static before(rr, Wr) {
        return new RW(rr.parentNode, Hr(rr), Wr)
      }
      static after(rr, Wr) {
        return new RW(rr.parentNode, Hr(rr) + 1, Wr)
      }
    }
    var gW = function(rr) {
      return rr[rr.LTR = 0] = "LTR", rr[rr.RTL = 1] = "RTL", rr
    }(gW || (gW = {}));
    const XW = gW.LTR,
      nW = gW.RTL;

    function SW(rr) {
      let Wr = [];
      for (let or = 0; or < rr.length; or++) Wr.push(1 << +rr[or]);
      return Wr
    }
    const EW = SW("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"),
      BW = SW("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"),
      NW = Object.create(null),
      UW = [];
    for (let cZ of ["()", "[]", "{}"]) {
      let rr = cZ.charCodeAt(0),
        Wr = cZ.charCodeAt(1);
      NW[rr] = Wr, NW[Wr] = -rr
    }

    function zW(rr) {
      return rr <= 247 ? EW[rr] : 1424 <= rr && rr <= 1524 ? 2 : 1536 <= rr && rr <= 1785 ? BW[rr - 1536] : 1774 <= rr && rr <= 2220 ? 4 : 8192 <= rr && rr <= 8204 ? 256 : 64336 <= rr && rr <= 65023 ? 4 : 1
    }
    const DW = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;
    class pW {
      get dir() {
        return this.level % 2 ? nW : XW
      }
      constructor(rr, Wr, or) {
        this.from = rr, this.to = Wr, this.level = or
      }
      side(rr, Wr) {
        return this.dir == Wr == rr ? this.to : this.from
      }
      forward(rr, Wr) {
        return rr == (this.dir == Wr)
      }
      static find(rr, Wr, or, mr) {
        let xr = -1;
        for (let Vr = 0; Vr < rr.length; Vr++) {
          let Zr = rr[Vr];
          if (Zr.from <= Wr && Zr.to >= Wr) {
            if (Zr.level == or) return Vr;
            (xr < 0 || (0 != mr ? mr < 0 ? Zr.from < Wr : Zr.to > Wr : rr[xr].level > Zr.level)) && (xr = Vr)
          }
        }
        if (xr < 0) throw new RangeError("Index out of range");
        return xr
      }
    }

    function KW(rr, Wr) {
      if (rr.length != Wr.length) return !1;
      for (let or = 0; or < rr.length; or++) {
        let mr = rr[or],
          xr = Wr[or];
        if (mr.from != xr.from || mr.to != xr.to || mr.direction != xr.direction || !KW(mr.inner, xr.inner)) return !1
      }
      return !0
    }
    const LW = [];

    function lW(rr, Wr, or, mr, xr, Vr, Zr) {
      let dr = mr % 2 ? 2 : 1;
      if (mr % 2 == xr % 2)
        for (let Rr = Wr, gr = 0; Rr < or;) {
          let Wr = !0,
            Xr = !1;
          if (gr == Vr.length || Rr < Vr[gr].from) {
            let rr = LW[Rr];
            rr != dr && (Wr = !1, Xr = 16 == rr)
          }
          let nr = Wr || 1 != dr ? null : [],
            Sr = Wr ? mr : mr + 1,
            Er = Rr;
          rr: for (;;)
            if (gr < Vr.length && Er == Vr[gr].from) {
              if (Xr) break rr;
              let Br = Vr[gr];
              if (!Wr)
                for (let rr = Br.to, Wr = gr + 1;;) {
                  if (rr == or) break rr;
                  if (!(Wr < Vr.length && Vr[Wr].from == rr)) {
                    if (LW[rr] == dr) break rr;
                    break
                  }
                  rr = Vr[Wr++].to
                }
              if (gr++, nr) nr.push(Br);
              else {
                Br.from > Rr && Zr.push(new pW(Rr, Br.from, Sr)), QW(rr, Br.direction == XW != !(Sr % 2) ? mr + 1 : mr, xr, Br.inner, Br.from, Br.to, Zr), Rr = Br.to
              }
              Er = Br.to
            } else {
              if (Er == or || (Wr ? LW[Er] != dr : LW[Er] == dr)) break;
              Er++
            } nr ? lW(rr, Rr, Er, mr + 1, xr, nr, Zr) : Rr < Er && Zr.push(new pW(Rr, Er, Sr)), Rr = Er
        } else
          for (let Rr = or, gr = Vr.length; Rr > Wr;) {
            let or = !0,
              Xr = !1;
            if (!gr || Rr > Vr[gr - 1].to) {
              let rr = LW[Rr - 1];
              rr != dr && (or = !1, Xr = 16 == rr)
            }
            let nr = or || 1 != dr ? null : [],
              Sr = or ? mr : mr + 1,
              Er = Rr;
            rr: for (;;)
              if (gr && Er == Vr[gr - 1].to) {
                if (Xr) break rr;
                let Br = Vr[--gr];
                if (!or)
                  for (let rr = Br.from, or = gr;;) {
                    if (rr == Wr) break rr;
                    if (!or || Vr[or - 1].to != rr) {
                      if (LW[rr - 1] == dr) break rr;
                      break
                    }
                    rr = Vr[--or].from
                  }
                if (nr) nr.push(Br);
                else {
                  Br.to < Rr && Zr.push(new pW(Br.to, Rr, Sr)), QW(rr, Br.direction == XW != !(Sr % 2) ? mr + 1 : mr, xr, Br.inner, Br.from, Br.to, Zr), Rr = Br.from
                }
                Er = Br.from
              } else {
                if (Er == Wr || (or ? LW[Er - 1] != dr : LW[Er - 1] == dr)) break;
                Er--
              } nr ? lW(rr, Er, Rr, mr + 1, xr, nr, Zr) : Er < Rr && Zr.push(new pW(Er, Rr, Sr)), Rr = Er
          }
    }

    function QW(rr, Wr, or, mr, xr, Vr, Zr) {
      let dr = Wr % 2 ? 2 : 1;
      ! function(rr, Wr, or, mr, xr) {
        for (let Vr = 0; Vr <= mr.length; Vr++) {
          let Zr = Vr ? mr[Vr - 1].to : Wr,
            dr = Vr < mr.length ? mr[Vr].from : or,
            Rr = Vr ? 256 : xr;
          for (let Wr = Zr, or = Rr, mr = Rr; Wr < dr; Wr++) {
            let xr = zW(rr.charCodeAt(Wr));
            512 == xr ? xr = or : 8 == xr && 4 == mr && (xr = 16), LW[Wr] = 4 == xr ? 2 : xr, 7 & xr && (mr = xr), or = xr
          }
          for (let rr = Zr, Wr = Rr, mr = Rr; rr < dr; rr++) {
            let xr = LW[rr];
            if (128 == xr) rr < dr - 1 && Wr == LW[rr + 1] && 24 & Wr ? xr = LW[rr] = Wr : LW[rr] = 256;
            else if (64 == xr) {
              let xr = rr + 1;
              for (; xr < dr && 64 == LW[xr];) xr++;
              let Vr = rr && 8 == Wr || xr < or && 8 == LW[xr] ? 1 == mr ? 1 : 8 : 256;
              for (let Wr = rr; Wr < xr; Wr++) LW[Wr] = Vr;
              rr = xr - 1
            } else 8 == xr && 1 == mr && (LW[rr] = 1);
            Wr = xr, 7 & xr && (mr = xr)
          }
        }
      }(rr, xr, Vr, mr, dr),
      function(rr, Wr, or, mr, xr) {
        let Vr = 1 == xr ? 2 : 1;
        for (let Zr = 0, dr = 0, Rr = 0; Zr <= mr.length; Zr++) {
          let gr = Zr ? mr[Zr - 1].to : Wr,
            Xr = Zr < mr.length ? mr[Zr].from : or;
          for (let Wr, or, mr, Zr = gr; Zr < Xr; Zr++)
            if (or = NW[Wr = rr.charCodeAt(Zr)])
              if (or < 0) {
                for (let rr = dr - 3; rr >= 0; rr -= 3)
                  if (UW[rr + 1] == -or) {
                    let Wr = UW[rr + 2],
                      or = 2 & Wr ? xr : 4 & Wr ? 1 & Wr ? Vr : xr : 0;
                    or && (LW[Zr] = LW[UW[rr]] = or), dr = rr;
                    break
                  }
              } else {
                if (189 == UW.length) break;
                UW[dr++] = Zr, UW[dr++] = Wr, UW[dr++] = Rr
              }
          else if (2 == (mr = LW[Zr]) || 1 == mr) {
            let rr = mr == xr;
            Rr = rr ? 0 : 1;
            for (let Wr = dr - 3; Wr >= 0; Wr -= 3) {
              let or = UW[Wr + 2];
              if (2 & or) break;
              if (rr) UW[Wr + 2] |= 2;
              else {
                if (4 & or) break;
                UW[Wr + 2] |= 4
              }
            }
          }
        }
      }(rr, xr, Vr, mr, dr),
      function(rr, Wr, or, mr) {
        for (let xr = 0, Vr = mr; xr <= or.length; xr++) {
          let Zr = xr ? or[xr - 1].to : rr,
            dr = xr < or.length ? or[xr].from : Wr;
          for (let Rr = Zr; Rr < dr;) {
            let Zr = LW[Rr];
            if (256 == Zr) {
              let Zr = Rr + 1;
              for (;;)
                if (Zr == dr) {
                  if (xr == or.length) break;
                  Zr = or[xr++].to, dr = xr < or.length ? or[xr].from : Wr
                } else {
                  if (256 != LW[Zr]) break;
                  Zr++
                } let gr = 1 == Vr,
                Xr = gr == (1 == (Zr < Wr ? LW[Zr] : mr)) ? gr ? 1 : 2 : mr;
              for (let Wr = Zr, mr = xr, Vr = mr ? or[mr - 1].to : rr; Wr > Rr;) Wr == Vr && (Wr = or[--mr].from, Vr = mr ? or[mr - 1].to : rr), LW[--Wr] = Xr;
              Rr = Zr
            } else Vr = Zr, Rr++
          }
        }
      }(xr, Vr, mr, dr), lW(rr, xr, Vr, Wr, or, mr, Zr)
    }

    function FW(rr, Wr, or) {
      if (!rr) return [new pW(0, 0, Wr == nW ? 1 : 0)];
      if (Wr == XW && !or.length && !DW.test(rr)) return aW(rr.length);
      if (or.length)
        for (; rr.length > LW.length;) LW[LW.length] = 256;
      let mr = [],
        xr = Wr == XW ? 0 : 1;
      return QW(rr, xr, xr, or, 0, rr.length, mr), mr
    }

    function aW(rr) {
      return [new pW(0, rr, 0)]
    }
    let CW = "";

    function AW(rr, Wr, or, xr, Vr) {
      var Zr;
      let dr = xr.head - rr.from,
        Rr = pW.find(Wr, dr, null !== (Zr = xr.bidiLevel) && void 0 !== Zr ? Zr : -1, xr.assoc),
        gr = Wr[Rr],
        Xr = gr.side(Vr, or);
      if (dr == Xr) {
        let rr = Rr += Vr ? 1 : -1;
        if (rr < 0 || rr >= Wr.length) return null;
        gr = Wr[Rr = rr], dr = gr.side(!Vr, or), Xr = gr.side(Vr, or)
      }
      let nr = (0, mr._)(rr.text, dr, gr.forward(Vr, or));
      (nr < gr.from || nr > gr.to) && (nr = Xr), CW = rr.text.slice(Math.min(dr, nr), Math.max(dr, nr));
      let Sr = Rr == (Vr ? Wr.length - 1 : 0) ? null : Wr[Rr + (Vr ? 1 : -1)];
      return Sr && nr == Xr && Sr.level + (Vr ? 0 : 1) < gr.level ? mr.n.cursor(Sr.side(!Vr, or) + rr.from, Sr.forward(Vr, or) ? 1 : -1, Sr.level) : mr.n.cursor(nr + rr.from, gr.forward(Vr, or) ? -1 : 1, gr.level)
    }

    function fW(rr, Wr, or) {
      for (let mr = Wr; mr < or; mr++) {
        let Wr = zW(rr.charCodeAt(mr));
        if (1 == Wr) return XW;
        if (2 == Wr || 4 == Wr) return nW
      }
      return XW
    }
    const wW = mr.r.define(),
      OW = mr.r.define(),
      kW = mr.r.define(),
      hW = mr.r.define(),
      cW = mr.r.define(),
      bW = mr.r.define(),
      GW = mr.r.define(),
      tW = mr.r.define(),
      eW = mr.r.define(),
      IW = mr.r.define({
        combine: rr => rr.some((rr => rr))
      }),
      vW = mr.r.define({
        combine: rr => rr.some((rr => rr))
      }),
      MW = mr.r.define();
    class JW {
      constructor(rr, Wr, or, mr, xr) {
        let Vr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.range = rr, this.y = Wr, this.x = or, this.yMargin = mr, this.xMargin = xr, this.isSnapshot = Vr
      }
      map(rr) {
        return rr.empty ? this : new JW(this.range.map(rr), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
      clip(rr) {
        return this.range.to <= rr.doc.length ? this : new JW(mr.n.cursor(rr.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
    }
    const qW = mr.H.define({
        map: (rr, Wr) => rr.map(Wr)
      }),
      HW = mr.H.define();

    function uW(rr, Wr, or) {
      let mr = rr.facet(hW);
      mr.length ? mr[0](Wr) : window.onerror && window.onerror(String(Wr), or, void 0, void 0, Wr) || (or ? console.error(or + ":", Wr) : console.error(Wr))
    }
    const TW = mr.r.define({
      combine: rr => !rr.length || rr[0]
    });
    let YW = 0;
    const sW = mr.r.define({
      combine: rr => rr.filter(((Wr, or) => {
        for (let mr = 0; mr < or; mr++)
          if (rr[mr].plugin == Wr.plugin) return !1;
        return !0
      }))
    });
    class yW {
      constructor(rr, Wr, or, mr, xr) {
        this.id = rr, this.create = Wr, this.domEventHandlers = or, this.domEventObservers = mr, this.baseExtensions = xr(this), this.extension = this.baseExtensions.concat(sW.of({
          plugin: this,
          arg: void 0
        }))
      }
      of(rr) {
        return this.baseExtensions.concat(sW.of({
          plugin: this,
          arg: rr
        }))
      }
      static define(rr, Wr) {
        const {
          eventHandlers: or,
          eventObservers: mr,
          provide: xr,
          nm: Vr
        } = Wr || {};
        return new yW(YW++, rr, or, mr, (rr => {
          let Wr = [];
          return Vr && Wr.push(ro.of((Wr => {
            let or = Wr.plugin(rr);
            return or ? Vr(or) : kr.none
          }))), xr && Wr.push(xr(rr)), Wr
        }))
      }
      static fromClass(rr, Wr) {
        return yW.define(((Wr, or) => new rr(Wr, or)), Wr)
      }
    }
    class iW {
      constructor(rr) {
        this.spec = rr, this.mustUpdate = null, this.value = null
      }
      get plugin() {
        return this.spec && this.spec.plugin
      }
      update(rr) {
        if (this.value) {
          if (this.mustUpdate) {
            let rr = this.mustUpdate;
            if (this.mustUpdate = null, this.value.update) try {
              this.value.update(rr)
            } catch (Wr) {
              if (uW(rr.state, Wr, "CodeMirror plugin crashed"), this.value.destroy) try {
                this.value.destroy()
              } catch (or) {}
              this.deactivate()
            }
          }
        } else if (this.spec) try {
          this.value = this.spec.plugin.create(rr, this.spec.arg)
        } catch (Wr) {
          uW(rr.state, Wr, "CodeMirror plugin crashed"), this.deactivate()
        }
        return this
      }
      destroy(rr) {
        var Wr;
        if (null === (Wr = this.value) || void 0 === Wr ? void 0 : Wr.destroy) try {
          this.value.destroy()
        } catch (or) {
          uW(rr.state, or, "CodeMirror plugin crashed")
        }
      }
      deactivate() {
        this.spec = this.value = null
      }
    }
    const PW = mr.r.define(),
      jW = mr.r.define(),
      ro = mr.r.define(),
      Wo = mr.r.define(),
      oo = mr.r.define(),
      mo = mr.r.define(),
      xo = mr.r.define();

    function Vo(rr, Wr) {
      let or = rr.state.facet(xo);
      if (!or.length) return or;
      let xr = or.map((Wr => Wr instanceof Function ? Wr(rr) : Wr)),
        Vr = [];
      return mr.E.spans(xr, Wr.from, Wr.to, {
        point() {},
        span(rr, or, mr, xr) {
          let Zr = rr - Wr.from,
            dr = or - Wr.from,
            Rr = Vr;
          for (let Vr = mr.length - 1; Vr >= 0; Vr--, xr--) {
            let rr, or = mr[Vr].spec.bidiIsolate;
            if (null == or && (or = fW(Wr.text, Zr, dr)), xr > 0 && Rr.length && (rr = Rr[Rr.length - 1]).to == Zr && rr.direction == or) rr.to = dr, Rr = rr.inner;
            else {
              let rr = {
                from: Zr,
                to: dr,
                direction: or,
                inner: []
              };
              Rr.push(rr), Rr = rr.inner
            }
          }
        }
      }), Vr
    }
    const Zo = mr.r.define();

    function Ro(rr) {
      let Wr = 0,
        or = 0,
        mr = 0,
        xr = 0;
      for (let Vr of rr.state.facet(Zo)) {
        let Zr = Vr(rr);
        Zr && (null != Zr.left && (Wr = Math.max(Wr, Zr.left)), null != Zr.right && (or = Math.max(or, Zr.right)), null != Zr.top && (mr = Math.max(mr, Zr.top)), null != Zr.bottom && (xr = Math.max(xr, Zr.bottom)))
      }
      return {
        left: Wr,
        right: or,
        top: mr,
        bottom: xr
      }
    }
    const go = mr.r.define();
    class Xo {
      constructor(rr, Wr, or, mr) {
        this.fromA = rr, this.toA = Wr, this.fromB = or, this.toB = mr
      }
      join(rr) {
        return new Xo(Math.min(this.fromA, rr.fromA), Math.max(this.toA, rr.toA), Math.min(this.fromB, rr.fromB), Math.max(this.toB, rr.toB))
      }
      addToSet(rr) {
        let Wr = rr.length,
          or = this;
        for (; Wr > 0; Wr--) {
          let mr = rr[Wr - 1];
          if (!(mr.fromA > or.toA)) {
            if (mr.toA < or.fromA) break;
            or = or.join(mr), rr.splice(Wr - 1, 1)
          }
        }
        return rr.splice(Wr, 0, or), rr
      }
      static extendWithRanges(rr, Wr) {
        if (0 == Wr.length) return rr;
        let or = [];
        for (let mr = 0, xr = 0, Vr = 0;;) {
          let Zr = mr < rr.length ? rr[mr].fromB : 1e9,
            dr = xr < Wr.length ? Wr[xr] : 1e9,
            Rr = Math.min(Zr, dr);
          if (1e9 == Rr) break;
          let gr = Rr + Vr,
            Xr = Rr,
            nr = gr;
          for (;;)
            if (xr < Wr.length && Wr[xr] <= Xr) {
              let or = Wr[xr + 1];
              xr += 2, Xr = Math.max(Xr, or);
              for (let Wr = mr; Wr < rr.length && rr[Wr].fromB <= Xr; Wr++) Vr = rr[Wr].toA - rr[Wr].toB;
              nr = Math.max(nr, or + Vr)
            } else {
              if (!(mr < rr.length && rr[mr].fromB <= Xr)) break;
              {
                let Wr = rr[mr++];
                Xr = Math.max(Xr, Wr.toB), nr = Math.max(nr, Wr.toA), Vr = Wr.toA - Wr.toB
              }
            } or.push(new Xo(gr, nr, Rr, Xr))
        }
        return or
      }
    }
    class no {
      constructor(rr, Wr, or) {
        this.view = rr, this.state = Wr, this.transactions = or, this.flags = 0, this.startState = rr.state, this.changes = mr.ChangeSet.empty(this.startState.doc.length);
        for (let mr of or) this.changes = this.changes.compose(mr.changes);
        let xr = [];
        this.changes.iterChangedRanges(((rr, Wr, or, mr) => xr.push(new Xo(rr, Wr, or, mr)))), this.changedRanges = xr
      }
      static create(rr, Wr, or) {
        return new no(rr, Wr, or)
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
        return this.transactions.some((rr => rr.selection))
      }
      get empty() {
        return 0 == this.flags && 0 == this.transactions.length
      }
    }
    const So = [];
    class Eo {
      constructor(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.dom = rr, this.length = Wr, this.flags = or, this.parent = null, rr.cmTile = this
      }
      get breakAfter() {
        return 1 & this.flags
      }
      get children() {
        return So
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
      sync(rr) {
        if (this.flags |= 2, 4 & this.flags) {
          this.flags &= -5;
          let rr = this.domAttrs;
          rr && function(rr, Wr) {
            for (let or = rr.attributes.length - 1; or >= 0; or--) {
              let mr = rr.attributes[or].name;
              null == Wr[mr] && rr.removeAttribute(mr)
            }
            for (let or in Wr) {
              let mr = Wr[or];
              "style" == or ? rr.style.cssText = mr : rr.getAttribute(or) != mr && rr.setAttribute(or, mr)
            }
          }(this.dom, rr)
        }
      }
      toString() {
        return this.constructor.name + (this.children.length ? `(${this.children})` : "") + (this.breakAfter ? "#" : "")
      }
      destroy() {
        this.parent = null
      }
      setDOM(rr) {
        this.dom = rr, rr.cmTile = this
      }
      get posAtStart() {
        return this.parent ? this.parent.posBefore(this) : 0
      }
      get posAtEnd() {
        return this.posAtStart + this.length
      }
      posBefore(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.posAtStart;
        for (let or of this.children) {
          if (or == rr) return Wr;
          Wr += or.length + or.breakAfter
        }
        throw new RangeError("Invalid child in posBefore")
      }
      posAfter(rr) {
        return this.posBefore(rr) + rr.length
      }
      covers(rr) {
        return !0
      }
      coordsIn(rr, Wr) {
        return null
      }
      domPosFor(rr, Wr) {
        let or = Hr(this.dom),
          mr = this.length ? rr > 0 : Wr > 0;
        return new RW(this.parent.dom, or + (mr ? 1 : 0), 0 == rr || rr == this.length)
      }
      markDirty(rr) {
        this.flags &= -3, rr && (this.flags |= 4), this.parent && 2 & this.parent.flags && this.parent.markDirty(!1)
      }
      get overrideDOMText() {
        return null
      }
      get root() {
        for (let rr = this; rr; rr = rr.parent)
          if (rr instanceof Uo) return rr;
        return null
      }
      static get(rr) {
        return rr.cmTile
      }
    }
    class Bo extends Eo {
      constructor(rr) {
        super(rr, 0), this._children = []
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
      append(rr) {
        this.children.push(rr), rr.parent = this
      }
      sync(rr) {
        if (2 & this.flags) return;
        super.sync(rr);
        let Wr, or = this.dom,
          mr = null,
          xr = (null === rr || void 0 === rr ? void 0 : rr.node) == or ? rr : null,
          Vr = 0;
        for (let Zr of this.children) {
          if (Zr.sync(rr), Vr += Zr.length + Zr.breakAfter, Wr = mr ? mr.nextSibling : or.firstChild, xr && Wr != Zr.dom && (xr.written = !0), Zr.dom.parentNode == or)
            for (; Wr && Wr != Zr.dom;) Wr = No(Wr);
          else or.insertBefore(Zr.dom, Wr);
          mr = Zr.dom
        }
        for (Wr = mr ? mr.nextSibling : or.firstChild, xr && Wr && (xr.written = !0); Wr;) Wr = No(Wr);
        this.length = Vr
      }
    }

    function No(rr) {
      let Wr = rr.nextSibling;
      return rr.parentNode.removeChild(rr), Wr
    }
    class Uo extends Bo {
      constructor(rr, Wr) {
        super(Wr), this.view = rr
      }
      owns(rr) {
        for (; rr; rr = rr.parent)
          if (rr == this) return !0;
        return !1
      }
      isBlock() {
        return !0
      }
      nearest(rr) {
        for (;;) {
          if (!rr) return null;
          let Wr = Eo.get(rr);
          if (Wr && this.owns(Wr)) return Wr;
          rr = rr.parentNode
        }
      }
      blockTiles(rr) {
        for (let Wr = [], or = this, mr = 0, xr = 0;;)
          if (mr == or.children.length) {
            if (!Wr.length) return;
            or = or.parent, or.breakAfter && xr++, mr = Wr.pop()
          } else {
            let Vr = or.children[mr++];
            if (Vr instanceof zo) Wr.push(mr), or = Vr, mr = 0;
            else {
              let Wr = xr + Vr.length,
                or = rr(Vr, xr);
              if (void 0 !== or) return or;
              xr = Wr + Vr.breakAfter
            }
          }
      }
      resolveBlock(rr, Wr) {
        let or, mr, xr = -1,
          Vr = -1;
        if (this.blockTiles(((Zr, dr) => {
            let Rr = dr + Zr.length;
            if (rr >= dr && rr <= Rr) {
              if (Zr.isWidget() && Wr >= -1 && Wr <= 1) {
                if (32 & Zr.flags) return !0;
                16 & Zr.flags && (or = void 0)
              }(dr < rr || rr == Rr && (Wr < -1 ? Zr.length : Zr.covers(1))) && (!or || !Zr.isWidget() && or.isWidget()) && (or = Zr, xr = rr - dr), (Rr > rr || rr == dr && (Wr > 1 ? Zr.length : Zr.covers(-1))) && (!mr || !Zr.isWidget() && mr.isWidget()) && (mr = Zr, Vr = rr - dr)
            }
          })), !or && !mr) throw new Error("No tile at position " + rr);
        return or && Wr < 0 || !mr ? {
          tile: or,
          offset: xr
        } : {
          tile: mr,
          offset: Vr
        }
      }
    }
    class zo extends Bo {
      constructor(rr, Wr) {
        super(rr), this.wrapper = Wr
      }
      isBlock() {
        return !0
      }
      covers(rr) {
        return !!this.children.length && (rr < 0 ? this.children[0].covers(-1) : this.lastChild.covers(1))
      }
      get domAttrs() {
        return this.wrapper.attributes
      }
      static of (rr, Wr) {
        let or = new zo(Wr || document.createElement(rr.tagName), rr);
        return Wr || (or.flags |= 4), or
      }
    }
    class Do extends Bo {
      constructor(rr, Wr) {
        super(rr), this.attrs = Wr
      }
      isLine() {
        return !0
      }
      static start(rr, Wr, or) {
        let mr = new Do(Wr || document.createElement("div"), rr);
        return Wr && or || (mr.flags |= 4), mr
      }
      get domAttrs() {
        return this.attrs
      }
      resolveInline(rr, Wr, or) {
        let mr = null,
          xr = -1,
          Vr = null,
          Zr = -1;
        ! function rr(dr, Rr) {
          for (let gr = 0, Xr = 0; gr < dr.children.length && Xr <= Rr; gr++) {
            let nr = dr.children[gr],
              Sr = Xr + nr.length;
            Sr >= Rr && (nr.isComposite() ? rr(nr, Rr - Xr) : (!Vr || Vr.isHidden && (Wr > 0 || or && po(Vr, nr))) && (Sr > Rr || 32 & nr.flags) ? (Vr = nr, Zr = Rr - Xr) : (Xr < Rr || 16 & nr.flags && !nr.isHidden) && (mr = nr, xr = Rr - Xr)), Xr = Sr
          }
        }(this, rr);
        let dr = (Wr < 0 ? mr : Vr) || mr || Vr;
        return dr ? {
          tile: dr,
          offset: dr == mr ? xr : Zr
        } : null
      }
      coordsIn(rr, Wr) {
        let or = this.resolveInline(rr, Wr, !0);
        return or ? or.tile.coordsIn(Math.max(0, or.offset), Wr) : function(rr) {
          let Wr = rr.dom.lastChild;
          if (!Wr) return rr.dom.getBoundingClientRect();
          let or = Jr(Wr);
          return or[or.length - 1] || null
        }(this)
      }
      domIn(rr, Wr) {
        let or = this.resolveInline(rr, Wr);
        if (or) {
          let {
            tile: rr,
            offset: mr
          } = or;
          if (this.dom.contains(rr.dom)) return rr.isText() ? new RW(rr.dom, Math.min(rr.dom.nodeValue.length, mr)) : rr.domPosFor(mr, 16 & rr.flags ? 1 : 32 & rr.flags ? -1 : Wr);
          let xr = or.tile.parent,
            Vr = !1;
          for (let Wr of xr.children) {
            if (Vr) return new RW(Wr.dom, 0);
            Wr == or.tile && (Vr = !0)
          }
        }
        return new RW(this.dom, 0)
      }
    }

    function po(rr, Wr) {
      let or = rr.coordsIn(0, 1),
        mr = Wr.coordsIn(0, 1);
      return or && mr && mr.top < or.bottom
    }
    class Ko extends Bo {
      constructor(rr, Wr) {
        super(rr), this.mark = Wr
      }
      get domAttrs() {
        return this.mark.attrs
      }
      static of (rr, Wr) {
        let or = new Ko(Wr || document.createElement(rr.tagName), rr);
        return Wr || (or.flags |= 4), or
      }
    }
    class Lo extends Eo {
      constructor(rr, Wr) {
        super(rr, Wr.length), this.text = Wr
      }
      sync(rr) {
        2 & this.flags || (super.sync(rr), this.dom.nodeValue != this.text && (rr && rr.node == this.dom && (rr.written = !0), this.dom.nodeValue = this.text))
      }
      isText() {
        return !0
      }
      toString() {
        return JSON.stringify(this.text)
      }
      coordsIn(rr, Wr) {
        let or = this.dom.nodeValue.length;
        rr > or && (rr = or);
        let mr = rr,
          xr = rr,
          Vr = 0;
        0 == rr && Wr < 0 || rr == or && Wr >= 0 ? Qr.chrome || Qr.gecko || (rr ? (mr--, Vr = 1) : xr < or && (xr++, Vr = -1)) : Wr < 0 ? mr-- : xr < or && xr++;
        let Zr = mW(this.dom, mr, xr).getClientRects();
        if (!Zr.length) return null;
        let dr = Zr[(Vr ? Vr < 0 : Wr >= 0) ? 0 : Zr.length - 1];
        return Qr.safari && !Vr && 0 == dr.width && (dr = Array.prototype.find.call(Zr, (rr => rr.width)) || dr), Vr ? sr(dr, Vr < 0) : dr || null
      }
      static of (rr, Wr) {
        let or = new Lo(Wr || document.createTextNode(rr), rr);
        return Wr || (or.flags |= 2), or
      }
    }
    class Qo extends Eo {
      constructor(rr, Wr, or, mr) {
        super(rr, Wr, mr), this.widget = or
      }
      isWidget() {
        return !0
      }
      get isHidden() {
        return this.widget.isHidden
      }
      covers(rr) {
        return !(48 & this.flags) && (this.flags & (rr < 0 ? 64 : 128)) > 0
      }
      coordsIn(rr, Wr) {
        return this.coordsInWidget(rr, Wr, !1)
      }
      coordsInWidget(rr, Wr, or) {
        let mr = this.widget.coordsAt(this.dom, rr, Wr);
        if (mr) return mr;
        if (or) return sr(this.dom.getBoundingClientRect(), this.length ? 0 == rr : Wr <= 0);
        {
          let Wr = this.dom.getClientRects(),
            or = null;
          if (!Wr.length) return null;
          let mr = !!(16 & this.flags) || !(32 & this.flags) && rr > 0;
          for (let xr = mr ? Wr.length - 1 : 0; or = Wr[xr], !(rr > 0 ? 0 == xr : xr == Wr.length - 1 || or.top < or.bottom); xr += mr ? -1 : 1);
          return sr(or, !mr)
        }
      }
      get overrideDOMText() {
        if (!this.length) return mr.M.empty;
        let {
          root: rr
        } = this;
        if (!rr) return mr.M.empty;
        let Wr = this.posAtStart;
        return rr.view.state.doc.slice(Wr, Wr + this.length)
      }
      destroy() {
        super.destroy(), this.widget.destroy(this.dom)
      }
      static of (rr, Wr, or, mr, xr) {
        return xr || (xr = rr.toDOM(Wr), rr.editable || (xr.contentEditable = "false")), new Qo(xr, or, rr, mr)
      }
    }
    class Fo extends Eo {
      constructor(rr) {
        let Wr = document.createElement("img");
        Wr.className = "cm-widgetBuffer", Wr.setAttribute("aria-hidden", "true"), super(Wr, 0, rr)
      }
      get isHidden() {
        return !0
      }
      get overrideDOMText() {
        return mr.M.empty
      }
      coordsIn(rr) {
        return this.dom.getBoundingClientRect()
      }
    }
    class ao {
      constructor(rr) {
        this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = rr
      }
      advance(rr, Wr, or) {
        let {
          tile: mr,
          index: xr,
          beforeBreak: Vr,
          parents: Zr
        } = this;
        for (; rr || Wr > 0;)
          if (mr.isComposite())
            if (Vr) {
              if (!rr) break;
              or && or.break(), rr--, Vr = !1
            } else if (xr == mr.children.length) {
          if (!rr && !Zr.length) break;
          or && or.leave(mr), Vr = !!mr.breakAfter, ({
            tile: mr,
            index: xr
          } = Zr.pop()), xr++
        } else {
          let dr = mr.children[xr],
            Rr = dr.breakAfter;
          !(Wr > 0 ? dr.length <= rr : dr.length < rr) || or && !1 === or.skip(dr, 0, dr.length) && dr.isComposite ? (Zr.push({
            tile: mr,
            index: xr
          }), mr = dr, xr = 0, or && dr.isComposite() && or.enter(dr)) : (Vr = !!Rr, xr++, rr -= dr.length)
        } else if (xr == mr.length) Vr = !!mr.breakAfter, ({
          tile: mr,
          index: xr
        } = Zr.pop()), xr++;
        else {
          if (!rr) break;
          {
            let Wr = Math.min(rr, mr.length - xr);
            or && or.skip(mr, xr, xr + Wr), rr -= Wr, xr += Wr
          }
        }
        return this.tile = mr, this.index = xr, this.beforeBreak = Vr, this
      }
      get root() {
        return this.parents.length ? this.parents[0].tile : this.tile
      }
    }
    class Co {
      constructor(rr, Wr, or, mr) {
        this.from = rr, this.to = Wr, this.wrapper = or, this.rank = mr
      }
    }
    class Ao {
      constructor(rr, Wr, or) {
        this.cache = rr, this.root = Wr, this.blockWrappers = or, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0
      }
      addText(rr, Wr, or, mr) {
        var xr;
        this.flushBuffer();
        let Vr = this.ensureMarks(Wr, or),
          Zr = Vr.lastChild;
        if (Zr && Zr.isText() && !(8 & Zr.flags) && Zr.length + rr.length < 512) {
          this.cache.reused.set(Zr, 2), (Vr.children[Vr.children.length - 1] = new Lo(Zr.dom, Zr.text + rr)).parent = Vr
        } else Vr.append(mr || Lo.of(rr, null === (xr = this.cache.find(Lo)) || void 0 === xr ? void 0 : xr.dom));
        this.pos += rr.length, this.afterWidget = null
      }
      addComposition(rr, Wr) {
        let or = this.curLine;
        or.dom != Wr.line.dom && (or.setDOM(this.cache.reused.has(Wr.line) ? bo(Wr.line.dom) : Wr.line.dom), this.cache.reused.set(Wr.line, 2));
        let mr = or;
        for (let Zr = Wr.marks.length - 1; Zr >= 0; Zr--) {
          let rr = Wr.marks[Zr],
            or = mr.lastChild;
          if (or instanceof Ko && or.mark.eq(rr.mark)) or.dom != rr.dom && or.setDOM(bo(rr.dom)), mr = or;
          else {
            if (this.cache.reused.get(rr)) {
              let Wr = Eo.get(rr.dom);
              Wr && Wr.setDOM(bo(rr.dom))
            }
            let Wr = Ko.of(rr.mark, rr.dom);
            mr.append(Wr), mr = Wr
          }
          this.cache.reused.set(rr, 2)
        }
        let xr = Eo.get(rr.text);
        xr && this.cache.reused.set(xr, 2);
        let Vr = new Lo(rr.text, rr.text.nodeValue);
        Vr.flags |= 8, mr.append(Vr)
      }
      addInlineWidget(rr, Wr, or) {
        let mr = this.afterWidget && 48 & rr.flags && (48 & this.afterWidget.flags) == (48 & rr.flags);
        mr || this.flushBuffer();
        let xr = this.ensureMarks(Wr, or);
        mr || 16 & rr.flags || xr.append(this.getBuffer(1)), xr.append(rr), this.pos += rr.length, this.afterWidget = rr
      }
      addMark(rr, Wr, or) {
        this.flushBuffer(), this.ensureMarks(Wr, or).append(rr), this.pos += rr.length, this.afterWidget = null
      }
      addBlockWidget(rr) {
        this.getBlockPos().append(rr), this.pos += rr.length, this.lastBlock = rr, this.endLine()
      }
      continueWidget(rr) {
        (this.afterWidget || this.lastBlock).length += rr, this.pos += rr
      }
      addLineStart(rr, Wr) {
        var or;
        rr || (rr = co);
        let mr = Do.start(rr, Wr || (null === (or = this.cache.find(Do)) || void 0 === or ? void 0 : or.dom), !!Wr);
        this.getBlockPos().append(this.lastBlock = this.curLine = mr)
      }
      addLine(rr) {
        this.getBlockPos().append(rr), this.pos += rr.length, this.lastBlock = rr, this.endLine()
      }
      addBreak() {
        this.lastBlock.flags |= 1, this.endLine(), this.pos++
      }
      addLineStartIfNotCovered(rr) {
        this.blockPosCovered() || this.addLineStart(rr)
      }
      ensureLine(rr) {
        this.curLine || this.addLineStart(rr)
      }
      ensureMarks(rr, Wr) {
        var or;
        let mr = this.curLine;
        for (let xr = rr.length - 1; xr >= 0; xr--) {
          let Vr, Zr = rr[xr];
          if (Wr > 0 && (Vr = mr.lastChild) && Vr instanceof Ko && Vr.mark.eq(Zr)) mr = Vr, Wr--;
          else {
            let rr = Ko.of(Zr, null === (or = this.cache.find(Ko, (rr => rr.mark.eq(Zr)))) || void 0 === or ? void 0 : or.dom);
            mr.append(rr), mr = rr, Wr = 0
          }
        }
        return mr
      }
      endLine() {
        if (this.curLine) {
          this.flushBuffer();
          let rr = this.curLine.lastChild;
          rr && ho(this.curLine, !1) && ("BR" == rr.dom.nodeName || !rr.isWidget() || Qr.ios && ho(this.curLine, !0)) || this.curLine.append(this.cache.findWidget(to, 0, 32) || new Qo(to.toDOM(), 0, to, 32)), this.curLine = this.afterWidget = null
        }
      }
      updateBlockWrappers() {
        this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0);
        for (let rr = this.wrappers.length - 1; rr >= 0; rr--) this.wrappers[rr].to < this.pos && this.wrappers.splice(rr, 1);
        for (let rr = this.blockWrappers; rr.value && rr.from <= this.pos; rr.next())
          if (rr.to >= this.pos) {
            let Wr = new Co(rr.from, rr.to, rr.value, rr.rank),
              or = this.wrappers.length;
            for (; or > 0 && (this.wrappers[or - 1].rank - Wr.rank || this.wrappers[or - 1].to - Wr.to) < 0;) or--;
            this.wrappers.splice(or, 0, Wr)
          } this.wrapperPos = this.pos
      }
      getBlockPos() {
        var rr;
        this.updateBlockWrappers();
        let Wr = this.root;
        for (let or of this.wrappers) {
          let mr = Wr.lastChild;
          if (or.from < this.pos && mr instanceof zo && mr.wrapper.eq(or.wrapper)) Wr = mr;
          else {
            let mr = zo.of(or.wrapper, null === (rr = this.cache.find(zo, (rr => rr.wrapper.eq(or.wrapper)))) || void 0 === rr ? void 0 : rr.dom);
            Wr.append(mr), Wr = mr
          }
        }
        return Wr
      }
      blockPosCovered() {
        let rr = this.lastBlock;
        return null != rr && !rr.breakAfter && (!rr.isWidget() || (160 & rr.flags) > 0)
      }
      getBuffer(rr) {
        let Wr = 2 | (rr < 0 ? 16 : 32),
          or = this.cache.find(Fo, void 0, 1);
        return or && (or.flags = Wr), or || new Fo(Wr)
      }
      flushBuffer() {
        !this.afterWidget || 32 & this.afterWidget.flags || (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null)
      }
    }
    class fo {
      constructor(rr) {
        this.skipCount = 0, this.text = "", this.textOff = 0, this.cursor = rr.iter()
      }
      skip(rr) {
        this.textOff + rr <= this.text.length ? this.textOff += rr : (this.skipCount += rr - (this.text.length - this.textOff), this.text = "", this.textOff = 0)
      }
      next(rr) {
        if (this.textOff == this.text.length) {
          let {
            value: Wr,
            lineBreak: or,
            done: mr
          } = this.cursor.next(this.skipCount);
          if (this.skipCount = 0, mr) throw new Error("Ran out of text content when drawing inline views");
          this.text = Wr;
          let xr = this.textOff = Math.min(rr, Wr.length);
          return or ? null : Wr.slice(0, xr)
        }
        let Wr = Math.min(this.text.length, this.textOff + rr),
          or = this.text.slice(this.textOff, Wr);
        return this.textOff = Wr, or
      }
    }
    const wo = [Qo, Do, Lo, Ko, Fo, zo, Uo];
    for (let cZ = 0; cZ < wo.length; cZ++) wo[cZ].bucket = cZ;
    class Oo {
      constructor(rr) {
        this.view = rr, this.buckets = wo.map((() => [])), this.index = wo.map((() => 0)), this.reused = new Map
      }
      add(rr) {
        let Wr = rr.constructor.bucket,
          or = this.buckets[Wr];
        or.length < 6 ? or.push(rr) : or[this.index[Wr] = (this.index[Wr] + 1) % 6] = rr
      }
      find(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
          mr = rr.bucket,
          xr = this.buckets[mr],
          Vr = this.index[mr];
        for (let Zr = xr.length - 1; Zr >= 0; Zr--) {
          let rr = (Zr + Vr) % xr.length,
            dr = xr[rr];
          if ((!Wr || Wr(dr)) && !this.reused.has(dr)) return xr.splice(rr, 1), rr < Vr && this.index[mr]--, this.reused.set(dr, or), dr
        }
        return null
      }
      findWidget(rr, Wr, or) {
        let mr = this.buckets[0];
        if (mr.length)
          for (let xr = 0, Vr = 0;; xr++) {
            if (xr == mr.length) {
              if (Vr) return null;
              Vr = 1, xr = 0
            }
            let Zr = mr[xr];
            if (!this.reused.has(Zr) && (0 == Vr ? Zr.widget.compare(rr) : Zr.widget.constructor == rr.constructor && rr.updateDOM(Zr.dom, this.view, Zr.widget))) return mr.splice(xr, 1), xr < this.index[0] && this.index[0]--, Zr.widget == rr && Zr.length == Wr && (497 & Zr.flags) == or ? (this.reused.set(Zr, 1), Zr) : (this.reused.set(Zr, 2), new Qo(Zr.dom, Wr, rr, -498 & Zr.flags | or))
          }
      }
      reuse(rr) {
        return this.reused.set(rr, 1), rr
      }
      maybeReuse(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        if (!this.reused.has(rr)) return this.reused.set(rr, Wr), rr.dom
      }
      clear() {
        for (let rr = 0; rr < this.buckets.length; rr++) this.buckets[rr].length = this.index[rr] = 0
      }
    }
    class ko {
      constructor(rr, Wr, or, xr, Vr) {
        this.view = rr, this.nm = xr, this.disallowBlockEffectsFor = Vr, this.openWidget = !1, this.openMarks = 0, this.cache = new Oo(rr), this.text = new fo(rr.state.doc), this.builder = new Ao(this.cache, new Uo(rr, rr.contentDOM), mr.E.iter(or)), this.cache.reused.set(Wr, 2), this.old = new ao(Wr), this.reuseWalker = {
          skip: (rr, Wr, or) => {
            if (this.cache.add(rr), rr.isComposite()) return !1
          },
          enter: rr => this.cache.add(rr),
          leave: () => {},
          break: () => {}
        }
      }
      run(rr, Wr) {
        let or = Wr && this.getCompositionContext(Wr.text);
        for (let mr = 0, xr = 0, Vr = 0;;) {
          let Zr = Vr < rr.length ? rr[Vr++] : null,
            dr = Zr ? Zr.fromA : this.old.root.length;
          if (dr > mr) {
            let rr = dr - mr;
            this.preserve(rr, !Vr, !Zr), mr = dr, xr += rr
          }
          if (!Zr) break;
          Wr && Zr.fromA <= Wr.range.fromA && Zr.toA >= Wr.range.toA ? (this.forward(Zr.fromA, Wr.range.fromA, Wr.range.fromA < Wr.range.toA ? 1 : -1), this.emit(xr, Wr.range.fromB), this.cache.clear(), this.builder.addComposition(Wr, or), this.text.skip(Wr.range.toB - Wr.range.fromB), this.forward(Wr.range.fromA, Zr.toA), this.emit(Wr.range.toB, Zr.toB)) : (this.forward(Zr.fromA, Zr.toA), this.emit(xr, Zr.toB)), xr = Zr.toB, mr = Zr.toA
        }
        return this.builder.curLine && this.builder.endLine(), this.builder.root
      }
      preserve(rr, Wr, or) {
        let mr = function(rr) {
            let Wr = [];
            for (let or = rr.parents.length; or > 1; or--) {
              let mr = or == rr.parents.length ? rr.tile : rr.parents[or].tile;
              mr instanceof Ko && Wr.push(mr.mark)
            }
            return Wr
          }(this.old),
          xr = this.openMarks;
        this.old.advance(rr, or ? 1 : -1, {
          skip: (rr, Wr, or) => {
            if (rr.isWidget())
              if (this.openWidget) this.builder.continueWidget(or - Wr);
              else {
                let Vr = or > 0 || Wr < rr.length ? Qo.of(rr.widget, this.view, or - Wr, 496 & rr.flags, this.cache.maybeReuse(rr)) : this.cache.reuse(rr);
                256 & Vr.flags ? (Vr.flags &= -2, this.builder.addBlockWidget(Vr)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(Vr, mr, xr), xr = mr.length)
              }
            else if (rr.isText()) this.builder.ensureLine(null), Wr || or != rr.length || this.cache.reused.has(rr) ? (this.cache.add(rr), this.builder.addText(rr.text.slice(Wr, or), mr, xr)) : this.builder.addText(rr.text, mr, xr, this.cache.reuse(rr)), xr = mr.length;
            else if (rr.isLine()) rr.flags &= -2, this.cache.reused.set(rr, 1), this.builder.addLine(rr);
            else if (rr instanceof Fo) this.cache.add(rr);
            else {
              if (!(rr instanceof Ko)) return !1;
              this.builder.ensureLine(null), this.builder.addMark(rr, mr, xr), this.cache.reused.set(rr, 1), xr = mr.length
            }
            this.openWidget = !1
          },
          enter: rr => {
            rr.isLine() ? this.builder.addLineStart(rr.attrs, this.cache.maybeReuse(rr)) : (this.cache.add(rr), rr instanceof Ko && mr.unshift(rr.mark)), this.openWidget = !1
          },
          leave: rr => {
            rr.isLine() ? mr.length && (mr.length = xr = 0) : rr instanceof Ko && (mr.shift(), xr = Math.min(xr, mr.length))
          },
          break: () => {
            this.builder.addBreak(), this.openWidget = !1
          }
        }), this.text.skip(rr)
      }
      emit(rr, Wr) {
        let or = null,
          xr = this.builder,
          Vr = 0,
          Zr = mr.E.spans(this.nm, rr, Wr, {
            point: (rr, Wr, mr, Zr, dr, Rr) => {
              if (mr instanceof br) {
                if (this.disallowBlockEffectsFor[Rr]) {
                  if (mr.block) throw new RangeError("Block decorations may not be specified via plugins");
                  if (Wr > this.view.state.doc.lineAt(rr).to) throw new RangeError("Decorations that replace line breaks may not be specified via plugins")
                }
                if (Vr = Zr.length, dr > Zr.length) xr.continueWidget(Wr - rr);
                else {
                  let Vr = mr.widget || (mr.block ? Go.block : Go.inline),
                    Rr = function(rr) {
                      let Wr = rr.isReplace ? (rr.startSide < 0 ? 64 : 0) | (rr.endSide > 0 ? 128 : 0) : rr.startSide > 0 ? 32 : 16;
                      rr.block && (Wr |= 256);
                      return Wr
                    }(mr),
                    gr = this.cache.findWidget(Vr, Wr - rr, Rr) || Qo.of(Vr, this.view, Wr - rr, Rr);
                  mr.block ? (mr.startSide > 0 && xr.addLineStartIfNotCovered(or), xr.addBlockWidget(gr)) : (xr.ensureLine(or), xr.addInlineWidget(gr, Zr, dr))
                }
                or = null
              } else or = function(rr, Wr) {
                let or = Wr.spec.attributes,
                  mr = Wr.spec.class;
                if (!or && !mr) return rr;
                rr || (rr = {
                  class: "cm-line"
                });
                or && Fr(or, rr);
                mr && (rr.class += " " + mr);
                return rr
              }(or, mr);
              Wr > rr && this.text.skip(Wr - rr)
            },
            span: (rr, Wr, mr, Vr) => {
              for (let Zr = rr; Zr < Wr;) {
                let dr = this.text.next(Math.min(512, Wr - Zr));
                null == dr ? (xr.addLineStartIfNotCovered(or), xr.addBreak(), Zr++) : (xr.ensureLine(or), xr.addText(dr, mr, Zr == rr ? Vr : mr.length), Zr += dr.length), or = null
              }
            }
          });
        xr.addLineStartIfNotCovered(or), this.openWidget = Zr > Vr, this.openMarks = Zr
      }
      forward(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        Wr - rr <= 10 ? this.old.advance(Wr - rr, or, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(Wr - rr - 10, -1), this.old.advance(5, or, this.reuseWalker))
      }
      getCompositionContext(rr) {
        let Wr = [],
          or = null;
        for (let mr = rr.parentNode;; mr = mr.parentNode) {
          let rr = Eo.get(mr);
          if (mr == this.view.contentDOM) break;
          rr instanceof Ko ? Wr.push(rr) : (null === rr || void 0 === rr ? void 0 : rr.isLine()) ? or = rr : rr instanceof zo || ("DIV" != mr.nodeName || or || mr == this.view.contentDOM ? or || Wr.push(Ko.of(new hr({
            tagName: mr.nodeName.toLowerCase(),
            attributes: fr(mr)
          }), mr)) : or = new Do(mr, co))
        }
        return {
          line: or,
          marks: Wr
        }
      }
    }

    function ho(rr, Wr) {
      let or = rr => {
        for (let mr of rr.children)
          if ((Wr ? mr.isText() : mr.length) || or(mr)) return !0;
        return !1
      };
      return or(rr)
    }
    const co = {
      class: "cm-line"
    };

    function bo(rr) {
      let Wr = Eo.get(rr);
      return Wr && Wr.setDOM(rr.cloneNode()), rr
    }
    class Go extends wr {
      constructor(rr) {
        super(), this.tag = rr
      }
      eq(rr) {
        return rr.tag == this.tag
      }
      toDOM() {
        return document.createElement(this.tag)
      }
      updateDOM(rr) {
        return rr.nodeName.toLowerCase() == this.tag
      }
      get isHidden() {
        return !0
      }
    }
    Go.inline = new Go("span"), Go.block = new Go("div");
    const to = new class extends wr {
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
    class eo {
      constructor(rr) {
        this.view = rr, this.nm = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = kr.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidthTo = 0, this.impreciseAnchor = null, this.impreciseHead = null, this.forceSelection = !1, this.lastUpdate = Date.now(), this.updateDeco(), this.tile = new Uo(rr, rr.contentDOM), this.updateInner([new Xo(0, 0, 0, rr.state.doc.length)], null)
      }
      update(rr) {
        var Wr;
        let or = rr.changedRanges;
        this.minWidth > 0 && or.length && (or.every((rr => {
          let {
            fromA: Wr,
            toA: or
          } = rr;
          return or < this.minWidthFrom || Wr > this.minWidthTo
        })) ? (this.minWidthFrom = rr.changes.mapPos(this.minWidthFrom, 1), this.minWidthTo = rr.changes.mapPos(this.minWidthTo, 1)) : this.minWidth = this.minWidthFrom = this.minWidthTo = 0), this.updateEditContextFormatting(rr);
        let xr = -1;
        this.view.inputState.composing >= 0 && !this.view.observer.editContext && ((null === (Wr = this.domChanged) || void 0 === Wr ? void 0 : Wr.newSel) ? xr = this.domChanged.newSel.head : function(rr, Wr) {
          let or = !1;
          Wr && rr.iterChangedRanges(((rr, mr) => {
            rr < Wr.to && mr > Wr.from && (or = !0)
          }));
          return or
        }(rr.changes, this.hasComposition) || rr.selectionSet || (xr = rr.state.selection.main.head));
        let Vr = xr > -1 ? function(rr, Wr, or) {
          let mr = vo(rr, or);
          if (!mr) return null;
          let {
            node: xr,
            from: Vr,
            to: Zr
          } = mr, dr = xr.nodeValue;
          if (/[\n\r]/.test(dr)) return null;
          if (rr.state.doc.sliceString(mr.from, mr.to) != dr) return null;
          let Rr = Wr.invertedDesc;
          return {
            range: new Xo(Rr.mapPos(Vr), Rr.mapPos(Zr), Vr, Zr),
            text: xr
          }
        }(this.view, rr.changes, xr) : null;
        if (this.domChanged = null, this.hasComposition) {
          let {
            from: Wr,
            to: mr
          } = this.hasComposition;
          or = new Xo(Wr, mr, rr.changes.mapPos(Wr, -1), rr.changes.mapPos(mr, 1)).addToSet(or.slice())
        }
        this.hasComposition = Vr ? {
          from: Vr.range.fromB,
          to: Vr.range.toB
        } : null, (Qr.ie || Qr.chrome) && !Vr && rr && rr.state.doc.lines != rr.startState.doc.lines && (this.forceSelection = !0);
        let Zr = this.nm,
          dr = this.blockWrappers;
        this.updateDeco();
        let Rr = function(rr, Wr, or) {
          let xr = new Mo;
          return mr.E.compare(rr, Wr, or, xr), xr.changes
        }(Zr, this.nm, rr.changes);
        Rr.length && (or = Xo.extendWithRanges(or, Rr));
        let gr = function(rr, Wr, or) {
          let xr = new Jo;
          return mr.E.compare(rr, Wr, or, xr), xr.changes
        }(dr, this.blockWrappers, rr.changes);
        return gr.length && (or = Xo.extendWithRanges(or, gr)), Vr && !or.some((rr => rr.fromA <= Vr.range.fromA && rr.toA >= Vr.range.toA)) && (or = Vr.range.addToSet(or.slice())), !(2 & this.tile.flags && 0 == or.length) && (this.updateInner(or, Vr), rr.transactions.length && (this.lastUpdate = Date.now()), !0)
      }
      updateInner(rr, Wr) {
        this.view.viewState.mustMeasureContent = !0;
        let {
          observer: or
        } = this.view;
        or.ignore((() => {
          if (Wr || rr.length) {
            let or = this.tile,
              mr = new ko(this.view, or, this.blockWrappers, this.nm, this.dynamicDecorationMap);
            Wr && Eo.get(Wr.text) && mr.cache.reused.set(Eo.get(Wr.text), 2), this.tile = mr.run(rr, Wr), Io(or, mr.cache.reused)
          }
          this.tile.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + "px", this.tile.dom.style.flexBasis = this.minWidth ? this.minWidth + "px" : "";
          let mr = Qr.chrome || Qr.ios ? {
            node: or.selectionRange.focusNode,
            written: !1
          } : void 0;
          this.tile.sync(mr), !mr || !mr.written && or.selectionRange.focusNode == mr.node && this.tile.dom.contains(mr.node) || (this.forceSelection = !0), this.tile.dom.style.height = ""
        }));
        let mr = [];
        if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length)
          for (let xr of this.tile.children) xr.isWidget() && xr.widget instanceof qo && mr.push(xr.dom);
        or.updateGaps(mr)
      }
      updateEditContextFormatting(rr) {
        this.editContextFormatting = this.editContextFormatting.map(rr.changes);
        for (let Wr of rr.transactions)
          for (let rr of Wr.effects) rr.is(HW) && (this.editContextFormatting = rr.value)
      }
      updateSelection() {
        let rr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this.view.observer.selectionRange.focusNode || this.view.observer.readSelectionRange();
        let {
          dom: Wr
        } = this.tile, or = this.view.root.activeElement, mr = or == Wr, xr = !mr && !(this.view.state.facet(TW) || Wr.tabIndex > -1) && Mr(Wr, this.view.observer.selectionRange) && !(or && Wr.contains(or));
        if (!(mr || rr || xr)) return;
        let Vr = this.forceSelection;
        this.forceSelection = !1;
        let Zr, dr, Rr = this.view.state.selection.main;
        if (Rr.empty ? dr = Zr = this.inlineDOMNearPos(Rr.anchor, Rr.assoc || 1) : (dr = this.inlineDOMNearPos(Rr.head, Rr.head == Rr.from ? 1 : -1), Zr = this.inlineDOMNearPos(Rr.anchor, Rr.anchor == Rr.from ? 1 : -1)), Qr.gecko && Rr.empty && !this.hasComposition && (1 == (gr = Zr).node.nodeType && gr.node.firstChild && (0 == gr.offset || "false" == gr.node.childNodes[gr.offset - 1].contentEditable) && (gr.offset == gr.node.childNodes.length || "false" == gr.node.childNodes[gr.offset].contentEditable))) {
          let rr = document.createTextNode("");
          this.view.observer.ignore((() => Zr.node.insertBefore(rr, Zr.node.childNodes[Zr.offset] || null))), Zr = dr = new RW(rr, 0), Vr = !0
        }
        var gr;
        let Xr = this.view.observer.selectionRange;
        !Vr && Xr.focusNode && (qr(Zr.node, Zr.offset, Xr.anchorNode, Xr.anchorOffset) && qr(dr.node, dr.offset, Xr.focusNode, Xr.focusOffset) || this.suppressWidgetCursorChange(Xr, Rr)) || (this.view.observer.ignore((() => {
          Qr.android && Qr.chrome && Wr.contains(Xr.focusNode) && function(rr, Wr) {
            for (let or = rr; or && or != Wr; or = or.assignedSlot || or.parentNode)
              if (1 == or.nodeType && "false" == or.contentEditable) return !0;
            return !1
          }(Xr.focusNode, Wr) && (Wr.blur(), Wr.focus({
            preventScroll: !0
          }));
          let rr = Ir(this.view.root);
          if (rr)
            if (Rr.empty) {
              if (Qr.gecko) {
                let rr = (mr = Zr.node, Vr = Zr.offset, 1 != mr.nodeType ? 0 : (Vr && "false" == mr.childNodes[Vr - 1].contentEditable ? 1 : 0) | (Vr < mr.childNodes.length && "false" == mr.childNodes[Vr].contentEditable ? 2 : 0));
                if (rr && 3 != rr) {
                  let Wr = (1 == rr ? ZW : dW)(Zr.node, Zr.offset);
                  Wr && (Zr = new RW(Wr.node, Wr.offset))
                }
              }
              rr.collapse(Zr.node, Zr.offset), null != Rr.bidiLevel && void 0 !== rr.caretBidiLevel && (rr.caretBidiLevel = Rr.bidiLevel)
            } else if (rr.extend) {
            rr.collapse(Zr.node, Zr.offset);
            try {
              rr.extend(dr.node, dr.offset)
            } catch (gr) {}
          } else {
            let Wr = document.createRange();
            Rr.anchor > Rr.head && ([Zr, dr] = [dr, Zr]), Wr.setEnd(dr.node, dr.offset), Wr.setStart(Zr.node, Zr.offset), rr.removeAllRanges(), rr.addRange(Wr)
          } else;
          var mr, Vr;
          xr && this.view.root.activeElement == Wr && (Wr.blur(), or && or.focus())
        })), this.view.observer.setSelectionRange(Zr, dr)), this.impreciseAnchor = Zr.precise ? null : new RW(Xr.anchorNode, Xr.anchorOffset), this.impreciseHead = dr.precise ? null : new RW(Xr.focusNode, Xr.focusOffset)
      }
      suppressWidgetCursorChange(rr, Wr) {
        return this.hasComposition && Wr.empty && qr(rr.focusNode, rr.focusOffset, rr.anchorNode, rr.anchorOffset) && this.posFromDOM(rr.focusNode, rr.focusOffset) == Wr.head
      }
      enforceCursorAssoc() {
        if (this.hasComposition) return;
        let {
          view: rr
        } = this, Wr = rr.state.selection.main, or = Ir(rr.root), {
          anchorNode: mr,
          anchorOffset: xr
        } = rr.observer.selectionRange;
        if (!or || !Wr.empty || !Wr.assoc || !or.modify) return;
        let Vr = this.lineAt(Wr.head, Wr.assoc);
        if (!Vr) return;
        let Zr = Vr.posAtStart;
        if (Wr.head == Zr || Wr.head == Zr + Vr.length) return;
        let dr = this.coordsAt(Wr.head, -1),
          Rr = this.coordsAt(Wr.head, 1);
        if (!dr || !Rr || dr.bottom > Rr.top) return;
        let gr = this.domAtPos(Wr.head + Wr.assoc, Wr.assoc);
        or.collapse(gr.node, gr.offset), or.modify("move", Wr.assoc < 0 ? "forward" : "backward", "lineboundary"), rr.observer.readSelectionRange();
        let Xr = rr.observer.selectionRange;
        rr.docView.posFromDOM(Xr.anchorNode, Xr.anchorOffset) != Wr.from && or.collapse(mr, xr)
      }
      posFromDOM(rr, Wr) {
        let or = this.tile.nearest(rr);
        if (!or) return 2 & this.tile.dom.compareDocumentPosition(rr) ? 0 : this.view.state.doc.length;
        let mr = or.posAtStart;
        if (!or.isComposite()) return or.isText() ? rr == or.dom ? mr + Wr : mr + (Wr ? or.length : 0) : mr;
        {
          let xr;
          if (rr == or.dom) xr = or.dom.childNodes[Wr];
          else {
            let mr = 0 == Yr(rr) ? 0 : 0 == Wr ? -1 : 1;
            for (;;) {
              let Wr = rr.parentNode;
              if (Wr == or.dom) break;
              0 == mr && Wr.firstChild != Wr.lastChild && (mr = rr == Wr.firstChild ? -1 : 1), rr = Wr
            }
            xr = mr < 0 ? rr : rr.nextSibling
          }
          if (xr == or.dom.firstChild) return mr;
          for (; xr && !Eo.get(xr);) xr = xr.nextSibling;
          if (!xr) return mr + or.length;
          for (let rr = 0, Wr = mr;; rr++) {
            let mr = or.children[rr];
            if (mr.dom == xr) return Wr;
            Wr += mr.length + mr.breakAfter
          }
        }
      }
      domAtPos(rr, Wr) {
        let {
          tile: or,
          offset: mr
        } = this.tile.resolveBlock(rr, Wr);
        return or.isWidget() ? or.domPosFor(rr, Wr) : or.domIn(mr, Wr)
      }
      inlineDOMNearPos(rr, Wr) {
        let or, mr, xr = -1,
          Vr = !1,
          Zr = -1,
          dr = !1;
        return this.tile.blockTiles(((Wr, Rr) => {
          if (Wr.isWidget()) {
            if (32 & Wr.flags && Rr >= rr) return !0;
            16 & Wr.flags && (Vr = !0)
          } else {
            let gr = Rr + Wr.length;
            if (Rr <= rr && (or = Wr, xr = rr - Rr, Vr = gr < rr), gr >= rr && !mr && (mr = Wr, Zr = rr - Rr, dr = Rr > rr), Rr > rr && mr) return !0
          }
        })), or || mr ? (Vr && mr ? or = null : dr && or && (mr = null), or && Wr < 0 || !mr ? or.domIn(xr, Wr) : mr.domIn(Zr, Wr)) : this.domAtPos(rr, Wr)
      }
      coordsAt(rr, Wr) {
        let {
          tile: or,
          offset: mr
        } = this.tile.resolveBlock(rr, Wr);
        return or.isWidget() ? or.widget instanceof qo ? null : or.coordsInWidget(mr, Wr, !0) : or.coordsIn(mr, Wr)
      }
      lineAt(rr, Wr) {
        let {
          tile: or
        } = this.tile.resolveBlock(rr, Wr);
        return or.isLine() ? or : null
      }
      coordsForChar(rr) {
        let {
          tile: Wr,
          offset: or
        } = this.tile.resolveBlock(rr, 1);
        if (!Wr.isLine()) return null;
        return function rr(Wr, or) {
          if (Wr.isComposite())
            for (let mr of Wr.children) {
              if (mr.length >= or) {
                let Wr = rr(mr, or);
                if (Wr) return Wr
              }
              if ((or -= mr.length) < 0) break
            } else if (Wr.isText() && or < Wr.length) {
              let rr = (0, mr._)(Wr.text, or);
              if (rr == or) return null;
              let xr = mW(Wr.dom, or, rr).getClientRects();
              for (let Wr = 0; Wr < xr.length; Wr++) {
                let rr = xr[Wr];
                if (Wr == xr.length - 1 || rr.top < rr.bottom && rr.left < rr.right) return rr
              }
            } return null
        }(Wr, or)
      }
      measureVisibleLineHeights(rr) {
        let Wr = [],
          {
            from: or,
            to: mr
          } = rr,
          xr = this.view.contentDOM.clientWidth,
          Vr = xr > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1,
          Zr = -1,
          dr = this.view.textDirection == gW.LTR,
          Rr = 0,
          gr = (rr, Xr, nr) => {
            for (let Sr = 0; Sr < rr.children.length && !(Xr > mr); Sr++) {
              let mr = rr.children[Sr],
                Er = Xr + mr.length,
                Br = mr.dom.getBoundingClientRect(),
                {
                  height: Nr
                } = Br;
              if (nr && !Sr && (Rr += Br.top - nr.top), mr instanceof zo) Er > or && gr(mr, Xr, Br);
              else if (Xr >= or && (Rr > 0 && Wr.push(-Rr), Wr.push(Nr + Rr), Rr = 0, Vr)) {
                let rr = mr.dom.lastChild,
                  Wr = rr ? Jr(rr) : [];
                if (Wr.length) {
                  let rr = Wr[Wr.length - 1],
                    or = dr ? rr.right - Br.left : Br.right - rr.left;
                  or > Zr && (Zr = or, this.minWidth = xr, this.minWidthFrom = Xr, this.minWidthTo = Er)
                }
              }
              nr && Sr == rr.children.length - 1 && (Rr += nr.bottom - Br.bottom), Xr = Er + mr.breakAfter
            }
          };
        return gr(this.tile, 0, null), Wr
      }
      textDirectionAt(rr) {
        let {
          tile: Wr
        } = this.tile.resolveBlock(rr, 1);
        return "rtl" == getComputedStyle(Wr.dom).direction ? gW.RTL : gW.LTR
      }
      measureTextSize() {
        let rr = this.tile.blockTiles((rr => {
          if (rr.isLine() && rr.children.length && rr.length <= 20) {
            let Wr, or = 0;
            for (let mr of rr.children) {
              if (!mr.isText() || /[^ -~]/.test(mr.text)) return;
              let rr = Jr(mr.dom);
              if (1 != rr.length) return;
              or += rr[0].width, Wr = rr[0].height
            }
            if (or) return {
              lineHeight: rr.dom.getBoundingClientRect().height,
              charWidth: or / rr.length,
              textHeight: Wr
            }
          }
        }));
        if (rr) return rr;
        let Wr, or, mr, xr = document.createElement("div");
        return xr.className = "cm-line", xr.style.width = "99999px", xr.style.position = "absolute", xr.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore((() => {
          this.tile.dom.appendChild(xr);
          let rr = Jr(xr.firstChild)[0];
          Wr = xr.getBoundingClientRect().height, or = rr && rr.width ? rr.width / 27 : 7, mr = rr && rr.height ? rr.height : Wr, xr.remove()
        })), {
          lineHeight: Wr,
          charWidth: or,
          textHeight: mr
        }
      }
      computeBlockGapDeco() {
        let rr = [],
          Wr = this.view.viewState;
        for (let or = 0, mr = 0;; mr++) {
          let xr = mr == Wr.viewports.length ? null : Wr.viewports[mr],
            Vr = xr ? xr.from - 1 : this.view.state.doc.length;
          if (Vr > or) {
            let mr = (Wr.lineBlockAt(Vr).bottom - Wr.lineBlockAt(or).top) / this.view.scaleY;
            rr.push(kr.replace({
              widget: new qo(mr),
              block: !0,
              inclusive: !0,
              isBlockGap: !0
            }).range(or, Vr))
          }
          if (!xr) break;
          or = xr.to + 1
        }
        return kr.set(rr)
      }
      updateDeco() {
        let rr = 1,
          Wr = this.view.state.facet(ro).map((Wr => (this.dynamicDecorationMap[rr++] = "function" == typeof Wr) ? Wr(this.view) : Wr)),
          or = !1,
          xr = this.view.state.facet(oo).map(((rr, Wr) => {
            let mr = "function" == typeof rr;
            return mr && (or = !0), mr ? rr(this.view) : rr
          }));
        for (xr.length && (this.dynamicDecorationMap[rr++] = or, Wr.push(mr.E.join(xr))), this.nm = [this.editContextFormatting, ...Wr, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; rr < this.nm.length;) this.dynamicDecorationMap[rr++] = !1;
        this.blockWrappers = this.view.state.facet(Wo).map((rr => "function" == typeof rr ? rr(this.view) : rr))
      }
      scrollIntoView(rr) {
        var Wr;
        if (rr.isSnapshot) {
          let Wr = this.view.viewState.lineBlockAt(rr.range.head);
          return this.view.scrollDOM.scrollTop = Wr.top - rr.yMargin, void(this.view.scrollDOM.scrollLeft = rr.xMargin)
        }
        for (let Xr of this.view.state.facet(MW)) try {
          if (Xr(this.view, rr.range, rr)) return !0
        } catch (gr) {
          uW(this.view.state, gr, "scroll handler")
        }
        let or, {
            range: mr
          } = rr,
          xr = this.coordsAt(mr.head, null !== (Wr = mr.assoc) && void 0 !== Wr ? Wr : mr.empty ? 0 : mr.head > mr.anchor ? -1 : 1);
        if (!xr) return;
        !mr.empty && (or = this.coordsAt(mr.anchor, mr.anchor > mr.head ? -1 : 1)) && (xr = {
          left: Math.min(xr.left, or.left),
          top: Math.min(xr.top, or.top),
          right: Math.max(xr.right, or.right),
          bottom: Math.max(xr.bottom, or.bottom)
        });
        let Vr = Ro(this.view),
          Zr = {
            left: xr.left - Vr.left,
            top: xr.top - Vr.top,
            right: xr.right + Vr.right,
            bottom: xr.bottom + Vr.bottom
          },
          {
            offsetWidth: dr,
            offsetHeight: Rr
          } = this.view.scrollDOM;
        if (function(rr, Wr, or, mr, xr, Vr, Zr, dr) {
            let Rr = rr.ownerDocument,
              gr = Rr.defaultView || window;
            for (let Xr = rr, nr = !1; Xr && !nr;)
              if (1 == Xr.nodeType) {
                let rr, Sr = Xr == Rr.body,
                  Er = 1,
                  Br = 1;
                if (Sr) rr = yr(gr);
                else {
                  if (/^(fixed|sticky)$/.test(getComputedStyle(Xr).position) && (nr = !0), Xr.scrollHeight <= Xr.clientHeight && Xr.scrollWidth <= Xr.clientWidth) {
                    Xr = Xr.assignedSlot || Xr.parentNode;
                    continue
                  }
                  let Wr = Xr.getBoundingClientRect();
                  ({
                    scaleX: Er,
                    scaleY: Br
                  } = ir(Xr, Wr)), rr = {
                    left: Wr.left,
                    right: Wr.left + Xr.clientWidth * Er,
                    top: Wr.top,
                    bottom: Wr.top + Xr.clientHeight * Br
                  }
                }
                let Nr = 0,
                  Ur = 0;
                if ("nearest" == xr) Wr.top < rr.top + Zr ? (Ur = Wr.top - (rr.top + Zr), or > 0 && Wr.bottom > rr.bottom + Ur && (Ur = Wr.bottom - rr.bottom + Zr)) : Wr.bottom > rr.bottom - Zr && (Ur = Wr.bottom - rr.bottom + Zr, or < 0 && Wr.top - Ur < rr.top && (Ur = Wr.top - (rr.top + Zr)));
                else {
                  let mr = Wr.bottom - Wr.top,
                    Vr = rr.bottom - rr.top;
                  Ur = ("center" == xr && mr <= Vr ? Wr.top + mr / 2 - Vr / 2 : "start" == xr || "center" == xr && or < 0 ? Wr.top - Zr : Wr.bottom - Vr + Zr) - rr.top
                }
                if ("nearest" == mr ? Wr.left < rr.left + Vr ? (Nr = Wr.left - (rr.left + Vr), or > 0 && Wr.right > rr.right + Nr && (Nr = Wr.right - rr.right + Vr)) : Wr.right > rr.right - Vr && (Nr = Wr.right - rr.right + Vr, or < 0 && Wr.left < rr.left + Nr && (Nr = Wr.left - (rr.left + Vr))) : Nr = ("center" == mr ? Wr.left + (Wr.right - Wr.left) / 2 - (rr.right - rr.left) / 2 : "start" == mr == dr ? Wr.left - Vr : Wr.right - (rr.right - rr.left) + Vr) - rr.left, Nr || Ur)
                  if (Sr) gr.scrollBy(Nr, Ur);
                  else {
                    let rr = 0,
                      or = 0;
                    if (Ur) {
                      let rr = Xr.scrollTop;
                      Xr.scrollTop += Ur / Br, or = (Xr.scrollTop - rr) * Br
                    }
                    if (Nr) {
                      let Wr = Xr.scrollLeft;
                      Xr.scrollLeft += Nr / Er, rr = (Xr.scrollLeft - Wr) * Er
                    }
                    Wr = {
                      left: Wr.left - rr,
                      top: Wr.top - or,
                      right: Wr.right - rr,
                      bottom: Wr.bottom - or
                    }, rr && Math.abs(rr - Nr) < 1 && (mr = "nearest"), or && Math.abs(or - Ur) < 1 && (xr = "nearest")
                  } if (Sr) break;
                (Wr.top < rr.top || Wr.bottom > rr.bottom || Wr.left < rr.left || Wr.right > rr.right) && (Wr = {
                  left: Math.max(Wr.left, rr.left),
                  right: Math.min(Wr.right, rr.right),
                  top: Math.max(Wr.top, rr.top),
                  bottom: Math.min(Wr.bottom, rr.bottom)
                }), Xr = Xr.assignedSlot || Xr.parentNode
              } else {
                if (11 != Xr.nodeType) break;
                Xr = Xr.host
              }
          }(this.view.scrollDOM, Zr, mr.head < mr.anchor ? -1 : 1, rr.x, rr.y, Math.max(Math.min(rr.xMargin, dr), -dr), Math.max(Math.min(rr.yMargin, Rr), -Rr), this.view.textDirection == gW.LTR), window.visualViewport && window.innerHeight - window.visualViewport.height > 1 && (xr.top > window.pageYOffset + window.visualViewport.offsetTop + window.visualViewport.height || xr.bottom < window.pageYOffset + window.visualViewport.offsetTop)) {
          let rr = this.view.docView.lineAt(mr.head, 1);
          rr && rr.dom.scrollIntoView({
            block: "nearest"
          })
        }
      }
      lineHasWidget(rr) {
        let Wr = rr => rr.isWidget() || rr.children.some(Wr);
        return Wr(this.tile.resolveBlock(rr, 1).tile)
      }
      destroy() {
        Io(this.tile)
      }
    }

    function Io(rr, Wr) {
      let or = null === Wr || void 0 === Wr ? void 0 : Wr.get(rr);
      if (1 != or) {
        null == or && rr.destroy();
        for (let or of rr.children) Io(or, Wr)
      }
    }

    function vo(rr, Wr) {
      let or = rr.observer.selectionRange;
      if (!or.focusNode) return null;
      let mr = ZW(or.focusNode, or.focusOffset),
        xr = dW(or.focusNode, or.focusOffset),
        Vr = mr || xr;
      if (xr && mr && xr.node != mr.node) {
        let Wr = Eo.get(xr.node);
        if (!Wr || Wr.isText() && Wr.text != xr.node.nodeValue) Vr = xr;
        else if (rr.docView.lastCompositionAfterCursor) {
          let rr = Eo.get(mr.node);
          !rr || rr.isText() && rr.text != mr.node.nodeValue || (Vr = xr)
        }
      }
      if (rr.docView.lastCompositionAfterCursor = Vr != mr, !Vr) return null;
      let Zr = Wr - Vr.offset;
      return {
        from: Zr,
        to: Zr + Vr.node.nodeValue.length,
        node: Vr.node
      }
    }
    let Mo = class {
      constructor() {
        this.changes = []
      }
      compareRange(rr, Wr) {
        tr(rr, Wr, this.changes)
      }
      comparePoint(rr, Wr) {
        tr(rr, Wr, this.changes)
      }
      boundChange(rr) {
        tr(rr, rr, this.changes)
      }
    };
    class Jo {
      constructor() {
        this.changes = []
      }
      compareRange(rr, Wr) {
        tr(rr, Wr, this.changes)
      }
      comparePoint() {}
      boundChange(rr) {
        tr(rr, rr, this.changes)
      }
    }
    class qo extends wr {
      constructor(rr) {
        super(), this.height = rr
      }
      toDOM() {
        let rr = document.createElement("div");
        return rr.className = "cm-gap", this.updateDOM(rr), rr
      }
      eq(rr) {
        return rr.height == this.height
      }
      updateDOM(rr) {
        return rr.style.height = this.height + "px", !0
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

    function Ho(rr, Wr, or) {
      let mr = rr.lineBlockAt(Wr);
      if (Array.isArray(mr.type)) {
        let rr;
        for (let xr of mr.type) {
          if (xr.from > Wr) break;
          if (!(xr.to < Wr)) {
            if (xr.from < Wr && xr.to > Wr) return xr;
            rr && (xr.type != Or.Text || rr.type == xr.type && !(or < 0 ? xr.from < Wr : xr.to > Wr)) || (rr = xr)
          }
        }
        return rr || mr
      }
      return mr
    }

    function uo(rr, Wr, or, mr) {
      let xr = rr.state.doc.lineAt(Wr.head),
        Vr = rr.bidiSpans(xr),
        Zr = rr.textDirectionAt(xr.from);
      for (let dr = Wr, Rr = null;;) {
        let Wr = AW(xr, Vr, Zr, dr, or),
          gr = CW;
        if (!Wr) {
          if (xr.number == (or ? rr.state.doc.lines : 1)) return dr;
          gr = "\n", xr = rr.state.doc.line(xr.number + (or ? 1 : -1)), Vr = rr.bidiSpans(xr), Wr = rr.visualLineSide(xr, !or)
        }
        if (Rr) {
          if (!Rr(gr)) return dr
        } else {
          if (!mr) return Wr;
          Rr = mr(gr)
        }
        dr = Wr
      }
    }

    function To(rr, Wr, or) {
      for (;;) {
        let mr = 0;
        for (let xr of rr) xr.between(Wr - 1, Wr + 1, ((rr, xr, Vr) => {
          if (Wr > rr && Wr < xr) {
            let Vr = mr || or || (Wr - rr < xr - Wr ? -1 : 1);
            Wr = Vr < 0 ? rr : xr, mr = Vr
          }
        }));
        if (!mr) return Wr
      }
    }

    function Yo(rr, Wr) {
      let or = null;
      for (let xr = 0; xr < Wr.zS.length; xr++) {
        let Vr = Wr.zS[xr],
          Zr = null;
        if (Vr.empty) {
          let Wr = To(rr, Vr.from, 0);
          Wr != Vr.from && (Zr = mr.n.cursor(Wr, -1))
        } else {
          let Wr = To(rr, Vr.from, -1),
            or = To(rr, Vr.to, 1);
          Wr == Vr.from && or == Vr.to || (Zr = mr.n.range(Vr.from == Vr.anchor ? Wr : or, Vr.from == Vr.head ? Wr : or))
        }
        Zr && (or || (or = Wr.zS.slice()), or[xr] = Zr)
      }
      return or ? mr.n.create(or, Wr.mainIndex) : Wr
    }

    function so(rr, Wr, or) {
      let xr = To(rr.state.facet(mo).map((Wr => Wr(rr))), or.from, Wr.head > or.from ? -1 : 1);
      return xr == or.from ? or : mr.n.cursor(xr, xr < or.from ? 1 : -1)
    }
    class yo {
      constructor(rr, Wr) {
        this.pos = rr, this.assoc = Wr
      }
    }

    function io(rr, Wr, or, xr) {
      let Vr, Zr = rr.contentDOM.getBoundingClientRect(),
        dr = Zr.top + rr.viewState.paddingTop,
        {
          x: Rr,
          y: gr
        } = Wr,
        Xr = gr - dr;
      for (;;) {
        if (Xr < 0) return new yo(0, 1);
        if (Xr > rr.viewState.docHeight) return new yo(rr.state.doc.length, -1);
        if (Vr = rr.elementAtHeight(Xr), null == xr) break;
        if (Vr.type == Or.Text) {
          if (xr < 0 ? Vr.to < rr.viewport.from : Vr.from > rr.viewport.to) break;
          let Wr = rr.docView.coordsAt(xr < 0 ? Vr.from : Vr.to, xr > 0 ? -1 : 1);
          if (Wr && (xr < 0 ? Wr.top <= Xr + dr : Wr.bottom >= Xr + dr)) break
        }
        let Wr = rr.viewState.heightOracle.textHeight / 2;
        Xr = xr > 0 ? Vr.bottom + Wr : Vr.top - Wr
      }
      if (rr.viewport.from >= Vr.to || rr.viewport.to <= Vr.from) {
        if (or) return null;
        if (Vr.type == Or.Text) {
          let Wr = function(rr, Wr, or, xr, Vr) {
            let Zr = Math.round((xr - Wr.left) * rr.defaultCharacterWidth);
            if (rr.lineWrapping && or.height > 1.5 * rr.defaultLineHeight) {
              let Wr = rr.viewState.heightOracle.textHeight;
              Zr += Math.floor((Vr - or.top - .5 * (rr.defaultLineHeight - Wr)) / Wr) * rr.viewState.heightOracle.lineLength
            }
            let dr = rr.state.sliceDoc(or.from, or.to);
            return or.from + (0, mr.bb)(dr, Zr, rr.state.tabSize)
          }(rr, Zr, Vr, Rr, gr);
          return new yo(Wr, Wr == Vr.from ? 1 : -1)
        }
      }
      if (Vr.type != Or.Text) return Xr < (Vr.top + Vr.bottom) / 2 ? new yo(Vr.from, 1) : new yo(Vr.to, -1);
      let nr = rr.docView.lineAt(Vr.from, 2);
      return nr && nr.length == Vr.length || (nr = rr.docView.lineAt(Vr.from, -2)), new Po(rr, Rr, gr, rr.textDirectionAt(Vr.from)).scanTile(nr, Vr.from)
    }
    class Po {
      constructor(rr, Wr, or, mr) {
        this.view = rr, this.x = Wr, this.y = or, this.baseDir = mr, this.line = null, this.spans = null
      }
      bidiSpansAt(rr) {
        return (!this.line || this.line.from > rr || this.line.to < rr) && (this.line = this.view.state.doc.lineAt(rr), this.spans = this.view.bidiSpans(this.line)), this
      }
      baseDirAt(rr, Wr) {
        let {
          line: or,
          spans: mr
        } = this.bidiSpansAt(rr);
        return mr[pW.find(mr, rr - or.from, -1, Wr)].level == this.baseDir
      }
      dirAt(rr, Wr) {
        let {
          line: or,
          spans: mr
        } = this.bidiSpansAt(rr);
        return mr[pW.find(mr, rr - or.from, -1, Wr)].dir
      }
      bidiIn(rr, Wr) {
        let {
          spans: or,
          line: mr
        } = this.bidiSpansAt(rr);
        return or.length > 1 || or.length && (or[0].level != this.baseDir || or[0].to + mr.from < Wr)
      }
      scan(rr, Wr) {
        let or, mr, xr, Vr = 0,
          Zr = rr.length - 1,
          dr = new Set,
          Rr = this.bidiIn(rr[0], rr[Zr]),
          gr = -1,
          Xr = 1e9;
        rr: for (; Vr < Zr;) {
          let nr = Zr - Vr,
            Sr = Vr + Zr >> 1;
          Wr: if (dr.has(Sr)) {
            let rr = Vr + Math.floor(Math.random() * nr);
            for (let Wr = 0; Wr < nr; Wr++) {
              if (!dr.has(rr)) {
                Sr = rr;
                break Wr
              }
              rr++, rr == Zr && (rr = Vr)
            }
            break rr
          } dr.add(Sr);
          let Er = Wr(Sr);
          if (Er)
            for (let Wr = 0; Wr < Er.length; Wr++) {
              let dr = Er[Wr],
                nr = 0;
              if (!(0 == dr.width && Er.length > 1)) {
                if (dr.bottom < this.y)(!or || or.bottom < dr.bottom) && (or = dr), nr = 1;
                else if (dr.top > this.y)(!mr || mr.top > dr.top) && (mr = dr), nr = -1;
                else {
                  let rr = dr.left > this.x ? this.x - dr.left : dr.right < this.x ? this.x - dr.right : 0,
                    Wr = Math.abs(rr);
                  Wr < Xr && (gr = Sr, Xr = Wr, xr = dr), rr && (nr = rr < 0 == (this.baseDir == gW.LTR) ? -1 : 1)
                } - 1 != nr || Rr && !this.baseDirAt(rr[Sr], 1) ? 1 != nr || Rr && !this.baseDirAt(rr[Sr + 1], -1) || (Vr = Sr + 1) : Zr = Sr
              }
            }
        }
        if (!xr) {
          let xr = or && (!mr || this.y - or.bottom < mr.top - this.y) ? or : mr;
          return this.y = (xr.top + xr.bottom) / 2, this.scan(rr, Wr)
        }
        if (Xr) {
          if (or && or.bottom > xr.top) return this.y = or.bottom - 1, this.scan(rr, Wr);
          if (mr && mr.top < xr.bottom) return this.y = mr.top + 1, this.scan(rr, Wr)
        }
        let nr = (Rr ? this.dirAt(rr[gr], 1) : this.baseDir) == gW.LTR;
        return {
          i: gr,
          after: this.x > (xr.left + xr.right) / 2 == nr
        }
      }
      scanText(rr, Wr) {
        let or = [];
        for (let Vr = 0; Vr < rr.length; Vr = (0, mr._)(rr.text, Vr)) or.push(Wr + Vr);
        or.push(Wr + rr.length);
        let xr = this.scan(or, (mr => {
          let xr = or[mr] - Wr,
            Vr = or[mr + 1] - Wr;
          return mW(rr.dom, xr, Vr).getClientRects()
        }));
        return xr.after ? new yo(or[xr.i + 1], -1) : new yo(or[xr.i], 1)
      }
      scanTile(rr, Wr) {
        if (!rr.length) return new yo(Wr, 1);
        if (1 == rr.children.length) {
          let or = rr.children[0];
          if (or.isText()) return this.scanText(or, Wr);
          if (or.isComposite()) return this.scanTile(or, Wr)
        }
        let or = [Wr];
        for (let Zr = 0, dr = Wr; Zr < rr.children.length; Zr++) or.push(dr += rr.children[Zr].length);
        let mr = this.scan(or, (Wr => {
            let or = rr.children[Wr];
            return 48 & or.flags ? null : (1 == or.dom.nodeType ? or.dom : mW(or.dom, 0, or.length)).getClientRects()
          })),
          xr = rr.children[mr.i],
          Vr = or[mr.i];
        return xr.isText() ? this.scanText(xr, Vr) : xr.isComposite() ? this.scanTile(xr, Vr) : mr.after ? new yo(or[mr.i + 1], -1) : new yo(Vr, 1)
      }
    }
    const jo = "\uffff";
    class rm {
      constructor(rr, Wr) {
        this.points = rr, this.view = Wr, this.text = "", this.lineSeparator = Wr.state.facet(mr.q.lineSeparator)
      }
      append(rr) {
        this.text += rr
      }
      lineBreak() {
        this.text += jo
      }
      readRange(rr, Wr) {
        if (!rr) return this;
        let or = rr.parentNode;
        for (let mr = rr;;) {
          this.findPointBefore(or, mr);
          let rr = this.text.length;
          this.readNode(mr);
          let xr = Eo.get(mr),
            Vr = mr.nextSibling;
          if (Vr == Wr) {
            (null === xr || void 0 === xr ? void 0 : xr.breakAfter) && !Vr && or != this.view.contentDOM && this.lineBreak();
            break
          }
          let Zr = Eo.get(Vr);
          (xr && Zr ? xr.breakAfter : (xr ? xr.breakAfter : ur(mr)) || ur(Vr) && ("BR" != mr.nodeName || (null === xr || void 0 === xr ? void 0 : xr.isWidget())) && this.text.length > rr) && !om(Vr, Wr) && this.lineBreak(), mr = Vr
        }
        return this.findPointBefore(or, Wr), this
      }
      readTextNode(rr) {
        let Wr = rr.nodeValue;
        for (let or of this.points) or.node == rr && (or.pos = this.text.length + Math.min(or.offset, Wr.length));
        for (let or = 0, mr = this.lineSeparator ? null : /\r\n?|\n/g;;) {
          let xr, Vr = -1,
            Zr = 1;
          if (this.lineSeparator ? (Vr = Wr.indexOf(this.lineSeparator, or), Zr = this.lineSeparator.length) : (xr = mr.exec(Wr)) && (Vr = xr.index, Zr = xr[0].length), this.append(Wr.slice(or, Vr < 0 ? Wr.length : Vr)), Vr < 0) break;
          if (this.lineBreak(), Zr > 1)
            for (let Wr of this.points) Wr.node == rr && Wr.pos > this.text.length && (Wr.pos -= Zr - 1);
          or = Vr + Zr
        }
      }
      readNode(rr) {
        let Wr = Eo.get(rr),
          or = Wr && Wr.overrideDOMText;
        if (null != or) {
          this.findPointInside(rr, or.length);
          for (let rr = or.iter(); !rr.next().done;) rr.lineBreak ? this.lineBreak() : this.append(rr.value)
        } else 3 == rr.nodeType ? this.readTextNode(rr) : "BR" == rr.nodeName ? rr.nextSibling && this.lineBreak() : 1 == rr.nodeType && this.readRange(rr.firstChild, null)
      }
      findPointBefore(rr, Wr) {
        for (let or of this.points) or.node == rr && rr.childNodes[or.offset] == Wr && (or.pos = this.text.length)
      }
      findPointInside(rr, Wr) {
        for (let or of this.points)(3 == rr.nodeType ? or.node == rr : rr.contains(or.node)) && (or.pos = this.text.length + (Wm(rr, or.node, or.offset) ? Wr : 0))
      }
    }

    function Wm(rr, Wr, or) {
      for (;;) {
        if (!Wr || or < Yr(Wr)) return !1;
        if (Wr == rr) return !0;
        or = Hr(Wr) + 1, Wr = Wr.parentNode
      }
    }

    function om(rr, Wr) {
      let or;
      for (; rr != Wr && rr; rr = rr.nextSibling) {
        let Wr = Eo.get(rr);
        if (!(null === Wr || void 0 === Wr ? void 0 : Wr.isWidget())) return !1;
        Wr && (or || (or = [])).push(Wr)
      }
      if (or)
        for (let mr of or) {
          let rr = mr.overrideDOMText;
          if (null === rr || void 0 === rr ? void 0 : rr.length) return !1
        }
      return !0
    }
    class mm {
      constructor(rr, Wr) {
        this.node = rr, this.offset = Wr, this.pos = -1
      }
    }
    class xm {
      constructor(rr, Wr, or, xr) {
        this.typeOver = xr, this.bounds = null, this.text = "", this.domChanged = Wr > -1;
        let {
          impreciseHead: Vr,
          impreciseAnchor: Zr
        } = rr.docView, dr = rr.state.selection;
        if (rr.state.readOnly && Wr > -1) this.newSel = null;
        else if (Wr > -1 && (this.bounds = Vm(rr.docView.tile, Wr, or, 0))) {
          let Wr = Vr || Zr ? [] : function(rr) {
              let Wr = [];
              if (rr.root.activeElement != rr.contentDOM) return Wr;
              let {
                anchorNode: or,
                anchorOffset: mr,
                focusNode: xr,
                focusOffset: Vr
              } = rr.observer.selectionRange;
              or && (Wr.push(new mm(or, mr)), xr == or && Vr == mr || Wr.push(new mm(xr, Vr)));
              return Wr
            }(rr),
            or = new rm(Wr, rr);
          or.readRange(this.bounds.startDOM, this.bounds.endDOM), this.text = or.text, this.newSel = function(rr, Wr) {
            if (0 == rr.length) return null;
            let or = rr[0].pos,
              xr = 2 == rr.length ? rr[1].pos : or;
            return or > -1 && xr > -1 ? mr.n.single(or + Wr, xr + Wr) : null
          }(Wr, this.bounds.from)
        } else {
          let Wr = rr.observer.selectionRange,
            or = Vr && Vr.node == Wr.focusNode && Vr.offset == Wr.focusOffset || !vr(rr.contentDOM, Wr.focusNode) ? dr.main.head : rr.docView.posFromDOM(Wr.focusNode, Wr.focusOffset),
            xr = Zr && Zr.node == Wr.anchorNode && Zr.offset == Wr.anchorOffset || !vr(rr.contentDOM, Wr.anchorNode) ? dr.main.anchor : rr.docView.posFromDOM(Wr.anchorNode, Wr.anchorOffset),
            Rr = rr.viewport;
          if ((Qr.ios || Qr.chrome) && dr.main.empty && or != xr && (Rr.from > 0 || Rr.to < rr.state.doc.length)) {
            let Wr = Math.min(or, xr),
              mr = Math.max(or, xr),
              Vr = Rr.from - Wr,
              Zr = Rr.to - mr;
            0 != Vr && 1 != Vr && 0 != Wr || 0 != Zr && -1 != Zr && mr != rr.state.doc.length || (or = 0, xr = rr.state.doc.length)
          }
          if (rr.inputState.composing > -1 && dr.zS.length > 1) this.newSel = dr.replaceRange(mr.n.range(xr, or));
          else if (rr.lineWrapping && xr == or && (!dr.main.empty || dr.main.head != or) && rr.inputState.lastTouchTime > Date.now() - 100) {
            let Wr = rr.coordsAtPos(or, -1),
              xr = 0;
            Wr && (xr = rr.inputState.lastTouchY <= Wr.bottom ? -1 : 1), this.newSel = mr.n.create([mr.n.cursor(or, xr)])
          } else this.newSel = mr.n.single(xr, or)
        }
      }
    }

    function Vm(rr, Wr, or, mr) {
      if (rr.isComposite()) {
        let xr = -1,
          Vr = -1,
          Zr = -1,
          dr = -1;
        for (let Rr = 0, gr = mr, Xr = mr; Rr < rr.children.length; Rr++) {
          let mr = rr.children[Rr],
            nr = gr + mr.length;
          if (gr < Wr && nr > or) return Vm(mr, Wr, or, gr);
          if (nr >= Wr && -1 == xr && (xr = Rr, Vr = gr), gr > or && mr.dom.parentNode == rr.dom) {
            Zr = Rr, dr = Xr;
            break
          }
          Xr = nr, gr = nr + mr.breakAfter
        }
        return {
          from: Vr,
          to: dr < 0 ? mr + rr.length : dr,
          startDOM: (xr ? rr.children[xr - 1].dom.nextSibling : null) || rr.dom.firstChild,
          endDOM: Zr < rr.children.length && Zr >= 0 ? rr.children[Zr].dom : null
        }
      }
      return rr.isText() ? {
        from: mr,
        to: mr + rr.length,
        startDOM: rr.dom,
        endDOM: rr.dom.nextSibling
      } : null
    }

    function Zm(rr, Wr) {
      let or, {
          newSel: xr
        } = Wr,
        {
          state: Vr
        } = rr,
        Zr = Vr.selection.main,
        dr = rr.inputState.lastKeyTime > Date.now() - 100 ? rr.inputState.lastKeyCode : -1;
      if (Wr.bounds) {
        let {
          from: rr,
          to: xr
        } = Wr.bounds, Rr = Zr.from, gr = null;
        (8 === dr || Qr.android && Wr.text.length < xr - rr) && (Rr = Zr.to, gr = "end");
        let Xr, nr, Sr = Vr.doc.sliceString(rr, xr, jo);
        !Zr.empty && Zr.from >= rr && Zr.to <= xr && (Wr.typeOver || Sr != Wr.text) && Sr.slice(0, Zr.from - rr) == Wr.text.slice(0, Zr.from - rr) && Sr.slice(Zr.to - rr) == Wr.text.slice(Xr = Wr.text.length - (Sr.length - (Zr.to - rr))) ? or = {
          from: Zr.from,
          to: Zr.to,
          insert: mr.M.of(Wr.text.slice(Zr.from - rr, Xr).split(jo))
        } : (nr = Rm(Sr, Wr.text, Rr - rr, gr)) && (Qr.chrome && 13 == dr && nr.toB == nr.from + 2 && Wr.text.slice(nr.from, nr.toB) == jo + jo && nr.toB--, or = {
          from: rr + nr.from,
          to: rr + nr.toA,
          insert: mr.M.of(Wr.text.slice(nr.from, nr.toB).split(jo))
        })
      } else xr && (!rr.hasFocus && Vr.facet(TW) || gm(xr, Zr)) && (xr = null);
      if (!or && !xr) return !1;
      if ((Qr.mac || Qr.android) && or && or.from == or.to && or.from == Zr.head - 1 && /^\. ?$/.test(or.insert.toString()) && "off" == rr.contentDOM.getAttribute("autocorrect") ? (xr && 2 == or.insert.length && (xr = mr.n.single(xr.main.anchor - 1, xr.main.head - 1)), or = {
          from: or.from,
          to: or.to,
          insert: mr.M.of([or.insert.toString().replace(".", " ")])
        }) : Vr.doc.lineAt(Zr.from).to < Zr.to && rr.docView.lineHasWidget(Zr.to) && rr.inputState.insertingTextAt > Date.now() - 50 ? or = {
          from: Zr.from,
          to: Zr.to,
          insert: Vr.toText(rr.inputState.insertingText)
        } : Qr.chrome && or && or.from == or.to && or.from == Zr.head && "\n " == or.insert.toString() && rr.lineWrapping && (xr && (xr = mr.n.single(xr.main.anchor - 1, xr.main.head - 1)), or = {
          from: Zr.from,
          to: Zr.to,
          insert: mr.M.of([" "])
        }), or) return dm(rr, or, xr, dr);
      if (xr && !gm(xr, Zr)) {
        let Wr = !1,
          or = "select";
        return rr.inputState.lastSelectionTime > Date.now() - 50 && ("select" == rr.inputState.lastSelectionOrigin && (Wr = !0), or = rr.inputState.lastSelectionOrigin, "select.pointer" == or && (xr = Yo(Vr.facet(mo).map((Wr => Wr(rr))), xr))), rr.dispatch({
          selection: xr,
          scrollIntoView: Wr,
          userEvent: or
        }), !0
      }
      return !1
    }

    function dm(rr, Wr, or) {
      let xr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1;
      if (Qr.ios && rr.inputState.flushIOSKey(Wr)) return !0;
      let Vr = rr.state.selection.main;
      if (Qr.android && (Wr.to == Vr.to && (Wr.from == Vr.from || Wr.from == Vr.from - 1 && " " == rr.state.sliceDoc(Wr.from, Vr.from)) && 1 == Wr.insert.length && 2 == Wr.insert.lines && xW(rr.contentDOM, "Enter", 13) || (Wr.from == Vr.from - 1 && Wr.to == Vr.to && 0 == Wr.insert.length || 8 == xr && Wr.insert.length < Wr.to - Wr.from && Wr.to > Vr.head) && xW(rr.contentDOM, "Backspace", 8) || Wr.from == Vr.from && Wr.to == Vr.to + 1 && 0 == Wr.insert.length && xW(rr.contentDOM, "Delete", 46))) return !0;
      let Zr, dr = Wr.insert.toString();
      rr.inputState.composing >= 0 && rr.inputState.composing++;
      let Rr = () => Zr || (Zr = function(rr, Wr, or) {
        let xr, Vr = rr.state,
          Zr = Vr.selection.main,
          dr = -1;
        if (Wr.from == Wr.to && Wr.from < Zr.from || Wr.from > Zr.to) {
          let or = Wr.from < Zr.from ? -1 : 1,
            mr = or < 0 ? Zr.from : Zr.to,
            xr = To(Vr.facet(mo).map((Wr => Wr(rr))), mr, or);
          Wr.from == xr && (dr = xr)
        }
        if (dr > -1) xr = {
          changes: Wr,
          selection: mr.n.cursor(Wr.from + Wr.insert.length, -1)
        };
        else if (Wr.from >= Zr.from && Wr.to <= Zr.to && Wr.to - Wr.from >= (Zr.to - Zr.from) / 3 && (!or || or.main.empty && or.main.from == Wr.from + Wr.insert.length) && rr.inputState.composing < 0) {
          let or = Zr.from < Wr.from ? Vr.sliceDoc(Zr.from, Wr.from) : "",
            mr = Zr.to > Wr.to ? Vr.sliceDoc(Wr.to, Zr.to) : "";
          xr = Vr.replaceSelection(rr.state.toText(or + Wr.insert.sliceString(0, void 0, rr.state.lineBreak) + mr))
        } else {
          let dr = Vr.changes(Wr),
            Rr = or && or.main.to <= dr.newLength ? or.main : void 0;
          if (Vr.selection.zS.length > 1 && (rr.inputState.composing >= 0 || rr.inputState.compositionPendingChange) && Wr.to <= Zr.to + 10 && Wr.to >= Zr.to - 10) {
            let gr, Xr = rr.state.sliceDoc(Wr.from, Wr.to),
              nr = or && vo(rr, or.main.head);
            if (nr) {
              let rr = Wr.insert.length - (Wr.to - Wr.from);
              gr = {
                from: nr.from,
                to: nr.to - rr
              }
            } else gr = rr.state.doc.lineAt(Zr.head);
            let Sr = Zr.to - Wr.to;
            xr = Vr.changeByRange((or => {
              if (or.from == Zr.from && or.to == Zr.to) return {
                changes: dr,
                range: Rr || or.map(dr)
              };
              let xr = or.to - Sr,
                nr = xr - Xr.length;
              if (rr.state.sliceDoc(nr, xr) != Xr || xr >= gr.from && nr <= gr.to) return {
                range: or
              };
              let Er = Vr.changes({
                  from: nr,
                  to: xr,
                  insert: Wr.insert
                }),
                Br = or.to - Zr.to;
              return {
                changes: Er,
                range: Rr ? mr.n.range(Math.max(0, Rr.anchor + Br), Math.max(0, Rr.head + Br)) : or.map(Er)
              }
            }))
          } else xr = {
            changes: dr,
            selection: Rr && Vr.selection.replaceRange(Rr)
          }
        }
        let Rr = "input.type";
        (rr.composing || rr.inputState.compositionPendingChange && rr.inputState.compositionEndedAt > Date.now() - 50) && (rr.inputState.compositionPendingChange = !1, Rr += ".compose", rr.inputState.compositionFirstChange && (Rr += ".start", rr.inputState.compositionFirstChange = !1));
        return Vr.update(xr, {
          userEvent: Rr,
          scrollIntoView: !0
        })
      }(rr, Wr, or));
      return rr.state.facet(bW).some((or => or(rr, Wr.from, Wr.to, dr, Rr))) || rr.dispatch(Rr()), !0
    }

    function Rm(rr, Wr, or, mr) {
      let xr = Math.min(rr.length, Wr.length),
        Vr = 0;
      for (; Vr < xr && rr.charCodeAt(Vr) == Wr.charCodeAt(Vr);) Vr++;
      if (Vr == xr && rr.length == Wr.length) return null;
      let Zr = rr.length,
        dr = Wr.length;
      for (; Zr > 0 && dr > 0 && rr.charCodeAt(Zr - 1) == Wr.charCodeAt(dr - 1);) Zr--, dr--;
      if ("end" == mr) {
        or -= Zr + Math.max(0, Vr - Math.min(Zr, dr)) - Vr
      }
      if (Zr < Vr && rr.length < Wr.length) {
        Vr -= or <= Vr && or >= Zr ? Vr - or : 0, dr = Vr + (dr - Zr), Zr = Vr
      } else if (dr < Vr) {
        Vr -= or <= Vr && or >= dr ? Vr - or : 0, Zr = Vr + (Zr - dr), dr = Vr
      }
      return {
        from: Vr,
        toA: Zr,
        toB: dr
      }
    }

    function gm(rr, Wr) {
      return Wr.head == rr.main.head && Wr.anchor == rr.main.anchor
    }
    class Xm {
      setSelectionOrigin(rr) {
        this.lastSelectionOrigin = rr, this.lastSelectionTime = Date.now()
      }
      constructor(rr) {
        this.view = rr, this.lastKeyCode = 0, this.lastKeyTime = 0, this.lastTouchTime = 0, this.lastTouchX = 0, this.lastTouchY = 0, this.lastFocusTime = 0, this.lastScrollTop = 0, this.lastScrollLeft = 0, this.lastWheelEvent = 0, this.pendingIOSKey = void 0, this.tabFocusMode = -1, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastContextMenu = 0, this.scrollHandlers = [], this.handlers = Object.create(null), this.composing = -1, this.compositionFirstChange = null, this.compositionEndedAt = 0, this.compositionPendingKey = !1, this.compositionPendingChange = !1, this.insertingText = "", this.insertingTextAt = 0, this.mouseSelection = null, this.draggedContent = null, this.handleEvent = this.handleEvent.bind(this), this.notifiedFocused = rr.hasFocus, Qr.safari && rr.contentDOM.addEventListener("input", (() => null)), Qr.gecko && function(rr) {
          bm.has(rr) || (bm.add(rr), rr.addEventListener("copy", (() => {})), rr.addEventListener("cut", (() => {})))
        }(rr.contentDOM.ownerDocument)
      }
      handleEvent(rr) {
        (function(rr, Wr) {
          if (!Wr.bubbles) return !0;
          if (Wr.defaultPrevented) return !1;
          for (let or, mr = Wr.target; mr != rr.contentDOM; mr = mr.parentNode)
            if (!mr || 11 == mr.nodeType || (or = Eo.get(mr)) && or.isWidget() && !or.isHidden && or.widget.ignoreEvent(Wr)) return !1;
          return !0
        })(this.view, rr) && !this.ignoreDuringComposition(rr) && ("keydown" == rr.type && this.keydown(rr) || (0 != this.view.updateState ? Promise.resolve().then((() => this.runHandlers(rr.type, rr))) : this.runHandlers(rr.type, rr)))
      }
      runHandlers(rr, Wr) {
        let or = this.handlers[rr];
        if (or) {
          for (let rr of or.observers) rr(this.view, Wr);
          for (let rr of or.handlers) {
            if (Wr.defaultPrevented) break;
            if (rr(this.view, Wr)) {
              Wr.preventDefault();
              break
            }
          }
        }
      }
      ensureHandlers(rr) {
        let Wr = Sm(rr),
          or = this.handlers,
          mr = this.view.contentDOM;
        for (let xr in Wr)
          if ("scroll" != xr) {
            let rr = !Wr[xr].handlers.length,
              Vr = or[xr];
            Vr && rr != !Vr.handlers.length && (mr.removeEventListener(xr, this.handleEvent), Vr = null), Vr || mr.addEventListener(xr, this.handleEvent, {
              passive: rr
            })
          } for (let xr in or) "scroll" == xr || Wr[xr] || mr.removeEventListener(xr, this.handleEvent);
        this.handlers = Wr
      }
      keydown(rr) {
        if (this.lastKeyCode = rr.keyCode, this.lastKeyTime = Date.now(), 9 == rr.keyCode && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
        if (this.tabFocusMode > 0 && 27 != rr.keyCode && Nm.indexOf(rr.keyCode) < 0 && (this.tabFocusMode = -1), Qr.android && Qr.chrome && !rr.synthetic && (13 == rr.keyCode || 8 == rr.keyCode)) return this.view.observer.delayAndroidKey(rr.key, rr.keyCode), !0;
        let Wr;
        return !Qr.ios || rr.synthetic || rr.altKey || rr.metaKey || rr.shiftKey || !((Wr = Em.find((Wr => Wr.keyCode == rr.keyCode))) && !rr.ctrlKey || Bm.indexOf(rr.key) > -1 && rr.ctrlKey) ? (229 != rr.keyCode && this.view.observer.forceFlush(), !1) : (this.pendingIOSKey = Wr || rr, setTimeout((() => this.flushIOSKey()), 250), !0)
      }
      flushIOSKey(rr) {
        let Wr = this.pendingIOSKey;
        return !!Wr && (!("Enter" == Wr.key && rr && rr.from < rr.to && /^\S+$/.test(rr.insert.toString())) && (this.pendingIOSKey = void 0, xW(this.view.contentDOM, Wr.key, Wr.keyCode, Wr instanceof KeyboardEvent ? Wr : void 0)))
      }
      ignoreDuringComposition(rr) {
        return !(!/^key/.test(rr.type) || rr.synthetic) && (this.composing > 0 || !!(Qr.safari && !Qr.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100) && (this.compositionPendingKey = !1, !0))
      }
      startMouseSelection(rr) {
        this.mouseSelection && this.mouseSelection.destroy(), this.mouseSelection = rr
      }
      update(rr) {
        this.view.observer.update(rr), this.mouseSelection && this.mouseSelection.update(rr), this.draggedContent && rr.docChanged && (this.draggedContent = this.draggedContent.map(rr.changes)), rr.transactions.length && (this.lastKeyCode = this.lastSelectionTime = 0)
      }
      destroy() {
        this.mouseSelection && this.mouseSelection.destroy()
      }
    }

    function nm(rr, Wr) {
      return (or, mr) => {
        try {
          return Wr.call(rr, mr, or)
        } catch (xr) {
          uW(or.state, xr)
        }
      }
    }

    function Sm(rr) {
      let Wr = Object.create(null);

      function or(rr) {
        return Wr[rr] || (Wr[rr] = {
          observers: [],
          handlers: []
        })
      }
      for (let mr of rr) {
        let rr = mr.spec,
          Wr = rr && rr.plugin.domEventHandlers,
          xr = rr && rr.plugin.domEventObservers;
        if (Wr)
          for (let Vr in Wr) {
            let rr = Wr[Vr];
            rr && or(Vr).handlers.push(nm(mr.value, rr))
          }
        if (xr)
          for (let Vr in xr) {
            let rr = xr[Vr];
            rr && or(Vr).observers.push(nm(mr.value, rr))
          }
      }
      for (let mr in Dm) or(mr).handlers.push(Dm[mr]);
      for (let mr in pm) or(mr).observers.push(pm[mr]);
      return Wr
    }
    const Em = [{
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
      Bm = "dthko",
      Nm = [16, 17, 18, 20, 91, 92, 224, 225];

    function Um(rr) {
      return .7 * Math.max(0, rr) + 8
    }
    class zm {
      constructor(rr, Wr, or, xr) {
        this.view = rr, this.startEvent = Wr, this.style = or, this.mustSelect = xr, this.scrollSpeed = {
          x: 0,
          y: 0
        }, this.scrolling = -1, this.lastEvent = Wr, this.scrollParents = Pr(rr.contentDOM), this.atoms = rr.state.facet(mo).map((Wr => Wr(rr)));
        let Vr = rr.contentDOM.ownerDocument;
        Vr.addEventListener("mousemove", this.move = this.move.bind(this)), Vr.addEventListener("mouseup", this.up = this.up.bind(this)), this.extend = Wr.shiftKey, this.multiple = rr.state.facet(mr.q.allowMultipleSelections) && function(rr, Wr) {
          let or = rr.state.facet(wW);
          return or.length ? or[0](Wr) : Qr.mac ? Wr.metaKey : Wr.ctrlKey
        }(rr, Wr), this.dragging = !(! function(rr, Wr) {
          let {
            main: or
          } = rr.state.selection;
          if (or.empty) return !1;
          let mr = Ir(rr.root);
          if (!mr || 0 == mr.rangeCount) return !0;
          let xr = mr.getRangeAt(0).getClientRects();
          for (let Vr = 0; Vr < xr.length; Vr++) {
            let rr = xr[Vr];
            if (rr.left <= Wr.clientX && rr.right >= Wr.clientX && rr.top <= Wr.clientY && rr.bottom >= Wr.clientY) return !0
          }
          return !1
        }(rr, Wr) || 1 != fm(Wr)) && null
      }
      start(rr) {
        !1 === this.dragging && this.select(rr)
      }
      move(rr) {
        if (0 == rr.buttons) return this.destroy();
        if (this.dragging || null == this.dragging && (Wr = this.startEvent, or = rr, Math.max(Math.abs(Wr.clientX - or.clientX), Math.abs(Wr.clientY - or.clientY)) < 10)) return;
        var Wr, or;
        this.select(this.lastEvent = rr);
        let mr = 0,
          xr = 0,
          Vr = 0,
          Zr = 0,
          dr = this.view.win.innerWidth,
          Rr = this.view.win.innerHeight;
        this.scrollParents.x && ({
          left: Vr,
          right: dr
        } = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({
          top: Zr,
          bottom: Rr
        } = this.scrollParents.y.getBoundingClientRect());
        let gr = Ro(this.view);
        rr.clientX - gr.left <= Vr + 6 ? mr = -Um(Vr - rr.clientX) : rr.clientX + gr.right >= dr - 6 && (mr = Um(rr.clientX - dr)), rr.clientY - gr.top <= Zr + 6 ? xr = -Um(Zr - rr.clientY) : rr.clientY + gr.bottom >= Rr - 6 && (xr = Um(rr.clientY - Rr)), this.setScrollSpeed(mr, xr)
      }
      up(rr) {
        null == this.dragging && this.select(this.lastEvent), this.dragging || rr.preventDefault(), this.destroy()
      }
      destroy() {
        this.setScrollSpeed(0, 0);
        let rr = this.view.contentDOM.ownerDocument;
        rr.removeEventListener("mousemove", this.move), rr.removeEventListener("mouseup", this.up), this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null
      }
      setScrollSpeed(rr, Wr) {
        this.scrollSpeed = {
          x: rr,
          y: Wr
        }, rr || Wr ? this.scrolling < 0 && (this.scrolling = setInterval((() => this.scroll()), 50)) : this.scrolling > -1 && (clearInterval(this.scrolling), this.scrolling = -1)
      }
      scroll() {
        let {
          x: rr,
          y: Wr
        } = this.scrollSpeed;
        rr && this.scrollParents.x && (this.scrollParents.x.scrollLeft += rr, rr = 0), Wr && this.scrollParents.y && (this.scrollParents.y.scrollTop += Wr, Wr = 0), (rr || Wr) && this.view.win.scrollBy(rr, Wr), !1 === this.dragging && this.select(this.lastEvent)
      }
      select(rr) {
        let {
          view: Wr
        } = this, or = Yo(this.atoms, this.style.get(rr, this.extend, this.multiple));
        !this.mustSelect && or.eq(Wr.state.selection, !1 === this.dragging) || this.view.dispatch({
          selection: or,
          userEvent: "select.pointer"
        }), this.mustSelect = !1
      }
      update(rr) {
        rr.transactions.some((rr => rr.isUserEvent("input.type"))) ? this.destroy() : this.style.update(rr) && setTimeout((() => this.select(this.lastEvent)), 20)
      }
    }
    const Dm = Object.create(null),
      pm = Object.create(null),
      Km = Qr.ie && Qr.ie_version < 15 || Qr.ios && Qr.webkit_version < 604;

    function Lm(rr, Wr, or) {
      for (let mr of rr.facet(Wr)) or = mr(or, rr);
      return or
    }

    function lm(rr, Wr) {
      Wr = Lm(rr.state, tW, Wr);
      let or, {
          state: xr
        } = rr,
        Vr = 1,
        Zr = xr.toText(Wr),
        dr = Zr.lines == xr.selection.zS.length;
      if (null != Om && xr.selection.zS.every((rr => rr.empty)) && Om == Zr.toString()) {
        let rr = -1;
        or = xr.changeByRange((or => {
          let Rr = xr.doc.lineAt(or.from);
          if (Rr.from == rr) return {
            range: or
          };
          rr = Rr.from;
          let gr = xr.toText((dr ? Zr.line(Vr++).text : Wr) + xr.lineBreak);
          return {
            changes: {
              from: Rr.from,
              insert: gr
            },
            range: mr.n.cursor(or.from + gr.length)
          }
        }))
      } else or = dr ? xr.changeByRange((rr => {
        let Wr = Zr.line(Vr++);
        return {
          changes: {
            from: rr.from,
            to: rr.to,
            insert: Wr.text
          },
          range: mr.n.cursor(rr.from + Wr.length)
        }
      })) : xr.replaceSelection(Zr);
      rr.dispatch(or, {
        userEvent: "input.paste",
        scrollIntoView: !0
      })
    }

    function Qm(rr, Wr, or, xr) {
      if (1 == xr) return mr.n.cursor(Wr, or);
      if (2 == xr) return function(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          xr = rr.charCategorizer(Wr),
          Vr = rr.doc.lineAt(Wr),
          Zr = Wr - Vr.from;
        if (0 == Vr.length) return mr.n.cursor(Wr);
        0 == Zr ? or = 1 : Zr == Vr.length && (or = -1);
        let dr = Zr,
          Rr = Zr;
        or < 0 ? dr = (0, mr._)(Vr.text, Zr, !1) : Rr = (0, mr._)(Vr.text, Zr);
        let gr = xr(Vr.text.slice(dr, Rr));
        for (; dr > 0;) {
          let rr = (0, mr._)(Vr.text, dr, !1);
          if (xr(Vr.text.slice(rr, dr)) != gr) break;
          dr = rr
        }
        for (; Rr < Vr.length;) {
          let rr = (0, mr._)(Vr.text, Rr);
          if (xr(Vr.text.slice(Rr, rr)) != gr) break;
          Rr = rr
        }
        return mr.n.range(dr + Vr.from, Rr + Vr.from)
      }(rr.state, Wr, or);
      {
        let xr = rr.docView.lineAt(Wr, or),
          Vr = rr.state.doc.lineAt(xr ? xr.posAtEnd : Wr),
          Zr = xr ? xr.posAtStart : Vr.from,
          dr = xr ? xr.posAtEnd : Vr.to;
        return dr < rr.state.doc.length && dr == Vr.to && dr++, mr.n.range(Zr, dr)
      }
    }
    pm.scroll = rr => {
      rr.inputState.lastScrollTop = rr.scrollDOM.scrollTop, rr.inputState.lastScrollLeft = rr.scrollDOM.scrollLeft
    }, pm.wheel = pm.mousewheel = rr => {
      rr.inputState.lastWheelEvent = Date.now()
    }, Dm.keydown = (rr, Wr) => (rr.inputState.setSelectionOrigin("select"), 27 == Wr.keyCode && 0 != rr.inputState.tabFocusMode && (rr.inputState.tabFocusMode = Date.now() + 2e3), !1), pm.touchstart = (rr, Wr) => {
      let or = rr.inputState,
        mr = Wr.targetTouches[0];
      or.lastTouchTime = Date.now(), mr && (or.lastTouchX = mr.clientX, or.lastTouchY = mr.clientY), or.setSelectionOrigin("select.pointer")
    }, pm.touchmove = rr => {
      rr.inputState.setSelectionOrigin("select.pointer")
    }, Dm.mousedown = (rr, Wr) => {
      if (rr.observer.flush(), rr.inputState.lastTouchTime > Date.now() - 2e3) return !1;
      let or = null;
      for (let mr of rr.state.facet(kW))
        if (or = mr(rr, Wr), or) break;
      if (or || 0 != Wr.button || (or = function(rr, Wr) {
          let or = rr.posAndSideAtCoords({
              x: Wr.clientX,
              y: Wr.clientY
            }, !1),
            xr = fm(Wr),
            Vr = rr.state.selection;
          return {
            update(rr) {
              rr.docChanged && (or.pos = rr.changes.mapPos(or.pos), Vr = Vr.map(rr.changes))
            },
            get(Wr, Zr, dr) {
              let Rr, gr = rr.posAndSideAtCoords({
                  x: Wr.clientX,
                  y: Wr.clientY
                }, !1),
                Xr = Qm(rr, gr.pos, gr.assoc, xr);
              if (or.pos != gr.pos && !Zr) {
                let Wr = Qm(rr, or.pos, or.assoc, xr),
                  Vr = Math.min(Wr.from, Xr.from),
                  Zr = Math.max(Wr.to, Xr.to);
                Xr = Vr < Xr.from ? mr.n.range(Vr, Zr, Xr.assoc) : mr.n.range(Zr, Vr, Xr.assoc)
              }
              return Zr ? Vr.replaceRange(Vr.main.extend(Xr.from, Xr.to, Xr.assoc)) : dr && 1 == xr && Vr.zS.length > 1 && (Rr = function(rr, Wr) {
                for (let or = 0; or < rr.zS.length; or++) {
                  let {
                    from: xr,
                    to: Vr
                  } = rr.zS[or];
                  if (xr <= Wr && Vr >= Wr) return mr.n.create(rr.zS.slice(0, or).concat(rr.zS.slice(or + 1)), rr.mainIndex == or ? 0 : rr.mainIndex - (rr.mainIndex > or ? 1 : 0))
                }
                return null
              }(Vr, gr.pos)) ? Rr : dr ? Vr.addRange(Xr) : mr.n.create([Xr])
            }
          }
        }(rr, Wr)), or) {
        let mr = !rr.hasFocus;
        rr.inputState.startMouseSelection(new zm(rr, Wr, or, mr)), mr && rr.observer.ignore((() => {
          oW(rr.contentDOM);
          let Wr = rr.root.activeElement;
          Wr && !Wr.contains(rr.contentDOM) && Wr.blur()
        }));
        let xr = rr.inputState.mouseSelection;
        if (xr) return xr.start(Wr), !1 === xr.dragging
      } else rr.inputState.setSelectionOrigin("select.pointer");
      return !1
    };
    const Fm = Qr.ie && Qr.ie_version <= 11;
    let am = null,
      Cm = 0,
      Am = 0;

    function fm(rr) {
      if (!Fm) return rr.detail;
      let Wr = am,
        or = Am;
      return am = rr, Am = Date.now(), Cm = !Wr || or > Date.now() - 400 && Math.abs(Wr.clientX - rr.clientX) < 2 && Math.abs(Wr.clientY - rr.clientY) < 2 ? (Cm + 1) % 3 : 1
    }

    function wm(rr, Wr, or, mr) {
      if (!(or = Lm(rr.state, tW, or))) return;
      let xr = rr.posAtCoords({
          x: Wr.clientX,
          y: Wr.clientY
        }, !1),
        {
          draggedContent: Vr
        } = rr.inputState,
        Zr = mr && Vr && function(rr, Wr) {
          let or = rr.state.facet(OW);
          return or.length ? or[0](Wr) : Qr.mac ? !Wr.altKey : !Wr.ctrlKey
        }(rr, Wr) ? {
          from: Vr.from,
          to: Vr.to
        } : null,
        dr = {
          from: xr,
          insert: or
        },
        Rr = rr.state.changes(Zr ? [Zr, dr] : dr);
      rr.focus(), rr.dispatch({
        changes: Rr,
        selection: {
          anchor: Rr.mapPos(xr, -1),
          head: Rr.mapPos(xr, 1)
        },
        userEvent: Zr ? "move.drop" : "input.drop"
      }), rr.inputState.draggedContent = null
    }
    Dm.dragstart = (rr, Wr) => {
      let {
        selection: {
          main: or
        }
      } = rr.state;
      if (Wr.target.draggable) {
        let xr = rr.docView.tile.nearest(Wr.target);
        if (xr && xr.isWidget()) {
          let rr = xr.posAtStart,
            Wr = rr + xr.length;
          (rr >= or.to || Wr <= or.from) && (or = mr.n.range(rr, Wr))
        }
      }
      let {
        inputState: xr
      } = rr;
      return xr.mouseSelection && (xr.mouseSelection.dragging = !0), xr.draggedContent = or, Wr.dataTransfer && (Wr.dataTransfer.setData("Text", Lm(rr.state, eW, rr.state.sliceDoc(or.from, or.to))), Wr.dataTransfer.effectAllowed = "copyMove"), !1
    }, Dm.dragend = rr => (rr.inputState.draggedContent = null, !1), Dm.drop = (rr, Wr) => {
      if (!Wr.dataTransfer) return !1;
      if (rr.state.readOnly) return !0;
      let or = Wr.dataTransfer.files;
      if (or && or.length) {
        let mr = Array(or.length),
          xr = 0,
          Vr = () => {
            ++xr == or.length && wm(rr, Wr, mr.filter((rr => null != rr)).join(rr.state.lineBreak), !1)
          };
        for (let rr = 0; rr < or.length; rr++) {
          let Wr = new FileReader;
          Wr.onerror = Vr, Wr.onload = () => {
            /[\x00-\x08\x0e-\x1f]{2}/.test(Wr.result) || (mr[rr] = Wr.result), Vr()
          }, Wr.readAsText(or[rr])
        }
        return !0
      } {
        let or = Wr.dataTransfer.getData("Text");
        if (or) return wm(rr, Wr, or, !0), !0
      }
      return !1
    }, Dm.paste = (rr, Wr) => {
      if (rr.state.readOnly) return !0;
      rr.observer.flush();
      let or = Km ? null : Wr.clipboardData;
      return or ? (lm(rr, or.getData("text/plain") || or.getData("text/uri-list")), !0) : (function(rr) {
        let Wr = rr.dom.parentNode;
        if (!Wr) return;
        let or = Wr.appendChild(document.createElement("textarea"));
        or.style.cssText = "position: fixed; left: -10000px; top: 10px", or.focus(), setTimeout((() => {
          rr.focus(), or.remove(), lm(rr, or.value)
        }), 50)
      }(rr), !1)
    };
    let Om = null;
    Dm.copy = Dm.cut = (rr, Wr) => {
      if (!Mr(rr.contentDOM, rr.observer.selectionRange)) return !1;
      let {
        text: or,
        zS: mr,
        linewise: xr
      } = function(rr) {
        let Wr = [],
          or = [],
          mr = !1;
        for (let xr of rr.selection.zS) xr.empty || (Wr.push(rr.sliceDoc(xr.from, xr.to)), or.push(xr));
        if (!Wr.length) {
          let xr = -1;
          for (let {
              from: mr
            }
            of rr.selection.zS) {
            let Vr = rr.doc.lineAt(mr);
            Vr.number > xr && (Wr.push(Vr.text), or.push({
              from: Vr.from,
              to: Math.min(rr.doc.length, Vr.to + 1)
            })), xr = Vr.number
          }
          mr = !0
        }
        return {
          text: Lm(rr, eW, Wr.join(rr.lineBreak)),
          zS: or,
          linewise: mr
        }
      }(rr.state);
      if (!or && !xr) return !1;
      Om = xr ? or : null, "cut" != Wr.type || rr.state.readOnly || rr.dispatch({
        changes: mr,
        scrollIntoView: !0,
        userEvent: "delete.cut"
      });
      let Vr = Km ? null : Wr.clipboardData;
      return Vr ? (Vr.clearData(), Vr.setData("text/plain", or), !0) : (function(rr, Wr) {
        let or = rr.dom.parentNode;
        if (!or) return;
        let mr = or.appendChild(document.createElement("textarea"));
        mr.style.cssText = "position: fixed; left: -10000px; top: 10px", mr.value = Wr, mr.focus(), mr.selectionEnd = Wr.length, mr.selectionStart = 0, setTimeout((() => {
          mr.remove(), rr.focus()
        }), 50)
      }(rr, or), !1)
    };
    const km = mr.c.define();

    function hm(rr, Wr) {
      let or = [];
      for (let mr of rr.facet(GW)) {
        let xr = mr(rr, Wr);
        xr && or.push(xr)
      }
      return or.length ? rr.update({
        effects: or,
        annotations: km.of(!0)
      }) : null
    }

    function cm(rr) {
      setTimeout((() => {
        let Wr = rr.hasFocus;
        if (Wr != rr.inputState.notifiedFocused) {
          let or = hm(rr.state, Wr);
          or ? rr.dispatch(or) : rr.update([])
        }
      }), 10)
    }
    pm.focus = rr => {
      rr.inputState.lastFocusTime = Date.now(), rr.scrollDOM.scrollTop || !rr.inputState.lastScrollTop && !rr.inputState.lastScrollLeft || (rr.scrollDOM.scrollTop = rr.inputState.lastScrollTop, rr.scrollDOM.scrollLeft = rr.inputState.lastScrollLeft), cm(rr)
    }, pm.blur = rr => {
      rr.observer.clearSelectionRange(), cm(rr)
    }, pm.compositionstart = pm.compositionupdate = rr => {
      rr.observer.editContext || (null == rr.inputState.compositionFirstChange && (rr.inputState.compositionFirstChange = !0), rr.inputState.composing < 0 && (rr.inputState.composing = 0))
    }, pm.compositionend = rr => {
      rr.observer.editContext || (rr.inputState.composing = -1, rr.inputState.compositionEndedAt = Date.now(), rr.inputState.compositionPendingKey = !0, rr.inputState.compositionPendingChange = rr.observer.pendingRecords().length > 0, rr.inputState.compositionFirstChange = null, Qr.chrome && Qr.android ? rr.observer.flushSoon() : rr.inputState.compositionPendingChange ? Promise.resolve().then((() => rr.observer.flush())) : setTimeout((() => {
        rr.inputState.composing < 0 && rr.docView.hasComposition && rr.update([])
      }), 50))
    }, pm.contextmenu = rr => {
      rr.inputState.lastContextMenu = Date.now()
    }, Dm.beforeinput = (rr, Wr) => {
      var or, mr;
      if ("insertText" != Wr.inputType && "insertCompositionText" != Wr.inputType || (rr.inputState.insertingText = Wr.data, rr.inputState.insertingTextAt = Date.now()), "insertReplacementText" == Wr.inputType && rr.observer.editContext) {
        let mr = null === (or = Wr.dataTransfer) || void 0 === or ? void 0 : or.getData("text/plain"),
          xr = Wr.getTargetRanges();
        if (mr && xr.length) {
          let Wr = xr[0],
            or = rr.posAtDOM(Wr.startContainer, Wr.startOffset),
            Vr = rr.posAtDOM(Wr.endContainer, Wr.endOffset);
          return dm(rr, {
            from: or,
            to: Vr,
            insert: rr.state.toText(mr)
          }, null), !0
        }
      }
      let xr;
      if (Qr.chrome && Qr.android && (xr = Em.find((rr => rr.inputType == Wr.inputType))) && (rr.observer.delayAndroidKey(xr.key, xr.keyCode), "Backspace" == xr.key || "Delete" == xr.key)) {
        let Wr = (null === (mr = window.visualViewport) || void 0 === mr ? void 0 : mr.height) || 0;
        setTimeout((() => {
          var or;
          ((null === (or = window.visualViewport) || void 0 === or ? void 0 : or.height) || 0) > Wr + 10 && rr.hasFocus && (rr.contentDOM.blur(), rr.focus())
        }), 100)
      }
      return Qr.ios && "deleteContentForward" == Wr.inputType && rr.observer.flushSoon(), Qr.safari && "insertText" == Wr.inputType && rr.inputState.composing >= 0 && setTimeout((() => pm.compositionend(rr, Wr)), 20), !1
    };
    const bm = new Set;
    const Gm = ["pre-wrap", "normal", "pre-line", "break-spaces"];
    let tm = !1;

    function em() {
      tm = !1
    }
    class Im {
      constructor(rr) {
        this.lineWrapping = rr, this.doc = mr.M.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
      }
      heightForGap(rr, Wr) {
        let or = this.doc.lineAt(Wr).number - this.doc.lineAt(rr).number + 1;
        return this.lineWrapping && (or += Math.max(0, Math.ceil((Wr - rr - or * this.lineLength * .5) / this.lineLength))), this.lineHeight * or
      }
      heightForLine(rr) {
        if (!this.lineWrapping) return this.lineHeight;
        return (1 + Math.max(0, Math.ceil((rr - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight
      }
      setDoc(rr) {
        return this.doc = rr, this
      }
      mustRefreshForWrapping(rr) {
        return Gm.indexOf(rr) > -1 != this.lineWrapping
      }
      mustRefreshForHeights(rr) {
        let Wr = !1;
        for (let or = 0; or < rr.length; or++) {
          let mr = rr[or];
          mr < 0 ? or++ : this.heightSamples[Math.floor(10 * mr)] || (Wr = !0, this.heightSamples[Math.floor(10 * mr)] = !0)
        }
        return Wr
      }
      refresh(rr, Wr, or, mr, xr, Vr) {
        let Zr = Gm.indexOf(rr) > -1,
          dr = Math.abs(Wr - this.lineHeight) > .3 || this.lineWrapping != Zr || Math.abs(or - this.charWidth) > .1;
        if (this.lineWrapping = Zr, this.lineHeight = Wr, this.charWidth = or, this.textHeight = mr, this.lineLength = xr, dr) {
          this.heightSamples = {};
          for (let rr = 0; rr < Vr.length; rr++) {
            let Wr = Vr[rr];
            Wr < 0 ? rr++ : this.heightSamples[Math.floor(10 * Wr)] = !0
          }
        }
        return dr
      }
    }
    class Mm {
      constructor(rr, Wr) {
        this.from = rr, this.heights = Wr, this.index = 0
      }
      get more() {
        return this.index < this.heights.length
      }
    }
    class Jm {
      constructor(rr, Wr, or, mr, xr) {
        this.from = rr, this.length = Wr, this.top = or, this.height = mr, this._content = xr
      }
      get type() {
        return "number" == typeof this._content ? Or.Text : Array.isArray(this._content) ? this._content : this._content.type
      }
      get to() {
        return this.from + this.length
      }
      get bottom() {
        return this.top + this.height
      }
      get widget() {
        return this._content instanceof br ? this._content.widget : null
      }
      get widgetLineBreaks() {
        return "number" == typeof this._content ? this._content : 0
      }
      join(rr) {
        let Wr = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(rr._content) ? rr._content : [rr]);
        return new Jm(this.from, this.length + rr.length, this.top, this.height + rr.height, Wr)
      }
    }
    var qm = function(rr) {
      return rr[rr.ByPos = 0] = "ByPos", rr[rr.ByHeight = 1] = "ByHeight", rr[rr.ByPosNoHeight = 2] = "ByPosNoHeight", rr
    }(qm || (qm = {}));
    const Hm = .001;
    class um {
      constructor(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.length = rr, this.height = Wr, this.flags = or
      }
      get outdated() {
        return (2 & this.flags) > 0
      }
      set outdated(rr) {
        this.flags = (rr ? 2 : 0) | -3 & this.flags
      }
      setHeight(rr) {
        this.height != rr && (Math.abs(this.height - rr) > Hm && (tm = !0), this.height = rr)
      }
      replace(rr, Wr, or) {
        return um.of(or)
      }
      decomposeLeft(rr, Wr) {
        Wr.push(this)
      }
      decomposeRight(rr, Wr) {
        Wr.push(this)
      }
      applyChanges(rr, Wr, or, mr) {
        let xr = this,
          Vr = or.doc;
        for (let Zr = mr.length - 1; Zr >= 0; Zr--) {
          let {
            fromA: dr,
            toA: Rr,
            fromB: gr,
            toB: Xr
          } = mr[Zr], nr = xr.lineAt(dr, qm.ByPosNoHeight, or.setDoc(Wr), 0, 0), Sr = nr.to >= Rr ? nr : xr.lineAt(Rr, qm.ByPosNoHeight, or, 0, 0);
          for (Xr += Sr.to - Rr, Rr = Sr.to; Zr > 0 && nr.from <= mr[Zr - 1].toA;) dr = mr[Zr - 1].fromA, gr = mr[Zr - 1].fromB, Zr--, dr < nr.from && (nr = xr.lineAt(dr, qm.ByPosNoHeight, or, 0, 0));
          gr += nr.from - dr, dr = nr.from;
          let Er = rx.build(or.setDoc(Vr), rr, gr, Xr);
          xr = Tm(xr, xr.replace(dr, Rr, Er))
        }
        return xr.updateHeight(or, 0)
      }
      static empty() {
        return new ym(0, 0, 0)
      }
      static of (rr) {
        if (1 == rr.length) return rr[0];
        let Wr = 0,
          or = rr.length,
          mr = 0,
          xr = 0;
        for (;;)
          if (Wr == or)
            if (mr > 2 * xr) {
              let xr = rr[Wr - 1];
              xr.break ? rr.splice(--Wr, 1, xr.left, null, xr.right) : rr.splice(--Wr, 1, xr.left, xr.right), or += 1 + xr.break, mr -= xr.size
            } else {
              if (!(xr > 2 * mr)) break;
              {
                let Wr = rr[or];
                Wr.break ? rr.splice(or, 1, Wr.left, null, Wr.right) : rr.splice(or, 1, Wr.left, Wr.right), or += 2 + Wr.break, xr -= Wr.size
              }
            }
        else if (mr < xr) {
          let or = rr[Wr++];
          or && (mr += or.size)
        } else {
          let Wr = rr[--or];
          Wr && (xr += Wr.size)
        }
        let Vr = 0;
        return null == rr[Wr - 1] ? (Vr = 1, Wr--) : null == rr[Wr] && (Vr = 1, or++), new Pm(um.of(rr.slice(0, Wr)), Vr, um.of(rr.slice(or)))
      }
    }

    function Tm(rr, Wr) {
      return rr == Wr ? rr : (rr.constructor != Wr.constructor && (tm = !0), Wr)
    }
    um.prototype.size = 1;
    const Ym = kr.replace({});
    class sm extends um {
      constructor(rr, Wr, or) {
        super(rr, Wr), this.deco = or, this.spaceAbove = 0
      }
      mainBlock(rr, Wr) {
        return new Jm(Wr, this.length, rr + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0)
      }
      blockAt(rr, Wr, or, mr) {
        return this.spaceAbove && rr < or + this.spaceAbove ? new Jm(mr, 0, or, this.spaceAbove, Ym) : this.mainBlock(or, mr)
      }
      lineAt(rr, Wr, or, mr, xr) {
        let Vr = this.mainBlock(mr, xr);
        return this.spaceAbove ? this.blockAt(0, or, mr, xr).join(Vr) : Vr
      }
      forEachLine(rr, Wr, or, mr, xr, Vr) {
        rr <= xr + this.length && Wr >= xr && Vr(this.lineAt(0, qm.ByPos, or, mr, xr))
      }
      setMeasuredHeight(rr) {
        let Wr = rr.heights[rr.index++];
        Wr < 0 ? (this.spaceAbove = -Wr, Wr = rr.heights[rr.index++]) : this.spaceAbove = 0, this.setHeight(Wr)
      }
      updateHeight(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          or = arguments.length > 3 ? arguments[3] : void 0;
        return or && or.from <= Wr && or.more && this.setMeasuredHeight(or), this.outdated = !1, this
      }
      toString() {
        return `block(${this.length})`
      }
    }
    class ym extends sm {
      constructor(rr, Wr, or) {
        super(rr, Wr, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = or
      }
      mainBlock(rr, Wr) {
        return new Jm(Wr, this.length, rr + this.spaceAbove, this.height - this.spaceAbove, this.breaks)
      }
      replace(rr, Wr, or) {
        let mr = or[0];
        return 1 == or.length && (mr instanceof ym || mr instanceof im && 4 & mr.flags) && Math.abs(this.length - mr.length) < 10 ? (mr instanceof im ? mr = new ym(mr.length, this.height, this.spaceAbove) : mr.height = this.height, this.outdated || (mr.outdated = !1), mr) : um.of(or)
      }
      updateHeight(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          mr = arguments.length > 3 ? arguments[3] : void 0;
        return mr && mr.from <= Wr && mr.more ? this.setMeasuredHeight(mr) : (or || this.outdated) && (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, rr.heightForLine(this.length - this.collapsed)) + this.breaks * rr.lineHeight)), this.outdated = !1, this
      }
      toString() {
        return `line(${this.length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`
      }
    }
    class im extends um {
      constructor(rr) {
        super(rr, 0)
      }
      heightMetrics(rr, Wr) {
        let or, mr = rr.doc.lineAt(Wr).number,
          xr = rr.doc.lineAt(Wr + this.length).number,
          Vr = xr - mr + 1,
          Zr = 0;
        if (rr.lineWrapping) {
          let Wr = Math.min(this.height, rr.lineHeight * Vr);
          or = Wr / Vr, this.length > Vr + 1 && (Zr = (this.height - Wr) / (this.length - Vr - 1))
        } else or = this.height / Vr;
        return {
          firstLine: mr,
          lastLine: xr,
          perLine: or,
          perChar: Zr
        }
      }
      blockAt(rr, Wr, or, mr) {
        let {
          firstLine: xr,
          lastLine: Vr,
          perLine: Zr,
          perChar: dr
        } = this.heightMetrics(Wr, mr);
        if (Wr.lineWrapping) {
          let xr = mr + (rr < Wr.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (rr - or) / this.height)) * this.length)),
            Vr = Wr.doc.lineAt(xr),
            Rr = Zr + Vr.length * dr,
            gr = Math.max(or, rr - Rr / 2);
          return new Jm(Vr.from, Vr.length, gr, Rr, 0)
        } {
          let mr = Math.max(0, Math.min(Vr - xr, Math.floor((rr - or) / Zr))),
            {
              from: dr,
              length: Rr
            } = Wr.doc.line(xr + mr);
          return new Jm(dr, Rr, or + Zr * mr, Zr, 0)
        }
      }
      lineAt(rr, Wr, or, mr, xr) {
        if (Wr == qm.ByHeight) return this.blockAt(rr, or, mr, xr);
        if (Wr == qm.ByPosNoHeight) {
          let {
            from: Wr,
            to: mr
          } = or.doc.lineAt(rr);
          return new Jm(Wr, mr - Wr, 0, 0, 0)
        }
        let {
          firstLine: Vr,
          perLine: Zr,
          perChar: dr
        } = this.heightMetrics(or, xr), Rr = or.doc.lineAt(rr), gr = Zr + Rr.length * dr, Xr = Rr.number - Vr, nr = mr + Zr * Xr + dr * (Rr.from - xr - Xr);
        return new Jm(Rr.from, Rr.length, Math.max(mr, Math.min(nr, mr + this.height - gr)), gr, 0)
      }
      forEachLine(rr, Wr, or, mr, xr, Vr) {
        rr = Math.max(rr, xr), Wr = Math.min(Wr, xr + this.length);
        let {
          firstLine: Zr,
          perLine: dr,
          perChar: Rr
        } = this.heightMetrics(or, xr);
        for (let gr = rr, Xr = mr; gr <= Wr;) {
          let Wr = or.doc.lineAt(gr);
          if (gr == rr) {
            let or = Wr.number - Zr;
            Xr += dr * or + Rr * (rr - xr - or)
          }
          let mr = dr + Rr * Wr.length;
          Vr(new Jm(Wr.from, Wr.length, Xr, mr, 0)), Xr += mr, gr = Wr.to + 1
        }
      }
      replace(rr, Wr, or) {
        let mr = this.length - Wr;
        if (mr > 0) {
          let rr = or[or.length - 1];
          rr instanceof im ? or[or.length - 1] = new im(rr.length + mr) : or.push(null, new im(mr - 1))
        }
        if (rr > 0) {
          let Wr = or[0];
          Wr instanceof im ? or[0] = new im(rr + Wr.length) : or.unshift(new im(rr - 1), null)
        }
        return um.of(or)
      }
      decomposeLeft(rr, Wr) {
        Wr.push(new im(rr - 1), null)
      }
      decomposeRight(rr, Wr) {
        Wr.push(null, new im(this.length - rr - 1))
      }
      updateHeight(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          mr = arguments.length > 3 ? arguments[3] : void 0,
          xr = Wr + this.length;
        if (mr && mr.from <= Wr + this.length && mr.more) {
          let or = [],
            Vr = Math.max(Wr, mr.from),
            Zr = -1;
          for (mr.from > Wr && or.push(new im(mr.from - Wr - 1).updateHeight(rr, Wr)); Vr <= xr && mr.more;) {
            let Wr = rr.doc.lineAt(Vr).length;
            or.length && or.push(null);
            let xr = mr.heights[mr.index++],
              dr = 0;
            xr < 0 && (dr = -xr, xr = mr.heights[mr.index++]), -1 == Zr ? Zr = xr : Math.abs(xr - Zr) >= Hm && (Zr = -2);
            let Rr = new ym(Wr, xr, dr);
            Rr.outdated = !1, or.push(Rr), Vr += Wr + 1
          }
          Vr <= xr && or.push(null, new im(xr - Vr).updateHeight(rr, Vr));
          let dr = um.of(or);
          return (Zr < 0 || Math.abs(dr.height - this.height) >= Hm || Math.abs(Zr - this.heightMetrics(rr, Wr).perLine) >= Hm) && (tm = !0), Tm(this, dr)
        }
        return (or || this.outdated) && (this.setHeight(rr.heightForGap(Wr, Wr + this.length)), this.outdated = !1), this
      }
      toString() {
        return `gap(${this.length})`
      }
    }
    class Pm extends um {
      constructor(rr, Wr, or) {
        super(rr.length + Wr + or.length, rr.height + or.height, Wr | (rr.outdated || or.outdated ? 2 : 0)), this.left = rr, this.right = or, this.size = rr.size + or.size
      }
      get break() {
        return 1 & this.flags
      }
      blockAt(rr, Wr, or, mr) {
        let xr = or + this.left.height;
        return rr < xr ? this.left.blockAt(rr, Wr, or, mr) : this.right.blockAt(rr, Wr, xr, mr + this.left.length + this.break)
      }
      lineAt(rr, Wr, or, mr, xr) {
        let Vr = mr + this.left.height,
          Zr = xr + this.left.length + this.break,
          dr = Wr == qm.ByHeight ? rr < Vr : rr < Zr,
          Rr = dr ? this.left.lineAt(rr, Wr, or, mr, xr) : this.right.lineAt(rr, Wr, or, Vr, Zr);
        if (this.break || (dr ? Rr.to < Zr : Rr.from > Zr)) return Rr;
        let gr = Wr == qm.ByPosNoHeight ? qm.ByPosNoHeight : qm.ByPos;
        return dr ? Rr.join(this.right.lineAt(Zr, gr, or, Vr, Zr)) : this.left.lineAt(Zr, gr, or, mr, xr).join(Rr)
      }
      forEachLine(rr, Wr, or, mr, xr, Vr) {
        let Zr = mr + this.left.height,
          dr = xr + this.left.length + this.break;
        if (this.break) rr < dr && this.left.forEachLine(rr, Wr, or, mr, xr, Vr), Wr >= dr && this.right.forEachLine(rr, Wr, or, Zr, dr, Vr);
        else {
          let Rr = this.lineAt(dr, qm.ByPos, or, mr, xr);
          rr < Rr.from && this.left.forEachLine(rr, Rr.from - 1, or, mr, xr, Vr), Rr.to >= rr && Rr.from <= Wr && Vr(Rr), Wr > Rr.to && this.right.forEachLine(Rr.to + 1, Wr, or, Zr, dr, Vr)
        }
      }
      replace(rr, Wr, or) {
        let mr = this.left.length + this.break;
        if (Wr < mr) return this.balanced(this.left.replace(rr, Wr, or), this.right);
        if (rr > this.left.length) return this.balanced(this.left, this.right.replace(rr - mr, Wr - mr, or));
        let xr = [];
        rr > 0 && this.decomposeLeft(rr, xr);
        let Vr = xr.length;
        for (let Zr of or) xr.push(Zr);
        if (rr > 0 && jm(xr, Vr - 1), Wr < this.length) {
          let rr = xr.length;
          this.decomposeRight(Wr, xr), jm(xr, rr)
        }
        return um.of(xr)
      }
      decomposeLeft(rr, Wr) {
        let or = this.left.length;
        if (rr <= or) return this.left.decomposeLeft(rr, Wr);
        Wr.push(this.left), this.break && (or++, rr >= or && Wr.push(null)), rr > or && this.right.decomposeLeft(rr - or, Wr)
      }
      decomposeRight(rr, Wr) {
        let or = this.left.length,
          mr = or + this.break;
        if (rr >= mr) return this.right.decomposeRight(rr - mr, Wr);
        rr < or && this.left.decomposeRight(rr, Wr), this.break && rr < mr && Wr.push(null), Wr.push(this.right)
      }
      balanced(rr, Wr) {
        return rr.size > 2 * Wr.size || Wr.size > 2 * rr.size ? um.of(this.break ? [rr, null, Wr] : [rr, Wr]) : (this.left = Tm(this.left, rr), this.right = Tm(this.right, Wr), this.setHeight(rr.height + Wr.height), this.outdated = rr.outdated || Wr.outdated, this.size = rr.size + Wr.size, this.length = rr.length + this.break+Wr.length, this)
      }
      updateHeight(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          mr = arguments.length > 3 ? arguments[3] : void 0,
          {
            left: xr,
            right: Vr
          } = this,
          Zr = Wr + xr.length + this.break,
          dr = null;
        return mr && mr.from <= Wr + xr.length && mr.more ? dr = xr = xr.updateHeight(rr, Wr, or, mr) : xr.updateHeight(rr, Wr, or), mr && mr.from <= Zr + Vr.length && mr.more ? dr = Vr = Vr.updateHeight(rr, Zr, or, mr) : Vr.updateHeight(rr, Zr, or), dr ? this.balanced(xr, Vr) : (this.height = this.left.height + this.right.height, this.outdated = !1, this)
      }
      toString() {
        return this.left + (this.break ? " " : "-") + this.right
      }
    }

    function jm(rr, Wr) {
      let or, mr;
      null == rr[Wr] && (or = rr[Wr - 1]) instanceof im && (mr = rr[Wr + 1]) instanceof im && rr.splice(Wr - 1, 3, new im(or.length + 1 + mr.length))
    }
    class rx {
      constructor(rr, Wr) {
        this.pos = rr, this.oracle = Wr, this.nodes = [], this.lineStart = -1, this.lineEnd = -1, this.covering = null, this.writtenTo = rr
      }
      get isCovered() {
        return this.covering && this.nodes[this.nodes.length - 1] == this.covering
      }
      span(rr, Wr) {
        if (this.lineStart > -1) {
          let rr = Math.min(Wr, this.lineEnd),
            or = this.nodes[this.nodes.length - 1];
          or instanceof ym ? or.length += rr - this.pos : (rr > this.pos || !this.isCovered) && this.nodes.push(new ym(rr - this.pos, -1, 0)), this.writtenTo = rr, Wr > rr && (this.nodes.push(null), this.writtenTo++, this.lineStart = -1)
        }
        this.pos = Wr
      }
      point(rr, Wr, or) {
        if (rr < Wr || or.heightRelevant) {
          let mr = or.widget ? or.widget.estimatedHeight : 0,
            xr = or.widget ? or.widget.lineBreaks : 0;
          mr < 0 && (mr = this.oracle.lineHeight);
          let Vr = Wr - rr;
          or.block ? this.rVr(new sm(Vr, mr, or)) : (Vr || xr || mr >= 5) && this.addLineDeco(mr, xr, Vr)
        } else Wr > rr && this.span(rr, Wr);
        this.lineEnd > -1 && this.lineEnd < this.pos && (this.lineEnd = this.oracle.doc.lineAt(this.pos).to)
      }
      enterLine() {
        if (this.lineStart > -1) return;
        let {
          from: rr,
          to: Wr
        } = this.oracle.doc.lineAt(this.pos);
        this.lineStart = rr, this.lineEnd = Wr, this.writtenTo < rr && ((this.writtenTo < rr - 1 || null == this.nodes[this.nodes.length - 1]) && this.nodes.push(this.blankContent(this.writtenTo, rr - 1)), this.nodes.push(null)), this.pos > rr && this.nodes.push(new ym(this.pos - rr, -1, 0)), this.writtenTo = this.pos
      }
      blankContent(rr, Wr) {
        let or = new im(Wr - rr);
        return this.oracle.doc.lineAt(rr).to == Wr && (or.flags |= 4), or
      }
      ensureLine() {
        this.enterLine();
        let rr = this.nodes.length ? this.nodes[this.nodes.length - 1] : null;
        if (rr instanceof ym) return rr;
        let Wr = new ym(0, -1, 0);
        return this.nodes.push(Wr), Wr
      }
      rVr(rr) {
        this.enterLine();
        let Wr = rr.deco;
        Wr && Wr.startSide > 0 && !this.isCovered && this.ensureLine(), this.nodes.push(rr), this.writtenTo = this.pos = this.pos + rr.length, Wr && Wr.endSide > 0 && (this.covering = rr)
      }
      addLineDeco(rr, Wr, or) {
        let mr = this.ensureLine();
        mr.length += or, mr.collapsed += or, mr.widgetHeight = Math.max(mr.widgetHeight, rr), mr.breaks += Wr, this.writtenTo = this.pos = this.pos + or
      }
      finish(rr) {
        let Wr = 0 == this.nodes.length ? null : this.nodes[this.nodes.length - 1];
        !(this.lineStart > -1) || Wr instanceof ym || this.isCovered ? (this.writtenTo < this.pos || null == Wr) && this.nodes.push(this.blankContent(this.writtenTo, this.pos)) : this.nodes.push(new ym(0, -1, 0));
        let or = rr;
        for (let mr of this.nodes) mr instanceof ym && mr.updateHeight(this.oracle, or), or += mr ? mr.length : 1;
        return this.nodes
      }
      static build(rr, Wr, or, xr) {
        let Vr = new rx(or, rr);
        return mr.E.spans(Wr, or, xr, Vr, 0), Vr.finish(or)
      }
    }
    class Wx {
      constructor() {
        this.changes = []
      }
      compareRange() {}
      comparePoint(rr, Wr, or, mr) {
        (rr < Wr || or && or.heightRelevant || mr && mr.heightRelevant) && tr(rr, Wr, this.changes, 5)
      }
    }

    function ox(rr, Wr) {
      let or = rr.getBoundingClientRect(),
        mr = rr.ownerDocument,
        xr = mr.defaultView || window,
        Vr = Math.max(0, or.left),
        Zr = Math.min(xr.innerWidth, or.right),
        dr = Math.max(0, or.top),
        Rr = Math.min(xr.innerHeight, or.bottom);
      for (let gr = rr.parentNode; gr && gr != mr.body;)
        if (1 == gr.nodeType) {
          let Wr = gr,
            or = window.getComputedStyle(Wr);
          if ((Wr.scrollHeight > Wr.clientHeight || Wr.scrollWidth > Wr.clientWidth) && "visible" != or.overflow) {
            let or = Wr.getBoundingClientRect();
            Vr = Math.max(Vr, or.left), Zr = Math.min(Zr, or.right), dr = Math.max(dr, or.top), Rr = Math.min(gr == rr.parentNode ? xr.innerHeight : Rr, or.bottom)
          }
          gr = "absolute" == or.position || "fixed" == or.position ? Wr.offsetParent : Wr.parentNode
        } else {
          if (11 != gr.nodeType) break;
          gr = gr.host
        } return {
        left: Vr - or.left,
        right: Math.max(Vr, Zr) - or.left,
        top: dr - (or.top + Wr),
        bottom: Math.max(dr, Rr) - (or.top + Wr)
      }
    }

    function mx(rr, Wr) {
      let or = rr.getBoundingClientRect();
      return {
        left: 0,
        right: or.right - or.left,
        top: Wr,
        bottom: or.bottom - (or.top + Wr)
      }
    }
    class xx {
      constructor(rr, Wr, or, mr) {
        this.from = rr, this.to = Wr, this.size = or, this.displaySize = mr
      }
      static same(rr, Wr) {
        if (rr.length != Wr.length) return !1;
        for (let or = 0; or < rr.length; or++) {
          let mr = rr[or],
            xr = Wr[or];
          if (mr.from != xr.from || mr.to != xr.to || mr.size != xr.size) return !1
        }
        return !0
      }
      draw(rr, Wr) {
        return kr.replace({
          widget: new Vx(this.displaySize * (Wr ? rr.scaleY : rr.scaleX), Wr)
        }).range(this.from, this.to)
      }
    }
    class Vx extends wr {
      constructor(rr, Wr) {
        super(), this.size = rr, this.vertical = Wr
      }
      eq(rr) {
        return rr.size == this.size && rr.vertical == this.vertical
      }
      toDOM() {
        let rr = document.createElement("div");
        return this.vertical ? rr.style.height = this.size + "px" : (rr.style.width = this.size + "px", rr.style.height = "2px", rr.style.display = "inline-block"), rr
      }
      get estimatedHeight() {
        return this.vertical ? this.size : -1
      }
    }
    class Zx {
      constructor(rr, Wr) {
        this.view = rr, this.state = Wr, this.pixelViewport = {
          left: 0,
          right: window.innerWidth,
          top: 0,
          bottom: 0
        }, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos = 0, this.scrollAnchorHeight = -1, this.scaler = Xx, this.scrollTarget = null, this.printing = !1, this.mustMeasureContent = !0, this.defaultTextDirection = gW.LTR, this.Pxr = [], this.mustEnforceCursorAssoc = !1;
        let or = Wr.facet(jW).some((rr => "function" != typeof rr && "cm-lineWrapping" == rr.class));
        this.heightOracle = new Im(or), this.stateDeco = nx(Wr), this.heightMap = um.empty().applyChanges(this.stateDeco, mr.M.empty, this.heightOracle.setDoc(Wr.doc), [new Xo(0, 0, 0, Wr.doc.length)]);
        for (let mr = 0; mr < 2 && (this.viewport = this.getViewport(0, null), this.updateForViewport()); mr++);
        this.updateViewportLines(), this.lineGaps = this.ensureLineGaps([]), this.lineGapDeco = kr.set(this.lineGaps.map((rr => rr.draw(this, !1)))), this.scrollParent = rr.scrollDOM, this.computeVisibleRanges()
      }
      updateForViewport() {
        let rr = [this.viewport],
          {
            main: Wr
          } = this.state.selection;
        for (let or = 0; or <= 1; or++) {
          let mr = or ? Wr.head : Wr.anchor;
          if (!rr.some((rr => {
              let {
                from: Wr,
                to: or
              } = rr;
              return mr >= Wr && mr <= or
            }))) {
            let {
              from: Wr,
              to: or
            } = this.lineBlockAt(mr);
            rr.push(new dx(Wr, or))
          }
        }
        return this.viewports = rr.sort(((rr, Wr) => rr.from - Wr.from)), this.updateScaler()
      }
      updateScaler() {
        let rr = this.scaler;
        return this.scaler = this.heightMap.height <= 7e6 ? Xx : new Sx(this.heightOracle, this.heightMap, this.viewports), rr.eq(this.scaler) ? 0 : 2
      }
      updateViewportLines() {
        this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (rr => {
          this.viewportLines.push(Ex(rr, this.scaler))
        }))
      }
      update(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.state = rr.state;
        let or = this.stateDeco;
        this.stateDeco = nx(this.state);
        let xr = rr.changedRanges,
          Vr = Xo.extendWithRanges(xr, function(rr, Wr, or) {
            let xr = new Wx;
            return mr.E.compare(rr, Wr, or, xr, 0), xr.changes
          }(or, this.stateDeco, rr ? rr.changes : mr.ChangeSet.empty(this.state.doc.length))),
          Zr = this.heightMap.height,
          dr = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset);
        em(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, rr.startState.doc, this.heightOracle.setDoc(this.state.doc), Vr), (this.heightMap.height != Zr || tm) && (rr.flags |= 2), dr ? (this.scrollAnchorPos = rr.changes.mapPos(dr.from, -1), this.scrollAnchorHeight = dr.top) : (this.scrollAnchorPos = -1, this.scrollAnchorHeight = Zr);
        let Rr = Vr.length ? this.mapViewport(this.viewport, rr.changes) : this.viewport;
        (Wr && (Wr.range.head < Rr.from || Wr.range.head > Rr.to) || !this.viewportIsAppropriate(Rr)) && (Rr = this.getViewport(0, Wr));
        let gr = Rr.from != this.viewport.from || Rr.to != this.viewport.to;
        this.viewport = Rr, rr.flags |= this.updateForViewport(), (gr || !rr.changes.empty || 2 & rr.flags) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, rr.changes))), rr.flags |= this.computeVisibleRanges(rr.changes), Wr && (this.scrollTarget = Wr), !this.mustEnforceCursorAssoc && (rr.selectionSet || rr.focusChanged) && rr.view.lineWrapping && rr.state.selection.main.empty && rr.state.selection.main.assoc && !rr.state.facet(vW) && (this.mustEnforceCursorAssoc = !0)
      }
      measure() {
        let {
          view: rr
        } = this, Wr = rr.contentDOM, or = window.getComputedStyle(Wr), xr = this.heightOracle, Vr = or.whiteSpace;
        this.defaultTextDirection = "rtl" == or.direction ? gW.RTL : gW.LTR;
        let Zr = this.heightOracle.mustRefreshForWrapping(Vr) || "refresh" === this.mustMeasureContent,
          dr = Wr.getBoundingClientRect(),
          Rr = Zr || this.mustMeasureContent || this.contentDOMHeight != dr.height;
        this.contentDOMHeight = dr.height, this.mustMeasureContent = !1;
        let gr = 0,
          Xr = 0;
        if (dr.width && dr.height) {
          let {
            scaleX: rr,
            scaleY: or
          } = ir(Wr, dr);
          (rr > .005 && Math.abs(this.scaleX - rr) > .005 || or > .005 && Math.abs(this.scaleY - or) > .005) && (this.scaleX = rr, this.scaleY = or, gr |= 16, Zr = Rr = !0)
        }
        let nr = (parseInt(or.paddingTop) || 0) * this.scaleY,
          Sr = (parseInt(or.paddingBottom) || 0) * this.scaleY;
        this.paddingTop == nr && this.paddingBottom == Sr || (this.paddingTop = nr, this.paddingBottom = Sr, gr |= 18), this.editorWidth != rr.scrollDOM.clientWidth && (xr.lineWrapping && (Rr = !0), this.editorWidth = rr.scrollDOM.clientWidth, gr |= 16);
        let Er = Pr(this.view.contentDOM, !1).y;
        Er != this.scrollParent && (this.scrollParent = Er, this.scrollAnchorHeight = -1, this.scrollOffset = 0);
        let Br = this.getScrollOffset();
        this.scrollOffset != Br && (this.scrollAnchorHeight = -1, this.scrollOffset = Br), this.scrolledToBottom = VW(this.scrollParent || rr.win);
        let Nr = (this.printing ? mx : ox)(Wr, this.paddingTop),
          Ur = Nr.top - this.pixelViewport.top,
          zr = Nr.bottom - this.pixelViewport.bottom;
        this.pixelViewport = Nr;
        let Dr = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left;
        if (Dr != this.inView && (this.inView = Dr, Dr && (Rr = !0)), !this.inView && !this.scrollTarget && ! function(rr) {
            let Wr = rr.getBoundingClientRect(),
              or = rr.ownerDocument.defaultView || window;
            return Wr.left < or.innerWidth && Wr.right > 0 && Wr.top < or.innerHeight && Wr.bottom > 0
          }(rr.dom)) return 0;
        let pr = dr.width;
        if (this.contentDOMWidth == pr && this.editorHeight == rr.scrollDOM.clientHeight || (this.contentDOMWidth = dr.width, this.editorHeight = rr.scrollDOM.clientHeight, gr |= 16), Rr) {
          let Wr = rr.docView.measureVisibleLineHeights(this.viewport);
          if (xr.mustRefreshForHeights(Wr) && (Zr = !0), Zr || xr.lineWrapping && Math.abs(pr - this.contentDOMWidth) > xr.charWidth) {
            let {
              lineHeight: or,
              charWidth: mr,
              textHeight: dr
            } = rr.docView.measureTextSize();
            Zr = or > 0 && xr.refresh(Vr, or, mr, dr, Math.max(5, pr / mr), Wr), Zr && (rr.docView.minWidth = 0, gr |= 16)
          }
          Ur > 0 && zr > 0 ? Xr = Math.max(Ur, zr) : Ur < 0 && zr < 0 && (Xr = Math.min(Ur, zr)), em();
          for (let or of this.viewports) {
            let Vr = or.from == this.viewport.from ? Wr : rr.docView.measureVisibleLineHeights(or);
            this.heightMap = (Zr ? um.empty().applyChanges(this.stateDeco, mr.M.empty, this.heightOracle, [new Xo(0, 0, 0, rr.state.doc.length)]) : this.heightMap).updateHeight(xr, 0, Zr, new Mm(or.from, Vr))
          }
          tm && (gr |= 2)
        }
        let Kr = !this.viewportIsAppropriate(this.viewport, Xr) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
        return Kr && (2 & gr && (gr |= this.updateScaler()), this.viewport = this.getViewport(Xr, this.scrollTarget), gr |= this.updateForViewport()), (2 & gr || Kr) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(Zr ? [] : this.lineGaps, rr)), gr |= this.computeVisibleRanges(), this.mustEnforceCursorAssoc && (this.mustEnforceCursorAssoc = !1, rr.docView.enforceCursorAssoc()), gr
      }
      get visibleTop() {
        return this.scaler.fromDOM(this.pixelViewport.top)
      }
      get visibleBottom() {
        return this.scaler.fromDOM(this.pixelViewport.bottom)
      }
      getViewport(rr, Wr) {
        let or = .5 - Math.max(-.5, Math.min(.5, rr / 1e3 / 2)),
          mr = this.heightMap,
          xr = this.heightOracle,
          {
            visibleTop: Vr,
            visibleBottom: Zr
          } = this,
          dr = new dx(mr.lineAt(Vr - 1e3 * or, qm.ByHeight, xr, 0, 0).from, mr.lineAt(Zr + 1e3 * (1 - or), qm.ByHeight, xr, 0, 0).to);
        if (Wr) {
          let {
            head: rr
          } = Wr.range;
          if (rr < dr.from || rr > dr.to) {
            let or, Vr = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top),
              Zr = mr.lineAt(rr, qm.ByPos, xr, 0, 0);
            or = "center" == Wr.y ? (Zr.top + Zr.bottom) / 2 - Vr / 2 : "start" == Wr.y || "nearest" == Wr.y && rr < dr.from ? Zr.top : Zr.bottom - Vr, dr = new dx(mr.lineAt(or - 500, qm.ByHeight, xr, 0, 0).from, mr.lineAt(or + Vr + 500, qm.ByHeight, xr, 0, 0).to)
          }
        }
        return dr
      }
      mapViewport(rr, Wr) {
        let or = Wr.mapPos(rr.from, -1),
          mr = Wr.mapPos(rr.to, 1);
        return new dx(this.heightMap.lineAt(or, qm.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(mr, qm.ByPos, this.heightOracle, 0, 0).to)
      }
      viewportIsAppropriate(rr) {
        let {
          from: Wr,
          to: or
        } = rr, mr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!this.inView) return !0;
        let {
          top: xr
        } = this.heightMap.lineAt(Wr, qm.ByPos, this.heightOracle, 0, 0), {
          bottom: Vr
        } = this.heightMap.lineAt(or, qm.ByPos, this.heightOracle, 0, 0), {
          visibleTop: Zr,
          visibleBottom: dr
        } = this;
        return (0 == Wr || xr <= Zr - Math.max(10, Math.min(-mr, 250))) && (or == this.state.doc.length || Vr >= dr + Math.max(10, Math.min(mr, 250))) && xr > Zr - 2e3 && Vr < dr + 2e3
      }
      mapLineGaps(rr, Wr) {
        if (!rr.length || Wr.empty) return rr;
        let or = [];
        for (let mr of rr) Wr.touchesRange(mr.from, mr.to) || or.push(new xx(Wr.mapPos(mr.from), Wr.mapPos(mr.to), mr.size, mr.displaySize));
        return or
      }
      ensureLineGaps(rr, Wr) {
        let or = this.heightOracle.lineWrapping,
          xr = or ? 1e4 : 2e3,
          Vr = xr >> 1,
          Zr = xr << 1;
        if (this.defaultTextDirection != gW.LTR && !or) return [];
        let dr = [],
          Rr = (xr, Zr, gr, Xr) => {
            if (Zr - xr < Vr) return;
            let nr = this.state.selection.main,
              Sr = [nr.from];
            nr.empty || Sr.push(nr.to);
            for (let rr of Sr)
              if (rr > xr && rr < Zr) return Rr(xr, rr - 10, gr, Xr), void Rr(rr + 10, Zr, gr, Xr);
            let Er = function(rr, Wr) {
              for (let or of rr)
                if (Wr(or)) return or;
              return
            }(rr, (rr => rr.from >= gr.from && rr.to <= gr.to && Math.abs(rr.from - xr) < Vr && Math.abs(rr.to - Zr) < Vr && !Sr.some((Wr => rr.from < Wr && rr.to > Wr))));
            if (!Er) {
              if (Zr < gr.to && Wr && or && Wr.Pxr.some((rr => rr.from <= Zr && rr.to >= Zr))) {
                let rr = Wr.moveToLineBoundary(mr.n.cursor(Zr), !1, !0).head;
                rr > xr && (Zr = rr)
              }
              let rr = this.gapSize(gr, xr, Zr, Xr);
              Er = new xx(xr, Zr, rr, or || rr < 2e6 ? rr : 2e6)
            }
            dr.push(Er)
          },
          gr = Wr => {
            if (Wr.length < Zr || Wr.type != Or.Text) return;
            let Vr = function(rr, Wr, or) {
              let xr = [],
                Vr = rr,
                Zr = 0;
              mr.E.spans(or, rr, Wr, {
                span() {},
                point(rr, Wr) {
                  rr > Vr && (xr.push({
                    from: Vr,
                    to: rr
                  }), Zr += rr - Vr), Vr = Wr
                }
              }, 20), Vr < Wr && (xr.push({
                from: Vr,
                to: Wr
              }), Zr += Wr - Vr);
              return {
                total: Zr,
                zS: xr
              }
            }(Wr.from, Wr.to, this.stateDeco);
            if (Vr.total < Zr) return;
            let dr, gr, Xr = this.scrollTarget ? this.scrollTarget.range.head : null;
            if (or) {
              let rr, or, mr = xr / this.heightOracle.lineLength * this.heightOracle.lineHeight;
              if (null != Xr) {
                let xr = gx(Vr, Xr),
                  Zr = ((this.visibleBottom - this.visibleTop) / 2 + mr) / Wr.height;
                rr = xr - Zr, or = xr + Zr
              } else rr = (this.visibleTop - Wr.top - mr) / Wr.height, or = (this.visibleBottom - Wr.top + mr) / Wr.height;
              dr = Rx(Vr, rr), gr = Rx(Vr, or)
            } else {
              let or = Vr.total * this.heightOracle.charWidth,
                mr = xr * this.heightOracle.charWidth,
                Zr = 0;
              if (or > 2e6)
                for (let xr of rr) xr.from >= Wr.from && xr.from < Wr.to && xr.size != xr.displaySize && xr.from * this.heightOracle.charWidth + Zr < this.pixelViewport.left && (Zr = xr.size - xr.displaySize);
              let Rr, nr, Sr = this.pixelViewport.left + Zr,
                Er = this.pixelViewport.right + Zr;
              if (null != Xr) {
                let rr = gx(Vr, Xr),
                  Wr = ((Er - Sr) / 2 + mr) / or;
                Rr = rr - Wr, nr = rr + Wr
              } else Rr = (Sr - mr) / or, nr = (Er + mr) / or;
              dr = Rx(Vr, Rr), gr = Rx(Vr, nr)
            }
            dr > Wr.from && Rr(Wr.from, dr, Wr, Vr), gr < Wr.to && Rr(gr, Wr.to, Wr, Vr)
          };
        for (let mr of this.viewportLines) Array.isArray(mr.type) ? mr.type.forEach(gr) : gr(mr);
        return dr
      }
      gapSize(rr, Wr, or, mr) {
        let xr = gx(mr, or) - gx(mr, Wr);
        return this.heightOracle.lineWrapping ? rr.height * xr : mr.total * this.heightOracle.charWidth * xr
      }
      updateLineGaps(rr) {
        xx.same(rr, this.lineGaps) || (this.lineGaps = rr, this.lineGapDeco = kr.set(rr.map((rr => rr.draw(this, this.heightOracle.lineWrapping)))))
      }
      computeVisibleRanges(rr) {
        let Wr = this.stateDeco;
        this.lineGaps.length && (Wr = Wr.concat(this.lineGapDeco));
        let or = [];
        mr.E.spans(Wr, this.viewport.from, this.viewport.to, {
          span(rr, Wr) {
            or.push({
              from: rr,
              to: Wr
            })
          },
          point() {}
        }, 20);
        let xr = 0;
        if (or.length != this.Pxr.length) xr = 12;
        else
          for (let mr = 0; mr < or.length && !(8 & xr); mr++) {
            let Wr = this.Pxr[mr],
              Vr = or[mr];
            Wr.from == Vr.from && Wr.to == Vr.to || (xr |= 4, rr && rr.mapPos(Wr.from, -1) == Vr.from && rr.mapPos(Wr.to, 1) == Vr.to || (xr |= 8))
          }
        return this.Pxr = or, xr
      }
      lineBlockAt(rr) {
        return rr >= this.viewport.from && rr <= this.viewport.to && this.viewportLines.find((Wr => Wr.from <= rr && Wr.to >= rr)) || Ex(this.heightMap.lineAt(rr, qm.ByPos, this.heightOracle, 0, 0), this.scaler)
      }
      lineBlockAtHeight(rr) {
        return rr >= this.viewportLines[0].top && rr <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((Wr => Wr.top <= rr && Wr.bottom >= rr)) || Ex(this.heightMap.lineAt(this.scaler.fromDOM(rr), qm.ByHeight, this.heightOracle, 0, 0), this.scaler)
      }
      getScrollOffset() {
        return (this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top) * this.scaleY
      }
      scrollAnchorAt(rr) {
        let Wr = this.lineBlockAtHeight(rr + 8);
        return Wr.from >= this.viewport.from || this.viewportLines[0].top - rr > 200 ? Wr : this.viewportLines[0]
      }
      elementAtHeight(rr) {
        return Ex(this.heightMap.blockAt(this.scaler.fromDOM(rr), this.heightOracle, 0, 0), this.scaler)
      }
      get docHeight() {
        return this.scaler.toDOM(this.heightMap.height)
      }
      get contentHeight() {
        return this.docHeight + this.paddingTop + this.paddingBottom
      }
    }
    class dx {
      constructor(rr, Wr) {
        this.from = rr, this.to = Wr
      }
    }

    function Rx(rr, Wr) {
      let {
        total: or,
        zS: mr
      } = rr;
      if (Wr <= 0) return mr[0].from;
      if (Wr >= 1) return mr[mr.length - 1].to;
      let xr = Math.floor(or * Wr);
      for (let Vr = 0;; Vr++) {
        let {
          from: rr,
          to: Wr
        } = mr[Vr], or = Wr - rr;
        if (xr <= or) return rr + xr;
        xr -= or
      }
    }

    function gx(rr, Wr) {
      let or = 0;
      for (let {
          from: mr,
          to: xr
        }
        of rr.zS) {
        if (Wr <= xr) {
          or += Wr - mr;
          break
        }
        or += xr - mr
      }
      return or / rr.total
    }
    const Xx = {
      toDOM: rr => rr,
      fromDOM: rr => rr,
      scale: 1,
      eq(rr) {
        return rr == this
      }
    };

    function nx(rr) {
      let Wr = rr.facet(ro).filter((rr => "function" != typeof rr)),
        or = rr.facet(oo).filter((rr => "function" != typeof rr));
      return or.length && Wr.push(mr.E.join(or)), Wr
    }
    class Sx {
      constructor(rr, Wr, or) {
        let mr = 0,
          xr = 0,
          Vr = 0;
        this.viewports = or.map((or => {
          let {
            from: xr,
            to: Vr
          } = or, Zr = Wr.lineAt(xr, qm.ByPos, rr, 0, 0).top, dr = Wr.lineAt(Vr, qm.ByPos, rr, 0, 0).bottom;
          return mr += dr - Zr, {
            from: xr,
            to: Vr,
            top: Zr,
            bottom: dr,
            domTop: 0,
            domBottom: 0
          }
        })), this.scale = (7e6 - mr) / (Wr.height - mr);
        for (let Zr of this.viewports) Zr.domTop = Vr + (Zr.top - xr) * this.scale, Vr = Zr.domBottom = Zr.domTop + (Zr.bottom - Zr.top), xr = Zr.bottom
      }
      toDOM(rr) {
        for (let Wr = 0, or = 0, mr = 0;; Wr++) {
          let xr = Wr < this.viewports.length ? this.viewports[Wr] : null;
          if (!xr || rr < xr.top) return mr + (rr - or) * this.scale;
          if (rr <= xr.bottom) return xr.domTop + (rr - xr.top);
          or = xr.bottom, mr = xr.domBottom
        }
      }
      fromDOM(rr) {
        for (let Wr = 0, or = 0, mr = 0;; Wr++) {
          let xr = Wr < this.viewports.length ? this.viewports[Wr] : null;
          if (!xr || rr < xr.domTop) return or + (rr - mr) / this.scale;
          if (rr <= xr.domBottom) return xr.top + (rr - xr.domTop);
          or = xr.bottom, mr = xr.domBottom
        }
      }
      eq(rr) {
        return rr instanceof Sx && (this.scale == rr.scale && this.viewports.length == rr.viewports.length && this.viewports.every(((Wr, or) => Wr.from == rr.viewports[or].from && Wr.to == rr.viewports[or].to)))
      }
    }

    function Ex(rr, Wr) {
      if (1 == Wr.scale) return rr;
      let or = Wr.toDOM(rr.top),
        mr = Wr.toDOM(rr.bottom);
      return new Jm(rr.from, rr.length, or, mr - or, Array.isArray(rr._content) ? rr._content.map((rr => Ex(rr, Wr))) : rr._content)
    }
    const Bx = mr.r.define({
        combine: rr => rr.join(" ")
      }),
      Nx = mr.r.define({
        combine: rr => rr.indexOf(!0) > -1
      }),
      Ux = xr.b.newName(),
      zx = xr.b.newName(),
      Dx = xr.b.newName(),
      px = {
        "&light": "." + zx,
        "&dark": "." + Dx
      };

    function Kx(rr, Wr, or) {
      return new xr.b(Wr, {
        finish: Wr => /&/.test(Wr) ? Wr.replace(/&\w*/, (Wr => {
          if ("&" == Wr) return rr;
          if (!or || !or[Wr]) throw new RangeError(`Unsupported selector: ${Wr}`);
          return or[Wr]
        })) : rr + " " + Wr
      })
    }
    const Lx = Kx("." + Ux, {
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
      }, px),
      lx = {
        childList: !0,
        characterData: !0,
        subtree: !0,
        attributes: !0,
        characterDataOldValue: !0
      },
      Qx = Qr.ie && Qr.ie_version <= 11;
    class Fx {
      constructor(rr) {
        this.view = rr, this.active = !1, this.editContext = null, this.selectionRange = new jr, this.selectionChanged = !1, this.delayedFlush = -1, this.resizeTimeout = -1, this.queue = [], this.delayedAndroidKey = null, this.flushingAndroidKey = -1, this.lastChange = 0, this.scrollTargets = [], this.intersection = null, this.resizeScroll = null, this.intersecting = !1, this.gapIntersection = null, this.gaps = [], this.printQuery = null, this.parentCheck = -1, this.dom = rr.contentDOM, this.observer = new MutationObserver((Wr => {
          for (let rr of Wr) this.queue.push(rr);
          (Qr.ie && Qr.ie_version <= 11 || Qr.ios && rr.composing) && Wr.some((rr => "childList" == rr.type && rr.removedNodes.length || "characterData" == rr.type && rr.oldValue.length > rr.target.nodeValue.length)) ? this.flushSoon() : this.flush()
        })), !window.EditContext || !Qr.android || !1 === rr.constructor.EDIT_CONTEXT || Qr.chrome && Qr.chrome_version < 126 || (this.editContext = new Ax(rr), rr.state.facet(TW) && (rr.contentDOM.editContext = this.editContext.editContext)), Qx && (this.onCharData = rr => {
          this.queue.push({
            target: rr.target,
            type: "characterData",
            oldValue: rr.prevValue
          }), this.flushSoon()
        }), this.onSelectionChange = this.onSelectionChange.bind(this), this.Dp = this.Dp.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), "function" == typeof ResizeObserver && (this.resizeScroll = new ResizeObserver((() => {
          var rr;
          (null === (rr = this.view.docView) || void 0 === rr ? void 0 : rr.lastUpdate) < Date.now() - 75 && this.Dp()
        })), this.resizeScroll.observe(rr.scrollDOM)), this.addWindowListeners(this.win = rr.win), this.start(), "function" == typeof IntersectionObserver && (this.intersection = new IntersectionObserver((rr => {
          this.parentCheck < 0 && (this.parentCheck = setTimeout(this.listenForScroll.bind(this), 1e3)), rr.length > 0 && rr[rr.length - 1].intersectionRatio > 0 != this.intersecting && (this.intersecting = !this.intersecting, this.intersecting != this.view.inView && this.onScrollChanged(document.createEvent("Event")))
        }), {
          threshold: [0, .001]
        }), this.intersection.observe(this.dom), this.gapIntersection = new IntersectionObserver((rr => {
          rr.length > 0 && rr[rr.length - 1].intersectionRatio > 0 && this.onScrollChanged(document.createEvent("Event"))
        }), {})), this.listenForScroll(), this.readSelectionRange()
      }
      onScrollChanged(rr) {
        this.view.inputState.runHandlers("scroll", rr), this.intersecting && this.view.measure()
      }
      onScroll(rr) {
        this.intersecting && this.flush(!1), this.editContext && this.view.requestMeasure(this.editContext.measureReq), this.onScrollChanged(rr)
      }
      Dp() {
        this.resizeTimeout < 0 && (this.resizeTimeout = setTimeout((() => {
          this.resizeTimeout = -1, this.view.requestMeasure()
        }), 50))
      }
      onPrint(rr) {
        ("change" != rr.type && rr.type || rr.matches) && (this.view.viewState.printing = !0, this.view.measure(), setTimeout((() => {
          this.view.viewState.printing = !1, this.view.requestMeasure()
        }), 500))
      }
      updateGaps(rr) {
        if (this.gapIntersection && (rr.length != this.gaps.length || this.gaps.some(((Wr, or) => Wr != rr[or])))) {
          this.gapIntersection.disconnect();
          for (let Wr of rr) this.gapIntersection.observe(Wr);
          this.gaps = rr
        }
      }
      onSelectionChange(rr) {
        let Wr = this.selectionChanged;
        if (!this.readSelectionRange() || this.delayedAndroidKey) return;
        let {
          view: or
        } = this, mr = this.selectionRange;
        if (or.state.facet(TW) ? or.root.activeElement != this.dom : !Mr(this.dom, mr)) return;
        let xr = mr.anchorNode && or.docView.tile.nearest(mr.anchorNode);
        xr && xr.isWidget() && xr.widget.ignoreEvent(rr) ? Wr || (this.selectionChanged = !1) : (Qr.ie && Qr.ie_version <= 11 || Qr.android && Qr.chrome) && !or.state.selection.main.empty && mr.focusNode && qr(mr.focusNode, mr.focusOffset, mr.anchorNode, mr.anchorOffset) ? this.flushSoon() : this.flush(!1)
      }
      readSelectionRange() {
        let {
          view: rr
        } = this, Wr = Ir(rr.root);
        if (!Wr) return !1;
        let or = Qr.safari && 11 == rr.root.nodeType && rr.root.activeElement == this.dom && function(rr, Wr) {
          if (Wr.getComposedRanges) {
            let or = Wr.getComposedRanges(rr.root)[0];
            if (or) return Cx(rr, or)
          }
          let or = null;

          function mr(rr) {
            rr.preventDefault(), rr.stopImmediatePropagation(), or = rr.getTargetRanges()[0]
          }
          return rr.contentDOM.addEventListener("beforeinput", mr, !0), rr.dom.ownerDocument.execCommand("indent"), rr.contentDOM.removeEventListener("beforeinput", mr, !0), or ? Cx(rr, or) : null
        }(this.view, Wr) || Wr;
        if (!or || this.selectionRange.eq(or)) return !1;
        let mr = Mr(this.dom, or);
        return mr && !this.selectionChanged && rr.inputState.lastFocusTime > Date.now() - 200 && rr.inputState.lastTouchTime < Date.now() - 300 && function(rr, Wr) {
          let or = Wr.focusNode,
            mr = Wr.focusOffset;
          if (!or || Wr.anchorNode != or || Wr.anchorOffset != mr) return !1;
          for (mr = Math.min(mr, Yr(or));;)
            if (mr) {
              if (1 != or.nodeType) return !1;
              let rr = or.childNodes[mr - 1];
              "false" == rr.contentEditable ? mr-- : (or = rr, mr = Yr(or))
            } else {
              if (or == rr) return !0;
              mr = Hr(or), or = or.parentNode
            }
        }(this.dom, or) ? (this.view.inputState.lastFocusTime = 0, rr.docView.updateSelection(), !1) : (this.selectionRange.setRange(or), mr && (this.selectionChanged = !0), !0)
      }
      setSelectionRange(rr, Wr) {
        this.selectionRange.set(rr.node, rr.offset, Wr.node, Wr.offset), this.selectionChanged = !1
      }
      clearSelectionRange() {
        this.selectionRange.set(null, 0, null, 0)
      }
      listenForScroll() {
        this.parentCheck = -1;
        let rr = 0,
          Wr = null;
        for (let or = this.dom; or;)
          if (1 == or.nodeType) !Wr && rr < this.scrollTargets.length && this.scrollTargets[rr] == or ? rr++ : Wr || (Wr = this.scrollTargets.slice(0, rr)), Wr && Wr.push(or), or = or.assignedSlot || or.parentNode;
          else {
            if (11 != or.nodeType) break;
            or = or.host
          } if (rr < this.scrollTargets.length && !Wr && (Wr = this.scrollTargets.slice(0, rr)), Wr) {
          for (let rr of this.scrollTargets) rr.removeEventListener("scroll", this.onScroll);
          for (let rr of this.scrollTargets = Wr) rr.addEventListener("scroll", this.onScroll)
        }
      }
      ignore(rr) {
        if (!this.active) return rr();
        try {
          return this.stop(), rr()
        } finally {
          this.start(), this.clear()
        }
      }
      start() {
        this.active || (this.observer.observe(this.dom, lx), Qx && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.active = !0)
      }
      stop() {
        this.active && (this.active = !1, this.observer.disconnect(), Qx && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData))
      }
      clear() {
        this.processRecords(), this.queue.length = 0, this.selectionChanged = !1
      }
      delayAndroidKey(rr, Wr) {
        var or;
        if (!this.delayedAndroidKey) {
          let rr = () => {
            let rr = this.delayedAndroidKey;
            if (rr) {
              this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = rr.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && rr.force && xW(this.dom, rr.key, rr.keyCode)
            }
          };
          this.flushingAndroidKey = this.view.win.requestAnimationFrame(rr)
        }
        this.delayedAndroidKey && "Enter" != rr || (this.delayedAndroidKey = {
          key: rr,
          keyCode: Wr,
          force: this.lastChange < Date.now() - 50 || !!(null === (or = this.delayedAndroidKey) || void 0 === or ? void 0 : or.force)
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
        for (let rr of this.observer.takeRecords()) this.queue.push(rr);
        return this.queue
      }
      processRecords() {
        let rr = this.pendingRecords();
        rr.length && (this.queue = []);
        let Wr = -1,
          or = -1,
          mr = !1;
        for (let xr of rr) {
          let rr = this.readMutation(xr);
          rr && (rr.typeOver && (mr = !0), -1 == Wr ? ({
            from: Wr,
            to: or
          } = rr) : (Wr = Math.min(rr.from, Wr), or = Math.max(rr.to, or)))
        }
        return {
          from: Wr,
          to: or,
          typeOver: mr
        }
      }
      readChange() {
        let {
          from: rr,
          to: Wr,
          typeOver: or
        } = this.processRecords(), mr = this.selectionChanged && Mr(this.dom, this.selectionRange);
        if (rr < 0 && !mr) return null;
        rr > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
        let xr = new xm(this.view, rr, Wr, or);
        return this.view.docView.domChanged = {
          newSel: xr.newSel ? xr.newSel.main : null
        }, xr
      }
      flush() {
        let rr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.delayedFlush >= 0 || this.delayedAndroidKey) return !1;
        rr && this.readSelectionRange();
        let Wr = this.readChange();
        if (!Wr) return this.view.requestMeasure(), !1;
        let or = this.view.state,
          mr = Zm(this.view, Wr);
        return this.view.state == or && (Wr.domChanged || Wr.newSel && !gm(this.view.state.selection, Wr.newSel.main)) && this.view.update([]), mr
      }
      readMutation(rr) {
        let Wr = this.view.docView.tile.nearest(rr.target);
        if (!Wr || Wr.isWidget()) return null;
        if (Wr.markDirty("attributes" == rr.type), "childList" == rr.type) {
          let or = ax(Wr, rr.previousSibling || rr.target.previousSibling, -1),
            mr = ax(Wr, rr.nextSibling || rr.target.nextSibling, 1);
          return {
            from: or ? Wr.posAfter(or) : Wr.posAtStart,
            to: mr ? Wr.posBefore(mr) : Wr.posAtEnd,
            typeOver: !1
          }
        }
        return "characterData" == rr.type ? {
          from: Wr.posAtStart,
          to: Wr.posAtEnd,
          typeOver: rr.target.nodeValue == rr.oldValue
        } : null
      }
      setWindow(rr) {
        rr != this.win && (this.removeWindowListeners(this.win), this.win = rr, this.addWindowListeners(this.win))
      }
      addWindowListeners(rr) {
        rr.addEventListener("resize", this.Dp), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : rr.addEventListener("beforeprint", this.onPrint), rr.addEventListener("scroll", this.onScroll), rr.document.addEventListener("selectionchange", this.onSelectionChange)
      }
      removeWindowListeners(rr) {
        rr.removeEventListener("scroll", this.onScroll), rr.removeEventListener("resize", this.Dp), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : rr.removeEventListener("beforeprint", this.onPrint), rr.document.removeEventListener("selectionchange", this.onSelectionChange)
      }
      update(rr) {
        this.editContext && (this.editContext.update(rr), rr.startState.facet(TW) != rr.state.facet(TW) && (rr.view.contentDOM.editContext = rr.state.facet(TW) ? this.editContext.editContext : null))
      }
      destroy() {
        var rr, Wr, or;
        this.stop(), null === (rr = this.intersection) || void 0 === rr || rr.disconnect(), null === (Wr = this.gapIntersection) || void 0 === Wr || Wr.disconnect(), null === (or = this.resizeScroll) || void 0 === or || or.disconnect();
        for (let mr of this.scrollTargets) mr.removeEventListener("scroll", this.onScroll);
        this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null, this.editContext.destroy())
      }
    }

    function ax(rr, Wr, or) {
      for (; Wr;) {
        let mr = Eo.get(Wr);
        if (mr && mr.parent == rr) return mr;
        let xr = Wr.parentNode;
        Wr = xr != rr.dom ? xr : or > 0 ? Wr.nextSibling : Wr.previousSibling
      }
      return null
    }

    function Cx(rr, Wr) {
      let or = Wr.startContainer,
        mr = Wr.startOffset,
        xr = Wr.endContainer,
        Vr = Wr.endOffset,
        Zr = rr.docView.domAtPos(rr.state.selection.main.anchor, 1);
      return qr(Zr.node, Zr.offset, xr, Vr) && ([or, mr, xr, Vr] = [xr, Vr, or, mr]), {
        anchorNode: or,
        anchorOffset: mr,
        focusNode: xr,
        focusOffset: Vr
      }
    }
    class Ax {
      constructor(rr) {
        this.from = 0, this.to = 0, this.pendingContextChange = null, this.handlers = Object.create(null), this.composing = null, this.resetRange(rr.state);
        let Wr = this.editContext = new window.EditContext({
          text: rr.state.doc.sliceString(this.from, this.to),
          selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, rr.state.selection.main.anchor))),
          selectionEnd: this.toContextPos(rr.state.selection.main.head)
        });
        this.handlers.textupdate = or => {
          let xr = rr.state.selection.main,
            {
              anchor: Vr,
              head: Zr
            } = xr,
            dr = this.toEditorPos(or.updateRangeStart),
            Rr = this.toEditorPos(or.updateRangeEnd);
          rr.inputState.composing >= 0 && !this.composing && (this.composing = {
            contextBase: or.updateRangeStart,
            editorBase: dr,
            drifted: !1
          });
          let gr = Rr - dr > or.text.length;
          dr == this.from && Vr < this.from ? dr = Vr : Rr == this.to && Vr > this.to && (Rr = Vr);
          let Xr = Rm(rr.state.sliceDoc(dr, Rr), or.text, (gr ? xr.from : xr.to) - dr, gr ? "end" : null);
          if (!Xr) {
            let Wr = mr.n.single(this.toEditorPos(or.selectionStart), this.toEditorPos(or.selectionEnd));
            return void(gm(Wr, xr) || rr.dispatch({
              selection: Wr,
              userEvent: "select"
            }))
          }
          let nr = {
            from: Xr.from + dr,
            to: Xr.toA + dr,
            insert: mr.M.of(or.text.slice(Xr.from, Xr.toB).split("\n"))
          };
          if ((Qr.mac || Qr.android) && nr.from == Zr - 1 && /^\. ?$/.test(or.text) && "off" == rr.contentDOM.getAttribute("autocorrect") && (nr = {
              from: dr,
              to: Rr,
              insert: mr.M.of([or.text.replace(".", " ")])
            }), this.pendingContextChange = nr, !rr.state.readOnly) {
            let Wr = this.to - this.from + (nr.to - nr.from + nr.insert.length);
            dm(rr, nr, mr.n.single(this.toEditorPos(or.selectionStart, Wr), this.toEditorPos(or.selectionEnd, Wr)))
          }
          this.pendingContextChange && (this.revertPending(rr.state), this.setSelection(rr.state)), nr.from < nr.to && !nr.insert.length && rr.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(Wr.text.slice(Math.max(0, or.updateRangeStart - 1), Math.min(Wr.text.length, or.updateRangeStart + 1))) && this.handlers.compositionend(or)
        }, this.handlers.characterboundsupdate = or => {
          let mr = [],
            xr = null;
          for (let Wr = this.toEditorPos(or.rangeStart), Vr = this.toEditorPos(or.rangeEnd); Wr < Vr; Wr++) {
            let or = rr.coordsForChar(Wr);
            xr = or && new DOMRect(or.left, or.top, or.right - or.left, or.bottom - or.top) || xr || new DOMRect, mr.push(xr)
          }
          Wr.updateCharacterBounds(or.rangeStart, mr)
        }, this.handlers.textformatupdate = Wr => {
          let or = [];
          for (let rr of Wr.getTextFormats()) {
            let Wr = rr.underlineStyle,
              mr = rr.underlineThickness;
            if (!/none/i.test(Wr) && !/none/i.test(mr)) {
              let xr = this.toEditorPos(rr.rangeStart),
                Vr = this.toEditorPos(rr.rangeEnd);
              if (xr < Vr) {
                let rr = `text-decoration: underline ${/^[a-z]/.test(Wr)?Wr+" ":"Dashed"==Wr?"dashed ":"Squiggle"==Wr?"wavy ":""}${/thin/i.test(mr)?1:2}px`;
                or.push(kr.mark({
                  attributes: {
                    style: rr
                  }
                }).range(xr, Vr))
              }
            }
          }
          rr.dispatch({
            effects: HW.of(kr.set(or))
          })
        }, this.handlers.compositionstart = () => {
          rr.inputState.composing < 0 && (rr.inputState.composing = 0, rr.inputState.compositionFirstChange = !0)
        }, this.handlers.compositionend = () => {
          if (rr.inputState.composing = -1, rr.inputState.compositionFirstChange = null, this.composing) {
            let {
              drifted: Wr
            } = this.composing;
            this.composing = null, Wr && this.reset(rr.state)
          }
        };
        for (let or in this.handlers) Wr.addEventListener(or, this.handlers[or]);
        this.measureReq = {
          read: rr => {
            this.editContext.updateControlBounds(rr.contentDOM.getBoundingClientRect());
            let Wr = Ir(rr.root);
            Wr && Wr.rangeCount && this.editContext.updateSelectionBounds(Wr.getRangeAt(0).getBoundingClientRect())
          }
        }
      }
      applyEdits(rr) {
        let Wr = 0,
          or = !1,
          mr = this.pendingContextChange;
        return rr.changes.iterChanges(((xr, Vr, Zr, dr, Rr) => {
          if (or) return;
          let gr = Rr.length - (Vr - xr);
          if (mr && Vr >= mr.to) {
            if (mr.from == xr && mr.to == Vr && mr.insert.eq(Rr)) return mr = this.pendingContextChange = null, Wr += gr, void(this.to += gr);
            mr = null, this.revertPending(rr.state)
          }
          if (xr += Wr, (Vr += Wr) <= this.from) this.from += gr, this.to += gr;
          else if (xr < this.to) {
            if (xr < this.from || Vr > this.to || this.to - this.from + Rr.length > 3e4) return void(or = !0);
            this.editContext.updateText(this.toContextPos(xr), this.toContextPos(Vr), Rr.toString()), this.to += gr
          }
          Wr += gr
        })), mr && !or && this.revertPending(rr.state), !or
      }
      update(rr) {
        let Wr = this.pendingContextChange,
          or = rr.startState.selection.main;
        this.composing && (this.composing.drifted || !rr.changes.touchesRange(or.from, or.to) && rr.transactions.some((rr => !rr.isUserEvent("input.type") && rr.changes.touchesRange(this.from, this.to)))) ? (this.composing.drifted = !0, this.composing.editorBase = rr.changes.mapPos(this.composing.editorBase)) : this.applyEdits(rr) && this.rangeIsValid(rr.state) ? (rr.docChanged || rr.selectionSet || Wr) && this.setSelection(rr.state) : (this.pendingContextChange = null, this.reset(rr.state)), (rr.geometryChanged || rr.docChanged || rr.selectionSet) && rr.view.requestMeasure(this.measureReq)
      }
      resetRange(rr) {
        let {
          head: Wr
        } = rr.selection.main;
        this.from = Math.max(0, Wr - 1e4), this.to = Math.min(rr.doc.length, Wr + 1e4)
      }
      reset(rr) {
        this.resetRange(rr), this.editContext.updateText(0, this.editContext.text.length, rr.doc.sliceString(this.from, this.to)), this.setSelection(rr)
      }
      revertPending(rr) {
        let Wr = this.pendingContextChange;
        this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(Wr.from), this.toContextPos(Wr.from + Wr.insert.length), rr.doc.sliceString(Wr.from, Wr.to))
      }
      setSelection(rr) {
        let {
          main: Wr
        } = rr.selection, or = this.toContextPos(Math.max(this.from, Math.min(this.to, Wr.anchor))), mr = this.toContextPos(Wr.head);
        this.editContext.selectionStart == or && this.editContext.selectionEnd == mr || this.editContext.updateSelection(or, mr)
      }
      rangeIsValid(rr) {
        let {
          head: Wr
        } = rr.selection.main;
        return !(this.from > 0 && Wr - this.from < 500 || this.to < rr.doc.length && this.to - Wr < 500 || this.to - this.from > 3e4)
      }
      toEditorPos(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.to - this.from;
        rr = Math.min(rr, Wr);
        let or = this.composing;
        return or && or.drifted ? or.editorBase + (rr - or.contextBase) : rr + this.from
      }
      toContextPos(rr) {
        let Wr = this.composing;
        return Wr && Wr.drifted ? Wr.contextBase + (rr - Wr.editorBase) : rr - this.from
      }
      destroy() {
        for (let rr in this.handlers) this.editContext.removeEventListener(rr, this.handlers[rr])
      }
    }
    class fx {
      get state() {
        return this.viewState.state
      }
      get viewport() {
        return this.viewState.viewport
      }
      get Pxr() {
        return this.viewState.Pxr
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
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var Wr;
        this.plugins = [], this.pluginMap = new Map, this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.contentDOM = document.createElement("div"), this.scrollDOM = document.createElement("div"), this.scrollDOM.tabIndex = -1, this.scrollDOM.className = "cm-scroller", this.scrollDOM.appendChild(this.contentDOM), this.announceDOM = document.createElement("div"), this.announceDOM.className = "cm-announced", this.announceDOM.setAttribute("aria-live", "polite"), this.dom = document.createElement("div"), this.dom.appendChild(this.announceDOM), this.dom.appendChild(this.scrollDOM), rr.parent && rr.parent.appendChild(this.dom);
        let {
          dispatch: or
        } = rr;
        this.dispatchTransactions = rr.dispatchTransactions || or && (rr => rr.forEach((rr => or(rr, this)))) || (rr => this.update(rr)), this.dispatch = this.dispatch.bind(this), this._root = rr.root || function(rr) {
          for (; rr;) {
            if (rr && (9 == rr.nodeType || 11 == rr.nodeType && rr.host)) return rr;
            rr = rr.assignedSlot || rr.parentNode
          }
          return null
        }(rr.parent) || document, this.viewState = new Zx(this, rr.state || mr.q.create(rr)), rr.scrollTo && rr.scrollTo.is(qW) && (this.viewState.scrollTarget = rr.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(sW).map((rr => new iW(rr)));
        for (let mr of this.plugins) mr.update(this);
        this.observer = new Fx(this), this.inputState = new Xm(this), this.inputState.ensureHandlers(this.plugins), this.docView = new eo(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), (null === (Wr = document.fonts) || void 0 === Wr ? void 0 : Wr.ready) && document.fonts.ready.then((() => {
          this.viewState.mustMeasureContent = "refresh", this.requestMeasure()
        }))
      }
      dispatch() {
        for (var rr = arguments.length, Wr = new Array(rr), or = 0; or < rr; or++) Wr[or] = arguments[or];
        let xr = 1 == Wr.length && Wr[0] instanceof mr.P ? Wr : 1 == Wr.length && Array.isArray(Wr[0]) ? Wr[0] : [this.state.update(...Wr)];
        this.dispatchTransactions(xr, this)
      }
      update(rr) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.update are not allowed while an update is in progress");
        let Wr, or = !1,
          xr = !1,
          Vr = this.state;
        for (let mr of rr) {
          if (mr.startState != Vr) throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
          Vr = mr.state
        }
        if (this.destroyed) return void(this.viewState.state = Vr);
        let Zr = this.hasFocus,
          dr = 0,
          Rr = null;
        rr.some((rr => rr.annotation(km))) ? (this.inputState.notifiedFocused = Zr, dr = 1) : Zr != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = Zr, Rr = hm(Vr, Zr), Rr || (dr = 1));
        let gr = this.observer.delayedAndroidKey,
          Xr = null;
        if (gr ? (this.observer.clearDelayedAndroidKey(), Xr = this.observer.readChange(), (Xr && !this.state.doc.eq(Vr.doc) || !this.state.selection.eq(Vr.selection)) && (Xr = null)) : this.observer.clear(), Vr.facet(mr.q.phrases) != this.state.facet(mr.q.phrases)) return this.setState(Vr);
        Wr = no.create(this, Vr, rr), Wr.flags |= dr;
        let nr = this.viewState.scrollTarget;
        try {
          this.updateState = 2;
          for (let Wr of rr) {
            if (nr && (nr = nr.map(Wr.changes)), Wr.scrollIntoView) {
              let {
                main: rr
              } = Wr.state.selection, {
                x: or,
                y: xr
              } = this.state.facet(fx.cursorScrollMargin);
              nr = new JW(rr.empty ? rr : mr.n.cursor(rr.head, rr.head > rr.anchor ? -1 : 1), "nearest", "nearest", xr, or)
            }
            for (let rr of Wr.effects) rr.is(qW) && (nr = rr.value.clip(this.state))
          }
          this.viewState.update(Wr, nr), this.bidiCache = kx.update(this.bidiCache, Wr.changes), Wr.empty || (this.updatePlugins(Wr), this.inputState.update(Wr)), or = this.docView.update(Wr), this.state.facet(go) != this.styleModules && this.mountStyles(), xr = this.updateAttrs(), this.showAnnouncements(rr), this.docView.updateSelection(or, rr.some((rr => rr.isUserEvent("select.pointer"))))
        } finally {
          this.updateState = 0
        }
        if (Wr.startState.facet(Bx) != Wr.state.facet(Bx) && (this.viewState.mustMeasureContent = !0), (or || xr || nr || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), or && this.docViewUpdate(), !Wr.empty)
          for (let mr of this.state.facet(cW)) try {
            mr(Wr)
          } catch (Sr) {
            uW(this.state, Sr, "update listener")
          }(Rr || Xr) && Promise.resolve().then((() => {
            Rr && this.state == Rr.startState && this.dispatch(Rr), Xr && !Zm(this, Xr) && gr.force && xW(this.contentDOM, gr.key, gr.keyCode)
          }))
      }
      setState(rr) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
        if (this.destroyed) return void(this.viewState.state = rr);
        this.updateState = 2;
        let Wr = this.hasFocus;
        try {
          for (let rr of this.plugins) rr.destroy(this);
          this.viewState = new Zx(this, rr), this.plugins = rr.facet(sW).map((rr => new iW(rr))), this.pluginMap.clear();
          for (let rr of this.plugins) rr.update(this);
          this.docView.destroy(), this.docView = new eo(this), this.inputState.ensureHandlers(this.plugins), this.mountStyles(), this.updateAttrs(), this.bidiCache = []
        } finally {
          this.updateState = 0
        }
        Wr && this.focus(), this.requestMeasure()
      }
      updatePlugins(rr) {
        let Wr = rr.startState.facet(sW),
          or = rr.state.facet(sW);
        if (Wr != or) {
          let mr = [];
          for (let xr of or) {
            let or = Wr.indexOf(xr);
            if (or < 0) mr.push(new iW(xr));
            else {
              let Wr = this.plugins[or];
              Wr.mustUpdate = rr, mr.push(Wr)
            }
          }
          for (let Wr of this.plugins) Wr.mustUpdate != rr && Wr.destroy(this);
          this.plugins = mr, this.pluginMap.clear()
        } else
          for (let mr of this.plugins) mr.mustUpdate = rr;
        for (let mr = 0; mr < this.plugins.length; mr++) this.plugins[mr].update(this);
        Wr != or && this.inputState.ensureHandlers(this.plugins)
      }
      docViewUpdate() {
        for (let Wr of this.plugins) {
          let or = Wr.value;
          if (or && or.docViewUpdate) try {
            or.docViewUpdate(this)
          } catch (rr) {
            uW(this.state, rr, "doc view update listener")
          }
        }
      }
      measure() {
        let rr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.destroyed) return;
        if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) return this.measureScheduled = -1, void this.requestMeasure();
        this.measureScheduled = 0, rr && this.observer.forceFlush();
        let Wr = null,
          or = this.viewState.scrollParent,
          mr = this.viewState.getScrollOffset(),
          {
            scrollAnchorPos: xr,
            scrollAnchorHeight: Vr
          } = this.viewState;
        Math.abs(mr - this.viewState.scrollOffset) > 1 && (Vr = -1), this.viewState.scrollAnchorHeight = -1;
        try {
          for (let rr = 0;; rr++) {
            if (Vr < 0)
              if (VW(or || this.win)) xr = -1, Vr = this.viewState.heightMap.height;
              else {
                let rr = this.viewState.scrollAnchorAt(mr);
                xr = rr.from, Vr = rr.top
              } this.updateState = 1;
            let dr = this.viewState.measure();
            if (!dr && !this.measureRequests.length && null == this.viewState.scrollTarget) break;
            if (rr > 5) {
              console.warn(this.measureRequests.length ? "Measure loop restarted more than 5 times" : "Viewport failed to stabilize");
              break
            }
            let Rr = [];
            4 & dr || ([this.measureRequests, Rr] = [Rr, this.measureRequests]);
            let gr = Rr.map((rr => {
                try {
                  return rr.read(this)
                } catch (Wr) {
                  return uW(this.state, Wr), Ox
                }
              })),
              Xr = no.create(this, this.state, []),
              nr = !1;
            Xr.flags |= dr, Wr ? Wr.flags |= dr : Wr = Xr, this.updateState = 2, Xr.empty || (this.updatePlugins(Xr), this.inputState.update(Xr), this.updateAttrs(), nr = this.docView.update(Xr), nr && this.docViewUpdate());
            for (let rr = 0; rr < Rr.length; rr++)
              if (gr[rr] != Ox) try {
                let Wr = Rr[rr];
                Wr.write && Wr.write(gr[rr], this)
              } catch (Zr) {
                uW(this.state, Zr)
              }
            if (nr && this.docView.updateSelection(!0), !Xr.viewportChanged && 0 == this.measureRequests.length) {
              if (this.viewState.editorHeight) {
                if (this.viewState.scrollTarget) {
                  this.docView.scrollIntoView(this.viewState.scrollTarget), this.viewState.scrollTarget = null, Vr = -1;
                  continue
                } {
                  let rr = ((xr < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(xr).top) - Vr) / this.scaleY;
                  if ((rr > 1 || rr < -1) && (or == this.scrollDOM || this.hasFocus || Math.max(this.inputState.lastWheelEvent, this.inputState.lastTouchTime) > Date.now() - 100)) {
                    mr += rr, or ? or.scrollTop += rr : this.win.scrollBy(0, rr), Vr = -1;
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
        if (Wr && !Wr.empty)
          for (let dr of this.state.facet(cW)) dr(Wr)
      }
      get themeClasses() {
        return Ux + " " + (this.state.facet(Nx) ? Dx : zx) + " " + this.state.facet(Bx)
      }
      updateAttrs() {
        let rr = hx(this, PW, {
            class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
          }),
          Wr = {
            spellcheck: "false",
            autocorrect: "off",
            autocapitalize: "off",
            writingsuggestions: "false",
            translate: "no",
            contenteditable: this.state.facet(TW) ? "true" : "false",
            class: "cm-content",
            style: `${Qr.tabSize}: ${this.state.tabSize}`,
            role: "textbox",
            "aria-multiline": "true"
          };
        this.state.readOnly && (Wr["aria-readonly"] = "true"), hx(this, jW, Wr);
        let or = this.observer.ignore((() => {
          let or = Ar(this.contentDOM, this.contentAttrs, Wr),
            mr = Ar(this.dom, this.editorAttrs, rr);
          return or || mr
        }));
        return this.editorAttrs = rr, this.contentAttrs = Wr, or
      }
      showAnnouncements(rr) {
        let Wr = !0;
        for (let or of rr)
          for (let rr of or.effects)
            if (rr.is(fx.announce)) {
              Wr && (this.announceDOM.textContent = ""), Wr = !1, this.announceDOM.appendChild(document.createElement("div")).textContent = rr.value
            }
      }
      mountStyles() {
        this.styleModules = this.state.facet(go);
        let rr = this.state.facet(fx.cspNonce);
        xr.b.mount(this.root, this.styleModules.concat(Lx).reverse(), rr ? {
          nonce: rr
        } : void 0)
      }
      readMeasured() {
        if (2 == this.updateState) throw new Error("Reading the editor layout isn't allowed during an update");
        0 == this.updateState && this.measureScheduled > -1 && this.measure(!1)
      }
      requestMeasure(rr) {
        if (this.measureScheduled < 0 && (this.measureScheduled = this.win.requestAnimationFrame((() => this.measure()))), rr) {
          if (this.measureRequests.indexOf(rr) > -1) return;
          if (null != rr.key)
            for (let Wr = 0; Wr < this.measureRequests.length; Wr++)
              if (this.measureRequests[Wr].key === rr.key) return void(this.measureRequests[Wr] = rr);
          this.measureRequests.push(rr)
        }
      }
      plugin(rr) {
        let Wr = this.pluginMap.get(rr);
        return (void 0 === Wr || Wr && Wr.plugin != rr) && this.pluginMap.set(rr, Wr = this.plugins.find((Wr => Wr.plugin == rr)) || null), Wr && Wr.update(this).value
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
      elementAtHeight(rr) {
        return this.readMeasured(), this.viewState.elementAtHeight(rr)
      }
      lineBlockAtHeight(rr) {
        return this.readMeasured(), this.viewState.lineBlockAtHeight(rr)
      }
      get viewportLineBlocks() {
        return this.viewState.viewportLines
      }
      lineBlockAt(rr) {
        return this.viewState.lineBlockAt(rr)
      }
      get contentHeight() {
        return this.viewState.contentHeight
      }
      moveByChar(rr, Wr, or) {
        return so(this, rr, uo(this, rr, Wr, or))
      }
      moveByGroup(rr, Wr) {
        return so(this, rr, uo(this, rr, Wr, (Wr => function(rr, Wr, or) {
          let xr = rr.state.charCategorizer(Wr),
            Vr = xr(or);
          return rr => {
            let Wr = xr(rr);
            return Vr == mr.j.Space && (Vr = Wr), Vr == Wr
          }
        }(this, rr.head, Wr))))
      }
      visualLineSide(rr, Wr) {
        let or = this.bidiSpans(rr),
          xr = this.textDirectionAt(rr.from),
          Vr = or[Wr ? or.length - 1 : 0];
        return mr.n.cursor(Vr.side(Wr, xr) + rr.from, Vr.forward(!Wr, xr) ? 1 : -1)
      }
      moveToLineBoundary(rr, Wr) {
        return function(rr, Wr, or, xr) {
          let Vr = Ho(rr, Wr.head, Wr.assoc || -1),
            Zr = xr && Vr.type == Or.Text && (rr.lineWrapping || Vr.widgetLineBreaks) ? rr.coordsAtPos(Wr.assoc < 0 && Wr.head > Vr.from ? Wr.head - 1 : Wr.head) : null;
          if (Zr) {
            let Wr = rr.dom.getBoundingClientRect(),
              xr = rr.textDirectionAt(Vr.from),
              dr = rr.posAtCoords({
                x: or == (xr == gW.LTR) ? Wr.right - 1 : Wr.left + 1,
                y: (Zr.top + Zr.bottom) / 2
              });
            if (null != dr) return mr.n.cursor(dr, or ? -1 : 1)
          }
          return mr.n.cursor(or ? Vr.to : Vr.from, or ? -1 : 1)
        }(this, rr, Wr, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2])
      }
      moveVertically(rr, Wr, or) {
        return so(this, rr, function(rr, Wr, or, xr) {
          let Vr = Wr.head,
            Zr = or ? 1 : -1;
          if (Vr == (or ? rr.state.doc.length : 0)) return mr.n.cursor(Vr, Wr.assoc);
          let dr, Rr = Wr.goalColumn,
            gr = rr.contentDOM.getBoundingClientRect(),
            Xr = rr.coordsAtPos(Vr, Wr.assoc || ((Wr.empty ? or : Wr.head == Wr.from) ? 1 : -1)),
            nr = rr.documentTop;
          if (Xr) null == Rr && (Rr = Xr.left - gr.left), dr = Zr < 0 ? Xr.top : Xr.bottom;
          else {
            let Wr = rr.viewState.lineBlockAt(Vr);
            null == Rr && (Rr = Math.min(gr.right - gr.left, rr.defaultCharacterWidth * (Vr - Wr.from))), dr = (Zr < 0 ? Wr.top : Wr.bottom) + nr
          }
          let Sr = gr.left + Rr,
            Er = rr.viewState.heightOracle.textHeight >> 1,
            Br = null !== xr && void 0 !== xr ? xr : Er;
          for (let Nr = 0;; Nr += Er) {
            let Wr = dr + (Br + Nr) * Zr,
              xr = io(rr, {
                x: Sr,
                y: Wr
              }, !1, Zr);
            if (or ? Wr > gr.bottom : Wr < gr.top) return mr.n.cursor(xr.pos, xr.assoc);
            let Vr = rr.coordsAtPos(xr.pos, xr.assoc),
              Xr = Vr ? (Vr.top + Vr.bottom) / 2 : 0;
            if (!Vr || (or ? Xr > dr : Xr < dr)) return mr.n.cursor(xr.pos, xr.assoc, void 0, Rr)
          }
        }(this, rr, Wr, or))
      }
      domAtPos(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return this.docView.domAtPos(rr, Wr)
      }
      posAtDOM(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.docView.posFromDOM(rr, Wr)
      }
      posAtCoords(rr) {
        let Wr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this.readMeasured();
        let or = io(this, rr, Wr);
        return or && or.pos
      }
      posAndSideAtCoords(rr) {
        let Wr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return this.readMeasured(), io(this, rr, Wr)
      }
      coordsAtPos(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.readMeasured();
        let or = this.docView.coordsAt(rr, Wr);
        if (!or || or.left == or.right) return or;
        let mr = this.state.doc.lineAt(rr),
          xr = this.bidiSpans(mr);
        return sr(or, xr[pW.find(xr, rr - mr.from, -1, Wr)].dir == gW.LTR == Wr > 0)
      }
      coordsForChar(rr) {
        return this.readMeasured(), this.docView.coordsForChar(rr)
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
      textDirectionAt(rr) {
        return !this.state.facet(IW) || rr < this.viewport.from || rr > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(rr))
      }
      get lineWrapping() {
        return this.viewState.heightOracle.lineWrapping
      }
      bidiSpans(rr) {
        if (rr.length > wx) return aW(rr.length);
        let Wr, or = this.textDirectionAt(rr.from);
        for (let xr of this.bidiCache)
          if (xr.from == rr.from && xr.dir == or && (xr.fresh || KW(xr.isolates, Wr = Vo(this, rr)))) return xr.order;
        Wr || (Wr = Vo(this, rr));
        let mr = FW(rr.text, or, Wr);
        return this.bidiCache.push(new kx(rr.from, rr.to, or, Wr, !0, mr)), mr
      }
      get hasFocus() {
        var rr;
        return (this.dom.ownerDocument.hasFocus() || Qr.safari && (null === (rr = this.inputState) || void 0 === rr ? void 0 : rr.lastContextMenu) > Date.now() - 3e4) && this.root.activeElement == this.contentDOM
      }
      focus() {
        this.observer.ignore((() => {
          oW(this.contentDOM), this.docView.updateSelection()
        }))
      }
      setRoot(rr) {
        this._root != rr && (this._root = rr, this.observer.setWindow((9 == rr.nodeType ? rr : rr.ownerDocument).defaultView || window), this.mountStyles())
      }
      destroy() {
        this.root.activeElement == this.contentDOM && this.contentDOM.blur();
        for (let rr of this.plugins) rr.destroy(this);
        this.plugins = [], this.inputState.destroy(), this.docView.destroy(), this.dom.remove(), this.observer.destroy(), this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.destroyed = !0
      }
      static scrollIntoView(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var or, xr, Vr, Zr;
        return qW.of(new JW("number" == typeof rr ? mr.n.cursor(rr) : rr, null !== (or = Wr.y) && void 0 !== or ? or : "nearest", null !== (xr = Wr.x) && void 0 !== xr ? xr : "nearest", null !== (Vr = Wr.yMargin) && void 0 !== Vr ? Vr : 5, null !== (Zr = Wr.xMargin) && void 0 !== Zr ? Zr : 5))
      }
      scrollSnapshot() {
        let {
          scrollTop: rr,
          scrollLeft: Wr
        } = this.scrollDOM, or = this.viewState.scrollAnchorAt(rr);
        return qW.of(new JW(mr.n.cursor(or.from), "start", "start", or.top - rr, Wr, !0))
      }
      setTabFocusMode(rr) {
        null == rr ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : "boolean" == typeof rr ? this.inputState.tabFocusMode = rr ? 0 : -1 : 0 != this.inputState.tabFocusMode && (this.inputState.tabFocusMode = Date.now() + rr)
      }
      static domEventHandlers(rr) {
        return yW.define((() => ({})), {
          eventHandlers: rr
        })
      }
      static domEventObservers(rr) {
        return yW.define((() => ({})), {
          eventObservers: rr
        })
      }
      static theme(rr, Wr) {
        let or = xr.b.newName(),
          mr = [Bx.of(or), go.of(Kx(`.${or}`, rr))];
        return Wr && Wr.dark && mr.push(Nx.of(!0)), mr
      }
      static baseTheme(rr) {
        return mr.y.lowest(go.of(Kx("." + Ux, rr, px)))
      }
      static findFromDOM(rr) {
        var Wr;
        let or = rr.querySelector(".cm-content"),
          mr = or && Eo.get(or) || Eo.get(rr);
        return (null === (Wr = null === mr || void 0 === mr ? void 0 : mr.root) || void 0 === Wr ? void 0 : Wr.view) || null
      }
    }
    fx.styleModule = go, fx.inputHandler = bW, fx.clipboardInputFilter = tW, fx.clipboardOutputFilter = eW, fx.scrollHandler = MW, fx.focusChangeEffect = GW, fx.perLineTextDirection = IW, fx.exceptionSink = hW, fx.updateListener = cW, fx.editable = TW, fx.mouseSelectionStyle = kW, fx.dragMovesSelection = OW, fx.clickAddsSelectionRange = wW, fx.nm = ro, fx.blockWrappers = Wo, fx.outerDecorations = oo, fx.atomicRanges = mo, fx.bidiIsolatedRanges = xo, fx.cursorScrollMargin = mr.r.define({
      combine: rr => {
        let Wr = 5,
          or = 5;
        for (let mr of rr) "number" == typeof mr ? Wr = or = mr : ({
          x: Wr,
          y: or
        } = mr);
        return {
          x: Wr,
          y: or
        }
      }
    }), fx.scrollMargins = Zo, fx.darkTheme = Nx, fx.cspNonce = mr.r.define({
      combine: rr => rr.length ? rr[0] : ""
    }), fx.contentAttributes = jW, fx.editorAttributes = PW, fx.lineWrapping = fx.contentAttributes.of({
      class: "cm-lineWrapping"
    }), fx.announce = mr.H.define();
    const wx = 4096,
      Ox = {};
    class kx {
      constructor(rr, Wr, or, mr, xr, Vr) {
        this.from = rr, this.to = Wr, this.dir = or, this.isolates = mr, this.fresh = xr, this.order = Vr
      }
      static update(rr, Wr) {
        if (Wr.empty && !rr.some((rr => rr.fresh))) return rr;
        let or = [],
          mr = rr.length ? rr[rr.length - 1].dir : gW.LTR;
        for (let xr = Math.max(0, rr.length - 10); xr < rr.length; xr++) {
          let Vr = rr[xr];
          Vr.dir != mr || Wr.touchesRange(Vr.from, Vr.to) || or.push(new kx(Wr.mapPos(Vr.from, 1), Wr.mapPos(Vr.to, -1), Vr.dir, Vr.isolates, !1, Vr.order))
        }
        return or
      }
    }

    function hx(rr, Wr, or) {
      for (let mr = rr.state.facet(Wr), xr = mr.length - 1; xr >= 0; xr--) {
        let Wr = mr[xr],
          Vr = "function" == typeof Wr ? Wr(rr) : Wr;
        Vr && Fr(Vr, or)
      }
      return or
    }
    const cx = Qr.mac ? "mac" : Qr.windows ? "win" : Qr.linux ? "linux" : "key";

    function bx(rr, Wr, or) {
      return Wr.altKey && (rr = "Alt-" + rr), Wr.ctrlKey && (rr = "Ctrl-" + rr), Wr.metaKey && (rr = "Meta-" + rr), !1 !== or && Wr.shiftKey && (rr = "Shift-" + rr), rr
    }
    const Gx = mr.y.default(fx.domEventHandlers({
        keydown: (rr, Wr) => Hx(Ix(Wr.state), rr, Wr, "editor")
      })),
      tx = mr.r.define({
        enables: Gx
      }),
      ex = new WeakMap;

    function Ix(rr) {
      let Wr = rr.facet(tx),
        or = ex.get(Wr);
      return or || ex.set(Wr, or = function(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cx,
          or = Object.create(null),
          mr = Object.create(null),
          xr = (rr, Wr) => {
            let or = mr[rr];
            if (null == or) mr[rr] = Wr;
            else if (or != Wr) throw new Error("Key binding " + rr + " is used both as a regular binding and as a multi-stroke prefix")
          },
          Vr = (rr, mr, Vr, Zr, dr) => {
            var Rr, gr;
            let Xr = or[rr] || (or[rr] = Object.create(null)),
              nr = mr.split(/ (?!$)/).map((rr => function(rr, Wr) {
                const or = rr.split(/-(?!$)/);
                let mr, xr, Vr, Zr, dr = or[or.length - 1];
                "Space" == dr && (dr = " ");
                for (let Rr = 0; Rr < or.length - 1; ++Rr) {
                  const rr = or[Rr];
                  if (/^(cmd|meta|m)$/i.test(rr)) Zr = !0;
                  else if (/^a(lt)?$/i.test(rr)) mr = !0;
                  else if (/^(c|ctrl|control)$/i.test(rr)) xr = !0;
                  else if (/^s(hift)?$/i.test(rr)) Vr = !0;
                  else {
                    if (!/^mod$/i.test(rr)) throw new Error("Unrecognized modifier name: " + rr);
                    "mac" == Wr ? Zr = !0 : xr = !0
                  }
                }
                return mr && (dr = "Alt-" + dr), xr && (dr = "Ctrl-" + dr), Zr && (dr = "Meta-" + dr), Vr && (dr = "Shift-" + dr), dr
              }(rr, Wr)));
            for (let Wr = 1; Wr < nr.length; Wr++) {
              let or = nr.slice(0, Wr).join(" ");
              xr(or, !0), Xr[or] || (Xr[or] = {
                preventDefault: !0,
                stopPropagation: !1,
                run: [Wr => {
                  let mr = Mx = {
                    view: Wr,
                    prefix: or,
                    scope: rr
                  };
                  return setTimeout((() => {
                    Mx == mr && (Mx = null)
                  }), Jx), !0
                }]
              })
            }
            let Sr = nr.join(" ");
            xr(Sr, !1);
            let Er = Xr[Sr] || (Xr[Sr] = {
              preventDefault: !1,
              stopPropagation: !1,
              run: (null === (gr = null === (Rr = Xr._any) || void 0 === Rr ? void 0 : Rr.run) || void 0 === gr ? void 0 : gr.slice()) || []
            });
            Vr && Er.run.push(Vr), Zr && (Er.preventDefault = !0), dr && (Er.stopPropagation = !0)
          };
        for (let Zr of rr) {
          let rr = Zr.scope ? Zr.scope.split(" ") : ["editor"];
          if (Zr.any)
            for (let Wr of rr) {
              let rr = or[Wr] || (or[Wr] = Object.create(null));
              rr._any || (rr._any = {
                preventDefault: !1,
                stopPropagation: !1,
                run: []
              });
              let {
                any: mr
              } = Zr;
              for (let Wr in rr) rr[Wr].run.push((rr => mr(rr, qx)))
            }
          let mr = Zr[Wr] || Zr.key;
          if (mr)
            for (let Wr of rr) Vr(Wr, mr, Zr.run, Zr.preventDefault, Zr.stopPropagation), Zr.shift && Vr(Wr, "Shift-" + mr, Zr.shift, Zr.preventDefault, Zr.stopPropagation)
        }
        return or
      }(Wr.reduce(((rr, Wr) => rr.concat(Wr)), []))), or
    }

    function vx(rr, Wr, or) {
      return Hx(Ix(rr.state), Wr, rr, or)
    }
    let Mx = null;
    const Jx = 4e3;
    let qx = null;

    function Hx(rr, Wr, or, xr) {
      qx = Wr;
      let gr = function(rr) {
          var Wr = !(dr && rr.metaKey && rr.shiftKey && !rr.ctrlKey && !rr.altKey || Rr && rr.shiftKey && rr.key && 1 == rr.key.length || "Unidentified" == rr.key) && rr.key || (rr.shiftKey ? Zr : Vr)[rr.keyCode] || rr.key || "Unidentified";
          return "Esc" == Wr && (Wr = "Escape"), "Del" == Wr && (Wr = "Delete"), "Left" == Wr && (Wr = "ArrowLeft"), "Up" == Wr && (Wr = "ArrowUp"), "Right" == Wr && (Wr = "ArrowRight"), "Down" == Wr && (Wr = "ArrowDown"), Wr
        }(Wr),
        Xr = (0, mr.R)(gr, 0),
        nr = (0, mr.V)(Xr) == gr.length && " " != gr,
        Sr = "",
        Er = !1,
        Br = !1,
        Nr = !1;
      Mx && Mx.view == or && Mx.scope == xr && (Sr = Mx.prefix + " ", Nm.indexOf(Wr.keyCode) < 0 && (Br = !0, Mx = null));
      let Ur, zr, Dr = new Set,
        pr = rr => {
          if (rr) {
            for (let Wr of rr.run)
              if (!Dr.has(Wr) && (Dr.add(Wr), Wr(or))) return rr.stopPropagation && (Nr = !0), !0;
            rr.preventDefault && (rr.stopPropagation && (Nr = !0), Br = !0)
          }
          return !1
        },
        Kr = rr[xr];
      return Kr && (pr(Kr[Sr + bx(gr, Wr, !nr)]) ? Er = !0 : !nr || !(Wr.altKey || Wr.metaKey || Wr.ctrlKey) || Qr.windows && Wr.ctrlKey && Wr.altKey || Qr.mac && Wr.altKey && !Wr.ctrlKey && !Wr.metaKey || !(Ur = Vr[Wr.keyCode]) || Ur == gr ? nr && Wr.shiftKey && pr(Kr[Sr + bx(gr, Wr, !0)]) && (Er = !0) : (pr(Kr[Sr + bx(Ur, Wr, !0)]) || Wr.shiftKey && (zr = Zr[Wr.keyCode]) != gr && zr != Ur && pr(Kr[Sr + bx(zr, Wr, !1)])) && (Er = !0), !Er && pr(Kr._any) && (Er = !0)), Br && (Er = !0), Er && Nr && Wr.stopPropagation(), qx = null, Er
    }
    class ux {
      constructor(rr, Wr, or, mr, xr) {
        this.className = rr, this.left = Wr, this.top = or, this.width = mr, this.height = xr
      }
      draw() {
        let rr = document.createElement("div");
        return rr.className = this.className, this.adjust(rr), rr
      }
      update(rr, Wr) {
        return Wr.className == this.className && (this.adjust(rr), !0)
      }
      adjust(rr) {
        rr.style.left = this.left + "px", rr.style.top = this.top + "px", null != this.width && (rr.style.width = this.width + "px"), rr.style.height = this.height + "px"
      }
      eq(rr) {
        return this.left == rr.left && this.top == rr.top && this.width == rr.width && this.height == rr.height && this.className == rr.className
      }
      static forRange(rr, Wr, or) {
        if (or.empty) {
          let mr = rr.coordsAtPos(or.head, or.assoc || 1);
          if (!mr) return [];
          let xr = Tx(rr);
          return [new ux(Wr, mr.left - xr.left, mr.top - xr.top, null, mr.bottom - mr.top)]
        }
        return function(rr, Wr, or) {
          if (or.to <= rr.viewport.from || or.from >= rr.viewport.to) return [];
          let mr = Math.max(or.from, rr.viewport.from),
            xr = Math.min(or.to, rr.viewport.to),
            Vr = rr.textDirection == gW.LTR,
            Zr = rr.contentDOM,
            dr = Zr.getBoundingClientRect(),
            Rr = Tx(rr),
            gr = Zr.querySelector(".cm-line"),
            Xr = gr && window.getComputedStyle(gr),
            nr = dr.left + (Xr ? parseInt(Xr.paddingLeft) + Math.min(0, parseInt(Xr.textIndent)) : 0),
            Sr = dr.right - (Xr ? parseInt(Xr.paddingRight) : 0),
            Er = Ho(rr, mr, 1),
            Br = Ho(rr, xr, -1),
            Nr = Er.type == Or.Text ? Er : null,
            Ur = Br.type == Or.Text ? Br : null;
          Nr && (rr.lineWrapping || Er.widgetLineBreaks) && (Nr = Yx(rr, mr, 1, Nr));
          Ur && (rr.lineWrapping || Br.widgetLineBreaks) && (Ur = Yx(rr, xr, -1, Ur));
          if (Nr && Ur && Nr.from == Ur.from && Nr.to == Ur.to) return Dr(pr(or.from, or.to, Nr));
          {
            let Wr = Nr ? pr(or.from, null, Nr) : Kr(Er, !1),
              mr = Ur ? pr(null, or.to, Ur) : Kr(Br, !0),
              xr = [];
            return (Nr || Er).to < (Ur || Br).from - (Nr && Ur ? 1 : 0) || Er.widgetLineBreaks > 1 && Wr.bottom + rr.defaultLineHeight / 2 < mr.top ? xr.push(zr(nr, Wr.bottom, Sr, mr.top)) : Wr.bottom < mr.top && rr.elementAtHeight((Wr.bottom + mr.top) / 2).type == Or.Text && (Wr.bottom = mr.top = (Wr.bottom + mr.top) / 2), Dr(Wr).concat(xr).concat(Dr(mr))
          }

          function zr(rr, or, mr, xr) {
            return new ux(Wr, rr - Rr.left, or - Rr.top, Math.max(0, mr - rr), xr - or)
          }

          function Dr(rr) {
            let {
              top: Wr,
              bottom: or,
              horizontal: mr
            } = rr, xr = [];
            for (let Vr = 0; Vr < mr.length; Vr += 2) xr.push(zr(mr[Vr], Wr, mr[Vr + 1], or));
            return xr
          }

          function pr(Wr, or, mr) {
            let xr = 1e9,
              Zr = -1e9,
              dr = [];

            function Rr(Wr, or, Rr, gr, Xr) {
              let Er = rr.coordsAtPos(Wr, Wr == mr.to ? -2 : 2),
                Br = rr.coordsAtPos(Rr, Rr == mr.from ? 2 : -2);
              Er && Br && (xr = Math.min(Er.top, Br.top, xr), Zr = Math.max(Er.bottom, Br.bottom, Zr), Xr == gW.LTR ? dr.push(Vr && or ? nr : Er.left, Vr && gr ? Sr : Br.right) : dr.push(!Vr && gr ? nr : Br.left, !Vr && or ? Sr : Er.right))
            }
            let gr = null !== Wr && void 0 !== Wr ? Wr : mr.from,
              Xr = null !== or && void 0 !== or ? or : mr.to;
            for (let Vr of rr.Pxr)
              if (Vr.to > gr && Vr.from < Xr)
                for (let mr = Math.max(Vr.from, gr), xr = Math.min(Vr.to, Xr);;) {
                  let Vr = rr.state.doc.lineAt(mr);
                  for (let Zr of rr.bidiSpans(Vr)) {
                    let rr = Zr.from + Vr.from,
                      dr = Zr.to + Vr.from;
                    if (rr >= xr) break;
                    dr > mr && Rr(Math.max(rr, mr), null == Wr && rr <= gr, Math.min(dr, xr), null == or && dr >= Xr, Zr.dir)
                  }
                  if (mr = Vr.to + 1, mr >= xr) break
                }
            return 0 == dr.length && Rr(gr, null == Wr, Xr, null == or, rr.textDirection), {
              top: xr,
              bottom: Zr,
              horizontal: dr
            }
          }

          function Kr(rr, Wr) {
            let or = dr.top + (Wr ? rr.top : rr.bottom);
            return {
              top: or,
              bottom: or,
              horizontal: []
            }
          }
        }(rr, Wr, or)
      }
    }

    function Tx(rr) {
      let Wr = rr.scrollDOM.getBoundingClientRect();
      return {
        left: (rr.textDirection == gW.LTR ? Wr.left : Wr.right - rr.scrollDOM.clientWidth * rr.scaleX) - rr.scrollDOM.scrollLeft * rr.scaleX,
        top: Wr.top - rr.scrollDOM.scrollTop * rr.scaleY
      }
    }

    function Yx(rr, Wr, or, mr) {
      let xr = rr.coordsAtPos(Wr, 2 * or);
      if (!xr) return mr;
      let Vr = rr.dom.getBoundingClientRect(),
        Zr = (xr.top + xr.bottom) / 2,
        dr = rr.posAtCoords({
          x: Vr.left + 1,
          y: Zr
        }),
        Rr = rr.posAtCoords({
          x: Vr.right - 1,
          y: Zr
        });
      return null == dr || null == Rr ? mr : {
        from: Math.max(mr.from, Math.min(dr, Rr)),
        to: Math.min(mr.to, Math.max(dr, Rr))
      }
    }
    class sx {
      constructor(rr, Wr) {
        this.view = rr, this.layer = Wr, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
          read: this.measure.bind(this),
          write: this.draw.bind(this)
        }, this.dom = rr.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), Wr.above && this.dom.classList.add("cm-layer-above"), Wr.class && this.dom.classList.add(Wr.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this.setOrder(rr.state), rr.requestMeasure(this.measureReq), Wr.mount && Wr.mount(this.dom, rr)
      }
      update(rr) {
        rr.startState.facet(yx) != rr.state.facet(yx) && this.setOrder(rr.state), (this.layer.update(rr, this.dom) || rr.geometryChanged) && (this.scale(), rr.view.requestMeasure(this.measureReq))
      }
      docViewUpdate(rr) {
        !1 !== this.layer.updateOnDocViewUpdate && rr.requestMeasure(this.measureReq)
      }
      setOrder(rr) {
        let Wr = 0,
          or = rr.facet(yx);
        for (; Wr < or.length && or[Wr] != this.layer;) Wr++;
        this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - Wr)
      }
      measure() {
        return this.layer.markers(this.view)
      }
      scale() {
        let {
          scaleX: rr,
          scaleY: Wr
        } = this.view;
        rr == this.scaleX && Wr == this.scaleY || (this.scaleX = rr, this.scaleY = Wr, this.dom.style.transform = `scale(${1/rr}, ${1/Wr})`)
      }
      draw(rr) {
        if (rr.length != this.drawn.length || rr.some(((rr, Wr) => {
            return or = rr, mr = this.drawn[Wr], !(or.constructor == mr.constructor && or.eq(mr));
            var or, mr
          }))) {
          let Wr = this.dom.firstChild,
            or = 0;
          for (let mr of rr) mr.update && Wr && mr.constructor && this.drawn[or].constructor && mr.update(Wr, this.drawn[or]) ? (Wr = Wr.nextSibling, or++) : this.dom.insertBefore(mr.draw(), Wr);
          for (; Wr;) {
            let rr = Wr.nextSibling;
            Wr.remove(), Wr = rr
          }
          this.drawn = rr, Qr.webkit && (this.dom.style.display = this.dom.firstChild ? "" : "none")
        }
      }
      destroy() {
        this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove()
      }
    }
    const yx = mr.r.define();

    function ix(rr) {
      return [yW.define((Wr => new sx(Wr, rr))), yx.of(rr)]
    }
    const Px = mr.r.define({
      combine: rr => (0, mr.X)(rr, {
        cursorBlinkRate: 1200,
        drawRangeCursor: !0,
        iosSelectionHandles: !0
      }, {
        cursorBlinkRate: (rr, Wr) => Math.min(rr, Wr),
        drawRangeCursor: (rr, Wr) => rr || Wr
      })
    });

    function jx() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Px.of(rr), WV, mV, xV, vW.of(!0)]
    }

    function rV(rr) {
      return rr.startState.facet(Px) != rr.state.facet(Px)
    }
    const WV = ix({
      above: !0,
      markers(rr) {
        let {
          state: Wr
        } = rr, or = Wr.facet(Px), xr = [];
        for (let Vr of Wr.selection.zS) {
          let Zr = Vr == Wr.selection.main;
          if (Vr.empty || or.drawRangeCursor && !(Zr && Qr.ios && or.iosSelectionHandles)) {
            let Wr = Zr ? "cm-cursor cm-cursor-primary" : "cm-cursor cm-cursor-secondary",
              or = Vr.empty ? Vr : mr.n.cursor(Vr.head, Vr.assoc);
            for (let mr of ux.forRange(rr, Wr, or)) xr.push(mr)
          }
        }
        return xr
      },
      update(rr, Wr) {
        rr.transactions.some((rr => rr.selection)) && (Wr.style.animationName = "cm-blink" == Wr.style.animationName ? "cm-blink2" : "cm-blink");
        let or = rV(rr);
        return or && oV(rr.state, Wr), rr.docChanged || rr.selectionSet || or
      },
      mount(rr, Wr) {
        oV(Wr.state, rr)
      },
      class: "cm-cursorLayer"
    });

    function oV(rr, Wr) {
      Wr.style.animationDuration = rr.facet(Px).cursorBlinkRate + "ms"
    }
    const mV = ix({
        above: !1,
        markers(rr) {
          let Wr = [],
            {
              main: or,
              zS: xr
            } = rr.state.selection;
          for (let mr of xr)
            if (!mr.empty)
              for (let or of ux.forRange(rr, "cm-selectionBackground", mr)) Wr.push(or);
          if (Qr.ios && !or.empty && rr.state.facet(Px).iosSelectionHandles) {
            for (let xr of ux.forRange(rr, "cm-selectionHandle cm-selectionHandle-start", mr.n.cursor(or.from, 1))) Wr.push(xr);
            for (let xr of ux.forRange(rr, "cm-selectionHandle cm-selectionHandle-end", mr.n.cursor(or.to, 1))) Wr.push(xr)
          }
          return Wr
        },
        update: (rr, Wr) => rr.docChanged || rr.selectionSet || rr.viewportChanged || rV(rr),
        class: "cm-selectionLayer"
      }),
      xV = mr.y.highest(fx.theme({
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
      VV = mr.H.define({
        map: (rr, Wr) => null == rr ? null : Wr.mapPos(rr)
      }),
      ZV = mr.I.define({
        create: () => null,
        update: (rr, Wr) => (null != rr && (rr = Wr.changes.mapPos(rr)), Wr.effects.reduce(((rr, Wr) => Wr.is(VV) ? Wr.value : rr), rr))
      }),
      dV = yW.fromClass(class {
        constructor(rr) {
          this.view = rr, this.cursor = null, this.measureReq = {
            read: this.readPos.bind(this),
            write: this.drawCursor.bind(this)
          }
        }
        update(rr) {
          var Wr;
          let or = rr.state.field(ZV);
          null == or ? null != this.cursor && (null === (Wr = this.cursor) || void 0 === Wr || Wr.remove(), this.cursor = null) : (this.cursor || (this.cursor = this.view.scrollDOM.appendChild(document.createElement("div")), this.cursor.className = "cm-dropCursor"), (rr.startState.field(ZV) != or || rr.docChanged || rr.geometryChanged) && this.view.requestMeasure(this.measureReq))
        }
        readPos() {
          let {
            view: rr
          } = this, Wr = rr.state.field(ZV), or = null != Wr && rr.coordsAtPos(Wr);
          if (!or) return null;
          let mr = rr.scrollDOM.getBoundingClientRect();
          return {
            left: or.left - mr.left + rr.scrollDOM.scrollLeft * rr.scaleX,
            top: or.top - mr.top + rr.scrollDOM.scrollTop * rr.scaleY,
            height: or.bottom - or.top
          }
        }
        drawCursor(rr) {
          if (this.cursor) {
            let {
              scaleX: Wr,
              scaleY: or
            } = this.view;
            rr ? (this.cursor.style.left = rr.left / Wr + "px", this.cursor.style.top = rr.top / or + "px", this.cursor.style.height = rr.height / or + "px") : this.cursor.style.left = "-100000px"
          }
        }
        destroy() {
          this.cursor && this.cursor.remove()
        }
        setDropPos(rr) {
          this.view.state.field(ZV) != rr && this.view.dispatch({
            effects: VV.of(rr)
          })
        }
      }, {
        eventObservers: {
          dragover(rr) {
            this.setDropPos(this.view.posAtCoords({
              x: rr.clientX,
              y: rr.clientY
            }))
          },
          dragleave(rr) {
            rr.target != this.view.contentDOM && this.view.contentDOM.contains(rr.relatedTarget) || this.setDropPos(null)
          },
          dragend() {
            this.setDropPos(null)
          },
          drop() {
            this.setDropPos(null)
          }
        }
      });

    function RV() {
      return [ZV, dV]
    }

    function gV(rr, Wr, or, mr, xr) {
      Wr.lastIndex = 0;
      for (let Vr, Zr = rr.iterRange(or, mr), dr = or; !Zr.next().done; dr += Zr.value.length)
        if (!Zr.lineBreak)
          for (; Vr = Wr.exec(Zr.value);) xr(dr + Vr.index, Vr)
    }
    class XV {
      constructor(rr) {
        const {
          regexp: Wr,
          decoration: or,
          decorate: mr,
          boundary: xr,
          maxLength: Vr = 1e3
        } = rr;
        if (!Wr.global) throw new RangeError("The regular expression given to MatchDecorator should have its 'g' flag set");
        if (this.regexp = Wr, mr) this.addMatch = (rr, Wr, or, xr) => mr(xr, or, or + rr[0].length, rr, Wr);
        else if ("function" == typeof or) this.addMatch = (rr, Wr, mr, xr) => {
          let Vr = or(rr, Wr, mr);
          Vr && xr(mr, mr + rr[0].length, Vr)
        };
        else {
          if (!or) throw new RangeError("Either 'decorate' or 'decoration' should be provided to MatchDecorator");
          this.addMatch = (rr, Wr, mr, xr) => xr(mr, mr + rr[0].length, or)
        }
        this.boundary = xr, this.maxLength = Vr
      }
      createDeco(rr) {
        let Wr = new mr.A,
          or = Wr.add.bind(Wr);
        for (let {
            from: mr,
            to: xr
          }
          of
          function(rr, Wr) {
            let or = rr.Pxr;
            if (1 == or.length && or[0].from == rr.viewport.from && or[0].to == rr.viewport.to) return or;
            let mr = [];
            for (let {
                from: xr,
                to: Vr
              }
              of or) xr = Math.max(rr.state.doc.lineAt(xr).from, xr - Wr), Vr = Math.min(rr.state.doc.lineAt(Vr).to, Vr + Wr), mr.length && mr[mr.length - 1].to >= xr ? mr[mr.length - 1].to = Vr : mr.push({
              from: xr,
              to: Vr
            });
            return mr
          }(rr, this.maxLength)) gV(rr.state.doc, this.regexp, mr, xr, ((Wr, mr) => this.addMatch(mr, rr, Wr, or)));
        return Wr.finish()
      }
      updateDeco(rr, Wr) {
        let or = 1e9,
          mr = -1;
        return rr.docChanged && rr.changes.iterChanges(((Wr, xr, Vr, Zr) => {
          Zr >= rr.view.viewport.from && Vr <= rr.view.viewport.to && (or = Math.min(Vr, or), mr = Math.max(Zr, mr))
        })), rr.viewportMoved || mr - or > 1e3 ? this.createDeco(rr.view) : mr > -1 ? this.updateRange(rr.view, Wr.map(rr.changes), or, mr) : Wr
      }
      updateRange(rr, Wr, or, mr) {
        for (let xr of rr.Pxr) {
          let Vr = Math.max(xr.from, or),
            Zr = Math.min(xr.to, mr);
          if (Zr >= Vr) {
            let or = rr.state.doc.lineAt(Vr),
              mr = or.to < Zr ? rr.state.doc.lineAt(Zr) : or,
              dr = Math.max(xr.from, or.from),
              Rr = Math.min(xr.to, mr.to);
            if (this.boundary) {
              for (; Vr > or.from; Vr--)
                if (this.boundary.test(or.text[Vr - 1 - or.from])) {
                  dr = Vr;
                  break
                } for (; Zr < mr.to; Zr++)
                if (this.boundary.test(mr.text[Zr - mr.from])) {
                  Rr = Zr;
                  break
                }
            }
            let gr, Xr = [],
              nr = (rr, Wr, or) => Xr.push(or.range(rr, Wr));
            if (or == mr)
              for (this.regexp.lastIndex = dr - or.from;
                (gr = this.regexp.exec(or.text)) && gr.index < Rr - or.from;) this.addMatch(gr, rr, gr.index + or.from, nr);
            else gV(rr.state.doc, this.regexp, dr, Rr, ((Wr, or) => this.addMatch(or, rr, Wr, nr)));
            Wr = Wr.update({
              filterFrom: dr,
              filterTo: Rr,
              filter: (rr, Wr) => rr < dr || Wr > Rr,
              add: Xr
            })
          }
        }
        return Wr
      }
    }
    const nV = null != /x/.unicode ? "gu" : "g",
      SV = new RegExp("[\0-\b\n-\x1f\x7f-\x9f\xad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]", nV),
      EV = {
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
    let BV = null;
    const NV = mr.r.define({
      combine(rr) {
        let Wr = (0, mr.X)(rr, {
          render: null,
          specialChars: SV,
          addSpecialChars: null
        });
        return (Wr.replaceTabs = ! function() {
          var rr;
          if (null == BV && "undefined" != typeof document && document.body) {
            let Wr = document.body.style;
            BV = null != (null !== (rr = Wr.tabSize) && void 0 !== rr ? rr : Wr.MozTabSize)
          }
          return BV || !1
        }()) && (Wr.specialChars = new RegExp("\t|" + Wr.specialChars.source, nV)), Wr.addSpecialChars && (Wr.specialChars = new RegExp(Wr.specialChars.source + "|" + Wr.addSpecialChars.source, nV)), Wr
      }
    });

    function UV() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [NV.of(rr), zV || (zV = yW.fromClass(class {
        constructor(rr) {
          this.view = rr, this.nm = kr.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(rr.state.facet(NV)), this.nm = this.decorator.createDeco(rr)
        }
        makeDecorator(rr) {
          return new XV({
            regexp: rr.specialChars,
            decoration: (Wr, or, xr) => {
              let {
                doc: Vr
              } = or.state, Zr = (0, mr.R)(Wr[0], 0);
              if (9 == Zr) {
                let rr = Vr.lineAt(xr),
                  Wr = or.state.tabSize,
                  Zr = (0, mr.Z)(rr.text, Wr, xr - rr.from);
                return kr.replace({
                  widget: new pV((Wr - Zr % Wr) * this.view.defaultCharacterWidth / this.view.scaleX)
                })
              }
              return this.decorationCache[Zr] || (this.decorationCache[Zr] = kr.replace({
                widget: new DV(rr, Zr)
              }))
            },
            boundary: rr.replaceTabs ? void 0 : /[^]/
          })
        }
        update(rr) {
          let Wr = rr.state.facet(NV);
          rr.startState.facet(NV) != Wr ? (this.decorator = this.makeDecorator(Wr), this.nm = this.decorator.createDeco(rr.view)) : this.nm = this.decorator.updateDeco(rr, this.nm)
        }
      }, {
        nm: rr => rr.nm
      }))]
    }
    let zV = null;
    class DV extends wr {
      constructor(rr, Wr) {
        super(), this.options = rr, this.code = Wr
      }
      eq(rr) {
        return rr.code == this.code
      }
      toDOM(rr) {
        let Wr = function(rr) {
            return rr >= 32 ? "\u2022" : 10 == rr ? "\u2424" : String.fromCharCode(9216 + rr)
          }(this.code),
          or = rr.state.phrase("Control character") + " " + (EV[this.code] || "0x" + this.code.toString(16)),
          mr = this.options.render && this.options.render(this.code, or, Wr);
        if (mr) return mr;
        let xr = document.createElement("span");
        return xr.textContent = Wr, xr.title = or, xr.setAttribute("aria-label", or), xr.className = "cm-specialChar", xr
      }
      ignoreEvent() {
        return !1
      }
    }
    class pV extends wr {
      constructor(rr) {
        super(), this.width = rr
      }
      eq(rr) {
        return rr.width == this.width
      }
      toDOM() {
        let rr = document.createElement("span");
        return rr.textContent = "\t", rr.className = "cm-tab", rr.style.width = this.width + "px", rr
      }
      ignoreEvent() {
        return !1
      }
    }

    function KV() {
      return lV
    }
    const LV = kr.line({
        class: "cm-activeLine"
      }),
      lV = yW.fromClass(class {
        constructor(rr) {
          this.nm = this.getDeco(rr)
        }
        update(rr) {
          (rr.docChanged || rr.selectionSet) && (this.nm = this.getDeco(rr.view))
        }
        getDeco(rr) {
          let Wr = -1,
            or = [];
          for (let mr of rr.state.selection.zS) {
            let xr = rr.lineBlockAt(mr.head);
            xr.from > Wr && (or.push(LV.range(xr.from)), Wr = xr.from)
          }
          return kr.set(or)
        }
      }, {
        nm: rr => rr.nm
      });
    class QV extends wr {
      constructor(rr) {
        super(), this.content = rr
      }
      toDOM(rr) {
        let Wr = document.createElement("span");
        return Wr.className = "cm-placeholder", Wr.style.pointerEvents = "none", Wr.appendChild("string" == typeof this.content ? document.createTextNode(this.content) : "function" == typeof this.content ? this.content(rr) : this.content.cloneNode(!0)), Wr.setAttribute("aria-hidden", "true"), Wr
      }
      coordsAt(rr) {
        let Wr = rr.firstChild ? Jr(rr.firstChild) : [];
        if (!Wr.length) return null;
        let or = window.getComputedStyle(rr.parentNode),
          mr = sr(Wr[0], "rtl" != or.direction),
          xr = parseInt(or.lineHeight);
        return mr.bottom - mr.top > 1.5 * xr ? {
          left: mr.left,
          right: mr.right,
          top: mr.top,
          bottom: mr.top + xr
        } : mr
      }
      ignoreEvent() {
        return !1
      }
    }

    function FV(rr) {
      let Wr = yW.fromClass(class {
        constructor(Wr) {
          this.view = Wr, this.placeholder = rr ? kr.set([kr.widget({
            widget: new QV(rr),
            side: 1
          }).range(0)]) : kr.none
        }
        get nm() {
          return this.view.state.doc.length ? kr.none : this.placeholder
        }
      }, {
        nm: rr => rr.nm
      });
      return "string" == typeof rr ? [Wr, fx.contentAttributes.of({
        "aria-placeholder": rr
      })] : Wr
    }
    const aV = 2e3;

    function CV(rr, Wr) {
      let or = rr.posAtCoords({
          x: Wr.clientX,
          y: Wr.clientY
        }, !1),
        xr = rr.state.doc.lineAt(or),
        Vr = or - xr.from,
        Zr = Vr > aV ? -1 : Vr == xr.length ? function(rr, Wr) {
          let or = rr.coordsAtPos(rr.viewport.from);
          return or ? Math.round(Math.abs((or.left - Wr) / rr.defaultCharacterWidth)) : -1
        }(rr, Wr.clientX) : (0, mr.Z)(xr.text, rr.state.tabSize, or - xr.from);
      return {
        line: xr.number,
        col: Zr,
        off: Vr
      }
    }

    function AV(rr, Wr) {
      let or = CV(rr, Wr),
        xr = rr.state.selection;
      return or ? {
        update(rr) {
          if (rr.docChanged) {
            let Wr = rr.changes.mapPos(rr.startState.doc.line(or.line).from),
              mr = rr.state.doc.lineAt(Wr);
            or = {
              line: mr.number,
              col: or.col,
              off: Math.min(or.off, mr.length)
            }, xr = xr.map(rr.changes)
          }
        },
        get(Wr, Vr, Zr) {
          let dr = CV(rr, Wr);
          if (!dr) return xr;
          let Rr = function(rr, Wr, or) {
            let xr = Math.min(Wr.line, or.line),
              Vr = Math.max(Wr.line, or.line),
              Zr = [];
            if (Wr.off > aV || or.off > aV || Wr.col < 0 || or.col < 0) {
              let dr = Math.min(Wr.off, or.off),
                Rr = Math.max(Wr.off, or.off);
              for (let Wr = xr; Wr <= Vr; Wr++) {
                let or = rr.doc.line(Wr);
                or.length <= Rr && Zr.push(mr.n.range(or.from + dr, or.to + Rr))
              }
            } else {
              let dr = Math.min(Wr.col, or.col),
                Rr = Math.max(Wr.col, or.col);
              for (let Wr = xr; Wr <= Vr; Wr++) {
                let or = rr.doc.line(Wr),
                  xr = (0, mr.bb)(or.text, dr, rr.tabSize, !0);
                if (xr < 0) Zr.push(mr.n.cursor(or.to));
                else {
                  let Wr = (0, mr.bb)(or.text, Rr, rr.tabSize);
                  Zr.push(mr.n.range(or.from + xr, or.from + Wr))
                }
              }
            }
            return Zr
          }(rr.state, or, dr);
          return Rr.length ? Zr ? mr.n.create(Rr.concat(xr.zS)) : mr.n.create(Rr) : xr
        }
      } : null
    }

    function fV(rr) {
      let Wr = (null === rr || void 0 === rr ? void 0 : rr.eventFilter) || (rr => rr.altKey && 0 == rr.button);
      return fx.mouseSelectionStyle.of(((rr, or) => Wr(or) ? AV(rr, or) : null))
    }
    const wV = {
        Alt: [18, rr => !!rr.altKey],
        Control: [17, rr => !!rr.ctrlKey],
        Shift: [16, rr => !!rr.shiftKey],
        Meta: [91, rr => !!rr.metaKey]
      },
      OV = {
        style: "cursor: crosshair"
      };

    function kV() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        [Wr, or] = wV[rr.key || "Alt"],
        mr = yW.fromClass(class {
          constructor(rr) {
            this.view = rr, this.isDown = !1
          }
          set(rr) {
            this.isDown != rr && (this.isDown = rr, this.view.update([]))
          }
        }, {
          eventObservers: {
            keydown(rr) {
              this.set(rr.keyCode == Wr || or(rr))
            },
            keyup(rr) {
              rr.keyCode != Wr && or(rr) || this.set(!1)
            },
            mousemove(rr) {
              this.set(or(rr))
            }
          }
        });
      return [mr, fx.contentAttributes.of((rr => {
        var Wr;
        return (null === (Wr = rr.plugin(mr)) || void 0 === Wr ? void 0 : Wr.isDown) ? OV : null
      }))]
    }
    const hV = "-10000px";
    class cV {
      constructor(rr, Wr, or, mr) {
        this.facet = Wr, this.createTooltipView = or, this.removeTooltipView = mr, this.input = rr.state.facet(Wr), this.tooltips = this.input.filter((rr => rr));
        let xr = null;
        this.tooltipViews = this.tooltips.map((rr => xr = or(rr, xr)))
      }
      update(rr, Wr) {
        var or;
        let mr = rr.state.facet(this.facet),
          xr = mr.filter((rr => rr));
        if (mr === this.input) {
          for (let Wr of this.tooltipViews) Wr.update && Wr.update(rr);
          return !1
        }
        let Vr = [],
          Zr = Wr ? [] : null;
        for (let dr = 0; dr < xr.length; dr++) {
          let or = xr[dr],
            mr = -1;
          if (or) {
            for (let rr = 0; rr < this.tooltips.length; rr++) {
              let Wr = this.tooltips[rr];
              Wr && Wr.create == or.create && (mr = rr)
            }
            if (mr < 0) Vr[dr] = this.createTooltipView(or, dr ? Vr[dr - 1] : null), Zr && (Zr[dr] = !!or.above);
            else {
              let or = Vr[dr] = this.tooltipViews[mr];
              Zr && (Zr[dr] = Wr[mr]), or.update && or.update(rr)
            }
          }
        }
        for (let dr of this.tooltipViews) Vr.indexOf(dr) < 0 && (this.removeTooltipView(dr), null === (or = dr.destroy) || void 0 === or || or.call(dr));
        return Wr && (Zr.forEach(((rr, or) => Wr[or] = rr)), Wr.length = Zr.length), this.input = mr, this.tooltips = xr, this.tooltipViews = Vr, !0
      }
    }

    function bV(rr) {
      let Wr = rr.dom.ownerDocument.documentElement;
      return {
        top: 0,
        left: 0,
        bottom: Wr.clientHeight,
        right: Wr.clientWidth
      }
    }
    const GV = mr.r.define({
        combine: rr => {
          var Wr, or, mr;
          return {
            position: Qr.ios ? "absolute" : (null === (Wr = rr.find((rr => rr.position))) || void 0 === Wr ? void 0 : Wr.position) || "fixed",
            parent: (null === (or = rr.find((rr => rr.parent))) || void 0 === or ? void 0 : or.parent) || null,
            tooltipSpace: (null === (mr = rr.find((rr => rr.tooltipSpace))) || void 0 === mr ? void 0 : mr.tooltipSpace) || bV
          }
        }
      }),
      tV = new WeakMap,
      eV = yW.fromClass(class {
        constructor(rr) {
          this.view = rr, this.above = [], this.inView = !0, this.madeAbsolute = !1, this.lastTransaction = 0, this.measureTimeout = -1;
          let Wr = rr.state.facet(GV);
          this.position = Wr.position, this.parent = Wr.parent, this.classes = rr.themeClasses, this.createContainer(), this.measureReq = {
            read: this.readMeasure.bind(this),
            write: this.writeMeasure.bind(this),
            key: this
          }, this.resizeObserver = "function" == typeof ResizeObserver ? new ResizeObserver((() => this.measureSoon())) : null, this.manager = new cV(rr, JV, ((rr, Wr) => this.createTooltip(rr, Wr)), (rr => {
            this.resizeObserver && this.resizeObserver.unobserve(rr.dom), rr.dom.remove()
          })), this.above = this.manager.tooltips.map((rr => !!rr.above)), this.intersectionObserver = "function" == typeof IntersectionObserver ? new IntersectionObserver((rr => {
            Date.now() > this.lastTransaction - 50 && rr.length > 0 && rr[rr.length - 1].intersectionRatio < 1 && this.measureSoon()
          }), {
            threshold: [1]
          }) : null, this.observeIntersection(), rr.win.addEventListener("resize", this.measureSoon = this.measureSoon.bind(this)), this.maybeMeasure()
        }
        createContainer() {
          this.parent ? (this.container = document.createElement("div"), this.container.style.position = "relative", this.container.className = this.view.themeClasses, this.parent.appendChild(this.container)) : this.container = this.view.dom
        }
        observeIntersection() {
          if (this.intersectionObserver) {
            this.intersectionObserver.disconnect();
            for (let rr of this.manager.tooltipViews) this.intersectionObserver.observe(rr.dom)
          }
        }
        measureSoon() {
          this.measureTimeout < 0 && (this.measureTimeout = setTimeout((() => {
            this.measureTimeout = -1, this.maybeMeasure()
          }), 50))
        }
        update(rr) {
          rr.transactions.length && (this.lastTransaction = Date.now());
          let Wr = this.manager.update(rr, this.above);
          Wr && this.observeIntersection();
          let or = Wr || rr.geometryChanged,
            mr = rr.state.facet(GV);
          if (mr.position != this.position && !this.madeAbsolute) {
            this.position = mr.position;
            for (let rr of this.manager.tooltipViews) rr.dom.style.position = this.position;
            or = !0
          }
          if (mr.parent != this.parent) {
            this.parent && this.container.remove(), this.parent = mr.parent, this.createContainer();
            for (let rr of this.manager.tooltipViews) this.container.appendChild(rr.dom);
            or = !0
          } else this.parent && this.view.themeClasses != this.classes && (this.classes = this.container.className = this.view.themeClasses);
          or && this.maybeMeasure()
        }
        createTooltip(rr, Wr) {
          let or = rr.create(this.view),
            mr = Wr ? Wr.dom : null;
          if (or.dom.classList.add("cm-tooltip"), rr.arrow && !or.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")) {
            let rr = document.createElement("div");
            rr.className = "cm-tooltip-arrow", or.dom.appendChild(rr)
          }
          return or.dom.style.position = this.position, or.dom.style.top = hV, or.dom.style.left = "0px", this.container.insertBefore(or.dom, mr), or.mount && or.mount(this.view), this.resizeObserver && this.resizeObserver.observe(or.dom), or
        }
        destroy() {
          var rr, Wr, or;
          this.view.win.removeEventListener("resize", this.measureSoon);
          for (let mr of this.manager.tooltipViews) mr.dom.remove(), null === (rr = mr.destroy) || void 0 === rr || rr.call(mr);
          this.parent && this.container.remove(), null === (Wr = this.resizeObserver) || void 0 === Wr || Wr.disconnect(), null === (or = this.intersectionObserver) || void 0 === or || or.disconnect(), clearTimeout(this.measureTimeout)
        }
        readMeasure() {
          let rr = 1,
            Wr = 1,
            or = !1;
          if ("fixed" == this.position && this.manager.tooltipViews.length) {
            let {
              dom: rr
            } = this.manager.tooltipViews[0];
            if (Qr.safari) {
              let Wr = rr.getBoundingClientRect();
              or = Math.abs(Wr.top + 1e4) > 1 || Math.abs(Wr.left) > 1
            } else or = !!rr.offsetParent && rr.offsetParent != this.container.ownerDocument.body
          }
          if (or || "absolute" == this.position)
            if (this.parent) {
              let or = this.parent.getBoundingClientRect();
              or.width && or.height && (rr = or.width / this.parent.offsetWidth, Wr = or.height / this.parent.offsetHeight)
            } else({
              scaleX: rr,
              scaleY: Wr
            } = this.view.viewState);
          let mr = this.view.scrollDOM.getBoundingClientRect(),
            xr = Ro(this.view);
          return {
            visible: {
              left: mr.left + xr.left,
              top: mr.top + xr.top,
              right: mr.right - xr.right,
              bottom: mr.bottom - xr.bottom
            },
            parent: this.parent ? this.container.getBoundingClientRect() : this.view.dom.getBoundingClientRect(),
            pos: this.manager.tooltips.map(((rr, Wr) => {
              let or = this.manager.tooltipViews[Wr];
              return or.getCoords ? or.getCoords(rr.pos) : this.view.coordsAtPos(rr.pos)
            })),
            size: this.manager.tooltipViews.map((rr => {
              let {
                dom: Wr
              } = rr;
              return Wr.getBoundingClientRect()
            })),
            space: this.view.state.facet(GV).tooltipSpace(this.view),
            scaleX: rr,
            scaleY: Wr,
            makeAbsolute: or
          }
        }
        writeMeasure(rr) {
          var Wr;
          if (rr.makeAbsolute) {
            this.madeAbsolute = !0, this.position = "absolute";
            for (let rr of this.manager.tooltipViews) rr.dom.style.position = "absolute"
          }
          let {
            visible: or,
            space: mr,
            scaleX: xr,
            scaleY: Vr
          } = rr, Zr = [];
          for (let dr = 0; dr < this.manager.tooltips.length; dr++) {
            let Rr = this.manager.tooltips[dr],
              gr = this.manager.tooltipViews[dr],
              {
                dom: Xr
              } = gr,
              nr = rr.pos[dr],
              Sr = rr.size[dr];
            if (!nr || !1 !== Rr.clip && (nr.bottom <= Math.max(or.top, mr.top) || nr.top >= Math.min(or.bottom, mr.bottom) || nr.right < Math.max(or.left, mr.left) - .1 || nr.left > Math.min(or.right, mr.right) + .1)) {
              Xr.style.top = hV;
              continue
            }
            let Er = Rr.arrow ? gr.dom.querySelector(".cm-tooltip-arrow") : null,
              Br = Er ? 7 : 0,
              Nr = Sr.right - Sr.left,
              Ur = null !== (Wr = tV.get(gr)) && void 0 !== Wr ? Wr : Sr.bottom - Sr.top,
              zr = gr.offset || MV,
              Dr = this.view.textDirection == gW.LTR,
              pr = Sr.width > mr.right - mr.left ? Dr ? mr.left : mr.right - Sr.width : Dr ? Math.max(mr.left, Math.min(nr.left - (Er ? 14 : 0) + zr.x, mr.right - Nr)) : Math.min(Math.max(mr.left, nr.left - Nr + (Er ? 14 : 0) - zr.x), mr.right - Nr),
              Kr = this.above[dr];
            !Rr.strictSide && (Kr ? nr.top - Ur - Br - zr.y < mr.top : nr.bottom + Ur + Br + zr.y > mr.bottom) && Kr == mr.bottom - nr.bottom > nr.top - mr.top && (Kr = this.above[dr] = !Kr);
            let Lr = (Kr ? nr.top - mr.top : mr.bottom - nr.bottom) - Br;
            if (Lr < Ur && !1 !== gr.resize) {
              if (Lr < this.view.defaultLineHeight) {
                Xr.style.top = hV;
                continue
              }
              tV.set(gr, Ur), Xr.style.height = (Ur = Lr) / Vr + "px"
            } else Xr.style.height && (Xr.style.height = "");
            let lr = Kr ? nr.top - Ur - Br - zr.y : nr.bottom + Br + zr.y,
              Qr = pr + Nr;
            if (!0 !== gr.overlap)
              for (let rr of Zr) rr.left < Qr && rr.right > pr && rr.top < lr + Ur && rr.bottom > lr && (lr = Kr ? rr.top - Ur - 2 - Br : rr.bottom + Br + 2);
            if ("absolute" == this.position ? (Xr.style.top = (lr - rr.parent.top) / Vr + "px", IV(Xr, (pr - rr.parent.left) / xr)) : (Xr.style.top = lr / Vr + "px", IV(Xr, pr / xr)), Er) {
              let rr = nr.left + (Dr ? zr.x : -zr.x) - (pr + 14 - 7);
              Er.style.left = rr / xr + "px"
            }!0 !== gr.overlap && Zr.push({
              left: pr,
              top: lr,
              right: Qr,
              bottom: lr + Ur
            }), Xr.classList.toggle("cm-tooltip-above", Kr), Xr.classList.toggle("cm-tooltip-below", !Kr), gr.positioned && gr.positioned(rr.space)
          }
        }
        maybeMeasure() {
          if (this.manager.tooltips.length && (this.view.inView && this.view.requestMeasure(this.measureReq), this.inView != this.view.inView && (this.inView = this.view.inView, !this.inView)))
            for (let rr of this.manager.tooltipViews) rr.dom.style.top = hV
        }
      }, {
        eventObservers: {
          scroll() {
            this.maybeMeasure()
          }
        }
      });

    function IV(rr, Wr) {
      let or = parseInt(rr.style.left, 10);
      (isNaN(or) || Math.abs(Wr - or) > 1) && (rr.style.left = Wr + "px")
    }
    const vV = fx.baseTheme({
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
      MV = {
        x: 0,
        y: 0
      },
      JV = mr.r.define({
        enables: [eV, vV]
      }),
      qV = mr.r.define({
        combine: rr => rr.reduce(((rr, Wr) => rr.concat(Wr)), [])
      });
    class HV {
      static create(rr) {
        return new HV(rr)
      }
      constructor(rr) {
        this.view = rr, this.mounted = !1, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new cV(rr, qV, ((rr, Wr) => this.createHostedView(rr, Wr)), (rr => rr.dom.remove()))
      }
      createHostedView(rr, Wr) {
        let or = rr.create(this.view);
        return or.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(or.dom, Wr ? Wr.dom.nextSibling : this.dom.firstChild), this.mounted && or.mount && or.mount(this.view), or
      }
      mount(rr) {
        for (let Wr of this.manager.tooltipViews) Wr.mount && Wr.mount(rr);
        this.mounted = !0
      }
      positioned(rr) {
        for (let Wr of this.manager.tooltipViews) Wr.positioned && Wr.positioned(rr)
      }
      update(rr) {
        this.manager.update(rr)
      }
      destroy() {
        var rr;
        for (let Wr of this.manager.tooltipViews) null === (rr = Wr.destroy) || void 0 === rr || rr.call(Wr)
      }
      passProp(rr) {
        let Wr;
        for (let or of this.manager.tooltipViews) {
          let mr = or[rr];
          if (void 0 !== mr)
            if (void 0 === Wr) Wr = mr;
            else if (Wr !== mr) return
        }
        return Wr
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
    const uV = JV.compute([qV], (rr => {
      let Wr = rr.facet(qV);
      return 0 === Wr.length ? null : {
        pos: Math.min(...Wr.map((rr => rr.pos))),
        end: Math.max(...Wr.map((rr => {
          var Wr;
          return null !== (Wr = rr.end) && void 0 !== Wr ? Wr : rr.pos
        }))),
        create: HV.create,
        above: Wr[0].above,
        arrow: Wr.some((rr => rr.arrow))
      }
    }));
    class TV {
      constructor(rr, Wr, or, mr, xr) {
        this.view = rr, this.source = Wr, this.field = or, this.setHover = mr, this.hoverTime = xr, this.hoverTimeout = -1, this.restartTimeout = -1, this.pending = null, this.lastMove = {
          x: 0,
          y: 0,
          target: rr.dom,
          time: 0
        }, this.checkHover = this.checkHover.bind(this), rr.dom.addEventListener("mouseleave", this.mouseleave = this.mouseleave.bind(this)), rr.dom.addEventListener("mousemove", this.mousemove = this.mousemove.bind(this))
      }
      update() {
        this.pending && (this.pending = null, clearTimeout(this.restartTimeout), this.restartTimeout = setTimeout((() => this.startHover()), 20))
      }
      get active() {
        return this.view.state.field(this.field)
      }
      checkHover() {
        if (this.hoverTimeout = -1, this.active.length) return;
        let rr = Date.now() - this.lastMove.time;
        rr < this.hoverTime ? this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime - rr) : this.startHover()
      }
      startHover() {
        clearTimeout(this.restartTimeout);
        let {
          view: rr,
          lastMove: Wr
        } = this, or = rr.docView.tile.nearest(Wr.target);
        if (!or) return;
        let mr, xr = 1;
        if (or.isWidget()) mr = or.posAtStart;
        else {
          if (mr = rr.posAtCoords(Wr), null == mr) return;
          let or = rr.coordsAtPos(mr);
          if (!or || Wr.y < or.top || Wr.y > or.bottom || Wr.x < or.left - rr.defaultCharacterWidth || Wr.x > or.right + rr.defaultCharacterWidth) return;
          let Vr = rr.bidiSpans(rr.state.doc.lineAt(mr)).find((rr => rr.from <= mr && rr.to >= mr)),
            Zr = Vr && Vr.dir == gW.RTL ? -1 : 1;
          xr = Wr.x < or.left ? -Zr : Zr
        }
        let Vr = this.source(rr, mr, xr);
        if (null === Vr || void 0 === Vr ? void 0 : Vr.then) {
          let Wr = this.pending = {
            pos: mr
          };
          Vr.then((or => {
            this.pending == Wr && (this.pending = null, !or || Array.isArray(or) && !or.length || rr.dispatch({
              effects: this.setHover.of(Array.isArray(or) ? or : [or])
            }))
          }), (Wr => uW(rr.state, Wr, "hover tooltip")))
        } else !Vr || Array.isArray(Vr) && !Vr.length || rr.dispatch({
          effects: this.setHover.of(Array.isArray(Vr) ? Vr : [Vr])
        })
      }
      get tooltip() {
        let rr = this.view.plugin(eV),
          Wr = rr ? rr.manager.tooltips.findIndex((rr => rr.create == HV.create)) : -1;
        return Wr > -1 ? rr.manager.tooltipViews[Wr] : null
      }
      mousemove(rr) {
        var Wr, or;
        this.lastMove = {
          x: rr.clientX,
          y: rr.clientY,
          target: rr.target,
          time: Date.now()
        }, this.hoverTimeout < 0 && (this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime));
        let {
          active: mr,
          tooltip: xr
        } = this;
        if (mr.length && xr && ! function(rr, Wr) {
            let or, {
              left: mr,
              right: xr,
              top: Vr,
              bottom: Zr
            } = rr.getBoundingClientRect();
            if (or = rr.querySelector(".cm-tooltip-arrow")) {
              let rr = or.getBoundingClientRect();
              Vr = Math.min(rr.top, Vr), Zr = Math.max(rr.bottom, Zr)
            }
            return Wr.clientX >= mr - YV && Wr.clientX <= xr + YV && Wr.clientY >= Vr - YV && Wr.clientY <= Zr + YV
          }(xr.dom, rr) || this.pending) {
          let {
            pos: xr
          } = mr[0] || this.pending, Vr = null !== (or = null === (Wr = mr[0]) || void 0 === Wr ? void 0 : Wr.end) && void 0 !== or ? or : xr;
          (xr == Vr ? this.view.posAtCoords(this.lastMove) == xr : function(rr, Wr, or, mr, xr) {
            let Vr = rr.scrollDOM.getBoundingClientRect(),
              Zr = rr.documentTop + rr.documentPadding.top + rr.contentHeight;
            if (Vr.left > mr || Vr.right < mr || Vr.top > xr || Math.min(Vr.bottom, Zr) < xr) return !1;
            let dr = rr.posAtCoords({
              x: mr,
              y: xr
            }, !1);
            return dr >= Wr && dr <= or
          }(this.view, xr, Vr, rr.clientX, rr.clientY)) || (this.view.dispatch({
            effects: this.setHover.of([])
          }), this.pending = null)
        }
      }
      mouseleave(rr) {
        clearTimeout(this.hoverTimeout), this.hoverTimeout = -1;
        let {
          active: Wr
        } = this;
        if (Wr.length) {
          let {
            tooltip: Wr
          } = this;
          Wr && Wr.dom.contains(rr.relatedTarget) ? this.watchTooltipLeave(Wr.dom) : this.view.dispatch({
            effects: this.setHover.of([])
          })
        }
      }
      watchTooltipLeave(rr) {
        let Wr = or => {
          rr.removeEventListener("mouseleave", Wr), this.active.length && !this.view.dom.contains(or.relatedTarget) && this.view.dispatch({
            effects: this.setHover.of([])
          })
        };
        rr.addEventListener("mouseleave", Wr)
      }
      destroy() {
        clearTimeout(this.hoverTimeout), clearTimeout(this.restartTimeout), this.view.dom.removeEventListener("mouseleave", this.mouseleave), this.view.dom.removeEventListener("mousemove", this.mousemove)
      }
    }
    const YV = 4;

    function sV(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        or = mr.H.define(),
        xr = mr.I.define({
          create: () => [],
          update(rr, xr) {
            if (rr.length && (Wr.hideOnChange && (xr.docChanged || xr.selection) ? rr = [] : Wr.hideOn && (rr = rr.filter((rr => !Wr.hideOn(xr, rr)))), xr.docChanged)) {
              let Wr = [];
              for (let or of rr) {
                let rr = xr.changes.mapPos(or.pos, -1, mr.v.TrackDel);
                if (null != rr) {
                  let mr = Object.assign(Object.create(null), or);
                  mr.pos = rr, null != mr.end && (mr.end = xr.changes.mapPos(mr.end)), Wr.push(mr)
                }
              }
              rr = Wr
            }
            for (let Wr of xr.effects) Wr.is(or) && (rr = Wr.value), Wr.is(iV) && (rr = []);
            return rr
          },
          provide: rr => qV.from(rr)
        });
      return {
        active: xr,
        extension: [xr, yW.define((mr => new TV(mr, rr, xr, or, Wr.hoverTime || 300))), uV]
      }
    }

    function yV(rr, Wr) {
      let or = rr.plugin(eV);
      if (!or) return null;
      let mr = or.manager.tooltips.indexOf(Wr);
      return mr < 0 ? null : or.manager.tooltipViews[mr]
    }
    const iV = mr.H.define();
    const PV = mr.r.define({
      combine(rr) {
        let Wr, or;
        for (let mr of rr) Wr = Wr || mr.topContainer, or = or || mr.bottomContainer;
        return {
          topContainer: Wr,
          bottomContainer: or
        }
      }
    });

    function jV(rr, Wr) {
      let or = rr.plugin(rZ),
        mr = or ? or.specs.indexOf(Wr) : -1;
      return mr > -1 ? or.panels[mr] : null
    }
    const rZ = yW.fromClass(class {
      constructor(rr) {
        this.input = rr.state.facet(mZ), this.specs = this.input.filter((rr => rr)), this.panels = this.specs.map((Wr => Wr(rr)));
        let Wr = rr.state.facet(PV);
        this.top = new WZ(rr, !0, Wr.topContainer), this.bottom = new WZ(rr, !1, Wr.bottomContainer), this.top.sync(this.panels.filter((rr => rr.top))), this.bottom.sync(this.panels.filter((rr => !rr.top)));
        for (let or of this.panels) or.dom.classList.add("cm-panel"), or.mount && or.mount()
      }
      update(rr) {
        let Wr = rr.state.facet(PV);
        this.top.container != Wr.topContainer && (this.top.sync([]), this.top = new WZ(rr.view, !0, Wr.topContainer)), this.bottom.container != Wr.bottomContainer && (this.bottom.sync([]), this.bottom = new WZ(rr.view, !1, Wr.bottomContainer)), this.top.syncClasses(), this.bottom.syncClasses();
        let or = rr.state.facet(mZ);
        if (or != this.input) {
          let Wr = or.filter((rr => rr)),
            mr = [],
            xr = [],
            Vr = [],
            Zr = [];
          for (let or of Wr) {
            let Wr, dr = this.specs.indexOf(or);
            dr < 0 ? (Wr = or(rr.view), Zr.push(Wr)) : (Wr = this.panels[dr], Wr.update && Wr.update(rr)), mr.push(Wr), (Wr.top ? xr : Vr).push(Wr)
          }
          this.specs = Wr, this.panels = mr, this.top.sync(xr), this.bottom.sync(Vr);
          for (let rr of Zr) rr.dom.classList.add("cm-panel"), rr.mount && rr.mount()
        } else
          for (let mr of this.panels) mr.update && mr.update(rr)
      }
      destroy() {
        this.top.sync([]), this.bottom.sync([])
      }
    }, {
      provide: rr => fx.scrollMargins.of((Wr => {
        let or = Wr.plugin(rr);
        return or && {
          top: or.top.scrollMargin(),
          bottom: or.bottom.scrollMargin()
        }
      }))
    });
    class WZ {
      constructor(rr, Wr, or) {
        this.view = rr, this.top = Wr, this.container = or, this.dom = void 0, this.classes = "", this.panels = [], this.syncClasses()
      }
      sync(rr) {
        for (let Wr of this.panels) Wr.destroy && rr.indexOf(Wr) < 0 && Wr.destroy();
        this.panels = rr, this.syncDOM()
      }
      syncDOM() {
        if (0 == this.panels.length) return void(this.dom && (this.dom.remove(), this.dom = void 0));
        if (!this.dom) {
          this.dom = document.createElement("div"), this.dom.className = this.top ? "cm-panels cm-panels-top" : "cm-panels cm-panels-bottom", this.dom.style[this.top ? "top" : "bottom"] = "0";
          let rr = this.container || this.view.dom;
          rr.insertBefore(this.dom, this.top ? rr.firstChild : null)
        }
        let rr = this.dom.firstChild;
        for (let Wr of this.panels)
          if (Wr.dom.parentNode == this.dom) {
            for (; rr != Wr.dom;) rr = oZ(rr);
            rr = rr.nextSibling
          } else this.dom.insertBefore(Wr.dom, rr);
        for (; rr;) rr = oZ(rr)
      }
      scrollMargin() {
        return !this.dom || this.container ? 0 : Math.max(0, this.top ? this.dom.getBoundingClientRect().bottom - Math.max(0, this.view.scrollDOM.getBoundingClientRect().top) : Math.min(innerHeight, this.view.scrollDOM.getBoundingClientRect().bottom) - this.dom.getBoundingClientRect().top)
      }
      syncClasses() {
        if (this.container && this.classes != this.view.themeClasses) {
          for (let rr of this.classes.split(" ")) rr && this.container.classList.remove(rr);
          for (let rr of (this.classes = this.view.themeClasses).split(" ")) rr && this.container.classList.add(rr)
        }
      }
    }

    function oZ(rr) {
      let Wr = rr.nextSibling;
      return rr.remove(), Wr
    }
    const mZ = mr.r.define({
      enables: rZ
    });

    function xZ(rr, Wr) {
      let or, xr = new Promise((rr => or = rr)),
        Vr = rr => function(rr, Wr, or) {
          let mr = Wr.content ? Wr.content(rr, (() => Zr(null))) : null;
          if (!mr) {
            if (mr = (0, nr.c)("form"), Wr.input) {
              let rr = (0, nr.c)("input", Wr.input);
              /^(text|password|number|email|tel|url)$/.test(rr.type) && rr.classList.add("cm-textfield"), rr.name || (rr.name = "input"), mr.appendChild((0, nr.c)("label", (Wr.label || "") + ": ", rr))
            } else mr.appendChild(document.createTextNode(Wr.label || ""));
            mr.appendChild(document.createTextNode(" ")), mr.appendChild((0, nr.c)("button", {
              class: "cm-button",
              type: "submit"
            }, Wr.submitLabel || "OK"))
          }
          let xr = "FORM" == mr.nodeName ? [mr] : mr.querySelectorAll("form");
          for (let dr = 0; dr < xr.length; dr++) {
            let rr = xr[dr];
            rr.addEventListener("keydown", (Wr => {
              27 == Wr.keyCode ? (Wr.preventDefault(), Zr(null)) : 13 == Wr.keyCode && (Wr.preventDefault(), Zr(rr))
            })), rr.addEventListener("submit", (Wr => {
              Wr.preventDefault(), Zr(rr)
            }))
          }
          let Vr = (0, nr.c)("div", mr, (0, nr.c)("button", {
            onclick: () => Zr(null),
            "aria-label": rr.state.phrase("close"),
            class: "cm-dialog-close",
            type: "button"
          }, ["\xd7"]));
          Wr.class && (Vr.className = Wr.class);

          function Zr(Wr) {
            Vr.contains(Vr.ownerDocument.activeElement) && rr.focus(), or(Wr)
          }
          return Vr.classList.add("cm-dialog"), {
            dom: Vr,
            top: Wr.top,
            mount: () => {
              if (Wr.focus) {
                let rr;
                rr = "string" == typeof Wr.focus ? mr.querySelector(Wr.focus) : mr.querySelector("input") || mr.querySelector("button"), rr && "select" in rr ? rr.select() : rr && "focus" in rr && rr.focus()
              }
            }
          }
        }(rr, Wr, or);
      rr.state.field(VZ, !1) ? rr.dispatch({
        effects: ZZ.of(Vr)
      }) : rr.dispatch({
        effects: mr.H.appendConfig.of(VZ.init((() => [Vr])))
      });
      let Zr = dZ.of(Vr);
      return {
        close: Zr,
        result: xr.then((Wr => ((rr.win.queueMicrotask || (Wr => rr.win.setTimeout(Wr, 10)))((() => {
          rr.state.field(VZ).indexOf(Vr) > -1 && rr.dispatch({
            effects: Zr
          })
        })), Wr)))
      }
    }
    const VZ = mr.I.define({
        create: () => [],
        update(rr, Wr) {
          for (let or of Wr.effects) or.is(ZZ) ? rr = [or.value].concat(rr) : or.is(dZ) && (rr = rr.filter((rr => rr != or.value)));
          return rr
        },
        provide: rr => mZ.computeN([rr], (Wr => Wr.field(rr)))
      }),
      ZZ = mr.H.define(),
      dZ = mr.H.define();
    class RZ extends mr.F {
      compare(rr) {
        return this == rr || this.constructor == rr.constructor && this.eq(rr)
      }
      eq(rr) {
        return !1
      }
      destroy(rr) {}
    }
    RZ.prototype.elementClass = "", RZ.prototype.toDOM = void 0, RZ.prototype.mapMode = mr.v.TrackBefore, RZ.prototype.startSide = RZ.prototype.endSide = -1, RZ.prototype.point = !0;
    const gZ = mr.r.define(),
      XZ = mr.r.define(),
      nZ = {
        class: "",
        renderEmptyElements: !1,
        elementStyle: "",
        markers: () => mr.E.empty,
        lineMarker: () => null,
        widgetMarker: () => null,
        lineMarkerChange: null,
        initialSpacer: null,
        updateSpacer: null,
        domEventHandlers: {},
        side: "before"
      },
      SZ = mr.r.define();

    function EZ(rr) {
      return [NZ(), SZ.of({
        ...nZ,
        ...rr
      })]
    }
    const BZ = mr.r.define({
      combine: rr => rr.some((rr => rr))
    });

    function NZ(rr) {
      let Wr = [UZ];
      return rr && !1 === rr.fixed && Wr.push(BZ.of(!0)), Wr
    }
    const UZ = yW.fromClass(class {
      constructor(rr) {
        this.view = rr, this.domAfter = null, this.prevViewport = rr.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.gutters = rr.state.facet(SZ).map((Wr => new KZ(rr, Wr))), this.fixed = !rr.state.facet(BZ);
        for (let Wr of this.gutters) "after" == Wr.config.side ? this.getDOMAfter().appendChild(Wr.dom) : this.dom.appendChild(Wr.dom);
        this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), rr.scrollDOM.insertBefore(this.dom, rr.contentDOM)
      }
      getDOMAfter() {
        return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domAfter.style.position = this.fixed ? "sticky" : "", this.view.scrollDOM.appendChild(this.domAfter)), this.domAfter
      }
      update(rr) {
        if (this.updateGutters(rr)) {
          let Wr = this.prevViewport,
            or = rr.view.viewport,
            mr = Math.min(Wr.to, or.to) - Math.max(Wr.from, or.from);
          this.syncGutters(mr < .8 * (or.to - or.from))
        }
        if (rr.geometryChanged) {
          let rr = this.view.contentHeight / this.view.scaleY + "px";
          this.dom.style.minHeight = rr, this.domAfter && (this.domAfter.style.minHeight = rr)
        }
        this.view.state.facet(BZ) != !this.fixed && (this.fixed = !this.fixed, this.dom.style.position = this.fixed ? "sticky" : "", this.domAfter && (this.domAfter.style.position = this.fixed ? "sticky" : "")), this.prevViewport = rr.view.viewport
      }
      syncGutters(rr) {
        let Wr = this.dom.nextSibling;
        rr && (this.dom.remove(), this.domAfter && this.domAfter.remove());
        let or = mr.E.iter(this.view.state.facet(gZ), this.view.viewport.from),
          xr = [],
          Vr = this.gutters.map((rr => new pZ(rr, this.view.viewport, -this.view.documentPadding.top)));
        for (let mr of this.view.viewportLineBlocks)
          if (xr.length && (xr = []), Array.isArray(mr.type)) {
            let rr = !0;
            for (let Wr of mr.type)
              if (Wr.type == Or.Text && rr) {
                DZ(or, xr, Wr.from);
                for (let rr of Vr) rr.line(this.view, Wr, xr);
                rr = !1
              } else if (Wr.widget)
              for (let rr of Vr) rr.widget(this.view, Wr)
          } else if (mr.type == Or.Text) {
          DZ(or, xr, mr.from);
          for (let rr of Vr) rr.line(this.view, mr, xr)
        } else if (mr.widget)
          for (let rr of Vr) rr.widget(this.view, mr);
        for (let mr of Vr) mr.finish();
        rr && (this.view.scrollDOM.insertBefore(this.dom, Wr), this.domAfter && this.view.scrollDOM.appendChild(this.domAfter))
      }
      updateGutters(rr) {
        let Wr = rr.startState.facet(SZ),
          or = rr.state.facet(SZ),
          xr = rr.docChanged || rr.heightChanged || rr.viewportChanged || !mr.E.eq(rr.startState.facet(gZ), rr.state.facet(gZ), rr.view.viewport.from, rr.view.viewport.to);
        if (Wr == or)
          for (let mr of this.gutters) mr.update(rr) && (xr = !0);
        else {
          xr = !0;
          let mr = [];
          for (let xr of or) {
            let or = Wr.indexOf(xr);
            or < 0 ? mr.push(new KZ(this.view, xr)) : (this.gutters[or].update(rr), mr.push(this.gutters[or]))
          }
          for (let rr of this.gutters) rr.dom.remove(), mr.indexOf(rr) < 0 && rr.destroy();
          for (let rr of mr) "after" == rr.config.side ? this.getDOMAfter().appendChild(rr.dom) : this.dom.appendChild(rr.dom);
          this.gutters = mr
        }
        return xr
      }
      destroy() {
        for (let rr of this.gutters) rr.destroy();
        this.dom.remove(), this.domAfter && this.domAfter.remove()
      }
    }, {
      provide: rr => fx.scrollMargins.of((Wr => {
        let or = Wr.plugin(rr);
        if (!or || 0 == or.gutters.length || !or.fixed) return null;
        let mr = or.dom.offsetWidth * Wr.scaleX,
          xr = or.domAfter ? or.domAfter.offsetWidth * Wr.scaleX : 0;
        return Wr.textDirection == gW.LTR ? {
          left: mr,
          right: xr
        } : {
          right: mr,
          left: xr
        }
      }))
    });

    function zZ(rr) {
      return Array.isArray(rr) ? rr : [rr]
    }

    function DZ(rr, Wr, or) {
      for (; rr.value && rr.from <= or;) rr.from == or && Wr.push(rr.value), rr.next()
    }
    class pZ {
      constructor(rr, Wr, or) {
        this.gutter = rr, this.height = or, this.i = 0, this.cursor = mr.E.iter(rr.markers, Wr.from)
      }
      addElement(rr, Wr, or) {
        let {
          gutter: mr
        } = this, xr = (Wr.top - this.height) / rr.scaleY, Vr = Wr.height / rr.scaleY;
        if (this.i == mr.elements.length) {
          let Wr = new LZ(rr, Vr, xr, or);
          mr.elements.push(Wr), mr.dom.appendChild(Wr.dom)
        } else mr.elements[this.i].update(rr, Vr, xr, or);
        this.height = Wr.bottom, this.i++
      }
      line(rr, Wr, or) {
        let mr = [];
        DZ(this.cursor, mr, Wr.from), or.length && (mr = mr.concat(or));
        let xr = this.gutter.config.lineMarker(rr, Wr, mr);
        xr && mr.unshift(xr);
        let Vr = this.gutter;
        (0 != mr.length || Vr.config.renderEmptyElements) && this.addElement(rr, Wr, mr)
      }
      widget(rr, Wr) {
        let or = this.gutter.config.widgetMarker(rr, Wr.widget, Wr),
          mr = or ? [or] : null;
        for (let xr of rr.state.facet(XZ)) {
          let or = xr(rr, Wr.widget, Wr);
          or && (mr || (mr = [])).push(or)
        }
        mr && this.addElement(rr, Wr, mr)
      }
      finish() {
        let rr = this.gutter;
        for (; rr.elements.length > this.i;) {
          let Wr = rr.elements.pop();
          rr.dom.removeChild(Wr.dom), Wr.destroy()
        }
      }
    }
    class KZ {
      constructor(rr, Wr) {
        this.view = rr, this.config = Wr, this.elements = [], this.spacer = null, this.dom = document.createElement("div"), this.dom.className = "cm-gutter" + (this.config.class ? " " + this.config.class : "");
        for (let or in Wr.domEventHandlers) this.dom.addEventListener(or, (mr => {
          let xr, Vr = mr.target;
          if (Vr != this.dom && this.dom.contains(Vr)) {
            for (; Vr.parentNode != this.dom;) Vr = Vr.parentNode;
            let rr = Vr.getBoundingClientRect();
            xr = (rr.top + rr.bottom) / 2
          } else xr = mr.clientY;
          let Zr = rr.lineBlockAtHeight(xr - rr.documentTop);
          Wr.domEventHandlers[or](rr, Zr, mr) && mr.preventDefault()
        }));
        this.markers = zZ(Wr.markers(rr)), Wr.initialSpacer && (this.spacer = new LZ(rr, 0, 0, [Wr.initialSpacer(rr)]), this.dom.appendChild(this.spacer.dom), this.spacer.dom.style.cssText += "visibility: hidden; pointer-events: none")
      }
      update(rr) {
        let Wr = this.markers;
        if (this.markers = zZ(this.config.markers(rr.view)), this.spacer && this.config.updateSpacer) {
          let Wr = this.config.updateSpacer(this.spacer.markers[0], rr);
          Wr != this.spacer.markers[0] && this.spacer.update(rr.view, 0, 0, [Wr])
        }
        let or = rr.view.viewport;
        return !mr.E.eq(this.markers, Wr, or.from, or.to) || !!this.config.lineMarkerChange && this.config.lineMarkerChange(rr)
      }
      destroy() {
        for (let rr of this.elements) rr.destroy()
      }
    }
    class LZ {
      constructor(rr, Wr, or, mr) {
        this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(rr, Wr, or, mr)
      }
      update(rr, Wr, or, mr) {
        this.height != Wr && (this.height = Wr, this.dom.style.height = Wr + "px"), this.above != or && (this.dom.style.marginTop = (this.above = or) ? or + "px" : ""),
          function(rr, Wr) {
            if (rr.length != Wr.length) return !1;
            for (let or = 0; or < rr.length; or++)
              if (!rr[or].compare(Wr[or])) return !1;
            return !0
          }(this.markers, mr) || this.setMarkers(rr, mr)
      }
      setMarkers(rr, Wr) {
        let or = "cm-gutterElement",
          mr = this.dom.firstChild;
        for (let xr = 0, Vr = 0;;) {
          let Zr = Vr,
            dr = xr < Wr.length ? Wr[xr++] : null,
            Rr = !1;
          if (dr) {
            let rr = dr.elementClass;
            rr && (or += " " + rr);
            for (let Wr = Vr; Wr < this.markers.length; Wr++)
              if (this.markers[Wr].compare(dr)) {
                Zr = Wr, Rr = !0;
                break
              }
          } else Zr = this.markers.length;
          for (; Vr < Zr;) {
            let rr = this.markers[Vr++];
            if (rr.toDOM) {
              rr.destroy(mr);
              let Wr = mr.nextSibling;
              mr.remove(), mr = Wr
            }
          }
          if (!dr) break;
          dr.toDOM && (Rr ? mr = mr.nextSibling : this.dom.insertBefore(dr.toDOM(rr), mr)), Rr && Vr++
        }
        this.dom.className = or, this.markers = Wr
      }
      destroy() {
        this.setMarkers(null, [])
      }
    }
    const lZ = mr.r.define(),
      QZ = mr.r.define(),
      FZ = mr.r.define({
        combine: rr => (0, mr.X)(rr, {
          formatNumber: String,
          domEventHandlers: {}
        }, {
          domEventHandlers(rr, Wr) {
            let or = Object.assign({}, rr);
            for (let mr in Wr) {
              let rr = or[mr],
                xr = Wr[mr];
              or[mr] = rr ? (Wr, or, mr) => rr(Wr, or, mr) || xr(Wr, or, mr) : xr
            }
            return or
          }
        })
      });
    class aZ extends RZ {
      constructor(rr) {
        super(), this.number = rr
      }
      eq(rr) {
        return this.number == rr.number
      }
      toDOM() {
        return document.createTextNode(this.number)
      }
    }

    function CZ(rr, Wr) {
      return rr.state.facet(FZ).formatNumber(Wr, rr.state)
    }
    const AZ = SZ.compute([FZ], (rr => ({
      class: "cm-lineNumbers",
      renderEmptyElements: !1,
      markers: rr => rr.state.facet(lZ),
      lineMarker: (rr, Wr, or) => or.some((rr => rr.toDOM)) ? null : new aZ(CZ(rr, rr.state.doc.lineAt(Wr.from).number)),
      widgetMarker: (rr, Wr, or) => {
        for (let mr of rr.state.facet(QZ)) {
          let xr = mr(rr, Wr, or);
          if (xr) return xr
        }
        return null
      },
      lineMarkerChange: rr => rr.startState.facet(FZ) != rr.state.facet(FZ),
      initialSpacer: rr => new aZ(CZ(rr, wZ(rr.state.doc.lines))),
      updateSpacer(rr, Wr) {
        let or = CZ(Wr.view, wZ(Wr.view.state.doc.lines));
        return or == rr.number ? rr : new aZ(or)
      },
      domEventHandlers: rr.facet(FZ).domEventHandlers,
      side: "before"
    })));

    function fZ() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [FZ.of(rr), NZ(), AZ]
    }

    function wZ(rr) {
      let Wr = 9;
      for (; Wr < rr;) Wr = 10 * Wr + 9;
      return Wr
    }
    const OZ = new class extends RZ {
        constructor() {
          super(...arguments), this.elementClass = "cm-activeLineGutter"
        }
      },
      kZ = gZ.compute(["selection"], (rr => {
        let Wr = [],
          or = -1;
        for (let mr of rr.selection.zS) {
          let xr = rr.doc.lineAt(mr.head).from;
          xr > or && (or = xr, Wr.push(OZ.range(xr)))
        }
        return mr.E.of(Wr)
      }));

    function hZ() {
      return kZ
    }
  },
  53252: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => mr,
      e: () => Er,
      h: () => Zr,
      i: () => Xr,
      l: () => gr,
      p: () => hr,
      s: () => br,
      w: () => cr,
      z: () => Br
    });
    const mr = 1024;
    let xr = 0;
    class Vr {
      constructor(rr, Wr) {
        this.from = rr, this.to = Wr
      }
    }
    class Zr {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.id = xr++, this.perNode = !!rr.perNode, this.deserialize = rr.deserialize || (() => {
          throw new Error("This node type doesn't define a deserialize function")
        }), this.combine = rr.combine || null
      }
      add(rr) {
        if (this.perNode) throw new RangeError("Can't add per-node props to node types");
        return "function" != typeof rr && (rr = gr.match(rr)), Wr => {
          let or = rr(Wr);
          return void 0 === or ? null : [this, or]
        }
      }
    }
    Zr.closedBy = new Zr({
      deserialize: rr => rr.split(" ")
    }), Zr.openedBy = new Zr({
      deserialize: rr => rr.split(" ")
    }), Zr.group = new Zr({
      deserialize: rr => rr.split(" ")
    }), Zr.isolate = new Zr({
      deserialize: rr => {
        if (rr && "rtl" != rr && "ltr" != rr && "auto" != rr) throw new RangeError("Invalid value for isolate: " + rr);
        return rr || "auto"
      }
    }), Zr.contextHash = new Zr({
      perNode: !0
    }), Zr.lookAhead = new Zr({
      perNode: !0
    }), Zr.mounted = new Zr({
      perNode: !0
    });
    class dr {
      constructor(rr, Wr, or) {
        let mr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.tree = rr, this.overlay = Wr, this.parser = or, this.bracketed = mr
      }
      static get(rr) {
        return rr && rr.props && rr.props[Zr.mounted.id]
      }
    }
    const Rr = Object.create(null);
    class gr {
      constructor(rr, Wr, or) {
        let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.name = rr, this.props = Wr, this.id = or, this.flags = mr
      }
      static define(rr) {
        let Wr = rr.props && rr.props.length ? Object.create(null) : Rr,
          or = (rr.top ? 1 : 0) | (rr.skipped ? 2 : 0) | (rr.error ? 4 : 0) | (null == rr.name ? 8 : 0),
          mr = new gr(rr.name || "", Wr, rr.id, or);
        if (rr.props)
          for (let xr of rr.props)
            if (Array.isArray(xr) || (xr = xr(mr)), xr) {
              if (xr[0].perNode) throw new RangeError("Can't store a per-node prop on a node type");
              Wr[xr[0].id] = xr[1]
            } return mr
      }
      prop(rr) {
        return this.props[rr.id]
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
      is(rr) {
        if ("string" == typeof rr) {
          if (this.name == rr) return !0;
          let Wr = this.prop(Zr.group);
          return !!Wr && Wr.indexOf(rr) > -1
        }
        return this.id == rr
      }
      static match(rr) {
        let Wr = Object.create(null);
        for (let or in rr)
          for (let mr of or.split(" ")) Wr[mr] = rr[or];
        return rr => {
          for (let or = rr.prop(Zr.group), mr = -1; mr < (or ? or.length : 0); mr++) {
            let xr = Wr[mr < 0 ? rr.name : or[mr]];
            if (xr) return xr
          }
        }
      }
    }
    gr.none = new gr("", Object.create(null), 0, 8);
    class Xr {
      constructor(rr) {
        this.types = rr;
        for (let Wr = 0; Wr < rr.length; Wr++)
          if (rr[Wr].id != Wr) throw new RangeError("Node type ids should correspond to array positions when creating a node set")
      }
      extend() {
        let rr = [];
        for (var Wr = arguments.length, or = new Array(Wr), mr = 0; mr < Wr; mr++) or[mr] = arguments[mr];
        for (let xr of this.types) {
          let Wr = null;
          for (let rr of or) {
            let or = rr(xr);
            if (or) {
              Wr || (Wr = Object.assign({}, xr.props));
              let rr = or[1],
                mr = or[0];
              mr.combine && mr.id in Wr && (rr = mr.combine(Wr[mr.id], rr)), Wr[mr.id] = rr
            }
          }
          rr.push(Wr ? new gr(xr.name, Wr, xr.id, xr.flags) : xr)
        }
        return new Xr(rr)
      }
    }
    const nr = new WeakMap,
      Sr = new WeakMap;
    var Er;
    ! function(rr) {
      rr[rr.ExcludeBuffers = 1] = "ExcludeBuffers", rr[rr.IncludeAnonymous = 2] = "IncludeAnonymous", rr[rr.IgnoreMounts = 4] = "IgnoreMounts", rr[rr.IgnoreOverlays = 8] = "IgnoreOverlays", rr[rr.EnterBracketed = 16] = "EnterBracketed"
    }(Er || (Er = {}));
    class Br {
      constructor(rr, Wr, or, mr, xr) {
        if (this.type = rr, this.children = Wr, this.positions = or, this.length = mr, this.props = null, xr && xr.length) {
          this.props = Object.create(null);
          for (let [rr, Wr] of xr) this.props["number" == typeof rr ? rr : rr.id] = Wr
        }
      }
      toString() {
        let rr = dr.get(this);
        if (rr && !rr.overlay) return rr.tree.toString();
        let Wr = "";
        for (let or of this.children) {
          let rr = or.toString();
          rr && (Wr && (Wr += ","), Wr += rr)
        }
        return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (Wr.length ? "(" + Wr + ")" : "") : Wr
      }
      cursor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return new Ar(this.topNode, rr)
      }
      cursorAt(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          or = nr.get(this) || this.topNode,
          mr = new Ar(or);
        return mr.moveTo(rr, Wr), nr.set(this, mr._tree), mr
      }
      get topNode() {
        return new Kr(this, 0, 0, null)
      }
      resolve(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          or = Dr(nr.get(this) || this.topNode, rr, Wr, !1);
        return nr.set(this, or), or
      }
      resolveInner(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          or = Dr(Sr.get(this) || this.topNode, rr, Wr, !0);
        return Sr.set(this, or), or
      }
      resolveStack(rr) {
        return function(rr, Wr, or) {
          let mr = rr.resolveInner(Wr, or),
            xr = null;
          for (let Vr = mr instanceof Kr ? mr : mr.context.parent; Vr; Vr = Vr.parent)
            if (Vr.index < 0) {
              let rr = Vr.parent;
              (xr || (xr = [mr])).push(rr.resolve(Wr, or)), Vr = rr
            } else {
              let rr = dr.get(Vr.tree);
              if (rr && rr.overlay && rr.overlay[0].from <= Wr && rr.overlay[rr.overlay.length - 1].to >= Wr) {
                let Zr = new Kr(rr.tree, rr.overlay[0].from + Vr.from, -1, Vr);
                (xr || (xr = [mr])).push(Dr(Zr, Wr, or, !1))
              }
            } return xr ? ar(xr) : mr
        }(this, rr, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0)
      }
      iterate(rr) {
        let {
          enter: Wr,
          leave: or,
          from: mr = 0,
          to: xr = this.length
        } = rr, Vr = rr.mode || 0, Zr = (Vr & Er.IncludeAnonymous) > 0;
        for (let dr = this.cursor(Vr | Er.IncludeAnonymous);;) {
          let rr = !1;
          if (dr.from <= xr && dr.to >= mr && (!Zr && dr.type.isAnonymous || !1 !== Wr(dr))) {
            if (dr.firstChild()) continue;
            rr = !0
          }
          for (; rr && or && (Zr || !dr.type.isAnonymous) && or(dr), !dr.nextSibling();) {
            if (!dr.parent()) return;
            rr = !0
          }
        }
      }
      prop(rr) {
        return rr.perNode ? this.props ? this.props[rr.id] : void 0 : this.type.prop(rr)
      }
      get propValues() {
        let rr = [];
        if (this.props)
          for (let Wr in this.props) rr.push([+Wr, this.props[Wr]]);
        return rr
      }
      balance() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return this.children.length <= 8 ? this : kr(gr.none, this.children, this.positions, 0, this.children.length, 0, this.length, ((rr, Wr, or) => new Br(this.type, rr, Wr, or, this.propValues)), rr.makeTree || ((rr, Wr, or) => new Br(gr.none, rr, Wr, or)))
      }
      static build(rr) {
        return function(rr) {
          var Wr;
          let {
            buffer: or,
            nodeSet: xr,
            maxBufferLength: Vr = mr,
            reused: dr = [],
            minRepeatType: Rr = xr.types.length
          } = rr, gr = Array.isArray(or) ? new Nr(or, or.length) : or, Xr = xr.types, nr = 0, Sr = 0;

          function Er(rr, Wr, or, mr, Zr, Br) {
            let {
              id: Nr,
              start: Qr,
              end: Fr,
              size: ar
            } = gr, Cr = Sr, Ar = nr;
            if (ar < 0) {
              if (gr.next(), -1 == ar) {
                let Wr = dr[Nr];
                return or.push(Wr), void mr.push(Qr - rr)
              }
              if (-3 == ar) return void(nr = Nr);
              if (-4 == ar) return void(Sr = Nr);
              throw new RangeError(`Unrecognized record size: ${ar}`)
            }
            let fr, wr, Or = Xr[Nr],
              hr = Qr - rr;
            if (Fr - Qr <= Vr && (wr = Lr(gr.pos - Wr, Zr))) {
              let Wr = new Uint16Array(wr.size - wr.skip),
                or = gr.pos - wr.size,
                mr = Wr.length;
              for (; gr.pos > or;) mr = lr(wr.start, Wr, mr);
              fr = new Ur(Wr, Fr - wr.start, xr), hr = wr.start - rr
            } else {
              let rr = gr.pos - ar;
              gr.next();
              let Wr = [],
                or = [],
                mr = Nr >= Rr ? Nr : -1,
                xr = 0,
                Zr = Fr;
              for (; gr.pos > rr;) mr >= 0 && gr.id == mr && gr.size >= 0 ? (gr.end <= Zr - Vr && (pr(Wr, or, Qr, xr, gr.end, Zr, mr, Cr, Ar), xr = Wr.length, Zr = gr.end), gr.next()) : Br > 2500 ? zr(Qr, rr, Wr, or) : Er(Qr, rr, Wr, or, mr, Br + 1);
              if (mr >= 0 && xr > 0 && xr < Wr.length && pr(Wr, or, Qr, xr, Qr, Zr, mr, Cr, Ar), Wr.reverse(), or.reverse(), mr > -1 && xr > 0) {
                let rr = Dr(Or, Ar);
                fr = kr(Or, Wr, or, 0, Wr.length, 0, Fr - Qr, rr, rr)
              } else fr = Kr(Or, Wr, or, Fr - Qr, Cr - Fr, Ar)
            }
            or.push(fr), mr.push(hr)
          }

          function zr(rr, Wr, or, mr) {
            let Zr = [],
              dr = 0,
              Rr = -1;
            for (; gr.pos > Wr;) {
              let {
                id: rr,
                start: Wr,
                end: or,
                size: mr
              } = gr;
              if (mr > 4) gr.next();
              else {
                if (Rr > -1 && Wr < Rr) break;
                Rr < 0 && (Rr = or - Vr), Zr.push(rr, Wr, or), dr++, gr.next()
              }
            }
            if (dr) {
              let Wr = new Uint16Array(4 * dr),
                Vr = Zr[Zr.length - 2];
              for (let rr = Zr.length - 3, or = 0; rr >= 0; rr -= 3) Wr[or++] = Zr[rr], Wr[or++] = Zr[rr + 1] - Vr, Wr[or++] = Zr[rr + 2] - Vr, Wr[or++] = or;
              or.push(new Ur(Wr, Zr[2] - Vr, xr)), mr.push(Vr - rr)
            }
          }

          function Dr(rr, Wr) {
            return (or, mr, xr) => {
              let Vr, dr, Rr = 0,
                gr = or.length - 1;
              if (gr >= 0 && (Vr = or[gr]) instanceof Br) {
                if (!gr && Vr.type == rr && Vr.length == xr) return Vr;
                (dr = Vr.prop(Zr.lookAhead)) && (Rr = mr[gr] + Vr.length + dr)
              }
              return Kr(rr, or, mr, xr, Rr, Wr)
            }
          }

          function pr(rr, Wr, or, mr, Vr, Zr, dr, Rr, gr) {
            let Xr = [],
              nr = [];
            for (; rr.length > mr;) Xr.push(rr.pop()), nr.push(Wr.pop() + or - Vr);
            rr.push(Kr(xr.types[dr], Xr, nr, Zr - Vr, Rr - Zr, gr)), Wr.push(Vr - or)
          }

          function Kr(rr, Wr, or, mr, xr, Vr, dr) {
            if (Vr) {
              let rr = [Zr.contextHash, Vr];
              dr = dr ? [rr].concat(dr) : [rr]
            }
            if (xr > 25) {
              let rr = [Zr.lookAhead, xr];
              dr = dr ? [rr].concat(dr) : [rr]
            }
            return new Br(rr, Wr, or, mr, dr)
          }

          function Lr(rr, Wr) {
            let or = gr.fork(),
              mr = 0,
              xr = 0,
              Zr = 0,
              dr = or.end - Vr,
              Xr = {
                size: 0,
                start: 0,
                skip: 0
              };
            rr: for (let Vr = or.pos - rr; or.pos > Vr;) {
              let rr = or.size;
              if (or.id == Wr && rr >= 0) {
                Xr.size = mr, Xr.start = xr, Xr.skip = Zr, Zr += 4, mr += 4, or.next();
                continue
              }
              let gr = or.pos - rr;
              if (rr < 0 || gr < Vr || or.start < dr) break;
              let nr = or.id >= Rr ? 4 : 0,
                Sr = or.start;
              for (or.next(); or.pos > gr;) {
                if (or.size < 0) {
                  if (-3 != or.size && -4 != or.size) break rr;
                  nr += 4
                } else or.id >= Rr && (nr += 4);
                or.next()
              }
              xr = Sr, mr += rr, Zr += nr
            }
            return (Wr < 0 || mr == rr) && (Xr.size = mr, Xr.start = xr, Xr.skip = Zr), Xr.size > 4 ? Xr : void 0
          }

          function lr(rr, Wr, or) {
            let {
              id: mr,
              start: xr,
              end: Vr,
              size: Zr
            } = gr;
            if (gr.next(), Zr >= 0 && mr < Rr) {
              let dr = or;
              if (Zr > 4) {
                let mr = gr.pos - (Zr - 4);
                for (; gr.pos > mr;) or = lr(rr, Wr, or)
              }
              Wr[--or] = dr, Wr[--or] = Vr - rr, Wr[--or] = xr - rr, Wr[--or] = mr
            } else - 3 == Zr ? nr = mr : -4 == Zr && (Sr = mr);
            return or
          }
          let Qr = [],
            Fr = [];
          for (; gr.pos > 0;) Er(rr.start || 0, rr.bufferStart || 0, Qr, Fr, -1, 0);
          let ar = null !== (Wr = rr.length) && void 0 !== Wr ? Wr : Qr.length ? Fr[0] + Qr[0].length : 0;
          return new Br(Xr[rr.topID], Qr.reverse(), Fr.reverse(), ar)
        }(rr)
      }
    }
    Br.empty = new Br(gr.none, [], [], 0);
    class Nr {
      constructor(rr, Wr) {
        this.buffer = rr, this.index = Wr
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
        return new Nr(this.buffer, this.index)
      }
    }
    class Ur {
      constructor(rr, Wr, or) {
        this.buffer = rr, this.length = Wr, this.set = or
      }
      get type() {
        return gr.none
      }
      toString() {
        let rr = [];
        for (let Wr = 0; Wr < this.buffer.length;) rr.push(this.childString(Wr)), Wr = this.buffer[Wr + 3];
        return rr.join(",")
      }
      childString(rr) {
        let Wr = this.buffer[rr],
          or = this.buffer[rr + 3],
          mr = this.set.types[Wr],
          xr = mr.name;
        if (/\W/.test(xr) && !mr.isError && (xr = JSON.stringify(xr)), or == (rr += 4)) return xr;
        let Vr = [];
        for (; rr < or;) Vr.push(this.childString(rr)), rr = this.buffer[rr + 3];
        return xr + "(" + Vr.join(",") + ")"
      }
      findChild(rr, Wr, or, mr, xr) {
        let {
          buffer: Vr
        } = this, Zr = -1;
        for (let dr = rr; dr != Wr && !(zr(xr, mr, Vr[dr + 1], Vr[dr + 2]) && (Zr = dr, or > 0)); dr = Vr[dr + 3]);
        return Zr
      }
      slice(rr, Wr, or) {
        let mr = this.buffer,
          xr = new Uint16Array(Wr - rr),
          Vr = 0;
        for (let Zr = rr, dr = 0; Zr < Wr;) {
          xr[dr++] = mr[Zr++], xr[dr++] = mr[Zr++] - or;
          let Wr = xr[dr++] = mr[Zr++] - or;
          xr[dr++] = mr[Zr++] - rr, Vr = Math.max(Vr, Wr)
        }
        return new Ur(xr, Vr, this.set)
      }
    }

    function zr(rr, Wr, or, mr) {
      switch (rr) {
        case -2:
          return or < Wr;
        case -1:
          return mr >= Wr && or < Wr;
        case 0:
          return or < Wr && mr > Wr;
        case 1:
          return or <= Wr && mr > Wr;
        case 2:
          return mr > Wr;
        case 4:
          return !0
      }
    }

    function Dr(rr, Wr, or, mr) {
      for (var xr; rr.from == rr.to || (or < 1 ? rr.from >= Wr : rr.from > Wr) || (or > -1 ? rr.to <= Wr : rr.to < Wr);) {
        let Wr = !mr && rr instanceof Kr && rr.index < 0 ? null : rr.parent;
        if (!Wr) return rr;
        rr = Wr
      }
      let Vr = mr ? 0 : Er.IgnoreOverlays;
      if (mr)
        for (let Zr = rr, dr = Zr.parent; dr; Zr = dr, dr = Zr.parent) Zr instanceof Kr && Zr.index < 0 && (null === (xr = dr.enter(Wr, or, Vr)) || void 0 === xr ? void 0 : xr.from) != Zr.from && (rr = dr);
      for (;;) {
        let mr = rr.enter(Wr, or, Vr);
        if (!mr) return rr;
        rr = mr
      }
    }
    class pr {
      cursor() {
        return new Ar(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)
      }
      getChild(rr) {
        let Wr = Lr(this, rr, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null);
        return Wr.length ? Wr[0] : null
      }
      getChildren(rr) {
        return Lr(this, rr, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
      }
      resolve(rr) {
        return Dr(this, rr, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !1)
      }
      resolveInner(rr) {
        return Dr(this, rr, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !0)
      }
      matchContext(rr) {
        return lr(this.parent, rr)
      }
      enterUnfinishedNodesBefore(rr) {
        let Wr = this.childBefore(rr),
          or = this;
        for (; Wr;) {
          let rr = Wr.lastChild;
          if (!rr || rr.to != Wr.to) break;
          rr.type.isError && rr.from == rr.to ? (or = Wr, Wr = rr.prevSibling) : Wr = rr
        }
        return or
      }
      get node() {
        return this
      }
      get next() {
        return this.parent
      }
    }
    class Kr extends pr {
      constructor(rr, Wr, or, mr) {
        super(), this._tree = rr, this.from = Wr, this.index = or, this._parent = mr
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
      nextChild(rr, Wr, or, mr) {
        let xr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        for (let Vr = this;;) {
          for (let {
              children: Zr,
              positions: Rr
            } = Vr._tree, gr = Wr > 0 ? Zr.length : -1; rr != gr; rr += Wr) {
            let gr, Xr = Zr[rr],
              nr = Rr[rr] + Vr.from;
            if (xr & Er.EnterBracketed && Xr instanceof Br && (gr = dr.get(Xr)) && !gr.overlay && gr.bracketed && or >= nr && or <= nr + Xr.length || zr(mr, or, nr, nr + Xr.length))
              if (Xr instanceof Ur) {
                if (xr & Er.ExcludeBuffers) continue;
                let Zr = Xr.findChild(0, Xr.buffer.length, Wr, or - nr, mr);
                if (Zr > -1) return new Fr(new Qr(Vr, Xr, rr, nr), null, Zr)
              } else if (xr & Er.IncludeAnonymous || !Xr.type.isAnonymous || fr(Xr)) {
              let Zr;
              if (!(xr & Er.IgnoreMounts) && (Zr = dr.get(Xr)) && !Zr.overlay) return new Kr(Zr.tree, nr, rr, Vr);
              let Rr = new Kr(Xr, nr, rr, Vr);
              return xr & Er.IncludeAnonymous || !Rr.type.isAnonymous ? Rr : Rr.nextChild(Wr < 0 ? Xr.children.length - 1 : 0, Wr, or, mr, xr)
            }
          }
          if (xr & Er.IncludeAnonymous || !Vr.type.isAnonymous) return null;
          if (rr = Vr.index >= 0 ? Vr.index + Wr : Wr < 0 ? -1 : Vr._parent._tree.children.length, Vr = Vr._parent, !Vr) return null
        }
      }
      get firstChild() {
        return this.nextChild(0, 1, 0, 4)
      }
      get lastChild() {
        return this.nextChild(this._tree.children.length - 1, -1, 0, 4)
      }
      childAfter(rr) {
        return this.nextChild(0, 1, rr, 2)
      }
      childBefore(rr) {
        return this.nextChild(this._tree.children.length - 1, -1, rr, -2)
      }
      prop(rr) {
        return this._tree.prop(rr)
      }
      enter(rr, Wr) {
        let or, mr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (!(mr & Er.IgnoreOverlays) && (or = dr.get(this._tree)) && or.overlay) {
          let xr = rr - this.from,
            Vr = mr & Er.EnterBracketed && or.bracketed;
          for (let {
              from: rr,
              to: mr
            }
            of or.overlay)
            if ((Wr > 0 || Vr ? rr <= xr : rr < xr) && (Wr < 0 || Vr ? mr >= xr : mr > xr)) return new Kr(or.tree, or.overlay[0].from + this.from, -1, this)
        }
        return this.nextChild(0, 1, rr, Wr, mr)
      }
      nextSignificantParent() {
        let rr = this;
        for (; rr.type.isAnonymous && rr._parent;) rr = rr._parent;
        return rr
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

    function Lr(rr, Wr, or, mr) {
      let xr = rr.cursor(),
        Vr = [];
      if (!xr.firstChild()) return Vr;
      if (null != or)
        for (let Zr = !1; !Zr;)
          if (Zr = xr.type.is(or), !xr.nextSibling()) return Vr;
      for (;;) {
        if (null != mr && xr.type.is(mr)) return Vr;
        if (xr.type.is(Wr) && Vr.push(xr.node), !xr.nextSibling()) return null == mr ? Vr : []
      }
    }

    function lr(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Wr.length - 1;
      for (let mr = rr; or >= 0; mr = mr.parent) {
        if (!mr) return !1;
        if (!mr.type.isAnonymous) {
          if (Wr[or] && Wr[or] != mr.name) return !1;
          or--
        }
      }
      return !0
    }
    class Qr {
      constructor(rr, Wr, or, mr) {
        this.parent = rr, this.buffer = Wr, this.index = or, this.start = mr
      }
    }
    class Fr extends pr {
      get name() {
        return this.type.name
      }
      get from() {
        return this.context.start + this.context.buffer.buffer[this.index + 1]
      }
      get to() {
        return this.context.start + this.context.buffer.buffer[this.index + 2]
      }
      constructor(rr, Wr, or) {
        super(), this.context = rr, this._parent = Wr, this.index = or, this.type = rr.buffer.set.types[rr.buffer.buffer[or]]
      }
      child(rr, Wr, or) {
        let {
          buffer: mr
        } = this.context, xr = mr.findChild(this.index + 4, mr.buffer[this.index + 3], rr, Wr - this.context.start, or);
        return xr < 0 ? null : new Fr(this.context, this, xr)
      }
      get firstChild() {
        return this.child(1, 0, 4)
      }
      get lastChild() {
        return this.child(-1, 0, 4)
      }
      childAfter(rr) {
        return this.child(1, rr, 2)
      }
      childBefore(rr) {
        return this.child(-1, rr, -2)
      }
      prop(rr) {
        return this.type.prop(rr)
      }
      enter(rr, Wr) {
        if ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0) & Er.ExcludeBuffers) return null;
        let {
          buffer: or
        } = this.context, mr = or.findChild(this.index + 4, or.buffer[this.index + 3], Wr > 0 ? 1 : -1, rr - this.context.start, Wr);
        return mr < 0 ? null : new Fr(this.context, this, mr)
      }
      get parent() {
        return this._parent || this.context.parent.nextSignificantParent()
      }
      externalSibling(rr) {
        return this._parent ? null : this.context.parent.nextChild(this.context.index + rr, rr, 0, 4)
      }
      get nextSibling() {
        let {
          buffer: rr
        } = this.context, Wr = rr.buffer[this.index + 3];
        return Wr < (this._parent ? rr.buffer[this._parent.index + 3] : rr.buffer.length) ? new Fr(this.context, this._parent, Wr) : this.externalSibling(1)
      }
      get prevSibling() {
        let {
          buffer: rr
        } = this.context, Wr = this._parent ? this._parent.index + 4 : 0;
        return this.index == Wr ? this.externalSibling(-1) : new Fr(this.context, this._parent, rr.findChild(Wr, this.index, -1, 0, 4))
      }
      get tree() {
        return null
      }
      toTree() {
        let rr = [],
          Wr = [],
          {
            buffer: or
          } = this.context,
          mr = this.index + 4,
          xr = or.buffer[this.index + 3];
        if (xr > mr) {
          let Vr = or.buffer[this.index + 1];
          rr.push(or.slice(mr, xr, Vr)), Wr.push(0)
        }
        return new Br(this.type, rr, Wr, this.to - this.from)
      }
      toString() {
        return this.context.buffer.childString(this.index)
      }
    }

    function ar(rr) {
      if (!rr.length) return null;
      let Wr = 0,
        or = rr[0];
      for (let Vr = 1; Vr < rr.length; Vr++) {
        let mr = rr[Vr];
        (mr.from > or.from || mr.to < or.to) && (or = mr, Wr = Vr)
      }
      let mr = or instanceof Kr && or.index < 0 ? null : or.parent,
        xr = rr.slice();
      return mr ? xr[Wr] = mr : xr.splice(Wr, 1), new Cr(xr, or)
    }
    class Cr {
      constructor(rr, Wr) {
        this.heads = rr, this.node = Wr
      }
      get next() {
        return ar(this.heads)
      }
    }
    class Ar {
      get name() {
        return this.type.name
      }
      constructor(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = Wr & ~Er.EnterBracketed, rr instanceof Kr) this.yieldNode(rr);
        else {
          this._tree = rr.context.parent, this.buffer = rr.context;
          for (let Wr = rr._parent; Wr; Wr = Wr._parent) this.stack.unshift(Wr.index);
          this.bufferNode = rr, this.yieldBuf(rr.index)
        }
      }
      yieldNode(rr) {
        return !!rr && (this._tree = rr, this.type = rr.type, this.from = rr.from, this.to = rr.to, !0)
      }
      yieldBuf(rr, Wr) {
        this.index = rr;
        let {
          start: or,
          buffer: mr
        } = this.buffer;
        return this.type = Wr || mr.set.types[mr.buffer[rr]], this.from = or + mr.buffer[rr + 1], this.to = or + mr.buffer[rr + 2], !0
      }
      yield(rr) {
        return !!rr && (rr instanceof Kr ? (this.buffer = null, this.yieldNode(rr)) : (this.buffer = rr.context, this.yieldBuf(rr.index, rr.type)))
      }
      toString() {
        return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString()
      }
      enterChild(rr, Wr, or) {
        if (!this.buffer) return this.yield(this._tree.nextChild(rr < 0 ? this._tree._tree.children.length - 1 : 0, rr, Wr, or, this.mode));
        let {
          buffer: mr
        } = this.buffer, xr = mr.findChild(this.index + 4, mr.buffer[this.index + 3], rr, Wr - this.buffer.start, or);
        return !(xr < 0) && (this.stack.push(this.index), this.yieldBuf(xr))
      }
      firstChild() {
        return this.enterChild(1, 0, 4)
      }
      lastChild() {
        return this.enterChild(-1, 0, 4)
      }
      childAfter(rr) {
        return this.enterChild(1, rr, 2)
      }
      childBefore(rr) {
        return this.enterChild(-1, rr, -2)
      }
      enter(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.mode;
        return this.buffer ? !(or & Er.ExcludeBuffers) && this.enterChild(1, rr, Wr) : this.yield(this._tree.enter(rr, Wr, or))
      }
      parent() {
        if (!this.buffer) return this.yieldNode(this.mode & Er.IncludeAnonymous ? this._tree._parent : this._tree.parent);
        if (this.stack.length) return this.yieldBuf(this.stack.pop());
        let rr = this.mode & Er.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
        return this.buffer = null, this.yieldNode(rr)
      }
      sibling(rr) {
        if (!this.buffer) return !!this._tree._parent && this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + rr, rr, 0, 4, this.mode));
        let {
          buffer: Wr
        } = this.buffer, or = this.stack.length - 1;
        if (rr < 0) {
          let rr = or < 0 ? 0 : this.stack[or] + 4;
          if (this.index != rr) return this.yieldBuf(Wr.findChild(rr, this.index, -1, 0, 4))
        } else {
          let rr = Wr.buffer[this.index + 3];
          if (rr < (or < 0 ? Wr.buffer.length : Wr.buffer[this.stack[or] + 3])) return this.yieldBuf(rr)
        }
        return or < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + rr, rr, 0, 4, this.mode))
      }
      nextSibling() {
        return this.sibling(1)
      }
      prevSibling() {
        return this.sibling(-1)
      }
      atLastNode(rr) {
        let Wr, or, {
          buffer: mr
        } = this;
        if (mr) {
          if (rr > 0) {
            if (this.index < mr.buffer.buffer.length) return !1
          } else
            for (let rr = 0; rr < this.index; rr++)
              if (mr.buffer.buffer[rr + 3] < this.index) return !1;
          ({
            index: Wr,
            parent: or
          } = mr)
        } else({
          index: Wr,
          _parent: or
        } = this._tree);
        for (; or;
          ({
            index: Wr,
            _parent: or
          } = or))
          if (Wr > -1)
            for (let mr = Wr + rr, xr = rr < 0 ? -1 : or._tree.children.length; mr != xr; mr += rr) {
              let rr = or._tree.children[mr];
              if (this.mode & Er.IncludeAnonymous || rr instanceof Ur || !rr.type.isAnonymous || fr(rr)) return !1
            }
        return !0
      }
      move(rr, Wr) {
        if (Wr && this.enterChild(rr, 0, 4)) return !0;
        for (;;) {
          if (this.sibling(rr)) return !0;
          if (this.atLastNode(rr) || !this.parent()) return !1
        }
      }
      next() {
        let rr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(1, rr)
      }
      prev() {
        let rr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(-1, rr)
      }
      moveTo(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        for (;
          (this.from == this.to || (Wr < 1 ? this.from >= rr : this.from > rr) || (Wr > -1 ? this.to <= rr : this.to < rr)) && this.parent(););
        for (; this.enterChild(1, rr, Wr););
        return this
      }
      get node() {
        if (!this.buffer) return this._tree;
        let rr = this.bufferNode,
          Wr = null,
          or = 0;
        if (rr && rr.context == this.buffer) rr: for (let mr = this.index, xr = this.stack.length; xr >= 0;) {
          for (let Vr = rr; Vr; Vr = Vr._parent)
            if (Vr.index == mr) {
              if (mr == this.index) return Vr;
              Wr = Vr, or = xr + 1;
              break rr
            } mr = this.stack[--xr]
        }
        for (let mr = or; mr < this.stack.length; mr++) Wr = new Fr(this.buffer, Wr, this.stack[mr]);
        return this.bufferNode = new Fr(this.buffer, Wr, this.index)
      }
      get tree() {
        return this.buffer ? null : this._tree._tree
      }
      iterate(rr, Wr) {
        for (let or = 0;;) {
          let mr = !1;
          if (this.type.isAnonymous || !1 !== rr(this)) {
            if (this.firstChild()) {
              or++;
              continue
            }
            this.type.isAnonymous || (mr = !0)
          }
          for (;;) {
            if (mr && Wr && Wr(this), mr = this.type.isAnonymous, !or) return;
            if (this.nextSibling()) break;
            this.parent(), or--, mr = !0
          }
        }
      }
      matchContext(rr) {
        if (!this.buffer) return lr(this.node.parent, rr);
        let {
          buffer: Wr
        } = this.buffer, {
          types: or
        } = Wr.set;
        for (let mr = rr.length - 1, xr = this.stack.length - 1; mr >= 0; xr--) {
          if (xr < 0) return lr(this._tree, rr, mr);
          let Vr = or[Wr.buffer[this.stack[xr]]];
          if (!Vr.isAnonymous) {
            if (rr[mr] && rr[mr] != Vr.name) return !1;
            mr--
          }
        }
        return !0
      }
    }

    function fr(rr) {
      return rr.children.some((rr => rr instanceof Ur || !rr.type.isAnonymous || fr(rr)))
    }
    const wr = new WeakMap;

    function Or(rr, Wr) {
      if (!rr.isAnonymous || Wr instanceof Ur || Wr.type != rr) return 1;
      let or = wr.get(Wr);
      if (null == or) {
        or = 1;
        for (let mr of Wr.children) {
          if (mr.type != rr || !(mr instanceof Br)) {
            or = 1;
            break
          }
          or += Or(rr, mr)
        }
        wr.set(Wr, or)
      }
      return or
    }

    function kr(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr) {
      let gr = 0;
      for (let Er = mr; Er < xr; Er++) gr += Or(rr, Wr[Er]);
      let Xr = Math.ceil(1.5 * gr / 8),
        nr = [],
        Sr = [];
      return function Wr(or, mr, xr, Zr, dr) {
        for (let gr = xr; gr < Zr;) {
          let xr = gr,
            Er = mr[gr],
            Br = Or(rr, or[gr]);
          for (gr++; gr < Zr; gr++) {
            let Wr = Or(rr, or[gr]);
            if (Br + Wr >= Xr) break;
            Br += Wr
          }
          if (gr == xr + 1) {
            if (Br > Xr) {
              let rr = or[xr];
              Wr(rr.children, rr.positions, 0, rr.children.length, mr[xr] + dr);
              continue
            }
            nr.push(or[xr])
          } else {
            let Wr = mr[gr - 1] + or[gr - 1].length - Er;
            nr.push(kr(rr, or, mr, xr, gr, Er, Wr, null, Rr))
          }
          Sr.push(Er + dr - Vr)
        }
      }(Wr, or, mr, xr, 0), (dr || Rr)(nr, Sr, Zr)
    }
    class hr {
      constructor() {
        this.map = new WeakMap
      }
      setBuffer(rr, Wr, or) {
        let mr = this.map.get(rr);
        mr || this.map.set(rr, mr = new Map), mr.set(Wr, or)
      }
      getBuffer(rr, Wr) {
        let or = this.map.get(rr);
        return or && or.get(Wr)
      }
      set(rr, Wr) {
        rr instanceof Fr ? this.setBuffer(rr.context.buffer, rr.index, Wr) : rr instanceof Kr && this.map.set(rr.tree, Wr)
      }
      get(rr) {
        return rr instanceof Fr ? this.getBuffer(rr.context.buffer, rr.index) : rr instanceof Kr ? this.map.get(rr.tree) : void 0
      }
      cursorSet(rr, Wr) {
        rr.buffer ? this.setBuffer(rr.buffer.buffer, rr.index, Wr) : this.map.set(rr.tree, Wr)
      }
      cursorGet(rr) {
        return rr.buffer ? this.getBuffer(rr.buffer.buffer, rr.index) : this.map.get(rr.tree)
      }
    }
    class cr {
      constructor(rr, Wr, or, mr) {
        let xr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Vr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.from = rr, this.to = Wr, this.tree = or, this.offset = mr, this.open = (xr ? 1 : 0) | (Vr ? 2 : 0)
      }
      get openStart() {
        return (1 & this.open) > 0
      }
      get openEnd() {
        return (2 & this.open) > 0
      }
      static addTree(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          mr = [new cr(0, rr.length, rr, 0, !1, or)];
        for (let xr of Wr) xr.to > rr.length && mr.push(xr);
        return mr
      }
      static applyChanges(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
        if (!Wr.length) return rr;
        let mr = [],
          xr = 1,
          Vr = rr.length ? rr[0] : null;
        for (let Zr = 0, dr = 0, Rr = 0;; Zr++) {
          let gr = Zr < Wr.length ? Wr[Zr] : null,
            Xr = gr ? gr.fromA : 1e9;
          if (Xr - dr >= or)
            for (; Vr && Vr.from < Xr;) {
              let Wr = Vr;
              if (dr >= Wr.from || Xr <= Wr.to || Rr) {
                let rr = Math.max(Wr.from, dr) - Rr,
                  or = Math.min(Wr.to, Xr) - Rr;
                Wr = rr >= or ? null : new cr(rr, or, Wr.tree, Wr.offset + Rr, Zr > 0, !!gr)
              }
              if (Wr && mr.push(Wr), Vr.to > Xr) break;
              Vr = xr < rr.length ? rr[xr++] : null
            }
          if (!gr) break;
          dr = gr.toA, Rr = gr.toA - gr.toB
        }
        return mr
      }
    }
    class br {
      startParse(rr, Wr, or) {
        return "string" == typeof rr && (rr = new Gr(rr)), or = or ? or.length ? or.map((rr => new Vr(rr.from, rr.to))) : [new Vr(0, 0)] : [new Vr(0, rr.length)], this.createParse(rr, Wr || [], or)
      }
      parse(rr, Wr, or) {
        let mr = this.startParse(rr, Wr, or);
        for (;;) {
          let rr = mr.advance();
          if (rr) return rr
        }
      }
    }
    class Gr {
      constructor(rr) {
        this.string = rr
      }
      get length() {
        return this.string.length
      }
      chunk(rr) {
        return this.string.slice(rr)
      }
      get lineChunks() {
        return !1
      }
      read(rr, Wr) {
        return this.string.slice(rr, Wr)
      }
    }
    new Zr({
      perNode: !0
    })
  },
  53261: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Sr,
      g: () => Rr,
      h: () => nr,
      k: () => wr
    });
    var mr = or(53252);
    let xr = 0;
    class Vr {
      constructor(rr, Wr, or, mr) {
        this.name = rr, this.set = Wr, this.base = or, this.modified = mr, this.id = xr++
      }
      toString() {
        let {
          name: rr
        } = this;
        for (let Wr of this.modified) Wr.name && (rr = `${Wr.name}(${rr})`);
        return rr
      }
      static define(rr, Wr) {
        let or = "string" == typeof rr ? rr : "?";
        if (rr instanceof Vr && (Wr = rr), null === Wr || void 0 === Wr ? void 0 : Wr.base) throw new Error("Can not derive from a modified tag");
        let mr = new Vr(or, [], null, []);
        if (mr.set.push(mr), Wr)
          for (let xr of Wr.set) mr.set.push(xr);
        return mr
      }
      static defineModifier(rr) {
        let Wr = new dr(rr);
        return rr => rr.modified.indexOf(Wr) > -1 ? rr : dr.get(rr.base || rr, rr.modified.concat(Wr).sort(((rr, Wr) => rr.id - Wr.id)))
      }
    }
    let Zr = 0;
    class dr {
      constructor(rr) {
        this.name = rr, this.instances = [], this.id = Zr++
      }
      static get(rr, Wr) {
        if (!Wr.length) return rr;
        let or = Wr[0].instances.find((or => {
          return or.base == rr && (mr = Wr, xr = or.modified, mr.length == xr.length && mr.every(((rr, Wr) => rr == xr[Wr])));
          var mr, xr
        }));
        if (or) return or;
        let mr = [],
          xr = new Vr(rr.name, mr, rr, Wr);
        for (let Vr of Wr) Vr.instances.push(xr);
        let Zr = function(rr) {
          let Wr = [
            []
          ];
          for (let or = 0; or < rr.length; or++)
            for (let mr = 0, xr = Wr.length; mr < xr; mr++) Wr.push(Wr[mr].concat(rr[or]));
          return Wr.sort(((rr, Wr) => Wr.length - rr.length))
        }(Wr);
        for (let Vr of rr.set)
          if (!Vr.modified.length)
            for (let rr of Zr) mr.push(dr.get(Vr, rr));
        return xr
      }
    }

    function Rr(rr) {
      let Wr = Object.create(null);
      for (let or in rr) {
        let mr = rr[or];
        Array.isArray(mr) || (mr = [mr]);
        for (let rr of or.split(" "))
          if (rr) {
            let or = [],
              xr = 2,
              Vr = rr;
            for (let Wr = 0;;) {
              if ("..." == Vr && Wr > 0 && Wr + 3 == rr.length) {
                xr = 1;
                break
              }
              let mr = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(Vr);
              if (!mr) throw new RangeError("Invalid path: " + rr);
              if (or.push("*" == mr[0] ? "" : '"' == mr[0][0] ? JSON.parse(mr[0]) : mr[0]), Wr += mr[0].length, Wr == rr.length) break;
              let Zr = rr[Wr++];
              if (Wr == rr.length && "!" == Zr) {
                xr = 0;
                break
              }
              if ("/" != Zr) throw new RangeError("Invalid path: " + rr);
              Vr = rr.slice(Wr)
            }
            let Zr = or.length - 1,
              dr = or[Zr];
            if (!dr) throw new RangeError("Invalid path: " + rr);
            let Rr = new Xr(mr, xr, Zr > 0 ? or.slice(0, Zr) : null);
            Wr[dr] = Rr.sort(Wr[dr])
          }
      }
      return gr.add(Wr)
    }
    const gr = new mr.h({
      combine(rr, Wr) {
        let or, mr, xr;
        for (; rr || Wr;) {
          if (!rr || Wr && rr.depth >= Wr.depth ? (xr = Wr, Wr = Wr.next) : (xr = rr, rr = rr.next), or && or.mode == xr.mode && !xr.context && !or.context) continue;
          let Vr = new Xr(xr.tags, xr.mode, xr.context);
          or ? or.next = Vr : mr = Vr, or = Vr
        }
        return mr
      }
    });
    class Xr {
      constructor(rr, Wr, or, mr) {
        this.tags = rr, this.mode = Wr, this.context = or, this.next = mr
      }
      get opaque() {
        return 0 == this.mode
      }
      get inherit() {
        return 1 == this.mode
      }
      sort(rr) {
        return !rr || rr.depth < this.depth ? (this.next = rr, this) : (rr.next = this.sort(rr.next), rr)
      }
      get depth() {
        return this.context ? this.context.length : 0
      }
    }

    function nr(rr, Wr) {
      let or = Object.create(null);
      for (let Vr of rr)
        if (Array.isArray(Vr.tag))
          for (let rr of Vr.tag) or[rr.id] = Vr.class;
        else or[Vr.tag.id] = Vr.class;
      let {
        scope: mr,
        all: xr = null
      } = Wr || {};
      return {
        style: rr => {
          let Wr = xr;
          for (let mr of rr)
            for (let rr of mr.set) {
              let mr = or[rr.id];
              if (mr) {
                Wr = Wr ? Wr + " " + mr : mr;
                break
              }
            }
          return Wr
        },
        scope: mr
      }
    }

    function Sr(rr, Wr, or) {
      let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        xr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : rr.length,
        Vr = new Er(mr, Array.isArray(Wr) ? Wr : [Wr], or);
      Vr.highlightRange(rr.cursor(), mr, xr, "", Vr.highlighters), Vr.flush(xr)
    }
    Xr.empty = new Xr([], 2, null);
    class Er {
      constructor(rr, Wr, or) {
        this.at = rr, this.highlighters = Wr, this.span = or, this.class = ""
      }
      startSpan(rr, Wr) {
        Wr != this.class && (this.flush(rr), rr > this.at && (this.at = rr), this.class = Wr)
      }
      flush(rr) {
        rr > this.at && this.class && this.span(this.at, rr, this.class)
      }
      highlightRange(rr, Wr, or, xr, Vr) {
        let {
          type: Zr,
          from: dr,
          to: Rr
        } = rr;
        if (dr >= or || Rr <= Wr) return;
        Zr.isTop && (Vr = this.highlighters.filter((rr => !rr.scope || rr.scope(Zr))));
        let nr = xr,
          Sr = function(rr) {
            let Wr = rr.type.prop(gr);
            for (; Wr && Wr.context && !rr.matchContext(Wr.context);) Wr = Wr.next;
            return Wr || null
          }(rr) || Xr.empty,
          Er = function(rr, Wr) {
            let or = null;
            for (let mr of rr) {
              let rr = mr.style(Wr);
              rr && (or = or ? or + " " + rr : rr)
            }
            return or
          }(Vr, Sr.tags);
        if (Er && (nr && (nr += " "), nr += Er, 1 == Sr.mode && (xr += (xr ? " " : "") + Er)), this.startSpan(Math.max(Wr, dr), nr), Sr.opaque) return;
        let Br = rr.tree && rr.tree.prop(mr.h.mounted);
        if (Br && Br.overlay) {
          let mr = rr.node.enter(Br.overlay[0].from + dr, 1),
            Zr = this.highlighters.filter((rr => !rr.scope || rr.scope(Br.tree.type))),
            gr = rr.firstChild();
          for (let Xr = 0, Sr = dr;; Xr++) {
            let Er = Xr < Br.overlay.length ? Br.overlay[Xr] : null,
              Nr = Er ? Er.from + dr : Rr,
              Ur = Math.max(Wr, Sr),
              zr = Math.min(or, Nr);
            if (Ur < zr && gr)
              for (; rr.from < zr && (this.highlightRange(rr, Ur, zr, xr, Vr), this.startSpan(Math.min(zr, rr.to), nr), !(rr.to >= Nr) && rr.nextSibling()););
            if (!Er || Nr > or) break;
            Sr = Er.to + dr, Sr > Wr && (this.highlightRange(mr.cursor(), Math.max(Wr, Er.from + dr), Math.min(or, Sr), "", Zr), this.startSpan(Math.min(or, Sr), nr))
          }
          gr && rr.parent()
        } else if (rr.firstChild()) {
          Br && (xr = "");
          do {
            if (!(rr.to <= Wr)) {
              if (rr.from >= or) break;
              this.highlightRange(rr, Wr, or, xr, Vr), this.startSpan(Math.min(or, rr.to), nr)
            }
          } while (rr.nextSibling());
          rr.parent()
        }
      }
    }
    const Br = Vr.define,
      Nr = Br(),
      Ur = Br(),
      zr = Br(Ur),
      Dr = Br(Ur),
      pr = Br(),
      Kr = Br(pr),
      Lr = Br(pr),
      lr = Br(),
      Qr = Br(lr),
      Fr = Br(),
      ar = Br(),
      Cr = Br(),
      Ar = Br(Cr),
      fr = Br(),
      wr = {
        comment: Nr,
        lineComment: Br(Nr),
        blockComment: Br(Nr),
        docComment: Br(Nr),
        name: Ur,
        variableName: Br(Ur),
        typeName: zr,
        tagName: Br(zr),
        propertyName: Dr,
        attributeName: Br(Dr),
        className: Br(Ur),
        labelName: Br(Ur),
        namespace: Br(Ur),
        macroName: Br(Ur),
        literal: pr,
        string: Kr,
        docString: Br(Kr),
        character: Br(Kr),
        attributeValue: Br(Kr),
        number: Lr,
        integer: Br(Lr),
        float: Br(Lr),
        bool: Br(pr),
        regexp: Br(pr),
        escape: Br(pr),
        color: Br(pr),
        url: Br(pr),
        keyword: Fr,
        self: Br(Fr),
        null: Br(Fr),
        atom: Br(Fr),
        unit: Br(Fr),
        modifier: Br(Fr),
        operatorKeyword: Br(Fr),
        controlKeyword: Br(Fr),
        definitionKeyword: Br(Fr),
        moduleKeyword: Br(Fr),
        operator: ar,
        derefOperator: Br(ar),
        arithmeticOperator: Br(ar),
        logicOperator: Br(ar),
        bitwiseOperator: Br(ar),
        compareOperator: Br(ar),
        updateOperator: Br(ar),
        definitionOperator: Br(ar),
        typeOperator: Br(ar),
        controlOperator: Br(ar),
        punctuation: Cr,
        separator: Br(Cr),
        bracket: Ar,
        angleBracket: Br(Ar),
        squareBracket: Br(Ar),
        paren: Br(Ar),
        brace: Br(Ar),
        content: lr,
        heading: Qr,
        heading1: Br(Qr),
        heading2: Br(Qr),
        heading3: Br(Qr),
        heading4: Br(Qr),
        heading5: Br(Qr),
        heading6: Br(Qr),
        contentSeparator: Br(lr),
        list: Br(lr),
        quote: Br(lr),
        emphasis: Br(lr),
        strong: Br(lr),
        link: Br(lr),
        monospace: Br(lr),
        strikethrough: Br(lr),
        inserted: Br(),
        deleted: Br(),
        changed: Br(),
        invalid: Br(),
        meta: fr,
        documentMeta: Br(fr),
        annotation: Br(fr),
        processingInstruction: Br(fr),
        definition: Vr.defineModifier("definition"),
        constant: Vr.defineModifier("constant"),
        function: Vr.defineModifier("function"),
        standard: Vr.defineModifier("standard"),
        local: Vr.defineModifier("local"),
        special: Vr.defineModifier("special")
      };
    for (let Or in wr) {
      let rr = wr[Or];
      rr instanceof Vr && (rr.name = Or)
    }
    nr([{
      tag: wr.link,
      class: "tok-link"
    }, {
      tag: wr.heading,
      class: "tok-heading"
    }, {
      tag: wr.emphasis,
      class: "tok-emphasis"
    }, {
      tag: wr.strong,
      class: "tok-strong"
    }, {
      tag: wr.keyword,
      class: "tok-keyword"
    }, {
      tag: wr.atom,
      class: "tok-atom"
    }, {
      tag: wr.bool,
      class: "tok-bool"
    }, {
      tag: wr.url,
      class: "tok-url"
    }, {
      tag: wr.labelName,
      class: "tok-labelName"
    }, {
      tag: wr.inserted,
      class: "tok-inserted"
    }, {
      tag: wr.deleted,
      class: "tok-deleted"
    }, {
      tag: wr.literal,
      class: "tok-literal"
    }, {
      tag: wr.string,
      class: "tok-string"
    }, {
      tag: wr.number,
      class: "tok-number"
    }, {
      tag: [wr.regexp, wr.escape, wr.special(wr.string)],
      class: "tok-string2"
    }, {
      tag: wr.variableName,
      class: "tok-variableName"
    }, {
      tag: wr.local(wr.variableName),
      class: "tok-variableName tok-local"
    }, {
      tag: wr.definition(wr.variableName),
      class: "tok-variableName tok-definition"
    }, {
      tag: wr.special(wr.variableName),
      class: "tok-variableName2"
    }, {
      tag: wr.definition(wr.propertyName),
      class: "tok-propertyName tok-definition"
    }, {
      tag: wr.typeName,
      class: "tok-typeName"
    }, {
      tag: wr.namespace,
      class: "tok-namespace"
    }, {
      tag: wr.className,
      class: "tok-className"
    }, {
      tag: wr.macroName,
      class: "tok-macroName"
    }, {
      tag: wr.propertyName,
      class: "tok-propertyName"
    }, {
      tag: wr.operator,
      class: "tok-operator"
    }, {
      tag: wr.comment,
      class: "tok-comment"
    }, {
      tag: wr.meta,
      class: "tok-meta"
    }, {
      tag: wr.invalid,
      class: "tok-invalid"
    }, {
      tag: wr.punctuation,
      class: "tok-punctuation"
    }])
  },
  53273: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => dr.i,
      g: () => Zr.y,
      h: () => Zr.H,
      i: () => Zr.I,
      j: () => dr.o,
      m: () => ao,
      p: () => dr.Y,
      s: () => dr.ub
    });
    var mr = or(1632),
      xr = or(1630),
      Vr = or(68),
      Zr = or(53231),
      dr = or(53233),
      Rr = or(53246),
      gr = or(53252);

    function Xr(rr, Wr) {
      return or => {
        let {
          state: mr,
          dispatch: xr
        } = or;
        if (mr.readOnly) return !1;
        let Vr = rr(Wr, mr);
        return !!Vr && (xr(mr.update(Vr)), !0)
      }
    }
    const nr = Xr(zr, 0),
      Sr = Xr(Ur, 0),
      Er = Xr(((rr, Wr) => Ur(rr, Wr, function(rr) {
        let Wr = [];
        for (let or of rr.selection.zS) {
          let mr = rr.doc.lineAt(or.from),
            xr = or.to <= mr.to ? mr : rr.doc.lineAt(or.to);
          xr.from > mr.from && xr.from == or.to && (xr = or.to == mr.to + 1 ? mr : rr.doc.lineAt(or.to - 1));
          let Vr = Wr.length - 1;
          Vr >= 0 && Wr[Vr].to > mr.from ? Wr[Vr].to = xr.to : Wr.push({
            from: mr.from + /^\s*/.exec(mr.text)[0].length,
            to: xr.to
          })
        }
        return Wr
      }(Wr))), 0);

    function Br(rr, Wr) {
      let or = rr.languageDataAt("commentTokens", Wr, 1);
      return or.length ? or[0] : {}
    }
    const Nr = 50;

    function Ur(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Wr.selection.zS,
        mr = or.map((rr => Br(Wr, rr.from).block));
      if (!mr.every((rr => rr))) return null;
      let xr = or.map(((rr, or) => function(rr, Wr, or, mr) {
        let xr, Vr, {
            open: Zr,
            close: dr
          } = Wr,
          Rr = rr.sliceDoc(or - Nr, or),
          gr = rr.sliceDoc(mr, mr + Nr),
          Xr = /\s*$/.exec(Rr)[0].length,
          nr = /^\s*/.exec(gr)[0].length,
          Sr = Rr.length - Xr;
        if (Rr.slice(Sr - Zr.length, Sr) == Zr && gr.slice(nr, nr + dr.length) == dr) return {
          open: {
            pos: or - Xr,
            margin: Xr && 1
          },
          close: {
            pos: mr + nr,
            margin: nr && 1
          }
        };
        mr - or <= 2 * Nr ? xr = Vr = rr.sliceDoc(or, mr) : (xr = rr.sliceDoc(or, or + Nr), Vr = rr.sliceDoc(mr - Nr, mr));
        let Er = /^\s*/.exec(xr)[0].length,
          Br = /\s*$/.exec(Vr)[0].length,
          Ur = Vr.length - Br - dr.length;
        return xr.slice(Er, Er + Zr.length) == Zr && Vr.slice(Ur, Ur + dr.length) == dr ? {
          open: {
            pos: or + Er + Zr.length,
            margin: /\s/.test(xr.charAt(Er + Zr.length)) ? 1 : 0
          },
          close: {
            pos: mr - Br - dr.length,
            margin: /\s/.test(Vr.charAt(Ur - 1)) ? 1 : 0
          }
        } : null
      }(Wr, mr[or], rr.from, rr.to)));
      if (2 != rr && !xr.every((rr => rr))) return {
        changes: Wr.changes(or.map(((rr, Wr) => xr[Wr] ? [] : [{
          from: rr.from,
          insert: mr[Wr].open + " "
        }, {
          from: rr.to,
          insert: " " + mr[Wr].close
        }])))
      };
      if (1 != rr && xr.some((rr => rr))) {
        let rr = [];
        for (let Wr, or = 0; or < xr.length; or++)
          if (Wr = xr[or]) {
            let xr = mr[or],
              {
                open: Vr,
                close: Zr
              } = Wr;
            rr.push({
              from: Vr.pos - xr.open.length,
              to: Vr.pos + Vr.margin
            }, {
              from: Zr.pos - Zr.margin,
              to: Zr.pos + xr.close.length
            })
          } return {
          changes: rr
        }
      }
      return null
    }

    function zr(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Wr.selection.zS,
        mr = [],
        xr = -1;
      rr: for (let {
          from: Vr,
          to: Zr
        }
        of or) {
        let rr, or = mr.length,
          dr = 1e9;
        for (let Rr = Vr; Rr <= Zr;) {
          let or = Wr.doc.lineAt(Rr);
          if (void 0 == rr && (rr = Br(Wr, or.from).line, !rr)) continue rr;
          if (or.from > xr && (Vr == Zr || Zr > or.from)) {
            xr = or.from;
            let Wr = /^\s*/.exec(or.text)[0].length,
              Vr = Wr == or.length,
              Zr = or.text.slice(Wr, Wr + rr.length) == rr ? Wr : -1;
            Wr < or.text.length && Wr < dr && (dr = Wr), mr.push({
              line: or,
              comment: Zr,
              token: rr,
              indent: Wr,
              empty: Vr,
              single: !1
            })
          }
          Rr = or.to + 1
        }
        if (dr < 1e9)
          for (let Wr = or; Wr < mr.length; Wr++) mr[Wr].indent < mr[Wr].line.text.length && (mr[Wr].indent = dr);
        mr.length == or + 1 && (mr[or].single = !0)
      }
      if (2 != rr && mr.some((rr => rr.comment < 0 && (!rr.empty || rr.single)))) {
        let rr = [];
        for (let {
            line: Wr,
            token: xr,
            indent: Vr,
            empty: Zr,
            single: dr
          }
          of mr) !dr && Zr || rr.push({
          from: Wr.from + Vr,
          insert: xr + " "
        });
        let or = Wr.changes(rr);
        return {
          changes: or,
          selection: Wr.selection.map(or, 1)
        }
      }
      if (1 != rr && mr.some((rr => rr.comment >= 0))) {
        let rr = [];
        for (let {
            line: Wr,
            comment: or,
            token: xr
          }
          of mr)
          if (or >= 0) {
            let mr = Wr.from + or,
              Vr = mr + xr.length;
            " " == Wr.text[Vr - Wr.from] && Vr++, rr.push({
              from: mr,
              to: Vr
            })
          } return {
          changes: rr
        }
      }
      return null
    }
    const Dr = Zr.c.define(),
      pr = Zr.c.define(),
      Kr = Zr.r.define(),
      Lr = Zr.r.define({
        combine: rr => (0, Zr.X)(rr, {
          minDepth: 100,
          newGroupDelay: 500,
          joinToEvent: (rr, Wr) => Wr
        }, {
          minDepth: Math.max,
          newGroupDelay: Math.min,
          joinToEvent: (rr, Wr) => (or, mr) => rr(or, mr) || Wr(or, mr)
        })
      }),
      lr = Zr.I.define({
        create: () => Ir.empty,
        update(rr, Wr) {
          let or = Wr.state.facet(Lr),
            mr = Wr.annotation(Dr);
          if (mr) {
            let xr = fr.fromTransaction(Wr, mr.selection),
              Vr = mr.side,
              Zr = 0 == Vr ? rr.undone : rr.done;
            return Zr = xr ? wr(Zr, Zr.length, or.minDepth, xr) : cr(Zr, Wr.startState.selection), new Ir(0 == Vr ? mr.rest : Zr, 0 == Vr ? Zr : mr.rest)
          }
          let xr = Wr.annotation(pr);
          if ("full" != xr && "before" != xr || (rr = rr.isolate()), !1 === Wr.annotation(Zr.P.addToHistory)) return Wr.changes.empty ? rr : rr.addMapping(Wr.changes.desc);
          let Vr = fr.fromTransaction(Wr),
            dr = Wr.annotation(Zr.P.time),
            Rr = Wr.annotation(Zr.P.userEvent);
          return Vr ? rr = rr.addChanges(Vr, dr, Rr, or, Wr) : Wr.selection && (rr = rr.addSelection(Wr.startState.selection, dr, Rr, or.newGroupDelay)), "full" != xr && "after" != xr || (rr = rr.isolate()), rr
        },
        toJSON: rr => ({
          done: rr.done.map((rr => rr.toJSON())),
          undone: rr.undone.map((rr => rr.toJSON()))
        }),
        fromJSON: rr => new Ir(rr.done.map(fr.fromJSON), rr.undone.map(fr.fromJSON))
      });

    function Qr(rr, Wr) {
      return function(or) {
        let {
          state: mr,
          dispatch: xr
        } = or;
        if (!Wr && mr.readOnly) return !1;
        let Vr = mr.field(lr, !1);
        if (!Vr) return !1;
        let Zr = Vr.pop(rr, mr, Wr);
        return !!Zr && (xr(Zr), !0)
      }
    }
    const Fr = Qr(0, !1),
      ar = Qr(1, !1),
      Cr = Qr(0, !0),
      Ar = Qr(1, !0);
    class fr {
      constructor(rr, Wr, or, mr, xr) {
        this.changes = rr, this.effects = Wr, this.mapped = or, this.startSelection = mr, this.selectionsAfter = xr
      }
      setSelAfter(rr) {
        return new fr(this.changes, this.effects, this.mapped, this.startSelection, rr)
      }
      toJSON() {
        var rr, Wr, or;
        return {
          changes: null === (rr = this.changes) || void 0 === rr ? void 0 : rr.toJSON(),
          mapped: null === (Wr = this.mapped) || void 0 === Wr ? void 0 : Wr.toJSON(),
          startSelection: null === (or = this.startSelection) || void 0 === or ? void 0 : or.toJSON(),
          selectionsAfter: this.selectionsAfter.map((rr => rr.toJSON()))
        }
      }
      static fromJSON(rr) {
        return new fr(rr.changes && Zr.ChangeSet.fromJSON(rr.changes), [], rr.mapped && Zr.g.fromJSON(rr.mapped), rr.startSelection && Zr.n.fromJSON(rr.startSelection), rr.selectionsAfter.map(Zr.n.fromJSON))
      }
      static fromTransaction(rr, Wr) {
        let or = kr;
        for (let mr of rr.startState.facet(Kr)) {
          let Wr = mr(rr);
          Wr.length && (or = or.concat(Wr))
        }
        return !or.length && rr.changes.empty ? null : new fr(rr.changes.invert(rr.startState.doc), or, void 0, Wr || rr.startState.selection, kr)
      }
      static selection(rr) {
        return new fr(void 0, kr, void 0, void 0, rr)
      }
    }

    function wr(rr, Wr, or, mr) {
      let xr = Wr + 1 > or + 20 ? Wr - or - 1 : 0,
        Vr = rr.slice(xr, Wr);
      return Vr.push(mr), Vr
    }

    function Or(rr, Wr) {
      return rr.length ? Wr.length ? rr.concat(Wr) : rr : Wr
    }
    const kr = [],
      hr = 200;

    function cr(rr, Wr) {
      if (rr.length) {
        let or = rr[rr.length - 1],
          mr = or.selectionsAfter.slice(Math.max(0, or.selectionsAfter.length - hr));
        return mr.length && mr[mr.length - 1].eq(Wr) ? rr : (mr.push(Wr), wr(rr, rr.length - 1, 1e9, or.setSelAfter(mr)))
      }
      return [fr.selection([Wr])]
    }

    function br(rr) {
      let Wr = rr[rr.length - 1],
        or = rr.slice();
      return or[rr.length - 1] = Wr.setSelAfter(Wr.selectionsAfter.slice(0, Wr.selectionsAfter.length - 1)), or
    }

    function Gr(rr, Wr) {
      if (!rr.length) return rr;
      let or = rr.length,
        mr = kr;
      for (; or;) {
        let xr = tr(rr[or - 1], Wr, mr);
        if (xr.changes && !xr.changes.empty || xr.effects.length) {
          let Wr = rr.slice(0, or);
          return Wr[or - 1] = xr, Wr
        }
        Wr = xr.mapped, or--, mr = xr.selectionsAfter
      }
      return mr.length ? [fr.selection(mr)] : kr
    }

    function tr(rr, Wr, or) {
      let mr = Or(rr.selectionsAfter.length ? rr.selectionsAfter.map((rr => rr.map(Wr))) : kr, or);
      if (!rr.changes) return fr.selection(mr);
      let xr = rr.changes.map(Wr),
        Vr = Wr.mapDesc(rr.changes, !0),
        dr = rr.mapped ? rr.mapped.composeDesc(Vr) : Vr;
      return new fr(xr, Zr.H.mapEffects(rr.effects, Wr), dr, rr.startSelection.map(Vr), mr)
    }
    const er = /^(input\.type|delete)($|\.)/;
    class Ir {
      constructor(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
        this.done = rr, this.undone = Wr, this.prevTime = or, this.prevUserEvent = mr
      }
      isolate() {
        return this.prevTime ? new Ir(this.done, this.undone) : this
      }
      addChanges(rr, Wr, or, mr, xr) {
        let Vr = this.done,
          dr = Vr[Vr.length - 1];
        return Vr = dr && dr.changes && !dr.changes.empty && rr.changes && (!or || er.test(or)) && (!dr.selectionsAfter.length && Wr - this.prevTime < mr.newGroupDelay && mr.joinToEvent(xr, function(rr, Wr) {
          let or = [],
            mr = !1;
          return rr.iterChangedRanges(((rr, Wr) => or.push(rr, Wr))), Wr.iterChangedRanges(((rr, Wr, xr, Vr) => {
            for (let Zr = 0; Zr < or.length;) {
              let rr = or[Zr++],
                Wr = or[Zr++];
              Vr >= rr && xr <= Wr && (mr = !0)
            }
          })), mr
        }(dr.changes, rr.changes)) || "input.type.compose" == or) ? wr(Vr, Vr.length - 1, mr.minDepth, new fr(rr.changes.compose(dr.changes), Or(Zr.H.mapEffects(rr.effects, dr.changes), dr.effects), dr.mapped, dr.startSelection, kr)) : wr(Vr, Vr.length, mr.minDepth, rr), new Ir(Vr, kr, Wr, or)
      }
      addSelection(rr, Wr, or, mr) {
        let xr = this.done.length ? this.done[this.done.length - 1].selectionsAfter : kr;
        return xr.length > 0 && Wr - this.prevTime < mr && or == this.prevUserEvent && or && /^select($|\.)/.test(or) && (Vr = xr[xr.length - 1], Zr = rr, Vr.zS.length == Zr.zS.length && 0 === Vr.zS.filter(((rr, Wr) => rr.empty != Zr.zS[Wr].empty)).length) ? this : new Ir(cr(this.done, rr), this.undone, Wr, or);
        var Vr, Zr
      }
      addMapping(rr) {
        return new Ir(Gr(this.done, rr), Gr(this.undone, rr), this.prevTime, this.prevUserEvent)
      }
      pop(rr, Wr, or) {
        let mr = 0 == rr ? this.done : this.undone;
        if (0 == mr.length) return null;
        let xr = mr[mr.length - 1],
          Vr = xr.selectionsAfter[0] || (xr.startSelection ? xr.startSelection.map(xr.changes.invertedDesc, 1) : Wr.selection);
        if (or && xr.selectionsAfter.length) return Wr.update({
          selection: xr.selectionsAfter[xr.selectionsAfter.length - 1],
          annotations: Dr.of({
            side: rr,
            rest: br(mr),
            selection: Vr
          }),
          userEvent: 0 == rr ? "select.undo" : "select.redo",
          scrollIntoView: !0
        });
        if (xr.changes) {
          let or = 1 == mr.length ? kr : mr.slice(0, mr.length - 1);
          return xr.mapped && (or = Gr(or, xr.mapped)), Wr.update({
            changes: xr.changes,
            selection: xr.startSelection,
            effects: xr.effects,
            annotations: Dr.of({
              side: rr,
              rest: or,
              selection: Vr
            }),
            filter: !1,
            userEvent: 0 == rr ? "undo" : "redo",
            scrollIntoView: !0
          })
        }
        return null
      }
    }
    Ir.empty = new Ir(kr, kr);
    const vr = [{
      key: "Mod-z",
      run: Fr,
      preventDefault: !0
    }, {
      key: "Mod-y",
      mac: "Mod-Shift-z",
      run: ar,
      preventDefault: !0
    }, {
      linux: "Ctrl-Shift-z",
      run: ar,
      preventDefault: !0
    }, {
      key: "Mod-u",
      run: Cr,
      preventDefault: !0
    }, {
      key: "Alt-u",
      mac: "Mod-Shift-u",
      run: Ar,
      preventDefault: !0
    }];

    function Mr(rr, Wr) {
      return Zr.n.create(rr.zS.map(Wr), rr.mainIndex)
    }

    function Jr(rr, Wr) {
      return rr.update({
        selection: Wr,
        scrollIntoView: !0,
        userEvent: "select"
      })
    }

    function qr(rr, Wr) {
      let {
        state: or,
        dispatch: mr
      } = rr, xr = Mr(or.selection, Wr);
      return !xr.eq(or.selection, !0) && (mr(Jr(or, xr)), !0)
    }

    function Hr(rr, Wr) {
      return Zr.n.cursor(Wr ? rr.to : rr.from)
    }

    function ur(rr, Wr) {
      return qr(rr, (or => or.empty ? rr.moveByChar(or, Wr) : Hr(or, Wr)))
    }

    function Tr(rr) {
      return rr.textDirectionAt(rr.state.selection.main.head) == dr.f.LTR
    }
    const Yr = rr => ur(rr, !Tr(rr)),
      sr = rr => ur(rr, Tr(rr));

    function yr(rr, Wr) {
      return qr(rr, (or => or.empty ? rr.moveByGroup(or, Wr) : Hr(or, Wr)))
    }
    "undefined" != typeof Intl && Intl.Segmenter;

    function ir(rr, Wr, or) {
      if (Wr.type.prop(or)) return !0;
      let mr = Wr.to - Wr.from;
      return mr && (mr > 2 || /[^\s,.;:]/.test(rr.sliceDoc(Wr.from, Wr.to))) || Wr.firstChild
    }

    function Pr(rr, Wr, or) {
      let mr, xr, Vr = (0, Rr.sb)(rr).resolveInner(Wr.head),
        dr = or ? gr.h.closedBy : gr.h.openedBy;
      for (let Zr = Wr.head;;) {
        let Wr = or ? Vr.childAfter(Zr) : Vr.childBefore(Zr);
        if (!Wr) break;
        ir(rr, Wr, dr) ? Vr = Wr : Zr = or ? Wr.to : Wr.from
      }
      return xr = Vr.type.prop(dr) && (mr = or ? (0, Rr.jb)(rr, Vr.from, 1) : (0, Rr.jb)(rr, Vr.to, -1)) && mr.matched ? or ? mr.end.to : mr.end.from : or ? Vr.to : Vr.from, Zr.n.cursor(xr, or ? -1 : 1)
    }

    function jr(rr, Wr) {
      return qr(rr, (or => {
        if (!or.empty) return Hr(or, Wr);
        let mr = rr.moveVertically(or, Wr);
        return mr.head != or.head ? mr : rr.moveToLineBoundary(or, Wr)
      }))
    }
    const rW = rr => jr(rr, !1),
      WW = rr => jr(rr, !0);

    function oW(rr) {
      let Wr, or = rr.scrollDOM.clientHeight < rr.scrollDOM.scrollHeight - 2,
        mr = 0,
        xr = 0;
      if (or) {
        for (let Wr of rr.state.facet(dr.i.scrollMargins)) {
          let or = Wr(rr);
          (null === or || void 0 === or ? void 0 : or.top) && (mr = Math.max(null === or || void 0 === or ? void 0 : or.top, mr)), (null === or || void 0 === or ? void 0 : or.bottom) && (xr = Math.max(null === or || void 0 === or ? void 0 : or.bottom, xr))
        }
        Wr = rr.scrollDOM.clientHeight - mr - xr
      } else Wr = (rr.dom.ownerDocument.defaultView || window).innerHeight;
      return {
        marginTop: mr,
        marginBottom: xr,
        selfScroll: or,
        height: Math.max(rr.defaultLineHeight, Wr - 5)
      }
    }

    function mW(rr, Wr) {
      let or, mr = oW(rr),
        {
          state: xr
        } = rr,
        Vr = Mr(xr.selection, (or => or.empty ? rr.moveVertically(or, Wr, mr.height) : Hr(or, Wr)));
      if (Vr.eq(xr.selection)) return !1;
      if (mr.selfScroll) {
        let Wr = rr.coordsAtPos(xr.selection.main.head),
          Zr = rr.scrollDOM.getBoundingClientRect(),
          Rr = Zr.top + mr.marginTop,
          gr = Zr.bottom - mr.marginBottom;
        Wr && Wr.top > Rr && Wr.bottom < gr && (or = dr.i.scrollIntoView(Vr.main.head, {
          y: "start",
          yMargin: Wr.top - Rr
        }))
      }
      return rr.dispatch(Jr(xr, Vr), {
        effects: or
      }), !0
    }
    const xW = rr => mW(rr, !1),
      VW = rr => mW(rr, !0);

    function ZW(rr, Wr, or) {
      let mr = rr.lineBlockAt(Wr.head),
        xr = rr.moveToLineBoundary(Wr, or);
      if (xr.head == Wr.head && xr.head != (or ? mr.to : mr.from) && (xr = rr.moveToLineBoundary(Wr, or, !1)), !or && xr.head == mr.from && mr.length) {
        let or = /^\s*/.exec(rr.state.sliceDoc(mr.from, Math.min(mr.from + 100, mr.to)))[0].length;
        or && Wr.head != mr.from + or && (xr = Zr.n.cursor(mr.from + or))
      }
      return xr
    }

    function dW(rr, Wr, or) {
      let mr = !1,
        xr = Mr(rr.selection, (Wr => {
          let xr = (0, Rr.jb)(rr, Wr.head, -1) || (0, Rr.jb)(rr, Wr.head, 1) || Wr.head > 0 && (0, Rr.jb)(rr, Wr.head - 1, 1) || Wr.head < rr.doc.length && (0, Rr.jb)(rr, Wr.head + 1, -1);
          if (!xr || !xr.end) return Wr;
          mr = !0;
          let Vr = xr.start.from == Wr.head ? xr.end.to : xr.end.from;
          return or ? Zr.n.range(Wr.anchor, Vr) : Zr.n.cursor(Vr)
        }));
      return !!mr && (Wr(Jr(rr, xr)), !0)
    }

    function RW(rr, Wr) {
      let or = Mr(rr.state.selection, (rr => {
        let or = Wr(rr);
        return Zr.n.range(rr.anchor, or.head, or.goalColumn, or.bidiLevel || void 0, or.assoc)
      }));
      return !or.eq(rr.state.selection) && (rr.dispatch(Jr(rr.state, or)), !0)
    }

    function gW(rr, Wr) {
      return RW(rr, (or => rr.moveByChar(or, Wr)))
    }
    const XW = rr => gW(rr, !Tr(rr)),
      nW = rr => gW(rr, Tr(rr));

    function SW(rr, Wr) {
      return RW(rr, (or => rr.moveByGroup(or, Wr)))
    }

    function EW(rr, Wr) {
      return RW(rr, (or => rr.moveVertically(or, Wr)))
    }
    const BW = rr => EW(rr, !1),
      NW = rr => EW(rr, !0);

    function UW(rr, Wr) {
      return RW(rr, (or => rr.moveVertically(or, Wr, oW(rr).height)))
    }
    const zW = rr => UW(rr, !1),
      DW = rr => UW(rr, !0),
      pW = rr => {
        let {
          state: Wr,
          dispatch: or
        } = rr;
        return or(Jr(Wr, {
          anchor: 0
        })), !0
      },
      KW = rr => {
        let {
          state: Wr,
          dispatch: or
        } = rr;
        return or(Jr(Wr, {
          anchor: Wr.doc.length
        })), !0
      },
      LW = rr => {
        let {
          state: Wr,
          dispatch: or
        } = rr;
        return or(Jr(Wr, {
          anchor: Wr.selection.main.anchor,
          head: 0
        })), !0
      },
      lW = rr => {
        let {
          state: Wr,
          dispatch: or
        } = rr;
        return or(Jr(Wr, {
          anchor: Wr.selection.main.anchor,
          head: Wr.doc.length
        })), !0
      };

    function QW(rr, Wr) {
      let {
        state: or
      } = rr, mr = or.selection, xr = or.selection.zS.slice();
      for (let Vr of or.selection.zS) {
        let mr = or.doc.lineAt(Vr.head);
        if (Wr ? mr.to < rr.state.doc.length : mr.from > 0)
          for (let or = Vr;;) {
            let Vr = rr.moveVertically(or, Wr);
            if (Vr.head < mr.from || Vr.head > mr.to) {
              xr.some((rr => rr.head == Vr.head)) || xr.push(Vr);
              break
            }
            if (Vr.head == or.head) break;
            or = Vr
          }
      }
      return xr.length != mr.zS.length && (rr.dispatch(Jr(or, Zr.n.create(xr, xr.length - 1))), !0)
    }

    function FW(rr, Wr) {
      if (rr.state.readOnly) return !1;
      let or = "delete.selection",
        {
          state: mr
        } = rr,
        xr = mr.changeByRange((mr => {
          let {
            from: xr,
            to: Vr
          } = mr;
          if (xr == Vr) {
            let Zr = Wr(mr);
            Zr < xr ? (or = "delete.backward", Zr = aW(rr, Zr, !1)) : Zr > xr && (or = "delete.forward", Zr = aW(rr, Zr, !0)), xr = Math.min(xr, Zr), Vr = Math.max(Vr, Zr)
          } else xr = aW(rr, xr, !1), Vr = aW(rr, Vr, !0);
          return xr == Vr ? {
            range: mr
          } : {
            changes: {
              from: xr,
              to: Vr
            },
            range: Zr.n.cursor(xr, xr < mr.head ? -1 : 1)
          }
        }));
      return !xr.changes.empty && (rr.dispatch(mr.update(xr, {
        scrollIntoView: !0,
        userEvent: or,
        effects: "delete.selection" == or ? dr.i.announce.of(mr.phrase("Selection deleted")) : void 0
      })), !0)
    }

    function aW(rr, Wr, or) {
      if (rr instanceof dr.i)
        for (let mr of rr.state.facet(dr.i.atomicRanges).map((Wr => Wr(rr)))) mr.between(Wr, Wr, ((rr, mr) => {
          rr < Wr && mr > Wr && (Wr = or ? mr : rr)
        }));
      return Wr
    }
    const CW = (rr, Wr, or) => FW(rr, (mr => {
        let xr, Vr, dr = mr.from,
          {
            state: gr
          } = rr,
          Xr = gr.doc.lineAt(dr);
        if (or && !Wr && dr > Xr.from && dr < Xr.from + 200 && !/[^ \t]/.test(xr = Xr.text.slice(0, dr - Xr.from))) {
          if ("\t" == xr[xr.length - 1]) return dr - 1;
          let rr = (0, Zr.Z)(xr, gr.tabSize) % (0, Rr.X)(gr) || (0, Rr.X)(gr);
          for (let Wr = 0; Wr < rr && " " == xr[xr.length - 1 - Wr]; Wr++) dr--;
          Vr = dr
        } else Vr = (0, Zr._)(Xr.text, dr - Xr.from, Wr, Wr) + Xr.from, Vr == dr && Xr.number != (Wr ? gr.doc.lines : 1) ? Vr += Wr ? 1 : -1 : !Wr && /[\ufe00-\ufe0f]/.test(Xr.text.slice(Vr - Xr.from, dr - Xr.from)) && (Vr = (0, Zr._)(Xr.text, Vr - Xr.from, !1, !1) + Xr.from);
        return Vr
      })),
      AW = rr => CW(rr, !1, !0),
      fW = rr => CW(rr, !0, !1),
      wW = (rr, Wr) => FW(rr, (or => {
        let mr = or.head,
          {
            state: xr
          } = rr,
          Vr = xr.doc.lineAt(mr),
          dr = xr.charCategorizer(mr);
        for (let rr = null;;) {
          if (mr == (Wr ? Vr.to : Vr.from)) {
            mr == or.head && Vr.number != (Wr ? xr.doc.lines : 1) && (mr += Wr ? 1 : -1);
            break
          }
          let Rr = (0, Zr._)(Vr.text, mr - Vr.from, Wr) + Vr.from,
            gr = Vr.text.slice(Math.min(mr, Rr) - Vr.from, Math.max(mr, Rr) - Vr.from),
            Xr = dr(gr);
          if (null != rr && Xr != rr) break;
          " " == gr && mr == or.head || (rr = Xr), mr = Rr
        }
        return mr
      })),
      OW = rr => wW(rr, !1);

    function kW(rr) {
      let Wr = [],
        or = -1;
      for (let mr of rr.selection.zS) {
        let xr = rr.doc.lineAt(mr.from),
          Vr = rr.doc.lineAt(mr.to);
        if (mr.empty || mr.to != Vr.from || (Vr = rr.doc.lineAt(mr.to - 1)), or >= xr.number) {
          let rr = Wr[Wr.length - 1];
          rr.to = Vr.to, rr.zS.push(mr)
        } else Wr.push({
          from: xr.from,
          to: Vr.to,
          zS: [mr]
        });
        or = Vr.number + 1
      }
      return Wr
    }

    function hW(rr, Wr, or) {
      if (rr.readOnly) return !1;
      let mr = [],
        xr = [];
      for (let Vr of kW(rr)) {
        if (or ? Vr.to == rr.doc.length : 0 == Vr.from) continue;
        let Wr = rr.doc.lineAt(or ? Vr.to + 1 : Vr.from - 1),
          dr = Wr.length + 1;
        if (or) {
          mr.push({
            from: Vr.to,
            to: Wr.to
          }, {
            from: Vr.from,
            insert: Wr.text + rr.lineBreak
          });
          for (let Wr of Vr.zS) xr.push(Zr.n.range(Math.min(rr.doc.length, Wr.anchor + dr), Math.min(rr.doc.length, Wr.head + dr)))
        } else {
          mr.push({
            from: Wr.from,
            to: Vr.from
          }, {
            from: Vr.to,
            insert: rr.lineBreak + Wr.text
          });
          for (let rr of Vr.zS) xr.push(Zr.n.range(rr.anchor - dr, rr.head - dr))
        }
      }
      return !!mr.length && (Wr(rr.update({
        changes: mr,
        scrollIntoView: !0,
        selection: Zr.n.create(xr, rr.selection.mainIndex),
        userEvent: "move.line"
      })), !0)
    }

    function cW(rr, Wr, or) {
      if (rr.readOnly) return !1;
      let mr = [];
      for (let Vr of kW(rr)) or ? mr.push({
        from: Vr.from,
        insert: rr.doc.slice(Vr.from, Vr.to) + rr.lineBreak
      }) : mr.push({
        from: Vr.to,
        insert: rr.lineBreak + rr.doc.slice(Vr.from, Vr.to)
      });
      let xr = rr.changes(mr);
      return Wr(rr.update({
        changes: xr,
        selection: rr.selection.map(xr, or ? 1 : -1),
        scrollIntoView: !0,
        userEvent: "input.copyline"
      })), !0
    }
    const bW = GW(!1);

    function GW(rr) {
      return Wr => {
        let {
          state: or,
          dispatch: mr
        } = Wr;
        if (or.readOnly) return !1;
        let xr = or.changeByRange((Wr => {
          let {
            from: mr,
            to: xr
          } = Wr, Vr = or.doc.lineAt(mr), dr = !rr && mr == xr && function(rr, Wr) {
            if (/\(\)|\[\]|\{\}/.test(rr.sliceDoc(Wr - 1, Wr + 1))) return {
              from: Wr,
              to: Wr
            };
            let or, mr = (0, Rr.sb)(rr).resolveInner(Wr),
              xr = mr.childBefore(Wr),
              Vr = mr.childAfter(Wr);
            return xr && Vr && xr.to <= Wr && Vr.from >= Wr && (or = xr.type.prop(gr.h.closedBy)) && or.indexOf(Vr.name) > -1 && rr.doc.lineAt(xr.to).from == rr.doc.lineAt(Vr.from).from && !/\S/.test(rr.sliceDoc(xr.to, Vr.from)) ? {
              from: xr.to,
              to: Vr.from
            } : null
          }(or, mr);
          rr && (mr = xr = (xr <= Vr.to ? Vr : or.doc.lineAt(xr)).to);
          let Xr = new Rr.g(or, {
              simulateBreak: mr,
              simulateDoubleBreak: !!dr
            }),
            nr = (0, Rr.Z)(Xr, mr);
          for (null == nr && (nr = (0, Zr.Z)(/^\s*/.exec(or.doc.lineAt(mr).text)[0], or.tabSize)); xr < Vr.to && /\s/.test(Vr.text[xr - Vr.from]);) xr++;
          dr ? ({
            from: mr,
            to: xr
          } = dr) : mr > Vr.from && mr < Vr.from + 100 && !/\S/.test(Vr.text.slice(0, mr)) && (mr = Vr.from);
          let Sr = ["", (0, Rr.db)(or, nr)];
          return dr && Sr.push((0, Rr.db)(or, Xr.lineIndent(Vr.from, -1))), {
            changes: {
              from: mr,
              to: xr,
              insert: Zr.M.of(Sr)
            },
            range: Zr.n.cursor(mr + 1 + Sr[1].length)
          }
        }));
        return mr(or.update(xr, {
          scrollIntoView: !0,
          userEvent: "input"
        })), !0
      }
    }

    function tW(rr, Wr) {
      let or = -1;
      return rr.changeByRange((mr => {
        let xr = [];
        for (let Zr = mr.from; Zr <= mr.to;) {
          let Vr = rr.doc.lineAt(Zr);
          Vr.number > or && (mr.empty || mr.to > Vr.from) && (Wr(Vr, xr, mr), or = Vr.number), Zr = Vr.to + 1
        }
        let Vr = rr.changes(xr);
        return {
          changes: xr,
          range: Zr.n.range(Vr.mapPos(mr.anchor, 1), Vr.mapPos(mr.head, 1))
        }
      }))
    }
    const eW = rr => {
        let {
          state: Wr,
          dispatch: or
        } = rr;
        return !Wr.readOnly && (or(Wr.update(tW(Wr, ((rr, or) => {
          or.push({
            from: rr.from,
            insert: Wr.facet(Rr.hb)
          })
        })), {
          userEvent: "input.indent"
        })), !0)
      },
      IW = rr => {
        let {
          state: Wr,
          dispatch: or
        } = rr;
        return !Wr.readOnly && (or(Wr.update(tW(Wr, ((rr, or) => {
          let mr = /^\s*/.exec(rr.text)[0];
          if (!mr) return;
          let xr = (0, Zr.Z)(mr, Wr.tabSize),
            Vr = 0,
            dr = (0, Rr.db)(Wr, Math.max(0, xr - (0, Rr.X)(Wr)));
          for (; Vr < mr.length && Vr < dr.length && mr.charCodeAt(Vr) == dr.charCodeAt(Vr);) Vr++;
          or.push({
            from: rr.from + Vr,
            to: rr.from + mr.length,
            insert: dr.slice(Vr)
          })
        })), {
          userEvent: "delete.dedent"
        })), !0)
      },
      vW = [{
        key: "Alt-ArrowLeft",
        mac: "Ctrl-ArrowLeft",
        run: rr => qr(rr, (Wr => Pr(rr.state, Wr, !Tr(rr)))),
        shift: rr => RW(rr, (Wr => Pr(rr.state, Wr, !Tr(rr))))
      }, {
        key: "Alt-ArrowRight",
        mac: "Ctrl-ArrowRight",
        run: rr => qr(rr, (Wr => Pr(rr.state, Wr, Tr(rr)))),
        shift: rr => RW(rr, (Wr => Pr(rr.state, Wr, Tr(rr))))
      }, {
        key: "Alt-ArrowUp",
        run: rr => {
          let {
            state: Wr,
            dispatch: or
          } = rr;
          return hW(Wr, or, !1)
        }
      }, {
        key: "Shift-Alt-ArrowUp",
        run: rr => {
          let {
            state: Wr,
            dispatch: or
          } = rr;
          return cW(Wr, or, !1)
        }
      }, {
        key: "Alt-ArrowDown",
        run: rr => {
          let {
            state: Wr,
            dispatch: or
          } = rr;
          return hW(Wr, or, !0)
        }
      }, {
        key: "Shift-Alt-ArrowDown",
        run: rr => {
          let {
            state: Wr,
            dispatch: or
          } = rr;
          return cW(Wr, or, !0)
        }
      }, {
        key: "Mod-Alt-ArrowUp",
        run: rr => QW(rr, !1)
      }, {
        key: "Mod-Alt-ArrowDown",
        run: rr => QW(rr, !0)
      }, {
        key: "Escape",
        run: rr => {
          let {
            state: Wr,
            dispatch: or
          } = rr, mr = Wr.selection, xr = null;
          return mr.zS.length > 1 ? xr = Zr.n.create([mr.main]) : mr.main.empty || (xr = Zr.n.create([Zr.n.cursor(mr.main.head)])), !!xr && (or(Jr(Wr, xr)), !0)
        }
      }, {
        key: "Mod-Enter",
        run: GW(!0)
      }, {
        key: "Alt-l",
        mac: "Ctrl-l",
        run: rr => {
          let {
            state: Wr,
            dispatch: or
          } = rr, mr = kW(Wr).map((rr => {
            let {
              from: or,
              to: mr
            } = rr;
            return Zr.n.range(or, Math.min(mr + 1, Wr.doc.length))
          }));
          return or(Wr.update({
            selection: Zr.n.create(mr),
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Mod-i",
        run: rr => {
          let {
            state: Wr,
            dispatch: or
          } = rr, mr = Mr(Wr.selection, (rr => {
            let or = (0, Rr.sb)(Wr),
              mr = or.resolveStack(rr.from, 1);
            if (rr.empty) {
              let Wr = or.resolveStack(rr.from, -1);
              Wr.node.from >= mr.node.from && Wr.node.to <= mr.node.to && (mr = Wr)
            }
            for (let Wr = mr; Wr; Wr = Wr.next) {
              let {
                node: or
              } = Wr;
              if ((or.from < rr.from && or.to >= rr.to || or.to > rr.to && or.from <= rr.from) && Wr.next) return Zr.n.range(or.to, or.from)
            }
            return rr
          }));
          return !mr.eq(Wr.selection) && (or(Jr(Wr, mr)), !0)
        },
        preventDefault: !0
      }, {
        key: "Mod-[",
        run: IW
      }, {
        key: "Mod-]",
        run: eW
      }, {
        key: "Mod-Alt-\\",
        run: rr => {
          let {
            state: Wr,
            dispatch: or
          } = rr;
          if (Wr.readOnly) return !1;
          let mr = Object.create(null),
            xr = new Rr.g(Wr, {
              overrideIndentation: rr => {
                let Wr = mr[rr];
                return null == Wr ? -1 : Wr
              }
            }),
            Vr = tW(Wr, ((rr, or, Vr) => {
              let Zr = (0, Rr.Z)(xr, rr.from);
              if (null == Zr) return;
              /\S/.test(rr.text) || (Zr = 0);
              let dr = /^\s*/.exec(rr.text)[0],
                gr = (0, Rr.db)(Wr, Zr);
              (dr != gr || Vr.from < rr.from + dr.length) && (mr[rr.from] = Zr, or.push({
                from: rr.from,
                to: rr.from + dr.length,
                insert: gr
              }))
            }));
          return Vr.changes.empty || or(Wr.update(Vr, {
            userEvent: "indent"
          })), !0
        }
      }, {
        key: "Shift-Mod-k",
        run: rr => {
          if (rr.state.readOnly) return !1;
          let {
            state: Wr
          } = rr, or = Wr.changes(kW(Wr).map((rr => {
            let {
              from: or,
              to: mr
            } = rr;
            return or > 0 ? or-- : mr < Wr.doc.length && mr++, {
              from: or,
              to: mr
            }
          }))), mr = Mr(Wr.selection, (Wr => {
            let or;
            if (rr.lineWrapping) {
              let mr = rr.lineBlockAt(Wr.head),
                xr = rr.coordsAtPos(Wr.head, Wr.assoc || 1);
              xr && (or = mr.bottom + rr.documentTop - xr.bottom + rr.defaultLineHeight / 2)
            }
            return rr.moveVertically(Wr, !0, or)
          })).map(or);
          return rr.dispatch({
            changes: or,
            selection: mr,
            scrollIntoView: !0,
            userEvent: "delete.line"
          }), !0
        }
      }, {
        key: "Shift-Mod-\\",
        run: rr => {
          let {
            state: Wr,
            dispatch: or
          } = rr;
          return dW(Wr, or, !1)
        }
      }, {
        key: "Mod-/",
        run: rr => {
          let {
            state: Wr
          } = rr, or = Wr.doc.lineAt(Wr.selection.main.from), mr = Br(rr.state, or.from);
          return mr.line ? nr(rr) : !!mr.block && Er(rr)
        }
      }, {
        key: "Alt-A",
        run: Sr
      }, {
        key: "Ctrl-m",
        mac: "Shift-Alt-m",
        run: rr => (rr.setTabFocusMode(), !0)
      }].concat([{
        key: "ArrowLeft",
        run: Yr,
        shift: XW,
        preventDefault: !0
      }, {
        key: "Mod-ArrowLeft",
        mac: "Alt-ArrowLeft",
        run: rr => yr(rr, !Tr(rr)),
        shift: rr => SW(rr, !Tr(rr)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowLeft",
        run: rr => qr(rr, (Wr => ZW(rr, Wr, !Tr(rr)))),
        shift: rr => RW(rr, (Wr => ZW(rr, Wr, !Tr(rr)))),
        preventDefault: !0
      }, {
        key: "ArrowRight",
        run: sr,
        shift: nW,
        preventDefault: !0
      }, {
        key: "Mod-ArrowRight",
        mac: "Alt-ArrowRight",
        run: rr => yr(rr, Tr(rr)),
        shift: rr => SW(rr, Tr(rr)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowRight",
        run: rr => qr(rr, (Wr => ZW(rr, Wr, Tr(rr)))),
        shift: rr => RW(rr, (Wr => ZW(rr, Wr, Tr(rr)))),
        preventDefault: !0
      }, {
        key: "ArrowUp",
        run: rW,
        shift: BW,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowUp",
        run: pW,
        shift: LW
      }, {
        mac: "Ctrl-ArrowUp",
        run: xW,
        shift: zW
      }, {
        key: "ArrowDown",
        run: WW,
        shift: NW,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowDown",
        run: KW,
        shift: lW
      }, {
        mac: "Ctrl-ArrowDown",
        run: VW,
        shift: DW
      }, {
        key: "PageUp",
        run: xW,
        shift: zW
      }, {
        key: "PageDown",
        run: VW,
        shift: DW
      }, {
        key: "Home",
        run: rr => qr(rr, (Wr => ZW(rr, Wr, !1))),
        shift: rr => RW(rr, (Wr => ZW(rr, Wr, !1))),
        preventDefault: !0
      }, {
        key: "Mod-Home",
        run: pW,
        shift: LW
      }, {
        key: "End",
        run: rr => qr(rr, (Wr => ZW(rr, Wr, !0))),
        shift: rr => RW(rr, (Wr => ZW(rr, Wr, !0))),
        preventDefault: !0
      }, {
        key: "Mod-End",
        run: KW,
        shift: lW
      }, {
        key: "Enter",
        run: bW,
        shift: bW
      }, {
        key: "Mod-a",
        run: rr => {
          let {
            state: Wr,
            dispatch: or
          } = rr;
          return or(Wr.update({
            selection: {
              anchor: 0,
              head: Wr.doc.length
            },
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Backspace",
        run: AW,
        shift: AW,
        preventDefault: !0
      }, {
        key: "Delete",
        run: fW,
        preventDefault: !0
      }, {
        key: "Mod-Backspace",
        mac: "Alt-Backspace",
        run: OW,
        preventDefault: !0
      }, {
        key: "Mod-Delete",
        mac: "Alt-Delete",
        run: rr => wW(rr, !0),
        preventDefault: !0
      }, {
        mac: "Mod-Backspace",
        run: rr => FW(rr, (Wr => {
          let or = rr.moveToLineBoundary(Wr, !1).head;
          return Wr.head > or ? or : Math.max(0, Wr.head - 1)
        })),
        preventDefault: !0
      }, {
        mac: "Mod-Delete",
        run: rr => FW(rr, (Wr => {
          let or = rr.moveToLineBoundary(Wr, !0).head;
          return Wr.head < or ? or : Math.min(rr.state.doc.length, Wr.head + 1)
        })),
        preventDefault: !0
      }].concat([{
        key: "Ctrl-b",
        run: Yr,
        shift: XW,
        preventDefault: !0
      }, {
        key: "Ctrl-f",
        run: sr,
        shift: nW
      }, {
        key: "Ctrl-p",
        run: rW,
        shift: BW
      }, {
        key: "Ctrl-n",
        run: WW,
        shift: NW
      }, {
        key: "Ctrl-a",
        run: rr => qr(rr, (Wr => Zr.n.cursor(rr.lineBlockAt(Wr.head).from, 1))),
        shift: rr => RW(rr, (Wr => Zr.n.cursor(rr.lineBlockAt(Wr.head).from)))
      }, {
        key: "Ctrl-e",
        run: rr => qr(rr, (Wr => Zr.n.cursor(rr.lineBlockAt(Wr.head).to, -1))),
        shift: rr => RW(rr, (Wr => Zr.n.cursor(rr.lineBlockAt(Wr.head).to)))
      }, {
        key: "Ctrl-d",
        run: fW
      }, {
        key: "Ctrl-h",
        run: AW
      }, {
        key: "Ctrl-k",
        run: rr => FW(rr, (Wr => {
          let or = rr.lineBlockAt(Wr.head).to;
          return Wr.head < or ? or : Math.min(rr.state.doc.length, Wr.head + 1)
        }))
      }, {
        key: "Ctrl-Alt-h",
        run: OW
      }, {
        key: "Ctrl-o",
        run: rr => {
          let {
            state: Wr,
            dispatch: or
          } = rr;
          if (Wr.readOnly) return !1;
          let mr = Wr.changeByRange((rr => ({
            changes: {
              from: rr.from,
              to: rr.to,
              insert: Zr.M.of(["", ""])
            },
            range: Zr.n.cursor(rr.from)
          })));
          return or(Wr.update(mr, {
            scrollIntoView: !0,
            userEvent: "input"
          })), !0
        }
      }, {
        key: "Ctrl-t",
        run: rr => {
          let {
            state: Wr,
            dispatch: or
          } = rr;
          if (Wr.readOnly) return !1;
          let mr = Wr.changeByRange((rr => {
            if (!rr.empty || 0 == rr.from || rr.from == Wr.doc.length) return {
              range: rr
            };
            let or = rr.from,
              mr = Wr.doc.lineAt(or),
              xr = or == mr.from ? or - 1 : (0, Zr._)(mr.text, or - mr.from, !1) + mr.from,
              Vr = or == mr.to ? or + 1 : (0, Zr._)(mr.text, or - mr.from, !0) + mr.from;
            return {
              changes: {
                from: xr,
                to: Vr,
                insert: Wr.doc.slice(or, Vr).append(Wr.doc.slice(xr, or))
              },
              range: Zr.n.cursor(Vr)
            }
          }));
          return !mr.changes.empty && (or(Wr.update(mr, {
            scrollIntoView: !0,
            userEvent: "move.character"
          })), !0)
        }
      }, {
        key: "Ctrl-v",
        run: VW
      }].map((rr => ({
        mac: rr.key,
        run: rr.run,
        shift: rr.shift
      }))))),
      MW = {
        key: "Tab",
        run: eW,
        shift: IW
      };
    var JW = or(53277),
      qW = or(53225),
      HW = or(53283),
      uW = function(rr) {
        void 0 === rr && (rr = {});
        var {
          crosshairCursor: Wr = !1
        } = rr, or = [];
        !1 !== rr.closeBracketsKeymap && (or = or.concat(qW.e)), !1 !== rr.defaultKeymap && (or = or.concat(vW)), !1 !== rr.searchKeymap && (or = or.concat(JW.i)), !1 !== rr.historyKeymap && (or = or.concat(vr)), !1 !== rr.foldKeymap && (or = or.concat(Rr.N)), !1 !== rr.completionKeymap && (or = or.concat(qW.o)), !1 !== rr.lintKeymap && (or = or.concat(HW.d));
        var mr = [];
        return !1 !== rr.lineNumbers && mr.push((0, dr.bb)()), !1 !== rr.highlightActiveLineGutter && mr.push((0, dr.N)()), !1 !== rr.highlightSpecialChars && mr.push((0, dr.V)()), !1 !== rr.history && mr.push(function() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return [lr, Lr.of(rr), dr.i.domEventHandlers({
            beforeinput(rr, Wr) {
              let or = "historyUndo" == rr.inputType ? Fr : "historyRedo" == rr.inputType ? ar : null;
              return !!or && (rr.preventDefault(), or(Wr))
            }
          })]
        }()), !1 !== rr.foldGutter && mr.push((0, Rr.I)()), !1 !== rr.drawSelection && mr.push((0, dr.w)()), !1 !== rr.dropCursor && mr.push((0, dr.A)()), !1 !== rr.allowMultipleSelections && mr.push(Zr.q.allowMultipleSelections.of(!0)), !1 !== rr.indentOnInput && mr.push((0, Rr.cb)()), !1 !== rr.syntaxHighlighting && mr.push((0, Rr.pb)(Rr.y, {
          fallback: !0
        })), !1 !== rr.bracketMatching && mr.push((0, Rr.q)()), !1 !== rr.closeBrackets && mr.push((0, qW.i)()), !1 !== rr.autocompletion && mr.push((0, qW.c)()), !1 !== rr.rectangularSelection && mr.push((0, dr.ib)()), !1 !== Wr && mr.push((0, dr.u)()), !1 !== rr.highlightActiveLine && mr.push((0, dr.R)()), !1 !== rr.highlightSelectionMatches && mr.push((0, JW.f)()), rr.tabSize && "number" === typeof rr.tabSize && mr.push(Rr.hb.of(" ".repeat(rr.tabSize))), mr.concat([dr.ab.of(or.flat())]).filter(Boolean)
      },
      TW = or(53261);
    const YW = "#e5c07b",
      sW = "#e06c75",
      yW = "#56b6c2",
      iW = "#ffffff",
      PW = "#abb2bf",
      jW = "#7d8799",
      ro = "#61afef",
      Wo = "#98c379",
      oo = "#d19a66",
      mo = "#c678dd",
      xo = "#21252b",
      Vo = "#2c313a",
      Zo = "#282c34",
      Ro = "#353a42",
      go = "#3E4451",
      Xo = "#528bff",
      no = dr.i.theme({
        "&": {
          color: PW,
          backgroundColor: Zo
        },
        ".cm-content": {
          caretColor: Xo
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: Xo
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: go
        },
        ".cm-panels": {
          backgroundColor: xo,
          color: PW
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
          backgroundColor: Zo,
          color: jW,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: Vo
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#ddd"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: Ro
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: Ro,
          borderBottomColor: Ro
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: Vo,
            color: PW
          }
        }
      }, {
        dark: !0
      }),
      So = Rr.c.define([{
        tag: TW.k.keyword,
        color: mo
      }, {
        tag: [TW.k.name, TW.k.deleted, TW.k.character, TW.k.propertyName, TW.k.macroName],
        color: sW
      }, {
        tag: [TW.k.function(TW.k.variableName), TW.k.labelName],
        color: ro
      }, {
        tag: [TW.k.color, TW.k.constant(TW.k.name), TW.k.standard(TW.k.name)],
        color: oo
      }, {
        tag: [TW.k.definition(TW.k.name), TW.k.separator],
        color: PW
      }, {
        tag: [TW.k.typeName, TW.k.className, TW.k.number, TW.k.changed, TW.k.annotation, TW.k.modifier, TW.k.self, TW.k.namespace],
        color: YW
      }, {
        tag: [TW.k.operator, TW.k.operatorKeyword, TW.k.url, TW.k.escape, TW.k.regexp, TW.k.link, TW.k.special(TW.k.string)],
        color: yW
      }, {
        tag: [TW.k.meta, TW.k.comment],
        color: jW
      }, {
        tag: TW.k.strong,
        fontWeight: "bold"
      }, {
        tag: TW.k.emphasis,
        fontStyle: "italic"
      }, {
        tag: TW.k.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: TW.k.link,
        color: jW,
        textDecoration: "underline"
      }, {
        tag: TW.k.heading,
        fontWeight: "bold",
        color: sW
      }, {
        tag: [TW.k.atom, TW.k.bool, TW.k.special(TW.k.variableName)],
        color: oo
      }, {
        tag: [TW.k.processingInstruction, TW.k.string, TW.k.inserted],
        color: Wo
      }, {
        tag: TW.k.invalid,
        color: iW
      }]),
      Eo = [no, (0, Rr.pb)(So)];
    var Bo = dr.i.theme({
      "&": {
        backgroundColor: "#fff"
      }
    }, {
      dark: !1
    });
    class No {
      constructor(rr, Wr) {
        this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = Wr, this.timeoutMS = Wr, this.callbacks.push(rr)
      }
      yn() {
        if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
          this.isTimeExhausted = !0;
          var rr = this.callbacks.slice();
          this.callbacks.length = 0, rr.forEach((rr => {
            try {
              rr()
            } catch (Wr) {
              console.error("TimeoutLatch callback error:", Wr)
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
    class Uo {
      constructor() {
        this.interval = null, this.latches = new Set
      }
      add(rr) {
        this.latches.add(rr), this.start()
      }
      remove(rr) {
        this.latches.delete(rr), 0 === this.latches.size && this.stop()
      }
      start() {
        null === this.interval && (this.interval = setInterval((() => {
          this.latches.forEach((rr => {
            rr.yn(), rr.isDone && this.remove(rr)
          }))
        }), 1))
      }
      stop() {
        null !== this.interval && (clearInterval(this.interval), this.interval = null)
      }
    }
    var zo = null,
      Do = Zr.c.define(),
      po = [];

    function Ko(rr) {
      var {
        value: Wr,
        selection: or,
        onChange: mr,
        onStatistics: xr,
        onCreateEditor: Rr,
        onUpdate: gr,
        extensions: Xr = po,
        autoFocus: nr,
        theme: Sr = "light",
        height: Er = null,
        minHeight: Br = null,
        maxHeight: Nr = null,
        width: Ur = null,
        minWidth: zr = null,
        maxWidth: Dr = null,
        placeholder: pr = "",
        editable: Kr = !0,
        readOnly: Lr = !1,
        indentWithTab: lr = !0,
        basicSetup: Qr = !0,
        root: Fr,
        initialState: ar
      } = rr, [Cr, Ar] = (0, Vr.useState)(), [fr, wr] = (0, Vr.useState)(), [Or, kr] = (0, Vr.useState)(), hr = (0, Vr.useState)((() => ({
        current: null
      })))[0], cr = (0, Vr.useState)((() => ({
        current: null
      })))[0], br = dr.i.theme({
        "&": {
          height: Er,
          minHeight: Br,
          maxHeight: Nr,
          width: Ur,
          minWidth: zr,
          maxWidth: Dr
        },
        "& .cm-scroller": {
          height: "100% !important"
        }
      }), Gr = dr.i.updateListener.of((rr => {
        if (rr.docChanged && "function" === typeof mr && !rr.transactions.some((rr => rr.annotation(Do)))) {
          hr.current ? hr.current.reset() : (hr.current = new No((() => {
            if (cr.current) {
              var rr = cr.current;
              cr.current = null, rr()
            }
            hr.current = null
          }), 200), ("undefined" === typeof window ? new Uo : (zo || (zo = new Uo), zo)).add(hr.current));
          var Wr = rr.state.doc.toString();
          mr(Wr, rr)
        }
        xr && xr((rr => ({
          line: rr.state.doc.lineAt(rr.state.selection.main.from),
          lineCount: rr.state.doc.lines,
          lineBreak: rr.state.lineBreak,
          length: rr.state.doc.length,
          readOnly: rr.state.readOnly,
          tabSize: rr.state.tabSize,
          selection: rr.state.selection,
          selectionAsSingle: rr.state.selection.asSingle().main,
          zS: rr.state.selection.zS,
          selectionCode: rr.state.sliceDoc(rr.state.selection.main.from, rr.state.selection.main.to),
          selections: rr.state.selection.zS.map((Wr => rr.state.sliceDoc(Wr.from, Wr.to))),
          selectedText: rr.state.selection.zS.some((rr => !rr.empty))
        }))(rr))
      })), tr = function(rr) {
        void 0 === rr && (rr = {});
        var {
          indentWithTab: Wr = !0,
          editable: or = !0,
          readOnly: mr = !1,
          theme: xr = "light",
          placeholder: Vr = "",
          basicSetup: Rr = !0
        } = rr, gr = [];
        switch (Wr && gr.unshift(dr.ab.of([MW])), Rr && ("boolean" === typeof Rr ? gr.unshift(uW()) : gr.unshift(uW(Rr))), Vr && gr.unshift((0, dr.gb)(Vr)), xr) {
          case "light":
            gr.push(Bo);
            break;
          case "dark":
            gr.push(Eo);
            break;
          case "none":
            break;
          default:
            gr.push(xr)
        }
        return !1 === or && gr.push(dr.i.editable.of(!1)), mr && gr.push(Zr.q.readOnly.of(!0)), [...gr]
      }({
        theme: Sr,
        editable: Kr,
        readOnly: Lr,
        placeholder: pr,
        indentWithTab: lr,
        basicSetup: Qr
      }), er = [Gr, br, ...tr];
      return gr && "function" === typeof gr && er.push(dr.i.updateListener.of(gr)), er = er.concat(Xr), (0, Vr.useLayoutEffect)((() => {
        if (Cr && !Or) {
          var rr = {
              doc: Wr,
              selection: or,
              extensions: er
            },
            mr = ar ? Zr.q.fromJSON(ar.json, rr, ar.fields) : Zr.q.create(rr);
          if (kr(mr), !fr) {
            var xr = new dr.i({
              state: mr,
              parent: Cr,
              root: Fr
            });
            wr(xr), Rr && Rr(xr, mr)
          }
        }
        return () => {
          fr && (kr(void 0), wr(void 0))
        }
      }), [Cr, Or]), (0, Vr.useEffect)((() => {
        rr.container && Ar(rr.container)
      }), [rr.container]), (0, Vr.useEffect)((() => () => {
        fr && (fr.destroy(), wr(void 0)), hr.current && (hr.current.cancel(), hr.current = null)
      }), [fr]), (0, Vr.useEffect)((() => {
        nr && fr && fr.focus()
      }), [nr, fr]), (0, Vr.useEffect)((() => {
        fr && fr.dispatch({
          effects: Zr.H.reconfigure.of(er)
        })
      }), [Sr, Xr, Er, Br, Nr, Ur, zr, Dr, pr, Kr, Lr, lr, Qr, mr, gr]), (0, Vr.useEffect)((() => {
        if (void 0 !== Wr) {
          var rr = fr ? fr.state.doc.toString() : "";
          if (fr && Wr !== rr) {
            var or = () => {
              fr && Wr !== fr.state.doc.toString() && fr.dispatch({
                changes: {
                  from: 0,
                  to: fr.state.doc.toString().length,
                  insert: Wr || ""
                },
                annotations: [Do.of(!0)]
              })
            };
            hr.current && !hr.current.isDone ? cr.current = or : or()
          }
        }
      }), [Wr, fr]), {
        state: Or,
        setState: kr,
        view: fr,
        setView: wr,
        container: Cr,
        setContainer: Ar
      }
    }
    var Lo = or(1425),
      Qo = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly", "root", "initialState"],
      Fo = (0, Vr.forwardRef)(((rr, Wr) => {
        var {
          className: or,
          value: Zr = "",
          selection: dr,
          extensions: Rr = [],
          onChange: gr,
          onStatistics: Xr,
          onCreateEditor: nr,
          onUpdate: Sr,
          autoFocus: Er,
          theme: Br = "light",
          height: Nr,
          minHeight: Ur,
          maxHeight: zr,
          width: Dr,
          minWidth: pr,
          maxWidth: Kr,
          basicSetup: Lr,
          placeholder: lr,
          indentWithTab: Qr,
          editable: Fr,
          readOnly: ar,
          root: Cr,
          initialState: Ar
        } = rr, fr = (0, xr.c)(rr, Qo), wr = (0, Vr.useRef)(null), {
          state: Or,
          view: kr,
          container: hr,
          setContainer: cr
        } = Ko({
          root: Cr,
          value: Zr,
          autoFocus: Er,
          theme: Br,
          height: Nr,
          minHeight: Ur,
          maxHeight: zr,
          width: Dr,
          minWidth: pr,
          maxWidth: Kr,
          basicSetup: Lr,
          placeholder: lr,
          indentWithTab: Qr,
          editable: Fr,
          readOnly: ar,
          selection: dr,
          onChange: gr,
          onStatistics: Xr,
          onCreateEditor: nr,
          onUpdate: Sr,
          extensions: Rr,
          initialState: Ar
        });
        (0, Vr.useImperativeHandle)(Wr, (() => ({
          editor: wr.current,
          state: Or,
          view: kr
        })), [wr, hr, Or, kr]);
        var br = (0, Vr.useCallback)((rr => {
          wr.current = rr, cr(rr)
        }), [cr]);
        if ("string" !== typeof Zr) throw new Error("value must be typeof string but got " + typeof Zr);
        var Gr = "string" === typeof Br ? "cm-theme-" + Br : "cm-theme";
        return (0, Lo.jsx)("div", (0, mr.c)({
          ref: br,
          className: Gr + (or ? " " + or : "")
        }, fr))
      }));
    Fo.displayName = "CodeMirror";
    const ao = Fo
  },
  53244: (rr, Wr, or) => {
    function mr() {
      var rr = arguments[0];
      "string" == typeof rr && (rr = document.createElement(rr));
      var Wr = 1,
        or = arguments[1];
      if (or && "object" == typeof or && null == or.nodeType && !Array.isArray(or)) {
        for (var mr in or)
          if (Object.prototype.hasOwnProperty.call(or, mr)) {
            var Vr = or[mr];
            "string" == typeof Vr ? rr.setAttribute(mr, Vr) : null != Vr && (rr[mr] = Vr)
          } Wr++
      }
      for (; Wr < arguments.length; Wr++) xr(rr, arguments[Wr]);
      return rr
    }

    function xr(rr, Wr) {
      if ("string" == typeof Wr) rr.appendChild(document.createTextNode(Wr));
      else if (null == Wr);
      else if (null != Wr.nodeType) rr.appendChild(Wr);
      else {
        if (!Array.isArray(Wr)) throw new RangeError("Unsupported child node: " + Wr);
        for (var or = 0; or < Wr.length; or++) xr(rr, Wr[or])
      }
    }
    or.d(Wr, {
      c: () => mr
    })
  },
  53236: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Zr
    });
    const mr = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
      xr = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
      Vr = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
    class Zr {
      constructor(rr, Wr) {
        this.rules = [];
        let {
          finish: or
        } = Wr || {};

        function mr(rr) {
          return /^@/.test(rr) ? [rr] : rr.split(/,\s*/)
        }

        function xr(rr, Wr, Vr, Zr) {
          let dr = [],
            Rr = /^@(\w+)\b/.exec(rr[0]),
            gr = Rr && "keyframes" == Rr[1];
          if (Rr && null == Wr) return Vr.push(rr[0] + ";");
          for (let or in Wr) {
            let Zr = Wr[or];
            if (/&/.test(or)) xr(or.split(/,\s*/).map((Wr => rr.map((rr => Wr.replace(/&/, rr))))).reduce(((rr, Wr) => rr.concat(Wr))), Zr, Vr);
            else if (Zr && "object" == typeof Zr) {
              if (!Rr) throw new RangeError("The value of a property (" + or + ") should be a primitive value.");
              xr(mr(or), Zr, dr, gr)
            } else null != Zr && dr.push(or.replace(/_.*/, "").replace(/[A-Z]/g, (rr => "-" + rr.toLowerCase())) + ": " + Zr + ";")
          }(dr.length || gr) && Vr.push((!or || Rr || Zr ? rr : rr.map(or)).join(", ") + " {" + dr.join(" ") + "}")
        }
        for (let Vr in rr) xr(mr(Vr), rr[Vr], this.rules)
      }
      getRules() {
        return this.rules.join("\n")
      }
      static newName() {
        let rr = Vr[mr] || 1;
        return Vr[mr] = rr + 1, "\u037c" + rr.toString(36)
      }
      static mount(rr, Wr, or) {
        let mr = rr[xr],
          Vr = or && or.nonce;
        mr ? Vr && mr.setNonce(Vr) : mr = new Rr(rr, Vr), mr.mount(Array.isArray(Wr) ? Wr : [Wr], rr)
      }
    }
    let dr = new Map;
    class Rr {
      constructor(rr, Wr) {
        let or = rr.ownerDocument || rr,
          mr = or.defaultView;
        if (!rr.head && rr.adoptedStyleSheets && mr.CSSStyleSheet) {
          let Wr = dr.get(or);
          if (Wr) return rr[xr] = Wr;
          this.sheet = new mr.CSSStyleSheet, dr.set(or, this)
        } else this.styleTag = or.createElement("style"), Wr && this.styleTag.setAttribute("nonce", Wr);
        this.modules = [], rr[xr] = this
      }
      mount(rr, Wr) {
        let or = this.sheet,
          mr = 0,
          xr = 0;
        for (let Vr = 0; Vr < rr.length; Vr++) {
          let Wr = rr[Vr],
            Zr = this.modules.indexOf(Wr);
          if (Zr < xr && Zr > -1 && (this.modules.splice(Zr, 1), xr--, Zr = -1), -1 == Zr) {
            if (this.modules.splice(xr++, 0, Wr), or)
              for (let rr = 0; rr < Wr.rules.length; rr++) or.insertRule(Wr.rules[rr], mr++)
          } else {
            for (; xr < Zr;) mr += this.modules[xr++].rules.length;
            mr += Wr.rules.length, xr++
          }
        }
        if (or) Wr.adoptedStyleSheets.indexOf(this.sheet) < 0 && (Wr.adoptedStyleSheets = [this.sheet, ...Wr.adoptedStyleSheets]);
        else {
          let rr = "";
          for (let Wr = 0; Wr < this.modules.length; Wr++) rr += this.modules[Wr].getRules() + "\n";
          this.styleTag.textContent = rr;
          let or = Wr.head || Wr;
          this.styleTag.parentNode != or && or.insertBefore(this.styleTag, or.firstChild)
        }
      }
      setNonce(rr) {
        this.styleTag && this.styleTag.getAttribute("nonce") != rr && this.styleTag.setAttribute("nonce", rr)
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);