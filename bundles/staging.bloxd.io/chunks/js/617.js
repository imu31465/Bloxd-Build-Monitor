export const id = 617;
export const ids = [617];
export const modules = {
  54693: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => mH,
      h: () => YH,
      j: () => fH,
      n: () => tx,
      o: () => sH,
      p: () => Sx,
      t: () => iH
    });
    var rx = Ox(54696),
      Kx = Ox(54700),
      hx = Ox(54713);
    class cx {
      constructor(xx, Hx, Ox, rx) {
        this.state = xx, this.pos = Hx, this.explicit = Ox, this.view = rx, this.abortListeners = [], this.abortOnDocChange = !1
      }
      tokenBefore(xx) {
        let Hx = (0, hx.ob)(this.state).resolveInner(this.pos, -1);
        for (; Hx && xx.indexOf(Hx.name) < 0;) Hx = Hx.parent;
        return Hx ? {
          from: Hx.from,
          to: this.pos,
          text: this.state.sliceDoc(Hx.from, this.pos),
          type: Hx.type
        } : null
      }
      matchBefore(xx) {
        let Hx = this.state.doc.lineAt(this.pos),
          Ox = Math.max(Hx.from, this.pos - 250),
          rx = Hx.text.slice(Ox - Hx.from, this.pos - Hx.from),
          Kx = rx.search(ix(xx, !1));
        return Kx < 0 ? null : {
          from: Ox + Kx,
          to: this.pos,
          text: rx.slice(Kx)
        }
      }
      get aborted() {
        return null == this.abortListeners
      }
      addEventListener(xx, Hx, Ox) {
        "abort" == xx && this.abortListeners && (this.abortListeners.push(Hx), Ox && Ox.onDocChange && (this.abortOnDocChange = !0))
      }
    }

    function Jx(xx) {
      let Hx = Object.keys(xx).join(""),
        Ox = /\w/.test(Hx);
      return Ox && (Hx = Hx.replace(/\w/g, "")), `[${Ox?"\\w":""}${Hx.replace(/[^\w\s]/g,"\\$&")}]`
    }

    function tx(xx) {
      let Hx = xx.map((xx => "string" == typeof xx ? {
          label: xx
        } : xx)),
        [Ox, rx] = Hx.every((xx => /^\w+$/.test(xx.label))) ? [/\w*$/, /\w+$/] : function(xx) {
          let Hx = Object.create(null),
            Ox = Object.create(null);
          for (let {
              label: Kx
            }
            of xx) {
            Hx[Kx[0]] = !0;
            for (let xx = 1; xx < Kx.length; xx++) Ox[Kx[xx]] = !0
          }
          let rx = Jx(Hx) + Jx(Ox) + "*$";
          return [new RegExp("^" + rx), new RegExp(rx)]
        }(Hx);
      return xx => {
        let Kx = xx.matchBefore(rx);
        return Kx || xx.explicit ? {
          from: Kx ? Kx.from : xx.pos,
          options: Hx,
          validFor: Ox
        } : null
      }
    }

    function Sx(xx, Hx) {
      return Ox => {
        for (let Hx = (0, hx.ob)(Ox.state).resolveInner(Ox.pos, -1); Hx; Hx = Hx.parent) {
          if (xx.indexOf(Hx.name) > -1) return null;
          if (Hx.type.isTop) break
        }
        return Hx(Ox)
      }
    }
    class Dx {
      constructor(xx, Hx, Ox, rx) {
        this.completion = xx, this.source = Hx, this.match = Ox, this.score = rx
      }
    }

    function ox(xx) {
      return xx.selection.main.from
    }

    function ix(xx, Hx) {
      var Ox;
      let {
        source: rx
      } = xx, Kx = Hx && "^" != rx[0], hx = "$" != rx[rx.length - 1];
      return Kx || hx ? new RegExp(`${Kx?"^":""}(?:${rx})${hx?"$":""}`, null !== (Ox = xx.flags) && void 0 !== Ox ? Ox : xx.ignoreCase ? "i" : "") : xx
    }
    const Xx = rx.b.define();

    function Ix(xx, Hx, Ox, Kx) {
      let {
        main: hx
      } = xx.selection, cx = Ox - hx.from, Jx = Kx - hx.from;
      return {
        ...xx.changeByRange((tx => {
          if (tx != hx && Ox != Kx && xx.sliceDoc(tx.from + cx, tx.from + Jx) != xx.sliceDoc(Ox, Kx)) return {
            range: tx
          };
          let Sx = xx.toText(Hx);
          return {
            changes: {
              from: tx.from + cx,
              to: Kx == hx.from ? tx.to : tx.from + Jx,
              insert: Sx
            },
            range: rx.h.cursor(tx.from + cx + Sx.length)
          }
        })),
        scrollIntoView: !0,
        userEvent: "input.complete"
      }
    }
    const jx = new WeakMap;

    function Nx(xx) {
      if (!Array.isArray(xx)) return xx;
      let Hx = jx.get(xx);
      return Hx || jx.set(xx, Hx = tx(xx)), Hx
    }
    const Ax = rx.y.define(),
      fx = rx.y.define();
    class Tx {
      constructor(xx) {
        this.pattern = xx, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
        for (let Hx = 0; Hx < xx.length;) {
          let Ox = (0, rx.E)(xx, Hx),
            Kx = (0, rx.H)(Ox);
          this.chars.push(Ox);
          let hx = xx.slice(Hx, Hx + Kx),
            cx = hx.toUpperCase();
          this.folded.push((0, rx.E)(cx == hx ? hx.toLowerCase() : cx, 0)), Hx += Kx
        }
        this.astral = xx.length != this.chars.length
      }
      ret(xx, Hx) {
        return this.score = xx, this.matched = Hx, this
      }
      match(xx) {
        if (0 == this.pattern.length) return this.ret(-100, []);
        if (xx.length < this.pattern.length) return null;
        let {
          chars: Hx,
          folded: Ox,
          any: Kx,
          precise: hx,
          byWord: cx
        } = this;
        if (1 == Hx.length) {
          let Kx = (0, rx.E)(xx, 0),
            hx = (0, rx.H)(Kx),
            cx = hx == xx.length ? 0 : -100;
          if (Kx == Hx[0]);
          else {
            if (Kx != Ox[0]) return null;
            cx += -200
          }
          return this.ret(cx, [0, hx])
        }
        let Jx = xx.indexOf(this.pattern);
        if (0 == Jx) return this.ret(xx.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
        let tx = Hx.length,
          Sx = 0;
        if (Jx < 0) {
          for (let hx = 0, cx = Math.min(xx.length, 200); hx < cx && Sx < tx;) {
            let cx = (0, rx.E)(xx, hx);
            cx != Hx[Sx] && cx != Ox[Sx] || (Kx[Sx++] = hx), hx += (0, rx.H)(cx)
          }
          if (Sx < tx) return null
        }
        let Dx = 0,
          ox = 0,
          ix = !1,
          Xx = 0,
          Ix = -1,
          jx = -1,
          Nx = /[a-z]/.test(xx),
          Ax = !0;
        for (let fx = 0, Tx = Math.min(xx.length, 200), ax = 0; fx < Tx && ox < tx;) {
          let Kx = (0, rx.E)(xx, fx);
          Jx < 0 && (Dx < tx && Kx == Hx[Dx] && (hx[Dx++] = fx), Xx < tx && (Kx == Hx[Xx] || Kx == Ox[Xx] ? (0 == Xx && (Ix = fx), jx = fx + 1, Xx++) : Xx = 0));
          let Sx, Tx = Kx < 255 ? Kx >= 48 && Kx <= 57 || Kx >= 97 && Kx <= 122 ? 2 : Kx >= 65 && Kx <= 90 ? 1 : 0 : (Sx = (0, rx.S)(Kx)) != Sx.toLowerCase() ? 1 : Sx != Sx.toUpperCase() ? 2 : 0;
          (!fx || 1 == Tx && Nx || 0 == ax && 0 != Tx) && (Hx[ox] == Kx || Ox[ox] == Kx && (ix = !0) ? cx[ox++] = fx : cx.length && (Ax = !1)), ax = Tx, fx += (0, rx.H)(Kx)
        }
        return ox == tx && 0 == cx[0] && Ax ? this.result((ix ? -200 : 0) - 100, cx, xx) : Xx == tx && 0 == Ix ? this.ret(-200 - xx.length + (jx == xx.length ? 0 : -100), [0, jx]) : Jx > -1 ? this.ret(-700 - xx.length, [Jx, Jx + this.pattern.length]) : Xx == tx ? this.ret(-900 - xx.length, [Ix, jx]) : ox == tx ? this.result((ix ? -200 : 0) - 100 - 700 + (Ax ? 0 : -1100), cx, xx) : 2 == Hx.length ? null : this.result((Kx[0] ? -700 : 0) - 200 - 1100, Kx, xx)
      }
      result(xx, Hx, Ox) {
        let Kx = [],
          hx = 0;
        for (let cx of Hx) {
          let xx = cx + (this.astral ? (0, rx.H)((0, rx.E)(Ox, cx)) : 1);
          hx && Kx[hx - 1] == cx ? Kx[hx - 1] = xx : (Kx[hx++] = cx, Kx[hx++] = xx)
        }
        return this.ret(xx - Ox.length, Kx)
      }
    }
    class ax {
      constructor(xx) {
        this.pattern = xx, this.matched = [], this.score = 0, this.folded = xx.toLowerCase()
      }
      match(xx) {
        if (xx.length < this.pattern.length) return null;
        let Hx = xx.slice(0, this.pattern.length),
          Ox = Hx == this.pattern ? 0 : Hx.toLowerCase() == this.folded ? -200 : null;
        return null == Ox ? null : (this.matched = [0, Hx.length], this.score = Ox + (xx.length == this.pattern.length ? 0 : -100), this)
      }
    }
    const Px = rx.l.define({
      combine: xx => (0, rx.I)(xx, {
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
        positionInfo: Wx,
        filterStrict: !1,
        compareCompletions: (xx, Hx) => (xx.sortText || xx.label).localeCompare(Hx.sortText || Hx.label),
        interactionDelay: 75,
        updateSyncTime: 100
      }, {
        defaultKeymap: (xx, Hx) => xx && Hx,
        closeOnBlur: (xx, Hx) => xx && Hx,
        icons: (xx, Hx) => xx && Hx,
        tooltipClass: (xx, Hx) => Ox => zx(xx(Ox), Hx(Ox)),
        optionClass: (xx, Hx) => Ox => zx(xx(Ox), Hx(Ox)),
        addToOptions: (xx, Hx) => xx.concat(Hx),
        filterStrict: (xx, Hx) => xx || Hx
      })
    });

    function zx(xx, Hx) {
      return xx ? Hx ? xx + " " + Hx : xx : Hx
    }

    function Wx(xx, Hx, Ox, rx, hx, cx) {
      let Jx, tx, Sx = xx.textDirection == Kx.g.RTL,
        Dx = Sx,
        ox = !1,
        ix = "top",
        Xx = Hx.left - hx.left,
        Ix = hx.right - Hx.right,
        jx = rx.right - rx.left,
        Nx = rx.bottom - rx.top;
      if (Dx && Xx < Math.min(jx, Ix) ? Dx = !1 : !Dx && Ix < Math.min(jx, Xx) && (Dx = !0), jx <= (Dx ? Xx : Ix)) Jx = Math.max(hx.top, Math.min(Ox.top, hx.bottom - Nx)) - Hx.top, tx = Math.min(400, Dx ? Xx : Ix);
      else {
        ox = !0, tx = Math.min(400, (Sx ? Hx.right : hx.right - Hx.left) - 30);
        let xx = hx.bottom - Hx.bottom;
        xx >= Nx || xx > Hx.top ? Jx = Ox.bottom - Hx.top : (ix = "bottom", Jx = Hx.bottom - Ox.top)
      }
      return {
        style: `${ix}: ${Jx/((Hx.bottom-Hx.top)/cx.offsetHeight)}px; max-width: ${tx/((Hx.right-Hx.left)/cx.offsetWidth)}px`,
        class: "cm-completionInfo-" + (ox ? Sx ? "left-narrow" : "right-narrow" : Dx ? "left" : "right")
      }
    }
    const Yx = rx.y.define();

    function Fx(xx, Hx, Ox) {
      if (xx <= Ox) return {
        from: 0,
        to: xx
      };
      if (Hx < 0 && (Hx = 0), Hx <= xx >> 1) {
        let xx = Math.floor(Hx / Ox);
        return {
          from: xx * Ox,
          to: (xx + 1) * Ox
        }
      }
      let rx = Math.floor((xx - Hx) / Ox);
      return {
        from: xx - (rx + 1) * Ox,
        to: xx - rx * Ox
      }
    }
    class ux {
      constructor(xx, Hx, Ox) {
        this.view = xx, this.stateField = Hx, this.applyCompletion = Ox, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
          read: () => this.measureInfo(),
          write: xx => this.placeInfo(xx),
          key: this
        }, this.space = null, this.currentClass = "";
        let rx = xx.state.field(Hx),
          {
            options: Kx,
            selected: hx
          } = rx.open,
          cx = xx.state.facet(Px);
        this.optionContent = function(xx) {
          let Hx = xx.addToOptions.slice();
          return xx.icons && Hx.push({
            render(xx) {
              let Hx = document.createElement("div");
              return Hx.classList.add("cm-completionIcon"), xx.type && Hx.classList.add(...xx.type.split(/\s+/g).map((xx => "cm-completionIcon-" + xx))), Hx.setAttribute("aria-hidden", "true"), Hx
            },
            position: 20
          }), Hx.push({
            render(xx, Hx, Ox, rx) {
              let Kx = document.createElement("span");
              Kx.className = "cm-completionLabel";
              let hx = xx.displayLabel || xx.label,
                cx = 0;
              for (let Jx = 0; Jx < rx.length;) {
                let xx = rx[Jx++],
                  Hx = rx[Jx++];
                xx > cx && Kx.appendChild(document.createTextNode(hx.slice(cx, xx)));
                let Ox = Kx.appendChild(document.createElement("span"));
                Ox.appendChild(document.createTextNode(hx.slice(xx, Hx))), Ox.className = "cm-completionMatchedText", cx = Hx
              }
              return cx < hx.length && Kx.appendChild(document.createTextNode(hx.slice(cx))), Kx
            },
            position: 50
          }, {
            render(xx) {
              if (!xx.detail) return null;
              let Hx = document.createElement("span");
              return Hx.className = "cm-completionDetail", Hx.textContent = xx.detail, Hx
            },
            position: 80
          }), Hx.sort(((xx, Hx) => xx.position - Hx.position)).map((xx => xx.render))
        }(cx), this.optionClass = cx.optionClass, this.tooltipClass = cx.tooltipClass, this.range = Fx(Kx.length, hx, cx.maxRenderedOptions), this.dom = document.createElement("div"), this.dom.className = "cm-tooltip-autocomplete", this.updateTooltipClass(xx.state), this.dom.addEventListener("mousedown", (Ox => {
          let {
            options: rx
          } = xx.state.field(Hx).open;
          for (let Hx, Kx = Ox.target; Kx && Kx != this.dom; Kx = Kx.parentNode)
            if ("LI" == Kx.nodeName && (Hx = /-(\d+)$/.exec(Kx.id)) && +Hx[1] < rx.length) return this.applyCompletion(xx, rx[+Hx[1]]), void Ox.preventDefault();
          if (Ox.target == this.list) {
            let Hx = this.list.classList.contains("cm-completionListIncompleteTop") && Ox.clientY < this.list.firstChild.getBoundingClientRect().top ? this.range.from - 1 : this.list.classList.contains("cm-completionListIncompleteBottom") && Ox.clientY > this.list.lastChild.getBoundingClientRect().bottom ? this.range.to : null;
            null != Hx && (xx.dispatch({
              effects: Yx.of(Hx)
            }), Ox.preventDefault())
          }
        })), this.dom.addEventListener("focusout", (Hx => {
          let Ox = xx.state.field(this.stateField, !1);
          Ox && Ox.tooltip && xx.state.facet(Px).closeOnBlur && Hx.relatedTarget != xx.contentDOM && xx.dispatch({
            effects: fx.of(null)
          })
        })), this.showOptions(Kx, rx.id)
      }
      mount() {
        this.updateSel()
      }
      showOptions(xx, Hx) {
        this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(xx, Hx, this.range)), this.list.addEventListener("scroll", (() => {
          this.info && this.view.requestMeasure(this.placeInfoReq)
        }))
      }
      update(xx) {
        var Hx;
        let Ox = xx.state.field(this.stateField),
          rx = xx.startState.field(this.stateField);
        if (this.updateTooltipClass(xx.state), Ox != rx) {
          let {
            options: Kx,
            selected: hx,
            disabled: cx
          } = Ox.open;
          rx.open && rx.open.options == Kx || (this.range = Fx(Kx.length, hx, xx.state.facet(Px).maxRenderedOptions), this.showOptions(Kx, Ox.id)), this.updateSel(), cx != (null === (Hx = rx.open) || void 0 === Hx ? void 0 : Hx.disabled) && this.dom.classList.toggle("cm-tooltip-autocomplete-disabled", !!cx)
        }
      }
      updateTooltipClass(xx) {
        let Hx = this.tooltipClass(xx);
        if (Hx != this.currentClass) {
          for (let xx of this.currentClass.split(" ")) xx && this.dom.classList.remove(xx);
          for (let xx of Hx.split(" ")) xx && this.dom.classList.add(xx);
          this.currentClass = Hx
        }
      }
      positioned(xx) {
        this.space = xx, this.info && this.view.requestMeasure(this.placeInfoReq)
      }
      updateSel() {
        let xx = this.view.state.field(this.stateField),
          Hx = xx.open;
        (Hx.selected > -1 && Hx.selected < this.range.from || Hx.selected >= this.range.to) && (this.range = Fx(Hx.options.length, Hx.selected, this.view.state.facet(Px).maxRenderedOptions), this.showOptions(Hx.options, xx.id));
        let Ox = this.updateSelectedOption(Hx.selected);
        if (Ox) {
          this.destroyInfo();
          let {
            completion: rx
          } = Hx.options[Hx.selected], {
            info: hx
          } = rx;
          if (!hx) return;
          let cx = "string" === typeof hx ? document.createTextNode(hx) : hx(rx);
          if (!cx) return;
          "then" in cx ? cx.then((Hx => {
            Hx && this.view.state.field(this.stateField, !1) == xx && this.addInfoPane(Hx, rx)
          })).catch((xx => (0, Kx.bb)(this.view.state, xx, "completion info"))) : (this.addInfoPane(cx, rx), Ox.setAttribute("aria-describedby", this.info.id))
        }
      }
      addInfoPane(xx, Hx) {
        this.destroyInfo();
        let Ox = this.info = document.createElement("div");
        if (Ox.className = "cm-tooltip cm-completionInfo", Ox.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != xx.nodeType) Ox.appendChild(xx), this.infoDestroy = null;
        else {
          let {
            dom: Hx,
            destroy: rx
          } = xx;
          Ox.appendChild(Hx), this.infoDestroy = rx || null
        }
        this.dom.appendChild(Ox), this.view.requestMeasure(this.placeInfoReq)
      }
      updateSelectedOption(xx) {
        let Hx = null;
        for (let Ox = this.list.firstChild, rx = this.range.from; Ox; Ox = Ox.nextSibling, rx++) "LI" == Ox.nodeName && Ox.id ? rx == xx ? Ox.hasAttribute("aria-selected") || (Ox.setAttribute("aria-selected", "true"), Hx = Ox) : Ox.hasAttribute("aria-selected") && (Ox.removeAttribute("aria-selected"), Ox.removeAttribute("aria-describedby")) : rx--;
        return Hx && function(xx, Hx) {
          let Ox = xx.getBoundingClientRect(),
            rx = Hx.getBoundingClientRect(),
            Kx = Ox.height / xx.offsetHeight;
          rx.top < Ox.top ? xx.scrollTop -= (Ox.top - rx.top) / Kx : rx.bottom > Ox.bottom && (xx.scrollTop += (rx.bottom - Ox.bottom) / Kx)
        }(this.list, Hx), Hx
      }
      measureInfo() {
        let xx = this.dom.querySelector("[aria-selected]");
        if (!xx || !this.info) return null;
        let Hx = this.dom.getBoundingClientRect(),
          Ox = this.info.getBoundingClientRect(),
          rx = xx.getBoundingClientRect(),
          Kx = this.space;
        if (!Kx) {
          let xx = this.dom.ownerDocument.documentElement;
          Kx = {
            left: 0,
            top: 0,
            right: xx.clientWidth,
            bottom: xx.clientHeight
          }
        }
        return rx.top > Math.min(Kx.bottom, Hx.bottom) - 10 || rx.bottom < Math.max(Kx.top, Hx.top) + 10 ? null : this.view.state.facet(Px).positionInfo(this.view, Hx, rx, Ox, Kx, this.dom)
      }
      placeInfo(xx) {
        this.info && (xx ? (xx.style && (this.info.style.cssText = xx.style), this.info.className = "cm-tooltip cm-completionInfo " + (xx.class || "")) : this.info.style.cssText = "top: -1e6px")
      }
      createListBox(xx, Hx, Ox) {
        const rx = document.createElement("ul");
        rx.id = Hx, rx.setAttribute("role", "listbox"), rx.setAttribute("aria-expanded", "true"), rx.setAttribute("aria-label", this.view.state.phrase("Completions")), rx.addEventListener("mousedown", (xx => {
          xx.target == rx && xx.preventDefault()
        }));
        let Kx = null;
        for (let hx = Ox.from; hx < Ox.to; hx++) {
          let {
            completion: cx,
            match: Jx
          } = xx[hx], {
            section: tx
          } = cx;
          if (tx) {
            let xx = "string" == typeof tx ? tx : tx.name;
            if (xx != Kx && (hx > Ox.from || 0 == Ox.from))
              if (Kx = xx, "string" != typeof tx && tx.header) rx.appendChild(tx.header(tx));
              else {
                rx.appendChild(document.createElement("completion-section")).textContent = xx
              }
          }
          const Sx = rx.appendChild(document.createElement("li"));
          Sx.id = Hx + "-" + hx, Sx.setAttribute("role", "option");
          let Dx = this.optionClass(cx);
          Dx && (Sx.className = Dx);
          for (let xx of this.optionContent) {
            let Hx = xx(cx, this.view.state, this.view, Jx);
            Hx && Sx.appendChild(Hx)
          }
        }
        return Ox.from && rx.classList.add("cm-completionListIncompleteTop"), Ox.to < xx.length && rx.classList.add("cm-completionListIncompleteBottom"), rx
      }
      destroyInfo() {
        this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
      }
      destroy() {
        this.destroyInfo()
      }
    }

    function dx(xx, Hx) {
      return Ox => new ux(Ox, xx, Hx)
    }

    function Gx(xx) {
      return 100 * (xx.boost || 0) + (xx.apply ? 10 : 0) + (xx.info ? 5 : 0) + (xx.type ? 1 : 0)
    }
    class bx {
      constructor(xx, Hx, Ox, rx, Kx, hx) {
        this.options = xx, this.attrs = Hx, this.tooltip = Ox, this.timestamp = rx, this.selected = Kx, this.disabled = hx
      }
      setSelected(xx, Hx) {
        return xx == this.selected || xx >= this.options.length ? this : new bx(this.options, sx(Hx, xx), this.tooltip, this.timestamp, xx, this.disabled)
      }
      static build(xx, Hx, Ox, rx, Kx, hx) {
        if (rx && !hx && xx.some((xx => xx.isPending))) return rx.setDisabled();
        let cx = function(xx, Hx) {
          let Ox = [],
            rx = null,
            Kx = null,
            hx = xx => {
              Ox.push(xx);
              let {
                section: Hx
              } = xx.completion;
              if (Hx) {
                rx || (rx = []);
                let xx = "string" == typeof Hx ? Hx : Hx.name;
                rx.some((Hx => Hx.name == xx)) || rx.push("string" == typeof Hx ? {
                  name: xx
                } : Hx)
              }
            },
            cx = Hx.facet(Px);
          for (let ox of xx)
            if (ox.hasResult()) {
              let xx = ox.result.getMatch;
              if (!1 === ox.result.filter)
                for (let Hx of ox.result.options) hx(new Dx(Hx, ox.source, xx ? xx(Hx) : [], 1e9 - Ox.length));
              else {
                let Ox, rx = Hx.sliceDoc(ox.from, ox.to),
                  Jx = cx.filterStrict ? new ax(rx) : new Tx(rx);
                for (let Hx of ox.result.options)
                  if (Ox = Jx.match(Hx.label)) {
                    let rx = Hx.displayLabel ? xx ? xx(Hx, Ox.matched) : [] : Ox.matched,
                      cx = Ox.score + (Hx.boost || 0);
                    if (hx(new Dx(Hx, ox.source, rx, cx)), "object" == typeof Hx.section && "dynamic" === Hx.section.rank) {
                      let {
                        name: xx
                      } = Hx.section;
                      Kx || (Kx = Object.create(null)), Kx[xx] = Math.max(cx, Kx[xx] || -1e9)
                    }
                  }
              }
            } if (rx) {
            let xx = Object.create(null),
              Hx = 0,
              hx = (xx, Hx) => ("dynamic" === xx.rank && "dynamic" === Hx.rank ? Kx[Hx.name] - Kx[xx.name] : 0) || ("number" == typeof xx.rank ? xx.rank : 1e9) - ("number" == typeof Hx.rank ? Hx.rank : 1e9) || (xx.name < Hx.name ? -1 : 1);
            for (let Ox of rx.sort(hx)) Hx -= 1e5, xx[Ox.name] = Hx;
            for (let rx of Ox) {
              let {
                section: Hx
              } = rx.completion;
              Hx && (rx.score += xx["string" == typeof Hx ? Hx : Hx.name])
            }
          }
          let Jx = [],
            tx = null,
            Sx = cx.compareCompletions;
          for (let Dx of Ox.sort(((xx, Hx) => Hx.score - xx.score || Sx(xx.completion, Hx.completion)))) {
            let xx = Dx.completion;
            !tx || tx.label != xx.label || tx.detail != xx.detail || null != tx.type && null != xx.type && tx.type != xx.type || tx.apply != xx.apply || tx.boost != xx.boost ? Jx.push(Dx) : Gx(Dx.completion) > Gx(tx) && (Jx[Jx.length - 1] = Dx), tx = Dx.completion
          }
          return Jx
        }(xx, Hx);
        if (!cx.length) return rx && xx.some((xx => xx.isPending)) ? rx.setDisabled() : null;
        let Jx = Hx.facet(Px).selectOnOpen ? 0 : -1;
        if (rx && rx.selected != Jx && -1 != rx.selected) {
          let xx = rx.options[rx.selected].completion;
          for (let Hx = 0; Hx < cx.length; Hx++)
            if (cx[Hx].completion == xx) {
              Jx = Hx;
              break
            }
        }
        return new bx(cx, sx(Ox, Jx), {
          pos: xx.reduce(((xx, Hx) => Hx.hasResult() ? Math.min(xx, Hx.from) : xx), 1e8),
          create: qx,
          above: Kx.aboveCursor
        }, rx ? rx.timestamp : Date.now(), Jx, !1)
      }
      map(xx) {
        return new bx(this.options, this.attrs, {
          ...this.tooltip,
          pos: xx.mapPos(this.tooltip.pos)
        }, this.timestamp, this.selected, this.disabled)
      }
      setDisabled() {
        return new bx(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
      }
    }
    class Mx {
      constructor(xx, Hx, Ox) {
        this.active = xx, this.id = Hx, this.open = Ox
      }
      static start() {
        return new Mx(nx, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
      }
      update(xx) {
        let {
          state: Hx
        } = xx, Ox = Hx.facet(Px), rx = (Ox.override || Hx.languageDataAt("autocomplete", ox(Hx)).map(Nx)).map((Hx => (this.active.find((xx => xx.source == Hx)) || new ex(Hx, this.active.some((xx => 0 != xx.state)) ? 1 : 0)).update(xx, Ox)));
        rx.length == this.active.length && rx.every(((xx, Hx) => xx == this.active[Hx])) && (rx = this.active);
        let Kx = this.open,
          hx = xx.effects.some((xx => xx.is(Ex)));
        Kx && xx.docChanged && (Kx = Kx.map(xx.changes)), xx.selection || rx.some((Hx => Hx.hasResult() && xx.changes.touchesRange(Hx.from, Hx.to))) || ! function(xx, Hx) {
          if (xx == Hx) return !0;
          for (let Ox = 0, rx = 0;;) {
            for (; Ox < xx.length && !xx[Ox].hasResult();) Ox++;
            for (; rx < Hx.length && !Hx[rx].hasResult();) rx++;
            let Kx = Ox == xx.length,
              hx = rx == Hx.length;
            if (Kx || hx) return Kx == hx;
            if (xx[Ox++].result != Hx[rx++].result) return !1
          }
        }(rx, this.active) || hx ? Kx = bx.build(rx, Hx, this.id, Kx, Ox, hx) : Kx && Kx.disabled && !rx.some((xx => xx.isPending)) && (Kx = null), !Kx && rx.every((xx => !xx.isPending)) && rx.some((xx => xx.hasResult())) && (rx = rx.map((xx => xx.hasResult() ? new ex(xx.source, 0) : xx)));
        for (let cx of xx.effects) cx.is(Yx) && (Kx = Kx && Kx.setSelected(cx.value, this.id));
        return rx == this.active && Kx == this.open ? this : new Mx(rx, this.id, Kx)
      }
      get tooltip() {
        return this.open ? this.open.tooltip : null
      }
      get attrs() {
        return this.open ? this.open.attrs : this.active.length ? Qx : mx
      }
    }
    const Qx = {
        "aria-autocomplete": "list"
      },
      mx = {};

    function sx(xx, Hx) {
      let Ox = {
        "aria-autocomplete": "list",
        "aria-haspopup": "listbox",
        "aria-controls": xx
      };
      return Hx > -1 && (Ox["aria-activedescendant"] = xx + "-" + Hx), Ox
    }
    const nx = [];

    function lx(xx, Hx) {
      if (xx.isUserEvent("input.complete")) {
        let Ox = xx.annotation(Xx);
        if (Ox && Hx.activateOnCompletion(Ox)) return 12
      }
      let Ox = xx.isUserEvent("input.type");
      return Ox && Hx.activateOnTyping ? 5 : Ox ? 1 : xx.isUserEvent("delete.backward") ? 2 : xx.selection ? 8 : xx.docChanged ? 16 : 0
    }
    class ex {
      constructor(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.source = xx, this.state = Hx, this.explicit = Ox
      }
      hasResult() {
        return !1
      }
      get isPending() {
        return 1 == this.state
      }
      update(xx, Hx) {
        let Ox = lx(xx, Hx),
          rx = this;
        (8 & Ox || 16 & Ox && this.touches(xx)) && (rx = new ex(rx.source, 0)), 4 & Ox && 0 == rx.state && (rx = new ex(this.source, 1)), rx = rx.updateFor(xx, Ox);
        for (let Kx of xx.effects)
          if (Kx.is(Ax)) rx = new ex(rx.source, 1, Kx.value);
          else if (Kx.is(fx)) rx = new ex(rx.source, 0);
        else if (Kx.is(Ex))
          for (let xx of Kx.value) xx.source == rx.source && (rx = xx);
        return rx
      }
      updateFor(xx, Hx) {
        return this.map(xx.changes)
      }
      map(xx) {
        return this
      }
      touches(xx) {
        return xx.changes.touchesRange(ox(xx.state))
      }
    }
    class px extends ex {
      constructor(xx, Hx, Ox, rx, Kx, hx) {
        super(xx, 3, Hx), this.limit = Ox, this.result = rx, this.from = Kx, this.to = hx
      }
      hasResult() {
        return !0
      }
      updateFor(xx, Hx) {
        var Ox;
        if (!(3 & Hx)) return this.map(xx.changes);
        let rx = this.result;
        rx.map && !xx.changes.empty && (rx = rx.map(rx, xx.changes));
        let Kx = xx.changes.mapPos(this.from),
          hx = xx.changes.mapPos(this.to, 1),
          Jx = ox(xx.state);
        if (Jx > hx || !rx || 2 & Hx && (ox(xx.startState) == this.from || Jx < this.limit)) return new ex(this.source, 4 & Hx ? 1 : 0);
        let tx = xx.changes.mapPos(this.limit);
        return function(xx, Hx, Ox, rx) {
          if (!xx) return !1;
          let Kx = Hx.sliceDoc(Ox, rx);
          return "function" == typeof xx ? xx(Kx, Ox, rx, Hx) : ix(xx, !0).test(Kx)
        }(rx.validFor, xx.state, Kx, hx) ? new px(this.source, this.explicit, tx, rx, Kx, hx) : rx.update && (rx = rx.update(rx, Kx, hx, new cx(xx.state, Jx, !1))) ? new px(this.source, this.explicit, tx, rx, rx.from, null !== (Ox = rx.to) && void 0 !== Ox ? Ox : ox(xx.state)) : new ex(this.source, 1, this.explicit)
      }
      map(xx) {
        if (xx.empty) return this;
        return (this.result.map ? this.result.map(this.result, xx) : this.result) ? new px(this.source, this.explicit, xx.mapPos(this.limit), this.result, xx.mapPos(this.from), xx.mapPos(this.to, 1)) : new ex(this.source, 0)
      }
      touches(xx) {
        return xx.changes.touchesRange(this.from, this.to)
      }
    }
    const Ex = rx.y.define({
        map: (xx, Hx) => xx.map((xx => xx.map(Hx)))
      }),
      Rx = rx.z.define({
        create: () => Mx.start(),
        update: (xx, Hx) => xx.update(Hx),
        provide: xx => [Kx.ob.from(xx, (xx => xx.tooltip)), Kx.j.contentAttributes.from(xx, (xx => xx.attrs))]
      });

    function Ux(xx, Hx) {
      const Ox = Hx.completion.apply || Hx.completion.label;
      let rx = xx.state.field(Rx).active.find((xx => xx.source == Hx.source));
      return rx instanceof px && ("string" == typeof Ox ? xx.dispatch({
        ...Ix(xx.state, Ox, rx.from, rx.to),
        annotations: Xx.of(Hx.completion)
      }) : Ox(xx, Hx.completion, rx.from, rx.to), !0)
    }
    const qx = dx(Rx, Ux);

    function Lx(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
      return Ox => {
        let rx = Ox.state.field(Rx, !1);
        if (!rx || !rx.open || rx.open.disabled || Date.now() - rx.open.timestamp < Ox.state.facet(Px).interactionDelay) return !1;
        let hx, cx = 1;
        "page" == Hx && (hx = (0, Kx.G)(Ox, rx.open.tooltip)) && (cx = Math.max(2, Math.floor(hx.dom.offsetHeight / hx.dom.querySelector("li").offsetHeight) - 1));
        let {
          length: Jx
        } = rx.open.options, tx = rx.open.selected > -1 ? rx.open.selected + cx * (xx ? 1 : -1) : xx ? 0 : Jx - 1;
        return tx < 0 ? tx = "page" == Hx ? 0 : Jx - 1 : tx >= Jx && (tx = "page" == Hx ? Jx - 1 : 0), Ox.dispatch({
          effects: Yx.of(tx)
        }), !0
      }
    }
    const Vx = xx => !!xx.state.field(Rx, !1) && (xx.dispatch({
      effects: Ax.of(!0)
    }), !0);
    class wx {
      constructor(xx, Hx) {
        this.active = xx, this.context = Hx, this.time = Date.now(), this.updates = [], this.done = void 0
      }
    }
    const Bx = Kx.q.fromClass(class {
        constructor(xx) {
          this.view = xx, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
          for (let Hx of xx.state.field(Rx).active) Hx.isPending && this.startQuery(Hx)
        }
        update(xx) {
          let Hx = xx.state.field(Rx),
            Ox = xx.state.facet(Px);
          if (!xx.selectionSet && !xx.docChanged && xx.startState.field(Rx) == Hx) return;
          let rx = xx.transactions.some((xx => {
            let Hx = lx(xx, Ox);
            return 8 & Hx || (xx.selection || xx.docChanged) && !(3 & Hx)
          }));
          for (let Jx = 0; Jx < this.running.length; Jx++) {
            let Hx = this.running[Jx];
            if (rx || Hx.context.abortOnDocChange && xx.docChanged || Hx.updates.length + xx.transactions.length > 50 && Date.now() - Hx.time > 1e3) {
              for (let xx of Hx.context.abortListeners) try {
                xx()
              } catch (cx) {
                (0, Kx.bb)(this.view.state, cx)
              }
              Hx.context.abortListeners = null, this.running.splice(Jx--, 1)
            } else Hx.updates.push(...xx.transactions)
          }
          this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), xx.transactions.some((xx => xx.effects.some((xx => xx.is(Ax))))) && (this.pendingStart = !0);
          let hx = this.pendingStart ? 50 : Ox.activateOnTypingDelay;
          if (this.debounceUpdate = Hx.active.some((xx => xx.isPending && !this.running.some((Hx => Hx.active.source == xx.source)))) ? setTimeout((() => this.startUpdate()), hx) : -1, 0 != this.composing)
            for (let Kx of xx.transactions) Kx.isUserEvent("input.type") ? this.composing = 2 : 2 == this.composing && Kx.selection && (this.composing = 3)
        }
        startUpdate() {
          this.debounceUpdate = -1, this.pendingStart = !1;
          let {
            state: xx
          } = this.view, Hx = xx.field(Rx);
          for (let Ox of Hx.active) Ox.isPending && !this.running.some((xx => xx.active.source == Ox.source)) && this.startQuery(Ox);
          this.running.length && Hx.open && Hx.open.disabled && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(Px).updateSyncTime))
        }
        startQuery(xx) {
          let {
            state: Hx
          } = this.view, Ox = ox(Hx), rx = new cx(Hx, Ox, xx.explicit, this.view), hx = new wx(xx, rx);
          this.running.push(hx), Promise.resolve(xx.source(rx)).then((xx => {
            hx.context.aborted || (hx.done = xx || null, this.scheduleAccept())
          }), (xx => {
            this.view.dispatch({
              effects: fx.of(null)
            }), (0, Kx.bb)(this.view.state, xx)
          }))
        }
        scheduleAccept() {
          this.running.every((xx => void 0 !== xx.done)) ? this.accept() : this.debounceAccept < 0 && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(Px).updateSyncTime))
        }
        accept() {
          var xx;
          this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
          let Hx = [],
            Ox = this.view.state.facet(Px),
            rx = this.view.state.field(Rx);
          for (let Kx = 0; Kx < this.running.length; Kx++) {
            let hx = this.running[Kx];
            if (void 0 === hx.done) continue;
            if (this.running.splice(Kx--, 1), hx.done) {
              let rx = ox(hx.updates.length ? hx.updates[0].startState : this.view.state),
                Kx = Math.min(rx, hx.done.from + (hx.active.explicit ? 0 : 1)),
                cx = new px(hx.active.source, hx.active.explicit, Kx, hx.done, hx.done.from, null !== (xx = hx.done.to) && void 0 !== xx ? xx : rx);
              for (let xx of hx.updates) cx = cx.update(xx, Ox);
              if (cx.hasResult()) {
                Hx.push(cx);
                continue
              }
            }
            let cx = rx.active.find((xx => xx.source == hx.active.source));
            if (cx && cx.isPending)
              if (null == hx.done) {
                let xx = new ex(hx.active.source, 0);
                for (let Hx of hx.updates) xx = xx.update(Hx, Ox);
                xx.isPending || Hx.push(xx)
              } else this.startQuery(cx)
          }(Hx.length || rx.open && rx.open.disabled) && this.view.dispatch({
            effects: Ex.of(Hx)
          })
        }
      }, {
        eventHandlers: {
          blur(xx) {
            let Hx = this.view.state.field(Rx, !1);
            if (Hx && Hx.tooltip && this.view.state.facet(Px).closeOnBlur) {
              let Ox = Hx.open && (0, Kx.G)(this.view, Hx.open.tooltip);
              Ox && Ox.dom.contains(xx.relatedTarget) || setTimeout((() => this.view.dispatch({
                effects: fx.of(null)
              })), 10)
            }
          },
          compositionstart() {
            this.composing = 1
          },
          compositionend() {
            3 == this.composing && setTimeout((() => this.view.dispatch({
              effects: Ax.of(!1)
            })), 20), this.composing = 0
          }
        }
      }),
      Zx = "object" == typeof navigator && /Win/.test(navigator.platform),
      gx = rx.q.highest(Kx.j.domEventHandlers({
        keydown(xx, Hx) {
          let Ox = Hx.state.field(Rx, !1);
          if (!Ox || !Ox.open || Ox.open.disabled || Ox.open.selected < 0 || xx.key.length > 1 || xx.ctrlKey && (!Zx || !xx.altKey) || xx.metaKey) return !1;
          let rx = Ox.open.options[Ox.open.selected],
            Kx = Ox.active.find((xx => xx.source == rx.source)),
            hx = rx.completion.commitCharacters || Kx.result.commitCharacters;
          return hx && hx.indexOf(xx.key) > -1 && Ux(Hx, rx), !1
        }
      })),
      Cx = Kx.j.baseTheme({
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
    class kx {
      constructor(xx, Hx, Ox, rx) {
        this.field = xx, this.line = Hx, this.from = Ox, this.to = rx
      }
    }
    class yx {
      constructor(xx, Hx, Ox) {
        this.field = xx, this.from = Hx, this.to = Ox
      }
      map(xx) {
        let Hx = xx.mapPos(this.from, -1, rx.n.TrackDel),
          Ox = xx.mapPos(this.to, 1, rx.n.TrackDel);
        return null == Hx || null == Ox ? null : new yx(this.field, Hx, Ox)
      }
    }
    class vx {
      constructor(xx, Hx) {
        this.lines = xx, this.fieldPositions = Hx
      }
      instantiate(xx, Hx) {
        let Ox = [],
          rx = [Hx],
          Kx = xx.doc.lineAt(Hx),
          cx = /^\s*/.exec(Kx.text)[0];
        for (let tx of this.lines) {
          if (Ox.length) {
            let Ox = cx,
              Kx = /^\t*/.exec(tx)[0].length;
            for (let Hx = 0; Hx < Kx; Hx++) Ox += xx.facet(hx.cb);
            rx.push(Hx + Ox.length - Kx), tx = Ox + tx.slice(Kx)
          }
          Ox.push(tx), Hx += tx.length + 1
        }
        let Jx = this.fieldPositions.map((xx => new yx(xx.field, rx[xx.line] + xx.from, rx[xx.line] + xx.to)));
        return {
          text: Ox,
          bN: Jx
        }
      }
      static parse(xx) {
        let Hx, Ox = [],
          rx = [],
          Kx = [];
        for (let hx of xx.split(/\r\n?|\n/)) {
          for (; Hx = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(hx);) {
            let xx = Hx[1] ? +Hx[1] : null,
              cx = Hx[2] || Hx[3] || "",
              Jx = -1,
              tx = cx.replace(/\\[{}]/g, (xx => xx[1]));
            for (let Hx = 0; Hx < Ox.length; Hx++)(null != xx ? Ox[Hx].seq == xx : tx && Ox[Hx].name == tx) && (Jx = Hx);
            if (Jx < 0) {
              let Hx = 0;
              for (; Hx < Ox.length && (null == xx || null != Ox[Hx].seq && Ox[Hx].seq < xx);) Hx++;
              Ox.splice(Hx, 0, {
                seq: xx,
                name: tx
              }), Jx = Hx;
              for (let xx of Kx) xx.field >= Jx && xx.field++
            }
            for (let Ox of Kx)
              if (Ox.line == rx.length && Ox.from > Hx.index) {
                let xx = Hx[2] ? 3 + (Hx[1] || "").length : 2;
                Ox.from -= xx, Ox.to -= xx
              } Kx.push(new kx(Jx, rx.length, Hx.index, Hx.index + tx.length)), hx = hx.slice(0, Hx.index) + cx + hx.slice(Hx.index + Hx[0].length)
          }
          hx = hx.replace(/\\([{}])/g, ((xx, Hx, Ox) => {
            for (let hx of Kx) hx.line == rx.length && hx.from > Ox && (hx.from--, hx.to--);
            return Hx
          })), rx.push(hx)
        }
        return new vx(rx, Kx)
      }
    }
    let xH = Kx.d.widget({
        widget: new class extends Kx.t {
          toDOM() {
            let xx = document.createElement("span");
            return xx.className = "cm-snippetFieldPosition", xx
          }
          ignoreEvent() {
            return !1
          }
        }
      }),
      HH = Kx.d.mark({
        class: "cm-snippetField"
      });
    class OH {
      constructor(xx, Hx) {
        this.bN = xx, this.active = Hx, this.deco = Kx.d.set(xx.map((xx => (xx.from == xx.to ? xH : HH).range(xx.from, xx.to))), !0)
      }
      map(xx) {
        let Hx = [];
        for (let Ox of this.bN) {
          let rx = Ox.map(xx);
          if (!rx) return null;
          Hx.push(rx)
        }
        return new OH(Hx, this.active)
      }
      selectionInsideField(xx) {
        return xx.bN.every((xx => this.bN.some((Hx => Hx.field == this.active && Hx.from <= xx.from && Hx.to >= xx.to))))
      }
    }
    const rH = rx.y.define({
        map: (xx, Hx) => xx && xx.map(Hx)
      }),
      KH = rx.y.define(),
      hH = rx.z.define({
        create: () => null,
        update(xx, Hx) {
          for (let Ox of Hx.effects) {
            if (Ox.is(rH)) return Ox.value;
            if (Ox.is(KH) && xx) return new OH(xx.bN, Ox.value)
          }
          return xx && Hx.docChanged && (xx = xx.map(Hx.changes)), xx && Hx.selection && !xx.selectionInsideField(Hx.selection) && (xx = null), xx
        },
        provide: xx => Kx.j.tO.from(xx, (xx => xx ? xx.deco : Kx.d.none))
      });

    function cH(xx, Hx) {
      return rx.h.create(xx.filter((xx => xx.field == Hx)).map((xx => rx.h.range(xx.from, xx.to))))
    }

    function JH(xx) {
      let Hx = vx.parse(xx);
      return (xx, Ox, Kx, hx) => {
        let {
          text: cx,
          bN: Jx
        } = Hx.instantiate(xx.state, Kx), {
          main: tx
        } = xx.state.selection, Sx = {
          changes: {
            from: Kx,
            to: hx == tx.from ? tx.to : hx,
            insert: rx.A.of(cx)
          },
          scrollIntoView: !0,
          annotations: Ox ? [Xx.of(Ox), rx.D.userEvent.of("input.complete")] : void 0
        };
        if (Jx.length && (Sx.selection = cH(Jx, 0)), Jx.some((xx => xx.field > 0))) {
          let Hx = new OH(Jx, 0),
            Ox = Sx.effects = [rH.of(Hx)];
          void 0 === xx.state.field(hH, !1) && Ox.push(rx.y.appendConfig.of([hH, oH, XH, Cx]))
        }
        xx.dispatch(xx.state.update(Sx))
      }
    }

    function tH(xx) {
      return Hx => {
        let {
          state: Ox,
          dispatch: rx
        } = Hx, Kx = Ox.field(hH, !1);
        if (!Kx || xx < 0 && 0 == Kx.active) return !1;
        let hx = Kx.active + xx,
          cx = xx > 0 && !Kx.bN.some((Hx => Hx.field == hx + xx));
        return rx(Ox.update({
          selection: cH(Kx.bN, hx),
          effects: rH.of(cx ? null : new OH(Kx.bN, hx)),
          scrollIntoView: !0
        })), !0
      }
    }
    const SH = [{
        key: "Tab",
        run: tH(1),
        shift: tH(-1)
      }, {
        key: "Escape",
        run: xx => {
          let {
            state: Hx,
            dispatch: Ox
          } = xx;
          return !!Hx.field(hH, !1) && (Ox(Hx.update({
            effects: rH.of(null)
          })), !0)
        }
      }],
      DH = rx.l.define({
        combine: xx => xx.length ? xx[0] : SH
      }),
      oH = rx.q.highest(Kx.Y.compute([DH], (xx => xx.facet(DH))));

    function iH(xx, Hx) {
      return {
        ...Hx,
        apply: JH(xx)
      }
    }
    const XH = Kx.j.domEventHandlers({
      mousedown(xx, Hx) {
        let Ox, rx = Hx.state.field(hH, !1);
        if (!rx || null == (Ox = Hx.posAtCoords({
            x: xx.clientX,
            y: xx.clientY
          }))) return !1;
        let Kx = rx.bN.find((xx => xx.from <= Ox && xx.to >= Ox));
        return !(!Kx || Kx.field == rx.active) && (Hx.dispatch({
          selection: cH(rx.bN, Kx.field),
          effects: rH.of(rx.bN.some((xx => xx.field > Kx.field)) ? new OH(rx.bN, Kx.field) : null),
          scrollIntoView: !0
        }), !0)
      }
    });
    const IH = {
        brackets: ["(", "[", "{", "'", '"'],
        before: ")]}:;>",
        stringPrefixes: []
      },
      jH = rx.y.define({
        map(xx, Hx) {
          let Ox = Hx.mapPos(xx, -1, rx.n.TrackAfter);
          return null == Ox ? void 0 : Ox
        }
      }),
      NH = new class extends rx.v {};
    NH.startSide = 1, NH.endSide = -1;
    const AH = rx.z.define({
      create: () => rx.t.empty,
      update(xx, Hx) {
        if (xx = xx.map(Hx.changes), Hx.selection) {
          let Ox = Hx.state.doc.lineAt(Hx.selection.main.head);
          xx = xx.update({
            filter: xx => xx >= Ox.from && xx <= Ox.to
          })
        }
        for (let Ox of Hx.effects) Ox.is(jH) && (xx = xx.update({
          add: [NH.range(Ox.value, Ox.value + 1)]
        }));
        return xx
      }
    });

    function fH() {
      return [WH, AH]
    }
    const TH = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";

    function aH(xx) {
      for (let Hx = 0; Hx < 16; Hx += 2)
        if (TH.charCodeAt(Hx) == xx) return TH.charAt(Hx + 1);
      return (0, rx.S)(xx < 128 ? xx : xx + 1)
    }

    function PH(xx, Hx) {
      return xx.languageDataAt("closeBrackets", Hx)[0] || IH
    }
    const zH = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      WH = Kx.j.inputHandler.of(((xx, Hx, Ox, Kx) => {
        if ((zH ? xx.composing : xx.compositionStarted) || xx.state.readOnly) return !1;
        let hx = xx.state.selection.main;
        if (Kx.length > 2 || 2 == Kx.length && 1 == (0, rx.H)((0, rx.E)(Kx, 0)) || Hx != hx.from || Ox != hx.to) return !1;
        let cx = function(xx, Hx) {
          let Ox = PH(xx, xx.selection.main.head),
            Kx = Ox.brackets || IH.brackets;
          for (let hx of Kx) {
            let cx = aH((0, rx.E)(hx, 0));
            if (Hx == hx) return cx == hx ? bH(xx, hx, Kx.indexOf(hx + hx + hx) > -1, Ox) : dH(xx, hx, cx, Ox.before || IH.before);
            if (Hx == cx && FH(xx, xx.selection.main.from)) return GH(xx, hx, cx)
          }
          return null
        }(xx.state, Kx);
        return !!cx && (xx.dispatch(cx), !0)
      })),
      YH = [{
        key: "Backspace",
        run: xx => {
          let {
            state: Hx,
            dispatch: Ox
          } = xx;
          if (Hx.readOnly) return !1;
          let Kx = PH(Hx, Hx.selection.main.head).brackets || IH.brackets,
            hx = null,
            cx = Hx.changeByRange((xx => {
              if (xx.empty) {
                let Ox = function(xx, Hx) {
                  let Ox = xx.sliceString(Hx - 2, Hx);
                  return (0, rx.H)((0, rx.E)(Ox, 0)) == Ox.length ? Ox : Ox.slice(1)
                }(Hx.doc, xx.head);
                for (let hx of Kx)
                  if (hx == Ox && uH(Hx.doc, xx.head) == aH((0, rx.E)(hx, 0))) return {
                    changes: {
                      from: xx.head - hx.length,
                      to: xx.head + hx.length
                    },
                    range: rx.h.cursor(xx.head - hx.length)
                  }
              }
              return {
                range: hx = xx
              }
            }));
          return hx || Ox(Hx.update(cx, {
            scrollIntoView: !0,
            userEvent: "delete.backward"
          })), !hx
        }
      }];

    function FH(xx, Hx) {
      let Ox = !1;
      return xx.field(AH).between(0, xx.doc.length, (xx => {
        xx == Hx && (Ox = !0)
      })), Ox
    }

    function uH(xx, Hx) {
      let Ox = xx.sliceString(Hx, Hx + 2);
      return Ox.slice(0, (0, rx.H)((0, rx.E)(Ox, 0)))
    }

    function dH(xx, Hx, Ox, Kx) {
      let hx = null,
        cx = xx.changeByRange((cx => {
          if (!cx.empty) return {
            changes: [{
              insert: Hx,
              from: cx.from
            }, {
              insert: Ox,
              from: cx.to
            }],
            effects: jH.of(cx.to + Hx.length),
            range: rx.h.range(cx.anchor + Hx.length, cx.head + Hx.length)
          };
          let Jx = uH(xx.doc, cx.head);
          return !Jx || /\s/.test(Jx) || Kx.indexOf(Jx) > -1 ? {
            changes: {
              insert: Hx + Ox,
              from: cx.head
            },
            effects: jH.of(cx.head + Hx.length),
            range: rx.h.cursor(cx.head + Hx.length)
          } : {
            range: hx = cx
          }
        }));
      return hx ? null : xx.update(cx, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function GH(xx, Hx, Ox) {
      let Kx = null,
        hx = xx.changeByRange((Hx => Hx.empty && uH(xx.doc, Hx.head) == Ox ? {
          changes: {
            from: Hx.head,
            to: Hx.head + Ox.length,
            insert: Ox
          },
          range: rx.h.cursor(Hx.head + Ox.length)
        } : Kx = {
          range: Hx
        }));
      return Kx ? null : xx.update(hx, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function bH(xx, Hx, Ox, Kx) {
      let cx = Kx.stringPrefixes || IH.stringPrefixes,
        Jx = null,
        tx = xx.changeByRange((Kx => {
          if (!Kx.empty) return {
            changes: [{
              insert: Hx,
              from: Kx.from
            }, {
              insert: Hx,
              from: Kx.to
            }],
            effects: jH.of(Kx.to + Hx.length),
            range: rx.h.range(Kx.anchor + Hx.length, Kx.head + Hx.length)
          };
          let tx, Sx = Kx.head,
            Dx = uH(xx.doc, Sx);
          if (Dx == Hx) {
            if (MH(xx, Sx)) return {
              changes: {
                insert: Hx + Hx,
                from: Sx
              },
              effects: jH.of(Sx + Hx.length),
              range: rx.h.cursor(Sx + Hx.length)
            };
            if (FH(xx, Sx)) {
              let Kx = Ox && xx.sliceDoc(Sx, Sx + 3 * Hx.length) == Hx + Hx + Hx ? Hx + Hx + Hx : Hx;
              return {
                changes: {
                  from: Sx,
                  to: Sx + Kx.length,
                  insert: Kx
                },
                range: rx.h.cursor(Sx + Kx.length)
              }
            }
          } else {
            if (Ox && xx.sliceDoc(Sx - 2 * Hx.length, Sx) == Hx + Hx && (tx = QH(xx, Sx - 2 * Hx.length, cx)) > -1 && MH(xx, tx)) return {
              changes: {
                insert: Hx + Hx + Hx + Hx,
                from: Sx
              },
              effects: jH.of(Sx + Hx.length),
              range: rx.h.cursor(Sx + Hx.length)
            };
            if (xx.charCategorizer(Sx)(Dx) != rx.g.Word && QH(xx, Sx, cx) > -1 && ! function(xx, Hx, Ox, rx) {
                let Kx = (0, hx.ob)(xx).resolveInner(Hx, -1),
                  cx = rx.reduce(((xx, Hx) => Math.max(xx, Hx.length)), 0);
                for (let hx = 0; hx < 5; hx++) {
                  let hx = xx.sliceDoc(Kx.from, Math.min(Kx.to, Kx.from + Ox.length + cx)),
                    Jx = hx.indexOf(Ox);
                  if (!Jx || Jx > -1 && rx.indexOf(hx.slice(0, Jx)) > -1) {
                    let Hx = Kx.firstChild;
                    for (; Hx && Hx.from == Kx.from && Hx.to - Hx.from > Ox.length + Jx;) {
                      if (xx.sliceDoc(Hx.to - Ox.length, Hx.to) == Ox) return !1;
                      Hx = Hx.firstChild
                    }
                    return !0
                  }
                  let tx = Kx.to == Hx && Kx.parent;
                  if (!tx) break;
                  Kx = tx
                }
                return !1
              }(xx, Sx, Hx, cx)) return {
              changes: {
                insert: Hx + Hx,
                from: Sx
              },
              effects: jH.of(Sx + Hx.length),
              range: rx.h.cursor(Sx + Hx.length)
            }
          }
          return {
            range: Jx = Kx
          }
        }));
      return Jx ? null : xx.update(tx, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function MH(xx, Hx) {
      let Ox = (0, hx.ob)(xx).resolveInner(Hx + 1);
      return Ox.parent && Ox.from == Hx
    }

    function QH(xx, Hx, Ox) {
      let Kx = xx.charCategorizer(Hx);
      if (Kx(xx.sliceDoc(Hx - 1, Hx)) != rx.g.Word) return Hx;
      for (let hx of Ox) {
        let Ox = Hx - hx.length;
        if (xx.sliceDoc(Ox, Hx) == hx && Kx(xx.sliceDoc(Ox - 1, Ox)) != rx.g.Word) return Ox
      }
      return -1
    }

    function mH() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [gx, Rx, Px.of(xx), Bx, nH, Cx]
    }
    const sH = [{
        key: "Ctrl-Space",
        run: Vx
      }, {
        mac: "Alt-`",
        run: Vx
      }, {
        mac: "Alt-i",
        run: Vx
      }, {
        key: "Escape",
        run: xx => {
          let Hx = xx.state.field(Rx, !1);
          return !(!Hx || !Hx.active.some((xx => 0 != xx.state))) && (xx.dispatch({
            effects: fx.of(null)
          }), !0)
        }
      }, {
        key: "ArrowDown",
        run: Lx(!0)
      }, {
        key: "ArrowUp",
        run: Lx(!1)
      }, {
        key: "PageDown",
        run: Lx(!0, "page")
      }, {
        key: "PageUp",
        run: Lx(!1, "page")
      }, {
        key: "Enter",
        run: xx => {
          let Hx = xx.state.field(Rx, !1);
          return !(xx.state.readOnly || !Hx || !Hx.open || Hx.open.selected < 0 || Hx.open.disabled || Date.now() - Hx.open.timestamp < xx.state.facet(Px).interactionDelay) && Ux(xx, Hx.open.options[Hx.open.selected])
        }
      }],
      nH = rx.q.highest(Kx.Y.computeN([Px], (xx => xx.facet(Px).defaultKeymap ? [sH] : [])))
  },
  54844: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Sx,
      e: () => ix,
      i: () => Dx,
      k: () => ox
    });
    var rx = Ox(54696);
    class Kx {
      constructor(xx, Hx, Ox, rx) {
        this.origin = xx, this.changes = Hx, this.effects = Ox, this.clientID = rx
      }
    }
    class hx {
      constructor(xx, Hx) {
        this.version = xx, this.unconfirmed = Hx
      }
    }
    const cx = rx.l.define({
        combine(xx) {
          let Hx = (0, rx.I)(xx, {
            startVersion: 0,
            clientID: null,
            sharedEffects: () => []
          }, {
            generatedID: xx => xx
          });
          return null == Hx.clientID && (Hx.clientID = xx.length && xx[0].generatedID || ""), Hx
        }
      }),
      Jx = rx.b.define(),
      tx = rx.z.define({
        create: xx => new hx(xx.facet(cx).startVersion, []),
        update(xx, Hx) {
          let Ox = Hx.annotation(Jx);
          if (Ox) return Ox;
          let {
            sharedEffects: rx,
            clientID: tx
          } = Hx.startState.facet(cx), Sx = rx(Hx);
          return Sx.length || !Hx.changes.empty ? new hx(xx.version, xx.unconfirmed.concat(new Kx(Hx, Hx.changes, Sx, tx))) : xx
        }
      });

    function Sx() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [tx, cx.of(Object.assign({
        generatedID: Math.floor(1e9 * Math.random()).toString(36)
      }, xx))]
    }

    function Dx(xx, Hx) {
      let {
        version: Ox,
        unconfirmed: Sx
      } = xx.field(tx), {
        clientID: Dx
      } = xx.facet(cx);
      Ox += Hx.length;
      let ox = [],
        ix = null,
        Xx = 0;
      for (let Kx of Hx) {
        let xx = Xx < Sx.length ? Sx[Xx] : null;
        xx && xx.clientID == Kx.clientID ? (ix && (ix = ix.map(xx.changes, !0)), ox = rx.y.mapEffects(ox, Kx.changes), Xx++) : (ox = rx.y.mapEffects(ox, Kx.changes), Kx.effects && (ox = ox.concat(Kx.effects)), ix = ix ? ix.compose(Kx.changes) : Kx.changes)
      }
      if (Xx && (Sx = Sx.slice(Xx)), Sx.length && (ix && (Sx = Sx.map((xx => {
          let Hx = xx.changes.map(ix);
          return ix = ix.map(xx.changes, !0), new Kx(xx.origin, Hx, rx.y.mapEffects(xx.effects, ix), Dx)
        }))), ox.length)) {
        let xx = Sx.reduce(((xx, Hx) => xx.compose(Hx.changes)), rx.ChangeSet.empty(Sx[0].changes.length));
        ox = rx.y.mapEffects(ox, xx)
      }
      return ix ? xx.update({
        changes: ix,
        effects: ox,
        annotations: [rx.D.addToHistory.of(!1), rx.D.remote.of(!0), Jx.of(new hx(Ox, Sx))],
        filter: !1
      }) : xx.update({
        annotations: [Jx.of(new hx(Ox, Sx))]
      })
    }

    function ox(xx) {
      return xx.field(tx).unconfirmed
    }

    function ix(xx) {
      return xx.field(tx).version
    }
  },
  54738: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => jH
    });
    var rx = Ox(54722);
    class Kx {
      constructor(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx) {
        let Sx = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          Dx = arguments.length > 10 ? arguments[10] : void 0;
        this.p = xx, this.stack = Hx, this.state = Ox, this.reducePos = rx, this.pos = Kx, this.score = hx, this.buffer = cx, this.bufferBase = Jx, this.curContext = tx, this.lookAhead = Sx, this.parent = Dx
      }
      toString() {
        return `[${this.stack.filter(((xx,Hx)=>Hx%3==0)).concat(this.state)}]@${this.pos}${this.score?"!"+this.score:""}`
      }
      static start(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          rx = xx.parser.context;
        return new Kx(xx, [], Hx, Ox, Ox, 0, [], 0, rx ? new hx(rx, rx.start) : null, 0, null)
      }
      get context() {
        return this.curContext ? this.curContext.context : null
      }
      pushState(xx, Hx) {
        this.stack.push(this.state, Hx, this.bufferBase + this.buffer.length), this.state = xx
      }
      reduce(xx) {
        var Hx;
        let Ox = xx >> 19,
          rx = 65535 & xx,
          {
            parser: Kx
          } = this.p,
          hx = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos),
          cx = Kx.dynamicPrecedence(rx);
        if (cx && (this.score += cx), 0 == Ox) return this.pushState(Kx.getGoto(this.state, rx, !0), this.reducePos), rx < Kx.minRepeatTerm && this.storeNode(rx, this.reducePos, this.reducePos, hx ? 8 : 4, !0), void this.reduceContext(rx, this.reducePos);
        let Jx = this.stack.length - 3 * (Ox - 1) - (262144 & xx ? 6 : 0),
          tx = Jx ? this.stack[Jx - 2] : this.p.bN[0].from,
          Sx = this.reducePos - tx;
        Sx >= 2e3 && !(null === (Hx = this.p.parser.nodeSet.types[rx]) || void 0 === Hx ? void 0 : Hx.isAnonymous) && (tx == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = Sx) : this.p.lastBigReductionSize < Sx && (this.p.bigReductionCount = 1, this.p.lastBigReductionStart = tx, this.p.lastBigReductionSize = Sx));
        let Dx = Jx ? this.stack[Jx - 1] : 0,
          ox = this.bufferBase + this.buffer.length - Dx;
        if (rx < Kx.minRepeatTerm || 131072 & xx) {
          let xx = Kx.stateFlag(this.state, 1) ? this.pos : this.reducePos;
          this.storeNode(rx, tx, xx, ox + 4, !0)
        }
        if (262144 & xx) this.state = this.stack[Jx];
        else {
          let xx = this.stack[Jx - 3];
          this.state = Kx.getGoto(xx, rx, !0)
        }
        for (; this.stack.length > Jx;) this.stack.pop();
        this.reduceContext(rx, tx)
      }
      storeNode(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
          Kx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (0 == xx && (!this.stack.length || this.stack[this.stack.length - 1] < this.buffer.length + this.bufferBase)) {
          let xx = this,
            rx = this.buffer.length;
          if (0 == rx && xx.parent && (rx = xx.bufferBase - xx.parent.bufferBase, xx = xx.parent), rx > 0 && 0 == xx.buffer[rx - 4] && xx.buffer[rx - 1] > -1) {
            if (Hx == Ox) return;
            if (xx.buffer[rx - 2] >= Hx) return void(xx.buffer[rx - 2] = Ox)
          }
        }
        if (Kx && this.pos != Ox) {
          let Kx = this.buffer.length;
          if (Kx > 0 && (0 != this.buffer[Kx - 4] || this.buffer[Kx - 1] < 0)) {
            let xx = !1;
            for (let Hx = Kx; Hx > 0 && this.buffer[Hx - 2] > Ox; Hx -= 4)
              if (this.buffer[Hx - 1] >= 0) {
                xx = !0;
                break
              } if (xx)
              for (; Kx > 0 && this.buffer[Kx - 2] > Ox;) this.buffer[Kx] = this.buffer[Kx - 4], this.buffer[Kx + 1] = this.buffer[Kx - 3], this.buffer[Kx + 2] = this.buffer[Kx - 2], this.buffer[Kx + 3] = this.buffer[Kx - 1], Kx -= 4, rx > 4 && (rx -= 4)
          }
          this.buffer[Kx] = xx, this.buffer[Kx + 1] = Hx, this.buffer[Kx + 2] = Ox, this.buffer[Kx + 3] = rx
        } else this.buffer.push(xx, Hx, Ox, rx)
      }
      shift(xx, Hx, Ox, rx) {
        if (131072 & xx) this.pushState(65535 & xx, this.pos);
        else if (0 == (262144 & xx)) {
          let Kx = xx,
            {
              parser: hx
            } = this.p;
          this.pos = rx;
          let cx = hx.stateFlag(Kx, 1);
          !cx && (rx > Ox || Hx <= hx.maxNode) && (this.reducePos = rx), this.pushState(Kx, cx ? Ox : Math.min(Ox, this.reducePos)), this.shiftContext(Hx, Ox), Hx <= hx.maxNode && this.buffer.push(Hx, Ox, rx, 4)
        } else this.pos = rx, this.shiftContext(Hx, Ox), Hx <= this.p.parser.maxNode && this.buffer.push(Hx, Ox, rx, 4)
      }
      apply(xx, Hx, Ox, rx) {
        65536 & xx ? this.reduce(xx) : this.shift(xx, Hx, Ox, rx)
      }
      useNode(xx, Hx) {
        let Ox = this.p.reused.length - 1;
        (Ox < 0 || this.p.reused[Ox] != xx) && (this.p.reused.push(xx), Ox++);
        let rx = this.pos;
        this.reducePos = this.pos = rx + xx.length, this.pushState(Hx, rx), this.buffer.push(Ox, rx, this.reducePos, -1), this.curContext && this.updateContext(this.curContext.tracker.reuse(this.curContext.context, xx, this, this.p.stream.reset(this.pos - xx.length)))
      }
      split() {
        let xx = this,
          Hx = xx.buffer.length;
        for (; Hx > 0 && xx.buffer[Hx - 2] > xx.reducePos;) Hx -= 4;
        let Ox = xx.buffer.slice(Hx),
          rx = xx.bufferBase + Hx;
        for (; xx && rx == xx.bufferBase;) xx = xx.parent;
        return new Kx(this.p, this.stack.slice(), this.state, this.reducePos, this.pos, this.score, Ox, rx, this.curContext, this.lookAhead, xx)
      }
      recoverByDelete(xx, Hx) {
        let Ox = xx <= this.p.parser.maxNode;
        Ox && this.storeNode(xx, this.pos, Hx, 4), this.storeNode(0, this.pos, Hx, Ox ? 8 : 4), this.pos = this.reducePos = Hx, this.score -= 190
      }
      canShift(xx) {
        for (let Hx = new cx(this);;) {
          let Ox = this.p.parser.stateSlot(Hx.state, 4) || this.p.parser.hasAction(Hx.state, xx);
          if (0 == Ox) return !1;
          if (0 == (65536 & Ox)) return !0;
          Hx.reduce(Ox)
        }
      }
      recoverByInsert(xx) {
        if (this.stack.length >= 300) return [];
        let Hx = this.p.parser.nextStates(this.state);
        if (Hx.length > 8 || this.stack.length >= 120) {
          let Ox = [];
          for (let rx, Kx = 0; Kx < Hx.length; Kx += 2)(rx = Hx[Kx + 1]) != this.state && this.p.parser.hasAction(rx, xx) && Ox.push(Hx[Kx], rx);
          if (this.stack.length < 120)
            for (let xx = 0; Ox.length < 8 && xx < Hx.length; xx += 2) {
              let rx = Hx[xx + 1];
              Ox.some(((xx, Hx) => 1 & Hx && xx == rx)) || Ox.push(Hx[xx], rx)
            }
          Hx = Ox
        }
        let Ox = [];
        for (let rx = 0; rx < Hx.length && Ox.length < 4; rx += 2) {
          let xx = Hx[rx + 1];
          if (xx == this.state) continue;
          let Kx = this.split();
          Kx.pushState(xx, this.pos), Kx.storeNode(0, Kx.pos, Kx.pos, 4, !0), Kx.shiftContext(Hx[rx], this.pos), Kx.reducePos = this.pos, Kx.score -= 200, Ox.push(Kx)
        }
        return Ox
      }
      forceReduce() {
        let {
          parser: xx
        } = this.p, Hx = xx.stateSlot(this.state, 5);
        if (0 == (65536 & Hx)) return !1;
        if (!xx.validAction(this.state, Hx)) {
          let Ox = Hx >> 19,
            rx = 65535 & Hx,
            Kx = this.stack.length - 3 * Ox;
          if (Kx < 0 || xx.getGoto(this.stack[Kx], rx, !1) < 0) {
            let xx = this.findForcedReduction();
            if (null == xx) return !1;
            Hx = xx
          }
          this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100
        }
        return this.reducePos = this.pos, this.reduce(Hx), !0
      }
      findForcedReduction() {
        let {
          parser: xx
        } = this.p, Hx = [], Ox = (rx, Kx) => {
          if (!Hx.includes(rx)) return Hx.push(rx), xx.allActions(rx, (Hx => {
            if (393216 & Hx);
            else if (65536 & Hx) {
              let Ox = (Hx >> 19) - Kx;
              if (Ox > 1) {
                let rx = 65535 & Hx,
                  Kx = this.stack.length - 3 * Ox;
                if (Kx >= 0 && xx.getGoto(this.stack[Kx], rx, !1) >= 0) return Ox << 19 | 65536 | rx
              }
            } else {
              let xx = Ox(Hx, Kx + 1);
              if (null != xx) return xx
            }
          }))
        };
        return Ox(this.state, 0)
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
          parser: xx
        } = this.p;
        return 65535 == xx.data[xx.stateSlot(this.state, 1)] && !xx.stateSlot(this.state, 4)
      }
      restart() {
        this.storeNode(0, this.pos, this.pos, 4, !0), this.state = this.stack[0], this.stack.length = 0
      }
      sameState(xx) {
        if (this.state != xx.state || this.stack.length != xx.stack.length) return !1;
        for (let Hx = 0; Hx < this.stack.length; Hx += 3)
          if (this.stack[Hx] != xx.stack[Hx]) return !1;
        return !0
      }
      get parser() {
        return this.p.parser
      }
      dialectEnabled(xx) {
        return this.p.parser.dialect.flags[xx]
      }
      shiftContext(xx, Hx) {
        this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, xx, this, this.p.stream.reset(Hx)))
      }
      reduceContext(xx, Hx) {
        this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, xx, this, this.p.stream.reset(Hx)))
      }
      emitContext() {
        let xx = this.buffer.length - 1;
        (xx < 0 || -3 != this.buffer[xx]) && this.buffer.push(this.curContext.hash, this.pos, this.pos, -3)
      }
      emitLookAhead() {
        let xx = this.buffer.length - 1;
        (xx < 0 || -4 != this.buffer[xx]) && this.buffer.push(this.lookAhead, this.pos, this.pos, -4)
      }
      updateContext(xx) {
        if (xx != this.curContext.context) {
          let Hx = new hx(this.curContext.tracker, xx);
          Hx.hash != this.curContext.hash && this.emitContext(), this.curContext = Hx
        }
      }
      setLookAhead(xx) {
        return !(xx <= this.lookAhead) && (this.emitLookAhead(), this.lookAhead = xx, !0)
      }
      close() {
        this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead()
      }
    }
    class hx {
      constructor(xx, Hx) {
        this.tracker = xx, this.context = Hx, this.hash = xx.strict ? xx.hash(Hx) : 0
      }
    }
    class cx {
      constructor(xx) {
        this.start = xx, this.state = xx.state, this.stack = xx.stack, this.base = this.stack.length
      }
      reduce(xx) {
        let Hx = 65535 & xx,
          Ox = xx >> 19;
        0 == Ox ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= 3 * (Ox - 1);
        let rx = this.start.p.parser.getGoto(this.stack[this.base - 3], Hx, !0);
        this.state = rx
      }
    }
    class Jx {
      constructor(xx, Hx, Ox) {
        this.stack = xx, this.pos = Hx, this.index = Ox, this.buffer = xx.buffer, 0 == this.index && this.maybeNext()
      }
      static create(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx.bufferBase + xx.buffer.length;
        return new Jx(xx, Hx, Hx - xx.bufferBase)
      }
      maybeNext() {
        let xx = this.stack.parent;
        null != xx && (this.index = this.stack.bufferBase - xx.bufferBase, this.stack = xx, this.buffer = xx.buffer)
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
        return new Jx(this.stack, this.pos, this.index)
      }
    }

    function tx(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uint16Array;
      if ("string" != typeof xx) return xx;
      let Ox = null;
      for (let rx = 0, Kx = 0; rx < xx.length;) {
        let hx = 0;
        for (;;) {
          let Hx = xx.charCodeAt(rx++),
            Ox = !1;
          if (126 == Hx) {
            hx = 65535;
            break
          }
          Hx >= 92 && Hx--, Hx >= 34 && Hx--;
          let Kx = Hx - 32;
          if (Kx >= 46 && (Kx -= 46, Ox = !0), hx += Kx, Ox) break;
          hx *= 46
        }
        Ox ? Ox[Kx++] = hx : Ox = new Hx(hx)
      }
      return Ox
    }
    class Sx {
      constructor() {
        this.start = -1, this.value = -1, this.end = -1, this.extended = -1, this.lookAhead = 0, this.mask = 0, this.context = 0
      }
    }
    const Dx = new Sx;
    class ox {
      constructor(xx, Hx) {
        this.input = xx, this.bN = Hx, this.chunk = "", this.chunkOff = 0, this.chunk2 = "", this.chunk2Pos = 0, this.next = -1, this.token = Dx, this.rangeIndex = 0, this.pos = this.chunkPos = Hx[0].from, this.range = Hx[0], this.end = Hx[Hx.length - 1].to, this.readNext()
      }
      resolveOffset(xx, Hx) {
        let Ox = this.range,
          rx = this.rangeIndex,
          Kx = this.pos + xx;
        for (; Kx < Ox.from;) {
          if (!rx) return null;
          let xx = this.bN[--rx];
          Kx -= Ox.from - xx.to, Ox = xx
        }
        for (; Hx < 0 ? Kx > Ox.to : Kx >= Ox.to;) {
          if (rx == this.bN.length - 1) return null;
          let xx = this.bN[++rx];
          Kx += xx.from - Ox.to, Ox = xx
        }
        return Kx
      }
      clipPos(xx) {
        if (xx >= this.range.from && xx < this.range.to) return xx;
        for (let Hx of this.bN)
          if (Hx.to > xx) return Math.max(xx, Hx.from);
        return this.end
      }
      peek(xx) {
        let Hx, Ox, rx = this.chunkOff + xx;
        if (rx >= 0 && rx < this.chunk.length) Hx = this.pos + xx, Ox = this.chunk.charCodeAt(rx);
        else {
          let rx = this.resolveOffset(xx, 1);
          if (null == rx) return -1;
          if (Hx = rx, Hx >= this.chunk2Pos && Hx < this.chunk2Pos + this.chunk2.length) Ox = this.chunk2.charCodeAt(Hx - this.chunk2Pos);
          else {
            let xx = this.rangeIndex,
              rx = this.range;
            for (; rx.to <= Hx;) rx = this.bN[++xx];
            this.chunk2 = this.input.chunk(this.chunk2Pos = Hx), Hx + this.chunk2.length > rx.to && (this.chunk2 = this.chunk2.slice(0, rx.to - Hx)), Ox = this.chunk2.charCodeAt(0)
          }
        }
        return Hx >= this.token.lookAhead && (this.token.lookAhead = Hx + 1), Ox
      }
      acceptToken(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ox = Hx ? this.resolveOffset(Hx, -1) : this.pos;
        if (null == Ox || Ox < this.token.start) throw new RangeError("Token end out of bounds");
        this.token.value = xx, this.token.end = Ox
      }
      acceptTokenTo(xx, Hx) {
        this.token.value = xx, this.token.end = Hx
      }
      getChunk() {
        if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
          let {
            chunk: xx,
            chunkPos: Hx
          } = this;
          this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = xx, this.chunk2Pos = Hx, this.chunkOff = this.pos - this.chunkPos
        } else {
          this.chunk2 = this.chunk, this.chunk2Pos = this.chunkPos;
          let xx = this.input.chunk(this.pos),
            Hx = this.pos + xx.length;
          this.chunk = Hx > this.range.to ? xx.slice(0, this.range.to - this.pos) : xx, this.chunkPos = this.pos, this.chunkOff = 0
        }
      }
      readNext() {
        return this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? this.next = -1 : this.next = this.chunk.charCodeAt(this.chunkOff)
      }
      advance() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        for (this.chunkOff += xx; this.pos + xx >= this.range.to;) {
          if (this.rangeIndex == this.bN.length - 1) return this.setDone();
          xx -= this.range.to - this.pos, this.range = this.bN[++this.rangeIndex], this.pos = this.range.from
        }
        return this.pos += xx, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext()
      }
      setDone() {
        return this.pos = this.chunkPos = this.end, this.range = this.bN[this.rangeIndex = this.bN.length - 1], this.chunk = "", this.next = -1
      }
      reset(xx, Hx) {
        if (Hx ? (this.token = Hx, Hx.start = xx, Hx.lookAhead = xx + 1, Hx.value = Hx.extended = -1) : this.token = Dx, this.pos != xx) {
          if (this.pos = xx, xx == this.end) return this.setDone(), this;
          for (; xx < this.range.from;) this.range = this.bN[--this.rangeIndex];
          for (; xx >= this.range.to;) this.range = this.bN[++this.rangeIndex];
          xx >= this.chunkPos && xx < this.chunkPos + this.chunk.length ? this.chunkOff = xx - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext()
        }
        return this
      }
      read(xx, Hx) {
        if (xx >= this.chunkPos && Hx <= this.chunkPos + this.chunk.length) return this.chunk.slice(xx - this.chunkPos, Hx - this.chunkPos);
        if (xx >= this.chunk2Pos && Hx <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(xx - this.chunk2Pos, Hx - this.chunk2Pos);
        if (xx >= this.range.from && Hx <= this.range.to) return this.input.read(xx, Hx);
        let Ox = "";
        for (let rx of this.bN) {
          if (rx.from >= Hx) break;
          rx.to > xx && (Ox += this.input.read(Math.max(rx.from, xx), Math.min(rx.to, Hx)))
        }
        return Ox
      }
    }
    class ix {
      constructor(xx, Hx) {
        this.data = xx, this.id = Hx
      }
      token(xx, Hx) {
        let {
          parser: Ox
        } = Hx.p;
        jx(this.data, xx, Hx, this.id, Ox.data, Ox.tokenPrecTable)
      }
    }
    ix.prototype.contextual = ix.prototype.fallback = ix.prototype.extend = !1;
    class Xx {
      constructor(xx, Hx, Ox) {
        this.precTable = Hx, this.elseToken = Ox, this.data = "string" == typeof xx ? tx(xx) : xx
      }
      token(xx, Hx) {
        let Ox = xx.pos,
          rx = 0;
        for (;;) {
          let Ox = xx.next < 0,
            Kx = xx.resolveOffset(1, 1);
          if (jx(this.data, xx, Hx, 0, this.data, this.precTable), xx.token.value > -1) break;
          if (null == this.elseToken) return;
          if (Ox || rx++, null == Kx) break;
          xx.reset(Kx, xx.token)
        }
        rx && (xx.reset(Ox, xx.token), xx.acceptToken(this.elseToken, rx))
      }
    }
    Xx.prototype.contextual = ix.prototype.fallback = ix.prototype.extend = !1;
    class Ix {
      constructor(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.token = xx, this.contextual = !!Hx.contextual, this.fallback = !!Hx.fallback, this.extend = !!Hx.extend
      }
    }

    function jx(xx, Hx, Ox, rx, Kx, hx) {
      let cx = 0,
        Jx = 1 << rx,
        {
          dialect: tx
        } = Ox.p.parser;
      xx: for (; 0 != (Jx & xx[cx]);) {
        let Ox = xx[cx + 1];
        for (let ox = cx + 3; ox < Ox; ox += 2)
          if ((xx[ox + 1] & Jx) > 0) {
            let Ox = xx[ox];
            if (tx.allows(Ox) && (-1 == Hx.token.value || Hx.token.value == Ox || Ax(Ox, Hx.token.value, Kx, hx))) {
              Hx.acceptToken(Ox);
              break
            }
          } let rx = Hx.next,
          Sx = 0,
          Dx = xx[cx + 2];
        if (!(Hx.next < 0 && Dx > Sx && 65535 == xx[Ox + 3 * Dx - 3])) {
          for (; Sx < Dx;) {
            let Kx = Sx + Dx >> 1,
              hx = Ox + Kx + (Kx << 1),
              Jx = xx[hx],
              tx = xx[hx + 1] || 65536;
            if (rx < Jx) Dx = Kx;
            else {
              if (!(rx >= tx)) {
                cx = xx[hx + 2], Hx.advance();
                continue xx
              }
              Sx = Kx + 1
            }
          }
          break
        }
        cx = xx[Ox + 3 * Dx - 1]
      }
    }

    function Nx(xx, Hx, Ox) {
      for (let rx, Kx = Hx; 65535 != (rx = xx[Kx]); Kx++)
        if (rx == Ox) return Kx - Hx;
      return -1
    }

    function Ax(xx, Hx, Ox, rx) {
      let Kx = Nx(Ox, rx, Hx);
      return Kx < 0 || Nx(Ox, rx, xx) < Kx
    }
    const fx = "undefined" != typeof process && {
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
    let Tx = null;

    function ax(xx, Hx, Ox) {
      let Kx = xx.cursor(rx.h.IncludeAnonymous);
      for (Kx.moveTo(Hx);;)
        if (!(Ox < 0 ? Kx.childBefore(Hx) : Kx.childAfter(Hx)))
          for (;;) {
            if ((Ox < 0 ? Kx.to < Hx : Kx.from > Hx) && !Kx.type.isError) return Ox < 0 ? Math.max(0, Math.min(Kx.to - 1, Hx - 25)) : Math.min(xx.length, Math.max(Kx.from + 1, Hx + 25));
            if (Ox < 0 ? Kx.prevSibling() : Kx.nextSibling()) break;
            if (!Kx.parent()) return Ox < 0 ? 0 : xx.length
          }
    }
    class Px {
      constructor(xx, Hx) {
        this.fragments = xx, this.nodeSet = Hx, this.i = 0, this.fragment = null, this.safeFrom = -1, this.safeTo = -1, this.trees = [], this.start = [], this.index = [], this.nextFragment()
      }
      nextFragment() {
        let xx = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
        if (xx) {
          for (this.safeFrom = xx.openStart ? ax(xx.tree, xx.from + xx.offset, 1) - xx.offset : xx.from, this.safeTo = xx.openEnd ? ax(xx.tree, xx.to + xx.offset, -1) - xx.offset : xx.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
          this.trees.push(xx.tree), this.start.push(-xx.offset), this.index.push(0), this.nextStart = this.safeFrom
        } else this.nextStart = 1e9
      }
      nodeAt(xx) {
        if (xx < this.nextStart) return null;
        for (; this.fragment && this.safeTo <= xx;) this.nextFragment();
        if (!this.fragment) return null;
        for (;;) {
          let Hx = this.trees.length - 1;
          if (Hx < 0) return this.nextFragment(), null;
          let Ox = this.trees[Hx],
            Kx = this.index[Hx];
          if (Kx == Ox.children.length) {
            this.trees.pop(), this.start.pop(), this.index.pop();
            continue
          }
          let hx = Ox.children[Kx],
            cx = this.start[Hx] + Ox.positions[Kx];
          if (cx > xx) return this.nextStart = cx, null;
          if (hx instanceof rx.A) {
            if (cx == xx) {
              if (cx < this.safeFrom) return null;
              let xx = cx + hx.length;
              if (xx <= this.safeTo) {
                let Hx = hx.prop(rx.l.lookAhead);
                if (!Hx || xx + Hx < this.fragment.to) return hx
              }
            }
            this.index[Hx]++, cx + hx.length >= Math.max(this.safeFrom, xx) && (this.trees.push(hx), this.start.push(cx), this.index.push(0))
          } else this.index[Hx]++, this.nextStart = cx + hx.length
        }
      }
    }
    class zx {
      constructor(xx, Hx) {
        this.stream = Hx, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = xx.tokenizers.map((xx => new Sx))
      }
      getActions(xx) {
        let Hx = 0,
          Ox = null,
          {
            parser: rx
          } = xx.p,
          {
            tokenizers: Kx
          } = rx,
          hx = rx.stateSlot(xx.state, 3),
          cx = xx.curContext ? xx.curContext.hash : 0,
          Jx = 0;
        for (let tx = 0; tx < Kx.length; tx++) {
          if (0 == (1 << tx & hx)) continue;
          let rx = Kx[tx],
            Sx = this.tokens[tx];
          if ((!Ox || rx.fallback) && ((rx.contextual || Sx.start != xx.pos || Sx.mask != hx || Sx.context != cx) && (this.updateCachedToken(Sx, rx, xx), Sx.mask = hx, Sx.context = cx), Sx.lookAhead > Sx.end + 25 && (Jx = Math.max(Sx.lookAhead, Jx)), 0 != Sx.value)) {
            let Kx = Hx;
            if (Sx.extended > -1 && (Hx = this.addActions(xx, Sx.extended, Sx.end, Hx)), Hx = this.addActions(xx, Sx.value, Sx.end, Hx), !rx.extend && (Ox = Sx, Hx > Kx)) break
          }
        }
        for (; this.actions.length > Hx;) this.actions.pop();
        return Jx && xx.setLookAhead(Jx), Ox || xx.pos != this.stream.end || (Ox = new Sx, Ox.value = xx.p.parser.eofTerm, Ox.start = Ox.end = xx.pos, Hx = this.addActions(xx, Ox.value, Ox.end, Hx)), this.mainToken = Ox, this.actions
      }
      getMainToken(xx) {
        if (this.mainToken) return this.mainToken;
        let Hx = new Sx,
          {
            pos: Ox,
            p: rx
          } = xx;
        return Hx.start = Ox, Hx.end = Math.min(Ox + 1, rx.stream.end), Hx.value = Ox == rx.stream.end ? rx.parser.eofTerm : 0, Hx
      }
      updateCachedToken(xx, Hx, Ox) {
        let rx = this.stream.clipPos(Ox.pos);
        if (Hx.token(this.stream.reset(rx, xx), Ox), xx.value > -1) {
          let {
            parser: Hx
          } = Ox.p;
          for (let rx = 0; rx < Hx.specialized.length; rx++)
            if (Hx.specialized[rx] == xx.value) {
              let Kx = Hx.specializers[rx](this.stream.read(xx.start, xx.end), Ox);
              if (Kx >= 0 && Ox.p.parser.dialect.allows(Kx >> 1)) {
                0 == (1 & Kx) ? xx.value = Kx >> 1 : xx.extended = Kx >> 1;
                break
              }
            }
        } else xx.value = 0, xx.end = this.stream.clipPos(rx + 1)
      }
      putAction(xx, Hx, Ox, rx) {
        for (let Kx = 0; Kx < rx; Kx += 3)
          if (this.actions[Kx] == xx) return rx;
        return this.actions[rx++] = xx, this.actions[rx++] = Hx, this.actions[rx++] = Ox, rx
      }
      addActions(xx, Hx, Ox, rx) {
        let {
          state: Kx
        } = xx, {
          parser: hx
        } = xx.p, {
          data: cx
        } = hx;
        for (let Jx = 0; Jx < 2; Jx++)
          for (let xx = hx.stateSlot(Kx, Jx ? 2 : 1);; xx += 3) {
            if (65535 == cx[xx]) {
              if (1 != cx[xx + 1]) {
                0 == rx && 2 == cx[xx + 1] && (rx = this.putAction(Gx(cx, xx + 2), Hx, Ox, rx));
                break
              }
              xx = Gx(cx, xx + 2)
            }
            cx[xx] == Hx && (rx = this.putAction(Gx(cx, xx + 1), Hx, Ox, rx))
          }
        return rx
      }
    }
    class Wx {
      constructor(xx, Hx, Ox, rx) {
        this.parser = xx, this.input = Hx, this.bN = rx, this.recovering = 0, this.nextStackID = 9812, this.minStackPos = 0, this.reused = [], this.stoppedAt = null, this.lastBigReductionStart = -1, this.lastBigReductionSize = 0, this.bigReductionCount = 0, this.stream = new ox(Hx, rx), this.tokens = new zx(xx, this.stream), this.topTerm = xx.top[1];
        let {
          from: hx
        } = rx[0];
        this.stacks = [Kx.start(this, xx.top[0], hx)], this.fragments = Ox.length && this.stream.end - hx > 4 * xx.bufferLength ? new Px(Ox, xx.nodeSet) : null
      }
      get parsedPos() {
        return this.minStackPos
      }
      advance() {
        let xx, Hx, Ox = this.stacks,
          rx = this.minStackPos,
          Kx = this.stacks = [];
        if (this.bigReductionCount > 300 && 1 == Ox.length) {
          let [xx] = Ox;
          for (; xx.forceReduce() && xx.stack.length && xx.stack[xx.stack.length - 2] >= this.lastBigReductionStart;);
          this.bigReductionCount = this.lastBigReductionSize = 0
        }
        for (let hx = 0; hx < Ox.length; hx++) {
          let cx = Ox[hx];
          for (;;) {
            if (this.tokens.mainToken = null, cx.pos > rx) Kx.push(cx);
            else {
              if (this.advanceStack(cx, Kx, Ox)) continue;
              {
                xx || (xx = [], Hx = []), xx.push(cx);
                let Ox = this.tokens.getMainToken(cx);
                Hx.push(Ox.value, Ox.end)
              }
            }
            break
          }
        }
        if (!Kx.length) {
          let Hx = xx && function(xx) {
            let Hx = null;
            for (let Ox of xx) {
              let xx = Ox.p.stoppedAt;
              (Ox.pos == Ox.p.stream.end || null != xx && Ox.pos > xx) && Ox.p.parser.stateFlag(Ox.state, 2) && (!Hx || Hx.score < Ox.score) && (Hx = Ox)
            }
            return Hx
          }(xx);
          if (Hx) return fx && console.log("Finish with " + this.stackID(Hx)), this.stackToTree(Hx);
          if (this.parser.strict) throw fx && xx && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), new SyntaxError("No parse at " + rx);
          this.recovering || (this.recovering = 5)
        }
        if (this.recovering && xx) {
          let Ox = null != this.stoppedAt && xx[0].pos > this.stoppedAt ? xx[0] : this.runRecovery(xx, Hx, Kx);
          if (Ox) return fx && console.log("Force-finish " + this.stackID(Ox)), this.stackToTree(Ox.forceAll())
        }
        if (this.recovering) {
          let xx = 1 == this.recovering ? 1 : 3 * this.recovering;
          if (Kx.length > xx)
            for (Kx.sort(((xx, Hx) => Hx.score - xx.score)); Kx.length > xx;) Kx.pop();
          Kx.some((xx => xx.reducePos > rx)) && this.recovering--
        } else if (Kx.length > 1) {
          xx: for (let xx = 0; xx < Kx.length - 1; xx++) {
            let Hx = Kx[xx];
            for (let Ox = xx + 1; Ox < Kx.length; Ox++) {
              let rx = Kx[Ox];
              if (Hx.sameState(rx) || Hx.buffer.length > 500 && rx.buffer.length > 500) {
                if (!((Hx.score - rx.score || Hx.buffer.length - rx.buffer.length) > 0)) {
                  Kx.splice(xx--, 1);
                  continue xx
                }
                Kx.splice(Ox--, 1)
              }
            }
          }
          Kx.length > 12 && (Kx.sort(((xx, Hx) => Hx.score - xx.score)), Kx.splice(12, Kx.length - 12))
        }
        this.minStackPos = Kx[0].pos;
        for (let hx = 1; hx < Kx.length; hx++) Kx[hx].pos < this.minStackPos && (this.minStackPos = Kx[hx].pos);
        return null
      }
      stopAt(xx) {
        if (null != this.stoppedAt && this.stoppedAt < xx) throw new RangeError("Can't move stoppedAt forward");
        this.stoppedAt = xx
      }
      advanceStack(xx, Hx, Ox) {
        let Kx = xx.pos,
          {
            parser: hx
          } = this,
          cx = fx ? this.stackID(xx) + " -> " : "";
        if (null != this.stoppedAt && Kx > this.stoppedAt) return xx.forceReduce() ? xx : null;
        if (this.fragments) {
          let Hx = xx.curContext && xx.curContext.tracker.strict,
            Ox = Hx ? xx.curContext.hash : 0;
          for (let Jx = this.fragments.nodeAt(Kx); Jx;) {
            let Kx = this.parser.nodeSet.types[Jx.type.id] == Jx.type ? hx.getGoto(xx.state, Jx.type.id) : -1;
            if (Kx > -1 && Jx.length && (!Hx || (Jx.prop(rx.l.contextHash) || 0) == Ox)) return xx.useNode(Jx, Kx), fx && console.log(cx + this.stackID(xx) + ` (via reuse of ${hx.getName(Jx.type.id)})`), !0;
            if (!(Jx instanceof rx.A) || 0 == Jx.children.length || Jx.positions[0] > 0) break;
            let tx = Jx.children[0];
            if (!(tx instanceof rx.A && 0 == Jx.positions[0])) break;
            Jx = tx
          }
        }
        let Jx = hx.stateSlot(xx.state, 4);
        if (Jx > 0) return xx.reduce(Jx), fx && console.log(cx + this.stackID(xx) + ` (via always-reduce ${hx.getName(65535&Jx)})`), !0;
        if (xx.stack.length >= 8400)
          for (; xx.stack.length > 6e3 && xx.forceReduce(););
        let tx = this.tokens.getActions(xx);
        for (let rx = 0; rx < tx.length;) {
          let Jx = tx[rx++],
            Sx = tx[rx++],
            Dx = tx[rx++],
            ox = rx == tx.length || !Ox,
            ix = ox ? xx : xx.split(),
            Xx = this.tokens.mainToken;
          if (ix.apply(Jx, Sx, Xx ? Xx.start : ix.pos, Dx), fx && console.log(cx + this.stackID(ix) + ` (via ${0==(65536&Jx)?"shift":`reduce of ${hx.getName(65535&Jx)}`} for ${hx.getName(Sx)} @ ${Kx}${ix==xx?"":", split"})`), ox) return !0;
          ix.pos > Kx ? Hx.push(ix) : Ox.push(ix)
        }
        return !1
      }
      advanceFully(xx, Hx) {
        let Ox = xx.pos;
        for (;;) {
          if (!this.advanceStack(xx, null, null)) return !1;
          if (xx.pos > Ox) return Yx(xx, Hx), !0
        }
      }
      runRecovery(xx, Hx, Ox) {
        let rx = null,
          Kx = !1;
        for (let hx = 0; hx < xx.length; hx++) {
          let cx = xx[hx],
            Jx = Hx[hx << 1],
            tx = Hx[1 + (hx << 1)],
            Sx = fx ? this.stackID(cx) + " -> " : "";
          if (cx.deadEnd) {
            if (Kx) continue;
            if (Kx = !0, cx.restart(), fx && console.log(Sx + this.stackID(cx) + " (restarted)"), this.advanceFully(cx, Ox)) continue
          }
          let Dx = cx.split(),
            ox = Sx;
          for (let xx = 0; xx < 10 && Dx.forceReduce(); xx++) {
            if (fx && console.log(ox + this.stackID(Dx) + " (via force-reduce)"), this.advanceFully(Dx, Ox)) break;
            fx && (ox = this.stackID(Dx) + " -> ")
          }
          for (let xx of cx.recoverByInsert(Jx)) fx && console.log(Sx + this.stackID(xx) + " (via recover-insert)"), this.advanceFully(xx, Ox);
          this.stream.end > cx.pos ? (tx == cx.pos && (tx++, Jx = 0), cx.recoverByDelete(Jx, tx), fx && console.log(Sx + this.stackID(cx) + ` (via recover-delete ${this.parser.getName(Jx)})`), Yx(cx, Ox)) : (!rx || rx.score < Dx.score) && (rx = Dx)
        }
        return rx
      }
      stackToTree(xx) {
        return xx.close(), rx.A.build({
          buffer: Jx.create(xx),
          nodeSet: this.parser.nodeSet,
          topID: this.topTerm,
          maxBufferLength: this.parser.bufferLength,
          reused: this.reused,
          start: this.bN[0].from,
          length: xx.pos - this.bN[0].from,
          minRepeatType: this.parser.minRepeatTerm
        })
      }
      stackID(xx) {
        let Hx = (Tx || (Tx = new WeakMap)).get(xx);
        return Hx || Tx.set(xx, Hx = String.fromCodePoint(this.nextStackID++)), Hx + xx
      }
    }

    function Yx(xx, Hx) {
      for (let Ox = 0; Ox < Hx.length; Ox++) {
        let rx = Hx[Ox];
        if (rx.pos == xx.pos && rx.sameState(xx)) return void(Hx[Ox].score < xx.score && (Hx[Ox] = xx))
      }
      Hx.push(xx)
    }
    class Fx {
      constructor(xx, Hx, Ox) {
        this.source = xx, this.flags = Hx, this.disabled = Ox
      }
      allows(xx) {
        return !this.disabled || 0 == this.disabled[xx]
      }
    }
    const ux = xx => xx;
    class dx extends rx.v {
      constructor(xx) {
        if (super(), this.wrappers = [], 14 != xx.version) throw new RangeError(`Parser version (${xx.version}) doesn't match runtime version (14)`);
        let Hx = xx.nodeNames.split(" ");
        this.minRepeatTerm = Hx.length;
        for (let rx = 0; rx < xx.repeatNodeCount; rx++) Hx.push("");
        let Ox = Object.keys(xx.topRules).map((Hx => xx.topRules[Hx][1])),
          Kx = [];
        for (let rx = 0; rx < Hx.length; rx++) Kx.push([]);

        function hx(xx, Hx, Ox) {
          Kx[xx].push([Hx, Hx.deserialize(String(Ox))])
        }
        if (xx.nodeProps)
          for (let Jx of xx.nodeProps) {
            let xx = Jx[0];
            "string" == typeof xx && (xx = rx.l[xx]);
            for (let Hx = 1; Hx < Jx.length;) {
              let Ox = Jx[Hx++];
              if (Ox >= 0) hx(Ox, xx, Jx[Hx++]);
              else {
                let rx = Jx[Hx + -Ox];
                for (let Kx = -Ox; Kx > 0; Kx--) hx(Jx[Hx++], xx, rx);
                Hx++
              }
            }
          }
        this.nodeSet = new rx.m(Hx.map(((Hx, hx) => rx.p.define({
          name: hx >= this.minRepeatTerm ? void 0 : Hx,
          id: hx,
          props: Kx[hx],
          top: Ox.indexOf(hx) > -1,
          error: 0 == hx,
          skipped: xx.skippedNodes && xx.skippedNodes.indexOf(hx) > -1
        })))), xx.propSources && (this.nodeSet = this.nodeSet.extend(...xx.propSources)), this.strict = !1, this.bufferLength = rx.d;
        let cx = tx(xx.tokenData);
        this.context = xx.context, this.specializerSpecs = xx.specialized || [], this.specialized = new Uint16Array(this.specializerSpecs.length);
        for (let rx = 0; rx < this.specializerSpecs.length; rx++) this.specialized[rx] = this.specializerSpecs[rx].term;
        this.specializers = this.specializerSpecs.map(bx), this.states = tx(xx.states, Uint32Array), this.data = tx(xx.stateData), this.goto = tx(xx.goto), this.maxTerm = xx.maxTerm, this.tokenizers = xx.tokenizers.map((xx => "number" == typeof xx ? new ix(cx, xx) : xx)), this.topRules = xx.topRules, this.dialects = xx.dialects || {}, this.dynamicPrecedences = xx.dynamicPrecedences || null, this.tokenPrecTable = xx.tokenPrec, this.termNames = xx.termNames || null, this.maxNode = this.nodeSet.types.length - 1, this.dialect = this.parseDialect(), this.top = this.topRules[Object.keys(this.topRules)[0]]
      }
      createParse(xx, Hx, Ox) {
        let rx = new Wx(this, xx, Hx, Ox);
        for (let Kx of this.wrappers) rx = Kx(rx, xx, Hx, Ox);
        return rx
      }
      getGoto(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          rx = this.goto;
        if (Hx >= rx[0]) return -1;
        for (let Kx = rx[Hx + 1];;) {
          let Hx = rx[Kx++],
            hx = 1 & Hx,
            cx = rx[Kx++];
          if (hx && Ox) return cx;
          for (let Ox = Kx + (Hx >> 1); Kx < Ox; Kx++)
            if (rx[Kx] == xx) return cx;
          if (hx) return -1
        }
      }
      hasAction(xx, Hx) {
        let Ox = this.data;
        for (let rx = 0; rx < 2; rx++)
          for (let Kx, hx = this.stateSlot(xx, rx ? 2 : 1);; hx += 3) {
            if (65535 == (Kx = Ox[hx])) {
              if (1 != Ox[hx + 1]) {
                if (2 == Ox[hx + 1]) return Gx(Ox, hx + 2);
                break
              }
              Kx = Ox[hx = Gx(Ox, hx + 2)]
            }
            if (Kx == Hx || 0 == Kx) return Gx(Ox, hx + 1)
          }
        return 0
      }
      stateSlot(xx, Hx) {
        return this.states[6 * xx + Hx]
      }
      stateFlag(xx, Hx) {
        return (this.stateSlot(xx, 0) & Hx) > 0
      }
      validAction(xx, Hx) {
        return !!this.allActions(xx, (xx => xx == Hx || null))
      }
      allActions(xx, Hx) {
        let Ox = this.stateSlot(xx, 4),
          rx = Ox ? Hx(Ox) : void 0;
        for (let Kx = this.stateSlot(xx, 1); null == rx; Kx += 3) {
          if (65535 == this.data[Kx]) {
            if (1 != this.data[Kx + 1]) break;
            Kx = Gx(this.data, Kx + 2)
          }
          rx = Hx(Gx(this.data, Kx + 1))
        }
        return rx
      }
      nextStates(xx) {
        let Hx = [];
        for (let Ox = this.stateSlot(xx, 1);; Ox += 3) {
          if (65535 == this.data[Ox]) {
            if (1 != this.data[Ox + 1]) break;
            Ox = Gx(this.data, Ox + 2)
          }
          if (0 == (1 & this.data[Ox + 2])) {
            let xx = this.data[Ox + 1];
            Hx.some(((Hx, Ox) => 1 & Ox && Hx == xx)) || Hx.push(this.data[Ox], xx)
          }
        }
        return Hx
      }
      configure(xx) {
        let Hx = Object.assign(Object.create(dx.prototype), this);
        if (xx.props && (Hx.nodeSet = this.nodeSet.extend(...xx.props)), xx.top) {
          let Ox = this.topRules[xx.top];
          if (!Ox) throw new RangeError(`Invalid top rule name ${xx.top}`);
          Hx.top = Ox
        }
        return xx.tokenizers && (Hx.tokenizers = this.tokenizers.map((Hx => {
          let Ox = xx.tokenizers.find((xx => xx.from == Hx));
          return Ox ? Ox.to : Hx
        }))), xx.specializers && (Hx.specializers = this.specializers.slice(), Hx.specializerSpecs = this.specializerSpecs.map(((Ox, rx) => {
          let Kx = xx.specializers.find((xx => xx.from == Ox.external));
          if (!Kx) return Ox;
          let hx = Object.assign(Object.assign({}, Ox), {
            external: Kx.to
          });
          return Hx.specializers[rx] = bx(hx), hx
        }))), xx.contextTracker && (Hx.context = xx.contextTracker), xx.dialect && (Hx.dialect = this.parseDialect(xx.dialect)), null != xx.strict && (Hx.strict = xx.strict), xx.wrap && (Hx.wrappers = Hx.wrappers.concat(xx.wrap)), null != xx.bufferLength && (Hx.bufferLength = xx.bufferLength), Hx
      }
      hasWrappers() {
        return this.wrappers.length > 0
      }
      getName(xx) {
        return this.termNames ? this.termNames[xx] : String(xx <= this.maxNode && this.nodeSet.types[xx].name || xx)
      }
      get eofTerm() {
        return this.maxNode + 1
      }
      get topNode() {
        return this.nodeSet.types[this.top[1]]
      }
      dynamicPrecedence(xx) {
        let Hx = this.dynamicPrecedences;
        return null == Hx ? 0 : Hx[xx] || 0
      }
      parseDialect(xx) {
        let Hx = Object.keys(this.dialects),
          Ox = Hx.map((() => !1));
        if (xx)
          for (let Kx of xx.split(" ")) {
            let xx = Hx.indexOf(Kx);
            xx >= 0 && (Ox[xx] = !0)
          }
        let rx = null;
        for (let Kx = 0; Kx < Hx.length; Kx++)
          if (!Ox[Kx])
            for (let xx, Ox = this.dialects[Hx[Kx]]; 65535 != (xx = this.data[Ox++]);)(rx || (rx = new Uint8Array(this.maxTerm + 1)))[xx] = 1;
        return new Fx(xx, Ox, rx)
      }
      static deserialize(xx) {
        return new dx(xx)
      }
    }

    function Gx(xx, Hx) {
      return xx[Hx] | xx[Hx + 1] << 16
    }

    function bx(xx) {
      if (xx.external) {
        let Hx = xx.extend ? 1 : 0;
        return (Ox, rx) => xx.external(Ox, rx) << 1 | Hx
      }
      return xx.get
    }
    var Mx = Ox(54729);
    const Qx = [9, 10, 11, 12, 13, 32, 133, 160, 5760, 8192, 8193, 8194, 8195, 8196, 8197, 8198, 8199, 8200, 8201, 8202, 8232, 8233, 8239, 8287, 12288],
      mx = new class {
        constructor(xx) {
          this.start = xx.start, this.shift = xx.shift || ux, this.reduce = xx.reduce || ux, this.reuse = xx.reuse || ux, this.hash = xx.hash || (() => 0), this.strict = !1 !== xx.strict
        }
      }({
        start: !1,
        shift: (xx, Hx) => 5 == Hx || 6 == Hx || 320 == Hx ? xx : 321 == Hx,
        strict: !1
      }),
      sx = new Ix(((xx, Hx) => {
        let {
          next: Ox
        } = xx;
        (125 == Ox || -1 == Ox || Hx.context) && xx.acceptToken(318)
      }), {
        contextual: !0,
        fallback: !0
      }),
      nx = new Ix(((xx, Hx) => {
        let Ox, {
          next: rx
        } = xx;
        Qx.indexOf(rx) > -1 || (47 != rx || 47 != (Ox = xx.peek(1)) && 42 != Ox) && (125 == rx || 59 == rx || -1 == rx || Hx.context || xx.acceptToken(316))
      }), {
        contextual: !0
      }),
      lx = new Ix(((xx, Hx) => {
        91 != xx.next || Hx.context || xx.acceptToken(317)
      }), {
        contextual: !0
      }),
      ex = new Ix(((xx, Hx) => {
        let {
          next: Ox
        } = xx;
        if (43 == Ox || 45 == Ox) {
          if (xx.advance(), Ox == xx.next) {
            xx.advance();
            let Ox = !Hx.context && Hx.canShift(1);
            xx.acceptToken(Ox ? 1 : 2)
          }
        } else 63 == Ox && 46 == xx.peek(1) && (xx.advance(), xx.advance(), (xx.next < 48 || xx.next > 57) && xx.acceptToken(3))
      }), {
        contextual: !0
      });

    function px(xx, Hx) {
      return xx >= 65 && xx <= 90 || xx >= 97 && xx <= 122 || 95 == xx || xx >= 192 || !Hx && xx >= 48 && xx <= 57
    }
    const Ex = new Ix(((xx, Hx) => {
        if (60 != xx.next || !Hx.dialectEnabled(0)) return;
        if (xx.advance(), 47 == xx.next) return;
        let Ox = 0;
        for (; Qx.indexOf(xx.next) > -1;) xx.advance(), Ox++;
        if (px(xx.next, !0)) {
          for (xx.advance(), Ox++; px(xx.next, !1);) xx.advance(), Ox++;
          for (; Qx.indexOf(xx.next) > -1;) xx.advance(), Ox++;
          if (44 == xx.next) return;
          for (let Hx = 0;; Hx++) {
            if (7 == Hx) {
              if (!px(xx.next, !0)) return;
              break
            }
            if (xx.next != "extends".charCodeAt(Hx)) break;
            xx.advance(), Ox++
          }
        }
        xx.acceptToken(4, -Ox)
      })),
      Rx = (0, Mx.d)({
        "get set async static": Mx.i.modifier,
        "for while do if else switch try catch finally return throw break continue default case defer": Mx.i.controlKeyword,
        "in of await yield void typeof delete instanceof as satisfies": Mx.i.operatorKeyword,
        "let var const using function class extends": Mx.i.definitionKeyword,
        "import export from": Mx.i.moduleKeyword,
        "with debugger new": Mx.i.keyword,
        TemplateString: Mx.i.special(Mx.i.string),
        super: Mx.i.atom,
        BooleanLiteral: Mx.i.bool,
        this: Mx.i.self,
        null: Mx.i.null,
        Star: Mx.i.modifier,
        VariableName: Mx.i.variableName,
        "CallExpression/VariableName TaggedTemplateExpression/VariableName": Mx.i.function(Mx.i.variableName),
        VariableDefinition: Mx.i.definition(Mx.i.variableName),
        Label: Mx.i.labelName,
        PropertyName: Mx.i.propertyName,
        PrivatePropertyName: Mx.i.special(Mx.i.propertyName),
        "CallExpression/MemberExpression/PropertyName": Mx.i.function(Mx.i.propertyName),
        "FunctionDeclaration/VariableDefinition": Mx.i.function(Mx.i.definition(Mx.i.variableName)),
        "ClassDeclaration/VariableDefinition": Mx.i.definition(Mx.i.className),
        "NewExpression/VariableName": Mx.i.className,
        PropertyDefinition: Mx.i.definition(Mx.i.propertyName),
        PrivatePropertyDefinition: Mx.i.definition(Mx.i.special(Mx.i.propertyName)),
        UpdateOp: Mx.i.updateOperator,
        "LineComment Hashbang": Mx.i.lineComment,
        BlockComment: Mx.i.blockComment,
        Number: Mx.i.number,
        String: Mx.i.string,
        Escape: Mx.i.escape,
        ArithOp: Mx.i.arithmeticOperator,
        LogicOp: Mx.i.logicOperator,
        BitOp: Mx.i.bitwiseOperator,
        CompareOp: Mx.i.compareOperator,
        RegExp: Mx.i.regexp,
        Equals: Mx.i.definitionOperator,
        Arrow: Mx.i.function(Mx.i.punctuation),
        ": Spread": Mx.i.punctuation,
        "( )": Mx.i.paren,
        "[ ]": Mx.i.squareBracket,
        "{ }": Mx.i.brace,
        "InterpolationStart InterpolationEnd": Mx.i.special(Mx.i.brace),
        ".": Mx.i.derefOperator,
        ", ;": Mx.i.separator,
        "@": Mx.i.meta,
        TypeName: Mx.i.typeName,
        TypeDefinition: Mx.i.definition(Mx.i.typeName),
        "type enum interface implements namespace module declare": Mx.i.definitionKeyword,
        "abstract global Privacy readonly override": Mx.i.modifier,
        "is keyof unique infer asserts": Mx.i.operatorKeyword,
        JSXAttributeValue: Mx.i.attributeValue,
        JSXText: Mx.i.content,
        "JSXStartTag JSXStartCloseTag JSXSelfCloseEndTag JSXEndTag": Mx.i.angleBracket,
        "JSXIdentifier JSXNameSpacedName": Mx.i.tagName,
        "JSXAttribute/JSXIdentifier JSXAttribute/JSXNameSpacedName": Mx.i.attributeName,
        "JSXBuiltin/JSXIdentifier": Mx.i.standard(Mx.i.tagName)
      }),
      Ux = {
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
      qx = {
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
      Lx = {
        __proto__: null,
        "<": 193
      },
      Vx = dx.deserialize({
        version: 14,
        states: "$F|Q%TQlOOO%[QlOOO'_QpOOP(lO`OOO*zQ!0MxO'#CiO+RO#tO'#CjO+aO&jO'#CjO+oO#@ItO'#DaO.QQlO'#DgO.bQlO'#DrO%[QlO'#DzO0fQlO'#ESOOQ!0Lf'#E['#E[O1PQ`O'#EXOOQO'#Ep'#EpOOQO'#Il'#IlO1XQ`O'#GsO1dQ`O'#EoO1iQ`O'#EoO3hQ!0MxO'#JrO6[Q!0MxO'#JsO6uQ`O'#F]O6zQ,UO'#FtOOQ!0Lf'#Ff'#FfO7VO7dO'#FfO9XQMhO'#F|O9`Q`O'#F{OOQ!0Lf'#Js'#JsOOQ!0Lb'#Jr'#JrO9eQ`O'#GwOOQ['#K_'#K_O9pQ`O'#IYO9uQ!0LrO'#IZOOQ['#J`'#J`OOQ['#I_'#I_Q`QlOOQ`QlOOO9}Q!L^O'#DvO:UQlO'#EOO:]QlO'#EQO9kQ`O'#GsO:dQMhO'#CoO:rQ`O'#EnO:}Q`O'#EyO;hQMhO'#FeO;xQ`O'#GsOOQO'#K`'#K`O;}Q`O'#K`O<]Q`O'#G{O<]Q`O'#G|O<]Q`O'#HOO9kQ`O'#HRO=SQ`O'#HUO>kQ`O'#CeO>{Q`O'#HcO?TQ`O'#HiO?TQ`O'#HkO`QlO'#HmO?TQ`O'#HoO?TQ`O'#HrO?YQ`O'#HxO?_Q!0LsO'#IOO%[QlO'#IQO?jQ!0LsO'#ISO?uQ!0LsO'#IUO9uQ!0LrO'#IWO@QQ!0MxO'#CiOASQpO'#DlQOQ`OOO%[QlO'#EQOAjQ`O'#ETO:dQMhO'#EnOAuQ`O'#EnOBQQ!bO'#FeOOQ['#Cg'#CgOOQ!0Lb'#Dq'#DqOOQ!0Lb'#Jv'#JvO%[QlO'#JvOOQO'#Jy'#JyOOQO'#Ih'#IhOCQQpO'#EgOOQ!0Lb'#Ef'#EfOOQ!0Lb'#J}'#J}OC|Q!0MSO'#EgODWQpO'#EWOOQO'#Jx'#JxODlQpO'#JyOEyQpO'#EWODWQpO'#EgPFWO&2DjO'#CbPOOO)CD})CD}OOOO'#I`'#I`OFcO#tO,59UOOQ!0Lh,59U,59UOOOO'#Ia'#IaOFqO&jO,59UOGPQ!L^O'#DcOOOO'#Ic'#IcOGWO#@ItO,59{OOQ!0Lf,59{,59{OGfQlO'#IdOGyQ`O'#JtOIxQ!fO'#JtO+}QlO'#JtOJPQ`O,5:ROJgQ`O'#EpOJtQ`O'#KTOKPQ`O'#KSOKPQ`O'#KSOKXQ`O,5;^OK^Q`O'#KROOQ!0Ln,5:^,5:^OKeQlO,5:^OMcQ!0MxO,5:fONSQ`O,5:nONmQ!0LrO'#KQONtQ`O'#KPO9eQ`O'#KPO! YQ`O'#KPO! bQ`O,5;]O! gQ`O'#KPO!#lQ!fO'#JsOOQ!0Lh'#Ci'#CiO%[QlO'#ESO!$[Q!fO,5:sOOQS'#Jz'#JzOOQO-E<j-E<jO9kQ`O,5=_O!$rQ`O,5=_O!$wQlO,5;ZO!&zQMhO'#EkO!(eQ`O,5;ZO!(jQlO'#DyO!(tQpO,5;dO!(|QpO,5;dO%[QlO,5;dOOQ['#FT'#FTOOQ['#FV'#FVO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eOOQ['#FZ'#FZO!)[QlO,5;tOOQ!0Lf,5;y,5;yOOQ!0Lf,5;z,5;zOOQ!0Lf,5;|,5;|O%[QlO'#IpO!+_Q!0LrO,5<iO%[QlO,5;eO!&zQMhO,5;eO!+|QMhO,5;eO!-nQMhO'#E^O%[QlO,5;wOOQ!0Lf,5;{,5;{O!-uQ,UO'#FjO!.rQ,UO'#KXO!.^Q,UO'#KXO!.yQ,UO'#KXOOQO'#KX'#KXO!/_Q,UO,5<SOOOW,5<`,5<`O!/pQlO'#FvOOOW'#Io'#IoO7VO7dO,5<QO!/wQ,UO'#FxOOQ!0Lf,5<Q,5<QO!0hQ$IUO'#CyOOQ!0Lh'#C}'#C}O!0{O#@ItO'#DRO!1iQMjO,5<eO!1pQ`O,5<hO!3YQ(CWO'#GXO!3jQ`O'#GYO!3oQ`O'#GYO!5_Q(CWO'#G^O!6dQpO'#GbOOQO'#Gn'#GnO!,TQMhO'#GmOOQO'#Gp'#GpO!,TQMhO'#GoO!7VQ$IUO'#JlOOQ!0Lh'#Jl'#JlO!7aQ`O'#JkO!7oQ`O'#JjO!7wQ`O'#CuOOQ!0Lh'#C{'#C{O!8YQ`O'#C}OOQ!0Lh'#DV'#DVOOQ!0Lh'#DX'#DXO!8_Q`O,5<eO1SQ`O'#DZO!,TQMhO'#GPO!,TQMhO'#GRO!8gQ`O'#GTO!8lQ`O'#GUO!3oQ`O'#G[O!,TQMhO'#GaO<]Q`O'#JkO!8qQ`O'#EqO!9`Q`O,5<gOOQ!0Lb'#Cr'#CrO!9hQ`O'#ErO!:bQpO'#EsOOQ!0Lb'#KR'#KRO!:iQ!0LrO'#KaO9uQ!0LrO,5=cO`QlO,5>tOOQ['#Jh'#JhOOQ[,5>u,5>uOOQ[-E<]-E<]O!<hQ!0MxO,5:bO!:]QpO,5:`O!?RQ!0MxO,5:jO%[QlO,5:jO!AiQ!0MxO,5:lOOQO,5@z,5@zO!BYQMhO,5=_O!BhQ!0LrO'#JiO9`Q`O'#JiO!ByQ!0LrO,59ZO!CUQpO,59ZO!C^QMhO,59ZO:dQMhO,59ZO!CiQ`O,5;ZO!CqQ`O'#HbO!DVQ`O'#KdO%[QlO,5;}O!:]QpO,5<PO!D_Q`O,5=zO!DdQ`O,5=zO!DiQ`O,5=zO!DwQ`O,5=zO9uQ!0LrO,5=zO<]Q`O,5=jOOQO'#Cy'#CyO!EOQpO,5=gO!EWQMhO,5=hO!EcQ`O,5=jO!EhQ!bO,5=mO!EpQ`O'#K`O?YQ`O'#HWO9kQ`O'#HYO!EuQ`O'#HYO:dQMhO'#H[O!EzQ`O'#H[OOQ[,5=p,5=pO!FPQ`O'#H]O!FbQ`O'#CoO!FgQ`O,59PO!FqQ`O,59PO!HvQlO,59POOQ[,59P,59PO!IWQ!0LrO,59PO%[QlO,59PO!KcQlO'#HeOOQ['#Hf'#HfOOQ['#Hg'#HgO`QlO,5=}O!KyQ`O,5=}O`QlO,5>TO`QlO,5>VO!LOQ`O,5>XO`QlO,5>ZO!LTQ`O,5>^O!LYQlO,5>dOOQ[,5>j,5>jO%[QlO,5>jO9uQ!0LrO,5>lOOQ[,5>n,5>nO#!dQ`O,5>nOOQ[,5>p,5>pO#!dQ`O,5>pOOQ[,5>r,5>rO##QQpO'#D_O%[QlO'#JvO##sQpO'#JvO##}QpO'#DmO#$`QpO'#DmO#&qQlO'#DmO#&xQ`O'#JuO#'QQ`O,5:WO#'VQ`O'#EtO#'eQ`O'#KUO#'mQ`O,5;_O#'rQpO'#DmO#(PQpO'#EVOOQ!0Lf,5:o,5:oO%[QlO,5:oO#(WQ`O,5:oO?YQ`O,5;YO!CUQpO,5;YO!C^QMhO,5;YO:dQMhO,5;YO#(`Q`O,5@bO#(eQ07dO,5:sOOQO-E<f-E<fO#)kQ!0MSO,5;RODWQpO,5:rO#)uQpO,5:rODWQpO,5;RO!ByQ!0LrO,5:rOOQ!0Lb'#Ej'#EjOOQO,5;R,5;RO%[QlO,5;RO#*SQ!0LrO,5;RO#*_Q!0LrO,5;RO!CUQpO,5:rOOQO,5;X,5;XO#*mQ!0LrO,5;RPOOO'#I^'#I^P#+RO&2DjO,58|POOO,58|,58|OOOO-E<^-E<^OOQ!0Lh1G.p1G.pOOOO-E<_-E<_OOOO,59},59}O#+^Q!bO,59}OOOO-E<a-E<aOOQ!0Lf1G/g1G/gO#+cQ!fO,5?OO+}QlO,5?OOOQO,5?U,5?UO#+mQlO'#IdOOQO-E<b-E<bO#+zQ`O,5@`O#,SQ!fO,5@`O#,ZQ`O,5@nOOQ!0Lf1G/m1G/mO%[QlO,5@oO#,cQ`O'#IjOOQO-E<h-E<hO#,ZQ`O,5@nOOQ!0Lb1G0x1G0xOOQ!0Ln1G/x1G/xOOQ!0Ln1G0Y1G0YO%[QlO,5@lO#,wQ!0LrO,5@lO#-YQ!0LrO,5@lO#-aQ`O,5@kO9eQ`O,5@kO#-iQ`O,5@kO#-wQ`O'#ImO#-aQ`O,5@kOOQ!0Lb1G0w1G0wO!(tQpO,5:uO!)PQpO,5:uOOQS,5:w,5:wO#.iQdO,5:wO#.qQMhO1G2yO9kQ`O1G2yOOQ!0Lf1G0u1G0uO#/PQ!0MxO1G0uO#0UQ!0MvO,5;VOOQ!0Lh'#GW'#GWO#0rQ!0MzO'#JlO!$wQlO1G0uO#2}Q!fO'#JwO%[QlO'#JwO#3XQ`O,5:eOOQ!0Lh'#D_'#D_OOQ!0Lf1G1O1G1OO%[QlO1G1OOOQ!0Lf1G1f1G1fO#3^Q`O1G1OO#5rQ!0MxO1G1PO#5yQ!0MxO1G1PO#8aQ!0MxO1G1PO#8hQ!0MxO1G1PO#;OQ!0MxO1G1PO#=fQ!0MxO1G1PO#=mQ!0MxO1G1PO#=tQ!0MxO1G1PO#@[Q!0MxO1G1PO#@cQ!0MxO1G1PO#BpQ?MtO'#CiO#DkQ?MtO1G1`O#DrQ?MtO'#JsO#EVQ!0MxO,5?[OOQ!0Lb-E<n-E<nO#GdQ!0MxO1G1PO#HaQ!0MzO1G1POOQ!0Lf1G1P1G1PO#IdQMjO'#J|O#InQ`O,5:xO#IsQ!0MxO1G1cO#JgQ,UO,5<WO#JoQ,UO,5<XO#JwQ,UO'#FoO#K`Q`O'#FnOOQO'#KY'#KYOOQO'#In'#InO#KeQ,UO1G1nOOQ!0Lf1G1n1G1nOOOW1G1y1G1yO#KvQ?MtO'#JrO#LQQ`O,5<bO!)[QlO,5<bOOOW-E<m-E<mOOQ!0Lf1G1l1G1lO#LVQpO'#KXOOQ!0Lf,5<d,5<dO#L_QpO,5<dO#LdQMhO'#DTOOOO'#Ib'#IbO#LkO#@ItO,59mOOQ!0Lh,59m,59mO%[QlO1G2PO!8lQ`O'#IrO#LvQ`O,5<zOOQ!0Lh,5<w,5<wO!,TQMhO'#IuO#MdQMjO,5=XO!,TQMhO'#IwO#NVQMjO,5=ZO!&zQMhO,5=]OOQO1G2S1G2SO#NaQ!dO'#CrO#NtQ(CWO'#ErO$ |QpO'#GbO$!dQ!dO,5<sO$!kQ`O'#K[O9eQ`O'#K[O$!yQ`O,5<uO$#aQ!dO'#C{O!,TQMhO,5<tO$#kQ`O'#GZO$$PQ`O,5<tO$$UQ!dO'#GWO$$cQ!dO'#K]O$$mQ`O'#K]O!&zQMhO'#K]O$$rQ`O,5<xO$$wQlO'#JvO$%RQpO'#GcO#$`QpO'#GcO$%dQ`O'#GgO!3oQ`O'#GkO$%iQ!0LrO'#ItO$%tQpO,5<|OOQ!0Lp,5<|,5<|O$%{QpO'#GcO$&YQpO'#GdO$&kQpO'#GdO$&pQMjO,5=XO$'QQMjO,5=ZOOQ!0Lh,5=^,5=^O!,TQMhO,5@VO!,TQMhO,5@VO$'bQ`O'#IyO$'vQ`O,5@UO$(OQ`O,59aOOQ!0Lh,59i,59iO$(TQ`O,5@VO$)TQ$IYO,59uOOQ!0Lh'#Jp'#JpO$)vQMjO,5<kO$*iQMjO,5<mO@zQ`O,5<oOOQ!0Lh,5<p,5<pO$*sQ`O,5<vO$*xQMjO,5<{O$+YQ`O'#KPO!$wQlO1G2RO$+_Q`O1G2RO9eQ`O'#KSO9eQ`O'#EtO%[QlO'#EtO9eQ`O'#I{O$+dQ!0LrO,5@{OOQ[1G2}1G2}OOQ[1G4`1G4`OOQ!0Lf1G/|1G/|OOQ!0Lf1G/z1G/zO$-fQ!0MxO1G0UOOQ[1G2y1G2yO!&zQMhO1G2yO%[QlO1G2yO#.tQ`O1G2yO$/jQMhO'#EkOOQ!0Lb,5@T,5@TO$/wQ!0LrO,5@TOOQ[1G.u1G.uO!ByQ!0LrO1G.uO!CUQpO1G.uO!C^QMhO1G.uO$0YQ`O1G0uO$0_Q`O'#CiO$0jQ`O'#KeO$0rQ`O,5=|O$0wQ`O'#KeO$0|Q`O'#KeO$1[Q`O'#JRO$1jQ`O,5AOO$1rQ!fO1G1iOOQ!0Lf1G1k1G1kO9kQ`O1G3fO@zQ`O1G3fO$1yQ`O1G3fO$2OQ`O1G3fO!DiQ`O1G3fO9uQ!0LrO1G3fOOQ[1G3f1G3fO!EcQ`O1G3UO!&zQMhO1G3RO$2TQ`O1G3ROOQ[1G3S1G3SO!&zQMhO1G3SO$2YQ`O1G3SO$2bQpO'#HQOOQ[1G3U1G3UO!6_QpO'#I}O!EhQ!bO1G3XOOQ[1G3X1G3XOOQ[,5=r,5=rO$2jQMhO,5=tO9kQ`O,5=tO$%dQ`O,5=vO9`Q`O,5=vO!CUQpO,5=vO!C^QMhO,5=vO:dQMhO,5=vO$2xQ`O'#KcO$3TQ`O,5=wOOQ[1G.k1G.kO$3YQ!0LrO1G.kO@zQ`O1G.kO$3eQ`O1G.kO9uQ!0LrO1G.kO$5mQ!fO,5AQO$5zQ`O,5AQO9eQ`O,5AQO$6VQlO,5>PO$6^Q`O,5>POOQ[1G3i1G3iO`QlO1G3iOOQ[1G3o1G3oOOQ[1G3q1G3qO?TQ`O1G3sO$6cQlO1G3uO$:gQlO'#HtOOQ[1G3x1G3xO$:tQ`O'#HzO?YQ`O'#H|OOQ[1G4O1G4OO$:|QlO1G4OO9uQ!0LrO1G4UOOQ[1G4W1G4WOOQ!0Lb'#G_'#G_O9uQ!0LrO1G4YO9uQ!0LrO1G4[O$?TQ`O,5@bO!)[QlO,5;`O9eQ`O,5;`O?YQ`O,5:XO!)[QlO,5:XO!CUQpO,5:XO$?YQ?MtO,5:XOOQO,5;`,5;`O$?dQpO'#IeO$?zQ`O,5@aOOQ!0Lf1G/r1G/rO$@SQpO'#IkO$@^Q`O,5@pOOQ!0Lb1G0y1G0yO#$`QpO,5:XOOQO'#Ig'#IgO$@fQpO,5:qOOQ!0Ln,5:q,5:qO#(ZQ`O1G0ZOOQ!0Lf1G0Z1G0ZO%[QlO1G0ZOOQ!0Lf1G0t1G0tO?YQ`O1G0tO!CUQpO1G0tO!C^QMhO1G0tOOQ!0Lb1G5|1G5|O!ByQ!0LrO1G0^OOQO1G0m1G0mO%[QlO1G0mO$@mQ!0LrO1G0mO$@xQ!0LrO1G0mO!CUQpO1G0^ODWQpO1G0^O$AWQ!0LrO1G0mOOQO1G0^1G0^O$AlQ!0MxO1G0mPOOO-E<[-E<[POOO1G.h1G.hOOOO1G/i1G/iO$AvQ!bO,5<iO$BOQ!fO1G4jOOQO1G4p1G4pO%[QlO,5?OO$BYQ`O1G5zO$BbQ`O1G6YO$BjQ!fO1G6ZO9eQ`O,5?UO$BtQ!0MxO1G6WO%[QlO1G6WO$CUQ!0LrO1G6WO$CgQ`O1G6VO$CgQ`O1G6VO9eQ`O1G6VO$CoQ`O,5?XO9eQ`O,5?XOOQO,5?X,5?XO$DTQ`O,5?XO$+YQ`O,5?XOOQO-E<k-E<kOOQS1G0a1G0aOOQS1G0c1G0cO#.lQ`O1G0cOOQ[7+(e7+(eO!&zQMhO7+(eO%[QlO7+(eO$DcQ`O7+(eO$DnQMhO7+(eO$D|Q!0MzO,5=XO$GXQ!0MzO,5=ZO$IdQ!0MzO,5=XO$KuQ!0MzO,5=ZO$NWQ!0MzO,59uO%!]Q!0MzO,5<kO%$hQ!0MzO,5<mO%&sQ!0MzO,5<{OOQ!0Lf7+&a7+&aO%)UQ!0MxO7+&aO%)xQlO'#IfO%*VQ`O,5@cO%*_Q!fO,5@cOOQ!0Lf1G0P1G0PO%*iQ`O7+&jOOQ!0Lf7+&j7+&jO%*nQ?MtO,5:fO%[QlO7+&zO%*xQ?MtO,5:bO%+VQ?MtO,5:jO%+aQ?MtO,5:lO%+kQMhO'#IiO%+uQ`O,5@hOOQ!0Lh1G0d1G0dOOQO1G1r1G1rOOQO1G1s1G1sO%+}Q!jO,5<ZO!)[QlO,5<YOOQO-E<l-E<lOOQ!0Lf7+'Y7+'YOOOW7+'e7+'eOOOW1G1|1G1|O%,YQ`O1G1|OOQ!0Lf1G2O1G2OOOOO,59o,59oO%,_Q!dO,59oOOOO-E<`-E<`OOQ!0Lh1G/X1G/XO%,fQ!0MxO7+'kOOQ!0Lh,5?^,5?^O%-YQMhO1G2fP%-aQ`O'#IrPOQ!0Lh-E<p-E<pO%-}QMjO,5?aOOQ!0Lh-E<s-E<sO%.pQMjO,5?cOOQ!0Lh-E<u-E<uO%.zQ!dO1G2wO%/RQ!dO'#CrO%/iQMhO'#KSO$$wQlO'#JvOOQ!0Lh1G2_1G2_O%/sQ`O'#IqO%0[Q`O,5@vO%0[Q`O,5@vO%0dQ`O,5@vO%0oQ`O,5@vOOQO1G2a1G2aO%0}QMjO1G2`O$+YQ`O'#K[O!,TQMhO1G2`O%1_Q(CWO'#IsO%1lQ`O,5@wO!&zQMhO,5@wO%1tQ!dO,5@wOOQ!0Lh1G2d1G2dO%4UQ!fO'#CiO%4`Q`O,5=POOQ!0Lb,5<},5<}O%4hQpO,5<}OOQ!0Lb,5=O,5=OOCwQ`O,5<}O%4sQpO,5<}OOQ!0Lb,5=R,5=RO$+YQ`O,5=VOOQO,5?`,5?`OOQO-E<r-E<rOOQ!0Lp1G2h1G2hO#$`QpO,5<}O$$wQlO,5=PO%5RQ`O,5=OO%5^QpO,5=OO!,TQMhO'#IuO%6WQMjO1G2sO!,TQMhO'#IwO%6yQMjO1G2uO%7TQMjO1G5qO%7_QMjO1G5qOOQO,5?e,5?eOOQO-E<w-E<wOOQO1G.{1G.{O!,TQMhO1G5qO!,TQMhO1G5qO!:]QpO,59wO%[QlO,59wOOQ!0Lh,5<j,5<jO%7lQ`O1G2ZO!,TQMhO1G2bO%7qQ!0MxO7+'mOOQ!0Lf7+'m7+'mO!$wQlO7+'mO%8eQ`O,5;`OOQ!0Lb,5?g,5?gOOQ!0Lb-E<y-E<yO%8jQ!dO'#K^O#(ZQ`O7+(eO4UQ!fO7+(eO$DfQ`O7+(eO%8tQ!0MvO'#CiO%9XQ!0MvO,5=SO%9lQ`O,5=SO%9tQ`O,5=SOOQ!0Lb1G5o1G5oOOQ[7+$a7+$aO!ByQ!0LrO7+$aO!CUQpO7+$aO!$wQlO7+&aO%9yQ`O'#JQO%:bQ`O,5APOOQO1G3h1G3hO9kQ`O,5APO%:bQ`O,5APO%:jQ`O,5APOOQO,5?m,5?mOOQO-E=P-E=POOQ!0Lf7+'T7+'TO%:oQ`O7+)QO9uQ!0LrO7+)QO9kQ`O7+)QO@zQ`O7+)QO%:tQ`O7+)QOOQ[7+)Q7+)QOOQ[7+(p7+(pO%:yQ!0MvO7+(mO!&zQMhO7+(mO!E^Q`O7+(nOOQ[7+(n7+(nO!&zQMhO7+(nO%;TQ`O'#KbO%;`Q`O,5=lOOQO,5?i,5?iOOQO-E<{-E<{OOQ[7+(s7+(sO%<rQpO'#HZOOQ[1G3`1G3`O!&zQMhO1G3`O%[QlO1G3`O%<yQ`O1G3`O%=UQMhO1G3`O9uQ!0LrO1G3bO$%dQ`O1G3bO9`Q`O1G3bO!CUQpO1G3bO!C^QMhO1G3bO%=dQ`O'#JPO%=xQ`O,5@}O%>QQpO,5@}OOQ!0Lb1G3c1G3cOOQ[7+$V7+$VO@zQ`O7+$VO9uQ!0LrO7+$VO%>]Q`O7+$VO%[QlO1G6lO%[QlO1G6mO%>bQ!0LrO1G6lO%>lQlO1G3kO%>sQ`O1G3kO%>xQlO1G3kOOQ[7+)T7+)TO9uQ!0LrO7+)_O`QlO7+)aOOQ['#Kh'#KhOOQ['#JS'#JSO%?PQlO,5>`OOQ[,5>`,5>`O%[QlO'#HuO%?^Q`O'#HwOOQ[,5>f,5>fO9eQ`O,5>fOOQ[,5>h,5>hOOQ[7+)j7+)jOOQ[7+)p7+)pOOQ[7+)t7+)tOOQ[7+)v7+)vO%?cQpO1G5|O%?}Q?MtO1G0zO%@XQ`O1G0zOOQO1G/s1G/sO%@dQ?MtO1G/sO?YQ`O1G/sO!)[QlO'#DmOOQO,5?P,5?POOQO-E<c-E<cOOQO,5?V,5?VOOQO-E<i-E<iO!CUQpO1G/sOOQO-E<e-E<eOOQ!0Ln1G0]1G0]OOQ!0Lf7+%u7+%uO#(ZQ`O7+%uOOQ!0Lf7+&`7+&`O?YQ`O7+&`O!CUQpO7+&`OOQO7+%x7+%xO$AlQ!0MxO7+&XOOQO7+&X7+&XO%[QlO7+&XO%@nQ!0LrO7+&XO!ByQ!0LrO7+%xO!CUQpO7+%xO%@yQ!0LrO7+&XO%AXQ!0MxO7++rO%[QlO7++rO%AiQ`O7++qO%AiQ`O7++qOOQO1G4s1G4sO9eQ`O1G4sO%AqQ`O1G4sOOQS7+%}7+%}O#(ZQ`O<<LPO4UQ!fO<<LPO%BPQ`O<<LPOOQ[<<LP<<LPO!&zQMhO<<LPO%[QlO<<LPO%BXQ`O<<LPO%BdQ!0MzO,5?aO%DoQ!0MzO,5?cO%FzQ!0MzO1G2`O%I]Q!0MzO1G2sO%KhQ!0MzO1G2uO%MsQ!fO,5?QO%[QlO,5?QOOQO-E<d-E<dO%M}Q`O1G5}OOQ!0Lf<<JU<<JUO%NVQ?MtO1G0uO&!^Q?MtO1G1PO&!eQ?MtO1G1PO&$fQ?MtO1G1PO&$mQ?MtO1G1PO&&nQ?MtO1G1PO&(oQ?MtO1G1PO&(vQ?MtO1G1PO&(}Q?MtO1G1PO&+OQ?MtO1G1PO&+VQ?MtO1G1PO&+^Q!0MxO<<JfO&-UQ?MtO1G1PO&.RQ?MvO1G1PO&/UQ?MvO'#JlO&1[Q?MtO1G1cO&1iQ?MtO1G0UO&1sQMjO,5?TOOQO-E<g-E<gO!)[QlO'#FqOOQO'#KZ'#KZOOQO1G1u1G1uO&1}Q`O1G1tO&2SQ?MtO,5?[OOOW7+'h7+'hOOOO1G/Z1G/ZO&2^Q!dO1G4xOOQ!0Lh7+(Q7+(QP!&zQMhO,5?^O!,TQMhO7+(cO&2eQ`O,5?]O9eQ`O,5?]O$+YQ`O,5?]OOQO-E<o-E<oO&2sQ`O1G6bO&2sQ`O1G6bO&2{Q`O1G6bO&3WQMjO7+'zO&3hQ!dO,5?_O&3rQ`O,5?_O!&zQMhO,5?_OOQO-E<q-E<qO&3wQ!dO1G6cO&4RQ`O1G6cO&4ZQ`O1G2kO!&zQMhO1G2kOOQ!0Lb1G2i1G2iOOQ!0Lb1G2j1G2jO%4hQpO1G2iO!CUQpO1G2iOCwQ`O1G2iOOQ!0Lb1G2q1G2qO&4`QpO1G2iO&4nQ`O1G2kO$+YQ`O1G2jOCwQ`O1G2jO$$wQlO1G2kO&4vQ`O1G2jO&5jQMjO,5?aOOQ!0Lh-E<t-E<tO&6]QMjO,5?cOOQ!0Lh-E<v-E<vO!,TQMhO7++]O&6gQMjO7++]O&6qQMjO7++]OOQ!0Lh1G/c1G/cO&7OQ`O1G/cOOQ!0Lh7+'u7+'uO&7TQMjO7+'|O&7eQ!0MxO<<KXOOQ!0Lf<<KX<<KXO&8XQ`O1G0zO!&zQMhO'#IzO&8^Q`O,5@xO&:`Q!fO<<LPO!&zQMhO1G2nO&:gQ!0LrO1G2nOOQ[<<G{<<G{O!ByQ!0LrO<<G{O&:xQ!0MxO<<I{OOQ!0Lf<<I{<<I{OOQO,5?l,5?lO&;lQ`O,5?lO&;qQ`O,5?lOOQO-E=O-E=OO&<PQ`O1G6kO&<PQ`O1G6kO9kQ`O1G6kO@zQ`O<<LlOOQ[<<Ll<<LlO&<XQ`O<<LlO9uQ!0LrO<<LlO9kQ`O<<LlOOQ[<<LX<<LXO%:yQ!0MvO<<LXOOQ[<<LY<<LYO!E^Q`O<<LYO&<^QpO'#I|O&<iQ`O,5@|O!)[QlO,5@|OOQ[1G3W1G3WOOQO'#JO'#JOO9uQ!0LrO'#JOO&<qQpO,5=uOOQ[,5=u,5=uO&<xQpO'#EgO&=PQpO'#GeO&=UQ`O7+(zO&=ZQ`O7+(zOOQ[7+(z7+(zO!&zQMhO7+(zO%[QlO7+(zO&=cQ`O7+(zOOQ[7+(|7+(|O9uQ!0LrO7+(|O$%dQ`O7+(|O9`Q`O7+(|O!CUQpO7+(|O&=nQ`O,5?kOOQO-E<}-E<}OOQO'#H^'#H^O&=yQ`O1G6iO9uQ!0LrO<<GqOOQ[<<Gq<<GqO@zQ`O<<GqO&>RQ`O7+,WO&>WQ`O7+,XO%[QlO7+,WO%[QlO7+,XOOQ[7+)V7+)VO&>]Q`O7+)VO&>bQlO7+)VO&>iQ`O7+)VOOQ[<<Ly<<LyOOQ[<<L{<<L{OOQ[-E=Q-E=QOOQ[1G3z1G3zO&>nQ`O,5>aOOQ[,5>c,5>cO&>sQ`O1G4QO9eQ`O7+&fO!)[QlO7+&fOOQO7+%_7+%_O&>xQ?MtO1G6ZO?YQ`O7+%_OOQ!0Lf<<Ia<<IaOOQ!0Lf<<Iz<<IzO?YQ`O<<IzOOQO<<Is<<IsO$AlQ!0MxO<<IsO%[QlO<<IsOOQO<<Id<<IdO!ByQ!0LrO<<IdO&?SQ!0LrO<<IsO&?_Q!0MxO<= ^O&?oQ`O<= ]OOQO7+*_7+*_O9eQ`O7+*_OOQ[ANAkANAkO&?wQ!fOANAkO!&zQMhOANAkO#(ZQ`OANAkO4UQ!fOANAkO&@OQ`OANAkO%[QlOANAkO&@WQ!0MzO7+'zO&BiQ!0MzO,5?aO&DtQ!0MzO,5?cO&GPQ!0MzO7+'|O&IbQ!fO1G4lO&IlQ?MtO7+&aO&KpQ?MvO,5=XO&MwQ?MvO,5=ZO&NXQ?MvO,5=XO&NiQ?MvO,5=ZO&NyQ?MvO,59uO'#PQ?MvO,5<kO'%SQ?MvO,5<mO''hQ?MvO,5<{O')^Q?MtO7+'kO')kQ?MtO7+'mO')xQ`O,5<]OOQO7+'`7+'`OOQ!0Lh7+*d7+*dO')}QMjO<<K}OOQO1G4w1G4wO'*UQ`O1G4wO'*aQ`O1G4wO'*oQ`O7++|O'*oQ`O7++|O!&zQMhO1G4yO'*wQ!dO1G4yO'+RQ`O7++}O'+ZQ`O7+(VO'+fQ!dO7+(VOOQ!0Lb7+(T7+(TOOQ!0Lb7+(U7+(UO!CUQpO7+(TOCwQ`O7+(TO'+pQ`O7+(VO!&zQMhO7+(VO$+YQ`O7+(UO'+uQ`O7+(VOCwQ`O7+(UO'+}QMjO<<NwO!,TQMhO<<NwOOQ!0Lh7+$}7+$}O',XQ!dO,5?fOOQO-E<x-E<xO',cQ!0MvO7+(YO!&zQMhO7+(YOOQ[AN=gAN=gO9kQ`O1G5WOOQO1G5W1G5WO',sQ`O1G5WO',xQ`O7+,VO',xQ`O7+,VO9uQ!0LrOANBWO@zQ`OANBWOOQ[ANBWANBWO'-QQ`OANBWOOQ[ANAsANAsOOQ[ANAtANAtO'-VQ`O,5?hOOQO-E<z-E<zO'-bQ?MtO1G6hOOQO,5?j,5?jOOQO-E<|-E<|OOQ[1G3a1G3aO'-lQ`O,5=POOQ[<<Lf<<LfO!&zQMhO<<LfO&=UQ`O<<LfO'-qQ`O<<LfO%[QlO<<LfOOQ[<<Lh<<LhO9uQ!0LrO<<LhO$%dQ`O<<LhO9`Q`O<<LhO'-yQpO1G5VO'.UQ`O7+,TOOQ[AN=]AN=]O9uQ!0LrOAN=]OOQ[<= r<= rOOQ[<= s<= sO'.^Q`O<= rO'.cQ`O<= sOOQ[<<Lq<<LqO'.hQ`O<<LqO'.mQlO<<LqOOQ[1G3{1G3{O?YQ`O7+)lO'.tQ`O<<JQO'/PQ?MtO<<JQOOQO<<Hy<<HyOOQ!0LfAN?fAN?fOOQOAN?_AN?_O$AlQ!0MxOAN?_OOQOAN?OAN?OO%[QlOAN?_OOQO<<My<<MyOOQ[G27VG27VO!&zQMhOG27VO#(ZQ`OG27VO'/ZQ!fOG27VO4UQ!fOG27VO'/bQ`OG27VO'/jQ?MtO<<JfO'/wQ?MvO1G2`O'1mQ?MvO,5?aO'3pQ?MvO,5?cO'5sQ?MvO1G2sO'7vQ?MvO1G2uO'9yQ?MtO<<KXO':WQ?MtO<<I{OOQO1G1w1G1wO!,TQMhOANAiOOQO7+*c7+*cO':eQ`O7+*cO':pQ`O<= hO':xQ!dO7+*eOOQ!0Lb<<Kq<<KqO$+YQ`O<<KqOCwQ`O<<KqO';SQ`O<<KqO!&zQMhO<<KqOOQ!0Lb<<Ko<<KoO!CUQpO<<KoO';_Q!dO<<KqOOQ!0Lb<<Kp<<KpO';iQ`O<<KqO!&zQMhO<<KqO$+YQ`O<<KpO';nQMjOANDcO';xQ!0MvO<<KtOOQO7+*r7+*rO9kQ`O7+*rO'<YQ`O<= qOOQ[G27rG27rO9uQ!0LrOG27rO@zQ`OG27rO!)[QlO1G5SO'<bQ`O7+,SO'<jQ`O1G2kO&=UQ`OANBQOOQ[ANBQANBQO!&zQMhOANBQO'<oQ`OANBQOOQ[ANBSANBSO9uQ!0LrOANBSO$%dQ`OANBSOOQO'#H_'#H_OOQO7+*q7+*qOOQ[G22wG22wOOQ[ANE^ANE^OOQ[ANE_ANE_OOQ[ANB]ANB]O'<wQ`OANB]OOQ[<<MW<<MWO!)[QlOAN?lOOQOG24yG24yO$AlQ!0MxOG24yO#(ZQ`OLD,qOOQ[LD,qLD,qO!&zQMhOLD,qO'<|Q!fOLD,qO'=TQ?MvO7+'zO'>yQ?MvO,5?aO'@|Q?MvO,5?cO'CPQ?MvO7+'|O'DuQMjOG27TOOQO<<M}<<M}OOQ!0LbANA]ANA]O$+YQ`OANA]OCwQ`OANA]O'EVQ!dOANA]OOQ!0LbANAZANAZO'E^Q`OANA]O!&zQMhOANA]O'EiQ!dOANA]OOQ!0LbANA[ANA[OOQO<<N^<<N^OOQ[LD-^LD-^O9uQ!0LrOLD-^O'EsQ?MtO7+*nOOQO'#Gf'#GfOOQ[G27lG27lO&=UQ`OG27lO!&zQMhOG27lOOQ[G27nG27nO9uQ!0LrOG27nOOQ[G27wG27wO'E}Q?MtOG25WOOQOLD*eLD*eOOQ[!$(!]!$(!]O#(ZQ`O!$(!]O!&zQMhO!$(!]O'FXQ!0MzOG27TOOQ!0LbG26wG26wO$+YQ`OG26wO'HjQ`OG26wOCwQ`OG26wO'HuQ!dOG26wO!&zQMhOG26wOOQ[!$(!x!$(!xOOQ[LD-WLD-WO&=UQ`OLD-WOOQ[LD-YLD-YOOQ[!)9Ew!)9EwO#(ZQ`O!)9EwOOQ!0LbLD,cLD,cO$+YQ`OLD,cOCwQ`OLD,cO'H|Q`OLD,cO'IXQ!dOLD,cOOQ[!$(!r!$(!rOOQ[!.K;c!.K;cO'I`Q?MvOG27TOOQ!0Lb!$( }!$( }O$+YQ`O!$( }OCwQ`O!$( }O'KUQ`O!$( }OOQ!0Lb!)9Ei!)9EiO$+YQ`O!)9EiOCwQ`O!)9EiOOQ!0Lb!.K;T!.K;TO$+YQ`O!.K;TOOQ!0Lb!4/0o!4/0oO!)[QlO'#DzO1PQ`O'#EXO'KaQ!fO'#JrO'KhQ!L^O'#DvO'KoQlO'#EOO'KvQ!fO'#CiO'N^Q!fO'#CiO!)[QlO'#EQO'NnQlO,5;ZO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO'#IpO(!qQ`O,5<iO!)[QlO,5;eO(!yQMhO,5;eO($dQMhO,5;eO!)[QlO,5;wO!&zQMhO'#GmO(!yQMhO'#GmO!&zQMhO'#GoO(!yQMhO'#GoO1SQ`O'#DZO1SQ`O'#DZO!&zQMhO'#GPO(!yQMhO'#GPO!&zQMhO'#GRO(!yQMhO'#GRO!&zQMhO'#GaO(!yQMhO'#GaO!)[QlO,5:jO($kQpO'#D_O($uQpO'#JvO!)[QlO,5@oO'NnQlO1G0uO(%PQ?MtO'#CiO!)[QlO1G2PO!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO(%ZQ!dO'#CrO!&zQMhO,5<tO(!yQMhO,5<tO'NnQlO1G2RO!)[QlO7+&zO!&zQMhO1G2`O(!yQMhO1G2`O!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO!&zQMhO1G2bO(!yQMhO1G2bO'NnQlO7+'mO'NnQlO7+&aO!&zQMhOANAiO(!yQMhOANAiO(%nQ`O'#EoO(%sQ`O'#EoO(%{Q`O'#F]O(&QQ`O'#EyO(&VQ`O'#KTO(&bQ`O'#KRO(&mQ`O,5;ZO(&rQMjO,5<eO(&yQ`O'#GYO('OQ`O'#GYO('TQ`O,5<eO(']Q`O,5<gO('eQ`O,5;ZO('mQ?MtO1G1`O('tQ`O,5<tO('yQ`O,5<tO((OQ`O,5<vO((TQ`O,5<vO((YQ`O1G2RO((_Q`O1G0uO((dQMjO<<K}O((kQMjO<<K}O((rQMhO'#F|O9`Q`O'#F{OAuQ`O'#EnO!)[QlO,5;tO!3oQ`O'#GYO!3oQ`O'#GYO!3oQ`O'#G[O!3oQ`O'#G[O!,TQMhO7+(cO!,TQMhO7+(cO%.zQ!dO1G2wO%.zQ!dO1G2wO!&zQMhO,5=]O!&zQMhO,5=]",
        stateData: "()x~O'|OS'}OSTOS(ORQ~OPYOQYOSfOY!VOaqOdzOeyOl!POpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!uwO!xxO!|]O$W|O$niO%h}O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO&W!WO&^!XO&`!YO&b!ZO&d![O&g!]O&m!^O&s!_O&u!`O&w!aO&y!bO&{!cO(TSO(VTO(YUO(aVO(o[O~OWtO~P`OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa!wOs!nO!S!oO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!xO#W!pO#X!pO#[!zO#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O(O!{O~OP]XR]X[]Xa]Xj]Xr]X!Q]X!S]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X'z]X(a]X(r]X(y]X(z]X~O!g%RX~P(qO_!}O(V#PO(W!}O(X#PO~O_#QO(X#PO(Y#PO(Z#QO~Ox#SO!U#TO(b#TO(c#VO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T<ZO(VTO(YUO(aVO(o[O~O![#ZO!]#WO!Y(hP!Y(vP~P+}O!^#cO~P`OPYOQYOSfOd!jOe!iOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(VTO(YUO(aVO(o[O~Op#mO![#iO!|]O#i#lO#j#iO(T<[O!k(sP~P.iO!l#oO(T#nO~O!x#sO!|]O%h#tO~O#k#uO~O!g#vO#k#uO~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!]$_O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa(fX'z(fX'w(fX!k(fX!Y(fX!_(fX%i(fX!g(fX~P1qO#S$dO#`$eO$Q$eOP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX!_(gX%i(gX~Oa(gX'z(gX'w(gX!Y(gX!k(gXv(gX!g(gX~P4UO#`$eO~O$]$hO$_$gO$f$mO~OSfO!_$nO$i$oO$k$qO~Oh%VOj%dOk%dOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T$sO(VTO(YUO(a$uO(y$}O(z%POg(^P~Ol%[O~P7eO!l%eO~O!S%hO!_%iO(T%gO~O!g%mO~Oa%nO'z%nO~O!Q%rO~P%[O(U!lO~P%[O%n%vO~P%[Oh%VO!l%eO(T%gO(U!lO~Oe%}O!l%eO(T%gO~Oj$RO~O!_&PO(T%gO(U!lO(VTO(YUO`)WP~O!Q&SO!l&RO%j&VO&T&WO~P;SO!x#sO~O%s&YO!S)SX!_)SX(T)SX~O(T&ZO~Ol!PO!u&`O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO~Od&eOe&dO!x&bO%h&cO%{&aO~P<bOd&hOeyOl!PO!_&gO!u&`O!xxO!|]O%h}O%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO~Ob&kO#`&nO%j&iO(U!lO~P=gO!l&oO!u&sO~O!l#oO~O!_XO~Oa%nO'x&{O'z%nO~Oa%nO'x'OO'z%nO~Oa%nO'x'QO'z%nO~O'w]X!Y]Xv]X!k]X&[]X!_]X%i]X!g]X~P(qO!b'_O!c'WO!d'WO(U!lO(VTO(YUO~Os'UO!S'TO!['XO(e'SO!^(iP!^(xP~P@nOn'bO!_'`O(T%gO~Oe'gO!l%eO(T%gO~O!Q&SO!l&RO~Os!nO!S!oO!|<VO#T!pO#U!pO#W!pO#X!pO(U!lO(VTO(YUO(e!mO(o!sO~O!b'mO!c'lO!d'lO#V!pO#['nO#]'nO~PBYOa%nOh%VO!g#vO!l%eO'z%nO(r'pO~O!p'tO#`'rO~PChOs!nO!S!oO(VTO(YUO(e!mO(o!sO~O!_XOs(mX!S(mX!b(mX!c(mX!d(mX!|(mX#T(mX#U(mX#V(mX#W(mX#X(mX#[(mX#](mX(U(mX(V(mX(Y(mX(e(mX(o(mX~O!c'lO!d'lO(U!lO~PDWO(P'xO(Q'xO(R'zO~O_!}O(V'|O(W!}O(X'|O~O_#QO(X'|O(Y'|O(Z#QO~Ov(OO~P%[Ox#SO!U#TO(b#TO(c(RO~O![(TO!Y'WX!Y'^X!]'WX!]'^X~P+}O!](VO!Y(hX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!](VO!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~O!Y(hX~PHRO!Y([O~O!Y(uX!](uX!g(uX!k(uX(r(uX~O#`(uX#k#dX!^(uX~PJUO#`(]O!Y(wX!](wX~O!](^O!Y(vX~O!Y(aO~O#`$eO~PJUO!^(bO~P`OR#zO!Q#yO!S#{O!l#xO(aVOP!na[!naj!nar!na!]!na!p!na#R!na#n!na#o!na#p!na#q!na#r!na#s!na#t!na#u!na#v!na#x!na#z!na#{!na(r!na(y!na(z!na~Oa!na'z!na'w!na!Y!na!k!nav!na!_!na%i!na!g!na~PKlO!k(cO~O!g#vO#`(dO(r'pO!](tXa(tX'z(tX~O!k(tX~PNXO!S%hO!_%iO!|]O#i(iO#j(hO(T%gO~O!](jO!k(sX~O!k(lO~O!S%hO!_%iO#j(hO(T%gO~OP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~O!g#vO!k(gX~P! uOR(nO!Q(mO!l#xO#S$dO!|!{a!S!{a~O!x!{a%h!{a!_!{a#i!{a#j!{a(T!{a~P!#vO!x(rO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~O#k(xO~O![(zO!k(kP~P%[O(e(|O(o[O~O!S)OO!l#xO(e(|O(o[O~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]$_Oa$qa'z$qa'w$qa!k$qa!Y$qa!_$qa%i$qa!g$qa~Ol)dO~P!&zOh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Og(pP~P!,TO!Q)iO!g)hO!_$^X$Z$^X$]$^X$_$^X$f$^X~O!g)hO!_({X$Z({X$]({X$_({X$f({X~O!Q)iO~P!.^O!Q)iO!_({X$Z({X$]({X$_({X$f({X~O!_)kO$Z)oO$])jO$_)jO$f)pO~O![)sO~P!)[O$]$hO$_$gO$f)wO~On$zX!Q$zX#S$zX'y$zX(y$zX(z$zX~OgmXg$zXnmX!]mX#`mX~P!0SOx)yO(b)zO(c)|O~On*VO!Q*OO'y*PO(y$}O(z%PO~Og)}O~P!1WOg*WO~Oh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S*YO!_*ZO!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op*`O![*^O(T*XO!k)OP~P!1uO#k*aO~O!l*bO~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T*dO(VTO(YUO(a$uO(y$}O(z%PO~O![*gO!Y)PP~P!3tOr*sOs!nO!S*iO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO(e!mO~O!^*pO~P!5iO#S$dOn(`X!Q(`X'y(`X(y(`X(z(`X!](`X#`(`X~Og(`X$O(`X~P!6kOn*xO#`*wOg(_X!](_X~O!]*yOg(^X~Oj%dOk%dOl%dO(T&ZOg(^P~Os*|O~Og)}O(T&ZO~O!l+SO~O(T(vO~Op+WO!S%hO![#iO!_%iO!|]O#i#lO#j#iO(T%gO!k(sP~O!g#vO#k+XO~O!S%hO![+ZO!](^O!_%iO(T%gO!Y(vP~Os'[O!S+]O![+[O(VTO(YUO(e(|O~O!^(xP~P!9|O!]+^Oa)TX'z)TX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa!ja!]!ja'z!ja'w!ja!Y!ja!k!jav!ja!_!ja%i!ja!g!ja~P!:tOR#zO!Q#yO!S#{O!l#xO(aVOP!ra[!raj!rar!ra!]!ra!p!ra#R!ra#n!ra#o!ra#p!ra#q!ra#r!ra#s!ra#t!ra#u!ra#v!ra#x!ra#z!ra#{!ra(r!ra(y!ra(z!ra~Oa!ra'z!ra'w!ra!Y!ra!k!rav!ra!_!ra%i!ra!g!ra~P!=[OR#zO!Q#yO!S#{O!l#xO(aVOP!ta[!taj!tar!ta!]!ta!p!ta#R!ta#n!ta#o!ta#p!ta#q!ta#r!ta#s!ta#t!ta#u!ta#v!ta#x!ta#z!ta#{!ta(r!ta(y!ta(z!ta~Oa!ta'z!ta'w!ta!Y!ta!k!tav!ta!_!ta%i!ta!g!ta~P!?rOh%VOn+gO!_'`O%i+fO~O!g+iOa(]X!_(]X'z(]X!](]X~Oa%nO!_XO'z%nO~Oh%VO!l%eO~Oh%VO!l%eO(T%gO~O!g#vO#k(xO~Ob+tO%j+uO(T+qO(VTO(YUO!^)XP~O!]+vO`)WX~O[+zO~O`+{O~O!_&PO(T%gO(U!lO`)WP~O%j,OO~P;SOh%VO#`,SO~Oh%VOn,VO!_$|O~O!_,XO~O!Q,ZO!_XO~O%n%vO~O!x,`O~Oe,eO~Ob,fO(T#nO(VTO(YUO!^)VP~Oe%}O~O%j!QO(T&ZO~P=gO[,kO`,jO~OPYOQYOSfOdzOeyOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!iuO!lZO!oYO!pYO!qYO!svO!xxO!|]O$niO%h}O(VTO(YUO(aVO(o[O~O!_!eO!u!gO$W!kO(T!dO~P!FyO`,jOa%nO'z%nO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa,pOl!OO!uwO%l!OO%m!OO%n!OO~P!IcO!l&oO~O&^,vO~O!_,xO~O&o,zO&q,{OP&laQ&laS&laY&laa&lad&lae&lal&lap&lar&las&lat&laz&la|&la!O&la!S&la!W&la!X&la!_&la!i&la!l&la!o&la!p&la!q&la!s&la!u&la!x&la!|&la$W&la$n&la%h&la%j&la%l&la%m&la%n&la%q&la%s&la%v&la%w&la%y&la&W&la&^&la&`&la&b&la&d&la&g&la&m&la&s&la&u&la&w&la&y&la&{&la'w&la(T&la(V&la(Y&la(a&la(o&la!^&la&e&lab&la&j&la~O(T-QO~Oh!eX!]!RX!^!RX!g!RX!g!eX!l!eX#`!RX~O!]!eX!^!eX~P#!iO!g-VO#`-UOh(jX!]#hX!^#hX!g(jX!l(jX~O!](jX!^(jX~P##[Oh%VO!g-XO!l%eO!]!aX!^!aX~Os!nO!S!oO(VTO(YUO(e!mO~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(VTO(YUO(aVO(o[O~O(T=QO~P#$qO!]-]O!^(iX~O!^-_O~O!g-VO#`-UO!]#hX!^#hX~O!]-`O!^(xX~O!^-bO~O!c-cO!d-cO(U!lO~P#$`O!^-fO~P'_On-iO!_'`O~O!Y-nO~Os!{a!b!{a!c!{a!d!{a#T!{a#U!{a#V!{a#W!{a#X!{a#[!{a#]!{a(U!{a(V!{a(Y!{a(e!{a(o!{a~P!#vO!p-sO#`-qO~PChO!c-uO!d-uO(U!lO~PDWOa%nO#`-qO'z%nO~Oa%nO!g#vO#`-qO'z%nO~Oa%nO!g#vO!p-sO#`-qO'z%nO(r'pO~O(P'xO(Q'xO(R-zO~Ov-{O~O!Y'Wa!]'Wa~P!:tO![.PO!Y'WX!]'WX~P%[O!](VO!Y(ha~O!Y(ha~PHRO!](^O!Y(va~O!S%hO![.TO!_%iO(T%gO!Y'^X!]'^X~O#`.VO!](ta!k(taa(ta'z(ta~O!g#vO~P#,wO!](jO!k(sa~O!S%hO!_%iO#j.ZO(T%gO~Op.`O!S%hO![.]O!_%iO!|]O#i._O#j.]O(T%gO!]'aX!k'aX~OR.dO!l#xO~Oh%VOn.gO!_'`O%i.fO~Oa#ci!]#ci'z#ci'w#ci!Y#ci!k#civ#ci!_#ci%i#ci!g#ci~P!:tOn>]O!Q*OO'y*PO(y$}O(z%PO~O#k#_aa#_a#`#_a'z#_a!]#_a!k#_a!_#_a!Y#_a~P#/sO#k(`XP(`XR(`X[(`Xa(`Xj(`Xr(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X'z(`X(a(`X(r(`X!k(`X!Y(`X'w(`Xv(`X!_(`X%i(`X!g(`X~P!6kO!].tO!k(kX~P!:tO!k.wO~O!Y.yO~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mia#mij#mir#mi!]#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#n#mi~P#3cO#n$OO~P#3cOP$[OR#zOr$aO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO[#mia#mij#mi!]#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#r#mi~P#6QO#r$QO~P#6QOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO(aVOa#mi!]#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#v#mi~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO(aVO(z#}Oa#mi!]#mi#z#mi#{#mi'z#mi(r#mi(y#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#x$UO~P#;VO#x#mi~P#;VO#v$SO~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO(aVO(y#|O(z#}Oa#mi!]#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#z#mi~P#={O#z$WO~P#={OP]XR]X[]Xj]Xr]X!Q]X!S]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X!]]X!^]X~O$O]X~P#@jOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO#z<gO#{<hO(aVO(r$YO(y#|O(z#}O~O$O.{O~P#BwO#S$dO#`<nO$Q<nO$O(gX!^(gX~P! uOa'da!]'da'z'da'w'da!k'da!Y'dav'da!_'da%i'da!g'da~P!:tO[#mia#mij#mir#mi!]#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO(y#mi(z#mi~P#EyOn>]O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P#EyO!]/POg(pX~P!1WOg/RO~Oa$Pi!]$Pi'z$Pi'w$Pi!Y$Pi!k$Piv$Pi!_$Pi%i$Pi!g$Pi~P!:tO$]/SO$_/SO~O$]/TO$_/TO~O!g)hO#`/UO!_$cX$Z$cX$]$cX$_$cX$f$cX~O![/VO~O!_)kO$Z/XO$])jO$_)jO$f/YO~O!]<iO!^(fX~P#BwO!^/ZO~O!g)hO$f({X~O$f/]O~Ov/^O~P!&zOx)yO(b)zO(c/aO~O!S/dO~O(y$}On%aa!Q%aa'y%aa(z%aa!]%aa#`%aa~Og%aa$O%aa~P#L{O(z%POn%ca!Q%ca'y%ca(y%ca!]%ca#`%ca~Og%ca$O%ca~P#MnO!]fX!gfX!kfX!k$zX(rfX~P!0SOp%WO![/mO!](^O(T/lO!Y(vP!Y)PP~P!1uOr*sO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO~Os<}O!S/nO![+[O!^*pO(e<|O!^(xP~P$ [O!k/oO~P#/sO!]/pO!g#vO(r'pO!k)OX~O!k/uO~OnoX!QoX'yoX(yoX(zoX~O!g#vO!koX~P$#OOp/wO!S%hO![*^O!_%iO(T%gO!k)OP~O#k/xO~O!Y$zX!]$zX!g%RX~P!0SO!]/yO!Y)PX~P#/sO!g/{O~O!Y/}O~OpkO(T0OO~P.iOh%VOr0TO!g#vO!l%eO(r'pO~O!g+iO~Oa%nO!]0XO'z%nO~O!^0ZO~P!5iO!c0[O!d0[O(U!lO~P#$`Os!nO!S0]O(VTO(YUO(e!mO~O#[0_O~Og%aa!]%aa#`%aa$O%aa~P!1WOg%ca!]%ca#`%ca$O%ca~P!1WOj%dOk%dOl%dO(T&ZOg'mX!]'mX~O!]*yOg(^a~Og0hO~On0jO#`0iOg(_a!](_a~OR0kO!Q0kO!S0lO#S$dOn}a'y}a(y}a(z}a!]}a#`}a~Og}a$O}a~P$(cO!Q*OO'y*POn$sa(y$sa(z$sa!]$sa#`$sa~Og$sa$O$sa~P$)_O!Q*OO'y*POn$ua(y$ua(z$ua!]$ua#`$ua~Og$ua$O$ua~P$*QO#k0oO~Og%Ta!]%Ta#`%Ta$O%Ta~P!1WO!g#vO~O#k0rO~O!]+^Oa)Ta'z)Ta~OR#zO!Q#yO!S#{O!l#xO(aVOP!ri[!rij!rir!ri!]!ri!p!ri#R!ri#n!ri#o!ri#p!ri#q!ri#r!ri#s!ri#t!ri#u!ri#v!ri#x!ri#z!ri#{!ri(r!ri(y!ri(z!ri~Oa!ri'z!ri'w!ri!Y!ri!k!riv!ri!_!ri%i!ri!g!ri~P$+oOh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op0{O%]0|O(T0zO~P$.VO!g+iOa(]a!_(]a'z(]a!](]a~O#k1SO~O[]X!]fX!^fX~O!]1TO!^)XX~O!^1VO~O[1WO~Ob1YO(T+qO(VTO(YUO~O!_&PO(T%gO`'uX!]'uX~O!]+vO`)Wa~O!k1]O~P!:tO[1`O~O`1aO~O#`1fO~On1iO!_$|O~O(e(|O!^)UP~Oh%VOn1rO!_1oO%i1qO~O[1|O!]1zO!^)VX~O!^1}O~O`2POa%nO'z%nO~O(T#nO(VTO(YUO~O#S$dO#`$eO$Q$eOP(gXR(gX[(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~Oj2SO&[2TOa(gX~P$3pOj2SO#`$eO&[2TO~Oa2VO~P%[Oa2XO~O&e2[OP&ciQ&ciS&ciY&cia&cid&cie&cil&cip&cir&cis&cit&ciz&ci|&ci!O&ci!S&ci!W&ci!X&ci!_&ci!i&ci!l&ci!o&ci!p&ci!q&ci!s&ci!u&ci!x&ci!|&ci$W&ci$n&ci%h&ci%j&ci%l&ci%m&ci%n&ci%q&ci%s&ci%v&ci%w&ci%y&ci&W&ci&^&ci&`&ci&b&ci&d&ci&g&ci&m&ci&s&ci&u&ci&w&ci&y&ci&{&ci'w&ci(T&ci(V&ci(Y&ci(a&ci(o&ci!^&cib&ci&j&ci~Ob2bO!^2`O&j2aO~P`O!_XO!l2dO~O&q,{OP&liQ&liS&liY&lia&lid&lie&lil&lip&lir&lis&lit&liz&li|&li!O&li!S&li!W&li!X&li!_&li!i&li!l&li!o&li!p&li!q&li!s&li!u&li!x&li!|&li$W&li$n&li%h&li%j&li%l&li%m&li%n&li%q&li%s&li%v&li%w&li%y&li&W&li&^&li&`&li&b&li&d&li&g&li&m&li&s&li&u&li&w&li&y&li&{&li'w&li(T&li(V&li(Y&li(a&li(o&li!^&li&e&lib&li&j&li~O!Y2jO~O!]!aa!^!aa~P#BwOs!nO!S!oO![2pO(e!mO!]'XX!^'XX~P@nO!]-]O!^(ia~O!]'_X!^'_X~P!9|O!]-`O!^(xa~O!^2wO~P'_Oa%nO#`3QO'z%nO~Oa%nO!g#vO#`3QO'z%nO~Oa%nO!g#vO!p3UO#`3QO'z%nO(r'pO~Oa%nO'z%nO~P!:tO!]$_Ov$qa~O!Y'Wi!]'Wi~P!:tO!](VO!Y(hi~O!](^O!Y(vi~O!Y(wi!](wi~P!:tO!](ti!k(tia(ti'z(ti~P!:tO#`3WO!](ti!k(tia(ti'z(ti~O!](jO!k(si~O!S%hO!_%iO!|]O#i3]O#j3[O(T%gO~O!S%hO!_%iO#j3[O(T%gO~On3dO!_'`O%i3cO~Oh%VOn3dO!_'`O%i3cO~O#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aav%aa!_%aa%i%aa!g%aa~P#L{O#k%caP%caR%ca[%caa%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%cav%ca!_%ca%i%ca!g%ca~P#MnO#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!]%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aa#`%aav%aa!_%aa%i%aa!g%aa~P#/sO#k%caP%caR%ca[%caa%caj%car%ca!S%ca!]%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%ca#`%cav%ca!_%ca%i%ca!g%ca~P#/sO#k}aP}a[}aa}aj}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a'z}a(a}a(r}a!k}a!Y}a'w}av}a!_}a%i}a!g}a~P$(cO#k$saP$saR$sa[$saa$saj$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa'z$sa(a$sa(r$sa!k$sa!Y$sa'w$sav$sa!_$sa%i$sa!g$sa~P$)_O#k$uaP$uaR$ua[$uaa$uaj$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua'z$ua(a$ua(r$ua!k$ua!Y$ua'w$uav$ua!_$ua%i$ua!g$ua~P$*QO#k%TaP%TaR%Ta[%Taa%Taj%Tar%Ta!S%Ta!]%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta'z%Ta(a%Ta(r%Ta!k%Ta!Y%Ta'w%Ta#`%Tav%Ta!_%Ta%i%Ta!g%Ta~P#/sOa#cq!]#cq'z#cq'w#cq!Y#cq!k#cqv#cq!_#cq%i#cq!g#cq~P!:tO![3lO!]'YX!k'YX~P%[O!].tO!k(ka~O!].tO!k(ka~P!:tO!Y3oO~O$O!na!^!na~PKlO$O!ja!]!ja!^!ja~P#BwO$O!ra!^!ra~P!=[O$O!ta!^!ta~P!?rOg']X!]']X~P!,TO!]/POg(pa~OSfO!_4TO$d4UO~O!^4YO~Ov4ZO~P#/sOa$mq!]$mq'z$mq'w$mq!Y$mq!k$mqv$mq!_$mq%i$mq!g$mq~P!:tO!Y4]O~P!&zO!S4^O~O!Q*OO'y*PO(z%POn'ia(y'ia!]'ia#`'ia~Og'ia$O'ia~P%-fO!Q*OO'y*POn'ka(y'ka(z'ka!]'ka#`'ka~Og'ka$O'ka~P%.XO(r$YO~P#/sO!YfX!Y$zX!]fX!]$zX!g%RX#`fX~P!0SOp%WO(T=WO~P!1uOp4bO!S%hO![4aO!_%iO(T%gO!]'eX!k'eX~O!]/pO!k)Oa~O!]/pO!g#vO!k)Oa~O!]/pO!g#vO(r'pO!k)Oa~Og$|i!]$|i#`$|i$O$|i~P!1WO![4jO!Y'gX!]'gX~P!3tO!]/yO!Y)Pa~O!]/yO!Y)Pa~P#/sOP]XR]X[]Xj]Xr]X!Q]X!S]X!Y]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~Oj%YX!g%YX~P%2OOj4oO!g#vO~Oh%VO!g#vO!l%eO~Oh%VOr4tO!l%eO(r'pO~Or4yO!g#vO(r'pO~Os!nO!S4zO(VTO(YUO(e!mO~O(y$}On%ai!Q%ai'y%ai(z%ai!]%ai#`%ai~Og%ai$O%ai~P%5oO(z%POn%ci!Q%ci'y%ci(y%ci!]%ci#`%ci~Og%ci$O%ci~P%6bOg(_i!](_i~P!1WO#`5QOg(_i!](_i~P!1WO!k5VO~Oa$oq!]$oq'z$oq'w$oq!Y$oq!k$oqv$oq!_$oq%i$oq!g$oq~P!:tO!Y5ZO~O!]5[O!_)QX~P#/sOa$zX!_$zX%^]X'z$zX!]$zX~P!0SO%^5_OaoX!_oX'zoX!]oX~P$#OOp5`O(T#nO~O%^5_O~Ob5fO%j5gO(T+qO(VTO(YUO!]'tX!^'tX~O!]1TO!^)Xa~O[5kO~O`5lO~O[5pO~Oa%nO'z%nO~P#/sO!]5uO#`5wO!^)UX~O!^5xO~Or6OOs!nO!S*iO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!pO#W!pO#X!pO#[5}O#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O!^5|O~P%;eOn6TO!_1oO%i6SO~Oh%VOn6TO!_1oO%i6SO~Ob6[O(T#nO(VTO(YUO!]'sX!^'sX~O!]1zO!^)Va~O(VTO(YUO(e6^O~O`6bO~Oj6eO&[6fO~PNXO!k6gO~P%[Oa6iO~Oa6iO~P%[Ob2bO!^6nO&j2aO~P`O!g6pO~O!g6rOh(ji!](ji!^(ji!g(ji!l(jir(ji(r(ji~O!]#hi!^#hi~P#BwO#`6sO!]#hi!^#hi~O!]!ai!^!ai~P#BwOa%nO#`6|O'z%nO~Oa%nO!g#vO#`6|O'z%nO~O!](tq!k(tqa(tq'z(tq~P!:tO!](jO!k(sq~O!S%hO!_%iO#j7TO(T%gO~O!_'`O%i7WO~On7[O!_'`O%i7WO~O#k'iaP'iaR'ia['iaa'iaj'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia'z'ia(a'ia(r'ia!k'ia!Y'ia'w'iav'ia!_'ia%i'ia!g'ia~P%-fO#k'kaP'kaR'ka['kaa'kaj'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka'z'ka(a'ka(r'ka!k'ka!Y'ka'w'kav'ka!_'ka%i'ka!g'ka~P%.XO#k$|iP$|iR$|i[$|ia$|ij$|ir$|i!S$|i!]$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i'z$|i(a$|i(r$|i!k$|i!Y$|i'w$|i#`$|iv$|i!_$|i%i$|i!g$|i~P#/sO#k%aiP%aiR%ai[%aia%aij%air%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai'z%ai(a%ai(r%ai!k%ai!Y%ai'w%aiv%ai!_%ai%i%ai!g%ai~P%5oO#k%ciP%ciR%ci[%cia%cij%cir%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci'z%ci(a%ci(r%ci!k%ci!Y%ci'w%civ%ci!_%ci%i%ci!g%ci~P%6bO!]'Ya!k'Ya~P!:tO!].tO!k(ki~O$O#ci!]#ci!^#ci~P#BwOP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mij#mir#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#n#mi~P%NdO#n<_O~P%NdOP$[OR#zOr<kO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO[#mij#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#r#mi~P&!lO#r<aO~P&!lOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO(aVO#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#v#mi~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO(aVO(z#}O#z#mi#{#mi$O#mi(r#mi(y#mi!]#mi!^#mi~O#x<eO~P&&uO#x#mi~P&&uO#v<cO~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO(aVO(y#|O(z#}O#{#mi$O#mi(r#mi!]#mi!^#mi~O#z#mi~P&)UO#z<gO~P&)UOa#|y!]#|y'z#|y'w#|y!Y#|y!k#|yv#|y!_#|y%i#|y!g#|y~P!:tO[#mij#mir#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi!]#mi!^#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO(y#mi(z#mi~P&,QOn>^O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P&,QO#S$dOP(`XR(`X[(`Xj(`Xn(`Xr(`X!Q(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X$O(`X'y(`X(a(`X(r(`X(y(`X(z(`X!](`X!^(`X~O$O$Pi!]$Pi!^$Pi~P#BwO$O!ri!^!ri~P$+oOg']a!]']a~P!1WO!^7nO~O!]'da!^'da~P#BwO!Y7oO~P#/sO!g#vO(r'pO!]'ea!k'ea~O!]/pO!k)Oi~O!]/pO!g#vO!k)Oi~Og$|q!]$|q#`$|q$O$|q~P!1WO!Y'ga!]'ga~P#/sO!g7vO~O!]/yO!Y)Pi~P#/sO!]/yO!Y)Pi~O!Y7yO~Oh%VOr8OO!l%eO(r'pO~Oj8QO!g#vO~Or8TO!g#vO(r'pO~O!Q*OO'y*PO(z%POn'ja(y'ja!]'ja#`'ja~Og'ja$O'ja~P&5RO!Q*OO'y*POn'la(y'la(z'la!]'la#`'la~Og'la$O'la~P&5tOg(_q!](_q~P!1WO#`8VOg(_q!](_q~P!1WO!Y8WO~Og%Oq!]%Oq#`%Oq$O%Oq~P!1WOa$oy!]$oy'z$oy'w$oy!Y$oy!k$oyv$oy!_$oy%i$oy!g$oy~P!:tO!g6rO~O!]5[O!_)Qa~O!_'`OP$TaR$Ta[$Taj$Tar$Ta!Q$Ta!S$Ta!]$Ta!l$Ta!p$Ta#R$Ta#n$Ta#o$Ta#p$Ta#q$Ta#r$Ta#s$Ta#t$Ta#u$Ta#v$Ta#x$Ta#z$Ta#{$Ta(a$Ta(r$Ta(y$Ta(z$Ta~O%i7WO~P&8fO%^8[Oa%[i!_%[i'z%[i!]%[i~Oa#cy!]#cy'z#cy'w#cy!Y#cy!k#cyv#cy!_#cy%i#cy!g#cy~P!:tO[8^O~Ob8`O(T+qO(VTO(YUO~O!]1TO!^)Xi~O`8dO~O(e(|O!]'pX!^'pX~O!]5uO!^)Ua~O!^8nO~P%;eO(o!sO~P$&YO#[8oO~O!_1oO~O!_1oO%i8qO~On8tO!_1oO%i8qO~O[8yO!]'sa!^'sa~O!]1zO!^)Vi~O!k8}O~O!k9OO~O!k9RO~O!k9RO~P%[Oa9TO~O!g9UO~O!k9VO~O!](wi!^(wi~P#BwOa%nO#`9_O'z%nO~O!](ty!k(tya(ty'z(ty~P!:tO!](jO!k(sy~O%i9bO~P&8fO!_'`O%i9bO~O#k$|qP$|qR$|q[$|qa$|qj$|qr$|q!S$|q!]$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q'z$|q(a$|q(r$|q!k$|q!Y$|q'w$|q#`$|qv$|q!_$|q%i$|q!g$|q~P#/sO#k'jaP'jaR'ja['jaa'jaj'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja'z'ja(a'ja(r'ja!k'ja!Y'ja'w'jav'ja!_'ja%i'ja!g'ja~P&5RO#k'laP'laR'la['laa'laj'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la'z'la(a'la(r'la!k'la!Y'la'w'lav'la!_'la%i'la!g'la~P&5tO#k%OqP%OqR%Oq[%Oqa%Oqj%Oqr%Oq!S%Oq!]%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq'z%Oq(a%Oq(r%Oq!k%Oq!Y%Oq'w%Oq#`%Oqv%Oq!_%Oq%i%Oq!g%Oq~P#/sO!]'Yi!k'Yi~P!:tO$O#cq!]#cq!^#cq~P#BwO(y$}OP%aaR%aa[%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa$O%aa(a%aa(r%aa!]%aa!^%aa~On%aa!Q%aa'y%aa(z%aa~P&IyO(z%POP%caR%ca[%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca$O%ca(a%ca(r%ca!]%ca!^%ca~On%ca!Q%ca'y%ca(y%ca~P&LQOn>^O!Q*OO'y*PO(z%PO~P&IyOn>^O!Q*OO'y*PO(y$}O~P&LQOR0kO!Q0kO!S0lO#S$dOP}a[}aj}an}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a$O}a'y}a(a}a(r}a(y}a(z}a!]}a!^}a~O!Q*OO'y*POP$saR$sa[$saj$san$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa$O$sa(a$sa(r$sa(y$sa(z$sa!]$sa!^$sa~O!Q*OO'y*POP$uaR$ua[$uaj$uan$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua$O$ua(a$ua(r$ua(y$ua(z$ua!]$ua!^$ua~On>^O!Q*OO'y*PO(y$}O(z%PO~OP%TaR%Ta[%Taj%Tar%Ta!S%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta$O%Ta(a%Ta(r%Ta!]%Ta!^%Ta~P''VO$O$mq!]$mq!^$mq~P#BwO$O$oq!]$oq!^$oq~P#BwO!^9oO~O$O9pO~P!1WO!g#vO!]'ei!k'ei~O!g#vO(r'pO!]'ei!k'ei~O!]/pO!k)Oq~O!Y'gi!]'gi~P#/sO!]/yO!Y)Pq~Or9wO!g#vO(r'pO~O[9yO!Y9xO~P#/sO!Y9xO~Oj:PO!g#vO~Og(_y!](_y~P!1WO!]'na!_'na~P#/sOa%[q!_%[q'z%[q!]%[q~P#/sO[:UO~O!]1TO!^)Xq~O`:YO~O#`:ZO!]'pa!^'pa~O!]5uO!^)Ui~P#BwO!S:]O~O!_1oO%i:`O~O(VTO(YUO(e:eO~O!]1zO!^)Vq~O!k:hO~O!k:iO~O!k:jO~O!k:jO~P%[O#`:mO!]#hy!^#hy~O!]#hy!^#hy~P#BwO%i:rO~P&8fO!_'`O%i:rO~O$O#|y!]#|y!^#|y~P#BwOP$|iR$|i[$|ij$|ir$|i!S$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i$O$|i(a$|i(r$|i!]$|i!^$|i~P''VO!Q*OO'y*PO(z%POP'iaR'ia['iaj'ian'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia$O'ia(a'ia(r'ia(y'ia!]'ia!^'ia~O!Q*OO'y*POP'kaR'ka['kaj'kan'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka$O'ka(a'ka(r'ka(y'ka(z'ka!]'ka!^'ka~O(y$}OP%aiR%ai[%aij%ain%air%ai!Q%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai$O%ai'y%ai(a%ai(r%ai(z%ai!]%ai!^%ai~O(z%POP%ciR%ci[%cij%cin%cir%ci!Q%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci$O%ci'y%ci(a%ci(r%ci(y%ci!]%ci!^%ci~O$O$oy!]$oy!^$oy~P#BwO$O#cy!]#cy!^#cy~P#BwO!g#vO!]'eq!k'eq~O!]/pO!k)Oy~O!Y'gq!]'gq~P#/sOr:|O!g#vO(r'pO~O[;QO!Y;PO~P#/sO!Y;PO~Og(_!R!](_!R~P!1WOa%[y!_%[y'z%[y!]%[y~P#/sO!]1TO!^)Xy~O!]5uO!^)Uq~O(T;XO~O!_1oO%i;[O~O!k;_O~O%i;dO~P&8fOP$|qR$|q[$|qj$|qr$|q!S$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q$O$|q(a$|q(r$|q!]$|q!^$|q~P''VO!Q*OO'y*PO(z%POP'jaR'ja['jaj'jan'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja$O'ja(a'ja(r'ja(y'ja!]'ja!^'ja~O!Q*OO'y*POP'laR'la['laj'lan'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la$O'la(a'la(r'la(y'la(z'la!]'la!^'la~OP%OqR%Oq[%Oqj%Oqr%Oq!S%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq$O%Oq(a%Oq(r%Oq!]%Oq!^%Oq~P''VOg%e!Z!]%e!Z#`%e!Z$O%e!Z~P!1WO!Y;hO~P#/sOr;iO!g#vO(r'pO~O[;kO!Y;hO~P#/sO!]'pq!^'pq~P#BwO!]#h!Z!^#h!Z~P#BwO#k%e!ZP%e!ZR%e!Z[%e!Za%e!Zj%e!Zr%e!Z!S%e!Z!]%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z'z%e!Z(a%e!Z(r%e!Z!k%e!Z!Y%e!Z'w%e!Z#`%e!Zv%e!Z!_%e!Z%i%e!Z!g%e!Z~P#/sOr;tO!g#vO(r'pO~O!Y;uO~P#/sOr;|O!g#vO(r'pO~O!Y;}O~P#/sOP%e!ZR%e!Z[%e!Zj%e!Zr%e!Z!S%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z$O%e!Z(a%e!Z(r%e!Z!]%e!Z!^%e!Z~P''VOr<QO!g#vO(r'pO~Ov(fX~P1qO!Q%rO~P!)[O(U!lO~P!)[O!YfX!]fX#`fX~P%2OOP]XR]X[]Xj]Xr]X!Q]X!S]X!]]X!]fX!l]X!p]X#R]X#S]X#`]X#`fX#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~O!gfX!k]X!kfX(rfX~P'LTOP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_XO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]<iO!^$qa~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<tO!S${O!_$|O!i>WO!l$xO#j<zO$W%`O$t<vO$v<xO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Ol)dO~P(!yOr!eX(r!eX~P#!iOr(jX(r(jX~P##[O!^]X!^fX~P'LTO!YfX!Y$zX!]fX!]$zX#`fX~P!0SO#k<^O~O!g#vO#k<^O~O#`<nO~Oj<bO~O#`=OO!](wX!^(wX~O#`<nO!](uX!^(uX~O#k=PO~Og=RO~P!1WO#k=XO~O#k=YO~Og=RO(T&ZO~O!g#vO#k=ZO~O!g#vO#k=PO~O$O=[O~P#BwO#k=]O~O#k=^O~O#k=cO~O#k=dO~O#k=eO~O#k=fO~O$O=gO~P!1WO$O=hO~P!1WOl=sO~P7eOk#S#T#U#W#X#[#i#j#u$n$t$v$y%]%^%h%i%j%q%s%v%w%y%{~(OT#o!X'|(U#ps#n#qr!Q'}$]'}(T$_(e~",
        goto: "$9Y)]PPPPPP)^PP)aP)rP+W/]PPPP6mPP7TPP=QPPP@tPA^PA^PPPA^PCfPA^PA^PA^PCjPCoPD^PIWPPPI[PPPPI[L_PPPLeMVPI[PI[PP! eI[PPPI[PI[P!#lI[P!'S!(X!(bP!)U!)Y!)U!,gPPPPPPP!-W!(XPP!-h!/YP!2iI[I[!2n!5z!:h!:h!>gPPP!>oI[PPPPPPPPP!BOP!C]PPI[!DnPI[PI[I[I[I[I[PI[!FQP!I[P!LbP!Lf!Lp!Lt!LtP!IXP!Lx!LxP#!OP#!SI[PI[#!Y#%_CjA^PA^PA^A^P#&lA^A^#)OA^#+vA^#.SA^A^#.r#1W#1W#1]#1f#1W#1qPP#1WPA^#2ZA^#6YA^A^6mPPP#:_PPP#:x#:xP#:xP#;`#:xPP#;fP#;]P#;]#;y#;]#<e#<k#<n)aP#<q)aP#<z#<z#<zP)aP)aP)aP)aPP)aP#=Q#=TP#=T)aP#=XP#=[P)aP)aP)aP)aP)aP)a)aPP#=b#=h#=s#=y#>P#>V#>]#>k#>q#>{#?R#?]#?c#?s#?y#@k#@}#AT#AZ#Ai#BO#Cs#DR#DY#Et#FS#Gt#HS#HY#H`#Hf#Hp#Hv#H|#IW#Ij#IpPPPPPPPPPPP#IvPPPPPPP#Jk#Mx$ b$ i$ qPPP$']P$'f$*_$0x$0{$1O$1}$2Q$2X$2aP$2g$2jP$3W$3[$4S$5b$5g$5}PP$6S$6Y$6^$6a$6e$6i$7e$7|$8e$8i$8l$8o$8y$8|$9Q$9UR!|RoqOXst!Z#d%m&r&t&u&w,s,x2[2_Y!vQ'`-e1o5{Q%tvQ%|yQ&T|Q&j!VS'W!e-]Q'f!iS'l!r!yU*k$|*Z*oQ+o%}S+|&V&WQ,d&dQ-c'_Q-m'gQ-u'mQ0[*qQ1b,OQ1y,eR<{<Y%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_S#q]<V!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU+P%]<s<tQ+t&PQ,f&gQ,m&oQ0x+gQ0}+iQ1Y+uQ2R,kQ3`.gQ5`0|Q5f1TQ6[1zQ7Y3dQ8`5gR9e7['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S!S!nQ!r!v!y!z$|'W'_'`'l'm'n*k*o*q*r-]-c-e-u0[0_1o5{5}%[$ti#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q&X|Q'U!eS'[%i-`Q+t&PQ,P&WQ,f&gQ0n+SQ1Y+uQ1_+{Q2Q,jQ2R,kQ5f1TQ5o1aQ6[1zQ6_1|Q6`2PQ8`5gQ8c5lQ8|6bQ:X8dQ:f8yQ;V:YR<}*ZrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R,h&k&z^OPXYstuvwz!Z!`!g!j!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'b'r(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>R>S[#]WZ#W#Z'X(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ%wxQ%{yW&Q|&V&W,OQ&_!TQ'c!hQ'e!iQ(q#sS+n%|%}Q+r&PQ,_&bQ,c&dS-l'f'gQ.i(rQ1R+oQ1X+uQ1Z+vQ1^+zQ1t,`S1x,d,eQ2|-mQ5e1TQ5i1WQ5n1`Q6Z1yQ8_5gQ8b5kQ8f5pQ:T8^R;T:U!U$zi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y!^%yy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{Q+h%wQ,T&[Q,W&]Q,b&dQ.h(qQ1s,_U1w,c,d,eQ3e.iQ6U1tS6Y1x1yQ8x6Z#f>T#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o>U<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hW%Ti%V*y>PS&[!Q&iQ&]!RQ&^!SU*}%[%d=sR,R&Y%]%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^T)z$u){V+P%]<s<tW'[!e%i*Z-`S(}#y#zQ+c%rQ+y&SS.b(m(nQ1j,XQ5T0kR8i5u'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S$i$^c#Y#e%q%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.|.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vT#TV#U'RkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ'Y!eR2q-]!W!nQ!e!r!v!y!z$|'W'_'`'l'm'n*Z*k*o*q*r-]-c-e-u0[0_1o5{5}R1l,ZnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&y!^Q'v!xS(s#u<^Q+l%zQ,]&_Q,^&aQ-j'dQ-w'oS.r(x=PS0q+X=ZQ1P+mQ1n,[Q2c,zQ2e,{Q2m-WQ2z-kQ2}-oS5Y0r=eQ5a1QS5d1S=fQ6t2oQ6x2{Q6}3SQ8]5bQ9Y6vQ9Z6yQ9^7OR:l9V$d$]c#Y#e%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vS(o#p'iQ)P#zS+b%q.|S.c(n(pR3^.d'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS#q]<VQ&t!XQ&u!YQ&w![Q&x!]R2Z,vQ'a!hQ+e%wQ-h'cS.e(q+hQ2x-gW3b.h.i0w0yQ6w2yW7U3_3a3e5^U9a7V7X7ZU:q9c9d9fS;b:p:sQ;p;cR;x;qU!wQ'`-eT5y1o5{!Q_OXZ`st!V!Z#d#h%e%m&i&k&r&t&u&w(j,s,x.[2[2_]!pQ!r'`-e1o5{T#q]<V%^{OPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S(}#y#zS.b(m(n!s=l$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU$fd)_,mS(p#p'iU*v%R(w4OU0m+O.n7gQ5^0xQ7V3`Q9d7YR:s9em!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}Q't!uS(f#g2US-s'k'wQ/s*]Q0R*jQ3U-vQ4f/tQ4r0TQ4s0UQ4x0^Q7r4`S7}4t4vS8R4y4{Q9r7sQ9v7yQ9{8OQ:Q8TS:{9w9xS;g:|;PS;s;h;iS;{;t;uS<P;|;}R<S<QQ#wbQ's!uS(e#g2US(g#m+WQ+Y%fQ+j%xQ+p&OU-r'k't'wQ.W(fU/r*]*`/wQ0S*jQ0V*lQ1O+kQ1u,aS3R-s-vQ3Z.`S4e/s/tQ4n0PS4q0R0^Q4u0WQ6W1vQ7P3US7q4`4bQ7u4fU7|4r4x4{Q8P4wQ8v6XS9q7r7sQ9u7yQ9}8RQ:O8SQ:c8wQ:y9rS:z9v9xQ;S:QQ;^:dS;f:{;PS;r;g;hS;z;s;uS<O;{;}Q<R<PQ<T<SQ=o=jQ={=tR=|=uV!wQ'`-e%^aOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S#wz!j!r=i$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=o>R%^bOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Q%fj!^%xy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{S&Oz!jQ+k%yQ,a&dW1v,b,c,d,eU6X1w1x1yS8w6Y6ZQ:d8x!r=j$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ=t>QR=u>R%QeOPXYstuvw!Z!`!g!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Y#bWZ#W#Z(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ,n&o!p=k$Z$n)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=n'XU']!e%i*ZR2s-`%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ,m&oQ0x+gQ3`.gQ7Y3dR9e7[!b$Tc#Y%q(S(Y(t(y)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!P<d)^)q-Z.|2k2n3p3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!f$Vc#Y%q(S(Y(t(y)W)X)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!T<f)^)q-Z.|2k2n3p3v3w3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!^$Zc#Y%q(S(Y(t(y)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<WQ4_/kz>S)^)q-Z.|2k2n3p4P4X6u7b7k7l8k9X9g9m9n;W;`=vQ>X>ZR>Y>['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS$oh$pR4U/U'XgOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$kf$qQ$ifS)j$l)nR)v$qT$jf$qT)l$l)n'XhOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$oh$pQ$rhR)u$p%^jOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_!s>Q$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S#glOPXZst!Z!`!o#S#d#o#{$n%m&k&n&o&r&t&u&w&{'T'b)O)s*i+]+g,p,s,x-i.g/V/n0]0l1r2S2T2V2X2[2_2a3d4T4z6T6e6f6i7[8t9T!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^Q+T%aQ/c*Oo4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!U$yi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>YQ*c$zU*l$|*Z*oQ+U%bQ0W*m#f=q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n=r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hQ=w>TQ=x>UQ=y>VR=z>W!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hnoOXst!Z#d%m&r&t&u&w,s,x2[2_S*f${*YQ-R'OQ-S'QR4i/y%[%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q,U&]Q1h,WQ5s1gR8h5tV*n$|*Z*oU*n$|*Z*oT5z1o5{S0P*i/nQ4w0]T8S4z:]Q+j%xQ0V*lQ1O+kQ1u,aQ6W1vQ8v6XQ:c8wR;^:d!U%Oi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Yx*R$v)e*S*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>OS0`*t0a#f<o#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<p<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!d=S(u)c*[*e.j.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[`=T3}7c7f7j9h:t:w;yS=_.l3iT=`7e9k!U%Qi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y|*T$v)e*U*t+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>OS0b*u0c#f<q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!h=U(u)c*[*e.k.l.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[d=V3}7d7e7j9h9i:t:u:w;yS=a.m3jT=b7f9lrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q&f!UR,p&ornOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R&f!UQ,Y&^R1d,RsnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q1p,_S6R1s1tU8p6P6Q6US:_8r8sS;Y:^:aQ;m;ZR;w;nQ&m!VR,i&iR6_1|R:f8yW&Q|&V&W,OR1Z+vQ&r!WR,s&sR,y&xT2],x2_R,}&yQ,|&yR2f,}Q'y!{R-y'ySsOtQ#dXT%ps#dQ#OTR'{#OQ#RUR'}#RQ){$uR/`){Q#UVR(Q#UQ#XWU(W#X(X.QQ(X#YR.Q(YQ-^'YR2r-^Q.u(yS3m.u3nR3n.vQ-e'`R2v-eY!rQ'`-e1o5{R'j!rQ/Q)eR4S/QU#_W%h*YU(_#_(`.RQ(`#`R.R(ZQ-a']R2t-at`OXst!V!Z#d%m&i&k&r&t&u&w,s,x2[2_S#hZ%eU#r`#h.[R.[(jQ(k#jQ.X(gW.a(k.X3X7RQ3X.YR7R3YQ)n$lR/W)nQ$phR)t$pQ$`cU)a$`-|<jQ-|<WR<j)qQ/q*]W4c/q4d7t9sU4d/r/s/tS7t4e4fR9s7u$e*Q$v(u)c)e*[*e*t*u+Q+R+V.l.m.o.p.q/_/g/i/k/v/|0d0e0v1e3f3g3h3}4R4[4g4h4l4|5O5R5S5W5r7]7^7_7`7e7f7h7i7j7p7w7z8U8X8Z9h9i9j9t9|:R:S:t:u:v:w:x:};R;e;j;v;y=p=}>O>Z>[Q/z*eU4k/z4m7xQ4m/|R7x4lS*o$|*ZR0Y*ox*S$v)e*t*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>O!d.j(u)c*[*e.l.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/h*S.j7ca7c3}7e7f7j9h:t:w;yQ0a*tQ3i.lU4}0a3i9kR9k7e|*U$v)e*t*u+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>O!h.k(u)c*[*e.l.m.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/j*U.k7de7d3}7e7f7j9h9i:t:u:w;yQ0c*uQ3j.mU5P0c3j9lR9l7fQ*z%UR0g*zQ5]0vR8Y5]Q+_%kR0u+_Q5v1jS8j5v:[R:[8kQ,[&_R1m,[Q5{1oR8m5{Q1{,fS6]1{8zR8z6_Q1U+rW5h1U5j8a:VQ5j1XQ8a5iR:V8bQ+w&QR1[+wQ2_,xR6m2_YrOXst#dQ&v!ZQ+a%mQ,r&rQ,t&tQ,u&uQ,w&wQ2Y,sS2],x2_R6l2[Q%opQ&z!_Q&}!aQ'P!bQ'R!cQ'q!uQ+`%lQ+l%zQ,Q&XQ,h&mQ-P&|W-p'k's't'wQ-w'oQ0X*nQ1P+mQ1c,PS2O,i,lQ2g-OQ2h-RQ2i-SQ2}-oW3P-r-s-v-xQ5a1QQ5m1_Q5q1eQ6V1uQ6a2QQ6k2ZU6z3O3R3UQ6}3SQ8]5bQ8e5oQ8g5rQ8l5zQ8u6WQ8{6`S9[6{7PQ9^7OQ:W8cQ:b8vQ:g8|Q:n9]Q;U:XQ;]:cQ;a:oQ;l;VR;o;^Q%zyQ'd!iQ'o!uU+m%{%|%}Q-W'VU-k'e'f'gS-o'k'uQ0Q*jS1Q+n+oQ2o-YS2{-l-mQ3S-tS4p0R0UQ5b1RQ6v2uQ6y2|Q7O3TU7{4r4s4vQ9z7}R;O9{S$wi>PR*{%VU%Ui%V>PR0f*yQ$viS(u#v+iS)c$b$cQ)e$dQ*[$xS*e${*YQ*t%OQ*u%QQ+Q%^Q+R%_Q+V%cQ.l<oQ.m<qQ.o<uQ.p<wQ.q<yQ/_)yQ/g*RQ/i*TQ/k*VQ/v*aS/|*g/mQ0d*wQ0e*xl0v+f,V.f1i1q3c6S7W8q9b:`:r;[;dQ1e,SQ3f=SQ3g=UQ3h=XS3}<l<mQ4R/PS4[/d4^Q4g/xQ4h/yQ4l/{Q4|0`Q5O0bQ5R0iQ5S0jQ5W0oQ5r1fQ7]=]Q7^=_Q7_=aQ7`=cQ7e<pQ7f<rQ7h<vQ7i<xQ7j<zQ7p4_Q7w4jQ7z4oQ8U5QQ8X5[Q8Z5_Q9h=YQ9i=TQ9j=VQ9t7vQ9|8QQ:R8VQ:S8[Q:t=^Q:u=`Q:v=bQ:w=dQ:x9pQ:}9yQ;R:PQ;e=gQ;j;QQ;v;kQ;y=hQ=p>PQ=}>XQ>O>YQ>Z>]R>[>^Q+O%]Q.n<sR7g<tnpOXst!Z#d%m&r&t&u&w,s,x2[2_Q!fPS#fZ#oQ&|!`W'h!o*i0]4zQ(P#SQ)Q#{Q)r$nS,l&k&nQ,q&oQ-O&{S-T'T/nQ-g'bQ.x)OQ/[)sQ0s+]Q0y+gQ2W,pQ2y-iQ3a.gQ4W/VQ5U0lQ6Q1rQ6c2SQ6d2TQ6h2VQ6j2XQ6o2aQ7Z3dQ7m4TQ8s6TQ9P6eQ9Q6fQ9S6iQ9f7[Q:a8tR:k9T#[cOPXZst!Z!`!o#d#o#{%m&k&n&o&r&t&u&w&{'T'b)O*i+]+g,p,s,x-i.g/n0]0l1r2S2T2V2X2[2_2a3d4z6T6e6f6i7[8t9TQ#YWQ#eYQ%quQ%svS%uw!gS(S#W(VQ(Y#ZQ(t#uQ(y#xQ)R$OQ)S$PQ)T$QQ)U$RQ)V$SQ)W$TQ)X$UQ)Y$VQ)Z$WQ)[$XQ)^$ZQ)`$_Q)b$aQ)g$eW)q$n)s/V4TQ+d%tQ+x&RS-Z'X2pQ-x'rS-}(T.PQ.S(]Q.U(dQ.s(xQ.v(zQ.z<UQ.|<XQ.}<YQ/O<]Q/b)}Q0p+XQ2k-UQ2n-XQ3O-qQ3V.VQ3k.tQ3p<^Q3q<_Q3r<`Q3s<aQ3t<bQ3u<cQ3v<dQ3w<eQ3x<fQ3y<gQ3z<hQ3{.{Q3|<kQ4P<nQ4Q<{Q4X<iQ5X0rQ5c1SQ6u=OQ6{3QQ7Q3WQ7a3lQ7b=PQ7k=RQ7l=ZQ8k5wQ9X6sQ9]6|Q9g=[Q9m=eQ9n=fQ:o9_Q;W:ZQ;`:mQ<W#SR=v>SR#[WR'Z!el!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}S'V!e-]U*j$|*Z*oS-Y'W'_S0U*k*qQ0^*rQ2u-cQ4v0[R4{0_R({#xQ!fQT-d'`-e]!qQ!r'`-e1o5{Q#p]R'i<VR)f$dY!uQ'`-e1o5{Q'k!rS'u!v!yS'w!z5}S-t'l'mQ-v'nR3T-uT#kZ%eS#jZ%eS%km,oU(g#h#i#lS.Y(h(iQ.^(jQ0t+^Q3Y.ZU3Z.[.]._S7S3[3]R9`7Td#^W#W#Z%h(T(^*Y+Z.T/mr#gZm#h#i#l%e(h(i(j+^.Z.[.]._3[3]7TS*]$x*bQ/t*^Q2U,oQ2l-VQ4`/pQ6q2dQ7s4aQ9W6rT=m'X+[V#aW%h*YU#`W%h*YS(U#W(^U(Z#Z+Z/mS-['X+[T.O(T.TV'^!e%i*ZQ$lfR)x$qT)m$l)nR4V/UT*_$x*bT*h${*YQ0w+fQ1g,VQ3_.fQ5t1iQ6P1qQ7X3cQ8r6SQ9c7WQ:^8qQ:p9bQ;Z:`Q;c:rQ;n;[R;q;dnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&l!VR,h&itmOXst!U!V!Z#d%m&i&r&t&u&w,s,x2[2_R,o&oT%lm,oR1k,XR,g&gQ&U|S+}&V&WR1^,OR+s&PT&p!W&sT&q!W&sT2^,x2_",
        nodeNames: "\u26a0 ArithOp ArithOp ?. JSXStartTag LineComment BlockComment Script Hashbang ExportDeclaration export Star as VariableName String Escape from ; default FunctionDeclaration async function VariableDefinition > < TypeParamList in out const TypeDefinition extends ThisType this LiteralType ArithOp Number BooleanLiteral TemplateType InterpolationEnd Interpolation InterpolationStart NullType null VoidType void TypeofType typeof MemberExpression . PropertyName [ TemplateString Escape Interpolation super RegExp ] ArrayExpression Spread , } { ObjectExpression Property async get set PropertyDefinition Block : NewTarget new NewExpression ) ( ArgList UnaryExpression delete LogicOp BitOp YieldExpression yield AwaitExpression await ParenthesizedExpression ClassExpression class ClassBody MethodDeclaration Decorator @ MemberExpression PrivatePropertyName CallExpression TypeArgList CompareOp < declare Privacy static abstract override PrivatePropertyDefinition PropertyDeclaration readonly accessor Optional TypeAnnotation Equals StaticBlock FunctionExpression ArrowFunction ParamList ParamList ArrayPattern ObjectPattern PatternProperty Privacy readonly Arrow MemberExpression BinaryExpression ArithOp ArithOp ArithOp ArithOp BitOp CompareOp instanceof satisfies CompareOp BitOp BitOp BitOp LogicOp LogicOp ConditionalExpression LogicOp LogicOp AssignmentExpression UpdateOp PostfixExpression CallExpression InstantiationExpression TaggedTemplateExpression DynamicImport import ImportMeta JSXElement JSXSelfCloseEndTag JSXSelfClosingTag JSXIdentifier JSXBuiltin JSXIdentifier JSXNamespacedName JSXMemberExpression JSXSpreadAttribute JSXAttribute JSXAttributeValue JSXEscape JSXEndTag JSXOpenTag JSXFragmentTag JSXText JSXEscape JSXStartCloseTag JSXCloseTag PrefixCast < ArrowFunction TypeParamList SequenceExpression InstantiationExpression KeyofType keyof UniqueType unique ImportType InferredType infer TypeName ParenthesizedType FunctionSignature ParamList NewSignature IndexedType TupleType Label ArrayType ReadonlyType ObjectType MethodType PropertyType IndexSignature PropertyDefinition CallSignature TypePredicate asserts is NewSignature new UnionType LogicOp IntersectionType LogicOp ConditionalType ParameterizedType ClassDeclaration abstract implements type VariableDeclaration let var using TypeAliasDeclaration InterfaceDeclaration interface EnumDeclaration enum EnumBody NamespaceDeclaration namespace module AmbientDeclaration declare GlobalDeclaration global ClassDeclaration ClassBody AmbientFunctionDeclaration ExportGroup VariableName VariableName ImportDeclaration defer ImportGroup ForStatement for ForSpec ForInSpec ForOfSpec of WhileStatement while WithStatement with DoStatement do IfStatement if else SwitchStatement switch SwitchBody CaseLabel case DefaultLabel TryStatement try CatchClause catch FinallyClause finally ReturnStatement return ThrowStatement throw BreakStatement break ContinueStatement continue DebuggerStatement debugger LabeledStatement ExpressionStatement SingleExpression SingleClassItem",
        maxTerm: 380,
        context: mx,
        nodeProps: [
          ["isolate", -8, 5, 6, 14, 37, 39, 51, 53, 55, ""],
          ["group", -26, 9, 17, 19, 68, 207, 211, 215, 216, 218, 221, 224, 234, 237, 243, 245, 247, 249, 252, 258, 264, 266, 268, 270, 272, 274, 275, "Statement", -34, 13, 14, 32, 35, 36, 42, 51, 54, 55, 57, 62, 70, 72, 76, 80, 82, 84, 85, 110, 111, 120, 121, 136, 139, 141, 142, 143, 144, 145, 147, 148, 167, 169, 171, "Expression", -23, 31, 33, 37, 41, 43, 45, 173, 175, 177, 178, 180, 181, 182, 184, 185, 186, 188, 189, 190, 201, 203, 205, 206, "Type", -3, 88, 103, 109, "ClassItem"],
          ["openedBy", 23, "<", 38, "InterpolationStart", 56, "[", 60, "{", 73, "(", 160, "JSXStartCloseTag"],
          ["closedBy", -2, 24, 168, ">", 40, "InterpolationEnd", 50, "]", 61, "}", 74, ")", 165, "JSXEndTag"]
        ],
        propSources: [Rx],
        skippedNodes: [0, 5, 6, 278],
        repeatNodeCount: 37,
        tokenData: "$Fq07[R!bOX%ZXY+gYZ-yZ[+g[]%Z]^.c^p%Zpq+gqr/mrs3cst:_tuEruvJSvwLkwx! Yxy!'iyz!(sz{!)}{|!,q|}!.O}!O!,q!O!P!/Y!P!Q!9j!Q!R#:O!R![#<_![!]#I_!]!^#Jk!^!_#Ku!_!`$![!`!a$$v!a!b$*T!b!c$,r!c!}Er!}#O$-|#O#P$/W#P#Q$4o#Q#R$5y#R#SEr#S#T$7W#T#o$8b#o#p$<r#p#q$=h#q#r$>x#r#s$@U#s$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$I|Er$I|$I}$Dk$I}$JO$Dk$JO$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr(n%d_$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z&j&hT$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c&j&zP;=`<%l&c'|'U]$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!b(SU(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!b(iP;=`<%l'}'|(oP;=`<%l&}'[(y]$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(rp)wU(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)rp*^P;=`<%l)r'[*dP;=`<%l(r#S*nX(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g#S+^P;=`<%l*g(n+dP;=`<%l%Z07[+rq$i&j(Wp(Z!b'|0/lOX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p$f%Z$f$g+g$g#BY%Z#BY#BZ+g#BZ$IS%Z$IS$I_+g$I_$JT%Z$JT$JU+g$JU$KV%Z$KV$KW+g$KW&FU%Z&FU&FV+g&FV;'S%Z;'S;=`+a<%l?HT%Z?HT?HU+g?HUO%Z07[.ST(X#S$i&j'}0/lO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c07[.n_$i&j(Wp(Z!b'}0/lOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)3p/x`$i&j!p),Q(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW1V`#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`2X!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW2d_#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At3l_(V':f$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k(^4r_$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k&z5vX$i&jOr5qrs6cs!^5q!^!_6y!_#o5q#o#p6y#p;'S5q;'S;=`7h<%lO5q&z6jT$d`$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c`6|TOr6yrs7]s;'S6y;'S;=`7b<%lO6y`7bO$d``7eP;=`<%l6y&z7kP;=`<%l5q(^7w]$d`$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!r8uZ(Z!bOY8pYZ6yZr8prs9hsw8pwx6yx#O8p#O#P6y#P;'S8p;'S;=`:R<%lO8p!r9oU$d`(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!r:UP;=`<%l8p(^:[P;=`<%l4k%9[:hh$i&j(Wp(Z!bOY%ZYZ&cZq%Zqr<Srs&}st%ZtuCruw%Zwx(rx!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr(r<__WS$i&j(Wp(Z!bOY<SYZ&cZr<Srs=^sw<Swx@nx!^<S!^!_Bm!_#O<S#O#P>`#P#o<S#o#pBm#p;'S<S;'S;=`Cl<%lO<S(Q=g]WS$i&j(Z!bOY=^YZ&cZw=^wx>`x!^=^!^!_?q!_#O=^#O#P>`#P#o=^#o#p?q#p;'S=^;'S;=`@h<%lO=^&n>gXWS$i&jOY>`YZ&cZ!^>`!^!_?S!_#o>`#o#p?S#p;'S>`;'S;=`?k<%lO>`S?XSWSOY?SZ;'S?S;'S;=`?e<%lO?SS?hP;=`<%l?S&n?nP;=`<%l>`!f?xWWS(Z!bOY?qZw?qwx?Sx#O?q#O#P?S#P;'S?q;'S;=`@b<%lO?q!f@eP;=`<%l?q(Q@kP;=`<%l=^'`@w]WS$i&j(WpOY@nYZ&cZr@nrs>`s!^@n!^!_Ap!_#O@n#O#P>`#P#o@n#o#pAp#p;'S@n;'S;=`Bg<%lO@ntAwWWS(WpOYApZrAprs?Ss#OAp#O#P?S#P;'SAp;'S;=`Ba<%lOAptBdP;=`<%lAp'`BjP;=`<%l@n#WBvYWS(Wp(Z!bOYBmZrBmrs?qswBmwxApx#OBm#O#P?S#P;'SBm;'S;=`Cf<%lOBm#WCiP;=`<%lBm(rCoP;=`<%l<S%9[C}i$i&j(o%1l(Wp(Z!bOY%ZYZ&cZr%Zrs&}st%ZtuCruw%Zwx(rx!Q%Z!Q![Cr![!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr%9[EoP;=`<%lCr07[FRk$i&j(Wp(Z!b$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr+dHRk$i&j(Wp(Z!b$]#tOY%ZYZ&cZr%Zrs&}st%ZtuGvuw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Gv![!^%Z!^!_*g!_!c%Z!c!}Gv!}#O%Z#O#P&c#P#R%Z#R#SGv#S#T%Z#T#oGv#o#p*g#p$g%Z$g;'SGv;'S;=`Iv<%lOGv+dIyP;=`<%lGv07[JPP;=`<%lEr(KWJ_`$i&j(Wp(Z!b#p(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWKl_$i&j$Q(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,#xLva(z+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sv%ZvwM{wx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWNW`$i&j#z(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At! c_(Y';W$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b'l!!i_$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b&z!#mX$i&jOw!#hwx6cx!^!#h!^!_!$Y!_#o!#h#o#p!$Y#p;'S!#h;'S;=`!$r<%lO!#h`!$]TOw!$Ywx7]x;'S!$Y;'S;=`!$l<%lO!$Y`!$oP;=`<%l!$Y&z!$uP;=`<%l!#h'l!%R]$d`$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r!Q!&PZ(WpOY!%zYZ!$YZr!%zrs!$Ysw!%zwx!&rx#O!%z#O#P!$Y#P;'S!%z;'S;=`!']<%lO!%z!Q!&yU$d`(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)r!Q!'`P;=`<%l!%z'l!'fP;=`<%l!!b/5|!'t_!l/.^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#&U!)O_!k!Lf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z-!n!*[b$i&j(Wp(Z!b(U%&f#q(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rxz%Zz{!+d{!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW!+o`$i&j(Wp(Z!b#n(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;x!,|`$i&j(Wp(Z!br+4YOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,$U!.Z_!]+Jf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!/ec$i&j(Wp(Z!b!Q.2^OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!0p!P!Q%Z!Q![!3Y![!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!0ya$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!2O!P!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!2Z_![!L^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!3eg$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!3Y![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S!3Y#S#X%Z#X#Y!4|#Y#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!5Vg$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx{%Z{|!6n|}%Z}!O!6n!O!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!6wc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!8_c$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!9uf$i&j(Wp(Z!b#o(ChOY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcxz!;Zz{#-}{!P!;Z!P!Q#/d!Q!^!;Z!^!_#(i!_!`#7S!`!a#8i!a!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z?O!;fb$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z>^!<w`$i&j(Z!b!X7`OY!<nYZ&cZw!<nwx!=yx!P!<n!P!Q!Eq!Q!^!<n!^!_!Gr!_!}!<n!}#O!KS#O#P!Dy#P#o!<n#o#p!Gr#p;'S!<n;'S;=`!L]<%lO!<n<z!>Q^$i&j!X7`OY!=yYZ&cZ!P!=y!P!Q!>|!Q!^!=y!^!_!@c!_!}!=y!}#O!CW#O#P!Dy#P#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!?Td$i&j!X7`O!^&c!_#W&c#W#X!>|#X#Z&c#Z#[!>|#[#]&c#]#^!>|#^#a&c#a#b!>|#b#g&c#g#h!>|#h#i&c#i#j!>|#j#k!>|#k#m&c#m#n!>|#n#o&c#p;'S&c;'S;=`&w<%lO&c7`!@hX!X7`OY!@cZ!P!@c!P!Q!AT!Q!}!@c!}#O!Ar#O#P!Bq#P;'S!@c;'S;=`!CQ<%lO!@c7`!AYW!X7`#W#X!AT#Z#[!AT#]#^!AT#a#b!AT#g#h!AT#i#j!AT#j#k!AT#m#n!AT7`!AuVOY!ArZ#O!Ar#O#P!B[#P#Q!@c#Q;'S!Ar;'S;=`!Bk<%lO!Ar7`!B_SOY!ArZ;'S!Ar;'S;=`!Bk<%lO!Ar7`!BnP;=`<%l!Ar7`!BtSOY!@cZ;'S!@c;'S;=`!CQ<%lO!@c7`!CTP;=`<%l!@c<z!C][$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#O!CW#O#P!DR#P#Q!=y#Q#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DWX$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DvP;=`<%l!CW<z!EOX$i&jOY!=yYZ&cZ!^!=y!^!_!@c!_#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!EnP;=`<%l!=y>^!Ezl$i&j(Z!b!X7`OY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#W&}#W#X!Eq#X#Z&}#Z#[!Eq#[#]&}#]#^!Eq#^#a&}#a#b!Eq#b#g&}#g#h!Eq#h#i&}#i#j!Eq#j#k!Eq#k#m&}#m#n!Eq#n#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}8r!GyZ(Z!b!X7`OY!GrZw!Grwx!@cx!P!Gr!P!Q!Hl!Q!}!Gr!}#O!JU#O#P!Bq#P;'S!Gr;'S;=`!J|<%lO!Gr8r!Hse(Z!b!X7`OY'}Zw'}x#O'}#P#W'}#W#X!Hl#X#Z'}#Z#[!Hl#[#]'}#]#^!Hl#^#a'}#a#b!Hl#b#g'}#g#h!Hl#h#i'}#i#j!Hl#j#k!Hl#k#m'}#m#n!Hl#n;'S'};'S;=`(f<%lO'}8r!JZX(Z!bOY!JUZw!JUwx!Arx#O!JU#O#P!B[#P#Q!Gr#Q;'S!JU;'S;=`!Jv<%lO!JU8r!JyP;=`<%l!JU8r!KPP;=`<%l!Gr>^!KZ^$i&j(Z!bOY!KSYZ&cZw!KSwx!CWx!^!KS!^!_!JU!_#O!KS#O#P!DR#P#Q!<n#Q#o!KS#o#p!JU#p;'S!KS;'S;=`!LV<%lO!KS>^!LYP;=`<%l!KS>^!L`P;=`<%l!<n=l!Ll`$i&j(Wp!X7`OY!LcYZ&cZr!Lcrs!=ys!P!Lc!P!Q!Mn!Q!^!Lc!^!_# o!_!}!Lc!}#O#%P#O#P!Dy#P#o!Lc#o#p# o#p;'S!Lc;'S;=`#&Y<%lO!Lc=l!Mwl$i&j(Wp!X7`OY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#W(r#W#X!Mn#X#Z(r#Z#[!Mn#[#](r#]#^!Mn#^#a(r#a#b!Mn#b#g(r#g#h!Mn#h#i(r#i#j!Mn#j#k!Mn#k#m(r#m#n!Mn#n#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r8Q# vZ(Wp!X7`OY# oZr# ors!@cs!P# o!P!Q#!i!Q!}# o!}#O#$R#O#P!Bq#P;'S# o;'S;=`#$y<%lO# o8Q#!pe(Wp!X7`OY)rZr)rs#O)r#P#W)r#W#X#!i#X#Z)r#Z#[#!i#[#])r#]#^#!i#^#a)r#a#b#!i#b#g)r#g#h#!i#h#i)r#i#j#!i#j#k#!i#k#m)r#m#n#!i#n;'S)r;'S;=`*Z<%lO)r8Q#$WX(WpOY#$RZr#$Rrs!Ars#O#$R#O#P!B[#P#Q# o#Q;'S#$R;'S;=`#$s<%lO#$R8Q#$vP;=`<%l#$R8Q#$|P;=`<%l# o=l#%W^$i&j(WpOY#%PYZ&cZr#%Prs!CWs!^#%P!^!_#$R!_#O#%P#O#P!DR#P#Q!Lc#Q#o#%P#o#p#$R#p;'S#%P;'S;=`#&S<%lO#%P=l#&VP;=`<%l#%P=l#&]P;=`<%l!Lc?O#&kn$i&j(Wp(Z!b!X7`OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#W%Z#W#X#&`#X#Z%Z#Z#[#&`#[#]%Z#]#^#&`#^#a%Z#a#b#&`#b#g%Z#g#h#&`#h#i%Z#i#j#&`#j#k#&`#k#m%Z#m#n#&`#n#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z9d#(r](Wp(Z!b!X7`OY#(iZr#(irs!Grsw#(iwx# ox!P#(i!P!Q#)k!Q!}#(i!}#O#+`#O#P!Bq#P;'S#(i;'S;=`#,`<%lO#(i9d#)th(Wp(Z!b!X7`OY*gZr*grs'}sw*gwx)rx#O*g#P#W*g#W#X#)k#X#Z*g#Z#[#)k#[#]*g#]#^#)k#^#a*g#a#b#)k#b#g*g#g#h#)k#h#i*g#i#j#)k#j#k#)k#k#m*g#m#n#)k#n;'S*g;'S;=`+Z<%lO*g9d#+gZ(Wp(Z!bOY#+`Zr#+`rs!JUsw#+`wx#$Rx#O#+`#O#P!B[#P#Q#(i#Q;'S#+`;'S;=`#,Y<%lO#+`9d#,]P;=`<%l#+`9d#,cP;=`<%l#(i?O#,o`$i&j(Wp(Z!bOY#,fYZ&cZr#,frs!KSsw#,fwx#%Px!^#,f!^!_#+`!_#O#,f#O#P!DR#P#Q!;Z#Q#o#,f#o#p#+`#p;'S#,f;'S;=`#-q<%lO#,f?O#-tP;=`<%l#,f?O#-zP;=`<%l!;Z07[#.[b$i&j(Wp(Z!b(O0/l!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z07[#/o_$i&j(Wp(Z!bT0/lOY#/dYZ&cZr#/drs#0nsw#/dwx#4Ox!^#/d!^!_#5}!_#O#/d#O#P#1p#P#o#/d#o#p#5}#p;'S#/d;'S;=`#6|<%lO#/d06j#0w]$i&j(Z!bT0/lOY#0nYZ&cZw#0nwx#1px!^#0n!^!_#3R!_#O#0n#O#P#1p#P#o#0n#o#p#3R#p;'S#0n;'S;=`#3x<%lO#0n05W#1wX$i&jT0/lOY#1pYZ&cZ!^#1p!^!_#2d!_#o#1p#o#p#2d#p;'S#1p;'S;=`#2{<%lO#1p0/l#2iST0/lOY#2dZ;'S#2d;'S;=`#2u<%lO#2d0/l#2xP;=`<%l#2d05W#3OP;=`<%l#1p01O#3YW(Z!bT0/lOY#3RZw#3Rwx#2dx#O#3R#O#P#2d#P;'S#3R;'S;=`#3r<%lO#3R01O#3uP;=`<%l#3R06j#3{P;=`<%l#0n05x#4X]$i&j(WpT0/lOY#4OYZ&cZr#4Ors#1ps!^#4O!^!_#5Q!_#O#4O#O#P#1p#P#o#4O#o#p#5Q#p;'S#4O;'S;=`#5w<%lO#4O00^#5XW(WpT0/lOY#5QZr#5Qrs#2ds#O#5Q#O#P#2d#P;'S#5Q;'S;=`#5q<%lO#5Q00^#5tP;=`<%l#5Q05x#5zP;=`<%l#4O01p#6WY(Wp(Z!bT0/lOY#5}Zr#5}rs#3Rsw#5}wx#5Qx#O#5}#O#P#2d#P;'S#5};'S;=`#6v<%lO#5}01p#6yP;=`<%l#5}07[#7PP;=`<%l#/d)3h#7ab$i&j$Q(Ch(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;ZAt#8vb$Z#t$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z'Ad#:Zp$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#U%Z#U#V#?i#V#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#d#Bq#d#l%Z#l#m#Es#m#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#<jk$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#>j_$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#?rd$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#A]f$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Bzc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Dbe$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#E|g$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Gpi$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x#Il_!g$b$i&j$O)Lv(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)[#Jv_al$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f#LS^h#)`#R-<U(Wp(Z!b$n7`OY*gZr*grs'}sw*gwx)rx!P*g!P!Q#MO!Q!^*g!^!_#Mt!_!`$ f!`#O*g#P;'S*g;'S;=`+Z<%lO*g(n#MXX$k&j(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El#M}Z#r(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx!_*g!_!`#Np!`#O*g#P;'S*g;'S;=`+Z<%lO*g(El#NyX$Q(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El$ oX#s(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g*)x$!ga#`*!Y$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`!a$#l!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(K[$#w_#k(Cl$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x$%Vag!*r#s(Ch$f#|$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`$&[!`!a$'f!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$&g_#s(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$'qa#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`!a$(v!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$)R`#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(Kd$*`a(r(Ct$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!a%Z!a!b$+e!b#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$+p`$i&j#{(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z%#`$,}_!|$Ip$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f$.X_!S0,v$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(n$/]Z$i&jO!^$0O!^!_$0f!_#i$0O#i#j$0k#j#l$0O#l#m$2^#m#o$0O#o#p$0f#p;'S$0O;'S;=`$4i<%lO$0O(n$0VT_#S$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c#S$0kO_#S(n$0p[$i&jO!Q&c!Q![$1f![!^&c!_!c&c!c!i$1f!i#T&c#T#Z$1f#Z#o&c#o#p$3|#p;'S&c;'S;=`&w<%lO&c(n$1kZ$i&jO!Q&c!Q![$2^![!^&c!_!c&c!c!i$2^!i#T&c#T#Z$2^#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$2cZ$i&jO!Q&c!Q![$3U![!^&c!_!c&c!c!i$3U!i#T&c#T#Z$3U#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$3ZZ$i&jO!Q&c!Q![$0O![!^&c!_!c&c!c!i$0O!i#T&c#T#Z$0O#Z#o&c#p;'S&c;'S;=`&w<%lO&c#S$4PR!Q![$4Y!c!i$4Y#T#Z$4Y#S$4]S!Q![$4Y!c!i$4Y#T#Z$4Y#q#r$0f(n$4lP;=`<%l$0O#1[$4z_!Y#)l$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$6U`#x(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;p$7c_$i&j(Wp(Z!b(a+4QOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$8qk$i&j(Wp(Z!b(T,2j$_#t(e$I[OY%ZYZ&cZr%Zrs&}st%Ztu$8buw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$8b![!^%Z!^!_*g!_!c%Z!c!}$8b!}#O%Z#O#P&c#P#R%Z#R#S$8b#S#T%Z#T#o$8b#o#p*g#p$g%Z$g;'S$8b;'S;=`$<l<%lO$8b+d$:qk$i&j(Wp(Z!b$_#tOY%ZYZ&cZr%Zrs&}st%Ztu$:fuw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$:f![!^%Z!^!_*g!_!c%Z!c!}$:f!}#O%Z#O#P&c#P#R%Z#R#S$:f#S#T%Z#T#o$:f#o#p*g#p$g%Z$g;'S$:f;'S;=`$<f<%lO$:f+d$<iP;=`<%l$:f07[$<oP;=`<%l$8b#Jf$<{X!_#Hb(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g,#x$=sa(y+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p#q$+e#q;'S%Z;'S;=`+a<%lO%Z)>v$?V_!^(CdvBr$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z?O$@a_!q7`$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$Aq|$i&j(Wp(Z!b'|0/l$]#t(T,2j(e$I[OX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr07[$D|k$i&j(Wp(Z!b'}0/l$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr",
        tokenizers: [nx, lx, ex, Ex, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, sx, new Xx("$S~RRtu[#O#Pg#S#T#|~_P#o#pb~gOx~~jVO#i!P#i#j!U#j#l!P#l#m!q#m;'S!P;'S;=`#v<%lO!P~!UO!U~~!XS!Q![!e!c!i!e#T#Z!e#o#p#Z~!hR!Q![!q!c!i!q#T#Z!q~!tR!Q![!}!c!i!}#T#Z!}~#QR!Q![!P!c!i!P#T#Z!P~#^R!Q![#g!c!i#g#T#Z#g~#jS!Q![#g!c!i#g#T#Z#g#q#r!P~#yP;=`<%l!P~$RO(c~~", 141, 340), new Xx("j~RQYZXz{^~^O(Q~~aP!P!Qd~iO(R~~", 25, 323)],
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
          get: xx => Ux[xx] || -1
        }, {
          term: 343,
          get: xx => qx[xx] || -1
        }, {
          term: 95,
          get: xx => Lx[xx] || -1
        }],
        tokenPrec: 15201
      });
    var wx = Ox(54713),
      Bx = Ox(54696),
      Zx = Ox(54700),
      gx = Ox(54693);
    const Cx = [(0, gx.t)("function ${name}(${params}) {\n\t${}\n}", {
        label: "function",
        detail: "definition",
        type: "keyword"
      }), (0, gx.t)("for (let ${index} = 0; ${index} < ${bound}; ${index}++) {\n\t${}\n}", {
        label: "for",
        detail: "loop",
        type: "keyword"
      }), (0, gx.t)("for (let ${name} of ${collection}) {\n\t${}\n}", {
        label: "for",
        detail: "of loop",
        type: "keyword"
      }), (0, gx.t)("do {\n\t${}\n} while (${})", {
        label: "do",
        detail: "loop",
        type: "keyword"
      }), (0, gx.t)("while (${}) {\n\t${}\n}", {
        label: "while",
        detail: "loop",
        type: "keyword"
      }), (0, gx.t)("try {\n\t${}\n} catch (${error}) {\n\t${}\n}", {
        label: "try",
        detail: "/ catch block",
        type: "keyword"
      }), (0, gx.t)("if (${}) {\n\t${}\n}", {
        label: "if",
        detail: "block",
        type: "keyword"
      }), (0, gx.t)("if (${}) {\n\t${}\n} else {\n\t${}\n}", {
        label: "if",
        detail: "/ else block",
        type: "keyword"
      }), (0, gx.t)("class ${name} {\n\tconstructor(${params}) {\n\t\t${}\n\t}\n}", {
        label: "class",
        detail: "definition",
        type: "keyword"
      }), (0, gx.t)('import {${names}} from "${module}"\n${}', {
        label: "import",
        detail: "named",
        type: "keyword"
      }), (0, gx.t)('import ${name} from "${module}"\n${}', {
        label: "import",
        detail: "default",
        type: "keyword"
      })],
      kx = Cx.concat([(0, gx.t)("interface ${name} {\n\t${}\n}", {
        label: "interface",
        detail: "definition",
        type: "keyword"
      }), (0, gx.t)("type ${name} = ${type}", {
        label: "type",
        detail: "definition",
        type: "keyword"
      }), (0, gx.t)("enum ${name} {\n\t${}\n}", {
        label: "enum",
        detail: "definition",
        type: "keyword"
      })]),
      yx = new rx.s,
      vx = new Set(["Script", "Block", "FunctionExpression", "FunctionDeclaration", "ArrowFunction", "MethodDeclaration", "ForStatement"]);

    function xH(xx) {
      return (Hx, Ox) => {
        let rx = Hx.node.getChild("VariableDefinition");
        return rx && Ox(rx, xx), !0
      }
    }
    const HH = ["FunctionDeclaration"],
      OH = {
        FunctionDeclaration: xH("function"),
        ClassDeclaration: xH("class"),
        ClassExpression: () => !0,
        EnumDeclaration: xH("constant"),
        TypeAliasDeclaration: xH("type"),
        NamespaceDeclaration: xH("namespace"),
        VariableDefinition(xx, Hx) {
          xx.matchContext(HH) || Hx(xx, "variable")
        },
        TypeDefinition(xx, Hx) {
          Hx(xx, "type")
        },
        __proto__: null
      };

    function rH(xx, Hx) {
      let Ox = yx.get(Hx);
      if (Ox) return Ox;
      let Kx = [],
        hx = !0;

      function cx(Hx, Ox) {
        let rx = xx.sliceString(Hx.from, Hx.to);
        Kx.push({
          label: rx,
          type: Ox
        })
      }
      return Hx.cursor(rx.h.IncludeAnonymous).iterate((Hx => {
        if (hx) hx = !1;
        else if (Hx.name) {
          let xx = OH[Hx.name];
          if (xx && xx(Hx, cx) || vx.has(Hx.name)) return !1
        } else if (Hx.to - Hx.from > 8192) {
          for (let Ox of rH(xx, Hx.node)) Kx.push(Ox);
          return !1
        }
      })), yx.set(Hx, Kx), Kx
    }
    const KH = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,
      hH = ["TemplateString", "String", "RegExp", "LineComment", "BlockComment", "VariableDefinition", "TypeDefinition", "Label", "PropertyDefinition", "PropertyName", "PrivatePropertyDefinition", "PrivatePropertyName", "JSXText", "JSXAttributeValue", "JSXOpenTag", "JSXCloseTag", "JSXSelfClosingTag", ".", "?."];

    function cH(xx) {
      let Hx = (0, wx.ob)(xx.state).resolveInner(xx.pos, -1);
      if (hH.indexOf(Hx.name) > -1) return null;
      let Ox = "VariableName" == Hx.name || Hx.to - Hx.from < 20 && KH.test(xx.state.sliceDoc(Hx.from, Hx.to));
      if (!Ox && !xx.explicit) return null;
      let rx = [];
      for (let Kx = Hx; Kx; Kx = Kx.parent) vx.has(Kx.name) && (rx = rx.concat(rH(xx.state.doc, Kx)));
      return {
        options: rx,
        from: Ox ? Hx.from : xx.pos,
        validFor: KH
      }
    }
    const JH = wx.j.define({
        name: "javascript",
        parser: Vx.configure({
          props: [wx.V.add({
            IfStatement: (0, wx.s)({
              except: /^\s*({|else\b)/
            }),
            TryStatement: (0, wx.s)({
              except: /^\s*({|catch\b|finally\b)/
            }),
            LabeledStatement: wx.z,
            SwitchBody: xx => {
              let Hx = xx.textAfter,
                Ox = /^\s*\}/.test(Hx),
                rx = /^\s*(case|default)\b/.test(Hx);
              return xx.baseIndent + (Ox ? 0 : rx ? 1 : 2) * xx.unit
            },
            Block: (0, wx.v)({
              closing: "}"
            }),
            ArrowFunction: xx => xx.baseIndent + xx.unit,
            "TemplateString BlockComment": () => null,
            "Statement Property": (0, wx.s)({
              except: /^\s*{/
            }),
            JSXElement(xx) {
              let Hx = /^\s*<\//.test(xx.textAfter);
              return xx.lineIndent(xx.node.from) + (Hx ? 0 : xx.unit)
            },
            JSXEscape(xx) {
              let Hx = /\s*\}/.test(xx.textAfter);
              return xx.lineIndent(xx.node.from) + (Hx ? 0 : xx.unit)
            },
            "JSXOpenTag JSXSelfClosingTag": xx => xx.column(xx.node.from) + xx.unit
          }), wx.N.add({
            "Block ClassBody SwitchBody EnumBody ObjectExpression ArrayExpression ObjectType": wx.H,
            BlockComment: xx => ({
              from: xx.from + 2,
              to: xx.to - 2
            }),
            JSXElement(xx) {
              let Hx = xx.firstChild;
              if (!Hx || "JSXSelfClosingTag" == Hx.name) return null;
              let Ox = xx.lastChild;
              return {
                from: Hx.to,
                to: Ox.type.isError ? xx.to : Ox.from
              }
            },
            "JSXSelfClosingTag JSXOpenTag"(xx) {
              var Hx;
              let Ox = null === (Hx = xx.firstChild) || void 0 === Hx ? void 0 : Hx.nextSibling,
                rx = xx.lastChild;
              return !Ox || Ox.type.isError ? null : {
                from: Ox.to,
                to: rx.type.isError ? xx.to : rx.from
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
      tH = {
        test: xx => /^JSX/.test(xx.name),
        facet: (0, wx.u)({
          commentTokens: {
            block: {
              open: "{/*",
              close: "*/}"
            }
          }
        })
      },
      SH = JH.configure({
        dialect: "ts"
      }, "typescript"),
      DH = JH.configure({
        dialect: "jsx",
        props: [wx.fb.add((xx => xx.isTop ? [tH] : void 0))]
      }),
      oH = JH.configure({
        dialect: "jsx ts",
        props: [wx.fb.add((xx => xx.isTop ? [tH] : void 0))]
      }, "typescript");
    let iH = xx => ({
      label: xx,
      type: "keyword"
    });
    const XH = "break case const continue default delete export extends false finally in instanceof let new return static super switch this throw true typeof var yield".split(" ").map(iH),
      IH = XH.concat(["declare", "implements", "private", "protected", "public"].map(iH));

    function jH() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        Hx = xx.jsx ? xx.typescript ? oH : DH : xx.typescript ? SH : JH,
        Ox = xx.typescript ? kx.concat(IH) : Cx.concat(XH);
      return new wx.l(Hx, [JH.data.of({
        autocomplete: (0, gx.p)(hH, (0, gx.n)(Ox))
      }), JH.data.of({
        autocomplete: cH
      }), xx.jsx ? fH : []])
    }

    function NH(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xx.length;
      for (let rx = null === Hx || void 0 === Hx ? void 0 : Hx.firstChild; rx; rx = rx.nextSibling)
        if ("JSXIdentifier" == rx.name || "JSXBuiltin" == rx.name || "JSXNamespacedName" == rx.name || "JSXMemberExpression" == rx.name) return xx.sliceString(rx.from, Math.min(rx.to, Ox));
      return ""
    }
    const AH = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      fH = Zx.j.inputHandler.of(((xx, Hx, Ox, rx, Kx) => {
        if ((AH ? xx.composing : xx.compositionStarted) || xx.state.readOnly || Hx != Ox || ">" != rx && "/" != rx || !JH.isActiveAt(xx.state, Hx, -1)) return !1;
        let hx = Kx(),
          {
            state: cx
          } = hx,
          Jx = cx.changeByRange((xx => {
            var Hx;
            let Ox, {
                head: Kx
              } = xx,
              hx = (0, wx.ob)(cx).resolveInner(Kx - 1, -1);
            if ("JSXStartTag" == hx.name && (hx = hx.parent), cx.doc.sliceString(Kx - 1, Kx) != rx || "JSXAttributeValue" == hx.name && hx.to > Kx);
            else {
              if (">" == rx && "JSXFragmentTag" == hx.name) return {
                range: xx,
                changes: {
                  from: Kx,
                  insert: "</>"
                }
              };
              if ("/" == rx && "JSXStartCloseTag" == hx.name) {
                let xx = hx.parent,
                  rx = xx.parent;
                if (rx && xx.from == Kx - 2 && ((Ox = NH(cx.doc, rx.firstChild, Kx)) || "JSXFragmentTag" == (null === (Hx = rx.firstChild) || void 0 === Hx ? void 0 : Hx.name))) {
                  let xx = `${Ox}>`;
                  return {
                    range: Bx.h.cursor(Kx + xx.length, -1),
                    changes: {
                      from: Kx,
                      insert: xx
                    }
                  }
                }
              } else if (">" == rx) {
                let Hx = function(xx) {
                  for (;;) {
                    if ("JSXOpenTag" == xx.name || "JSXSelfClosingTag" == xx.name || "JSXFragmentTag" == xx.name) return xx;
                    if ("JSXEscape" == xx.name || !xx.parent) return null;
                    xx = xx.parent
                  }
                }(hx);
                if (Hx && "JSXOpenTag" == Hx.name && !/^\/?>|^<\//.test(cx.doc.sliceString(Kx, Kx + 2)) && (Ox = NH(cx.doc, Hx, Kx))) return {
                  range: xx,
                  changes: {
                    from: Kx,
                    insert: `</${Ox}>`
                  }
                }
              }
            }
            return {
              range: xx
            }
          }));
        return !Jx.changes.empty && (xx.dispatch([hx, cx.update(Jx, {
          userEvent: "input.complete",
          scrollIntoView: !0
        })]), !0)
      }))
  },
  54713: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      D: () => fH,
      H: () => Cx,
      K: () => SH,
      N: () => gx,
      Q: () => Ax,
      R: () => Mx,
      T: () => mx,
      V: () => nx,
      Y: () => Bx,
      _: () => Qx,
      cb: () => bx,
      db: () => qH,
      e: () => aH,
      f: () => sx,
      fb: () => ox,
      hb: () => YH,
      j: () => Ix,
      kb: () => Nx,
      l: () => dx,
      ob: () => jx,
      p: () => pH,
      s: () => Vx,
      t: () => dH,
      u: () => Dx,
      v: () => Ux,
      z: () => Lx
    });
    var rx, Kx = Ox(54722),
      hx = Ox(54696),
      cx = Ox(54700),
      Jx = Ox(54729),
      tx = Ox(54705);
    const Sx = new Kx.l;

    function Dx(xx) {
      return hx.l.define({
        combine: xx ? Hx => Hx.concat(xx) : void 0
      })
    }
    const ox = new Kx.l;
    class ix {
      constructor(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this.data = xx, this.name = rx, hx.k.prototype.hasOwnProperty("tree") || Object.defineProperty(hx.k.prototype, "tree", {
          get() {
            return jx(this)
          }
        }), this.parser = Hx, this.extension = [ux.of(this), hx.k.languageData.of(((xx, Hx, Ox) => {
          let rx = Xx(xx, Hx, Ox),
            Kx = rx.type.prop(Sx);
          if (!Kx) return [];
          let hx = xx.facet(Kx),
            cx = rx.type.prop(ox);
          if (cx) {
            let Kx = rx.resolve(Hx - rx.from, Ox);
            for (let Hx of cx)
              if (Hx.test(Kx, xx)) {
                let Ox = xx.facet(Hx.facet);
                return "replace" == Hx.type ? Ox : Ox.concat(hx)
              }
          }
          return hx
        }))].concat(Ox)
      }
      isActiveAt(xx, Hx) {
        return Xx(xx, Hx, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1).type.prop(Sx) == this.data
      }
      findRegions(xx) {
        let Hx = xx.facet(ux);
        if ((null === Hx || void 0 === Hx ? void 0 : Hx.data) == this.data) return [{
          from: 0,
          to: xx.doc.length
        }];
        if (!Hx || !Hx.allowsNesting) return [];
        let Ox = [],
          rx = (xx, Hx) => {
            if (xx.prop(Sx) == this.data) return void Ox.push({
              from: Hx,
              to: Hx + xx.length
            });
            let hx = xx.prop(Kx.l.mounted);
            if (hx) {
              if (hx.tree.prop(Sx) == this.data) {
                if (hx.overlay)
                  for (let xx of hx.overlay) Ox.push({
                    from: xx.from + Hx,
                    to: xx.to + Hx
                  });
                else Ox.push({
                  from: Hx,
                  to: Hx + xx.length
                });
                return
              }
              if (hx.overlay) {
                let xx = Ox.length;
                if (rx(hx.tree, hx.overlay[0].from + Hx), Ox.length > xx) return
              }
            }
            for (let Ox = 0; Ox < xx.children.length; Ox++) {
              let hx = xx.children[Ox];
              hx instanceof Kx.A && rx(hx, xx.positions[Ox] + Hx)
            }
          };
        return rx(jx(xx), 0), Ox
      }
      get allowsNesting() {
        return !0
      }
    }

    function Xx(xx, Hx, Ox) {
      let rx = xx.facet(ux),
        hx = jx(xx).topNode;
      if (!rx || rx.allowsNesting)
        for (let cx = hx; cx; cx = cx.enter(Hx, Ox, Kx.h.ExcludeBuffers | Kx.h.EnterBracketed)) cx.type.isTop && (hx = cx);
      return hx
    }
    ix.setState = hx.y.define();
    class Ix extends ix {
      constructor(xx, Hx, Ox) {
        super(xx, Hx, [], Ox), this.parser = Hx
      }
      static define(xx) {
        let Hx = Dx(xx.languageData);
        return new Ix(Hx, xx.parser.configure({
          props: [Sx.add((xx => xx.isTop ? Hx : void 0))]
        }), xx.name)
      }
      configure(xx, Hx) {
        return new Ix(this.data, this.parser.configure(xx), Hx || this.name)
      }
      get allowsNesting() {
        return this.parser.hasWrappers()
      }
    }

    function jx(xx) {
      let Hx = xx.field(ix.state, !1);
      return Hx ? Hx.tree : Kx.A.empty
    }

    function Nx(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx.doc.length;
      var Ox;
      return (null === (Ox = xx.field(ix.state, !1)) || void 0 === Ox ? void 0 : Ox.context.isDone(Hx)) || !1
    }

    function Ax(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx.viewport.to,
        Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        rx = function(xx, Hx) {
          let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
          var rx;
          let Kx = null === (rx = xx.field(ix.state, !1)) || void 0 === rx ? void 0 : rx.context;
          if (!Kx) return null;
          let hx = Kx.viewport;
          Kx.updateViewport({
            from: 0,
            to: Hx
          });
          let cx = Kx.isDone(Hx) || Kx.work(Ox, Hx) ? Kx.tree : null;
          return Kx.updateViewport(hx), cx
        }(xx.state, Hx, Ox);
      return rx != jx(xx.state) && xx.dispatch({}), !!rx
    }
    class fx {
      constructor(xx) {
        this.doc = xx, this.cursorPos = 0, this.string = "", this.cursor = xx.iter()
      }
      get length() {
        return this.doc.length
      }
      syncTo(xx) {
        return this.string = this.cursor.next(xx - this.cursorPos).value, this.cursorPos = xx + this.string.length, this.cursorPos - this.string.length
      }
      chunk(xx) {
        return this.syncTo(xx), this.string
      }
      get lineChunks() {
        return !0
      }
      read(xx, Hx) {
        let Ox = this.cursorPos - this.string.length;
        return xx < Ox || Hx >= this.cursorPos ? this.doc.sliceString(xx, Hx) : this.string.slice(xx - Ox, Hx - Ox)
      }
    }
    let Tx = null;
    class ax {
      constructor(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          rx = arguments.length > 3 ? arguments[3] : void 0,
          Kx = arguments.length > 4 ? arguments[4] : void 0,
          hx = arguments.length > 5 ? arguments[5] : void 0,
          cx = arguments.length > 6 ? arguments[6] : void 0,
          Jx = arguments.length > 7 ? arguments[7] : void 0;
        this.parser = xx, this.state = Hx, this.fragments = Ox, this.tree = rx, this.treeLen = Kx, this.viewport = hx, this.skipped = cx, this.scheduleOn = Jx, this.parse = null, this.tempSkipped = []
      }
      static create(xx, Hx, Ox) {
        return new ax(xx, Hx, [], Kx.A.empty, 0, Ox, [], null)
      }
      startParse() {
        return this.parser.startParse(new fx(this.state.doc), this.fragments)
      }
      work(xx, Hx) {
        return null != Hx && Hx >= this.state.doc.length && (Hx = void 0), this.tree != Kx.A.empty && this.isDone(null !== Hx && void 0 !== Hx ? Hx : this.state.doc.length) ? (this.takeTree(), !0) : this.withContext((() => {
          var Ox;
          if ("number" == typeof xx) {
            let Hx = Date.now() + xx;
            xx = () => Date.now() > Hx
          }
          for (this.parse || (this.parse = this.startParse()), null != Hx && (null == this.parse.stoppedAt || this.parse.stoppedAt > Hx) && Hx < this.state.doc.length && this.parse.stopAt(Hx);;) {
            let rx = this.parse.advance();
            if (rx) {
              if (this.fragments = this.withoutTempSkipped(Kx.z.addTree(rx, this.fragments, null != this.parse.stoppedAt)), this.treeLen = null !== (Ox = this.parse.stoppedAt) && void 0 !== Ox ? Ox : this.state.doc.length, this.tree = rx, this.parse = null, !(this.treeLen < (null !== Hx && void 0 !== Hx ? Hx : this.state.doc.length))) return !0;
              this.parse = this.startParse()
            }
            if (xx()) return !1
          }
        }))
      }
      takeTree() {
        let xx, Hx;
        this.parse && (xx = this.parse.parsedPos) >= this.treeLen && ((null == this.parse.stoppedAt || this.parse.stoppedAt > xx) && this.parse.stopAt(xx), this.withContext((() => {
          for (; !(Hx = this.parse.advance()););
        })), this.treeLen = xx, this.tree = Hx, this.fragments = this.withoutTempSkipped(Kx.z.addTree(this.tree, this.fragments, !0)), this.parse = null)
      }
      withContext(xx) {
        let Hx = Tx;
        Tx = this;
        try {
          return xx()
        } finally {
          Tx = Hx
        }
      }
      withoutTempSkipped(xx) {
        for (let Hx; Hx = this.tempSkipped.pop();) xx = Px(xx, Hx.from, Hx.to);
        return xx
      }
      changes(xx, Hx) {
        let {
          fragments: Ox,
          tree: rx,
          treeLen: hx,
          viewport: cx,
          skipped: Jx
        } = this;
        if (this.takeTree(), !xx.empty) {
          let Hx = [];
          if (xx.iterChangedRanges(((xx, Ox, rx, Kx) => Hx.push({
              fromA: xx,
              toA: Ox,
              fromB: rx,
              toB: Kx
            }))), Ox = Kx.z.applyChanges(Ox, Hx), rx = Kx.A.empty, hx = 0, cx = {
              from: xx.mapPos(cx.from, -1),
              to: xx.mapPos(cx.to, 1)
            }, this.skipped.length) {
            Jx = [];
            for (let Hx of this.skipped) {
              let Ox = xx.mapPos(Hx.from, 1),
                rx = xx.mapPos(Hx.to, -1);
              Ox < rx && Jx.push({
                from: Ox,
                to: rx
              })
            }
          }
        }
        return new ax(this.parser, Hx, Ox, rx, hx, cx, Jx, this.scheduleOn)
      }
      updateViewport(xx) {
        if (this.viewport.from == xx.from && this.viewport.to == xx.to) return !1;
        this.viewport = xx;
        let Hx = this.skipped.length;
        for (let Ox = 0; Ox < this.skipped.length; Ox++) {
          let {
            from: Hx,
            to: rx
          } = this.skipped[Ox];
          Hx < xx.to && rx > xx.from && (this.fragments = Px(this.fragments, Hx, rx), this.skipped.splice(Ox--, 1))
        }
        return !(this.skipped.length >= Hx) && (this.reset(), !0)
      }
      reset() {
        this.parse && (this.takeTree(), this.parse = null)
      }
      skipUntilInView(xx, Hx) {
        this.skipped.push({
          from: xx,
          to: Hx
        })
      }
      static getSkippingParser(xx) {
        return new class extends Kx.v {
          createParse(Hx, Ox, rx) {
            let hx = rx[0].from,
              cx = rx[rx.length - 1].to;
            return {
              parsedPos: hx,
              advance() {
                let Hx = Tx;
                if (Hx) {
                  for (let xx of rx) Hx.tempSkipped.push(xx);
                  xx && (Hx.scheduleOn = Hx.scheduleOn ? Promise.all([Hx.scheduleOn, xx]) : xx)
                }
                return this.parsedPos = cx, new Kx.A(Kx.p.none, [], [], cx - hx)
              },
              stoppedAt: null,
              stopAt() {}
            }
          }
        }
      }
      isDone(xx) {
        xx = Math.min(xx, this.state.doc.length);
        let Hx = this.fragments;
        return this.treeLen >= xx && Hx.length && 0 == Hx[0].from && Hx[0].to >= xx
      }
      static get() {
        return Tx
      }
    }

    function Px(xx, Hx, Ox) {
      return Kx.z.applyChanges(xx, [{
        fromA: Hx,
        toA: Ox,
        fromB: Hx,
        toB: Ox
      }])
    }
    class zx {
      constructor(xx) {
        this.context = xx, this.tree = xx.tree
      }
      apply(xx) {
        if (!xx.docChanged && this.tree == this.context.tree) return this;
        let Hx = this.context.changes(xx.changes, xx.state),
          Ox = this.context.treeLen == xx.startState.doc.length ? void 0 : Math.max(xx.changes.mapPos(this.context.treeLen), Hx.viewport.to);
        return Hx.work(20, Ox) || Hx.takeTree(), new zx(Hx)
      }
      static init(xx) {
        let Hx = Math.min(3e3, xx.doc.length),
          Ox = ax.create(xx.facet(ux).parser, xx, {
            from: 0,
            to: Hx
          });
        return Ox.work(20, Hx) || Ox.takeTree(), new zx(Ox)
      }
    }
    ix.state = hx.z.define({
      create: zx.init,
      update(xx, Hx) {
        for (let Ox of Hx.effects)
          if (Ox.is(ix.setState)) return Ox.value;
        return Hx.startState.facet(ux) != Hx.state.facet(ux) ? zx.init(Hx.state) : xx.apply(Hx)
      }
    });
    let Wx = xx => {
      let Hx = setTimeout((() => xx()), 500);
      return () => clearTimeout(Hx)
    };
    "undefined" != typeof requestIdleCallback && (Wx = xx => {
      let Hx = -1,
        Ox = setTimeout((() => {
          Hx = requestIdleCallback(xx, {
            timeout: 400
          })
        }), 100);
      return () => Hx < 0 ? clearTimeout(Ox) : cancelIdleCallback(Hx)
    });
    const Yx = "undefined" != typeof navigator && (null === (rx = navigator.scheduling) || void 0 === rx ? void 0 : rx.isInputPending) ? () => navigator.scheduling.isInputPending() : null,
      Fx = cx.q.fromClass(class {
        constructor(xx) {
          this.view = xx, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork()
        }
        update(xx) {
          let Hx = this.view.state.field(ix.state).context;
          (Hx.updateViewport(xx.view.viewport) || this.view.viewport.to > Hx.treeLen) && this.scheduleWork(), (xx.docChanged || xx.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(Hx)
        }
        scheduleWork() {
          if (this.working) return;
          let {
            state: xx
          } = this.view, Hx = xx.field(ix.state);
          Hx.tree == Hx.context.tree && Hx.context.isDone(xx.doc.length) || (this.working = Wx(this.work))
        }
        work(xx) {
          this.working = null;
          let Hx = Date.now();
          if (this.chunkEnd < Hx && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = Hx + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return;
          let {
            state: Ox,
            viewport: {
              to: rx
            }
          } = this.view, Kx = Ox.field(ix.state);
          if (Kx.tree == Kx.context.tree && Kx.context.isDone(rx + 1e5)) return;
          let hx = Date.now() + Math.min(this.chunkBudget, 100, xx && !Yx ? Math.max(25, xx.timeRemaining() - 5) : 1e9),
            cx = Kx.context.treeLen < rx && Ox.doc.length > rx + 1e3,
            Jx = Kx.context.work((() => Yx && Yx() || Date.now() > hx), rx + (cx ? 0 : 1e5));
          this.chunkBudget -= Date.now() - Hx, (Jx || this.chunkBudget <= 0) && (Kx.context.takeTree(), this.view.dispatch({
            effects: ix.setState.of(new zx(Kx.context))
          })), this.chunkBudget > 0 && (!Jx || cx) && this.scheduleWork(), this.checkAsyncSchedule(Kx.context)
        }
        checkAsyncSchedule(xx) {
          xx.scheduleOn && (this.workScheduled++, xx.scheduleOn.then((() => this.scheduleWork())).catch((xx => (0, cx.bb)(this.view.state, xx))).then((() => this.workScheduled--)), xx.scheduleOn = null)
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
      ux = hx.l.define({
        combine: xx => xx.length ? xx[0] : null,
        enables: xx => [ix.state, Fx, cx.j.contentAttributes.compute([xx], (Hx => {
          let Ox = Hx.facet(xx);
          return Ox && Ox.name ? {
            "data-language": Ox.name
          } : {}
        }))]
      });
    class dx {
      constructor(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        this.language = xx, this.support = Hx, this.extension = [xx, Hx]
      }
    }
    const Gx = hx.l.define(),
      bx = hx.l.define({
        combine: xx => {
          if (!xx.length) return "  ";
          let Hx = xx[0];
          if (!Hx || /\S/.test(Hx) || Array.from(Hx).some((xx => xx != Hx[0]))) throw new Error("Invalid indent unit: " + JSON.stringify(xx[0]));
          return Hx
        }
      });

    function Mx(xx) {
      let Hx = xx.facet(bx);
      return 9 == Hx.charCodeAt(0) ? xx.tabSize * Hx.length : Hx.length
    }

    function Qx(xx, Hx) {
      let Ox = "",
        rx = xx.tabSize,
        Kx = xx.facet(bx)[0];
      if ("\t" == Kx) {
        for (; Hx >= rx;) Ox += "\t", Hx -= rx;
        Kx = " "
      }
      for (let hx = 0; hx < Hx; hx++) Ox += Kx;
      return Ox
    }

    function mx(xx, Hx) {
      xx instanceof hx.k && (xx = new sx(xx));
      for (let rx of xx.state.facet(Gx)) {
        let Ox = rx(xx, Hx);
        if (void 0 !== Ox) return Ox
      }
      let Ox = jx(xx.state);
      return Ox.length >= Hx ? function(xx, Hx, Ox) {
        let rx = Hx.resolveStack(Ox),
          Kx = Hx.resolveInner(Ox, -1).resolve(Ox, 0).enterUnfinishedNodesBefore(Ox);
        if (Kx != rx.node) {
          let xx = [];
          for (let Hx = Kx; Hx && !(Hx.from < rx.node.from || Hx.to > rx.node.to || Hx.from == rx.node.from && Hx.type == rx.node.type); Hx = Hx.parent) xx.push(Hx);
          for (let Hx = xx.length - 1; Hx >= 0; Hx--) rx = {
            node: xx[Hx],
            next: rx
          }
        }
        return lx(rx, xx, Ox)
      }(xx, Ox, Hx) : null
    }
    class sx {
      constructor(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.state = xx, this.options = Hx, this.unit = Mx(xx)
      }
      lineAt(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Ox = this.state.doc.lineAt(xx),
          {
            simulateBreak: rx,
            simulateDoubleBreak: Kx
          } = this.options;
        return null != rx && rx >= Ox.from && rx <= Ox.to ? Kx && rx == xx ? {
          text: "",
          from: xx
        } : (Hx < 0 ? rx < xx : rx <= xx) ? {
          text: Ox.text.slice(rx - Ox.from),
          from: rx
        } : {
          text: Ox.text.slice(0, rx - Ox.from),
          from: Ox.from
        } : Ox
      }
      textAfterPos(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        if (this.options.simulateDoubleBreak && xx == this.options.simulateBreak) return "";
        let {
          text: Ox,
          from: rx
        } = this.lineAt(xx, Hx);
        return Ox.slice(xx - rx, Math.min(Ox.length, xx + 100 - rx))
      }
      column(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: Ox,
            from: rx
          } = this.lineAt(xx, Hx),
          Kx = this.countColumn(Ox, xx - rx),
          hx = this.options.overrideIndentation ? this.options.overrideIndentation(rx) : -1;
        return hx > -1 && (Kx += hx - this.countColumn(Ox, Ox.search(/\S|$/))), Kx
      }
      countColumn(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx.length;
        return (0, hx.L)(xx, this.state.tabSize, Hx)
      }
      lineIndent(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: Ox,
            from: rx
          } = this.lineAt(xx, Hx),
          Kx = this.options.overrideIndentation;
        if (Kx) {
          let xx = Kx(rx);
          if (xx > -1) return xx
        }
        return this.countColumn(Ox, Ox.search(/\S|$/))
      }
      get simulatedBreak() {
        return this.options.simulateBreak || null
      }
    }
    const nx = new Kx.l;

    function lx(xx, Hx, Ox) {
      for (let rx = xx; rx; rx = rx.next) {
        let xx = ex(rx.node);
        if (xx) return xx(Ex.create(Hx, Ox, rx))
      }
      return 0
    }

    function ex(xx) {
      let Hx = xx.type.prop(nx);
      if (Hx) return Hx;
      let Ox, rx = xx.firstChild;
      if (rx && (Ox = rx.type.prop(Kx.l.closedBy))) {
        let Hx = xx.lastChild,
          rx = Hx && Ox.indexOf(Hx.name) > -1;
        return xx => qx(xx, !0, 1, void 0, rx && ! function(xx) {
          return xx.pos == xx.options.simulateBreak && xx.options.simulateDoubleBreak
        }(xx) ? Hx.from : void 0)
      }
      return null == xx.parent ? px : null
    }

    function px() {
      return 0
    }
    class Ex extends sx {
      constructor(xx, Hx, Ox) {
        super(xx.state, xx.options), this.base = xx, this.pos = Hx, this.context = Ox
      }
      get node() {
        return this.context.node
      }
      static create(xx, Hx, Ox) {
        return new Ex(xx, Hx, Ox)
      }
      get textAfter() {
        return this.textAfterPos(this.pos)
      }
      get baseIndent() {
        return this.baseIndentFor(this.node)
      }
      baseIndentFor(xx) {
        let Hx = this.state.doc.lineAt(xx.from);
        for (;;) {
          let Ox = xx.resolve(Hx.from);
          for (; Ox.parent && Ox.parent.from == Ox.from;) Ox = Ox.parent;
          if (Rx(Ox, xx)) break;
          Hx = this.state.doc.lineAt(Ox.from)
        }
        return this.lineIndent(Hx.from)
      }
      continue () {
        return lx(this.context.next, this.base, this.pos)
      }
    }

    function Rx(xx, Hx) {
      for (let Ox = Hx; Ox; Ox = Ox.parent)
        if (xx == Ox) return !0;
      return !1
    }

    function Ux(xx) {
      let {
        closing: Hx,
        align: Ox = !0,
        units: rx = 1
      } = xx;
      return xx => qx(xx, Ox, rx, Hx)
    }

    function qx(xx, Hx, Ox, rx, Kx) {
      let hx = xx.textAfter,
        cx = hx.match(/^\s*/)[0].length,
        Jx = rx && hx.slice(cx, cx + rx.length) == rx || Kx == xx.pos + cx,
        tx = Hx ? function(xx) {
          let Hx = xx.node,
            Ox = Hx.childAfter(Hx.from),
            rx = Hx.lastChild;
          if (!Ox) return null;
          let Kx = xx.options.simulateBreak,
            hx = xx.state.doc.lineAt(Ox.from),
            cx = null == Kx || Kx <= hx.from ? hx.to : Math.min(hx.to, Kx);
          for (let Jx = Ox.to;;) {
            let xx = Hx.childAfter(Jx);
            if (!xx || xx == rx) return null;
            if (!xx.type.isSkipped) {
              if (xx.from >= cx) return null;
              let Hx = /^ */.exec(hx.text.slice(Ox.to - hx.from))[0].length;
              return {
                from: Ox.from,
                to: Ox.to + Hx
              }
            }
            Jx = xx.to
          }
        }(xx) : null;
      return tx ? Jx ? xx.column(tx.from) : xx.column(tx.to) : xx.baseIndent + (Jx ? 0 : xx.unit * Ox)
    }
    const Lx = xx => xx.baseIndent;

    function Vx() {
      let {
        except: xx,
        units: Hx = 1
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return Ox => {
        let rx = xx && xx.test(Ox.textAfter);
        return Ox.baseIndent + (rx ? 0 : Hx * Ox.unit)
      }
    }
    const wx = 200;

    function Bx() {
      return hx.k.transactionFilter.of((xx => {
        if (!xx.docChanged || !xx.isUserEvent("input.type") && !xx.isUserEvent("input.complete")) return xx;
        let Hx = xx.startState.languageDataAt("indentOnInput", xx.startState.selection.main.head);
        if (!Hx.length) return xx;
        let Ox = xx.newDoc,
          {
            head: rx
          } = xx.newSelection.main,
          Kx = Ox.lineAt(rx);
        if (rx > Kx.from + wx) return xx;
        let hx = Ox.sliceString(Kx.from, rx);
        if (!Hx.some((xx => xx.test(hx)))) return xx;
        let {
          state: cx
        } = xx, Jx = -1, tx = [];
        for (let {
            head: Sx
          }
          of cx.selection.bN) {
          let xx = cx.doc.lineAt(Sx);
          if (xx.from == Jx) continue;
          Jx = xx.from;
          let Hx = mx(cx, xx.from);
          if (null == Hx) continue;
          let Ox = /^\s*/.exec(xx.text)[0],
            rx = Qx(cx, Hx);
          Ox != rx && tx.push({
            from: xx.from,
            to: xx.from + Ox.length,
            insert: rx
          })
        }
        return tx.length ? [xx, {
          changes: tx,
          sequential: !0
        }] : xx
      }))
    }
    const Zx = hx.l.define(),
      gx = new Kx.l;

    function Cx(xx) {
      let Hx = xx.firstChild,
        Ox = xx.lastChild;
      return Hx && Hx.to < Ox.from ? {
        from: Hx.to,
        to: Ox.type.isError ? xx.to : Ox.from
      } : null
    }

    function kx(xx) {
      let Hx = xx.lastChild;
      return Hx && Hx.to == xx.to && Hx.type.isError
    }

    function yx(xx, Hx, Ox) {
      for (let rx of xx.facet(Zx)) {
        let Kx = rx(xx, Hx, Ox);
        if (Kx) return Kx
      }
      return function(xx, Hx, Ox) {
        let rx = jx(xx);
        if (rx.length < Ox) return null;
        let Kx = null;
        for (let hx = rx.resolveStack(Ox, 1); hx; hx = hx.next) {
          let cx = hx.node;
          if (cx.to <= Ox || cx.from > Ox) continue;
          if (Kx && cx.from < Hx) break;
          let Jx = cx.type.prop(gx);
          if (Jx && (cx.to < rx.length - 50 || rx.length == xx.doc.length || !kx(cx))) {
            let rx = Jx(cx, xx);
            rx && rx.from <= Ox && rx.from >= Hx && rx.to > Ox && (Kx = rx)
          }
        }
        return Kx
      }(xx, Hx, Ox)
    }

    function vx(xx, Hx) {
      let Ox = Hx.mapPos(xx.from, 1),
        rx = Hx.mapPos(xx.to, -1);
      return Ox >= rx ? void 0 : {
        from: Ox,
        to: rx
      }
    }
    const xH = hx.y.define({
        map: vx
      }),
      HH = hx.y.define({
        map: vx
      });

    function OH(xx) {
      let Hx = [];
      for (let {
          head: Ox
        }
        of xx.state.selection.bN) Hx.some((xx => xx.from <= Ox && xx.to >= Ox)) || Hx.push(xx.lineBlockAt(Ox));
      return Hx
    }
    const rH = hx.z.define({
      create: () => cx.d.none,
      update(xx, Hx) {
        Hx.isUserEvent("delete") && Hx.changes.iterChangedRanges(((Hx, Ox) => xx = KH(xx, Hx, Ox))), xx = xx.map(Hx.changes);
        for (let Ox of Hx.effects)
          if (Ox.is(xH) && !cH(xx, Ox.value.from, Ox.value.to)) {
            let {
              preparePlaceholder: rx
            } = Hx.state.facet(oH), Kx = rx ? cx.d.replace({
              widget: new jH(rx(Hx.state, Ox.value))
            }) : IH;
            xx = xx.update({
              add: [Kx.range(Ox.value.from, Ox.value.to)]
            })
          } else Ox.is(HH) && (xx = xx.update({
            filter: (xx, Hx) => Ox.value.from != xx || Ox.value.to != Hx,
            filterFrom: Ox.value.from,
            filterTo: Ox.value.to
          }));
        return Hx.selection && (xx = KH(xx, Hx.selection.main.head)), xx
      },
      provide: xx => cx.j.tO.from(xx),
      toJSON(xx, Hx) {
        let Ox = [];
        return xx.between(0, Hx.doc.length, ((xx, Hx) => {
          Ox.push(xx, Hx)
        })), Ox
      },
      fromJSON(xx) {
        if (!Array.isArray(xx) || xx.length % 2) throw new RangeError("Invalid JSON for fold state");
        let Hx = [];
        for (let Ox = 0; Ox < xx.length;) {
          let rx = xx[Ox++],
            Kx = xx[Ox++];
          if ("number" != typeof rx || "number" != typeof Kx) throw new RangeError("Invalid JSON for fold state");
          Hx.push(IH.range(rx, Kx))
        }
        return cx.d.set(Hx, !0)
      }
    });

    function KH(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Hx,
        rx = !1;
      return xx.between(Hx, Ox, ((xx, Kx) => {
        xx < Ox && Kx > Hx && (rx = !0)
      })), rx ? xx.update({
        filterFrom: Hx,
        filterTo: Ox,
        filter: (xx, rx) => xx >= Ox || rx <= Hx
      }) : xx
    }

    function hH(xx, Hx, Ox) {
      var rx;
      let Kx = null;
      return null === (rx = xx.field(rH, !1)) || void 0 === rx || rx.between(Hx, Ox, ((xx, Hx) => {
        (!Kx || Kx.from > xx) && (Kx = {
          from: xx,
          to: Hx
        })
      })), Kx
    }

    function cH(xx, Hx, Ox) {
      let rx = !1;
      return xx.between(Hx, Hx, ((xx, Kx) => {
        xx == Hx && Kx == Ox && (rx = !0)
      })), rx
    }

    function JH(xx, Hx) {
      return xx.field(rH, !1) ? Hx : Hx.concat(hx.y.appendConfig.of(iH()))
    }

    function tH(xx, Hx) {
      let Ox = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
        rx = xx.state.doc.lineAt(Hx.from).number,
        Kx = xx.state.doc.lineAt(Hx.to).number;
      return cx.j.announce.of(`${xx.state.phrase(Ox?"Folded lines":"Unfolded lines")} ${rx} ${xx.state.phrase("to")} ${Kx}.`)
    }
    const SH = [{
        key: "Ctrl-Shift-[",
        mac: "Cmd-Alt-[",
        run: xx => {
          for (let Hx of OH(xx)) {
            let Ox = yx(xx.state, Hx.from, Hx.to);
            if (Ox) return xx.dispatch({
              effects: JH(xx.state, [xH.of(Ox), tH(xx, Ox)])
            }), !0
          }
          return !1
        }
      }, {
        key: "Ctrl-Shift-]",
        mac: "Cmd-Alt-]",
        run: xx => {
          if (!xx.state.field(rH, !1)) return !1;
          let Hx = [];
          for (let Ox of OH(xx)) {
            let rx = hH(xx.state, Ox.from, Ox.to);
            rx && Hx.push(HH.of(rx), tH(xx, rx, !1))
          }
          return Hx.length && xx.dispatch({
            effects: Hx
          }), Hx.length > 0
        }
      }, {
        key: "Ctrl-Alt-[",
        run: xx => {
          let {
            state: Hx
          } = xx, Ox = [];
          for (let rx = 0; rx < Hx.doc.length;) {
            let Kx = xx.lineBlockAt(rx),
              hx = yx(Hx, Kx.from, Kx.to);
            hx && Ox.push(xH.of(hx)), rx = (hx ? xx.lineBlockAt(hx.to) : Kx).to + 1
          }
          return Ox.length && xx.dispatch({
            effects: JH(xx.state, Ox)
          }), !!Ox.length
        }
      }, {
        key: "Ctrl-Alt-]",
        run: xx => {
          let Hx = xx.state.field(rH, !1);
          if (!Hx || !Hx.size) return !1;
          let Ox = [];
          return Hx.between(0, xx.state.doc.length, ((xx, Hx) => {
            Ox.push(HH.of({
              from: xx,
              to: Hx
            }))
          })), xx.dispatch({
            effects: Ox
          }), !0
        }
      }],
      DH = {
        placeholderDOM: null,
        preparePlaceholder: null,
        placeholderText: "\u2026"
      },
      oH = hx.l.define({
        combine: xx => (0, hx.I)(xx, DH)
      });

    function iH(xx) {
      let Hx = [rH, TH];
      return xx && Hx.push(oH.of(xx)), Hx
    }

    function XH(xx, Hx) {
      let {
        state: Ox
      } = xx, rx = Ox.facet(oH), Kx = Hx => {
        let Ox = xx.lineBlockAt(xx.posAtDOM(Hx.target)),
          rx = hH(xx.state, Ox.from, Ox.to);
        rx && xx.dispatch({
          effects: HH.of(rx)
        }), Hx.preventDefault()
      };
      if (rx.placeholderDOM) return rx.placeholderDOM(xx, Kx, Hx);
      let hx = document.createElement("span");
      return hx.textContent = rx.placeholderText, hx.setAttribute("aria-label", Ox.phrase("folded code")), hx.title = Ox.phrase("unfold"), hx.className = "cm-foldPlaceholder", hx.onclick = Kx, hx
    }
    const IH = cx.d.replace({
      widget: new class extends cx.t {
        toDOM(xx) {
          return XH(xx, null)
        }
      }
    });
    class jH extends cx.t {
      constructor(xx) {
        super(), this.value = xx
      }
      eq(xx) {
        return this.value == xx.value
      }
      toDOM(xx) {
        return XH(xx, this.value)
      }
    }
    const NH = {
      openText: "\u2304",
      closedText: "\u203a",
      markerDOM: null,
      domEventHandlers: {},
      foldingChanged: () => !1
    };
    class AH extends cx.m {
      constructor(xx, Hx) {
        super(), this.config = xx, this.open = Hx
      }
      eq(xx) {
        return this.config == xx.config && this.open == xx.open
      }
      toDOM(xx) {
        if (this.config.markerDOM) return this.config.markerDOM(this.open);
        let Hx = document.createElement("span");
        return Hx.textContent = this.open ? this.config.openText : this.config.closedText, Hx.title = xx.state.phrase(this.open ? "Fold line" : "Unfold line"), Hx
      }
    }

    function fH() {
      let xx = {
          ...NH,
          ...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
        },
        Hx = new AH(xx, !0),
        Ox = new AH(xx, !1),
        rx = cx.q.fromClass(class {
          constructor(xx) {
            this.from = xx.viewport.from, this.markers = this.buildMarkers(xx)
          }
          update(Hx) {
            (Hx.docChanged || Hx.viewportChanged || Hx.startState.facet(ux) != Hx.state.facet(ux) || Hx.startState.field(rH, !1) != Hx.state.field(rH, !1) || jx(Hx.startState) != jx(Hx.state) || xx.foldingChanged(Hx)) && (this.markers = this.buildMarkers(Hx.view))
          }
          buildMarkers(xx) {
            let rx = new hx.s;
            for (let Kx of xx.viewportLineBlocks) {
              let hx = hH(xx.state, Kx.from, Kx.to) ? Ox : yx(xx.state, Kx.from, Kx.to) ? Hx : null;
              hx && rx.add(Kx.from, Kx.from, hx)
            }
            return rx.finish()
          }
        }),
        {
          domEventHandlers: Kx
        } = xx;
      return [rx, (0, cx.J)({
        class: "cm-foldGutter",
        markers(xx) {
          var Hx;
          return (null === (Hx = xx.plugin(rx)) || void 0 === Hx ? void 0 : Hx.markers) || hx.t.empty
        },
        initialSpacer: () => new AH(xx, !1),
        domEventHandlers: {
          ...Kx,
          click: (xx, Hx, Ox) => {
            if (Kx.click && Kx.click(xx, Hx, Ox)) return !0;
            let rx = hH(xx.state, Hx.from, Hx.to);
            if (rx) return xx.dispatch({
              effects: HH.of(rx)
            }), !0;
            let hx = yx(xx.state, Hx.from, Hx.to);
            return !!hx && (xx.dispatch({
              effects: xH.of(hx)
            }), !0)
          }
        }
      }), iH()]
    }
    const TH = cx.j.baseTheme({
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
    class aH {
      constructor(xx, Hx) {
        let Ox;

        function rx(xx) {
          let Hx = tx.c.newName();
          return (Ox || (Ox = Object.create(null)))["." + Hx] = xx, Hx
        }
        this.specs = xx;
        const Kx = "string" == typeof Hx.all ? Hx.all : Hx.all ? rx(Hx.all) : void 0,
          hx = Hx.scope;
        this.scope = hx instanceof ix ? xx => xx.prop(Sx) == hx.data : hx ? xx => xx == hx : void 0, this.style = (0, Jx.g)(xx.map((xx => ({
          tag: xx.tag,
          class: xx.class || rx(Object.assign({}, xx, {
            tag: null
          }))
        }))), {
          all: Kx
        }).style, this.module = Ox ? new tx.c(Ox) : null, this.themeType = Hx.themeType
      }
      static define(xx, Hx) {
        return new aH(xx, Hx || {})
      }
    }
    const PH = hx.l.define(),
      zH = hx.l.define({
        combine: xx => xx.length ? [xx[0]] : null
      });

    function WH(xx) {
      let Hx = xx.facet(PH);
      return Hx.length ? Hx : xx.facet(zH)
    }

    function YH(xx, Hx) {
      let Ox, rx = [uH];
      return xx instanceof aH && (xx.module && rx.push(cx.j.styleModule.of(xx.module)), Ox = xx.themeType), (null === Hx || void 0 === Hx ? void 0 : Hx.fallback) ? rx.push(zH.of(xx)) : Ox ? rx.push(PH.computeN([cx.j.darkTheme], (Hx => Hx.facet(cx.j.darkTheme) == ("dark" == Ox) ? [xx] : []))) : rx.push(PH.of(xx)), rx
    }
    class FH {
      constructor(xx) {
        this.markCache = Object.create(null), this.tree = jx(xx.state), this.tO = this.buildDeco(xx, WH(xx.state)), this.decoratedTo = xx.viewport.to
      }
      update(xx) {
        let Hx = jx(xx.state),
          Ox = WH(xx.state),
          rx = Ox != WH(xx.startState),
          {
            viewport: Kx
          } = xx.view,
          hx = xx.changes.mapPos(this.decoratedTo, 1);
        Hx.length < Kx.to && !rx && Hx.type == this.tree.type && hx >= Kx.to ? (this.tO = this.tO.map(xx.changes), this.decoratedTo = hx) : (Hx != this.tree || xx.viewportChanged || rx) && (this.tree = Hx, this.tO = this.buildDeco(xx.view, Ox), this.decoratedTo = Kx.to)
      }
      buildDeco(xx, Hx) {
        if (!Hx || !this.tree.length) return cx.d.none;
        let Ox = new hx.s;
        for (let {
            from: rx,
            to: Kx
          }
          of xx.pHx)(0, Jx.b)(this.tree, Hx, ((xx, Hx, rx) => {
          Ox.add(xx, Hx, this.markCache[rx] || (this.markCache[rx] = cx.d.mark({
            class: rx
          })))
        }), rx, Kx);
        return Ox.finish()
      }
    }
    const uH = hx.q.high(cx.q.fromClass(FH, {
        tO: xx => xx.tO
      })),
      dH = aH.define([{
        tag: Jx.i.meta,
        color: "#404740"
      }, {
        tag: Jx.i.link,
        textDecoration: "underline"
      }, {
        tag: Jx.i.heading,
        textDecoration: "underline",
        fontWeight: "bold"
      }, {
        tag: Jx.i.emphasis,
        fontStyle: "italic"
      }, {
        tag: Jx.i.strong,
        fontWeight: "bold"
      }, {
        tag: Jx.i.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: Jx.i.keyword,
        color: "#708"
      }, {
        tag: [Jx.i.atom, Jx.i.bool, Jx.i.url, Jx.i.contentSeparator, Jx.i.labelName],
        color: "#219"
      }, {
        tag: [Jx.i.literal, Jx.i.inserted],
        color: "#164"
      }, {
        tag: [Jx.i.string, Jx.i.deleted],
        color: "#a11"
      }, {
        tag: [Jx.i.regexp, Jx.i.escape, Jx.i.special(Jx.i.string)],
        color: "#e40"
      }, {
        tag: Jx.i.definition(Jx.i.variableName),
        color: "#00f"
      }, {
        tag: Jx.i.local(Jx.i.variableName),
        color: "#30a"
      }, {
        tag: [Jx.i.typeName, Jx.i.namespace],
        color: "#085"
      }, {
        tag: Jx.i.className,
        color: "#167"
      }, {
        tag: [Jx.i.special(Jx.i.variableName), Jx.i.macroName],
        color: "#256"
      }, {
        tag: Jx.i.definition(Jx.i.propertyName),
        color: "#00c"
      }, {
        tag: Jx.i.comment,
        color: "#940"
      }, {
        tag: Jx.i.invalid,
        color: "#f00"
      }]),
      GH = cx.j.baseTheme({
        "&.cm-focused .cm-matchingBracket": {
          backgroundColor: "#328c8252"
        },
        "&.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#bb555544"
        }
      }),
      bH = 1e4,
      MH = "()[]{}",
      QH = hx.l.define({
        combine: xx => (0, hx.I)(xx, {
          afterCursor: !0,
          brackets: MH,
          maxScanDistance: bH,
          renderMatch: nH
        })
      }),
      mH = cx.d.mark({
        class: "cm-matchingBracket"
      }),
      sH = cx.d.mark({
        class: "cm-nonmatchingBracket"
      });

    function nH(xx) {
      let Hx = [],
        Ox = xx.matched ? mH : sH;
      return Hx.push(Ox.range(xx.start.from, xx.start.to)), xx.end && Hx.push(Ox.range(xx.end.from, xx.end.to)), Hx
    }

    function lH(xx) {
      let Hx = [],
        Ox = xx.facet(QH);
      for (let rx of xx.selection.bN) {
        if (!rx.empty) continue;
        let Kx = qH(xx, rx.head, -1, Ox) || rx.head > 0 && qH(xx, rx.head - 1, 1, Ox) || Ox.afterCursor && (qH(xx, rx.head, 1, Ox) || rx.head < xx.doc.length && qH(xx, rx.head + 1, -1, Ox));
        Kx && (Hx = Hx.concat(Ox.renderMatch(Kx, xx)))
      }
      return cx.d.set(Hx, !0)
    }
    const eH = [cx.q.fromClass(class {
      constructor(xx) {
        this.paused = !1, this.tO = lH(xx.state)
      }
      update(xx) {
        (xx.docChanged || xx.selectionSet || this.paused) && (xx.view.composing ? (this.tO = this.tO.map(xx.changes), this.paused = !0) : (this.tO = lH(xx.state), this.paused = !1))
      }
    }, {
      tO: xx => xx.tO
    }), GH];

    function pH() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [QH.of(xx), eH]
    }
    const EH = new Kx.l;

    function RH(xx, Hx, Ox) {
      let rx = xx.prop(Hx < 0 ? Kx.l.openedBy : Kx.l.closedBy);
      if (rx) return rx;
      if (1 == xx.name.length) {
        let rx = Ox.indexOf(xx.name);
        if (rx > -1 && rx % 2 == (Hx < 0 ? 1 : 0)) return [Ox[rx + Hx]]
      }
      return null
    }

    function UH(xx) {
      let Hx = xx.type.prop(EH);
      return Hx ? Hx(xx.node) : xx
    }

    function qH(xx, Hx, Ox) {
      let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        Kx = rx.maxScanDistance || bH,
        hx = rx.brackets || MH,
        cx = jx(xx),
        Jx = cx.resolveInner(Hx, Ox);
      for (let tx = Jx; tx; tx = tx.parent) {
        let rx = RH(tx.type, Ox, hx);
        if (rx && tx.from < tx.to) {
          let Kx = UH(tx);
          if (Kx && (Ox > 0 ? Hx >= Kx.from && Hx < Kx.to : Hx > Kx.from && Hx <= Kx.to)) return LH(xx, Hx, Ox, tx, Kx, rx, hx)
        }
      }
      return function(xx, Hx, Ox, rx, Kx, hx, cx) {
        if (Ox < 0 ? !Hx : Hx == xx.doc.length) return null;
        let Jx = Ox < 0 ? xx.sliceDoc(Hx - 1, Hx) : xx.sliceDoc(Hx, Hx + 1),
          tx = cx.indexOf(Jx);
        if (tx < 0 || tx % 2 == 0 != Ox > 0) return null;
        let Sx = {
            from: Ox < 0 ? Hx - 1 : Hx,
            to: Ox > 0 ? Hx + 1 : Hx
          },
          Dx = xx.doc.iterRange(Hx, Ox > 0 ? xx.doc.length : 0),
          ox = 0;
        for (let ix = 0; !Dx.next().done && ix <= hx;) {
          let xx = Dx.value;
          Ox < 0 && (ix += xx.length);
          let hx = Hx + ix * Ox;
          for (let Hx = Ox > 0 ? 0 : xx.length - 1, Jx = Ox > 0 ? xx.length : -1; Hx != Jx; Hx += Ox) {
            let Jx = cx.indexOf(xx[Hx]);
            if (!(Jx < 0 || rx.resolveInner(hx + Hx, 1).type != Kx))
              if (Jx % 2 == 0 == Ox > 0) ox++;
              else {
                if (1 == ox) return {
                  start: Sx,
                  end: {
                    from: hx + Hx,
                    to: hx + Hx + 1
                  },
                  matched: Jx >> 1 == tx >> 1
                };
                ox--
              }
          }
          Ox > 0 && (ix += xx.length)
        }
        return Dx.done ? {
          start: Sx,
          matched: !1
        } : null
      }(xx, Hx, Ox, cx, Jx.type, Kx, hx)
    }

    function LH(xx, Hx, Ox, rx, Kx, hx, cx) {
      let Jx = rx.parent,
        tx = {
          from: Kx.from,
          to: Kx.to
        },
        Sx = 0,
        Dx = null === Jx || void 0 === Jx ? void 0 : Jx.cursor();
      if (Dx && (Ox < 0 ? Dx.childBefore(rx.from) : Dx.childAfter(rx.to)))
        do {
          if (Ox < 0 ? Dx.to <= rx.from : Dx.from >= rx.to) {
            if (0 == Sx && hx.indexOf(Dx.type.name) > -1 && Dx.from < Dx.to) {
              let xx = UH(Dx);
              return {
                start: tx,
                end: xx ? {
                  from: xx.from,
                  to: xx.to
                } : void 0,
                matched: !0
              }
            }
            if (RH(Dx.type, Ox, cx)) Sx++;
            else if (RH(Dx.type, -Ox, cx)) {
              if (0 == Sx) {
                let xx = UH(Dx);
                return {
                  start: tx,
                  end: xx && xx.from < xx.to ? {
                    from: xx.from,
                    to: xx.to
                  } : void 0,
                  matched: !1
                }
              }
              Sx--
            }
          }
        } while (Ox < 0 ? Dx.prevSibling() : Dx.nextSibling());
      return {
        start: tx,
        matched: !1
      }
    }
    const VH = Object.create(null),
      wH = [Kx.p.none],
      BH = [],
      ZH = Object.create(null),
      gH = Object.create(null);
    for (let [yH, vH] of [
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
      ]) gH[yH] = kH(VH, vH);

    function CH(xx, Hx) {
      BH.indexOf(xx) > -1 || (BH.push(xx), console.warn(Hx))
    }

    function kH(xx, Hx) {
      let Ox = [];
      for (let Kx of Hx.split(" ")) {
        let Hx = [];
        for (let Ox of Kx.split(".")) {
          let rx = xx[Ox] || Jx.i[Ox];
          rx ? "function" == typeof rx ? Hx.length ? Hx = Hx.map(rx) : CH(Ox, `Modifier ${Ox} used at start of tag`) : Hx.length ? CH(Ox, `Tag ${Ox} used as modifier`) : Hx = Array.isArray(rx) ? rx : [rx] : CH(Ox, `Unknown highlighting tag ${Ox}`)
        }
        for (let xx of Hx) Ox.push(xx)
      }
      if (!Ox.length) return 0;
      let rx = Hx.replace(/ /g, "_"),
        hx = rx + " " + Ox.map((xx => xx.id)),
        cx = ZH[hx];
      if (cx) return cx.id;
      let tx = ZH[hx] = Kx.p.define({
        id: wH.length,
        name: rx,
        props: [(0, Jx.d)({
          [rx]: Ox
        })]
      });
      return wH.push(tx), tx.id
    }
    cx.g.RTL, cx.g.LTR
  },
  54753: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Tx,
      g: () => Wx
    });
    var rx = Ox(54700),
      Kx = Ox(54696),
      hx = Ox(54708);
    class cx {
      constructor(xx, Hx, Ox) {
        this.from = xx, this.to = Hx, this.diagnostic = Ox
      }
    }
    class Jx {
      constructor(xx, Hx, Ox) {
        this.diagnostics = xx, this.panel = Hx, this.selected = Ox
      }
      static init(xx, Hx, Ox) {
        let hx = Ox.facet(Px).markerFilter;
        hx && (xx = hx(xx, Ox));
        let cx = xx.slice().sort(((xx, Hx) => xx.from - Hx.from || xx.to - Hx.to)),
          Sx = new Kx.s,
          Dx = [],
          ox = 0,
          ix = Ox.doc.iter(),
          Xx = 0,
          Ix = Ox.doc.length;
        for (let Kx = 0;;) {
          let xx, Hx, Ox = Kx == cx.length ? null : cx[Kx];
          if (!Ox && !Dx.length) break;
          if (Dx.length) xx = ox, Hx = Dx.reduce(((xx, Hx) => Math.min(xx, Hx.to)), Ox && Ox.from > xx ? Ox.from : 1e8);
          else {
            if (xx = Ox.from, xx > Ix) break;
            Hx = Ox.to, Dx.push(Ox), Kx++
          }
          for (; Kx < cx.length;) {
            let Ox = cx[Kx];
            if (Ox.from != xx || !(Ox.to > Ox.from || Ox.to == xx)) {
              Hx = Math.min(Ox.from, Hx);
              break
            }
            Dx.push(Ox), Kx++, Hx = Math.min(Ox.to, Hx)
          }
          Hx = Math.min(Hx, Ix);
          let hx = !1;
          if (Dx.some((Ox => Ox.from == xx && (Ox.to == Hx || Hx == Ix))) && (hx = xx == Hx, !hx && Hx - xx < 10)) {
            let Ox = xx - (Xx + ix.value.length);
            Ox > 0 && (ix.next(Ox), Xx = xx);
            for (let rx = xx;;) {
              if (rx >= Hx) {
                hx = !0;
                break
              }
              if (!ix.lineBreak && Xx + ix.value.length > rx) break;
              rx = Xx + ix.value.length, Xx += ix.value.length, ix.next()
            }
          }
          let Jx = sx(Dx);
          if (hx) Sx.add(xx, xx, rx.d.widget({
            widget: new ux(Jx),
            diagnostics: Dx.slice()
          }));
          else {
            let Ox = Dx.reduce(((xx, Hx) => Hx.markClass ? xx + " " + Hx.markClass : xx), "");
            Sx.add(xx, Hx, rx.d.mark({
              class: "cm-lintRange cm-lintRange-" + Jx + Ox,
              diagnostics: Dx.slice(),
              inclusiveEnd: Dx.some((xx => xx.to > Hx))
            }))
          }
          if (ox = Hx, ox == Ix) break;
          for (let rx = 0; rx < Dx.length; rx++) Dx[rx].to <= ox && Dx.splice(rx--, 1)
        }
        let jx = Sx.finish();
        return new Jx(jx, Hx, tx(jx))
      }
    }

    function tx(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        rx = null;
      return xx.between(Ox, 1e9, ((xx, Ox, Kx) => {
        let {
          spec: hx
        } = Kx;
        if (!(Hx && hx.diagnostics.indexOf(Hx) < 0))
          if (rx) {
            if (hx.diagnostics.indexOf(rx.diagnostic) < 0) return !1;
            rx = new cx(rx.from, Ox, rx.diagnostic)
          } else rx = new cx(xx, Ox, Hx || hx.diagnostics[0])
      })), rx
    }

    function Sx(xx, Hx) {
      let Ox = Hx.pos,
        rx = Hx.end || Ox,
        Kx = xx.state.facet(Px).hideOn(xx, Ox, rx);
      if (null != Kx) return Kx;
      let hx = xx.startState.doc.lineAt(Hx.pos);
      return !(!xx.effects.some((xx => xx.is(ox))) && !xx.changes.touchesRange(hx.from, Math.max(hx.to, rx)))
    }

    function Dx(xx, Hx) {
      return xx.field(Ix, !1) ? Hx : Hx.concat(Kx.y.appendConfig.of(nx))
    }
    const ox = Kx.y.define(),
      ix = Kx.y.define(),
      Xx = Kx.y.define(),
      Ix = Kx.z.define({
        create: () => new Jx(rx.d.none, null, null),
        update(xx, Hx) {
          if (Hx.docChanged && xx.diagnostics.size) {
            let Ox = xx.diagnostics.map(Hx.changes),
              rx = null,
              Kx = xx.panel;
            if (xx.selected) {
              let Kx = Hx.changes.mapPos(xx.selected.from, 1);
              rx = tx(Ox, xx.selected.diagnostic, Kx) || tx(Ox, null, Kx)
            }!Ox.size && Kx && Hx.state.facet(Px).autoPanel && (Kx = null), xx = new Jx(Ox, Kx, rx)
          }
          for (let Ox of Hx.effects)
            if (Ox.is(ox)) {
              let rx = Hx.state.facet(Px).autoPanel ? Ox.value.length ? Gx.open : null : xx.panel;
              xx = Jx.init(Ox.value, rx, Hx.state)
            } else Ox.is(ix) ? xx = new Jx(xx.diagnostics, Ox.value ? Gx.open : null, xx.selected) : Ox.is(Xx) && (xx = new Jx(xx.diagnostics, xx.panel, Ox.value));
          return xx
        },
        provide: xx => [rx.mb.from(xx, (xx => xx.panel)), rx.j.tO.from(xx, (xx => xx.diagnostics))]
      });
    const jx = rx.d.mark({
      class: "cm-lintRange cm-lintRange-active"
    });

    function Nx(xx, Hx, Ox) {
      let rx, {
          diagnostics: Kx
        } = xx.state.field(Ix),
        hx = -1,
        cx = -1;
      Kx.between(Hx - (Ox < 0 ? 1 : 0), Hx + (Ox > 0 ? 1 : 0), ((xx, Kx, Jx) => {
        let {
          spec: tx
        } = Jx;
        if (Hx >= xx && Hx <= Kx && (xx == Kx || (Hx > xx || Ox > 0) && (Hx < Kx || Ox < 0))) return rx = tx.diagnostics, hx = xx, cx = Kx, !1
      }));
      let Jx = xx.state.facet(Px).tooltipFilter;
      return rx && Jx && (rx = Jx(rx, xx.state)), rx ? {
        pos: hx,
        end: cx,
        above: xx.state.doc.lineAt(hx).to < cx,
        create: () => ({
          dom: Ax(xx, rx)
        })
      } : null
    }

    function Ax(xx, Hx) {
      return (0, hx.b)("ul", {
        class: "cm-tooltip-lint"
      }, Hx.map((Hx => Fx(xx, Hx, !1))))
    }
    const fx = xx => {
        let Hx = xx.state.field(Ix, !1);
        return !(!Hx || !Hx.panel) && (xx.dispatch({
          effects: ix.of(!1)
        }), !0)
      },
      Tx = [{
        key: "Mod-Shift-m",
        run: xx => {
          let Hx = xx.state.field(Ix, !1);
          Hx && Hx.panel || xx.dispatch({
            effects: Dx(xx.state, [ix.of(!0)])
          });
          let Ox = (0, rx.E)(xx, Gx.open);
          return Ox && Ox.dom.querySelector(".cm-panel-lint ul").focus(), !0
        },
        preventDefault: !0
      }, {
        key: "F8",
        run: xx => {
          let Hx = xx.state.field(Ix, !1);
          if (!Hx) return !1;
          let Ox = xx.state.selection.main,
            rx = tx(Hx.diagnostics, null, Ox.to + 1);
          return !(!rx && (rx = tx(Hx.diagnostics, null, 0), !rx || rx.from == Ox.from && rx.to == Ox.to)) && (xx.dispatch({
            selection: {
              anchor: rx.from,
              head: rx.to
            },
            scrollIntoView: !0
          }), !0)
        }
      }],
      ax = rx.q.fromClass(class {
        constructor(xx) {
          this.view = xx, this.timeout = -1, this.set = !0;
          let {
            delay: Hx
          } = xx.state.facet(Px);
          this.lintTime = Date.now() + Hx, this.run = this.run.bind(this), this.timeout = setTimeout(this.run, Hx)
        }
        run() {
          clearTimeout(this.timeout);
          let xx = Date.now();
          if (xx < this.lintTime - 10) this.timeout = setTimeout(this.run, this.lintTime - xx);
          else {
            this.set = !1;
            let {
              state: xx
            } = this.view, {
              sources: Hx
            } = xx.facet(Px);
            Hx.length && function(xx, Hx, Ox) {
              let rx = [],
                Kx = -1;
              for (let hx of xx) hx.then((Ox => {
                rx.push(Ox), clearTimeout(Kx), rx.length == xx.length ? Hx(rx) : Kx = setTimeout((() => Hx(rx)), 200)
              }), Ox)
            }(Hx.map((xx => Promise.resolve(xx(this.view)))), (Hx => {
              this.view.state.doc == xx.doc && this.view.dispatch(function(xx, Hx) {
                return {
                  effects: Dx(xx, [ox.of(Hx)])
                }
              }(this.view.state, Hx.reduce(((xx, Hx) => xx.concat(Hx)))))
            }), (xx => {
              (0, rx.bb)(this.view.state, xx)
            }))
          }
        }
        update(xx) {
          let Hx = xx.state.facet(Px);
          (xx.docChanged || Hx != xx.startState.facet(Px) || Hx.needsRefresh && Hx.needsRefresh(xx)) && (this.lintTime = Date.now() + Hx.delay, this.set || (this.set = !0, this.timeout = setTimeout(this.run, Hx.delay)))
        }
        force() {
          this.set && (this.lintTime = Date.now(), this.run())
        }
        destroy() {
          clearTimeout(this.timeout)
        }
      });
    const Px = Kx.l.define({
      combine: xx => ({
        sources: xx.map((xx => xx.source)).filter((xx => null != xx)),
        ...(0, Kx.I)(xx.map((xx => xx.config)), {
          delay: 750,
          markerFilter: null,
          tooltipFilter: null,
          needsRefresh: null,
          hideOn: () => null
        }, {
          delay: Math.max,
          markerFilter: zx,
          tooltipFilter: zx,
          needsRefresh: (xx, Hx) => xx ? Hx ? Ox => xx(Ox) || Hx(Ox) : xx : Hx,
          hideOn: (xx, Hx) => xx ? Hx ? (Ox, rx, Kx) => xx(Ox, rx, Kx) || Hx(Ox, rx, Kx) : xx : Hx,
          autoPanel: (xx, Hx) => xx || Hx
        })
      })
    });

    function zx(xx, Hx) {
      return xx ? Hx ? (Ox, rx) => Hx(xx(Ox, rx), rx) : xx : Hx
    }

    function Wx(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return [Px.of({
        source: xx,
        config: Hx
      }), ax, nx]
    }

    function Yx(xx) {
      let Hx = [];
      if (xx) xx: for (let {
          name: Ox
        }
        of xx) {
        for (let xx = 0; xx < Ox.length; xx++) {
          let rx = Ox[xx];
          if (/[a-zA-Z]/.test(rx) && !Hx.some((xx => xx.toLowerCase() == rx.toLowerCase()))) {
            Hx.push(rx);
            continue xx
          }
        }
        Hx.push("")
      }
      return Hx
    }

    function Fx(xx, Hx, Ox) {
      var rx;
      let Kx = Ox ? Yx(Hx.actions) : [];
      return (0, hx.b)("li", {
        class: "cm-diagnostic cm-diagnostic-" + Hx.severity
      }, (0, hx.b)("span", {
        class: "cm-diagnosticText"
      }, Hx.renderMessage ? Hx.renderMessage(xx) : Hx.message), null === (rx = Hx.actions) || void 0 === rx ? void 0 : rx.map(((Ox, rx) => {
        let cx = !1,
          Jx = rx => {
            if (rx.preventDefault(), cx) return;
            cx = !0;
            let Kx = tx(xx.state.field(Ix).diagnostics, Hx);
            Kx && Ox.apply(xx, Kx.from, Kx.to)
          },
          {
            name: Sx
          } = Ox,
          Dx = Kx[rx] ? Sx.indexOf(Kx[rx]) : -1,
          ox = Dx < 0 ? Sx : [Sx.slice(0, Dx), (0, hx.b)("u", Sx.slice(Dx, Dx + 1)), Sx.slice(Dx + 1)],
          ix = Ox.markClass ? " " + Ox.markClass : "";
        return (0, hx.b)("button", {
          type: "button",
          class: "cm-diagnosticAction" + ix,
          onclick: Jx,
          onmousedown: Jx,
          "aria-label": ` Action: ${Sx}${Dx<0?"":` (access key "${Kx[rx]})"`}.`
        }, ox)
      })), Hx.source && (0, hx.b)("div", {
        class: "cm-diagnosticSource"
      }, Hx.source))
    }
    class ux extends rx.t {
      constructor(xx) {
        super(), this.sev = xx
      }
      eq(xx) {
        return xx.sev == this.sev
      }
      toDOM() {
        return (0, hx.b)("span", {
          class: "cm-lintPoint cm-lintPoint-" + this.sev
        })
      }
    }
    class dx {
      constructor(xx, Hx) {
        this.diagnostic = Hx, this.id = "item_" + Math.floor(4294967295 * Math.random()).toString(16), this.dom = Fx(xx, Hx, !0), this.dom.id = this.id, this.dom.setAttribute("role", "option")
      }
    }
    class Gx {
      constructor(xx) {
        this.view = xx, this.items = [];
        this.list = (0, hx.b)("ul", {
          tabIndex: 0,
          role: "listbox",
          "aria-label": this.view.state.phrase("Diagnostics"),
          onkeydown: Hx => {
            if (!(Hx.ctrlKey || Hx.altKey || Hx.metaKey)) {
              if (27 == Hx.keyCode) fx(this.view), this.view.focus();
              else if (38 == Hx.keyCode || 33 == Hx.keyCode) this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
              else if (40 == Hx.keyCode || 34 == Hx.keyCode) this.moveSelection((this.selectedIndex + 1) % this.items.length);
              else if (36 == Hx.keyCode) this.moveSelection(0);
              else if (35 == Hx.keyCode) this.moveSelection(this.items.length - 1);
              else if (13 == Hx.keyCode) this.view.focus();
              else {
                if (!(Hx.keyCode >= 65 && Hx.keyCode <= 90 && this.selectedIndex >= 0)) return;
                {
                  let {
                    diagnostic: Ox
                  } = this.items[this.selectedIndex], rx = Yx(Ox.actions);
                  for (let Kx = 0; Kx < rx.length; Kx++)
                    if (rx[Kx].toUpperCase().charCodeAt(0) == Hx.keyCode) {
                      let Hx = tx(this.view.state.field(Ix).diagnostics, Ox);
                      Hx && Ox.actions[Kx].apply(xx, Hx.from, Hx.to)
                    }
                }
              }
              Hx.preventDefault()
            }
          },
          onclick: xx => {
            for (let Hx = 0; Hx < this.items.length; Hx++) this.items[Hx].dom.contains(xx.target) && this.moveSelection(Hx)
          }
        }), this.dom = (0, hx.b)("div", {
          class: "cm-panel-lint"
        }, this.list, (0, hx.b)("button", {
          type: "button",
          name: "close",
          "aria-label": this.view.state.phrase("close"),
          onclick: () => fx(this.view)
        }, "\xd7")), this.update()
      }
      get selectedIndex() {
        let xx = this.view.state.field(Ix).selected;
        if (!xx) return -1;
        for (let Hx = 0; Hx < this.items.length; Hx++)
          if (this.items[Hx].diagnostic == xx.diagnostic) return Hx;
        return -1
      }
      update() {
        let {
          diagnostics: xx,
          selected: Hx
        } = this.view.state.field(Ix), Ox = 0, rx = !1, Kx = null, hx = new Set;
        for (xx.between(0, this.view.state.doc.length, ((xx, cx, Jx) => {
            let {
              spec: tx
            } = Jx;
            for (let Sx of tx.diagnostics) {
              if (hx.has(Sx)) continue;
              hx.add(Sx);
              let xx, cx = -1;
              for (let Hx = Ox; Hx < this.items.length; Hx++)
                if (this.items[Hx].diagnostic == Sx) {
                  cx = Hx;
                  break
                } cx < 0 ? (xx = new dx(this.view, Sx), this.items.splice(Ox, 0, xx), rx = !0) : (xx = this.items[cx], cx > Ox && (this.items.splice(Ox, cx - Ox), rx = !0)), Hx && xx.diagnostic == Hx.diagnostic ? xx.dom.hasAttribute("aria-selected") || (xx.dom.setAttribute("aria-selected", "true"), Kx = xx) : xx.dom.hasAttribute("aria-selected") && xx.dom.removeAttribute("aria-selected"), Ox++
            }
          })); Ox < this.items.length && !(1 == this.items.length && this.items[0].diagnostic.from < 0);) rx = !0, this.items.pop();
        0 == this.items.length && (this.items.push(new dx(this.view, {
          from: -1,
          to: -1,
          severity: "info",
          message: this.view.state.phrase("No diagnostics")
        })), rx = !0), Kx ? (this.list.setAttribute("aria-activedescendant", Kx.id), this.view.requestMeasure({
          key: this,
          read: () => ({
            sel: Kx.dom.getBoundingClientRect(),
            panel: this.list.getBoundingClientRect()
          }),
          write: xx => {
            let {
              sel: Hx,
              panel: Ox
            } = xx, rx = Ox.height / this.list.offsetHeight;
            Hx.top < Ox.top ? this.list.scrollTop -= (Ox.top - Hx.top) / rx : Hx.bottom > Ox.bottom && (this.list.scrollTop += (Hx.bottom - Ox.bottom) / rx)
          }
        })) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), rx && this.sync()
      }
      sync() {
        let xx = this.list.firstChild;

        function Hx() {
          let Hx = xx;
          xx = Hx.nextSibling, Hx.remove()
        }
        for (let Ox of this.items)
          if (Ox.dom.parentNode == this.list) {
            for (; xx != Ox.dom;) Hx();
            xx = Ox.dom.nextSibling
          } else this.list.insertBefore(Ox.dom, xx);
        for (; xx;) Hx()
      }
      moveSelection(xx) {
        if (this.selectedIndex < 0) return;
        let Hx = tx(this.view.state.field(Ix).diagnostics, this.items[xx].diagnostic);
        Hx && this.view.dispatch({
          selection: {
            anchor: Hx.from,
            head: Hx.to
          },
          scrollIntoView: !0,
          effects: Xx.of(Hx)
        })
      }
      static open(xx) {
        return new Gx(xx)
      }
    }

    function bx(xx) {
      return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(xx)}</svg>')`
    }

    function Mx(xx) {
      return bx(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${xx}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
    }
    const Qx = rx.j.baseTheme({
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
        backgroundImage: Mx("#d11")
      },
      ".cm-lintRange-warning": {
        backgroundImage: Mx("orange")
      },
      ".cm-lintRange-info": {
        backgroundImage: Mx("#999")
      },
      ".cm-lintRange-hint": {
        backgroundImage: Mx("#66d")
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

    function mx(xx) {
      return "error" == xx ? 4 : "warning" == xx ? 3 : "info" == xx ? 2 : 1
    }

    function sx(xx) {
      let Hx = "hint",
        Ox = 1;
      for (let rx of xx) {
        let xx = mx(rx.severity);
        xx > Ox && (Ox = xx, Hx = rx.severity)
      }
      return Hx
    }
    rx.m;
    const nx = [Ix, rx.j.tO.compute([Ix], (xx => {
      let {
        selected: Hx,
        panel: Ox
      } = xx.field(Ix);
      return Hx && Ox && Hx.from != Hx.to ? rx.d.set([jx.range(Hx.from, Hx.to)]) : rx.d.none
    })), (0, rx.U)(Nx, {
      hideOn: Sx
    }), Qx]
  },
  54750: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => yx,
      d: () => Ax,
      g: () => vx
    });
    var rx = Ox(54700),
      Kx = Ox(54696),
      hx = Ox(54708);
    const cx = "function" == typeof String.prototype.normalize ? xx => xx.normalize("NFKD") : xx => xx;
    class Jx {
      constructor(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xx.length,
          Kx = arguments.length > 4 ? arguments[4] : void 0,
          hx = arguments.length > 5 ? arguments[5] : void 0;
        this.test = hx, this.value = {
          from: 0,
          to: 0
        }, this.done = !1, this.matches = [], this.buffer = "", this.bufferPos = 0, this.iter = xx.iterRange(Ox, rx), this.bufferStart = Ox, this.normalize = Kx ? xx => Kx(cx(xx)) : cx, this.query = this.normalize(Hx)
      }
      peek() {
        if (this.bufferPos == this.buffer.length) {
          if (this.bufferStart += this.buffer.length, this.iter.next(), this.iter.done) return -1;
          this.bufferPos = 0, this.buffer = this.iter.value
        }
        return (0, Kx.E)(this.buffer, this.bufferPos)
      }
      next() {
        for (; this.matches.length;) this.matches.pop();
        return this.nextOverlapping()
      }
      nextOverlapping() {
        for (;;) {
          let xx = this.peek();
          if (xx < 0) return this.done = !0, this;
          let Hx = (0, Kx.S)(xx),
            Ox = this.bufferStart + this.bufferPos;
          this.bufferPos += (0, Kx.H)(xx);
          let rx = this.normalize(Hx);
          if (rx.length)
            for (let Kx = 0, hx = Ox;; Kx++) {
              let xx = rx.charCodeAt(Kx),
                cx = this.match(xx, hx, this.bufferPos + this.bufferStart);
              if (Kx == rx.length - 1) {
                if (cx) return this.value = cx, this;
                break
              }
              hx == Ox && Kx < Hx.length && Hx.charCodeAt(Kx) == xx && hx++
            }
        }
      }
      match(xx, Hx, Ox) {
        let rx = null;
        for (let Kx = 0; Kx < this.matches.length; Kx += 2) {
          let Hx = this.matches[Kx],
            hx = !1;
          this.query.charCodeAt(Hx) == xx && (Hx == this.query.length - 1 ? rx = {
            from: this.matches[Kx + 1],
            to: Ox
          } : (this.matches[Kx]++, hx = !0)), hx || (this.matches.splice(Kx, 2), Kx -= 2)
        }
        return this.query.charCodeAt(0) == xx && (1 == this.query.length ? rx = {
          from: Hx,
          to: Ox
        } : this.matches.push(1, Hx)), rx && this.test && !this.test(rx.from, rx.to, this.buffer, this.bufferStart) && (rx = null), rx
      }
    }
    "undefined" != typeof Symbol && (Jx.prototype[Symbol.iterator] = function() {
      return this
    });
    const tx = {
        from: -1,
        to: -1,
        match: /.*/.exec("")
      },
      Sx = "gm" + (null == /x/.unicode ? "" : "u");
    class Dx {
      constructor(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : xx.length;
        if (this.text = xx, this.to = Kx, this.curLine = "", this.done = !1, this.value = tx, /\\[sWDnr]|\n|\r|\[\^/.test(Hx)) return new Xx(xx, Hx, Ox, rx, Kx);
        this.re = new RegExp(Hx, Sx + ((null === Ox || void 0 === Ox ? void 0 : Ox.ignoreCase) ? "i" : "")), this.test = null === Ox || void 0 === Ox ? void 0 : Ox.test, this.iter = xx.iter();
        let hx = xx.lineAt(rx);
        this.curLineStart = hx.from, this.matchPos = Ix(xx, rx), this.getLine(this.curLineStart)
      }
      getLine(xx) {
        this.iter.next(xx), this.iter.lineBreak ? this.curLine = "" : (this.curLine = this.iter.value, this.curLineStart + this.curLine.length > this.to && (this.curLine = this.curLine.slice(0, this.to - this.curLineStart)), this.iter.next())
      }
      nextLine() {
        this.curLineStart = this.curLineStart + this.curLine.length + 1, this.curLineStart > this.to ? this.curLine = "" : this.getLine(0)
      }
      next() {
        for (let xx = this.matchPos - this.curLineStart;;) {
          this.re.lastIndex = xx;
          let Hx = this.matchPos <= this.to && this.re.exec(this.curLine);
          if (Hx) {
            let Ox = this.curLineStart + Hx.index,
              rx = Ox + Hx[0].length;
            if (this.matchPos = Ix(this.text, rx + (Ox == rx ? 1 : 0)), Ox == this.curLineStart + this.curLine.length && this.nextLine(), (Ox < rx || Ox > this.value.to) && (!this.test || this.test(Ox, rx, Hx))) return this.value = {
              from: Ox,
              to: rx,
              match: Hx
            }, this;
            xx = this.matchPos - this.curLineStart
          } else {
            if (!(this.curLineStart + this.curLine.length < this.to)) return this.done = !0, this;
            this.nextLine(), xx = 0
          }
        }
      }
    }
    const ox = new WeakMap;
    class ix {
      constructor(xx, Hx) {
        this.from = xx, this.text = Hx
      }
      get to() {
        return this.from + this.text.length
      }
      static get(xx, Hx, Ox) {
        let rx = ox.get(xx);
        if (!rx || rx.from >= Ox || rx.to <= Hx) {
          let rx = new ix(Hx, xx.sliceString(Hx, Ox));
          return ox.set(xx, rx), rx
        }
        if (rx.from == Hx && rx.to == Ox) return rx;
        let {
          text: Kx,
          from: hx
        } = rx;
        return hx > Hx && (Kx = xx.sliceString(Hx, hx) + Kx, hx = Hx), rx.to < Ox && (Kx += xx.sliceString(rx.to, Ox)), ox.set(xx, new ix(hx, Kx)), new ix(Hx, Kx.slice(Hx - hx, Ox - hx))
      }
    }
    class Xx {
      constructor(xx, Hx, Ox, rx, Kx) {
        this.text = xx, this.to = Kx, this.done = !1, this.value = tx, this.matchPos = Ix(xx, rx), this.re = new RegExp(Hx, Sx + ((null === Ox || void 0 === Ox ? void 0 : Ox.ignoreCase) ? "i" : "")), this.test = null === Ox || void 0 === Ox ? void 0 : Ox.test, this.flat = ix.get(xx, rx, this.chunkEnd(rx + 5e3))
      }
      chunkEnd(xx) {
        return xx >= this.to ? this.to : this.text.lineAt(xx).to
      }
      next() {
        for (;;) {
          let xx = this.re.lastIndex = this.matchPos - this.flat.from,
            Hx = this.re.exec(this.flat.text);
          if (Hx && !Hx[0] && Hx.index == xx && (this.re.lastIndex = xx + 1, Hx = this.re.exec(this.flat.text)), Hx) {
            let xx = this.flat.from + Hx.index,
              Ox = xx + Hx[0].length;
            if ((this.flat.to >= this.to || Hx.index + Hx[0].length <= this.flat.text.length - 10) && (!this.test || this.test(xx, Ox, Hx))) return this.value = {
              from: xx,
              to: Ox,
              match: Hx
            }, this.matchPos = Ix(this.text, Ox + (xx == Ox ? 1 : 0)), this
          }
          if (this.flat.to == this.to) return this.done = !0, this;
          this.flat = ix.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + 2 * this.flat.text.length))
        }
      }
    }

    function Ix(xx, Hx) {
      if (Hx >= xx.length) return Hx;
      let Ox, rx = xx.lineAt(Hx);
      for (; Hx < rx.to && (Ox = rx.text.charCodeAt(Hx - rx.from)) >= 56320 && Ox < 57344;) Hx++;
      return Hx
    }
    "undefined" != typeof Symbol && (Dx.prototype[Symbol.iterator] = Xx.prototype[Symbol.iterator] = function() {
      return this
    });
    const jx = {
        highlightWordAroundCursor: !1,
        minSelectionLength: 1,
        maxMatches: 100,
        wholeWords: !1
      },
      Nx = Kx.l.define({
        combine: xx => (0, Kx.I)(xx, jx, {
          highlightWordAroundCursor: (xx, Hx) => xx || Hx,
          minSelectionLength: Math.min,
          maxMatches: Math.min
        })
      });

    function Ax(xx) {
      let Hx = [zx, Px];
      return xx && Hx.push(Nx.of(xx)), Hx
    }
    const fx = rx.d.mark({
        class: "cm-selectionMatch"
      }),
      Tx = rx.d.mark({
        class: "cm-selectionMatch cm-selectionMatch-main"
      });

    function ax(xx, Hx, Ox, rx) {
      return (0 == Ox || xx(Hx.sliceDoc(Ox - 1, Ox)) != Kx.g.Word) && (rx == Hx.doc.length || xx(Hx.sliceDoc(rx, rx + 1)) != Kx.g.Word)
    }
    const Px = rx.q.fromClass(class {
        constructor(xx) {
          this.tO = this.getDeco(xx)
        }
        update(xx) {
          (xx.selectionSet || xx.docChanged || xx.viewportChanged) && (this.tO = this.getDeco(xx.view))
        }
        getDeco(xx) {
          let Hx = xx.state.facet(Nx),
            {
              state: Ox
            } = xx,
            hx = Ox.selection;
          if (hx.bN.length > 1) return rx.d.none;
          let cx, tx = hx.main,
            Sx = null;
          if (tx.empty) {
            if (!Hx.highlightWordAroundCursor) return rx.d.none;
            let xx = Ox.wordAt(tx.head);
            if (!xx) return rx.d.none;
            Sx = Ox.charCategorizer(tx.head), cx = Ox.sliceDoc(xx.from, xx.to)
          } else {
            let xx = tx.to - tx.from;
            if (xx < Hx.minSelectionLength || xx > 200) return rx.d.none;
            if (Hx.wholeWords) {
              if (cx = Ox.sliceDoc(tx.from, tx.to), Sx = Ox.charCategorizer(tx.head), !ax(Sx, Ox, tx.from, tx.to) || ! function(xx, Hx, Ox, rx) {
                  return xx(Hx.sliceDoc(Ox, Ox + 1)) == Kx.g.Word && xx(Hx.sliceDoc(rx - 1, rx)) == Kx.g.Word
                }(Sx, Ox, tx.from, tx.to)) return rx.d.none
            } else if (cx = Ox.sliceDoc(tx.from, tx.to), !cx) return rx.d.none
          }
          let Dx = [];
          for (let Kx of xx.pHx) {
            let xx = new Jx(Ox.doc, cx, Kx.from, Kx.to);
            for (; !xx.next().done;) {
              let {
                from: Kx,
                to: hx
              } = xx.value;
              if ((!Sx || ax(Sx, Ox, Kx, hx)) && (tx.empty && Kx <= tx.from && hx >= tx.to ? Dx.push(Tx.range(Kx, hx)) : (Kx >= tx.to || hx <= tx.from) && Dx.push(fx.range(Kx, hx)), Dx.length > Hx.maxMatches)) return rx.d.none
            }
          }
          return rx.d.set(Dx)
        }
      }, {
        tO: xx => xx.tO
      }),
      zx = rx.j.baseTheme({
        ".cm-selectionMatch": {
          backgroundColor: "#99ff7780"
        },
        ".cm-searchMatch .cm-selectionMatch": {
          backgroundColor: "transparent"
        }
      });
    const Wx = Kx.l.define({
      combine: xx => (0, Kx.I)(xx, {
        top: !1,
        caseSensitive: !1,
        literal: !1,
        regexp: !1,
        wholeWord: !1,
        createPanel: xx => new xH(xx),
        scrollToMatch: xx => rx.j.scrollIntoView(xx)
      })
    });
    class Yx {
      constructor(xx) {
        this.search = xx.search, this.caseSensitive = !!xx.caseSensitive, this.literal = !!xx.literal, this.regexp = !!xx.regexp, this.replace = xx.replace || "", this.valid = !!this.search && (!this.regexp || function(xx) {
          try {
            return new RegExp(xx, Sx), !0
          } catch (Hx) {
            return !1
          }
        }(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!xx.wholeWord, this.test = xx.test
      }
      unquote(xx) {
        return this.literal ? xx : xx.replace(/\\([nrt\\])/g, ((xx, Hx) => "n" == Hx ? "\n" : "r" == Hx ? "\r" : "t" == Hx ? "\t" : "\\"))
      }
      eq(xx) {
        return this.search == xx.search && this.replace == xx.replace && this.caseSensitive == xx.caseSensitive && this.regexp == xx.regexp && this.wholeWord == xx.wholeWord && this.test == xx.test
      }
      create() {
        return this.regexp ? new Qx(this) : new dx(this)
      }
      getCursor(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ox = arguments.length > 2 ? arguments[2] : void 0,
          rx = xx.doc ? xx : Kx.k.create({
            doc: xx
          });
        return null == Ox && (Ox = rx.doc.length), this.regexp ? Gx(this, rx, Hx, Ox) : ux(this, rx, Hx, Ox)
      }
    }
    class Fx {
      constructor(xx) {
        this.spec = xx
      }
    }

    function ux(xx, Hx, Ox, rx) {
      let hx;
      var cx, tx;
      return xx.wholeWord && (cx = Hx.doc, tx = Hx.charCategorizer(Hx.selection.main.head), hx = (xx, Hx, Ox, rx) => ((rx > xx || rx + Ox.length < Hx) && (rx = Math.max(0, xx - 2), Ox = cx.sliceString(rx, Math.min(cx.length, Hx + 2))), (tx(bx(Ox, xx - rx)) != Kx.g.Word || tx(Mx(Ox, xx - rx)) != Kx.g.Word) && (tx(Mx(Ox, Hx - rx)) != Kx.g.Word || tx(bx(Ox, Hx - rx)) != Kx.g.Word))), xx.test && (hx = function(xx, Hx, Ox) {
        return (rx, Kx, hx, cx) => {
          if (Ox && !Ox(rx, Kx, hx, cx)) return !1;
          let Jx = rx >= cx && Kx <= cx + hx.length ? hx.slice(rx - cx, Kx - cx) : Hx.doc.sliceString(rx, Kx);
          return xx(Jx, Hx, rx, Kx)
        }
      }(xx.test, Hx, hx)), new Jx(Hx.doc, xx.unquoted, Ox, rx, xx.caseSensitive ? void 0 : xx => xx.toLowerCase(), hx)
    }
    class dx extends Fx {
      constructor(xx) {
        super(xx)
      }
      nextMatch(xx, Hx, Ox) {
        let rx = ux(this.spec, xx, Ox, xx.doc.length).nextOverlapping();
        if (rx.done) {
          let Ox = Math.min(xx.doc.length, Hx + this.spec.unquoted.length);
          rx = ux(this.spec, xx, 0, Ox).nextOverlapping()
        }
        return rx.done || rx.value.from == Hx && rx.value.to == Ox ? null : rx.value
      }
      prevMatchInRange(xx, Hx, Ox) {
        for (let rx = Ox;;) {
          let Ox = Math.max(Hx, rx - 1e4 - this.spec.unquoted.length),
            Kx = ux(this.spec, xx, Ox, rx),
            hx = null;
          for (; !Kx.nextOverlapping().done;) hx = Kx.value;
          if (hx) return hx;
          if (Ox == Hx) return null;
          rx -= 1e4
        }
      }
      prevMatch(xx, Hx, Ox) {
        let rx = this.prevMatchInRange(xx, 0, Hx);
        return rx || (rx = this.prevMatchInRange(xx, Math.max(0, Ox - this.spec.unquoted.length), xx.doc.length)), !rx || rx.from == Hx && rx.to == Ox ? null : rx
      }
      getReplacement(xx) {
        return this.spec.unquote(this.spec.replace)
      }
      matchAll(xx, Hx) {
        let Ox = ux(this.spec, xx, 0, xx.doc.length),
          rx = [];
        for (; !Ox.next().done;) {
          if (rx.length >= Hx) return null;
          rx.push(Ox.value)
        }
        return rx
      }
      highlight(xx, Hx, Ox, rx) {
        let Kx = ux(this.spec, xx, Math.max(0, Hx - this.spec.unquoted.length), Math.min(Ox + this.spec.unquoted.length, xx.doc.length));
        for (; !Kx.next().done;) rx(Kx.value.from, Kx.value.to)
      }
    }

    function Gx(xx, Hx, Ox, rx) {
      let hx;
      var cx;
      return xx.wholeWord && (cx = Hx.charCategorizer(Hx.selection.main.head), hx = (xx, Hx, Ox) => !Ox[0].length || (cx(bx(Ox.input, Ox.index)) != Kx.g.Word || cx(Mx(Ox.input, Ox.index)) != Kx.g.Word) && (cx(Mx(Ox.input, Ox.index + Ox[0].length)) != Kx.g.Word || cx(bx(Ox.input, Ox.index + Ox[0].length)) != Kx.g.Word)), xx.test && (hx = function(xx, Hx, Ox) {
        return (rx, Kx, hx) => (!Ox || Ox(rx, Kx, hx)) && xx(hx[0], Hx, rx, Kx)
      }(xx.test, Hx, hx)), new Dx(Hx.doc, xx.search, {
        ignoreCase: !xx.caseSensitive,
        test: hx
      }, Ox, rx)
    }

    function bx(xx, Hx) {
      return xx.slice((0, Kx.O)(xx, Hx, !1), Hx)
    }

    function Mx(xx, Hx) {
      return xx.slice(Hx, (0, Kx.O)(xx, Hx))
    }
    class Qx extends Fx {
      nextMatch(xx, Hx, Ox) {
        let rx = Gx(this.spec, xx, Ox, xx.doc.length).next();
        return rx.done && (rx = Gx(this.spec, xx, 0, Hx).next()), rx.done ? null : rx.value
      }
      prevMatchInRange(xx, Hx, Ox) {
        for (let rx = 1;; rx++) {
          let Kx = Math.max(Hx, Ox - 1e4 * rx),
            hx = Gx(this.spec, xx, Kx, Ox),
            cx = null;
          for (; !hx.next().done;) cx = hx.value;
          if (cx && (Kx == Hx || cx.from > Kx + 10)) return cx;
          if (Kx == Hx) return null
        }
      }
      prevMatch(xx, Hx, Ox) {
        return this.prevMatchInRange(xx, 0, Hx) || this.prevMatchInRange(xx, Ox, xx.doc.length)
      }
      getReplacement(xx) {
        return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g, ((Hx, Ox) => {
          if ("&" == Ox) return xx.match[0];
          if ("$" == Ox) return "$";
          for (let rx = Ox.length; rx > 0; rx--) {
            let Hx = +Ox.slice(0, rx);
            if (Hx > 0 && Hx < xx.match.length) return xx.match[Hx] + Ox.slice(rx)
          }
          return Hx
        }))
      }
      matchAll(xx, Hx) {
        let Ox = Gx(this.spec, xx, 0, xx.doc.length),
          rx = [];
        for (; !Ox.next().done;) {
          if (rx.length >= Hx) return null;
          rx.push(Ox.value)
        }
        return rx
      }
      highlight(xx, Hx, Ox, rx) {
        let Kx = Gx(this.spec, xx, Math.max(0, Hx - 250), Math.min(Ox + 250, xx.doc.length));
        for (; !Kx.next().done;) rx(Kx.value.from, Kx.value.to)
      }
    }
    const mx = Kx.y.define(),
      sx = Kx.y.define(),
      nx = Kx.z.define({
        create: xx => new lx(Zx(xx).create(), null),
        update(xx, Hx) {
          for (let Ox of Hx.effects) Ox.is(mx) ? xx = new lx(Ox.value.create(), xx.panel) : Ox.is(sx) && (xx = new lx(xx.query, Ox.value ? Bx : null));
          return xx
        },
        provide: xx => rx.mb.from(xx, (xx => xx.panel))
      });
    class lx {
      constructor(xx, Hx) {
        this.query = xx, this.panel = Hx
      }
    }
    const ex = rx.d.mark({
        class: "cm-searchMatch"
      }),
      px = rx.d.mark({
        class: "cm-searchMatch cm-searchMatch-selected"
      }),
      Ex = rx.q.fromClass(class {
        constructor(xx) {
          this.view = xx, this.tO = this.highlight(xx.state.field(nx))
        }
        update(xx) {
          let Hx = xx.state.field(nx);
          (Hx != xx.startState.field(nx) || xx.docChanged || xx.selectionSet || xx.viewportChanged) && (this.tO = this.highlight(Hx))
        }
        highlight(xx) {
          let {
            query: Hx,
            panel: Ox
          } = xx;
          if (!Ox || !Hx.spec.valid) return rx.d.none;
          let {
            view: hx
          } = this, cx = new Kx.s;
          for (let rx = 0, Kx = hx.pHx, Jx = Kx.length; rx < Jx; rx++) {
            let {
              from: xx,
              to: Ox
            } = Kx[rx];
            for (; rx < Jx - 1 && Ox > Kx[rx + 1].from - 500;) Ox = Kx[++rx].to;
            Hx.highlight(hx.state, xx, Ox, ((xx, Hx) => {
              let Ox = hx.state.selection.bN.some((Ox => Ox.from == xx && Ox.to == Hx));
              cx.add(xx, Hx, Ox ? px : ex)
            }))
          }
          return cx.finish()
        }
      }, {
        tO: xx => xx.tO
      });

    function Rx(xx) {
      return Hx => {
        let Ox = Hx.state.field(nx, !1);
        return Ox && Ox.query.spec.valid ? xx(Hx, Ox) : kx(Hx)
      }
    }
    const Ux = Rx(((xx, Hx) => {
        let {
          query: Ox
        } = Hx, {
          to: rx
        } = xx.state.selection.main, hx = Ox.nextMatch(xx.state, rx, rx);
        if (!hx) return !1;
        let cx = Kx.h.single(hx.from, hx.to),
          Jx = xx.state.facet(Wx);
        return xx.dispatch({
          selection: cx,
          effects: [KH(xx, hx), Jx.scrollToMatch(cx.main, xx)],
          userEvent: "select.search"
        }), Cx(xx), !0
      })),
      qx = Rx(((xx, Hx) => {
        let {
          query: Ox
        } = Hx, {
          state: rx
        } = xx, {
          from: hx
        } = rx.selection.main, cx = Ox.prevMatch(rx, hx, hx);
        if (!cx) return !1;
        let Jx = Kx.h.single(cx.from, cx.to),
          tx = xx.state.facet(Wx);
        return xx.dispatch({
          selection: Jx,
          effects: [KH(xx, cx), tx.scrollToMatch(Jx.main, xx)],
          userEvent: "select.search"
        }), Cx(xx), !0
      })),
      Lx = Rx(((xx, Hx) => {
        let {
          query: Ox
        } = Hx, rx = Ox.matchAll(xx.state, 1e3);
        return !(!rx || !rx.length) && (xx.dispatch({
          selection: Kx.h.create(rx.map((xx => Kx.h.range(xx.from, xx.to)))),
          userEvent: "select.search.matches"
        }), !0)
      })),
      Vx = Rx(((xx, Hx) => {
        let {
          query: Ox
        } = Hx, {
          state: hx
        } = xx, {
          from: cx,
          to: Jx
        } = hx.selection.main;
        if (hx.readOnly) return !1;
        let tx = Ox.nextMatch(hx, cx, cx);
        if (!tx) return !1;
        let Sx, Dx, ox = tx,
          ix = [],
          Xx = [];
        ox.from == cx && ox.to == Jx && (Dx = hx.toText(Ox.getReplacement(ox)), ix.push({
          from: ox.from,
          to: ox.to,
          insert: Dx
        }), ox = Ox.nextMatch(hx, ox.from, ox.to), Xx.push(rx.j.announce.of(hx.phrase("replaced match on line $", hx.doc.lineAt(cx).number) + ".")));
        let Ix = xx.state.changes(ix);
        return ox && (Sx = Kx.h.single(ox.from, ox.to).map(Ix), Xx.push(KH(xx, ox)), Xx.push(hx.facet(Wx).scrollToMatch(Sx.main, xx))), xx.dispatch({
          changes: Ix,
          selection: Sx,
          effects: Xx,
          userEvent: "input.replace"
        }), !0
      })),
      wx = Rx(((xx, Hx) => {
        let {
          query: Ox
        } = Hx;
        if (xx.state.readOnly) return !1;
        let Kx = Ox.matchAll(xx.state, 1e9).map((xx => {
          let {
            from: Hx,
            to: rx
          } = xx;
          return {
            from: Hx,
            to: rx,
            insert: Ox.getReplacement(xx)
          }
        }));
        if (!Kx.length) return !1;
        let hx = xx.state.phrase("replaced $ matches", Kx.length) + ".";
        return xx.dispatch({
          changes: Kx,
          effects: rx.j.announce.of(hx),
          userEvent: "input.replace.all"
        }), !0
      }));

    function Bx(xx) {
      return xx.state.facet(Wx).createPanel(xx)
    }

    function Zx(xx, Hx) {
      var Ox, rx, Kx, hx, cx;
      let Jx = xx.selection.main,
        tx = Jx.empty || Jx.to > Jx.from + 100 ? "" : xx.sliceDoc(Jx.from, Jx.to);
      if (Hx && !tx) return Hx;
      let Sx = xx.facet(Wx);
      return new Yx({
        search: (null !== (Ox = null === Hx || void 0 === Hx ? void 0 : Hx.literal) && void 0 !== Ox ? Ox : Sx.literal) ? tx : tx.replace(/\n/g, "\\n"),
        caseSensitive: null !== (rx = null === Hx || void 0 === Hx ? void 0 : Hx.caseSensitive) && void 0 !== rx ? rx : Sx.caseSensitive,
        literal: null !== (Kx = null === Hx || void 0 === Hx ? void 0 : Hx.literal) && void 0 !== Kx ? Kx : Sx.literal,
        regexp: null !== (hx = null === Hx || void 0 === Hx ? void 0 : Hx.regexp) && void 0 !== hx ? hx : Sx.regexp,
        wholeWord: null !== (cx = null === Hx || void 0 === Hx ? void 0 : Hx.wholeWord) && void 0 !== cx ? cx : Sx.wholeWord
      })
    }

    function gx(xx) {
      let Hx = (0, rx.E)(xx, Bx);
      return Hx && Hx.dom.querySelector("[main-field]")
    }

    function Cx(xx) {
      let Hx = gx(xx);
      Hx && Hx == xx.root.activeElement && Hx.select()
    }
    const kx = xx => {
        let Hx = xx.state.field(nx, !1);
        if (Hx && Hx.panel) {
          let Ox = gx(xx);
          if (Ox && Ox != xx.root.activeElement) {
            let rx = Zx(xx.state, Hx.query.spec);
            rx.valid && xx.dispatch({
              effects: mx.of(rx)
            }), Ox.focus(), Ox.select()
          }
        } else xx.dispatch({
          effects: [sx.of(!0), Hx ? mx.of(Zx(xx.state, Hx.query.spec)) : Kx.y.appendConfig.of(cH)]
        });
        return !0
      },
      yx = xx => {
        let Hx = xx.state.field(nx, !1);
        if (!Hx || !Hx.panel) return !1;
        let Ox = (0, rx.E)(xx, Bx);
        return Ox && Ox.dom.contains(xx.root.activeElement) && xx.focus(), xx.dispatch({
          effects: sx.of(!1)
        }), !0
      },
      vx = [{
        key: "Mod-f",
        run: kx,
        scope: "editor search-panel"
      }, {
        key: "F3",
        run: Ux,
        shift: qx,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Mod-g",
        run: Ux,
        shift: qx,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Escape",
        run: yx,
        scope: "editor search-panel"
      }, {
        key: "Mod-Shift-l",
        run: xx => {
          let {
            state: Hx,
            dispatch: Ox
          } = xx, rx = Hx.selection;
          if (rx.bN.length > 1 || rx.main.empty) return !1;
          let {
            from: hx,
            to: cx
          } = rx.main, tx = [], Sx = 0;
          for (let Dx = new Jx(Hx.doc, Hx.sliceDoc(hx, cx)); !Dx.next().done;) {
            if (tx.length > 1e3) return !1;
            Dx.value.from == hx && (Sx = tx.length), tx.push(Kx.h.range(Dx.value.from, Dx.value.to))
          }
          return Ox(Hx.update({
            selection: Kx.h.create(tx, Sx),
            userEvent: "select.search.matches"
          })), !0
        }
      }, {
        key: "Mod-Alt-g",
        run: xx => {
          let {
            state: Hx
          } = xx, Ox = String(Hx.doc.lineAt(xx.state.selection.main.head).number), {
            close: hx,
            result: cx
          } = (0, rx.lb)(xx, {
            label: Hx.phrase("Go to line"),
            input: {
              type: "text",
              name: "line",
              value: Ox
            },
            focus: !0,
            submitLabel: Hx.phrase("go")
          });
          return cx.then((Ox => {
            let cx = Ox && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(Ox.elements.line.value);
            if (!cx) return void xx.dispatch({
              effects: hx
            });
            let Jx = Hx.doc.lineAt(Hx.selection.main.head),
              [, tx, Sx, Dx, ox] = cx,
              ix = Dx ? +Dx.slice(1) : 0,
              Xx = Sx ? +Sx : Jx.number;
            if (Sx && ox) {
              let xx = Xx / 100;
              tx && (xx = xx * ("-" == tx ? -1 : 1) + Jx.number / Hx.doc.lines), Xx = Math.round(Hx.doc.lines * xx)
            } else Sx && tx && (Xx = Xx * ("-" == tx ? -1 : 1) + Jx.number);
            let Ix = Hx.doc.line(Math.max(1, Math.min(Hx.doc.lines, Xx))),
              jx = Kx.h.cursor(Ix.from + Math.max(0, Math.min(ix, Ix.length)));
            xx.dispatch({
              effects: [hx, rx.j.scrollIntoView(jx.from, {
                y: "center"
              })],
              selection: jx
            })
          })), !0
        }
      }, {
        key: "Mod-d",
        run: xx => {
          let {
            state: Hx,
            dispatch: Ox
          } = xx, {
            bN: hx
          } = Hx.selection;
          if (hx.some((xx => xx.from === xx.to))) return (xx => {
            let {
              state: Hx,
              dispatch: Ox
            } = xx, {
              selection: rx
            } = Hx, hx = Kx.h.create(rx.bN.map((xx => Hx.wordAt(xx.head) || Kx.h.cursor(xx.head))), rx.mainIndex);
            return !hx.eq(rx) && (Ox(Hx.update({
              selection: hx
            })), !0)
          })({
            state: Hx,
            dispatch: Ox
          });
          let cx = Hx.sliceDoc(hx[0].from, hx[0].to);
          if (Hx.selection.bN.some((xx => Hx.sliceDoc(xx.from, xx.to) != cx))) return !1;
          let tx = function(xx, Hx) {
            let {
              main: Ox,
              bN: rx
            } = xx.selection, Kx = xx.wordAt(Ox.head), hx = Kx && Kx.from == Ox.from && Kx.to == Ox.to;
            for (let cx = !1, tx = new Jx(xx.doc, Hx, rx[rx.length - 1].to);;) {
              if (tx.next(), !tx.done) {
                if (cx && rx.some((xx => xx.from == tx.value.from))) continue;
                if (hx) {
                  let Hx = xx.wordAt(tx.value.from);
                  if (!Hx || Hx.from != tx.value.from || Hx.to != tx.value.to) continue
                }
                return tx.value
              }
              if (cx) return null;
              tx = new Jx(xx.doc, Hx, 0, Math.max(0, rx[rx.length - 1].from - 1)), cx = !0
            }
          }(Hx, cx);
          return !!tx && (Ox(Hx.update({
            selection: Hx.selection.addRange(Kx.h.range(tx.from, tx.to), !1),
            effects: rx.j.scrollIntoView(tx.to)
          })), !0)
        },
        preventDefault: !0
      }];
    class xH {
      constructor(xx) {
        this.view = xx;
        let Hx = this.query = xx.state.field(nx).query.spec;

        function Ox(xx, Hx, Ox) {
          return (0, hx.b)("button", {
            class: "cm-button",
            name: xx,
            onclick: Hx,
            type: "button"
          }, Ox)
        }
        this.commit = this.commit.bind(this), this.searchField = (0, hx.b)("input", {
          value: Hx.search,
          placeholder: HH(xx, "Find"),
          "aria-label": HH(xx, "Find"),
          class: "cm-textfield",
          name: "search",
          form: "",
          "main-field": "true",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.replaceField = (0, hx.b)("input", {
          value: Hx.replace,
          placeholder: HH(xx, "Replace"),
          "aria-label": HH(xx, "Replace"),
          class: "cm-textfield",
          name: "replace",
          form: "",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.caseField = (0, hx.b)("input", {
          type: "checkbox",
          name: "case",
          form: "",
          checked: Hx.caseSensitive,
          onchange: this.commit
        }), this.reField = (0, hx.b)("input", {
          type: "checkbox",
          name: "re",
          form: "",
          checked: Hx.regexp,
          onchange: this.commit
        }), this.wordField = (0, hx.b)("input", {
          type: "checkbox",
          name: "word",
          form: "",
          checked: Hx.wholeWord,
          onchange: this.commit
        }), this.dom = (0, hx.b)("div", {
          onkeydown: xx => this.keydown(xx),
          class: "cm-search"
        }, [this.searchField, Ox("next", (() => Ux(xx)), [HH(xx, "next")]), Ox("prev", (() => qx(xx)), [HH(xx, "previous")]), Ox("select", (() => Lx(xx)), [HH(xx, "all")]), (0, hx.b)("label", null, [this.caseField, HH(xx, "match case")]), (0, hx.b)("label", null, [this.reField, HH(xx, "regexp")]), (0, hx.b)("label", null, [this.wordField, HH(xx, "by word")]), ...xx.state.readOnly ? [] : [(0, hx.b)("br"), this.replaceField, Ox("replace", (() => Vx(xx)), [HH(xx, "replace")]), Ox("replaceAll", (() => wx(xx)), [HH(xx, "replace all")])], (0, hx.b)("button", {
          name: "close",
          onclick: () => yx(xx),
          "aria-label": HH(xx, "close"),
          type: "button"
        }, ["\xd7"])])
      }
      commit() {
        let xx = new Yx({
          search: this.searchField.value,
          caseSensitive: this.caseField.checked,
          regexp: this.reField.checked,
          wholeWord: this.wordField.checked,
          replace: this.replaceField.value
        });
        xx.eq(this.query) || (this.query = xx, this.view.dispatch({
          effects: mx.of(xx)
        }))
      }
      keydown(xx) {
        (0, rx.kb)(this.view, xx, "search-panel") ? xx.preventDefault(): 13 == xx.keyCode && xx.target == this.searchField ? (xx.preventDefault(), (xx.shiftKey ? qx : Ux)(this.view)) : 13 == xx.keyCode && xx.target == this.replaceField && (xx.preventDefault(), Vx(this.view))
      }
      update(xx) {
        for (let Hx of xx.transactions)
          for (let xx of Hx.effects) xx.is(mx) && !xx.value.eq(this.query) && this.setQuery(xx.value)
      }
      setQuery(xx) {
        this.query = xx, this.searchField.value = xx.search, this.replaceField.value = xx.replace, this.caseField.checked = xx.caseSensitive, this.reField.checked = xx.regexp, this.wordField.checked = xx.wholeWord
      }
      mount() {
        this.searchField.select()
      }
      get pos() {
        return 80
      }
      get top() {
        return this.view.state.facet(Wx).top
      }
    }

    function HH(xx, Hx) {
      return xx.state.phrase(Hx)
    }
    const OH = 30,
      rH = /[\s\.,:;?!]/;

    function KH(xx, Hx) {
      let {
        from: Ox,
        to: Kx
      } = Hx, hx = xx.state.doc.lineAt(Ox), cx = xx.state.doc.lineAt(Kx).to, Jx = Math.max(hx.from, Ox - OH), tx = Math.min(cx, Kx + OH), Sx = xx.state.sliceDoc(Jx, tx);
      if (Jx != hx.from)
        for (let rx = 0; rx < OH; rx++)
          if (!rH.test(Sx[rx + 1]) && rH.test(Sx[rx])) {
            Sx = Sx.slice(rx);
            break
          } if (tx != cx)
        for (let rx = Sx.length - 1; rx > Sx.length - OH; rx--)
          if (!rH.test(Sx[rx - 1]) && rH.test(Sx[rx])) {
            Sx = Sx.slice(0, rx);
            break
          } return rx.j.announce.of(`${xx.state.phrase("current match")}. ${Sx} ${xx.state.phrase("on line")} ${hx.number}.`)
    }
    const hH = rx.j.baseTheme({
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
      cH = [nx, Kx.q.low(Ex), hH]
  },
  54700: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Qx,
      g: () => SH,
      j: () => FK,
      m: () => hc,
      q: () => CH,
      t: () => bx,
      u: () => Gh,
      y: () => CK,
      B: () => hh,
      E: () => Ch,
      G: () => Bh,
      J: () => Dc,
      R: () => Ah,
      N: () => bc,
      S: () => Xh,
      U: () => wh,
      Y: () => sK,
      $: () => Fc,
      bb: () => wH,
      db: () => Ph,
      gb: () => Fh,
      kb: () => eK,
      lb: () => Hc,
      mb: () => xc,
      ob: () => Eh
    });
    for (var rx = Ox(54696), Kx = Ox(54705), hx = {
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
      }, cx = {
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
      }, Jx = "undefined" != typeof navigator && /Mac/.test(navigator.platform), tx = "undefined" != typeof navigator && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent), Sx = 0; Sx < 10; Sx++) hx[48 + Sx] = hx[96 + Sx] = String(Sx);
    for (Sx = 1; Sx <= 24; Sx++) hx[Sx + 111] = "F" + Sx;
    for (Sx = 65; Sx <= 90; Sx++) hx[Sx] = String.fromCharCode(Sx + 32), cx[Sx] = String.fromCharCode(Sx);
    for (var Dx in hx) cx.hasOwnProperty(Dx) || (cx[Dx] = hx[Dx]);
    var ox = Ox(54708);
    let ix = "undefined" != typeof navigator ? navigator : {
        userAgent: "",
        vendor: "",
        platform: ""
      },
      Xx = "undefined" != typeof document ? document : {
        documentElement: {
          style: {}
        }
      };
    const Ix = /Edge\/(\d+)/.exec(ix.userAgent),
      jx = /MSIE \d/.test(ix.userAgent),
      Nx = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(ix.userAgent),
      Ax = !!(jx || Nx || Ix),
      fx = !Ax && /gecko\/(\d+)/i.test(ix.userAgent),
      Tx = !Ax && /Chrome\/(\d+)/.exec(ix.userAgent),
      ax = "webkitFontSmoothing" in Xx.documentElement.style,
      Px = !Ax && /Apple Computer/.test(ix.vendor),
      zx = Px && (/Mobile\/\w+/.test(ix.userAgent) || ix.maxTouchPoints > 2);
    var Wx = {
      mac: zx || /Mac/.test(ix.platform),
      windows: /Win/.test(ix.platform),
      linux: /Linux|X11/.test(ix.platform),
      ie: Ax,
      ie_version: jx ? Xx.documentMode || 6 : Nx ? +Nx[1] : Ix ? +Ix[1] : 0,
      gecko: fx,
      gecko_version: fx ? +(/Firefox\/(\d+)/.exec(ix.userAgent) || [0, 0])[1] : 0,
      chrome: !!Tx,
      chrome_version: Tx ? +Tx[1] : 0,
      ios: zx,
      android: /Android\b/.test(ix.userAgent),
      webkit: ax,
      webkit_version: ax ? +(/\bAppleWebKit\/(\d+)/.exec(ix.userAgent) || [0, 0])[1] : 0,
      safari: Px,
      safari_version: Px ? +(/\bVersion\/(\d+(\.\d+)?)/.exec(ix.userAgent) || [0, 0])[1] : 0,
      tabSize: null != Xx.documentElement.style.tabSize ? "tab-size" : "-moz-tab-size"
    };

    function Yx(xx, Hx) {
      for (let Ox in xx) "class" == Ox && Hx.class ? Hx.class += " " + xx.class : "style" == Ox && Hx.style ? Hx.style += ";" + xx.style : Hx[Ox] = xx[Ox];
      return Hx
    }
    const Fx = Object.create(null);

    function ux(xx, Hx, Ox) {
      if (xx == Hx) return !0;
      xx || (xx = Fx), Hx || (Hx = Fx);
      let rx = Object.keys(xx),
        Kx = Object.keys(Hx);
      if (rx.length - (Ox && rx.indexOf(Ox) > -1 ? 1 : 0) != Kx.length - (Ox && Kx.indexOf(Ox) > -1 ? 1 : 0)) return !1;
      for (let hx of rx)
        if (hx != Ox && (-1 == Kx.indexOf(hx) || xx[hx] !== Hx[hx])) return !1;
      return !0
    }

    function dx(xx, Hx, Ox) {
      let rx = !1;
      if (Hx)
        for (let Kx in Hx) Ox && Kx in Ox || (rx = !0, "style" == Kx ? xx.style.cssText = "" : xx.removeAttribute(Kx));
      if (Ox)
        for (let Kx in Ox) Hx && Hx[Kx] == Ox[Kx] || (rx = !0, "style" == Kx ? xx.style.cssText = Ox[Kx] : xx.setAttribute(Kx, Ox[Kx]));
      return rx
    }

    function Gx(xx) {
      let Hx = Object.create(null);
      for (let Ox = 0; Ox < xx.attributes.length; Ox++) {
        let rx = xx.attributes[Ox];
        Hx[rx.name] = rx.value
      }
      return Hx
    }
    class bx {
      eq(xx) {
        return !1
      }
      updateDOM(xx, Hx, Ox) {
        return !1
      }
      compare(xx) {
        return this == xx || this.constructor == xx.constructor && this.eq(xx)
      }
      get estimatedHeight() {
        return -1
      }
      get lineBreaks() {
        return 0
      }
      ignoreEvent(xx) {
        return !0
      }
      coordsAt(xx, Hx, Ox) {
        return null
      }
      get isHidden() {
        return !1
      }
      get editable() {
        return !1
      }
      destroy(xx) {}
    }
    var Mx = function(xx) {
      return xx[xx.Text = 0] = "Text", xx[xx.WidgetBefore = 1] = "WidgetBefore", xx[xx.WidgetAfter = 2] = "WidgetAfter", xx[xx.WidgetRange = 3] = "WidgetRange", xx
    }(Mx || (Mx = {}));
    class Qx extends rx.v {
      constructor(xx, Hx, Ox, rx) {
        super(), this.startSide = xx, this.endSide = Hx, this.widget = Ox, this.spec = rx
      }
      get heightRelevant() {
        return !1
      }
      static mark(xx) {
        return new mx(xx)
      }
      static widget(xx) {
        let Hx = Math.max(-1e4, Math.min(1e4, xx.side || 0)),
          Ox = !!xx.block;
        return Hx += Ox && !xx.inlineOrder ? Hx > 0 ? 3e8 : -4e8 : Hx > 0 ? 1e8 : -1e8, new nx(xx, Hx, Hx, Ox, xx.widget || null, !1)
      }
      static replace(xx) {
        let Hx, Ox, rx = !!xx.block;
        if (xx.isBlockGap) Hx = -5e8, Ox = 4e8;
        else {
          let {
            start: Kx,
            end: hx
          } = lx(xx, rx);
          Hx = (Kx ? rx ? -3e8 : -1 : 5e8) - 1, Ox = 1 + (hx ? rx ? 2e8 : 1 : -6e8)
        }
        return new nx(xx, Hx, Ox, rx, xx.widget || null, !0)
      }
      static line(xx) {
        return new sx(xx)
      }
      static set(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return rx.t.of(xx, Hx)
      }
      hasHeight() {
        return !!this.widget && this.widget.estimatedHeight > -1
      }
    }
    Qx.none = rx.t.empty;
    class mx extends Qx {
      constructor(xx) {
        let {
          start: Hx,
          end: Ox
        } = lx(xx);
        super(Hx ? -1 : 5e8, Ox ? 1 : -6e8, null, xx), this.tagName = xx.tagName || "span", this.attrs = xx.class && xx.attributes ? Yx(xx.attributes, {
          class: xx.class
        }) : xx.class ? {
          class: xx.class
        } : xx.attributes || Fx
      }
      eq(xx) {
        return this == xx || xx instanceof mx && this.tagName == xx.tagName && ux(this.attrs, xx.attrs)
      }
      range(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx;
        if (xx >= Hx) throw new RangeError("Mark decorations may not be empty");
        return super.range(xx, Hx)
      }
    }
    mx.prototype.point = !1;
    class sx extends Qx {
      constructor(xx) {
        super(-2e8, -2e8, null, xx)
      }
      eq(xx) {
        return xx instanceof sx && this.spec.class == xx.spec.class && ux(this.spec.attributes, xx.spec.attributes)
      }
      range(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx;
        if (Hx != xx) throw new RangeError("Line decoration ranges must be zero-length");
        return super.range(xx, Hx)
      }
    }
    sx.prototype.mapMode = rx.n.TrackBefore, sx.prototype.point = !0;
    class nx extends Qx {
      constructor(xx, Hx, Ox, Kx, hx, cx) {
        super(Hx, Ox, hx, xx), this.block = Kx, this.isReplace = cx, this.mapMode = Kx ? Hx <= 0 ? rx.n.TrackBefore : rx.n.TrackAfter : rx.n.TrackDel
      }
      get type() {
        return this.startSide != this.endSide ? Mx.WidgetRange : this.startSide <= 0 ? Mx.WidgetBefore : Mx.WidgetAfter
      }
      get heightRelevant() {
        return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0)
      }
      eq(xx) {
        return xx instanceof nx && (Hx = this.widget, Ox = xx.widget, Hx == Ox || !!(Hx && Ox && Hx.compare(Ox))) && this.block == xx.block && this.startSide == xx.startSide && this.endSide == xx.endSide;
        var Hx, Ox
      }
      range(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx;
        if (this.isReplace && (xx > Hx || xx == Hx && this.startSide > 0 && this.endSide <= 0)) throw new RangeError("Invalid range for replacement decoration");
        if (!this.isReplace && Hx != xx) throw new RangeError("Widget decorations can only have zero-length ranges");
        return super.range(xx, Hx)
      }
    }

    function lx(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        {
          inclusiveStart: Ox,
          inclusiveEnd: rx
        } = xx;
      return null == Ox && (Ox = xx.inclusive), null == rx && (rx = xx.inclusive), {
        start: null !== Ox && void 0 !== Ox ? Ox : Hx,
        end: null !== rx && void 0 !== rx ? rx : Hx
      }
    }

    function ex(xx, Hx, Ox) {
      let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Kx = Ox.length - 1;
      Kx >= 0 && Ox[Kx] + rx >= xx ? Ox[Kx] = Math.max(Ox[Kx], Hx) : Ox.push(xx, Hx)
    }
    nx.prototype.point = !0;
    class px extends rx.v {
      constructor(xx, Hx) {
        super(), this.tagName = xx, this.attributes = Hx
      }
      eq(xx) {
        return xx == this || xx instanceof px && this.tagName == xx.tagName && ux(this.attributes, xx.attributes)
      }
      static create(xx) {
        return new px(xx.tagName, xx.attributes || Fx)
      }
      static set(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return rx.t.of(xx, Hx)
      }
    }

    function Ex(xx) {
      let Hx;
      return Hx = 11 == xx.nodeType ? xx.getSelection ? xx : xx.ownerDocument : xx, Hx.getSelection()
    }

    function Rx(xx, Hx) {
      return !!Hx && (xx == Hx || xx.contains(1 != Hx.nodeType ? Hx.parentNode : Hx))
    }

    function Ux(xx, Hx) {
      if (!Hx.anchorNode) return !1;
      try {
        return Rx(xx, Hx.anchorNode)
      } catch (Ox) {
        return !1
      }
    }

    function qx(xx) {
      return 3 == xx.nodeType ? rH(xx, 0, xx.nodeValue.length).getClientRects() : 1 == xx.nodeType ? xx.getClientRects() : []
    }

    function Lx(xx, Hx, Ox, rx) {
      return !!Ox && (Bx(xx, Hx, Ox, rx, -1) || Bx(xx, Hx, Ox, rx, 1))
    }

    function Vx(xx) {
      for (var Hx = 0;; Hx++)
        if (!(xx = xx.previousSibling)) return Hx
    }

    function wx(xx) {
      return 1 == xx.nodeType && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(xx.nodeName)
    }

    function Bx(xx, Hx, Ox, rx, Kx) {
      for (;;) {
        if (xx == Ox && Hx == rx) return !0;
        if (Hx == (Kx < 0 ? 0 : Zx(xx))) {
          if ("DIV" == xx.nodeName) return !1;
          let Ox = xx.parentNode;
          if (!Ox || 1 != Ox.nodeType) return !1;
          Hx = Vx(xx) + (Kx < 0 ? 0 : 1), xx = Ox
        } else {
          if (1 != xx.nodeType) return !1;
          if (1 == (xx = xx.childNodes[Hx + (Kx < 0 ? -1 : 0)]).nodeType && "false" == xx.contentEditable) return !1;
          Hx = Kx < 0 ? Zx(xx) : 0
        }
      }
    }

    function Zx(xx) {
      return 3 == xx.nodeType ? xx.nodeValue.length : xx.childNodes.length
    }

    function gx(xx, Hx) {
      let Ox = Hx ? xx.left : xx.right;
      return {
        left: Ox,
        right: Ox,
        top: xx.top,
        bottom: xx.bottom
      }
    }

    function Cx(xx) {
      let Hx = xx.visualViewport;
      return Hx ? {
        left: 0,
        right: Hx.width,
        top: 0,
        bottom: Hx.height
      } : {
        left: 0,
        right: xx.innerWidth,
        top: 0,
        bottom: xx.innerHeight
      }
    }

    function kx(xx, Hx) {
      let Ox = Hx.width / xx.offsetWidth,
        rx = Hx.height / xx.offsetHeight;
      return (Ox > .995 && Ox < 1.005 || !isFinite(Ox) || Math.abs(Hx.width - xx.offsetWidth) < 1) && (Ox = 1), (rx > .995 && rx < 1.005 || !isFinite(rx) || Math.abs(Hx.height - xx.offsetHeight) < 1) && (rx = 1), {
        scaleX: Ox,
        scaleY: rx
      }
    }

    function yx(xx) {
      let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
        Ox = xx.ownerDocument,
        rx = null,
        Kx = null;
      for (let hx = xx.parentNode; hx && (hx != Ox.body && (Hx && !rx || !Kx));)
        if (1 == hx.nodeType) !Kx && hx.scrollHeight > hx.clientHeight && (Kx = hx), Hx && !rx && hx.scrollWidth > hx.clientWidth && (rx = hx), hx = hx.assignedSlot || hx.parentNode;
        else {
          if (11 != hx.nodeType) break;
          hx = hx.host
        } return {
        x: rx,
        y: Kx
      }
    }
    px.prototype.startSide = px.prototype.endSide = -1;
    class vx {
      constructor() {
        this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0
      }
      eq(xx) {
        return this.anchorNode == xx.anchorNode && this.anchorOffset == xx.anchorOffset && this.focusNode == xx.focusNode && this.focusOffset == xx.focusOffset
      }
      setRange(xx) {
        let {
          anchorNode: Hx,
          focusNode: Ox
        } = xx;
        this.set(Hx, Math.min(xx.anchorOffset, Hx ? Zx(Hx) : 0), Ox, Math.min(xx.focusOffset, Ox ? Zx(Ox) : 0))
      }
      set(xx, Hx, Ox, rx) {
        this.anchorNode = xx, this.anchorOffset = Hx, this.focusNode = Ox, this.focusOffset = rx
      }
    }
    let xH, HH = null;

    function OH(xx) {
      if (xx.setActive) return xx.setActive();
      if (HH) return xx.focus(HH);
      let Hx = [];
      for (let Ox = xx; Ox && (Hx.push(Ox, Ox.scrollTop, Ox.scrollLeft), Ox != Ox.ownerDocument); Ox = Ox.parentNode);
      if (xx.focus(null == HH ? {
          get preventScroll() {
            return HH = {
              preventScroll: !0
            }, !0
          }
        } : void 0), !HH) {
        HH = !1;
        for (let xx = 0; xx < Hx.length;) {
          let Ox = Hx[xx++],
            rx = Hx[xx++],
            Kx = Hx[xx++];
          Ox.scrollTop != rx && (Ox.scrollTop = rx), Ox.scrollLeft != Kx && (Ox.scrollLeft = Kx)
        }
      }
    }

    function rH(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Hx,
        rx = xH || (xH = document.createRange());
      return rx.setEnd(xx, Ox), rx.setStart(xx, Hx), rx
    }

    function KH(xx, Hx, Ox, rx) {
      let Kx = {
        key: Hx,
        code: Hx,
        keyCode: Ox,
        which: Ox,
        cancelable: !0
      };
      rx && ({
        altKey: Kx.altKey,
        ctrlKey: Kx.ctrlKey,
        shiftKey: Kx.shiftKey,
        metaKey: Kx.metaKey
      } = rx);
      let hx = new KeyboardEvent("keydown", Kx);
      hx.synthetic = !0, xx.dispatchEvent(hx);
      let cx = new KeyboardEvent("keyup", Kx);
      return cx.synthetic = !0, xx.dispatchEvent(cx), hx.defaultPrevented || cx.defaultPrevented
    }

    function hH(xx) {
      return xx instanceof Window ? xx.pageYOffset > Math.max(0, xx.document.documentElement.scrollHeight - xx.innerHeight - 4) : xx.scrollTop > Math.max(1, xx.scrollHeight - xx.clientHeight - 4)
    }

    function cH(xx, Hx) {
      for (let Ox = xx, rx = Hx;;) {
        if (3 == Ox.nodeType && rx > 0) return {
          node: Ox,
          offset: rx
        };
        if (1 == Ox.nodeType && rx > 0) {
          if ("false" == Ox.contentEditable) return null;
          Ox = Ox.childNodes[rx - 1], rx = Zx(Ox)
        } else {
          if (!Ox.parentNode || wx(Ox)) return null;
          rx = Vx(Ox), Ox = Ox.parentNode
        }
      }
    }

    function JH(xx, Hx) {
      for (let Ox = xx, rx = Hx;;) {
        if (3 == Ox.nodeType && rx < Ox.nodeValue.length) return {
          node: Ox,
          offset: rx
        };
        if (1 == Ox.nodeType && rx < Ox.childNodes.length) {
          if ("false" == Ox.contentEditable) return null;
          Ox = Ox.childNodes[rx], rx = 0
        } else {
          if (!Ox.parentNode || wx(Ox)) return null;
          rx = Vx(Ox) + 1, Ox = Ox.parentNode
        }
      }
    }
    Wx.safari && Wx.safari_version >= 26 && (HH = !1);
    class tH {
      constructor(xx, Hx) {
        let Ox = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.node = xx, this.offset = Hx, this.precise = Ox
      }
      static before(xx, Hx) {
        return new tH(xx.parentNode, Vx(xx), Hx)
      }
      static after(xx, Hx) {
        return new tH(xx.parentNode, Vx(xx) + 1, Hx)
      }
    }
    var SH = function(xx) {
      return xx[xx.LTR = 0] = "LTR", xx[xx.RTL = 1] = "RTL", xx
    }(SH || (SH = {}));
    const DH = SH.LTR,
      oH = SH.RTL;

    function iH(xx) {
      let Hx = [];
      for (let Ox = 0; Ox < xx.length; Ox++) Hx.push(1 << +xx[Ox]);
      return Hx
    }
    const XH = iH("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"),
      IH = iH("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"),
      jH = Object.create(null),
      NH = [];
    for (let Mc of ["()", "[]", "{}"]) {
      let xx = Mc.charCodeAt(0),
        Hx = Mc.charCodeAt(1);
      jH[xx] = Hx, jH[Hx] = -xx
    }

    function AH(xx) {
      return xx <= 247 ? XH[xx] : 1424 <= xx && xx <= 1524 ? 2 : 1536 <= xx && xx <= 1785 ? IH[xx - 1536] : 1774 <= xx && xx <= 2220 ? 4 : 8192 <= xx && xx <= 8204 ? 256 : 64336 <= xx && xx <= 65023 ? 4 : 1
    }
    const fH = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;
    class TH {
      get dir() {
        return this.level % 2 ? oH : DH
      }
      constructor(xx, Hx, Ox) {
        this.from = xx, this.to = Hx, this.level = Ox
      }
      side(xx, Hx) {
        return this.dir == Hx == xx ? this.to : this.from
      }
      forward(xx, Hx) {
        return xx == (this.dir == Hx)
      }
      static find(xx, Hx, Ox, rx) {
        let Kx = -1;
        for (let hx = 0; hx < xx.length; hx++) {
          let cx = xx[hx];
          if (cx.from <= Hx && cx.to >= Hx) {
            if (cx.level == Ox) return hx;
            (Kx < 0 || (0 != rx ? rx < 0 ? cx.from < Hx : cx.to > Hx : xx[Kx].level > cx.level)) && (Kx = hx)
          }
        }
        if (Kx < 0) throw new RangeError("Index out of range");
        return Kx
      }
    }

    function aH(xx, Hx) {
      if (xx.length != Hx.length) return !1;
      for (let Ox = 0; Ox < xx.length; Ox++) {
        let rx = xx[Ox],
          Kx = Hx[Ox];
        if (rx.from != Kx.from || rx.to != Kx.to || rx.direction != Kx.direction || !aH(rx.inner, Kx.inner)) return !1
      }
      return !0
    }
    const PH = [];

    function zH(xx, Hx, Ox, rx, Kx, hx, cx) {
      let Jx = rx % 2 ? 2 : 1;
      if (rx % 2 == Kx % 2)
        for (let tx = Hx, Sx = 0; tx < Ox;) {
          let Hx = !0,
            Dx = !1;
          if (Sx == hx.length || tx < hx[Sx].from) {
            let xx = PH[tx];
            xx != Jx && (Hx = !1, Dx = 16 == xx)
          }
          let ox = Hx || 1 != Jx ? null : [],
            ix = Hx ? rx : rx + 1,
            Xx = tx;
          xx: for (;;)
            if (Sx < hx.length && Xx == hx[Sx].from) {
              if (Dx) break xx;
              let Ix = hx[Sx];
              if (!Hx)
                for (let xx = Ix.to, Hx = Sx + 1;;) {
                  if (xx == Ox) break xx;
                  if (!(Hx < hx.length && hx[Hx].from == xx)) {
                    if (PH[xx] == Jx) break xx;
                    break
                  }
                  xx = hx[Hx++].to
                }
              if (Sx++, ox) ox.push(Ix);
              else {
                Ix.from > tx && cx.push(new TH(tx, Ix.from, ix)), WH(xx, Ix.direction == DH != !(ix % 2) ? rx + 1 : rx, Kx, Ix.inner, Ix.from, Ix.to, cx), tx = Ix.to
              }
              Xx = Ix.to
            } else {
              if (Xx == Ox || (Hx ? PH[Xx] != Jx : PH[Xx] == Jx)) break;
              Xx++
            } ox ? zH(xx, tx, Xx, rx + 1, Kx, ox, cx) : tx < Xx && cx.push(new TH(tx, Xx, ix)), tx = Xx
        } else
          for (let tx = Ox, Sx = hx.length; tx > Hx;) {
            let Ox = !0,
              Dx = !1;
            if (!Sx || tx > hx[Sx - 1].to) {
              let xx = PH[tx - 1];
              xx != Jx && (Ox = !1, Dx = 16 == xx)
            }
            let ox = Ox || 1 != Jx ? null : [],
              ix = Ox ? rx : rx + 1,
              Xx = tx;
            xx: for (;;)
              if (Sx && Xx == hx[Sx - 1].to) {
                if (Dx) break xx;
                let Ix = hx[--Sx];
                if (!Ox)
                  for (let xx = Ix.from, Ox = Sx;;) {
                    if (xx == Hx) break xx;
                    if (!Ox || hx[Ox - 1].to != xx) {
                      if (PH[xx - 1] == Jx) break xx;
                      break
                    }
                    xx = hx[--Ox].from
                  }
                if (ox) ox.push(Ix);
                else {
                  Ix.to < tx && cx.push(new TH(Ix.to, tx, ix)), WH(xx, Ix.direction == DH != !(ix % 2) ? rx + 1 : rx, Kx, Ix.inner, Ix.from, Ix.to, cx), tx = Ix.from
                }
                Xx = Ix.from
              } else {
                if (Xx == Hx || (Ox ? PH[Xx - 1] != Jx : PH[Xx - 1] == Jx)) break;
                Xx--
              } ox ? zH(xx, Xx, tx, rx + 1, Kx, ox, cx) : Xx < tx && cx.push(new TH(Xx, tx, ix)), tx = Xx
          }
    }

    function WH(xx, Hx, Ox, rx, Kx, hx, cx) {
      let Jx = Hx % 2 ? 2 : 1;
      ! function(xx, Hx, Ox, rx, Kx) {
        for (let hx = 0; hx <= rx.length; hx++) {
          let cx = hx ? rx[hx - 1].to : Hx,
            Jx = hx < rx.length ? rx[hx].from : Ox,
            tx = hx ? 256 : Kx;
          for (let Hx = cx, Ox = tx, rx = tx; Hx < Jx; Hx++) {
            let Kx = AH(xx.charCodeAt(Hx));
            512 == Kx ? Kx = Ox : 8 == Kx && 4 == rx && (Kx = 16), PH[Hx] = 4 == Kx ? 2 : Kx, 7 & Kx && (rx = Kx), Ox = Kx
          }
          for (let xx = cx, Hx = tx, rx = tx; xx < Jx; xx++) {
            let Kx = PH[xx];
            if (128 == Kx) xx < Jx - 1 && Hx == PH[xx + 1] && 24 & Hx ? Kx = PH[xx] = Hx : PH[xx] = 256;
            else if (64 == Kx) {
              let Kx = xx + 1;
              for (; Kx < Jx && 64 == PH[Kx];) Kx++;
              let hx = xx && 8 == Hx || Kx < Ox && 8 == PH[Kx] ? 1 == rx ? 1 : 8 : 256;
              for (let Hx = xx; Hx < Kx; Hx++) PH[Hx] = hx;
              xx = Kx - 1
            } else 8 == Kx && 1 == rx && (PH[xx] = 1);
            Hx = Kx, 7 & Kx && (rx = Kx)
          }
        }
      }(xx, Kx, hx, rx, Jx),
      function(xx, Hx, Ox, rx, Kx) {
        let hx = 1 == Kx ? 2 : 1;
        for (let cx = 0, Jx = 0, tx = 0; cx <= rx.length; cx++) {
          let Sx = cx ? rx[cx - 1].to : Hx,
            Dx = cx < rx.length ? rx[cx].from : Ox;
          for (let Hx, Ox, rx, cx = Sx; cx < Dx; cx++)
            if (Ox = jH[Hx = xx.charCodeAt(cx)])
              if (Ox < 0) {
                for (let xx = Jx - 3; xx >= 0; xx -= 3)
                  if (NH[xx + 1] == -Ox) {
                    let Hx = NH[xx + 2],
                      Ox = 2 & Hx ? Kx : 4 & Hx ? 1 & Hx ? hx : Kx : 0;
                    Ox && (PH[cx] = PH[NH[xx]] = Ox), Jx = xx;
                    break
                  }
              } else {
                if (189 == NH.length) break;
                NH[Jx++] = cx, NH[Jx++] = Hx, NH[Jx++] = tx
              }
          else if (2 == (rx = PH[cx]) || 1 == rx) {
            let xx = rx == Kx;
            tx = xx ? 0 : 1;
            for (let Hx = Jx - 3; Hx >= 0; Hx -= 3) {
              let Ox = NH[Hx + 2];
              if (2 & Ox) break;
              if (xx) NH[Hx + 2] |= 2;
              else {
                if (4 & Ox) break;
                NH[Hx + 2] |= 4
              }
            }
          }
        }
      }(xx, Kx, hx, rx, Jx),
      function(xx, Hx, Ox, rx) {
        for (let Kx = 0, hx = rx; Kx <= Ox.length; Kx++) {
          let cx = Kx ? Ox[Kx - 1].to : xx,
            Jx = Kx < Ox.length ? Ox[Kx].from : Hx;
          for (let tx = cx; tx < Jx;) {
            let cx = PH[tx];
            if (256 == cx) {
              let cx = tx + 1;
              for (;;)
                if (cx == Jx) {
                  if (Kx == Ox.length) break;
                  cx = Ox[Kx++].to, Jx = Kx < Ox.length ? Ox[Kx].from : Hx
                } else {
                  if (256 != PH[cx]) break;
                  cx++
                } let Sx = 1 == hx,
                Dx = Sx == (1 == (cx < Hx ? PH[cx] : rx)) ? Sx ? 1 : 2 : rx;
              for (let Hx = cx, rx = Kx, hx = rx ? Ox[rx - 1].to : xx; Hx > tx;) Hx == hx && (Hx = Ox[--rx].from, hx = rx ? Ox[rx - 1].to : xx), PH[--Hx] = Dx;
              tx = cx
            } else hx = cx, tx++
          }
        }
      }(Kx, hx, rx, Jx), zH(xx, Kx, hx, Hx, Ox, rx, cx)
    }

    function YH(xx, Hx, Ox) {
      if (!xx) return [new TH(0, 0, Hx == oH ? 1 : 0)];
      if (Hx == DH && !Ox.length && !fH.test(xx)) return FH(xx.length);
      if (Ox.length)
        for (; xx.length > PH.length;) PH[PH.length] = 256;
      let rx = [],
        Kx = Hx == DH ? 0 : 1;
      return WH(xx, Kx, Kx, Ox, 0, xx.length, rx), rx
    }

    function FH(xx) {
      return [new TH(0, xx, 0)]
    }
    let uH = "";

    function dH(xx, Hx, Ox, Kx, hx) {
      var cx;
      let Jx = Kx.head - xx.from,
        tx = TH.find(Hx, Jx, null !== (cx = Kx.bidiLevel) && void 0 !== cx ? cx : -1, Kx.assoc),
        Sx = Hx[tx],
        Dx = Sx.side(hx, Ox);
      if (Jx == Dx) {
        let xx = tx += hx ? 1 : -1;
        if (xx < 0 || xx >= Hx.length) return null;
        Sx = Hx[tx = xx], Jx = Sx.side(!hx, Ox), Dx = Sx.side(hx, Ox)
      }
      let ox = (0, rx.O)(xx.text, Jx, Sx.forward(hx, Ox));
      (ox < Sx.from || ox > Sx.to) && (ox = Dx), uH = xx.text.slice(Math.min(Jx, ox), Math.max(Jx, ox));
      let ix = tx == (hx ? Hx.length - 1 : 0) ? null : Hx[tx + (hx ? 1 : -1)];
      return ix && ox == Dx && ix.level + (hx ? 0 : 1) < Sx.level ? rx.h.cursor(ix.side(!hx, Ox) + xx.from, ix.forward(hx, Ox) ? 1 : -1, ix.level) : rx.h.cursor(ox + xx.from, Sx.forward(hx, Ox) ? -1 : 1, Sx.level)
    }

    function GH(xx, Hx, Ox) {
      for (let rx = Hx; rx < Ox; rx++) {
        let Hx = AH(xx.charCodeAt(rx));
        if (1 == Hx) return DH;
        if (2 == Hx || 4 == Hx) return oH
      }
      return DH
    }
    const bH = rx.l.define(),
      MH = rx.l.define(),
      QH = rx.l.define(),
      mH = rx.l.define(),
      sH = rx.l.define(),
      nH = rx.l.define(),
      lH = rx.l.define(),
      eH = rx.l.define(),
      pH = rx.l.define(),
      EH = rx.l.define({
        combine: xx => xx.some((xx => xx))
      }),
      RH = rx.l.define({
        combine: xx => xx.some((xx => xx))
      }),
      UH = rx.l.define();
    class qH {
      constructor(xx, Hx, Ox, rx, Kx) {
        let hx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.range = xx, this.y = Hx, this.x = Ox, this.yMargin = rx, this.xMargin = Kx, this.isSnapshot = hx
      }
      map(xx) {
        return xx.empty ? this : new qH(this.range.map(xx), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
      clip(xx) {
        return this.range.to <= xx.doc.length ? this : new qH(rx.h.cursor(xx.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
    }
    const LH = rx.y.define({
        map: (xx, Hx) => xx.map(Hx)
      }),
      VH = rx.y.define();

    function wH(xx, Hx, Ox) {
      let rx = xx.facet(mH);
      rx.length ? rx[0](Hx) : window.onerror && window.onerror(String(Hx), Ox, void 0, void 0, Hx) || (Ox ? console.error(Ox + ":", Hx) : console.error(Hx))
    }
    const BH = rx.l.define({
      combine: xx => !xx.length || xx[0]
    });
    let ZH = 0;
    const gH = rx.l.define({
      combine: xx => xx.filter(((Hx, Ox) => {
        for (let rx = 0; rx < Ox; rx++)
          if (xx[rx].plugin == Hx.plugin) return !1;
        return !0
      }))
    });
    class CH {
      constructor(xx, Hx, Ox, rx, Kx) {
        this.id = xx, this.create = Hx, this.domEventHandlers = Ox, this.domEventObservers = rx, this.baseExtensions = Kx(this), this.extension = this.baseExtensions.concat(gH.of({
          plugin: this,
          arg: void 0
        }))
      }
      of(xx) {
        return this.baseExtensions.concat(gH.of({
          plugin: this,
          arg: xx
        }))
      }
      static define(xx, Hx) {
        const {
          eventHandlers: Ox,
          eventObservers: rx,
          provide: Kx,
          tO: hx
        } = Hx || {};
        return new CH(ZH++, xx, Ox, rx, (xx => {
          let Hx = [];
          return hx && Hx.push(xO.of((Hx => {
            let Ox = Hx.plugin(xx);
            return Ox ? hx(Ox) : Qx.none
          }))), Kx && Hx.push(Kx(xx)), Hx
        }))
      }
      static fromClass(xx, Hx) {
        return CH.define(((Hx, Ox) => new xx(Hx, Ox)), Hx)
      }
    }
    class kH {
      constructor(xx) {
        this.spec = xx, this.mustUpdate = null, this.value = null
      }
      get plugin() {
        return this.spec && this.spec.plugin
      }
      update(xx) {
        if (this.value) {
          if (this.mustUpdate) {
            let xx = this.mustUpdate;
            if (this.mustUpdate = null, this.value.update) try {
              this.value.update(xx)
            } catch (Hx) {
              if (wH(xx.state, Hx, "CodeMirror plugin crashed"), this.value.destroy) try {
                this.value.destroy()
              } catch (Ox) {}
              this.deactivate()
            }
          }
        } else if (this.spec) try {
          this.value = this.spec.plugin.create(xx, this.spec.arg)
        } catch (Hx) {
          wH(xx.state, Hx, "CodeMirror plugin crashed"), this.deactivate()
        }
        return this
      }
      destroy(xx) {
        var Hx;
        if (null === (Hx = this.value) || void 0 === Hx ? void 0 : Hx.destroy) try {
          this.value.destroy()
        } catch (Ox) {
          wH(xx.state, Ox, "CodeMirror plugin crashed")
        }
      }
      deactivate() {
        this.spec = this.value = null
      }
    }
    const yH = rx.l.define(),
      vH = rx.l.define(),
      xO = rx.l.define(),
      HO = rx.l.define(),
      OO = rx.l.define(),
      rO = rx.l.define(),
      KO = rx.l.define();

    function hO(xx, Hx) {
      let Ox = xx.state.facet(KO);
      if (!Ox.length) return Ox;
      let Kx = Ox.map((Hx => Hx instanceof Function ? Hx(xx) : Hx)),
        hx = [];
      return rx.t.spans(Kx, Hx.from, Hx.to, {
        point() {},
        span(xx, Ox, rx, Kx) {
          let cx = xx - Hx.from,
            Jx = Ox - Hx.from,
            tx = hx;
          for (let hx = rx.length - 1; hx >= 0; hx--, Kx--) {
            let xx, Ox = rx[hx].spec.bidiIsolate;
            if (null == Ox && (Ox = GH(Hx.text, cx, Jx)), Kx > 0 && tx.length && (xx = tx[tx.length - 1]).to == cx && xx.direction == Ox) xx.to = Jx, tx = xx.inner;
            else {
              let xx = {
                from: cx,
                to: Jx,
                direction: Ox,
                inner: []
              };
              tx.push(xx), tx = xx.inner
            }
          }
        }
      }), hx
    }
    const cO = rx.l.define();

    function JO(xx) {
      let Hx = 0,
        Ox = 0,
        rx = 0,
        Kx = 0;
      for (let hx of xx.state.facet(cO)) {
        let cx = hx(xx);
        cx && (null != cx.left && (Hx = Math.max(Hx, cx.left)), null != cx.right && (Ox = Math.max(Ox, cx.right)), null != cx.top && (rx = Math.max(rx, cx.top)), null != cx.bottom && (Kx = Math.max(Kx, cx.bottom)))
      }
      return {
        left: Hx,
        right: Ox,
        top: rx,
        bottom: Kx
      }
    }
    const tO = rx.l.define();
    class SO {
      constructor(xx, Hx, Ox, rx) {
        this.fromA = xx, this.toA = Hx, this.fromB = Ox, this.toB = rx
      }
      join(xx) {
        return new SO(Math.min(this.fromA, xx.fromA), Math.max(this.toA, xx.toA), Math.min(this.fromB, xx.fromB), Math.max(this.toB, xx.toB))
      }
      addToSet(xx) {
        let Hx = xx.length,
          Ox = this;
        for (; Hx > 0; Hx--) {
          let rx = xx[Hx - 1];
          if (!(rx.fromA > Ox.toA)) {
            if (rx.toA < Ox.fromA) break;
            Ox = Ox.join(rx), xx.splice(Hx - 1, 1)
          }
        }
        return xx.splice(Hx, 0, Ox), xx
      }
      static extendWithRanges(xx, Hx) {
        if (0 == Hx.length) return xx;
        let Ox = [];
        for (let rx = 0, Kx = 0, hx = 0;;) {
          let cx = rx < xx.length ? xx[rx].fromB : 1e9,
            Jx = Kx < Hx.length ? Hx[Kx] : 1e9,
            tx = Math.min(cx, Jx);
          if (1e9 == tx) break;
          let Sx = tx + hx,
            Dx = tx,
            ox = Sx;
          for (;;)
            if (Kx < Hx.length && Hx[Kx] <= Dx) {
              let Ox = Hx[Kx + 1];
              Kx += 2, Dx = Math.max(Dx, Ox);
              for (let Hx = rx; Hx < xx.length && xx[Hx].fromB <= Dx; Hx++) hx = xx[Hx].toA - xx[Hx].toB;
              ox = Math.max(ox, Ox + hx)
            } else {
              if (!(rx < xx.length && xx[rx].fromB <= Dx)) break;
              {
                let Hx = xx[rx++];
                Dx = Math.max(Dx, Hx.toB), ox = Math.max(ox, Hx.toA), hx = Hx.toA - Hx.toB
              }
            } Ox.push(new SO(Sx, ox, tx, Dx))
        }
        return Ox
      }
    }
    class DO {
      constructor(xx, Hx, Ox) {
        this.view = xx, this.state = Hx, this.transactions = Ox, this.flags = 0, this.startState = xx.state, this.changes = rx.ChangeSet.empty(this.startState.doc.length);
        for (let rx of Ox) this.changes = this.changes.compose(rx.changes);
        let Kx = [];
        this.changes.iterChangedRanges(((xx, Hx, Ox, rx) => Kx.push(new SO(xx, Hx, Ox, rx)))), this.changedRanges = Kx
      }
      static create(xx, Hx, Ox) {
        return new DO(xx, Hx, Ox)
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
        return this.transactions.some((xx => xx.selection))
      }
      get empty() {
        return 0 == this.flags && 0 == this.transactions.length
      }
    }
    const oO = [];
    class iO {
      constructor(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.dom = xx, this.length = Hx, this.flags = Ox, this.parent = null, xx.cmTile = this
      }
      get breakAfter() {
        return 1 & this.flags
      }
      get children() {
        return oO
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
      sync(xx) {
        if (this.flags |= 2, 4 & this.flags) {
          this.flags &= -5;
          let xx = this.domAttrs;
          xx && function(xx, Hx) {
            for (let Ox = xx.attributes.length - 1; Ox >= 0; Ox--) {
              let rx = xx.attributes[Ox].name;
              null == Hx[rx] && xx.removeAttribute(rx)
            }
            for (let Ox in Hx) {
              let rx = Hx[Ox];
              "style" == Ox ? xx.style.cssText = rx : xx.getAttribute(Ox) != rx && xx.setAttribute(Ox, rx)
            }
          }(this.dom, xx)
        }
      }
      toString() {
        return this.constructor.name + (this.children.length ? `(${this.children})` : "") + (this.breakAfter ? "#" : "")
      }
      destroy() {
        this.parent = null
      }
      setDOM(xx) {
        this.dom = xx, xx.cmTile = this
      }
      get posAtStart() {
        return this.parent ? this.parent.posBefore(this) : 0
      }
      get posAtEnd() {
        return this.posAtStart + this.length
      }
      posBefore(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.posAtStart;
        for (let Ox of this.children) {
          if (Ox == xx) return Hx;
          Hx += Ox.length + Ox.breakAfter
        }
        throw new RangeError("Invalid child in posBefore")
      }
      posAfter(xx) {
        return this.posBefore(xx) + xx.length
      }
      covers(xx) {
        return !0
      }
      coordsIn(xx, Hx) {
        return null
      }
      domPosFor(xx, Hx) {
        let Ox = Vx(this.dom),
          rx = this.length ? xx > 0 : Hx > 0;
        return new tH(this.parent.dom, Ox + (rx ? 1 : 0), 0 == xx || xx == this.length)
      }
      markDirty(xx) {
        this.flags &= -3, xx && (this.flags |= 4), this.parent && 2 & this.parent.flags && this.parent.markDirty(!1)
      }
      get overrideDOMText() {
        return null
      }
      get root() {
        for (let xx = this; xx; xx = xx.parent)
          if (xx instanceof jO) return xx;
        return null
      }
      static get(xx) {
        return xx.cmTile
      }
    }
    class XO extends iO {
      constructor(xx) {
        super(xx, 0), this._children = []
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
      append(xx) {
        this.children.push(xx), xx.parent = this
      }
      sync(xx) {
        if (2 & this.flags) return;
        super.sync(xx);
        let Hx, Ox = this.dom,
          rx = null,
          Kx = (null === xx || void 0 === xx ? void 0 : xx.node) == Ox ? xx : null,
          hx = 0;
        for (let cx of this.children) {
          if (cx.sync(xx), hx += cx.length + cx.breakAfter, Hx = rx ? rx.nextSibling : Ox.firstChild, Kx && Hx != cx.dom && (Kx.written = !0), cx.dom.parentNode == Ox)
            for (; Hx && Hx != cx.dom;) Hx = IO(Hx);
          else Ox.insertBefore(cx.dom, Hx);
          rx = cx.dom
        }
        for (Hx = rx ? rx.nextSibling : Ox.firstChild, Kx && Hx && (Kx.written = !0); Hx;) Hx = IO(Hx);
        this.length = hx
      }
    }

    function IO(xx) {
      let Hx = xx.nextSibling;
      return xx.parentNode.removeChild(xx), Hx
    }
    class jO extends XO {
      constructor(xx, Hx) {
        super(Hx), this.view = xx
      }
      owns(xx) {
        for (; xx; xx = xx.parent)
          if (xx == this) return !0;
        return !1
      }
      isBlock() {
        return !0
      }
      nearest(xx) {
        for (;;) {
          if (!xx) return null;
          let Hx = iO.get(xx);
          if (Hx && this.owns(Hx)) return Hx;
          xx = xx.parentNode
        }
      }
      blockTiles(xx) {
        for (let Hx = [], Ox = this, rx = 0, Kx = 0;;)
          if (rx == Ox.children.length) {
            if (!Hx.length) return;
            Ox = Ox.parent, Ox.breakAfter && Kx++, rx = Hx.pop()
          } else {
            let hx = Ox.children[rx++];
            if (hx instanceof NO) Hx.push(rx), Ox = hx, rx = 0;
            else {
              let Hx = Kx + hx.length,
                Ox = xx(hx, Kx);
              if (void 0 !== Ox) return Ox;
              Kx = Hx + hx.breakAfter
            }
          }
      }
      resolveBlock(xx, Hx) {
        let Ox, rx, Kx = -1,
          hx = -1;
        if (this.blockTiles(((cx, Jx) => {
            let tx = Jx + cx.length;
            if (xx >= Jx && xx <= tx) {
              if (cx.isWidget() && Hx >= -1 && Hx <= 1) {
                if (32 & cx.flags) return !0;
                16 & cx.flags && (Ox = void 0)
              }(Jx < xx || xx == tx && (Hx < -1 ? cx.length : cx.covers(1))) && (!Ox || !cx.isWidget() && Ox.isWidget()) && (Ox = cx, Kx = xx - Jx), (tx > xx || xx == Jx && (Hx > 1 ? cx.length : cx.covers(-1))) && (!rx || !cx.isWidget() && rx.isWidget()) && (rx = cx, hx = xx - Jx)
            }
          })), !Ox && !rx) throw new Error("No tile at position " + xx);
        return Ox && Hx < 0 || !rx ? {
          tile: Ox,
          offset: Kx
        } : {
          tile: rx,
          offset: hx
        }
      }
    }
    class NO extends XO {
      constructor(xx, Hx) {
        super(xx), this.wrapper = Hx
      }
      isBlock() {
        return !0
      }
      covers(xx) {
        return !!this.children.length && (xx < 0 ? this.children[0].covers(-1) : this.lastChild.covers(1))
      }
      get domAttrs() {
        return this.wrapper.attributes
      }
      static of (xx, Hx) {
        let Ox = new NO(Hx || document.createElement(xx.tagName), xx);
        return Hx || (Ox.flags |= 4), Ox
      }
    }
    class AO extends XO {
      constructor(xx, Hx) {
        super(xx), this.attrs = Hx
      }
      isLine() {
        return !0
      }
      static start(xx, Hx, Ox) {
        let rx = new AO(Hx || document.createElement("div"), xx);
        return Hx && Ox || (rx.flags |= 4), rx
      }
      get domAttrs() {
        return this.attrs
      }
      resolveInline(xx, Hx, Ox) {
        let rx = null,
          Kx = -1,
          hx = null,
          cx = -1;
        ! function xx(Jx, tx) {
          for (let Sx = 0, Dx = 0; Sx < Jx.children.length && Dx <= tx; Sx++) {
            let ox = Jx.children[Sx],
              ix = Dx + ox.length;
            ix >= tx && (ox.isComposite() ? xx(ox, tx - Dx) : (!hx || hx.isHidden && (Hx > 0 || Ox && fO(hx, ox))) && (ix > tx || 32 & ox.flags) ? (hx = ox, cx = tx - Dx) : (Dx < tx || 16 & ox.flags && !ox.isHidden) && (rx = ox, Kx = tx - Dx)), Dx = ix
          }
        }(this, xx);
        let Jx = (Hx < 0 ? rx : hx) || rx || hx;
        return Jx ? {
          tile: Jx,
          offset: Jx == rx ? Kx : cx
        } : null
      }
      coordsIn(xx, Hx) {
        let Ox = this.resolveInline(xx, Hx, !0);
        return Ox ? Ox.tile.coordsIn(Math.max(0, Ox.offset), Hx) : function(xx) {
          let Hx = xx.dom.lastChild;
          if (!Hx) return xx.dom.getBoundingClientRect();
          let Ox = qx(Hx);
          return Ox[Ox.length - 1] || null
        }(this)
      }
      domIn(xx, Hx) {
        let Ox = this.resolveInline(xx, Hx);
        if (Ox) {
          let {
            tile: xx,
            offset: rx
          } = Ox;
          if (this.dom.contains(xx.dom)) return xx.isText() ? new tH(xx.dom, Math.min(xx.dom.nodeValue.length, rx)) : xx.domPosFor(rx, 16 & xx.flags ? 1 : 32 & xx.flags ? -1 : Hx);
          let Kx = Ox.tile.parent,
            hx = !1;
          for (let Hx of Kx.children) {
            if (hx) return new tH(Hx.dom, 0);
            Hx == Ox.tile && (hx = !0)
          }
        }
        return new tH(this.dom, 0)
      }
    }

    function fO(xx, Hx) {
      let Ox = xx.coordsIn(0, 1),
        rx = Hx.coordsIn(0, 1);
      return Ox && rx && rx.top < Ox.bottom
    }
    class TO extends XO {
      constructor(xx, Hx) {
        super(xx), this.mark = Hx
      }
      get domAttrs() {
        return this.mark.attrs
      }
      static of (xx, Hx) {
        let Ox = new TO(Hx || document.createElement(xx.tagName), xx);
        return Hx || (Ox.flags |= 4), Ox
      }
    }
    class aO extends iO {
      constructor(xx, Hx) {
        super(xx, Hx.length), this.text = Hx
      }
      sync(xx) {
        2 & this.flags || (super.sync(xx), this.dom.nodeValue != this.text && (xx && xx.node == this.dom && (xx.written = !0), this.dom.nodeValue = this.text))
      }
      isText() {
        return !0
      }
      toString() {
        return JSON.stringify(this.text)
      }
      coordsIn(xx, Hx) {
        let Ox = this.dom.nodeValue.length;
        xx > Ox && (xx = Ox);
        let rx = xx,
          Kx = xx,
          hx = 0;
        0 == xx && Hx < 0 || xx == Ox && Hx >= 0 ? Wx.chrome || Wx.gecko || (xx ? (rx--, hx = 1) : Kx < Ox && (Kx++, hx = -1)) : Hx < 0 ? rx-- : Kx < Ox && Kx++;
        let cx = rH(this.dom, rx, Kx).getClientRects();
        if (!cx.length) return null;
        let Jx = cx[(hx ? hx < 0 : Hx >= 0) ? 0 : cx.length - 1];
        return Wx.safari && !hx && 0 == Jx.width && (Jx = Array.prototype.find.call(cx, (xx => xx.width)) || Jx), hx ? gx(Jx, hx < 0) : Jx || null
      }
      static of (xx, Hx) {
        let Ox = new aO(Hx || document.createTextNode(xx), xx);
        return Hx || (Ox.flags |= 2), Ox
      }
    }
    class PO extends iO {
      constructor(xx, Hx, Ox, rx) {
        super(xx, Hx, rx), this.widget = Ox
      }
      isWidget() {
        return !0
      }
      get isHidden() {
        return this.widget.isHidden
      }
      covers(xx) {
        return !(48 & this.flags) && (this.flags & (xx < 0 ? 64 : 128)) > 0
      }
      coordsIn(xx, Hx) {
        return this.coordsInWidget(xx, Hx, !1)
      }
      coordsInWidget(xx, Hx, Ox) {
        let rx = this.widget.coordsAt(this.dom, xx, Hx);
        if (rx) return rx;
        if (Ox) return gx(this.dom.getBoundingClientRect(), this.length ? 0 == xx : Hx <= 0);
        {
          let Hx = this.dom.getClientRects(),
            Ox = null;
          if (!Hx.length) return null;
          let rx = !!(16 & this.flags) || !(32 & this.flags) && xx > 0;
          for (let Kx = rx ? Hx.length - 1 : 0; Ox = Hx[Kx], !(xx > 0 ? 0 == Kx : Kx == Hx.length - 1 || Ox.top < Ox.bottom); Kx += rx ? -1 : 1);
          return gx(Ox, !rx)
        }
      }
      get overrideDOMText() {
        if (!this.length) return rx.A.empty;
        let {
          root: xx
        } = this;
        if (!xx) return rx.A.empty;
        let Hx = this.posAtStart;
        return xx.view.state.doc.slice(Hx, Hx + this.length)
      }
      destroy() {
        super.destroy(), this.widget.destroy(this.dom)
      }
      static of (xx, Hx, Ox, rx, Kx) {
        return Kx || (Kx = xx.toDOM(Hx), xx.editable || (Kx.contentEditable = "false")), new PO(Kx, Ox, xx, rx)
      }
    }
    class zO extends iO {
      constructor(xx) {
        let Hx = document.createElement("img");
        Hx.className = "cm-widgetBuffer", Hx.setAttribute("aria-hidden", "true"), super(Hx, 0, xx)
      }
      get isHidden() {
        return !0
      }
      get overrideDOMText() {
        return rx.A.empty
      }
      coordsIn(xx) {
        return this.dom.getBoundingClientRect()
      }
    }
    class WO {
      constructor(xx) {
        this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = xx
      }
      advance(xx, Hx, Ox) {
        let {
          tile: rx,
          index: Kx,
          beforeBreak: hx,
          parents: cx
        } = this;
        for (; xx || Hx > 0;)
          if (rx.isComposite())
            if (hx) {
              if (!xx) break;
              Ox && Ox.break(), xx--, hx = !1
            } else if (Kx == rx.children.length) {
          if (!xx && !cx.length) break;
          Ox && Ox.leave(rx), hx = !!rx.breakAfter, ({
            tile: rx,
            index: Kx
          } = cx.pop()), Kx++
        } else {
          let Jx = rx.children[Kx],
            tx = Jx.breakAfter;
          !(Hx > 0 ? Jx.length <= xx : Jx.length < xx) || Ox && !1 === Ox.skip(Jx, 0, Jx.length) && Jx.isComposite ? (cx.push({
            tile: rx,
            index: Kx
          }), rx = Jx, Kx = 0, Ox && Jx.isComposite() && Ox.enter(Jx)) : (hx = !!tx, Kx++, xx -= Jx.length)
        } else if (Kx == rx.length) hx = !!rx.breakAfter, ({
          tile: rx,
          index: Kx
        } = cx.pop()), Kx++;
        else {
          if (!xx) break;
          {
            let Hx = Math.min(xx, rx.length - Kx);
            Ox && Ox.skip(rx, Kx, Kx + Hx), xx -= Hx, Kx += Hx
          }
        }
        return this.tile = rx, this.index = Kx, this.beforeBreak = hx, this
      }
      get root() {
        return this.parents.length ? this.parents[0].tile : this.tile
      }
    }
    class YO {
      constructor(xx, Hx, Ox, rx) {
        this.from = xx, this.to = Hx, this.wrapper = Ox, this.rank = rx
      }
    }
    class FO {
      constructor(xx, Hx, Ox) {
        this.cache = xx, this.root = Hx, this.blockWrappers = Ox, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0
      }
      addText(xx, Hx, Ox, rx) {
        var Kx;
        this.flushBuffer();
        let hx = this.ensureMarks(Hx, Ox),
          cx = hx.lastChild;
        if (cx && cx.isText() && !(8 & cx.flags) && cx.length + xx.length < 512) {
          this.cache.reused.set(cx, 2), (hx.children[hx.children.length - 1] = new aO(cx.dom, cx.text + xx)).parent = hx
        } else hx.append(rx || aO.of(xx, null === (Kx = this.cache.find(aO)) || void 0 === Kx ? void 0 : Kx.dom));
        this.pos += xx.length, this.afterWidget = null
      }
      addComposition(xx, Hx) {
        let Ox = this.curLine;
        Ox.dom != Hx.line.dom && (Ox.setDOM(this.cache.reused.has(Hx.line) ? mO(Hx.line.dom) : Hx.line.dom), this.cache.reused.set(Hx.line, 2));
        let rx = Ox;
        for (let cx = Hx.marks.length - 1; cx >= 0; cx--) {
          let xx = Hx.marks[cx],
            Ox = rx.lastChild;
          if (Ox instanceof TO && Ox.mark.eq(xx.mark)) Ox.dom != xx.dom && Ox.setDOM(mO(xx.dom)), rx = Ox;
          else {
            if (this.cache.reused.get(xx)) {
              let Hx = iO.get(xx.dom);
              Hx && Hx.setDOM(mO(xx.dom))
            }
            let Hx = TO.of(xx.mark, xx.dom);
            rx.append(Hx), rx = Hx
          }
          this.cache.reused.set(xx, 2)
        }
        let Kx = iO.get(xx.text);
        Kx && this.cache.reused.set(Kx, 2);
        let hx = new aO(xx.text, xx.text.nodeValue);
        hx.flags |= 8, rx.append(hx)
      }
      addInlineWidget(xx, Hx, Ox) {
        let rx = this.afterWidget && 48 & xx.flags && (48 & this.afterWidget.flags) == (48 & xx.flags);
        rx || this.flushBuffer();
        let Kx = this.ensureMarks(Hx, Ox);
        rx || 16 & xx.flags || Kx.append(this.getBuffer(1)), Kx.append(xx), this.pos += xx.length, this.afterWidget = xx
      }
      addMark(xx, Hx, Ox) {
        this.flushBuffer(), this.ensureMarks(Hx, Ox).append(xx), this.pos += xx.length, this.afterWidget = null
      }
      addBlockWidget(xx) {
        this.getBlockPos().append(xx), this.pos += xx.length, this.lastBlock = xx, this.endLine()
      }
      continueWidget(xx) {
        (this.afterWidget || this.lastBlock).length += xx, this.pos += xx
      }
      addLineStart(xx, Hx) {
        var Ox;
        xx || (xx = QO);
        let rx = AO.start(xx, Hx || (null === (Ox = this.cache.find(AO)) || void 0 === Ox ? void 0 : Ox.dom), !!Hx);
        this.getBlockPos().append(this.lastBlock = this.curLine = rx)
      }
      addLine(xx) {
        this.getBlockPos().append(xx), this.pos += xx.length, this.lastBlock = xx, this.endLine()
      }
      addBreak() {
        this.lastBlock.flags |= 1, this.endLine(), this.pos++
      }
      addLineStartIfNotCovered(xx) {
        this.blockPosCovered() || this.addLineStart(xx)
      }
      ensureLine(xx) {
        this.curLine || this.addLineStart(xx)
      }
      ensureMarks(xx, Hx) {
        var Ox;
        let rx = this.curLine;
        for (let Kx = xx.length - 1; Kx >= 0; Kx--) {
          let hx, cx = xx[Kx];
          if (Hx > 0 && (hx = rx.lastChild) && hx instanceof TO && hx.mark.eq(cx)) rx = hx, Hx--;
          else {
            let xx = TO.of(cx, null === (Ox = this.cache.find(TO, (xx => xx.mark.eq(cx)))) || void 0 === Ox ? void 0 : Ox.dom);
            rx.append(xx), rx = xx, Hx = 0
          }
        }
        return rx
      }
      endLine() {
        if (this.curLine) {
          this.flushBuffer();
          let xx = this.curLine.lastChild;
          xx && MO(this.curLine, !1) && ("BR" == xx.dom.nodeName || !xx.isWidget() || Wx.ios && MO(this.curLine, !0)) || this.curLine.append(this.cache.findWidget(nO, 0, 32) || new PO(nO.toDOM(), 0, nO, 32)), this.curLine = this.afterWidget = null
        }
      }
      updateBlockWrappers() {
        this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0);
        for (let xx = this.wrappers.length - 1; xx >= 0; xx--) this.wrappers[xx].to < this.pos && this.wrappers.splice(xx, 1);
        for (let xx = this.blockWrappers; xx.value && xx.from <= this.pos; xx.next())
          if (xx.to >= this.pos) {
            let Hx = new YO(xx.from, xx.to, xx.value, xx.rank),
              Ox = this.wrappers.length;
            for (; Ox > 0 && (this.wrappers[Ox - 1].rank - Hx.rank || this.wrappers[Ox - 1].to - Hx.to) < 0;) Ox--;
            this.wrappers.splice(Ox, 0, Hx)
          } this.wrapperPos = this.pos
      }
      getBlockPos() {
        var xx;
        this.updateBlockWrappers();
        let Hx = this.root;
        for (let Ox of this.wrappers) {
          let rx = Hx.lastChild;
          if (Ox.from < this.pos && rx instanceof NO && rx.wrapper.eq(Ox.wrapper)) Hx = rx;
          else {
            let rx = NO.of(Ox.wrapper, null === (xx = this.cache.find(NO, (xx => xx.wrapper.eq(Ox.wrapper)))) || void 0 === xx ? void 0 : xx.dom);
            Hx.append(rx), Hx = rx
          }
        }
        return Hx
      }
      blockPosCovered() {
        let xx = this.lastBlock;
        return null != xx && !xx.breakAfter && (!xx.isWidget() || (160 & xx.flags) > 0)
      }
      getBuffer(xx) {
        let Hx = 2 | (xx < 0 ? 16 : 32),
          Ox = this.cache.find(zO, void 0, 1);
        return Ox && (Ox.flags = Hx), Ox || new zO(Hx)
      }
      flushBuffer() {
        !this.afterWidget || 32 & this.afterWidget.flags || (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null)
      }
    }
    class uO {
      constructor(xx) {
        this.skipCount = 0, this.text = "", this.textOff = 0, this.cursor = xx.iter()
      }
      skip(xx) {
        this.textOff + xx <= this.text.length ? this.textOff += xx : (this.skipCount += xx - (this.text.length - this.textOff), this.text = "", this.textOff = 0)
      }
      next(xx) {
        if (this.textOff == this.text.length) {
          let {
            value: Hx,
            lineBreak: Ox,
            done: rx
          } = this.cursor.next(this.skipCount);
          if (this.skipCount = 0, rx) throw new Error("Ran out of text content when drawing inline views");
          this.text = Hx;
          let Kx = this.textOff = Math.min(xx, Hx.length);
          return Ox ? null : Hx.slice(0, Kx)
        }
        let Hx = Math.min(this.text.length, this.textOff + xx),
          Ox = this.text.slice(this.textOff, Hx);
        return this.textOff = Hx, Ox
      }
    }
    const dO = [PO, AO, aO, TO, zO, NO, jO];
    for (let Mc = 0; Mc < dO.length; Mc++) dO[Mc].bucket = Mc;
    class GO {
      constructor(xx) {
        this.view = xx, this.buckets = dO.map((() => [])), this.index = dO.map((() => 0)), this.reused = new Map
      }
      add(xx) {
        let Hx = xx.constructor.bucket,
          Ox = this.buckets[Hx];
        Ox.length < 6 ? Ox.push(xx) : Ox[this.index[Hx] = (this.index[Hx] + 1) % 6] = xx
      }
      find(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
          rx = xx.bucket,
          Kx = this.buckets[rx],
          hx = this.index[rx];
        for (let cx = Kx.length - 1; cx >= 0; cx--) {
          let xx = (cx + hx) % Kx.length,
            Jx = Kx[xx];
          if ((!Hx || Hx(Jx)) && !this.reused.has(Jx)) return Kx.splice(xx, 1), xx < hx && this.index[rx]--, this.reused.set(Jx, Ox), Jx
        }
        return null
      }
      findWidget(xx, Hx, Ox) {
        let rx = this.buckets[0];
        if (rx.length)
          for (let Kx = 0, hx = 0;; Kx++) {
            if (Kx == rx.length) {
              if (hx) return null;
              hx = 1, Kx = 0
            }
            let cx = rx[Kx];
            if (!this.reused.has(cx) && (0 == hx ? cx.widget.compare(xx) : cx.widget.constructor == xx.constructor && xx.updateDOM(cx.dom, this.view, cx.widget))) return rx.splice(Kx, 1), Kx < this.index[0] && this.index[0]--, cx.widget == xx && cx.length == Hx && (497 & cx.flags) == Ox ? (this.reused.set(cx, 1), cx) : (this.reused.set(cx, 2), new PO(cx.dom, Hx, xx, -498 & cx.flags | Ox))
          }
      }
      reuse(xx) {
        return this.reused.set(xx, 1), xx
      }
      maybeReuse(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        if (!this.reused.has(xx)) return this.reused.set(xx, Hx), xx.dom
      }
      clear() {
        for (let xx = 0; xx < this.buckets.length; xx++) this.buckets[xx].length = this.index[xx] = 0
      }
    }
    class bO {
      constructor(xx, Hx, Ox, Kx, hx) {
        this.view = xx, this.tO = Kx, this.disallowBlockEffectsFor = hx, this.openWidget = !1, this.openMarks = 0, this.cache = new GO(xx), this.text = new uO(xx.state.doc), this.builder = new FO(this.cache, new jO(xx, xx.contentDOM), rx.t.iter(Ox)), this.cache.reused.set(Hx, 2), this.old = new WO(Hx), this.reuseWalker = {
          skip: (xx, Hx, Ox) => {
            if (this.cache.add(xx), xx.isComposite()) return !1
          },
          enter: xx => this.cache.add(xx),
          leave: () => {},
          break: () => {}
        }
      }
      run(xx, Hx) {
        let Ox = Hx && this.getCompositionContext(Hx.text);
        for (let rx = 0, Kx = 0, hx = 0;;) {
          let cx = hx < xx.length ? xx[hx++] : null,
            Jx = cx ? cx.fromA : this.old.root.length;
          if (Jx > rx) {
            let xx = Jx - rx;
            this.preserve(xx, !hx, !cx), rx = Jx, Kx += xx
          }
          if (!cx) break;
          Hx && cx.fromA <= Hx.range.fromA && cx.toA >= Hx.range.toA ? (this.forward(cx.fromA, Hx.range.fromA, Hx.range.fromA < Hx.range.toA ? 1 : -1), this.emit(Kx, Hx.range.fromB), this.cache.clear(), this.builder.addComposition(Hx, Ox), this.text.skip(Hx.range.toB - Hx.range.fromB), this.forward(Hx.range.fromA, cx.toA), this.emit(Hx.range.toB, cx.toB)) : (this.forward(cx.fromA, cx.toA), this.emit(Kx, cx.toB)), Kx = cx.toB, rx = cx.toA
        }
        return this.builder.curLine && this.builder.endLine(), this.builder.root
      }
      preserve(xx, Hx, Ox) {
        let rx = function(xx) {
            let Hx = [];
            for (let Ox = xx.parents.length; Ox > 1; Ox--) {
              let rx = Ox == xx.parents.length ? xx.tile : xx.parents[Ox].tile;
              rx instanceof TO && Hx.push(rx.mark)
            }
            return Hx
          }(this.old),
          Kx = this.openMarks;
        this.old.advance(xx, Ox ? 1 : -1, {
          skip: (xx, Hx, Ox) => {
            if (xx.isWidget())
              if (this.openWidget) this.builder.continueWidget(Ox - Hx);
              else {
                let hx = Ox > 0 || Hx < xx.length ? PO.of(xx.widget, this.view, Ox - Hx, 496 & xx.flags, this.cache.maybeReuse(xx)) : this.cache.reuse(xx);
                256 & hx.flags ? (hx.flags &= -2, this.builder.addBlockWidget(hx)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(hx, rx, Kx), Kx = rx.length)
              }
            else if (xx.isText()) this.builder.ensureLine(null), Hx || Ox != xx.length || this.cache.reused.has(xx) ? (this.cache.add(xx), this.builder.addText(xx.text.slice(Hx, Ox), rx, Kx)) : this.builder.addText(xx.text, rx, Kx, this.cache.reuse(xx)), Kx = rx.length;
            else if (xx.isLine()) xx.flags &= -2, this.cache.reused.set(xx, 1), this.builder.addLine(xx);
            else if (xx instanceof zO) this.cache.add(xx);
            else {
              if (!(xx instanceof TO)) return !1;
              this.builder.ensureLine(null), this.builder.addMark(xx, rx, Kx), this.cache.reused.set(xx, 1), Kx = rx.length
            }
            this.openWidget = !1
          },
          enter: xx => {
            xx.isLine() ? this.builder.addLineStart(xx.attrs, this.cache.maybeReuse(xx)) : (this.cache.add(xx), xx instanceof TO && rx.unshift(xx.mark)), this.openWidget = !1
          },
          leave: xx => {
            xx.isLine() ? rx.length && (rx.length = Kx = 0) : xx instanceof TO && (rx.shift(), Kx = Math.min(Kx, rx.length))
          },
          break: () => {
            this.builder.addBreak(), this.openWidget = !1
          }
        }), this.text.skip(xx)
      }
      emit(xx, Hx) {
        let Ox = null,
          Kx = this.builder,
          hx = 0,
          cx = rx.t.spans(this.tO, xx, Hx, {
            point: (xx, Hx, rx, cx, Jx, tx) => {
              if (rx instanceof nx) {
                if (this.disallowBlockEffectsFor[tx]) {
                  if (rx.block) throw new RangeError("Block decorations may not be specified via plugins");
                  if (Hx > this.view.state.doc.lineAt(xx).to) throw new RangeError("Decorations that replace line breaks may not be specified via plugins")
                }
                if (hx = cx.length, Jx > cx.length) Kx.continueWidget(Hx - xx);
                else {
                  let hx = rx.widget || (rx.block ? sO.block : sO.inline),
                    tx = function(xx) {
                      let Hx = xx.isReplace ? (xx.startSide < 0 ? 64 : 0) | (xx.endSide > 0 ? 128 : 0) : xx.startSide > 0 ? 32 : 16;
                      xx.block && (Hx |= 256);
                      return Hx
                    }(rx),
                    Sx = this.cache.findWidget(hx, Hx - xx, tx) || PO.of(hx, this.view, Hx - xx, tx);
                  rx.block ? (rx.startSide > 0 && Kx.addLineStartIfNotCovered(Ox), Kx.addBlockWidget(Sx)) : (Kx.ensureLine(Ox), Kx.addInlineWidget(Sx, cx, Jx))
                }
                Ox = null
              } else Ox = function(xx, Hx) {
                let Ox = Hx.spec.attributes,
                  rx = Hx.spec.class;
                if (!Ox && !rx) return xx;
                xx || (xx = {
                  class: "cm-line"
                });
                Ox && Yx(Ox, xx);
                rx && (xx.class += " " + rx);
                return xx
              }(Ox, rx);
              Hx > xx && this.text.skip(Hx - xx)
            },
            span: (xx, Hx, rx, hx) => {
              for (let cx = xx; cx < Hx;) {
                let Jx = this.text.next(Math.min(512, Hx - cx));
                null == Jx ? (Kx.addLineStartIfNotCovered(Ox), Kx.addBreak(), cx++) : (Kx.ensureLine(Ox), Kx.addText(Jx, rx, cx == xx ? hx : rx.length), cx += Jx.length), Ox = null
              }
            }
          });
        Kx.addLineStartIfNotCovered(Ox), this.openWidget = cx > hx, this.openMarks = cx
      }
      forward(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        Hx - xx <= 10 ? this.old.advance(Hx - xx, Ox, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(Hx - xx - 10, -1), this.old.advance(5, Ox, this.reuseWalker))
      }
      getCompositionContext(xx) {
        let Hx = [],
          Ox = null;
        for (let rx = xx.parentNode;; rx = rx.parentNode) {
          let xx = iO.get(rx);
          if (rx == this.view.contentDOM) break;
          xx instanceof TO ? Hx.push(xx) : (null === xx || void 0 === xx ? void 0 : xx.isLine()) ? Ox = xx : xx instanceof NO || ("DIV" != rx.nodeName || Ox || rx == this.view.contentDOM ? Ox || Hx.push(TO.of(new mx({
            tagName: rx.nodeName.toLowerCase(),
            attributes: Gx(rx)
          }), rx)) : Ox = new AO(rx, QO))
        }
        return {
          line: Ox,
          marks: Hx
        }
      }
    }

    function MO(xx, Hx) {
      let Ox = xx => {
        for (let rx of xx.children)
          if ((Hx ? rx.isText() : rx.length) || Ox(rx)) return !0;
        return !1
      };
      return Ox(xx)
    }
    const QO = {
      class: "cm-line"
    };

    function mO(xx) {
      let Hx = iO.get(xx);
      return Hx && Hx.setDOM(xx.cloneNode()), xx
    }
    class sO extends bx {
      constructor(xx) {
        super(), this.tag = xx
      }
      eq(xx) {
        return xx.tag == this.tag
      }
      toDOM() {
        return document.createElement(this.tag)
      }
      updateDOM(xx) {
        return xx.nodeName.toLowerCase() == this.tag
      }
      get isHidden() {
        return !0
      }
    }
    sO.inline = new sO("span"), sO.block = new sO("div");
    const nO = new class extends bx {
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
    class lO {
      constructor(xx) {
        this.view = xx, this.tO = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = Qx.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidthTo = 0, this.impreciseAnchor = null, this.impreciseHead = null, this.forceSelection = !1, this.lastUpdate = Date.now(), this.updateDeco(), this.tile = new jO(xx, xx.contentDOM), this.updateInner([new SO(0, 0, 0, xx.state.doc.length)], null)
      }
      update(xx) {
        var Hx;
        let Ox = xx.changedRanges;
        this.minWidth > 0 && Ox.length && (Ox.every((xx => {
          let {
            fromA: Hx,
            toA: Ox
          } = xx;
          return Ox < this.minWidthFrom || Hx > this.minWidthTo
        })) ? (this.minWidthFrom = xx.changes.mapPos(this.minWidthFrom, 1), this.minWidthTo = xx.changes.mapPos(this.minWidthTo, 1)) : this.minWidth = this.minWidthFrom = this.minWidthTo = 0), this.updateEditContextFormatting(xx);
        let Kx = -1;
        this.view.inputState.composing >= 0 && !this.view.observer.editContext && ((null === (Hx = this.domChanged) || void 0 === Hx ? void 0 : Hx.newSel) ? Kx = this.domChanged.newSel.head : function(xx, Hx) {
          let Ox = !1;
          Hx && xx.iterChangedRanges(((xx, rx) => {
            xx < Hx.to && rx > Hx.from && (Ox = !0)
          }));
          return Ox
        }(xx.changes, this.hasComposition) || xx.selectionSet || (Kx = xx.state.selection.main.head));
        let hx = Kx > -1 ? function(xx, Hx, Ox) {
          let rx = pO(xx, Ox);
          if (!rx) return null;
          let {
            node: Kx,
            from: hx,
            to: cx
          } = rx, Jx = Kx.nodeValue;
          if (/[\n\r]/.test(Jx)) return null;
          if (xx.state.doc.sliceString(rx.from, rx.to) != Jx) return null;
          let tx = Hx.invertedDesc;
          return {
            range: new SO(tx.mapPos(hx), tx.mapPos(cx), hx, cx),
            text: Kx
          }
        }(this.view, xx.changes, Kx) : null;
        if (this.domChanged = null, this.hasComposition) {
          let {
            from: Hx,
            to: rx
          } = this.hasComposition;
          Ox = new SO(Hx, rx, xx.changes.mapPos(Hx, -1), xx.changes.mapPos(rx, 1)).addToSet(Ox.slice())
        }
        this.hasComposition = hx ? {
          from: hx.range.fromB,
          to: hx.range.toB
        } : null, (Wx.ie || Wx.chrome) && !hx && xx && xx.state.doc.lines != xx.startState.doc.lines && (this.forceSelection = !0);
        let cx = this.tO,
          Jx = this.blockWrappers;
        this.updateDeco();
        let tx = function(xx, Hx, Ox) {
          let Kx = new EO;
          return rx.t.compare(xx, Hx, Ox, Kx), Kx.changes
        }(cx, this.tO, xx.changes);
        tx.length && (Ox = SO.extendWithRanges(Ox, tx));
        let Sx = function(xx, Hx, Ox) {
          let Kx = new RO;
          return rx.t.compare(xx, Hx, Ox, Kx), Kx.changes
        }(Jx, this.blockWrappers, xx.changes);
        return Sx.length && (Ox = SO.extendWithRanges(Ox, Sx)), hx && !Ox.some((xx => xx.fromA <= hx.range.fromA && xx.toA >= hx.range.toA)) && (Ox = hx.range.addToSet(Ox.slice())), !(2 & this.tile.flags && 0 == Ox.length) && (this.updateInner(Ox, hx), xx.transactions.length && (this.lastUpdate = Date.now()), !0)
      }
      updateInner(xx, Hx) {
        this.view.viewState.mustMeasureContent = !0;
        let {
          observer: Ox
        } = this.view;
        Ox.ignore((() => {
          if (Hx || xx.length) {
            let Ox = this.tile,
              rx = new bO(this.view, Ox, this.blockWrappers, this.tO, this.dynamicDecorationMap);
            Hx && iO.get(Hx.text) && rx.cache.reused.set(iO.get(Hx.text), 2), this.tile = rx.run(xx, Hx), eO(Ox, rx.cache.reused)
          }
          this.tile.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + "px", this.tile.dom.style.flexBasis = this.minWidth ? this.minWidth + "px" : "";
          let rx = Wx.chrome || Wx.ios ? {
            node: Ox.selectionRange.focusNode,
            written: !1
          } : void 0;
          this.tile.sync(rx), !rx || !rx.written && Ox.selectionRange.focusNode == rx.node && this.tile.dom.contains(rx.node) || (this.forceSelection = !0), this.tile.dom.style.height = ""
        }));
        let rx = [];
        if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length)
          for (let Kx of this.tile.children) Kx.isWidget() && Kx.widget instanceof UO && rx.push(Kx.dom);
        Ox.updateGaps(rx)
      }
      updateEditContextFormatting(xx) {
        this.editContextFormatting = this.editContextFormatting.map(xx.changes);
        for (let Hx of xx.transactions)
          for (let xx of Hx.effects) xx.is(VH) && (this.editContextFormatting = xx.value)
      }
      updateSelection() {
        let xx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this.view.observer.selectionRange.focusNode || this.view.observer.readSelectionRange();
        let {
          dom: Hx
        } = this.tile, Ox = this.view.root.activeElement, rx = Ox == Hx, Kx = !rx && !(this.view.state.facet(BH) || Hx.tabIndex > -1) && Ux(Hx, this.view.observer.selectionRange) && !(Ox && Hx.contains(Ox));
        if (!(rx || xx || Kx)) return;
        let hx = this.forceSelection;
        this.forceSelection = !1;
        let cx, Jx, tx = this.view.state.selection.main;
        if (tx.empty ? Jx = cx = this.inlineDOMNearPos(tx.anchor, tx.assoc || 1) : (Jx = this.inlineDOMNearPos(tx.head, tx.head == tx.from ? 1 : -1), cx = this.inlineDOMNearPos(tx.anchor, tx.anchor == tx.from ? 1 : -1)), Wx.gecko && tx.empty && !this.hasComposition && (1 == (Sx = cx).node.nodeType && Sx.node.firstChild && (0 == Sx.offset || "false" == Sx.node.childNodes[Sx.offset - 1].contentEditable) && (Sx.offset == Sx.node.childNodes.length || "false" == Sx.node.childNodes[Sx.offset].contentEditable))) {
          let xx = document.createTextNode("");
          this.view.observer.ignore((() => cx.node.insertBefore(xx, cx.node.childNodes[cx.offset] || null))), cx = Jx = new tH(xx, 0), hx = !0
        }
        var Sx;
        let Dx = this.view.observer.selectionRange;
        !hx && Dx.focusNode && (Lx(cx.node, cx.offset, Dx.anchorNode, Dx.anchorOffset) && Lx(Jx.node, Jx.offset, Dx.focusNode, Dx.focusOffset) || this.suppressWidgetCursorChange(Dx, tx)) || (this.view.observer.ignore((() => {
          Wx.android && Wx.chrome && Hx.contains(Dx.focusNode) && function(xx, Hx) {
            for (let Ox = xx; Ox && Ox != Hx; Ox = Ox.assignedSlot || Ox.parentNode)
              if (1 == Ox.nodeType && "false" == Ox.contentEditable) return !0;
            return !1
          }(Dx.focusNode, Hx) && (Hx.blur(), Hx.focus({
            preventScroll: !0
          }));
          let xx = Ex(this.view.root);
          if (xx)
            if (tx.empty) {
              if (Wx.gecko) {
                let xx = (rx = cx.node, hx = cx.offset, 1 != rx.nodeType ? 0 : (hx && "false" == rx.childNodes[hx - 1].contentEditable ? 1 : 0) | (hx < rx.childNodes.length && "false" == rx.childNodes[hx].contentEditable ? 2 : 0));
                if (xx && 3 != xx) {
                  let Hx = (1 == xx ? cH : JH)(cx.node, cx.offset);
                  Hx && (cx = new tH(Hx.node, Hx.offset))
                }
              }
              xx.collapse(cx.node, cx.offset), null != tx.bidiLevel && void 0 !== xx.caretBidiLevel && (xx.caretBidiLevel = tx.bidiLevel)
            } else if (xx.extend) {
            xx.collapse(cx.node, cx.offset);
            try {
              xx.extend(Jx.node, Jx.offset)
            } catch (Sx) {}
          } else {
            let Hx = document.createRange();
            tx.anchor > tx.head && ([cx, Jx] = [Jx, cx]), Hx.setEnd(Jx.node, Jx.offset), Hx.setStart(cx.node, cx.offset), xx.removeAllRanges(), xx.addRange(Hx)
          } else;
          var rx, hx;
          Kx && this.view.root.activeElement == Hx && (Hx.blur(), Ox && Ox.focus())
        })), this.view.observer.setSelectionRange(cx, Jx)), this.impreciseAnchor = cx.precise ? null : new tH(Dx.anchorNode, Dx.anchorOffset), this.impreciseHead = Jx.precise ? null : new tH(Dx.focusNode, Dx.focusOffset)
      }
      suppressWidgetCursorChange(xx, Hx) {
        return this.hasComposition && Hx.empty && Lx(xx.focusNode, xx.focusOffset, xx.anchorNode, xx.anchorOffset) && this.posFromDOM(xx.focusNode, xx.focusOffset) == Hx.head
      }
      enforceCursorAssoc() {
        if (this.hasComposition) return;
        let {
          view: xx
        } = this, Hx = xx.state.selection.main, Ox = Ex(xx.root), {
          anchorNode: rx,
          anchorOffset: Kx
        } = xx.observer.selectionRange;
        if (!Ox || !Hx.empty || !Hx.assoc || !Ox.modify) return;
        let hx = this.lineAt(Hx.head, Hx.assoc);
        if (!hx) return;
        let cx = hx.posAtStart;
        if (Hx.head == cx || Hx.head == cx + hx.length) return;
        let Jx = this.coordsAt(Hx.head, -1),
          tx = this.coordsAt(Hx.head, 1);
        if (!Jx || !tx || Jx.bottom > tx.top) return;
        let Sx = this.domAtPos(Hx.head + Hx.assoc, Hx.assoc);
        Ox.collapse(Sx.node, Sx.offset), Ox.modify("move", Hx.assoc < 0 ? "forward" : "backward", "lineboundary"), xx.observer.readSelectionRange();
        let Dx = xx.observer.selectionRange;
        xx.docView.posFromDOM(Dx.anchorNode, Dx.anchorOffset) != Hx.from && Ox.collapse(rx, Kx)
      }
      posFromDOM(xx, Hx) {
        let Ox = this.tile.nearest(xx);
        if (!Ox) return 2 & this.tile.dom.compareDocumentPosition(xx) ? 0 : this.view.state.doc.length;
        let rx = Ox.posAtStart;
        if (!Ox.isComposite()) return Ox.isText() ? xx == Ox.dom ? rx + Hx : rx + (Hx ? Ox.length : 0) : rx;
        {
          let Kx;
          if (xx == Ox.dom) Kx = Ox.dom.childNodes[Hx];
          else {
            let rx = 0 == Zx(xx) ? 0 : 0 == Hx ? -1 : 1;
            for (;;) {
              let Hx = xx.parentNode;
              if (Hx == Ox.dom) break;
              0 == rx && Hx.firstChild != Hx.lastChild && (rx = xx == Hx.firstChild ? -1 : 1), xx = Hx
            }
            Kx = rx < 0 ? xx : xx.nextSibling
          }
          if (Kx == Ox.dom.firstChild) return rx;
          for (; Kx && !iO.get(Kx);) Kx = Kx.nextSibling;
          if (!Kx) return rx + Ox.length;
          for (let xx = 0, Hx = rx;; xx++) {
            let rx = Ox.children[xx];
            if (rx.dom == Kx) return Hx;
            Hx += rx.length + rx.breakAfter
          }
        }
      }
      domAtPos(xx, Hx) {
        let {
          tile: Ox,
          offset: rx
        } = this.tile.resolveBlock(xx, Hx);
        return Ox.isWidget() ? Ox.domPosFor(xx, Hx) : Ox.domIn(rx, Hx)
      }
      inlineDOMNearPos(xx, Hx) {
        let Ox, rx, Kx = -1,
          hx = !1,
          cx = -1,
          Jx = !1;
        return this.tile.blockTiles(((Hx, tx) => {
          if (Hx.isWidget()) {
            if (32 & Hx.flags && tx >= xx) return !0;
            16 & Hx.flags && (hx = !0)
          } else {
            let Sx = tx + Hx.length;
            if (tx <= xx && (Ox = Hx, Kx = xx - tx, hx = Sx < xx), Sx >= xx && !rx && (rx = Hx, cx = xx - tx, Jx = tx > xx), tx > xx && rx) return !0
          }
        })), Ox || rx ? (hx && rx ? Ox = null : Jx && Ox && (rx = null), Ox && Hx < 0 || !rx ? Ox.domIn(Kx, Hx) : rx.domIn(cx, Hx)) : this.domAtPos(xx, Hx)
      }
      coordsAt(xx, Hx) {
        let {
          tile: Ox,
          offset: rx
        } = this.tile.resolveBlock(xx, Hx);
        return Ox.isWidget() ? Ox.widget instanceof UO ? null : Ox.coordsInWidget(rx, Hx, !0) : Ox.coordsIn(rx, Hx)
      }
      lineAt(xx, Hx) {
        let {
          tile: Ox
        } = this.tile.resolveBlock(xx, Hx);
        return Ox.isLine() ? Ox : null
      }
      coordsForChar(xx) {
        let {
          tile: Hx,
          offset: Ox
        } = this.tile.resolveBlock(xx, 1);
        if (!Hx.isLine()) return null;
        return function xx(Hx, Ox) {
          if (Hx.isComposite())
            for (let rx of Hx.children) {
              if (rx.length >= Ox) {
                let Hx = xx(rx, Ox);
                if (Hx) return Hx
              }
              if ((Ox -= rx.length) < 0) break
            } else if (Hx.isText() && Ox < Hx.length) {
              let xx = (0, rx.O)(Hx.text, Ox);
              if (xx == Ox) return null;
              let Kx = rH(Hx.dom, Ox, xx).getClientRects();
              for (let Hx = 0; Hx < Kx.length; Hx++) {
                let xx = Kx[Hx];
                if (Hx == Kx.length - 1 || xx.top < xx.bottom && xx.left < xx.right) return xx
              }
            } return null
        }(Hx, Ox)
      }
      measureVisibleLineHeights(xx) {
        let Hx = [],
          {
            from: Ox,
            to: rx
          } = xx,
          Kx = this.view.contentDOM.clientWidth,
          hx = Kx > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1,
          cx = -1,
          Jx = this.view.textDirection == SH.LTR,
          tx = 0,
          Sx = (xx, Dx, ox) => {
            for (let ix = 0; ix < xx.children.length && !(Dx > rx); ix++) {
              let rx = xx.children[ix],
                Xx = Dx + rx.length,
                Ix = rx.dom.getBoundingClientRect(),
                {
                  height: jx
                } = Ix;
              if (ox && !ix && (tx += Ix.top - ox.top), rx instanceof NO) Xx > Ox && Sx(rx, Dx, Ix);
              else if (Dx >= Ox && (tx > 0 && Hx.push(-tx), Hx.push(jx + tx), tx = 0, hx)) {
                let xx = rx.dom.lastChild,
                  Hx = xx ? qx(xx) : [];
                if (Hx.length) {
                  let xx = Hx[Hx.length - 1],
                    Ox = Jx ? xx.right - Ix.left : Ix.right - xx.left;
                  Ox > cx && (cx = Ox, this.minWidth = Kx, this.minWidthFrom = Dx, this.minWidthTo = Xx)
                }
              }
              ox && ix == xx.children.length - 1 && (tx += ox.bottom - Ix.bottom), Dx = Xx + rx.breakAfter
            }
          };
        return Sx(this.tile, 0, null), Hx
      }
      textDirectionAt(xx) {
        let {
          tile: Hx
        } = this.tile.resolveBlock(xx, 1);
        return "rtl" == getComputedStyle(Hx.dom).direction ? SH.RTL : SH.LTR
      }
      measureTextSize() {
        let xx = this.tile.blockTiles((xx => {
          if (xx.isLine() && xx.children.length && xx.length <= 20) {
            let Hx, Ox = 0;
            for (let rx of xx.children) {
              if (!rx.isText() || /[^ -~]/.test(rx.text)) return;
              let xx = qx(rx.dom);
              if (1 != xx.length) return;
              Ox += xx[0].width, Hx = xx[0].height
            }
            if (Ox) return {
              lineHeight: xx.dom.getBoundingClientRect().height,
              charWidth: Ox / xx.length,
              textHeight: Hx
            }
          }
        }));
        if (xx) return xx;
        let Hx, Ox, rx, Kx = document.createElement("div");
        return Kx.className = "cm-line", Kx.style.width = "99999px", Kx.style.position = "absolute", Kx.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore((() => {
          this.tile.dom.appendChild(Kx);
          let xx = qx(Kx.firstChild)[0];
          Hx = Kx.getBoundingClientRect().height, Ox = xx && xx.width ? xx.width / 27 : 7, rx = xx && xx.height ? xx.height : Hx, Kx.remove()
        })), {
          lineHeight: Hx,
          charWidth: Ox,
          textHeight: rx
        }
      }
      computeBlockGapDeco() {
        let xx = [],
          Hx = this.view.viewState;
        for (let Ox = 0, rx = 0;; rx++) {
          let Kx = rx == Hx.viewports.length ? null : Hx.viewports[rx],
            hx = Kx ? Kx.from - 1 : this.view.state.doc.length;
          if (hx > Ox) {
            let rx = (Hx.lineBlockAt(hx).bottom - Hx.lineBlockAt(Ox).top) / this.view.scaleY;
            xx.push(Qx.replace({
              widget: new UO(rx),
              block: !0,
              inclusive: !0,
              isBlockGap: !0
            }).range(Ox, hx))
          }
          if (!Kx) break;
          Ox = Kx.to + 1
        }
        return Qx.set(xx)
      }
      updateDeco() {
        let xx = 1,
          Hx = this.view.state.facet(xO).map((Hx => (this.dynamicDecorationMap[xx++] = "function" == typeof Hx) ? Hx(this.view) : Hx)),
          Ox = !1,
          Kx = this.view.state.facet(OO).map(((xx, Hx) => {
            let rx = "function" == typeof xx;
            return rx && (Ox = !0), rx ? xx(this.view) : xx
          }));
        for (Kx.length && (this.dynamicDecorationMap[xx++] = Ox, Hx.push(rx.t.join(Kx))), this.tO = [this.editContextFormatting, ...Hx, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; xx < this.tO.length;) this.dynamicDecorationMap[xx++] = !1;
        this.blockWrappers = this.view.state.facet(HO).map((xx => "function" == typeof xx ? xx(this.view) : xx))
      }
      scrollIntoView(xx) {
        var Hx;
        if (xx.isSnapshot) {
          let Hx = this.view.viewState.lineBlockAt(xx.range.head);
          return this.view.scrollDOM.scrollTop = Hx.top - xx.yMargin, void(this.view.scrollDOM.scrollLeft = xx.xMargin)
        }
        for (let Dx of this.view.state.facet(UH)) try {
          if (Dx(this.view, xx.range, xx)) return !0
        } catch (Sx) {
          wH(this.view.state, Sx, "scroll handler")
        }
        let Ox, {
            range: rx
          } = xx,
          Kx = this.coordsAt(rx.head, null !== (Hx = rx.assoc) && void 0 !== Hx ? Hx : rx.empty ? 0 : rx.head > rx.anchor ? -1 : 1);
        if (!Kx) return;
        !rx.empty && (Ox = this.coordsAt(rx.anchor, rx.anchor > rx.head ? -1 : 1)) && (Kx = {
          left: Math.min(Kx.left, Ox.left),
          top: Math.min(Kx.top, Ox.top),
          right: Math.max(Kx.right, Ox.right),
          bottom: Math.max(Kx.bottom, Ox.bottom)
        });
        let hx = JO(this.view),
          cx = {
            left: Kx.left - hx.left,
            top: Kx.top - hx.top,
            right: Kx.right + hx.right,
            bottom: Kx.bottom + hx.bottom
          },
          {
            offsetWidth: Jx,
            offsetHeight: tx
          } = this.view.scrollDOM;
        if (function(xx, Hx, Ox, rx, Kx, hx, cx, Jx) {
            let tx = xx.ownerDocument,
              Sx = tx.defaultView || window;
            for (let Dx = xx, ox = !1; Dx && !ox;)
              if (1 == Dx.nodeType) {
                let xx, ix = Dx == tx.body,
                  Xx = 1,
                  Ix = 1;
                if (ix) xx = Cx(Sx);
                else {
                  if (/^(fixed|sticky)$/.test(getComputedStyle(Dx).position) && (ox = !0), Dx.scrollHeight <= Dx.clientHeight && Dx.scrollWidth <= Dx.clientWidth) {
                    Dx = Dx.assignedSlot || Dx.parentNode;
                    continue
                  }
                  let Hx = Dx.getBoundingClientRect();
                  ({
                    scaleX: Xx,
                    scaleY: Ix
                  } = kx(Dx, Hx)), xx = {
                    left: Hx.left,
                    right: Hx.left + Dx.clientWidth * Xx,
                    top: Hx.top,
                    bottom: Hx.top + Dx.clientHeight * Ix
                  }
                }
                let jx = 0,
                  Nx = 0;
                if ("nearest" == Kx) Hx.top < xx.top + cx ? (Nx = Hx.top - (xx.top + cx), Ox > 0 && Hx.bottom > xx.bottom + Nx && (Nx = Hx.bottom - xx.bottom + cx)) : Hx.bottom > xx.bottom - cx && (Nx = Hx.bottom - xx.bottom + cx, Ox < 0 && Hx.top - Nx < xx.top && (Nx = Hx.top - (xx.top + cx)));
                else {
                  let rx = Hx.bottom - Hx.top,
                    hx = xx.bottom - xx.top;
                  Nx = ("center" == Kx && rx <= hx ? Hx.top + rx / 2 - hx / 2 : "start" == Kx || "center" == Kx && Ox < 0 ? Hx.top - cx : Hx.bottom - hx + cx) - xx.top
                }
                if ("nearest" == rx ? Hx.left < xx.left + hx ? (jx = Hx.left - (xx.left + hx), Ox > 0 && Hx.right > xx.right + jx && (jx = Hx.right - xx.right + hx)) : Hx.right > xx.right - hx && (jx = Hx.right - xx.right + hx, Ox < 0 && Hx.left < xx.left + jx && (jx = Hx.left - (xx.left + hx))) : jx = ("center" == rx ? Hx.left + (Hx.right - Hx.left) / 2 - (xx.right - xx.left) / 2 : "start" == rx == Jx ? Hx.left - hx : Hx.right - (xx.right - xx.left) + hx) - xx.left, jx || Nx)
                  if (ix) Sx.scrollBy(jx, Nx);
                  else {
                    let xx = 0,
                      Ox = 0;
                    if (Nx) {
                      let xx = Dx.scrollTop;
                      Dx.scrollTop += Nx / Ix, Ox = (Dx.scrollTop - xx) * Ix
                    }
                    if (jx) {
                      let Hx = Dx.scrollLeft;
                      Dx.scrollLeft += jx / Xx, xx = (Dx.scrollLeft - Hx) * Xx
                    }
                    Hx = {
                      left: Hx.left - xx,
                      top: Hx.top - Ox,
                      right: Hx.right - xx,
                      bottom: Hx.bottom - Ox
                    }, xx && Math.abs(xx - jx) < 1 && (rx = "nearest"), Ox && Math.abs(Ox - Nx) < 1 && (Kx = "nearest")
                  } if (ix) break;
                (Hx.top < xx.top || Hx.bottom > xx.bottom || Hx.left < xx.left || Hx.right > xx.right) && (Hx = {
                  left: Math.max(Hx.left, xx.left),
                  right: Math.min(Hx.right, xx.right),
                  top: Math.max(Hx.top, xx.top),
                  bottom: Math.min(Hx.bottom, xx.bottom)
                }), Dx = Dx.assignedSlot || Dx.parentNode
              } else {
                if (11 != Dx.nodeType) break;
                Dx = Dx.host
              }
          }(this.view.scrollDOM, cx, rx.head < rx.anchor ? -1 : 1, xx.x, xx.y, Math.max(Math.min(xx.xMargin, Jx), -Jx), Math.max(Math.min(xx.yMargin, tx), -tx), this.view.textDirection == SH.LTR), window.visualViewport && window.innerHeight - window.visualViewport.height > 1 && (Kx.top > window.pageYOffset + window.visualViewport.offsetTop + window.visualViewport.height || Kx.bottom < window.pageYOffset + window.visualViewport.offsetTop)) {
          let xx = this.view.docView.lineAt(rx.head, 1);
          xx && xx.dom.scrollIntoView({
            block: "nearest"
          })
        }
      }
      lineHasWidget(xx) {
        let Hx = xx => xx.isWidget() || xx.children.some(Hx);
        return Hx(this.tile.resolveBlock(xx, 1).tile)
      }
      destroy() {
        eO(this.tile)
      }
    }

    function eO(xx, Hx) {
      let Ox = null === Hx || void 0 === Hx ? void 0 : Hx.get(xx);
      if (1 != Ox) {
        null == Ox && xx.destroy();
        for (let Ox of xx.children) eO(Ox, Hx)
      }
    }

    function pO(xx, Hx) {
      let Ox = xx.observer.selectionRange;
      if (!Ox.focusNode) return null;
      let rx = cH(Ox.focusNode, Ox.focusOffset),
        Kx = JH(Ox.focusNode, Ox.focusOffset),
        hx = rx || Kx;
      if (Kx && rx && Kx.node != rx.node) {
        let Hx = iO.get(Kx.node);
        if (!Hx || Hx.isText() && Hx.text != Kx.node.nodeValue) hx = Kx;
        else if (xx.docView.lastCompositionAfterCursor) {
          let xx = iO.get(rx.node);
          !xx || xx.isText() && xx.text != rx.node.nodeValue || (hx = Kx)
        }
      }
      if (xx.docView.lastCompositionAfterCursor = hx != rx, !hx) return null;
      let cx = Hx - hx.offset;
      return {
        from: cx,
        to: cx + hx.node.nodeValue.length,
        node: hx.node
      }
    }
    let EO = class {
      constructor() {
        this.changes = []
      }
      compareRange(xx, Hx) {
        ex(xx, Hx, this.changes)
      }
      comparePoint(xx, Hx) {
        ex(xx, Hx, this.changes)
      }
      boundChange(xx) {
        ex(xx, xx, this.changes)
      }
    };
    class RO {
      constructor() {
        this.changes = []
      }
      compareRange(xx, Hx) {
        ex(xx, Hx, this.changes)
      }
      comparePoint() {}
      boundChange(xx) {
        ex(xx, xx, this.changes)
      }
    }
    class UO extends bx {
      constructor(xx) {
        super(), this.height = xx
      }
      toDOM() {
        let xx = document.createElement("div");
        return xx.className = "cm-gap", this.updateDOM(xx), xx
      }
      eq(xx) {
        return xx.height == this.height
      }
      updateDOM(xx) {
        return xx.style.height = this.height + "px", !0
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

    function qO(xx, Hx, Ox) {
      let rx = xx.lineBlockAt(Hx);
      if (Array.isArray(rx.type)) {
        let xx;
        for (let Kx of rx.type) {
          if (Kx.from > Hx) break;
          if (!(Kx.to < Hx)) {
            if (Kx.from < Hx && Kx.to > Hx) return Kx;
            xx && (Kx.type != Mx.Text || xx.type == Kx.type && !(Ox < 0 ? Kx.from < Hx : Kx.to > Hx)) || (xx = Kx)
          }
        }
        return xx || rx
      }
      return rx
    }

    function LO(xx, Hx, Ox, rx) {
      let Kx = xx.state.doc.lineAt(Hx.head),
        hx = xx.bidiSpans(Kx),
        cx = xx.textDirectionAt(Kx.from);
      for (let Jx = Hx, tx = null;;) {
        let Hx = dH(Kx, hx, cx, Jx, Ox),
          Sx = uH;
        if (!Hx) {
          if (Kx.number == (Ox ? xx.state.doc.lines : 1)) return Jx;
          Sx = "\n", Kx = xx.state.doc.line(Kx.number + (Ox ? 1 : -1)), hx = xx.bidiSpans(Kx), Hx = xx.visualLineSide(Kx, !Ox)
        }
        if (tx) {
          if (!tx(Sx)) return Jx
        } else {
          if (!rx) return Hx;
          tx = rx(Sx)
        }
        Jx = Hx
      }
    }

    function VO(xx, Hx, Ox) {
      for (;;) {
        let rx = 0;
        for (let Kx of xx) Kx.between(Hx - 1, Hx + 1, ((xx, Kx, hx) => {
          if (Hx > xx && Hx < Kx) {
            let hx = rx || Ox || (Hx - xx < Kx - Hx ? -1 : 1);
            Hx = hx < 0 ? xx : Kx, rx = hx
          }
        }));
        if (!rx) return Hx
      }
    }

    function wO(xx, Hx) {
      let Ox = null;
      for (let Kx = 0; Kx < Hx.bN.length; Kx++) {
        let hx = Hx.bN[Kx],
          cx = null;
        if (hx.empty) {
          let Hx = VO(xx, hx.from, 0);
          Hx != hx.from && (cx = rx.h.cursor(Hx, -1))
        } else {
          let Hx = VO(xx, hx.from, -1),
            Ox = VO(xx, hx.to, 1);
          Hx == hx.from && Ox == hx.to || (cx = rx.h.range(hx.from == hx.anchor ? Hx : Ox, hx.from == hx.head ? Hx : Ox))
        }
        cx && (Ox || (Ox = Hx.bN.slice()), Ox[Kx] = cx)
      }
      return Ox ? rx.h.create(Ox, Hx.mainIndex) : Hx
    }

    function BO(xx, Hx, Ox) {
      let Kx = VO(xx.state.facet(rO).map((Hx => Hx(xx))), Ox.from, Hx.head > Ox.from ? -1 : 1);
      return Kx == Ox.from ? Ox : rx.h.cursor(Kx, Kx < Ox.from ? 1 : -1)
    }
    class ZO {
      constructor(xx, Hx) {
        this.pos = xx, this.assoc = Hx
      }
    }

    function gO(xx, Hx, Ox, Kx) {
      let hx, cx = xx.contentDOM.getBoundingClientRect(),
        Jx = cx.top + xx.viewState.paddingTop,
        {
          x: tx,
          y: Sx
        } = Hx,
        Dx = Sx - Jx;
      for (;;) {
        if (Dx < 0) return new ZO(0, 1);
        if (Dx > xx.viewState.docHeight) return new ZO(xx.state.doc.length, -1);
        if (hx = xx.elementAtHeight(Dx), null == Kx) break;
        if (hx.type == Mx.Text) {
          if (Kx < 0 ? hx.to < xx.viewport.from : hx.from > xx.viewport.to) break;
          let Hx = xx.docView.coordsAt(Kx < 0 ? hx.from : hx.to, Kx > 0 ? -1 : 1);
          if (Hx && (Kx < 0 ? Hx.top <= Dx + Jx : Hx.bottom >= Dx + Jx)) break
        }
        let Hx = xx.viewState.heightOracle.textHeight / 2;
        Dx = Kx > 0 ? hx.bottom + Hx : hx.top - Hx
      }
      if (xx.viewport.from >= hx.to || xx.viewport.to <= hx.from) {
        if (Ox) return null;
        if (hx.type == Mx.Text) {
          let Hx = function(xx, Hx, Ox, Kx, hx) {
            let cx = Math.round((Kx - Hx.left) * xx.defaultCharacterWidth);
            if (xx.lineWrapping && Ox.height > 1.5 * xx.defaultLineHeight) {
              let Hx = xx.viewState.heightOracle.textHeight;
              cx += Math.floor((hx - Ox.top - .5 * (xx.defaultLineHeight - Hx)) / Hx) * xx.viewState.heightOracle.lineLength
            }
            let Jx = xx.state.sliceDoc(Ox.from, Ox.to);
            return Ox.from + (0, rx.P)(Jx, cx, xx.state.tabSize)
          }(xx, cx, hx, tx, Sx);
          return new ZO(Hx, Hx == hx.from ? 1 : -1)
        }
      }
      if (hx.type != Mx.Text) return Dx < (hx.top + hx.bottom) / 2 ? new ZO(hx.from, 1) : new ZO(hx.to, -1);
      let ox = xx.docView.lineAt(hx.from, 2);
      return ox && ox.length == hx.length || (ox = xx.docView.lineAt(hx.from, -2)), new CO(xx, tx, Sx, xx.textDirectionAt(hx.from)).scanTile(ox, hx.from)
    }
    class CO {
      constructor(xx, Hx, Ox, rx) {
        this.view = xx, this.x = Hx, this.y = Ox, this.baseDir = rx, this.line = null, this.spans = null
      }
      bidiSpansAt(xx) {
        return (!this.line || this.line.from > xx || this.line.to < xx) && (this.line = this.view.state.doc.lineAt(xx), this.spans = this.view.bidiSpans(this.line)), this
      }
      baseDirAt(xx, Hx) {
        let {
          line: Ox,
          spans: rx
        } = this.bidiSpansAt(xx);
        return rx[TH.find(rx, xx - Ox.from, -1, Hx)].level == this.baseDir
      }
      dirAt(xx, Hx) {
        let {
          line: Ox,
          spans: rx
        } = this.bidiSpansAt(xx);
        return rx[TH.find(rx, xx - Ox.from, -1, Hx)].dir
      }
      bidiIn(xx, Hx) {
        let {
          spans: Ox,
          line: rx
        } = this.bidiSpansAt(xx);
        return Ox.length > 1 || Ox.length && (Ox[0].level != this.baseDir || Ox[0].to + rx.from < Hx)
      }
      scan(xx, Hx) {
        let Ox, rx, Kx, hx = 0,
          cx = xx.length - 1,
          Jx = new Set,
          tx = this.bidiIn(xx[0], xx[cx]),
          Sx = -1,
          Dx = 1e9;
        xx: for (; hx < cx;) {
          let ox = cx - hx,
            ix = hx + cx >> 1;
          Hx: if (Jx.has(ix)) {
            let xx = hx + Math.floor(Math.random() * ox);
            for (let Hx = 0; Hx < ox; Hx++) {
              if (!Jx.has(xx)) {
                ix = xx;
                break Hx
              }
              xx++, xx == cx && (xx = hx)
            }
            break xx
          } Jx.add(ix);
          let Xx = Hx(ix);
          if (Xx)
            for (let Hx = 0; Hx < Xx.length; Hx++) {
              let Jx = Xx[Hx],
                ox = 0;
              if (!(0 == Jx.width && Xx.length > 1)) {
                if (Jx.bottom < this.y)(!Ox || Ox.bottom < Jx.bottom) && (Ox = Jx), ox = 1;
                else if (Jx.top > this.y)(!rx || rx.top > Jx.top) && (rx = Jx), ox = -1;
                else {
                  let xx = Jx.left > this.x ? this.x - Jx.left : Jx.right < this.x ? this.x - Jx.right : 0,
                    Hx = Math.abs(xx);
                  Hx < Dx && (Sx = ix, Dx = Hx, Kx = Jx), xx && (ox = xx < 0 == (this.baseDir == SH.LTR) ? -1 : 1)
                } - 1 != ox || tx && !this.baseDirAt(xx[ix], 1) ? 1 != ox || tx && !this.baseDirAt(xx[ix + 1], -1) || (hx = ix + 1) : cx = ix
              }
            }
        }
        if (!Kx) {
          let Kx = Ox && (!rx || this.y - Ox.bottom < rx.top - this.y) ? Ox : rx;
          return this.y = (Kx.top + Kx.bottom) / 2, this.scan(xx, Hx)
        }
        if (Dx) {
          if (Ox && Ox.bottom > Kx.top) return this.y = Ox.bottom - 1, this.scan(xx, Hx);
          if (rx && rx.top < Kx.bottom) return this.y = rx.top + 1, this.scan(xx, Hx)
        }
        let ox = (tx ? this.dirAt(xx[Sx], 1) : this.baseDir) == SH.LTR;
        return {
          i: Sx,
          after: this.x > (Kx.left + Kx.right) / 2 == ox
        }
      }
      scanText(xx, Hx) {
        let Ox = [];
        for (let hx = 0; hx < xx.length; hx = (0, rx.O)(xx.text, hx)) Ox.push(Hx + hx);
        Ox.push(Hx + xx.length);
        let Kx = this.scan(Ox, (rx => {
          let Kx = Ox[rx] - Hx,
            hx = Ox[rx + 1] - Hx;
          return rH(xx.dom, Kx, hx).getClientRects()
        }));
        return Kx.after ? new ZO(Ox[Kx.i + 1], -1) : new ZO(Ox[Kx.i], 1)
      }
      scanTile(xx, Hx) {
        if (!xx.length) return new ZO(Hx, 1);
        if (1 == xx.children.length) {
          let Ox = xx.children[0];
          if (Ox.isText()) return this.scanText(Ox, Hx);
          if (Ox.isComposite()) return this.scanTile(Ox, Hx)
        }
        let Ox = [Hx];
        for (let cx = 0, Jx = Hx; cx < xx.children.length; cx++) Ox.push(Jx += xx.children[cx].length);
        let rx = this.scan(Ox, (Hx => {
            let Ox = xx.children[Hx];
            return 48 & Ox.flags ? null : (1 == Ox.dom.nodeType ? Ox.dom : rH(Ox.dom, 0, Ox.length)).getClientRects()
          })),
          Kx = xx.children[rx.i],
          hx = Ox[rx.i];
        return Kx.isText() ? this.scanText(Kx, hx) : Kx.isComposite() ? this.scanTile(Kx, hx) : rx.after ? new ZO(Ox[rx.i + 1], -1) : new ZO(hx, 1)
      }
    }
    const kO = "\uffff";
    class yO {
      constructor(xx, Hx) {
        this.points = xx, this.view = Hx, this.text = "", this.lineSeparator = Hx.state.facet(rx.k.lineSeparator)
      }
      append(xx) {
        this.text += xx
      }
      lineBreak() {
        this.text += kO
      }
      readRange(xx, Hx) {
        if (!xx) return this;
        let Ox = xx.parentNode;
        for (let rx = xx;;) {
          this.findPointBefore(Ox, rx);
          let xx = this.text.length;
          this.readNode(rx);
          let Kx = iO.get(rx),
            hx = rx.nextSibling;
          if (hx == Hx) {
            (null === Kx || void 0 === Kx ? void 0 : Kx.breakAfter) && !hx && Ox != this.view.contentDOM && this.lineBreak();
            break
          }
          let cx = iO.get(hx);
          (Kx && cx ? Kx.breakAfter : (Kx ? Kx.breakAfter : wx(rx)) || wx(hx) && ("BR" != rx.nodeName || (null === Kx || void 0 === Kx ? void 0 : Kx.isWidget())) && this.text.length > xx) && !xr(hx, Hx) && this.lineBreak(), rx = hx
        }
        return this.findPointBefore(Ox, Hx), this
      }
      readTextNode(xx) {
        let Hx = xx.nodeValue;
        for (let Ox of this.points) Ox.node == xx && (Ox.pos = this.text.length + Math.min(Ox.offset, Hx.length));
        for (let Ox = 0, rx = this.lineSeparator ? null : /\r\n?|\n/g;;) {
          let Kx, hx = -1,
            cx = 1;
          if (this.lineSeparator ? (hx = Hx.indexOf(this.lineSeparator, Ox), cx = this.lineSeparator.length) : (Kx = rx.exec(Hx)) && (hx = Kx.index, cx = Kx[0].length), this.append(Hx.slice(Ox, hx < 0 ? Hx.length : hx)), hx < 0) break;
          if (this.lineBreak(), cx > 1)
            for (let Hx of this.points) Hx.node == xx && Hx.pos > this.text.length && (Hx.pos -= cx - 1);
          Ox = hx + cx
        }
      }
      readNode(xx) {
        let Hx = iO.get(xx),
          Ox = Hx && Hx.overrideDOMText;
        if (null != Ox) {
          this.findPointInside(xx, Ox.length);
          for (let xx = Ox.iter(); !xx.next().done;) xx.lineBreak ? this.lineBreak() : this.append(xx.value)
        } else 3 == xx.nodeType ? this.readTextNode(xx) : "BR" == xx.nodeName ? xx.nextSibling && this.lineBreak() : 1 == xx.nodeType && this.readRange(xx.firstChild, null)
      }
      findPointBefore(xx, Hx) {
        for (let Ox of this.points) Ox.node == xx && xx.childNodes[Ox.offset] == Hx && (Ox.pos = this.text.length)
      }
      findPointInside(xx, Hx) {
        for (let Ox of this.points)(3 == xx.nodeType ? Ox.node == xx : xx.contains(Ox.node)) && (Ox.pos = this.text.length + (vO(xx, Ox.node, Ox.offset) ? Hx : 0))
      }
    }

    function vO(xx, Hx, Ox) {
      for (;;) {
        if (!Hx || Ox < Zx(Hx)) return !1;
        if (Hx == xx) return !0;
        Ox = Vx(Hx) + 1, Hx = Hx.parentNode
      }
    }

    function xr(xx, Hx) {
      let Ox;
      for (; xx != Hx && xx; xx = xx.nextSibling) {
        let Hx = iO.get(xx);
        if (!(null === Hx || void 0 === Hx ? void 0 : Hx.isWidget())) return !1;
        Hx && (Ox || (Ox = [])).push(Hx)
      }
      if (Ox)
        for (let rx of Ox) {
          let xx = rx.overrideDOMText;
          if (null === xx || void 0 === xx ? void 0 : xx.length) return !1
        }
      return !0
    }
    class Hr {
      constructor(xx, Hx) {
        this.node = xx, this.offset = Hx, this.pos = -1
      }
    }
    class Or {
      constructor(xx, Hx, Ox, Kx) {
        this.typeOver = Kx, this.bounds = null, this.text = "", this.domChanged = Hx > -1;
        let {
          impreciseHead: hx,
          impreciseAnchor: cx
        } = xx.docView, Jx = xx.state.selection;
        if (xx.state.readOnly && Hx > -1) this.newSel = null;
        else if (Hx > -1 && (this.bounds = rr(xx.docView.tile, Hx, Ox, 0))) {
          let Hx = hx || cx ? [] : function(xx) {
              let Hx = [];
              if (xx.root.activeElement != xx.contentDOM) return Hx;
              let {
                anchorNode: Ox,
                anchorOffset: rx,
                focusNode: Kx,
                focusOffset: hx
              } = xx.observer.selectionRange;
              Ox && (Hx.push(new Hr(Ox, rx)), Kx == Ox && hx == rx || Hx.push(new Hr(Kx, hx)));
              return Hx
            }(xx),
            Ox = new yO(Hx, xx);
          Ox.readRange(this.bounds.startDOM, this.bounds.endDOM), this.text = Ox.text, this.newSel = function(xx, Hx) {
            if (0 == xx.length) return null;
            let Ox = xx[0].pos,
              Kx = 2 == xx.length ? xx[1].pos : Ox;
            return Ox > -1 && Kx > -1 ? rx.h.single(Ox + Hx, Kx + Hx) : null
          }(Hx, this.bounds.from)
        } else {
          let Hx = xx.observer.selectionRange,
            Ox = hx && hx.node == Hx.focusNode && hx.offset == Hx.focusOffset || !Rx(xx.contentDOM, Hx.focusNode) ? Jx.main.head : xx.docView.posFromDOM(Hx.focusNode, Hx.focusOffset),
            Kx = cx && cx.node == Hx.anchorNode && cx.offset == Hx.anchorOffset || !Rx(xx.contentDOM, Hx.anchorNode) ? Jx.main.anchor : xx.docView.posFromDOM(Hx.anchorNode, Hx.anchorOffset),
            tx = xx.viewport;
          if ((Wx.ios || Wx.chrome) && Jx.main.empty && Ox != Kx && (tx.from > 0 || tx.to < xx.state.doc.length)) {
            let Hx = Math.min(Ox, Kx),
              rx = Math.max(Ox, Kx),
              hx = tx.from - Hx,
              cx = tx.to - rx;
            0 != hx && 1 != hx && 0 != Hx || 0 != cx && -1 != cx && rx != xx.state.doc.length || (Ox = 0, Kx = xx.state.doc.length)
          }
          if (xx.inputState.composing > -1 && Jx.bN.length > 1) this.newSel = Jx.replaceRange(rx.h.range(Kx, Ox));
          else if (xx.lineWrapping && Kx == Ox && (!Jx.main.empty || Jx.main.head != Ox) && xx.inputState.lastTouchTime > Date.now() - 100) {
            let Hx = xx.coordsAtPos(Ox, -1),
              Kx = 0;
            Hx && (Kx = xx.inputState.lastTouchY <= Hx.bottom ? -1 : 1), this.newSel = rx.h.create([rx.h.cursor(Ox, Kx)])
          } else this.newSel = rx.h.single(Kx, Ox)
        }
      }
    }

    function rr(xx, Hx, Ox, rx) {
      if (xx.isComposite()) {
        let Kx = -1,
          hx = -1,
          cx = -1,
          Jx = -1;
        for (let tx = 0, Sx = rx, Dx = rx; tx < xx.children.length; tx++) {
          let rx = xx.children[tx],
            ox = Sx + rx.length;
          if (Sx < Hx && ox > Ox) return rr(rx, Hx, Ox, Sx);
          if (ox >= Hx && -1 == Kx && (Kx = tx, hx = Sx), Sx > Ox && rx.dom.parentNode == xx.dom) {
            cx = tx, Jx = Dx;
            break
          }
          Dx = ox, Sx = ox + rx.breakAfter
        }
        return {
          from: hx,
          to: Jx < 0 ? rx + xx.length : Jx,
          startDOM: (Kx ? xx.children[Kx - 1].dom.nextSibling : null) || xx.dom.firstChild,
          endDOM: cx < xx.children.length && cx >= 0 ? xx.children[cx].dom : null
        }
      }
      return xx.isText() ? {
        from: rx,
        to: rx + xx.length,
        startDOM: xx.dom,
        endDOM: xx.dom.nextSibling
      } : null
    }

    function Kr(xx, Hx) {
      let Ox, {
          newSel: Kx
        } = Hx,
        {
          state: hx
        } = xx,
        cx = hx.selection.main,
        Jx = xx.inputState.lastKeyTime > Date.now() - 100 ? xx.inputState.lastKeyCode : -1;
      if (Hx.bounds) {
        let {
          from: xx,
          to: Kx
        } = Hx.bounds, tx = cx.from, Sx = null;
        (8 === Jx || Wx.android && Hx.text.length < Kx - xx) && (tx = cx.to, Sx = "end");
        let Dx, ox, ix = hx.doc.sliceString(xx, Kx, kO);
        !cx.empty && cx.from >= xx && cx.to <= Kx && (Hx.typeOver || ix != Hx.text) && ix.slice(0, cx.from - xx) == Hx.text.slice(0, cx.from - xx) && ix.slice(cx.to - xx) == Hx.text.slice(Dx = Hx.text.length - (ix.length - (cx.to - xx))) ? Ox = {
          from: cx.from,
          to: cx.to,
          insert: rx.A.of(Hx.text.slice(cx.from - xx, Dx).split(kO))
        } : (ox = cr(ix, Hx.text, tx - xx, Sx)) && (Wx.chrome && 13 == Jx && ox.toB == ox.from + 2 && Hx.text.slice(ox.from, ox.toB) == kO + kO && ox.toB--, Ox = {
          from: xx + ox.from,
          to: xx + ox.toA,
          insert: rx.A.of(Hx.text.slice(ox.from, ox.toB).split(kO))
        })
      } else Kx && (!xx.hasFocus && hx.facet(BH) || Jr(Kx, cx)) && (Kx = null);
      if (!Ox && !Kx) return !1;
      if ((Wx.mac || Wx.android) && Ox && Ox.from == Ox.to && Ox.from == cx.head - 1 && /^\. ?$/.test(Ox.insert.toString()) && "off" == xx.contentDOM.getAttribute("autocorrect") ? (Kx && 2 == Ox.insert.length && (Kx = rx.h.single(Kx.main.anchor - 1, Kx.main.head - 1)), Ox = {
          from: Ox.from,
          to: Ox.to,
          insert: rx.A.of([Ox.insert.toString().replace(".", " ")])
        }) : hx.doc.lineAt(cx.from).to < cx.to && xx.docView.lineHasWidget(cx.to) && xx.inputState.insertingTextAt > Date.now() - 50 ? Ox = {
          from: cx.from,
          to: cx.to,
          insert: hx.toText(xx.inputState.insertingText)
        } : Wx.chrome && Ox && Ox.from == Ox.to && Ox.from == cx.head && "\n " == Ox.insert.toString() && xx.lineWrapping && (Kx && (Kx = rx.h.single(Kx.main.anchor - 1, Kx.main.head - 1)), Ox = {
          from: cx.from,
          to: cx.to,
          insert: rx.A.of([" "])
        }), Ox) return hr(xx, Ox, Kx, Jx);
      if (Kx && !Jr(Kx, cx)) {
        let Hx = !1,
          Ox = "select";
        return xx.inputState.lastSelectionTime > Date.now() - 50 && ("select" == xx.inputState.lastSelectionOrigin && (Hx = !0), Ox = xx.inputState.lastSelectionOrigin, "select.pointer" == Ox && (Kx = wO(hx.facet(rO).map((Hx => Hx(xx))), Kx))), xx.dispatch({
          selection: Kx,
          scrollIntoView: Hx,
          userEvent: Ox
        }), !0
      }
      return !1
    }

    function hr(xx, Hx, Ox) {
      let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1;
      if (Wx.ios && xx.inputState.flushIOSKey(Hx)) return !0;
      let hx = xx.state.selection.main;
      if (Wx.android && (Hx.to == hx.to && (Hx.from == hx.from || Hx.from == hx.from - 1 && " " == xx.state.sliceDoc(Hx.from, hx.from)) && 1 == Hx.insert.length && 2 == Hx.insert.lines && KH(xx.contentDOM, "Enter", 13) || (Hx.from == hx.from - 1 && Hx.to == hx.to && 0 == Hx.insert.length || 8 == Kx && Hx.insert.length < Hx.to - Hx.from && Hx.to > hx.head) && KH(xx.contentDOM, "Backspace", 8) || Hx.from == hx.from && Hx.to == hx.to + 1 && 0 == Hx.insert.length && KH(xx.contentDOM, "Delete", 46))) return !0;
      let cx, Jx = Hx.insert.toString();
      xx.inputState.composing >= 0 && xx.inputState.composing++;
      let tx = () => cx || (cx = function(xx, Hx, Ox) {
        let Kx, hx = xx.state,
          cx = hx.selection.main,
          Jx = -1;
        if (Hx.from == Hx.to && Hx.from < cx.from || Hx.from > cx.to) {
          let Ox = Hx.from < cx.from ? -1 : 1,
            rx = Ox < 0 ? cx.from : cx.to,
            Kx = VO(hx.facet(rO).map((Hx => Hx(xx))), rx, Ox);
          Hx.from == Kx && (Jx = Kx)
        }
        if (Jx > -1) Kx = {
          changes: Hx,
          selection: rx.h.cursor(Hx.from + Hx.insert.length, -1)
        };
        else if (Hx.from >= cx.from && Hx.to <= cx.to && Hx.to - Hx.from >= (cx.to - cx.from) / 3 && (!Ox || Ox.main.empty && Ox.main.from == Hx.from + Hx.insert.length) && xx.inputState.composing < 0) {
          let Ox = cx.from < Hx.from ? hx.sliceDoc(cx.from, Hx.from) : "",
            rx = cx.to > Hx.to ? hx.sliceDoc(Hx.to, cx.to) : "";
          Kx = hx.replaceSelection(xx.state.toText(Ox + Hx.insert.sliceString(0, void 0, xx.state.lineBreak) + rx))
        } else {
          let Jx = hx.changes(Hx),
            tx = Ox && Ox.main.to <= Jx.newLength ? Ox.main : void 0;
          if (hx.selection.bN.length > 1 && (xx.inputState.composing >= 0 || xx.inputState.compositionPendingChange) && Hx.to <= cx.to + 10 && Hx.to >= cx.to - 10) {
            let Sx, Dx = xx.state.sliceDoc(Hx.from, Hx.to),
              ox = Ox && pO(xx, Ox.main.head);
            if (ox) {
              let xx = Hx.insert.length - (Hx.to - Hx.from);
              Sx = {
                from: ox.from,
                to: ox.to - xx
              }
            } else Sx = xx.state.doc.lineAt(cx.head);
            let ix = cx.to - Hx.to;
            Kx = hx.changeByRange((Ox => {
              if (Ox.from == cx.from && Ox.to == cx.to) return {
                changes: Jx,
                range: tx || Ox.map(Jx)
              };
              let Kx = Ox.to - ix,
                ox = Kx - Dx.length;
              if (xx.state.sliceDoc(ox, Kx) != Dx || Kx >= Sx.from && ox <= Sx.to) return {
                range: Ox
              };
              let Xx = hx.changes({
                  from: ox,
                  to: Kx,
                  insert: Hx.insert
                }),
                Ix = Ox.to - cx.to;
              return {
                changes: Xx,
                range: tx ? rx.h.range(Math.max(0, tx.anchor + Ix), Math.max(0, tx.head + Ix)) : Ox.map(Xx)
              }
            }))
          } else Kx = {
            changes: Jx,
            selection: tx && hx.selection.replaceRange(tx)
          }
        }
        let tx = "input.type";
        (xx.composing || xx.inputState.compositionPendingChange && xx.inputState.compositionEndedAt > Date.now() - 50) && (xx.inputState.compositionPendingChange = !1, tx += ".compose", xx.inputState.compositionFirstChange && (tx += ".start", xx.inputState.compositionFirstChange = !1));
        return hx.update(Kx, {
          userEvent: tx,
          scrollIntoView: !0
        })
      }(xx, Hx, Ox));
      return xx.state.facet(nH).some((Ox => Ox(xx, Hx.from, Hx.to, Jx, tx))) || xx.dispatch(tx()), !0
    }

    function cr(xx, Hx, Ox, rx) {
      let Kx = Math.min(xx.length, Hx.length),
        hx = 0;
      for (; hx < Kx && xx.charCodeAt(hx) == Hx.charCodeAt(hx);) hx++;
      if (hx == Kx && xx.length == Hx.length) return null;
      let cx = xx.length,
        Jx = Hx.length;
      for (; cx > 0 && Jx > 0 && xx.charCodeAt(cx - 1) == Hx.charCodeAt(Jx - 1);) cx--, Jx--;
      if ("end" == rx) {
        Ox -= cx + Math.max(0, hx - Math.min(cx, Jx)) - hx
      }
      if (cx < hx && xx.length < Hx.length) {
        hx -= Ox <= hx && Ox >= cx ? hx - Ox : 0, Jx = hx + (Jx - cx), cx = hx
      } else if (Jx < hx) {
        hx -= Ox <= hx && Ox >= Jx ? hx - Ox : 0, cx = hx + (cx - Jx), Jx = hx
      }
      return {
        from: hx,
        toA: cx,
        toB: Jx
      }
    }

    function Jr(xx, Hx) {
      return Hx.head == xx.main.head && Hx.anchor == xx.main.anchor
    }
    class tr {
      setSelectionOrigin(xx) {
        this.lastSelectionOrigin = xx, this.lastSelectionTime = Date.now()
      }
      constructor(xx) {
        this.view = xx, this.lastKeyCode = 0, this.lastKeyTime = 0, this.lastTouchTime = 0, this.lastTouchX = 0, this.lastTouchY = 0, this.lastFocusTime = 0, this.lastScrollTop = 0, this.lastScrollLeft = 0, this.lastWheelEvent = 0, this.pendingIOSKey = void 0, this.tabFocusMode = -1, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastContextMenu = 0, this.scrollHandlers = [], this.handlers = Object.create(null), this.composing = -1, this.compositionFirstChange = null, this.compositionEndedAt = 0, this.compositionPendingKey = !1, this.compositionPendingChange = !1, this.insertingText = "", this.insertingTextAt = 0, this.mouseSelection = null, this.draggedContent = null, this.handleEvent = this.handleEvent.bind(this), this.notifiedFocused = xx.hasFocus, Wx.safari && xx.contentDOM.addEventListener("input", (() => null)), Wx.gecko && function(xx) {
          mr.has(xx) || (mr.add(xx), xx.addEventListener("copy", (() => {})), xx.addEventListener("cut", (() => {})))
        }(xx.contentDOM.ownerDocument)
      }
      handleEvent(xx) {
        (function(xx, Hx) {
          if (!Hx.bubbles) return !0;
          if (Hx.defaultPrevented) return !1;
          for (let Ox, rx = Hx.target; rx != xx.contentDOM; rx = rx.parentNode)
            if (!rx || 11 == rx.nodeType || (Ox = iO.get(rx)) && Ox.isWidget() && !Ox.isHidden && Ox.widget.ignoreEvent(Hx)) return !1;
          return !0
        })(this.view, xx) && !this.ignoreDuringComposition(xx) && ("keydown" == xx.type && this.keydown(xx) || (0 != this.view.updateState ? Promise.resolve().then((() => this.runHandlers(xx.type, xx))) : this.runHandlers(xx.type, xx)))
      }
      runHandlers(xx, Hx) {
        let Ox = this.handlers[xx];
        if (Ox) {
          for (let xx of Ox.observers) xx(this.view, Hx);
          for (let xx of Ox.handlers) {
            if (Hx.defaultPrevented) break;
            if (xx(this.view, Hx)) {
              Hx.preventDefault();
              break
            }
          }
        }
      }
      ensureHandlers(xx) {
        let Hx = Dr(xx),
          Ox = this.handlers,
          rx = this.view.contentDOM;
        for (let Kx in Hx)
          if ("scroll" != Kx) {
            let xx = !Hx[Kx].handlers.length,
              hx = Ox[Kx];
            hx && xx != !hx.handlers.length && (rx.removeEventListener(Kx, this.handleEvent), hx = null), hx || rx.addEventListener(Kx, this.handleEvent, {
              passive: xx
            })
          } for (let Kx in Ox) "scroll" == Kx || Hx[Kx] || rx.removeEventListener(Kx, this.handleEvent);
        this.handlers = Hx
      }
      keydown(xx) {
        if (this.lastKeyCode = xx.keyCode, this.lastKeyTime = Date.now(), 9 == xx.keyCode && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
        if (this.tabFocusMode > 0 && 27 != xx.keyCode && Xr.indexOf(xx.keyCode) < 0 && (this.tabFocusMode = -1), Wx.android && Wx.chrome && !xx.synthetic && (13 == xx.keyCode || 8 == xx.keyCode)) return this.view.observer.delayAndroidKey(xx.key, xx.keyCode), !0;
        let Hx;
        return !Wx.ios || xx.synthetic || xx.altKey || xx.metaKey || xx.shiftKey || !((Hx = or.find((Hx => Hx.keyCode == xx.keyCode))) && !xx.ctrlKey || ir.indexOf(xx.key) > -1 && xx.ctrlKey) ? (229 != xx.keyCode && this.view.observer.forceFlush(), !1) : (this.pendingIOSKey = Hx || xx, setTimeout((() => this.flushIOSKey()), 250), !0)
      }
      flushIOSKey(xx) {
        let Hx = this.pendingIOSKey;
        return !!Hx && (!("Enter" == Hx.key && xx && xx.from < xx.to && /^\S+$/.test(xx.insert.toString())) && (this.pendingIOSKey = void 0, KH(this.view.contentDOM, Hx.key, Hx.keyCode, Hx instanceof KeyboardEvent ? Hx : void 0)))
      }
      ignoreDuringComposition(xx) {
        return !(!/^key/.test(xx.type) || xx.synthetic) && (this.composing > 0 || !!(Wx.safari && !Wx.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100) && (this.compositionPendingKey = !1, !0))
      }
      startMouseSelection(xx) {
        this.mouseSelection && this.mouseSelection.destroy(), this.mouseSelection = xx
      }
      update(xx) {
        this.view.observer.update(xx), this.mouseSelection && this.mouseSelection.update(xx), this.draggedContent && xx.docChanged && (this.draggedContent = this.draggedContent.map(xx.changes)), xx.transactions.length && (this.lastKeyCode = this.lastSelectionTime = 0)
      }
      destroy() {
        this.mouseSelection && this.mouseSelection.destroy()
      }
    }

    function Sr(xx, Hx) {
      return (Ox, rx) => {
        try {
          return Hx.call(xx, rx, Ox)
        } catch (Kx) {
          wH(Ox.state, Kx)
        }
      }
    }

    function Dr(xx) {
      let Hx = Object.create(null);

      function Ox(xx) {
        return Hx[xx] || (Hx[xx] = {
          observers: [],
          handlers: []
        })
      }
      for (let rx of xx) {
        let xx = rx.spec,
          Hx = xx && xx.plugin.domEventHandlers,
          Kx = xx && xx.plugin.domEventObservers;
        if (Hx)
          for (let hx in Hx) {
            let xx = Hx[hx];
            xx && Ox(hx).handlers.push(Sr(rx.value, xx))
          }
        if (Kx)
          for (let hx in Kx) {
            let xx = Kx[hx];
            xx && Ox(hx).observers.push(Sr(rx.value, xx))
          }
      }
      for (let rx in Nr) Ox(rx).handlers.push(Nr[rx]);
      for (let rx in Ar) Ox(rx).observers.push(Ar[rx]);
      return Hx
    }
    const or = [{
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
      ir = "dthko",
      Xr = [16, 17, 18, 20, 91, 92, 224, 225];

    function Ir(xx) {
      return .7 * Math.max(0, xx) + 8
    }
    class jr {
      constructor(xx, Hx, Ox, Kx) {
        this.view = xx, this.startEvent = Hx, this.style = Ox, this.mustSelect = Kx, this.scrollSpeed = {
          x: 0,
          y: 0
        }, this.scrolling = -1, this.lastEvent = Hx, this.scrollParents = yx(xx.contentDOM), this.atoms = xx.state.facet(rO).map((Hx => Hx(xx)));
        let hx = xx.contentDOM.ownerDocument;
        hx.addEventListener("mousemove", this.move = this.move.bind(this)), hx.addEventListener("mouseup", this.up = this.up.bind(this)), this.extend = Hx.shiftKey, this.multiple = xx.state.facet(rx.k.allowMultipleSelections) && function(xx, Hx) {
          let Ox = xx.state.facet(bH);
          return Ox.length ? Ox[0](Hx) : Wx.mac ? Hx.metaKey : Hx.ctrlKey
        }(xx, Hx), this.dragging = !(! function(xx, Hx) {
          let {
            main: Ox
          } = xx.state.selection;
          if (Ox.empty) return !1;
          let rx = Ex(xx.root);
          if (!rx || 0 == rx.rangeCount) return !0;
          let Kx = rx.getRangeAt(0).getClientRects();
          for (let hx = 0; hx < Kx.length; hx++) {
            let xx = Kx[hx];
            if (xx.left <= Hx.clientX && xx.right >= Hx.clientX && xx.top <= Hx.clientY && xx.bottom >= Hx.clientY) return !0
          }
          return !1
        }(xx, Hx) || 1 != ur(Hx)) && null
      }
      start(xx) {
        !1 === this.dragging && this.select(xx)
      }
      move(xx) {
        if (0 == xx.buttons) return this.destroy();
        if (this.dragging || null == this.dragging && (Hx = this.startEvent, Ox = xx, Math.max(Math.abs(Hx.clientX - Ox.clientX), Math.abs(Hx.clientY - Ox.clientY)) < 10)) return;
        var Hx, Ox;
        this.select(this.lastEvent = xx);
        let rx = 0,
          Kx = 0,
          hx = 0,
          cx = 0,
          Jx = this.view.win.innerWidth,
          tx = this.view.win.innerHeight;
        this.scrollParents.x && ({
          left: hx,
          right: Jx
        } = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({
          top: cx,
          bottom: tx
        } = this.scrollParents.y.getBoundingClientRect());
        let Sx = JO(this.view);
        xx.clientX - Sx.left <= hx + 6 ? rx = -Ir(hx - xx.clientX) : xx.clientX + Sx.right >= Jx - 6 && (rx = Ir(xx.clientX - Jx)), xx.clientY - Sx.top <= cx + 6 ? Kx = -Ir(cx - xx.clientY) : xx.clientY + Sx.bottom >= tx - 6 && (Kx = Ir(xx.clientY - tx)), this.setScrollSpeed(rx, Kx)
      }
      up(xx) {
        null == this.dragging && this.select(this.lastEvent), this.dragging || xx.preventDefault(), this.destroy()
      }
      destroy() {
        this.setScrollSpeed(0, 0);
        let xx = this.view.contentDOM.ownerDocument;
        xx.removeEventListener("mousemove", this.move), xx.removeEventListener("mouseup", this.up), this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null
      }
      setScrollSpeed(xx, Hx) {
        this.scrollSpeed = {
          x: xx,
          y: Hx
        }, xx || Hx ? this.scrolling < 0 && (this.scrolling = setInterval((() => this.scroll()), 50)) : this.scrolling > -1 && (clearInterval(this.scrolling), this.scrolling = -1)
      }
      scroll() {
        let {
          x: xx,
          y: Hx
        } = this.scrollSpeed;
        xx && this.scrollParents.x && (this.scrollParents.x.scrollLeft += xx, xx = 0), Hx && this.scrollParents.y && (this.scrollParents.y.scrollTop += Hx, Hx = 0), (xx || Hx) && this.view.win.scrollBy(xx, Hx), !1 === this.dragging && this.select(this.lastEvent)
      }
      select(xx) {
        let {
          view: Hx
        } = this, Ox = wO(this.atoms, this.style.get(xx, this.extend, this.multiple));
        !this.mustSelect && Ox.eq(Hx.state.selection, !1 === this.dragging) || this.view.dispatch({
          selection: Ox,
          userEvent: "select.pointer"
        }), this.mustSelect = !1
      }
      update(xx) {
        xx.transactions.some((xx => xx.isUserEvent("input.type"))) ? this.destroy() : this.style.update(xx) && setTimeout((() => this.select(this.lastEvent)), 20)
      }
    }
    const Nr = Object.create(null),
      Ar = Object.create(null),
      fr = Wx.ie && Wx.ie_version < 15 || Wx.ios && Wx.webkit_version < 604;

    function Tr(xx, Hx, Ox) {
      for (let rx of xx.facet(Hx)) Ox = rx(Ox, xx);
      return Ox
    }

    function ar(xx, Hx) {
      Hx = Tr(xx.state, eH, Hx);
      let Ox, {
          state: Kx
        } = xx,
        hx = 1,
        cx = Kx.toText(Hx),
        Jx = cx.lines == Kx.selection.bN.length;
      if (null != Gr && Kx.selection.bN.every((xx => xx.empty)) && Gr == cx.toString()) {
        let xx = -1;
        Ox = Kx.changeByRange((Ox => {
          let tx = Kx.doc.lineAt(Ox.from);
          if (tx.from == xx) return {
            range: Ox
          };
          xx = tx.from;
          let Sx = Kx.toText((Jx ? cx.line(hx++).text : Hx) + Kx.lineBreak);
          return {
            changes: {
              from: tx.from,
              insert: Sx
            },
            range: rx.h.cursor(Ox.from + Sx.length)
          }
        }))
      } else Ox = Jx ? Kx.changeByRange((xx => {
        let Hx = cx.line(hx++);
        return {
          changes: {
            from: xx.from,
            to: xx.to,
            insert: Hx.text
          },
          range: rx.h.cursor(xx.from + Hx.length)
        }
      })) : Kx.replaceSelection(cx);
      xx.dispatch(Ox, {
        userEvent: "input.paste",
        scrollIntoView: !0
      })
    }

    function Pr(xx, Hx, Ox, Kx) {
      if (1 == Kx) return rx.h.cursor(Hx, Ox);
      if (2 == Kx) return function(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          Kx = xx.charCategorizer(Hx),
          hx = xx.doc.lineAt(Hx),
          cx = Hx - hx.from;
        if (0 == hx.length) return rx.h.cursor(Hx);
        0 == cx ? Ox = 1 : cx == hx.length && (Ox = -1);
        let Jx = cx,
          tx = cx;
        Ox < 0 ? Jx = (0, rx.O)(hx.text, cx, !1) : tx = (0, rx.O)(hx.text, cx);
        let Sx = Kx(hx.text.slice(Jx, tx));
        for (; Jx > 0;) {
          let xx = (0, rx.O)(hx.text, Jx, !1);
          if (Kx(hx.text.slice(xx, Jx)) != Sx) break;
          Jx = xx
        }
        for (; tx < hx.length;) {
          let xx = (0, rx.O)(hx.text, tx);
          if (Kx(hx.text.slice(tx, xx)) != Sx) break;
          tx = xx
        }
        return rx.h.range(Jx + hx.from, tx + hx.from)
      }(xx.state, Hx, Ox);
      {
        let Kx = xx.docView.lineAt(Hx, Ox),
          hx = xx.state.doc.lineAt(Kx ? Kx.posAtEnd : Hx),
          cx = Kx ? Kx.posAtStart : hx.from,
          Jx = Kx ? Kx.posAtEnd : hx.to;
        return Jx < xx.state.doc.length && Jx == hx.to && Jx++, rx.h.range(cx, Jx)
      }
    }
    Ar.scroll = xx => {
      xx.inputState.lastScrollTop = xx.scrollDOM.scrollTop, xx.inputState.lastScrollLeft = xx.scrollDOM.scrollLeft
    }, Ar.wheel = Ar.mousewheel = xx => {
      xx.inputState.lastWheelEvent = Date.now()
    }, Nr.keydown = (xx, Hx) => (xx.inputState.setSelectionOrigin("select"), 27 == Hx.keyCode && 0 != xx.inputState.tabFocusMode && (xx.inputState.tabFocusMode = Date.now() + 2e3), !1), Ar.touchstart = (xx, Hx) => {
      let Ox = xx.inputState,
        rx = Hx.targetTouches[0];
      Ox.lastTouchTime = Date.now(), rx && (Ox.lastTouchX = rx.clientX, Ox.lastTouchY = rx.clientY), Ox.setSelectionOrigin("select.pointer")
    }, Ar.touchmove = xx => {
      xx.inputState.setSelectionOrigin("select.pointer")
    }, Nr.mousedown = (xx, Hx) => {
      if (xx.observer.flush(), xx.inputState.lastTouchTime > Date.now() - 2e3) return !1;
      let Ox = null;
      for (let rx of xx.state.facet(QH))
        if (Ox = rx(xx, Hx), Ox) break;
      if (Ox || 0 != Hx.button || (Ox = function(xx, Hx) {
          let Ox = xx.posAndSideAtCoords({
              x: Hx.clientX,
              y: Hx.clientY
            }, !1),
            Kx = ur(Hx),
            hx = xx.state.selection;
          return {
            update(xx) {
              xx.docChanged && (Ox.pos = xx.changes.mapPos(Ox.pos), hx = hx.map(xx.changes))
            },
            get(Hx, cx, Jx) {
              let tx, Sx = xx.posAndSideAtCoords({
                  x: Hx.clientX,
                  y: Hx.clientY
                }, !1),
                Dx = Pr(xx, Sx.pos, Sx.assoc, Kx);
              if (Ox.pos != Sx.pos && !cx) {
                let Hx = Pr(xx, Ox.pos, Ox.assoc, Kx),
                  hx = Math.min(Hx.from, Dx.from),
                  cx = Math.max(Hx.to, Dx.to);
                Dx = hx < Dx.from ? rx.h.range(hx, cx, Dx.assoc) : rx.h.range(cx, hx, Dx.assoc)
              }
              return cx ? hx.replaceRange(hx.main.extend(Dx.from, Dx.to, Dx.assoc)) : Jx && 1 == Kx && hx.bN.length > 1 && (tx = function(xx, Hx) {
                for (let Ox = 0; Ox < xx.bN.length; Ox++) {
                  let {
                    from: Kx,
                    to: hx
                  } = xx.bN[Ox];
                  if (Kx <= Hx && hx >= Hx) return rx.h.create(xx.bN.slice(0, Ox).concat(xx.bN.slice(Ox + 1)), xx.mainIndex == Ox ? 0 : xx.mainIndex - (xx.mainIndex > Ox ? 1 : 0))
                }
                return null
              }(hx, Sx.pos)) ? tx : Jx ? hx.addRange(Dx) : rx.h.create([Dx])
            }
          }
        }(xx, Hx)), Ox) {
        let rx = !xx.hasFocus;
        xx.inputState.startMouseSelection(new jr(xx, Hx, Ox, rx)), rx && xx.observer.ignore((() => {
          OH(xx.contentDOM);
          let Hx = xx.root.activeElement;
          Hx && !Hx.contains(xx.contentDOM) && Hx.blur()
        }));
        let Kx = xx.inputState.mouseSelection;
        if (Kx) return Kx.start(Hx), !1 === Kx.dragging
      } else xx.inputState.setSelectionOrigin("select.pointer");
      return !1
    };
    const zr = Wx.ie && Wx.ie_version <= 11;
    let Wr = null,
      Yr = 0,
      Fr = 0;

    function ur(xx) {
      if (!zr) return xx.detail;
      let Hx = Wr,
        Ox = Fr;
      return Wr = xx, Fr = Date.now(), Yr = !Hx || Ox > Date.now() - 400 && Math.abs(Hx.clientX - xx.clientX) < 2 && Math.abs(Hx.clientY - xx.clientY) < 2 ? (Yr + 1) % 3 : 1
    }

    function dr(xx, Hx, Ox, rx) {
      if (!(Ox = Tr(xx.state, eH, Ox))) return;
      let Kx = xx.posAtCoords({
          x: Hx.clientX,
          y: Hx.clientY
        }, !1),
        {
          draggedContent: hx
        } = xx.inputState,
        cx = rx && hx && function(xx, Hx) {
          let Ox = xx.state.facet(MH);
          return Ox.length ? Ox[0](Hx) : Wx.mac ? !Hx.altKey : !Hx.ctrlKey
        }(xx, Hx) ? {
          from: hx.from,
          to: hx.to
        } : null,
        Jx = {
          from: Kx,
          insert: Ox
        },
        tx = xx.state.changes(cx ? [cx, Jx] : Jx);
      xx.focus(), xx.dispatch({
        changes: tx,
        selection: {
          anchor: tx.mapPos(Kx, -1),
          head: tx.mapPos(Kx, 1)
        },
        userEvent: cx ? "move.drop" : "input.drop"
      }), xx.inputState.draggedContent = null
    }
    Nr.dragstart = (xx, Hx) => {
      let {
        selection: {
          main: Ox
        }
      } = xx.state;
      if (Hx.target.draggable) {
        let Kx = xx.docView.tile.nearest(Hx.target);
        if (Kx && Kx.isWidget()) {
          let xx = Kx.posAtStart,
            Hx = xx + Kx.length;
          (xx >= Ox.to || Hx <= Ox.from) && (Ox = rx.h.range(xx, Hx))
        }
      }
      let {
        inputState: Kx
      } = xx;
      return Kx.mouseSelection && (Kx.mouseSelection.dragging = !0), Kx.draggedContent = Ox, Hx.dataTransfer && (Hx.dataTransfer.setData("Text", Tr(xx.state, pH, xx.state.sliceDoc(Ox.from, Ox.to))), Hx.dataTransfer.effectAllowed = "copyMove"), !1
    }, Nr.dragend = xx => (xx.inputState.draggedContent = null, !1), Nr.drop = (xx, Hx) => {
      if (!Hx.dataTransfer) return !1;
      if (xx.state.readOnly) return !0;
      let Ox = Hx.dataTransfer.files;
      if (Ox && Ox.length) {
        let rx = Array(Ox.length),
          Kx = 0,
          hx = () => {
            ++Kx == Ox.length && dr(xx, Hx, rx.filter((xx => null != xx)).join(xx.state.lineBreak), !1)
          };
        for (let xx = 0; xx < Ox.length; xx++) {
          let Hx = new FileReader;
          Hx.onerror = hx, Hx.onload = () => {
            /[\x00-\x08\x0e-\x1f]{2}/.test(Hx.result) || (rx[xx] = Hx.result), hx()
          }, Hx.readAsText(Ox[xx])
        }
        return !0
      } {
        let Ox = Hx.dataTransfer.getData("Text");
        if (Ox) return dr(xx, Hx, Ox, !0), !0
      }
      return !1
    }, Nr.paste = (xx, Hx) => {
      if (xx.state.readOnly) return !0;
      xx.observer.flush();
      let Ox = fr ? null : Hx.clipboardData;
      return Ox ? (ar(xx, Ox.getData("text/plain") || Ox.getData("text/uri-list")), !0) : (function(xx) {
        let Hx = xx.dom.parentNode;
        if (!Hx) return;
        let Ox = Hx.appendChild(document.createElement("textarea"));
        Ox.style.cssText = "position: fixed; left: -10000px; top: 10px", Ox.focus(), setTimeout((() => {
          xx.focus(), Ox.remove(), ar(xx, Ox.value)
        }), 50)
      }(xx), !1)
    };
    let Gr = null;
    Nr.copy = Nr.cut = (xx, Hx) => {
      if (!Ux(xx.contentDOM, xx.observer.selectionRange)) return !1;
      let {
        text: Ox,
        bN: rx,
        linewise: Kx
      } = function(xx) {
        let Hx = [],
          Ox = [],
          rx = !1;
        for (let Kx of xx.selection.bN) Kx.empty || (Hx.push(xx.sliceDoc(Kx.from, Kx.to)), Ox.push(Kx));
        if (!Hx.length) {
          let Kx = -1;
          for (let {
              from: rx
            }
            of xx.selection.bN) {
            let hx = xx.doc.lineAt(rx);
            hx.number > Kx && (Hx.push(hx.text), Ox.push({
              from: hx.from,
              to: Math.min(xx.doc.length, hx.to + 1)
            })), Kx = hx.number
          }
          rx = !0
        }
        return {
          text: Tr(xx, pH, Hx.join(xx.lineBreak)),
          bN: Ox,
          linewise: rx
        }
      }(xx.state);
      if (!Ox && !Kx) return !1;
      Gr = Kx ? Ox : null, "cut" != Hx.type || xx.state.readOnly || xx.dispatch({
        changes: rx,
        scrollIntoView: !0,
        userEvent: "delete.cut"
      });
      let hx = fr ? null : Hx.clipboardData;
      return hx ? (hx.clearData(), hx.setData("text/plain", Ox), !0) : (function(xx, Hx) {
        let Ox = xx.dom.parentNode;
        if (!Ox) return;
        let rx = Ox.appendChild(document.createElement("textarea"));
        rx.style.cssText = "position: fixed; left: -10000px; top: 10px", rx.value = Hx, rx.focus(), rx.selectionEnd = Hx.length, rx.selectionStart = 0, setTimeout((() => {
          rx.remove(), xx.focus()
        }), 50)
      }(xx, Ox), !1)
    };
    const br = rx.b.define();

    function Mr(xx, Hx) {
      let Ox = [];
      for (let rx of xx.facet(lH)) {
        let Kx = rx(xx, Hx);
        Kx && Ox.push(Kx)
      }
      return Ox.length ? xx.update({
        effects: Ox,
        annotations: br.of(!0)
      }) : null
    }

    function Qr(xx) {
      setTimeout((() => {
        let Hx = xx.hasFocus;
        if (Hx != xx.inputState.notifiedFocused) {
          let Ox = Mr(xx.state, Hx);
          Ox ? xx.dispatch(Ox) : xx.update([])
        }
      }), 10)
    }
    Ar.focus = xx => {
      xx.inputState.lastFocusTime = Date.now(), xx.scrollDOM.scrollTop || !xx.inputState.lastScrollTop && !xx.inputState.lastScrollLeft || (xx.scrollDOM.scrollTop = xx.inputState.lastScrollTop, xx.scrollDOM.scrollLeft = xx.inputState.lastScrollLeft), Qr(xx)
    }, Ar.blur = xx => {
      xx.observer.clearSelectionRange(), Qr(xx)
    }, Ar.compositionstart = Ar.compositionupdate = xx => {
      xx.observer.editContext || (null == xx.inputState.compositionFirstChange && (xx.inputState.compositionFirstChange = !0), xx.inputState.composing < 0 && (xx.inputState.composing = 0))
    }, Ar.compositionend = xx => {
      xx.observer.editContext || (xx.inputState.composing = -1, xx.inputState.compositionEndedAt = Date.now(), xx.inputState.compositionPendingKey = !0, xx.inputState.compositionPendingChange = xx.observer.pendingRecords().length > 0, xx.inputState.compositionFirstChange = null, Wx.chrome && Wx.android ? xx.observer.flushSoon() : xx.inputState.compositionPendingChange ? Promise.resolve().then((() => xx.observer.flush())) : setTimeout((() => {
        xx.inputState.composing < 0 && xx.docView.hasComposition && xx.update([])
      }), 50))
    }, Ar.contextmenu = xx => {
      xx.inputState.lastContextMenu = Date.now()
    }, Nr.beforeinput = (xx, Hx) => {
      var Ox, rx;
      if ("insertText" != Hx.inputType && "insertCompositionText" != Hx.inputType || (xx.inputState.insertingText = Hx.data, xx.inputState.insertingTextAt = Date.now()), "insertReplacementText" == Hx.inputType && xx.observer.editContext) {
        let rx = null === (Ox = Hx.dataTransfer) || void 0 === Ox ? void 0 : Ox.getData("text/plain"),
          Kx = Hx.getTargetRanges();
        if (rx && Kx.length) {
          let Hx = Kx[0],
            Ox = xx.posAtDOM(Hx.startContainer, Hx.startOffset),
            hx = xx.posAtDOM(Hx.endContainer, Hx.endOffset);
          return hr(xx, {
            from: Ox,
            to: hx,
            insert: xx.state.toText(rx)
          }, null), !0
        }
      }
      let Kx;
      if (Wx.chrome && Wx.android && (Kx = or.find((xx => xx.inputType == Hx.inputType))) && (xx.observer.delayAndroidKey(Kx.key, Kx.keyCode), "Backspace" == Kx.key || "Delete" == Kx.key)) {
        let Hx = (null === (rx = window.visualViewport) || void 0 === rx ? void 0 : rx.height) || 0;
        setTimeout((() => {
          var Ox;
          ((null === (Ox = window.visualViewport) || void 0 === Ox ? void 0 : Ox.height) || 0) > Hx + 10 && xx.hasFocus && (xx.contentDOM.blur(), xx.focus())
        }), 100)
      }
      return Wx.ios && "deleteContentForward" == Hx.inputType && xx.observer.flushSoon(), Wx.safari && "insertText" == Hx.inputType && xx.inputState.composing >= 0 && setTimeout((() => Ar.compositionend(xx, Hx)), 20), !1
    };
    const mr = new Set;
    const sr = ["pre-wrap", "normal", "pre-line", "break-spaces"];
    let nr = !1;

    function lr() {
      nr = !1
    }
    class er {
      constructor(xx) {
        this.lineWrapping = xx, this.doc = rx.A.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
      }
      heightForGap(xx, Hx) {
        let Ox = this.doc.lineAt(Hx).number - this.doc.lineAt(xx).number + 1;
        return this.lineWrapping && (Ox += Math.max(0, Math.ceil((Hx - xx - Ox * this.lineLength * .5) / this.lineLength))), this.lineHeight * Ox
      }
      heightForLine(xx) {
        if (!this.lineWrapping) return this.lineHeight;
        return (1 + Math.max(0, Math.ceil((xx - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight
      }
      setDoc(xx) {
        return this.doc = xx, this
      }
      mustRefreshForWrapping(xx) {
        return sr.indexOf(xx) > -1 != this.lineWrapping
      }
      mustRefreshForHeights(xx) {
        let Hx = !1;
        for (let Ox = 0; Ox < xx.length; Ox++) {
          let rx = xx[Ox];
          rx < 0 ? Ox++ : this.heightSamples[Math.floor(10 * rx)] || (Hx = !0, this.heightSamples[Math.floor(10 * rx)] = !0)
        }
        return Hx
      }
      refresh(xx, Hx, Ox, rx, Kx, hx) {
        let cx = sr.indexOf(xx) > -1,
          Jx = Math.abs(Hx - this.lineHeight) > .3 || this.lineWrapping != cx || Math.abs(Ox - this.charWidth) > .1;
        if (this.lineWrapping = cx, this.lineHeight = Hx, this.charWidth = Ox, this.textHeight = rx, this.lineLength = Kx, Jx) {
          this.heightSamples = {};
          for (let xx = 0; xx < hx.length; xx++) {
            let Hx = hx[xx];
            Hx < 0 ? xx++ : this.heightSamples[Math.floor(10 * Hx)] = !0
          }
        }
        return Jx
      }
    }
    class pr {
      constructor(xx, Hx) {
        this.from = xx, this.heights = Hx, this.index = 0
      }
      get more() {
        return this.index < this.heights.length
      }
    }
    class Er {
      constructor(xx, Hx, Ox, rx, Kx) {
        this.from = xx, this.length = Hx, this.top = Ox, this.height = rx, this._content = Kx
      }
      get type() {
        return "number" == typeof this._content ? Mx.Text : Array.isArray(this._content) ? this._content : this._content.type
      }
      get to() {
        return this.from + this.length
      }
      get bottom() {
        return this.top + this.height
      }
      get widget() {
        return this._content instanceof nx ? this._content.widget : null
      }
      get widgetLineBreaks() {
        return "number" == typeof this._content ? this._content : 0
      }
      join(xx) {
        let Hx = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(xx._content) ? xx._content : [xx]);
        return new Er(this.from, this.length + xx.length, this.top, this.height + xx.height, Hx)
      }
    }
    var Rr = function(xx) {
      return xx[xx.ByPos = 0] = "ByPos", xx[xx.ByHeight = 1] = "ByHeight", xx[xx.ByPosNoHeight = 2] = "ByPosNoHeight", xx
    }(Rr || (Rr = {}));
    const Ur = .001;
    class qr {
      constructor(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.length = xx, this.height = Hx, this.flags = Ox
      }
      get outdated() {
        return (2 & this.flags) > 0
      }
      set outdated(xx) {
        this.flags = (xx ? 2 : 0) | -3 & this.flags
      }
      setHeight(xx) {
        this.height != xx && (Math.abs(this.height - xx) > Ur && (nr = !0), this.height = xx)
      }
      replace(xx, Hx, Ox) {
        return qr.of(Ox)
      }
      decomposeLeft(xx, Hx) {
        Hx.push(this)
      }
      decomposeRight(xx, Hx) {
        Hx.push(this)
      }
      applyChanges(xx, Hx, Ox, rx) {
        let Kx = this,
          hx = Ox.doc;
        for (let cx = rx.length - 1; cx >= 0; cx--) {
          let {
            fromA: Jx,
            toA: tx,
            fromB: Sx,
            toB: Dx
          } = rx[cx], ox = Kx.lineAt(Jx, Rr.ByPosNoHeight, Ox.setDoc(Hx), 0, 0), ix = ox.to >= tx ? ox : Kx.lineAt(tx, Rr.ByPosNoHeight, Ox, 0, 0);
          for (Dx += ix.to - tx, tx = ix.to; cx > 0 && ox.from <= rx[cx - 1].toA;) Jx = rx[cx - 1].fromA, Sx = rx[cx - 1].fromB, cx--, Jx < ox.from && (ox = Kx.lineAt(Jx, Rr.ByPosNoHeight, Ox, 0, 0));
          Sx += ox.from - Jx, Jx = ox.from;
          let Xx = kr.build(Ox.setDoc(hx), xx, Sx, Dx);
          Kx = Lr(Kx, Kx.replace(Jx, tx, Xx))
        }
        return Kx.updateHeight(Ox, 0)
      }
      static empty() {
        return new Br(0, 0, 0)
      }
      static of (xx) {
        if (1 == xx.length) return xx[0];
        let Hx = 0,
          Ox = xx.length,
          rx = 0,
          Kx = 0;
        for (;;)
          if (Hx == Ox)
            if (rx > 2 * Kx) {
              let Kx = xx[Hx - 1];
              Kx.break ? xx.splice(--Hx, 1, Kx.left, null, Kx.right) : xx.splice(--Hx, 1, Kx.left, Kx.right), Ox += 1 + Kx.break, rx -= Kx.size
            } else {
              if (!(Kx > 2 * rx)) break;
              {
                let Hx = xx[Ox];
                Hx.break ? xx.splice(Ox, 1, Hx.left, null, Hx.right) : xx.splice(Ox, 1, Hx.left, Hx.right), Ox += 2 + Hx.break, Kx -= Hx.size
              }
            }
        else if (rx < Kx) {
          let Ox = xx[Hx++];
          Ox && (rx += Ox.size)
        } else {
          let Hx = xx[--Ox];
          Hx && (Kx += Hx.size)
        }
        let hx = 0;
        return null == xx[Hx - 1] ? (hx = 1, Hx--) : null == xx[Hx] && (hx = 1, Ox++), new gr(qr.of(xx.slice(0, Hx)), hx, qr.of(xx.slice(Ox)))
      }
    }

    function Lr(xx, Hx) {
      return xx == Hx ? xx : (xx.constructor != Hx.constructor && (nr = !0), Hx)
    }
    qr.prototype.size = 1;
    const Vr = Qx.replace({});
    class wr extends qr {
      constructor(xx, Hx, Ox) {
        super(xx, Hx), this.deco = Ox, this.spaceAbove = 0
      }
      mainBlock(xx, Hx) {
        return new Er(Hx, this.length, xx + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0)
      }
      blockAt(xx, Hx, Ox, rx) {
        return this.spaceAbove && xx < Ox + this.spaceAbove ? new Er(rx, 0, Ox, this.spaceAbove, Vr) : this.mainBlock(Ox, rx)
      }
      lineAt(xx, Hx, Ox, rx, Kx) {
        let hx = this.mainBlock(rx, Kx);
        return this.spaceAbove ? this.blockAt(0, Ox, rx, Kx).join(hx) : hx
      }
      forEachLine(xx, Hx, Ox, rx, Kx, hx) {
        xx <= Kx + this.length && Hx >= Kx && hx(this.lineAt(0, Rr.ByPos, Ox, rx, Kx))
      }
      setMeasuredHeight(xx) {
        let Hx = xx.heights[xx.index++];
        Hx < 0 ? (this.spaceAbove = -Hx, Hx = xx.heights[xx.index++]) : this.spaceAbove = 0, this.setHeight(Hx)
      }
      updateHeight(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ox = arguments.length > 3 ? arguments[3] : void 0;
        return Ox && Ox.from <= Hx && Ox.more && this.setMeasuredHeight(Ox), this.outdated = !1, this
      }
      toString() {
        return `block(${this.length})`
      }
    }
    class Br extends wr {
      constructor(xx, Hx, Ox) {
        super(xx, Hx, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = Ox
      }
      mainBlock(xx, Hx) {
        return new Er(Hx, this.length, xx + this.spaceAbove, this.height - this.spaceAbove, this.breaks)
      }
      replace(xx, Hx, Ox) {
        let rx = Ox[0];
        return 1 == Ox.length && (rx instanceof Br || rx instanceof Zr && 4 & rx.flags) && Math.abs(this.length - rx.length) < 10 ? (rx instanceof Zr ? rx = new Br(rx.length, this.height, this.spaceAbove) : rx.height = this.height, this.outdated || (rx.outdated = !1), rx) : qr.of(Ox)
      }
      updateHeight(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          rx = arguments.length > 3 ? arguments[3] : void 0;
        return rx && rx.from <= Hx && rx.more ? this.setMeasuredHeight(rx) : (Ox || this.outdated) && (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, xx.heightForLine(this.length - this.collapsed)) + this.breaks * xx.lineHeight)), this.outdated = !1, this
      }
      toString() {
        return `line(${this.length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`
      }
    }
    class Zr extends qr {
      constructor(xx) {
        super(xx, 0)
      }
      heightMetrics(xx, Hx) {
        let Ox, rx = xx.doc.lineAt(Hx).number,
          Kx = xx.doc.lineAt(Hx + this.length).number,
          hx = Kx - rx + 1,
          cx = 0;
        if (xx.lineWrapping) {
          let Hx = Math.min(this.height, xx.lineHeight * hx);
          Ox = Hx / hx, this.length > hx + 1 && (cx = (this.height - Hx) / (this.length - hx - 1))
        } else Ox = this.height / hx;
        return {
          firstLine: rx,
          lastLine: Kx,
          perLine: Ox,
          perChar: cx
        }
      }
      blockAt(xx, Hx, Ox, rx) {
        let {
          firstLine: Kx,
          lastLine: hx,
          perLine: cx,
          perChar: Jx
        } = this.heightMetrics(Hx, rx);
        if (Hx.lineWrapping) {
          let Kx = rx + (xx < Hx.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (xx - Ox) / this.height)) * this.length)),
            hx = Hx.doc.lineAt(Kx),
            tx = cx + hx.length * Jx,
            Sx = Math.max(Ox, xx - tx / 2);
          return new Er(hx.from, hx.length, Sx, tx, 0)
        } {
          let rx = Math.max(0, Math.min(hx - Kx, Math.floor((xx - Ox) / cx))),
            {
              from: Jx,
              length: tx
            } = Hx.doc.line(Kx + rx);
          return new Er(Jx, tx, Ox + cx * rx, cx, 0)
        }
      }
      lineAt(xx, Hx, Ox, rx, Kx) {
        if (Hx == Rr.ByHeight) return this.blockAt(xx, Ox, rx, Kx);
        if (Hx == Rr.ByPosNoHeight) {
          let {
            from: Hx,
            to: rx
          } = Ox.doc.lineAt(xx);
          return new Er(Hx, rx - Hx, 0, 0, 0)
        }
        let {
          firstLine: hx,
          perLine: cx,
          perChar: Jx
        } = this.heightMetrics(Ox, Kx), tx = Ox.doc.lineAt(xx), Sx = cx + tx.length * Jx, Dx = tx.number - hx, ox = rx + cx * Dx + Jx * (tx.from - Kx - Dx);
        return new Er(tx.from, tx.length, Math.max(rx, Math.min(ox, rx + this.height - Sx)), Sx, 0)
      }
      forEachLine(xx, Hx, Ox, rx, Kx, hx) {
        xx = Math.max(xx, Kx), Hx = Math.min(Hx, Kx + this.length);
        let {
          firstLine: cx,
          perLine: Jx,
          perChar: tx
        } = this.heightMetrics(Ox, Kx);
        for (let Sx = xx, Dx = rx; Sx <= Hx;) {
          let Hx = Ox.doc.lineAt(Sx);
          if (Sx == xx) {
            let Ox = Hx.number - cx;
            Dx += Jx * Ox + tx * (xx - Kx - Ox)
          }
          let rx = Jx + tx * Hx.length;
          hx(new Er(Hx.from, Hx.length, Dx, rx, 0)), Dx += rx, Sx = Hx.to + 1
        }
      }
      replace(xx, Hx, Ox) {
        let rx = this.length - Hx;
        if (rx > 0) {
          let xx = Ox[Ox.length - 1];
          xx instanceof Zr ? Ox[Ox.length - 1] = new Zr(xx.length + rx) : Ox.push(null, new Zr(rx - 1))
        }
        if (xx > 0) {
          let Hx = Ox[0];
          Hx instanceof Zr ? Ox[0] = new Zr(xx + Hx.length) : Ox.unshift(new Zr(xx - 1), null)
        }
        return qr.of(Ox)
      }
      decomposeLeft(xx, Hx) {
        Hx.push(new Zr(xx - 1), null)
      }
      decomposeRight(xx, Hx) {
        Hx.push(null, new Zr(this.length - xx - 1))
      }
      updateHeight(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          rx = arguments.length > 3 ? arguments[3] : void 0,
          Kx = Hx + this.length;
        if (rx && rx.from <= Hx + this.length && rx.more) {
          let Ox = [],
            hx = Math.max(Hx, rx.from),
            cx = -1;
          for (rx.from > Hx && Ox.push(new Zr(rx.from - Hx - 1).updateHeight(xx, Hx)); hx <= Kx && rx.more;) {
            let Hx = xx.doc.lineAt(hx).length;
            Ox.length && Ox.push(null);
            let Kx = rx.heights[rx.index++],
              Jx = 0;
            Kx < 0 && (Jx = -Kx, Kx = rx.heights[rx.index++]), -1 == cx ? cx = Kx : Math.abs(Kx - cx) >= Ur && (cx = -2);
            let tx = new Br(Hx, Kx, Jx);
            tx.outdated = !1, Ox.push(tx), hx += Hx + 1
          }
          hx <= Kx && Ox.push(null, new Zr(Kx - hx).updateHeight(xx, hx));
          let Jx = qr.of(Ox);
          return (cx < 0 || Math.abs(Jx.height - this.height) >= Ur || Math.abs(cx - this.heightMetrics(xx, Hx).perLine) >= Ur) && (nr = !0), Lr(this, Jx)
        }
        return (Ox || this.outdated) && (this.setHeight(xx.heightForGap(Hx, Hx + this.length)), this.outdated = !1), this
      }
      toString() {
        return `gap(${this.length})`
      }
    }
    class gr extends qr {
      constructor(xx, Hx, Ox) {
        super(xx.length + Hx + Ox.length, xx.height + Ox.height, Hx | (xx.outdated || Ox.outdated ? 2 : 0)), this.left = xx, this.right = Ox, this.size = xx.size + Ox.size
      }
      get break() {
        return 1 & this.flags
      }
      blockAt(xx, Hx, Ox, rx) {
        let Kx = Ox + this.left.height;
        return xx < Kx ? this.left.blockAt(xx, Hx, Ox, rx) : this.right.blockAt(xx, Hx, Kx, rx + this.left.length + this.break)
      }
      lineAt(xx, Hx, Ox, rx, Kx) {
        let hx = rx + this.left.height,
          cx = Kx + this.left.length + this.break,
          Jx = Hx == Rr.ByHeight ? xx < hx : xx < cx,
          tx = Jx ? this.left.lineAt(xx, Hx, Ox, rx, Kx) : this.right.lineAt(xx, Hx, Ox, hx, cx);
        if (this.break || (Jx ? tx.to < cx : tx.from > cx)) return tx;
        let Sx = Hx == Rr.ByPosNoHeight ? Rr.ByPosNoHeight : Rr.ByPos;
        return Jx ? tx.join(this.right.lineAt(cx, Sx, Ox, hx, cx)) : this.left.lineAt(cx, Sx, Ox, rx, Kx).join(tx)
      }
      forEachLine(xx, Hx, Ox, rx, Kx, hx) {
        let cx = rx + this.left.height,
          Jx = Kx + this.left.length + this.break;
        if (this.break) xx < Jx && this.left.forEachLine(xx, Hx, Ox, rx, Kx, hx), Hx >= Jx && this.right.forEachLine(xx, Hx, Ox, cx, Jx, hx);
        else {
          let tx = this.lineAt(Jx, Rr.ByPos, Ox, rx, Kx);
          xx < tx.from && this.left.forEachLine(xx, tx.from - 1, Ox, rx, Kx, hx), tx.to >= xx && tx.from <= Hx && hx(tx), Hx > tx.to && this.right.forEachLine(tx.to + 1, Hx, Ox, cx, Jx, hx)
        }
      }
      replace(xx, Hx, Ox) {
        let rx = this.left.length + this.break;
        if (Hx < rx) return this.balanced(this.left.replace(xx, Hx, Ox), this.right);
        if (xx > this.left.length) return this.balanced(this.left, this.right.replace(xx - rx, Hx - rx, Ox));
        let Kx = [];
        xx > 0 && this.decomposeLeft(xx, Kx);
        let hx = Kx.length;
        for (let cx of Ox) Kx.push(cx);
        if (xx > 0 && Cr(Kx, hx - 1), Hx < this.length) {
          let xx = Kx.length;
          this.decomposeRight(Hx, Kx), Cr(Kx, xx)
        }
        return qr.of(Kx)
      }
      decomposeLeft(xx, Hx) {
        let Ox = this.left.length;
        if (xx <= Ox) return this.left.decomposeLeft(xx, Hx);
        Hx.push(this.left), this.break && (Ox++, xx >= Ox && Hx.push(null)), xx > Ox && this.right.decomposeLeft(xx - Ox, Hx)
      }
      decomposeRight(xx, Hx) {
        let Ox = this.left.length,
          rx = Ox + this.break;
        if (xx >= rx) return this.right.decomposeRight(xx - rx, Hx);
        xx < Ox && this.left.decomposeRight(xx, Hx), this.break && xx < rx && Hx.push(null), Hx.push(this.right)
      }
      balanced(xx, Hx) {
        return xx.size > 2 * Hx.size || Hx.size > 2 * xx.size ? qr.of(this.break ? [xx, null, Hx] : [xx, Hx]) : (this.left = Lr(this.left, xx), this.right = Lr(this.right, Hx), this.setHeight(xx.height + Hx.height), this.outdated = xx.outdated || Hx.outdated, this.size = xx.size + Hx.size, this.length = xx.length + this.break+Hx.length, this)
      }
      updateHeight(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          rx = arguments.length > 3 ? arguments[3] : void 0,
          {
            left: Kx,
            right: hx
          } = this,
          cx = Hx + Kx.length + this.break,
          Jx = null;
        return rx && rx.from <= Hx + Kx.length && rx.more ? Jx = Kx = Kx.updateHeight(xx, Hx, Ox, rx) : Kx.updateHeight(xx, Hx, Ox), rx && rx.from <= cx + hx.length && rx.more ? Jx = hx = hx.updateHeight(xx, cx, Ox, rx) : hx.updateHeight(xx, cx, Ox), Jx ? this.balanced(Kx, hx) : (this.height = this.left.height + this.right.height, this.outdated = !1, this)
      }
      toString() {
        return this.left + (this.break ? " " : "-") + this.right
      }
    }

    function Cr(xx, Hx) {
      let Ox, rx;
      null == xx[Hx] && (Ox = xx[Hx - 1]) instanceof Zr && (rx = xx[Hx + 1]) instanceof Zr && xx.splice(Hx - 1, 3, new Zr(Ox.length + 1 + rx.length))
    }
    class kr {
      constructor(xx, Hx) {
        this.pos = xx, this.oracle = Hx, this.nodes = [], this.lineStart = -1, this.lineEnd = -1, this.covering = null, this.writtenTo = xx
      }
      get isCovered() {
        return this.covering && this.nodes[this.nodes.length - 1] == this.covering
      }
      span(xx, Hx) {
        if (this.lineStart > -1) {
          let xx = Math.min(Hx, this.lineEnd),
            Ox = this.nodes[this.nodes.length - 1];
          Ox instanceof Br ? Ox.length += xx - this.pos : (xx > this.pos || !this.isCovered) && this.nodes.push(new Br(xx - this.pos, -1, 0)), this.writtenTo = xx, Hx > xx && (this.nodes.push(null), this.writtenTo++, this.lineStart = -1)
        }
        this.pos = Hx
      }
      point(xx, Hx, Ox) {
        if (xx < Hx || Ox.heightRelevant) {
          let rx = Ox.widget ? Ox.widget.estimatedHeight : 0,
            Kx = Ox.widget ? Ox.widget.lineBreaks : 0;
          rx < 0 && (rx = this.oracle.lineHeight);
          let hx = Hx - xx;
          Ox.block ? this.Drx(new wr(hx, rx, Ox)) : (hx || Kx || rx >= 5) && this.addLineDeco(rx, Kx, hx)
        } else Hx > xx && this.span(xx, Hx);
        this.lineEnd > -1 && this.lineEnd < this.pos && (this.lineEnd = this.oracle.doc.lineAt(this.pos).to)
      }
      enterLine() {
        if (this.lineStart > -1) return;
        let {
          from: xx,
          to: Hx
        } = this.oracle.doc.lineAt(this.pos);
        this.lineStart = xx, this.lineEnd = Hx, this.writtenTo < xx && ((this.writtenTo < xx - 1 || null == this.nodes[this.nodes.length - 1]) && this.nodes.push(this.blankContent(this.writtenTo, xx - 1)), this.nodes.push(null)), this.pos > xx && this.nodes.push(new Br(this.pos - xx, -1, 0)), this.writtenTo = this.pos
      }
      blankContent(xx, Hx) {
        let Ox = new Zr(Hx - xx);
        return this.oracle.doc.lineAt(xx).to == Hx && (Ox.flags |= 4), Ox
      }
      ensureLine() {
        this.enterLine();
        let xx = this.nodes.length ? this.nodes[this.nodes.length - 1] : null;
        if (xx instanceof Br) return xx;
        let Hx = new Br(0, -1, 0);
        return this.nodes.push(Hx), Hx
      }
      Drx(xx) {
        this.enterLine();
        let Hx = xx.deco;
        Hx && Hx.startSide > 0 && !this.isCovered && this.ensureLine(), this.nodes.push(xx), this.writtenTo = this.pos = this.pos + xx.length, Hx && Hx.endSide > 0 && (this.covering = xx)
      }
      addLineDeco(xx, Hx, Ox) {
        let rx = this.ensureLine();
        rx.length += Ox, rx.collapsed += Ox, rx.widgetHeight = Math.max(rx.widgetHeight, xx), rx.breaks += Hx, this.writtenTo = this.pos = this.pos + Ox
      }
      finish(xx) {
        let Hx = 0 == this.nodes.length ? null : this.nodes[this.nodes.length - 1];
        !(this.lineStart > -1) || Hx instanceof Br || this.isCovered ? (this.writtenTo < this.pos || null == Hx) && this.nodes.push(this.blankContent(this.writtenTo, this.pos)) : this.nodes.push(new Br(0, -1, 0));
        let Ox = xx;
        for (let rx of this.nodes) rx instanceof Br && rx.updateHeight(this.oracle, Ox), Ox += rx ? rx.length : 1;
        return this.nodes
      }
      static build(xx, Hx, Ox, Kx) {
        let hx = new kr(Ox, xx);
        return rx.t.spans(Hx, Ox, Kx, hx, 0), hx.finish(Ox)
      }
    }
    class yr {
      constructor() {
        this.changes = []
      }
      compareRange() {}
      comparePoint(xx, Hx, Ox, rx) {
        (xx < Hx || Ox && Ox.heightRelevant || rx && rx.heightRelevant) && ex(xx, Hx, this.changes, 5)
      }
    }

    function vr(xx, Hx) {
      let Ox = xx.getBoundingClientRect(),
        rx = xx.ownerDocument,
        Kx = rx.defaultView || window,
        hx = Math.max(0, Ox.left),
        cx = Math.min(Kx.innerWidth, Ox.right),
        Jx = Math.max(0, Ox.top),
        tx = Math.min(Kx.innerHeight, Ox.bottom);
      for (let Sx = xx.parentNode; Sx && Sx != rx.body;)
        if (1 == Sx.nodeType) {
          let Hx = Sx,
            Ox = window.getComputedStyle(Hx);
          if ((Hx.scrollHeight > Hx.clientHeight || Hx.scrollWidth > Hx.clientWidth) && "visible" != Ox.overflow) {
            let Ox = Hx.getBoundingClientRect();
            hx = Math.max(hx, Ox.left), cx = Math.min(cx, Ox.right), Jx = Math.max(Jx, Ox.top), tx = Math.min(Sx == xx.parentNode ? Kx.innerHeight : tx, Ox.bottom)
          }
          Sx = "absolute" == Ox.position || "fixed" == Ox.position ? Hx.offsetParent : Hx.parentNode
        } else {
          if (11 != Sx.nodeType) break;
          Sx = Sx.host
        } return {
        left: hx - Ox.left,
        right: Math.max(hx, cx) - Ox.left,
        top: Jx - (Ox.top + Hx),
        bottom: Math.max(Jx, tx) - (Ox.top + Hx)
      }
    }

    function xK(xx, Hx) {
      let Ox = xx.getBoundingClientRect();
      return {
        left: 0,
        right: Ox.right - Ox.left,
        top: Hx,
        bottom: Ox.bottom - (Ox.top + Hx)
      }
    }
    class HK {
      constructor(xx, Hx, Ox, rx) {
        this.from = xx, this.to = Hx, this.size = Ox, this.displaySize = rx
      }
      static same(xx, Hx) {
        if (xx.length != Hx.length) return !1;
        for (let Ox = 0; Ox < xx.length; Ox++) {
          let rx = xx[Ox],
            Kx = Hx[Ox];
          if (rx.from != Kx.from || rx.to != Kx.to || rx.size != Kx.size) return !1
        }
        return !0
      }
      draw(xx, Hx) {
        return Qx.replace({
          widget: new OK(this.displaySize * (Hx ? xx.scaleY : xx.scaleX), Hx)
        }).range(this.from, this.to)
      }
    }
    class OK extends bx {
      constructor(xx, Hx) {
        super(), this.size = xx, this.vertical = Hx
      }
      eq(xx) {
        return xx.size == this.size && xx.vertical == this.vertical
      }
      toDOM() {
        let xx = document.createElement("div");
        return this.vertical ? xx.style.height = this.size + "px" : (xx.style.width = this.size + "px", xx.style.height = "2px", xx.style.display = "inline-block"), xx
      }
      get estimatedHeight() {
        return this.vertical ? this.size : -1
      }
    }
    class rK {
      constructor(xx, Hx) {
        this.view = xx, this.state = Hx, this.pixelViewport = {
          left: 0,
          right: window.innerWidth,
          top: 0,
          bottom: 0
        }, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos = 0, this.scrollAnchorHeight = -1, this.scaler = JK, this.scrollTarget = null, this.printing = !1, this.mustMeasureContent = !0, this.defaultTextDirection = SH.LTR, this.pHx = [], this.mustEnforceCursorAssoc = !1;
        let Ox = Hx.facet(vH).some((xx => "function" != typeof xx && "cm-lineWrapping" == xx.class));
        this.heightOracle = new er(Ox), this.stateDeco = tK(Hx), this.heightMap = qr.empty().applyChanges(this.stateDeco, rx.A.empty, this.heightOracle.setDoc(Hx.doc), [new SO(0, 0, 0, Hx.doc.length)]);
        for (let rx = 0; rx < 2 && (this.viewport = this.getViewport(0, null), this.updateForViewport()); rx++);
        this.updateViewportLines(), this.lineGaps = this.ensureLineGaps([]), this.lineGapDeco = Qx.set(this.lineGaps.map((xx => xx.draw(this, !1)))), this.scrollParent = xx.scrollDOM, this.computeVisibleRanges()
      }
      updateForViewport() {
        let xx = [this.viewport],
          {
            main: Hx
          } = this.state.selection;
        for (let Ox = 0; Ox <= 1; Ox++) {
          let rx = Ox ? Hx.head : Hx.anchor;
          if (!xx.some((xx => {
              let {
                from: Hx,
                to: Ox
              } = xx;
              return rx >= Hx && rx <= Ox
            }))) {
            let {
              from: Hx,
              to: Ox
            } = this.lineBlockAt(rx);
            xx.push(new KK(Hx, Ox))
          }
        }
        return this.viewports = xx.sort(((xx, Hx) => xx.from - Hx.from)), this.updateScaler()
      }
      updateScaler() {
        let xx = this.scaler;
        return this.scaler = this.heightMap.height <= 7e6 ? JK : new SK(this.heightOracle, this.heightMap, this.viewports), xx.eq(this.scaler) ? 0 : 2
      }
      updateViewportLines() {
        this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (xx => {
          this.viewportLines.push(DK(xx, this.scaler))
        }))
      }
      update(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.state = xx.state;
        let Ox = this.stateDeco;
        this.stateDeco = tK(this.state);
        let Kx = xx.changedRanges,
          hx = SO.extendWithRanges(Kx, function(xx, Hx, Ox) {
            let Kx = new yr;
            return rx.t.compare(xx, Hx, Ox, Kx, 0), Kx.changes
          }(Ox, this.stateDeco, xx ? xx.changes : rx.ChangeSet.empty(this.state.doc.length))),
          cx = this.heightMap.height,
          Jx = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset);
        lr(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, xx.startState.doc, this.heightOracle.setDoc(this.state.doc), hx), (this.heightMap.height != cx || nr) && (xx.flags |= 2), Jx ? (this.scrollAnchorPos = xx.changes.mapPos(Jx.from, -1), this.scrollAnchorHeight = Jx.top) : (this.scrollAnchorPos = -1, this.scrollAnchorHeight = cx);
        let tx = hx.length ? this.mapViewport(this.viewport, xx.changes) : this.viewport;
        (Hx && (Hx.range.head < tx.from || Hx.range.head > tx.to) || !this.viewportIsAppropriate(tx)) && (tx = this.getViewport(0, Hx));
        let Sx = tx.from != this.viewport.from || tx.to != this.viewport.to;
        this.viewport = tx, xx.flags |= this.updateForViewport(), (Sx || !xx.changes.empty || 2 & xx.flags) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, xx.changes))), xx.flags |= this.computeVisibleRanges(xx.changes), Hx && (this.scrollTarget = Hx), !this.mustEnforceCursorAssoc && (xx.selectionSet || xx.focusChanged) && xx.view.lineWrapping && xx.state.selection.main.empty && xx.state.selection.main.assoc && !xx.state.facet(RH) && (this.mustEnforceCursorAssoc = !0)
      }
      measure() {
        let {
          view: xx
        } = this, Hx = xx.contentDOM, Ox = window.getComputedStyle(Hx), Kx = this.heightOracle, hx = Ox.whiteSpace;
        this.defaultTextDirection = "rtl" == Ox.direction ? SH.RTL : SH.LTR;
        let cx = this.heightOracle.mustRefreshForWrapping(hx) || "refresh" === this.mustMeasureContent,
          Jx = Hx.getBoundingClientRect(),
          tx = cx || this.mustMeasureContent || this.contentDOMHeight != Jx.height;
        this.contentDOMHeight = Jx.height, this.mustMeasureContent = !1;
        let Sx = 0,
          Dx = 0;
        if (Jx.width && Jx.height) {
          let {
            scaleX: xx,
            scaleY: Ox
          } = kx(Hx, Jx);
          (xx > .005 && Math.abs(this.scaleX - xx) > .005 || Ox > .005 && Math.abs(this.scaleY - Ox) > .005) && (this.scaleX = xx, this.scaleY = Ox, Sx |= 16, cx = tx = !0)
        }
        let ox = (parseInt(Ox.paddingTop) || 0) * this.scaleY,
          ix = (parseInt(Ox.paddingBottom) || 0) * this.scaleY;
        this.paddingTop == ox && this.paddingBottom == ix || (this.paddingTop = ox, this.paddingBottom = ix, Sx |= 18), this.editorWidth != xx.scrollDOM.clientWidth && (Kx.lineWrapping && (tx = !0), this.editorWidth = xx.scrollDOM.clientWidth, Sx |= 16);
        let Xx = yx(this.view.contentDOM, !1).y;
        Xx != this.scrollParent && (this.scrollParent = Xx, this.scrollAnchorHeight = -1, this.scrollOffset = 0);
        let Ix = this.getScrollOffset();
        this.scrollOffset != Ix && (this.scrollAnchorHeight = -1, this.scrollOffset = Ix), this.scrolledToBottom = hH(this.scrollParent || xx.win);
        let jx = (this.printing ? xK : vr)(Hx, this.paddingTop),
          Nx = jx.top - this.pixelViewport.top,
          Ax = jx.bottom - this.pixelViewport.bottom;
        this.pixelViewport = jx;
        let fx = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left;
        if (fx != this.inView && (this.inView = fx, fx && (tx = !0)), !this.inView && !this.scrollTarget && ! function(xx) {
            let Hx = xx.getBoundingClientRect(),
              Ox = xx.ownerDocument.defaultView || window;
            return Hx.left < Ox.innerWidth && Hx.right > 0 && Hx.top < Ox.innerHeight && Hx.bottom > 0
          }(xx.dom)) return 0;
        let Tx = Jx.width;
        if (this.contentDOMWidth == Tx && this.editorHeight == xx.scrollDOM.clientHeight || (this.contentDOMWidth = Jx.width, this.editorHeight = xx.scrollDOM.clientHeight, Sx |= 16), tx) {
          let Hx = xx.docView.measureVisibleLineHeights(this.viewport);
          if (Kx.mustRefreshForHeights(Hx) && (cx = !0), cx || Kx.lineWrapping && Math.abs(Tx - this.contentDOMWidth) > Kx.charWidth) {
            let {
              lineHeight: Ox,
              charWidth: rx,
              textHeight: Jx
            } = xx.docView.measureTextSize();
            cx = Ox > 0 && Kx.refresh(hx, Ox, rx, Jx, Math.max(5, Tx / rx), Hx), cx && (xx.docView.minWidth = 0, Sx |= 16)
          }
          Nx > 0 && Ax > 0 ? Dx = Math.max(Nx, Ax) : Nx < 0 && Ax < 0 && (Dx = Math.min(Nx, Ax)), lr();
          for (let Ox of this.viewports) {
            let hx = Ox.from == this.viewport.from ? Hx : xx.docView.measureVisibleLineHeights(Ox);
            this.heightMap = (cx ? qr.empty().applyChanges(this.stateDeco, rx.A.empty, this.heightOracle, [new SO(0, 0, 0, xx.state.doc.length)]) : this.heightMap).updateHeight(Kx, 0, cx, new pr(Ox.from, hx))
          }
          nr && (Sx |= 2)
        }
        let ax = !this.viewportIsAppropriate(this.viewport, Dx) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
        return ax && (2 & Sx && (Sx |= this.updateScaler()), this.viewport = this.getViewport(Dx, this.scrollTarget), Sx |= this.updateForViewport()), (2 & Sx || ax) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(cx ? [] : this.lineGaps, xx)), Sx |= this.computeVisibleRanges(), this.mustEnforceCursorAssoc && (this.mustEnforceCursorAssoc = !1, xx.docView.enforceCursorAssoc()), Sx
      }
      get visibleTop() {
        return this.scaler.fromDOM(this.pixelViewport.top)
      }
      get visibleBottom() {
        return this.scaler.fromDOM(this.pixelViewport.bottom)
      }
      getViewport(xx, Hx) {
        let Ox = .5 - Math.max(-.5, Math.min(.5, xx / 1e3 / 2)),
          rx = this.heightMap,
          Kx = this.heightOracle,
          {
            visibleTop: hx,
            visibleBottom: cx
          } = this,
          Jx = new KK(rx.lineAt(hx - 1e3 * Ox, Rr.ByHeight, Kx, 0, 0).from, rx.lineAt(cx + 1e3 * (1 - Ox), Rr.ByHeight, Kx, 0, 0).to);
        if (Hx) {
          let {
            head: xx
          } = Hx.range;
          if (xx < Jx.from || xx > Jx.to) {
            let Ox, hx = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top),
              cx = rx.lineAt(xx, Rr.ByPos, Kx, 0, 0);
            Ox = "center" == Hx.y ? (cx.top + cx.bottom) / 2 - hx / 2 : "start" == Hx.y || "nearest" == Hx.y && xx < Jx.from ? cx.top : cx.bottom - hx, Jx = new KK(rx.lineAt(Ox - 500, Rr.ByHeight, Kx, 0, 0).from, rx.lineAt(Ox + hx + 500, Rr.ByHeight, Kx, 0, 0).to)
          }
        }
        return Jx
      }
      mapViewport(xx, Hx) {
        let Ox = Hx.mapPos(xx.from, -1),
          rx = Hx.mapPos(xx.to, 1);
        return new KK(this.heightMap.lineAt(Ox, Rr.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(rx, Rr.ByPos, this.heightOracle, 0, 0).to)
      }
      viewportIsAppropriate(xx) {
        let {
          from: Hx,
          to: Ox
        } = xx, rx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!this.inView) return !0;
        let {
          top: Kx
        } = this.heightMap.lineAt(Hx, Rr.ByPos, this.heightOracle, 0, 0), {
          bottom: hx
        } = this.heightMap.lineAt(Ox, Rr.ByPos, this.heightOracle, 0, 0), {
          visibleTop: cx,
          visibleBottom: Jx
        } = this;
        return (0 == Hx || Kx <= cx - Math.max(10, Math.min(-rx, 250))) && (Ox == this.state.doc.length || hx >= Jx + Math.max(10, Math.min(rx, 250))) && Kx > cx - 2e3 && hx < Jx + 2e3
      }
      mapLineGaps(xx, Hx) {
        if (!xx.length || Hx.empty) return xx;
        let Ox = [];
        for (let rx of xx) Hx.touchesRange(rx.from, rx.to) || Ox.push(new HK(Hx.mapPos(rx.from), Hx.mapPos(rx.to), rx.size, rx.displaySize));
        return Ox
      }
      ensureLineGaps(xx, Hx) {
        let Ox = this.heightOracle.lineWrapping,
          Kx = Ox ? 1e4 : 2e3,
          hx = Kx >> 1,
          cx = Kx << 1;
        if (this.defaultTextDirection != SH.LTR && !Ox) return [];
        let Jx = [],
          tx = (Kx, cx, Sx, Dx) => {
            if (cx - Kx < hx) return;
            let ox = this.state.selection.main,
              ix = [ox.from];
            ox.empty || ix.push(ox.to);
            for (let xx of ix)
              if (xx > Kx && xx < cx) return tx(Kx, xx - 10, Sx, Dx), void tx(xx + 10, cx, Sx, Dx);
            let Xx = function(xx, Hx) {
              for (let Ox of xx)
                if (Hx(Ox)) return Ox;
              return
            }(xx, (xx => xx.from >= Sx.from && xx.to <= Sx.to && Math.abs(xx.from - Kx) < hx && Math.abs(xx.to - cx) < hx && !ix.some((Hx => xx.from < Hx && xx.to > Hx))));
            if (!Xx) {
              if (cx < Sx.to && Hx && Ox && Hx.pHx.some((xx => xx.from <= cx && xx.to >= cx))) {
                let xx = Hx.moveToLineBoundary(rx.h.cursor(cx), !1, !0).head;
                xx > Kx && (cx = xx)
              }
              let xx = this.gapSize(Sx, Kx, cx, Dx);
              Xx = new HK(Kx, cx, xx, Ox || xx < 2e6 ? xx : 2e6)
            }
            Jx.push(Xx)
          },
          Sx = Hx => {
            if (Hx.length < cx || Hx.type != Mx.Text) return;
            let hx = function(xx, Hx, Ox) {
              let Kx = [],
                hx = xx,
                cx = 0;
              rx.t.spans(Ox, xx, Hx, {
                span() {},
                point(xx, Hx) {
                  xx > hx && (Kx.push({
                    from: hx,
                    to: xx
                  }), cx += xx - hx), hx = Hx
                }
              }, 20), hx < Hx && (Kx.push({
                from: hx,
                to: Hx
              }), cx += Hx - hx);
              return {
                total: cx,
                bN: Kx
              }
            }(Hx.from, Hx.to, this.stateDeco);
            if (hx.total < cx) return;
            let Jx, Sx, Dx = this.scrollTarget ? this.scrollTarget.range.head : null;
            if (Ox) {
              let xx, Ox, rx = Kx / this.heightOracle.lineLength * this.heightOracle.lineHeight;
              if (null != Dx) {
                let Kx = cK(hx, Dx),
                  cx = ((this.visibleBottom - this.visibleTop) / 2 + rx) / Hx.height;
                xx = Kx - cx, Ox = Kx + cx
              } else xx = (this.visibleTop - Hx.top - rx) / Hx.height, Ox = (this.visibleBottom - Hx.top + rx) / Hx.height;
              Jx = hK(hx, xx), Sx = hK(hx, Ox)
            } else {
              let Ox = hx.total * this.heightOracle.charWidth,
                rx = Kx * this.heightOracle.charWidth,
                cx = 0;
              if (Ox > 2e6)
                for (let Kx of xx) Kx.from >= Hx.from && Kx.from < Hx.to && Kx.size != Kx.displaySize && Kx.from * this.heightOracle.charWidth + cx < this.pixelViewport.left && (cx = Kx.size - Kx.displaySize);
              let tx, ox, ix = this.pixelViewport.left + cx,
                Xx = this.pixelViewport.right + cx;
              if (null != Dx) {
                let xx = cK(hx, Dx),
                  Hx = ((Xx - ix) / 2 + rx) / Ox;
                tx = xx - Hx, ox = xx + Hx
              } else tx = (ix - rx) / Ox, ox = (Xx + rx) / Ox;
              Jx = hK(hx, tx), Sx = hK(hx, ox)
            }
            Jx > Hx.from && tx(Hx.from, Jx, Hx, hx), Sx < Hx.to && tx(Sx, Hx.to, Hx, hx)
          };
        for (let rx of this.viewportLines) Array.isArray(rx.type) ? rx.type.forEach(Sx) : Sx(rx);
        return Jx
      }
      gapSize(xx, Hx, Ox, rx) {
        let Kx = cK(rx, Ox) - cK(rx, Hx);
        return this.heightOracle.lineWrapping ? xx.height * Kx : rx.total * this.heightOracle.charWidth * Kx
      }
      updateLineGaps(xx) {
        HK.same(xx, this.lineGaps) || (this.lineGaps = xx, this.lineGapDeco = Qx.set(xx.map((xx => xx.draw(this, this.heightOracle.lineWrapping)))))
      }
      computeVisibleRanges(xx) {
        let Hx = this.stateDeco;
        this.lineGaps.length && (Hx = Hx.concat(this.lineGapDeco));
        let Ox = [];
        rx.t.spans(Hx, this.viewport.from, this.viewport.to, {
          span(xx, Hx) {
            Ox.push({
              from: xx,
              to: Hx
            })
          },
          point() {}
        }, 20);
        let Kx = 0;
        if (Ox.length != this.pHx.length) Kx = 12;
        else
          for (let rx = 0; rx < Ox.length && !(8 & Kx); rx++) {
            let Hx = this.pHx[rx],
              hx = Ox[rx];
            Hx.from == hx.from && Hx.to == hx.to || (Kx |= 4, xx && xx.mapPos(Hx.from, -1) == hx.from && xx.mapPos(Hx.to, 1) == hx.to || (Kx |= 8))
          }
        return this.pHx = Ox, Kx
      }
      lineBlockAt(xx) {
        return xx >= this.viewport.from && xx <= this.viewport.to && this.viewportLines.find((Hx => Hx.from <= xx && Hx.to >= xx)) || DK(this.heightMap.lineAt(xx, Rr.ByPos, this.heightOracle, 0, 0), this.scaler)
      }
      lineBlockAtHeight(xx) {
        return xx >= this.viewportLines[0].top && xx <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((Hx => Hx.top <= xx && Hx.bottom >= xx)) || DK(this.heightMap.lineAt(this.scaler.fromDOM(xx), Rr.ByHeight, this.heightOracle, 0, 0), this.scaler)
      }
      getScrollOffset() {
        return (this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top) * this.scaleY
      }
      scrollAnchorAt(xx) {
        let Hx = this.lineBlockAtHeight(xx + 8);
        return Hx.from >= this.viewport.from || this.viewportLines[0].top - xx > 200 ? Hx : this.viewportLines[0]
      }
      elementAtHeight(xx) {
        return DK(this.heightMap.blockAt(this.scaler.fromDOM(xx), this.heightOracle, 0, 0), this.scaler)
      }
      get docHeight() {
        return this.scaler.toDOM(this.heightMap.height)
      }
      get contentHeight() {
        return this.docHeight + this.paddingTop + this.paddingBottom
      }
    }
    class KK {
      constructor(xx, Hx) {
        this.from = xx, this.to = Hx
      }
    }

    function hK(xx, Hx) {
      let {
        total: Ox,
        bN: rx
      } = xx;
      if (Hx <= 0) return rx[0].from;
      if (Hx >= 1) return rx[rx.length - 1].to;
      let Kx = Math.floor(Ox * Hx);
      for (let hx = 0;; hx++) {
        let {
          from: xx,
          to: Hx
        } = rx[hx], Ox = Hx - xx;
        if (Kx <= Ox) return xx + Kx;
        Kx -= Ox
      }
    }

    function cK(xx, Hx) {
      let Ox = 0;
      for (let {
          from: rx,
          to: Kx
        }
        of xx.bN) {
        if (Hx <= Kx) {
          Ox += Hx - rx;
          break
        }
        Ox += Kx - rx
      }
      return Ox / xx.total
    }
    const JK = {
      toDOM: xx => xx,
      fromDOM: xx => xx,
      scale: 1,
      eq(xx) {
        return xx == this
      }
    };

    function tK(xx) {
      let Hx = xx.facet(xO).filter((xx => "function" != typeof xx)),
        Ox = xx.facet(OO).filter((xx => "function" != typeof xx));
      return Ox.length && Hx.push(rx.t.join(Ox)), Hx
    }
    class SK {
      constructor(xx, Hx, Ox) {
        let rx = 0,
          Kx = 0,
          hx = 0;
        this.viewports = Ox.map((Ox => {
          let {
            from: Kx,
            to: hx
          } = Ox, cx = Hx.lineAt(Kx, Rr.ByPos, xx, 0, 0).top, Jx = Hx.lineAt(hx, Rr.ByPos, xx, 0, 0).bottom;
          return rx += Jx - cx, {
            from: Kx,
            to: hx,
            top: cx,
            bottom: Jx,
            domTop: 0,
            domBottom: 0
          }
        })), this.scale = (7e6 - rx) / (Hx.height - rx);
        for (let cx of this.viewports) cx.domTop = hx + (cx.top - Kx) * this.scale, hx = cx.domBottom = cx.domTop + (cx.bottom - cx.top), Kx = cx.bottom
      }
      toDOM(xx) {
        for (let Hx = 0, Ox = 0, rx = 0;; Hx++) {
          let Kx = Hx < this.viewports.length ? this.viewports[Hx] : null;
          if (!Kx || xx < Kx.top) return rx + (xx - Ox) * this.scale;
          if (xx <= Kx.bottom) return Kx.domTop + (xx - Kx.top);
          Ox = Kx.bottom, rx = Kx.domBottom
        }
      }
      fromDOM(xx) {
        for (let Hx = 0, Ox = 0, rx = 0;; Hx++) {
          let Kx = Hx < this.viewports.length ? this.viewports[Hx] : null;
          if (!Kx || xx < Kx.domTop) return Ox + (xx - rx) / this.scale;
          if (xx <= Kx.domBottom) return Kx.top + (xx - Kx.domTop);
          Ox = Kx.bottom, rx = Kx.domBottom
        }
      }
      eq(xx) {
        return xx instanceof SK && (this.scale == xx.scale && this.viewports.length == xx.viewports.length && this.viewports.every(((Hx, Ox) => Hx.from == xx.viewports[Ox].from && Hx.to == xx.viewports[Ox].to)))
      }
    }

    function DK(xx, Hx) {
      if (1 == Hx.scale) return xx;
      let Ox = Hx.toDOM(xx.top),
        rx = Hx.toDOM(xx.bottom);
      return new Er(xx.from, xx.length, Ox, rx - Ox, Array.isArray(xx._content) ? xx._content.map((xx => DK(xx, Hx))) : xx._content)
    }
    const oK = rx.l.define({
        combine: xx => xx.join(" ")
      }),
      iK = rx.l.define({
        combine: xx => xx.indexOf(!0) > -1
      }),
      XK = Kx.c.newName(),
      IK = Kx.c.newName(),
      jK = Kx.c.newName(),
      NK = {
        "&light": "." + IK,
        "&dark": "." + jK
      };

    function AK(xx, Hx, Ox) {
      return new Kx.c(Hx, {
        finish: Hx => /&/.test(Hx) ? Hx.replace(/&\w*/, (Hx => {
          if ("&" == Hx) return xx;
          if (!Ox || !Ox[Hx]) throw new RangeError(`Unsupported selector: ${Hx}`);
          return Ox[Hx]
        })) : xx + " " + Hx
      })
    }
    const fK = AK("." + XK, {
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
      }, NK),
      TK = {
        childList: !0,
        characterData: !0,
        subtree: !0,
        attributes: !0,
        characterDataOldValue: !0
      },
      aK = Wx.ie && Wx.ie_version <= 11;
    class PK {
      constructor(xx) {
        this.view = xx, this.active = !1, this.editContext = null, this.selectionRange = new vx, this.selectionChanged = !1, this.delayedFlush = -1, this.resizeTimeout = -1, this.queue = [], this.delayedAndroidKey = null, this.flushingAndroidKey = -1, this.lastChange = 0, this.scrollTargets = [], this.intersection = null, this.resizeScroll = null, this.intersecting = !1, this.gapIntersection = null, this.gaps = [], this.printQuery = null, this.parentCheck = -1, this.dom = xx.contentDOM, this.observer = new MutationObserver((Hx => {
          for (let xx of Hx) this.queue.push(xx);
          (Wx.ie && Wx.ie_version <= 11 || Wx.ios && xx.composing) && Hx.some((xx => "childList" == xx.type && xx.removedNodes.length || "characterData" == xx.type && xx.oldValue.length > xx.target.nodeValue.length)) ? this.flushSoon() : this.flush()
        })), !window.EditContext || !Wx.android || !1 === xx.constructor.EDIT_CONTEXT || Wx.chrome && Wx.chrome_version < 126 || (this.editContext = new YK(xx), xx.state.facet(BH) && (xx.contentDOM.editContext = this.editContext.editContext)), aK && (this.onCharData = xx => {
          this.queue.push({
            target: xx.target,
            type: "characterData",
            oldValue: xx.prevValue
          }), this.flushSoon()
        }), this.onSelectionChange = this.onSelectionChange.bind(this), this.cW = this.cW.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), "function" == typeof ResizeObserver && (this.resizeScroll = new ResizeObserver((() => {
          var xx;
          (null === (xx = this.view.docView) || void 0 === xx ? void 0 : xx.lastUpdate) < Date.now() - 75 && this.cW()
        })), this.resizeScroll.observe(xx.scrollDOM)), this.addWindowListeners(this.win = xx.win), this.start(), "function" == typeof IntersectionObserver && (this.intersection = new IntersectionObserver((xx => {
          this.parentCheck < 0 && (this.parentCheck = setTimeout(this.listenForScroll.bind(this), 1e3)), xx.length > 0 && xx[xx.length - 1].intersectionRatio > 0 != this.intersecting && (this.intersecting = !this.intersecting, this.intersecting != this.view.inView && this.onScrollChanged(document.createEvent("Event")))
        }), {
          threshold: [0, .001]
        }), this.intersection.observe(this.dom), this.gapIntersection = new IntersectionObserver((xx => {
          xx.length > 0 && xx[xx.length - 1].intersectionRatio > 0 && this.onScrollChanged(document.createEvent("Event"))
        }), {})), this.listenForScroll(), this.readSelectionRange()
      }
      onScrollChanged(xx) {
        this.view.inputState.runHandlers("scroll", xx), this.intersecting && this.view.measure()
      }
      onScroll(xx) {
        this.intersecting && this.flush(!1), this.editContext && this.view.requestMeasure(this.editContext.measureReq), this.onScrollChanged(xx)
      }
      cW() {
        this.resizeTimeout < 0 && (this.resizeTimeout = setTimeout((() => {
          this.resizeTimeout = -1, this.view.requestMeasure()
        }), 50))
      }
      onPrint(xx) {
        ("change" != xx.type && xx.type || xx.matches) && (this.view.viewState.printing = !0, this.view.measure(), setTimeout((() => {
          this.view.viewState.printing = !1, this.view.requestMeasure()
        }), 500))
      }
      updateGaps(xx) {
        if (this.gapIntersection && (xx.length != this.gaps.length || this.gaps.some(((Hx, Ox) => Hx != xx[Ox])))) {
          this.gapIntersection.disconnect();
          for (let Hx of xx) this.gapIntersection.observe(Hx);
          this.gaps = xx
        }
      }
      onSelectionChange(xx) {
        let Hx = this.selectionChanged;
        if (!this.readSelectionRange() || this.delayedAndroidKey) return;
        let {
          view: Ox
        } = this, rx = this.selectionRange;
        if (Ox.state.facet(BH) ? Ox.root.activeElement != this.dom : !Ux(this.dom, rx)) return;
        let Kx = rx.anchorNode && Ox.docView.tile.nearest(rx.anchorNode);
        Kx && Kx.isWidget() && Kx.widget.ignoreEvent(xx) ? Hx || (this.selectionChanged = !1) : (Wx.ie && Wx.ie_version <= 11 || Wx.android && Wx.chrome) && !Ox.state.selection.main.empty && rx.focusNode && Lx(rx.focusNode, rx.focusOffset, rx.anchorNode, rx.anchorOffset) ? this.flushSoon() : this.flush(!1)
      }
      readSelectionRange() {
        let {
          view: xx
        } = this, Hx = Ex(xx.root);
        if (!Hx) return !1;
        let Ox = Wx.safari && 11 == xx.root.nodeType && xx.root.activeElement == this.dom && function(xx, Hx) {
          if (Hx.getComposedRanges) {
            let Ox = Hx.getComposedRanges(xx.root)[0];
            if (Ox) return WK(xx, Ox)
          }
          let Ox = null;

          function rx(xx) {
            xx.preventDefault(), xx.stopImmediatePropagation(), Ox = xx.getTargetRanges()[0]
          }
          return xx.contentDOM.addEventListener("beforeinput", rx, !0), xx.dom.ownerDocument.execCommand("indent"), xx.contentDOM.removeEventListener("beforeinput", rx, !0), Ox ? WK(xx, Ox) : null
        }(this.view, Hx) || Hx;
        if (!Ox || this.selectionRange.eq(Ox)) return !1;
        let rx = Ux(this.dom, Ox);
        return rx && !this.selectionChanged && xx.inputState.lastFocusTime > Date.now() - 200 && xx.inputState.lastTouchTime < Date.now() - 300 && function(xx, Hx) {
          let Ox = Hx.focusNode,
            rx = Hx.focusOffset;
          if (!Ox || Hx.anchorNode != Ox || Hx.anchorOffset != rx) return !1;
          for (rx = Math.min(rx, Zx(Ox));;)
            if (rx) {
              if (1 != Ox.nodeType) return !1;
              let xx = Ox.childNodes[rx - 1];
              "false" == xx.contentEditable ? rx-- : (Ox = xx, rx = Zx(Ox))
            } else {
              if (Ox == xx) return !0;
              rx = Vx(Ox), Ox = Ox.parentNode
            }
        }(this.dom, Ox) ? (this.view.inputState.lastFocusTime = 0, xx.docView.updateSelection(), !1) : (this.selectionRange.setRange(Ox), rx && (this.selectionChanged = !0), !0)
      }
      setSelectionRange(xx, Hx) {
        this.selectionRange.set(xx.node, xx.offset, Hx.node, Hx.offset), this.selectionChanged = !1
      }
      clearSelectionRange() {
        this.selectionRange.set(null, 0, null, 0)
      }
      listenForScroll() {
        this.parentCheck = -1;
        let xx = 0,
          Hx = null;
        for (let Ox = this.dom; Ox;)
          if (1 == Ox.nodeType) !Hx && xx < this.scrollTargets.length && this.scrollTargets[xx] == Ox ? xx++ : Hx || (Hx = this.scrollTargets.slice(0, xx)), Hx && Hx.push(Ox), Ox = Ox.assignedSlot || Ox.parentNode;
          else {
            if (11 != Ox.nodeType) break;
            Ox = Ox.host
          } if (xx < this.scrollTargets.length && !Hx && (Hx = this.scrollTargets.slice(0, xx)), Hx) {
          for (let xx of this.scrollTargets) xx.removeEventListener("scroll", this.onScroll);
          for (let xx of this.scrollTargets = Hx) xx.addEventListener("scroll", this.onScroll)
        }
      }
      ignore(xx) {
        if (!this.active) return xx();
        try {
          return this.stop(), xx()
        } finally {
          this.start(), this.clear()
        }
      }
      start() {
        this.active || (this.observer.observe(this.dom, TK), aK && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.active = !0)
      }
      stop() {
        this.active && (this.active = !1, this.observer.disconnect(), aK && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData))
      }
      clear() {
        this.processRecords(), this.queue.length = 0, this.selectionChanged = !1
      }
      delayAndroidKey(xx, Hx) {
        var Ox;
        if (!this.delayedAndroidKey) {
          let xx = () => {
            let xx = this.delayedAndroidKey;
            if (xx) {
              this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = xx.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && xx.force && KH(this.dom, xx.key, xx.keyCode)
            }
          };
          this.flushingAndroidKey = this.view.win.requestAnimationFrame(xx)
        }
        this.delayedAndroidKey && "Enter" != xx || (this.delayedAndroidKey = {
          key: xx,
          keyCode: Hx,
          force: this.lastChange < Date.now() - 50 || !!(null === (Ox = this.delayedAndroidKey) || void 0 === Ox ? void 0 : Ox.force)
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
        for (let xx of this.observer.takeRecords()) this.queue.push(xx);
        return this.queue
      }
      processRecords() {
        let xx = this.pendingRecords();
        xx.length && (this.queue = []);
        let Hx = -1,
          Ox = -1,
          rx = !1;
        for (let Kx of xx) {
          let xx = this.readMutation(Kx);
          xx && (xx.typeOver && (rx = !0), -1 == Hx ? ({
            from: Hx,
            to: Ox
          } = xx) : (Hx = Math.min(xx.from, Hx), Ox = Math.max(xx.to, Ox)))
        }
        return {
          from: Hx,
          to: Ox,
          typeOver: rx
        }
      }
      readChange() {
        let {
          from: xx,
          to: Hx,
          typeOver: Ox
        } = this.processRecords(), rx = this.selectionChanged && Ux(this.dom, this.selectionRange);
        if (xx < 0 && !rx) return null;
        xx > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
        let Kx = new Or(this.view, xx, Hx, Ox);
        return this.view.docView.domChanged = {
          newSel: Kx.newSel ? Kx.newSel.main : null
        }, Kx
      }
      flush() {
        let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.delayedFlush >= 0 || this.delayedAndroidKey) return !1;
        xx && this.readSelectionRange();
        let Hx = this.readChange();
        if (!Hx) return this.view.requestMeasure(), !1;
        let Ox = this.view.state,
          rx = Kr(this.view, Hx);
        return this.view.state == Ox && (Hx.domChanged || Hx.newSel && !Jr(this.view.state.selection, Hx.newSel.main)) && this.view.update([]), rx
      }
      readMutation(xx) {
        let Hx = this.view.docView.tile.nearest(xx.target);
        if (!Hx || Hx.isWidget()) return null;
        if (Hx.markDirty("attributes" == xx.type), "childList" == xx.type) {
          let Ox = zK(Hx, xx.previousSibling || xx.target.previousSibling, -1),
            rx = zK(Hx, xx.nextSibling || xx.target.nextSibling, 1);
          return {
            from: Ox ? Hx.posAfter(Ox) : Hx.posAtStart,
            to: rx ? Hx.posBefore(rx) : Hx.posAtEnd,
            typeOver: !1
          }
        }
        return "characterData" == xx.type ? {
          from: Hx.posAtStart,
          to: Hx.posAtEnd,
          typeOver: xx.target.nodeValue == xx.oldValue
        } : null
      }
      setWindow(xx) {
        xx != this.win && (this.removeWindowListeners(this.win), this.win = xx, this.addWindowListeners(this.win))
      }
      addWindowListeners(xx) {
        xx.addEventListener("resize", this.cW), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : xx.addEventListener("beforeprint", this.onPrint), xx.addEventListener("scroll", this.onScroll), xx.document.addEventListener("selectionchange", this.onSelectionChange)
      }
      removeWindowListeners(xx) {
        xx.removeEventListener("scroll", this.onScroll), xx.removeEventListener("resize", this.cW), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : xx.removeEventListener("beforeprint", this.onPrint), xx.document.removeEventListener("selectionchange", this.onSelectionChange)
      }
      update(xx) {
        this.editContext && (this.editContext.update(xx), xx.startState.facet(BH) != xx.state.facet(BH) && (xx.view.contentDOM.editContext = xx.state.facet(BH) ? this.editContext.editContext : null))
      }
      destroy() {
        var xx, Hx, Ox;
        this.stop(), null === (xx = this.intersection) || void 0 === xx || xx.disconnect(), null === (Hx = this.gapIntersection) || void 0 === Hx || Hx.disconnect(), null === (Ox = this.resizeScroll) || void 0 === Ox || Ox.disconnect();
        for (let rx of this.scrollTargets) rx.removeEventListener("scroll", this.onScroll);
        this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null, this.editContext.destroy())
      }
    }

    function zK(xx, Hx, Ox) {
      for (; Hx;) {
        let rx = iO.get(Hx);
        if (rx && rx.parent == xx) return rx;
        let Kx = Hx.parentNode;
        Hx = Kx != xx.dom ? Kx : Ox > 0 ? Hx.nextSibling : Hx.previousSibling
      }
      return null
    }

    function WK(xx, Hx) {
      let Ox = Hx.startContainer,
        rx = Hx.startOffset,
        Kx = Hx.endContainer,
        hx = Hx.endOffset,
        cx = xx.docView.domAtPos(xx.state.selection.main.anchor, 1);
      return Lx(cx.node, cx.offset, Kx, hx) && ([Ox, rx, Kx, hx] = [Kx, hx, Ox, rx]), {
        anchorNode: Ox,
        anchorOffset: rx,
        focusNode: Kx,
        focusOffset: hx
      }
    }
    class YK {
      constructor(xx) {
        this.from = 0, this.to = 0, this.pendingContextChange = null, this.handlers = Object.create(null), this.composing = null, this.resetRange(xx.state);
        let Hx = this.editContext = new window.EditContext({
          text: xx.state.doc.sliceString(this.from, this.to),
          selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, xx.state.selection.main.anchor))),
          selectionEnd: this.toContextPos(xx.state.selection.main.head)
        });
        this.handlers.textupdate = Ox => {
          let Kx = xx.state.selection.main,
            {
              anchor: hx,
              head: cx
            } = Kx,
            Jx = this.toEditorPos(Ox.updateRangeStart),
            tx = this.toEditorPos(Ox.updateRangeEnd);
          xx.inputState.composing >= 0 && !this.composing && (this.composing = {
            contextBase: Ox.updateRangeStart,
            editorBase: Jx,
            drifted: !1
          });
          let Sx = tx - Jx > Ox.text.length;
          Jx == this.from && hx < this.from ? Jx = hx : tx == this.to && hx > this.to && (tx = hx);
          let Dx = cr(xx.state.sliceDoc(Jx, tx), Ox.text, (Sx ? Kx.from : Kx.to) - Jx, Sx ? "end" : null);
          if (!Dx) {
            let Hx = rx.h.single(this.toEditorPos(Ox.selectionStart), this.toEditorPos(Ox.selectionEnd));
            return void(Jr(Hx, Kx) || xx.dispatch({
              selection: Hx,
              userEvent: "select"
            }))
          }
          let ox = {
            from: Dx.from + Jx,
            to: Dx.toA + Jx,
            insert: rx.A.of(Ox.text.slice(Dx.from, Dx.toB).split("\n"))
          };
          if ((Wx.mac || Wx.android) && ox.from == cx - 1 && /^\. ?$/.test(Ox.text) && "off" == xx.contentDOM.getAttribute("autocorrect") && (ox = {
              from: Jx,
              to: tx,
              insert: rx.A.of([Ox.text.replace(".", " ")])
            }), this.pendingContextChange = ox, !xx.state.readOnly) {
            let Hx = this.to - this.from + (ox.to - ox.from + ox.insert.length);
            hr(xx, ox, rx.h.single(this.toEditorPos(Ox.selectionStart, Hx), this.toEditorPos(Ox.selectionEnd, Hx)))
          }
          this.pendingContextChange && (this.revertPending(xx.state), this.setSelection(xx.state)), ox.from < ox.to && !ox.insert.length && xx.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(Hx.text.slice(Math.max(0, Ox.updateRangeStart - 1), Math.min(Hx.text.length, Ox.updateRangeStart + 1))) && this.handlers.compositionend(Ox)
        }, this.handlers.characterboundsupdate = Ox => {
          let rx = [],
            Kx = null;
          for (let Hx = this.toEditorPos(Ox.rangeStart), hx = this.toEditorPos(Ox.rangeEnd); Hx < hx; Hx++) {
            let Ox = xx.coordsForChar(Hx);
            Kx = Ox && new DOMRect(Ox.left, Ox.top, Ox.right - Ox.left, Ox.bottom - Ox.top) || Kx || new DOMRect, rx.push(Kx)
          }
          Hx.updateCharacterBounds(Ox.rangeStart, rx)
        }, this.handlers.textformatupdate = Hx => {
          let Ox = [];
          for (let xx of Hx.getTextFormats()) {
            let Hx = xx.underlineStyle,
              rx = xx.underlineThickness;
            if (!/none/i.test(Hx) && !/none/i.test(rx)) {
              let Kx = this.toEditorPos(xx.rangeStart),
                hx = this.toEditorPos(xx.rangeEnd);
              if (Kx < hx) {
                let xx = `text-decoration: underline ${/^[a-z]/.test(Hx)?Hx+" ":"Dashed"==Hx?"dashed ":"Squiggle"==Hx?"wavy ":""}${/thin/i.test(rx)?1:2}px`;
                Ox.push(Qx.mark({
                  attributes: {
                    style: xx
                  }
                }).range(Kx, hx))
              }
            }
          }
          xx.dispatch({
            effects: VH.of(Qx.set(Ox))
          })
        }, this.handlers.compositionstart = () => {
          xx.inputState.composing < 0 && (xx.inputState.composing = 0, xx.inputState.compositionFirstChange = !0)
        }, this.handlers.compositionend = () => {
          if (xx.inputState.composing = -1, xx.inputState.compositionFirstChange = null, this.composing) {
            let {
              drifted: Hx
            } = this.composing;
            this.composing = null, Hx && this.reset(xx.state)
          }
        };
        for (let Ox in this.handlers) Hx.addEventListener(Ox, this.handlers[Ox]);
        this.measureReq = {
          read: xx => {
            this.editContext.updateControlBounds(xx.contentDOM.getBoundingClientRect());
            let Hx = Ex(xx.root);
            Hx && Hx.rangeCount && this.editContext.updateSelectionBounds(Hx.getRangeAt(0).getBoundingClientRect())
          }
        }
      }
      applyEdits(xx) {
        let Hx = 0,
          Ox = !1,
          rx = this.pendingContextChange;
        return xx.changes.iterChanges(((Kx, hx, cx, Jx, tx) => {
          if (Ox) return;
          let Sx = tx.length - (hx - Kx);
          if (rx && hx >= rx.to) {
            if (rx.from == Kx && rx.to == hx && rx.insert.eq(tx)) return rx = this.pendingContextChange = null, Hx += Sx, void(this.to += Sx);
            rx = null, this.revertPending(xx.state)
          }
          if (Kx += Hx, (hx += Hx) <= this.from) this.from += Sx, this.to += Sx;
          else if (Kx < this.to) {
            if (Kx < this.from || hx > this.to || this.to - this.from + tx.length > 3e4) return void(Ox = !0);
            this.editContext.updateText(this.toContextPos(Kx), this.toContextPos(hx), tx.toString()), this.to += Sx
          }
          Hx += Sx
        })), rx && !Ox && this.revertPending(xx.state), !Ox
      }
      update(xx) {
        let Hx = this.pendingContextChange,
          Ox = xx.startState.selection.main;
        this.composing && (this.composing.drifted || !xx.changes.touchesRange(Ox.from, Ox.to) && xx.transactions.some((xx => !xx.isUserEvent("input.type") && xx.changes.touchesRange(this.from, this.to)))) ? (this.composing.drifted = !0, this.composing.editorBase = xx.changes.mapPos(this.composing.editorBase)) : this.applyEdits(xx) && this.rangeIsValid(xx.state) ? (xx.docChanged || xx.selectionSet || Hx) && this.setSelection(xx.state) : (this.pendingContextChange = null, this.reset(xx.state)), (xx.geometryChanged || xx.docChanged || xx.selectionSet) && xx.view.requestMeasure(this.measureReq)
      }
      resetRange(xx) {
        let {
          head: Hx
        } = xx.selection.main;
        this.from = Math.max(0, Hx - 1e4), this.to = Math.min(xx.doc.length, Hx + 1e4)
      }
      reset(xx) {
        this.resetRange(xx), this.editContext.updateText(0, this.editContext.text.length, xx.doc.sliceString(this.from, this.to)), this.setSelection(xx)
      }
      revertPending(xx) {
        let Hx = this.pendingContextChange;
        this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(Hx.from), this.toContextPos(Hx.from + Hx.insert.length), xx.doc.sliceString(Hx.from, Hx.to))
      }
      setSelection(xx) {
        let {
          main: Hx
        } = xx.selection, Ox = this.toContextPos(Math.max(this.from, Math.min(this.to, Hx.anchor))), rx = this.toContextPos(Hx.head);
        this.editContext.selectionStart == Ox && this.editContext.selectionEnd == rx || this.editContext.updateSelection(Ox, rx)
      }
      rangeIsValid(xx) {
        let {
          head: Hx
        } = xx.selection.main;
        return !(this.from > 0 && Hx - this.from < 500 || this.to < xx.doc.length && this.to - Hx < 500 || this.to - this.from > 3e4)
      }
      toEditorPos(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.to - this.from;
        xx = Math.min(xx, Hx);
        let Ox = this.composing;
        return Ox && Ox.drifted ? Ox.editorBase + (xx - Ox.contextBase) : xx + this.from
      }
      toContextPos(xx) {
        let Hx = this.composing;
        return Hx && Hx.drifted ? Hx.contextBase + (xx - Hx.editorBase) : xx - this.from
      }
      destroy() {
        for (let xx in this.handlers) this.editContext.removeEventListener(xx, this.handlers[xx])
      }
    }
    class FK {
      get state() {
        return this.viewState.state
      }
      get viewport() {
        return this.viewState.viewport
      }
      get pHx() {
        return this.viewState.pHx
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
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var Hx;
        this.plugins = [], this.pluginMap = new Map, this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.contentDOM = document.createElement("div"), this.scrollDOM = document.createElement("div"), this.scrollDOM.tabIndex = -1, this.scrollDOM.className = "cm-scroller", this.scrollDOM.appendChild(this.contentDOM), this.announceDOM = document.createElement("div"), this.announceDOM.className = "cm-announced", this.announceDOM.setAttribute("aria-live", "polite"), this.dom = document.createElement("div"), this.dom.appendChild(this.announceDOM), this.dom.appendChild(this.scrollDOM), xx.parent && xx.parent.appendChild(this.dom);
        let {
          dispatch: Ox
        } = xx;
        this.dispatchTransactions = xx.dispatchTransactions || Ox && (xx => xx.forEach((xx => Ox(xx, this)))) || (xx => this.update(xx)), this.dispatch = this.dispatch.bind(this), this._root = xx.root || function(xx) {
          for (; xx;) {
            if (xx && (9 == xx.nodeType || 11 == xx.nodeType && xx.host)) return xx;
            xx = xx.assignedSlot || xx.parentNode
          }
          return null
        }(xx.parent) || document, this.viewState = new rK(this, xx.state || rx.k.create(xx)), xx.scrollTo && xx.scrollTo.is(LH) && (this.viewState.scrollTarget = xx.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(gH).map((xx => new kH(xx)));
        for (let rx of this.plugins) rx.update(this);
        this.observer = new PK(this), this.inputState = new tr(this), this.inputState.ensureHandlers(this.plugins), this.docView = new lO(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), (null === (Hx = document.fonts) || void 0 === Hx ? void 0 : Hx.ready) && document.fonts.ready.then((() => {
          this.viewState.mustMeasureContent = "refresh", this.requestMeasure()
        }))
      }
      dispatch() {
        for (var xx = arguments.length, Hx = new Array(xx), Ox = 0; Ox < xx; Ox++) Hx[Ox] = arguments[Ox];
        let Kx = 1 == Hx.length && Hx[0] instanceof rx.D ? Hx : 1 == Hx.length && Array.isArray(Hx[0]) ? Hx[0] : [this.state.update(...Hx)];
        this.dispatchTransactions(Kx, this)
      }
      update(xx) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.update are not allowed while an update is in progress");
        let Hx, Ox = !1,
          Kx = !1,
          hx = this.state;
        for (let rx of xx) {
          if (rx.startState != hx) throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
          hx = rx.state
        }
        if (this.destroyed) return void(this.viewState.state = hx);
        let cx = this.hasFocus,
          Jx = 0,
          tx = null;
        xx.some((xx => xx.annotation(br))) ? (this.inputState.notifiedFocused = cx, Jx = 1) : cx != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = cx, tx = Mr(hx, cx), tx || (Jx = 1));
        let Sx = this.observer.delayedAndroidKey,
          Dx = null;
        if (Sx ? (this.observer.clearDelayedAndroidKey(), Dx = this.observer.readChange(), (Dx && !this.state.doc.eq(hx.doc) || !this.state.selection.eq(hx.selection)) && (Dx = null)) : this.observer.clear(), hx.facet(rx.k.phrases) != this.state.facet(rx.k.phrases)) return this.setState(hx);
        Hx = DO.create(this, hx, xx), Hx.flags |= Jx;
        let ox = this.viewState.scrollTarget;
        try {
          this.updateState = 2;
          for (let Hx of xx) {
            if (ox && (ox = ox.map(Hx.changes)), Hx.scrollIntoView) {
              let {
                main: xx
              } = Hx.state.selection, {
                x: Ox,
                y: Kx
              } = this.state.facet(FK.cursorScrollMargin);
              ox = new qH(xx.empty ? xx : rx.h.cursor(xx.head, xx.head > xx.anchor ? -1 : 1), "nearest", "nearest", Kx, Ox)
            }
            for (let xx of Hx.effects) xx.is(LH) && (ox = xx.value.clip(this.state))
          }
          this.viewState.update(Hx, ox), this.bidiCache = GK.update(this.bidiCache, Hx.changes), Hx.empty || (this.updatePlugins(Hx), this.inputState.update(Hx)), Ox = this.docView.update(Hx), this.state.facet(tO) != this.styleModules && this.mountStyles(), Kx = this.updateAttrs(), this.showAnnouncements(xx), this.docView.updateSelection(Ox, xx.some((xx => xx.isUserEvent("select.pointer"))))
        } finally {
          this.updateState = 0
        }
        if (Hx.startState.facet(oK) != Hx.state.facet(oK) && (this.viewState.mustMeasureContent = !0), (Ox || Kx || ox || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), Ox && this.docViewUpdate(), !Hx.empty)
          for (let rx of this.state.facet(sH)) try {
            rx(Hx)
          } catch (ix) {
            wH(this.state, ix, "update listener")
          }(tx || Dx) && Promise.resolve().then((() => {
            tx && this.state == tx.startState && this.dispatch(tx), Dx && !Kr(this, Dx) && Sx.force && KH(this.contentDOM, Sx.key, Sx.keyCode)
          }))
      }
      setState(xx) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
        if (this.destroyed) return void(this.viewState.state = xx);
        this.updateState = 2;
        let Hx = this.hasFocus;
        try {
          for (let xx of this.plugins) xx.destroy(this);
          this.viewState = new rK(this, xx), this.plugins = xx.facet(gH).map((xx => new kH(xx))), this.pluginMap.clear();
          for (let xx of this.plugins) xx.update(this);
          this.docView.destroy(), this.docView = new lO(this), this.inputState.ensureHandlers(this.plugins), this.mountStyles(), this.updateAttrs(), this.bidiCache = []
        } finally {
          this.updateState = 0
        }
        Hx && this.focus(), this.requestMeasure()
      }
      updatePlugins(xx) {
        let Hx = xx.startState.facet(gH),
          Ox = xx.state.facet(gH);
        if (Hx != Ox) {
          let rx = [];
          for (let Kx of Ox) {
            let Ox = Hx.indexOf(Kx);
            if (Ox < 0) rx.push(new kH(Kx));
            else {
              let Hx = this.plugins[Ox];
              Hx.mustUpdate = xx, rx.push(Hx)
            }
          }
          for (let Hx of this.plugins) Hx.mustUpdate != xx && Hx.destroy(this);
          this.plugins = rx, this.pluginMap.clear()
        } else
          for (let rx of this.plugins) rx.mustUpdate = xx;
        for (let rx = 0; rx < this.plugins.length; rx++) this.plugins[rx].update(this);
        Hx != Ox && this.inputState.ensureHandlers(this.plugins)
      }
      docViewUpdate() {
        for (let Hx of this.plugins) {
          let Ox = Hx.value;
          if (Ox && Ox.docViewUpdate) try {
            Ox.docViewUpdate(this)
          } catch (xx) {
            wH(this.state, xx, "doc view update listener")
          }
        }
      }
      measure() {
        let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.destroyed) return;
        if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) return this.measureScheduled = -1, void this.requestMeasure();
        this.measureScheduled = 0, xx && this.observer.forceFlush();
        let Hx = null,
          Ox = this.viewState.scrollParent,
          rx = this.viewState.getScrollOffset(),
          {
            scrollAnchorPos: Kx,
            scrollAnchorHeight: hx
          } = this.viewState;
        Math.abs(rx - this.viewState.scrollOffset) > 1 && (hx = -1), this.viewState.scrollAnchorHeight = -1;
        try {
          for (let xx = 0;; xx++) {
            if (hx < 0)
              if (hH(Ox || this.win)) Kx = -1, hx = this.viewState.heightMap.height;
              else {
                let xx = this.viewState.scrollAnchorAt(rx);
                Kx = xx.from, hx = xx.top
              } this.updateState = 1;
            let Jx = this.viewState.measure();
            if (!Jx && !this.measureRequests.length && null == this.viewState.scrollTarget) break;
            if (xx > 5) {
              console.warn(this.measureRequests.length ? "Measure loop restarted more than 5 times" : "Viewport failed to stabilize");
              break
            }
            let tx = [];
            4 & Jx || ([this.measureRequests, tx] = [tx, this.measureRequests]);
            let Sx = tx.map((xx => {
                try {
                  return xx.read(this)
                } catch (Hx) {
                  return wH(this.state, Hx), dK
                }
              })),
              Dx = DO.create(this, this.state, []),
              ox = !1;
            Dx.flags |= Jx, Hx ? Hx.flags |= Jx : Hx = Dx, this.updateState = 2, Dx.empty || (this.updatePlugins(Dx), this.inputState.update(Dx), this.updateAttrs(), ox = this.docView.update(Dx), ox && this.docViewUpdate());
            for (let xx = 0; xx < tx.length; xx++)
              if (Sx[xx] != dK) try {
                let Hx = tx[xx];
                Hx.write && Hx.write(Sx[xx], this)
              } catch (cx) {
                wH(this.state, cx)
              }
            if (ox && this.docView.updateSelection(!0), !Dx.viewportChanged && 0 == this.measureRequests.length) {
              if (this.viewState.editorHeight) {
                if (this.viewState.scrollTarget) {
                  this.docView.scrollIntoView(this.viewState.scrollTarget), this.viewState.scrollTarget = null, hx = -1;
                  continue
                } {
                  let xx = ((Kx < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(Kx).top) - hx) / this.scaleY;
                  if ((xx > 1 || xx < -1) && (Ox == this.scrollDOM || this.hasFocus || Math.max(this.inputState.lastWheelEvent, this.inputState.lastTouchTime) > Date.now() - 100)) {
                    rx += xx, Ox ? Ox.scrollTop += xx : this.win.scrollBy(0, xx), hx = -1;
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
        if (Hx && !Hx.empty)
          for (let Jx of this.state.facet(sH)) Jx(Hx)
      }
      get themeClasses() {
        return XK + " " + (this.state.facet(iK) ? jK : IK) + " " + this.state.facet(oK)
      }
      updateAttrs() {
        let xx = bK(this, yH, {
            class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
          }),
          Hx = {
            spellcheck: "false",
            autocorrect: "off",
            autocapitalize: "off",
            writingsuggestions: "false",
            translate: "no",
            contenteditable: this.state.facet(BH) ? "true" : "false",
            class: "cm-content",
            style: `${Wx.tabSize}: ${this.state.tabSize}`,
            role: "textbox",
            "aria-multiline": "true"
          };
        this.state.readOnly && (Hx["aria-readonly"] = "true"), bK(this, vH, Hx);
        let Ox = this.observer.ignore((() => {
          let Ox = dx(this.contentDOM, this.contentAttrs, Hx),
            rx = dx(this.dom, this.editorAttrs, xx);
          return Ox || rx
        }));
        return this.editorAttrs = xx, this.contentAttrs = Hx, Ox
      }
      showAnnouncements(xx) {
        let Hx = !0;
        for (let Ox of xx)
          for (let xx of Ox.effects)
            if (xx.is(FK.announce)) {
              Hx && (this.announceDOM.textContent = ""), Hx = !1, this.announceDOM.appendChild(document.createElement("div")).textContent = xx.value
            }
      }
      mountStyles() {
        this.styleModules = this.state.facet(tO);
        let xx = this.state.facet(FK.cspNonce);
        Kx.c.mount(this.root, this.styleModules.concat(fK).reverse(), xx ? {
          nonce: xx
        } : void 0)
      }
      readMeasured() {
        if (2 == this.updateState) throw new Error("Reading the editor layout isn't allowed during an update");
        0 == this.updateState && this.measureScheduled > -1 && this.measure(!1)
      }
      requestMeasure(xx) {
        if (this.measureScheduled < 0 && (this.measureScheduled = this.win.requestAnimationFrame((() => this.measure()))), xx) {
          if (this.measureRequests.indexOf(xx) > -1) return;
          if (null != xx.key)
            for (let Hx = 0; Hx < this.measureRequests.length; Hx++)
              if (this.measureRequests[Hx].key === xx.key) return void(this.measureRequests[Hx] = xx);
          this.measureRequests.push(xx)
        }
      }
      plugin(xx) {
        let Hx = this.pluginMap.get(xx);
        return (void 0 === Hx || Hx && Hx.plugin != xx) && this.pluginMap.set(xx, Hx = this.plugins.find((Hx => Hx.plugin == xx)) || null), Hx && Hx.update(this).value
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
      elementAtHeight(xx) {
        return this.readMeasured(), this.viewState.elementAtHeight(xx)
      }
      lineBlockAtHeight(xx) {
        return this.readMeasured(), this.viewState.lineBlockAtHeight(xx)
      }
      get viewportLineBlocks() {
        return this.viewState.viewportLines
      }
      lineBlockAt(xx) {
        return this.viewState.lineBlockAt(xx)
      }
      get contentHeight() {
        return this.viewState.contentHeight
      }
      moveByChar(xx, Hx, Ox) {
        return BO(this, xx, LO(this, xx, Hx, Ox))
      }
      moveByGroup(xx, Hx) {
        return BO(this, xx, LO(this, xx, Hx, (Hx => function(xx, Hx, Ox) {
          let Kx = xx.state.charCategorizer(Hx),
            hx = Kx(Ox);
          return xx => {
            let Hx = Kx(xx);
            return hx == rx.g.Space && (hx = Hx), hx == Hx
          }
        }(this, xx.head, Hx))))
      }
      visualLineSide(xx, Hx) {
        let Ox = this.bidiSpans(xx),
          Kx = this.textDirectionAt(xx.from),
          hx = Ox[Hx ? Ox.length - 1 : 0];
        return rx.h.cursor(hx.side(Hx, Kx) + xx.from, hx.forward(!Hx, Kx) ? 1 : -1)
      }
      moveToLineBoundary(xx, Hx) {
        return function(xx, Hx, Ox, Kx) {
          let hx = qO(xx, Hx.head, Hx.assoc || -1),
            cx = Kx && hx.type == Mx.Text && (xx.lineWrapping || hx.widgetLineBreaks) ? xx.coordsAtPos(Hx.assoc < 0 && Hx.head > hx.from ? Hx.head - 1 : Hx.head) : null;
          if (cx) {
            let Hx = xx.dom.getBoundingClientRect(),
              Kx = xx.textDirectionAt(hx.from),
              Jx = xx.posAtCoords({
                x: Ox == (Kx == SH.LTR) ? Hx.right - 1 : Hx.left + 1,
                y: (cx.top + cx.bottom) / 2
              });
            if (null != Jx) return rx.h.cursor(Jx, Ox ? -1 : 1)
          }
          return rx.h.cursor(Ox ? hx.to : hx.from, Ox ? -1 : 1)
        }(this, xx, Hx, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2])
      }
      moveVertically(xx, Hx, Ox) {
        return BO(this, xx, function(xx, Hx, Ox, Kx) {
          let hx = Hx.head,
            cx = Ox ? 1 : -1;
          if (hx == (Ox ? xx.state.doc.length : 0)) return rx.h.cursor(hx, Hx.assoc);
          let Jx, tx = Hx.goalColumn,
            Sx = xx.contentDOM.getBoundingClientRect(),
            Dx = xx.coordsAtPos(hx, Hx.assoc || ((Hx.empty ? Ox : Hx.head == Hx.from) ? 1 : -1)),
            ox = xx.documentTop;
          if (Dx) null == tx && (tx = Dx.left - Sx.left), Jx = cx < 0 ? Dx.top : Dx.bottom;
          else {
            let Hx = xx.viewState.lineBlockAt(hx);
            null == tx && (tx = Math.min(Sx.right - Sx.left, xx.defaultCharacterWidth * (hx - Hx.from))), Jx = (cx < 0 ? Hx.top : Hx.bottom) + ox
          }
          let ix = Sx.left + tx,
            Xx = xx.viewState.heightOracle.textHeight >> 1,
            Ix = null !== Kx && void 0 !== Kx ? Kx : Xx;
          for (let jx = 0;; jx += Xx) {
            let Hx = Jx + (Ix + jx) * cx,
              Kx = gO(xx, {
                x: ix,
                y: Hx
              }, !1, cx);
            if (Ox ? Hx > Sx.bottom : Hx < Sx.top) return rx.h.cursor(Kx.pos, Kx.assoc);
            let hx = xx.coordsAtPos(Kx.pos, Kx.assoc),
              Dx = hx ? (hx.top + hx.bottom) / 2 : 0;
            if (!hx || (Ox ? Dx > Jx : Dx < Jx)) return rx.h.cursor(Kx.pos, Kx.assoc, void 0, tx)
          }
        }(this, xx, Hx, Ox))
      }
      domAtPos(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return this.docView.domAtPos(xx, Hx)
      }
      posAtDOM(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.docView.posFromDOM(xx, Hx)
      }
      posAtCoords(xx) {
        let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this.readMeasured();
        let Ox = gO(this, xx, Hx);
        return Ox && Ox.pos
      }
      posAndSideAtCoords(xx) {
        let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return this.readMeasured(), gO(this, xx, Hx)
      }
      coordsAtPos(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.readMeasured();
        let Ox = this.docView.coordsAt(xx, Hx);
        if (!Ox || Ox.left == Ox.right) return Ox;
        let rx = this.state.doc.lineAt(xx),
          Kx = this.bidiSpans(rx);
        return gx(Ox, Kx[TH.find(Kx, xx - rx.from, -1, Hx)].dir == SH.LTR == Hx > 0)
      }
      coordsForChar(xx) {
        return this.readMeasured(), this.docView.coordsForChar(xx)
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
      textDirectionAt(xx) {
        return !this.state.facet(EH) || xx < this.viewport.from || xx > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(xx))
      }
      get lineWrapping() {
        return this.viewState.heightOracle.lineWrapping
      }
      bidiSpans(xx) {
        if (xx.length > uK) return FH(xx.length);
        let Hx, Ox = this.textDirectionAt(xx.from);
        for (let Kx of this.bidiCache)
          if (Kx.from == xx.from && Kx.dir == Ox && (Kx.fresh || aH(Kx.isolates, Hx = hO(this, xx)))) return Kx.order;
        Hx || (Hx = hO(this, xx));
        let rx = YH(xx.text, Ox, Hx);
        return this.bidiCache.push(new GK(xx.from, xx.to, Ox, Hx, !0, rx)), rx
      }
      get hasFocus() {
        var xx;
        return (this.dom.ownerDocument.hasFocus() || Wx.safari && (null === (xx = this.inputState) || void 0 === xx ? void 0 : xx.lastContextMenu) > Date.now() - 3e4) && this.root.activeElement == this.contentDOM
      }
      focus() {
        this.observer.ignore((() => {
          OH(this.contentDOM), this.docView.updateSelection()
        }))
      }
      setRoot(xx) {
        this._root != xx && (this._root = xx, this.observer.setWindow((9 == xx.nodeType ? xx : xx.ownerDocument).defaultView || window), this.mountStyles())
      }
      destroy() {
        this.root.activeElement == this.contentDOM && this.contentDOM.blur();
        for (let xx of this.plugins) xx.destroy(this);
        this.plugins = [], this.inputState.destroy(), this.docView.destroy(), this.dom.remove(), this.observer.destroy(), this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.destroyed = !0
      }
      static scrollIntoView(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var Ox, Kx, hx, cx;
        return LH.of(new qH("number" == typeof xx ? rx.h.cursor(xx) : xx, null !== (Ox = Hx.y) && void 0 !== Ox ? Ox : "nearest", null !== (Kx = Hx.x) && void 0 !== Kx ? Kx : "nearest", null !== (hx = Hx.yMargin) && void 0 !== hx ? hx : 5, null !== (cx = Hx.xMargin) && void 0 !== cx ? cx : 5))
      }
      scrollSnapshot() {
        let {
          scrollTop: xx,
          scrollLeft: Hx
        } = this.scrollDOM, Ox = this.viewState.scrollAnchorAt(xx);
        return LH.of(new qH(rx.h.cursor(Ox.from), "start", "start", Ox.top - xx, Hx, !0))
      }
      setTabFocusMode(xx) {
        null == xx ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : "boolean" == typeof xx ? this.inputState.tabFocusMode = xx ? 0 : -1 : 0 != this.inputState.tabFocusMode && (this.inputState.tabFocusMode = Date.now() + xx)
      }
      static domEventHandlers(xx) {
        return CH.define((() => ({})), {
          eventHandlers: xx
        })
      }
      static domEventObservers(xx) {
        return CH.define((() => ({})), {
          eventObservers: xx
        })
      }
      static theme(xx, Hx) {
        let Ox = Kx.c.newName(),
          rx = [oK.of(Ox), tO.of(AK(`.${Ox}`, xx))];
        return Hx && Hx.dark && rx.push(iK.of(!0)), rx
      }
      static baseTheme(xx) {
        return rx.q.lowest(tO.of(AK("." + XK, xx, NK)))
      }
      static findFromDOM(xx) {
        var Hx;
        let Ox = xx.querySelector(".cm-content"),
          rx = Ox && iO.get(Ox) || iO.get(xx);
        return (null === (Hx = null === rx || void 0 === rx ? void 0 : rx.root) || void 0 === Hx ? void 0 : Hx.view) || null
      }
    }
    FK.styleModule = tO, FK.inputHandler = nH, FK.clipboardInputFilter = eH, FK.clipboardOutputFilter = pH, FK.scrollHandler = UH, FK.focusChangeEffect = lH, FK.perLineTextDirection = EH, FK.exceptionSink = mH, FK.updateListener = sH, FK.editable = BH, FK.mouseSelectionStyle = QH, FK.dragMovesSelection = MH, FK.clickAddsSelectionRange = bH, FK.tO = xO, FK.blockWrappers = HO, FK.outerDecorations = OO, FK.atomicRanges = rO, FK.bidiIsolatedRanges = KO, FK.cursorScrollMargin = rx.l.define({
      combine: xx => {
        let Hx = 5,
          Ox = 5;
        for (let rx of xx) "number" == typeof rx ? Hx = Ox = rx : ({
          x: Hx,
          y: Ox
        } = rx);
        return {
          x: Hx,
          y: Ox
        }
      }
    }), FK.scrollMargins = cO, FK.darkTheme = iK, FK.cspNonce = rx.l.define({
      combine: xx => xx.length ? xx[0] : ""
    }), FK.contentAttributes = vH, FK.editorAttributes = yH, FK.lineWrapping = FK.contentAttributes.of({
      class: "cm-lineWrapping"
    }), FK.announce = rx.y.define();
    const uK = 4096,
      dK = {};
    class GK {
      constructor(xx, Hx, Ox, rx, Kx, hx) {
        this.from = xx, this.to = Hx, this.dir = Ox, this.isolates = rx, this.fresh = Kx, this.order = hx
      }
      static update(xx, Hx) {
        if (Hx.empty && !xx.some((xx => xx.fresh))) return xx;
        let Ox = [],
          rx = xx.length ? xx[xx.length - 1].dir : SH.LTR;
        for (let Kx = Math.max(0, xx.length - 10); Kx < xx.length; Kx++) {
          let hx = xx[Kx];
          hx.dir != rx || Hx.touchesRange(hx.from, hx.to) || Ox.push(new GK(Hx.mapPos(hx.from, 1), Hx.mapPos(hx.to, -1), hx.dir, hx.isolates, !1, hx.order))
        }
        return Ox
      }
    }

    function bK(xx, Hx, Ox) {
      for (let rx = xx.state.facet(Hx), Kx = rx.length - 1; Kx >= 0; Kx--) {
        let Hx = rx[Kx],
          hx = "function" == typeof Hx ? Hx(xx) : Hx;
        hx && Yx(hx, Ox)
      }
      return Ox
    }
    const MK = Wx.mac ? "mac" : Wx.windows ? "win" : Wx.linux ? "linux" : "key";

    function QK(xx, Hx, Ox) {
      return Hx.altKey && (xx = "Alt-" + xx), Hx.ctrlKey && (xx = "Ctrl-" + xx), Hx.metaKey && (xx = "Meta-" + xx), !1 !== Ox && Hx.shiftKey && (xx = "Shift-" + xx), xx
    }
    const mK = rx.q.default(FK.domEventHandlers({
        keydown: (xx, Hx) => UK(lK(Hx.state), xx, Hx, "editor")
      })),
      sK = rx.l.define({
        enables: mK
      }),
      nK = new WeakMap;

    function lK(xx) {
      let Hx = xx.facet(sK),
        Ox = nK.get(Hx);
      return Ox || nK.set(Hx, Ox = function(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MK,
          Ox = Object.create(null),
          rx = Object.create(null),
          Kx = (xx, Hx) => {
            let Ox = rx[xx];
            if (null == Ox) rx[xx] = Hx;
            else if (Ox != Hx) throw new Error("Key binding " + xx + " is used both as a regular binding and as a multi-stroke prefix")
          },
          hx = (xx, rx, hx, cx, Jx) => {
            var tx, Sx;
            let Dx = Ox[xx] || (Ox[xx] = Object.create(null)),
              ox = rx.split(/ (?!$)/).map((xx => function(xx, Hx) {
                const Ox = xx.split(/-(?!$)/);
                let rx, Kx, hx, cx, Jx = Ox[Ox.length - 1];
                "Space" == Jx && (Jx = " ");
                for (let tx = 0; tx < Ox.length - 1; ++tx) {
                  const xx = Ox[tx];
                  if (/^(cmd|meta|m)$/i.test(xx)) cx = !0;
                  else if (/^a(lt)?$/i.test(xx)) rx = !0;
                  else if (/^(c|ctrl|control)$/i.test(xx)) Kx = !0;
                  else if (/^s(hift)?$/i.test(xx)) hx = !0;
                  else {
                    if (!/^mod$/i.test(xx)) throw new Error("Unrecognized modifier name: " + xx);
                    "mac" == Hx ? cx = !0 : Kx = !0
                  }
                }
                return rx && (Jx = "Alt-" + Jx), Kx && (Jx = "Ctrl-" + Jx), cx && (Jx = "Meta-" + Jx), hx && (Jx = "Shift-" + Jx), Jx
              }(xx, Hx)));
            for (let Hx = 1; Hx < ox.length; Hx++) {
              let Ox = ox.slice(0, Hx).join(" ");
              Kx(Ox, !0), Dx[Ox] || (Dx[Ox] = {
                preventDefault: !0,
                stopPropagation: !1,
                run: [Hx => {
                  let rx = pK = {
                    view: Hx,
                    prefix: Ox,
                    scope: xx
                  };
                  return setTimeout((() => {
                    pK == rx && (pK = null)
                  }), EK), !0
                }]
              })
            }
            let ix = ox.join(" ");
            Kx(ix, !1);
            let Xx = Dx[ix] || (Dx[ix] = {
              preventDefault: !1,
              stopPropagation: !1,
              run: (null === (Sx = null === (tx = Dx._any) || void 0 === tx ? void 0 : tx.run) || void 0 === Sx ? void 0 : Sx.slice()) || []
            });
            hx && Xx.run.push(hx), cx && (Xx.preventDefault = !0), Jx && (Xx.stopPropagation = !0)
          };
        for (let cx of xx) {
          let xx = cx.scope ? cx.scope.split(" ") : ["editor"];
          if (cx.any)
            for (let Hx of xx) {
              let xx = Ox[Hx] || (Ox[Hx] = Object.create(null));
              xx._any || (xx._any = {
                preventDefault: !1,
                stopPropagation: !1,
                run: []
              });
              let {
                any: rx
              } = cx;
              for (let Hx in xx) xx[Hx].run.push((xx => rx(xx, RK)))
            }
          let rx = cx[Hx] || cx.key;
          if (rx)
            for (let Hx of xx) hx(Hx, rx, cx.run, cx.preventDefault, cx.stopPropagation), cx.shift && hx(Hx, "Shift-" + rx, cx.shift, cx.preventDefault, cx.stopPropagation)
        }
        return Ox
      }(Hx.reduce(((xx, Hx) => xx.concat(Hx)), []))), Ox
    }

    function eK(xx, Hx, Ox) {
      return UK(lK(xx.state), Hx, xx, Ox)
    }
    let pK = null;
    const EK = 4e3;
    let RK = null;

    function UK(xx, Hx, Ox, Kx) {
      RK = Hx;
      let Sx = function(xx) {
          var Hx = !(Jx && xx.metaKey && xx.shiftKey && !xx.ctrlKey && !xx.altKey || tx && xx.shiftKey && xx.key && 1 == xx.key.length || "Unidentified" == xx.key) && xx.key || (xx.shiftKey ? cx : hx)[xx.keyCode] || xx.key || "Unidentified";
          return "Esc" == Hx && (Hx = "Escape"), "Del" == Hx && (Hx = "Delete"), "Left" == Hx && (Hx = "ArrowLeft"), "Up" == Hx && (Hx = "ArrowUp"), "Right" == Hx && (Hx = "ArrowRight"), "Down" == Hx && (Hx = "ArrowDown"), Hx
        }(Hx),
        Dx = (0, rx.E)(Sx, 0),
        ox = (0, rx.H)(Dx) == Sx.length && " " != Sx,
        ix = "",
        Xx = !1,
        Ix = !1,
        jx = !1;
      pK && pK.view == Ox && pK.scope == Kx && (ix = pK.prefix + " ", Xr.indexOf(Hx.keyCode) < 0 && (Ix = !0, pK = null));
      let Nx, Ax, fx = new Set,
        Tx = xx => {
          if (xx) {
            for (let Hx of xx.run)
              if (!fx.has(Hx) && (fx.add(Hx), Hx(Ox))) return xx.stopPropagation && (jx = !0), !0;
            xx.preventDefault && (xx.stopPropagation && (jx = !0), Ix = !0)
          }
          return !1
        },
        ax = xx[Kx];
      return ax && (Tx(ax[ix + QK(Sx, Hx, !ox)]) ? Xx = !0 : !ox || !(Hx.altKey || Hx.metaKey || Hx.ctrlKey) || Wx.windows && Hx.ctrlKey && Hx.altKey || Wx.mac && Hx.altKey && !Hx.ctrlKey && !Hx.metaKey || !(Nx = hx[Hx.keyCode]) || Nx == Sx ? ox && Hx.shiftKey && Tx(ax[ix + QK(Sx, Hx, !0)]) && (Xx = !0) : (Tx(ax[ix + QK(Nx, Hx, !0)]) || Hx.shiftKey && (Ax = cx[Hx.keyCode]) != Sx && Ax != Nx && Tx(ax[ix + QK(Ax, Hx, !1)])) && (Xx = !0), !Xx && Tx(ax._any) && (Xx = !0)), Ix && (Xx = !0), Xx && jx && Hx.stopPropagation(), RK = null, Xx
    }
    class qK {
      constructor(xx, Hx, Ox, rx, Kx) {
        this.className = xx, this.left = Hx, this.top = Ox, this.width = rx, this.height = Kx
      }
      draw() {
        let xx = document.createElement("div");
        return xx.className = this.className, this.adjust(xx), xx
      }
      update(xx, Hx) {
        return Hx.className == this.className && (this.adjust(xx), !0)
      }
      adjust(xx) {
        xx.style.left = this.left + "px", xx.style.top = this.top + "px", null != this.width && (xx.style.width = this.width + "px"), xx.style.height = this.height + "px"
      }
      eq(xx) {
        return this.left == xx.left && this.top == xx.top && this.width == xx.width && this.height == xx.height && this.className == xx.className
      }
      static forRange(xx, Hx, Ox) {
        if (Ox.empty) {
          let rx = xx.coordsAtPos(Ox.head, Ox.assoc || 1);
          if (!rx) return [];
          let Kx = LK(xx);
          return [new qK(Hx, rx.left - Kx.left, rx.top - Kx.top, null, rx.bottom - rx.top)]
        }
        return function(xx, Hx, Ox) {
          if (Ox.to <= xx.viewport.from || Ox.from >= xx.viewport.to) return [];
          let rx = Math.max(Ox.from, xx.viewport.from),
            Kx = Math.min(Ox.to, xx.viewport.to),
            hx = xx.textDirection == SH.LTR,
            cx = xx.contentDOM,
            Jx = cx.getBoundingClientRect(),
            tx = LK(xx),
            Sx = cx.querySelector(".cm-line"),
            Dx = Sx && window.getComputedStyle(Sx),
            ox = Jx.left + (Dx ? parseInt(Dx.paddingLeft) + Math.min(0, parseInt(Dx.textIndent)) : 0),
            ix = Jx.right - (Dx ? parseInt(Dx.paddingRight) : 0),
            Xx = qO(xx, rx, 1),
            Ix = qO(xx, Kx, -1),
            jx = Xx.type == Mx.Text ? Xx : null,
            Nx = Ix.type == Mx.Text ? Ix : null;
          jx && (xx.lineWrapping || Xx.widgetLineBreaks) && (jx = VK(xx, rx, 1, jx));
          Nx && (xx.lineWrapping || Ix.widgetLineBreaks) && (Nx = VK(xx, Kx, -1, Nx));
          if (jx && Nx && jx.from == Nx.from && jx.to == Nx.to) return fx(Tx(Ox.from, Ox.to, jx));
          {
            let Hx = jx ? Tx(Ox.from, null, jx) : ax(Xx, !1),
              rx = Nx ? Tx(null, Ox.to, Nx) : ax(Ix, !0),
              Kx = [];
            return (jx || Xx).to < (Nx || Ix).from - (jx && Nx ? 1 : 0) || Xx.widgetLineBreaks > 1 && Hx.bottom + xx.defaultLineHeight / 2 < rx.top ? Kx.push(Ax(ox, Hx.bottom, ix, rx.top)) : Hx.bottom < rx.top && xx.elementAtHeight((Hx.bottom + rx.top) / 2).type == Mx.Text && (Hx.bottom = rx.top = (Hx.bottom + rx.top) / 2), fx(Hx).concat(Kx).concat(fx(rx))
          }

          function Ax(xx, Ox, rx, Kx) {
            return new qK(Hx, xx - tx.left, Ox - tx.top, Math.max(0, rx - xx), Kx - Ox)
          }

          function fx(xx) {
            let {
              top: Hx,
              bottom: Ox,
              horizontal: rx
            } = xx, Kx = [];
            for (let hx = 0; hx < rx.length; hx += 2) Kx.push(Ax(rx[hx], Hx, rx[hx + 1], Ox));
            return Kx
          }

          function Tx(Hx, Ox, rx) {
            let Kx = 1e9,
              cx = -1e9,
              Jx = [];

            function tx(Hx, Ox, tx, Sx, Dx) {
              let Xx = xx.coordsAtPos(Hx, Hx == rx.to ? -2 : 2),
                Ix = xx.coordsAtPos(tx, tx == rx.from ? 2 : -2);
              Xx && Ix && (Kx = Math.min(Xx.top, Ix.top, Kx), cx = Math.max(Xx.bottom, Ix.bottom, cx), Dx == SH.LTR ? Jx.push(hx && Ox ? ox : Xx.left, hx && Sx ? ix : Ix.right) : Jx.push(!hx && Sx ? ox : Ix.left, !hx && Ox ? ix : Xx.right))
            }
            let Sx = null !== Hx && void 0 !== Hx ? Hx : rx.from,
              Dx = null !== Ox && void 0 !== Ox ? Ox : rx.to;
            for (let hx of xx.pHx)
              if (hx.to > Sx && hx.from < Dx)
                for (let rx = Math.max(hx.from, Sx), Kx = Math.min(hx.to, Dx);;) {
                  let hx = xx.state.doc.lineAt(rx);
                  for (let cx of xx.bidiSpans(hx)) {
                    let xx = cx.from + hx.from,
                      Jx = cx.to + hx.from;
                    if (xx >= Kx) break;
                    Jx > rx && tx(Math.max(xx, rx), null == Hx && xx <= Sx, Math.min(Jx, Kx), null == Ox && Jx >= Dx, cx.dir)
                  }
                  if (rx = hx.to + 1, rx >= Kx) break
                }
            return 0 == Jx.length && tx(Sx, null == Hx, Dx, null == Ox, xx.textDirection), {
              top: Kx,
              bottom: cx,
              horizontal: Jx
            }
          }

          function ax(xx, Hx) {
            let Ox = Jx.top + (Hx ? xx.top : xx.bottom);
            return {
              top: Ox,
              bottom: Ox,
              horizontal: []
            }
          }
        }(xx, Hx, Ox)
      }
    }

    function LK(xx) {
      let Hx = xx.scrollDOM.getBoundingClientRect();
      return {
        left: (xx.textDirection == SH.LTR ? Hx.left : Hx.right - xx.scrollDOM.clientWidth * xx.scaleX) - xx.scrollDOM.scrollLeft * xx.scaleX,
        top: Hx.top - xx.scrollDOM.scrollTop * xx.scaleY
      }
    }

    function VK(xx, Hx, Ox, rx) {
      let Kx = xx.coordsAtPos(Hx, 2 * Ox);
      if (!Kx) return rx;
      let hx = xx.dom.getBoundingClientRect(),
        cx = (Kx.top + Kx.bottom) / 2,
        Jx = xx.posAtCoords({
          x: hx.left + 1,
          y: cx
        }),
        tx = xx.posAtCoords({
          x: hx.right - 1,
          y: cx
        });
      return null == Jx || null == tx ? rx : {
        from: Math.max(rx.from, Math.min(Jx, tx)),
        to: Math.min(rx.to, Math.max(Jx, tx))
      }
    }
    class wK {
      constructor(xx, Hx) {
        this.view = xx, this.layer = Hx, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
          read: this.measure.bind(this),
          write: this.draw.bind(this)
        }, this.dom = xx.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), Hx.above && this.dom.classList.add("cm-layer-above"), Hx.class && this.dom.classList.add(Hx.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this.setOrder(xx.state), xx.requestMeasure(this.measureReq), Hx.mount && Hx.mount(this.dom, xx)
      }
      update(xx) {
        xx.startState.facet(BK) != xx.state.facet(BK) && this.setOrder(xx.state), (this.layer.update(xx, this.dom) || xx.geometryChanged) && (this.scale(), xx.view.requestMeasure(this.measureReq))
      }
      docViewUpdate(xx) {
        !1 !== this.layer.updateOnDocViewUpdate && xx.requestMeasure(this.measureReq)
      }
      setOrder(xx) {
        let Hx = 0,
          Ox = xx.facet(BK);
        for (; Hx < Ox.length && Ox[Hx] != this.layer;) Hx++;
        this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - Hx)
      }
      measure() {
        return this.layer.markers(this.view)
      }
      scale() {
        let {
          scaleX: xx,
          scaleY: Hx
        } = this.view;
        xx == this.scaleX && Hx == this.scaleY || (this.scaleX = xx, this.scaleY = Hx, this.dom.style.transform = `scale(${1/xx}, ${1/Hx})`)
      }
      draw(xx) {
        if (xx.length != this.drawn.length || xx.some(((xx, Hx) => {
            return Ox = xx, rx = this.drawn[Hx], !(Ox.constructor == rx.constructor && Ox.eq(rx));
            var Ox, rx
          }))) {
          let Hx = this.dom.firstChild,
            Ox = 0;
          for (let rx of xx) rx.update && Hx && rx.constructor && this.drawn[Ox].constructor && rx.update(Hx, this.drawn[Ox]) ? (Hx = Hx.nextSibling, Ox++) : this.dom.insertBefore(rx.draw(), Hx);
          for (; Hx;) {
            let xx = Hx.nextSibling;
            Hx.remove(), Hx = xx
          }
          this.drawn = xx, Wx.webkit && (this.dom.style.display = this.dom.firstChild ? "" : "none")
        }
      }
      destroy() {
        this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove()
      }
    }
    const BK = rx.l.define();

    function ZK(xx) {
      return [CH.define((Hx => new wK(Hx, xx))), BK.of(xx)]
    }
    const gK = rx.l.define({
      combine: xx => (0, rx.I)(xx, {
        cursorBlinkRate: 1200,
        drawRangeCursor: !0,
        iosSelectionHandles: !0
      }, {
        cursorBlinkRate: (xx, Hx) => Math.min(xx, Hx),
        drawRangeCursor: (xx, Hx) => xx || Hx
      })
    });

    function CK() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [gK.of(xx), yK, xh, Hh, RH.of(!0)]
    }

    function kK(xx) {
      return xx.startState.facet(gK) != xx.state.facet(gK)
    }
    const yK = ZK({
      above: !0,
      markers(xx) {
        let {
          state: Hx
        } = xx, Ox = Hx.facet(gK), Kx = [];
        for (let hx of Hx.selection.bN) {
          let cx = hx == Hx.selection.main;
          if (hx.empty || Ox.drawRangeCursor && !(cx && Wx.ios && Ox.iosSelectionHandles)) {
            let Hx = cx ? "cm-cursor cm-cursor-primary" : "cm-cursor cm-cursor-secondary",
              Ox = hx.empty ? hx : rx.h.cursor(hx.head, hx.assoc);
            for (let rx of qK.forRange(xx, Hx, Ox)) Kx.push(rx)
          }
        }
        return Kx
      },
      update(xx, Hx) {
        xx.transactions.some((xx => xx.selection)) && (Hx.style.animationName = "cm-blink" == Hx.style.animationName ? "cm-blink2" : "cm-blink");
        let Ox = kK(xx);
        return Ox && vK(xx.state, Hx), xx.docChanged || xx.selectionSet || Ox
      },
      mount(xx, Hx) {
        vK(Hx.state, xx)
      },
      class: "cm-cursorLayer"
    });

    function vK(xx, Hx) {
      Hx.style.animationDuration = xx.facet(gK).cursorBlinkRate + "ms"
    }
    const xh = ZK({
        above: !1,
        markers(xx) {
          let Hx = [],
            {
              main: Ox,
              bN: Kx
            } = xx.state.selection;
          for (let rx of Kx)
            if (!rx.empty)
              for (let Ox of qK.forRange(xx, "cm-selectionBackground", rx)) Hx.push(Ox);
          if (Wx.ios && !Ox.empty && xx.state.facet(gK).iosSelectionHandles) {
            for (let Kx of qK.forRange(xx, "cm-selectionHandle cm-selectionHandle-start", rx.h.cursor(Ox.from, 1))) Hx.push(Kx);
            for (let Kx of qK.forRange(xx, "cm-selectionHandle cm-selectionHandle-end", rx.h.cursor(Ox.to, 1))) Hx.push(Kx)
          }
          return Hx
        },
        update: (xx, Hx) => xx.docChanged || xx.selectionSet || xx.viewportChanged || kK(xx),
        class: "cm-selectionLayer"
      }),
      Hh = rx.q.highest(FK.theme({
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
      Oh = rx.y.define({
        map: (xx, Hx) => null == xx ? null : Hx.mapPos(xx)
      }),
      rh = rx.z.define({
        create: () => null,
        update: (xx, Hx) => (null != xx && (xx = Hx.changes.mapPos(xx)), Hx.effects.reduce(((xx, Hx) => Hx.is(Oh) ? Hx.value : xx), xx))
      }),
      Kh = CH.fromClass(class {
        constructor(xx) {
          this.view = xx, this.cursor = null, this.measureReq = {
            read: this.readPos.bind(this),
            write: this.drawCursor.bind(this)
          }
        }
        update(xx) {
          var Hx;
          let Ox = xx.state.field(rh);
          null == Ox ? null != this.cursor && (null === (Hx = this.cursor) || void 0 === Hx || Hx.remove(), this.cursor = null) : (this.cursor || (this.cursor = this.view.scrollDOM.appendChild(document.createElement("div")), this.cursor.className = "cm-dropCursor"), (xx.startState.field(rh) != Ox || xx.docChanged || xx.geometryChanged) && this.view.requestMeasure(this.measureReq))
        }
        readPos() {
          let {
            view: xx
          } = this, Hx = xx.state.field(rh), Ox = null != Hx && xx.coordsAtPos(Hx);
          if (!Ox) return null;
          let rx = xx.scrollDOM.getBoundingClientRect();
          return {
            left: Ox.left - rx.left + xx.scrollDOM.scrollLeft * xx.scaleX,
            top: Ox.top - rx.top + xx.scrollDOM.scrollTop * xx.scaleY,
            height: Ox.bottom - Ox.top
          }
        }
        drawCursor(xx) {
          if (this.cursor) {
            let {
              scaleX: Hx,
              scaleY: Ox
            } = this.view;
            xx ? (this.cursor.style.left = xx.left / Hx + "px", this.cursor.style.top = xx.top / Ox + "px", this.cursor.style.height = xx.height / Ox + "px") : this.cursor.style.left = "-100000px"
          }
        }
        destroy() {
          this.cursor && this.cursor.remove()
        }
        setDropPos(xx) {
          this.view.state.field(rh) != xx && this.view.dispatch({
            effects: Oh.of(xx)
          })
        }
      }, {
        eventObservers: {
          dragover(xx) {
            this.setDropPos(this.view.posAtCoords({
              x: xx.clientX,
              y: xx.clientY
            }))
          },
          dragleave(xx) {
            xx.target != this.view.contentDOM && this.view.contentDOM.contains(xx.relatedTarget) || this.setDropPos(null)
          },
          dragend() {
            this.setDropPos(null)
          },
          drop() {
            this.setDropPos(null)
          }
        }
      });

    function hh() {
      return [rh, Kh]
    }

    function ch(xx, Hx, Ox, rx, Kx) {
      Hx.lastIndex = 0;
      for (let hx, cx = xx.iterRange(Ox, rx), Jx = Ox; !cx.next().done; Jx += cx.value.length)
        if (!cx.lineBreak)
          for (; hx = Hx.exec(cx.value);) Kx(Jx + hx.index, hx)
    }
    class Jh {
      constructor(xx) {
        const {
          regexp: Hx,
          decoration: Ox,
          decorate: rx,
          boundary: Kx,
          maxLength: hx = 1e3
        } = xx;
        if (!Hx.global) throw new RangeError("The regular expression given to MatchDecorator should have its 'g' flag set");
        if (this.regexp = Hx, rx) this.addMatch = (xx, Hx, Ox, Kx) => rx(Kx, Ox, Ox + xx[0].length, xx, Hx);
        else if ("function" == typeof Ox) this.addMatch = (xx, Hx, rx, Kx) => {
          let hx = Ox(xx, Hx, rx);
          hx && Kx(rx, rx + xx[0].length, hx)
        };
        else {
          if (!Ox) throw new RangeError("Either 'decorate' or 'decoration' should be provided to MatchDecorator");
          this.addMatch = (xx, Hx, rx, Kx) => Kx(rx, rx + xx[0].length, Ox)
        }
        this.boundary = Kx, this.maxLength = hx
      }
      createDeco(xx) {
        let Hx = new rx.s,
          Ox = Hx.add.bind(Hx);
        for (let {
            from: rx,
            to: Kx
          }
          of
          function(xx, Hx) {
            let Ox = xx.pHx;
            if (1 == Ox.length && Ox[0].from == xx.viewport.from && Ox[0].to == xx.viewport.to) return Ox;
            let rx = [];
            for (let {
                from: Kx,
                to: hx
              }
              of Ox) Kx = Math.max(xx.state.doc.lineAt(Kx).from, Kx - Hx), hx = Math.min(xx.state.doc.lineAt(hx).to, hx + Hx), rx.length && rx[rx.length - 1].to >= Kx ? rx[rx.length - 1].to = hx : rx.push({
              from: Kx,
              to: hx
            });
            return rx
          }(xx, this.maxLength)) ch(xx.state.doc, this.regexp, rx, Kx, ((Hx, rx) => this.addMatch(rx, xx, Hx, Ox)));
        return Hx.finish()
      }
      updateDeco(xx, Hx) {
        let Ox = 1e9,
          rx = -1;
        return xx.docChanged && xx.changes.iterChanges(((Hx, Kx, hx, cx) => {
          cx >= xx.view.viewport.from && hx <= xx.view.viewport.to && (Ox = Math.min(hx, Ox), rx = Math.max(cx, rx))
        })), xx.viewportMoved || rx - Ox > 1e3 ? this.createDeco(xx.view) : rx > -1 ? this.updateRange(xx.view, Hx.map(xx.changes), Ox, rx) : Hx
      }
      updateRange(xx, Hx, Ox, rx) {
        for (let Kx of xx.pHx) {
          let hx = Math.max(Kx.from, Ox),
            cx = Math.min(Kx.to, rx);
          if (cx >= hx) {
            let Ox = xx.state.doc.lineAt(hx),
              rx = Ox.to < cx ? xx.state.doc.lineAt(cx) : Ox,
              Jx = Math.max(Kx.from, Ox.from),
              tx = Math.min(Kx.to, rx.to);
            if (this.boundary) {
              for (; hx > Ox.from; hx--)
                if (this.boundary.test(Ox.text[hx - 1 - Ox.from])) {
                  Jx = hx;
                  break
                } for (; cx < rx.to; cx++)
                if (this.boundary.test(rx.text[cx - rx.from])) {
                  tx = cx;
                  break
                }
            }
            let Sx, Dx = [],
              ox = (xx, Hx, Ox) => Dx.push(Ox.range(xx, Hx));
            if (Ox == rx)
              for (this.regexp.lastIndex = Jx - Ox.from;
                (Sx = this.regexp.exec(Ox.text)) && Sx.index < tx - Ox.from;) this.addMatch(Sx, xx, Sx.index + Ox.from, ox);
            else ch(xx.state.doc, this.regexp, Jx, tx, ((Hx, Ox) => this.addMatch(Ox, xx, Hx, ox)));
            Hx = Hx.update({
              filterFrom: Jx,
              filterTo: tx,
              filter: (xx, Hx) => xx < Jx || Hx > tx,
              add: Dx
            })
          }
        }
        return Hx
      }
    }
    const th = null != /x/.unicode ? "gu" : "g",
      Sh = new RegExp("[\0-\b\n-\x1f\x7f-\x9f\xad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]", th),
      Dh = {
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
    let oh = null;
    const ih = rx.l.define({
      combine(xx) {
        let Hx = (0, rx.I)(xx, {
          render: null,
          specialChars: Sh,
          addSpecialChars: null
        });
        return (Hx.replaceTabs = ! function() {
          var xx;
          if (null == oh && "undefined" != typeof document && document.body) {
            let Hx = document.body.style;
            oh = null != (null !== (xx = Hx.tabSize) && void 0 !== xx ? xx : Hx.MozTabSize)
          }
          return oh || !1
        }()) && (Hx.specialChars = new RegExp("\t|" + Hx.specialChars.source, th)), Hx.addSpecialChars && (Hx.specialChars = new RegExp(Hx.specialChars.source + "|" + Hx.addSpecialChars.source, th)), Hx
      }
    });

    function Xh() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [ih.of(xx), Ih || (Ih = CH.fromClass(class {
        constructor(xx) {
          this.view = xx, this.tO = Qx.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(xx.state.facet(ih)), this.tO = this.decorator.createDeco(xx)
        }
        makeDecorator(xx) {
          return new Jh({
            regexp: xx.specialChars,
            decoration: (Hx, Ox, Kx) => {
              let {
                doc: hx
              } = Ox.state, cx = (0, rx.E)(Hx[0], 0);
              if (9 == cx) {
                let xx = hx.lineAt(Kx),
                  Hx = Ox.state.tabSize,
                  cx = (0, rx.L)(xx.text, Hx, Kx - xx.from);
                return Qx.replace({
                  widget: new Nh((Hx - cx % Hx) * this.view.defaultCharacterWidth / this.view.scaleX)
                })
              }
              return this.decorationCache[cx] || (this.decorationCache[cx] = Qx.replace({
                widget: new jh(xx, cx)
              }))
            },
            boundary: xx.replaceTabs ? void 0 : /[^]/
          })
        }
        update(xx) {
          let Hx = xx.state.facet(ih);
          xx.startState.facet(ih) != Hx ? (this.decorator = this.makeDecorator(Hx), this.tO = this.decorator.createDeco(xx.view)) : this.tO = this.decorator.updateDeco(xx, this.tO)
        }
      }, {
        tO: xx => xx.tO
      }))]
    }
    let Ih = null;
    class jh extends bx {
      constructor(xx, Hx) {
        super(), this.options = xx, this.code = Hx
      }
      eq(xx) {
        return xx.code == this.code
      }
      toDOM(xx) {
        let Hx = function(xx) {
            return xx >= 32 ? "\u2022" : 10 == xx ? "\u2424" : String.fromCharCode(9216 + xx)
          }(this.code),
          Ox = xx.state.phrase("Control character") + " " + (Dh[this.code] || "0x" + this.code.toString(16)),
          rx = this.options.render && this.options.render(this.code, Ox, Hx);
        if (rx) return rx;
        let Kx = document.createElement("span");
        return Kx.textContent = Hx, Kx.title = Ox, Kx.setAttribute("aria-label", Ox), Kx.className = "cm-specialChar", Kx
      }
      ignoreEvent() {
        return !1
      }
    }
    class Nh extends bx {
      constructor(xx) {
        super(), this.width = xx
      }
      eq(xx) {
        return xx.width == this.width
      }
      toDOM() {
        let xx = document.createElement("span");
        return xx.textContent = "\t", xx.className = "cm-tab", xx.style.width = this.width + "px", xx
      }
      ignoreEvent() {
        return !1
      }
    }

    function Ah() {
      return Th
    }
    const fh = Qx.line({
        class: "cm-activeLine"
      }),
      Th = CH.fromClass(class {
        constructor(xx) {
          this.tO = this.getDeco(xx)
        }
        update(xx) {
          (xx.docChanged || xx.selectionSet) && (this.tO = this.getDeco(xx.view))
        }
        getDeco(xx) {
          let Hx = -1,
            Ox = [];
          for (let rx of xx.state.selection.bN) {
            let Kx = xx.lineBlockAt(rx.head);
            Kx.from > Hx && (Ox.push(fh.range(Kx.from)), Hx = Kx.from)
          }
          return Qx.set(Ox)
        }
      }, {
        tO: xx => xx.tO
      });
    class ah extends bx {
      constructor(xx) {
        super(), this.content = xx
      }
      toDOM(xx) {
        let Hx = document.createElement("span");
        return Hx.className = "cm-placeholder", Hx.style.pointerEvents = "none", Hx.appendChild("string" == typeof this.content ? document.createTextNode(this.content) : "function" == typeof this.content ? this.content(xx) : this.content.cloneNode(!0)), Hx.setAttribute("aria-hidden", "true"), Hx
      }
      coordsAt(xx) {
        let Hx = xx.firstChild ? qx(xx.firstChild) : [];
        if (!Hx.length) return null;
        let Ox = window.getComputedStyle(xx.parentNode),
          rx = gx(Hx[0], "rtl" != Ox.direction),
          Kx = parseInt(Ox.lineHeight);
        return rx.bottom - rx.top > 1.5 * Kx ? {
          left: rx.left,
          right: rx.right,
          top: rx.top,
          bottom: rx.top + Kx
        } : rx
      }
      ignoreEvent() {
        return !1
      }
    }

    function Ph(xx) {
      let Hx = CH.fromClass(class {
        constructor(Hx) {
          this.view = Hx, this.placeholder = xx ? Qx.set([Qx.widget({
            widget: new ah(xx),
            side: 1
          }).range(0)]) : Qx.none
        }
        get tO() {
          return this.view.state.doc.length ? Qx.none : this.placeholder
        }
      }, {
        tO: xx => xx.tO
      });
      return "string" == typeof xx ? [Hx, FK.contentAttributes.of({
        "aria-placeholder": xx
      })] : Hx
    }
    const zh = 2e3;

    function Wh(xx, Hx) {
      let Ox = xx.posAtCoords({
          x: Hx.clientX,
          y: Hx.clientY
        }, !1),
        Kx = xx.state.doc.lineAt(Ox),
        hx = Ox - Kx.from,
        cx = hx > zh ? -1 : hx == Kx.length ? function(xx, Hx) {
          let Ox = xx.coordsAtPos(xx.viewport.from);
          return Ox ? Math.round(Math.abs((Ox.left - Hx) / xx.defaultCharacterWidth)) : -1
        }(xx, Hx.clientX) : (0, rx.L)(Kx.text, xx.state.tabSize, Ox - Kx.from);
      return {
        line: Kx.number,
        col: cx,
        off: hx
      }
    }

    function Yh(xx, Hx) {
      let Ox = Wh(xx, Hx),
        Kx = xx.state.selection;
      return Ox ? {
        update(xx) {
          if (xx.docChanged) {
            let Hx = xx.changes.mapPos(xx.startState.doc.line(Ox.line).from),
              rx = xx.state.doc.lineAt(Hx);
            Ox = {
              line: rx.number,
              col: Ox.col,
              off: Math.min(Ox.off, rx.length)
            }, Kx = Kx.map(xx.changes)
          }
        },
        get(Hx, hx, cx) {
          let Jx = Wh(xx, Hx);
          if (!Jx) return Kx;
          let tx = function(xx, Hx, Ox) {
            let Kx = Math.min(Hx.line, Ox.line),
              hx = Math.max(Hx.line, Ox.line),
              cx = [];
            if (Hx.off > zh || Ox.off > zh || Hx.col < 0 || Ox.col < 0) {
              let Jx = Math.min(Hx.off, Ox.off),
                tx = Math.max(Hx.off, Ox.off);
              for (let Hx = Kx; Hx <= hx; Hx++) {
                let Ox = xx.doc.line(Hx);
                Ox.length <= tx && cx.push(rx.h.range(Ox.from + Jx, Ox.to + tx))
              }
            } else {
              let Jx = Math.min(Hx.col, Ox.col),
                tx = Math.max(Hx.col, Ox.col);
              for (let Hx = Kx; Hx <= hx; Hx++) {
                let Ox = xx.doc.line(Hx),
                  Kx = (0, rx.P)(Ox.text, Jx, xx.tabSize, !0);
                if (Kx < 0) cx.push(rx.h.cursor(Ox.to));
                else {
                  let Hx = (0, rx.P)(Ox.text, tx, xx.tabSize);
                  cx.push(rx.h.range(Ox.from + Kx, Ox.from + Hx))
                }
              }
            }
            return cx
          }(xx.state, Ox, Jx);
          return tx.length ? cx ? rx.h.create(tx.concat(Kx.bN)) : rx.h.create(tx) : Kx
        }
      } : null
    }

    function Fh(xx) {
      let Hx = (null === xx || void 0 === xx ? void 0 : xx.eventFilter) || (xx => xx.altKey && 0 == xx.button);
      return FK.mouseSelectionStyle.of(((xx, Ox) => Hx(Ox) ? Yh(xx, Ox) : null))
    }
    const uh = {
        Alt: [18, xx => !!xx.altKey],
        Control: [17, xx => !!xx.ctrlKey],
        Shift: [16, xx => !!xx.shiftKey],
        Meta: [91, xx => !!xx.metaKey]
      },
      dh = {
        style: "cursor: crosshair"
      };

    function Gh() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        [Hx, Ox] = uh[xx.key || "Alt"],
        rx = CH.fromClass(class {
          constructor(xx) {
            this.view = xx, this.isDown = !1
          }
          set(xx) {
            this.isDown != xx && (this.isDown = xx, this.view.update([]))
          }
        }, {
          eventObservers: {
            keydown(xx) {
              this.set(xx.keyCode == Hx || Ox(xx))
            },
            keyup(xx) {
              xx.keyCode != Hx && Ox(xx) || this.set(!1)
            },
            mousemove(xx) {
              this.set(Ox(xx))
            }
          }
        });
      return [rx, FK.contentAttributes.of((xx => {
        var Hx;
        return (null === (Hx = xx.plugin(rx)) || void 0 === Hx ? void 0 : Hx.isDown) ? dh : null
      }))]
    }
    const bh = "-10000px";
    class Mh {
      constructor(xx, Hx, Ox, rx) {
        this.facet = Hx, this.createTooltipView = Ox, this.removeTooltipView = rx, this.input = xx.state.facet(Hx), this.tooltips = this.input.filter((xx => xx));
        let Kx = null;
        this.tooltipViews = this.tooltips.map((xx => Kx = Ox(xx, Kx)))
      }
      update(xx, Hx) {
        var Ox;
        let rx = xx.state.facet(this.facet),
          Kx = rx.filter((xx => xx));
        if (rx === this.input) {
          for (let Hx of this.tooltipViews) Hx.update && Hx.update(xx);
          return !1
        }
        let hx = [],
          cx = Hx ? [] : null;
        for (let Jx = 0; Jx < Kx.length; Jx++) {
          let Ox = Kx[Jx],
            rx = -1;
          if (Ox) {
            for (let xx = 0; xx < this.tooltips.length; xx++) {
              let Hx = this.tooltips[xx];
              Hx && Hx.create == Ox.create && (rx = xx)
            }
            if (rx < 0) hx[Jx] = this.createTooltipView(Ox, Jx ? hx[Jx - 1] : null), cx && (cx[Jx] = !!Ox.above);
            else {
              let Ox = hx[Jx] = this.tooltipViews[rx];
              cx && (cx[Jx] = Hx[rx]), Ox.update && Ox.update(xx)
            }
          }
        }
        for (let Jx of this.tooltipViews) hx.indexOf(Jx) < 0 && (this.removeTooltipView(Jx), null === (Ox = Jx.destroy) || void 0 === Ox || Ox.call(Jx));
        return Hx && (cx.forEach(((xx, Ox) => Hx[Ox] = xx)), Hx.length = cx.length), this.input = rx, this.tooltips = Kx, this.tooltipViews = hx, !0
      }
    }

    function Qh(xx) {
      let Hx = xx.dom.ownerDocument.documentElement;
      return {
        top: 0,
        left: 0,
        bottom: Hx.clientHeight,
        right: Hx.clientWidth
      }
    }
    const mh = rx.l.define({
        combine: xx => {
          var Hx, Ox, rx;
          return {
            position: Wx.ios ? "absolute" : (null === (Hx = xx.find((xx => xx.position))) || void 0 === Hx ? void 0 : Hx.position) || "fixed",
            parent: (null === (Ox = xx.find((xx => xx.parent))) || void 0 === Ox ? void 0 : Ox.parent) || null,
            tooltipSpace: (null === (rx = xx.find((xx => xx.tooltipSpace))) || void 0 === rx ? void 0 : rx.tooltipSpace) || Qh
          }
        }
      }),
      sh = new WeakMap,
      nh = CH.fromClass(class {
        constructor(xx) {
          this.view = xx, this.above = [], this.inView = !0, this.madeAbsolute = !1, this.lastTransaction = 0, this.measureTimeout = -1;
          let Hx = xx.state.facet(mh);
          this.position = Hx.position, this.parent = Hx.parent, this.classes = xx.themeClasses, this.createContainer(), this.measureReq = {
            read: this.readMeasure.bind(this),
            write: this.writeMeasure.bind(this),
            key: this
          }, this.resizeObserver = "function" == typeof ResizeObserver ? new ResizeObserver((() => this.measureSoon())) : null, this.manager = new Mh(xx, Eh, ((xx, Hx) => this.createTooltip(xx, Hx)), (xx => {
            this.resizeObserver && this.resizeObserver.unobserve(xx.dom), xx.dom.remove()
          })), this.above = this.manager.tooltips.map((xx => !!xx.above)), this.intersectionObserver = "function" == typeof IntersectionObserver ? new IntersectionObserver((xx => {
            Date.now() > this.lastTransaction - 50 && xx.length > 0 && xx[xx.length - 1].intersectionRatio < 1 && this.measureSoon()
          }), {
            threshold: [1]
          }) : null, this.observeIntersection(), xx.win.addEventListener("resize", this.measureSoon = this.measureSoon.bind(this)), this.maybeMeasure()
        }
        createContainer() {
          this.parent ? (this.container = document.createElement("div"), this.container.style.position = "relative", this.container.className = this.view.themeClasses, this.parent.appendChild(this.container)) : this.container = this.view.dom
        }
        observeIntersection() {
          if (this.intersectionObserver) {
            this.intersectionObserver.disconnect();
            for (let xx of this.manager.tooltipViews) this.intersectionObserver.observe(xx.dom)
          }
        }
        measureSoon() {
          this.measureTimeout < 0 && (this.measureTimeout = setTimeout((() => {
            this.measureTimeout = -1, this.maybeMeasure()
          }), 50))
        }
        update(xx) {
          xx.transactions.length && (this.lastTransaction = Date.now());
          let Hx = this.manager.update(xx, this.above);
          Hx && this.observeIntersection();
          let Ox = Hx || xx.geometryChanged,
            rx = xx.state.facet(mh);
          if (rx.position != this.position && !this.madeAbsolute) {
            this.position = rx.position;
            for (let xx of this.manager.tooltipViews) xx.dom.style.position = this.position;
            Ox = !0
          }
          if (rx.parent != this.parent) {
            this.parent && this.container.remove(), this.parent = rx.parent, this.createContainer();
            for (let xx of this.manager.tooltipViews) this.container.appendChild(xx.dom);
            Ox = !0
          } else this.parent && this.view.themeClasses != this.classes && (this.classes = this.container.className = this.view.themeClasses);
          Ox && this.maybeMeasure()
        }
        createTooltip(xx, Hx) {
          let Ox = xx.create(this.view),
            rx = Hx ? Hx.dom : null;
          if (Ox.dom.classList.add("cm-tooltip"), xx.arrow && !Ox.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")) {
            let xx = document.createElement("div");
            xx.className = "cm-tooltip-arrow", Ox.dom.appendChild(xx)
          }
          return Ox.dom.style.position = this.position, Ox.dom.style.top = bh, Ox.dom.style.left = "0px", this.container.insertBefore(Ox.dom, rx), Ox.mount && Ox.mount(this.view), this.resizeObserver && this.resizeObserver.observe(Ox.dom), Ox
        }
        destroy() {
          var xx, Hx, Ox;
          this.view.win.removeEventListener("resize", this.measureSoon);
          for (let rx of this.manager.tooltipViews) rx.dom.remove(), null === (xx = rx.destroy) || void 0 === xx || xx.call(rx);
          this.parent && this.container.remove(), null === (Hx = this.resizeObserver) || void 0 === Hx || Hx.disconnect(), null === (Ox = this.intersectionObserver) || void 0 === Ox || Ox.disconnect(), clearTimeout(this.measureTimeout)
        }
        readMeasure() {
          let xx = 1,
            Hx = 1,
            Ox = !1;
          if ("fixed" == this.position && this.manager.tooltipViews.length) {
            let {
              dom: xx
            } = this.manager.tooltipViews[0];
            if (Wx.safari) {
              let Hx = xx.getBoundingClientRect();
              Ox = Math.abs(Hx.top + 1e4) > 1 || Math.abs(Hx.left) > 1
            } else Ox = !!xx.offsetParent && xx.offsetParent != this.container.ownerDocument.body
          }
          if (Ox || "absolute" == this.position)
            if (this.parent) {
              let Ox = this.parent.getBoundingClientRect();
              Ox.width && Ox.height && (xx = Ox.width / this.parent.offsetWidth, Hx = Ox.height / this.parent.offsetHeight)
            } else({
              scaleX: xx,
              scaleY: Hx
            } = this.view.viewState);
          let rx = this.view.scrollDOM.getBoundingClientRect(),
            Kx = JO(this.view);
          return {
            visible: {
              left: rx.left + Kx.left,
              top: rx.top + Kx.top,
              right: rx.right - Kx.right,
              bottom: rx.bottom - Kx.bottom
            },
            parent: this.parent ? this.container.getBoundingClientRect() : this.view.dom.getBoundingClientRect(),
            pos: this.manager.tooltips.map(((xx, Hx) => {
              let Ox = this.manager.tooltipViews[Hx];
              return Ox.getCoords ? Ox.getCoords(xx.pos) : this.view.coordsAtPos(xx.pos)
            })),
            size: this.manager.tooltipViews.map((xx => {
              let {
                dom: Hx
              } = xx;
              return Hx.getBoundingClientRect()
            })),
            space: this.view.state.facet(mh).tooltipSpace(this.view),
            scaleX: xx,
            scaleY: Hx,
            makeAbsolute: Ox
          }
        }
        writeMeasure(xx) {
          var Hx;
          if (xx.makeAbsolute) {
            this.madeAbsolute = !0, this.position = "absolute";
            for (let xx of this.manager.tooltipViews) xx.dom.style.position = "absolute"
          }
          let {
            visible: Ox,
            space: rx,
            scaleX: Kx,
            scaleY: hx
          } = xx, cx = [];
          for (let Jx = 0; Jx < this.manager.tooltips.length; Jx++) {
            let tx = this.manager.tooltips[Jx],
              Sx = this.manager.tooltipViews[Jx],
              {
                dom: Dx
              } = Sx,
              ox = xx.pos[Jx],
              ix = xx.size[Jx];
            if (!ox || !1 !== tx.clip && (ox.bottom <= Math.max(Ox.top, rx.top) || ox.top >= Math.min(Ox.bottom, rx.bottom) || ox.right < Math.max(Ox.left, rx.left) - .1 || ox.left > Math.min(Ox.right, rx.right) + .1)) {
              Dx.style.top = bh;
              continue
            }
            let Xx = tx.arrow ? Sx.dom.querySelector(".cm-tooltip-arrow") : null,
              Ix = Xx ? 7 : 0,
              jx = ix.right - ix.left,
              Nx = null !== (Hx = sh.get(Sx)) && void 0 !== Hx ? Hx : ix.bottom - ix.top,
              Ax = Sx.offset || ph,
              fx = this.view.textDirection == SH.LTR,
              Tx = ix.width > rx.right - rx.left ? fx ? rx.left : rx.right - ix.width : fx ? Math.max(rx.left, Math.min(ox.left - (Xx ? 14 : 0) + Ax.x, rx.right - jx)) : Math.min(Math.max(rx.left, ox.left - jx + (Xx ? 14 : 0) - Ax.x), rx.right - jx),
              ax = this.above[Jx];
            !tx.strictSide && (ax ? ox.top - Nx - Ix - Ax.y < rx.top : ox.bottom + Nx + Ix + Ax.y > rx.bottom) && ax == rx.bottom - ox.bottom > ox.top - rx.top && (ax = this.above[Jx] = !ax);
            let Px = (ax ? ox.top - rx.top : rx.bottom - ox.bottom) - Ix;
            if (Px < Nx && !1 !== Sx.resize) {
              if (Px < this.view.defaultLineHeight) {
                Dx.style.top = bh;
                continue
              }
              sh.set(Sx, Nx), Dx.style.height = (Nx = Px) / hx + "px"
            } else Dx.style.height && (Dx.style.height = "");
            let zx = ax ? ox.top - Nx - Ix - Ax.y : ox.bottom + Ix + Ax.y,
              Wx = Tx + jx;
            if (!0 !== Sx.overlap)
              for (let xx of cx) xx.left < Wx && xx.right > Tx && xx.top < zx + Nx && xx.bottom > zx && (zx = ax ? xx.top - Nx - 2 - Ix : xx.bottom + Ix + 2);
            if ("absolute" == this.position ? (Dx.style.top = (zx - xx.parent.top) / hx + "px", lh(Dx, (Tx - xx.parent.left) / Kx)) : (Dx.style.top = zx / hx + "px", lh(Dx, Tx / Kx)), Xx) {
              let xx = ox.left + (fx ? Ax.x : -Ax.x) - (Tx + 14 - 7);
              Xx.style.left = xx / Kx + "px"
            }!0 !== Sx.overlap && cx.push({
              left: Tx,
              top: zx,
              right: Wx,
              bottom: zx + Nx
            }), Dx.classList.toggle("cm-tooltip-above", ax), Dx.classList.toggle("cm-tooltip-below", !ax), Sx.positioned && Sx.positioned(xx.space)
          }
        }
        maybeMeasure() {
          if (this.manager.tooltips.length && (this.view.inView && this.view.requestMeasure(this.measureReq), this.inView != this.view.inView && (this.inView = this.view.inView, !this.inView)))
            for (let xx of this.manager.tooltipViews) xx.dom.style.top = bh
        }
      }, {
        eventObservers: {
          scroll() {
            this.maybeMeasure()
          }
        }
      });

    function lh(xx, Hx) {
      let Ox = parseInt(xx.style.left, 10);
      (isNaN(Ox) || Math.abs(Hx - Ox) > 1) && (xx.style.left = Hx + "px")
    }
    const eh = FK.baseTheme({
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
      ph = {
        x: 0,
        y: 0
      },
      Eh = rx.l.define({
        enables: [nh, eh]
      }),
      Rh = rx.l.define({
        combine: xx => xx.reduce(((xx, Hx) => xx.concat(Hx)), [])
      });
    class Uh {
      static create(xx) {
        return new Uh(xx)
      }
      constructor(xx) {
        this.view = xx, this.mounted = !1, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new Mh(xx, Rh, ((xx, Hx) => this.createHostedView(xx, Hx)), (xx => xx.dom.remove()))
      }
      createHostedView(xx, Hx) {
        let Ox = xx.create(this.view);
        return Ox.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(Ox.dom, Hx ? Hx.dom.nextSibling : this.dom.firstChild), this.mounted && Ox.mount && Ox.mount(this.view), Ox
      }
      mount(xx) {
        for (let Hx of this.manager.tooltipViews) Hx.mount && Hx.mount(xx);
        this.mounted = !0
      }
      positioned(xx) {
        for (let Hx of this.manager.tooltipViews) Hx.positioned && Hx.positioned(xx)
      }
      update(xx) {
        this.manager.update(xx)
      }
      destroy() {
        var xx;
        for (let Hx of this.manager.tooltipViews) null === (xx = Hx.destroy) || void 0 === xx || xx.call(Hx)
      }
      passProp(xx) {
        let Hx;
        for (let Ox of this.manager.tooltipViews) {
          let rx = Ox[xx];
          if (void 0 !== rx)
            if (void 0 === Hx) Hx = rx;
            else if (Hx !== rx) return
        }
        return Hx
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
    const qh = Eh.compute([Rh], (xx => {
      let Hx = xx.facet(Rh);
      return 0 === Hx.length ? null : {
        pos: Math.min(...Hx.map((xx => xx.pos))),
        end: Math.max(...Hx.map((xx => {
          var Hx;
          return null !== (Hx = xx.end) && void 0 !== Hx ? Hx : xx.pos
        }))),
        create: Uh.create,
        above: Hx[0].above,
        arrow: Hx.some((xx => xx.arrow))
      }
    }));
    class Lh {
      constructor(xx, Hx, Ox, rx, Kx) {
        this.view = xx, this.source = Hx, this.field = Ox, this.setHover = rx, this.hoverTime = Kx, this.hoverTimeout = -1, this.restartTimeout = -1, this.pending = null, this.lastMove = {
          x: 0,
          y: 0,
          target: xx.dom,
          time: 0
        }, this.checkHover = this.checkHover.bind(this), xx.dom.addEventListener("mouseleave", this.mouseleave = this.mouseleave.bind(this)), xx.dom.addEventListener("mousemove", this.mousemove = this.mousemove.bind(this))
      }
      update() {
        this.pending && (this.pending = null, clearTimeout(this.restartTimeout), this.restartTimeout = setTimeout((() => this.startHover()), 20))
      }
      get active() {
        return this.view.state.field(this.field)
      }
      checkHover() {
        if (this.hoverTimeout = -1, this.active.length) return;
        let xx = Date.now() - this.lastMove.time;
        xx < this.hoverTime ? this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime - xx) : this.startHover()
      }
      startHover() {
        clearTimeout(this.restartTimeout);
        let {
          view: xx,
          lastMove: Hx
        } = this, Ox = xx.docView.tile.nearest(Hx.target);
        if (!Ox) return;
        let rx, Kx = 1;
        if (Ox.isWidget()) rx = Ox.posAtStart;
        else {
          if (rx = xx.posAtCoords(Hx), null == rx) return;
          let Ox = xx.coordsAtPos(rx);
          if (!Ox || Hx.y < Ox.top || Hx.y > Ox.bottom || Hx.x < Ox.left - xx.defaultCharacterWidth || Hx.x > Ox.right + xx.defaultCharacterWidth) return;
          let hx = xx.bidiSpans(xx.state.doc.lineAt(rx)).find((xx => xx.from <= rx && xx.to >= rx)),
            cx = hx && hx.dir == SH.RTL ? -1 : 1;
          Kx = Hx.x < Ox.left ? -cx : cx
        }
        let hx = this.source(xx, rx, Kx);
        if (null === hx || void 0 === hx ? void 0 : hx.then) {
          let Hx = this.pending = {
            pos: rx
          };
          hx.then((Ox => {
            this.pending == Hx && (this.pending = null, !Ox || Array.isArray(Ox) && !Ox.length || xx.dispatch({
              effects: this.setHover.of(Array.isArray(Ox) ? Ox : [Ox])
            }))
          }), (Hx => wH(xx.state, Hx, "hover tooltip")))
        } else !hx || Array.isArray(hx) && !hx.length || xx.dispatch({
          effects: this.setHover.of(Array.isArray(hx) ? hx : [hx])
        })
      }
      get tooltip() {
        let xx = this.view.plugin(nh),
          Hx = xx ? xx.manager.tooltips.findIndex((xx => xx.create == Uh.create)) : -1;
        return Hx > -1 ? xx.manager.tooltipViews[Hx] : null
      }
      mousemove(xx) {
        var Hx, Ox;
        this.lastMove = {
          x: xx.clientX,
          y: xx.clientY,
          target: xx.target,
          time: Date.now()
        }, this.hoverTimeout < 0 && (this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime));
        let {
          active: rx,
          tooltip: Kx
        } = this;
        if (rx.length && Kx && ! function(xx, Hx) {
            let Ox, {
              left: rx,
              right: Kx,
              top: hx,
              bottom: cx
            } = xx.getBoundingClientRect();
            if (Ox = xx.querySelector(".cm-tooltip-arrow")) {
              let xx = Ox.getBoundingClientRect();
              hx = Math.min(xx.top, hx), cx = Math.max(xx.bottom, cx)
            }
            return Hx.clientX >= rx - Vh && Hx.clientX <= Kx + Vh && Hx.clientY >= hx - Vh && Hx.clientY <= cx + Vh
          }(Kx.dom, xx) || this.pending) {
          let {
            pos: Kx
          } = rx[0] || this.pending, hx = null !== (Ox = null === (Hx = rx[0]) || void 0 === Hx ? void 0 : Hx.end) && void 0 !== Ox ? Ox : Kx;
          (Kx == hx ? this.view.posAtCoords(this.lastMove) == Kx : function(xx, Hx, Ox, rx, Kx) {
            let hx = xx.scrollDOM.getBoundingClientRect(),
              cx = xx.documentTop + xx.documentPadding.top + xx.contentHeight;
            if (hx.left > rx || hx.right < rx || hx.top > Kx || Math.min(hx.bottom, cx) < Kx) return !1;
            let Jx = xx.posAtCoords({
              x: rx,
              y: Kx
            }, !1);
            return Jx >= Hx && Jx <= Ox
          }(this.view, Kx, hx, xx.clientX, xx.clientY)) || (this.view.dispatch({
            effects: this.setHover.of([])
          }), this.pending = null)
        }
      }
      mouseleave(xx) {
        clearTimeout(this.hoverTimeout), this.hoverTimeout = -1;
        let {
          active: Hx
        } = this;
        if (Hx.length) {
          let {
            tooltip: Hx
          } = this;
          Hx && Hx.dom.contains(xx.relatedTarget) ? this.watchTooltipLeave(Hx.dom) : this.view.dispatch({
            effects: this.setHover.of([])
          })
        }
      }
      watchTooltipLeave(xx) {
        let Hx = Ox => {
          xx.removeEventListener("mouseleave", Hx), this.active.length && !this.view.dom.contains(Ox.relatedTarget) && this.view.dispatch({
            effects: this.setHover.of([])
          })
        };
        xx.addEventListener("mouseleave", Hx)
      }
      destroy() {
        clearTimeout(this.hoverTimeout), clearTimeout(this.restartTimeout), this.view.dom.removeEventListener("mouseleave", this.mouseleave), this.view.dom.removeEventListener("mousemove", this.mousemove)
      }
    }
    const Vh = 4;

    function wh(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        Ox = rx.y.define(),
        Kx = rx.z.define({
          create: () => [],
          update(xx, Kx) {
            if (xx.length && (Hx.hideOnChange && (Kx.docChanged || Kx.selection) ? xx = [] : Hx.hideOn && (xx = xx.filter((xx => !Hx.hideOn(Kx, xx)))), Kx.docChanged)) {
              let Hx = [];
              for (let Ox of xx) {
                let xx = Kx.changes.mapPos(Ox.pos, -1, rx.n.TrackDel);
                if (null != xx) {
                  let rx = Object.assign(Object.create(null), Ox);
                  rx.pos = xx, null != rx.end && (rx.end = Kx.changes.mapPos(rx.end)), Hx.push(rx)
                }
              }
              xx = Hx
            }
            for (let Hx of Kx.effects) Hx.is(Ox) && (xx = Hx.value), Hx.is(Zh) && (xx = []);
            return xx
          },
          provide: xx => Rh.from(xx)
        });
      return {
        active: Kx,
        extension: [Kx, CH.define((rx => new Lh(rx, xx, Kx, Ox, Hx.hoverTime || 300))), qh]
      }
    }

    function Bh(xx, Hx) {
      let Ox = xx.plugin(nh);
      if (!Ox) return null;
      let rx = Ox.manager.tooltips.indexOf(Hx);
      return rx < 0 ? null : Ox.manager.tooltipViews[rx]
    }
    const Zh = rx.y.define();
    const gh = rx.l.define({
      combine(xx) {
        let Hx, Ox;
        for (let rx of xx) Hx = Hx || rx.topContainer, Ox = Ox || rx.bottomContainer;
        return {
          topContainer: Hx,
          bottomContainer: Ox
        }
      }
    });

    function Ch(xx, Hx) {
      let Ox = xx.plugin(kh),
        rx = Ox ? Ox.specs.indexOf(Hx) : -1;
      return rx > -1 ? Ox.panels[rx] : null
    }
    const kh = CH.fromClass(class {
      constructor(xx) {
        this.input = xx.state.facet(xc), this.specs = this.input.filter((xx => xx)), this.panels = this.specs.map((Hx => Hx(xx)));
        let Hx = xx.state.facet(gh);
        this.top = new yh(xx, !0, Hx.topContainer), this.bottom = new yh(xx, !1, Hx.bottomContainer), this.top.sync(this.panels.filter((xx => xx.top))), this.bottom.sync(this.panels.filter((xx => !xx.top)));
        for (let Ox of this.panels) Ox.dom.classList.add("cm-panel"), Ox.mount && Ox.mount()
      }
      update(xx) {
        let Hx = xx.state.facet(gh);
        this.top.container != Hx.topContainer && (this.top.sync([]), this.top = new yh(xx.view, !0, Hx.topContainer)), this.bottom.container != Hx.bottomContainer && (this.bottom.sync([]), this.bottom = new yh(xx.view, !1, Hx.bottomContainer)), this.top.syncClasses(), this.bottom.syncClasses();
        let Ox = xx.state.facet(xc);
        if (Ox != this.input) {
          let Hx = Ox.filter((xx => xx)),
            rx = [],
            Kx = [],
            hx = [],
            cx = [];
          for (let Ox of Hx) {
            let Hx, Jx = this.specs.indexOf(Ox);
            Jx < 0 ? (Hx = Ox(xx.view), cx.push(Hx)) : (Hx = this.panels[Jx], Hx.update && Hx.update(xx)), rx.push(Hx), (Hx.top ? Kx : hx).push(Hx)
          }
          this.specs = Hx, this.panels = rx, this.top.sync(Kx), this.bottom.sync(hx);
          for (let xx of cx) xx.dom.classList.add("cm-panel"), xx.mount && xx.mount()
        } else
          for (let rx of this.panels) rx.update && rx.update(xx)
      }
      destroy() {
        this.top.sync([]), this.bottom.sync([])
      }
    }, {
      provide: xx => FK.scrollMargins.of((Hx => {
        let Ox = Hx.plugin(xx);
        return Ox && {
          top: Ox.top.scrollMargin(),
          bottom: Ox.bottom.scrollMargin()
        }
      }))
    });
    class yh {
      constructor(xx, Hx, Ox) {
        this.view = xx, this.top = Hx, this.container = Ox, this.dom = void 0, this.classes = "", this.panels = [], this.syncClasses()
      }
      sync(xx) {
        for (let Hx of this.panels) Hx.destroy && xx.indexOf(Hx) < 0 && Hx.destroy();
        this.panels = xx, this.syncDOM()
      }
      syncDOM() {
        if (0 == this.panels.length) return void(this.dom && (this.dom.remove(), this.dom = void 0));
        if (!this.dom) {
          this.dom = document.createElement("div"), this.dom.className = this.top ? "cm-panels cm-panels-top" : "cm-panels cm-panels-bottom", this.dom.style[this.top ? "top" : "bottom"] = "0";
          let xx = this.container || this.view.dom;
          xx.insertBefore(this.dom, this.top ? xx.firstChild : null)
        }
        let xx = this.dom.firstChild;
        for (let Hx of this.panels)
          if (Hx.dom.parentNode == this.dom) {
            for (; xx != Hx.dom;) xx = vh(xx);
            xx = xx.nextSibling
          } else this.dom.insertBefore(Hx.dom, xx);
        for (; xx;) xx = vh(xx)
      }
      scrollMargin() {
        return !this.dom || this.container ? 0 : Math.max(0, this.top ? this.dom.getBoundingClientRect().bottom - Math.max(0, this.view.scrollDOM.getBoundingClientRect().top) : Math.min(innerHeight, this.view.scrollDOM.getBoundingClientRect().bottom) - this.dom.getBoundingClientRect().top)
      }
      syncClasses() {
        if (this.container && this.classes != this.view.themeClasses) {
          for (let xx of this.classes.split(" ")) xx && this.container.classList.remove(xx);
          for (let xx of (this.classes = this.view.themeClasses).split(" ")) xx && this.container.classList.add(xx)
        }
      }
    }

    function vh(xx) {
      let Hx = xx.nextSibling;
      return xx.remove(), Hx
    }
    const xc = rx.l.define({
      enables: kh
    });

    function Hc(xx, Hx) {
      let Ox, Kx = new Promise((xx => Ox = xx)),
        hx = xx => function(xx, Hx, Ox) {
          let rx = Hx.content ? Hx.content(xx, (() => cx(null))) : null;
          if (!rx) {
            if (rx = (0, ox.b)("form"), Hx.input) {
              let xx = (0, ox.b)("input", Hx.input);
              /^(text|password|number|email|tel|url)$/.test(xx.type) && xx.classList.add("cm-textfield"), xx.name || (xx.name = "input"), rx.appendChild((0, ox.b)("label", (Hx.label || "") + ": ", xx))
            } else rx.appendChild(document.createTextNode(Hx.label || ""));
            rx.appendChild(document.createTextNode(" ")), rx.appendChild((0, ox.b)("button", {
              class: "cm-button",
              type: "submit"
            }, Hx.submitLabel || "OK"))
          }
          let Kx = "FORM" == rx.nodeName ? [rx] : rx.querySelectorAll("form");
          for (let Jx = 0; Jx < Kx.length; Jx++) {
            let xx = Kx[Jx];
            xx.addEventListener("keydown", (Hx => {
              27 == Hx.keyCode ? (Hx.preventDefault(), cx(null)) : 13 == Hx.keyCode && (Hx.preventDefault(), cx(xx))
            })), xx.addEventListener("submit", (Hx => {
              Hx.preventDefault(), cx(xx)
            }))
          }
          let hx = (0, ox.b)("div", rx, (0, ox.b)("button", {
            onclick: () => cx(null),
            "aria-label": xx.state.phrase("close"),
            class: "cm-dialog-close",
            type: "button"
          }, ["\xd7"]));
          Hx.class && (hx.className = Hx.class);

          function cx(Hx) {
            hx.contains(hx.ownerDocument.activeElement) && xx.focus(), Ox(Hx)
          }
          return hx.classList.add("cm-dialog"), {
            dom: hx,
            top: Hx.top,
            mount: () => {
              if (Hx.focus) {
                let xx;
                xx = "string" == typeof Hx.focus ? rx.querySelector(Hx.focus) : rx.querySelector("input") || rx.querySelector("button"), xx && "select" in xx ? xx.select() : xx && "focus" in xx && xx.focus()
              }
            }
          }
        }(xx, Hx, Ox);
      xx.state.field(Oc, !1) ? xx.dispatch({
        effects: rc.of(hx)
      }) : xx.dispatch({
        effects: rx.y.appendConfig.of(Oc.init((() => [hx])))
      });
      let cx = Kc.of(hx);
      return {
        close: cx,
        result: Kx.then((Hx => ((xx.win.queueMicrotask || (Hx => xx.win.setTimeout(Hx, 10)))((() => {
          xx.state.field(Oc).indexOf(hx) > -1 && xx.dispatch({
            effects: cx
          })
        })), Hx)))
      }
    }
    const Oc = rx.z.define({
        create: () => [],
        update(xx, Hx) {
          for (let Ox of Hx.effects) Ox.is(rc) ? xx = [Ox.value].concat(xx) : Ox.is(Kc) && (xx = xx.filter((xx => xx != Ox.value)));
          return xx
        },
        provide: xx => xc.computeN([xx], (Hx => Hx.field(xx)))
      }),
      rc = rx.y.define(),
      Kc = rx.y.define();
    class hc extends rx.v {
      compare(xx) {
        return this == xx || this.constructor == xx.constructor && this.eq(xx)
      }
      eq(xx) {
        return !1
      }
      destroy(xx) {}
    }
    hc.prototype.elementClass = "", hc.prototype.toDOM = void 0, hc.prototype.mapMode = rx.n.TrackBefore, hc.prototype.startSide = hc.prototype.endSide = -1, hc.prototype.point = !0;
    const cc = rx.l.define(),
      Jc = rx.l.define(),
      tc = {
        class: "",
        renderEmptyElements: !1,
        elementStyle: "",
        markers: () => rx.t.empty,
        lineMarker: () => null,
        widgetMarker: () => null,
        lineMarkerChange: null,
        initialSpacer: null,
        updateSpacer: null,
        domEventHandlers: {},
        side: "before"
      },
      Sc = rx.l.define();

    function Dc(xx) {
      return [ic(), Sc.of({
        ...tc,
        ...xx
      })]
    }
    const oc = rx.l.define({
      combine: xx => xx.some((xx => xx))
    });

    function ic(xx) {
      let Hx = [Xc];
      return xx && !1 === xx.fixed && Hx.push(oc.of(!0)), Hx
    }
    const Xc = CH.fromClass(class {
      constructor(xx) {
        this.view = xx, this.domAfter = null, this.prevViewport = xx.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.gutters = xx.state.facet(Sc).map((Hx => new Ac(xx, Hx))), this.fixed = !xx.state.facet(oc);
        for (let Hx of this.gutters) "after" == Hx.config.side ? this.getDOMAfter().appendChild(Hx.dom) : this.dom.appendChild(Hx.dom);
        this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), xx.scrollDOM.insertBefore(this.dom, xx.contentDOM)
      }
      getDOMAfter() {
        return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domAfter.style.position = this.fixed ? "sticky" : "", this.view.scrollDOM.appendChild(this.domAfter)), this.domAfter
      }
      update(xx) {
        if (this.updateGutters(xx)) {
          let Hx = this.prevViewport,
            Ox = xx.view.viewport,
            rx = Math.min(Hx.to, Ox.to) - Math.max(Hx.from, Ox.from);
          this.syncGutters(rx < .8 * (Ox.to - Ox.from))
        }
        if (xx.geometryChanged) {
          let xx = this.view.contentHeight / this.view.scaleY + "px";
          this.dom.style.minHeight = xx, this.domAfter && (this.domAfter.style.minHeight = xx)
        }
        this.view.state.facet(oc) != !this.fixed && (this.fixed = !this.fixed, this.dom.style.position = this.fixed ? "sticky" : "", this.domAfter && (this.domAfter.style.position = this.fixed ? "sticky" : "")), this.prevViewport = xx.view.viewport
      }
      syncGutters(xx) {
        let Hx = this.dom.nextSibling;
        xx && (this.dom.remove(), this.domAfter && this.domAfter.remove());
        let Ox = rx.t.iter(this.view.state.facet(cc), this.view.viewport.from),
          Kx = [],
          hx = this.gutters.map((xx => new Nc(xx, this.view.viewport, -this.view.documentPadding.top)));
        for (let rx of this.view.viewportLineBlocks)
          if (Kx.length && (Kx = []), Array.isArray(rx.type)) {
            let xx = !0;
            for (let Hx of rx.type)
              if (Hx.type == Mx.Text && xx) {
                jc(Ox, Kx, Hx.from);
                for (let xx of hx) xx.line(this.view, Hx, Kx);
                xx = !1
              } else if (Hx.widget)
              for (let xx of hx) xx.widget(this.view, Hx)
          } else if (rx.type == Mx.Text) {
          jc(Ox, Kx, rx.from);
          for (let xx of hx) xx.line(this.view, rx, Kx)
        } else if (rx.widget)
          for (let xx of hx) xx.widget(this.view, rx);
        for (let rx of hx) rx.finish();
        xx && (this.view.scrollDOM.insertBefore(this.dom, Hx), this.domAfter && this.view.scrollDOM.appendChild(this.domAfter))
      }
      updateGutters(xx) {
        let Hx = xx.startState.facet(Sc),
          Ox = xx.state.facet(Sc),
          Kx = xx.docChanged || xx.heightChanged || xx.viewportChanged || !rx.t.eq(xx.startState.facet(cc), xx.state.facet(cc), xx.view.viewport.from, xx.view.viewport.to);
        if (Hx == Ox)
          for (let rx of this.gutters) rx.update(xx) && (Kx = !0);
        else {
          Kx = !0;
          let rx = [];
          for (let Kx of Ox) {
            let Ox = Hx.indexOf(Kx);
            Ox < 0 ? rx.push(new Ac(this.view, Kx)) : (this.gutters[Ox].update(xx), rx.push(this.gutters[Ox]))
          }
          for (let xx of this.gutters) xx.dom.remove(), rx.indexOf(xx) < 0 && xx.destroy();
          for (let xx of rx) "after" == xx.config.side ? this.getDOMAfter().appendChild(xx.dom) : this.dom.appendChild(xx.dom);
          this.gutters = rx
        }
        return Kx
      }
      destroy() {
        for (let xx of this.gutters) xx.destroy();
        this.dom.remove(), this.domAfter && this.domAfter.remove()
      }
    }, {
      provide: xx => FK.scrollMargins.of((Hx => {
        let Ox = Hx.plugin(xx);
        if (!Ox || 0 == Ox.gutters.length || !Ox.fixed) return null;
        let rx = Ox.dom.offsetWidth * Hx.scaleX,
          Kx = Ox.domAfter ? Ox.domAfter.offsetWidth * Hx.scaleX : 0;
        return Hx.textDirection == SH.LTR ? {
          left: rx,
          right: Kx
        } : {
          right: rx,
          left: Kx
        }
      }))
    });

    function Ic(xx) {
      return Array.isArray(xx) ? xx : [xx]
    }

    function jc(xx, Hx, Ox) {
      for (; xx.value && xx.from <= Ox;) xx.from == Ox && Hx.push(xx.value), xx.next()
    }
    class Nc {
      constructor(xx, Hx, Ox) {
        this.gutter = xx, this.height = Ox, this.i = 0, this.cursor = rx.t.iter(xx.markers, Hx.from)
      }
      addElement(xx, Hx, Ox) {
        let {
          gutter: rx
        } = this, Kx = (Hx.top - this.height) / xx.scaleY, hx = Hx.height / xx.scaleY;
        if (this.i == rx.elements.length) {
          let Hx = new fc(xx, hx, Kx, Ox);
          rx.elements.push(Hx), rx.dom.appendChild(Hx.dom)
        } else rx.elements[this.i].update(xx, hx, Kx, Ox);
        this.height = Hx.bottom, this.i++
      }
      line(xx, Hx, Ox) {
        let rx = [];
        jc(this.cursor, rx, Hx.from), Ox.length && (rx = rx.concat(Ox));
        let Kx = this.gutter.config.lineMarker(xx, Hx, rx);
        Kx && rx.unshift(Kx);
        let hx = this.gutter;
        (0 != rx.length || hx.config.renderEmptyElements) && this.addElement(xx, Hx, rx)
      }
      widget(xx, Hx) {
        let Ox = this.gutter.config.widgetMarker(xx, Hx.widget, Hx),
          rx = Ox ? [Ox] : null;
        for (let Kx of xx.state.facet(Jc)) {
          let Ox = Kx(xx, Hx.widget, Hx);
          Ox && (rx || (rx = [])).push(Ox)
        }
        rx && this.addElement(xx, Hx, rx)
      }
      finish() {
        let xx = this.gutter;
        for (; xx.elements.length > this.i;) {
          let Hx = xx.elements.pop();
          xx.dom.removeChild(Hx.dom), Hx.destroy()
        }
      }
    }
    class Ac {
      constructor(xx, Hx) {
        this.view = xx, this.config = Hx, this.elements = [], this.spacer = null, this.dom = document.createElement("div"), this.dom.className = "cm-gutter" + (this.config.class ? " " + this.config.class : "");
        for (let Ox in Hx.domEventHandlers) this.dom.addEventListener(Ox, (rx => {
          let Kx, hx = rx.target;
          if (hx != this.dom && this.dom.contains(hx)) {
            for (; hx.parentNode != this.dom;) hx = hx.parentNode;
            let xx = hx.getBoundingClientRect();
            Kx = (xx.top + xx.bottom) / 2
          } else Kx = rx.clientY;
          let cx = xx.lineBlockAtHeight(Kx - xx.documentTop);
          Hx.domEventHandlers[Ox](xx, cx, rx) && rx.preventDefault()
        }));
        this.markers = Ic(Hx.markers(xx)), Hx.initialSpacer && (this.spacer = new fc(xx, 0, 0, [Hx.initialSpacer(xx)]), this.dom.appendChild(this.spacer.dom), this.spacer.dom.style.cssText += "visibility: hidden; pointer-events: none")
      }
      update(xx) {
        let Hx = this.markers;
        if (this.markers = Ic(this.config.markers(xx.view)), this.spacer && this.config.updateSpacer) {
          let Hx = this.config.updateSpacer(this.spacer.markers[0], xx);
          Hx != this.spacer.markers[0] && this.spacer.update(xx.view, 0, 0, [Hx])
        }
        let Ox = xx.view.viewport;
        return !rx.t.eq(this.markers, Hx, Ox.from, Ox.to) || !!this.config.lineMarkerChange && this.config.lineMarkerChange(xx)
      }
      destroy() {
        for (let xx of this.elements) xx.destroy()
      }
    }
    class fc {
      constructor(xx, Hx, Ox, rx) {
        this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(xx, Hx, Ox, rx)
      }
      update(xx, Hx, Ox, rx) {
        this.height != Hx && (this.height = Hx, this.dom.style.height = Hx + "px"), this.above != Ox && (this.dom.style.marginTop = (this.above = Ox) ? Ox + "px" : ""),
          function(xx, Hx) {
            if (xx.length != Hx.length) return !1;
            for (let Ox = 0; Ox < xx.length; Ox++)
              if (!xx[Ox].compare(Hx[Ox])) return !1;
            return !0
          }(this.markers, rx) || this.setMarkers(xx, rx)
      }
      setMarkers(xx, Hx) {
        let Ox = "cm-gutterElement",
          rx = this.dom.firstChild;
        for (let Kx = 0, hx = 0;;) {
          let cx = hx,
            Jx = Kx < Hx.length ? Hx[Kx++] : null,
            tx = !1;
          if (Jx) {
            let xx = Jx.elementClass;
            xx && (Ox += " " + xx);
            for (let Hx = hx; Hx < this.markers.length; Hx++)
              if (this.markers[Hx].compare(Jx)) {
                cx = Hx, tx = !0;
                break
              }
          } else cx = this.markers.length;
          for (; hx < cx;) {
            let xx = this.markers[hx++];
            if (xx.toDOM) {
              xx.destroy(rx);
              let Hx = rx.nextSibling;
              rx.remove(), rx = Hx
            }
          }
          if (!Jx) break;
          Jx.toDOM && (tx ? rx = rx.nextSibling : this.dom.insertBefore(Jx.toDOM(xx), rx)), tx && hx++
        }
        this.dom.className = Ox, this.markers = Hx
      }
      destroy() {
        this.setMarkers(null, [])
      }
    }
    const Tc = rx.l.define(),
      ac = rx.l.define(),
      Pc = rx.l.define({
        combine: xx => (0, rx.I)(xx, {
          formatNumber: String,
          domEventHandlers: {}
        }, {
          domEventHandlers(xx, Hx) {
            let Ox = Object.assign({}, xx);
            for (let rx in Hx) {
              let xx = Ox[rx],
                Kx = Hx[rx];
              Ox[rx] = xx ? (Hx, Ox, rx) => xx(Hx, Ox, rx) || Kx(Hx, Ox, rx) : Kx
            }
            return Ox
          }
        })
      });
    class zc extends hc {
      constructor(xx) {
        super(), this.number = xx
      }
      eq(xx) {
        return this.number == xx.number
      }
      toDOM() {
        return document.createTextNode(this.number)
      }
    }

    function Wc(xx, Hx) {
      return xx.state.facet(Pc).formatNumber(Hx, xx.state)
    }
    const Yc = Sc.compute([Pc], (xx => ({
      class: "cm-lineNumbers",
      renderEmptyElements: !1,
      markers: xx => xx.state.facet(Tc),
      lineMarker: (xx, Hx, Ox) => Ox.some((xx => xx.toDOM)) ? null : new zc(Wc(xx, xx.state.doc.lineAt(Hx.from).number)),
      widgetMarker: (xx, Hx, Ox) => {
        for (let rx of xx.state.facet(ac)) {
          let Kx = rx(xx, Hx, Ox);
          if (Kx) return Kx
        }
        return null
      },
      lineMarkerChange: xx => xx.startState.facet(Pc) != xx.state.facet(Pc),
      initialSpacer: xx => new zc(Wc(xx, uc(xx.state.doc.lines))),
      updateSpacer(xx, Hx) {
        let Ox = Wc(Hx.view, uc(Hx.view.state.doc.lines));
        return Ox == xx.number ? xx : new zc(Ox)
      },
      domEventHandlers: xx.facet(Pc).domEventHandlers,
      side: "before"
    })));

    function Fc() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Pc.of(xx), ic(), Yc]
    }

    function uc(xx) {
      let Hx = 9;
      for (; Hx < xx;) Hx = 10 * Hx + 9;
      return Hx
    }
    const dc = new class extends hc {
        constructor() {
          super(...arguments), this.elementClass = "cm-activeLineGutter"
        }
      },
      Gc = cc.compute(["selection"], (xx => {
        let Hx = [],
          Ox = -1;
        for (let rx of xx.selection.bN) {
          let Kx = xx.doc.lineAt(rx.head).from;
          Kx > Ox && (Ox = Kx, Hx.push(dc.range(Kx)))
        }
        return rx.t.of(Hx)
      }));

    function bc() {
      return Gc
    }
  },
  54722: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      A: () => Ix,
      d: () => rx,
      h: () => Xx,
      l: () => cx,
      m: () => Dx,
      p: () => Sx,
      s: () => mx,
      v: () => nx,
      z: () => sx
    });
    const rx = 1024;
    let Kx = 0;
    class hx {
      constructor(xx, Hx) {
        this.from = xx, this.to = Hx
      }
    }
    class cx {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.id = Kx++, this.perNode = !!xx.perNode, this.deserialize = xx.deserialize || (() => {
          throw new Error("This node type doesn't define a deserialize function")
        }), this.combine = xx.combine || null
      }
      add(xx) {
        if (this.perNode) throw new RangeError("Can't add per-node props to node types");
        return "function" != typeof xx && (xx = Sx.match(xx)), Hx => {
          let Ox = xx(Hx);
          return void 0 === Ox ? null : [this, Ox]
        }
      }
    }
    cx.closedBy = new cx({
      deserialize: xx => xx.split(" ")
    }), cx.openedBy = new cx({
      deserialize: xx => xx.split(" ")
    }), cx.group = new cx({
      deserialize: xx => xx.split(" ")
    }), cx.isolate = new cx({
      deserialize: xx => {
        if (xx && "rtl" != xx && "ltr" != xx && "auto" != xx) throw new RangeError("Invalid value for isolate: " + xx);
        return xx || "auto"
      }
    }), cx.contextHash = new cx({
      perNode: !0
    }), cx.lookAhead = new cx({
      perNode: !0
    }), cx.mounted = new cx({
      perNode: !0
    });
    class Jx {
      constructor(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.tree = xx, this.overlay = Hx, this.parser = Ox, this.bracketed = rx
      }
      static get(xx) {
        return xx && xx.props && xx.props[cx.mounted.id]
      }
    }
    const tx = Object.create(null);
    class Sx {
      constructor(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.name = xx, this.props = Hx, this.id = Ox, this.flags = rx
      }
      static define(xx) {
        let Hx = xx.props && xx.props.length ? Object.create(null) : tx,
          Ox = (xx.top ? 1 : 0) | (xx.skipped ? 2 : 0) | (xx.error ? 4 : 0) | (null == xx.name ? 8 : 0),
          rx = new Sx(xx.name || "", Hx, xx.id, Ox);
        if (xx.props)
          for (let Kx of xx.props)
            if (Array.isArray(Kx) || (Kx = Kx(rx)), Kx) {
              if (Kx[0].perNode) throw new RangeError("Can't store a per-node prop on a node type");
              Hx[Kx[0].id] = Kx[1]
            } return rx
      }
      prop(xx) {
        return this.props[xx.id]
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
      is(xx) {
        if ("string" == typeof xx) {
          if (this.name == xx) return !0;
          let Hx = this.prop(cx.group);
          return !!Hx && Hx.indexOf(xx) > -1
        }
        return this.id == xx
      }
      static match(xx) {
        let Hx = Object.create(null);
        for (let Ox in xx)
          for (let rx of Ox.split(" ")) Hx[rx] = xx[Ox];
        return xx => {
          for (let Ox = xx.prop(cx.group), rx = -1; rx < (Ox ? Ox.length : 0); rx++) {
            let Kx = Hx[rx < 0 ? xx.name : Ox[rx]];
            if (Kx) return Kx
          }
        }
      }
    }
    Sx.none = new Sx("", Object.create(null), 0, 8);
    class Dx {
      constructor(xx) {
        this.types = xx;
        for (let Hx = 0; Hx < xx.length; Hx++)
          if (xx[Hx].id != Hx) throw new RangeError("Node type ids should correspond to array positions when creating a node set")
      }
      extend() {
        let xx = [];
        for (var Hx = arguments.length, Ox = new Array(Hx), rx = 0; rx < Hx; rx++) Ox[rx] = arguments[rx];
        for (let Kx of this.types) {
          let Hx = null;
          for (let xx of Ox) {
            let Ox = xx(Kx);
            if (Ox) {
              Hx || (Hx = Object.assign({}, Kx.props));
              let xx = Ox[1],
                rx = Ox[0];
              rx.combine && rx.id in Hx && (xx = rx.combine(Hx[rx.id], xx)), Hx[rx.id] = xx
            }
          }
          xx.push(Hx ? new Sx(Kx.name, Hx, Kx.id, Kx.flags) : Kx)
        }
        return new Dx(xx)
      }
    }
    const ox = new WeakMap,
      ix = new WeakMap;
    var Xx;
    ! function(xx) {
      xx[xx.ExcludeBuffers = 1] = "ExcludeBuffers", xx[xx.IncludeAnonymous = 2] = "IncludeAnonymous", xx[xx.IgnoreMounts = 4] = "IgnoreMounts", xx[xx.IgnoreOverlays = 8] = "IgnoreOverlays", xx[xx.EnterBracketed = 16] = "EnterBracketed"
    }(Xx || (Xx = {}));
    class Ix {
      constructor(xx, Hx, Ox, rx, Kx) {
        if (this.type = xx, this.children = Hx, this.positions = Ox, this.length = rx, this.props = null, Kx && Kx.length) {
          this.props = Object.create(null);
          for (let [xx, Hx] of Kx) this.props["number" == typeof xx ? xx : xx.id] = Hx
        }
      }
      toString() {
        let xx = Jx.get(this);
        if (xx && !xx.overlay) return xx.tree.toString();
        let Hx = "";
        for (let Ox of this.children) {
          let xx = Ox.toString();
          xx && (Hx && (Hx += ","), Hx += xx)
        }
        return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (Hx.length ? "(" + Hx + ")" : "") : Hx
      }
      cursor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return new dx(this.topNode, xx)
      }
      cursorAt(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ox = ox.get(this) || this.topNode,
          rx = new dx(Ox);
        return rx.moveTo(xx, Hx), ox.set(this, rx._tree), rx
      }
      get topNode() {
        return new ax(this, 0, 0, null)
      }
      resolve(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ox = fx(ox.get(this) || this.topNode, xx, Hx, !1);
        return ox.set(this, Ox), Ox
      }
      resolveInner(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ox = fx(ix.get(this) || this.topNode, xx, Hx, !0);
        return ix.set(this, Ox), Ox
      }
      resolveStack(xx) {
        return function(xx, Hx, Ox) {
          let rx = xx.resolveInner(Hx, Ox),
            Kx = null;
          for (let hx = rx instanceof ax ? rx : rx.context.parent; hx; hx = hx.parent)
            if (hx.index < 0) {
              let xx = hx.parent;
              (Kx || (Kx = [rx])).push(xx.resolve(Hx, Ox)), hx = xx
            } else {
              let xx = Jx.get(hx.tree);
              if (xx && xx.overlay && xx.overlay[0].from <= Hx && xx.overlay[xx.overlay.length - 1].to >= Hx) {
                let cx = new ax(xx.tree, xx.overlay[0].from + hx.from, -1, hx);
                (Kx || (Kx = [rx])).push(fx(cx, Hx, Ox, !1))
              }
            } return Kx ? Fx(Kx) : rx
        }(this, xx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0)
      }
      iterate(xx) {
        let {
          enter: Hx,
          leave: Ox,
          from: rx = 0,
          to: Kx = this.length
        } = xx, hx = xx.mode || 0, cx = (hx & Xx.IncludeAnonymous) > 0;
        for (let Jx = this.cursor(hx | Xx.IncludeAnonymous);;) {
          let xx = !1;
          if (Jx.from <= Kx && Jx.to >= rx && (!cx && Jx.type.isAnonymous || !1 !== Hx(Jx))) {
            if (Jx.firstChild()) continue;
            xx = !0
          }
          for (; xx && Ox && (cx || !Jx.type.isAnonymous) && Ox(Jx), !Jx.nextSibling();) {
            if (!Jx.parent()) return;
            xx = !0
          }
        }
      }
      prop(xx) {
        return xx.perNode ? this.props ? this.props[xx.id] : void 0 : this.type.prop(xx)
      }
      get propValues() {
        let xx = [];
        if (this.props)
          for (let Hx in this.props) xx.push([+Hx, this.props[Hx]]);
        return xx
      }
      balance() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return this.children.length <= 8 ? this : Qx(Sx.none, this.children, this.positions, 0, this.children.length, 0, this.length, ((xx, Hx, Ox) => new Ix(this.type, xx, Hx, Ox, this.propValues)), xx.makeTree || ((xx, Hx, Ox) => new Ix(Sx.none, xx, Hx, Ox)))
      }
      static build(xx) {
        return function(xx) {
          var Hx;
          let {
            buffer: Ox,
            nodeSet: Kx,
            maxBufferLength: hx = rx,
            reused: Jx = [],
            minRepeatType: tx = Kx.types.length
          } = xx, Sx = Array.isArray(Ox) ? new jx(Ox, Ox.length) : Ox, Dx = Kx.types, ox = 0, ix = 0;

          function Xx(xx, Hx, Ox, rx, cx, Ix) {
            let {
              id: jx,
              start: Wx,
              end: Yx,
              size: Fx
            } = Sx, ux = ix, dx = ox;
            if (Fx < 0) {
              if (Sx.next(), -1 == Fx) {
                let Hx = Jx[jx];
                return Ox.push(Hx), void rx.push(Wx - xx)
              }
              if (-3 == Fx) return void(ox = jx);
              if (-4 == Fx) return void(ix = jx);
              throw new RangeError(`Unrecognized record size: ${Fx}`)
            }
            let Gx, bx, Mx = Dx[jx],
              mx = Wx - xx;
            if (Yx - Wx <= hx && (bx = Px(Sx.pos - Hx, cx))) {
              let Hx = new Uint16Array(bx.size - bx.skip),
                Ox = Sx.pos - bx.size,
                rx = Hx.length;
              for (; Sx.pos > Ox;) rx = zx(bx.start, Hx, rx);
              Gx = new Nx(Hx, Yx - bx.start, Kx), mx = bx.start - xx
            } else {
              let xx = Sx.pos - Fx;
              Sx.next();
              let Hx = [],
                Ox = [],
                rx = jx >= tx ? jx : -1,
                Kx = 0,
                cx = Yx;
              for (; Sx.pos > xx;) rx >= 0 && Sx.id == rx && Sx.size >= 0 ? (Sx.end <= cx - hx && (Tx(Hx, Ox, Wx, Kx, Sx.end, cx, rx, ux, dx), Kx = Hx.length, cx = Sx.end), Sx.next()) : Ix > 2500 ? Ax(Wx, xx, Hx, Ox) : Xx(Wx, xx, Hx, Ox, rx, Ix + 1);
              if (rx >= 0 && Kx > 0 && Kx < Hx.length && Tx(Hx, Ox, Wx, Kx, Wx, cx, rx, ux, dx), Hx.reverse(), Ox.reverse(), rx > -1 && Kx > 0) {
                let xx = fx(Mx, dx);
                Gx = Qx(Mx, Hx, Ox, 0, Hx.length, 0, Yx - Wx, xx, xx)
              } else Gx = ax(Mx, Hx, Ox, Yx - Wx, ux - Yx, dx)
            }
            Ox.push(Gx), rx.push(mx)
          }

          function Ax(xx, Hx, Ox, rx) {
            let cx = [],
              Jx = 0,
              tx = -1;
            for (; Sx.pos > Hx;) {
              let {
                id: xx,
                start: Hx,
                end: Ox,
                size: rx
              } = Sx;
              if (rx > 4) Sx.next();
              else {
                if (tx > -1 && Hx < tx) break;
                tx < 0 && (tx = Ox - hx), cx.push(xx, Hx, Ox), Jx++, Sx.next()
              }
            }
            if (Jx) {
              let Hx = new Uint16Array(4 * Jx),
                hx = cx[cx.length - 2];
              for (let xx = cx.length - 3, Ox = 0; xx >= 0; xx -= 3) Hx[Ox++] = cx[xx], Hx[Ox++] = cx[xx + 1] - hx, Hx[Ox++] = cx[xx + 2] - hx, Hx[Ox++] = Ox;
              Ox.push(new Nx(Hx, cx[2] - hx, Kx)), rx.push(hx - xx)
            }
          }

          function fx(xx, Hx) {
            return (Ox, rx, Kx) => {
              let hx, Jx, tx = 0,
                Sx = Ox.length - 1;
              if (Sx >= 0 && (hx = Ox[Sx]) instanceof Ix) {
                if (!Sx && hx.type == xx && hx.length == Kx) return hx;
                (Jx = hx.prop(cx.lookAhead)) && (tx = rx[Sx] + hx.length + Jx)
              }
              return ax(xx, Ox, rx, Kx, tx, Hx)
            }
          }

          function Tx(xx, Hx, Ox, rx, hx, cx, Jx, tx, Sx) {
            let Dx = [],
              ox = [];
            for (; xx.length > rx;) Dx.push(xx.pop()), ox.push(Hx.pop() + Ox - hx);
            xx.push(ax(Kx.types[Jx], Dx, ox, cx - hx, tx - cx, Sx)), Hx.push(hx - Ox)
          }

          function ax(xx, Hx, Ox, rx, Kx, hx, Jx) {
            if (hx) {
              let xx = [cx.contextHash, hx];
              Jx = Jx ? [xx].concat(Jx) : [xx]
            }
            if (Kx > 25) {
              let xx = [cx.lookAhead, Kx];
              Jx = Jx ? [xx].concat(Jx) : [xx]
            }
            return new Ix(xx, Hx, Ox, rx, Jx)
          }

          function Px(xx, Hx) {
            let Ox = Sx.fork(),
              rx = 0,
              Kx = 0,
              cx = 0,
              Jx = Ox.end - hx,
              Dx = {
                size: 0,
                start: 0,
                skip: 0
              };
            xx: for (let hx = Ox.pos - xx; Ox.pos > hx;) {
              let xx = Ox.size;
              if (Ox.id == Hx && xx >= 0) {
                Dx.size = rx, Dx.start = Kx, Dx.skip = cx, cx += 4, rx += 4, Ox.next();
                continue
              }
              let Sx = Ox.pos - xx;
              if (xx < 0 || Sx < hx || Ox.start < Jx) break;
              let ox = Ox.id >= tx ? 4 : 0,
                ix = Ox.start;
              for (Ox.next(); Ox.pos > Sx;) {
                if (Ox.size < 0) {
                  if (-3 != Ox.size && -4 != Ox.size) break xx;
                  ox += 4
                } else Ox.id >= tx && (ox += 4);
                Ox.next()
              }
              Kx = ix, rx += xx, cx += ox
            }
            return (Hx < 0 || rx == xx) && (Dx.size = rx, Dx.start = Kx, Dx.skip = cx), Dx.size > 4 ? Dx : void 0
          }

          function zx(xx, Hx, Ox) {
            let {
              id: rx,
              start: Kx,
              end: hx,
              size: cx
            } = Sx;
            if (Sx.next(), cx >= 0 && rx < tx) {
              let Jx = Ox;
              if (cx > 4) {
                let rx = Sx.pos - (cx - 4);
                for (; Sx.pos > rx;) Ox = zx(xx, Hx, Ox)
              }
              Hx[--Ox] = Jx, Hx[--Ox] = hx - xx, Hx[--Ox] = Kx - xx, Hx[--Ox] = rx
            } else - 3 == cx ? ox = rx : -4 == cx && (ix = rx);
            return Ox
          }
          let Wx = [],
            Yx = [];
          for (; Sx.pos > 0;) Xx(xx.start || 0, xx.bufferStart || 0, Wx, Yx, -1, 0);
          let Fx = null !== (Hx = xx.length) && void 0 !== Hx ? Hx : Wx.length ? Yx[0] + Wx[0].length : 0;
          return new Ix(Dx[xx.topID], Wx.reverse(), Yx.reverse(), Fx)
        }(xx)
      }
    }
    Ix.empty = new Ix(Sx.none, [], [], 0);
    class jx {
      constructor(xx, Hx) {
        this.buffer = xx, this.index = Hx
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
        return new jx(this.buffer, this.index)
      }
    }
    class Nx {
      constructor(xx, Hx, Ox) {
        this.buffer = xx, this.length = Hx, this.set = Ox
      }
      get type() {
        return Sx.none
      }
      toString() {
        let xx = [];
        for (let Hx = 0; Hx < this.buffer.length;) xx.push(this.childString(Hx)), Hx = this.buffer[Hx + 3];
        return xx.join(",")
      }
      childString(xx) {
        let Hx = this.buffer[xx],
          Ox = this.buffer[xx + 3],
          rx = this.set.types[Hx],
          Kx = rx.name;
        if (/\W/.test(Kx) && !rx.isError && (Kx = JSON.stringify(Kx)), Ox == (xx += 4)) return Kx;
        let hx = [];
        for (; xx < Ox;) hx.push(this.childString(xx)), xx = this.buffer[xx + 3];
        return Kx + "(" + hx.join(",") + ")"
      }
      findChild(xx, Hx, Ox, rx, Kx) {
        let {
          buffer: hx
        } = this, cx = -1;
        for (let Jx = xx; Jx != Hx && !(Ax(Kx, rx, hx[Jx + 1], hx[Jx + 2]) && (cx = Jx, Ox > 0)); Jx = hx[Jx + 3]);
        return cx
      }
      slice(xx, Hx, Ox) {
        let rx = this.buffer,
          Kx = new Uint16Array(Hx - xx),
          hx = 0;
        for (let cx = xx, Jx = 0; cx < Hx;) {
          Kx[Jx++] = rx[cx++], Kx[Jx++] = rx[cx++] - Ox;
          let Hx = Kx[Jx++] = rx[cx++] - Ox;
          Kx[Jx++] = rx[cx++] - xx, hx = Math.max(hx, Hx)
        }
        return new Nx(Kx, hx, this.set)
      }
    }

    function Ax(xx, Hx, Ox, rx) {
      switch (xx) {
        case -2:
          return Ox < Hx;
        case -1:
          return rx >= Hx && Ox < Hx;
        case 0:
          return Ox < Hx && rx > Hx;
        case 1:
          return Ox <= Hx && rx > Hx;
        case 2:
          return rx > Hx;
        case 4:
          return !0
      }
    }

    function fx(xx, Hx, Ox, rx) {
      for (var Kx; xx.from == xx.to || (Ox < 1 ? xx.from >= Hx : xx.from > Hx) || (Ox > -1 ? xx.to <= Hx : xx.to < Hx);) {
        let Hx = !rx && xx instanceof ax && xx.index < 0 ? null : xx.parent;
        if (!Hx) return xx;
        xx = Hx
      }
      let hx = rx ? 0 : Xx.IgnoreOverlays;
      if (rx)
        for (let cx = xx, Jx = cx.parent; Jx; cx = Jx, Jx = cx.parent) cx instanceof ax && cx.index < 0 && (null === (Kx = Jx.enter(Hx, Ox, hx)) || void 0 === Kx ? void 0 : Kx.from) != cx.from && (xx = Jx);
      for (;;) {
        let rx = xx.enter(Hx, Ox, hx);
        if (!rx) return xx;
        xx = rx
      }
    }
    class Tx {
      cursor() {
        return new dx(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)
      }
      getChild(xx) {
        let Hx = Px(this, xx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null);
        return Hx.length ? Hx[0] : null
      }
      getChildren(xx) {
        return Px(this, xx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
      }
      resolve(xx) {
        return fx(this, xx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !1)
      }
      resolveInner(xx) {
        return fx(this, xx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !0)
      }
      matchContext(xx) {
        return zx(this.parent, xx)
      }
      enterUnfinishedNodesBefore(xx) {
        let Hx = this.childBefore(xx),
          Ox = this;
        for (; Hx;) {
          let xx = Hx.lastChild;
          if (!xx || xx.to != Hx.to) break;
          xx.type.isError && xx.from == xx.to ? (Ox = Hx, Hx = xx.prevSibling) : Hx = xx
        }
        return Ox
      }
      get node() {
        return this
      }
      get next() {
        return this.parent
      }
    }
    class ax extends Tx {
      constructor(xx, Hx, Ox, rx) {
        super(), this._tree = xx, this.from = Hx, this.index = Ox, this._parent = rx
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
      nextChild(xx, Hx, Ox, rx) {
        let Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        for (let hx = this;;) {
          for (let {
              children: cx,
              positions: tx
            } = hx._tree, Sx = Hx > 0 ? cx.length : -1; xx != Sx; xx += Hx) {
            let Sx, Dx = cx[xx],
              ox = tx[xx] + hx.from;
            if (Kx & Xx.EnterBracketed && Dx instanceof Ix && (Sx = Jx.get(Dx)) && !Sx.overlay && Sx.bracketed && Ox >= ox && Ox <= ox + Dx.length || Ax(rx, Ox, ox, ox + Dx.length))
              if (Dx instanceof Nx) {
                if (Kx & Xx.ExcludeBuffers) continue;
                let cx = Dx.findChild(0, Dx.buffer.length, Hx, Ox - ox, rx);
                if (cx > -1) return new Yx(new Wx(hx, Dx, xx, ox), null, cx)
              } else if (Kx & Xx.IncludeAnonymous || !Dx.type.isAnonymous || Gx(Dx)) {
              let cx;
              if (!(Kx & Xx.IgnoreMounts) && (cx = Jx.get(Dx)) && !cx.overlay) return new ax(cx.tree, ox, xx, hx);
              let tx = new ax(Dx, ox, xx, hx);
              return Kx & Xx.IncludeAnonymous || !tx.type.isAnonymous ? tx : tx.nextChild(Hx < 0 ? Dx.children.length - 1 : 0, Hx, Ox, rx, Kx)
            }
          }
          if (Kx & Xx.IncludeAnonymous || !hx.type.isAnonymous) return null;
          if (xx = hx.index >= 0 ? hx.index + Hx : Hx < 0 ? -1 : hx._parent._tree.children.length, hx = hx._parent, !hx) return null
        }
      }
      get firstChild() {
        return this.nextChild(0, 1, 0, 4)
      }
      get lastChild() {
        return this.nextChild(this._tree.children.length - 1, -1, 0, 4)
      }
      childAfter(xx) {
        return this.nextChild(0, 1, xx, 2)
      }
      childBefore(xx) {
        return this.nextChild(this._tree.children.length - 1, -1, xx, -2)
      }
      prop(xx) {
        return this._tree.prop(xx)
      }
      enter(xx, Hx) {
        let Ox, rx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (!(rx & Xx.IgnoreOverlays) && (Ox = Jx.get(this._tree)) && Ox.overlay) {
          let Kx = xx - this.from,
            hx = rx & Xx.EnterBracketed && Ox.bracketed;
          for (let {
              from: xx,
              to: rx
            }
            of Ox.overlay)
            if ((Hx > 0 || hx ? xx <= Kx : xx < Kx) && (Hx < 0 || hx ? rx >= Kx : rx > Kx)) return new ax(Ox.tree, Ox.overlay[0].from + this.from, -1, this)
        }
        return this.nextChild(0, 1, xx, Hx, rx)
      }
      nextSignificantParent() {
        let xx = this;
        for (; xx.type.isAnonymous && xx._parent;) xx = xx._parent;
        return xx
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

    function Px(xx, Hx, Ox, rx) {
      let Kx = xx.cursor(),
        hx = [];
      if (!Kx.firstChild()) return hx;
      if (null != Ox)
        for (let cx = !1; !cx;)
          if (cx = Kx.type.is(Ox), !Kx.nextSibling()) return hx;
      for (;;) {
        if (null != rx && Kx.type.is(rx)) return hx;
        if (Kx.type.is(Hx) && hx.push(Kx.node), !Kx.nextSibling()) return null == rx ? hx : []
      }
    }

    function zx(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Hx.length - 1;
      for (let rx = xx; Ox >= 0; rx = rx.parent) {
        if (!rx) return !1;
        if (!rx.type.isAnonymous) {
          if (Hx[Ox] && Hx[Ox] != rx.name) return !1;
          Ox--
        }
      }
      return !0
    }
    class Wx {
      constructor(xx, Hx, Ox, rx) {
        this.parent = xx, this.buffer = Hx, this.index = Ox, this.start = rx
      }
    }
    class Yx extends Tx {
      get name() {
        return this.type.name
      }
      get from() {
        return this.context.start + this.context.buffer.buffer[this.index + 1]
      }
      get to() {
        return this.context.start + this.context.buffer.buffer[this.index + 2]
      }
      constructor(xx, Hx, Ox) {
        super(), this.context = xx, this._parent = Hx, this.index = Ox, this.type = xx.buffer.set.types[xx.buffer.buffer[Ox]]
      }
      child(xx, Hx, Ox) {
        let {
          buffer: rx
        } = this.context, Kx = rx.findChild(this.index + 4, rx.buffer[this.index + 3], xx, Hx - this.context.start, Ox);
        return Kx < 0 ? null : new Yx(this.context, this, Kx)
      }
      get firstChild() {
        return this.child(1, 0, 4)
      }
      get lastChild() {
        return this.child(-1, 0, 4)
      }
      childAfter(xx) {
        return this.child(1, xx, 2)
      }
      childBefore(xx) {
        return this.child(-1, xx, -2)
      }
      prop(xx) {
        return this.type.prop(xx)
      }
      enter(xx, Hx) {
        if ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0) & Xx.ExcludeBuffers) return null;
        let {
          buffer: Ox
        } = this.context, rx = Ox.findChild(this.index + 4, Ox.buffer[this.index + 3], Hx > 0 ? 1 : -1, xx - this.context.start, Hx);
        return rx < 0 ? null : new Yx(this.context, this, rx)
      }
      get parent() {
        return this._parent || this.context.parent.nextSignificantParent()
      }
      externalSibling(xx) {
        return this._parent ? null : this.context.parent.nextChild(this.context.index + xx, xx, 0, 4)
      }
      get nextSibling() {
        let {
          buffer: xx
        } = this.context, Hx = xx.buffer[this.index + 3];
        return Hx < (this._parent ? xx.buffer[this._parent.index + 3] : xx.buffer.length) ? new Yx(this.context, this._parent, Hx) : this.externalSibling(1)
      }
      get prevSibling() {
        let {
          buffer: xx
        } = this.context, Hx = this._parent ? this._parent.index + 4 : 0;
        return this.index == Hx ? this.externalSibling(-1) : new Yx(this.context, this._parent, xx.findChild(Hx, this.index, -1, 0, 4))
      }
      get tree() {
        return null
      }
      toTree() {
        let xx = [],
          Hx = [],
          {
            buffer: Ox
          } = this.context,
          rx = this.index + 4,
          Kx = Ox.buffer[this.index + 3];
        if (Kx > rx) {
          let hx = Ox.buffer[this.index + 1];
          xx.push(Ox.slice(rx, Kx, hx)), Hx.push(0)
        }
        return new Ix(this.type, xx, Hx, this.to - this.from)
      }
      toString() {
        return this.context.buffer.childString(this.index)
      }
    }

    function Fx(xx) {
      if (!xx.length) return null;
      let Hx = 0,
        Ox = xx[0];
      for (let hx = 1; hx < xx.length; hx++) {
        let rx = xx[hx];
        (rx.from > Ox.from || rx.to < Ox.to) && (Ox = rx, Hx = hx)
      }
      let rx = Ox instanceof ax && Ox.index < 0 ? null : Ox.parent,
        Kx = xx.slice();
      return rx ? Kx[Hx] = rx : Kx.splice(Hx, 1), new ux(Kx, Ox)
    }
    class ux {
      constructor(xx, Hx) {
        this.heads = xx, this.node = Hx
      }
      get next() {
        return Fx(this.heads)
      }
    }
    class dx {
      get name() {
        return this.type.name
      }
      constructor(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = Hx & ~Xx.EnterBracketed, xx instanceof ax) this.yieldNode(xx);
        else {
          this._tree = xx.context.parent, this.buffer = xx.context;
          for (let Hx = xx._parent; Hx; Hx = Hx._parent) this.stack.unshift(Hx.index);
          this.bufferNode = xx, this.yieldBuf(xx.index)
        }
      }
      yieldNode(xx) {
        return !!xx && (this._tree = xx, this.type = xx.type, this.from = xx.from, this.to = xx.to, !0)
      }
      yieldBuf(xx, Hx) {
        this.index = xx;
        let {
          start: Ox,
          buffer: rx
        } = this.buffer;
        return this.type = Hx || rx.set.types[rx.buffer[xx]], this.from = Ox + rx.buffer[xx + 1], this.to = Ox + rx.buffer[xx + 2], !0
      }
      yield(xx) {
        return !!xx && (xx instanceof ax ? (this.buffer = null, this.yieldNode(xx)) : (this.buffer = xx.context, this.yieldBuf(xx.index, xx.type)))
      }
      toString() {
        return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString()
      }
      enterChild(xx, Hx, Ox) {
        if (!this.buffer) return this.yield(this._tree.nextChild(xx < 0 ? this._tree._tree.children.length - 1 : 0, xx, Hx, Ox, this.mode));
        let {
          buffer: rx
        } = this.buffer, Kx = rx.findChild(this.index + 4, rx.buffer[this.index + 3], xx, Hx - this.buffer.start, Ox);
        return !(Kx < 0) && (this.stack.push(this.index), this.yieldBuf(Kx))
      }
      firstChild() {
        return this.enterChild(1, 0, 4)
      }
      lastChild() {
        return this.enterChild(-1, 0, 4)
      }
      childAfter(xx) {
        return this.enterChild(1, xx, 2)
      }
      childBefore(xx) {
        return this.enterChild(-1, xx, -2)
      }
      enter(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.mode;
        return this.buffer ? !(Ox & Xx.ExcludeBuffers) && this.enterChild(1, xx, Hx) : this.yield(this._tree.enter(xx, Hx, Ox))
      }
      parent() {
        if (!this.buffer) return this.yieldNode(this.mode & Xx.IncludeAnonymous ? this._tree._parent : this._tree.parent);
        if (this.stack.length) return this.yieldBuf(this.stack.pop());
        let xx = this.mode & Xx.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
        return this.buffer = null, this.yieldNode(xx)
      }
      sibling(xx) {
        if (!this.buffer) return !!this._tree._parent && this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + xx, xx, 0, 4, this.mode));
        let {
          buffer: Hx
        } = this.buffer, Ox = this.stack.length - 1;
        if (xx < 0) {
          let xx = Ox < 0 ? 0 : this.stack[Ox] + 4;
          if (this.index != xx) return this.yieldBuf(Hx.findChild(xx, this.index, -1, 0, 4))
        } else {
          let xx = Hx.buffer[this.index + 3];
          if (xx < (Ox < 0 ? Hx.buffer.length : Hx.buffer[this.stack[Ox] + 3])) return this.yieldBuf(xx)
        }
        return Ox < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + xx, xx, 0, 4, this.mode))
      }
      nextSibling() {
        return this.sibling(1)
      }
      prevSibling() {
        return this.sibling(-1)
      }
      atLastNode(xx) {
        let Hx, Ox, {
          buffer: rx
        } = this;
        if (rx) {
          if (xx > 0) {
            if (this.index < rx.buffer.buffer.length) return !1
          } else
            for (let xx = 0; xx < this.index; xx++)
              if (rx.buffer.buffer[xx + 3] < this.index) return !1;
          ({
            index: Hx,
            parent: Ox
          } = rx)
        } else({
          index: Hx,
          _parent: Ox
        } = this._tree);
        for (; Ox;
          ({
            index: Hx,
            _parent: Ox
          } = Ox))
          if (Hx > -1)
            for (let rx = Hx + xx, Kx = xx < 0 ? -1 : Ox._tree.children.length; rx != Kx; rx += xx) {
              let xx = Ox._tree.children[rx];
              if (this.mode & Xx.IncludeAnonymous || xx instanceof Nx || !xx.type.isAnonymous || Gx(xx)) return !1
            }
        return !0
      }
      move(xx, Hx) {
        if (Hx && this.enterChild(xx, 0, 4)) return !0;
        for (;;) {
          if (this.sibling(xx)) return !0;
          if (this.atLastNode(xx) || !this.parent()) return !1
        }
      }
      next() {
        let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(1, xx)
      }
      prev() {
        let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(-1, xx)
      }
      moveTo(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        for (;
          (this.from == this.to || (Hx < 1 ? this.from >= xx : this.from > xx) || (Hx > -1 ? this.to <= xx : this.to < xx)) && this.parent(););
        for (; this.enterChild(1, xx, Hx););
        return this
      }
      get node() {
        if (!this.buffer) return this._tree;
        let xx = this.bufferNode,
          Hx = null,
          Ox = 0;
        if (xx && xx.context == this.buffer) xx: for (let rx = this.index, Kx = this.stack.length; Kx >= 0;) {
          for (let hx = xx; hx; hx = hx._parent)
            if (hx.index == rx) {
              if (rx == this.index) return hx;
              Hx = hx, Ox = Kx + 1;
              break xx
            } rx = this.stack[--Kx]
        }
        for (let rx = Ox; rx < this.stack.length; rx++) Hx = new Yx(this.buffer, Hx, this.stack[rx]);
        return this.bufferNode = new Yx(this.buffer, Hx, this.index)
      }
      get tree() {
        return this.buffer ? null : this._tree._tree
      }
      iterate(xx, Hx) {
        for (let Ox = 0;;) {
          let rx = !1;
          if (this.type.isAnonymous || !1 !== xx(this)) {
            if (this.firstChild()) {
              Ox++;
              continue
            }
            this.type.isAnonymous || (rx = !0)
          }
          for (;;) {
            if (rx && Hx && Hx(this), rx = this.type.isAnonymous, !Ox) return;
            if (this.nextSibling()) break;
            this.parent(), Ox--, rx = !0
          }
        }
      }
      matchContext(xx) {
        if (!this.buffer) return zx(this.node.parent, xx);
        let {
          buffer: Hx
        } = this.buffer, {
          types: Ox
        } = Hx.set;
        for (let rx = xx.length - 1, Kx = this.stack.length - 1; rx >= 0; Kx--) {
          if (Kx < 0) return zx(this._tree, xx, rx);
          let hx = Ox[Hx.buffer[this.stack[Kx]]];
          if (!hx.isAnonymous) {
            if (xx[rx] && xx[rx] != hx.name) return !1;
            rx--
          }
        }
        return !0
      }
    }

    function Gx(xx) {
      return xx.children.some((xx => xx instanceof Nx || !xx.type.isAnonymous || Gx(xx)))
    }
    const bx = new WeakMap;

    function Mx(xx, Hx) {
      if (!xx.isAnonymous || Hx instanceof Nx || Hx.type != xx) return 1;
      let Ox = bx.get(Hx);
      if (null == Ox) {
        Ox = 1;
        for (let rx of Hx.children) {
          if (rx.type != xx || !(rx instanceof Ix)) {
            Ox = 1;
            break
          }
          Ox += Mx(xx, rx)
        }
        bx.set(Hx, Ox)
      }
      return Ox
    }

    function Qx(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx) {
      let Sx = 0;
      for (let Xx = rx; Xx < Kx; Xx++) Sx += Mx(xx, Hx[Xx]);
      let Dx = Math.ceil(1.5 * Sx / 8),
        ox = [],
        ix = [];
      return function Hx(Ox, rx, Kx, cx, Jx) {
        for (let Sx = Kx; Sx < cx;) {
          let Kx = Sx,
            Xx = rx[Sx],
            Ix = Mx(xx, Ox[Sx]);
          for (Sx++; Sx < cx; Sx++) {
            let Hx = Mx(xx, Ox[Sx]);
            if (Ix + Hx >= Dx) break;
            Ix += Hx
          }
          if (Sx == Kx + 1) {
            if (Ix > Dx) {
              let xx = Ox[Kx];
              Hx(xx.children, xx.positions, 0, xx.children.length, rx[Kx] + Jx);
              continue
            }
            ox.push(Ox[Kx])
          } else {
            let Hx = rx[Sx - 1] + Ox[Sx - 1].length - Xx;
            ox.push(Qx(xx, Ox, rx, Kx, Sx, Xx, Hx, null, tx))
          }
          ix.push(Xx + Jx - hx)
        }
      }(Hx, Ox, rx, Kx, 0), (Jx || tx)(ox, ix, cx)
    }
    class mx {
      constructor() {
        this.map = new WeakMap
      }
      setBuffer(xx, Hx, Ox) {
        let rx = this.map.get(xx);
        rx || this.map.set(xx, rx = new Map), rx.set(Hx, Ox)
      }
      getBuffer(xx, Hx) {
        let Ox = this.map.get(xx);
        return Ox && Ox.get(Hx)
      }
      set(xx, Hx) {
        xx instanceof Yx ? this.setBuffer(xx.context.buffer, xx.index, Hx) : xx instanceof ax && this.map.set(xx.tree, Hx)
      }
      get(xx) {
        return xx instanceof Yx ? this.getBuffer(xx.context.buffer, xx.index) : xx instanceof ax ? this.map.get(xx.tree) : void 0
      }
      cursorSet(xx, Hx) {
        xx.buffer ? this.setBuffer(xx.buffer.buffer, xx.index, Hx) : this.map.set(xx.tree, Hx)
      }
      cursorGet(xx) {
        return xx.buffer ? this.getBuffer(xx.buffer.buffer, xx.index) : this.map.get(xx.tree)
      }
    }
    class sx {
      constructor(xx, Hx, Ox, rx) {
        let Kx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          hx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.from = xx, this.to = Hx, this.tree = Ox, this.offset = rx, this.open = (Kx ? 1 : 0) | (hx ? 2 : 0)
      }
      get openStart() {
        return (1 & this.open) > 0
      }
      get openEnd() {
        return (2 & this.open) > 0
      }
      static addTree(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          rx = [new sx(0, xx.length, xx, 0, !1, Ox)];
        for (let Kx of Hx) Kx.to > xx.length && rx.push(Kx);
        return rx
      }
      static applyChanges(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
        if (!Hx.length) return xx;
        let rx = [],
          Kx = 1,
          hx = xx.length ? xx[0] : null;
        for (let cx = 0, Jx = 0, tx = 0;; cx++) {
          let Sx = cx < Hx.length ? Hx[cx] : null,
            Dx = Sx ? Sx.fromA : 1e9;
          if (Dx - Jx >= Ox)
            for (; hx && hx.from < Dx;) {
              let Hx = hx;
              if (Jx >= Hx.from || Dx <= Hx.to || tx) {
                let xx = Math.max(Hx.from, Jx) - tx,
                  Ox = Math.min(Hx.to, Dx) - tx;
                Hx = xx >= Ox ? null : new sx(xx, Ox, Hx.tree, Hx.offset + tx, cx > 0, !!Sx)
              }
              if (Hx && rx.push(Hx), hx.to > Dx) break;
              hx = Kx < xx.length ? xx[Kx++] : null
            }
          if (!Sx) break;
          Jx = Sx.toA, tx = Sx.toA - Sx.toB
        }
        return rx
      }
    }
    class nx {
      startParse(xx, Hx, Ox) {
        return "string" == typeof xx && (xx = new lx(xx)), Ox = Ox ? Ox.length ? Ox.map((xx => new hx(xx.from, xx.to))) : [new hx(0, 0)] : [new hx(0, xx.length)], this.createParse(xx, Hx || [], Ox)
      }
      parse(xx, Hx, Ox) {
        let rx = this.startParse(xx, Hx, Ox);
        for (;;) {
          let xx = rx.advance();
          if (xx) return xx
        }
      }
    }
    class lx {
      constructor(xx) {
        this.string = xx
      }
      get length() {
        return this.string.length
      }
      chunk(xx) {
        return this.string.slice(xx)
      }
      get lineChunks() {
        return !1
      }
      read(xx, Hx) {
        return this.string.slice(xx, Hx)
      }
    }
    new cx({
      perNode: !0
    })
  },
  54729: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => ix,
      d: () => tx,
      g: () => ox,
      i: () => bx
    });
    var rx = Ox(54722);
    let Kx = 0;
    class hx {
      constructor(xx, Hx, Ox, rx) {
        this.name = xx, this.set = Hx, this.base = Ox, this.modified = rx, this.id = Kx++
      }
      toString() {
        let {
          name: xx
        } = this;
        for (let Hx of this.modified) Hx.name && (xx = `${Hx.name}(${xx})`);
        return xx
      }
      static define(xx, Hx) {
        let Ox = "string" == typeof xx ? xx : "?";
        if (xx instanceof hx && (Hx = xx), null === Hx || void 0 === Hx ? void 0 : Hx.base) throw new Error("Can not derive from a modified tag");
        let rx = new hx(Ox, [], null, []);
        if (rx.set.push(rx), Hx)
          for (let Kx of Hx.set) rx.set.push(Kx);
        return rx
      }
      static defineModifier(xx) {
        let Hx = new Jx(xx);
        return xx => xx.modified.indexOf(Hx) > -1 ? xx : Jx.get(xx.base || xx, xx.modified.concat(Hx).sort(((xx, Hx) => xx.id - Hx.id)))
      }
    }
    let cx = 0;
    class Jx {
      constructor(xx) {
        this.name = xx, this.instances = [], this.id = cx++
      }
      static get(xx, Hx) {
        if (!Hx.length) return xx;
        let Ox = Hx[0].instances.find((Ox => {
          return Ox.base == xx && (rx = Hx, Kx = Ox.modified, rx.length == Kx.length && rx.every(((xx, Hx) => xx == Kx[Hx])));
          var rx, Kx
        }));
        if (Ox) return Ox;
        let rx = [],
          Kx = new hx(xx.name, rx, xx, Hx);
        for (let hx of Hx) hx.instances.push(Kx);
        let cx = function(xx) {
          let Hx = [
            []
          ];
          for (let Ox = 0; Ox < xx.length; Ox++)
            for (let rx = 0, Kx = Hx.length; rx < Kx; rx++) Hx.push(Hx[rx].concat(xx[Ox]));
          return Hx.sort(((xx, Hx) => Hx.length - xx.length))
        }(Hx);
        for (let hx of xx.set)
          if (!hx.modified.length)
            for (let xx of cx) rx.push(Jx.get(hx, xx));
        return Kx
      }
    }

    function tx(xx) {
      let Hx = Object.create(null);
      for (let Ox in xx) {
        let rx = xx[Ox];
        Array.isArray(rx) || (rx = [rx]);
        for (let xx of Ox.split(" "))
          if (xx) {
            let Ox = [],
              Kx = 2,
              hx = xx;
            for (let Hx = 0;;) {
              if ("..." == hx && Hx > 0 && Hx + 3 == xx.length) {
                Kx = 1;
                break
              }
              let rx = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(hx);
              if (!rx) throw new RangeError("Invalid path: " + xx);
              if (Ox.push("*" == rx[0] ? "" : '"' == rx[0][0] ? JSON.parse(rx[0]) : rx[0]), Hx += rx[0].length, Hx == xx.length) break;
              let cx = xx[Hx++];
              if (Hx == xx.length && "!" == cx) {
                Kx = 0;
                break
              }
              if ("/" != cx) throw new RangeError("Invalid path: " + xx);
              hx = xx.slice(Hx)
            }
            let cx = Ox.length - 1,
              Jx = Ox[cx];
            if (!Jx) throw new RangeError("Invalid path: " + xx);
            let tx = new Dx(rx, Kx, cx > 0 ? Ox.slice(0, cx) : null);
            Hx[Jx] = tx.sort(Hx[Jx])
          }
      }
      return Sx.add(Hx)
    }
    const Sx = new rx.l({
      combine(xx, Hx) {
        let Ox, rx, Kx;
        for (; xx || Hx;) {
          if (!xx || Hx && xx.depth >= Hx.depth ? (Kx = Hx, Hx = Hx.next) : (Kx = xx, xx = xx.next), Ox && Ox.mode == Kx.mode && !Kx.context && !Ox.context) continue;
          let hx = new Dx(Kx.tags, Kx.mode, Kx.context);
          Ox ? Ox.next = hx : rx = hx, Ox = hx
        }
        return rx
      }
    });
    class Dx {
      constructor(xx, Hx, Ox, rx) {
        this.tags = xx, this.mode = Hx, this.context = Ox, this.next = rx
      }
      get opaque() {
        return 0 == this.mode
      }
      get inherit() {
        return 1 == this.mode
      }
      sort(xx) {
        return !xx || xx.depth < this.depth ? (this.next = xx, this) : (xx.next = this.sort(xx.next), xx)
      }
      get depth() {
        return this.context ? this.context.length : 0
      }
    }

    function ox(xx, Hx) {
      let Ox = Object.create(null);
      for (let hx of xx)
        if (Array.isArray(hx.tag))
          for (let xx of hx.tag) Ox[xx.id] = hx.class;
        else Ox[hx.tag.id] = hx.class;
      let {
        scope: rx,
        all: Kx = null
      } = Hx || {};
      return {
        style: xx => {
          let Hx = Kx;
          for (let rx of xx)
            for (let xx of rx.set) {
              let rx = Ox[xx.id];
              if (rx) {
                Hx = Hx ? Hx + " " + rx : rx;
                break
              }
            }
          return Hx
        },
        scope: rx
      }
    }

    function ix(xx, Hx, Ox) {
      let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : xx.length,
        hx = new Xx(rx, Array.isArray(Hx) ? Hx : [Hx], Ox);
      hx.highlightRange(xx.cursor(), rx, Kx, "", hx.highlighters), hx.flush(Kx)
    }
    Dx.empty = new Dx([], 2, null);
    class Xx {
      constructor(xx, Hx, Ox) {
        this.at = xx, this.highlighters = Hx, this.span = Ox, this.class = ""
      }
      startSpan(xx, Hx) {
        Hx != this.class && (this.flush(xx), xx > this.at && (this.at = xx), this.class = Hx)
      }
      flush(xx) {
        xx > this.at && this.class && this.span(this.at, xx, this.class)
      }
      highlightRange(xx, Hx, Ox, Kx, hx) {
        let {
          type: cx,
          from: Jx,
          to: tx
        } = xx;
        if (Jx >= Ox || tx <= Hx) return;
        cx.isTop && (hx = this.highlighters.filter((xx => !xx.scope || xx.scope(cx))));
        let ox = Kx,
          ix = function(xx) {
            let Hx = xx.type.prop(Sx);
            for (; Hx && Hx.context && !xx.matchContext(Hx.context);) Hx = Hx.next;
            return Hx || null
          }(xx) || Dx.empty,
          Xx = function(xx, Hx) {
            let Ox = null;
            for (let rx of xx) {
              let xx = rx.style(Hx);
              xx && (Ox = Ox ? Ox + " " + xx : xx)
            }
            return Ox
          }(hx, ix.tags);
        if (Xx && (ox && (ox += " "), ox += Xx, 1 == ix.mode && (Kx += (Kx ? " " : "") + Xx)), this.startSpan(Math.max(Hx, Jx), ox), ix.opaque) return;
        let Ix = xx.tree && xx.tree.prop(rx.l.mounted);
        if (Ix && Ix.overlay) {
          let rx = xx.node.enter(Ix.overlay[0].from + Jx, 1),
            cx = this.highlighters.filter((xx => !xx.scope || xx.scope(Ix.tree.type))),
            Sx = xx.firstChild();
          for (let Dx = 0, ix = Jx;; Dx++) {
            let Xx = Dx < Ix.overlay.length ? Ix.overlay[Dx] : null,
              jx = Xx ? Xx.from + Jx : tx,
              Nx = Math.max(Hx, ix),
              Ax = Math.min(Ox, jx);
            if (Nx < Ax && Sx)
              for (; xx.from < Ax && (this.highlightRange(xx, Nx, Ax, Kx, hx), this.startSpan(Math.min(Ax, xx.to), ox), !(xx.to >= jx) && xx.nextSibling()););
            if (!Xx || jx > Ox) break;
            ix = Xx.to + Jx, ix > Hx && (this.highlightRange(rx.cursor(), Math.max(Hx, Xx.from + Jx), Math.min(Ox, ix), "", cx), this.startSpan(Math.min(Ox, ix), ox))
          }
          Sx && xx.parent()
        } else if (xx.firstChild()) {
          Ix && (Kx = "");
          do {
            if (!(xx.to <= Hx)) {
              if (xx.from >= Ox) break;
              this.highlightRange(xx, Hx, Ox, Kx, hx), this.startSpan(Math.min(Ox, xx.to), ox)
            }
          } while (xx.nextSibling());
          xx.parent()
        }
      }
    }
    const Ix = hx.define,
      jx = Ix(),
      Nx = Ix(),
      Ax = Ix(Nx),
      fx = Ix(Nx),
      Tx = Ix(),
      ax = Ix(Tx),
      Px = Ix(Tx),
      zx = Ix(),
      Wx = Ix(zx),
      Yx = Ix(),
      Fx = Ix(),
      ux = Ix(),
      dx = Ix(ux),
      Gx = Ix(),
      bx = {
        comment: jx,
        lineComment: Ix(jx),
        blockComment: Ix(jx),
        docComment: Ix(jx),
        name: Nx,
        variableName: Ix(Nx),
        typeName: Ax,
        tagName: Ix(Ax),
        propertyName: fx,
        attributeName: Ix(fx),
        className: Ix(Nx),
        labelName: Ix(Nx),
        namespace: Ix(Nx),
        macroName: Ix(Nx),
        literal: Tx,
        string: ax,
        docString: Ix(ax),
        character: Ix(ax),
        attributeValue: Ix(ax),
        number: Px,
        integer: Ix(Px),
        float: Ix(Px),
        bool: Ix(Tx),
        regexp: Ix(Tx),
        escape: Ix(Tx),
        color: Ix(Tx),
        url: Ix(Tx),
        keyword: Yx,
        self: Ix(Yx),
        null: Ix(Yx),
        atom: Ix(Yx),
        unit: Ix(Yx),
        modifier: Ix(Yx),
        operatorKeyword: Ix(Yx),
        controlKeyword: Ix(Yx),
        definitionKeyword: Ix(Yx),
        moduleKeyword: Ix(Yx),
        operator: Fx,
        derefOperator: Ix(Fx),
        arithmeticOperator: Ix(Fx),
        logicOperator: Ix(Fx),
        bitwiseOperator: Ix(Fx),
        compareOperator: Ix(Fx),
        updateOperator: Ix(Fx),
        definitionOperator: Ix(Fx),
        typeOperator: Ix(Fx),
        controlOperator: Ix(Fx),
        punctuation: ux,
        separator: Ix(ux),
        bracket: dx,
        angleBracket: Ix(dx),
        squareBracket: Ix(dx),
        paren: Ix(dx),
        brace: Ix(dx),
        content: zx,
        heading: Wx,
        heading1: Ix(Wx),
        heading2: Ix(Wx),
        heading3: Ix(Wx),
        heading4: Ix(Wx),
        heading5: Ix(Wx),
        heading6: Ix(Wx),
        contentSeparator: Ix(zx),
        list: Ix(zx),
        quote: Ix(zx),
        emphasis: Ix(zx),
        strong: Ix(zx),
        link: Ix(zx),
        monospace: Ix(zx),
        strikethrough: Ix(zx),
        inserted: Ix(),
        deleted: Ix(),
        changed: Ix(),
        invalid: Ix(),
        meta: Gx,
        documentMeta: Ix(Gx),
        annotation: Ix(Gx),
        processingInstruction: Ix(Gx),
        definition: hx.defineModifier("definition"),
        constant: hx.defineModifier("constant"),
        function: hx.defineModifier("function"),
        standard: hx.defineModifier("standard"),
        local: hx.defineModifier("local"),
        special: hx.defineModifier("special")
      };
    for (let Mx in bx) {
      let xx = bx[Mx];
      xx instanceof hx && (xx.name = Mx)
    }
    ox([{
      tag: bx.link,
      class: "tok-link"
    }, {
      tag: bx.heading,
      class: "tok-heading"
    }, {
      tag: bx.emphasis,
      class: "tok-emphasis"
    }, {
      tag: bx.strong,
      class: "tok-strong"
    }, {
      tag: bx.keyword,
      class: "tok-keyword"
    }, {
      tag: bx.atom,
      class: "tok-atom"
    }, {
      tag: bx.bool,
      class: "tok-bool"
    }, {
      tag: bx.url,
      class: "tok-url"
    }, {
      tag: bx.labelName,
      class: "tok-labelName"
    }, {
      tag: bx.inserted,
      class: "tok-inserted"
    }, {
      tag: bx.deleted,
      class: "tok-deleted"
    }, {
      tag: bx.literal,
      class: "tok-literal"
    }, {
      tag: bx.string,
      class: "tok-string"
    }, {
      tag: bx.number,
      class: "tok-number"
    }, {
      tag: [bx.regexp, bx.escape, bx.special(bx.string)],
      class: "tok-string2"
    }, {
      tag: bx.variableName,
      class: "tok-variableName"
    }, {
      tag: bx.local(bx.variableName),
      class: "tok-variableName tok-local"
    }, {
      tag: bx.definition(bx.variableName),
      class: "tok-variableName tok-definition"
    }, {
      tag: bx.special(bx.variableName),
      class: "tok-variableName2"
    }, {
      tag: bx.definition(bx.propertyName),
      class: "tok-propertyName tok-definition"
    }, {
      tag: bx.typeName,
      class: "tok-typeName"
    }, {
      tag: bx.namespace,
      class: "tok-namespace"
    }, {
      tag: bx.className,
      class: "tok-className"
    }, {
      tag: bx.macroName,
      class: "tok-macroName"
    }, {
      tag: bx.propertyName,
      class: "tok-propertyName"
    }, {
      tag: bx.operator,
      class: "tok-operator"
    }, {
      tag: bx.comment,
      class: "tok-comment"
    }, {
      tag: bx.meta,
      class: "tok-meta"
    }, {
      tag: bx.invalid,
      class: "tok-invalid"
    }, {
      tag: bx.punctuation,
      class: "tok-punctuation"
    }])
  },
  54745: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Jx.j,
      i: () => cx.q,
      l: () => cx.y,
      o: () => cx.z,
      s: () => Jx.q,
      w: () => WO,
      x: () => Jx.U,
      A: () => Jx.ob
    });
    var rx = Ox(1691),
      Kx = Ox(1682),
      hx = Ox(64),
      cx = Ox(54696),
      Jx = Ox(54700),
      tx = Ox(54713),
      Sx = Ox(54722);

    function Dx(xx, Hx) {
      return Ox => {
        let {
          state: rx,
          dispatch: Kx
        } = Ox;
        if (rx.readOnly) return !1;
        let hx = xx(Hx, rx);
        return !!hx && (Kx(rx.update(hx)), !0)
      }
    }
    const ox = Dx(Ax, 0),
      ix = Dx(Nx, 0),
      Xx = Dx(((xx, Hx) => Nx(xx, Hx, function(xx) {
        let Hx = [];
        for (let Ox of xx.selection.bN) {
          let rx = xx.doc.lineAt(Ox.from),
            Kx = Ox.to <= rx.to ? rx : xx.doc.lineAt(Ox.to);
          Kx.from > rx.from && Kx.from == Ox.to && (Kx = Ox.to == rx.to + 1 ? rx : xx.doc.lineAt(Ox.to - 1));
          let hx = Hx.length - 1;
          hx >= 0 && Hx[hx].to > rx.from ? Hx[hx].to = Kx.to : Hx.push({
            from: rx.from + /^\s*/.exec(rx.text)[0].length,
            to: Kx.to
          })
        }
        return Hx
      }(Hx))), 0);

    function Ix(xx, Hx) {
      let Ox = xx.languageDataAt("commentTokens", Hx, 1);
      return Ox.length ? Ox[0] : {}
    }
    const jx = 50;

    function Nx(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Hx.selection.bN,
        rx = Ox.map((xx => Ix(Hx, xx.from).block));
      if (!rx.every((xx => xx))) return null;
      let Kx = Ox.map(((xx, Ox) => function(xx, Hx, Ox, rx) {
        let Kx, hx, {
            open: cx,
            close: Jx
          } = Hx,
          tx = xx.sliceDoc(Ox - jx, Ox),
          Sx = xx.sliceDoc(rx, rx + jx),
          Dx = /\s*$/.exec(tx)[0].length,
          ox = /^\s*/.exec(Sx)[0].length,
          ix = tx.length - Dx;
        if (tx.slice(ix - cx.length, ix) == cx && Sx.slice(ox, ox + Jx.length) == Jx) return {
          open: {
            pos: Ox - Dx,
            margin: Dx && 1
          },
          close: {
            pos: rx + ox,
            margin: ox && 1
          }
        };
        rx - Ox <= 2 * jx ? Kx = hx = xx.sliceDoc(Ox, rx) : (Kx = xx.sliceDoc(Ox, Ox + jx), hx = xx.sliceDoc(rx - jx, rx));
        let Xx = /^\s*/.exec(Kx)[0].length,
          Ix = /\s*$/.exec(hx)[0].length,
          Nx = hx.length - Ix - Jx.length;
        return Kx.slice(Xx, Xx + cx.length) == cx && hx.slice(Nx, Nx + Jx.length) == Jx ? {
          open: {
            pos: Ox + Xx + cx.length,
            margin: /\s/.test(Kx.charAt(Xx + cx.length)) ? 1 : 0
          },
          close: {
            pos: rx - Ix - Jx.length,
            margin: /\s/.test(hx.charAt(Nx - 1)) ? 1 : 0
          }
        } : null
      }(Hx, rx[Ox], xx.from, xx.to)));
      if (2 != xx && !Kx.every((xx => xx))) return {
        changes: Hx.changes(Ox.map(((xx, Hx) => Kx[Hx] ? [] : [{
          from: xx.from,
          insert: rx[Hx].open + " "
        }, {
          from: xx.to,
          insert: " " + rx[Hx].close
        }])))
      };
      if (1 != xx && Kx.some((xx => xx))) {
        let xx = [];
        for (let Hx, Ox = 0; Ox < Kx.length; Ox++)
          if (Hx = Kx[Ox]) {
            let Kx = rx[Ox],
              {
                open: hx,
                close: cx
              } = Hx;
            xx.push({
              from: hx.pos - Kx.open.length,
              to: hx.pos + hx.margin
            }, {
              from: cx.pos - cx.margin,
              to: cx.pos + Kx.close.length
            })
          } return {
          changes: xx
        }
      }
      return null
    }

    function Ax(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Hx.selection.bN,
        rx = [],
        Kx = -1;
      xx: for (let {
          from: hx,
          to: cx
        }
        of Ox) {
        let xx, Ox = rx.length,
          Jx = 1e9;
        for (let tx = hx; tx <= cx;) {
          let Ox = Hx.doc.lineAt(tx);
          if (void 0 == xx && (xx = Ix(Hx, Ox.from).line, !xx)) continue xx;
          if (Ox.from > Kx && (hx == cx || cx > Ox.from)) {
            Kx = Ox.from;
            let Hx = /^\s*/.exec(Ox.text)[0].length,
              hx = Hx == Ox.length,
              cx = Ox.text.slice(Hx, Hx + xx.length) == xx ? Hx : -1;
            Hx < Ox.text.length && Hx < Jx && (Jx = Hx), rx.push({
              line: Ox,
              comment: cx,
              token: xx,
              indent: Hx,
              empty: hx,
              single: !1
            })
          }
          tx = Ox.to + 1
        }
        if (Jx < 1e9)
          for (let Hx = Ox; Hx < rx.length; Hx++) rx[Hx].indent < rx[Hx].line.text.length && (rx[Hx].indent = Jx);
        rx.length == Ox + 1 && (rx[Ox].single = !0)
      }
      if (2 != xx && rx.some((xx => xx.comment < 0 && (!xx.empty || xx.single)))) {
        let xx = [];
        for (let {
            line: Hx,
            token: Kx,
            indent: hx,
            empty: cx,
            single: Jx
          }
          of rx) !Jx && cx || xx.push({
          from: Hx.from + hx,
          insert: Kx + " "
        });
        let Ox = Hx.changes(xx);
        return {
          changes: Ox,
          selection: Hx.selection.map(Ox, 1)
        }
      }
      if (1 != xx && rx.some((xx => xx.comment >= 0))) {
        let xx = [];
        for (let {
            line: Hx,
            comment: Ox,
            token: Kx
          }
          of rx)
          if (Ox >= 0) {
            let rx = Hx.from + Ox,
              hx = rx + Kx.length;
            " " == Hx.text[hx - Hx.from] && hx++, xx.push({
              from: rx,
              to: hx
            })
          } return {
          changes: xx
        }
      }
      return null
    }
    const fx = cx.b.define(),
      Tx = cx.b.define(),
      ax = cx.l.define(),
      Px = cx.l.define({
        combine: xx => (0, cx.I)(xx, {
          minDepth: 100,
          newGroupDelay: 500,
          joinToEvent: (xx, Hx) => Hx
        }, {
          minDepth: Math.max,
          newGroupDelay: Math.min,
          joinToEvent: (xx, Hx) => (Ox, rx) => xx(Ox, rx) || Hx(Ox, rx)
        })
      }),
      zx = cx.z.define({
        create: () => Ex.empty,
        update(xx, Hx) {
          let Ox = Hx.state.facet(Px),
            rx = Hx.annotation(fx);
          if (rx) {
            let Kx = Gx.fromTransaction(Hx, rx.selection),
              hx = rx.side,
              cx = 0 == hx ? xx.undone : xx.done;
            return cx = Kx ? bx(cx, cx.length, Ox.minDepth, Kx) : sx(cx, Hx.startState.selection), new Ex(0 == hx ? rx.rest : cx, 0 == hx ? cx : rx.rest)
          }
          let Kx = Hx.annotation(Tx);
          if ("full" != Kx && "before" != Kx || (xx = xx.isolate()), !1 === Hx.annotation(cx.D.addToHistory)) return Hx.changes.empty ? xx : xx.addMapping(Hx.changes.desc);
          let hx = Gx.fromTransaction(Hx),
            Jx = Hx.annotation(cx.D.time),
            tx = Hx.annotation(cx.D.userEvent);
          return hx ? xx = xx.addChanges(hx, Jx, tx, Ox, Hx) : Hx.selection && (xx = xx.addSelection(Hx.startState.selection, Jx, tx, Ox.newGroupDelay)), "full" != Kx && "after" != Kx || (xx = xx.isolate()), xx
        },
        toJSON: xx => ({
          done: xx.done.map((xx => xx.toJSON())),
          undone: xx.undone.map((xx => xx.toJSON()))
        }),
        fromJSON: xx => new Ex(xx.done.map(Gx.fromJSON), xx.undone.map(Gx.fromJSON))
      });

    function Wx(xx, Hx) {
      return function(Ox) {
        let {
          state: rx,
          dispatch: Kx
        } = Ox;
        if (!Hx && rx.readOnly) return !1;
        let hx = rx.field(zx, !1);
        if (!hx) return !1;
        let cx = hx.pop(xx, rx, Hx);
        return !!cx && (Kx(cx), !0)
      }
    }
    const Yx = Wx(0, !1),
      Fx = Wx(1, !1),
      ux = Wx(0, !0),
      dx = Wx(1, !0);
    class Gx {
      constructor(xx, Hx, Ox, rx, Kx) {
        this.changes = xx, this.effects = Hx, this.mapped = Ox, this.startSelection = rx, this.selectionsAfter = Kx
      }
      setSelAfter(xx) {
        return new Gx(this.changes, this.effects, this.mapped, this.startSelection, xx)
      }
      toJSON() {
        var xx, Hx, Ox;
        return {
          changes: null === (xx = this.changes) || void 0 === xx ? void 0 : xx.toJSON(),
          mapped: null === (Hx = this.mapped) || void 0 === Hx ? void 0 : Hx.toJSON(),
          startSelection: null === (Ox = this.startSelection) || void 0 === Ox ? void 0 : Ox.toJSON(),
          selectionsAfter: this.selectionsAfter.map((xx => xx.toJSON()))
        }
      }
      static fromJSON(xx) {
        return new Gx(xx.changes && cx.ChangeSet.fromJSON(xx.changes), [], xx.mapped && cx.f.fromJSON(xx.mapped), xx.startSelection && cx.h.fromJSON(xx.startSelection), xx.selectionsAfter.map(cx.h.fromJSON))
      }
      static fromTransaction(xx, Hx) {
        let Ox = Qx;
        for (let rx of xx.startState.facet(ax)) {
          let Hx = rx(xx);
          Hx.length && (Ox = Ox.concat(Hx))
        }
        return !Ox.length && xx.changes.empty ? null : new Gx(xx.changes.invert(xx.startState.doc), Ox, void 0, Hx || xx.startState.selection, Qx)
      }
      static selection(xx) {
        return new Gx(void 0, Qx, void 0, void 0, xx)
      }
    }

    function bx(xx, Hx, Ox, rx) {
      let Kx = Hx + 1 > Ox + 20 ? Hx - Ox - 1 : 0,
        hx = xx.slice(Kx, Hx);
      return hx.push(rx), hx
    }

    function Mx(xx, Hx) {
      return xx.length ? Hx.length ? xx.concat(Hx) : xx : Hx
    }
    const Qx = [],
      mx = 200;

    function sx(xx, Hx) {
      if (xx.length) {
        let Ox = xx[xx.length - 1],
          rx = Ox.selectionsAfter.slice(Math.max(0, Ox.selectionsAfter.length - mx));
        return rx.length && rx[rx.length - 1].eq(Hx) ? xx : (rx.push(Hx), bx(xx, xx.length - 1, 1e9, Ox.setSelAfter(rx)))
      }
      return [Gx.selection([Hx])]
    }

    function nx(xx) {
      let Hx = xx[xx.length - 1],
        Ox = xx.slice();
      return Ox[xx.length - 1] = Hx.setSelAfter(Hx.selectionsAfter.slice(0, Hx.selectionsAfter.length - 1)), Ox
    }

    function lx(xx, Hx) {
      if (!xx.length) return xx;
      let Ox = xx.length,
        rx = Qx;
      for (; Ox;) {
        let Kx = ex(xx[Ox - 1], Hx, rx);
        if (Kx.changes && !Kx.changes.empty || Kx.effects.length) {
          let Hx = xx.slice(0, Ox);
          return Hx[Ox - 1] = Kx, Hx
        }
        Hx = Kx.mapped, Ox--, rx = Kx.selectionsAfter
      }
      return rx.length ? [Gx.selection(rx)] : Qx
    }

    function ex(xx, Hx, Ox) {
      let rx = Mx(xx.selectionsAfter.length ? xx.selectionsAfter.map((xx => xx.map(Hx))) : Qx, Ox);
      if (!xx.changes) return Gx.selection(rx);
      let Kx = xx.changes.map(Hx),
        hx = Hx.mapDesc(xx.changes, !0),
        Jx = xx.mapped ? xx.mapped.composeDesc(hx) : hx;
      return new Gx(Kx, cx.y.mapEffects(xx.effects, Hx), Jx, xx.startSelection.map(hx), rx)
    }
    const px = /^(input\.type|delete)($|\.)/;
    class Ex {
      constructor(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
        this.done = xx, this.undone = Hx, this.prevTime = Ox, this.prevUserEvent = rx
      }
      isolate() {
        return this.prevTime ? new Ex(this.done, this.undone) : this
      }
      addChanges(xx, Hx, Ox, rx, Kx) {
        let hx = this.done,
          Jx = hx[hx.length - 1];
        return hx = Jx && Jx.changes && !Jx.changes.empty && xx.changes && (!Ox || px.test(Ox)) && (!Jx.selectionsAfter.length && Hx - this.prevTime < rx.newGroupDelay && rx.joinToEvent(Kx, function(xx, Hx) {
          let Ox = [],
            rx = !1;
          return xx.iterChangedRanges(((xx, Hx) => Ox.push(xx, Hx))), Hx.iterChangedRanges(((xx, Hx, Kx, hx) => {
            for (let cx = 0; cx < Ox.length;) {
              let xx = Ox[cx++],
                Hx = Ox[cx++];
              hx >= xx && Kx <= Hx && (rx = !0)
            }
          })), rx
        }(Jx.changes, xx.changes)) || "input.type.compose" == Ox) ? bx(hx, hx.length - 1, rx.minDepth, new Gx(xx.changes.compose(Jx.changes), Mx(cx.y.mapEffects(xx.effects, Jx.changes), Jx.effects), Jx.mapped, Jx.startSelection, Qx)) : bx(hx, hx.length, rx.minDepth, xx), new Ex(hx, Qx, Hx, Ox)
      }
      addSelection(xx, Hx, Ox, rx) {
        let Kx = this.done.length ? this.done[this.done.length - 1].selectionsAfter : Qx;
        return Kx.length > 0 && Hx - this.prevTime < rx && Ox == this.prevUserEvent && Ox && /^select($|\.)/.test(Ox) && (hx = Kx[Kx.length - 1], cx = xx, hx.bN.length == cx.bN.length && 0 === hx.bN.filter(((xx, Hx) => xx.empty != cx.bN[Hx].empty)).length) ? this : new Ex(sx(this.done, xx), this.undone, Hx, Ox);
        var hx, cx
      }
      addMapping(xx) {
        return new Ex(lx(this.done, xx), lx(this.undone, xx), this.prevTime, this.prevUserEvent)
      }
      pop(xx, Hx, Ox) {
        let rx = 0 == xx ? this.done : this.undone;
        if (0 == rx.length) return null;
        let Kx = rx[rx.length - 1],
          hx = Kx.selectionsAfter[0] || (Kx.startSelection ? Kx.startSelection.map(Kx.changes.invertedDesc, 1) : Hx.selection);
        if (Ox && Kx.selectionsAfter.length) return Hx.update({
          selection: Kx.selectionsAfter[Kx.selectionsAfter.length - 1],
          annotations: fx.of({
            side: xx,
            rest: nx(rx),
            selection: hx
          }),
          userEvent: 0 == xx ? "select.undo" : "select.redo",
          scrollIntoView: !0
        });
        if (Kx.changes) {
          let Ox = 1 == rx.length ? Qx : rx.slice(0, rx.length - 1);
          return Kx.mapped && (Ox = lx(Ox, Kx.mapped)), Hx.update({
            changes: Kx.changes,
            selection: Kx.startSelection,
            effects: Kx.effects,
            annotations: fx.of({
              side: xx,
              rest: Ox,
              selection: hx
            }),
            filter: !1,
            userEvent: 0 == xx ? "undo" : "redo",
            scrollIntoView: !0
          })
        }
        return null
      }
    }
    Ex.empty = new Ex(Qx, Qx);
    const Rx = [{
      key: "Mod-z",
      run: Yx,
      preventDefault: !0
    }, {
      key: "Mod-y",
      mac: "Mod-Shift-z",
      run: Fx,
      preventDefault: !0
    }, {
      linux: "Ctrl-Shift-z",
      run: Fx,
      preventDefault: !0
    }, {
      key: "Mod-u",
      run: ux,
      preventDefault: !0
    }, {
      key: "Alt-u",
      mac: "Mod-Shift-u",
      run: dx,
      preventDefault: !0
    }];

    function Ux(xx, Hx) {
      return cx.h.create(xx.bN.map(Hx), xx.mainIndex)
    }

    function qx(xx, Hx) {
      return xx.update({
        selection: Hx,
        scrollIntoView: !0,
        userEvent: "select"
      })
    }

    function Lx(xx, Hx) {
      let {
        state: Ox,
        dispatch: rx
      } = xx, Kx = Ux(Ox.selection, Hx);
      return !Kx.eq(Ox.selection, !0) && (rx(qx(Ox, Kx)), !0)
    }

    function Vx(xx, Hx) {
      return cx.h.cursor(Hx ? xx.to : xx.from)
    }

    function wx(xx, Hx) {
      return Lx(xx, (Ox => Ox.empty ? xx.moveByChar(Ox, Hx) : Vx(Ox, Hx)))
    }

    function Bx(xx) {
      return xx.textDirectionAt(xx.state.selection.main.head) == Jx.g.LTR
    }
    const Zx = xx => wx(xx, !Bx(xx)),
      gx = xx => wx(xx, Bx(xx));

    function Cx(xx, Hx) {
      return Lx(xx, (Ox => Ox.empty ? xx.moveByGroup(Ox, Hx) : Vx(Ox, Hx)))
    }
    "undefined" != typeof Intl && Intl.Segmenter;

    function kx(xx, Hx, Ox) {
      if (Hx.type.prop(Ox)) return !0;
      let rx = Hx.to - Hx.from;
      return rx && (rx > 2 || /[^\s,.;:]/.test(xx.sliceDoc(Hx.from, Hx.to))) || Hx.firstChild
    }

    function yx(xx, Hx, Ox) {
      let rx, Kx, hx = (0, tx.ob)(xx).resolveInner(Hx.head),
        Jx = Ox ? Sx.l.closedBy : Sx.l.openedBy;
      for (let cx = Hx.head;;) {
        let Hx = Ox ? hx.childAfter(cx) : hx.childBefore(cx);
        if (!Hx) break;
        kx(xx, Hx, Jx) ? hx = Hx : cx = Ox ? Hx.to : Hx.from
      }
      return Kx = hx.type.prop(Jx) && (rx = Ox ? (0, tx.db)(xx, hx.from, 1) : (0, tx.db)(xx, hx.to, -1)) && rx.matched ? Ox ? rx.end.to : rx.end.from : Ox ? hx.to : hx.from, cx.h.cursor(Kx, Ox ? -1 : 1)
    }

    function vx(xx, Hx) {
      return Lx(xx, (Ox => {
        if (!Ox.empty) return Vx(Ox, Hx);
        let rx = xx.moveVertically(Ox, Hx);
        return rx.head != Ox.head ? rx : xx.moveToLineBoundary(Ox, Hx)
      }))
    }
    const xH = xx => vx(xx, !1),
      HH = xx => vx(xx, !0);

    function OH(xx) {
      let Hx, Ox = xx.scrollDOM.clientHeight < xx.scrollDOM.scrollHeight - 2,
        rx = 0,
        Kx = 0;
      if (Ox) {
        for (let Hx of xx.state.facet(Jx.j.scrollMargins)) {
          let Ox = Hx(xx);
          (null === Ox || void 0 === Ox ? void 0 : Ox.top) && (rx = Math.max(null === Ox || void 0 === Ox ? void 0 : Ox.top, rx)), (null === Ox || void 0 === Ox ? void 0 : Ox.bottom) && (Kx = Math.max(null === Ox || void 0 === Ox ? void 0 : Ox.bottom, Kx))
        }
        Hx = xx.scrollDOM.clientHeight - rx - Kx
      } else Hx = (xx.dom.ownerDocument.defaultView || window).innerHeight;
      return {
        marginTop: rx,
        marginBottom: Kx,
        selfScroll: Ox,
        height: Math.max(xx.defaultLineHeight, Hx - 5)
      }
    }

    function rH(xx, Hx) {
      let Ox, rx = OH(xx),
        {
          state: Kx
        } = xx,
        hx = Ux(Kx.selection, (Ox => Ox.empty ? xx.moveVertically(Ox, Hx, rx.height) : Vx(Ox, Hx)));
      if (hx.eq(Kx.selection)) return !1;
      if (rx.selfScroll) {
        let Hx = xx.coordsAtPos(Kx.selection.main.head),
          cx = xx.scrollDOM.getBoundingClientRect(),
          tx = cx.top + rx.marginTop,
          Sx = cx.bottom - rx.marginBottom;
        Hx && Hx.top > tx && Hx.bottom < Sx && (Ox = Jx.j.scrollIntoView(hx.main.head, {
          y: "start",
          yMargin: Hx.top - tx
        }))
      }
      return xx.dispatch(qx(Kx, hx), {
        effects: Ox
      }), !0
    }
    const KH = xx => rH(xx, !1),
      hH = xx => rH(xx, !0);

    function cH(xx, Hx, Ox) {
      let rx = xx.lineBlockAt(Hx.head),
        Kx = xx.moveToLineBoundary(Hx, Ox);
      if (Kx.head == Hx.head && Kx.head != (Ox ? rx.to : rx.from) && (Kx = xx.moveToLineBoundary(Hx, Ox, !1)), !Ox && Kx.head == rx.from && rx.length) {
        let Ox = /^\s*/.exec(xx.state.sliceDoc(rx.from, Math.min(rx.from + 100, rx.to)))[0].length;
        Ox && Hx.head != rx.from + Ox && (Kx = cx.h.cursor(rx.from + Ox))
      }
      return Kx
    }

    function JH(xx, Hx, Ox) {
      let rx = !1,
        Kx = Ux(xx.selection, (Hx => {
          let Kx = (0, tx.db)(xx, Hx.head, -1) || (0, tx.db)(xx, Hx.head, 1) || Hx.head > 0 && (0, tx.db)(xx, Hx.head - 1, 1) || Hx.head < xx.doc.length && (0, tx.db)(xx, Hx.head + 1, -1);
          if (!Kx || !Kx.end) return Hx;
          rx = !0;
          let hx = Kx.start.from == Hx.head ? Kx.end.to : Kx.end.from;
          return Ox ? cx.h.range(Hx.anchor, hx) : cx.h.cursor(hx)
        }));
      return !!rx && (Hx(qx(xx, Kx)), !0)
    }

    function tH(xx, Hx) {
      let Ox = Ux(xx.state.selection, (xx => {
        let Ox = Hx(xx);
        return cx.h.range(xx.anchor, Ox.head, Ox.goalColumn, Ox.bidiLevel || void 0, Ox.assoc)
      }));
      return !Ox.eq(xx.state.selection) && (xx.dispatch(qx(xx.state, Ox)), !0)
    }

    function SH(xx, Hx) {
      return tH(xx, (Ox => xx.moveByChar(Ox, Hx)))
    }
    const DH = xx => SH(xx, !Bx(xx)),
      oH = xx => SH(xx, Bx(xx));

    function iH(xx, Hx) {
      return tH(xx, (Ox => xx.moveByGroup(Ox, Hx)))
    }

    function XH(xx, Hx) {
      return tH(xx, (Ox => xx.moveVertically(Ox, Hx)))
    }
    const IH = xx => XH(xx, !1),
      jH = xx => XH(xx, !0);

    function NH(xx, Hx) {
      return tH(xx, (Ox => xx.moveVertically(Ox, Hx, OH(xx).height)))
    }
    const AH = xx => NH(xx, !1),
      fH = xx => NH(xx, !0),
      TH = xx => {
        let {
          state: Hx,
          dispatch: Ox
        } = xx;
        return Ox(qx(Hx, {
          anchor: 0
        })), !0
      },
      aH = xx => {
        let {
          state: Hx,
          dispatch: Ox
        } = xx;
        return Ox(qx(Hx, {
          anchor: Hx.doc.length
        })), !0
      },
      PH = xx => {
        let {
          state: Hx,
          dispatch: Ox
        } = xx;
        return Ox(qx(Hx, {
          anchor: Hx.selection.main.anchor,
          head: 0
        })), !0
      },
      zH = xx => {
        let {
          state: Hx,
          dispatch: Ox
        } = xx;
        return Ox(qx(Hx, {
          anchor: Hx.selection.main.anchor,
          head: Hx.doc.length
        })), !0
      };

    function WH(xx, Hx) {
      let {
        state: Ox
      } = xx, rx = Ox.selection, Kx = Ox.selection.bN.slice();
      for (let hx of Ox.selection.bN) {
        let rx = Ox.doc.lineAt(hx.head);
        if (Hx ? rx.to < xx.state.doc.length : rx.from > 0)
          for (let Ox = hx;;) {
            let hx = xx.moveVertically(Ox, Hx);
            if (hx.head < rx.from || hx.head > rx.to) {
              Kx.some((xx => xx.head == hx.head)) || Kx.push(hx);
              break
            }
            if (hx.head == Ox.head) break;
            Ox = hx
          }
      }
      return Kx.length != rx.bN.length && (xx.dispatch(qx(Ox, cx.h.create(Kx, Kx.length - 1))), !0)
    }

    function YH(xx, Hx) {
      if (xx.state.readOnly) return !1;
      let Ox = "delete.selection",
        {
          state: rx
        } = xx,
        Kx = rx.changeByRange((rx => {
          let {
            from: Kx,
            to: hx
          } = rx;
          if (Kx == hx) {
            let cx = Hx(rx);
            cx < Kx ? (Ox = "delete.backward", cx = FH(xx, cx, !1)) : cx > Kx && (Ox = "delete.forward", cx = FH(xx, cx, !0)), Kx = Math.min(Kx, cx), hx = Math.max(hx, cx)
          } else Kx = FH(xx, Kx, !1), hx = FH(xx, hx, !0);
          return Kx == hx ? {
            range: rx
          } : {
            changes: {
              from: Kx,
              to: hx
            },
            range: cx.h.cursor(Kx, Kx < rx.head ? -1 : 1)
          }
        }));
      return !Kx.changes.empty && (xx.dispatch(rx.update(Kx, {
        scrollIntoView: !0,
        userEvent: Ox,
        effects: "delete.selection" == Ox ? Jx.j.announce.of(rx.phrase("Selection deleted")) : void 0
      })), !0)
    }

    function FH(xx, Hx, Ox) {
      if (xx instanceof Jx.j)
        for (let rx of xx.state.facet(Jx.j.atomicRanges).map((Hx => Hx(xx)))) rx.between(Hx, Hx, ((xx, rx) => {
          xx < Hx && rx > Hx && (Hx = Ox ? rx : xx)
        }));
      return Hx
    }
    const uH = (xx, Hx, Ox) => YH(xx, (rx => {
        let Kx, hx, Jx = rx.from,
          {
            state: Sx
          } = xx,
          Dx = Sx.doc.lineAt(Jx);
        if (Ox && !Hx && Jx > Dx.from && Jx < Dx.from + 200 && !/[^ \t]/.test(Kx = Dx.text.slice(0, Jx - Dx.from))) {
          if ("\t" == Kx[Kx.length - 1]) return Jx - 1;
          let xx = (0, cx.L)(Kx, Sx.tabSize) % (0, tx.R)(Sx) || (0, tx.R)(Sx);
          for (let Hx = 0; Hx < xx && " " == Kx[Kx.length - 1 - Hx]; Hx++) Jx--;
          hx = Jx
        } else hx = (0, cx.O)(Dx.text, Jx - Dx.from, Hx, Hx) + Dx.from, hx == Jx && Dx.number != (Hx ? Sx.doc.lines : 1) ? hx += Hx ? 1 : -1 : !Hx && /[\ufe00-\ufe0f]/.test(Dx.text.slice(hx - Dx.from, Jx - Dx.from)) && (hx = (0, cx.O)(Dx.text, hx - Dx.from, !1, !1) + Dx.from);
        return hx
      })),
      dH = xx => uH(xx, !1, !0),
      GH = xx => uH(xx, !0, !1),
      bH = (xx, Hx) => YH(xx, (Ox => {
        let rx = Ox.head,
          {
            state: Kx
          } = xx,
          hx = Kx.doc.lineAt(rx),
          Jx = Kx.charCategorizer(rx);
        for (let xx = null;;) {
          if (rx == (Hx ? hx.to : hx.from)) {
            rx == Ox.head && hx.number != (Hx ? Kx.doc.lines : 1) && (rx += Hx ? 1 : -1);
            break
          }
          let tx = (0, cx.O)(hx.text, rx - hx.from, Hx) + hx.from,
            Sx = hx.text.slice(Math.min(rx, tx) - hx.from, Math.max(rx, tx) - hx.from),
            Dx = Jx(Sx);
          if (null != xx && Dx != xx) break;
          " " == Sx && rx == Ox.head || (xx = Dx), rx = tx
        }
        return rx
      })),
      MH = xx => bH(xx, !1);

    function QH(xx) {
      let Hx = [],
        Ox = -1;
      for (let rx of xx.selection.bN) {
        let Kx = xx.doc.lineAt(rx.from),
          hx = xx.doc.lineAt(rx.to);
        if (rx.empty || rx.to != hx.from || (hx = xx.doc.lineAt(rx.to - 1)), Ox >= Kx.number) {
          let xx = Hx[Hx.length - 1];
          xx.to = hx.to, xx.bN.push(rx)
        } else Hx.push({
          from: Kx.from,
          to: hx.to,
          bN: [rx]
        });
        Ox = hx.number + 1
      }
      return Hx
    }

    function mH(xx, Hx, Ox) {
      if (xx.readOnly) return !1;
      let rx = [],
        Kx = [];
      for (let hx of QH(xx)) {
        if (Ox ? hx.to == xx.doc.length : 0 == hx.from) continue;
        let Hx = xx.doc.lineAt(Ox ? hx.to + 1 : hx.from - 1),
          Jx = Hx.length + 1;
        if (Ox) {
          rx.push({
            from: hx.to,
            to: Hx.to
          }, {
            from: hx.from,
            insert: Hx.text + xx.lineBreak
          });
          for (let Hx of hx.bN) Kx.push(cx.h.range(Math.min(xx.doc.length, Hx.anchor + Jx), Math.min(xx.doc.length, Hx.head + Jx)))
        } else {
          rx.push({
            from: Hx.from,
            to: hx.from
          }, {
            from: hx.to,
            insert: xx.lineBreak + Hx.text
          });
          for (let xx of hx.bN) Kx.push(cx.h.range(xx.anchor - Jx, xx.head - Jx))
        }
      }
      return !!rx.length && (Hx(xx.update({
        changes: rx,
        scrollIntoView: !0,
        selection: cx.h.create(Kx, xx.selection.mainIndex),
        userEvent: "move.line"
      })), !0)
    }

    function sH(xx, Hx, Ox) {
      if (xx.readOnly) return !1;
      let rx = [];
      for (let hx of QH(xx)) Ox ? rx.push({
        from: hx.from,
        insert: xx.doc.slice(hx.from, hx.to) + xx.lineBreak
      }) : rx.push({
        from: hx.to,
        insert: xx.lineBreak + xx.doc.slice(hx.from, hx.to)
      });
      let Kx = xx.changes(rx);
      return Hx(xx.update({
        changes: Kx,
        selection: xx.selection.map(Kx, Ox ? 1 : -1),
        scrollIntoView: !0,
        userEvent: "input.copyline"
      })), !0
    }
    const nH = lH(!1);

    function lH(xx) {
      return Hx => {
        let {
          state: Ox,
          dispatch: rx
        } = Hx;
        if (Ox.readOnly) return !1;
        let Kx = Ox.changeByRange((Hx => {
          let {
            from: rx,
            to: Kx
          } = Hx, hx = Ox.doc.lineAt(rx), Jx = !xx && rx == Kx && function(xx, Hx) {
            if (/\(\)|\[\]|\{\}/.test(xx.sliceDoc(Hx - 1, Hx + 1))) return {
              from: Hx,
              to: Hx
            };
            let Ox, rx = (0, tx.ob)(xx).resolveInner(Hx),
              Kx = rx.childBefore(Hx),
              hx = rx.childAfter(Hx);
            return Kx && hx && Kx.to <= Hx && hx.from >= Hx && (Ox = Kx.type.prop(Sx.l.closedBy)) && Ox.indexOf(hx.name) > -1 && xx.doc.lineAt(Kx.to).from == xx.doc.lineAt(hx.from).from && !/\S/.test(xx.sliceDoc(Kx.to, hx.from)) ? {
              from: Kx.to,
              to: hx.from
            } : null
          }(Ox, rx);
          xx && (rx = Kx = (Kx <= hx.to ? hx : Ox.doc.lineAt(Kx)).to);
          let Dx = new tx.f(Ox, {
              simulateBreak: rx,
              simulateDoubleBreak: !!Jx
            }),
            ox = (0, tx.T)(Dx, rx);
          for (null == ox && (ox = (0, cx.L)(/^\s*/.exec(Ox.doc.lineAt(rx).text)[0], Ox.tabSize)); Kx < hx.to && /\s/.test(hx.text[Kx - hx.from]);) Kx++;
          Jx ? ({
            from: rx,
            to: Kx
          } = Jx) : rx > hx.from && rx < hx.from + 100 && !/\S/.test(hx.text.slice(0, rx)) && (rx = hx.from);
          let ix = ["", (0, tx._)(Ox, ox)];
          return Jx && ix.push((0, tx._)(Ox, Dx.lineIndent(hx.from, -1))), {
            changes: {
              from: rx,
              to: Kx,
              insert: cx.A.of(ix)
            },
            range: cx.h.cursor(rx + 1 + ix[1].length)
          }
        }));
        return rx(Ox.update(Kx, {
          scrollIntoView: !0,
          userEvent: "input"
        })), !0
      }
    }

    function eH(xx, Hx) {
      let Ox = -1;
      return xx.changeByRange((rx => {
        let Kx = [];
        for (let cx = rx.from; cx <= rx.to;) {
          let hx = xx.doc.lineAt(cx);
          hx.number > Ox && (rx.empty || rx.to > hx.from) && (Hx(hx, Kx, rx), Ox = hx.number), cx = hx.to + 1
        }
        let hx = xx.changes(Kx);
        return {
          changes: Kx,
          range: cx.h.range(hx.mapPos(rx.anchor, 1), hx.mapPos(rx.head, 1))
        }
      }))
    }
    const pH = xx => {
        let {
          state: Hx,
          dispatch: Ox
        } = xx;
        return !Hx.readOnly && (Ox(Hx.update(eH(Hx, ((xx, Ox) => {
          Ox.push({
            from: xx.from,
            insert: Hx.facet(tx.cb)
          })
        })), {
          userEvent: "input.indent"
        })), !0)
      },
      EH = xx => {
        let {
          state: Hx,
          dispatch: Ox
        } = xx;
        return !Hx.readOnly && (Ox(Hx.update(eH(Hx, ((xx, Ox) => {
          let rx = /^\s*/.exec(xx.text)[0];
          if (!rx) return;
          let Kx = (0, cx.L)(rx, Hx.tabSize),
            hx = 0,
            Jx = (0, tx._)(Hx, Math.max(0, Kx - (0, tx.R)(Hx)));
          for (; hx < rx.length && hx < Jx.length && rx.charCodeAt(hx) == Jx.charCodeAt(hx);) hx++;
          Ox.push({
            from: xx.from + hx,
            to: xx.from + rx.length,
            insert: Jx.slice(hx)
          })
        })), {
          userEvent: "delete.dedent"
        })), !0)
      },
      RH = [{
        key: "Alt-ArrowLeft",
        mac: "Ctrl-ArrowLeft",
        run: xx => Lx(xx, (Hx => yx(xx.state, Hx, !Bx(xx)))),
        shift: xx => tH(xx, (Hx => yx(xx.state, Hx, !Bx(xx))))
      }, {
        key: "Alt-ArrowRight",
        mac: "Ctrl-ArrowRight",
        run: xx => Lx(xx, (Hx => yx(xx.state, Hx, Bx(xx)))),
        shift: xx => tH(xx, (Hx => yx(xx.state, Hx, Bx(xx))))
      }, {
        key: "Alt-ArrowUp",
        run: xx => {
          let {
            state: Hx,
            dispatch: Ox
          } = xx;
          return mH(Hx, Ox, !1)
        }
      }, {
        key: "Shift-Alt-ArrowUp",
        run: xx => {
          let {
            state: Hx,
            dispatch: Ox
          } = xx;
          return sH(Hx, Ox, !1)
        }
      }, {
        key: "Alt-ArrowDown",
        run: xx => {
          let {
            state: Hx,
            dispatch: Ox
          } = xx;
          return mH(Hx, Ox, !0)
        }
      }, {
        key: "Shift-Alt-ArrowDown",
        run: xx => {
          let {
            state: Hx,
            dispatch: Ox
          } = xx;
          return sH(Hx, Ox, !0)
        }
      }, {
        key: "Mod-Alt-ArrowUp",
        run: xx => WH(xx, !1)
      }, {
        key: "Mod-Alt-ArrowDown",
        run: xx => WH(xx, !0)
      }, {
        key: "Escape",
        run: xx => {
          let {
            state: Hx,
            dispatch: Ox
          } = xx, rx = Hx.selection, Kx = null;
          return rx.bN.length > 1 ? Kx = cx.h.create([rx.main]) : rx.main.empty || (Kx = cx.h.create([cx.h.cursor(rx.main.head)])), !!Kx && (Ox(qx(Hx, Kx)), !0)
        }
      }, {
        key: "Mod-Enter",
        run: lH(!0)
      }, {
        key: "Alt-l",
        mac: "Ctrl-l",
        run: xx => {
          let {
            state: Hx,
            dispatch: Ox
          } = xx, rx = QH(Hx).map((xx => {
            let {
              from: Ox,
              to: rx
            } = xx;
            return cx.h.range(Ox, Math.min(rx + 1, Hx.doc.length))
          }));
          return Ox(Hx.update({
            selection: cx.h.create(rx),
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Mod-i",
        run: xx => {
          let {
            state: Hx,
            dispatch: Ox
          } = xx, rx = Ux(Hx.selection, (xx => {
            let Ox = (0, tx.ob)(Hx),
              rx = Ox.resolveStack(xx.from, 1);
            if (xx.empty) {
              let Hx = Ox.resolveStack(xx.from, -1);
              Hx.node.from >= rx.node.from && Hx.node.to <= rx.node.to && (rx = Hx)
            }
            for (let Hx = rx; Hx; Hx = Hx.next) {
              let {
                node: Ox
              } = Hx;
              if ((Ox.from < xx.from && Ox.to >= xx.to || Ox.to > xx.to && Ox.from <= xx.from) && Hx.next) return cx.h.range(Ox.to, Ox.from)
            }
            return xx
          }));
          return !rx.eq(Hx.selection) && (Ox(qx(Hx, rx)), !0)
        },
        preventDefault: !0
      }, {
        key: "Mod-[",
        run: EH
      }, {
        key: "Mod-]",
        run: pH
      }, {
        key: "Mod-Alt-\\",
        run: xx => {
          let {
            state: Hx,
            dispatch: Ox
          } = xx;
          if (Hx.readOnly) return !1;
          let rx = Object.create(null),
            Kx = new tx.f(Hx, {
              overrideIndentation: xx => {
                let Hx = rx[xx];
                return null == Hx ? -1 : Hx
              }
            }),
            hx = eH(Hx, ((xx, Ox, hx) => {
              let cx = (0, tx.T)(Kx, xx.from);
              if (null == cx) return;
              /\S/.test(xx.text) || (cx = 0);
              let Jx = /^\s*/.exec(xx.text)[0],
                Sx = (0, tx._)(Hx, cx);
              (Jx != Sx || hx.from < xx.from + Jx.length) && (rx[xx.from] = cx, Ox.push({
                from: xx.from,
                to: xx.from + Jx.length,
                insert: Sx
              }))
            }));
          return hx.changes.empty || Ox(Hx.update(hx, {
            userEvent: "indent"
          })), !0
        }
      }, {
        key: "Shift-Mod-k",
        run: xx => {
          if (xx.state.readOnly) return !1;
          let {
            state: Hx
          } = xx, Ox = Hx.changes(QH(Hx).map((xx => {
            let {
              from: Ox,
              to: rx
            } = xx;
            return Ox > 0 ? Ox-- : rx < Hx.doc.length && rx++, {
              from: Ox,
              to: rx
            }
          }))), rx = Ux(Hx.selection, (Hx => {
            let Ox;
            if (xx.lineWrapping) {
              let rx = xx.lineBlockAt(Hx.head),
                Kx = xx.coordsAtPos(Hx.head, Hx.assoc || 1);
              Kx && (Ox = rx.bottom + xx.documentTop - Kx.bottom + xx.defaultLineHeight / 2)
            }
            return xx.moveVertically(Hx, !0, Ox)
          })).map(Ox);
          return xx.dispatch({
            changes: Ox,
            selection: rx,
            scrollIntoView: !0,
            userEvent: "delete.line"
          }), !0
        }
      }, {
        key: "Shift-Mod-\\",
        run: xx => {
          let {
            state: Hx,
            dispatch: Ox
          } = xx;
          return JH(Hx, Ox, !1)
        }
      }, {
        key: "Mod-/",
        run: xx => {
          let {
            state: Hx
          } = xx, Ox = Hx.doc.lineAt(Hx.selection.main.from), rx = Ix(xx.state, Ox.from);
          return rx.line ? ox(xx) : !!rx.block && Xx(xx)
        }
      }, {
        key: "Alt-A",
        run: ix
      }, {
        key: "Ctrl-m",
        mac: "Shift-Alt-m",
        run: xx => (xx.setTabFocusMode(), !0)
      }].concat([{
        key: "ArrowLeft",
        run: Zx,
        shift: DH,
        preventDefault: !0
      }, {
        key: "Mod-ArrowLeft",
        mac: "Alt-ArrowLeft",
        run: xx => Cx(xx, !Bx(xx)),
        shift: xx => iH(xx, !Bx(xx)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowLeft",
        run: xx => Lx(xx, (Hx => cH(xx, Hx, !Bx(xx)))),
        shift: xx => tH(xx, (Hx => cH(xx, Hx, !Bx(xx)))),
        preventDefault: !0
      }, {
        key: "ArrowRight",
        run: gx,
        shift: oH,
        preventDefault: !0
      }, {
        key: "Mod-ArrowRight",
        mac: "Alt-ArrowRight",
        run: xx => Cx(xx, Bx(xx)),
        shift: xx => iH(xx, Bx(xx)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowRight",
        run: xx => Lx(xx, (Hx => cH(xx, Hx, Bx(xx)))),
        shift: xx => tH(xx, (Hx => cH(xx, Hx, Bx(xx)))),
        preventDefault: !0
      }, {
        key: "ArrowUp",
        run: xH,
        shift: IH,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowUp",
        run: TH,
        shift: PH
      }, {
        mac: "Ctrl-ArrowUp",
        run: KH,
        shift: AH
      }, {
        key: "ArrowDown",
        run: HH,
        shift: jH,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowDown",
        run: aH,
        shift: zH
      }, {
        mac: "Ctrl-ArrowDown",
        run: hH,
        shift: fH
      }, {
        key: "PageUp",
        run: KH,
        shift: AH
      }, {
        key: "PageDown",
        run: hH,
        shift: fH
      }, {
        key: "Home",
        run: xx => Lx(xx, (Hx => cH(xx, Hx, !1))),
        shift: xx => tH(xx, (Hx => cH(xx, Hx, !1))),
        preventDefault: !0
      }, {
        key: "Mod-Home",
        run: TH,
        shift: PH
      }, {
        key: "End",
        run: xx => Lx(xx, (Hx => cH(xx, Hx, !0))),
        shift: xx => tH(xx, (Hx => cH(xx, Hx, !0))),
        preventDefault: !0
      }, {
        key: "Mod-End",
        run: aH,
        shift: zH
      }, {
        key: "Enter",
        run: nH,
        shift: nH
      }, {
        key: "Mod-a",
        run: xx => {
          let {
            state: Hx,
            dispatch: Ox
          } = xx;
          return Ox(Hx.update({
            selection: {
              anchor: 0,
              head: Hx.doc.length
            },
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Backspace",
        run: dH,
        shift: dH,
        preventDefault: !0
      }, {
        key: "Delete",
        run: GH,
        preventDefault: !0
      }, {
        key: "Mod-Backspace",
        mac: "Alt-Backspace",
        run: MH,
        preventDefault: !0
      }, {
        key: "Mod-Delete",
        mac: "Alt-Delete",
        run: xx => bH(xx, !0),
        preventDefault: !0
      }, {
        mac: "Mod-Backspace",
        run: xx => YH(xx, (Hx => {
          let Ox = xx.moveToLineBoundary(Hx, !1).head;
          return Hx.head > Ox ? Ox : Math.max(0, Hx.head - 1)
        })),
        preventDefault: !0
      }, {
        mac: "Mod-Delete",
        run: xx => YH(xx, (Hx => {
          let Ox = xx.moveToLineBoundary(Hx, !0).head;
          return Hx.head < Ox ? Ox : Math.min(xx.state.doc.length, Hx.head + 1)
        })),
        preventDefault: !0
      }].concat([{
        key: "Ctrl-b",
        run: Zx,
        shift: DH,
        preventDefault: !0
      }, {
        key: "Ctrl-f",
        run: gx,
        shift: oH
      }, {
        key: "Ctrl-p",
        run: xH,
        shift: IH
      }, {
        key: "Ctrl-n",
        run: HH,
        shift: jH
      }, {
        key: "Ctrl-a",
        run: xx => Lx(xx, (Hx => cx.h.cursor(xx.lineBlockAt(Hx.head).from, 1))),
        shift: xx => tH(xx, (Hx => cx.h.cursor(xx.lineBlockAt(Hx.head).from)))
      }, {
        key: "Ctrl-e",
        run: xx => Lx(xx, (Hx => cx.h.cursor(xx.lineBlockAt(Hx.head).to, -1))),
        shift: xx => tH(xx, (Hx => cx.h.cursor(xx.lineBlockAt(Hx.head).to)))
      }, {
        key: "Ctrl-d",
        run: GH
      }, {
        key: "Ctrl-h",
        run: dH
      }, {
        key: "Ctrl-k",
        run: xx => YH(xx, (Hx => {
          let Ox = xx.lineBlockAt(Hx.head).to;
          return Hx.head < Ox ? Ox : Math.min(xx.state.doc.length, Hx.head + 1)
        }))
      }, {
        key: "Ctrl-Alt-h",
        run: MH
      }, {
        key: "Ctrl-o",
        run: xx => {
          let {
            state: Hx,
            dispatch: Ox
          } = xx;
          if (Hx.readOnly) return !1;
          let rx = Hx.changeByRange((xx => ({
            changes: {
              from: xx.from,
              to: xx.to,
              insert: cx.A.of(["", ""])
            },
            range: cx.h.cursor(xx.from)
          })));
          return Ox(Hx.update(rx, {
            scrollIntoView: !0,
            userEvent: "input"
          })), !0
        }
      }, {
        key: "Ctrl-t",
        run: xx => {
          let {
            state: Hx,
            dispatch: Ox
          } = xx;
          if (Hx.readOnly) return !1;
          let rx = Hx.changeByRange((xx => {
            if (!xx.empty || 0 == xx.from || xx.from == Hx.doc.length) return {
              range: xx
            };
            let Ox = xx.from,
              rx = Hx.doc.lineAt(Ox),
              Kx = Ox == rx.from ? Ox - 1 : (0, cx.O)(rx.text, Ox - rx.from, !1) + rx.from,
              hx = Ox == rx.to ? Ox + 1 : (0, cx.O)(rx.text, Ox - rx.from, !0) + rx.from;
            return {
              changes: {
                from: Kx,
                to: hx,
                insert: Hx.doc.slice(Ox, hx).append(Hx.doc.slice(Kx, Ox))
              },
              range: cx.h.cursor(hx)
            }
          }));
          return !rx.changes.empty && (Ox(Hx.update(rx, {
            scrollIntoView: !0,
            userEvent: "move.character"
          })), !0)
        }
      }, {
        key: "Ctrl-v",
        run: hH
      }].map((xx => ({
        mac: xx.key,
        run: xx.run,
        shift: xx.shift
      }))))),
      UH = {
        key: "Tab",
        run: pH,
        shift: EH
      };
    var qH = Ox(54750),
      LH = Ox(54693),
      VH = Ox(54753),
      wH = function(xx) {
        void 0 === xx && (xx = {});
        var {
          crosshairCursor: Hx = !1
        } = xx, Ox = [];
        !1 !== xx.closeBracketsKeymap && (Ox = Ox.concat(LH.h)), !1 !== xx.defaultKeymap && (Ox = Ox.concat(RH)), !1 !== xx.searchKeymap && (Ox = Ox.concat(qH.g)), !1 !== xx.historyKeymap && (Ox = Ox.concat(Rx)), !1 !== xx.foldKeymap && (Ox = Ox.concat(tx.K)), !1 !== xx.completionKeymap && (Ox = Ox.concat(LH.o)), !1 !== xx.lintKeymap && (Ox = Ox.concat(VH.d));
        var rx = [];
        return !1 !== xx.lineNumbers && rx.push((0, Jx.$)()), !1 !== xx.highlightActiveLineGutter && rx.push((0, Jx.N)()), !1 !== xx.highlightSpecialChars && rx.push((0, Jx.S)()), !1 !== xx.history && rx.push(function() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return [zx, Px.of(xx), Jx.j.domEventHandlers({
            beforeinput(xx, Hx) {
              let Ox = "historyUndo" == xx.inputType ? Yx : "historyRedo" == xx.inputType ? Fx : null;
              return !!Ox && (xx.preventDefault(), Ox(Hx))
            }
          })]
        }()), !1 !== xx.foldGutter && rx.push((0, tx.D)()), !1 !== xx.drawSelection && rx.push((0, Jx.y)()), !1 !== xx.dropCursor && rx.push((0, Jx.B)()), !1 !== xx.allowMultipleSelections && rx.push(cx.k.allowMultipleSelections.of(!0)), !1 !== xx.indentOnInput && rx.push((0, tx.Y)()), !1 !== xx.syntaxHighlighting && rx.push((0, tx.hb)(tx.t, {
          fallback: !0
        })), !1 !== xx.bracketMatching && rx.push((0, tx.p)()), !1 !== xx.closeBrackets && rx.push((0, LH.j)()), !1 !== xx.autocompletion && rx.push((0, LH.d)()), !1 !== xx.rectangularSelection && rx.push((0, Jx.gb)()), !1 !== Hx && rx.push((0, Jx.u)()), !1 !== xx.highlightActiveLine && rx.push((0, Jx.R)()), !1 !== xx.highlightSelectionMatches && rx.push((0, qH.d)()), xx.tabSize && "number" === typeof xx.tabSize && rx.push(tx.cb.of(" ".repeat(xx.tabSize))), rx.concat([Jx.Y.of(Ox.flat())]).filter(Boolean)
      },
      BH = Ox(54729);
    const ZH = "#e5c07b",
      gH = "#e06c75",
      CH = "#56b6c2",
      kH = "#ffffff",
      yH = "#abb2bf",
      vH = "#7d8799",
      xO = "#61afef",
      HO = "#98c379",
      OO = "#d19a66",
      rO = "#c678dd",
      KO = "#21252b",
      hO = "#2c313a",
      cO = "#282c34",
      JO = "#353a42",
      tO = "#3E4451",
      SO = "#528bff",
      DO = Jx.j.theme({
        "&": {
          color: yH,
          backgroundColor: cO
        },
        ".cm-content": {
          caretColor: SO
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: SO
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: tO
        },
        ".cm-panels": {
          backgroundColor: KO,
          color: yH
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
          backgroundColor: cO,
          color: vH,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: hO
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#ddd"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: JO
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: JO,
          borderBottomColor: JO
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: hO,
            color: yH
          }
        }
      }, {
        dark: !0
      }),
      oO = tx.e.define([{
        tag: BH.i.keyword,
        color: rO
      }, {
        tag: [BH.i.name, BH.i.deleted, BH.i.character, BH.i.propertyName, BH.i.macroName],
        color: gH
      }, {
        tag: [BH.i.function(BH.i.variableName), BH.i.labelName],
        color: xO
      }, {
        tag: [BH.i.color, BH.i.constant(BH.i.name), BH.i.standard(BH.i.name)],
        color: OO
      }, {
        tag: [BH.i.definition(BH.i.name), BH.i.separator],
        color: yH
      }, {
        tag: [BH.i.typeName, BH.i.className, BH.i.number, BH.i.changed, BH.i.annotation, BH.i.modifier, BH.i.self, BH.i.namespace],
        color: ZH
      }, {
        tag: [BH.i.operator, BH.i.operatorKeyword, BH.i.url, BH.i.escape, BH.i.regexp, BH.i.link, BH.i.special(BH.i.string)],
        color: CH
      }, {
        tag: [BH.i.meta, BH.i.comment],
        color: vH
      }, {
        tag: BH.i.strong,
        fontWeight: "bold"
      }, {
        tag: BH.i.emphasis,
        fontStyle: "italic"
      }, {
        tag: BH.i.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: BH.i.link,
        color: vH,
        textDecoration: "underline"
      }, {
        tag: BH.i.heading,
        fontWeight: "bold",
        color: gH
      }, {
        tag: [BH.i.atom, BH.i.bool, BH.i.special(BH.i.variableName)],
        color: OO
      }, {
        tag: [BH.i.processingInstruction, BH.i.string, BH.i.inserted],
        color: HO
      }, {
        tag: BH.i.invalid,
        color: kH
      }]),
      iO = [DO, (0, tx.hb)(oO)];
    var XO = Jx.j.theme({
      "&": {
        backgroundColor: "#fff"
      }
    }, {
      dark: !1
    });
    class IO {
      constructor(xx, Hx) {
        this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = Hx, this.timeoutMS = Hx, this.callbacks.push(xx)
      }
      xi() {
        if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
          this.isTimeExhausted = !0;
          var xx = this.callbacks.slice();
          this.callbacks.length = 0, xx.forEach((xx => {
            try {
              xx()
            } catch (Hx) {
              console.error("TimeoutLatch callback error:", Hx)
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
    class jO {
      constructor() {
        this.interval = null, this.latches = new Set
      }
      add(xx) {
        this.latches.add(xx), this.start()
      }
      remove(xx) {
        this.latches.delete(xx), 0 === this.latches.size && this.stop()
      }
      start() {
        null === this.interval && (this.interval = setInterval((() => {
          this.latches.forEach((xx => {
            xx.xi(), xx.isDone && this.remove(xx)
          }))
        }), 1))
      }
      stop() {
        null !== this.interval && (clearInterval(this.interval), this.interval = null)
      }
    }
    var NO = null,
      AO = cx.b.define(),
      fO = [];

    function TO(xx) {
      var {
        value: Hx,
        selection: Ox,
        onChange: rx,
        onStatistics: Kx,
        onCreateEditor: tx,
        onUpdate: Sx,
        extensions: Dx = fO,
        autoFocus: ox,
        theme: ix = "light",
        height: Xx = null,
        minHeight: Ix = null,
        maxHeight: jx = null,
        width: Nx = null,
        minWidth: Ax = null,
        maxWidth: fx = null,
        placeholder: Tx = "",
        editable: ax = !0,
        readOnly: Px = !1,
        indentWithTab: zx = !0,
        basicSetup: Wx = !0,
        root: Yx,
        initialState: Fx
      } = xx, [ux, dx] = (0, hx.useState)(), [Gx, bx] = (0, hx.useState)(), [Mx, Qx] = (0, hx.useState)(), mx = (0, hx.useState)((() => ({
        current: null
      })))[0], sx = (0, hx.useState)((() => ({
        current: null
      })))[0], nx = Jx.j.theme({
        "&": {
          height: Xx,
          minHeight: Ix,
          maxHeight: jx,
          width: Nx,
          minWidth: Ax,
          maxWidth: fx
        },
        "& .cm-scroller": {
          height: "100% !important"
        }
      }), lx = Jx.j.updateListener.of((xx => {
        if (xx.docChanged && "function" === typeof rx && !xx.transactions.some((xx => xx.annotation(AO)))) {
          mx.current ? mx.current.reset() : (mx.current = new IO((() => {
            if (sx.current) {
              var xx = sx.current;
              sx.current = null, xx()
            }
            mx.current = null
          }), 200), ("undefined" === typeof window ? new jO : (NO || (NO = new jO), NO)).add(mx.current));
          var Hx = xx.state.doc.toString();
          rx(Hx, xx)
        }
        Kx && Kx((xx => ({
          line: xx.state.doc.lineAt(xx.state.selection.main.from),
          lineCount: xx.state.doc.lines,
          lineBreak: xx.state.lineBreak,
          length: xx.state.doc.length,
          readOnly: xx.state.readOnly,
          tabSize: xx.state.tabSize,
          selection: xx.state.selection,
          selectionAsSingle: xx.state.selection.asSingle().main,
          bN: xx.state.selection.bN,
          selectionCode: xx.state.sliceDoc(xx.state.selection.main.from, xx.state.selection.main.to),
          selections: xx.state.selection.bN.map((Hx => xx.state.sliceDoc(Hx.from, Hx.to))),
          selectedText: xx.state.selection.bN.some((xx => !xx.empty))
        }))(xx))
      })), ex = function(xx) {
        void 0 === xx && (xx = {});
        var {
          indentWithTab: Hx = !0,
          editable: Ox = !0,
          readOnly: rx = !1,
          theme: Kx = "light",
          placeholder: hx = "",
          basicSetup: tx = !0
        } = xx, Sx = [];
        switch (Hx && Sx.unshift(Jx.Y.of([UH])), tx && ("boolean" === typeof tx ? Sx.unshift(wH()) : Sx.unshift(wH(tx))), hx && Sx.unshift((0, Jx.db)(hx)), Kx) {
          case "light":
            Sx.push(XO);
            break;
          case "dark":
            Sx.push(iO);
            break;
          case "none":
            break;
          default:
            Sx.push(Kx)
        }
        return !1 === Ox && Sx.push(Jx.j.editable.of(!1)), rx && Sx.push(cx.k.readOnly.of(!0)), [...Sx]
      }({
        theme: ix,
        editable: ax,
        readOnly: Px,
        placeholder: Tx,
        indentWithTab: zx,
        basicSetup: Wx
      }), px = [lx, nx, ...ex];
      return Sx && "function" === typeof Sx && px.push(Jx.j.updateListener.of(Sx)), px = px.concat(Dx), (0, hx.useLayoutEffect)((() => {
        if (ux && !Mx) {
          var xx = {
              doc: Hx,
              selection: Ox,
              extensions: px
            },
            rx = Fx ? cx.k.fromJSON(Fx.json, xx, Fx.fields) : cx.k.create(xx);
          if (Qx(rx), !Gx) {
            var Kx = new Jx.j({
              state: rx,
              parent: ux,
              root: Yx
            });
            bx(Kx), tx && tx(Kx, rx)
          }
        }
        return () => {
          Gx && (Qx(void 0), bx(void 0))
        }
      }), [ux, Mx]), (0, hx.useEffect)((() => {
        xx.container && dx(xx.container)
      }), [xx.container]), (0, hx.useEffect)((() => () => {
        Gx && (Gx.destroy(), bx(void 0)), mx.current && (mx.current.cancel(), mx.current = null)
      }), [Gx]), (0, hx.useEffect)((() => {
        ox && Gx && Gx.focus()
      }), [ox, Gx]), (0, hx.useEffect)((() => {
        Gx && Gx.dispatch({
          effects: cx.y.reconfigure.of(px)
        })
      }), [ix, Dx, Xx, Ix, jx, Nx, Ax, fx, Tx, ax, Px, zx, Wx, rx, Sx]), (0, hx.useEffect)((() => {
        if (void 0 !== Hx) {
          var xx = Gx ? Gx.state.doc.toString() : "";
          if (Gx && Hx !== xx) {
            var Ox = () => {
              Gx && Hx !== Gx.state.doc.toString() && Gx.dispatch({
                changes: {
                  from: 0,
                  to: Gx.state.doc.toString().length,
                  insert: Hx || ""
                },
                annotations: [AO.of(!0)]
              })
            };
            mx.current && !mx.current.isDone ? sx.current = Ox : Ox()
          }
        }
      }), [Hx, Gx]), {
        state: Mx,
        setState: Qx,
        view: Gx,
        setView: bx,
        container: ux,
        setContainer: dx
      }
    }
    var aO = Ox(1484),
      PO = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly", "root", "initialState"],
      zO = (0, hx.forwardRef)(((xx, Hx) => {
        var {
          className: Ox,
          value: cx = "",
          selection: Jx,
          extensions: tx = [],
          onChange: Sx,
          onStatistics: Dx,
          onCreateEditor: ox,
          onUpdate: ix,
          autoFocus: Xx,
          theme: Ix = "light",
          height: jx,
          minHeight: Nx,
          maxHeight: Ax,
          width: fx,
          minWidth: Tx,
          maxWidth: ax,
          basicSetup: Px,
          placeholder: zx,
          indentWithTab: Wx,
          editable: Yx,
          readOnly: Fx,
          root: ux,
          initialState: dx
        } = xx, Gx = (0, Kx.b)(xx, PO), bx = (0, hx.useRef)(null), {
          state: Mx,
          view: Qx,
          container: mx,
          setContainer: sx
        } = TO({
          root: ux,
          value: cx,
          autoFocus: Xx,
          theme: Ix,
          height: jx,
          minHeight: Nx,
          maxHeight: Ax,
          width: fx,
          minWidth: Tx,
          maxWidth: ax,
          basicSetup: Px,
          placeholder: zx,
          indentWithTab: Wx,
          editable: Yx,
          readOnly: Fx,
          selection: Jx,
          onChange: Sx,
          onStatistics: Dx,
          onCreateEditor: ox,
          onUpdate: ix,
          extensions: tx,
          initialState: dx
        });
        (0, hx.useImperativeHandle)(Hx, (() => ({
          editor: bx.current,
          state: Mx,
          view: Qx
        })), [bx, mx, Mx, Qx]);
        var nx = (0, hx.useCallback)((xx => {
          bx.current = xx, sx(xx)
        }), [sx]);
        if ("string" !== typeof cx) throw new Error("value must be typeof string but got " + typeof cx);
        var lx = "string" === typeof Ix ? "cm-theme-" + Ix : "cm-theme";
        return (0, aO.jsx)("div", (0, rx.c)({
          ref: nx,
          className: lx + (Ox ? " " + Ox : "")
        }, Gx))
      }));
    zO.displayName = "CodeMirror";
    const WO = zO
  },
  54708: (xx, Hx, Ox) => {
    function rx() {
      var xx = arguments[0];
      "string" == typeof xx && (xx = document.createElement(xx));
      var Hx = 1,
        Ox = arguments[1];
      if (Ox && "object" == typeof Ox && null == Ox.nodeType && !Array.isArray(Ox)) {
        for (var rx in Ox)
          if (Object.prototype.hasOwnProperty.call(Ox, rx)) {
            var hx = Ox[rx];
            "string" == typeof hx ? xx.setAttribute(rx, hx) : null != hx && (xx[rx] = hx)
          } Hx++
      }
      for (; Hx < arguments.length; Hx++) Kx(xx, arguments[Hx]);
      return xx
    }

    function Kx(xx, Hx) {
      if ("string" == typeof Hx) xx.appendChild(document.createTextNode(Hx));
      else if (null == Hx);
      else if (null != Hx.nodeType) xx.appendChild(Hx);
      else {
        if (!Array.isArray(Hx)) throw new RangeError("Unsupported child node: " + Hx);
        for (var Ox = 0; Ox < Hx.length; Ox++) Kx(xx, Hx[Ox])
      }
    }
    Ox.d(Hx, {
      b: () => rx
    })
  },
  54705: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => cx
    });
    const rx = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
      Kx = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
      hx = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
    class cx {
      constructor(xx, Hx) {
        this.rules = [];
        let {
          finish: Ox
        } = Hx || {};

        function rx(xx) {
          return /^@/.test(xx) ? [xx] : xx.split(/,\s*/)
        }

        function Kx(xx, Hx, hx, cx) {
          let Jx = [],
            tx = /^@(\w+)\b/.exec(xx[0]),
            Sx = tx && "keyframes" == tx[1];
          if (tx && null == Hx) return hx.push(xx[0] + ";");
          for (let Ox in Hx) {
            let cx = Hx[Ox];
            if (/&/.test(Ox)) Kx(Ox.split(/,\s*/).map((Hx => xx.map((xx => Hx.replace(/&/, xx))))).reduce(((xx, Hx) => xx.concat(Hx))), cx, hx);
            else if (cx && "object" == typeof cx) {
              if (!tx) throw new RangeError("The value of a property (" + Ox + ") should be a primitive value.");
              Kx(rx(Ox), cx, Jx, Sx)
            } else null != cx && Jx.push(Ox.replace(/_.*/, "").replace(/[A-Z]/g, (xx => "-" + xx.toLowerCase())) + ": " + cx + ";")
          }(Jx.length || Sx) && hx.push((!Ox || tx || cx ? xx : xx.map(Ox)).join(", ") + " {" + Jx.join(" ") + "}")
        }
        for (let hx in xx) Kx(rx(hx), xx[hx], this.rules)
      }
      getRules() {
        return this.rules.join("\n")
      }
      static newName() {
        let xx = hx[rx] || 1;
        return hx[rx] = xx + 1, "\u037c" + xx.toString(36)
      }
      static mount(xx, Hx, Ox) {
        let rx = xx[Kx],
          hx = Ox && Ox.nonce;
        rx ? hx && rx.setNonce(hx) : rx = new tx(xx, hx), rx.mount(Array.isArray(Hx) ? Hx : [Hx], xx)
      }
    }
    let Jx = new Map;
    class tx {
      constructor(xx, Hx) {
        let Ox = xx.ownerDocument || xx,
          rx = Ox.defaultView;
        if (!xx.head && xx.adoptedStyleSheets && rx.CSSStyleSheet) {
          let Hx = Jx.get(Ox);
          if (Hx) return xx[Kx] = Hx;
          this.sheet = new rx.CSSStyleSheet, Jx.set(Ox, this)
        } else this.styleTag = Ox.createElement("style"), Hx && this.styleTag.setAttribute("nonce", Hx);
        this.modules = [], xx[Kx] = this
      }
      mount(xx, Hx) {
        let Ox = this.sheet,
          rx = 0,
          Kx = 0;
        for (let hx = 0; hx < xx.length; hx++) {
          let Hx = xx[hx],
            cx = this.modules.indexOf(Hx);
          if (cx < Kx && cx > -1 && (this.modules.splice(cx, 1), Kx--, cx = -1), -1 == cx) {
            if (this.modules.splice(Kx++, 0, Hx), Ox)
              for (let xx = 0; xx < Hx.rules.length; xx++) Ox.insertRule(Hx.rules[xx], rx++)
          } else {
            for (; Kx < cx;) rx += this.modules[Kx++].rules.length;
            rx += Hx.rules.length, Kx++
          }
        }
        if (Ox) Hx.adoptedStyleSheets.indexOf(this.sheet) < 0 && (Hx.adoptedStyleSheets = [this.sheet, ...Hx.adoptedStyleSheets]);
        else {
          let xx = "";
          for (let Hx = 0; Hx < this.modules.length; Hx++) xx += this.modules[Hx].getRules() + "\n";
          this.styleTag.textContent = xx;
          let Ox = Hx.head || Hx;
          this.styleTag.parentNode != Ox && Ox.insertBefore(this.styleTag, Ox.firstChild)
        }
      }
      setNonce(xx) {
        this.styleTag && this.styleTag.getAttribute("nonce") != xx && this.styleTag.setAttribute("nonce", xx)
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);