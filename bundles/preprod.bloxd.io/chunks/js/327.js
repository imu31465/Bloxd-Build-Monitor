export const id = 327;
export const ids = [327];
export const modules = {
  53415: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => qE,
      g: () => AE,
      h: () => dE,
      j: () => fx,
      l: () => gE,
      n: () => cx,
      o: () => hE
    });
    var Kx = Hx(53421),
      rx = Hx(53423),
      vx = Hx(53441);
    class Bx {
      constructor(xx, Ex, Hx, Kx) {
        this.state = xx, this.pos = Ex, this.explicit = Hx, this.view = Kx, this.abortListeners = [], this.abortOnDocChange = !1
      }
      tokenBefore(xx) {
        let Ex = (0, vx.sb)(this.state).resolveInner(this.pos, -1);
        for (; Ex && xx.indexOf(Ex.name) < 0;) Ex = Ex.parent;
        return Ex ? {
          from: Ex.from,
          to: this.pos,
          text: this.state.sliceDoc(Ex.from, this.pos),
          type: Ex.type
        } : null
      }
      matchBefore(xx) {
        let Ex = this.state.doc.lineAt(this.pos),
          Hx = Math.max(Ex.from, this.pos - 250),
          Kx = Ex.text.slice(Hx - Ex.from, this.pos - Ex.from),
          rx = Kx.search(hx(xx, !1));
        return rx < 0 ? null : {
          from: Hx + rx,
          to: this.pos,
          text: Kx.slice(rx)
        }
      }
      get aborted() {
        return null == this.abortListeners
      }
      addEventListener(xx, Ex, Hx) {
        "abort" == xx && this.abortListeners && (this.abortListeners.push(Ex), Hx && Hx.onDocChange && (this.abortOnDocChange = !0))
      }
    }

    function ox(xx) {
      let Ex = Object.keys(xx).join(""),
        Hx = /\w/.test(Ex);
      return Hx && (Ex = Ex.replace(/\w/g, "")), `[${Hx?"\\w":""}${Ex.replace(/[^\w\s]/g,"\\$&")}]`
    }

    function fx(xx) {
      let Ex = xx.map((xx => "string" == typeof xx ? {
          label: xx
        } : xx)),
        [Hx, Kx] = Ex.every((xx => /^\w+$/.test(xx.label))) ? [/\w*$/, /\w+$/] : function(xx) {
          let Ex = Object.create(null),
            Hx = Object.create(null);
          for (let {
              label: rx
            }
            of xx) {
            Ex[rx[0]] = !0;
            for (let xx = 1; xx < rx.length; xx++) Hx[rx[xx]] = !0
          }
          let Kx = ox(Ex) + ox(Hx) + "*$";
          return [new RegExp("^" + Kx), new RegExp(Kx)]
        }(Ex);
      return xx => {
        let rx = xx.matchBefore(Kx);
        return rx || xx.explicit ? {
          from: rx ? rx.from : xx.pos,
          options: Ex,
          validFor: Hx
        } : null
      }
    }

    function cx(xx, Ex) {
      return Hx => {
        for (let Ex = (0, vx.sb)(Hx.state).resolveInner(Hx.pos, -1); Ex; Ex = Ex.parent) {
          if (xx.indexOf(Ex.name) > -1) return null;
          if (Ex.type.isTop) break
        }
        return Ex(Hx)
      }
    }
    class Tx {
      constructor(xx, Ex, Hx, Kx) {
        this.completion = xx, this.source = Ex, this.match = Hx, this.score = Kx
      }
    }

    function px(xx) {
      return xx.selection.main.from
    }

    function hx(xx, Ex) {
      var Hx;
      let {
        source: Kx
      } = xx, rx = Ex && "^" != Kx[0], vx = "$" != Kx[Kx.length - 1];
      return rx || vx ? new RegExp(`${rx?"^":""}(?:${Kx})${vx?"$":""}`, null !== (Hx = xx.flags) && void 0 !== Hx ? Hx : xx.ignoreCase ? "i" : "") : xx
    }
    const Px = Kx.d.define();

    function Zx(xx, Ex, Hx, rx) {
      let {
        main: vx
      } = xx.selection, Bx = Hx - vx.from, ox = rx - vx.from;
      return {
        ...xx.changeByRange((fx => {
          if (fx != vx && Hx != rx && xx.sliceDoc(fx.from + Bx, fx.from + ox) != xx.sliceDoc(Hx, rx)) return {
            range: fx
          };
          let cx = xx.toText(Ex);
          return {
            changes: {
              from: fx.from + Bx,
              to: rx == vx.from ? fx.to : fx.from + ox,
              insert: cx
            },
            range: Kx.o.cursor(fx.from + Bx + cx.length)
          }
        })),
        scrollIntoView: !0,
        userEvent: "input.complete"
      }
    }
    const jx = new WeakMap;

    function Yx(xx) {
      if (!Array.isArray(xx)) return xx;
      let Ex = jx.get(xx);
      return Ex || jx.set(xx, Ex = fx(xx)), Ex
    }
    const Sx = Kx.L.define(),
      dx = Kx.L.define();
    class Gx {
      constructor(xx) {
        this.pattern = xx, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
        for (let Ex = 0; Ex < xx.length;) {
          let Hx = (0, Kx.Y)(xx, Ex),
            rx = (0, Kx.ab)(Hx);
          this.chars.push(Hx);
          let vx = xx.slice(Ex, Ex + rx),
            Bx = vx.toUpperCase();
          this.folded.push((0, Kx.Y)(Bx == vx ? vx.toLowerCase() : Bx, 0)), Ex += rx
        }
        this.astral = xx.length != this.chars.length
      }
      ret(xx, Ex) {
        return this.score = xx, this.matched = Ex, this
      }
      match(xx) {
        if (0 == this.pattern.length) return this.ret(-100, []);
        if (xx.length < this.pattern.length) return null;
        let {
          chars: Ex,
          folded: Hx,
          any: rx,
          precise: vx,
          byWord: Bx
        } = this;
        if (1 == Ex.length) {
          let rx = (0, Kx.Y)(xx, 0),
            vx = (0, Kx.ab)(rx),
            Bx = vx == xx.length ? 0 : -100;
          if (rx == Ex[0]);
          else {
            if (rx != Hx[0]) return null;
            Bx += -200
          }
          return this.ret(Bx, [0, vx])
        }
        let ox = xx.indexOf(this.pattern);
        if (0 == ox) return this.ret(xx.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
        let fx = Ex.length,
          cx = 0;
        if (ox < 0) {
          for (let vx = 0, Bx = Math.min(xx.length, 200); vx < Bx && cx < fx;) {
            let Bx = (0, Kx.Y)(xx, vx);
            Bx != Ex[cx] && Bx != Hx[cx] || (rx[cx++] = vx), vx += (0, Kx.ab)(Bx)
          }
          if (cx < fx) return null
        }
        let Tx = 0,
          px = 0,
          hx = !1,
          Px = 0,
          Zx = -1,
          jx = -1,
          Yx = /[a-z]/.test(xx),
          Sx = !0;
        for (let dx = 0, Gx = Math.min(xx.length, 200), ux = 0; dx < Gx && px < fx;) {
          let rx = (0, Kx.Y)(xx, dx);
          ox < 0 && (Tx < fx && rx == Ex[Tx] && (vx[Tx++] = dx), Px < fx && (rx == Ex[Px] || rx == Hx[Px] ? (0 == Px && (Zx = dx), jx = dx + 1, Px++) : Px = 0));
          let cx, Gx = rx < 255 ? rx >= 48 && rx <= 57 || rx >= 97 && rx <= 122 ? 2 : rx >= 65 && rx <= 90 ? 1 : 0 : (cx = (0, Kx.nb)(rx)) != cx.toLowerCase() ? 1 : cx != cx.toUpperCase() ? 2 : 0;
          (!dx || 1 == Gx && Yx || 0 == ux && 0 != Gx) && (Ex[px] == rx || Hx[px] == rx && (hx = !0) ? Bx[px++] = dx : Bx.length && (Sx = !1)), ux = Gx, dx += (0, Kx.ab)(rx)
        }
        return px == fx && 0 == Bx[0] && Sx ? this.result((hx ? -200 : 0) - 100, Bx, xx) : Px == fx && 0 == Zx ? this.ret(-200 - xx.length + (jx == xx.length ? 0 : -100), [0, jx]) : ox > -1 ? this.ret(-700 - xx.length, [ox, ox + this.pattern.length]) : Px == fx ? this.ret(-900 - xx.length, [Zx, jx]) : px == fx ? this.result((hx ? -200 : 0) - 100 - 700 + (Sx ? 0 : -1100), Bx, xx) : 2 == Ex.length ? null : this.result((rx[0] ? -700 : 0) - 200 - 1100, rx, xx)
      }
      result(xx, Ex, Hx) {
        let rx = [],
          vx = 0;
        for (let Bx of Ex) {
          let xx = Bx + (this.astral ? (0, Kx.ab)((0, Kx.Y)(Hx, Bx)) : 1);
          vx && rx[vx - 1] == Bx ? rx[vx - 1] = xx : (rx[vx++] = Bx, rx[vx++] = xx)
        }
        return this.ret(xx - Hx.length, rx)
      }
    }
    class ux {
      constructor(xx) {
        this.pattern = xx, this.matched = [], this.score = 0, this.folded = xx.toLowerCase()
      }
      match(xx) {
        if (xx.length < this.pattern.length) return null;
        let Ex = xx.slice(0, this.pattern.length),
          Hx = Ex == this.pattern ? 0 : Ex.toLowerCase() == this.folded ? -200 : null;
        return null == Hx ? null : (this.matched = [0, Ex.length], this.score = Hx + (xx.length == this.pattern.length ? 0 : -100), this)
      }
    }
    const ax = Kx.s.define({
      combine: xx => (0, Kx.bb)(xx, {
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
        positionInfo: tx,
        filterStrict: !1,
        compareCompletions: (xx, Ex) => (xx.sortText || xx.label).localeCompare(Ex.sortText || Ex.label),
        interactionDelay: 75,
        updateSyncTime: 100
      }, {
        defaultKeymap: (xx, Ex) => xx && Ex,
        closeOnBlur: (xx, Ex) => xx && Ex,
        icons: (xx, Ex) => xx && Ex,
        tooltipClass: (xx, Ex) => Hx => Rx(xx(Hx), Ex(Hx)),
        optionClass: (xx, Ex) => Hx => Rx(xx(Hx), Ex(Hx)),
        addToOptions: (xx, Ex) => xx.concat(Ex),
        filterStrict: (xx, Ex) => xx || Ex
      })
    });

    function Rx(xx, Ex) {
      return xx ? Ex ? xx + " " + Ex : xx : Ex
    }

    function tx(xx, Ex, Hx, Kx, vx, Bx) {
      let ox, fx, cx = xx.textDirection == rx.f.RTL,
        Tx = cx,
        px = !1,
        hx = "top",
        Px = Ex.left - vx.left,
        Zx = vx.right - Ex.right,
        jx = Kx.right - Kx.left,
        Yx = Kx.bottom - Kx.top;
      if (Tx && Px < Math.min(jx, Zx) ? Tx = !1 : !Tx && Zx < Math.min(jx, Px) && (Tx = !0), jx <= (Tx ? Px : Zx)) ox = Math.max(vx.top, Math.min(Hx.top, vx.bottom - Yx)) - Ex.top, fx = Math.min(400, Tx ? Px : Zx);
      else {
        px = !0, fx = Math.min(400, (cx ? Ex.right : vx.right - Ex.left) - 30);
        let xx = vx.bottom - Ex.bottom;
        xx >= Yx || xx > Ex.top ? ox = Hx.bottom - Ex.top : (hx = "bottom", ox = Ex.bottom - Hx.top)
      }
      return {
        style: `${hx}: ${ox/((Ex.bottom-Ex.top)/Bx.offsetHeight)}px; max-width: ${fx/((Ex.right-Ex.left)/Bx.offsetWidth)}px`,
        class: "cm-completionInfo-" + (px ? cx ? "left-narrow" : "right-narrow" : Tx ? "left" : "right")
      }
    }
    const Ax = Kx.L.define();

    function bx(xx, Ex, Hx) {
      if (xx <= Hx) return {
        from: 0,
        to: xx
      };
      if (Ex < 0 && (Ex = 0), Ex <= xx >> 1) {
        let xx = Math.floor(Ex / Hx);
        return {
          from: xx * Hx,
          to: (xx + 1) * Hx
        }
      }
      let Kx = Math.floor((xx - Ex) / Hx);
      return {
        from: xx - (Kx + 1) * Hx,
        to: xx - Kx * Hx
      }
    }
    class Qx {
      constructor(xx, Ex, Hx) {
        this.view = xx, this.stateField = Ex, this.applyCompletion = Hx, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
          read: () => this.measureInfo(),
          write: xx => this.placeInfo(xx),
          key: this
        }, this.space = null, this.currentClass = "";
        let Kx = xx.state.field(Ex),
          {
            options: rx,
            selected: vx
          } = Kx.open,
          Bx = xx.state.facet(ax);
        this.optionContent = function(xx) {
          let Ex = xx.addToOptions.slice();
          return xx.icons && Ex.push({
            render(xx) {
              let Ex = document.createElement("div");
              return Ex.classList.add("cm-completionIcon"), xx.type && Ex.classList.add(...xx.type.split(/\s+/g).map((xx => "cm-completionIcon-" + xx))), Ex.setAttribute("aria-hidden", "true"), Ex
            },
            position: 20
          }), Ex.push({
            render(xx, Ex, Hx, Kx) {
              let rx = document.createElement("span");
              rx.className = "cm-completionLabel";
              let vx = xx.displayLabel || xx.label,
                Bx = 0;
              for (let ox = 0; ox < Kx.length;) {
                let xx = Kx[ox++],
                  Ex = Kx[ox++];
                xx > Bx && rx.appendChild(document.createTextNode(vx.slice(Bx, xx)));
                let Hx = rx.appendChild(document.createElement("span"));
                Hx.appendChild(document.createTextNode(vx.slice(xx, Ex))), Hx.className = "cm-completionMatchedText", Bx = Ex
              }
              return Bx < vx.length && rx.appendChild(document.createTextNode(vx.slice(Bx))), rx
            },
            position: 50
          }, {
            render(xx) {
              if (!xx.detail) return null;
              let Ex = document.createElement("span");
              return Ex.className = "cm-completionDetail", Ex.textContent = xx.detail, Ex
            },
            position: 80
          }), Ex.sort(((xx, Ex) => xx.position - Ex.position)).map((xx => xx.render))
        }(Bx), this.optionClass = Bx.optionClass, this.tooltipClass = Bx.tooltipClass, this.range = bx(rx.length, vx, Bx.maxRenderedOptions), this.dom = document.createElement("div"), this.dom.className = "cm-tooltip-autocomplete", this.updateTooltipClass(xx.state), this.dom.addEventListener("mousedown", (Hx => {
          let {
            options: Kx
          } = xx.state.field(Ex).open;
          for (let Ex, rx = Hx.target; rx && rx != this.dom; rx = rx.parentNode)
            if ("LI" == rx.nodeName && (Ex = /-(\d+)$/.exec(rx.id)) && +Ex[1] < Kx.length) return this.applyCompletion(xx, Kx[+Ex[1]]), void Hx.preventDefault();
          if (Hx.target == this.list) {
            let Ex = this.list.classList.contains("cm-completionListIncompleteTop") && Hx.clientY < this.list.firstChild.getBoundingClientRect().top ? this.range.from - 1 : this.list.classList.contains("cm-completionListIncompleteBottom") && Hx.clientY > this.list.lastChild.getBoundingClientRect().bottom ? this.range.to : null;
            null != Ex && (xx.dispatch({
              effects: Ax.of(Ex)
            }), Hx.preventDefault())
          }
        })), this.dom.addEventListener("focusout", (Ex => {
          let Hx = xx.state.field(this.stateField, !1);
          Hx && Hx.tooltip && xx.state.facet(ax).closeOnBlur && Ex.relatedTarget != xx.contentDOM && xx.dispatch({
            effects: dx.of(null)
          })
        })), this.showOptions(rx, Kx.id)
      }
      mount() {
        this.updateSel()
      }
      showOptions(xx, Ex) {
        this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(xx, Ex, this.range)), this.list.addEventListener("scroll", (() => {
          this.info && this.view.requestMeasure(this.placeInfoReq)
        }))
      }
      update(xx) {
        var Ex;
        let Hx = xx.state.field(this.stateField),
          Kx = xx.startState.field(this.stateField);
        if (this.updateTooltipClass(xx.state), Hx != Kx) {
          let {
            options: rx,
            selected: vx,
            disabled: Bx
          } = Hx.open;
          Kx.open && Kx.open.options == rx || (this.range = bx(rx.length, vx, xx.state.facet(ax).maxRenderedOptions), this.showOptions(rx, Hx.id)), this.updateSel(), Bx != (null === (Ex = Kx.open) || void 0 === Ex ? void 0 : Ex.disabled) && this.dom.classList.toggle("cm-tooltip-autocomplete-disabled", !!Bx)
        }
      }
      updateTooltipClass(xx) {
        let Ex = this.tooltipClass(xx);
        if (Ex != this.currentClass) {
          for (let xx of this.currentClass.split(" ")) xx && this.dom.classList.remove(xx);
          for (let xx of Ex.split(" ")) xx && this.dom.classList.add(xx);
          this.currentClass = Ex
        }
      }
      positioned(xx) {
        this.space = xx, this.info && this.view.requestMeasure(this.placeInfoReq)
      }
      updateSel() {
        let xx = this.view.state.field(this.stateField),
          Ex = xx.open;
        (Ex.selected > -1 && Ex.selected < this.range.from || Ex.selected >= this.range.to) && (this.range = bx(Ex.options.length, Ex.selected, this.view.state.facet(ax).maxRenderedOptions), this.showOptions(Ex.options, xx.id));
        let Hx = this.updateSelectedOption(Ex.selected);
        if (Hx) {
          this.destroyInfo();
          let {
            completion: Kx
          } = Ex.options[Ex.selected], {
            info: vx
          } = Kx;
          if (!vx) return;
          let Bx = "string" === typeof vx ? document.createTextNode(vx) : vx(Kx);
          if (!Bx) return;
          "then" in Bx ? Bx.then((Ex => {
            Ex && this.view.state.field(this.stateField, !1) == xx && this.addInfoPane(Ex, Kx)
          })).catch((xx => (0, rx.O)(this.view.state, xx, "completion info"))) : (this.addInfoPane(Bx, Kx), Hx.setAttribute("aria-describedby", this.info.id))
        }
      }
      addInfoPane(xx, Ex) {
        this.destroyInfo();
        let Hx = this.info = document.createElement("div");
        if (Hx.className = "cm-tooltip cm-completionInfo", Hx.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != xx.nodeType) Hx.appendChild(xx), this.infoDestroy = null;
        else {
          let {
            dom: Ex,
            destroy: Kx
          } = xx;
          Hx.appendChild(Ex), this.infoDestroy = Kx || null
        }
        this.dom.appendChild(Hx), this.view.requestMeasure(this.placeInfoReq)
      }
      updateSelectedOption(xx) {
        let Ex = null;
        for (let Hx = this.list.firstChild, Kx = this.range.from; Hx; Hx = Hx.nextSibling, Kx++) "LI" == Hx.nodeName && Hx.id ? Kx == xx ? Hx.hasAttribute("aria-selected") || (Hx.setAttribute("aria-selected", "true"), Ex = Hx) : Hx.hasAttribute("aria-selected") && (Hx.removeAttribute("aria-selected"), Hx.removeAttribute("aria-describedby")) : Kx--;
        return Ex && function(xx, Ex) {
          let Hx = xx.getBoundingClientRect(),
            Kx = Ex.getBoundingClientRect(),
            rx = Hx.height / xx.offsetHeight;
          Kx.top < Hx.top ? xx.scrollTop -= (Hx.top - Kx.top) / rx : Kx.bottom > Hx.bottom && (xx.scrollTop += (Kx.bottom - Hx.bottom) / rx)
        }(this.list, Ex), Ex
      }
      measureInfo() {
        let xx = this.dom.querySelector("[aria-selected]");
        if (!xx || !this.info) return null;
        let Ex = this.dom.getBoundingClientRect(),
          Hx = this.info.getBoundingClientRect(),
          Kx = xx.getBoundingClientRect(),
          rx = this.space;
        if (!rx) {
          let xx = this.dom.ownerDocument.documentElement;
          rx = {
            left: 0,
            top: 0,
            right: xx.clientWidth,
            bottom: xx.clientHeight
          }
        }
        return Kx.top > Math.min(rx.bottom, Ex.bottom) - 10 || Kx.bottom < Math.max(rx.top, Ex.top) + 10 ? null : this.view.state.facet(ax).positionInfo(this.view, Ex, Kx, Hx, rx, this.dom)
      }
      placeInfo(xx) {
        this.info && (xx ? (xx.style && (this.info.style.cssText = xx.style), this.info.className = "cm-tooltip cm-completionInfo " + (xx.class || "")) : this.info.style.cssText = "top: -1e6px")
      }
      createListBox(xx, Ex, Hx) {
        const Kx = document.createElement("ul");
        Kx.id = Ex, Kx.setAttribute("role", "listbox"), Kx.setAttribute("aria-expanded", "true"), Kx.setAttribute("aria-label", this.view.state.phrase("Completions")), Kx.addEventListener("mousedown", (xx => {
          xx.target == Kx && xx.preventDefault()
        }));
        let rx = null;
        for (let vx = Hx.from; vx < Hx.to; vx++) {
          let {
            completion: Bx,
            match: ox
          } = xx[vx], {
            section: fx
          } = Bx;
          if (fx) {
            let xx = "string" == typeof fx ? fx : fx.name;
            if (xx != rx && (vx > Hx.from || 0 == Hx.from))
              if (rx = xx, "string" != typeof fx && fx.header) Kx.appendChild(fx.header(fx));
              else {
                Kx.appendChild(document.createElement("completion-section")).textContent = xx
              }
          }
          const cx = Kx.appendChild(document.createElement("li"));
          cx.id = Ex + "-" + vx, cx.setAttribute("role", "option");
          let Tx = this.optionClass(Bx);
          Tx && (cx.className = Tx);
          for (let xx of this.optionContent) {
            let Ex = xx(Bx, this.view.state, this.view, ox);
            Ex && cx.appendChild(Ex)
          }
        }
        return Hx.from && Kx.classList.add("cm-completionListIncompleteTop"), Hx.to < xx.length && Kx.classList.add("cm-completionListIncompleteBottom"), Kx
      }
      destroyInfo() {
        this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
      }
      destroy() {
        this.destroyInfo()
      }
    }

    function nx(xx, Ex) {
      return Hx => new Qx(Hx, xx, Ex)
    }

    function wx(xx) {
      return 100 * (xx.boost || 0) + (xx.apply ? 10 : 0) + (xx.info ? 5 : 0) + (xx.type ? 1 : 0)
    }
    class Dx {
      constructor(xx, Ex, Hx, Kx, rx, vx) {
        this.options = xx, this.attrs = Ex, this.tooltip = Hx, this.timestamp = Kx, this.selected = rx, this.disabled = vx
      }
      setSelected(xx, Ex) {
        return xx == this.selected || xx >= this.options.length ? this : new Dx(this.options, gx(Ex, xx), this.tooltip, this.timestamp, xx, this.disabled)
      }
      static build(xx, Ex, Hx, Kx, rx, vx) {
        if (Kx && !vx && xx.some((xx => xx.isPending))) return Kx.setDisabled();
        let Bx = function(xx, Ex) {
          let Hx = [],
            Kx = null,
            rx = null,
            vx = xx => {
              Hx.push(xx);
              let {
                section: Ex
              } = xx.completion;
              if (Ex) {
                Kx || (Kx = []);
                let xx = "string" == typeof Ex ? Ex : Ex.name;
                Kx.some((Ex => Ex.name == xx)) || Kx.push("string" == typeof Ex ? {
                  name: xx
                } : Ex)
              }
            },
            Bx = Ex.facet(ax);
          for (let px of xx)
            if (px.hasResult()) {
              let xx = px.result.getMatch;
              if (!1 === px.result.filter)
                for (let Ex of px.result.options) vx(new Tx(Ex, px.source, xx ? xx(Ex) : [], 1e9 - Hx.length));
              else {
                let Hx, Kx = Ex.sliceDoc(px.from, px.to),
                  ox = Bx.filterStrict ? new ux(Kx) : new Gx(Kx);
                for (let Ex of px.result.options)
                  if (Hx = ox.match(Ex.label)) {
                    let Kx = Ex.displayLabel ? xx ? xx(Ex, Hx.matched) : [] : Hx.matched,
                      Bx = Hx.score + (Ex.boost || 0);
                    if (vx(new Tx(Ex, px.source, Kx, Bx)), "object" == typeof Ex.section && "dynamic" === Ex.section.rank) {
                      let {
                        name: xx
                      } = Ex.section;
                      rx || (rx = Object.create(null)), rx[xx] = Math.max(Bx, rx[xx] || -1e9)
                    }
                  }
              }
            } if (Kx) {
            let xx = Object.create(null),
              Ex = 0,
              vx = (xx, Ex) => ("dynamic" === xx.rank && "dynamic" === Ex.rank ? rx[Ex.name] - rx[xx.name] : 0) || ("number" == typeof xx.rank ? xx.rank : 1e9) - ("number" == typeof Ex.rank ? Ex.rank : 1e9) || (xx.name < Ex.name ? -1 : 1);
            for (let Hx of Kx.sort(vx)) Ex -= 1e5, xx[Hx.name] = Ex;
            for (let Kx of Hx) {
              let {
                section: Ex
              } = Kx.completion;
              Ex && (Kx.score += xx["string" == typeof Ex ? Ex : Ex.name])
            }
          }
          let ox = [],
            fx = null,
            cx = Bx.compareCompletions;
          for (let Tx of Hx.sort(((xx, Ex) => Ex.score - xx.score || cx(xx.completion, Ex.completion)))) {
            let xx = Tx.completion;
            !fx || fx.label != xx.label || fx.detail != xx.detail || null != fx.type && null != xx.type && fx.type != xx.type || fx.apply != xx.apply || fx.boost != xx.boost ? ox.push(Tx) : wx(Tx.completion) > wx(fx) && (ox[ox.length - 1] = Tx), fx = Tx.completion
          }
          return ox
        }(xx, Ex);
        if (!Bx.length) return Kx && xx.some((xx => xx.isPending)) ? Kx.setDisabled() : null;
        let ox = Ex.facet(ax).selectOnOpen ? 0 : -1;
        if (Kx && Kx.selected != ox && -1 != Kx.selected) {
          let xx = Kx.options[Kx.selected].completion;
          for (let Ex = 0; Ex < Bx.length; Ex++)
            if (Bx[Ex].completion == xx) {
              ox = Ex;
              break
            }
        }
        return new Dx(Bx, gx(Hx, ox), {
          pos: xx.reduce(((xx, Ex) => Ex.hasResult() ? Math.min(xx, Ex.from) : xx), 1e8),
          create: Jx,
          above: rx.aboveCursor
        }, Kx ? Kx.timestamp : Date.now(), ox, !1)
      }
      map(xx) {
        return new Dx(this.options, this.attrs, {
          ...this.tooltip,
          pos: xx.mapPos(this.tooltip.pos)
        }, this.timestamp, this.selected, this.disabled)
      }
      setDisabled() {
        return new Dx(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
      }
    }
    class Fx {
      constructor(xx, Ex, Hx) {
        this.active = xx, this.id = Ex, this.open = Hx
      }
      static start() {
        return new Fx(Vx, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
      }
      update(xx) {
        let {
          state: Ex
        } = xx, Hx = Ex.facet(ax), Kx = (Hx.override || Ex.languageDataAt("autocomplete", px(Ex)).map(Yx)).map((Ex => (this.active.find((xx => xx.source == Ex)) || new lx(Ex, this.active.some((xx => 0 != xx.state)) ? 1 : 0)).update(xx, Hx)));
        Kx.length == this.active.length && Kx.every(((xx, Ex) => xx == this.active[Ex])) && (Kx = this.active);
        let rx = this.open,
          vx = xx.effects.some((xx => xx.is(Ux)));
        rx && xx.docChanged && (rx = rx.map(xx.changes)), xx.selection || Kx.some((Ex => Ex.hasResult() && xx.changes.touchesRange(Ex.from, Ex.to))) || ! function(xx, Ex) {
          if (xx == Ex) return !0;
          for (let Hx = 0, Kx = 0;;) {
            for (; Hx < xx.length && !xx[Hx].hasResult();) Hx++;
            for (; Kx < Ex.length && !Ex[Kx].hasResult();) Kx++;
            let rx = Hx == xx.length,
              vx = Kx == Ex.length;
            if (rx || vx) return rx == vx;
            if (xx[Hx++].result != Ex[Kx++].result) return !1
          }
        }(Kx, this.active) || vx ? rx = Dx.build(Kx, Ex, this.id, rx, Hx, vx) : rx && rx.disabled && !Kx.some((xx => xx.isPending)) && (rx = null), !rx && Kx.every((xx => !xx.isPending)) && Kx.some((xx => xx.hasResult())) && (Kx = Kx.map((xx => xx.hasResult() ? new lx(xx.source, 0) : xx)));
        for (let Bx of xx.effects) Bx.is(Ax) && (rx = rx && rx.setSelected(Bx.value, this.id));
        return Kx == this.active && rx == this.open ? this : new Fx(Kx, this.id, rx)
      }
      get tooltip() {
        return this.open ? this.open.tooltip : null
      }
      get attrs() {
        return this.open ? this.open.attrs : this.active.length ? Xx : qx
      }
    }
    const Xx = {
        "aria-autocomplete": "list"
      },
      qx = {};

    function gx(xx, Ex) {
      let Hx = {
        "aria-autocomplete": "list",
        "aria-haspopup": "listbox",
        "aria-controls": xx
      };
      return Ex > -1 && (Hx["aria-activedescendant"] = xx + "-" + Ex), Hx
    }
    const Vx = [];

    function Ix(xx, Ex) {
      if (xx.isUserEvent("input.complete")) {
        let Hx = xx.annotation(Px);
        if (Hx && Ex.activateOnCompletion(Hx)) return 12
      }
      let Hx = xx.isUserEvent("input.type");
      return Hx && Ex.activateOnTyping ? 5 : Hx ? 1 : xx.isUserEvent("delete.backward") ? 2 : xx.selection ? 8 : xx.docChanged ? 16 : 0
    }
    class lx {
      constructor(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.source = xx, this.state = Ex, this.explicit = Hx
      }
      hasResult() {
        return !1
      }
      get isPending() {
        return 1 == this.state
      }
      update(xx, Ex) {
        let Hx = Ix(xx, Ex),
          Kx = this;
        (8 & Hx || 16 & Hx && this.touches(xx)) && (Kx = new lx(Kx.source, 0)), 4 & Hx && 0 == Kx.state && (Kx = new lx(this.source, 1)), Kx = Kx.updateFor(xx, Hx);
        for (let rx of xx.effects)
          if (rx.is(Sx)) Kx = new lx(Kx.source, 1, rx.value);
          else if (rx.is(dx)) Kx = new lx(Kx.source, 0);
        else if (rx.is(Ux))
          for (let xx of rx.value) xx.source == Kx.source && (Kx = xx);
        return Kx
      }
      updateFor(xx, Ex) {
        return this.map(xx.changes)
      }
      map(xx) {
        return this
      }
      touches(xx) {
        return xx.changes.touchesRange(px(xx.state))
      }
    }
    class yx extends lx {
      constructor(xx, Ex, Hx, Kx, rx, vx) {
        super(xx, 3, Ex), this.limit = Hx, this.result = Kx, this.from = rx, this.to = vx
      }
      hasResult() {
        return !0
      }
      updateFor(xx, Ex) {
        var Hx;
        if (!(3 & Ex)) return this.map(xx.changes);
        let Kx = this.result;
        Kx.map && !xx.changes.empty && (Kx = Kx.map(Kx, xx.changes));
        let rx = xx.changes.mapPos(this.from),
          vx = xx.changes.mapPos(this.to, 1),
          ox = px(xx.state);
        if (ox > vx || !Kx || 2 & Ex && (px(xx.startState) == this.from || ox < this.limit)) return new lx(this.source, 4 & Ex ? 1 : 0);
        let fx = xx.changes.mapPos(this.limit);
        return function(xx, Ex, Hx, Kx) {
          if (!xx) return !1;
          let rx = Ex.sliceDoc(Hx, Kx);
          return "function" == typeof xx ? xx(rx, Hx, Kx, Ex) : hx(xx, !0).test(rx)
        }(Kx.validFor, xx.state, rx, vx) ? new yx(this.source, this.explicit, fx, Kx, rx, vx) : Kx.update && (Kx = Kx.update(Kx, rx, vx, new Bx(xx.state, ox, !1))) ? new yx(this.source, this.explicit, fx, Kx, Kx.from, null !== (Hx = Kx.to) && void 0 !== Hx ? Hx : px(xx.state)) : new lx(this.source, 1, this.explicit)
      }
      map(xx) {
        if (xx.empty) return this;
        return (this.result.map ? this.result.map(this.result, xx) : this.result) ? new yx(this.source, this.explicit, xx.mapPos(this.limit), this.result, xx.mapPos(this.from), xx.mapPos(this.to, 1)) : new lx(this.source, 0)
      }
      touches(xx) {
        return xx.changes.touchesRange(this.from, this.to)
      }
    }
    const Ux = Kx.L.define({
        map: (xx, Ex) => xx.map((xx => xx.map(Ex)))
      }),
      kx = Kx.P.define({
        create: () => Fx.start(),
        update: (xx, Ex) => xx.update(Ex),
        provide: xx => [rx.bb.from(xx, (xx => xx.tooltip)), rx.h.contentAttributes.from(xx, (xx => xx.attrs))]
      });

    function Mx(xx, Ex) {
      const Hx = Ex.completion.apply || Ex.completion.label;
      let Kx = xx.state.field(kx).active.find((xx => xx.source == Ex.source));
      return Kx instanceof yx && ("string" == typeof Hx ? xx.dispatch({
        ...Zx(xx.state, Hx, Kx.from, Kx.to),
        annotations: Px.of(Ex.completion)
      }) : Hx(xx, Ex.completion, Kx.from, Kx.to), !0)
    }
    const Jx = nx(kx, Mx);

    function ex(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
      return Hx => {
        let Kx = Hx.state.field(kx, !1);
        if (!Kx || !Kx.open || Kx.open.disabled || Date.now() - Kx.open.timestamp < Hx.state.facet(ax).interactionDelay) return !1;
        let vx, Bx = 1;
        "page" == Ex && (vx = (0, rx.z)(Hx, Kx.open.tooltip)) && (Bx = Math.max(2, Math.floor(vx.dom.offsetHeight / vx.dom.querySelector("li").offsetHeight) - 1));
        let {
          length: ox
        } = Kx.open.options, fx = Kx.open.selected > -1 ? Kx.open.selected + Bx * (xx ? 1 : -1) : xx ? 0 : ox - 1;
        return fx < 0 ? fx = "page" == Ex ? 0 : ox - 1 : fx >= ox && (fx = "page" == Ex ? ox - 1 : 0), Hx.dispatch({
          effects: Ax.of(fx)
        }), !0
      }
    }
    const mx = xx => !!xx.state.field(kx, !1) && (xx.dispatch({
      effects: Sx.of(!0)
    }), !0);
    class Lx {
      constructor(xx, Ex) {
        this.active = xx, this.context = Ex, this.time = Date.now(), this.updates = [], this.done = void 0
      }
    }
    const Ox = rx.m.fromClass(class {
        constructor(xx) {
          this.view = xx, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
          for (let Ex of xx.state.field(kx).active) Ex.isPending && this.startQuery(Ex)
        }
        update(xx) {
          let Ex = xx.state.field(kx),
            Hx = xx.state.facet(ax);
          if (!xx.selectionSet && !xx.docChanged && xx.startState.field(kx) == Ex) return;
          let Kx = xx.transactions.some((xx => {
            let Ex = Ix(xx, Hx);
            return 8 & Ex || (xx.selection || xx.docChanged) && !(3 & Ex)
          }));
          for (let ox = 0; ox < this.running.length; ox++) {
            let Ex = this.running[ox];
            if (Kx || Ex.context.abortOnDocChange && xx.docChanged || Ex.updates.length + xx.transactions.length > 50 && Date.now() - Ex.time > 1e3) {
              for (let xx of Ex.context.abortListeners) try {
                xx()
              } catch (Bx) {
                (0, rx.O)(this.view.state, Bx)
              }
              Ex.context.abortListeners = null, this.running.splice(ox--, 1)
            } else Ex.updates.push(...xx.transactions)
          }
          this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), xx.transactions.some((xx => xx.effects.some((xx => xx.is(Sx))))) && (this.pendingStart = !0);
          let vx = this.pendingStart ? 50 : Hx.activateOnTypingDelay;
          if (this.debounceUpdate = Ex.active.some((xx => xx.isPending && !this.running.some((Ex => Ex.active.source == xx.source)))) ? setTimeout((() => this.startUpdate()), vx) : -1, 0 != this.composing)
            for (let rx of xx.transactions) rx.isUserEvent("input.type") ? this.composing = 2 : 2 == this.composing && rx.selection && (this.composing = 3)
        }
        startUpdate() {
          this.debounceUpdate = -1, this.pendingStart = !1;
          let {
            state: xx
          } = this.view, Ex = xx.field(kx);
          for (let Hx of Ex.active) Hx.isPending && !this.running.some((xx => xx.active.source == Hx.source)) && this.startQuery(Hx);
          this.running.length && Ex.open && Ex.open.disabled && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(ax).updateSyncTime))
        }
        startQuery(xx) {
          let {
            state: Ex
          } = this.view, Hx = px(Ex), Kx = new Bx(Ex, Hx, xx.explicit, this.view), vx = new Lx(xx, Kx);
          this.running.push(vx), Promise.resolve(xx.source(Kx)).then((xx => {
            vx.context.aborted || (vx.done = xx || null, this.scheduleAccept())
          }), (xx => {
            this.view.dispatch({
              effects: dx.of(null)
            }), (0, rx.O)(this.view.state, xx)
          }))
        }
        scheduleAccept() {
          this.running.every((xx => void 0 !== xx.done)) ? this.accept() : this.debounceAccept < 0 && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(ax).updateSyncTime))
        }
        accept() {
          var xx;
          this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
          let Ex = [],
            Hx = this.view.state.facet(ax),
            Kx = this.view.state.field(kx);
          for (let rx = 0; rx < this.running.length; rx++) {
            let vx = this.running[rx];
            if (void 0 === vx.done) continue;
            if (this.running.splice(rx--, 1), vx.done) {
              let Kx = px(vx.updates.length ? vx.updates[0].startState : this.view.state),
                rx = Math.min(Kx, vx.done.from + (vx.active.explicit ? 0 : 1)),
                Bx = new yx(vx.active.source, vx.active.explicit, rx, vx.done, vx.done.from, null !== (xx = vx.done.to) && void 0 !== xx ? xx : Kx);
              for (let xx of vx.updates) Bx = Bx.update(xx, Hx);
              if (Bx.hasResult()) {
                Ex.push(Bx);
                continue
              }
            }
            let Bx = Kx.active.find((xx => xx.source == vx.active.source));
            if (Bx && Bx.isPending)
              if (null == vx.done) {
                let xx = new lx(vx.active.source, 0);
                for (let Ex of vx.updates) xx = xx.update(Ex, Hx);
                xx.isPending || Ex.push(xx)
              } else this.startQuery(Bx)
          }(Ex.length || Kx.open && Kx.open.disabled) && this.view.dispatch({
            effects: Ux.of(Ex)
          })
        }
      }, {
        eventHandlers: {
          blur(xx) {
            let Ex = this.view.state.field(kx, !1);
            if (Ex && Ex.tooltip && this.view.state.facet(ax).closeOnBlur) {
              let Hx = Ex.open && (0, rx.z)(this.view, Ex.open.tooltip);
              Hx && Hx.dom.contains(xx.relatedTarget) || setTimeout((() => this.view.dispatch({
                effects: dx.of(null)
              })), 10)
            }
          },
          compositionstart() {
            this.composing = 1
          },
          compositionend() {
            3 == this.composing && setTimeout((() => this.view.dispatch({
              effects: Sx.of(!1)
            })), 20), this.composing = 0
          }
        }
      }),
      Wx = "object" == typeof navigator && /Win/.test(navigator.platform),
      ix = Kx.w.highest(rx.h.domEventHandlers({
        keydown(xx, Ex) {
          let Hx = Ex.state.field(kx, !1);
          if (!Hx || !Hx.open || Hx.open.disabled || Hx.open.selected < 0 || xx.key.length > 1 || xx.ctrlKey && (!Wx || !xx.altKey) || xx.metaKey) return !1;
          let Kx = Hx.open.options[Hx.open.selected],
            rx = Hx.active.find((xx => xx.source == Kx.source)),
            vx = Kx.completion.commitCharacters || rx.result.commitCharacters;
          return vx && vx.indexOf(xx.key) > -1 && Mx(Ex, Kx), !1
        }
      })),
      zx = rx.h.baseTheme({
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
    class Nx {
      constructor(xx, Ex, Hx, Kx) {
        this.field = xx, this.line = Ex, this.from = Hx, this.to = Kx
      }
    }
    class Cx {
      constructor(xx, Ex, Hx) {
        this.field = xx, this.from = Ex, this.to = Hx
      }
      map(xx) {
        let Ex = xx.mapPos(this.from, -1, Kx.v.TrackDel),
          Hx = xx.mapPos(this.to, 1, Kx.v.TrackDel);
        return null == Ex || null == Hx ? null : new Cx(this.field, Ex, Hx)
      }
    }
    class sx {
      constructor(xx, Ex) {
        this.lines = xx, this.fieldPositions = Ex
      }
      instantiate(xx, Ex) {
        let Hx = [],
          Kx = [Ex],
          rx = xx.doc.lineAt(Ex),
          Bx = /^\s*/.exec(rx.text)[0];
        for (let fx of this.lines) {
          if (Hx.length) {
            let Hx = Bx,
              rx = /^\t*/.exec(fx)[0].length;
            for (let Ex = 0; Ex < rx; Ex++) Hx += xx.facet(vx.bb);
            Kx.push(Ex + Hx.length - rx), fx = Hx + fx.slice(rx)
          }
          Hx.push(fx), Ex += fx.length + 1
        }
        let ox = this.fieldPositions.map((xx => new Cx(xx.field, Kx[xx.line] + xx.from, Kx[xx.line] + xx.to)));
        return {
          text: Hx,
          Ph: ox
        }
      }
      static parse(xx) {
        let Ex, Hx = [],
          Kx = [],
          rx = [];
        for (let vx of xx.split(/\r\n?|\n/)) {
          for (; Ex = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(vx);) {
            let xx = Ex[1] ? +Ex[1] : null,
              Bx = Ex[2] || Ex[3] || "",
              ox = -1,
              fx = Bx.replace(/\\[{}]/g, (xx => xx[1]));
            for (let Ex = 0; Ex < Hx.length; Ex++)(null != xx ? Hx[Ex].seq == xx : fx && Hx[Ex].name == fx) && (ox = Ex);
            if (ox < 0) {
              let Ex = 0;
              for (; Ex < Hx.length && (null == xx || null != Hx[Ex].seq && Hx[Ex].seq < xx);) Ex++;
              Hx.splice(Ex, 0, {
                seq: xx,
                name: fx
              }), ox = Ex;
              for (let xx of rx) xx.field >= ox && xx.field++
            }
            for (let Hx of rx)
              if (Hx.line == Kx.length && Hx.from > Ex.index) {
                let xx = Ex[2] ? 3 + (Ex[1] || "").length : 2;
                Hx.from -= xx, Hx.to -= xx
              } rx.push(new Nx(ox, Kx.length, Ex.index, Ex.index + fx.length)), vx = vx.slice(0, Ex.index) + Bx + vx.slice(Ex.index + Ex[0].length)
          }
          vx = vx.replace(/\\([{}])/g, ((xx, Ex, Hx) => {
            for (let vx of rx) vx.line == Kx.length && vx.from > Hx && (vx.from--, vx.to--);
            return Ex
          })), Kx.push(vx)
        }
        return new sx(Kx, rx)
      }
    }
    let xE = rx.c.widget({
        widget: new class extends rx.n {
          toDOM() {
            let xx = document.createElement("span");
            return xx.className = "cm-snippetFieldPosition", xx
          }
          ignoreEvent() {
            return !1
          }
        }
      }),
      EE = rx.c.mark({
        class: "cm-snippetField"
      });
    class HE {
      constructor(xx, Ex) {
        this.Ph = xx, this.active = Ex, this.deco = rx.c.set(xx.map((xx => (xx.from == xx.to ? xE : EE).range(xx.from, xx.to))), !0)
      }
      map(xx) {
        let Ex = [];
        for (let Hx of this.Ph) {
          let Kx = Hx.map(xx);
          if (!Kx) return null;
          Ex.push(Kx)
        }
        return new HE(Ex, this.active)
      }
      selectionInsideField(xx) {
        return xx.Ph.every((xx => this.Ph.some((Ex => Ex.field == this.active && Ex.from <= xx.from && Ex.to >= xx.to))))
      }
    }
    const KE = Kx.L.define({
        map: (xx, Ex) => xx && xx.map(Ex)
      }),
      rE = Kx.L.define(),
      vE = Kx.P.define({
        create: () => null,
        update(xx, Ex) {
          for (let Hx of Ex.effects) {
            if (Hx.is(KE)) return Hx.value;
            if (Hx.is(rE) && xx) return new HE(xx.Ph, Hx.value)
          }
          return xx && Ex.docChanged && (xx = xx.map(Ex.changes)), xx && Ex.selection && !xx.selectionInsideField(Ex.selection) && (xx = null), xx
        },
        provide: xx => rx.h.mK.from(xx, (xx => xx ? xx.deco : rx.c.none))
      });

    function BE(xx, Ex) {
      return Kx.o.create(xx.filter((xx => xx.field == Ex)).map((xx => Kx.o.range(xx.from, xx.to))))
    }

    function oE(xx) {
      let Ex = sx.parse(xx);
      return (xx, Hx, rx, vx) => {
        let {
          text: Bx,
          Ph: ox
        } = Ex.instantiate(xx.state, rx), {
          main: fx
        } = xx.state.selection, cx = {
          changes: {
            from: rx,
            to: vx == fx.from ? fx.to : vx,
            insert: Kx.R.of(Bx)
          },
          scrollIntoView: !0,
          annotations: Hx ? [Px.of(Hx), Kx.V.userEvent.of("input.complete")] : void 0
        };
        if (ox.length && (cx.selection = BE(ox, 0)), ox.some((xx => xx.field > 0))) {
          let Ex = new HE(ox, 0),
            Hx = cx.effects = [KE.of(Ex)];
          void 0 === xx.state.field(vE, !1) && Hx.push(Kx.L.appendConfig.of([vE, pE, PE, zx]))
        }
        xx.dispatch(xx.state.update(cx))
      }
    }

    function fE(xx) {
      return Ex => {
        let {
          state: Hx,
          dispatch: Kx
        } = Ex, rx = Hx.field(vE, !1);
        if (!rx || xx < 0 && 0 == rx.active) return !1;
        let vx = rx.active + xx,
          Bx = xx > 0 && !rx.Ph.some((Ex => Ex.field == vx + xx));
        return Kx(Hx.update({
          selection: BE(rx.Ph, vx),
          effects: KE.of(Bx ? null : new HE(rx.Ph, vx)),
          scrollIntoView: !0
        })), !0
      }
    }
    const cE = [{
        key: "Tab",
        run: fE(1),
        shift: fE(-1)
      }, {
        key: "Escape",
        run: xx => {
          let {
            state: Ex,
            dispatch: Hx
          } = xx;
          return !!Ex.field(vE, !1) && (Hx(Ex.update({
            effects: KE.of(null)
          })), !0)
        }
      }],
      TE = Kx.s.define({
        combine: xx => xx.length ? xx[0] : cE
      }),
      pE = Kx.w.highest(rx.K.compute([TE], (xx => xx.facet(TE))));

    function hE(xx, Ex) {
      return {
        ...Ex,
        apply: oE(xx)
      }
    }
    const PE = rx.h.domEventHandlers({
      mousedown(xx, Ex) {
        let Hx, Kx = Ex.state.field(vE, !1);
        if (!Kx || null == (Hx = Ex.posAtCoords({
            x: xx.clientX,
            y: xx.clientY
          }))) return !1;
        let rx = Kx.Ph.find((xx => xx.from <= Hx && xx.to >= Hx));
        return !(!rx || rx.field == Kx.active) && (Ex.dispatch({
          selection: BE(Kx.Ph, rx.field),
          effects: KE.of(Kx.Ph.some((xx => xx.field > rx.field)) ? new HE(Kx.Ph, rx.field) : null),
          scrollIntoView: !0
        }), !0)
      }
    });
    const ZE = {
        brackets: ["(", "[", "{", "'", '"'],
        before: ")]}:;>",
        stringPrefixes: []
      },
      jE = Kx.L.define({
        map(xx, Ex) {
          let Hx = Ex.mapPos(xx, -1, Kx.v.TrackAfter);
          return null == Hx ? void 0 : Hx
        }
      }),
      YE = new class extends Kx.H {};
    YE.startSide = 1, YE.endSide = -1;
    const SE = Kx.P.define({
      create: () => Kx.D.empty,
      update(xx, Ex) {
        if (xx = xx.map(Ex.changes), Ex.selection) {
          let Hx = Ex.state.doc.lineAt(Ex.selection.main.head);
          xx = xx.update({
            filter: xx => xx >= Hx.from && xx <= Hx.to
          })
        }
        for (let Hx of Ex.effects) Hx.is(jE) && (xx = xx.update({
          add: [YE.range(Hx.value, Hx.value + 1)]
        }));
        return xx
      }
    });

    function dE() {
      return [tE, SE]
    }
    const GE = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";

    function uE(xx) {
      for (let Ex = 0; Ex < 16; Ex += 2)
        if (GE.charCodeAt(Ex) == xx) return GE.charAt(Ex + 1);
      return (0, Kx.nb)(xx < 128 ? xx : xx + 1)
    }

    function aE(xx, Ex) {
      return xx.languageDataAt("closeBrackets", Ex)[0] || ZE
    }
    const RE = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      tE = rx.h.inputHandler.of(((xx, Ex, Hx, rx) => {
        if ((RE ? xx.composing : xx.compositionStarted) || xx.state.readOnly) return !1;
        let vx = xx.state.selection.main;
        if (rx.length > 2 || 2 == rx.length && 1 == (0, Kx.ab)((0, Kx.Y)(rx, 0)) || Ex != vx.from || Hx != vx.to) return !1;
        let Bx = function(xx, Ex) {
          let Hx = aE(xx, xx.selection.main.head),
            rx = Hx.brackets || ZE.brackets;
          for (let vx of rx) {
            let Bx = uE((0, Kx.Y)(vx, 0));
            if (Ex == vx) return Bx == vx ? DE(xx, vx, rx.indexOf(vx + vx + vx) > -1, Hx) : nE(xx, vx, Bx, Hx.before || ZE.before);
            if (Ex == Bx && bE(xx, xx.selection.main.from)) return wE(xx, vx, Bx)
          }
          return null
        }(xx.state, rx);
        return !!Bx && (xx.dispatch(Bx), !0)
      })),
      AE = [{
        key: "Backspace",
        run: xx => {
          let {
            state: Ex,
            dispatch: Hx
          } = xx;
          if (Ex.readOnly) return !1;
          let rx = aE(Ex, Ex.selection.main.head).brackets || ZE.brackets,
            vx = null,
            Bx = Ex.changeByRange((xx => {
              if (xx.empty) {
                let Hx = function(xx, Ex) {
                  let Hx = xx.sliceString(Ex - 2, Ex);
                  return (0, Kx.ab)((0, Kx.Y)(Hx, 0)) == Hx.length ? Hx : Hx.slice(1)
                }(Ex.doc, xx.head);
                for (let vx of rx)
                  if (vx == Hx && QE(Ex.doc, xx.head) == uE((0, Kx.Y)(vx, 0))) return {
                    changes: {
                      from: xx.head - vx.length,
                      to: xx.head + vx.length
                    },
                    range: Kx.o.cursor(xx.head - vx.length)
                  }
              }
              return {
                range: vx = xx
              }
            }));
          return vx || Hx(Ex.update(Bx, {
            scrollIntoView: !0,
            userEvent: "delete.backward"
          })), !vx
        }
      }];

    function bE(xx, Ex) {
      let Hx = !1;
      return xx.field(SE).between(0, xx.doc.length, (xx => {
        xx == Ex && (Hx = !0)
      })), Hx
    }

    function QE(xx, Ex) {
      let Hx = xx.sliceString(Ex, Ex + 2);
      return Hx.slice(0, (0, Kx.ab)((0, Kx.Y)(Hx, 0)))
    }

    function nE(xx, Ex, Hx, rx) {
      let vx = null,
        Bx = xx.changeByRange((Bx => {
          if (!Bx.empty) return {
            changes: [{
              insert: Ex,
              from: Bx.from
            }, {
              insert: Hx,
              from: Bx.to
            }],
            effects: jE.of(Bx.to + Ex.length),
            range: Kx.o.range(Bx.anchor + Ex.length, Bx.head + Ex.length)
          };
          let ox = QE(xx.doc, Bx.head);
          return !ox || /\s/.test(ox) || rx.indexOf(ox) > -1 ? {
            changes: {
              insert: Ex + Hx,
              from: Bx.head
            },
            effects: jE.of(Bx.head + Ex.length),
            range: Kx.o.cursor(Bx.head + Ex.length)
          } : {
            range: vx = Bx
          }
        }));
      return vx ? null : xx.update(Bx, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function wE(xx, Ex, Hx) {
      let rx = null,
        vx = xx.changeByRange((Ex => Ex.empty && QE(xx.doc, Ex.head) == Hx ? {
          changes: {
            from: Ex.head,
            to: Ex.head + Hx.length,
            insert: Hx
          },
          range: Kx.o.cursor(Ex.head + Hx.length)
        } : rx = {
          range: Ex
        }));
      return rx ? null : xx.update(vx, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function DE(xx, Ex, Hx, rx) {
      let Bx = rx.stringPrefixes || ZE.stringPrefixes,
        ox = null,
        fx = xx.changeByRange((rx => {
          if (!rx.empty) return {
            changes: [{
              insert: Ex,
              from: rx.from
            }, {
              insert: Ex,
              from: rx.to
            }],
            effects: jE.of(rx.to + Ex.length),
            range: Kx.o.range(rx.anchor + Ex.length, rx.head + Ex.length)
          };
          let fx, cx = rx.head,
            Tx = QE(xx.doc, cx);
          if (Tx == Ex) {
            if (FE(xx, cx)) return {
              changes: {
                insert: Ex + Ex,
                from: cx
              },
              effects: jE.of(cx + Ex.length),
              range: Kx.o.cursor(cx + Ex.length)
            };
            if (bE(xx, cx)) {
              let rx = Hx && xx.sliceDoc(cx, cx + 3 * Ex.length) == Ex + Ex + Ex ? Ex + Ex + Ex : Ex;
              return {
                changes: {
                  from: cx,
                  to: cx + rx.length,
                  insert: rx
                },
                range: Kx.o.cursor(cx + rx.length)
              }
            }
          } else {
            if (Hx && xx.sliceDoc(cx - 2 * Ex.length, cx) == Ex + Ex && (fx = XE(xx, cx - 2 * Ex.length, Bx)) > -1 && FE(xx, fx)) return {
              changes: {
                insert: Ex + Ex + Ex + Ex,
                from: cx
              },
              effects: jE.of(cx + Ex.length),
              range: Kx.o.cursor(cx + Ex.length)
            };
            if (xx.charCategorizer(cx)(Tx) != Kx.k.Word && XE(xx, cx, Bx) > -1 && ! function(xx, Ex, Hx, Kx) {
                let rx = (0, vx.sb)(xx).resolveInner(Ex, -1),
                  Bx = Kx.reduce(((xx, Ex) => Math.max(xx, Ex.length)), 0);
                for (let vx = 0; vx < 5; vx++) {
                  let vx = xx.sliceDoc(rx.from, Math.min(rx.to, rx.from + Hx.length + Bx)),
                    ox = vx.indexOf(Hx);
                  if (!ox || ox > -1 && Kx.indexOf(vx.slice(0, ox)) > -1) {
                    let Ex = rx.firstChild;
                    for (; Ex && Ex.from == rx.from && Ex.to - Ex.from > Hx.length + ox;) {
                      if (xx.sliceDoc(Ex.to - Hx.length, Ex.to) == Hx) return !1;
                      Ex = Ex.firstChild
                    }
                    return !0
                  }
                  let fx = rx.to == Ex && rx.parent;
                  if (!fx) break;
                  rx = fx
                }
                return !1
              }(xx, cx, Ex, Bx)) return {
              changes: {
                insert: Ex + Ex,
                from: cx
              },
              effects: jE.of(cx + Ex.length),
              range: Kx.o.cursor(cx + Ex.length)
            }
          }
          return {
            range: ox = rx
          }
        }));
      return ox ? null : xx.update(fx, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function FE(xx, Ex) {
      let Hx = (0, vx.sb)(xx).resolveInner(Ex + 1);
      return Hx.parent && Hx.from == Ex
    }

    function XE(xx, Ex, Hx) {
      let rx = xx.charCategorizer(Ex);
      if (rx(xx.sliceDoc(Ex - 1, Ex)) != Kx.k.Word) return Ex;
      for (let vx of Hx) {
        let Hx = Ex - vx.length;
        if (xx.sliceDoc(Hx, Ex) == vx && rx(xx.sliceDoc(Hx - 1, Hx)) != Kx.k.Word) return Hx
      }
      return -1
    }

    function qE() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [ix, kx, ax.of(xx), Ox, VE, zx]
    }
    const gE = [{
        key: "Ctrl-Space",
        run: mx
      }, {
        mac: "Alt-`",
        run: mx
      }, {
        mac: "Alt-i",
        run: mx
      }, {
        key: "Escape",
        run: xx => {
          let Ex = xx.state.field(kx, !1);
          return !(!Ex || !Ex.active.some((xx => 0 != xx.state))) && (xx.dispatch({
            effects: dx.of(null)
          }), !0)
        }
      }, {
        key: "ArrowDown",
        run: ex(!0)
      }, {
        key: "ArrowUp",
        run: ex(!1)
      }, {
        key: "PageDown",
        run: ex(!0, "page")
      }, {
        key: "PageUp",
        run: ex(!1, "page")
      }, {
        key: "Enter",
        run: xx => {
          let Ex = xx.state.field(kx, !1);
          return !(xx.state.readOnly || !Ex || !Ex.open || Ex.open.selected < 0 || Ex.open.disabled || Date.now() - Ex.open.timestamp < xx.state.facet(ax).interactionDelay) && Mx(xx, Ex.open.options[Ex.open.selected])
        }
      }],
      VE = Kx.w.highest(rx.K.computeN([ax], (xx => xx.facet(ax).defaultKeymap ? [gE] : [])))
  },
  53573: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => cx,
      d: () => hx,
      f: () => Tx,
      j: () => px
    });
    var Kx = Hx(53421);
    class rx {
      constructor(xx, Ex, Hx, Kx) {
        this.origin = xx, this.changes = Ex, this.effects = Hx, this.clientID = Kx
      }
    }
    class vx {
      constructor(xx, Ex) {
        this.version = xx, this.unconfirmed = Ex
      }
    }
    const Bx = Kx.s.define({
        combine(xx) {
          let Ex = (0, Kx.bb)(xx, {
            startVersion: 0,
            clientID: null,
            sharedEffects: () => []
          }, {
            generatedID: xx => xx
          });
          return null == Ex.clientID && (Ex.clientID = xx.length && xx[0].generatedID || ""), Ex
        }
      }),
      ox = Kx.d.define(),
      fx = Kx.P.define({
        create: xx => new vx(xx.facet(Bx).startVersion, []),
        update(xx, Ex) {
          let Hx = Ex.annotation(ox);
          if (Hx) return Hx;
          let {
            sharedEffects: Kx,
            clientID: fx
          } = Ex.startState.facet(Bx), cx = Kx(Ex);
          return cx.length || !Ex.changes.empty ? new vx(xx.version, xx.unconfirmed.concat(new rx(Ex, Ex.changes, cx, fx))) : xx
        }
      });

    function cx() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [fx, Bx.of(Object.assign({
        generatedID: Math.floor(1e9 * Math.random()).toString(36)
      }, xx))]
    }

    function Tx(xx, Ex) {
      let {
        version: Hx,
        unconfirmed: cx
      } = xx.field(fx), {
        clientID: Tx
      } = xx.facet(Bx);
      Hx += Ex.length;
      let px = [],
        hx = null,
        Px = 0;
      for (let rx of Ex) {
        let xx = Px < cx.length ? cx[Px] : null;
        xx && xx.clientID == rx.clientID ? (hx && (hx = hx.map(xx.changes, !0)), px = Kx.L.mapEffects(px, rx.changes), Px++) : (px = Kx.L.mapEffects(px, rx.changes), rx.effects && (px = px.concat(rx.effects)), hx = hx ? hx.compose(rx.changes) : rx.changes)
      }
      if (Px && (cx = cx.slice(Px)), cx.length && (hx && (cx = cx.map((xx => {
          let Ex = xx.changes.map(hx);
          return hx = hx.map(xx.changes, !0), new rx(xx.origin, Ex, Kx.L.mapEffects(xx.effects, hx), Tx)
        }))), px.length)) {
        let xx = cx.reduce(((xx, Ex) => xx.compose(Ex.changes)), Kx.ChangeSet.empty(cx[0].changes.length));
        px = Kx.L.mapEffects(px, xx)
      }
      return hx ? xx.update({
        changes: hx,
        effects: px,
        annotations: [Kx.V.addToHistory.of(!1), Kx.V.remote.of(!0), ox.of(new vx(Hx, cx))],
        filter: !1
      }) : xx.update({
        annotations: [ox.of(new vx(Hx, cx))]
      })
    }

    function px(xx) {
      return xx.field(fx).unconfirmed
    }

    function hx(xx) {
      return xx.field(fx).version
    }
  },
  53462: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => jE
    });
    var Kx = Hx(53449);
    class rx {
      constructor(xx, Ex, Hx, Kx, rx, vx, Bx, ox, fx) {
        let cx = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          Tx = arguments.length > 10 ? arguments[10] : void 0;
        this.p = xx, this.stack = Ex, this.state = Hx, this.reducePos = Kx, this.pos = rx, this.score = vx, this.buffer = Bx, this.bufferBase = ox, this.curContext = fx, this.lookAhead = cx, this.parent = Tx
      }
      toString() {
        return `[${this.stack.filter(((xx,Ex)=>Ex%3==0)).concat(this.state)}]@${this.pos}${this.score?"!"+this.score:""}`
      }
      static start(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Kx = xx.parser.context;
        return new rx(xx, [], Ex, Hx, Hx, 0, [], 0, Kx ? new vx(Kx, Kx.start) : null, 0, null)
      }
      get context() {
        return this.curContext ? this.curContext.context : null
      }
      pushState(xx, Ex) {
        this.stack.push(this.state, Ex, this.bufferBase + this.buffer.length), this.state = xx
      }
      reduce(xx) {
        var Ex;
        let Hx = xx >> 19,
          Kx = 65535 & xx,
          {
            parser: rx
          } = this.p,
          vx = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos),
          Bx = rx.dynamicPrecedence(Kx);
        if (Bx && (this.score += Bx), 0 == Hx) return this.pushState(rx.getGoto(this.state, Kx, !0), this.reducePos), Kx < rx.minRepeatTerm && this.storeNode(Kx, this.reducePos, this.reducePos, vx ? 8 : 4, !0), void this.reduceContext(Kx, this.reducePos);
        let ox = this.stack.length - 3 * (Hx - 1) - (262144 & xx ? 6 : 0),
          fx = ox ? this.stack[ox - 2] : this.p.Ph[0].from,
          cx = this.reducePos - fx;
        cx >= 2e3 && !(null === (Ex = this.p.parser.nodeSet.types[Kx]) || void 0 === Ex ? void 0 : Ex.isAnonymous) && (fx == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = cx) : this.p.lastBigReductionSize < cx && (this.p.bigReductionCount = 1, this.p.lastBigReductionStart = fx, this.p.lastBigReductionSize = cx));
        let Tx = ox ? this.stack[ox - 1] : 0,
          px = this.bufferBase + this.buffer.length - Tx;
        if (Kx < rx.minRepeatTerm || 131072 & xx) {
          let xx = rx.stateFlag(this.state, 1) ? this.pos : this.reducePos;
          this.storeNode(Kx, fx, xx, px + 4, !0)
        }
        if (262144 & xx) this.state = this.stack[ox];
        else {
          let xx = this.stack[ox - 3];
          this.state = rx.getGoto(xx, Kx, !0)
        }
        for (; this.stack.length > ox;) this.stack.pop();
        this.reduceContext(Kx, fx)
      }
      storeNode(xx, Ex, Hx) {
        let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
          rx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (0 == xx && (!this.stack.length || this.stack[this.stack.length - 1] < this.buffer.length + this.bufferBase)) {
          let xx = this,
            Kx = this.buffer.length;
          if (0 == Kx && xx.parent && (Kx = xx.bufferBase - xx.parent.bufferBase, xx = xx.parent), Kx > 0 && 0 == xx.buffer[Kx - 4] && xx.buffer[Kx - 1] > -1) {
            if (Ex == Hx) return;
            if (xx.buffer[Kx - 2] >= Ex) return void(xx.buffer[Kx - 2] = Hx)
          }
        }
        if (rx && this.pos != Hx) {
          let rx = this.buffer.length;
          if (rx > 0 && (0 != this.buffer[rx - 4] || this.buffer[rx - 1] < 0)) {
            let xx = !1;
            for (let Ex = rx; Ex > 0 && this.buffer[Ex - 2] > Hx; Ex -= 4)
              if (this.buffer[Ex - 1] >= 0) {
                xx = !0;
                break
              } if (xx)
              for (; rx > 0 && this.buffer[rx - 2] > Hx;) this.buffer[rx] = this.buffer[rx - 4], this.buffer[rx + 1] = this.buffer[rx - 3], this.buffer[rx + 2] = this.buffer[rx - 2], this.buffer[rx + 3] = this.buffer[rx - 1], rx -= 4, Kx > 4 && (Kx -= 4)
          }
          this.buffer[rx] = xx, this.buffer[rx + 1] = Ex, this.buffer[rx + 2] = Hx, this.buffer[rx + 3] = Kx
        } else this.buffer.push(xx, Ex, Hx, Kx)
      }
      shift(xx, Ex, Hx, Kx) {
        if (131072 & xx) this.pushState(65535 & xx, this.pos);
        else if (0 == (262144 & xx)) {
          let rx = xx,
            {
              parser: vx
            } = this.p;
          this.pos = Kx;
          let Bx = vx.stateFlag(rx, 1);
          !Bx && (Kx > Hx || Ex <= vx.maxNode) && (this.reducePos = Kx), this.pushState(rx, Bx ? Hx : Math.min(Hx, this.reducePos)), this.shiftContext(Ex, Hx), Ex <= vx.maxNode && this.buffer.push(Ex, Hx, Kx, 4)
        } else this.pos = Kx, this.shiftContext(Ex, Hx), Ex <= this.p.parser.maxNode && this.buffer.push(Ex, Hx, Kx, 4)
      }
      apply(xx, Ex, Hx, Kx) {
        65536 & xx ? this.reduce(xx) : this.shift(xx, Ex, Hx, Kx)
      }
      useNode(xx, Ex) {
        let Hx = this.p.reused.length - 1;
        (Hx < 0 || this.p.reused[Hx] != xx) && (this.p.reused.push(xx), Hx++);
        let Kx = this.pos;
        this.reducePos = this.pos = Kx + xx.length, this.pushState(Ex, Kx), this.buffer.push(Hx, Kx, this.reducePos, -1), this.curContext && this.updateContext(this.curContext.tracker.reuse(this.curContext.context, xx, this, this.p.stream.reset(this.pos - xx.length)))
      }
      split() {
        let xx = this,
          Ex = xx.buffer.length;
        for (; Ex > 0 && xx.buffer[Ex - 2] > xx.reducePos;) Ex -= 4;
        let Hx = xx.buffer.slice(Ex),
          Kx = xx.bufferBase + Ex;
        for (; xx && Kx == xx.bufferBase;) xx = xx.parent;
        return new rx(this.p, this.stack.slice(), this.state, this.reducePos, this.pos, this.score, Hx, Kx, this.curContext, this.lookAhead, xx)
      }
      recoverByDelete(xx, Ex) {
        let Hx = xx <= this.p.parser.maxNode;
        Hx && this.storeNode(xx, this.pos, Ex, 4), this.storeNode(0, this.pos, Ex, Hx ? 8 : 4), this.pos = this.reducePos = Ex, this.score -= 190
      }
      canShift(xx) {
        for (let Ex = new Bx(this);;) {
          let Hx = this.p.parser.stateSlot(Ex.state, 4) || this.p.parser.hasAction(Ex.state, xx);
          if (0 == Hx) return !1;
          if (0 == (65536 & Hx)) return !0;
          Ex.reduce(Hx)
        }
      }
      recoverByInsert(xx) {
        if (this.stack.length >= 300) return [];
        let Ex = this.p.parser.nextStates(this.state);
        if (Ex.length > 8 || this.stack.length >= 120) {
          let Hx = [];
          for (let Kx, rx = 0; rx < Ex.length; rx += 2)(Kx = Ex[rx + 1]) != this.state && this.p.parser.hasAction(Kx, xx) && Hx.push(Ex[rx], Kx);
          if (this.stack.length < 120)
            for (let xx = 0; Hx.length < 8 && xx < Ex.length; xx += 2) {
              let Kx = Ex[xx + 1];
              Hx.some(((xx, Ex) => 1 & Ex && xx == Kx)) || Hx.push(Ex[xx], Kx)
            }
          Ex = Hx
        }
        let Hx = [];
        for (let Kx = 0; Kx < Ex.length && Hx.length < 4; Kx += 2) {
          let xx = Ex[Kx + 1];
          if (xx == this.state) continue;
          let rx = this.split();
          rx.pushState(xx, this.pos), rx.storeNode(0, rx.pos, rx.pos, 4, !0), rx.shiftContext(Ex[Kx], this.pos), rx.reducePos = this.pos, rx.score -= 200, Hx.push(rx)
        }
        return Hx
      }
      forceReduce() {
        let {
          parser: xx
        } = this.p, Ex = xx.stateSlot(this.state, 5);
        if (0 == (65536 & Ex)) return !1;
        if (!xx.validAction(this.state, Ex)) {
          let Hx = Ex >> 19,
            Kx = 65535 & Ex,
            rx = this.stack.length - 3 * Hx;
          if (rx < 0 || xx.getGoto(this.stack[rx], Kx, !1) < 0) {
            let xx = this.findForcedReduction();
            if (null == xx) return !1;
            Ex = xx
          }
          this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100
        }
        return this.reducePos = this.pos, this.reduce(Ex), !0
      }
      findForcedReduction() {
        let {
          parser: xx
        } = this.p, Ex = [], Hx = (Kx, rx) => {
          if (!Ex.includes(Kx)) return Ex.push(Kx), xx.allActions(Kx, (Ex => {
            if (393216 & Ex);
            else if (65536 & Ex) {
              let Hx = (Ex >> 19) - rx;
              if (Hx > 1) {
                let Kx = 65535 & Ex,
                  rx = this.stack.length - 3 * Hx;
                if (rx >= 0 && xx.getGoto(this.stack[rx], Kx, !1) >= 0) return Hx << 19 | 65536 | Kx
              }
            } else {
              let xx = Hx(Ex, rx + 1);
              if (null != xx) return xx
            }
          }))
        };
        return Hx(this.state, 0)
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
        for (let Ex = 0; Ex < this.stack.length; Ex += 3)
          if (this.stack[Ex] != xx.stack[Ex]) return !1;
        return !0
      }
      get parser() {
        return this.p.parser
      }
      dialectEnabled(xx) {
        return this.p.parser.dialect.flags[xx]
      }
      shiftContext(xx, Ex) {
        this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, xx, this, this.p.stream.reset(Ex)))
      }
      reduceContext(xx, Ex) {
        this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, xx, this, this.p.stream.reset(Ex)))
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
          let Ex = new vx(this.curContext.tracker, xx);
          Ex.hash != this.curContext.hash && this.emitContext(), this.curContext = Ex
        }
      }
      setLookAhead(xx) {
        return !(xx <= this.lookAhead) && (this.emitLookAhead(), this.lookAhead = xx, !0)
      }
      close() {
        this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead()
      }
    }
    class vx {
      constructor(xx, Ex) {
        this.tracker = xx, this.context = Ex, this.hash = xx.strict ? xx.hash(Ex) : 0
      }
    }
    class Bx {
      constructor(xx) {
        this.start = xx, this.state = xx.state, this.stack = xx.stack, this.base = this.stack.length
      }
      reduce(xx) {
        let Ex = 65535 & xx,
          Hx = xx >> 19;
        0 == Hx ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= 3 * (Hx - 1);
        let Kx = this.start.p.parser.getGoto(this.stack[this.base - 3], Ex, !0);
        this.state = Kx
      }
    }
    class ox {
      constructor(xx, Ex, Hx) {
        this.stack = xx, this.pos = Ex, this.index = Hx, this.buffer = xx.buffer, 0 == this.index && this.maybeNext()
      }
      static create(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx.bufferBase + xx.buffer.length;
        return new ox(xx, Ex, Ex - xx.bufferBase)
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
        return new ox(this.stack, this.pos, this.index)
      }
    }

    function fx(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uint16Array;
      if ("string" != typeof xx) return xx;
      let Hx = null;
      for (let Kx = 0, rx = 0; Kx < xx.length;) {
        let vx = 0;
        for (;;) {
          let Ex = xx.charCodeAt(Kx++),
            Hx = !1;
          if (126 == Ex) {
            vx = 65535;
            break
          }
          Ex >= 92 && Ex--, Ex >= 34 && Ex--;
          let rx = Ex - 32;
          if (rx >= 46 && (rx -= 46, Hx = !0), vx += rx, Hx) break;
          vx *= 46
        }
        Hx ? Hx[rx++] = vx : Hx = new Ex(vx)
      }
      return Hx
    }
    class cx {
      constructor() {
        this.start = -1, this.value = -1, this.end = -1, this.extended = -1, this.lookAhead = 0, this.mask = 0, this.context = 0
      }
    }
    const Tx = new cx;
    class px {
      constructor(xx, Ex) {
        this.input = xx, this.Ph = Ex, this.chunk = "", this.chunkOff = 0, this.chunk2 = "", this.chunk2Pos = 0, this.next = -1, this.token = Tx, this.rangeIndex = 0, this.pos = this.chunkPos = Ex[0].from, this.range = Ex[0], this.end = Ex[Ex.length - 1].to, this.readNext()
      }
      resolveOffset(xx, Ex) {
        let Hx = this.range,
          Kx = this.rangeIndex,
          rx = this.pos + xx;
        for (; rx < Hx.from;) {
          if (!Kx) return null;
          let xx = this.Ph[--Kx];
          rx -= Hx.from - xx.to, Hx = xx
        }
        for (; Ex < 0 ? rx > Hx.to : rx >= Hx.to;) {
          if (Kx == this.Ph.length - 1) return null;
          let xx = this.Ph[++Kx];
          rx += xx.from - Hx.to, Hx = xx
        }
        return rx
      }
      clipPos(xx) {
        if (xx >= this.range.from && xx < this.range.to) return xx;
        for (let Ex of this.Ph)
          if (Ex.to > xx) return Math.max(xx, Ex.from);
        return this.end
      }
      peek(xx) {
        let Ex, Hx, Kx = this.chunkOff + xx;
        if (Kx >= 0 && Kx < this.chunk.length) Ex = this.pos + xx, Hx = this.chunk.charCodeAt(Kx);
        else {
          let Kx = this.resolveOffset(xx, 1);
          if (null == Kx) return -1;
          if (Ex = Kx, Ex >= this.chunk2Pos && Ex < this.chunk2Pos + this.chunk2.length) Hx = this.chunk2.charCodeAt(Ex - this.chunk2Pos);
          else {
            let xx = this.rangeIndex,
              Kx = this.range;
            for (; Kx.to <= Ex;) Kx = this.Ph[++xx];
            this.chunk2 = this.input.chunk(this.chunk2Pos = Ex), Ex + this.chunk2.length > Kx.to && (this.chunk2 = this.chunk2.slice(0, Kx.to - Ex)), Hx = this.chunk2.charCodeAt(0)
          }
        }
        return Ex >= this.token.lookAhead && (this.token.lookAhead = Ex + 1), Hx
      }
      acceptToken(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Hx = Ex ? this.resolveOffset(Ex, -1) : this.pos;
        if (null == Hx || Hx < this.token.start) throw new RangeError("Token end out of bounds");
        this.token.value = xx, this.token.end = Hx
      }
      acceptTokenTo(xx, Ex) {
        this.token.value = xx, this.token.end = Ex
      }
      getChunk() {
        if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
          let {
            chunk: xx,
            chunkPos: Ex
          } = this;
          this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = xx, this.chunk2Pos = Ex, this.chunkOff = this.pos - this.chunkPos
        } else {
          this.chunk2 = this.chunk, this.chunk2Pos = this.chunkPos;
          let xx = this.input.chunk(this.pos),
            Ex = this.pos + xx.length;
          this.chunk = Ex > this.range.to ? xx.slice(0, this.range.to - this.pos) : xx, this.chunkPos = this.pos, this.chunkOff = 0
        }
      }
      readNext() {
        return this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? this.next = -1 : this.next = this.chunk.charCodeAt(this.chunkOff)
      }
      advance() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        for (this.chunkOff += xx; this.pos + xx >= this.range.to;) {
          if (this.rangeIndex == this.Ph.length - 1) return this.setDone();
          xx -= this.range.to - this.pos, this.range = this.Ph[++this.rangeIndex], this.pos = this.range.from
        }
        return this.pos += xx, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext()
      }
      setDone() {
        return this.pos = this.chunkPos = this.end, this.range = this.Ph[this.rangeIndex = this.Ph.length - 1], this.chunk = "", this.next = -1
      }
      reset(xx, Ex) {
        if (Ex ? (this.token = Ex, Ex.start = xx, Ex.lookAhead = xx + 1, Ex.value = Ex.extended = -1) : this.token = Tx, this.pos != xx) {
          if (this.pos = xx, xx == this.end) return this.setDone(), this;
          for (; xx < this.range.from;) this.range = this.Ph[--this.rangeIndex];
          for (; xx >= this.range.to;) this.range = this.Ph[++this.rangeIndex];
          xx >= this.chunkPos && xx < this.chunkPos + this.chunk.length ? this.chunkOff = xx - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext()
        }
        return this
      }
      read(xx, Ex) {
        if (xx >= this.chunkPos && Ex <= this.chunkPos + this.chunk.length) return this.chunk.slice(xx - this.chunkPos, Ex - this.chunkPos);
        if (xx >= this.chunk2Pos && Ex <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(xx - this.chunk2Pos, Ex - this.chunk2Pos);
        if (xx >= this.range.from && Ex <= this.range.to) return this.input.read(xx, Ex);
        let Hx = "";
        for (let Kx of this.Ph) {
          if (Kx.from >= Ex) break;
          Kx.to > xx && (Hx += this.input.read(Math.max(Kx.from, xx), Math.min(Kx.to, Ex)))
        }
        return Hx
      }
    }
    class hx {
      constructor(xx, Ex) {
        this.data = xx, this.id = Ex
      }
      token(xx, Ex) {
        let {
          parser: Hx
        } = Ex.p;
        jx(this.data, xx, Ex, this.id, Hx.data, Hx.tokenPrecTable)
      }
    }
    hx.prototype.contextual = hx.prototype.fallback = hx.prototype.extend = !1;
    class Px {
      constructor(xx, Ex, Hx) {
        this.precTable = Ex, this.elseToken = Hx, this.data = "string" == typeof xx ? fx(xx) : xx
      }
      token(xx, Ex) {
        let Hx = xx.pos,
          Kx = 0;
        for (;;) {
          let Hx = xx.next < 0,
            rx = xx.resolveOffset(1, 1);
          if (jx(this.data, xx, Ex, 0, this.data, this.precTable), xx.token.value > -1) break;
          if (null == this.elseToken) return;
          if (Hx || Kx++, null == rx) break;
          xx.reset(rx, xx.token)
        }
        Kx && (xx.reset(Hx, xx.token), xx.acceptToken(this.elseToken, Kx))
      }
    }
    Px.prototype.contextual = hx.prototype.fallback = hx.prototype.extend = !1;
    class Zx {
      constructor(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.token = xx, this.contextual = !!Ex.contextual, this.fallback = !!Ex.fallback, this.extend = !!Ex.extend
      }
    }

    function jx(xx, Ex, Hx, Kx, rx, vx) {
      let Bx = 0,
        ox = 1 << Kx,
        {
          dialect: fx
        } = Hx.p.parser;
      xx: for (; 0 != (ox & xx[Bx]);) {
        let Hx = xx[Bx + 1];
        for (let px = Bx + 3; px < Hx; px += 2)
          if ((xx[px + 1] & ox) > 0) {
            let Hx = xx[px];
            if (fx.allows(Hx) && (-1 == Ex.token.value || Ex.token.value == Hx || Sx(Hx, Ex.token.value, rx, vx))) {
              Ex.acceptToken(Hx);
              break
            }
          } let Kx = Ex.next,
          cx = 0,
          Tx = xx[Bx + 2];
        if (!(Ex.next < 0 && Tx > cx && 65535 == xx[Hx + 3 * Tx - 3])) {
          for (; cx < Tx;) {
            let rx = cx + Tx >> 1,
              vx = Hx + rx + (rx << 1),
              ox = xx[vx],
              fx = xx[vx + 1] || 65536;
            if (Kx < ox) Tx = rx;
            else {
              if (!(Kx >= fx)) {
                Bx = xx[vx + 2], Ex.advance();
                continue xx
              }
              cx = rx + 1
            }
          }
          break
        }
        Bx = xx[Hx + 3 * Tx - 1]
      }
    }

    function Yx(xx, Ex, Hx) {
      for (let Kx, rx = Ex; 65535 != (Kx = xx[rx]); rx++)
        if (Kx == Hx) return rx - Ex;
      return -1
    }

    function Sx(xx, Ex, Hx, Kx) {
      let rx = Yx(Hx, Kx, Ex);
      return rx < 0 || Yx(Hx, Kx, xx) < rx
    }
    const dx = "undefined" != typeof process && {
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
    let Gx = null;

    function ux(xx, Ex, Hx) {
      let rx = xx.cursor(Kx.f.IncludeAnonymous);
      for (rx.moveTo(Ex);;)
        if (!(Hx < 0 ? rx.childBefore(Ex) : rx.childAfter(Ex)))
          for (;;) {
            if ((Hx < 0 ? rx.to < Ex : rx.from > Ex) && !rx.type.isError) return Hx < 0 ? Math.max(0, Math.min(rx.to - 1, Ex - 25)) : Math.min(xx.length, Math.max(rx.from + 1, Ex + 25));
            if (Hx < 0 ? rx.prevSibling() : rx.nextSibling()) break;
            if (!rx.parent()) return Hx < 0 ? 0 : xx.length
          }
    }
    class ax {
      constructor(xx, Ex) {
        this.fragments = xx, this.nodeSet = Ex, this.i = 0, this.fragment = null, this.safeFrom = -1, this.safeTo = -1, this.trees = [], this.start = [], this.index = [], this.nextFragment()
      }
      nextFragment() {
        let xx = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
        if (xx) {
          for (this.safeFrom = xx.openStart ? ux(xx.tree, xx.from + xx.offset, 1) - xx.offset : xx.from, this.safeTo = xx.openEnd ? ux(xx.tree, xx.to + xx.offset, -1) - xx.offset : xx.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
          this.trees.push(xx.tree), this.start.push(-xx.offset), this.index.push(0), this.nextStart = this.safeFrom
        } else this.nextStart = 1e9
      }
      nodeAt(xx) {
        if (xx < this.nextStart) return null;
        for (; this.fragment && this.safeTo <= xx;) this.nextFragment();
        if (!this.fragment) return null;
        for (;;) {
          let Ex = this.trees.length - 1;
          if (Ex < 0) return this.nextFragment(), null;
          let Hx = this.trees[Ex],
            rx = this.index[Ex];
          if (rx == Hx.children.length) {
            this.trees.pop(), this.start.pop(), this.index.pop();
            continue
          }
          let vx = Hx.children[rx],
            Bx = this.start[Ex] + Hx.positions[rx];
          if (Bx > xx) return this.nextStart = Bx, null;
          if (vx instanceof Kx.y) {
            if (Bx == xx) {
              if (Bx < this.safeFrom) return null;
              let xx = Bx + vx.length;
              if (xx <= this.safeTo) {
                let Ex = vx.prop(Kx.i.lookAhead);
                if (!Ex || xx + Ex < this.fragment.to) return vx
              }
            }
            this.index[Ex]++, Bx + vx.length >= Math.max(this.safeFrom, xx) && (this.trees.push(vx), this.start.push(Bx), this.index.push(0))
          } else this.index[Ex]++, this.nextStart = Bx + vx.length
        }
      }
    }
    class Rx {
      constructor(xx, Ex) {
        this.stream = Ex, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = xx.tokenizers.map((xx => new cx))
      }
      getActions(xx) {
        let Ex = 0,
          Hx = null,
          {
            parser: Kx
          } = xx.p,
          {
            tokenizers: rx
          } = Kx,
          vx = Kx.stateSlot(xx.state, 3),
          Bx = xx.curContext ? xx.curContext.hash : 0,
          ox = 0;
        for (let fx = 0; fx < rx.length; fx++) {
          if (0 == (1 << fx & vx)) continue;
          let Kx = rx[fx],
            cx = this.tokens[fx];
          if ((!Hx || Kx.fallback) && ((Kx.contextual || cx.start != xx.pos || cx.mask != vx || cx.context != Bx) && (this.updateCachedToken(cx, Kx, xx), cx.mask = vx, cx.context = Bx), cx.lookAhead > cx.end + 25 && (ox = Math.max(cx.lookAhead, ox)), 0 != cx.value)) {
            let rx = Ex;
            if (cx.extended > -1 && (Ex = this.addActions(xx, cx.extended, cx.end, Ex)), Ex = this.addActions(xx, cx.value, cx.end, Ex), !Kx.extend && (Hx = cx, Ex > rx)) break
          }
        }
        for (; this.actions.length > Ex;) this.actions.pop();
        return ox && xx.setLookAhead(ox), Hx || xx.pos != this.stream.end || (Hx = new cx, Hx.value = xx.p.parser.eofTerm, Hx.start = Hx.end = xx.pos, Ex = this.addActions(xx, Hx.value, Hx.end, Ex)), this.mainToken = Hx, this.actions
      }
      getMainToken(xx) {
        if (this.mainToken) return this.mainToken;
        let Ex = new cx,
          {
            pos: Hx,
            p: Kx
          } = xx;
        return Ex.start = Hx, Ex.end = Math.min(Hx + 1, Kx.stream.end), Ex.value = Hx == Kx.stream.end ? Kx.parser.eofTerm : 0, Ex
      }
      updateCachedToken(xx, Ex, Hx) {
        let Kx = this.stream.clipPos(Hx.pos);
        if (Ex.token(this.stream.reset(Kx, xx), Hx), xx.value > -1) {
          let {
            parser: Ex
          } = Hx.p;
          for (let Kx = 0; Kx < Ex.specialized.length; Kx++)
            if (Ex.specialized[Kx] == xx.value) {
              let rx = Ex.specializers[Kx](this.stream.read(xx.start, xx.end), Hx);
              if (rx >= 0 && Hx.p.parser.dialect.allows(rx >> 1)) {
                0 == (1 & rx) ? xx.value = rx >> 1 : xx.extended = rx >> 1;
                break
              }
            }
        } else xx.value = 0, xx.end = this.stream.clipPos(Kx + 1)
      }
      putAction(xx, Ex, Hx, Kx) {
        for (let rx = 0; rx < Kx; rx += 3)
          if (this.actions[rx] == xx) return Kx;
        return this.actions[Kx++] = xx, this.actions[Kx++] = Ex, this.actions[Kx++] = Hx, Kx
      }
      addActions(xx, Ex, Hx, Kx) {
        let {
          state: rx
        } = xx, {
          parser: vx
        } = xx.p, {
          data: Bx
        } = vx;
        for (let ox = 0; ox < 2; ox++)
          for (let xx = vx.stateSlot(rx, ox ? 2 : 1);; xx += 3) {
            if (65535 == Bx[xx]) {
              if (1 != Bx[xx + 1]) {
                0 == Kx && 2 == Bx[xx + 1] && (Kx = this.putAction(wx(Bx, xx + 2), Ex, Hx, Kx));
                break
              }
              xx = wx(Bx, xx + 2)
            }
            Bx[xx] == Ex && (Kx = this.putAction(wx(Bx, xx + 1), Ex, Hx, Kx))
          }
        return Kx
      }
    }
    class tx {
      constructor(xx, Ex, Hx, Kx) {
        this.parser = xx, this.input = Ex, this.Ph = Kx, this.recovering = 0, this.nextStackID = 9812, this.minStackPos = 0, this.reused = [], this.stoppedAt = null, this.lastBigReductionStart = -1, this.lastBigReductionSize = 0, this.bigReductionCount = 0, this.stream = new px(Ex, Kx), this.tokens = new Rx(xx, this.stream), this.topTerm = xx.top[1];
        let {
          from: vx
        } = Kx[0];
        this.stacks = [rx.start(this, xx.top[0], vx)], this.fragments = Hx.length && this.stream.end - vx > 4 * xx.bufferLength ? new ax(Hx, xx.nodeSet) : null
      }
      get parsedPos() {
        return this.minStackPos
      }
      advance() {
        let xx, Ex, Hx = this.stacks,
          Kx = this.minStackPos,
          rx = this.stacks = [];
        if (this.bigReductionCount > 300 && 1 == Hx.length) {
          let [xx] = Hx;
          for (; xx.forceReduce() && xx.stack.length && xx.stack[xx.stack.length - 2] >= this.lastBigReductionStart;);
          this.bigReductionCount = this.lastBigReductionSize = 0
        }
        for (let vx = 0; vx < Hx.length; vx++) {
          let Bx = Hx[vx];
          for (;;) {
            if (this.tokens.mainToken = null, Bx.pos > Kx) rx.push(Bx);
            else {
              if (this.advanceStack(Bx, rx, Hx)) continue;
              {
                xx || (xx = [], Ex = []), xx.push(Bx);
                let Hx = this.tokens.getMainToken(Bx);
                Ex.push(Hx.value, Hx.end)
              }
            }
            break
          }
        }
        if (!rx.length) {
          let Ex = xx && function(xx) {
            let Ex = null;
            for (let Hx of xx) {
              let xx = Hx.p.stoppedAt;
              (Hx.pos == Hx.p.stream.end || null != xx && Hx.pos > xx) && Hx.p.parser.stateFlag(Hx.state, 2) && (!Ex || Ex.score < Hx.score) && (Ex = Hx)
            }
            return Ex
          }(xx);
          if (Ex) return dx && console.log("Finish with " + this.stackID(Ex)), this.stackToTree(Ex);
          if (this.parser.strict) throw dx && xx && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), new SyntaxError("No parse at " + Kx);
          this.recovering || (this.recovering = 5)
        }
        if (this.recovering && xx) {
          let Hx = null != this.stoppedAt && xx[0].pos > this.stoppedAt ? xx[0] : this.runRecovery(xx, Ex, rx);
          if (Hx) return dx && console.log("Force-finish " + this.stackID(Hx)), this.stackToTree(Hx.forceAll())
        }
        if (this.recovering) {
          let xx = 1 == this.recovering ? 1 : 3 * this.recovering;
          if (rx.length > xx)
            for (rx.sort(((xx, Ex) => Ex.score - xx.score)); rx.length > xx;) rx.pop();
          rx.some((xx => xx.reducePos > Kx)) && this.recovering--
        } else if (rx.length > 1) {
          xx: for (let xx = 0; xx < rx.length - 1; xx++) {
            let Ex = rx[xx];
            for (let Hx = xx + 1; Hx < rx.length; Hx++) {
              let Kx = rx[Hx];
              if (Ex.sameState(Kx) || Ex.buffer.length > 500 && Kx.buffer.length > 500) {
                if (!((Ex.score - Kx.score || Ex.buffer.length - Kx.buffer.length) > 0)) {
                  rx.splice(xx--, 1);
                  continue xx
                }
                rx.splice(Hx--, 1)
              }
            }
          }
          rx.length > 12 && (rx.sort(((xx, Ex) => Ex.score - xx.score)), rx.splice(12, rx.length - 12))
        }
        this.minStackPos = rx[0].pos;
        for (let vx = 1; vx < rx.length; vx++) rx[vx].pos < this.minStackPos && (this.minStackPos = rx[vx].pos);
        return null
      }
      stopAt(xx) {
        if (null != this.stoppedAt && this.stoppedAt < xx) throw new RangeError("Can't move stoppedAt forward");
        this.stoppedAt = xx
      }
      advanceStack(xx, Ex, Hx) {
        let rx = xx.pos,
          {
            parser: vx
          } = this,
          Bx = dx ? this.stackID(xx) + " -> " : "";
        if (null != this.stoppedAt && rx > this.stoppedAt) return xx.forceReduce() ? xx : null;
        if (this.fragments) {
          let Ex = xx.curContext && xx.curContext.tracker.strict,
            Hx = Ex ? xx.curContext.hash : 0;
          for (let ox = this.fragments.nodeAt(rx); ox;) {
            let rx = this.parser.nodeSet.types[ox.type.id] == ox.type ? vx.getGoto(xx.state, ox.type.id) : -1;
            if (rx > -1 && ox.length && (!Ex || (ox.prop(Kx.i.contextHash) || 0) == Hx)) return xx.useNode(ox, rx), dx && console.log(Bx + this.stackID(xx) + ` (via reuse of ${vx.getName(ox.type.id)})`), !0;
            if (!(ox instanceof Kx.y) || 0 == ox.children.length || ox.positions[0] > 0) break;
            let fx = ox.children[0];
            if (!(fx instanceof Kx.y && 0 == ox.positions[0])) break;
            ox = fx
          }
        }
        let ox = vx.stateSlot(xx.state, 4);
        if (ox > 0) return xx.reduce(ox), dx && console.log(Bx + this.stackID(xx) + ` (via always-reduce ${vx.getName(65535&ox)})`), !0;
        if (xx.stack.length >= 8400)
          for (; xx.stack.length > 6e3 && xx.forceReduce(););
        let fx = this.tokens.getActions(xx);
        for (let Kx = 0; Kx < fx.length;) {
          let ox = fx[Kx++],
            cx = fx[Kx++],
            Tx = fx[Kx++],
            px = Kx == fx.length || !Hx,
            hx = px ? xx : xx.split(),
            Px = this.tokens.mainToken;
          if (hx.apply(ox, cx, Px ? Px.start : hx.pos, Tx), dx && console.log(Bx + this.stackID(hx) + ` (via ${0==(65536&ox)?"shift":`reduce of ${vx.getName(65535&ox)}`} for ${vx.getName(cx)} @ ${rx}${hx==xx?"":", split"})`), px) return !0;
          hx.pos > rx ? Ex.push(hx) : Hx.push(hx)
        }
        return !1
      }
      advanceFully(xx, Ex) {
        let Hx = xx.pos;
        for (;;) {
          if (!this.advanceStack(xx, null, null)) return !1;
          if (xx.pos > Hx) return Ax(xx, Ex), !0
        }
      }
      runRecovery(xx, Ex, Hx) {
        let Kx = null,
          rx = !1;
        for (let vx = 0; vx < xx.length; vx++) {
          let Bx = xx[vx],
            ox = Ex[vx << 1],
            fx = Ex[1 + (vx << 1)],
            cx = dx ? this.stackID(Bx) + " -> " : "";
          if (Bx.deadEnd) {
            if (rx) continue;
            if (rx = !0, Bx.restart(), dx && console.log(cx + this.stackID(Bx) + " (restarted)"), this.advanceFully(Bx, Hx)) continue
          }
          let Tx = Bx.split(),
            px = cx;
          for (let xx = 0; xx < 10 && Tx.forceReduce(); xx++) {
            if (dx && console.log(px + this.stackID(Tx) + " (via force-reduce)"), this.advanceFully(Tx, Hx)) break;
            dx && (px = this.stackID(Tx) + " -> ")
          }
          for (let xx of Bx.recoverByInsert(ox)) dx && console.log(cx + this.stackID(xx) + " (via recover-insert)"), this.advanceFully(xx, Hx);
          this.stream.end > Bx.pos ? (fx == Bx.pos && (fx++, ox = 0), Bx.recoverByDelete(ox, fx), dx && console.log(cx + this.stackID(Bx) + ` (via recover-delete ${this.parser.getName(ox)})`), Ax(Bx, Hx)) : (!Kx || Kx.score < Tx.score) && (Kx = Tx)
        }
        return Kx
      }
      stackToTree(xx) {
        return xx.close(), Kx.y.build({
          buffer: ox.create(xx),
          nodeSet: this.parser.nodeSet,
          topID: this.topTerm,
          maxBufferLength: this.parser.bufferLength,
          reused: this.reused,
          start: this.Ph[0].from,
          length: xx.pos - this.Ph[0].from,
          minRepeatType: this.parser.minRepeatTerm
        })
      }
      stackID(xx) {
        let Ex = (Gx || (Gx = new WeakMap)).get(xx);
        return Ex || Gx.set(xx, Ex = String.fromCodePoint(this.nextStackID++)), Ex + xx
      }
    }

    function Ax(xx, Ex) {
      for (let Hx = 0; Hx < Ex.length; Hx++) {
        let Kx = Ex[Hx];
        if (Kx.pos == xx.pos && Kx.sameState(xx)) return void(Ex[Hx].score < xx.score && (Ex[Hx] = xx))
      }
      Ex.push(xx)
    }
    class bx {
      constructor(xx, Ex, Hx) {
        this.source = xx, this.flags = Ex, this.disabled = Hx
      }
      allows(xx) {
        return !this.disabled || 0 == this.disabled[xx]
      }
    }
    const Qx = xx => xx;
    class nx extends Kx.r {
      constructor(xx) {
        if (super(), this.wrappers = [], 14 != xx.version) throw new RangeError(`Parser version (${xx.version}) doesn't match runtime version (14)`);
        let Ex = xx.nodeNames.split(" ");
        this.minRepeatTerm = Ex.length;
        for (let Kx = 0; Kx < xx.repeatNodeCount; Kx++) Ex.push("");
        let Hx = Object.keys(xx.topRules).map((Ex => xx.topRules[Ex][1])),
          rx = [];
        for (let Kx = 0; Kx < Ex.length; Kx++) rx.push([]);

        function vx(xx, Ex, Hx) {
          rx[xx].push([Ex, Ex.deserialize(String(Hx))])
        }
        if (xx.nodeProps)
          for (let ox of xx.nodeProps) {
            let xx = ox[0];
            "string" == typeof xx && (xx = Kx.i[xx]);
            for (let Ex = 1; Ex < ox.length;) {
              let Hx = ox[Ex++];
              if (Hx >= 0) vx(Hx, xx, ox[Ex++]);
              else {
                let Kx = ox[Ex + -Hx];
                for (let rx = -Hx; rx > 0; rx--) vx(ox[Ex++], xx, Kx);
                Ex++
              }
            }
          }
        this.nodeSet = new Kx.j(Ex.map(((Ex, vx) => Kx.n.define({
          name: vx >= this.minRepeatTerm ? void 0 : Ex,
          id: vx,
          props: rx[vx],
          top: Hx.indexOf(vx) > -1,
          error: 0 == vx,
          skipped: xx.skippedNodes && xx.skippedNodes.indexOf(vx) > -1
        })))), xx.propSources && (this.nodeSet = this.nodeSet.extend(...xx.propSources)), this.strict = !1, this.bufferLength = Kx.e;
        let Bx = fx(xx.tokenData);
        this.context = xx.context, this.specializerSpecs = xx.specialized || [], this.specialized = new Uint16Array(this.specializerSpecs.length);
        for (let Kx = 0; Kx < this.specializerSpecs.length; Kx++) this.specialized[Kx] = this.specializerSpecs[Kx].term;
        this.specializers = this.specializerSpecs.map(Dx), this.states = fx(xx.states, Uint32Array), this.data = fx(xx.stateData), this.goto = fx(xx.goto), this.maxTerm = xx.maxTerm, this.tokenizers = xx.tokenizers.map((xx => "number" == typeof xx ? new hx(Bx, xx) : xx)), this.topRules = xx.topRules, this.dialects = xx.dialects || {}, this.dynamicPrecedences = xx.dynamicPrecedences || null, this.tokenPrecTable = xx.tokenPrec, this.termNames = xx.termNames || null, this.maxNode = this.nodeSet.types.length - 1, this.dialect = this.parseDialect(), this.top = this.topRules[Object.keys(this.topRules)[0]]
      }
      createParse(xx, Ex, Hx) {
        let Kx = new tx(this, xx, Ex, Hx);
        for (let rx of this.wrappers) Kx = rx(Kx, xx, Ex, Hx);
        return Kx
      }
      getGoto(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Kx = this.goto;
        if (Ex >= Kx[0]) return -1;
        for (let rx = Kx[Ex + 1];;) {
          let Ex = Kx[rx++],
            vx = 1 & Ex,
            Bx = Kx[rx++];
          if (vx && Hx) return Bx;
          for (let Hx = rx + (Ex >> 1); rx < Hx; rx++)
            if (Kx[rx] == xx) return Bx;
          if (vx) return -1
        }
      }
      hasAction(xx, Ex) {
        let Hx = this.data;
        for (let Kx = 0; Kx < 2; Kx++)
          for (let rx, vx = this.stateSlot(xx, Kx ? 2 : 1);; vx += 3) {
            if (65535 == (rx = Hx[vx])) {
              if (1 != Hx[vx + 1]) {
                if (2 == Hx[vx + 1]) return wx(Hx, vx + 2);
                break
              }
              rx = Hx[vx = wx(Hx, vx + 2)]
            }
            if (rx == Ex || 0 == rx) return wx(Hx, vx + 1)
          }
        return 0
      }
      stateSlot(xx, Ex) {
        return this.states[6 * xx + Ex]
      }
      stateFlag(xx, Ex) {
        return (this.stateSlot(xx, 0) & Ex) > 0
      }
      validAction(xx, Ex) {
        return !!this.allActions(xx, (xx => xx == Ex || null))
      }
      allActions(xx, Ex) {
        let Hx = this.stateSlot(xx, 4),
          Kx = Hx ? Ex(Hx) : void 0;
        for (let rx = this.stateSlot(xx, 1); null == Kx; rx += 3) {
          if (65535 == this.data[rx]) {
            if (1 != this.data[rx + 1]) break;
            rx = wx(this.data, rx + 2)
          }
          Kx = Ex(wx(this.data, rx + 1))
        }
        return Kx
      }
      nextStates(xx) {
        let Ex = [];
        for (let Hx = this.stateSlot(xx, 1);; Hx += 3) {
          if (65535 == this.data[Hx]) {
            if (1 != this.data[Hx + 1]) break;
            Hx = wx(this.data, Hx + 2)
          }
          if (0 == (1 & this.data[Hx + 2])) {
            let xx = this.data[Hx + 1];
            Ex.some(((Ex, Hx) => 1 & Hx && Ex == xx)) || Ex.push(this.data[Hx], xx)
          }
        }
        return Ex
      }
      configure(xx) {
        let Ex = Object.assign(Object.create(nx.prototype), this);
        if (xx.props && (Ex.nodeSet = this.nodeSet.extend(...xx.props)), xx.top) {
          let Hx = this.topRules[xx.top];
          if (!Hx) throw new RangeError(`Invalid top rule name ${xx.top}`);
          Ex.top = Hx
        }
        return xx.tokenizers && (Ex.tokenizers = this.tokenizers.map((Ex => {
          let Hx = xx.tokenizers.find((xx => xx.from == Ex));
          return Hx ? Hx.to : Ex
        }))), xx.specializers && (Ex.specializers = this.specializers.slice(), Ex.specializerSpecs = this.specializerSpecs.map(((Hx, Kx) => {
          let rx = xx.specializers.find((xx => xx.from == Hx.external));
          if (!rx) return Hx;
          let vx = Object.assign(Object.assign({}, Hx), {
            external: rx.to
          });
          return Ex.specializers[Kx] = Dx(vx), vx
        }))), xx.contextTracker && (Ex.context = xx.contextTracker), xx.dialect && (Ex.dialect = this.parseDialect(xx.dialect)), null != xx.strict && (Ex.strict = xx.strict), xx.wrap && (Ex.wrappers = Ex.wrappers.concat(xx.wrap)), null != xx.bufferLength && (Ex.bufferLength = xx.bufferLength), Ex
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
        let Ex = this.dynamicPrecedences;
        return null == Ex ? 0 : Ex[xx] || 0
      }
      parseDialect(xx) {
        let Ex = Object.keys(this.dialects),
          Hx = Ex.map((() => !1));
        if (xx)
          for (let rx of xx.split(" ")) {
            let xx = Ex.indexOf(rx);
            xx >= 0 && (Hx[xx] = !0)
          }
        let Kx = null;
        for (let rx = 0; rx < Ex.length; rx++)
          if (!Hx[rx])
            for (let xx, Hx = this.dialects[Ex[rx]]; 65535 != (xx = this.data[Hx++]);)(Kx || (Kx = new Uint8Array(this.maxTerm + 1)))[xx] = 1;
        return new bx(xx, Hx, Kx)
      }
      static deserialize(xx) {
        return new nx(xx)
      }
    }

    function wx(xx, Ex) {
      return xx[Ex] | xx[Ex + 1] << 16
    }

    function Dx(xx) {
      if (xx.external) {
        let Ex = xx.extend ? 1 : 0;
        return (Hx, Kx) => xx.external(Hx, Kx) << 1 | Ex
      }
      return xx.get
    }
    var Fx = Hx(53455);
    const Xx = [9, 10, 11, 12, 13, 32, 133, 160, 5760, 8192, 8193, 8194, 8195, 8196, 8197, 8198, 8199, 8200, 8201, 8202, 8232, 8233, 8239, 8287, 12288],
      qx = new class {
        constructor(xx) {
          this.start = xx.start, this.shift = xx.shift || Qx, this.reduce = xx.reduce || Qx, this.reuse = xx.reuse || Qx, this.hash = xx.hash || (() => 0), this.strict = !1 !== xx.strict
        }
      }({
        start: !1,
        shift: (xx, Ex) => 5 == Ex || 6 == Ex || 320 == Ex ? xx : 321 == Ex,
        strict: !1
      }),
      gx = new Zx(((xx, Ex) => {
        let {
          next: Hx
        } = xx;
        (125 == Hx || -1 == Hx || Ex.context) && xx.acceptToken(318)
      }), {
        contextual: !0,
        fallback: !0
      }),
      Vx = new Zx(((xx, Ex) => {
        let Hx, {
          next: Kx
        } = xx;
        Xx.indexOf(Kx) > -1 || (47 != Kx || 47 != (Hx = xx.peek(1)) && 42 != Hx) && (125 == Kx || 59 == Kx || -1 == Kx || Ex.context || xx.acceptToken(316))
      }), {
        contextual: !0
      }),
      Ix = new Zx(((xx, Ex) => {
        91 != xx.next || Ex.context || xx.acceptToken(317)
      }), {
        contextual: !0
      }),
      lx = new Zx(((xx, Ex) => {
        let {
          next: Hx
        } = xx;
        if (43 == Hx || 45 == Hx) {
          if (xx.advance(), Hx == xx.next) {
            xx.advance();
            let Hx = !Ex.context && Ex.canShift(1);
            xx.acceptToken(Hx ? 1 : 2)
          }
        } else 63 == Hx && 46 == xx.peek(1) && (xx.advance(), xx.advance(), (xx.next < 48 || xx.next > 57) && xx.acceptToken(3))
      }), {
        contextual: !0
      });

    function yx(xx, Ex) {
      return xx >= 65 && xx <= 90 || xx >= 97 && xx <= 122 || 95 == xx || xx >= 192 || !Ex && xx >= 48 && xx <= 57
    }
    const Ux = new Zx(((xx, Ex) => {
        if (60 != xx.next || !Ex.dialectEnabled(0)) return;
        if (xx.advance(), 47 == xx.next) return;
        let Hx = 0;
        for (; Xx.indexOf(xx.next) > -1;) xx.advance(), Hx++;
        if (yx(xx.next, !0)) {
          for (xx.advance(), Hx++; yx(xx.next, !1);) xx.advance(), Hx++;
          for (; Xx.indexOf(xx.next) > -1;) xx.advance(), Hx++;
          if (44 == xx.next) return;
          for (let Ex = 0;; Ex++) {
            if (7 == Ex) {
              if (!yx(xx.next, !0)) return;
              break
            }
            if (xx.next != "extends".charCodeAt(Ex)) break;
            xx.advance(), Hx++
          }
        }
        xx.acceptToken(4, -Hx)
      })),
      kx = (0, Fx.e)({
        "get set async static": Fx.k.modifier,
        "for while do if else switch try catch finally return throw break continue default case defer": Fx.k.controlKeyword,
        "in of await yield void typeof delete instanceof as satisfies": Fx.k.operatorKeyword,
        "let var const using function class extends": Fx.k.definitionKeyword,
        "import export from": Fx.k.moduleKeyword,
        "with debugger new": Fx.k.keyword,
        TemplateString: Fx.k.special(Fx.k.string),
        super: Fx.k.atom,
        BooleanLiteral: Fx.k.bool,
        this: Fx.k.self,
        null: Fx.k.null,
        Star: Fx.k.modifier,
        VariableName: Fx.k.variableName,
        "CallExpression/VariableName TaggedTemplateExpression/VariableName": Fx.k.function(Fx.k.variableName),
        VariableDefinition: Fx.k.definition(Fx.k.variableName),
        Label: Fx.k.labelName,
        PropertyName: Fx.k.propertyName,
        PrivatePropertyName: Fx.k.special(Fx.k.propertyName),
        "CallExpression/MemberExpression/PropertyName": Fx.k.function(Fx.k.propertyName),
        "FunctionDeclaration/VariableDefinition": Fx.k.function(Fx.k.definition(Fx.k.variableName)),
        "ClassDeclaration/VariableDefinition": Fx.k.definition(Fx.k.className),
        "NewExpression/VariableName": Fx.k.className,
        PropertyDefinition: Fx.k.definition(Fx.k.propertyName),
        PrivatePropertyDefinition: Fx.k.definition(Fx.k.special(Fx.k.propertyName)),
        UpdateOp: Fx.k.updateOperator,
        "LineComment Hashbang": Fx.k.lineComment,
        BlockComment: Fx.k.blockComment,
        Number: Fx.k.number,
        String: Fx.k.string,
        Escape: Fx.k.escape,
        ArithOp: Fx.k.arithmeticOperator,
        LogicOp: Fx.k.logicOperator,
        BitOp: Fx.k.bitwiseOperator,
        CompareOp: Fx.k.compareOperator,
        RegExp: Fx.k.regexp,
        Equals: Fx.k.definitionOperator,
        Arrow: Fx.k.function(Fx.k.punctuation),
        ": Spread": Fx.k.punctuation,
        "( )": Fx.k.paren,
        "[ ]": Fx.k.squareBracket,
        "{ }": Fx.k.brace,
        "InterpolationStart InterpolationEnd": Fx.k.special(Fx.k.brace),
        ".": Fx.k.derefOperator,
        ", ;": Fx.k.separator,
        "@": Fx.k.meta,
        TypeName: Fx.k.typeName,
        TypeDefinition: Fx.k.definition(Fx.k.typeName),
        "type enum interface implements namespace module declare": Fx.k.definitionKeyword,
        "abstract global Privacy readonly override": Fx.k.modifier,
        "is keyof unique infer asserts": Fx.k.operatorKeyword,
        JSXAttributeValue: Fx.k.attributeValue,
        JSXText: Fx.k.content,
        "JSXStartTag JSXStartCloseTag JSXSelfCloseEndTag JSXEndTag": Fx.k.angleBracket,
        "JSXIdentifier JSXNameSpacedName": Fx.k.tagName,
        "JSXAttribute/JSXIdentifier JSXAttribute/JSXNameSpacedName": Fx.k.attributeName,
        "JSXBuiltin/JSXIdentifier": Fx.k.standard(Fx.k.tagName)
      }),
      Mx = {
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
      Jx = {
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
      ex = {
        __proto__: null,
        "<": 193
      },
      mx = nx.deserialize({
        version: 14,
        states: "$F|Q%TQlOOO%[QlOOO'_QpOOP(lO`OOO*zQ!0MxO'#CiO+RO#tO'#CjO+aO&jO'#CjO+oO#@ItO'#DaO.QQlO'#DgO.bQlO'#DrO%[QlO'#DzO0fQlO'#ESOOQ!0Lf'#E['#E[O1PQ`O'#EXOOQO'#Ep'#EpOOQO'#Il'#IlO1XQ`O'#GsO1dQ`O'#EoO1iQ`O'#EoO3hQ!0MxO'#JrO6[Q!0MxO'#JsO6uQ`O'#F]O6zQ,UO'#FtOOQ!0Lf'#Ff'#FfO7VO7dO'#FfO9XQMhO'#F|O9`Q`O'#F{OOQ!0Lf'#Js'#JsOOQ!0Lb'#Jr'#JrO9eQ`O'#GwOOQ['#K_'#K_O9pQ`O'#IYO9uQ!0LrO'#IZOOQ['#J`'#J`OOQ['#I_'#I_Q`QlOOQ`QlOOO9}Q!L^O'#DvO:UQlO'#EOO:]QlO'#EQO9kQ`O'#GsO:dQMhO'#CoO:rQ`O'#EnO:}Q`O'#EyO;hQMhO'#FeO;xQ`O'#GsOOQO'#K`'#K`O;}Q`O'#K`O<]Q`O'#G{O<]Q`O'#G|O<]Q`O'#HOO9kQ`O'#HRO=SQ`O'#HUO>kQ`O'#CeO>{Q`O'#HcO?TQ`O'#HiO?TQ`O'#HkO`QlO'#HmO?TQ`O'#HoO?TQ`O'#HrO?YQ`O'#HxO?_Q!0LsO'#IOO%[QlO'#IQO?jQ!0LsO'#ISO?uQ!0LsO'#IUO9uQ!0LrO'#IWO@QQ!0MxO'#CiOASQpO'#DlQOQ`OOO%[QlO'#EQOAjQ`O'#ETO:dQMhO'#EnOAuQ`O'#EnOBQQ!bO'#FeOOQ['#Cg'#CgOOQ!0Lb'#Dq'#DqOOQ!0Lb'#Jv'#JvO%[QlO'#JvOOQO'#Jy'#JyOOQO'#Ih'#IhOCQQpO'#EgOOQ!0Lb'#Ef'#EfOOQ!0Lb'#J}'#J}OC|Q!0MSO'#EgODWQpO'#EWOOQO'#Jx'#JxODlQpO'#JyOEyQpO'#EWODWQpO'#EgPFWO&2DjO'#CbPOOO)CD})CD}OOOO'#I`'#I`OFcO#tO,59UOOQ!0Lh,59U,59UOOOO'#Ia'#IaOFqO&jO,59UOGPQ!L^O'#DcOOOO'#Ic'#IcOGWO#@ItO,59{OOQ!0Lf,59{,59{OGfQlO'#IdOGyQ`O'#JtOIxQ!fO'#JtO+}QlO'#JtOJPQ`O,5:ROJgQ`O'#EpOJtQ`O'#KTOKPQ`O'#KSOKPQ`O'#KSOKXQ`O,5;^OK^Q`O'#KROOQ!0Ln,5:^,5:^OKeQlO,5:^OMcQ!0MxO,5:fONSQ`O,5:nONmQ!0LrO'#KQONtQ`O'#KPO9eQ`O'#KPO! YQ`O'#KPO! bQ`O,5;]O! gQ`O'#KPO!#lQ!fO'#JsOOQ!0Lh'#Ci'#CiO%[QlO'#ESO!$[Q!fO,5:sOOQS'#Jz'#JzOOQO-E<j-E<jO9kQ`O,5=_O!$rQ`O,5=_O!$wQlO,5;ZO!&zQMhO'#EkO!(eQ`O,5;ZO!(jQlO'#DyO!(tQpO,5;dO!(|QpO,5;dO%[QlO,5;dOOQ['#FT'#FTOOQ['#FV'#FVO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eOOQ['#FZ'#FZO!)[QlO,5;tOOQ!0Lf,5;y,5;yOOQ!0Lf,5;z,5;zOOQ!0Lf,5;|,5;|O%[QlO'#IpO!+_Q!0LrO,5<iO%[QlO,5;eO!&zQMhO,5;eO!+|QMhO,5;eO!-nQMhO'#E^O%[QlO,5;wOOQ!0Lf,5;{,5;{O!-uQ,UO'#FjO!.rQ,UO'#KXO!.^Q,UO'#KXO!.yQ,UO'#KXOOQO'#KX'#KXO!/_Q,UO,5<SOOOW,5<`,5<`O!/pQlO'#FvOOOW'#Io'#IoO7VO7dO,5<QO!/wQ,UO'#FxOOQ!0Lf,5<Q,5<QO!0hQ$IUO'#CyOOQ!0Lh'#C}'#C}O!0{O#@ItO'#DRO!1iQMjO,5<eO!1pQ`O,5<hO!3YQ(CWO'#GXO!3jQ`O'#GYO!3oQ`O'#GYO!5_Q(CWO'#G^O!6dQpO'#GbOOQO'#Gn'#GnO!,TQMhO'#GmOOQO'#Gp'#GpO!,TQMhO'#GoO!7VQ$IUO'#JlOOQ!0Lh'#Jl'#JlO!7aQ`O'#JkO!7oQ`O'#JjO!7wQ`O'#CuOOQ!0Lh'#C{'#C{O!8YQ`O'#C}OOQ!0Lh'#DV'#DVOOQ!0Lh'#DX'#DXO!8_Q`O,5<eO1SQ`O'#DZO!,TQMhO'#GPO!,TQMhO'#GRO!8gQ`O'#GTO!8lQ`O'#GUO!3oQ`O'#G[O!,TQMhO'#GaO<]Q`O'#JkO!8qQ`O'#EqO!9`Q`O,5<gOOQ!0Lb'#Cr'#CrO!9hQ`O'#ErO!:bQpO'#EsOOQ!0Lb'#KR'#KRO!:iQ!0LrO'#KaO9uQ!0LrO,5=cO`QlO,5>tOOQ['#Jh'#JhOOQ[,5>u,5>uOOQ[-E<]-E<]O!<hQ!0MxO,5:bO!:]QpO,5:`O!?RQ!0MxO,5:jO%[QlO,5:jO!AiQ!0MxO,5:lOOQO,5@z,5@zO!BYQMhO,5=_O!BhQ!0LrO'#JiO9`Q`O'#JiO!ByQ!0LrO,59ZO!CUQpO,59ZO!C^QMhO,59ZO:dQMhO,59ZO!CiQ`O,5;ZO!CqQ`O'#HbO!DVQ`O'#KdO%[QlO,5;}O!:]QpO,5<PO!D_Q`O,5=zO!DdQ`O,5=zO!DiQ`O,5=zO!DwQ`O,5=zO9uQ!0LrO,5=zO<]Q`O,5=jOOQO'#Cy'#CyO!EOQpO,5=gO!EWQMhO,5=hO!EcQ`O,5=jO!EhQ!bO,5=mO!EpQ`O'#K`O?YQ`O'#HWO9kQ`O'#HYO!EuQ`O'#HYO:dQMhO'#H[O!EzQ`O'#H[OOQ[,5=p,5=pO!FPQ`O'#H]O!FbQ`O'#CoO!FgQ`O,59PO!FqQ`O,59PO!HvQlO,59POOQ[,59P,59PO!IWQ!0LrO,59PO%[QlO,59PO!KcQlO'#HeOOQ['#Hf'#HfOOQ['#Hg'#HgO`QlO,5=}O!KyQ`O,5=}O`QlO,5>TO`QlO,5>VO!LOQ`O,5>XO`QlO,5>ZO!LTQ`O,5>^O!LYQlO,5>dOOQ[,5>j,5>jO%[QlO,5>jO9uQ!0LrO,5>lOOQ[,5>n,5>nO#!dQ`O,5>nOOQ[,5>p,5>pO#!dQ`O,5>pOOQ[,5>r,5>rO##QQpO'#D_O%[QlO'#JvO##sQpO'#JvO##}QpO'#DmO#$`QpO'#DmO#&qQlO'#DmO#&xQ`O'#JuO#'QQ`O,5:WO#'VQ`O'#EtO#'eQ`O'#KUO#'mQ`O,5;_O#'rQpO'#DmO#(PQpO'#EVOOQ!0Lf,5:o,5:oO%[QlO,5:oO#(WQ`O,5:oO?YQ`O,5;YO!CUQpO,5;YO!C^QMhO,5;YO:dQMhO,5;YO#(`Q`O,5@bO#(eQ07dO,5:sOOQO-E<f-E<fO#)kQ!0MSO,5;RODWQpO,5:rO#)uQpO,5:rODWQpO,5;RO!ByQ!0LrO,5:rOOQ!0Lb'#Ej'#EjOOQO,5;R,5;RO%[QlO,5;RO#*SQ!0LrO,5;RO#*_Q!0LrO,5;RO!CUQpO,5:rOOQO,5;X,5;XO#*mQ!0LrO,5;RPOOO'#I^'#I^P#+RO&2DjO,58|POOO,58|,58|OOOO-E<^-E<^OOQ!0Lh1G.p1G.pOOOO-E<_-E<_OOOO,59},59}O#+^Q!bO,59}OOOO-E<a-E<aOOQ!0Lf1G/g1G/gO#+cQ!fO,5?OO+}QlO,5?OOOQO,5?U,5?UO#+mQlO'#IdOOQO-E<b-E<bO#+zQ`O,5@`O#,SQ!fO,5@`O#,ZQ`O,5@nOOQ!0Lf1G/m1G/mO%[QlO,5@oO#,cQ`O'#IjOOQO-E<h-E<hO#,ZQ`O,5@nOOQ!0Lb1G0x1G0xOOQ!0Ln1G/x1G/xOOQ!0Ln1G0Y1G0YO%[QlO,5@lO#,wQ!0LrO,5@lO#-YQ!0LrO,5@lO#-aQ`O,5@kO9eQ`O,5@kO#-iQ`O,5@kO#-wQ`O'#ImO#-aQ`O,5@kOOQ!0Lb1G0w1G0wO!(tQpO,5:uO!)PQpO,5:uOOQS,5:w,5:wO#.iQdO,5:wO#.qQMhO1G2yO9kQ`O1G2yOOQ!0Lf1G0u1G0uO#/PQ!0MxO1G0uO#0UQ!0MvO,5;VOOQ!0Lh'#GW'#GWO#0rQ!0MzO'#JlO!$wQlO1G0uO#2}Q!fO'#JwO%[QlO'#JwO#3XQ`O,5:eOOQ!0Lh'#D_'#D_OOQ!0Lf1G1O1G1OO%[QlO1G1OOOQ!0Lf1G1f1G1fO#3^Q`O1G1OO#5rQ!0MxO1G1PO#5yQ!0MxO1G1PO#8aQ!0MxO1G1PO#8hQ!0MxO1G1PO#;OQ!0MxO1G1PO#=fQ!0MxO1G1PO#=mQ!0MxO1G1PO#=tQ!0MxO1G1PO#@[Q!0MxO1G1PO#@cQ!0MxO1G1PO#BpQ?MtO'#CiO#DkQ?MtO1G1`O#DrQ?MtO'#JsO#EVQ!0MxO,5?[OOQ!0Lb-E<n-E<nO#GdQ!0MxO1G1PO#HaQ!0MzO1G1POOQ!0Lf1G1P1G1PO#IdQMjO'#J|O#InQ`O,5:xO#IsQ!0MxO1G1cO#JgQ,UO,5<WO#JoQ,UO,5<XO#JwQ,UO'#FoO#K`Q`O'#FnOOQO'#KY'#KYOOQO'#In'#InO#KeQ,UO1G1nOOQ!0Lf1G1n1G1nOOOW1G1y1G1yO#KvQ?MtO'#JrO#LQQ`O,5<bO!)[QlO,5<bOOOW-E<m-E<mOOQ!0Lf1G1l1G1lO#LVQpO'#KXOOQ!0Lf,5<d,5<dO#L_QpO,5<dO#LdQMhO'#DTOOOO'#Ib'#IbO#LkO#@ItO,59mOOQ!0Lh,59m,59mO%[QlO1G2PO!8lQ`O'#IrO#LvQ`O,5<zOOQ!0Lh,5<w,5<wO!,TQMhO'#IuO#MdQMjO,5=XO!,TQMhO'#IwO#NVQMjO,5=ZO!&zQMhO,5=]OOQO1G2S1G2SO#NaQ!dO'#CrO#NtQ(CWO'#ErO$ |QpO'#GbO$!dQ!dO,5<sO$!kQ`O'#K[O9eQ`O'#K[O$!yQ`O,5<uO$#aQ!dO'#C{O!,TQMhO,5<tO$#kQ`O'#GZO$$PQ`O,5<tO$$UQ!dO'#GWO$$cQ!dO'#K]O$$mQ`O'#K]O!&zQMhO'#K]O$$rQ`O,5<xO$$wQlO'#JvO$%RQpO'#GcO#$`QpO'#GcO$%dQ`O'#GgO!3oQ`O'#GkO$%iQ!0LrO'#ItO$%tQpO,5<|OOQ!0Lp,5<|,5<|O$%{QpO'#GcO$&YQpO'#GdO$&kQpO'#GdO$&pQMjO,5=XO$'QQMjO,5=ZOOQ!0Lh,5=^,5=^O!,TQMhO,5@VO!,TQMhO,5@VO$'bQ`O'#IyO$'vQ`O,5@UO$(OQ`O,59aOOQ!0Lh,59i,59iO$(TQ`O,5@VO$)TQ$IYO,59uOOQ!0Lh'#Jp'#JpO$)vQMjO,5<kO$*iQMjO,5<mO@zQ`O,5<oOOQ!0Lh,5<p,5<pO$*sQ`O,5<vO$*xQMjO,5<{O$+YQ`O'#KPO!$wQlO1G2RO$+_Q`O1G2RO9eQ`O'#KSO9eQ`O'#EtO%[QlO'#EtO9eQ`O'#I{O$+dQ!0LrO,5@{OOQ[1G2}1G2}OOQ[1G4`1G4`OOQ!0Lf1G/|1G/|OOQ!0Lf1G/z1G/zO$-fQ!0MxO1G0UOOQ[1G2y1G2yO!&zQMhO1G2yO%[QlO1G2yO#.tQ`O1G2yO$/jQMhO'#EkOOQ!0Lb,5@T,5@TO$/wQ!0LrO,5@TOOQ[1G.u1G.uO!ByQ!0LrO1G.uO!CUQpO1G.uO!C^QMhO1G.uO$0YQ`O1G0uO$0_Q`O'#CiO$0jQ`O'#KeO$0rQ`O,5=|O$0wQ`O'#KeO$0|Q`O'#KeO$1[Q`O'#JRO$1jQ`O,5AOO$1rQ!fO1G1iOOQ!0Lf1G1k1G1kO9kQ`O1G3fO@zQ`O1G3fO$1yQ`O1G3fO$2OQ`O1G3fO!DiQ`O1G3fO9uQ!0LrO1G3fOOQ[1G3f1G3fO!EcQ`O1G3UO!&zQMhO1G3RO$2TQ`O1G3ROOQ[1G3S1G3SO!&zQMhO1G3SO$2YQ`O1G3SO$2bQpO'#HQOOQ[1G3U1G3UO!6_QpO'#I}O!EhQ!bO1G3XOOQ[1G3X1G3XOOQ[,5=r,5=rO$2jQMhO,5=tO9kQ`O,5=tO$%dQ`O,5=vO9`Q`O,5=vO!CUQpO,5=vO!C^QMhO,5=vO:dQMhO,5=vO$2xQ`O'#KcO$3TQ`O,5=wOOQ[1G.k1G.kO$3YQ!0LrO1G.kO@zQ`O1G.kO$3eQ`O1G.kO9uQ!0LrO1G.kO$5mQ!fO,5AQO$5zQ`O,5AQO9eQ`O,5AQO$6VQlO,5>PO$6^Q`O,5>POOQ[1G3i1G3iO`QlO1G3iOOQ[1G3o1G3oOOQ[1G3q1G3qO?TQ`O1G3sO$6cQlO1G3uO$:gQlO'#HtOOQ[1G3x1G3xO$:tQ`O'#HzO?YQ`O'#H|OOQ[1G4O1G4OO$:|QlO1G4OO9uQ!0LrO1G4UOOQ[1G4W1G4WOOQ!0Lb'#G_'#G_O9uQ!0LrO1G4YO9uQ!0LrO1G4[O$?TQ`O,5@bO!)[QlO,5;`O9eQ`O,5;`O?YQ`O,5:XO!)[QlO,5:XO!CUQpO,5:XO$?YQ?MtO,5:XOOQO,5;`,5;`O$?dQpO'#IeO$?zQ`O,5@aOOQ!0Lf1G/r1G/rO$@SQpO'#IkO$@^Q`O,5@pOOQ!0Lb1G0y1G0yO#$`QpO,5:XOOQO'#Ig'#IgO$@fQpO,5:qOOQ!0Ln,5:q,5:qO#(ZQ`O1G0ZOOQ!0Lf1G0Z1G0ZO%[QlO1G0ZOOQ!0Lf1G0t1G0tO?YQ`O1G0tO!CUQpO1G0tO!C^QMhO1G0tOOQ!0Lb1G5|1G5|O!ByQ!0LrO1G0^OOQO1G0m1G0mO%[QlO1G0mO$@mQ!0LrO1G0mO$@xQ!0LrO1G0mO!CUQpO1G0^ODWQpO1G0^O$AWQ!0LrO1G0mOOQO1G0^1G0^O$AlQ!0MxO1G0mPOOO-E<[-E<[POOO1G.h1G.hOOOO1G/i1G/iO$AvQ!bO,5<iO$BOQ!fO1G4jOOQO1G4p1G4pO%[QlO,5?OO$BYQ`O1G5zO$BbQ`O1G6YO$BjQ!fO1G6ZO9eQ`O,5?UO$BtQ!0MxO1G6WO%[QlO1G6WO$CUQ!0LrO1G6WO$CgQ`O1G6VO$CgQ`O1G6VO9eQ`O1G6VO$CoQ`O,5?XO9eQ`O,5?XOOQO,5?X,5?XO$DTQ`O,5?XO$+YQ`O,5?XOOQO-E<k-E<kOOQS1G0a1G0aOOQS1G0c1G0cO#.lQ`O1G0cOOQ[7+(e7+(eO!&zQMhO7+(eO%[QlO7+(eO$DcQ`O7+(eO$DnQMhO7+(eO$D|Q!0MzO,5=XO$GXQ!0MzO,5=ZO$IdQ!0MzO,5=XO$KuQ!0MzO,5=ZO$NWQ!0MzO,59uO%!]Q!0MzO,5<kO%$hQ!0MzO,5<mO%&sQ!0MzO,5<{OOQ!0Lf7+&a7+&aO%)UQ!0MxO7+&aO%)xQlO'#IfO%*VQ`O,5@cO%*_Q!fO,5@cOOQ!0Lf1G0P1G0PO%*iQ`O7+&jOOQ!0Lf7+&j7+&jO%*nQ?MtO,5:fO%[QlO7+&zO%*xQ?MtO,5:bO%+VQ?MtO,5:jO%+aQ?MtO,5:lO%+kQMhO'#IiO%+uQ`O,5@hOOQ!0Lh1G0d1G0dOOQO1G1r1G1rOOQO1G1s1G1sO%+}Q!jO,5<ZO!)[QlO,5<YOOQO-E<l-E<lOOQ!0Lf7+'Y7+'YOOOW7+'e7+'eOOOW1G1|1G1|O%,YQ`O1G1|OOQ!0Lf1G2O1G2OOOOO,59o,59oO%,_Q!dO,59oOOOO-E<`-E<`OOQ!0Lh1G/X1G/XO%,fQ!0MxO7+'kOOQ!0Lh,5?^,5?^O%-YQMhO1G2fP%-aQ`O'#IrPOQ!0Lh-E<p-E<pO%-}QMjO,5?aOOQ!0Lh-E<s-E<sO%.pQMjO,5?cOOQ!0Lh-E<u-E<uO%.zQ!dO1G2wO%/RQ!dO'#CrO%/iQMhO'#KSO$$wQlO'#JvOOQ!0Lh1G2_1G2_O%/sQ`O'#IqO%0[Q`O,5@vO%0[Q`O,5@vO%0dQ`O,5@vO%0oQ`O,5@vOOQO1G2a1G2aO%0}QMjO1G2`O$+YQ`O'#K[O!,TQMhO1G2`O%1_Q(CWO'#IsO%1lQ`O,5@wO!&zQMhO,5@wO%1tQ!dO,5@wOOQ!0Lh1G2d1G2dO%4UQ!fO'#CiO%4`Q`O,5=POOQ!0Lb,5<},5<}O%4hQpO,5<}OOQ!0Lb,5=O,5=OOCwQ`O,5<}O%4sQpO,5<}OOQ!0Lb,5=R,5=RO$+YQ`O,5=VOOQO,5?`,5?`OOQO-E<r-E<rOOQ!0Lp1G2h1G2hO#$`QpO,5<}O$$wQlO,5=PO%5RQ`O,5=OO%5^QpO,5=OO!,TQMhO'#IuO%6WQMjO1G2sO!,TQMhO'#IwO%6yQMjO1G2uO%7TQMjO1G5qO%7_QMjO1G5qOOQO,5?e,5?eOOQO-E<w-E<wOOQO1G.{1G.{O!,TQMhO1G5qO!,TQMhO1G5qO!:]QpO,59wO%[QlO,59wOOQ!0Lh,5<j,5<jO%7lQ`O1G2ZO!,TQMhO1G2bO%7qQ!0MxO7+'mOOQ!0Lf7+'m7+'mO!$wQlO7+'mO%8eQ`O,5;`OOQ!0Lb,5?g,5?gOOQ!0Lb-E<y-E<yO%8jQ!dO'#K^O#(ZQ`O7+(eO4UQ!fO7+(eO$DfQ`O7+(eO%8tQ!0MvO'#CiO%9XQ!0MvO,5=SO%9lQ`O,5=SO%9tQ`O,5=SOOQ!0Lb1G5o1G5oOOQ[7+$a7+$aO!ByQ!0LrO7+$aO!CUQpO7+$aO!$wQlO7+&aO%9yQ`O'#JQO%:bQ`O,5APOOQO1G3h1G3hO9kQ`O,5APO%:bQ`O,5APO%:jQ`O,5APOOQO,5?m,5?mOOQO-E=P-E=POOQ!0Lf7+'T7+'TO%:oQ`O7+)QO9uQ!0LrO7+)QO9kQ`O7+)QO@zQ`O7+)QO%:tQ`O7+)QOOQ[7+)Q7+)QOOQ[7+(p7+(pO%:yQ!0MvO7+(mO!&zQMhO7+(mO!E^Q`O7+(nOOQ[7+(n7+(nO!&zQMhO7+(nO%;TQ`O'#KbO%;`Q`O,5=lOOQO,5?i,5?iOOQO-E<{-E<{OOQ[7+(s7+(sO%<rQpO'#HZOOQ[1G3`1G3`O!&zQMhO1G3`O%[QlO1G3`O%<yQ`O1G3`O%=UQMhO1G3`O9uQ!0LrO1G3bO$%dQ`O1G3bO9`Q`O1G3bO!CUQpO1G3bO!C^QMhO1G3bO%=dQ`O'#JPO%=xQ`O,5@}O%>QQpO,5@}OOQ!0Lb1G3c1G3cOOQ[7+$V7+$VO@zQ`O7+$VO9uQ!0LrO7+$VO%>]Q`O7+$VO%[QlO1G6lO%[QlO1G6mO%>bQ!0LrO1G6lO%>lQlO1G3kO%>sQ`O1G3kO%>xQlO1G3kOOQ[7+)T7+)TO9uQ!0LrO7+)_O`QlO7+)aOOQ['#Kh'#KhOOQ['#JS'#JSO%?PQlO,5>`OOQ[,5>`,5>`O%[QlO'#HuO%?^Q`O'#HwOOQ[,5>f,5>fO9eQ`O,5>fOOQ[,5>h,5>hOOQ[7+)j7+)jOOQ[7+)p7+)pOOQ[7+)t7+)tOOQ[7+)v7+)vO%?cQpO1G5|O%?}Q?MtO1G0zO%@XQ`O1G0zOOQO1G/s1G/sO%@dQ?MtO1G/sO?YQ`O1G/sO!)[QlO'#DmOOQO,5?P,5?POOQO-E<c-E<cOOQO,5?V,5?VOOQO-E<i-E<iO!CUQpO1G/sOOQO-E<e-E<eOOQ!0Ln1G0]1G0]OOQ!0Lf7+%u7+%uO#(ZQ`O7+%uOOQ!0Lf7+&`7+&`O?YQ`O7+&`O!CUQpO7+&`OOQO7+%x7+%xO$AlQ!0MxO7+&XOOQO7+&X7+&XO%[QlO7+&XO%@nQ!0LrO7+&XO!ByQ!0LrO7+%xO!CUQpO7+%xO%@yQ!0LrO7+&XO%AXQ!0MxO7++rO%[QlO7++rO%AiQ`O7++qO%AiQ`O7++qOOQO1G4s1G4sO9eQ`O1G4sO%AqQ`O1G4sOOQS7+%}7+%}O#(ZQ`O<<LPO4UQ!fO<<LPO%BPQ`O<<LPOOQ[<<LP<<LPO!&zQMhO<<LPO%[QlO<<LPO%BXQ`O<<LPO%BdQ!0MzO,5?aO%DoQ!0MzO,5?cO%FzQ!0MzO1G2`O%I]Q!0MzO1G2sO%KhQ!0MzO1G2uO%MsQ!fO,5?QO%[QlO,5?QOOQO-E<d-E<dO%M}Q`O1G5}OOQ!0Lf<<JU<<JUO%NVQ?MtO1G0uO&!^Q?MtO1G1PO&!eQ?MtO1G1PO&$fQ?MtO1G1PO&$mQ?MtO1G1PO&&nQ?MtO1G1PO&(oQ?MtO1G1PO&(vQ?MtO1G1PO&(}Q?MtO1G1PO&+OQ?MtO1G1PO&+VQ?MtO1G1PO&+^Q!0MxO<<JfO&-UQ?MtO1G1PO&.RQ?MvO1G1PO&/UQ?MvO'#JlO&1[Q?MtO1G1cO&1iQ?MtO1G0UO&1sQMjO,5?TOOQO-E<g-E<gO!)[QlO'#FqOOQO'#KZ'#KZOOQO1G1u1G1uO&1}Q`O1G1tO&2SQ?MtO,5?[OOOW7+'h7+'hOOOO1G/Z1G/ZO&2^Q!dO1G4xOOQ!0Lh7+(Q7+(QP!&zQMhO,5?^O!,TQMhO7+(cO&2eQ`O,5?]O9eQ`O,5?]O$+YQ`O,5?]OOQO-E<o-E<oO&2sQ`O1G6bO&2sQ`O1G6bO&2{Q`O1G6bO&3WQMjO7+'zO&3hQ!dO,5?_O&3rQ`O,5?_O!&zQMhO,5?_OOQO-E<q-E<qO&3wQ!dO1G6cO&4RQ`O1G6cO&4ZQ`O1G2kO!&zQMhO1G2kOOQ!0Lb1G2i1G2iOOQ!0Lb1G2j1G2jO%4hQpO1G2iO!CUQpO1G2iOCwQ`O1G2iOOQ!0Lb1G2q1G2qO&4`QpO1G2iO&4nQ`O1G2kO$+YQ`O1G2jOCwQ`O1G2jO$$wQlO1G2kO&4vQ`O1G2jO&5jQMjO,5?aOOQ!0Lh-E<t-E<tO&6]QMjO,5?cOOQ!0Lh-E<v-E<vO!,TQMhO7++]O&6gQMjO7++]O&6qQMjO7++]OOQ!0Lh1G/c1G/cO&7OQ`O1G/cOOQ!0Lh7+'u7+'uO&7TQMjO7+'|O&7eQ!0MxO<<KXOOQ!0Lf<<KX<<KXO&8XQ`O1G0zO!&zQMhO'#IzO&8^Q`O,5@xO&:`Q!fO<<LPO!&zQMhO1G2nO&:gQ!0LrO1G2nOOQ[<<G{<<G{O!ByQ!0LrO<<G{O&:xQ!0MxO<<I{OOQ!0Lf<<I{<<I{OOQO,5?l,5?lO&;lQ`O,5?lO&;qQ`O,5?lOOQO-E=O-E=OO&<PQ`O1G6kO&<PQ`O1G6kO9kQ`O1G6kO@zQ`O<<LlOOQ[<<Ll<<LlO&<XQ`O<<LlO9uQ!0LrO<<LlO9kQ`O<<LlOOQ[<<LX<<LXO%:yQ!0MvO<<LXOOQ[<<LY<<LYO!E^Q`O<<LYO&<^QpO'#I|O&<iQ`O,5@|O!)[QlO,5@|OOQ[1G3W1G3WOOQO'#JO'#JOO9uQ!0LrO'#JOO&<qQpO,5=uOOQ[,5=u,5=uO&<xQpO'#EgO&=PQpO'#GeO&=UQ`O7+(zO&=ZQ`O7+(zOOQ[7+(z7+(zO!&zQMhO7+(zO%[QlO7+(zO&=cQ`O7+(zOOQ[7+(|7+(|O9uQ!0LrO7+(|O$%dQ`O7+(|O9`Q`O7+(|O!CUQpO7+(|O&=nQ`O,5?kOOQO-E<}-E<}OOQO'#H^'#H^O&=yQ`O1G6iO9uQ!0LrO<<GqOOQ[<<Gq<<GqO@zQ`O<<GqO&>RQ`O7+,WO&>WQ`O7+,XO%[QlO7+,WO%[QlO7+,XOOQ[7+)V7+)VO&>]Q`O7+)VO&>bQlO7+)VO&>iQ`O7+)VOOQ[<<Ly<<LyOOQ[<<L{<<L{OOQ[-E=Q-E=QOOQ[1G3z1G3zO&>nQ`O,5>aOOQ[,5>c,5>cO&>sQ`O1G4QO9eQ`O7+&fO!)[QlO7+&fOOQO7+%_7+%_O&>xQ?MtO1G6ZO?YQ`O7+%_OOQ!0Lf<<Ia<<IaOOQ!0Lf<<Iz<<IzO?YQ`O<<IzOOQO<<Is<<IsO$AlQ!0MxO<<IsO%[QlO<<IsOOQO<<Id<<IdO!ByQ!0LrO<<IdO&?SQ!0LrO<<IsO&?_Q!0MxO<= ^O&?oQ`O<= ]OOQO7+*_7+*_O9eQ`O7+*_OOQ[ANAkANAkO&?wQ!fOANAkO!&zQMhOANAkO#(ZQ`OANAkO4UQ!fOANAkO&@OQ`OANAkO%[QlOANAkO&@WQ!0MzO7+'zO&BiQ!0MzO,5?aO&DtQ!0MzO,5?cO&GPQ!0MzO7+'|O&IbQ!fO1G4lO&IlQ?MtO7+&aO&KpQ?MvO,5=XO&MwQ?MvO,5=ZO&NXQ?MvO,5=XO&NiQ?MvO,5=ZO&NyQ?MvO,59uO'#PQ?MvO,5<kO'%SQ?MvO,5<mO''hQ?MvO,5<{O')^Q?MtO7+'kO')kQ?MtO7+'mO')xQ`O,5<]OOQO7+'`7+'`OOQ!0Lh7+*d7+*dO')}QMjO<<K}OOQO1G4w1G4wO'*UQ`O1G4wO'*aQ`O1G4wO'*oQ`O7++|O'*oQ`O7++|O!&zQMhO1G4yO'*wQ!dO1G4yO'+RQ`O7++}O'+ZQ`O7+(VO'+fQ!dO7+(VOOQ!0Lb7+(T7+(TOOQ!0Lb7+(U7+(UO!CUQpO7+(TOCwQ`O7+(TO'+pQ`O7+(VO!&zQMhO7+(VO$+YQ`O7+(UO'+uQ`O7+(VOCwQ`O7+(UO'+}QMjO<<NwO!,TQMhO<<NwOOQ!0Lh7+$}7+$}O',XQ!dO,5?fOOQO-E<x-E<xO',cQ!0MvO7+(YO!&zQMhO7+(YOOQ[AN=gAN=gO9kQ`O1G5WOOQO1G5W1G5WO',sQ`O1G5WO',xQ`O7+,VO',xQ`O7+,VO9uQ!0LrOANBWO@zQ`OANBWOOQ[ANBWANBWO'-QQ`OANBWOOQ[ANAsANAsOOQ[ANAtANAtO'-VQ`O,5?hOOQO-E<z-E<zO'-bQ?MtO1G6hOOQO,5?j,5?jOOQO-E<|-E<|OOQ[1G3a1G3aO'-lQ`O,5=POOQ[<<Lf<<LfO!&zQMhO<<LfO&=UQ`O<<LfO'-qQ`O<<LfO%[QlO<<LfOOQ[<<Lh<<LhO9uQ!0LrO<<LhO$%dQ`O<<LhO9`Q`O<<LhO'-yQpO1G5VO'.UQ`O7+,TOOQ[AN=]AN=]O9uQ!0LrOAN=]OOQ[<= r<= rOOQ[<= s<= sO'.^Q`O<= rO'.cQ`O<= sOOQ[<<Lq<<LqO'.hQ`O<<LqO'.mQlO<<LqOOQ[1G3{1G3{O?YQ`O7+)lO'.tQ`O<<JQO'/PQ?MtO<<JQOOQO<<Hy<<HyOOQ!0LfAN?fAN?fOOQOAN?_AN?_O$AlQ!0MxOAN?_OOQOAN?OAN?OO%[QlOAN?_OOQO<<My<<MyOOQ[G27VG27VO!&zQMhOG27VO#(ZQ`OG27VO'/ZQ!fOG27VO4UQ!fOG27VO'/bQ`OG27VO'/jQ?MtO<<JfO'/wQ?MvO1G2`O'1mQ?MvO,5?aO'3pQ?MvO,5?cO'5sQ?MvO1G2sO'7vQ?MvO1G2uO'9yQ?MtO<<KXO':WQ?MtO<<I{OOQO1G1w1G1wO!,TQMhOANAiOOQO7+*c7+*cO':eQ`O7+*cO':pQ`O<= hO':xQ!dO7+*eOOQ!0Lb<<Kq<<KqO$+YQ`O<<KqOCwQ`O<<KqO';SQ`O<<KqO!&zQMhO<<KqOOQ!0Lb<<Ko<<KoO!CUQpO<<KoO';_Q!dO<<KqOOQ!0Lb<<Kp<<KpO';iQ`O<<KqO!&zQMhO<<KqO$+YQ`O<<KpO';nQMjOANDcO';xQ!0MvO<<KtOOQO7+*r7+*rO9kQ`O7+*rO'<YQ`O<= qOOQ[G27rG27rO9uQ!0LrOG27rO@zQ`OG27rO!)[QlO1G5SO'<bQ`O7+,SO'<jQ`O1G2kO&=UQ`OANBQOOQ[ANBQANBQO!&zQMhOANBQO'<oQ`OANBQOOQ[ANBSANBSO9uQ!0LrOANBSO$%dQ`OANBSOOQO'#H_'#H_OOQO7+*q7+*qOOQ[G22wG22wOOQ[ANE^ANE^OOQ[ANE_ANE_OOQ[ANB]ANB]O'<wQ`OANB]OOQ[<<MW<<MWO!)[QlOAN?lOOQOG24yG24yO$AlQ!0MxOG24yO#(ZQ`OLD,qOOQ[LD,qLD,qO!&zQMhOLD,qO'<|Q!fOLD,qO'=TQ?MvO7+'zO'>yQ?MvO,5?aO'@|Q?MvO,5?cO'CPQ?MvO7+'|O'DuQMjOG27TOOQO<<M}<<M}OOQ!0LbANA]ANA]O$+YQ`OANA]OCwQ`OANA]O'EVQ!dOANA]OOQ!0LbANAZANAZO'E^Q`OANA]O!&zQMhOANA]O'EiQ!dOANA]OOQ!0LbANA[ANA[OOQO<<N^<<N^OOQ[LD-^LD-^O9uQ!0LrOLD-^O'EsQ?MtO7+*nOOQO'#Gf'#GfOOQ[G27lG27lO&=UQ`OG27lO!&zQMhOG27lOOQ[G27nG27nO9uQ!0LrOG27nOOQ[G27wG27wO'E}Q?MtOG25WOOQOLD*eLD*eOOQ[!$(!]!$(!]O#(ZQ`O!$(!]O!&zQMhO!$(!]O'FXQ!0MzOG27TOOQ!0LbG26wG26wO$+YQ`OG26wO'HjQ`OG26wOCwQ`OG26wO'HuQ!dOG26wO!&zQMhOG26wOOQ[!$(!x!$(!xOOQ[LD-WLD-WO&=UQ`OLD-WOOQ[LD-YLD-YOOQ[!)9Ew!)9EwO#(ZQ`O!)9EwOOQ!0LbLD,cLD,cO$+YQ`OLD,cOCwQ`OLD,cO'H|Q`OLD,cO'IXQ!dOLD,cOOQ[!$(!r!$(!rOOQ[!.K;c!.K;cO'I`Q?MvOG27TOOQ!0Lb!$( }!$( }O$+YQ`O!$( }OCwQ`O!$( }O'KUQ`O!$( }OOQ!0Lb!)9Ei!)9EiO$+YQ`O!)9EiOCwQ`O!)9EiOOQ!0Lb!.K;T!.K;TO$+YQ`O!.K;TOOQ!0Lb!4/0o!4/0oO!)[QlO'#DzO1PQ`O'#EXO'KaQ!fO'#JrO'KhQ!L^O'#DvO'KoQlO'#EOO'KvQ!fO'#CiO'N^Q!fO'#CiO!)[QlO'#EQO'NnQlO,5;ZO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO'#IpO(!qQ`O,5<iO!)[QlO,5;eO(!yQMhO,5;eO($dQMhO,5;eO!)[QlO,5;wO!&zQMhO'#GmO(!yQMhO'#GmO!&zQMhO'#GoO(!yQMhO'#GoO1SQ`O'#DZO1SQ`O'#DZO!&zQMhO'#GPO(!yQMhO'#GPO!&zQMhO'#GRO(!yQMhO'#GRO!&zQMhO'#GaO(!yQMhO'#GaO!)[QlO,5:jO($kQpO'#D_O($uQpO'#JvO!)[QlO,5@oO'NnQlO1G0uO(%PQ?MtO'#CiO!)[QlO1G2PO!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO(%ZQ!dO'#CrO!&zQMhO,5<tO(!yQMhO,5<tO'NnQlO1G2RO!)[QlO7+&zO!&zQMhO1G2`O(!yQMhO1G2`O!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO!&zQMhO1G2bO(!yQMhO1G2bO'NnQlO7+'mO'NnQlO7+&aO!&zQMhOANAiO(!yQMhOANAiO(%nQ`O'#EoO(%sQ`O'#EoO(%{Q`O'#F]O(&QQ`O'#EyO(&VQ`O'#KTO(&bQ`O'#KRO(&mQ`O,5;ZO(&rQMjO,5<eO(&yQ`O'#GYO('OQ`O'#GYO('TQ`O,5<eO(']Q`O,5<gO('eQ`O,5;ZO('mQ?MtO1G1`O('tQ`O,5<tO('yQ`O,5<tO((OQ`O,5<vO((TQ`O,5<vO((YQ`O1G2RO((_Q`O1G0uO((dQMjO<<K}O((kQMjO<<K}O((rQMhO'#F|O9`Q`O'#F{OAuQ`O'#EnO!)[QlO,5;tO!3oQ`O'#GYO!3oQ`O'#GYO!3oQ`O'#G[O!3oQ`O'#G[O!,TQMhO7+(cO!,TQMhO7+(cO%.zQ!dO1G2wO%.zQ!dO1G2wO!&zQMhO,5=]O!&zQMhO,5=]",
        stateData: "()x~O'|OS'}OSTOS(ORQ~OPYOQYOSfOY!VOaqOdzOeyOl!POpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!uwO!xxO!|]O$W|O$niO%h}O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO&W!WO&^!XO&`!YO&b!ZO&d![O&g!]O&m!^O&s!_O&u!`O&w!aO&y!bO&{!cO(TSO(VTO(YUO(aVO(o[O~OWtO~P`OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa!wOs!nO!S!oO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!xO#W!pO#X!pO#[!zO#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O(O!{O~OP]XR]X[]Xa]Xj]Xr]X!Q]X!S]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X'z]X(a]X(r]X(y]X(z]X~O!g%RX~P(qO_!}O(V#PO(W!}O(X#PO~O_#QO(X#PO(Y#PO(Z#QO~Ox#SO!U#TO(b#TO(c#VO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T<ZO(VTO(YUO(aVO(o[O~O![#ZO!]#WO!Y(hP!Y(vP~P+}O!^#cO~P`OPYOQYOSfOd!jOe!iOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(VTO(YUO(aVO(o[O~Op#mO![#iO!|]O#i#lO#j#iO(T<[O!k(sP~P.iO!l#oO(T#nO~O!x#sO!|]O%h#tO~O#k#uO~O!g#vO#k#uO~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!]$_O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa(fX'z(fX'w(fX!k(fX!Y(fX!_(fX%i(fX!g(fX~P1qO#S$dO#`$eO$Q$eOP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX!_(gX%i(gX~Oa(gX'z(gX'w(gX!Y(gX!k(gXv(gX!g(gX~P4UO#`$eO~O$]$hO$_$gO$f$mO~OSfO!_$nO$i$oO$k$qO~Oh%VOj%dOk%dOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T$sO(VTO(YUO(a$uO(y$}O(z%POg(^P~Ol%[O~P7eO!l%eO~O!S%hO!_%iO(T%gO~O!g%mO~Oa%nO'z%nO~O!Q%rO~P%[O(U!lO~P%[O%n%vO~P%[Oh%VO!l%eO(T%gO(U!lO~Oe%}O!l%eO(T%gO~Oj$RO~O!_&PO(T%gO(U!lO(VTO(YUO`)WP~O!Q&SO!l&RO%j&VO&T&WO~P;SO!x#sO~O%s&YO!S)SX!_)SX(T)SX~O(T&ZO~Ol!PO!u&`O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO~Od&eOe&dO!x&bO%h&cO%{&aO~P<bOd&hOeyOl!PO!_&gO!u&`O!xxO!|]O%h}O%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO~Ob&kO#`&nO%j&iO(U!lO~P=gO!l&oO!u&sO~O!l#oO~O!_XO~Oa%nO'x&{O'z%nO~Oa%nO'x'OO'z%nO~Oa%nO'x'QO'z%nO~O'w]X!Y]Xv]X!k]X&[]X!_]X%i]X!g]X~P(qO!b'_O!c'WO!d'WO(U!lO(VTO(YUO~Os'UO!S'TO!['XO(e'SO!^(iP!^(xP~P@nOn'bO!_'`O(T%gO~Oe'gO!l%eO(T%gO~O!Q&SO!l&RO~Os!nO!S!oO!|<VO#T!pO#U!pO#W!pO#X!pO(U!lO(VTO(YUO(e!mO(o!sO~O!b'mO!c'lO!d'lO#V!pO#['nO#]'nO~PBYOa%nOh%VO!g#vO!l%eO'z%nO(r'pO~O!p'tO#`'rO~PChOs!nO!S!oO(VTO(YUO(e!mO(o!sO~O!_XOs(mX!S(mX!b(mX!c(mX!d(mX!|(mX#T(mX#U(mX#V(mX#W(mX#X(mX#[(mX#](mX(U(mX(V(mX(Y(mX(e(mX(o(mX~O!c'lO!d'lO(U!lO~PDWO(P'xO(Q'xO(R'zO~O_!}O(V'|O(W!}O(X'|O~O_#QO(X'|O(Y'|O(Z#QO~Ov(OO~P%[Ox#SO!U#TO(b#TO(c(RO~O![(TO!Y'WX!Y'^X!]'WX!]'^X~P+}O!](VO!Y(hX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!](VO!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~O!Y(hX~PHRO!Y([O~O!Y(uX!](uX!g(uX!k(uX(r(uX~O#`(uX#k#dX!^(uX~PJUO#`(]O!Y(wX!](wX~O!](^O!Y(vX~O!Y(aO~O#`$eO~PJUO!^(bO~P`OR#zO!Q#yO!S#{O!l#xO(aVOP!na[!naj!nar!na!]!na!p!na#R!na#n!na#o!na#p!na#q!na#r!na#s!na#t!na#u!na#v!na#x!na#z!na#{!na(r!na(y!na(z!na~Oa!na'z!na'w!na!Y!na!k!nav!na!_!na%i!na!g!na~PKlO!k(cO~O!g#vO#`(dO(r'pO!](tXa(tX'z(tX~O!k(tX~PNXO!S%hO!_%iO!|]O#i(iO#j(hO(T%gO~O!](jO!k(sX~O!k(lO~O!S%hO!_%iO#j(hO(T%gO~OP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~O!g#vO!k(gX~P! uOR(nO!Q(mO!l#xO#S$dO!|!{a!S!{a~O!x!{a%h!{a!_!{a#i!{a#j!{a(T!{a~P!#vO!x(rO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~O#k(xO~O![(zO!k(kP~P%[O(e(|O(o[O~O!S)OO!l#xO(e(|O(o[O~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]$_Oa$qa'z$qa'w$qa!k$qa!Y$qa!_$qa%i$qa!g$qa~Ol)dO~P!&zOh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Og(pP~P!,TO!Q)iO!g)hO!_$^X$Z$^X$]$^X$_$^X$f$^X~O!g)hO!_({X$Z({X$]({X$_({X$f({X~O!Q)iO~P!.^O!Q)iO!_({X$Z({X$]({X$_({X$f({X~O!_)kO$Z)oO$])jO$_)jO$f)pO~O![)sO~P!)[O$]$hO$_$gO$f)wO~On$zX!Q$zX#S$zX'y$zX(y$zX(z$zX~OgmXg$zXnmX!]mX#`mX~P!0SOx)yO(b)zO(c)|O~On*VO!Q*OO'y*PO(y$}O(z%PO~Og)}O~P!1WOg*WO~Oh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S*YO!_*ZO!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op*`O![*^O(T*XO!k)OP~P!1uO#k*aO~O!l*bO~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T*dO(VTO(YUO(a$uO(y$}O(z%PO~O![*gO!Y)PP~P!3tOr*sOs!nO!S*iO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO(e!mO~O!^*pO~P!5iO#S$dOn(`X!Q(`X'y(`X(y(`X(z(`X!](`X#`(`X~Og(`X$O(`X~P!6kOn*xO#`*wOg(_X!](_X~O!]*yOg(^X~Oj%dOk%dOl%dO(T&ZOg(^P~Os*|O~Og)}O(T&ZO~O!l+SO~O(T(vO~Op+WO!S%hO![#iO!_%iO!|]O#i#lO#j#iO(T%gO!k(sP~O!g#vO#k+XO~O!S%hO![+ZO!](^O!_%iO(T%gO!Y(vP~Os'[O!S+]O![+[O(VTO(YUO(e(|O~O!^(xP~P!9|O!]+^Oa)TX'z)TX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa!ja!]!ja'z!ja'w!ja!Y!ja!k!jav!ja!_!ja%i!ja!g!ja~P!:tOR#zO!Q#yO!S#{O!l#xO(aVOP!ra[!raj!rar!ra!]!ra!p!ra#R!ra#n!ra#o!ra#p!ra#q!ra#r!ra#s!ra#t!ra#u!ra#v!ra#x!ra#z!ra#{!ra(r!ra(y!ra(z!ra~Oa!ra'z!ra'w!ra!Y!ra!k!rav!ra!_!ra%i!ra!g!ra~P!=[OR#zO!Q#yO!S#{O!l#xO(aVOP!ta[!taj!tar!ta!]!ta!p!ta#R!ta#n!ta#o!ta#p!ta#q!ta#r!ta#s!ta#t!ta#u!ta#v!ta#x!ta#z!ta#{!ta(r!ta(y!ta(z!ta~Oa!ta'z!ta'w!ta!Y!ta!k!tav!ta!_!ta%i!ta!g!ta~P!?rOh%VOn+gO!_'`O%i+fO~O!g+iOa(]X!_(]X'z(]X!](]X~Oa%nO!_XO'z%nO~Oh%VO!l%eO~Oh%VO!l%eO(T%gO~O!g#vO#k(xO~Ob+tO%j+uO(T+qO(VTO(YUO!^)XP~O!]+vO`)WX~O[+zO~O`+{O~O!_&PO(T%gO(U!lO`)WP~O%j,OO~P;SOh%VO#`,SO~Oh%VOn,VO!_$|O~O!_,XO~O!Q,ZO!_XO~O%n%vO~O!x,`O~Oe,eO~Ob,fO(T#nO(VTO(YUO!^)VP~Oe%}O~O%j!QO(T&ZO~P=gO[,kO`,jO~OPYOQYOSfOdzOeyOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!iuO!lZO!oYO!pYO!qYO!svO!xxO!|]O$niO%h}O(VTO(YUO(aVO(o[O~O!_!eO!u!gO$W!kO(T!dO~P!FyO`,jOa%nO'z%nO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa,pOl!OO!uwO%l!OO%m!OO%n!OO~P!IcO!l&oO~O&^,vO~O!_,xO~O&o,zO&q,{OP&laQ&laS&laY&laa&lad&lae&lal&lap&lar&las&lat&laz&la|&la!O&la!S&la!W&la!X&la!_&la!i&la!l&la!o&la!p&la!q&la!s&la!u&la!x&la!|&la$W&la$n&la%h&la%j&la%l&la%m&la%n&la%q&la%s&la%v&la%w&la%y&la&W&la&^&la&`&la&b&la&d&la&g&la&m&la&s&la&u&la&w&la&y&la&{&la'w&la(T&la(V&la(Y&la(a&la(o&la!^&la&e&lab&la&j&la~O(T-QO~Oh!eX!]!RX!^!RX!g!RX!g!eX!l!eX#`!RX~O!]!eX!^!eX~P#!iO!g-VO#`-UOh(jX!]#hX!^#hX!g(jX!l(jX~O!](jX!^(jX~P##[Oh%VO!g-XO!l%eO!]!aX!^!aX~Os!nO!S!oO(VTO(YUO(e!mO~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(VTO(YUO(aVO(o[O~O(T=QO~P#$qO!]-]O!^(iX~O!^-_O~O!g-VO#`-UO!]#hX!^#hX~O!]-`O!^(xX~O!^-bO~O!c-cO!d-cO(U!lO~P#$`O!^-fO~P'_On-iO!_'`O~O!Y-nO~Os!{a!b!{a!c!{a!d!{a#T!{a#U!{a#V!{a#W!{a#X!{a#[!{a#]!{a(U!{a(V!{a(Y!{a(e!{a(o!{a~P!#vO!p-sO#`-qO~PChO!c-uO!d-uO(U!lO~PDWOa%nO#`-qO'z%nO~Oa%nO!g#vO#`-qO'z%nO~Oa%nO!g#vO!p-sO#`-qO'z%nO(r'pO~O(P'xO(Q'xO(R-zO~Ov-{O~O!Y'Wa!]'Wa~P!:tO![.PO!Y'WX!]'WX~P%[O!](VO!Y(ha~O!Y(ha~PHRO!](^O!Y(va~O!S%hO![.TO!_%iO(T%gO!Y'^X!]'^X~O#`.VO!](ta!k(taa(ta'z(ta~O!g#vO~P#,wO!](jO!k(sa~O!S%hO!_%iO#j.ZO(T%gO~Op.`O!S%hO![.]O!_%iO!|]O#i._O#j.]O(T%gO!]'aX!k'aX~OR.dO!l#xO~Oh%VOn.gO!_'`O%i.fO~Oa#ci!]#ci'z#ci'w#ci!Y#ci!k#civ#ci!_#ci%i#ci!g#ci~P!:tOn>]O!Q*OO'y*PO(y$}O(z%PO~O#k#_aa#_a#`#_a'z#_a!]#_a!k#_a!_#_a!Y#_a~P#/sO#k(`XP(`XR(`X[(`Xa(`Xj(`Xr(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X'z(`X(a(`X(r(`X!k(`X!Y(`X'w(`Xv(`X!_(`X%i(`X!g(`X~P!6kO!].tO!k(kX~P!:tO!k.wO~O!Y.yO~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mia#mij#mir#mi!]#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#n#mi~P#3cO#n$OO~P#3cOP$[OR#zOr$aO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO[#mia#mij#mi!]#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#r#mi~P#6QO#r$QO~P#6QOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO(aVOa#mi!]#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#v#mi~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO(aVO(z#}Oa#mi!]#mi#z#mi#{#mi'z#mi(r#mi(y#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#x$UO~P#;VO#x#mi~P#;VO#v$SO~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO(aVO(y#|O(z#}Oa#mi!]#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#z#mi~P#={O#z$WO~P#={OP]XR]X[]Xj]Xr]X!Q]X!S]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X!]]X!^]X~O$O]X~P#@jOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO#z<gO#{<hO(aVO(r$YO(y#|O(z#}O~O$O.{O~P#BwO#S$dO#`<nO$Q<nO$O(gX!^(gX~P! uOa'da!]'da'z'da'w'da!k'da!Y'dav'da!_'da%i'da!g'da~P!:tO[#mia#mij#mir#mi!]#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO(y#mi(z#mi~P#EyOn>]O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P#EyO!]/POg(pX~P!1WOg/RO~Oa$Pi!]$Pi'z$Pi'w$Pi!Y$Pi!k$Piv$Pi!_$Pi%i$Pi!g$Pi~P!:tO$]/SO$_/SO~O$]/TO$_/TO~O!g)hO#`/UO!_$cX$Z$cX$]$cX$_$cX$f$cX~O![/VO~O!_)kO$Z/XO$])jO$_)jO$f/YO~O!]<iO!^(fX~P#BwO!^/ZO~O!g)hO$f({X~O$f/]O~Ov/^O~P!&zOx)yO(b)zO(c/aO~O!S/dO~O(y$}On%aa!Q%aa'y%aa(z%aa!]%aa#`%aa~Og%aa$O%aa~P#L{O(z%POn%ca!Q%ca'y%ca(y%ca!]%ca#`%ca~Og%ca$O%ca~P#MnO!]fX!gfX!kfX!k$zX(rfX~P!0SOp%WO![/mO!](^O(T/lO!Y(vP!Y)PP~P!1uOr*sO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO~Os<}O!S/nO![+[O!^*pO(e<|O!^(xP~P$ [O!k/oO~P#/sO!]/pO!g#vO(r'pO!k)OX~O!k/uO~OnoX!QoX'yoX(yoX(zoX~O!g#vO!koX~P$#OOp/wO!S%hO![*^O!_%iO(T%gO!k)OP~O#k/xO~O!Y$zX!]$zX!g%RX~P!0SO!]/yO!Y)PX~P#/sO!g/{O~O!Y/}O~OpkO(T0OO~P.iOh%VOr0TO!g#vO!l%eO(r'pO~O!g+iO~Oa%nO!]0XO'z%nO~O!^0ZO~P!5iO!c0[O!d0[O(U!lO~P#$`Os!nO!S0]O(VTO(YUO(e!mO~O#[0_O~Og%aa!]%aa#`%aa$O%aa~P!1WOg%ca!]%ca#`%ca$O%ca~P!1WOj%dOk%dOl%dO(T&ZOg'mX!]'mX~O!]*yOg(^a~Og0hO~On0jO#`0iOg(_a!](_a~OR0kO!Q0kO!S0lO#S$dOn}a'y}a(y}a(z}a!]}a#`}a~Og}a$O}a~P$(cO!Q*OO'y*POn$sa(y$sa(z$sa!]$sa#`$sa~Og$sa$O$sa~P$)_O!Q*OO'y*POn$ua(y$ua(z$ua!]$ua#`$ua~Og$ua$O$ua~P$*QO#k0oO~Og%Ta!]%Ta#`%Ta$O%Ta~P!1WO!g#vO~O#k0rO~O!]+^Oa)Ta'z)Ta~OR#zO!Q#yO!S#{O!l#xO(aVOP!ri[!rij!rir!ri!]!ri!p!ri#R!ri#n!ri#o!ri#p!ri#q!ri#r!ri#s!ri#t!ri#u!ri#v!ri#x!ri#z!ri#{!ri(r!ri(y!ri(z!ri~Oa!ri'z!ri'w!ri!Y!ri!k!riv!ri!_!ri%i!ri!g!ri~P$+oOh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op0{O%]0|O(T0zO~P$.VO!g+iOa(]a!_(]a'z(]a!](]a~O#k1SO~O[]X!]fX!^fX~O!]1TO!^)XX~O!^1VO~O[1WO~Ob1YO(T+qO(VTO(YUO~O!_&PO(T%gO`'uX!]'uX~O!]+vO`)Wa~O!k1]O~P!:tO[1`O~O`1aO~O#`1fO~On1iO!_$|O~O(e(|O!^)UP~Oh%VOn1rO!_1oO%i1qO~O[1|O!]1zO!^)VX~O!^1}O~O`2POa%nO'z%nO~O(T#nO(VTO(YUO~O#S$dO#`$eO$Q$eOP(gXR(gX[(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~Oj2SO&[2TOa(gX~P$3pOj2SO#`$eO&[2TO~Oa2VO~P%[Oa2XO~O&e2[OP&ciQ&ciS&ciY&cia&cid&cie&cil&cip&cir&cis&cit&ciz&ci|&ci!O&ci!S&ci!W&ci!X&ci!_&ci!i&ci!l&ci!o&ci!p&ci!q&ci!s&ci!u&ci!x&ci!|&ci$W&ci$n&ci%h&ci%j&ci%l&ci%m&ci%n&ci%q&ci%s&ci%v&ci%w&ci%y&ci&W&ci&^&ci&`&ci&b&ci&d&ci&g&ci&m&ci&s&ci&u&ci&w&ci&y&ci&{&ci'w&ci(T&ci(V&ci(Y&ci(a&ci(o&ci!^&cib&ci&j&ci~Ob2bO!^2`O&j2aO~P`O!_XO!l2dO~O&q,{OP&liQ&liS&liY&lia&lid&lie&lil&lip&lir&lis&lit&liz&li|&li!O&li!S&li!W&li!X&li!_&li!i&li!l&li!o&li!p&li!q&li!s&li!u&li!x&li!|&li$W&li$n&li%h&li%j&li%l&li%m&li%n&li%q&li%s&li%v&li%w&li%y&li&W&li&^&li&`&li&b&li&d&li&g&li&m&li&s&li&u&li&w&li&y&li&{&li'w&li(T&li(V&li(Y&li(a&li(o&li!^&li&e&lib&li&j&li~O!Y2jO~O!]!aa!^!aa~P#BwOs!nO!S!oO![2pO(e!mO!]'XX!^'XX~P@nO!]-]O!^(ia~O!]'_X!^'_X~P!9|O!]-`O!^(xa~O!^2wO~P'_Oa%nO#`3QO'z%nO~Oa%nO!g#vO#`3QO'z%nO~Oa%nO!g#vO!p3UO#`3QO'z%nO(r'pO~Oa%nO'z%nO~P!:tO!]$_Ov$qa~O!Y'Wi!]'Wi~P!:tO!](VO!Y(hi~O!](^O!Y(vi~O!Y(wi!](wi~P!:tO!](ti!k(tia(ti'z(ti~P!:tO#`3WO!](ti!k(tia(ti'z(ti~O!](jO!k(si~O!S%hO!_%iO!|]O#i3]O#j3[O(T%gO~O!S%hO!_%iO#j3[O(T%gO~On3dO!_'`O%i3cO~Oh%VOn3dO!_'`O%i3cO~O#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aav%aa!_%aa%i%aa!g%aa~P#L{O#k%caP%caR%ca[%caa%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%cav%ca!_%ca%i%ca!g%ca~P#MnO#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!]%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aa#`%aav%aa!_%aa%i%aa!g%aa~P#/sO#k%caP%caR%ca[%caa%caj%car%ca!S%ca!]%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%ca#`%cav%ca!_%ca%i%ca!g%ca~P#/sO#k}aP}a[}aa}aj}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a'z}a(a}a(r}a!k}a!Y}a'w}av}a!_}a%i}a!g}a~P$(cO#k$saP$saR$sa[$saa$saj$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa'z$sa(a$sa(r$sa!k$sa!Y$sa'w$sav$sa!_$sa%i$sa!g$sa~P$)_O#k$uaP$uaR$ua[$uaa$uaj$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua'z$ua(a$ua(r$ua!k$ua!Y$ua'w$uav$ua!_$ua%i$ua!g$ua~P$*QO#k%TaP%TaR%Ta[%Taa%Taj%Tar%Ta!S%Ta!]%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta'z%Ta(a%Ta(r%Ta!k%Ta!Y%Ta'w%Ta#`%Tav%Ta!_%Ta%i%Ta!g%Ta~P#/sOa#cq!]#cq'z#cq'w#cq!Y#cq!k#cqv#cq!_#cq%i#cq!g#cq~P!:tO![3lO!]'YX!k'YX~P%[O!].tO!k(ka~O!].tO!k(ka~P!:tO!Y3oO~O$O!na!^!na~PKlO$O!ja!]!ja!^!ja~P#BwO$O!ra!^!ra~P!=[O$O!ta!^!ta~P!?rOg']X!]']X~P!,TO!]/POg(pa~OSfO!_4TO$d4UO~O!^4YO~Ov4ZO~P#/sOa$mq!]$mq'z$mq'w$mq!Y$mq!k$mqv$mq!_$mq%i$mq!g$mq~P!:tO!Y4]O~P!&zO!S4^O~O!Q*OO'y*PO(z%POn'ia(y'ia!]'ia#`'ia~Og'ia$O'ia~P%-fO!Q*OO'y*POn'ka(y'ka(z'ka!]'ka#`'ka~Og'ka$O'ka~P%.XO(r$YO~P#/sO!YfX!Y$zX!]fX!]$zX!g%RX#`fX~P!0SOp%WO(T=WO~P!1uOp4bO!S%hO![4aO!_%iO(T%gO!]'eX!k'eX~O!]/pO!k)Oa~O!]/pO!g#vO!k)Oa~O!]/pO!g#vO(r'pO!k)Oa~Og$|i!]$|i#`$|i$O$|i~P!1WO![4jO!Y'gX!]'gX~P!3tO!]/yO!Y)Pa~O!]/yO!Y)Pa~P#/sOP]XR]X[]Xj]Xr]X!Q]X!S]X!Y]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~Oj%YX!g%YX~P%2OOj4oO!g#vO~Oh%VO!g#vO!l%eO~Oh%VOr4tO!l%eO(r'pO~Or4yO!g#vO(r'pO~Os!nO!S4zO(VTO(YUO(e!mO~O(y$}On%ai!Q%ai'y%ai(z%ai!]%ai#`%ai~Og%ai$O%ai~P%5oO(z%POn%ci!Q%ci'y%ci(y%ci!]%ci#`%ci~Og%ci$O%ci~P%6bOg(_i!](_i~P!1WO#`5QOg(_i!](_i~P!1WO!k5VO~Oa$oq!]$oq'z$oq'w$oq!Y$oq!k$oqv$oq!_$oq%i$oq!g$oq~P!:tO!Y5ZO~O!]5[O!_)QX~P#/sOa$zX!_$zX%^]X'z$zX!]$zX~P!0SO%^5_OaoX!_oX'zoX!]oX~P$#OOp5`O(T#nO~O%^5_O~Ob5fO%j5gO(T+qO(VTO(YUO!]'tX!^'tX~O!]1TO!^)Xa~O[5kO~O`5lO~O[5pO~Oa%nO'z%nO~P#/sO!]5uO#`5wO!^)UX~O!^5xO~Or6OOs!nO!S*iO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!pO#W!pO#X!pO#[5}O#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O!^5|O~P%;eOn6TO!_1oO%i6SO~Oh%VOn6TO!_1oO%i6SO~Ob6[O(T#nO(VTO(YUO!]'sX!^'sX~O!]1zO!^)Va~O(VTO(YUO(e6^O~O`6bO~Oj6eO&[6fO~PNXO!k6gO~P%[Oa6iO~Oa6iO~P%[Ob2bO!^6nO&j2aO~P`O!g6pO~O!g6rOh(ji!](ji!^(ji!g(ji!l(jir(ji(r(ji~O!]#hi!^#hi~P#BwO#`6sO!]#hi!^#hi~O!]!ai!^!ai~P#BwOa%nO#`6|O'z%nO~Oa%nO!g#vO#`6|O'z%nO~O!](tq!k(tqa(tq'z(tq~P!:tO!](jO!k(sq~O!S%hO!_%iO#j7TO(T%gO~O!_'`O%i7WO~On7[O!_'`O%i7WO~O#k'iaP'iaR'ia['iaa'iaj'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia'z'ia(a'ia(r'ia!k'ia!Y'ia'w'iav'ia!_'ia%i'ia!g'ia~P%-fO#k'kaP'kaR'ka['kaa'kaj'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka'z'ka(a'ka(r'ka!k'ka!Y'ka'w'kav'ka!_'ka%i'ka!g'ka~P%.XO#k$|iP$|iR$|i[$|ia$|ij$|ir$|i!S$|i!]$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i'z$|i(a$|i(r$|i!k$|i!Y$|i'w$|i#`$|iv$|i!_$|i%i$|i!g$|i~P#/sO#k%aiP%aiR%ai[%aia%aij%air%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai'z%ai(a%ai(r%ai!k%ai!Y%ai'w%aiv%ai!_%ai%i%ai!g%ai~P%5oO#k%ciP%ciR%ci[%cia%cij%cir%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci'z%ci(a%ci(r%ci!k%ci!Y%ci'w%civ%ci!_%ci%i%ci!g%ci~P%6bO!]'Ya!k'Ya~P!:tO!].tO!k(ki~O$O#ci!]#ci!^#ci~P#BwOP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mij#mir#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#n#mi~P%NdO#n<_O~P%NdOP$[OR#zOr<kO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO[#mij#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#r#mi~P&!lO#r<aO~P&!lOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO(aVO#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#v#mi~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO(aVO(z#}O#z#mi#{#mi$O#mi(r#mi(y#mi!]#mi!^#mi~O#x<eO~P&&uO#x#mi~P&&uO#v<cO~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO(aVO(y#|O(z#}O#{#mi$O#mi(r#mi!]#mi!^#mi~O#z#mi~P&)UO#z<gO~P&)UOa#|y!]#|y'z#|y'w#|y!Y#|y!k#|yv#|y!_#|y%i#|y!g#|y~P!:tO[#mij#mir#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi!]#mi!^#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO(y#mi(z#mi~P&,QOn>^O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P&,QO#S$dOP(`XR(`X[(`Xj(`Xn(`Xr(`X!Q(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X$O(`X'y(`X(a(`X(r(`X(y(`X(z(`X!](`X!^(`X~O$O$Pi!]$Pi!^$Pi~P#BwO$O!ri!^!ri~P$+oOg']a!]']a~P!1WO!^7nO~O!]'da!^'da~P#BwO!Y7oO~P#/sO!g#vO(r'pO!]'ea!k'ea~O!]/pO!k)Oi~O!]/pO!g#vO!k)Oi~Og$|q!]$|q#`$|q$O$|q~P!1WO!Y'ga!]'ga~P#/sO!g7vO~O!]/yO!Y)Pi~P#/sO!]/yO!Y)Pi~O!Y7yO~Oh%VOr8OO!l%eO(r'pO~Oj8QO!g#vO~Or8TO!g#vO(r'pO~O!Q*OO'y*PO(z%POn'ja(y'ja!]'ja#`'ja~Og'ja$O'ja~P&5RO!Q*OO'y*POn'la(y'la(z'la!]'la#`'la~Og'la$O'la~P&5tOg(_q!](_q~P!1WO#`8VOg(_q!](_q~P!1WO!Y8WO~Og%Oq!]%Oq#`%Oq$O%Oq~P!1WOa$oy!]$oy'z$oy'w$oy!Y$oy!k$oyv$oy!_$oy%i$oy!g$oy~P!:tO!g6rO~O!]5[O!_)Qa~O!_'`OP$TaR$Ta[$Taj$Tar$Ta!Q$Ta!S$Ta!]$Ta!l$Ta!p$Ta#R$Ta#n$Ta#o$Ta#p$Ta#q$Ta#r$Ta#s$Ta#t$Ta#u$Ta#v$Ta#x$Ta#z$Ta#{$Ta(a$Ta(r$Ta(y$Ta(z$Ta~O%i7WO~P&8fO%^8[Oa%[i!_%[i'z%[i!]%[i~Oa#cy!]#cy'z#cy'w#cy!Y#cy!k#cyv#cy!_#cy%i#cy!g#cy~P!:tO[8^O~Ob8`O(T+qO(VTO(YUO~O!]1TO!^)Xi~O`8dO~O(e(|O!]'pX!^'pX~O!]5uO!^)Ua~O!^8nO~P%;eO(o!sO~P$&YO#[8oO~O!_1oO~O!_1oO%i8qO~On8tO!_1oO%i8qO~O[8yO!]'sa!^'sa~O!]1zO!^)Vi~O!k8}O~O!k9OO~O!k9RO~O!k9RO~P%[Oa9TO~O!g9UO~O!k9VO~O!](wi!^(wi~P#BwOa%nO#`9_O'z%nO~O!](ty!k(tya(ty'z(ty~P!:tO!](jO!k(sy~O%i9bO~P&8fO!_'`O%i9bO~O#k$|qP$|qR$|q[$|qa$|qj$|qr$|q!S$|q!]$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q'z$|q(a$|q(r$|q!k$|q!Y$|q'w$|q#`$|qv$|q!_$|q%i$|q!g$|q~P#/sO#k'jaP'jaR'ja['jaa'jaj'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja'z'ja(a'ja(r'ja!k'ja!Y'ja'w'jav'ja!_'ja%i'ja!g'ja~P&5RO#k'laP'laR'la['laa'laj'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la'z'la(a'la(r'la!k'la!Y'la'w'lav'la!_'la%i'la!g'la~P&5tO#k%OqP%OqR%Oq[%Oqa%Oqj%Oqr%Oq!S%Oq!]%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq'z%Oq(a%Oq(r%Oq!k%Oq!Y%Oq'w%Oq#`%Oqv%Oq!_%Oq%i%Oq!g%Oq~P#/sO!]'Yi!k'Yi~P!:tO$O#cq!]#cq!^#cq~P#BwO(y$}OP%aaR%aa[%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa$O%aa(a%aa(r%aa!]%aa!^%aa~On%aa!Q%aa'y%aa(z%aa~P&IyO(z%POP%caR%ca[%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca$O%ca(a%ca(r%ca!]%ca!^%ca~On%ca!Q%ca'y%ca(y%ca~P&LQOn>^O!Q*OO'y*PO(z%PO~P&IyOn>^O!Q*OO'y*PO(y$}O~P&LQOR0kO!Q0kO!S0lO#S$dOP}a[}aj}an}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a$O}a'y}a(a}a(r}a(y}a(z}a!]}a!^}a~O!Q*OO'y*POP$saR$sa[$saj$san$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa$O$sa(a$sa(r$sa(y$sa(z$sa!]$sa!^$sa~O!Q*OO'y*POP$uaR$ua[$uaj$uan$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua$O$ua(a$ua(r$ua(y$ua(z$ua!]$ua!^$ua~On>^O!Q*OO'y*PO(y$}O(z%PO~OP%TaR%Ta[%Taj%Tar%Ta!S%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta$O%Ta(a%Ta(r%Ta!]%Ta!^%Ta~P''VO$O$mq!]$mq!^$mq~P#BwO$O$oq!]$oq!^$oq~P#BwO!^9oO~O$O9pO~P!1WO!g#vO!]'ei!k'ei~O!g#vO(r'pO!]'ei!k'ei~O!]/pO!k)Oq~O!Y'gi!]'gi~P#/sO!]/yO!Y)Pq~Or9wO!g#vO(r'pO~O[9yO!Y9xO~P#/sO!Y9xO~Oj:PO!g#vO~Og(_y!](_y~P!1WO!]'na!_'na~P#/sOa%[q!_%[q'z%[q!]%[q~P#/sO[:UO~O!]1TO!^)Xq~O`:YO~O#`:ZO!]'pa!^'pa~O!]5uO!^)Ui~P#BwO!S:]O~O!_1oO%i:`O~O(VTO(YUO(e:eO~O!]1zO!^)Vq~O!k:hO~O!k:iO~O!k:jO~O!k:jO~P%[O#`:mO!]#hy!^#hy~O!]#hy!^#hy~P#BwO%i:rO~P&8fO!_'`O%i:rO~O$O#|y!]#|y!^#|y~P#BwOP$|iR$|i[$|ij$|ir$|i!S$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i$O$|i(a$|i(r$|i!]$|i!^$|i~P''VO!Q*OO'y*PO(z%POP'iaR'ia['iaj'ian'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia$O'ia(a'ia(r'ia(y'ia!]'ia!^'ia~O!Q*OO'y*POP'kaR'ka['kaj'kan'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka$O'ka(a'ka(r'ka(y'ka(z'ka!]'ka!^'ka~O(y$}OP%aiR%ai[%aij%ain%air%ai!Q%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai$O%ai'y%ai(a%ai(r%ai(z%ai!]%ai!^%ai~O(z%POP%ciR%ci[%cij%cin%cir%ci!Q%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci$O%ci'y%ci(a%ci(r%ci(y%ci!]%ci!^%ci~O$O$oy!]$oy!^$oy~P#BwO$O#cy!]#cy!^#cy~P#BwO!g#vO!]'eq!k'eq~O!]/pO!k)Oy~O!Y'gq!]'gq~P#/sOr:|O!g#vO(r'pO~O[;QO!Y;PO~P#/sO!Y;PO~Og(_!R!](_!R~P!1WOa%[y!_%[y'z%[y!]%[y~P#/sO!]1TO!^)Xy~O!]5uO!^)Uq~O(T;XO~O!_1oO%i;[O~O!k;_O~O%i;dO~P&8fOP$|qR$|q[$|qj$|qr$|q!S$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q$O$|q(a$|q(r$|q!]$|q!^$|q~P''VO!Q*OO'y*PO(z%POP'jaR'ja['jaj'jan'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja$O'ja(a'ja(r'ja(y'ja!]'ja!^'ja~O!Q*OO'y*POP'laR'la['laj'lan'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la$O'la(a'la(r'la(y'la(z'la!]'la!^'la~OP%OqR%Oq[%Oqj%Oqr%Oq!S%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq$O%Oq(a%Oq(r%Oq!]%Oq!^%Oq~P''VOg%e!Z!]%e!Z#`%e!Z$O%e!Z~P!1WO!Y;hO~P#/sOr;iO!g#vO(r'pO~O[;kO!Y;hO~P#/sO!]'pq!^'pq~P#BwO!]#h!Z!^#h!Z~P#BwO#k%e!ZP%e!ZR%e!Z[%e!Za%e!Zj%e!Zr%e!Z!S%e!Z!]%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z'z%e!Z(a%e!Z(r%e!Z!k%e!Z!Y%e!Z'w%e!Z#`%e!Zv%e!Z!_%e!Z%i%e!Z!g%e!Z~P#/sOr;tO!g#vO(r'pO~O!Y;uO~P#/sOr;|O!g#vO(r'pO~O!Y;}O~P#/sOP%e!ZR%e!Z[%e!Zj%e!Zr%e!Z!S%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z$O%e!Z(a%e!Z(r%e!Z!]%e!Z!^%e!Z~P''VOr<QO!g#vO(r'pO~Ov(fX~P1qO!Q%rO~P!)[O(U!lO~P!)[O!YfX!]fX#`fX~P%2OOP]XR]X[]Xj]Xr]X!Q]X!S]X!]]X!]fX!l]X!p]X#R]X#S]X#`]X#`fX#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~O!gfX!k]X!kfX(rfX~P'LTOP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_XO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]<iO!^$qa~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<tO!S${O!_$|O!i>WO!l$xO#j<zO$W%`O$t<vO$v<xO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Ol)dO~P(!yOr!eX(r!eX~P#!iOr(jX(r(jX~P##[O!^]X!^fX~P'LTO!YfX!Y$zX!]fX!]$zX#`fX~P!0SO#k<^O~O!g#vO#k<^O~O#`<nO~Oj<bO~O#`=OO!](wX!^(wX~O#`<nO!](uX!^(uX~O#k=PO~Og=RO~P!1WO#k=XO~O#k=YO~Og=RO(T&ZO~O!g#vO#k=ZO~O!g#vO#k=PO~O$O=[O~P#BwO#k=]O~O#k=^O~O#k=cO~O#k=dO~O#k=eO~O#k=fO~O$O=gO~P!1WO$O=hO~P!1WOl=sO~P7eOk#S#T#U#W#X#[#i#j#u$n$t$v$y%]%^%h%i%j%q%s%v%w%y%{~(OT#o!X'|(U#ps#n#qr!Q'}$]'}(T$_(e~",
        goto: "$9Y)]PPPPPP)^PP)aP)rP+W/]PPPP6mPP7TPP=QPPP@tPA^PA^PPPA^PCfPA^PA^PA^PCjPCoPD^PIWPPPI[PPPPI[L_PPPLeMVPI[PI[PP! eI[PPPI[PI[P!#lI[P!'S!(X!(bP!)U!)Y!)U!,gPPPPPPP!-W!(XPP!-h!/YP!2iI[I[!2n!5z!:h!:h!>gPPP!>oI[PPPPPPPPP!BOP!C]PPI[!DnPI[PI[I[I[I[I[PI[!FQP!I[P!LbP!Lf!Lp!Lt!LtP!IXP!Lx!LxP#!OP#!SI[PI[#!Y#%_CjA^PA^PA^A^P#&lA^A^#)OA^#+vA^#.SA^A^#.r#1W#1W#1]#1f#1W#1qPP#1WPA^#2ZA^#6YA^A^6mPPP#:_PPP#:x#:xP#:xP#;`#:xPP#;fP#;]P#;]#;y#;]#<e#<k#<n)aP#<q)aP#<z#<z#<zP)aP)aP)aP)aPP)aP#=Q#=TP#=T)aP#=XP#=[P)aP)aP)aP)aP)aP)a)aPP#=b#=h#=s#=y#>P#>V#>]#>k#>q#>{#?R#?]#?c#?s#?y#@k#@}#AT#AZ#Ai#BO#Cs#DR#DY#Et#FS#Gt#HS#HY#H`#Hf#Hp#Hv#H|#IW#Ij#IpPPPPPPPPPPP#IvPPPPPPP#Jk#Mx$ b$ i$ qPPP$']P$'f$*_$0x$0{$1O$1}$2Q$2X$2aP$2g$2jP$3W$3[$4S$5b$5g$5}PP$6S$6Y$6^$6a$6e$6i$7e$7|$8e$8i$8l$8o$8y$8|$9Q$9UR!|RoqOXst!Z#d%m&r&t&u&w,s,x2[2_Y!vQ'`-e1o5{Q%tvQ%|yQ&T|Q&j!VS'W!e-]Q'f!iS'l!r!yU*k$|*Z*oQ+o%}S+|&V&WQ,d&dQ-c'_Q-m'gQ-u'mQ0[*qQ1b,OQ1y,eR<{<Y%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_S#q]<V!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU+P%]<s<tQ+t&PQ,f&gQ,m&oQ0x+gQ0}+iQ1Y+uQ2R,kQ3`.gQ5`0|Q5f1TQ6[1zQ7Y3dQ8`5gR9e7['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S!S!nQ!r!v!y!z$|'W'_'`'l'm'n*k*o*q*r-]-c-e-u0[0_1o5{5}%[$ti#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q&X|Q'U!eS'[%i-`Q+t&PQ,P&WQ,f&gQ0n+SQ1Y+uQ1_+{Q2Q,jQ2R,kQ5f1TQ5o1aQ6[1zQ6_1|Q6`2PQ8`5gQ8c5lQ8|6bQ:X8dQ:f8yQ;V:YR<}*ZrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R,h&k&z^OPXYstuvwz!Z!`!g!j!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'b'r(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>R>S[#]WZ#W#Z'X(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ%wxQ%{yW&Q|&V&W,OQ&_!TQ'c!hQ'e!iQ(q#sS+n%|%}Q+r&PQ,_&bQ,c&dS-l'f'gQ.i(rQ1R+oQ1X+uQ1Z+vQ1^+zQ1t,`S1x,d,eQ2|-mQ5e1TQ5i1WQ5n1`Q6Z1yQ8_5gQ8b5kQ8f5pQ:T8^R;T:U!U$zi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y!^%yy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{Q+h%wQ,T&[Q,W&]Q,b&dQ.h(qQ1s,_U1w,c,d,eQ3e.iQ6U1tS6Y1x1yQ8x6Z#f>T#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o>U<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hW%Ti%V*y>PS&[!Q&iQ&]!RQ&^!SU*}%[%d=sR,R&Y%]%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^T)z$u){V+P%]<s<tW'[!e%i*Z-`S(}#y#zQ+c%rQ+y&SS.b(m(nQ1j,XQ5T0kR8i5u'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S$i$^c#Y#e%q%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.|.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vT#TV#U'RkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ'Y!eR2q-]!W!nQ!e!r!v!y!z$|'W'_'`'l'm'n*Z*k*o*q*r-]-c-e-u0[0_1o5{5}R1l,ZnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&y!^Q'v!xS(s#u<^Q+l%zQ,]&_Q,^&aQ-j'dQ-w'oS.r(x=PS0q+X=ZQ1P+mQ1n,[Q2c,zQ2e,{Q2m-WQ2z-kQ2}-oS5Y0r=eQ5a1QS5d1S=fQ6t2oQ6x2{Q6}3SQ8]5bQ9Y6vQ9Z6yQ9^7OR:l9V$d$]c#Y#e%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vS(o#p'iQ)P#zS+b%q.|S.c(n(pR3^.d'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS#q]<VQ&t!XQ&u!YQ&w![Q&x!]R2Z,vQ'a!hQ+e%wQ-h'cS.e(q+hQ2x-gW3b.h.i0w0yQ6w2yW7U3_3a3e5^U9a7V7X7ZU:q9c9d9fS;b:p:sQ;p;cR;x;qU!wQ'`-eT5y1o5{!Q_OXZ`st!V!Z#d#h%e%m&i&k&r&t&u&w(j,s,x.[2[2_]!pQ!r'`-e1o5{T#q]<V%^{OPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S(}#y#zS.b(m(n!s=l$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU$fd)_,mS(p#p'iU*v%R(w4OU0m+O.n7gQ5^0xQ7V3`Q9d7YR:s9em!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}Q't!uS(f#g2US-s'k'wQ/s*]Q0R*jQ3U-vQ4f/tQ4r0TQ4s0UQ4x0^Q7r4`S7}4t4vS8R4y4{Q9r7sQ9v7yQ9{8OQ:Q8TS:{9w9xS;g:|;PS;s;h;iS;{;t;uS<P;|;}R<S<QQ#wbQ's!uS(e#g2US(g#m+WQ+Y%fQ+j%xQ+p&OU-r'k't'wQ.W(fU/r*]*`/wQ0S*jQ0V*lQ1O+kQ1u,aS3R-s-vQ3Z.`S4e/s/tQ4n0PS4q0R0^Q4u0WQ6W1vQ7P3US7q4`4bQ7u4fU7|4r4x4{Q8P4wQ8v6XS9q7r7sQ9u7yQ9}8RQ:O8SQ:c8wQ:y9rS:z9v9xQ;S:QQ;^:dS;f:{;PS;r;g;hS;z;s;uS<O;{;}Q<R<PQ<T<SQ=o=jQ={=tR=|=uV!wQ'`-e%^aOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S#wz!j!r=i$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=o>R%^bOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Q%fj!^%xy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{S&Oz!jQ+k%yQ,a&dW1v,b,c,d,eU6X1w1x1yS8w6Y6ZQ:d8x!r=j$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ=t>QR=u>R%QeOPXYstuvw!Z!`!g!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Y#bWZ#W#Z(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ,n&o!p=k$Z$n)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=n'XU']!e%i*ZR2s-`%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ,m&oQ0x+gQ3`.gQ7Y3dR9e7[!b$Tc#Y%q(S(Y(t(y)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!P<d)^)q-Z.|2k2n3p3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!f$Vc#Y%q(S(Y(t(y)W)X)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!T<f)^)q-Z.|2k2n3p3v3w3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!^$Zc#Y%q(S(Y(t(y)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<WQ4_/kz>S)^)q-Z.|2k2n3p4P4X6u7b7k7l8k9X9g9m9n;W;`=vQ>X>ZR>Y>['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS$oh$pR4U/U'XgOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$kf$qQ$ifS)j$l)nR)v$qT$jf$qT)l$l)n'XhOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$oh$pQ$rhR)u$p%^jOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_!s>Q$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S#glOPXZst!Z!`!o#S#d#o#{$n%m&k&n&o&r&t&u&w&{'T'b)O)s*i+]+g,p,s,x-i.g/V/n0]0l1r2S2T2V2X2[2_2a3d4T4z6T6e6f6i7[8t9T!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^Q+T%aQ/c*Oo4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!U$yi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>YQ*c$zU*l$|*Z*oQ+U%bQ0W*m#f=q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n=r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hQ=w>TQ=x>UQ=y>VR=z>W!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hnoOXst!Z#d%m&r&t&u&w,s,x2[2_S*f${*YQ-R'OQ-S'QR4i/y%[%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q,U&]Q1h,WQ5s1gR8h5tV*n$|*Z*oU*n$|*Z*oT5z1o5{S0P*i/nQ4w0]T8S4z:]Q+j%xQ0V*lQ1O+kQ1u,aQ6W1vQ8v6XQ:c8wR;^:d!U%Oi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Yx*R$v)e*S*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>OS0`*t0a#f<o#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<p<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!d=S(u)c*[*e.j.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[`=T3}7c7f7j9h:t:w;yS=_.l3iT=`7e9k!U%Qi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y|*T$v)e*U*t+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>OS0b*u0c#f<q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!h=U(u)c*[*e.k.l.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[d=V3}7d7e7j9h9i:t:u:w;yS=a.m3jT=b7f9lrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q&f!UR,p&ornOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R&f!UQ,Y&^R1d,RsnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q1p,_S6R1s1tU8p6P6Q6US:_8r8sS;Y:^:aQ;m;ZR;w;nQ&m!VR,i&iR6_1|R:f8yW&Q|&V&W,OR1Z+vQ&r!WR,s&sR,y&xT2],x2_R,}&yQ,|&yR2f,}Q'y!{R-y'ySsOtQ#dXT%ps#dQ#OTR'{#OQ#RUR'}#RQ){$uR/`){Q#UVR(Q#UQ#XWU(W#X(X.QQ(X#YR.Q(YQ-^'YR2r-^Q.u(yS3m.u3nR3n.vQ-e'`R2v-eY!rQ'`-e1o5{R'j!rQ/Q)eR4S/QU#_W%h*YU(_#_(`.RQ(`#`R.R(ZQ-a']R2t-at`OXst!V!Z#d%m&i&k&r&t&u&w,s,x2[2_S#hZ%eU#r`#h.[R.[(jQ(k#jQ.X(gW.a(k.X3X7RQ3X.YR7R3YQ)n$lR/W)nQ$phR)t$pQ$`cU)a$`-|<jQ-|<WR<j)qQ/q*]W4c/q4d7t9sU4d/r/s/tS7t4e4fR9s7u$e*Q$v(u)c)e*[*e*t*u+Q+R+V.l.m.o.p.q/_/g/i/k/v/|0d0e0v1e3f3g3h3}4R4[4g4h4l4|5O5R5S5W5r7]7^7_7`7e7f7h7i7j7p7w7z8U8X8Z9h9i9j9t9|:R:S:t:u:v:w:x:};R;e;j;v;y=p=}>O>Z>[Q/z*eU4k/z4m7xQ4m/|R7x4lS*o$|*ZR0Y*ox*S$v)e*t*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>O!d.j(u)c*[*e.l.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/h*S.j7ca7c3}7e7f7j9h:t:w;yQ0a*tQ3i.lU4}0a3i9kR9k7e|*U$v)e*t*u+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>O!h.k(u)c*[*e.l.m.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/j*U.k7de7d3}7e7f7j9h9i:t:u:w;yQ0c*uQ3j.mU5P0c3j9lR9l7fQ*z%UR0g*zQ5]0vR8Y5]Q+_%kR0u+_Q5v1jS8j5v:[R:[8kQ,[&_R1m,[Q5{1oR8m5{Q1{,fS6]1{8zR8z6_Q1U+rW5h1U5j8a:VQ5j1XQ8a5iR:V8bQ+w&QR1[+wQ2_,xR6m2_YrOXst#dQ&v!ZQ+a%mQ,r&rQ,t&tQ,u&uQ,w&wQ2Y,sS2],x2_R6l2[Q%opQ&z!_Q&}!aQ'P!bQ'R!cQ'q!uQ+`%lQ+l%zQ,Q&XQ,h&mQ-P&|W-p'k's't'wQ-w'oQ0X*nQ1P+mQ1c,PS2O,i,lQ2g-OQ2h-RQ2i-SQ2}-oW3P-r-s-v-xQ5a1QQ5m1_Q5q1eQ6V1uQ6a2QQ6k2ZU6z3O3R3UQ6}3SQ8]5bQ8e5oQ8g5rQ8l5zQ8u6WQ8{6`S9[6{7PQ9^7OQ:W8cQ:b8vQ:g8|Q:n9]Q;U:XQ;]:cQ;a:oQ;l;VR;o;^Q%zyQ'd!iQ'o!uU+m%{%|%}Q-W'VU-k'e'f'gS-o'k'uQ0Q*jS1Q+n+oQ2o-YS2{-l-mQ3S-tS4p0R0UQ5b1RQ6v2uQ6y2|Q7O3TU7{4r4s4vQ9z7}R;O9{S$wi>PR*{%VU%Ui%V>PR0f*yQ$viS(u#v+iS)c$b$cQ)e$dQ*[$xS*e${*YQ*t%OQ*u%QQ+Q%^Q+R%_Q+V%cQ.l<oQ.m<qQ.o<uQ.p<wQ.q<yQ/_)yQ/g*RQ/i*TQ/k*VQ/v*aS/|*g/mQ0d*wQ0e*xl0v+f,V.f1i1q3c6S7W8q9b:`:r;[;dQ1e,SQ3f=SQ3g=UQ3h=XS3}<l<mQ4R/PS4[/d4^Q4g/xQ4h/yQ4l/{Q4|0`Q5O0bQ5R0iQ5S0jQ5W0oQ5r1fQ7]=]Q7^=_Q7_=aQ7`=cQ7e<pQ7f<rQ7h<vQ7i<xQ7j<zQ7p4_Q7w4jQ7z4oQ8U5QQ8X5[Q8Z5_Q9h=YQ9i=TQ9j=VQ9t7vQ9|8QQ:R8VQ:S8[Q:t=^Q:u=`Q:v=bQ:w=dQ:x9pQ:}9yQ;R:PQ;e=gQ;j;QQ;v;kQ;y=hQ=p>PQ=}>XQ>O>YQ>Z>]R>[>^Q+O%]Q.n<sR7g<tnpOXst!Z#d%m&r&t&u&w,s,x2[2_Q!fPS#fZ#oQ&|!`W'h!o*i0]4zQ(P#SQ)Q#{Q)r$nS,l&k&nQ,q&oQ-O&{S-T'T/nQ-g'bQ.x)OQ/[)sQ0s+]Q0y+gQ2W,pQ2y-iQ3a.gQ4W/VQ5U0lQ6Q1rQ6c2SQ6d2TQ6h2VQ6j2XQ6o2aQ7Z3dQ7m4TQ8s6TQ9P6eQ9Q6fQ9S6iQ9f7[Q:a8tR:k9T#[cOPXZst!Z!`!o#d#o#{%m&k&n&o&r&t&u&w&{'T'b)O*i+]+g,p,s,x-i.g/n0]0l1r2S2T2V2X2[2_2a3d4z6T6e6f6i7[8t9TQ#YWQ#eYQ%quQ%svS%uw!gS(S#W(VQ(Y#ZQ(t#uQ(y#xQ)R$OQ)S$PQ)T$QQ)U$RQ)V$SQ)W$TQ)X$UQ)Y$VQ)Z$WQ)[$XQ)^$ZQ)`$_Q)b$aQ)g$eW)q$n)s/V4TQ+d%tQ+x&RS-Z'X2pQ-x'rS-}(T.PQ.S(]Q.U(dQ.s(xQ.v(zQ.z<UQ.|<XQ.}<YQ/O<]Q/b)}Q0p+XQ2k-UQ2n-XQ3O-qQ3V.VQ3k.tQ3p<^Q3q<_Q3r<`Q3s<aQ3t<bQ3u<cQ3v<dQ3w<eQ3x<fQ3y<gQ3z<hQ3{.{Q3|<kQ4P<nQ4Q<{Q4X<iQ5X0rQ5c1SQ6u=OQ6{3QQ7Q3WQ7a3lQ7b=PQ7k=RQ7l=ZQ8k5wQ9X6sQ9]6|Q9g=[Q9m=eQ9n=fQ:o9_Q;W:ZQ;`:mQ<W#SR=v>SR#[WR'Z!el!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}S'V!e-]U*j$|*Z*oS-Y'W'_S0U*k*qQ0^*rQ2u-cQ4v0[R4{0_R({#xQ!fQT-d'`-e]!qQ!r'`-e1o5{Q#p]R'i<VR)f$dY!uQ'`-e1o5{Q'k!rS'u!v!yS'w!z5}S-t'l'mQ-v'nR3T-uT#kZ%eS#jZ%eS%km,oU(g#h#i#lS.Y(h(iQ.^(jQ0t+^Q3Y.ZU3Z.[.]._S7S3[3]R9`7Td#^W#W#Z%h(T(^*Y+Z.T/mr#gZm#h#i#l%e(h(i(j+^.Z.[.]._3[3]7TS*]$x*bQ/t*^Q2U,oQ2l-VQ4`/pQ6q2dQ7s4aQ9W6rT=m'X+[V#aW%h*YU#`W%h*YS(U#W(^U(Z#Z+Z/mS-['X+[T.O(T.TV'^!e%i*ZQ$lfR)x$qT)m$l)nR4V/UT*_$x*bT*h${*YQ0w+fQ1g,VQ3_.fQ5t1iQ6P1qQ7X3cQ8r6SQ9c7WQ:^8qQ:p9bQ;Z:`Q;c:rQ;n;[R;q;dnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&l!VR,h&itmOXst!U!V!Z#d%m&i&r&t&u&w,s,x2[2_R,o&oT%lm,oR1k,XR,g&gQ&U|S+}&V&WR1^,OR+s&PT&p!W&sT&q!W&sT2^,x2_",
        nodeNames: "\u26a0 ArithOp ArithOp ?. JSXStartTag LineComment BlockComment Script Hashbang ExportDeclaration export Star as VariableName String Escape from ; default FunctionDeclaration async function VariableDefinition > < TypeParamList in out const TypeDefinition extends ThisType this LiteralType ArithOp Number BooleanLiteral TemplateType InterpolationEnd Interpolation InterpolationStart NullType null VoidType void TypeofType typeof MemberExpression . PropertyName [ TemplateString Escape Interpolation super RegExp ] ArrayExpression Spread , } { ObjectExpression Property async get set PropertyDefinition Block : NewTarget new NewExpression ) ( ArgList UnaryExpression delete LogicOp BitOp YieldExpression yield AwaitExpression await ParenthesizedExpression ClassExpression class ClassBody MethodDeclaration Decorator @ MemberExpression PrivatePropertyName CallExpression TypeArgList CompareOp < declare Privacy static abstract override PrivatePropertyDefinition PropertyDeclaration readonly accessor Optional TypeAnnotation Equals StaticBlock FunctionExpression ArrowFunction ParamList ParamList ArrayPattern ObjectPattern PatternProperty Privacy readonly Arrow MemberExpression BinaryExpression ArithOp ArithOp ArithOp ArithOp BitOp CompareOp instanceof satisfies CompareOp BitOp BitOp BitOp LogicOp LogicOp ConditionalExpression LogicOp LogicOp AssignmentExpression UpdateOp PostfixExpression CallExpression InstantiationExpression TaggedTemplateExpression DynamicImport import ImportMeta JSXElement JSXSelfCloseEndTag JSXSelfClosingTag JSXIdentifier JSXBuiltin JSXIdentifier JSXNamespacedName JSXMemberExpression JSXSpreadAttribute JSXAttribute JSXAttributeValue JSXEscape JSXEndTag JSXOpenTag JSXFragmentTag JSXText JSXEscape JSXStartCloseTag JSXCloseTag PrefixCast < ArrowFunction TypeParamList SequenceExpression InstantiationExpression KeyofType keyof UniqueType unique ImportType InferredType infer TypeName ParenthesizedType FunctionSignature ParamList NewSignature IndexedType TupleType Label ArrayType ReadonlyType ObjectType MethodType PropertyType IndexSignature PropertyDefinition CallSignature TypePredicate asserts is NewSignature new UnionType LogicOp IntersectionType LogicOp ConditionalType ParameterizedType ClassDeclaration abstract implements type VariableDeclaration let var using TypeAliasDeclaration InterfaceDeclaration interface EnumDeclaration enum EnumBody NamespaceDeclaration namespace module AmbientDeclaration declare GlobalDeclaration global ClassDeclaration ClassBody AmbientFunctionDeclaration ExportGroup VariableName VariableName ImportDeclaration defer ImportGroup ForStatement for ForSpec ForInSpec ForOfSpec of WhileStatement while WithStatement with DoStatement do IfStatement if else SwitchStatement switch SwitchBody CaseLabel case DefaultLabel TryStatement try CatchClause catch FinallyClause finally ReturnStatement return ThrowStatement throw BreakStatement break ContinueStatement continue DebuggerStatement debugger LabeledStatement ExpressionStatement SingleExpression SingleClassItem",
        maxTerm: 380,
        context: qx,
        nodeProps: [
          ["isolate", -8, 5, 6, 14, 37, 39, 51, 53, 55, ""],
          ["group", -26, 9, 17, 19, 68, 207, 211, 215, 216, 218, 221, 224, 234, 237, 243, 245, 247, 249, 252, 258, 264, 266, 268, 270, 272, 274, 275, "Statement", -34, 13, 14, 32, 35, 36, 42, 51, 54, 55, 57, 62, 70, 72, 76, 80, 82, 84, 85, 110, 111, 120, 121, 136, 139, 141, 142, 143, 144, 145, 147, 148, 167, 169, 171, "Expression", -23, 31, 33, 37, 41, 43, 45, 173, 175, 177, 178, 180, 181, 182, 184, 185, 186, 188, 189, 190, 201, 203, 205, 206, "Type", -3, 88, 103, 109, "ClassItem"],
          ["openedBy", 23, "<", 38, "InterpolationStart", 56, "[", 60, "{", 73, "(", 160, "JSXStartCloseTag"],
          ["closedBy", -2, 24, 168, ">", 40, "InterpolationEnd", 50, "]", 61, "}", 74, ")", 165, "JSXEndTag"]
        ],
        propSources: [kx],
        skippedNodes: [0, 5, 6, 278],
        repeatNodeCount: 37,
        tokenData: "$Fq07[R!bOX%ZXY+gYZ-yZ[+g[]%Z]^.c^p%Zpq+gqr/mrs3cst:_tuEruvJSvwLkwx! Yxy!'iyz!(sz{!)}{|!,q|}!.O}!O!,q!O!P!/Y!P!Q!9j!Q!R#:O!R![#<_![!]#I_!]!^#Jk!^!_#Ku!_!`$![!`!a$$v!a!b$*T!b!c$,r!c!}Er!}#O$-|#O#P$/W#P#Q$4o#Q#R$5y#R#SEr#S#T$7W#T#o$8b#o#p$<r#p#q$=h#q#r$>x#r#s$@U#s$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$I|Er$I|$I}$Dk$I}$JO$Dk$JO$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr(n%d_$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z&j&hT$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c&j&zP;=`<%l&c'|'U]$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!b(SU(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!b(iP;=`<%l'}'|(oP;=`<%l&}'[(y]$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(rp)wU(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)rp*^P;=`<%l)r'[*dP;=`<%l(r#S*nX(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g#S+^P;=`<%l*g(n+dP;=`<%l%Z07[+rq$i&j(Wp(Z!b'|0/lOX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p$f%Z$f$g+g$g#BY%Z#BY#BZ+g#BZ$IS%Z$IS$I_+g$I_$JT%Z$JT$JU+g$JU$KV%Z$KV$KW+g$KW&FU%Z&FU&FV+g&FV;'S%Z;'S;=`+a<%l?HT%Z?HT?HU+g?HUO%Z07[.ST(X#S$i&j'}0/lO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c07[.n_$i&j(Wp(Z!b'}0/lOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)3p/x`$i&j!p),Q(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW1V`#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`2X!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW2d_#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At3l_(V':f$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k(^4r_$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k&z5vX$i&jOr5qrs6cs!^5q!^!_6y!_#o5q#o#p6y#p;'S5q;'S;=`7h<%lO5q&z6jT$d`$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c`6|TOr6yrs7]s;'S6y;'S;=`7b<%lO6y`7bO$d``7eP;=`<%l6y&z7kP;=`<%l5q(^7w]$d`$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!r8uZ(Z!bOY8pYZ6yZr8prs9hsw8pwx6yx#O8p#O#P6y#P;'S8p;'S;=`:R<%lO8p!r9oU$d`(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!r:UP;=`<%l8p(^:[P;=`<%l4k%9[:hh$i&j(Wp(Z!bOY%ZYZ&cZq%Zqr<Srs&}st%ZtuCruw%Zwx(rx!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr(r<__WS$i&j(Wp(Z!bOY<SYZ&cZr<Srs=^sw<Swx@nx!^<S!^!_Bm!_#O<S#O#P>`#P#o<S#o#pBm#p;'S<S;'S;=`Cl<%lO<S(Q=g]WS$i&j(Z!bOY=^YZ&cZw=^wx>`x!^=^!^!_?q!_#O=^#O#P>`#P#o=^#o#p?q#p;'S=^;'S;=`@h<%lO=^&n>gXWS$i&jOY>`YZ&cZ!^>`!^!_?S!_#o>`#o#p?S#p;'S>`;'S;=`?k<%lO>`S?XSWSOY?SZ;'S?S;'S;=`?e<%lO?SS?hP;=`<%l?S&n?nP;=`<%l>`!f?xWWS(Z!bOY?qZw?qwx?Sx#O?q#O#P?S#P;'S?q;'S;=`@b<%lO?q!f@eP;=`<%l?q(Q@kP;=`<%l=^'`@w]WS$i&j(WpOY@nYZ&cZr@nrs>`s!^@n!^!_Ap!_#O@n#O#P>`#P#o@n#o#pAp#p;'S@n;'S;=`Bg<%lO@ntAwWWS(WpOYApZrAprs?Ss#OAp#O#P?S#P;'SAp;'S;=`Ba<%lOAptBdP;=`<%lAp'`BjP;=`<%l@n#WBvYWS(Wp(Z!bOYBmZrBmrs?qswBmwxApx#OBm#O#P?S#P;'SBm;'S;=`Cf<%lOBm#WCiP;=`<%lBm(rCoP;=`<%l<S%9[C}i$i&j(o%1l(Wp(Z!bOY%ZYZ&cZr%Zrs&}st%ZtuCruw%Zwx(rx!Q%Z!Q![Cr![!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr%9[EoP;=`<%lCr07[FRk$i&j(Wp(Z!b$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr+dHRk$i&j(Wp(Z!b$]#tOY%ZYZ&cZr%Zrs&}st%ZtuGvuw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Gv![!^%Z!^!_*g!_!c%Z!c!}Gv!}#O%Z#O#P&c#P#R%Z#R#SGv#S#T%Z#T#oGv#o#p*g#p$g%Z$g;'SGv;'S;=`Iv<%lOGv+dIyP;=`<%lGv07[JPP;=`<%lEr(KWJ_`$i&j(Wp(Z!b#p(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWKl_$i&j$Q(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,#xLva(z+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sv%ZvwM{wx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWNW`$i&j#z(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At! c_(Y';W$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b'l!!i_$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b&z!#mX$i&jOw!#hwx6cx!^!#h!^!_!$Y!_#o!#h#o#p!$Y#p;'S!#h;'S;=`!$r<%lO!#h`!$]TOw!$Ywx7]x;'S!$Y;'S;=`!$l<%lO!$Y`!$oP;=`<%l!$Y&z!$uP;=`<%l!#h'l!%R]$d`$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r!Q!&PZ(WpOY!%zYZ!$YZr!%zrs!$Ysw!%zwx!&rx#O!%z#O#P!$Y#P;'S!%z;'S;=`!']<%lO!%z!Q!&yU$d`(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)r!Q!'`P;=`<%l!%z'l!'fP;=`<%l!!b/5|!'t_!l/.^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#&U!)O_!k!Lf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z-!n!*[b$i&j(Wp(Z!b(U%&f#q(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rxz%Zz{!+d{!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW!+o`$i&j(Wp(Z!b#n(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;x!,|`$i&j(Wp(Z!br+4YOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,$U!.Z_!]+Jf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!/ec$i&j(Wp(Z!b!Q.2^OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!0p!P!Q%Z!Q![!3Y![!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!0ya$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!2O!P!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!2Z_![!L^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!3eg$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!3Y![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S!3Y#S#X%Z#X#Y!4|#Y#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!5Vg$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx{%Z{|!6n|}%Z}!O!6n!O!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!6wc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!8_c$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!9uf$i&j(Wp(Z!b#o(ChOY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcxz!;Zz{#-}{!P!;Z!P!Q#/d!Q!^!;Z!^!_#(i!_!`#7S!`!a#8i!a!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z?O!;fb$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z>^!<w`$i&j(Z!b!X7`OY!<nYZ&cZw!<nwx!=yx!P!<n!P!Q!Eq!Q!^!<n!^!_!Gr!_!}!<n!}#O!KS#O#P!Dy#P#o!<n#o#p!Gr#p;'S!<n;'S;=`!L]<%lO!<n<z!>Q^$i&j!X7`OY!=yYZ&cZ!P!=y!P!Q!>|!Q!^!=y!^!_!@c!_!}!=y!}#O!CW#O#P!Dy#P#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!?Td$i&j!X7`O!^&c!_#W&c#W#X!>|#X#Z&c#Z#[!>|#[#]&c#]#^!>|#^#a&c#a#b!>|#b#g&c#g#h!>|#h#i&c#i#j!>|#j#k!>|#k#m&c#m#n!>|#n#o&c#p;'S&c;'S;=`&w<%lO&c7`!@hX!X7`OY!@cZ!P!@c!P!Q!AT!Q!}!@c!}#O!Ar#O#P!Bq#P;'S!@c;'S;=`!CQ<%lO!@c7`!AYW!X7`#W#X!AT#Z#[!AT#]#^!AT#a#b!AT#g#h!AT#i#j!AT#j#k!AT#m#n!AT7`!AuVOY!ArZ#O!Ar#O#P!B[#P#Q!@c#Q;'S!Ar;'S;=`!Bk<%lO!Ar7`!B_SOY!ArZ;'S!Ar;'S;=`!Bk<%lO!Ar7`!BnP;=`<%l!Ar7`!BtSOY!@cZ;'S!@c;'S;=`!CQ<%lO!@c7`!CTP;=`<%l!@c<z!C][$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#O!CW#O#P!DR#P#Q!=y#Q#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DWX$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DvP;=`<%l!CW<z!EOX$i&jOY!=yYZ&cZ!^!=y!^!_!@c!_#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!EnP;=`<%l!=y>^!Ezl$i&j(Z!b!X7`OY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#W&}#W#X!Eq#X#Z&}#Z#[!Eq#[#]&}#]#^!Eq#^#a&}#a#b!Eq#b#g&}#g#h!Eq#h#i&}#i#j!Eq#j#k!Eq#k#m&}#m#n!Eq#n#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}8r!GyZ(Z!b!X7`OY!GrZw!Grwx!@cx!P!Gr!P!Q!Hl!Q!}!Gr!}#O!JU#O#P!Bq#P;'S!Gr;'S;=`!J|<%lO!Gr8r!Hse(Z!b!X7`OY'}Zw'}x#O'}#P#W'}#W#X!Hl#X#Z'}#Z#[!Hl#[#]'}#]#^!Hl#^#a'}#a#b!Hl#b#g'}#g#h!Hl#h#i'}#i#j!Hl#j#k!Hl#k#m'}#m#n!Hl#n;'S'};'S;=`(f<%lO'}8r!JZX(Z!bOY!JUZw!JUwx!Arx#O!JU#O#P!B[#P#Q!Gr#Q;'S!JU;'S;=`!Jv<%lO!JU8r!JyP;=`<%l!JU8r!KPP;=`<%l!Gr>^!KZ^$i&j(Z!bOY!KSYZ&cZw!KSwx!CWx!^!KS!^!_!JU!_#O!KS#O#P!DR#P#Q!<n#Q#o!KS#o#p!JU#p;'S!KS;'S;=`!LV<%lO!KS>^!LYP;=`<%l!KS>^!L`P;=`<%l!<n=l!Ll`$i&j(Wp!X7`OY!LcYZ&cZr!Lcrs!=ys!P!Lc!P!Q!Mn!Q!^!Lc!^!_# o!_!}!Lc!}#O#%P#O#P!Dy#P#o!Lc#o#p# o#p;'S!Lc;'S;=`#&Y<%lO!Lc=l!Mwl$i&j(Wp!X7`OY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#W(r#W#X!Mn#X#Z(r#Z#[!Mn#[#](r#]#^!Mn#^#a(r#a#b!Mn#b#g(r#g#h!Mn#h#i(r#i#j!Mn#j#k!Mn#k#m(r#m#n!Mn#n#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r8Q# vZ(Wp!X7`OY# oZr# ors!@cs!P# o!P!Q#!i!Q!}# o!}#O#$R#O#P!Bq#P;'S# o;'S;=`#$y<%lO# o8Q#!pe(Wp!X7`OY)rZr)rs#O)r#P#W)r#W#X#!i#X#Z)r#Z#[#!i#[#])r#]#^#!i#^#a)r#a#b#!i#b#g)r#g#h#!i#h#i)r#i#j#!i#j#k#!i#k#m)r#m#n#!i#n;'S)r;'S;=`*Z<%lO)r8Q#$WX(WpOY#$RZr#$Rrs!Ars#O#$R#O#P!B[#P#Q# o#Q;'S#$R;'S;=`#$s<%lO#$R8Q#$vP;=`<%l#$R8Q#$|P;=`<%l# o=l#%W^$i&j(WpOY#%PYZ&cZr#%Prs!CWs!^#%P!^!_#$R!_#O#%P#O#P!DR#P#Q!Lc#Q#o#%P#o#p#$R#p;'S#%P;'S;=`#&S<%lO#%P=l#&VP;=`<%l#%P=l#&]P;=`<%l!Lc?O#&kn$i&j(Wp(Z!b!X7`OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#W%Z#W#X#&`#X#Z%Z#Z#[#&`#[#]%Z#]#^#&`#^#a%Z#a#b#&`#b#g%Z#g#h#&`#h#i%Z#i#j#&`#j#k#&`#k#m%Z#m#n#&`#n#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z9d#(r](Wp(Z!b!X7`OY#(iZr#(irs!Grsw#(iwx# ox!P#(i!P!Q#)k!Q!}#(i!}#O#+`#O#P!Bq#P;'S#(i;'S;=`#,`<%lO#(i9d#)th(Wp(Z!b!X7`OY*gZr*grs'}sw*gwx)rx#O*g#P#W*g#W#X#)k#X#Z*g#Z#[#)k#[#]*g#]#^#)k#^#a*g#a#b#)k#b#g*g#g#h#)k#h#i*g#i#j#)k#j#k#)k#k#m*g#m#n#)k#n;'S*g;'S;=`+Z<%lO*g9d#+gZ(Wp(Z!bOY#+`Zr#+`rs!JUsw#+`wx#$Rx#O#+`#O#P!B[#P#Q#(i#Q;'S#+`;'S;=`#,Y<%lO#+`9d#,]P;=`<%l#+`9d#,cP;=`<%l#(i?O#,o`$i&j(Wp(Z!bOY#,fYZ&cZr#,frs!KSsw#,fwx#%Px!^#,f!^!_#+`!_#O#,f#O#P!DR#P#Q!;Z#Q#o#,f#o#p#+`#p;'S#,f;'S;=`#-q<%lO#,f?O#-tP;=`<%l#,f?O#-zP;=`<%l!;Z07[#.[b$i&j(Wp(Z!b(O0/l!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z07[#/o_$i&j(Wp(Z!bT0/lOY#/dYZ&cZr#/drs#0nsw#/dwx#4Ox!^#/d!^!_#5}!_#O#/d#O#P#1p#P#o#/d#o#p#5}#p;'S#/d;'S;=`#6|<%lO#/d06j#0w]$i&j(Z!bT0/lOY#0nYZ&cZw#0nwx#1px!^#0n!^!_#3R!_#O#0n#O#P#1p#P#o#0n#o#p#3R#p;'S#0n;'S;=`#3x<%lO#0n05W#1wX$i&jT0/lOY#1pYZ&cZ!^#1p!^!_#2d!_#o#1p#o#p#2d#p;'S#1p;'S;=`#2{<%lO#1p0/l#2iST0/lOY#2dZ;'S#2d;'S;=`#2u<%lO#2d0/l#2xP;=`<%l#2d05W#3OP;=`<%l#1p01O#3YW(Z!bT0/lOY#3RZw#3Rwx#2dx#O#3R#O#P#2d#P;'S#3R;'S;=`#3r<%lO#3R01O#3uP;=`<%l#3R06j#3{P;=`<%l#0n05x#4X]$i&j(WpT0/lOY#4OYZ&cZr#4Ors#1ps!^#4O!^!_#5Q!_#O#4O#O#P#1p#P#o#4O#o#p#5Q#p;'S#4O;'S;=`#5w<%lO#4O00^#5XW(WpT0/lOY#5QZr#5Qrs#2ds#O#5Q#O#P#2d#P;'S#5Q;'S;=`#5q<%lO#5Q00^#5tP;=`<%l#5Q05x#5zP;=`<%l#4O01p#6WY(Wp(Z!bT0/lOY#5}Zr#5}rs#3Rsw#5}wx#5Qx#O#5}#O#P#2d#P;'S#5};'S;=`#6v<%lO#5}01p#6yP;=`<%l#5}07[#7PP;=`<%l#/d)3h#7ab$i&j$Q(Ch(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;ZAt#8vb$Z#t$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z'Ad#:Zp$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#U%Z#U#V#?i#V#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#d#Bq#d#l%Z#l#m#Es#m#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#<jk$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#>j_$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#?rd$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#A]f$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Bzc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Dbe$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#E|g$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Gpi$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x#Il_!g$b$i&j$O)Lv(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)[#Jv_al$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f#LS^h#)`#R-<U(Wp(Z!b$n7`OY*gZr*grs'}sw*gwx)rx!P*g!P!Q#MO!Q!^*g!^!_#Mt!_!`$ f!`#O*g#P;'S*g;'S;=`+Z<%lO*g(n#MXX$k&j(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El#M}Z#r(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx!_*g!_!`#Np!`#O*g#P;'S*g;'S;=`+Z<%lO*g(El#NyX$Q(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El$ oX#s(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g*)x$!ga#`*!Y$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`!a$#l!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(K[$#w_#k(Cl$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x$%Vag!*r#s(Ch$f#|$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`$&[!`!a$'f!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$&g_#s(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$'qa#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`!a$(v!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$)R`#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(Kd$*`a(r(Ct$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!a%Z!a!b$+e!b#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$+p`$i&j#{(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z%#`$,}_!|$Ip$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f$.X_!S0,v$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(n$/]Z$i&jO!^$0O!^!_$0f!_#i$0O#i#j$0k#j#l$0O#l#m$2^#m#o$0O#o#p$0f#p;'S$0O;'S;=`$4i<%lO$0O(n$0VT_#S$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c#S$0kO_#S(n$0p[$i&jO!Q&c!Q![$1f![!^&c!_!c&c!c!i$1f!i#T&c#T#Z$1f#Z#o&c#o#p$3|#p;'S&c;'S;=`&w<%lO&c(n$1kZ$i&jO!Q&c!Q![$2^![!^&c!_!c&c!c!i$2^!i#T&c#T#Z$2^#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$2cZ$i&jO!Q&c!Q![$3U![!^&c!_!c&c!c!i$3U!i#T&c#T#Z$3U#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$3ZZ$i&jO!Q&c!Q![$0O![!^&c!_!c&c!c!i$0O!i#T&c#T#Z$0O#Z#o&c#p;'S&c;'S;=`&w<%lO&c#S$4PR!Q![$4Y!c!i$4Y#T#Z$4Y#S$4]S!Q![$4Y!c!i$4Y#T#Z$4Y#q#r$0f(n$4lP;=`<%l$0O#1[$4z_!Y#)l$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$6U`#x(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;p$7c_$i&j(Wp(Z!b(a+4QOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$8qk$i&j(Wp(Z!b(T,2j$_#t(e$I[OY%ZYZ&cZr%Zrs&}st%Ztu$8buw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$8b![!^%Z!^!_*g!_!c%Z!c!}$8b!}#O%Z#O#P&c#P#R%Z#R#S$8b#S#T%Z#T#o$8b#o#p*g#p$g%Z$g;'S$8b;'S;=`$<l<%lO$8b+d$:qk$i&j(Wp(Z!b$_#tOY%ZYZ&cZr%Zrs&}st%Ztu$:fuw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$:f![!^%Z!^!_*g!_!c%Z!c!}$:f!}#O%Z#O#P&c#P#R%Z#R#S$:f#S#T%Z#T#o$:f#o#p*g#p$g%Z$g;'S$:f;'S;=`$<f<%lO$:f+d$<iP;=`<%l$:f07[$<oP;=`<%l$8b#Jf$<{X!_#Hb(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g,#x$=sa(y+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p#q$+e#q;'S%Z;'S;=`+a<%lO%Z)>v$?V_!^(CdvBr$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z?O$@a_!q7`$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$Aq|$i&j(Wp(Z!b'|0/l$]#t(T,2j(e$I[OX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr07[$D|k$i&j(Wp(Z!b'}0/l$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr",
        tokenizers: [Vx, Ix, lx, Ux, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, gx, new Px("$S~RRtu[#O#Pg#S#T#|~_P#o#pb~gOx~~jVO#i!P#i#j!U#j#l!P#l#m!q#m;'S!P;'S;=`#v<%lO!P~!UO!U~~!XS!Q![!e!c!i!e#T#Z!e#o#p#Z~!hR!Q![!q!c!i!q#T#Z!q~!tR!Q![!}!c!i!}#T#Z!}~#QR!Q![!P!c!i!P#T#Z!P~#^R!Q![#g!c!i#g#T#Z#g~#jS!Q![#g!c!i#g#T#Z#g#q#r!P~#yP;=`<%l!P~$RO(c~~", 141, 340), new Px("j~RQYZXz{^~^O(Q~~aP!P!Qd~iO(R~~", 25, 323)],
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
          get: xx => Mx[xx] || -1
        }, {
          term: 343,
          get: xx => Jx[xx] || -1
        }, {
          term: 95,
          get: xx => ex[xx] || -1
        }],
        tokenPrec: 15201
      });
    var Lx = Hx(53441),
      Ox = Hx(53421),
      Wx = Hx(53423),
      ix = Hx(53415);
    const zx = [(0, ix.o)("function ${name}(${params}) {\n\t${}\n}", {
        label: "function",
        detail: "definition",
        type: "keyword"
      }), (0, ix.o)("for (let ${index} = 0; ${index} < ${bound}; ${index}++) {\n\t${}\n}", {
        label: "for",
        detail: "loop",
        type: "keyword"
      }), (0, ix.o)("for (let ${name} of ${collection}) {\n\t${}\n}", {
        label: "for",
        detail: "of loop",
        type: "keyword"
      }), (0, ix.o)("do {\n\t${}\n} while (${})", {
        label: "do",
        detail: "loop",
        type: "keyword"
      }), (0, ix.o)("while (${}) {\n\t${}\n}", {
        label: "while",
        detail: "loop",
        type: "keyword"
      }), (0, ix.o)("try {\n\t${}\n} catch (${error}) {\n\t${}\n}", {
        label: "try",
        detail: "/ catch block",
        type: "keyword"
      }), (0, ix.o)("if (${}) {\n\t${}\n}", {
        label: "if",
        detail: "block",
        type: "keyword"
      }), (0, ix.o)("if (${}) {\n\t${}\n} else {\n\t${}\n}", {
        label: "if",
        detail: "/ else block",
        type: "keyword"
      }), (0, ix.o)("class ${name} {\n\tconstructor(${params}) {\n\t\t${}\n\t}\n}", {
        label: "class",
        detail: "definition",
        type: "keyword"
      }), (0, ix.o)('import {${names}} from "${module}"\n${}', {
        label: "import",
        detail: "named",
        type: "keyword"
      }), (0, ix.o)('import ${name} from "${module}"\n${}', {
        label: "import",
        detail: "default",
        type: "keyword"
      })],
      Nx = zx.concat([(0, ix.o)("interface ${name} {\n\t${}\n}", {
        label: "interface",
        detail: "definition",
        type: "keyword"
      }), (0, ix.o)("type ${name} = ${type}", {
        label: "type",
        detail: "definition",
        type: "keyword"
      }), (0, ix.o)("enum ${name} {\n\t${}\n}", {
        label: "enum",
        detail: "definition",
        type: "keyword"
      })]),
      Cx = new Kx.q,
      sx = new Set(["Script", "Block", "FunctionExpression", "FunctionDeclaration", "ArrowFunction", "MethodDeclaration", "ForStatement"]);

    function xE(xx) {
      return (Ex, Hx) => {
        let Kx = Ex.node.getChild("VariableDefinition");
        return Kx && Hx(Kx, xx), !0
      }
    }
    const EE = ["FunctionDeclaration"],
      HE = {
        FunctionDeclaration: xE("function"),
        ClassDeclaration: xE("class"),
        ClassExpression: () => !0,
        EnumDeclaration: xE("constant"),
        TypeAliasDeclaration: xE("type"),
        NamespaceDeclaration: xE("namespace"),
        VariableDefinition(xx, Ex) {
          xx.matchContext(EE) || Ex(xx, "variable")
        },
        TypeDefinition(xx, Ex) {
          Ex(xx, "type")
        },
        __proto__: null
      };

    function KE(xx, Ex) {
      let Hx = Cx.get(Ex);
      if (Hx) return Hx;
      let rx = [],
        vx = !0;

      function Bx(Ex, Hx) {
        let Kx = xx.sliceString(Ex.from, Ex.to);
        rx.push({
          label: Kx,
          type: Hx
        })
      }
      return Ex.cursor(Kx.f.IncludeAnonymous).iterate((Ex => {
        if (vx) vx = !1;
        else if (Ex.name) {
          let xx = HE[Ex.name];
          if (xx && xx(Ex, Bx) || sx.has(Ex.name)) return !1
        } else if (Ex.to - Ex.from > 8192) {
          for (let Hx of KE(xx, Ex.node)) rx.push(Hx);
          return !1
        }
      })), Cx.set(Ex, rx), rx
    }
    const rE = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,
      vE = ["TemplateString", "String", "RegExp", "LineComment", "BlockComment", "VariableDefinition", "TypeDefinition", "Label", "PropertyDefinition", "PropertyName", "PrivatePropertyDefinition", "PrivatePropertyName", "JSXText", "JSXAttributeValue", "JSXOpenTag", "JSXCloseTag", "JSXSelfClosingTag", ".", "?."];

    function BE(xx) {
      let Ex = (0, Lx.sb)(xx.state).resolveInner(xx.pos, -1);
      if (vE.indexOf(Ex.name) > -1) return null;
      let Hx = "VariableName" == Ex.name || Ex.to - Ex.from < 20 && rE.test(xx.state.sliceDoc(Ex.from, Ex.to));
      if (!Hx && !xx.explicit) return null;
      let Kx = [];
      for (let rx = Ex; rx; rx = rx.parent) sx.has(rx.name) && (Kx = Kx.concat(KE(xx.state.doc, rx)));
      return {
        options: Kx,
        from: Hx ? Ex.from : xx.pos,
        validFor: rE
      }
    }
    const oE = Lx.h.define({
        name: "javascript",
        parser: mx.configure({
          props: [Lx.V.add({
            IfStatement: (0, Lx.q)({
              except: /^\s*({|else\b)/
            }),
            TryStatement: (0, Lx.q)({
              except: /^\s*({|catch\b|finally\b)/
            }),
            LabeledStatement: Lx.y,
            SwitchBody: xx => {
              let Ex = xx.textAfter,
                Hx = /^\s*\}/.test(Ex),
                Kx = /^\s*(case|default)\b/.test(Ex);
              return xx.baseIndent + (Hx ? 0 : Kx ? 1 : 2) * xx.unit
            },
            Block: (0, Lx.v)({
              closing: "}"
            }),
            ArrowFunction: xx => xx.baseIndent + xx.unit,
            "TemplateString BlockComment": () => null,
            "Statement Property": (0, Lx.q)({
              except: /^\s*{/
            }),
            JSXElement(xx) {
              let Ex = /^\s*<\//.test(xx.textAfter);
              return xx.lineIndent(xx.node.from) + (Ex ? 0 : xx.unit)
            },
            JSXEscape(xx) {
              let Ex = /\s*\}/.test(xx.textAfter);
              return xx.lineIndent(xx.node.from) + (Ex ? 0 : xx.unit)
            },
            "JSXOpenTag JSXSelfClosingTag": xx => xx.column(xx.node.from) + xx.unit
          }), Lx.M.add({
            "Block ClassBody SwitchBody EnumBody ObjectExpression ArrayExpression ObjectType": Lx.F,
            BlockComment: xx => ({
              from: xx.from + 2,
              to: xx.to - 2
            }),
            JSXElement(xx) {
              let Ex = xx.firstChild;
              if (!Ex || "JSXSelfClosingTag" == Ex.name) return null;
              let Hx = xx.lastChild;
              return {
                from: Ex.to,
                to: Hx.type.isError ? xx.to : Hx.from
              }
            },
            "JSXSelfClosingTag JSXOpenTag"(xx) {
              var Ex;
              let Hx = null === (Ex = xx.firstChild) || void 0 === Ex ? void 0 : Ex.nextSibling,
                Kx = xx.lastChild;
              return !Hx || Hx.type.isError ? null : {
                from: Hx.to,
                to: Kx.type.isError ? xx.to : Kx.from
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
      fE = {
        test: xx => /^JSX/.test(xx.name),
        facet: (0, Lx.u)({
          commentTokens: {
            block: {
              open: "{/*",
              close: "*/}"
            }
          }
        })
      },
      cE = oE.configure({
        dialect: "ts"
      }, "typescript"),
      TE = oE.configure({
        dialect: "jsx",
        props: [Lx.gb.add((xx => xx.isTop ? [fE] : void 0))]
      }),
      pE = oE.configure({
        dialect: "jsx ts",
        props: [Lx.gb.add((xx => xx.isTop ? [fE] : void 0))]
      }, "typescript");
    let hE = xx => ({
      label: xx,
      type: "keyword"
    });
    const PE = "break case const continue default delete export extends false finally in instanceof let new return static super switch this throw true typeof var yield".split(" ").map(hE),
      ZE = PE.concat(["declare", "implements", "private", "protected", "public"].map(hE));

    function jE() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        Ex = xx.jsx ? xx.typescript ? pE : TE : xx.typescript ? cE : oE,
        Hx = xx.typescript ? Nx.concat(ZE) : zx.concat(PE);
      return new Lx.i(Ex, [oE.data.of({
        autocomplete: (0, ix.n)(vE, (0, ix.j)(Hx))
      }), oE.data.of({
        autocomplete: BE
      }), xx.jsx ? dE : []])
    }

    function YE(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xx.length;
      for (let Kx = null === Ex || void 0 === Ex ? void 0 : Ex.firstChild; Kx; Kx = Kx.nextSibling)
        if ("JSXIdentifier" == Kx.name || "JSXBuiltin" == Kx.name || "JSXNamespacedName" == Kx.name || "JSXMemberExpression" == Kx.name) return xx.sliceString(Kx.from, Math.min(Kx.to, Hx));
      return ""
    }
    const SE = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      dE = Wx.h.inputHandler.of(((xx, Ex, Hx, Kx, rx) => {
        if ((SE ? xx.composing : xx.compositionStarted) || xx.state.readOnly || Ex != Hx || ">" != Kx && "/" != Kx || !oE.isActiveAt(xx.state, Ex, -1)) return !1;
        let vx = rx(),
          {
            state: Bx
          } = vx,
          ox = Bx.changeByRange((xx => {
            var Ex;
            let Hx, {
                head: rx
              } = xx,
              vx = (0, Lx.sb)(Bx).resolveInner(rx - 1, -1);
            if ("JSXStartTag" == vx.name && (vx = vx.parent), Bx.doc.sliceString(rx - 1, rx) != Kx || "JSXAttributeValue" == vx.name && vx.to > rx);
            else {
              if (">" == Kx && "JSXFragmentTag" == vx.name) return {
                range: xx,
                changes: {
                  from: rx,
                  insert: "</>"
                }
              };
              if ("/" == Kx && "JSXStartCloseTag" == vx.name) {
                let xx = vx.parent,
                  Kx = xx.parent;
                if (Kx && xx.from == rx - 2 && ((Hx = YE(Bx.doc, Kx.firstChild, rx)) || "JSXFragmentTag" == (null === (Ex = Kx.firstChild) || void 0 === Ex ? void 0 : Ex.name))) {
                  let xx = `${Hx}>`;
                  return {
                    range: Ox.o.cursor(rx + xx.length, -1),
                    changes: {
                      from: rx,
                      insert: xx
                    }
                  }
                }
              } else if (">" == Kx) {
                let Ex = function(xx) {
                  for (;;) {
                    if ("JSXOpenTag" == xx.name || "JSXSelfClosingTag" == xx.name || "JSXFragmentTag" == xx.name) return xx;
                    if ("JSXEscape" == xx.name || !xx.parent) return null;
                    xx = xx.parent
                  }
                }(vx);
                if (Ex && "JSXOpenTag" == Ex.name && !/^\/?>|^<\//.test(Bx.doc.sliceString(rx, rx + 2)) && (Hx = YE(Bx.doc, Ex, rx))) return {
                  range: xx,
                  changes: {
                    from: rx,
                    insert: `</${Hx}>`
                  }
                }
              }
            }
            return {
              range: xx
            }
          }));
        return !ox.changes.empty && (xx.dispatch([vx, Bx.update(ox, {
          userEvent: "input.complete",
          scrollIntoView: !0
        })]), !0)
      }))
  },
  53441: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      C: () => dE,
      F: () => zx,
      J: () => cE,
      M: () => ix,
      P: () => Sx,
      R: () => Fx,
      U: () => qx,
      V: () => Vx,
      Z: () => Ox,
      ab: () => Xx,
      bb: () => Dx,
      c: () => uE,
      db: () => JE,
      e: () => gx,
      gb: () => px,
      h: () => Zx,
      i: () => nx,
      kb: () => AE,
      m: () => yE,
      ob: () => Yx,
      q: () => mx,
      sb: () => jx,
      t: () => nE,
      u: () => Tx,
      v: () => Mx,
      y: () => ex
    });
    var Kx, rx = Hx(53449),
      vx = Hx(53421),
      Bx = Hx(53423),
      ox = Hx(53455),
      fx = Hx(53431);
    const cx = new rx.i;

    function Tx(xx) {
      return vx.s.define({
        combine: xx ? Ex => Ex.concat(xx) : void 0
      })
    }
    const px = new rx.i;
    class hx {
      constructor(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this.data = xx, this.name = Kx, vx.p.prototype.hasOwnProperty("tree") || Object.defineProperty(vx.p.prototype, "tree", {
          get() {
            return jx(this)
          }
        }), this.parser = Ex, this.extension = [Qx.of(this), vx.p.languageData.of(((xx, Ex, Hx) => {
          let Kx = Px(xx, Ex, Hx),
            rx = Kx.type.prop(cx);
          if (!rx) return [];
          let vx = xx.facet(rx),
            Bx = Kx.type.prop(px);
          if (Bx) {
            let rx = Kx.resolve(Ex - Kx.from, Hx);
            for (let Ex of Bx)
              if (Ex.test(rx, xx)) {
                let Hx = xx.facet(Ex.facet);
                return "replace" == Ex.type ? Hx : Hx.concat(vx)
              }
          }
          return vx
        }))].concat(Hx)
      }
      isActiveAt(xx, Ex) {
        return Px(xx, Ex, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1).type.prop(cx) == this.data
      }
      findRegions(xx) {
        let Ex = xx.facet(Qx);
        if ((null === Ex || void 0 === Ex ? void 0 : Ex.data) == this.data) return [{
          from: 0,
          to: xx.doc.length
        }];
        if (!Ex || !Ex.allowsNesting) return [];
        let Hx = [],
          Kx = (xx, Ex) => {
            if (xx.prop(cx) == this.data) return void Hx.push({
              from: Ex,
              to: Ex + xx.length
            });
            let vx = xx.prop(rx.i.mounted);
            if (vx) {
              if (vx.tree.prop(cx) == this.data) {
                if (vx.overlay)
                  for (let xx of vx.overlay) Hx.push({
                    from: xx.from + Ex,
                    to: xx.to + Ex
                  });
                else Hx.push({
                  from: Ex,
                  to: Ex + xx.length
                });
                return
              }
              if (vx.overlay) {
                let xx = Hx.length;
                if (Kx(vx.tree, vx.overlay[0].from + Ex), Hx.length > xx) return
              }
            }
            for (let Hx = 0; Hx < xx.children.length; Hx++) {
              let vx = xx.children[Hx];
              vx instanceof rx.y && Kx(vx, xx.positions[Hx] + Ex)
            }
          };
        return Kx(jx(xx), 0), Hx
      }
      get allowsNesting() {
        return !0
      }
    }

    function Px(xx, Ex, Hx) {
      let Kx = xx.facet(Qx),
        vx = jx(xx).topNode;
      if (!Kx || Kx.allowsNesting)
        for (let Bx = vx; Bx; Bx = Bx.enter(Ex, Hx, rx.f.ExcludeBuffers | rx.f.EnterBracketed)) Bx.type.isTop && (vx = Bx);
      return vx
    }
    hx.setState = vx.L.define();
    class Zx extends hx {
      constructor(xx, Ex, Hx) {
        super(xx, Ex, [], Hx), this.parser = Ex
      }
      static define(xx) {
        let Ex = Tx(xx.languageData);
        return new Zx(Ex, xx.parser.configure({
          props: [cx.add((xx => xx.isTop ? Ex : void 0))]
        }), xx.name)
      }
      configure(xx, Ex) {
        return new Zx(this.data, this.parser.configure(xx), Ex || this.name)
      }
      get allowsNesting() {
        return this.parser.hasWrappers()
      }
    }

    function jx(xx) {
      let Ex = xx.field(hx.state, !1);
      return Ex ? Ex.tree : rx.y.empty
    }

    function Yx(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx.doc.length;
      var Hx;
      return (null === (Hx = xx.field(hx.state, !1)) || void 0 === Hx ? void 0 : Hx.context.isDone(Ex)) || !1
    }

    function Sx(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx.viewport.to,
        Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        Kx = function(xx, Ex) {
          let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
          var Kx;
          let rx = null === (Kx = xx.field(hx.state, !1)) || void 0 === Kx ? void 0 : Kx.context;
          if (!rx) return null;
          let vx = rx.viewport;
          rx.updateViewport({
            from: 0,
            to: Ex
          });
          let Bx = rx.isDone(Ex) || rx.work(Hx, Ex) ? rx.tree : null;
          return rx.updateViewport(vx), Bx
        }(xx.state, Ex, Hx);
      return Kx != jx(xx.state) && xx.dispatch({}), !!Kx
    }
    class dx {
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
      read(xx, Ex) {
        let Hx = this.cursorPos - this.string.length;
        return xx < Hx || Ex >= this.cursorPos ? this.doc.sliceString(xx, Ex) : this.string.slice(xx - Hx, Ex - Hx)
      }
    }
    let Gx = null;
    class ux {
      constructor(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          Kx = arguments.length > 3 ? arguments[3] : void 0,
          rx = arguments.length > 4 ? arguments[4] : void 0,
          vx = arguments.length > 5 ? arguments[5] : void 0,
          Bx = arguments.length > 6 ? arguments[6] : void 0,
          ox = arguments.length > 7 ? arguments[7] : void 0;
        this.parser = xx, this.state = Ex, this.fragments = Hx, this.tree = Kx, this.treeLen = rx, this.viewport = vx, this.skipped = Bx, this.scheduleOn = ox, this.parse = null, this.tempSkipped = []
      }
      static create(xx, Ex, Hx) {
        return new ux(xx, Ex, [], rx.y.empty, 0, Hx, [], null)
      }
      startParse() {
        return this.parser.startParse(new dx(this.state.doc), this.fragments)
      }
      work(xx, Ex) {
        return null != Ex && Ex >= this.state.doc.length && (Ex = void 0), this.tree != rx.y.empty && this.isDone(null !== Ex && void 0 !== Ex ? Ex : this.state.doc.length) ? (this.takeTree(), !0) : this.withContext((() => {
          var Hx;
          if ("number" == typeof xx) {
            let Ex = Date.now() + xx;
            xx = () => Date.now() > Ex
          }
          for (this.parse || (this.parse = this.startParse()), null != Ex && (null == this.parse.stoppedAt || this.parse.stoppedAt > Ex) && Ex < this.state.doc.length && this.parse.stopAt(Ex);;) {
            let Kx = this.parse.advance();
            if (Kx) {
              if (this.fragments = this.withoutTempSkipped(rx.v.addTree(Kx, this.fragments, null != this.parse.stoppedAt)), this.treeLen = null !== (Hx = this.parse.stoppedAt) && void 0 !== Hx ? Hx : this.state.doc.length, this.tree = Kx, this.parse = null, !(this.treeLen < (null !== Ex && void 0 !== Ex ? Ex : this.state.doc.length))) return !0;
              this.parse = this.startParse()
            }
            if (xx()) return !1
          }
        }))
      }
      takeTree() {
        let xx, Ex;
        this.parse && (xx = this.parse.parsedPos) >= this.treeLen && ((null == this.parse.stoppedAt || this.parse.stoppedAt > xx) && this.parse.stopAt(xx), this.withContext((() => {
          for (; !(Ex = this.parse.advance()););
        })), this.treeLen = xx, this.tree = Ex, this.fragments = this.withoutTempSkipped(rx.v.addTree(this.tree, this.fragments, !0)), this.parse = null)
      }
      withContext(xx) {
        let Ex = Gx;
        Gx = this;
        try {
          return xx()
        } finally {
          Gx = Ex
        }
      }
      withoutTempSkipped(xx) {
        for (let Ex; Ex = this.tempSkipped.pop();) xx = ax(xx, Ex.from, Ex.to);
        return xx
      }
      changes(xx, Ex) {
        let {
          fragments: Hx,
          tree: Kx,
          treeLen: vx,
          viewport: Bx,
          skipped: ox
        } = this;
        if (this.takeTree(), !xx.empty) {
          let Ex = [];
          if (xx.iterChangedRanges(((xx, Hx, Kx, rx) => Ex.push({
              fromA: xx,
              toA: Hx,
              fromB: Kx,
              toB: rx
            }))), Hx = rx.v.applyChanges(Hx, Ex), Kx = rx.y.empty, vx = 0, Bx = {
              from: xx.mapPos(Bx.from, -1),
              to: xx.mapPos(Bx.to, 1)
            }, this.skipped.length) {
            ox = [];
            for (let Ex of this.skipped) {
              let Hx = xx.mapPos(Ex.from, 1),
                Kx = xx.mapPos(Ex.to, -1);
              Hx < Kx && ox.push({
                from: Hx,
                to: Kx
              })
            }
          }
        }
        return new ux(this.parser, Ex, Hx, Kx, vx, Bx, ox, this.scheduleOn)
      }
      updateViewport(xx) {
        if (this.viewport.from == xx.from && this.viewport.to == xx.to) return !1;
        this.viewport = xx;
        let Ex = this.skipped.length;
        for (let Hx = 0; Hx < this.skipped.length; Hx++) {
          let {
            from: Ex,
            to: Kx
          } = this.skipped[Hx];
          Ex < xx.to && Kx > xx.from && (this.fragments = ax(this.fragments, Ex, Kx), this.skipped.splice(Hx--, 1))
        }
        return !(this.skipped.length >= Ex) && (this.reset(), !0)
      }
      reset() {
        this.parse && (this.takeTree(), this.parse = null)
      }
      skipUntilInView(xx, Ex) {
        this.skipped.push({
          from: xx,
          to: Ex
        })
      }
      static getSkippingParser(xx) {
        return new class extends rx.r {
          createParse(Ex, Hx, Kx) {
            let vx = Kx[0].from,
              Bx = Kx[Kx.length - 1].to;
            return {
              parsedPos: vx,
              advance() {
                let Ex = Gx;
                if (Ex) {
                  for (let xx of Kx) Ex.tempSkipped.push(xx);
                  xx && (Ex.scheduleOn = Ex.scheduleOn ? Promise.all([Ex.scheduleOn, xx]) : xx)
                }
                return this.parsedPos = Bx, new rx.y(rx.n.none, [], [], Bx - vx)
              },
              stoppedAt: null,
              stopAt() {}
            }
          }
        }
      }
      isDone(xx) {
        xx = Math.min(xx, this.state.doc.length);
        let Ex = this.fragments;
        return this.treeLen >= xx && Ex.length && 0 == Ex[0].from && Ex[0].to >= xx
      }
      static get() {
        return Gx
      }
    }

    function ax(xx, Ex, Hx) {
      return rx.v.applyChanges(xx, [{
        fromA: Ex,
        toA: Hx,
        fromB: Ex,
        toB: Hx
      }])
    }
    class Rx {
      constructor(xx) {
        this.context = xx, this.tree = xx.tree
      }
      apply(xx) {
        if (!xx.docChanged && this.tree == this.context.tree) return this;
        let Ex = this.context.changes(xx.changes, xx.state),
          Hx = this.context.treeLen == xx.startState.doc.length ? void 0 : Math.max(xx.changes.mapPos(this.context.treeLen), Ex.viewport.to);
        return Ex.work(20, Hx) || Ex.takeTree(), new Rx(Ex)
      }
      static init(xx) {
        let Ex = Math.min(3e3, xx.doc.length),
          Hx = ux.create(xx.facet(Qx).parser, xx, {
            from: 0,
            to: Ex
          });
        return Hx.work(20, Ex) || Hx.takeTree(), new Rx(Hx)
      }
    }
    hx.state = vx.P.define({
      create: Rx.init,
      update(xx, Ex) {
        for (let Hx of Ex.effects)
          if (Hx.is(hx.setState)) return Hx.value;
        return Ex.startState.facet(Qx) != Ex.state.facet(Qx) ? Rx.init(Ex.state) : xx.apply(Ex)
      }
    });
    let tx = xx => {
      let Ex = setTimeout((() => xx()), 500);
      return () => clearTimeout(Ex)
    };
    "undefined" != typeof requestIdleCallback && (tx = xx => {
      let Ex = -1,
        Hx = setTimeout((() => {
          Ex = requestIdleCallback(xx, {
            timeout: 400
          })
        }), 100);
      return () => Ex < 0 ? clearTimeout(Hx) : cancelIdleCallback(Ex)
    });
    const Ax = "undefined" != typeof navigator && (null === (Kx = navigator.scheduling) || void 0 === Kx ? void 0 : Kx.isInputPending) ? () => navigator.scheduling.isInputPending() : null,
      bx = Bx.m.fromClass(class {
        constructor(xx) {
          this.view = xx, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork()
        }
        update(xx) {
          let Ex = this.view.state.field(hx.state).context;
          (Ex.updateViewport(xx.view.viewport) || this.view.viewport.to > Ex.treeLen) && this.scheduleWork(), (xx.docChanged || xx.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(Ex)
        }
        scheduleWork() {
          if (this.working) return;
          let {
            state: xx
          } = this.view, Ex = xx.field(hx.state);
          Ex.tree == Ex.context.tree && Ex.context.isDone(xx.doc.length) || (this.working = tx(this.work))
        }
        work(xx) {
          this.working = null;
          let Ex = Date.now();
          if (this.chunkEnd < Ex && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = Ex + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return;
          let {
            state: Hx,
            viewport: {
              to: Kx
            }
          } = this.view, rx = Hx.field(hx.state);
          if (rx.tree == rx.context.tree && rx.context.isDone(Kx + 1e5)) return;
          let vx = Date.now() + Math.min(this.chunkBudget, 100, xx && !Ax ? Math.max(25, xx.timeRemaining() - 5) : 1e9),
            Bx = rx.context.treeLen < Kx && Hx.doc.length > Kx + 1e3,
            ox = rx.context.work((() => Ax && Ax() || Date.now() > vx), Kx + (Bx ? 0 : 1e5));
          this.chunkBudget -= Date.now() - Ex, (ox || this.chunkBudget <= 0) && (rx.context.takeTree(), this.view.dispatch({
            effects: hx.setState.of(new Rx(rx.context))
          })), this.chunkBudget > 0 && (!ox || Bx) && this.scheduleWork(), this.checkAsyncSchedule(rx.context)
        }
        checkAsyncSchedule(xx) {
          xx.scheduleOn && (this.workScheduled++, xx.scheduleOn.then((() => this.scheduleWork())).catch((xx => (0, Bx.O)(this.view.state, xx))).then((() => this.workScheduled--)), xx.scheduleOn = null)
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
      Qx = vx.s.define({
        combine: xx => xx.length ? xx[0] : null,
        enables: xx => [hx.state, bx, Bx.h.contentAttributes.compute([xx], (Ex => {
          let Hx = Ex.facet(xx);
          return Hx && Hx.name ? {
            "data-language": Hx.name
          } : {}
        }))]
      });
    class nx {
      constructor(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        this.language = xx, this.support = Ex, this.extension = [xx, Ex]
      }
    }
    const wx = vx.s.define(),
      Dx = vx.s.define({
        combine: xx => {
          if (!xx.length) return "  ";
          let Ex = xx[0];
          if (!Ex || /\S/.test(Ex) || Array.from(Ex).some((xx => xx != Ex[0]))) throw new Error("Invalid indent unit: " + JSON.stringify(xx[0]));
          return Ex
        }
      });

    function Fx(xx) {
      let Ex = xx.facet(Dx);
      return 9 == Ex.charCodeAt(0) ? xx.tabSize * Ex.length : Ex.length
    }

    function Xx(xx, Ex) {
      let Hx = "",
        Kx = xx.tabSize,
        rx = xx.facet(Dx)[0];
      if ("\t" == rx) {
        for (; Ex >= Kx;) Hx += "\t", Ex -= Kx;
        rx = " "
      }
      for (let vx = 0; vx < Ex; vx++) Hx += rx;
      return Hx
    }

    function qx(xx, Ex) {
      xx instanceof vx.p && (xx = new gx(xx));
      for (let Kx of xx.state.facet(wx)) {
        let Hx = Kx(xx, Ex);
        if (void 0 !== Hx) return Hx
      }
      let Hx = jx(xx.state);
      return Hx.length >= Ex ? function(xx, Ex, Hx) {
        let Kx = Ex.resolveStack(Hx),
          rx = Ex.resolveInner(Hx, -1).resolve(Hx, 0).enterUnfinishedNodesBefore(Hx);
        if (rx != Kx.node) {
          let xx = [];
          for (let Ex = rx; Ex && !(Ex.from < Kx.node.from || Ex.to > Kx.node.to || Ex.from == Kx.node.from && Ex.type == Kx.node.type); Ex = Ex.parent) xx.push(Ex);
          for (let Ex = xx.length - 1; Ex >= 0; Ex--) Kx = {
            node: xx[Ex],
            next: Kx
          }
        }
        return Ix(Kx, xx, Hx)
      }(xx, Hx, Ex) : null
    }
    class gx {
      constructor(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.state = xx, this.options = Ex, this.unit = Fx(xx)
      }
      lineAt(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Hx = this.state.doc.lineAt(xx),
          {
            simulateBreak: Kx,
            simulateDoubleBreak: rx
          } = this.options;
        return null != Kx && Kx >= Hx.from && Kx <= Hx.to ? rx && Kx == xx ? {
          text: "",
          from: xx
        } : (Ex < 0 ? Kx < xx : Kx <= xx) ? {
          text: Hx.text.slice(Kx - Hx.from),
          from: Kx
        } : {
          text: Hx.text.slice(0, Kx - Hx.from),
          from: Hx.from
        } : Hx
      }
      textAfterPos(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        if (this.options.simulateDoubleBreak && xx == this.options.simulateBreak) return "";
        let {
          text: Hx,
          from: Kx
        } = this.lineAt(xx, Ex);
        return Hx.slice(xx - Kx, Math.min(Hx.length, xx + 100 - Kx))
      }
      column(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: Hx,
            from: Kx
          } = this.lineAt(xx, Ex),
          rx = this.countColumn(Hx, xx - Kx),
          vx = this.options.overrideIndentation ? this.options.overrideIndentation(Kx) : -1;
        return vx > -1 && (rx += vx - this.countColumn(Hx, Hx.search(/\S|$/))), rx
      }
      countColumn(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx.length;
        return (0, vx.fb)(xx, this.state.tabSize, Ex)
      }
      lineIndent(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: Hx,
            from: Kx
          } = this.lineAt(xx, Ex),
          rx = this.options.overrideIndentation;
        if (rx) {
          let xx = rx(Kx);
          if (xx > -1) return xx
        }
        return this.countColumn(Hx, Hx.search(/\S|$/))
      }
      get simulatedBreak() {
        return this.options.simulateBreak || null
      }
    }
    const Vx = new rx.i;

    function Ix(xx, Ex, Hx) {
      for (let Kx = xx; Kx; Kx = Kx.next) {
        let xx = lx(Kx.node);
        if (xx) return xx(Ux.create(Ex, Hx, Kx))
      }
      return 0
    }

    function lx(xx) {
      let Ex = xx.type.prop(Vx);
      if (Ex) return Ex;
      let Hx, Kx = xx.firstChild;
      if (Kx && (Hx = Kx.type.prop(rx.i.closedBy))) {
        let Ex = xx.lastChild,
          Kx = Ex && Hx.indexOf(Ex.name) > -1;
        return xx => Jx(xx, !0, 1, void 0, Kx && ! function(xx) {
          return xx.pos == xx.options.simulateBreak && xx.options.simulateDoubleBreak
        }(xx) ? Ex.from : void 0)
      }
      return null == xx.parent ? yx : null
    }

    function yx() {
      return 0
    }
    class Ux extends gx {
      constructor(xx, Ex, Hx) {
        super(xx.state, xx.options), this.base = xx, this.pos = Ex, this.context = Hx
      }
      get node() {
        return this.context.node
      }
      static create(xx, Ex, Hx) {
        return new Ux(xx, Ex, Hx)
      }
      get textAfter() {
        return this.textAfterPos(this.pos)
      }
      get baseIndent() {
        return this.baseIndentFor(this.node)
      }
      baseIndentFor(xx) {
        let Ex = this.state.doc.lineAt(xx.from);
        for (;;) {
          let Hx = xx.resolve(Ex.from);
          for (; Hx.parent && Hx.parent.from == Hx.from;) Hx = Hx.parent;
          if (kx(Hx, xx)) break;
          Ex = this.state.doc.lineAt(Hx.from)
        }
        return this.lineIndent(Ex.from)
      }
      continue () {
        return Ix(this.context.next, this.base, this.pos)
      }
    }

    function kx(xx, Ex) {
      for (let Hx = Ex; Hx; Hx = Hx.parent)
        if (xx == Hx) return !0;
      return !1
    }

    function Mx(xx) {
      let {
        closing: Ex,
        align: Hx = !0,
        units: Kx = 1
      } = xx;
      return xx => Jx(xx, Hx, Kx, Ex)
    }

    function Jx(xx, Ex, Hx, Kx, rx) {
      let vx = xx.textAfter,
        Bx = vx.match(/^\s*/)[0].length,
        ox = Kx && vx.slice(Bx, Bx + Kx.length) == Kx || rx == xx.pos + Bx,
        fx = Ex ? function(xx) {
          let Ex = xx.node,
            Hx = Ex.childAfter(Ex.from),
            Kx = Ex.lastChild;
          if (!Hx) return null;
          let rx = xx.options.simulateBreak,
            vx = xx.state.doc.lineAt(Hx.from),
            Bx = null == rx || rx <= vx.from ? vx.to : Math.min(vx.to, rx);
          for (let ox = Hx.to;;) {
            let xx = Ex.childAfter(ox);
            if (!xx || xx == Kx) return null;
            if (!xx.type.isSkipped) {
              if (xx.from >= Bx) return null;
              let Ex = /^ */.exec(vx.text.slice(Hx.to - vx.from))[0].length;
              return {
                from: Hx.from,
                to: Hx.to + Ex
              }
            }
            ox = xx.to
          }
        }(xx) : null;
      return fx ? ox ? xx.column(fx.from) : xx.column(fx.to) : xx.baseIndent + (ox ? 0 : xx.unit * Hx)
    }
    const ex = xx => xx.baseIndent;

    function mx() {
      let {
        except: xx,
        units: Ex = 1
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return Hx => {
        let Kx = xx && xx.test(Hx.textAfter);
        return Hx.baseIndent + (Kx ? 0 : Ex * Hx.unit)
      }
    }
    const Lx = 200;

    function Ox() {
      return vx.p.transactionFilter.of((xx => {
        if (!xx.docChanged || !xx.isUserEvent("input.type") && !xx.isUserEvent("input.complete")) return xx;
        let Ex = xx.startState.languageDataAt("indentOnInput", xx.startState.selection.main.head);
        if (!Ex.length) return xx;
        let Hx = xx.newDoc,
          {
            head: Kx
          } = xx.newSelection.main,
          rx = Hx.lineAt(Kx);
        if (Kx > rx.from + Lx) return xx;
        let vx = Hx.sliceString(rx.from, Kx);
        if (!Ex.some((xx => xx.test(vx)))) return xx;
        let {
          state: Bx
        } = xx, ox = -1, fx = [];
        for (let {
            head: cx
          }
          of Bx.selection.Ph) {
          let xx = Bx.doc.lineAt(cx);
          if (xx.from == ox) continue;
          ox = xx.from;
          let Ex = qx(Bx, xx.from);
          if (null == Ex) continue;
          let Hx = /^\s*/.exec(xx.text)[0],
            Kx = Xx(Bx, Ex);
          Hx != Kx && fx.push({
            from: xx.from,
            to: xx.from + Hx.length,
            insert: Kx
          })
        }
        return fx.length ? [xx, {
          changes: fx,
          sequential: !0
        }] : xx
      }))
    }
    const Wx = vx.s.define(),
      ix = new rx.i;

    function zx(xx) {
      let Ex = xx.firstChild,
        Hx = xx.lastChild;
      return Ex && Ex.to < Hx.from ? {
        from: Ex.to,
        to: Hx.type.isError ? xx.to : Hx.from
      } : null
    }

    function Nx(xx) {
      let Ex = xx.lastChild;
      return Ex && Ex.to == xx.to && Ex.type.isError
    }

    function Cx(xx, Ex, Hx) {
      for (let Kx of xx.facet(Wx)) {
        let rx = Kx(xx, Ex, Hx);
        if (rx) return rx
      }
      return function(xx, Ex, Hx) {
        let Kx = jx(xx);
        if (Kx.length < Hx) return null;
        let rx = null;
        for (let vx = Kx.resolveStack(Hx, 1); vx; vx = vx.next) {
          let Bx = vx.node;
          if (Bx.to <= Hx || Bx.from > Hx) continue;
          if (rx && Bx.from < Ex) break;
          let ox = Bx.type.prop(ix);
          if (ox && (Bx.to < Kx.length - 50 || Kx.length == xx.doc.length || !Nx(Bx))) {
            let Kx = ox(Bx, xx);
            Kx && Kx.from <= Hx && Kx.from >= Ex && Kx.to > Hx && (rx = Kx)
          }
        }
        return rx
      }(xx, Ex, Hx)
    }

    function sx(xx, Ex) {
      let Hx = Ex.mapPos(xx.from, 1),
        Kx = Ex.mapPos(xx.to, -1);
      return Hx >= Kx ? void 0 : {
        from: Hx,
        to: Kx
      }
    }
    const xE = vx.L.define({
        map: sx
      }),
      EE = vx.L.define({
        map: sx
      });

    function HE(xx) {
      let Ex = [];
      for (let {
          head: Hx
        }
        of xx.state.selection.Ph) Ex.some((xx => xx.from <= Hx && xx.to >= Hx)) || Ex.push(xx.lineBlockAt(Hx));
      return Ex
    }
    const KE = vx.P.define({
      create: () => Bx.c.none,
      update(xx, Ex) {
        Ex.isUserEvent("delete") && Ex.changes.iterChangedRanges(((Ex, Hx) => xx = rE(xx, Ex, Hx))), xx = xx.map(Ex.changes);
        for (let Hx of Ex.effects)
          if (Hx.is(xE) && !BE(xx, Hx.value.from, Hx.value.to)) {
            let {
              preparePlaceholder: Kx
            } = Ex.state.facet(pE), rx = Kx ? Bx.c.replace({
              widget: new jE(Kx(Ex.state, Hx.value))
            }) : ZE;
            xx = xx.update({
              add: [rx.range(Hx.value.from, Hx.value.to)]
            })
          } else Hx.is(EE) && (xx = xx.update({
            filter: (xx, Ex) => Hx.value.from != xx || Hx.value.to != Ex,
            filterFrom: Hx.value.from,
            filterTo: Hx.value.to
          }));
        return Ex.selection && (xx = rE(xx, Ex.selection.main.head)), xx
      },
      provide: xx => Bx.h.mK.from(xx),
      toJSON(xx, Ex) {
        let Hx = [];
        return xx.between(0, Ex.doc.length, ((xx, Ex) => {
          Hx.push(xx, Ex)
        })), Hx
      },
      fromJSON(xx) {
        if (!Array.isArray(xx) || xx.length % 2) throw new RangeError("Invalid JSON for fold state");
        let Ex = [];
        for (let Hx = 0; Hx < xx.length;) {
          let Kx = xx[Hx++],
            rx = xx[Hx++];
          if ("number" != typeof Kx || "number" != typeof rx) throw new RangeError("Invalid JSON for fold state");
          Ex.push(ZE.range(Kx, rx))
        }
        return Bx.c.set(Ex, !0)
      }
    });

    function rE(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ex,
        Kx = !1;
      return xx.between(Ex, Hx, ((xx, rx) => {
        xx < Hx && rx > Ex && (Kx = !0)
      })), Kx ? xx.update({
        filterFrom: Ex,
        filterTo: Hx,
        filter: (xx, Kx) => xx >= Hx || Kx <= Ex
      }) : xx
    }

    function vE(xx, Ex, Hx) {
      var Kx;
      let rx = null;
      return null === (Kx = xx.field(KE, !1)) || void 0 === Kx || Kx.between(Ex, Hx, ((xx, Ex) => {
        (!rx || rx.from > xx) && (rx = {
          from: xx,
          to: Ex
        })
      })), rx
    }

    function BE(xx, Ex, Hx) {
      let Kx = !1;
      return xx.between(Ex, Ex, ((xx, rx) => {
        xx == Ex && rx == Hx && (Kx = !0)
      })), Kx
    }

    function oE(xx, Ex) {
      return xx.field(KE, !1) ? Ex : Ex.concat(vx.L.appendConfig.of(hE()))
    }

    function fE(xx, Ex) {
      let Hx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
        Kx = xx.state.doc.lineAt(Ex.from).number,
        rx = xx.state.doc.lineAt(Ex.to).number;
      return Bx.h.announce.of(`${xx.state.phrase(Hx?"Folded lines":"Unfolded lines")} ${Kx} ${xx.state.phrase("to")} ${rx}.`)
    }
    const cE = [{
        key: "Ctrl-Shift-[",
        mac: "Cmd-Alt-[",
        run: xx => {
          for (let Ex of HE(xx)) {
            let Hx = Cx(xx.state, Ex.from, Ex.to);
            if (Hx) return xx.dispatch({
              effects: oE(xx.state, [xE.of(Hx), fE(xx, Hx)])
            }), !0
          }
          return !1
        }
      }, {
        key: "Ctrl-Shift-]",
        mac: "Cmd-Alt-]",
        run: xx => {
          if (!xx.state.field(KE, !1)) return !1;
          let Ex = [];
          for (let Hx of HE(xx)) {
            let Kx = vE(xx.state, Hx.from, Hx.to);
            Kx && Ex.push(EE.of(Kx), fE(xx, Kx, !1))
          }
          return Ex.length && xx.dispatch({
            effects: Ex
          }), Ex.length > 0
        }
      }, {
        key: "Ctrl-Alt-[",
        run: xx => {
          let {
            state: Ex
          } = xx, Hx = [];
          for (let Kx = 0; Kx < Ex.doc.length;) {
            let rx = xx.lineBlockAt(Kx),
              vx = Cx(Ex, rx.from, rx.to);
            vx && Hx.push(xE.of(vx)), Kx = (vx ? xx.lineBlockAt(vx.to) : rx).to + 1
          }
          return Hx.length && xx.dispatch({
            effects: oE(xx.state, Hx)
          }), !!Hx.length
        }
      }, {
        key: "Ctrl-Alt-]",
        run: xx => {
          let Ex = xx.state.field(KE, !1);
          if (!Ex || !Ex.size) return !1;
          let Hx = [];
          return Ex.between(0, xx.state.doc.length, ((xx, Ex) => {
            Hx.push(EE.of({
              from: xx,
              to: Ex
            }))
          })), xx.dispatch({
            effects: Hx
          }), !0
        }
      }],
      TE = {
        placeholderDOM: null,
        preparePlaceholder: null,
        placeholderText: "\u2026"
      },
      pE = vx.s.define({
        combine: xx => (0, vx.bb)(xx, TE)
      });

    function hE(xx) {
      let Ex = [KE, GE];
      return xx && Ex.push(pE.of(xx)), Ex
    }

    function PE(xx, Ex) {
      let {
        state: Hx
      } = xx, Kx = Hx.facet(pE), rx = Ex => {
        let Hx = xx.lineBlockAt(xx.posAtDOM(Ex.target)),
          Kx = vE(xx.state, Hx.from, Hx.to);
        Kx && xx.dispatch({
          effects: EE.of(Kx)
        }), Ex.preventDefault()
      };
      if (Kx.placeholderDOM) return Kx.placeholderDOM(xx, rx, Ex);
      let vx = document.createElement("span");
      return vx.textContent = Kx.placeholderText, vx.setAttribute("aria-label", Hx.phrase("folded code")), vx.title = Hx.phrase("unfold"), vx.className = "cm-foldPlaceholder", vx.onclick = rx, vx
    }
    const ZE = Bx.c.replace({
      widget: new class extends Bx.n {
        toDOM(xx) {
          return PE(xx, null)
        }
      }
    });
    class jE extends Bx.n {
      constructor(xx) {
        super(), this.value = xx
      }
      eq(xx) {
        return this.value == xx.value
      }
      toDOM(xx) {
        return PE(xx, this.value)
      }
    }
    const YE = {
      openText: "\u2304",
      closedText: "\u203a",
      markerDOM: null,
      domEventHandlers: {},
      foldingChanged: () => !1
    };
    class SE extends Bx.k {
      constructor(xx, Ex) {
        super(), this.config = xx, this.open = Ex
      }
      eq(xx) {
        return this.config == xx.config && this.open == xx.open
      }
      toDOM(xx) {
        if (this.config.markerDOM) return this.config.markerDOM(this.open);
        let Ex = document.createElement("span");
        return Ex.textContent = this.open ? this.config.openText : this.config.closedText, Ex.title = xx.state.phrase(this.open ? "Fold line" : "Unfold line"), Ex
      }
    }

    function dE() {
      let xx = {
          ...YE,
          ...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
        },
        Ex = new SE(xx, !0),
        Hx = new SE(xx, !1),
        Kx = Bx.m.fromClass(class {
          constructor(xx) {
            this.from = xx.viewport.from, this.markers = this.buildMarkers(xx)
          }
          update(Ex) {
            (Ex.docChanged || Ex.viewportChanged || Ex.startState.facet(Qx) != Ex.state.facet(Qx) || Ex.startState.field(KE, !1) != Ex.state.field(KE, !1) || jx(Ex.startState) != jx(Ex.state) || xx.foldingChanged(Ex)) && (this.markers = this.buildMarkers(Ex.view))
          }
          buildMarkers(xx) {
            let Kx = new vx.A;
            for (let rx of xx.viewportLineBlocks) {
              let vx = vE(xx.state, rx.from, rx.to) ? Hx : Cx(xx.state, rx.from, rx.to) ? Ex : null;
              vx && Kx.add(rx.from, rx.from, vx)
            }
            return Kx.finish()
          }
        }),
        {
          domEventHandlers: rx
        } = xx;
      return [Kx, (0, Bx.A)({
        class: "cm-foldGutter",
        markers(xx) {
          var Ex;
          return (null === (Ex = xx.plugin(Kx)) || void 0 === Ex ? void 0 : Ex.markers) || vx.D.empty
        },
        initialSpacer: () => new SE(xx, !1),
        domEventHandlers: {
          ...rx,
          click: (xx, Ex, Hx) => {
            if (rx.click && rx.click(xx, Ex, Hx)) return !0;
            let Kx = vE(xx.state, Ex.from, Ex.to);
            if (Kx) return xx.dispatch({
              effects: EE.of(Kx)
            }), !0;
            let vx = Cx(xx.state, Ex.from, Ex.to);
            return !!vx && (xx.dispatch({
              effects: xE.of(vx)
            }), !0)
          }
        }
      }), hE()]
    }
    const GE = Bx.h.baseTheme({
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
    class uE {
      constructor(xx, Ex) {
        let Hx;

        function Kx(xx) {
          let Ex = fx.b.newName();
          return (Hx || (Hx = Object.create(null)))["." + Ex] = xx, Ex
        }
        this.specs = xx;
        const rx = "string" == typeof Ex.all ? Ex.all : Ex.all ? Kx(Ex.all) : void 0,
          vx = Ex.scope;
        this.scope = vx instanceof hx ? xx => xx.prop(cx) == vx.data : vx ? xx => xx == vx : void 0, this.style = (0, ox.g)(xx.map((xx => ({
          tag: xx.tag,
          class: xx.class || Kx(Object.assign({}, xx, {
            tag: null
          }))
        }))), {
          all: rx
        }).style, this.module = Hx ? new fx.b(Hx) : null, this.themeType = Ex.themeType
      }
      static define(xx, Ex) {
        return new uE(xx, Ex || {})
      }
    }
    const aE = vx.s.define(),
      RE = vx.s.define({
        combine: xx => xx.length ? [xx[0]] : null
      });

    function tE(xx) {
      let Ex = xx.facet(aE);
      return Ex.length ? Ex : xx.facet(RE)
    }

    function AE(xx, Ex) {
      let Hx, Kx = [QE];
      return xx instanceof uE && (xx.module && Kx.push(Bx.h.styleModule.of(xx.module)), Hx = xx.themeType), (null === Ex || void 0 === Ex ? void 0 : Ex.fallback) ? Kx.push(RE.of(xx)) : Hx ? Kx.push(aE.computeN([Bx.h.darkTheme], (Ex => Ex.facet(Bx.h.darkTheme) == ("dark" == Hx) ? [xx] : []))) : Kx.push(aE.of(xx)), Kx
    }
    class bE {
      constructor(xx) {
        this.markCache = Object.create(null), this.tree = jx(xx.state), this.mK = this.buildDeco(xx, tE(xx.state)), this.decoratedTo = xx.viewport.to
      }
      update(xx) {
        let Ex = jx(xx.state),
          Hx = tE(xx.state),
          Kx = Hx != tE(xx.startState),
          {
            viewport: rx
          } = xx.view,
          vx = xx.changes.mapPos(this.decoratedTo, 1);
        Ex.length < rx.to && !Kx && Ex.type == this.tree.type && vx >= rx.to ? (this.mK = this.mK.map(xx.changes), this.decoratedTo = vx) : (Ex != this.tree || xx.viewportChanged || Kx) && (this.tree = Ex, this.mK = this.buildDeco(xx.view, Hx), this.decoratedTo = rx.to)
      }
      buildDeco(xx, Ex) {
        if (!Ex || !this.tree.length) return Bx.c.none;
        let Hx = new vx.A;
        for (let {
            from: Kx,
            to: rx
          }
          of xx.crx)(0, ox.d)(this.tree, Ex, ((xx, Ex, Kx) => {
          Hx.add(xx, Ex, this.markCache[Kx] || (this.markCache[Kx] = Bx.c.mark({
            class: Kx
          })))
        }), Kx, rx);
        return Hx.finish()
      }
    }
    const QE = vx.w.high(Bx.m.fromClass(bE, {
        mK: xx => xx.mK
      })),
      nE = uE.define([{
        tag: ox.k.meta,
        color: "#404740"
      }, {
        tag: ox.k.link,
        textDecoration: "underline"
      }, {
        tag: ox.k.heading,
        textDecoration: "underline",
        fontWeight: "bold"
      }, {
        tag: ox.k.emphasis,
        fontStyle: "italic"
      }, {
        tag: ox.k.strong,
        fontWeight: "bold"
      }, {
        tag: ox.k.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: ox.k.keyword,
        color: "#708"
      }, {
        tag: [ox.k.atom, ox.k.bool, ox.k.url, ox.k.contentSeparator, ox.k.labelName],
        color: "#219"
      }, {
        tag: [ox.k.literal, ox.k.inserted],
        color: "#164"
      }, {
        tag: [ox.k.string, ox.k.deleted],
        color: "#a11"
      }, {
        tag: [ox.k.regexp, ox.k.escape, ox.k.special(ox.k.string)],
        color: "#e40"
      }, {
        tag: ox.k.definition(ox.k.variableName),
        color: "#00f"
      }, {
        tag: ox.k.local(ox.k.variableName),
        color: "#30a"
      }, {
        tag: [ox.k.typeName, ox.k.namespace],
        color: "#085"
      }, {
        tag: ox.k.className,
        color: "#167"
      }, {
        tag: [ox.k.special(ox.k.variableName), ox.k.macroName],
        color: "#256"
      }, {
        tag: ox.k.definition(ox.k.propertyName),
        color: "#00c"
      }, {
        tag: ox.k.comment,
        color: "#940"
      }, {
        tag: ox.k.invalid,
        color: "#f00"
      }]),
      wE = Bx.h.baseTheme({
        "&.cm-focused .cm-matchingBracket": {
          backgroundColor: "#328c8252"
        },
        "&.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#bb555544"
        }
      }),
      DE = 1e4,
      FE = "()[]{}",
      XE = vx.s.define({
        combine: xx => (0, vx.bb)(xx, {
          afterCursor: !0,
          brackets: FE,
          maxScanDistance: DE,
          renderMatch: VE
        })
      }),
      qE = Bx.c.mark({
        class: "cm-matchingBracket"
      }),
      gE = Bx.c.mark({
        class: "cm-nonmatchingBracket"
      });

    function VE(xx) {
      let Ex = [],
        Hx = xx.matched ? qE : gE;
      return Ex.push(Hx.range(xx.start.from, xx.start.to)), xx.end && Ex.push(Hx.range(xx.end.from, xx.end.to)), Ex
    }

    function IE(xx) {
      let Ex = [],
        Hx = xx.facet(XE);
      for (let Kx of xx.selection.Ph) {
        if (!Kx.empty) continue;
        let rx = JE(xx, Kx.head, -1, Hx) || Kx.head > 0 && JE(xx, Kx.head - 1, 1, Hx) || Hx.afterCursor && (JE(xx, Kx.head, 1, Hx) || Kx.head < xx.doc.length && JE(xx, Kx.head + 1, -1, Hx));
        rx && (Ex = Ex.concat(Hx.renderMatch(rx, xx)))
      }
      return Bx.c.set(Ex, !0)
    }
    const lE = [Bx.m.fromClass(class {
      constructor(xx) {
        this.paused = !1, this.mK = IE(xx.state)
      }
      update(xx) {
        (xx.docChanged || xx.selectionSet || this.paused) && (xx.view.composing ? (this.mK = this.mK.map(xx.changes), this.paused = !0) : (this.mK = IE(xx.state), this.paused = !1))
      }
    }, {
      mK: xx => xx.mK
    }), wE];

    function yE() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [XE.of(xx), lE]
    }
    const UE = new rx.i;

    function kE(xx, Ex, Hx) {
      let Kx = xx.prop(Ex < 0 ? rx.i.openedBy : rx.i.closedBy);
      if (Kx) return Kx;
      if (1 == xx.name.length) {
        let Kx = Hx.indexOf(xx.name);
        if (Kx > -1 && Kx % 2 == (Ex < 0 ? 1 : 0)) return [Hx[Kx + Ex]]
      }
      return null
    }

    function ME(xx) {
      let Ex = xx.type.prop(UE);
      return Ex ? Ex(xx.node) : xx
    }

    function JE(xx, Ex, Hx) {
      let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        rx = Kx.maxScanDistance || DE,
        vx = Kx.brackets || FE,
        Bx = jx(xx),
        ox = Bx.resolveInner(Ex, Hx);
      for (let fx = ox; fx; fx = fx.parent) {
        let Kx = kE(fx.type, Hx, vx);
        if (Kx && fx.from < fx.to) {
          let rx = ME(fx);
          if (rx && (Hx > 0 ? Ex >= rx.from && Ex < rx.to : Ex > rx.from && Ex <= rx.to)) return eE(xx, Ex, Hx, fx, rx, Kx, vx)
        }
      }
      return function(xx, Ex, Hx, Kx, rx, vx, Bx) {
        if (Hx < 0 ? !Ex : Ex == xx.doc.length) return null;
        let ox = Hx < 0 ? xx.sliceDoc(Ex - 1, Ex) : xx.sliceDoc(Ex, Ex + 1),
          fx = Bx.indexOf(ox);
        if (fx < 0 || fx % 2 == 0 != Hx > 0) return null;
        let cx = {
            from: Hx < 0 ? Ex - 1 : Ex,
            to: Hx > 0 ? Ex + 1 : Ex
          },
          Tx = xx.doc.iterRange(Ex, Hx > 0 ? xx.doc.length : 0),
          px = 0;
        for (let hx = 0; !Tx.next().done && hx <= vx;) {
          let xx = Tx.value;
          Hx < 0 && (hx += xx.length);
          let vx = Ex + hx * Hx;
          for (let Ex = Hx > 0 ? 0 : xx.length - 1, ox = Hx > 0 ? xx.length : -1; Ex != ox; Ex += Hx) {
            let ox = Bx.indexOf(xx[Ex]);
            if (!(ox < 0 || Kx.resolveInner(vx + Ex, 1).type != rx))
              if (ox % 2 == 0 == Hx > 0) px++;
              else {
                if (1 == px) return {
                  start: cx,
                  end: {
                    from: vx + Ex,
                    to: vx + Ex + 1
                  },
                  matched: ox >> 1 == fx >> 1
                };
                px--
              }
          }
          Hx > 0 && (hx += xx.length)
        }
        return Tx.done ? {
          start: cx,
          matched: !1
        } : null
      }(xx, Ex, Hx, Bx, ox.type, rx, vx)
    }

    function eE(xx, Ex, Hx, Kx, rx, vx, Bx) {
      let ox = Kx.parent,
        fx = {
          from: rx.from,
          to: rx.to
        },
        cx = 0,
        Tx = null === ox || void 0 === ox ? void 0 : ox.cursor();
      if (Tx && (Hx < 0 ? Tx.childBefore(Kx.from) : Tx.childAfter(Kx.to)))
        do {
          if (Hx < 0 ? Tx.to <= Kx.from : Tx.from >= Kx.to) {
            if (0 == cx && vx.indexOf(Tx.type.name) > -1 && Tx.from < Tx.to) {
              let xx = ME(Tx);
              return {
                start: fx,
                end: xx ? {
                  from: xx.from,
                  to: xx.to
                } : void 0,
                matched: !0
              }
            }
            if (kE(Tx.type, Hx, Bx)) cx++;
            else if (kE(Tx.type, -Hx, Bx)) {
              if (0 == cx) {
                let xx = ME(Tx);
                return {
                  start: fx,
                  end: xx && xx.from < xx.to ? {
                    from: xx.from,
                    to: xx.to
                  } : void 0,
                  matched: !1
                }
              }
              cx--
            }
          }
        } while (Hx < 0 ? Tx.prevSibling() : Tx.nextSibling());
      return {
        start: fx,
        matched: !1
      }
    }
    const mE = Object.create(null),
      LE = [rx.n.none],
      OE = [],
      WE = Object.create(null),
      iE = Object.create(null);
    for (let [CE, sE] of [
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
      ]) iE[CE] = NE(mE, sE);

    function zE(xx, Ex) {
      OE.indexOf(xx) > -1 || (OE.push(xx), console.warn(Ex))
    }

    function NE(xx, Ex) {
      let Hx = [];
      for (let rx of Ex.split(" ")) {
        let Ex = [];
        for (let Hx of rx.split(".")) {
          let Kx = xx[Hx] || ox.k[Hx];
          Kx ? "function" == typeof Kx ? Ex.length ? Ex = Ex.map(Kx) : zE(Hx, `Modifier ${Hx} used at start of tag`) : Ex.length ? zE(Hx, `Tag ${Hx} used as modifier`) : Ex = Array.isArray(Kx) ? Kx : [Kx] : zE(Hx, `Unknown highlighting tag ${Hx}`)
        }
        for (let xx of Ex) Hx.push(xx)
      }
      if (!Hx.length) return 0;
      let Kx = Ex.replace(/ /g, "_"),
        vx = Kx + " " + Hx.map((xx => xx.id)),
        Bx = WE[vx];
      if (Bx) return Bx.id;
      let fx = WE[vx] = rx.n.define({
        id: LE.length,
        name: Kx,
        props: [(0, ox.e)({
          [Kx]: Hx
        })]
      });
      return LE.push(fx), fx.id
    }
    Bx.f.RTL, Bx.f.LTR
  },
  53476: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Gx,
      f: () => tx
    });
    var Kx = Hx(53423),
      rx = Hx(53421),
      vx = Hx(53437);
    class Bx {
      constructor(xx, Ex, Hx) {
        this.from = xx, this.to = Ex, this.diagnostic = Hx
      }
    }
    class ox {
      constructor(xx, Ex, Hx) {
        this.diagnostics = xx, this.panel = Ex, this.selected = Hx
      }
      static init(xx, Ex, Hx) {
        let vx = Hx.facet(ax).markerFilter;
        vx && (xx = vx(xx, Hx));
        let Bx = xx.slice().sort(((xx, Ex) => xx.from - Ex.from || xx.to - Ex.to)),
          cx = new rx.A,
          Tx = [],
          px = 0,
          hx = Hx.doc.iter(),
          Px = 0,
          Zx = Hx.doc.length;
        for (let rx = 0;;) {
          let xx, Ex, Hx = rx == Bx.length ? null : Bx[rx];
          if (!Hx && !Tx.length) break;
          if (Tx.length) xx = px, Ex = Tx.reduce(((xx, Ex) => Math.min(xx, Ex.to)), Hx && Hx.from > xx ? Hx.from : 1e8);
          else {
            if (xx = Hx.from, xx > Zx) break;
            Ex = Hx.to, Tx.push(Hx), rx++
          }
          for (; rx < Bx.length;) {
            let Hx = Bx[rx];
            if (Hx.from != xx || !(Hx.to > Hx.from || Hx.to == xx)) {
              Ex = Math.min(Hx.from, Ex);
              break
            }
            Tx.push(Hx), rx++, Ex = Math.min(Hx.to, Ex)
          }
          Ex = Math.min(Ex, Zx);
          let vx = !1;
          if (Tx.some((Hx => Hx.from == xx && (Hx.to == Ex || Ex == Zx))) && (vx = xx == Ex, !vx && Ex - xx < 10)) {
            let Hx = xx - (Px + hx.value.length);
            Hx > 0 && (hx.next(Hx), Px = xx);
            for (let Kx = xx;;) {
              if (Kx >= Ex) {
                vx = !0;
                break
              }
              if (!hx.lineBreak && Px + hx.value.length > Kx) break;
              Kx = Px + hx.value.length, Px += hx.value.length, hx.next()
            }
          }
          let ox = gx(Tx);
          if (vx) cx.add(xx, xx, Kx.c.widget({
            widget: new Qx(ox),
            diagnostics: Tx.slice()
          }));
          else {
            let Hx = Tx.reduce(((xx, Ex) => Ex.markClass ? xx + " " + Ex.markClass : xx), "");
            cx.add(xx, Ex, Kx.c.mark({
              class: "cm-lintRange cm-lintRange-" + ox + Hx,
              diagnostics: Tx.slice(),
              inclusiveEnd: Tx.some((xx => xx.to > Ex))
            }))
          }
          if (px = Ex, px == Zx) break;
          for (let Kx = 0; Kx < Tx.length; Kx++) Tx[Kx].to <= px && Tx.splice(Kx--, 1)
        }
        let jx = cx.finish();
        return new ox(jx, Ex, fx(jx))
      }
    }

    function fx(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        Kx = null;
      return xx.between(Hx, 1e9, ((xx, Hx, rx) => {
        let {
          spec: vx
        } = rx;
        if (!(Ex && vx.diagnostics.indexOf(Ex) < 0))
          if (Kx) {
            if (vx.diagnostics.indexOf(Kx.diagnostic) < 0) return !1;
            Kx = new Bx(Kx.from, Hx, Kx.diagnostic)
          } else Kx = new Bx(xx, Hx, Ex || vx.diagnostics[0])
      })), Kx
    }

    function cx(xx, Ex) {
      let Hx = Ex.pos,
        Kx = Ex.end || Hx,
        rx = xx.state.facet(ax).hideOn(xx, Hx, Kx);
      if (null != rx) return rx;
      let vx = xx.startState.doc.lineAt(Ex.pos);
      return !(!xx.effects.some((xx => xx.is(px))) && !xx.changes.touchesRange(vx.from, Math.max(vx.to, Kx)))
    }

    function Tx(xx, Ex) {
      return xx.field(Zx, !1) ? Ex : Ex.concat(rx.L.appendConfig.of(Vx))
    }
    const px = rx.L.define(),
      hx = rx.L.define(),
      Px = rx.L.define(),
      Zx = rx.P.define({
        create: () => new ox(Kx.c.none, null, null),
        update(xx, Ex) {
          if (Ex.docChanged && xx.diagnostics.size) {
            let Hx = xx.diagnostics.map(Ex.changes),
              Kx = null,
              rx = xx.panel;
            if (xx.selected) {
              let rx = Ex.changes.mapPos(xx.selected.from, 1);
              Kx = fx(Hx, xx.selected.diagnostic, rx) || fx(Hx, null, rx)
            }!Hx.size && rx && Ex.state.facet(ax).autoPanel && (rx = null), xx = new ox(Hx, rx, Kx)
          }
          for (let Hx of Ex.effects)
            if (Hx.is(px)) {
              let Kx = Ex.state.facet(ax).autoPanel ? Hx.value.length ? wx.open : null : xx.panel;
              xx = ox.init(Hx.value, Kx, Ex.state)
            } else Hx.is(hx) ? xx = new ox(xx.diagnostics, Hx.value ? wx.open : null, xx.selected) : Hx.is(Px) && (xx = new ox(xx.diagnostics, xx.panel, Hx.value));
          return xx
        },
        provide: xx => [Kx.ab.from(xx, (xx => xx.panel)), Kx.h.mK.from(xx, (xx => xx.diagnostics))]
      });
    const jx = Kx.c.mark({
      class: "cm-lintRange cm-lintRange-active"
    });

    function Yx(xx, Ex, Hx) {
      let Kx, {
          diagnostics: rx
        } = xx.state.field(Zx),
        vx = -1,
        Bx = -1;
      rx.between(Ex - (Hx < 0 ? 1 : 0), Ex + (Hx > 0 ? 1 : 0), ((xx, rx, ox) => {
        let {
          spec: fx
        } = ox;
        if (Ex >= xx && Ex <= rx && (xx == rx || (Ex > xx || Hx > 0) && (Ex < rx || Hx < 0))) return Kx = fx.diagnostics, vx = xx, Bx = rx, !1
      }));
      let ox = xx.state.facet(ax).tooltipFilter;
      return Kx && ox && (Kx = ox(Kx, xx.state)), Kx ? {
        pos: vx,
        end: Bx,
        above: xx.state.doc.lineAt(vx).to < Bx,
        create: () => ({
          dom: Sx(xx, Kx)
        })
      } : null
    }

    function Sx(xx, Ex) {
      return (0, vx.e)("ul", {
        class: "cm-tooltip-lint"
      }, Ex.map((Ex => bx(xx, Ex, !1))))
    }
    const dx = xx => {
        let Ex = xx.state.field(Zx, !1);
        return !(!Ex || !Ex.panel) && (xx.dispatch({
          effects: hx.of(!1)
        }), !0)
      },
      Gx = [{
        key: "Mod-Shift-m",
        run: xx => {
          let Ex = xx.state.field(Zx, !1);
          Ex && Ex.panel || xx.dispatch({
            effects: Tx(xx.state, [hx.of(!0)])
          });
          let Hx = (0, Kx.w)(xx, wx.open);
          return Hx && Hx.dom.querySelector(".cm-panel-lint ul").focus(), !0
        },
        preventDefault: !0
      }, {
        key: "F8",
        run: xx => {
          let Ex = xx.state.field(Zx, !1);
          if (!Ex) return !1;
          let Hx = xx.state.selection.main,
            Kx = fx(Ex.diagnostics, null, Hx.to + 1);
          return !(!Kx && (Kx = fx(Ex.diagnostics, null, 0), !Kx || Kx.from == Hx.from && Kx.to == Hx.to)) && (xx.dispatch({
            selection: {
              anchor: Kx.from,
              head: Kx.to
            },
            scrollIntoView: !0
          }), !0)
        }
      }],
      ux = Kx.m.fromClass(class {
        constructor(xx) {
          this.view = xx, this.timeout = -1, this.set = !0;
          let {
            delay: Ex
          } = xx.state.facet(ax);
          this.lintTime = Date.now() + Ex, this.run = this.run.bind(this), this.timeout = setTimeout(this.run, Ex)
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
              sources: Ex
            } = xx.facet(ax);
            Ex.length && function(xx, Ex, Hx) {
              let Kx = [],
                rx = -1;
              for (let vx of xx) vx.then((Hx => {
                Kx.push(Hx), clearTimeout(rx), Kx.length == xx.length ? Ex(Kx) : rx = setTimeout((() => Ex(Kx)), 200)
              }), Hx)
            }(Ex.map((xx => Promise.resolve(xx(this.view)))), (Ex => {
              this.view.state.doc == xx.doc && this.view.dispatch(function(xx, Ex) {
                return {
                  effects: Tx(xx, [px.of(Ex)])
                }
              }(this.view.state, Ex.reduce(((xx, Ex) => xx.concat(Ex)))))
            }), (xx => {
              (0, Kx.O)(this.view.state, xx)
            }))
          }
        }
        update(xx) {
          let Ex = xx.state.facet(ax);
          (xx.docChanged || Ex != xx.startState.facet(ax) || Ex.needsRefresh && Ex.needsRefresh(xx)) && (this.lintTime = Date.now() + Ex.delay, this.set || (this.set = !0, this.timeout = setTimeout(this.run, Ex.delay)))
        }
        force() {
          this.set && (this.lintTime = Date.now(), this.run())
        }
        destroy() {
          clearTimeout(this.timeout)
        }
      });
    const ax = rx.s.define({
      combine: xx => ({
        sources: xx.map((xx => xx.source)).filter((xx => null != xx)),
        ...(0, rx.bb)(xx.map((xx => xx.config)), {
          delay: 750,
          markerFilter: null,
          tooltipFilter: null,
          needsRefresh: null,
          hideOn: () => null
        }, {
          delay: Math.max,
          markerFilter: Rx,
          tooltipFilter: Rx,
          needsRefresh: (xx, Ex) => xx ? Ex ? Hx => xx(Hx) || Ex(Hx) : xx : Ex,
          hideOn: (xx, Ex) => xx ? Ex ? (Hx, Kx, rx) => xx(Hx, Kx, rx) || Ex(Hx, Kx, rx) : xx : Ex,
          autoPanel: (xx, Ex) => xx || Ex
        })
      })
    });

    function Rx(xx, Ex) {
      return xx ? Ex ? (Hx, Kx) => Ex(xx(Hx, Kx), Kx) : xx : Ex
    }

    function tx(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return [ax.of({
        source: xx,
        config: Ex
      }), ux, Vx]
    }

    function Ax(xx) {
      let Ex = [];
      if (xx) xx: for (let {
          name: Hx
        }
        of xx) {
        for (let xx = 0; xx < Hx.length; xx++) {
          let Kx = Hx[xx];
          if (/[a-zA-Z]/.test(Kx) && !Ex.some((xx => xx.toLowerCase() == Kx.toLowerCase()))) {
            Ex.push(Kx);
            continue xx
          }
        }
        Ex.push("")
      }
      return Ex
    }

    function bx(xx, Ex, Hx) {
      var Kx;
      let rx = Hx ? Ax(Ex.actions) : [];
      return (0, vx.e)("li", {
        class: "cm-diagnostic cm-diagnostic-" + Ex.severity
      }, (0, vx.e)("span", {
        class: "cm-diagnosticText"
      }, Ex.renderMessage ? Ex.renderMessage(xx) : Ex.message), null === (Kx = Ex.actions) || void 0 === Kx ? void 0 : Kx.map(((Hx, Kx) => {
        let Bx = !1,
          ox = Kx => {
            if (Kx.preventDefault(), Bx) return;
            Bx = !0;
            let rx = fx(xx.state.field(Zx).diagnostics, Ex);
            rx && Hx.apply(xx, rx.from, rx.to)
          },
          {
            name: cx
          } = Hx,
          Tx = rx[Kx] ? cx.indexOf(rx[Kx]) : -1,
          px = Tx < 0 ? cx : [cx.slice(0, Tx), (0, vx.e)("u", cx.slice(Tx, Tx + 1)), cx.slice(Tx + 1)],
          hx = Hx.markClass ? " " + Hx.markClass : "";
        return (0, vx.e)("button", {
          type: "button",
          class: "cm-diagnosticAction" + hx,
          onclick: ox,
          onmousedown: ox,
          "aria-label": ` Action: ${cx}${Tx<0?"":` (access key "${rx[Kx]})"`}.`
        }, px)
      })), Ex.source && (0, vx.e)("div", {
        class: "cm-diagnosticSource"
      }, Ex.source))
    }
    class Qx extends Kx.n {
      constructor(xx) {
        super(), this.sev = xx
      }
      eq(xx) {
        return xx.sev == this.sev
      }
      toDOM() {
        return (0, vx.e)("span", {
          class: "cm-lintPoint cm-lintPoint-" + this.sev
        })
      }
    }
    class nx {
      constructor(xx, Ex) {
        this.diagnostic = Ex, this.id = "item_" + Math.floor(4294967295 * Math.random()).toString(16), this.dom = bx(xx, Ex, !0), this.dom.id = this.id, this.dom.setAttribute("role", "option")
      }
    }
    class wx {
      constructor(xx) {
        this.view = xx, this.items = [];
        this.list = (0, vx.e)("ul", {
          tabIndex: 0,
          role: "listbox",
          "aria-label": this.view.state.phrase("Diagnostics"),
          onkeydown: Ex => {
            if (!(Ex.ctrlKey || Ex.altKey || Ex.metaKey)) {
              if (27 == Ex.keyCode) dx(this.view), this.view.focus();
              else if (38 == Ex.keyCode || 33 == Ex.keyCode) this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
              else if (40 == Ex.keyCode || 34 == Ex.keyCode) this.moveSelection((this.selectedIndex + 1) % this.items.length);
              else if (36 == Ex.keyCode) this.moveSelection(0);
              else if (35 == Ex.keyCode) this.moveSelection(this.items.length - 1);
              else if (13 == Ex.keyCode) this.view.focus();
              else {
                if (!(Ex.keyCode >= 65 && Ex.keyCode <= 90 && this.selectedIndex >= 0)) return;
                {
                  let {
                    diagnostic: Hx
                  } = this.items[this.selectedIndex], Kx = Ax(Hx.actions);
                  for (let rx = 0; rx < Kx.length; rx++)
                    if (Kx[rx].toUpperCase().charCodeAt(0) == Ex.keyCode) {
                      let Ex = fx(this.view.state.field(Zx).diagnostics, Hx);
                      Ex && Hx.actions[rx].apply(xx, Ex.from, Ex.to)
                    }
                }
              }
              Ex.preventDefault()
            }
          },
          onclick: xx => {
            for (let Ex = 0; Ex < this.items.length; Ex++) this.items[Ex].dom.contains(xx.target) && this.moveSelection(Ex)
          }
        }), this.dom = (0, vx.e)("div", {
          class: "cm-panel-lint"
        }, this.list, (0, vx.e)("button", {
          type: "button",
          name: "close",
          "aria-label": this.view.state.phrase("close"),
          onclick: () => dx(this.view)
        }, "\xd7")), this.update()
      }
      get selectedIndex() {
        let xx = this.view.state.field(Zx).selected;
        if (!xx) return -1;
        for (let Ex = 0; Ex < this.items.length; Ex++)
          if (this.items[Ex].diagnostic == xx.diagnostic) return Ex;
        return -1
      }
      update() {
        let {
          diagnostics: xx,
          selected: Ex
        } = this.view.state.field(Zx), Hx = 0, Kx = !1, rx = null, vx = new Set;
        for (xx.between(0, this.view.state.doc.length, ((xx, Bx, ox) => {
            let {
              spec: fx
            } = ox;
            for (let cx of fx.diagnostics) {
              if (vx.has(cx)) continue;
              vx.add(cx);
              let xx, Bx = -1;
              for (let Ex = Hx; Ex < this.items.length; Ex++)
                if (this.items[Ex].diagnostic == cx) {
                  Bx = Ex;
                  break
                } Bx < 0 ? (xx = new nx(this.view, cx), this.items.splice(Hx, 0, xx), Kx = !0) : (xx = this.items[Bx], Bx > Hx && (this.items.splice(Hx, Bx - Hx), Kx = !0)), Ex && xx.diagnostic == Ex.diagnostic ? xx.dom.hasAttribute("aria-selected") || (xx.dom.setAttribute("aria-selected", "true"), rx = xx) : xx.dom.hasAttribute("aria-selected") && xx.dom.removeAttribute("aria-selected"), Hx++
            }
          })); Hx < this.items.length && !(1 == this.items.length && this.items[0].diagnostic.from < 0);) Kx = !0, this.items.pop();
        0 == this.items.length && (this.items.push(new nx(this.view, {
          from: -1,
          to: -1,
          severity: "info",
          message: this.view.state.phrase("No diagnostics")
        })), Kx = !0), rx ? (this.list.setAttribute("aria-activedescendant", rx.id), this.view.requestMeasure({
          key: this,
          read: () => ({
            sel: rx.dom.getBoundingClientRect(),
            panel: this.list.getBoundingClientRect()
          }),
          write: xx => {
            let {
              sel: Ex,
              panel: Hx
            } = xx, Kx = Hx.height / this.list.offsetHeight;
            Ex.top < Hx.top ? this.list.scrollTop -= (Hx.top - Ex.top) / Kx : Ex.bottom > Hx.bottom && (this.list.scrollTop += (Ex.bottom - Hx.bottom) / Kx)
          }
        })) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), Kx && this.sync()
      }
      sync() {
        let xx = this.list.firstChild;

        function Ex() {
          let Ex = xx;
          xx = Ex.nextSibling, Ex.remove()
        }
        for (let Hx of this.items)
          if (Hx.dom.parentNode == this.list) {
            for (; xx != Hx.dom;) Ex();
            xx = Hx.dom.nextSibling
          } else this.list.insertBefore(Hx.dom, xx);
        for (; xx;) Ex()
      }
      moveSelection(xx) {
        if (this.selectedIndex < 0) return;
        let Ex = fx(this.view.state.field(Zx).diagnostics, this.items[xx].diagnostic);
        Ex && this.view.dispatch({
          selection: {
            anchor: Ex.from,
            head: Ex.to
          },
          scrollIntoView: !0,
          effects: Px.of(Ex)
        })
      }
      static open(xx) {
        return new wx(xx)
      }
    }

    function Dx(xx) {
      return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(xx)}</svg>')`
    }

    function Fx(xx) {
      return Dx(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${xx}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
    }
    const Xx = Kx.h.baseTheme({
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
        backgroundImage: Fx("#d11")
      },
      ".cm-lintRange-warning": {
        backgroundImage: Fx("orange")
      },
      ".cm-lintRange-info": {
        backgroundImage: Fx("#999")
      },
      ".cm-lintRange-hint": {
        backgroundImage: Fx("#66d")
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

    function qx(xx) {
      return "error" == xx ? 4 : "warning" == xx ? 3 : "info" == xx ? 2 : 1
    }

    function gx(xx) {
      let Ex = "hint",
        Hx = 1;
      for (let Kx of xx) {
        let xx = qx(Kx.severity);
        xx > Hx && (Hx = xx, Ex = Kx.severity)
      }
      return Ex
    }
    Kx.k;
    const Vx = [Zx, Kx.h.mK.compute([Zx], (xx => {
      let {
        selected: Ex,
        panel: Hx
      } = xx.field(Zx);
      return Ex && Hx && Ex.from != Ex.to ? Kx.c.set([jx.range(Ex.from, Ex.to)]) : Kx.c.none
    })), (0, Kx.J)(Yx, {
      hideOn: cx
    }), Xx]
  },
  53470: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Cx,
      f: () => Sx,
      h: () => sx
    });
    var Kx = Hx(53423),
      rx = Hx(53421),
      vx = Hx(53437);
    const Bx = "function" == typeof String.prototype.normalize ? xx => xx.normalize("NFKD") : xx => xx;
    class ox {
      constructor(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xx.length,
          rx = arguments.length > 4 ? arguments[4] : void 0,
          vx = arguments.length > 5 ? arguments[5] : void 0;
        this.test = vx, this.value = {
          from: 0,
          to: 0
        }, this.done = !1, this.matches = [], this.buffer = "", this.bufferPos = 0, this.iter = xx.iterRange(Hx, Kx), this.bufferStart = Hx, this.normalize = rx ? xx => rx(Bx(xx)) : Bx, this.query = this.normalize(Ex)
      }
      peek() {
        if (this.bufferPos == this.buffer.length) {
          if (this.bufferStart += this.buffer.length, this.iter.next(), this.iter.done) return -1;
          this.bufferPos = 0, this.buffer = this.iter.value
        }
        return (0, rx.Y)(this.buffer, this.bufferPos)
      }
      next() {
        for (; this.matches.length;) this.matches.pop();
        return this.nextOverlapping()
      }
      nextOverlapping() {
        for (;;) {
          let xx = this.peek();
          if (xx < 0) return this.done = !0, this;
          let Ex = (0, rx.nb)(xx),
            Hx = this.bufferStart + this.bufferPos;
          this.bufferPos += (0, rx.ab)(xx);
          let Kx = this.normalize(Ex);
          if (Kx.length)
            for (let rx = 0, vx = Hx;; rx++) {
              let xx = Kx.charCodeAt(rx),
                Bx = this.match(xx, vx, this.bufferPos + this.bufferStart);
              if (rx == Kx.length - 1) {
                if (Bx) return this.value = Bx, this;
                break
              }
              vx == Hx && rx < Ex.length && Ex.charCodeAt(rx) == xx && vx++
            }
        }
      }
      match(xx, Ex, Hx) {
        let Kx = null;
        for (let rx = 0; rx < this.matches.length; rx += 2) {
          let Ex = this.matches[rx],
            vx = !1;
          this.query.charCodeAt(Ex) == xx && (Ex == this.query.length - 1 ? Kx = {
            from: this.matches[rx + 1],
            to: Hx
          } : (this.matches[rx]++, vx = !0)), vx || (this.matches.splice(rx, 2), rx -= 2)
        }
        return this.query.charCodeAt(0) == xx && (1 == this.query.length ? Kx = {
          from: Ex,
          to: Hx
        } : this.matches.push(1, Ex)), Kx && this.test && !this.test(Kx.from, Kx.to, this.buffer, this.bufferStart) && (Kx = null), Kx
      }
    }
    "undefined" != typeof Symbol && (ox.prototype[Symbol.iterator] = function() {
      return this
    });
    const fx = {
        from: -1,
        to: -1,
        match: /.*/.exec("")
      },
      cx = "gm" + (null == /x/.unicode ? "" : "u");
    class Tx {
      constructor(xx, Ex, Hx) {
        let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          rx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : xx.length;
        if (this.text = xx, this.to = rx, this.curLine = "", this.done = !1, this.value = fx, /\\[sWDnr]|\n|\r|\[\^/.test(Ex)) return new Px(xx, Ex, Hx, Kx, rx);
        this.re = new RegExp(Ex, cx + ((null === Hx || void 0 === Hx ? void 0 : Hx.ignoreCase) ? "i" : "")), this.test = null === Hx || void 0 === Hx ? void 0 : Hx.test, this.iter = xx.iter();
        let vx = xx.lineAt(Kx);
        this.curLineStart = vx.from, this.matchPos = Zx(xx, Kx), this.getLine(this.curLineStart)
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
          let Ex = this.matchPos <= this.to && this.re.exec(this.curLine);
          if (Ex) {
            let Hx = this.curLineStart + Ex.index,
              Kx = Hx + Ex[0].length;
            if (this.matchPos = Zx(this.text, Kx + (Hx == Kx ? 1 : 0)), Hx == this.curLineStart + this.curLine.length && this.nextLine(), (Hx < Kx || Hx > this.value.to) && (!this.test || this.test(Hx, Kx, Ex))) return this.value = {
              from: Hx,
              to: Kx,
              match: Ex
            }, this;
            xx = this.matchPos - this.curLineStart
          } else {
            if (!(this.curLineStart + this.curLine.length < this.to)) return this.done = !0, this;
            this.nextLine(), xx = 0
          }
        }
      }
    }
    const px = new WeakMap;
    class hx {
      constructor(xx, Ex) {
        this.from = xx, this.text = Ex
      }
      get to() {
        return this.from + this.text.length
      }
      static get(xx, Ex, Hx) {
        let Kx = px.get(xx);
        if (!Kx || Kx.from >= Hx || Kx.to <= Ex) {
          let Kx = new hx(Ex, xx.sliceString(Ex, Hx));
          return px.set(xx, Kx), Kx
        }
        if (Kx.from == Ex && Kx.to == Hx) return Kx;
        let {
          text: rx,
          from: vx
        } = Kx;
        return vx > Ex && (rx = xx.sliceString(Ex, vx) + rx, vx = Ex), Kx.to < Hx && (rx += xx.sliceString(Kx.to, Hx)), px.set(xx, new hx(vx, rx)), new hx(Ex, rx.slice(Ex - vx, Hx - vx))
      }
    }
    class Px {
      constructor(xx, Ex, Hx, Kx, rx) {
        this.text = xx, this.to = rx, this.done = !1, this.value = fx, this.matchPos = Zx(xx, Kx), this.re = new RegExp(Ex, cx + ((null === Hx || void 0 === Hx ? void 0 : Hx.ignoreCase) ? "i" : "")), this.test = null === Hx || void 0 === Hx ? void 0 : Hx.test, this.flat = hx.get(xx, Kx, this.chunkEnd(Kx + 5e3))
      }
      chunkEnd(xx) {
        return xx >= this.to ? this.to : this.text.lineAt(xx).to
      }
      next() {
        for (;;) {
          let xx = this.re.lastIndex = this.matchPos - this.flat.from,
            Ex = this.re.exec(this.flat.text);
          if (Ex && !Ex[0] && Ex.index == xx && (this.re.lastIndex = xx + 1, Ex = this.re.exec(this.flat.text)), Ex) {
            let xx = this.flat.from + Ex.index,
              Hx = xx + Ex[0].length;
            if ((this.flat.to >= this.to || Ex.index + Ex[0].length <= this.flat.text.length - 10) && (!this.test || this.test(xx, Hx, Ex))) return this.value = {
              from: xx,
              to: Hx,
              match: Ex
            }, this.matchPos = Zx(this.text, Hx + (xx == Hx ? 1 : 0)), this
          }
          if (this.flat.to == this.to) return this.done = !0, this;
          this.flat = hx.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + 2 * this.flat.text.length))
        }
      }
    }

    function Zx(xx, Ex) {
      if (Ex >= xx.length) return Ex;
      let Hx, Kx = xx.lineAt(Ex);
      for (; Ex < Kx.to && (Hx = Kx.text.charCodeAt(Ex - Kx.from)) >= 56320 && Hx < 57344;) Ex++;
      return Ex
    }
    "undefined" != typeof Symbol && (Tx.prototype[Symbol.iterator] = Px.prototype[Symbol.iterator] = function() {
      return this
    });
    const jx = {
        highlightWordAroundCursor: !1,
        minSelectionLength: 1,
        maxMatches: 100,
        wholeWords: !1
      },
      Yx = rx.s.define({
        combine: xx => (0, rx.bb)(xx, jx, {
          highlightWordAroundCursor: (xx, Ex) => xx || Ex,
          minSelectionLength: Math.min,
          maxMatches: Math.min
        })
      });

    function Sx(xx) {
      let Ex = [Rx, ax];
      return xx && Ex.push(Yx.of(xx)), Ex
    }
    const dx = Kx.c.mark({
        class: "cm-selectionMatch"
      }),
      Gx = Kx.c.mark({
        class: "cm-selectionMatch cm-selectionMatch-main"
      });

    function ux(xx, Ex, Hx, Kx) {
      return (0 == Hx || xx(Ex.sliceDoc(Hx - 1, Hx)) != rx.k.Word) && (Kx == Ex.doc.length || xx(Ex.sliceDoc(Kx, Kx + 1)) != rx.k.Word)
    }
    const ax = Kx.m.fromClass(class {
        constructor(xx) {
          this.mK = this.getDeco(xx)
        }
        update(xx) {
          (xx.selectionSet || xx.docChanged || xx.viewportChanged) && (this.mK = this.getDeco(xx.view))
        }
        getDeco(xx) {
          let Ex = xx.state.facet(Yx),
            {
              state: Hx
            } = xx,
            vx = Hx.selection;
          if (vx.Ph.length > 1) return Kx.c.none;
          let Bx, fx = vx.main,
            cx = null;
          if (fx.empty) {
            if (!Ex.highlightWordAroundCursor) return Kx.c.none;
            let xx = Hx.wordAt(fx.head);
            if (!xx) return Kx.c.none;
            cx = Hx.charCategorizer(fx.head), Bx = Hx.sliceDoc(xx.from, xx.to)
          } else {
            let xx = fx.to - fx.from;
            if (xx < Ex.minSelectionLength || xx > 200) return Kx.c.none;
            if (Ex.wholeWords) {
              if (Bx = Hx.sliceDoc(fx.from, fx.to), cx = Hx.charCategorizer(fx.head), !ux(cx, Hx, fx.from, fx.to) || ! function(xx, Ex, Hx, Kx) {
                  return xx(Ex.sliceDoc(Hx, Hx + 1)) == rx.k.Word && xx(Ex.sliceDoc(Kx - 1, Kx)) == rx.k.Word
                }(cx, Hx, fx.from, fx.to)) return Kx.c.none
            } else if (Bx = Hx.sliceDoc(fx.from, fx.to), !Bx) return Kx.c.none
          }
          let Tx = [];
          for (let rx of xx.crx) {
            let xx = new ox(Hx.doc, Bx, rx.from, rx.to);
            for (; !xx.next().done;) {
              let {
                from: rx,
                to: vx
              } = xx.value;
              if ((!cx || ux(cx, Hx, rx, vx)) && (fx.empty && rx <= fx.from && vx >= fx.to ? Tx.push(Gx.range(rx, vx)) : (rx >= fx.to || vx <= fx.from) && Tx.push(dx.range(rx, vx)), Tx.length > Ex.maxMatches)) return Kx.c.none
            }
          }
          return Kx.c.set(Tx)
        }
      }, {
        mK: xx => xx.mK
      }),
      Rx = Kx.h.baseTheme({
        ".cm-selectionMatch": {
          backgroundColor: "#99ff7780"
        },
        ".cm-searchMatch .cm-selectionMatch": {
          backgroundColor: "transparent"
        }
      });
    const tx = rx.s.define({
      combine: xx => (0, rx.bb)(xx, {
        top: !1,
        caseSensitive: !1,
        literal: !1,
        regexp: !1,
        wholeWord: !1,
        createPanel: xx => new xE(xx),
        scrollToMatch: xx => Kx.h.scrollIntoView(xx)
      })
    });
    class Ax {
      constructor(xx) {
        this.search = xx.search, this.caseSensitive = !!xx.caseSensitive, this.literal = !!xx.literal, this.regexp = !!xx.regexp, this.replace = xx.replace || "", this.valid = !!this.search && (!this.regexp || function(xx) {
          try {
            return new RegExp(xx, cx), !0
          } catch (Ex) {
            return !1
          }
        }(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!xx.wholeWord, this.test = xx.test
      }
      unquote(xx) {
        return this.literal ? xx : xx.replace(/\\([nrt\\])/g, ((xx, Ex) => "n" == Ex ? "\n" : "r" == Ex ? "\r" : "t" == Ex ? "\t" : "\\"))
      }
      eq(xx) {
        return this.search == xx.search && this.replace == xx.replace && this.caseSensitive == xx.caseSensitive && this.regexp == xx.regexp && this.wholeWord == xx.wholeWord && this.test == xx.test
      }
      create() {
        return this.regexp ? new Xx(this) : new nx(this)
      }
      getCursor(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Hx = arguments.length > 2 ? arguments[2] : void 0,
          Kx = xx.doc ? xx : rx.p.create({
            doc: xx
          });
        return null == Hx && (Hx = Kx.doc.length), this.regexp ? wx(this, Kx, Ex, Hx) : Qx(this, Kx, Ex, Hx)
      }
    }
    class bx {
      constructor(xx) {
        this.spec = xx
      }
    }

    function Qx(xx, Ex, Hx, Kx) {
      let vx;
      var Bx, fx;
      return xx.wholeWord && (Bx = Ex.doc, fx = Ex.charCategorizer(Ex.selection.main.head), vx = (xx, Ex, Hx, Kx) => ((Kx > xx || Kx + Hx.length < Ex) && (Kx = Math.max(0, xx - 2), Hx = Bx.sliceString(Kx, Math.min(Bx.length, Ex + 2))), (fx(Dx(Hx, xx - Kx)) != rx.k.Word || fx(Fx(Hx, xx - Kx)) != rx.k.Word) && (fx(Fx(Hx, Ex - Kx)) != rx.k.Word || fx(Dx(Hx, Ex - Kx)) != rx.k.Word))), xx.test && (vx = function(xx, Ex, Hx) {
        return (Kx, rx, vx, Bx) => {
          if (Hx && !Hx(Kx, rx, vx, Bx)) return !1;
          let ox = Kx >= Bx && rx <= Bx + vx.length ? vx.slice(Kx - Bx, rx - Bx) : Ex.doc.sliceString(Kx, rx);
          return xx(ox, Ex, Kx, rx)
        }
      }(xx.test, Ex, vx)), new ox(Ex.doc, xx.unquoted, Hx, Kx, xx.caseSensitive ? void 0 : xx => xx.toLowerCase(), vx)
    }
    class nx extends bx {
      constructor(xx) {
        super(xx)
      }
      nextMatch(xx, Ex, Hx) {
        let Kx = Qx(this.spec, xx, Hx, xx.doc.length).nextOverlapping();
        if (Kx.done) {
          let Hx = Math.min(xx.doc.length, Ex + this.spec.unquoted.length);
          Kx = Qx(this.spec, xx, 0, Hx).nextOverlapping()
        }
        return Kx.done || Kx.value.from == Ex && Kx.value.to == Hx ? null : Kx.value
      }
      prevMatchInRange(xx, Ex, Hx) {
        for (let Kx = Hx;;) {
          let Hx = Math.max(Ex, Kx - 1e4 - this.spec.unquoted.length),
            rx = Qx(this.spec, xx, Hx, Kx),
            vx = null;
          for (; !rx.nextOverlapping().done;) vx = rx.value;
          if (vx) return vx;
          if (Hx == Ex) return null;
          Kx -= 1e4
        }
      }
      prevMatch(xx, Ex, Hx) {
        let Kx = this.prevMatchInRange(xx, 0, Ex);
        return Kx || (Kx = this.prevMatchInRange(xx, Math.max(0, Hx - this.spec.unquoted.length), xx.doc.length)), !Kx || Kx.from == Ex && Kx.to == Hx ? null : Kx
      }
      getReplacement(xx) {
        return this.spec.unquote(this.spec.replace)
      }
      matchAll(xx, Ex) {
        let Hx = Qx(this.spec, xx, 0, xx.doc.length),
          Kx = [];
        for (; !Hx.next().done;) {
          if (Kx.length >= Ex) return null;
          Kx.push(Hx.value)
        }
        return Kx
      }
      highlight(xx, Ex, Hx, Kx) {
        let rx = Qx(this.spec, xx, Math.max(0, Ex - this.spec.unquoted.length), Math.min(Hx + this.spec.unquoted.length, xx.doc.length));
        for (; !rx.next().done;) Kx(rx.value.from, rx.value.to)
      }
    }

    function wx(xx, Ex, Hx, Kx) {
      let vx;
      var Bx;
      return xx.wholeWord && (Bx = Ex.charCategorizer(Ex.selection.main.head), vx = (xx, Ex, Hx) => !Hx[0].length || (Bx(Dx(Hx.input, Hx.index)) != rx.k.Word || Bx(Fx(Hx.input, Hx.index)) != rx.k.Word) && (Bx(Fx(Hx.input, Hx.index + Hx[0].length)) != rx.k.Word || Bx(Dx(Hx.input, Hx.index + Hx[0].length)) != rx.k.Word)), xx.test && (vx = function(xx, Ex, Hx) {
        return (Kx, rx, vx) => (!Hx || Hx(Kx, rx, vx)) && xx(vx[0], Ex, Kx, rx)
      }(xx.test, Ex, vx)), new Tx(Ex.doc, xx.search, {
        ignoreCase: !xx.caseSensitive,
        test: vx
      }, Hx, Kx)
    }

    function Dx(xx, Ex) {
      return xx.slice((0, rx.ib)(xx, Ex, !1), Ex)
    }

    function Fx(xx, Ex) {
      return xx.slice(Ex, (0, rx.ib)(xx, Ex))
    }
    class Xx extends bx {
      nextMatch(xx, Ex, Hx) {
        let Kx = wx(this.spec, xx, Hx, xx.doc.length).next();
        return Kx.done && (Kx = wx(this.spec, xx, 0, Ex).next()), Kx.done ? null : Kx.value
      }
      prevMatchInRange(xx, Ex, Hx) {
        for (let Kx = 1;; Kx++) {
          let rx = Math.max(Ex, Hx - 1e4 * Kx),
            vx = wx(this.spec, xx, rx, Hx),
            Bx = null;
          for (; !vx.next().done;) Bx = vx.value;
          if (Bx && (rx == Ex || Bx.from > rx + 10)) return Bx;
          if (rx == Ex) return null
        }
      }
      prevMatch(xx, Ex, Hx) {
        return this.prevMatchInRange(xx, 0, Ex) || this.prevMatchInRange(xx, Hx, xx.doc.length)
      }
      getReplacement(xx) {
        return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g, ((Ex, Hx) => {
          if ("&" == Hx) return xx.match[0];
          if ("$" == Hx) return "$";
          for (let Kx = Hx.length; Kx > 0; Kx--) {
            let Ex = +Hx.slice(0, Kx);
            if (Ex > 0 && Ex < xx.match.length) return xx.match[Ex] + Hx.slice(Kx)
          }
          return Ex
        }))
      }
      matchAll(xx, Ex) {
        let Hx = wx(this.spec, xx, 0, xx.doc.length),
          Kx = [];
        for (; !Hx.next().done;) {
          if (Kx.length >= Ex) return null;
          Kx.push(Hx.value)
        }
        return Kx
      }
      highlight(xx, Ex, Hx, Kx) {
        let rx = wx(this.spec, xx, Math.max(0, Ex - 250), Math.min(Hx + 250, xx.doc.length));
        for (; !rx.next().done;) Kx(rx.value.from, rx.value.to)
      }
    }
    const qx = rx.L.define(),
      gx = rx.L.define(),
      Vx = rx.P.define({
        create: xx => new Ix(Wx(xx).create(), null),
        update(xx, Ex) {
          for (let Hx of Ex.effects) Hx.is(qx) ? xx = new Ix(Hx.value.create(), xx.panel) : Hx.is(gx) && (xx = new Ix(xx.query, Hx.value ? Ox : null));
          return xx
        },
        provide: xx => Kx.ab.from(xx, (xx => xx.panel))
      });
    class Ix {
      constructor(xx, Ex) {
        this.query = xx, this.panel = Ex
      }
    }
    const lx = Kx.c.mark({
        class: "cm-searchMatch"
      }),
      yx = Kx.c.mark({
        class: "cm-searchMatch cm-searchMatch-selected"
      }),
      Ux = Kx.m.fromClass(class {
        constructor(xx) {
          this.view = xx, this.mK = this.highlight(xx.state.field(Vx))
        }
        update(xx) {
          let Ex = xx.state.field(Vx);
          (Ex != xx.startState.field(Vx) || xx.docChanged || xx.selectionSet || xx.viewportChanged) && (this.mK = this.highlight(Ex))
        }
        highlight(xx) {
          let {
            query: Ex,
            panel: Hx
          } = xx;
          if (!Hx || !Ex.spec.valid) return Kx.c.none;
          let {
            view: vx
          } = this, Bx = new rx.A;
          for (let Kx = 0, rx = vx.crx, ox = rx.length; Kx < ox; Kx++) {
            let {
              from: xx,
              to: Hx
            } = rx[Kx];
            for (; Kx < ox - 1 && Hx > rx[Kx + 1].from - 500;) Hx = rx[++Kx].to;
            Ex.highlight(vx.state, xx, Hx, ((xx, Ex) => {
              let Hx = vx.state.selection.Ph.some((Hx => Hx.from == xx && Hx.to == Ex));
              Bx.add(xx, Ex, Hx ? yx : lx)
            }))
          }
          return Bx.finish()
        }
      }, {
        mK: xx => xx.mK
      });

    function kx(xx) {
      return Ex => {
        let Hx = Ex.state.field(Vx, !1);
        return Hx && Hx.query.spec.valid ? xx(Ex, Hx) : Nx(Ex)
      }
    }
    const Mx = kx(((xx, Ex) => {
        let {
          query: Hx
        } = Ex, {
          to: Kx
        } = xx.state.selection.main, vx = Hx.nextMatch(xx.state, Kx, Kx);
        if (!vx) return !1;
        let Bx = rx.o.single(vx.from, vx.to),
          ox = xx.state.facet(tx);
        return xx.dispatch({
          selection: Bx,
          effects: [rE(xx, vx), ox.scrollToMatch(Bx.main, xx)],
          userEvent: "select.search"
        }), zx(xx), !0
      })),
      Jx = kx(((xx, Ex) => {
        let {
          query: Hx
        } = Ex, {
          state: Kx
        } = xx, {
          from: vx
        } = Kx.selection.main, Bx = Hx.prevMatch(Kx, vx, vx);
        if (!Bx) return !1;
        let ox = rx.o.single(Bx.from, Bx.to),
          fx = xx.state.facet(tx);
        return xx.dispatch({
          selection: ox,
          effects: [rE(xx, Bx), fx.scrollToMatch(ox.main, xx)],
          userEvent: "select.search"
        }), zx(xx), !0
      })),
      ex = kx(((xx, Ex) => {
        let {
          query: Hx
        } = Ex, Kx = Hx.matchAll(xx.state, 1e3);
        return !(!Kx || !Kx.length) && (xx.dispatch({
          selection: rx.o.create(Kx.map((xx => rx.o.range(xx.from, xx.to)))),
          userEvent: "select.search.matches"
        }), !0)
      })),
      mx = kx(((xx, Ex) => {
        let {
          query: Hx
        } = Ex, {
          state: vx
        } = xx, {
          from: Bx,
          to: ox
        } = vx.selection.main;
        if (vx.readOnly) return !1;
        let fx = Hx.nextMatch(vx, Bx, Bx);
        if (!fx) return !1;
        let cx, Tx, px = fx,
          hx = [],
          Px = [];
        px.from == Bx && px.to == ox && (Tx = vx.toText(Hx.getReplacement(px)), hx.push({
          from: px.from,
          to: px.to,
          insert: Tx
        }), px = Hx.nextMatch(vx, px.from, px.to), Px.push(Kx.h.announce.of(vx.phrase("replaced match on line $", vx.doc.lineAt(Bx).number) + ".")));
        let Zx = xx.state.changes(hx);
        return px && (cx = rx.o.single(px.from, px.to).map(Zx), Px.push(rE(xx, px)), Px.push(vx.facet(tx).scrollToMatch(cx.main, xx))), xx.dispatch({
          changes: Zx,
          selection: cx,
          effects: Px,
          userEvent: "input.replace"
        }), !0
      })),
      Lx = kx(((xx, Ex) => {
        let {
          query: Hx
        } = Ex;
        if (xx.state.readOnly) return !1;
        let rx = Hx.matchAll(xx.state, 1e9).map((xx => {
          let {
            from: Ex,
            to: Kx
          } = xx;
          return {
            from: Ex,
            to: Kx,
            insert: Hx.getReplacement(xx)
          }
        }));
        if (!rx.length) return !1;
        let vx = xx.state.phrase("replaced $ matches", rx.length) + ".";
        return xx.dispatch({
          changes: rx,
          effects: Kx.h.announce.of(vx),
          userEvent: "input.replace.all"
        }), !0
      }));

    function Ox(xx) {
      return xx.state.facet(tx).createPanel(xx)
    }

    function Wx(xx, Ex) {
      var Hx, Kx, rx, vx, Bx;
      let ox = xx.selection.main,
        fx = ox.empty || ox.to > ox.from + 100 ? "" : xx.sliceDoc(ox.from, ox.to);
      if (Ex && !fx) return Ex;
      let cx = xx.facet(tx);
      return new Ax({
        search: (null !== (Hx = null === Ex || void 0 === Ex ? void 0 : Ex.literal) && void 0 !== Hx ? Hx : cx.literal) ? fx : fx.replace(/\n/g, "\\n"),
        caseSensitive: null !== (Kx = null === Ex || void 0 === Ex ? void 0 : Ex.caseSensitive) && void 0 !== Kx ? Kx : cx.caseSensitive,
        literal: null !== (rx = null === Ex || void 0 === Ex ? void 0 : Ex.literal) && void 0 !== rx ? rx : cx.literal,
        regexp: null !== (vx = null === Ex || void 0 === Ex ? void 0 : Ex.regexp) && void 0 !== vx ? vx : cx.regexp,
        wholeWord: null !== (Bx = null === Ex || void 0 === Ex ? void 0 : Ex.wholeWord) && void 0 !== Bx ? Bx : cx.wholeWord
      })
    }

    function ix(xx) {
      let Ex = (0, Kx.w)(xx, Ox);
      return Ex && Ex.dom.querySelector("[main-field]")
    }

    function zx(xx) {
      let Ex = ix(xx);
      Ex && Ex == xx.root.activeElement && Ex.select()
    }
    const Nx = xx => {
        let Ex = xx.state.field(Vx, !1);
        if (Ex && Ex.panel) {
          let Hx = ix(xx);
          if (Hx && Hx != xx.root.activeElement) {
            let Kx = Wx(xx.state, Ex.query.spec);
            Kx.valid && xx.dispatch({
              effects: qx.of(Kx)
            }), Hx.focus(), Hx.select()
          }
        } else xx.dispatch({
          effects: [gx.of(!0), Ex ? qx.of(Wx(xx.state, Ex.query.spec)) : rx.L.appendConfig.of(BE)]
        });
        return !0
      },
      Cx = xx => {
        let Ex = xx.state.field(Vx, !1);
        if (!Ex || !Ex.panel) return !1;
        let Hx = (0, Kx.w)(xx, Ox);
        return Hx && Hx.dom.contains(xx.root.activeElement) && xx.focus(), xx.dispatch({
          effects: gx.of(!1)
        }), !0
      },
      sx = [{
        key: "Mod-f",
        run: Nx,
        scope: "editor search-panel"
      }, {
        key: "F3",
        run: Mx,
        shift: Jx,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Mod-g",
        run: Mx,
        shift: Jx,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Escape",
        run: Cx,
        scope: "editor search-panel"
      }, {
        key: "Mod-Shift-l",
        run: xx => {
          let {
            state: Ex,
            dispatch: Hx
          } = xx, Kx = Ex.selection;
          if (Kx.Ph.length > 1 || Kx.main.empty) return !1;
          let {
            from: vx,
            to: Bx
          } = Kx.main, fx = [], cx = 0;
          for (let Tx = new ox(Ex.doc, Ex.sliceDoc(vx, Bx)); !Tx.next().done;) {
            if (fx.length > 1e3) return !1;
            Tx.value.from == vx && (cx = fx.length), fx.push(rx.o.range(Tx.value.from, Tx.value.to))
          }
          return Hx(Ex.update({
            selection: rx.o.create(fx, cx),
            userEvent: "select.search.matches"
          })), !0
        }
      }, {
        key: "Mod-Alt-g",
        run: xx => {
          let {
            state: Ex
          } = xx, Hx = String(Ex.doc.lineAt(xx.state.selection.main.head).number), {
            close: vx,
            result: Bx
          } = (0, Kx._)(xx, {
            label: Ex.phrase("Go to line"),
            input: {
              type: "text",
              name: "line",
              value: Hx
            },
            focus: !0,
            submitLabel: Ex.phrase("go")
          });
          return Bx.then((Hx => {
            let Bx = Hx && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(Hx.elements.line.value);
            if (!Bx) return void xx.dispatch({
              effects: vx
            });
            let ox = Ex.doc.lineAt(Ex.selection.main.head),
              [, fx, cx, Tx, px] = Bx,
              hx = Tx ? +Tx.slice(1) : 0,
              Px = cx ? +cx : ox.number;
            if (cx && px) {
              let xx = Px / 100;
              fx && (xx = xx * ("-" == fx ? -1 : 1) + ox.number / Ex.doc.lines), Px = Math.round(Ex.doc.lines * xx)
            } else cx && fx && (Px = Px * ("-" == fx ? -1 : 1) + ox.number);
            let Zx = Ex.doc.line(Math.max(1, Math.min(Ex.doc.lines, Px))),
              jx = rx.o.cursor(Zx.from + Math.max(0, Math.min(hx, Zx.length)));
            xx.dispatch({
              effects: [vx, Kx.h.scrollIntoView(jx.from, {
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
            state: Ex,
            dispatch: Hx
          } = xx, {
            Ph: vx
          } = Ex.selection;
          if (vx.some((xx => xx.from === xx.to))) return (xx => {
            let {
              state: Ex,
              dispatch: Hx
            } = xx, {
              selection: Kx
            } = Ex, vx = rx.o.create(Kx.Ph.map((xx => Ex.wordAt(xx.head) || rx.o.cursor(xx.head))), Kx.mainIndex);
            return !vx.eq(Kx) && (Hx(Ex.update({
              selection: vx
            })), !0)
          })({
            state: Ex,
            dispatch: Hx
          });
          let Bx = Ex.sliceDoc(vx[0].from, vx[0].to);
          if (Ex.selection.Ph.some((xx => Ex.sliceDoc(xx.from, xx.to) != Bx))) return !1;
          let fx = function(xx, Ex) {
            let {
              main: Hx,
              Ph: Kx
            } = xx.selection, rx = xx.wordAt(Hx.head), vx = rx && rx.from == Hx.from && rx.to == Hx.to;
            for (let Bx = !1, fx = new ox(xx.doc, Ex, Kx[Kx.length - 1].to);;) {
              if (fx.next(), !fx.done) {
                if (Bx && Kx.some((xx => xx.from == fx.value.from))) continue;
                if (vx) {
                  let Ex = xx.wordAt(fx.value.from);
                  if (!Ex || Ex.from != fx.value.from || Ex.to != fx.value.to) continue
                }
                return fx.value
              }
              if (Bx) return null;
              fx = new ox(xx.doc, Ex, 0, Math.max(0, Kx[Kx.length - 1].from - 1)), Bx = !0
            }
          }(Ex, Bx);
          return !!fx && (Hx(Ex.update({
            selection: Ex.selection.addRange(rx.o.range(fx.from, fx.to), !1),
            effects: Kx.h.scrollIntoView(fx.to)
          })), !0)
        },
        preventDefault: !0
      }];
    class xE {
      constructor(xx) {
        this.view = xx;
        let Ex = this.query = xx.state.field(Vx).query.spec;

        function Hx(xx, Ex, Hx) {
          return (0, vx.e)("button", {
            class: "cm-button",
            name: xx,
            onclick: Ex,
            type: "button"
          }, Hx)
        }
        this.commit = this.commit.bind(this), this.searchField = (0, vx.e)("input", {
          value: Ex.search,
          placeholder: EE(xx, "Find"),
          "aria-label": EE(xx, "Find"),
          class: "cm-textfield",
          name: "search",
          form: "",
          "main-field": "true",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.replaceField = (0, vx.e)("input", {
          value: Ex.replace,
          placeholder: EE(xx, "Replace"),
          "aria-label": EE(xx, "Replace"),
          class: "cm-textfield",
          name: "replace",
          form: "",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.caseField = (0, vx.e)("input", {
          type: "checkbox",
          name: "case",
          form: "",
          checked: Ex.caseSensitive,
          onchange: this.commit
        }), this.reField = (0, vx.e)("input", {
          type: "checkbox",
          name: "re",
          form: "",
          checked: Ex.regexp,
          onchange: this.commit
        }), this.wordField = (0, vx.e)("input", {
          type: "checkbox",
          name: "word",
          form: "",
          checked: Ex.wholeWord,
          onchange: this.commit
        }), this.dom = (0, vx.e)("div", {
          onkeydown: xx => this.keydown(xx),
          class: "cm-search"
        }, [this.searchField, Hx("next", (() => Mx(xx)), [EE(xx, "next")]), Hx("prev", (() => Jx(xx)), [EE(xx, "previous")]), Hx("select", (() => ex(xx)), [EE(xx, "all")]), (0, vx.e)("label", null, [this.caseField, EE(xx, "match case")]), (0, vx.e)("label", null, [this.reField, EE(xx, "regexp")]), (0, vx.e)("label", null, [this.wordField, EE(xx, "by word")]), ...xx.state.readOnly ? [] : [(0, vx.e)("br"), this.replaceField, Hx("replace", (() => mx(xx)), [EE(xx, "replace")]), Hx("replaceAll", (() => Lx(xx)), [EE(xx, "replace all")])], (0, vx.e)("button", {
          name: "close",
          onclick: () => Cx(xx),
          "aria-label": EE(xx, "close"),
          type: "button"
        }, ["\xd7"])])
      }
      commit() {
        let xx = new Ax({
          search: this.searchField.value,
          caseSensitive: this.caseField.checked,
          regexp: this.reField.checked,
          wholeWord: this.wordField.checked,
          replace: this.replaceField.value
        });
        xx.eq(this.query) || (this.query = xx, this.view.dispatch({
          effects: qx.of(xx)
        }))
      }
      keydown(xx) {
        (0, Kx.X)(this.view, xx, "search-panel") ? xx.preventDefault(): 13 == xx.keyCode && xx.target == this.searchField ? (xx.preventDefault(), (xx.shiftKey ? Jx : Mx)(this.view)) : 13 == xx.keyCode && xx.target == this.replaceField && (xx.preventDefault(), mx(this.view))
      }
      update(xx) {
        for (let Ex of xx.transactions)
          for (let xx of Ex.effects) xx.is(qx) && !xx.value.eq(this.query) && this.setQuery(xx.value)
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
        return this.view.state.facet(tx).top
      }
    }

    function EE(xx, Ex) {
      return xx.state.phrase(Ex)
    }
    const HE = 30,
      KE = /[\s\.,:;?!]/;

    function rE(xx, Ex) {
      let {
        from: Hx,
        to: rx
      } = Ex, vx = xx.state.doc.lineAt(Hx), Bx = xx.state.doc.lineAt(rx).to, ox = Math.max(vx.from, Hx - HE), fx = Math.min(Bx, rx + HE), cx = xx.state.sliceDoc(ox, fx);
      if (ox != vx.from)
        for (let Kx = 0; Kx < HE; Kx++)
          if (!KE.test(cx[Kx + 1]) && KE.test(cx[Kx])) {
            cx = cx.slice(Kx);
            break
          } if (fx != Bx)
        for (let Kx = cx.length - 1; Kx > cx.length - HE; Kx--)
          if (!KE.test(cx[Kx - 1]) && KE.test(cx[Kx])) {
            cx = cx.slice(0, Kx);
            break
          } return Kx.h.announce.of(`${xx.state.phrase("current match")}. ${cx} ${xx.state.phrase("on line")} ${vx.number}.`)
    }
    const vE = Kx.h.baseTheme({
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
      BE = [Vx, rx.w.low(Ux), vE]
  },
  53423: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Xx,
      f: () => cE,
      h: () => br,
      k: () => vB,
      m: () => zE,
      n: () => Dx,
      q: () => wv,
      r: () => zr,
      v: () => vv,
      w: () => zv,
      z: () => Ov,
      A: () => TB,
      E: () => Sv,
      D: () => DB,
      I: () => Pv,
      J: () => Lv,
      K: () => gr,
      N: () => bB,
      O: () => LE,
      S: () => av,
      T: () => bv,
      X: () => lr,
      _: () => EB,
      ab: () => xB,
      bb: () => Uv
    });
    for (var Kx = Hx(53421), rx = Hx(53431), vx = {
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
      }, Bx = {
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
      }, ox = "undefined" != typeof navigator && /Mac/.test(navigator.platform), fx = "undefined" != typeof navigator && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent), cx = 0; cx < 10; cx++) vx[48 + cx] = vx[96 + cx] = String(cx);
    for (cx = 1; cx <= 24; cx++) vx[cx + 111] = "F" + cx;
    for (cx = 65; cx <= 90; cx++) vx[cx] = String.fromCharCode(cx + 32), Bx[cx] = String.fromCharCode(cx);
    for (var Tx in vx) Bx.hasOwnProperty(Tx) || (Bx[Tx] = vx[Tx]);
    var px = Hx(53437);
    let hx = "undefined" != typeof navigator ? navigator : {
        userAgent: "",
        vendor: "",
        platform: ""
      },
      Px = "undefined" != typeof document ? document : {
        documentElement: {
          style: {}
        }
      };
    const Zx = /Edge\/(\d+)/.exec(hx.userAgent),
      jx = /MSIE \d/.test(hx.userAgent),
      Yx = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(hx.userAgent),
      Sx = !!(jx || Yx || Zx),
      dx = !Sx && /gecko\/(\d+)/i.test(hx.userAgent),
      Gx = !Sx && /Chrome\/(\d+)/.exec(hx.userAgent),
      ux = "webkitFontSmoothing" in Px.documentElement.style,
      ax = !Sx && /Apple Computer/.test(hx.vendor),
      Rx = ax && (/Mobile\/\w+/.test(hx.userAgent) || hx.maxTouchPoints > 2);
    var tx = {
      mac: Rx || /Mac/.test(hx.platform),
      windows: /Win/.test(hx.platform),
      linux: /Linux|X11/.test(hx.platform),
      ie: Sx,
      ie_version: jx ? Px.documentMode || 6 : Yx ? +Yx[1] : Zx ? +Zx[1] : 0,
      gecko: dx,
      gecko_version: dx ? +(/Firefox\/(\d+)/.exec(hx.userAgent) || [0, 0])[1] : 0,
      chrome: !!Gx,
      chrome_version: Gx ? +Gx[1] : 0,
      ios: Rx,
      android: /Android\b/.test(hx.userAgent),
      webkit: ux,
      webkit_version: ux ? +(/\bAppleWebKit\/(\d+)/.exec(hx.userAgent) || [0, 0])[1] : 0,
      safari: ax,
      safari_version: ax ? +(/\bVersion\/(\d+(\.\d+)?)/.exec(hx.userAgent) || [0, 0])[1] : 0,
      tabSize: null != Px.documentElement.style.tabSize ? "tab-size" : "-moz-tab-size"
    };

    function Ax(xx, Ex) {
      for (let Hx in xx) "class" == Hx && Ex.class ? Ex.class += " " + xx.class : "style" == Hx && Ex.style ? Ex.style += ";" + xx.style : Ex[Hx] = xx[Hx];
      return Ex
    }
    const bx = Object.create(null);

    function Qx(xx, Ex, Hx) {
      if (xx == Ex) return !0;
      xx || (xx = bx), Ex || (Ex = bx);
      let Kx = Object.keys(xx),
        rx = Object.keys(Ex);
      if (Kx.length - (Hx && Kx.indexOf(Hx) > -1 ? 1 : 0) != rx.length - (Hx && rx.indexOf(Hx) > -1 ? 1 : 0)) return !1;
      for (let vx of Kx)
        if (vx != Hx && (-1 == rx.indexOf(vx) || xx[vx] !== Ex[vx])) return !1;
      return !0
    }

    function nx(xx, Ex, Hx) {
      let Kx = !1;
      if (Ex)
        for (let rx in Ex) Hx && rx in Hx || (Kx = !0, "style" == rx ? xx.style.cssText = "" : xx.removeAttribute(rx));
      if (Hx)
        for (let rx in Hx) Ex && Ex[rx] == Hx[rx] || (Kx = !0, "style" == rx ? xx.style.cssText = Hx[rx] : xx.setAttribute(rx, Hx[rx]));
      return Kx
    }

    function wx(xx) {
      let Ex = Object.create(null);
      for (let Hx = 0; Hx < xx.attributes.length; Hx++) {
        let Kx = xx.attributes[Hx];
        Ex[Kx.name] = Kx.value
      }
      return Ex
    }
    class Dx {
      eq(xx) {
        return !1
      }
      updateDOM(xx, Ex, Hx) {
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
      coordsAt(xx, Ex, Hx) {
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
    var Fx = function(xx) {
      return xx[xx.Text = 0] = "Text", xx[xx.WidgetBefore = 1] = "WidgetBefore", xx[xx.WidgetAfter = 2] = "WidgetAfter", xx[xx.WidgetRange = 3] = "WidgetRange", xx
    }(Fx || (Fx = {}));
    class Xx extends Kx.H {
      constructor(xx, Ex, Hx, Kx) {
        super(), this.startSide = xx, this.endSide = Ex, this.widget = Hx, this.spec = Kx
      }
      get heightRelevant() {
        return !1
      }
      static mark(xx) {
        return new qx(xx)
      }
      static widget(xx) {
        let Ex = Math.max(-1e4, Math.min(1e4, xx.side || 0)),
          Hx = !!xx.block;
        return Ex += Hx && !xx.inlineOrder ? Ex > 0 ? 3e8 : -4e8 : Ex > 0 ? 1e8 : -1e8, new Vx(xx, Ex, Ex, Hx, xx.widget || null, !1)
      }
      static replace(xx) {
        let Ex, Hx, Kx = !!xx.block;
        if (xx.isBlockGap) Ex = -5e8, Hx = 4e8;
        else {
          let {
            start: rx,
            end: vx
          } = Ix(xx, Kx);
          Ex = (rx ? Kx ? -3e8 : -1 : 5e8) - 1, Hx = 1 + (vx ? Kx ? 2e8 : 1 : -6e8)
        }
        return new Vx(xx, Ex, Hx, Kx, xx.widget || null, !0)
      }
      static line(xx) {
        return new gx(xx)
      }
      static set(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return Kx.D.of(xx, Ex)
      }
      hasHeight() {
        return !!this.widget && this.widget.estimatedHeight > -1
      }
    }
    Xx.none = Kx.D.empty;
    class qx extends Xx {
      constructor(xx) {
        let {
          start: Ex,
          end: Hx
        } = Ix(xx);
        super(Ex ? -1 : 5e8, Hx ? 1 : -6e8, null, xx), this.tagName = xx.tagName || "span", this.attrs = xx.class && xx.attributes ? Ax(xx.attributes, {
          class: xx.class
        }) : xx.class ? {
          class: xx.class
        } : xx.attributes || bx
      }
      eq(xx) {
        return this == xx || xx instanceof qx && this.tagName == xx.tagName && Qx(this.attrs, xx.attrs)
      }
      range(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx;
        if (xx >= Ex) throw new RangeError("Mark decorations may not be empty");
        return super.range(xx, Ex)
      }
    }
    qx.prototype.point = !1;
    class gx extends Xx {
      constructor(xx) {
        super(-2e8, -2e8, null, xx)
      }
      eq(xx) {
        return xx instanceof gx && this.spec.class == xx.spec.class && Qx(this.spec.attributes, xx.spec.attributes)
      }
      range(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx;
        if (Ex != xx) throw new RangeError("Line decoration ranges must be zero-length");
        return super.range(xx, Ex)
      }
    }
    gx.prototype.mapMode = Kx.v.TrackBefore, gx.prototype.point = !0;
    class Vx extends Xx {
      constructor(xx, Ex, Hx, rx, vx, Bx) {
        super(Ex, Hx, vx, xx), this.block = rx, this.isReplace = Bx, this.mapMode = rx ? Ex <= 0 ? Kx.v.TrackBefore : Kx.v.TrackAfter : Kx.v.TrackDel
      }
      get type() {
        return this.startSide != this.endSide ? Fx.WidgetRange : this.startSide <= 0 ? Fx.WidgetBefore : Fx.WidgetAfter
      }
      get heightRelevant() {
        return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0)
      }
      eq(xx) {
        return xx instanceof Vx && (Ex = this.widget, Hx = xx.widget, Ex == Hx || !!(Ex && Hx && Ex.compare(Hx))) && this.block == xx.block && this.startSide == xx.startSide && this.endSide == xx.endSide;
        var Ex, Hx
      }
      range(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx;
        if (this.isReplace && (xx > Ex || xx == Ex && this.startSide > 0 && this.endSide <= 0)) throw new RangeError("Invalid range for replacement decoration");
        if (!this.isReplace && Ex != xx) throw new RangeError("Widget decorations can only have zero-length ranges");
        return super.range(xx, Ex)
      }
    }

    function Ix(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        {
          inclusiveStart: Hx,
          inclusiveEnd: Kx
        } = xx;
      return null == Hx && (Hx = xx.inclusive), null == Kx && (Kx = xx.inclusive), {
        start: null !== Hx && void 0 !== Hx ? Hx : Ex,
        end: null !== Kx && void 0 !== Kx ? Kx : Ex
      }
    }

    function lx(xx, Ex, Hx) {
      let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        rx = Hx.length - 1;
      rx >= 0 && Hx[rx] + Kx >= xx ? Hx[rx] = Math.max(Hx[rx], Ex) : Hx.push(xx, Ex)
    }
    Vx.prototype.point = !0;
    class yx extends Kx.H {
      constructor(xx, Ex) {
        super(), this.tagName = xx, this.attributes = Ex
      }
      eq(xx) {
        return xx == this || xx instanceof yx && this.tagName == xx.tagName && Qx(this.attributes, xx.attributes)
      }
      static create(xx) {
        return new yx(xx.tagName, xx.attributes || bx)
      }
      static set(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return Kx.D.of(xx, Ex)
      }
    }

    function Ux(xx) {
      let Ex;
      return Ex = 11 == xx.nodeType ? xx.getSelection ? xx : xx.ownerDocument : xx, Ex.getSelection()
    }

    function kx(xx, Ex) {
      return !!Ex && (xx == Ex || xx.contains(1 != Ex.nodeType ? Ex.parentNode : Ex))
    }

    function Mx(xx, Ex) {
      if (!Ex.anchorNode) return !1;
      try {
        return kx(xx, Ex.anchorNode)
      } catch (Hx) {
        return !1
      }
    }

    function Jx(xx) {
      return 3 == xx.nodeType ? KE(xx, 0, xx.nodeValue.length).getClientRects() : 1 == xx.nodeType ? xx.getClientRects() : []
    }

    function ex(xx, Ex, Hx, Kx) {
      return !!Hx && (Ox(xx, Ex, Hx, Kx, -1) || Ox(xx, Ex, Hx, Kx, 1))
    }

    function mx(xx) {
      for (var Ex = 0;; Ex++)
        if (!(xx = xx.previousSibling)) return Ex
    }

    function Lx(xx) {
      return 1 == xx.nodeType && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(xx.nodeName)
    }

    function Ox(xx, Ex, Hx, Kx, rx) {
      for (;;) {
        if (xx == Hx && Ex == Kx) return !0;
        if (Ex == (rx < 0 ? 0 : Wx(xx))) {
          if ("DIV" == xx.nodeName) return !1;
          let Hx = xx.parentNode;
          if (!Hx || 1 != Hx.nodeType) return !1;
          Ex = mx(xx) + (rx < 0 ? 0 : 1), xx = Hx
        } else {
          if (1 != xx.nodeType) return !1;
          if (1 == (xx = xx.childNodes[Ex + (rx < 0 ? -1 : 0)]).nodeType && "false" == xx.contentEditable) return !1;
          Ex = rx < 0 ? Wx(xx) : 0
        }
      }
    }

    function Wx(xx) {
      return 3 == xx.nodeType ? xx.nodeValue.length : xx.childNodes.length
    }

    function ix(xx, Ex) {
      let Hx = Ex ? xx.left : xx.right;
      return {
        left: Hx,
        right: Hx,
        top: xx.top,
        bottom: xx.bottom
      }
    }

    function zx(xx) {
      let Ex = xx.visualViewport;
      return Ex ? {
        left: 0,
        right: Ex.width,
        top: 0,
        bottom: Ex.height
      } : {
        left: 0,
        right: xx.innerWidth,
        top: 0,
        bottom: xx.innerHeight
      }
    }

    function Nx(xx, Ex) {
      let Hx = Ex.width / xx.offsetWidth,
        Kx = Ex.height / xx.offsetHeight;
      return (Hx > .995 && Hx < 1.005 || !isFinite(Hx) || Math.abs(Ex.width - xx.offsetWidth) < 1) && (Hx = 1), (Kx > .995 && Kx < 1.005 || !isFinite(Kx) || Math.abs(Ex.height - xx.offsetHeight) < 1) && (Kx = 1), {
        scaleX: Hx,
        scaleY: Kx
      }
    }

    function Cx(xx) {
      let Ex = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
        Hx = xx.ownerDocument,
        Kx = null,
        rx = null;
      for (let vx = xx.parentNode; vx && (vx != Hx.body && (Ex && !Kx || !rx));)
        if (1 == vx.nodeType) !rx && vx.scrollHeight > vx.clientHeight && (rx = vx), Ex && !Kx && vx.scrollWidth > vx.clientWidth && (Kx = vx), vx = vx.assignedSlot || vx.parentNode;
        else {
          if (11 != vx.nodeType) break;
          vx = vx.host
        } return {
        x: Kx,
        y: rx
      }
    }
    yx.prototype.startSide = yx.prototype.endSide = -1;
    class sx {
      constructor() {
        this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0
      }
      eq(xx) {
        return this.anchorNode == xx.anchorNode && this.anchorOffset == xx.anchorOffset && this.focusNode == xx.focusNode && this.focusOffset == xx.focusOffset
      }
      setRange(xx) {
        let {
          anchorNode: Ex,
          focusNode: Hx
        } = xx;
        this.set(Ex, Math.min(xx.anchorOffset, Ex ? Wx(Ex) : 0), Hx, Math.min(xx.focusOffset, Hx ? Wx(Hx) : 0))
      }
      set(xx, Ex, Hx, Kx) {
        this.anchorNode = xx, this.anchorOffset = Ex, this.focusNode = Hx, this.focusOffset = Kx
      }
    }
    let xE, EE = null;

    function HE(xx) {
      if (xx.setActive) return xx.setActive();
      if (EE) return xx.focus(EE);
      let Ex = [];
      for (let Hx = xx; Hx && (Ex.push(Hx, Hx.scrollTop, Hx.scrollLeft), Hx != Hx.ownerDocument); Hx = Hx.parentNode);
      if (xx.focus(null == EE ? {
          get preventScroll() {
            return EE = {
              preventScroll: !0
            }, !0
          }
        } : void 0), !EE) {
        EE = !1;
        for (let xx = 0; xx < Ex.length;) {
          let Hx = Ex[xx++],
            Kx = Ex[xx++],
            rx = Ex[xx++];
          Hx.scrollTop != Kx && (Hx.scrollTop = Kx), Hx.scrollLeft != rx && (Hx.scrollLeft = rx)
        }
      }
    }

    function KE(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ex,
        Kx = xE || (xE = document.createRange());
      return Kx.setEnd(xx, Hx), Kx.setStart(xx, Ex), Kx
    }

    function rE(xx, Ex, Hx, Kx) {
      let rx = {
        key: Ex,
        code: Ex,
        keyCode: Hx,
        which: Hx,
        cancelable: !0
      };
      Kx && ({
        altKey: rx.altKey,
        ctrlKey: rx.ctrlKey,
        shiftKey: rx.shiftKey,
        metaKey: rx.metaKey
      } = Kx);
      let vx = new KeyboardEvent("keydown", rx);
      vx.synthetic = !0, xx.dispatchEvent(vx);
      let Bx = new KeyboardEvent("keyup", rx);
      return Bx.synthetic = !0, xx.dispatchEvent(Bx), vx.defaultPrevented || Bx.defaultPrevented
    }

    function vE(xx) {
      return xx instanceof Window ? xx.pageYOffset > Math.max(0, xx.document.documentElement.scrollHeight - xx.innerHeight - 4) : xx.scrollTop > Math.max(1, xx.scrollHeight - xx.clientHeight - 4)
    }

    function BE(xx, Ex) {
      for (let Hx = xx, Kx = Ex;;) {
        if (3 == Hx.nodeType && Kx > 0) return {
          node: Hx,
          offset: Kx
        };
        if (1 == Hx.nodeType && Kx > 0) {
          if ("false" == Hx.contentEditable) return null;
          Hx = Hx.childNodes[Kx - 1], Kx = Wx(Hx)
        } else {
          if (!Hx.parentNode || Lx(Hx)) return null;
          Kx = mx(Hx), Hx = Hx.parentNode
        }
      }
    }

    function oE(xx, Ex) {
      for (let Hx = xx, Kx = Ex;;) {
        if (3 == Hx.nodeType && Kx < Hx.nodeValue.length) return {
          node: Hx,
          offset: Kx
        };
        if (1 == Hx.nodeType && Kx < Hx.childNodes.length) {
          if ("false" == Hx.contentEditable) return null;
          Hx = Hx.childNodes[Kx], Kx = 0
        } else {
          if (!Hx.parentNode || Lx(Hx)) return null;
          Kx = mx(Hx) + 1, Hx = Hx.parentNode
        }
      }
    }
    tx.safari && tx.safari_version >= 26 && (EE = !1);
    class fE {
      constructor(xx, Ex) {
        let Hx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.node = xx, this.offset = Ex, this.precise = Hx
      }
      static before(xx, Ex) {
        return new fE(xx.parentNode, mx(xx), Ex)
      }
      static after(xx, Ex) {
        return new fE(xx.parentNode, mx(xx) + 1, Ex)
      }
    }
    var cE = function(xx) {
      return xx[xx.LTR = 0] = "LTR", xx[xx.RTL = 1] = "RTL", xx
    }(cE || (cE = {}));
    const TE = cE.LTR,
      pE = cE.RTL;

    function hE(xx) {
      let Ex = [];
      for (let Hx = 0; Hx < xx.length; Hx++) Ex.push(1 << +xx[Hx]);
      return Ex
    }
    const PE = hE("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"),
      ZE = hE("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"),
      jE = Object.create(null),
      YE = [];
    for (let FB of ["()", "[]", "{}"]) {
      let xx = FB.charCodeAt(0),
        Ex = FB.charCodeAt(1);
      jE[xx] = Ex, jE[Ex] = -xx
    }

    function SE(xx) {
      return xx <= 247 ? PE[xx] : 1424 <= xx && xx <= 1524 ? 2 : 1536 <= xx && xx <= 1785 ? ZE[xx - 1536] : 1774 <= xx && xx <= 2220 ? 4 : 8192 <= xx && xx <= 8204 ? 256 : 64336 <= xx && xx <= 65023 ? 4 : 1
    }
    const dE = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;
    class GE {
      get dir() {
        return this.level % 2 ? pE : TE
      }
      constructor(xx, Ex, Hx) {
        this.from = xx, this.to = Ex, this.level = Hx
      }
      side(xx, Ex) {
        return this.dir == Ex == xx ? this.to : this.from
      }
      forward(xx, Ex) {
        return xx == (this.dir == Ex)
      }
      static find(xx, Ex, Hx, Kx) {
        let rx = -1;
        for (let vx = 0; vx < xx.length; vx++) {
          let Bx = xx[vx];
          if (Bx.from <= Ex && Bx.to >= Ex) {
            if (Bx.level == Hx) return vx;
            (rx < 0 || (0 != Kx ? Kx < 0 ? Bx.from < Ex : Bx.to > Ex : xx[rx].level > Bx.level)) && (rx = vx)
          }
        }
        if (rx < 0) throw new RangeError("Index out of range");
        return rx
      }
    }

    function uE(xx, Ex) {
      if (xx.length != Ex.length) return !1;
      for (let Hx = 0; Hx < xx.length; Hx++) {
        let Kx = xx[Hx],
          rx = Ex[Hx];
        if (Kx.from != rx.from || Kx.to != rx.to || Kx.direction != rx.direction || !uE(Kx.inner, rx.inner)) return !1
      }
      return !0
    }
    const aE = [];

    function RE(xx, Ex, Hx, Kx, rx, vx, Bx) {
      let ox = Kx % 2 ? 2 : 1;
      if (Kx % 2 == rx % 2)
        for (let fx = Ex, cx = 0; fx < Hx;) {
          let Ex = !0,
            Tx = !1;
          if (cx == vx.length || fx < vx[cx].from) {
            let xx = aE[fx];
            xx != ox && (Ex = !1, Tx = 16 == xx)
          }
          let px = Ex || 1 != ox ? null : [],
            hx = Ex ? Kx : Kx + 1,
            Px = fx;
          xx: for (;;)
            if (cx < vx.length && Px == vx[cx].from) {
              if (Tx) break xx;
              let Zx = vx[cx];
              if (!Ex)
                for (let xx = Zx.to, Ex = cx + 1;;) {
                  if (xx == Hx) break xx;
                  if (!(Ex < vx.length && vx[Ex].from == xx)) {
                    if (aE[xx] == ox) break xx;
                    break
                  }
                  xx = vx[Ex++].to
                }
              if (cx++, px) px.push(Zx);
              else {
                Zx.from > fx && Bx.push(new GE(fx, Zx.from, hx)), tE(xx, Zx.direction == TE != !(hx % 2) ? Kx + 1 : Kx, rx, Zx.inner, Zx.from, Zx.to, Bx), fx = Zx.to
              }
              Px = Zx.to
            } else {
              if (Px == Hx || (Ex ? aE[Px] != ox : aE[Px] == ox)) break;
              Px++
            } px ? RE(xx, fx, Px, Kx + 1, rx, px, Bx) : fx < Px && Bx.push(new GE(fx, Px, hx)), fx = Px
        } else
          for (let fx = Hx, cx = vx.length; fx > Ex;) {
            let Hx = !0,
              Tx = !1;
            if (!cx || fx > vx[cx - 1].to) {
              let xx = aE[fx - 1];
              xx != ox && (Hx = !1, Tx = 16 == xx)
            }
            let px = Hx || 1 != ox ? null : [],
              hx = Hx ? Kx : Kx + 1,
              Px = fx;
            xx: for (;;)
              if (cx && Px == vx[cx - 1].to) {
                if (Tx) break xx;
                let Zx = vx[--cx];
                if (!Hx)
                  for (let xx = Zx.from, Hx = cx;;) {
                    if (xx == Ex) break xx;
                    if (!Hx || vx[Hx - 1].to != xx) {
                      if (aE[xx - 1] == ox) break xx;
                      break
                    }
                    xx = vx[--Hx].from
                  }
                if (px) px.push(Zx);
                else {
                  Zx.to < fx && Bx.push(new GE(Zx.to, fx, hx)), tE(xx, Zx.direction == TE != !(hx % 2) ? Kx + 1 : Kx, rx, Zx.inner, Zx.from, Zx.to, Bx), fx = Zx.from
                }
                Px = Zx.from
              } else {
                if (Px == Ex || (Hx ? aE[Px - 1] != ox : aE[Px - 1] == ox)) break;
                Px--
              } px ? RE(xx, Px, fx, Kx + 1, rx, px, Bx) : Px < fx && Bx.push(new GE(Px, fx, hx)), fx = Px
          }
    }

    function tE(xx, Ex, Hx, Kx, rx, vx, Bx) {
      let ox = Ex % 2 ? 2 : 1;
      ! function(xx, Ex, Hx, Kx, rx) {
        for (let vx = 0; vx <= Kx.length; vx++) {
          let Bx = vx ? Kx[vx - 1].to : Ex,
            ox = vx < Kx.length ? Kx[vx].from : Hx,
            fx = vx ? 256 : rx;
          for (let Ex = Bx, Hx = fx, Kx = fx; Ex < ox; Ex++) {
            let rx = SE(xx.charCodeAt(Ex));
            512 == rx ? rx = Hx : 8 == rx && 4 == Kx && (rx = 16), aE[Ex] = 4 == rx ? 2 : rx, 7 & rx && (Kx = rx), Hx = rx
          }
          for (let xx = Bx, Ex = fx, Kx = fx; xx < ox; xx++) {
            let rx = aE[xx];
            if (128 == rx) xx < ox - 1 && Ex == aE[xx + 1] && 24 & Ex ? rx = aE[xx] = Ex : aE[xx] = 256;
            else if (64 == rx) {
              let rx = xx + 1;
              for (; rx < ox && 64 == aE[rx];) rx++;
              let vx = xx && 8 == Ex || rx < Hx && 8 == aE[rx] ? 1 == Kx ? 1 : 8 : 256;
              for (let Ex = xx; Ex < rx; Ex++) aE[Ex] = vx;
              xx = rx - 1
            } else 8 == rx && 1 == Kx && (aE[xx] = 1);
            Ex = rx, 7 & rx && (Kx = rx)
          }
        }
      }(xx, rx, vx, Kx, ox),
      function(xx, Ex, Hx, Kx, rx) {
        let vx = 1 == rx ? 2 : 1;
        for (let Bx = 0, ox = 0, fx = 0; Bx <= Kx.length; Bx++) {
          let cx = Bx ? Kx[Bx - 1].to : Ex,
            Tx = Bx < Kx.length ? Kx[Bx].from : Hx;
          for (let Ex, Hx, Kx, Bx = cx; Bx < Tx; Bx++)
            if (Hx = jE[Ex = xx.charCodeAt(Bx)])
              if (Hx < 0) {
                for (let xx = ox - 3; xx >= 0; xx -= 3)
                  if (YE[xx + 1] == -Hx) {
                    let Ex = YE[xx + 2],
                      Hx = 2 & Ex ? rx : 4 & Ex ? 1 & Ex ? vx : rx : 0;
                    Hx && (aE[Bx] = aE[YE[xx]] = Hx), ox = xx;
                    break
                  }
              } else {
                if (189 == YE.length) break;
                YE[ox++] = Bx, YE[ox++] = Ex, YE[ox++] = fx
              }
          else if (2 == (Kx = aE[Bx]) || 1 == Kx) {
            let xx = Kx == rx;
            fx = xx ? 0 : 1;
            for (let Ex = ox - 3; Ex >= 0; Ex -= 3) {
              let Hx = YE[Ex + 2];
              if (2 & Hx) break;
              if (xx) YE[Ex + 2] |= 2;
              else {
                if (4 & Hx) break;
                YE[Ex + 2] |= 4
              }
            }
          }
        }
      }(xx, rx, vx, Kx, ox),
      function(xx, Ex, Hx, Kx) {
        for (let rx = 0, vx = Kx; rx <= Hx.length; rx++) {
          let Bx = rx ? Hx[rx - 1].to : xx,
            ox = rx < Hx.length ? Hx[rx].from : Ex;
          for (let fx = Bx; fx < ox;) {
            let Bx = aE[fx];
            if (256 == Bx) {
              let Bx = fx + 1;
              for (;;)
                if (Bx == ox) {
                  if (rx == Hx.length) break;
                  Bx = Hx[rx++].to, ox = rx < Hx.length ? Hx[rx].from : Ex
                } else {
                  if (256 != aE[Bx]) break;
                  Bx++
                } let cx = 1 == vx,
                Tx = cx == (1 == (Bx < Ex ? aE[Bx] : Kx)) ? cx ? 1 : 2 : Kx;
              for (let Ex = Bx, Kx = rx, vx = Kx ? Hx[Kx - 1].to : xx; Ex > fx;) Ex == vx && (Ex = Hx[--Kx].from, vx = Kx ? Hx[Kx - 1].to : xx), aE[--Ex] = Tx;
              fx = Bx
            } else vx = Bx, fx++
          }
        }
      }(rx, vx, Kx, ox), RE(xx, rx, vx, Ex, Hx, Kx, Bx)
    }

    function AE(xx, Ex, Hx) {
      if (!xx) return [new GE(0, 0, Ex == pE ? 1 : 0)];
      if (Ex == TE && !Hx.length && !dE.test(xx)) return bE(xx.length);
      if (Hx.length)
        for (; xx.length > aE.length;) aE[aE.length] = 256;
      let Kx = [],
        rx = Ex == TE ? 0 : 1;
      return tE(xx, rx, rx, Hx, 0, xx.length, Kx), Kx
    }

    function bE(xx) {
      return [new GE(0, xx, 0)]
    }
    let QE = "";

    function nE(xx, Ex, Hx, rx, vx) {
      var Bx;
      let ox = rx.head - xx.from,
        fx = GE.find(Ex, ox, null !== (Bx = rx.bidiLevel) && void 0 !== Bx ? Bx : -1, rx.assoc),
        cx = Ex[fx],
        Tx = cx.side(vx, Hx);
      if (ox == Tx) {
        let xx = fx += vx ? 1 : -1;
        if (xx < 0 || xx >= Ex.length) return null;
        cx = Ex[fx = xx], ox = cx.side(!vx, Hx), Tx = cx.side(vx, Hx)
      }
      let px = (0, Kx.ib)(xx.text, ox, cx.forward(vx, Hx));
      (px < cx.from || px > cx.to) && (px = Tx), QE = xx.text.slice(Math.min(ox, px), Math.max(ox, px));
      let hx = fx == (vx ? Ex.length - 1 : 0) ? null : Ex[fx + (vx ? 1 : -1)];
      return hx && px == Tx && hx.level + (vx ? 0 : 1) < cx.level ? Kx.o.cursor(hx.side(!vx, Hx) + xx.from, hx.forward(vx, Hx) ? 1 : -1, hx.level) : Kx.o.cursor(px + xx.from, cx.forward(vx, Hx) ? -1 : 1, cx.level)
    }

    function wE(xx, Ex, Hx) {
      for (let Kx = Ex; Kx < Hx; Kx++) {
        let Ex = SE(xx.charCodeAt(Kx));
        if (1 == Ex) return TE;
        if (2 == Ex || 4 == Ex) return pE
      }
      return TE
    }
    const DE = Kx.s.define(),
      FE = Kx.s.define(),
      XE = Kx.s.define(),
      qE = Kx.s.define(),
      gE = Kx.s.define(),
      VE = Kx.s.define(),
      IE = Kx.s.define(),
      lE = Kx.s.define(),
      yE = Kx.s.define(),
      UE = Kx.s.define({
        combine: xx => xx.some((xx => xx))
      }),
      kE = Kx.s.define({
        combine: xx => xx.some((xx => xx))
      }),
      ME = Kx.s.define();
    class JE {
      constructor(xx, Ex, Hx, Kx, rx) {
        let vx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.range = xx, this.y = Ex, this.x = Hx, this.yMargin = Kx, this.xMargin = rx, this.isSnapshot = vx
      }
      map(xx) {
        return xx.empty ? this : new JE(this.range.map(xx), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
      clip(xx) {
        return this.range.to <= xx.doc.length ? this : new JE(Kx.o.cursor(xx.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
    }
    const eE = Kx.L.define({
        map: (xx, Ex) => xx.map(Ex)
      }),
      mE = Kx.L.define();

    function LE(xx, Ex, Hx) {
      let Kx = xx.facet(qE);
      Kx.length ? Kx[0](Ex) : window.onerror && window.onerror(String(Ex), Hx, void 0, void 0, Ex) || (Hx ? console.error(Hx + ":", Ex) : console.error(Ex))
    }
    const OE = Kx.s.define({
      combine: xx => !xx.length || xx[0]
    });
    let WE = 0;
    const iE = Kx.s.define({
      combine: xx => xx.filter(((Ex, Hx) => {
        for (let Kx = 0; Kx < Hx; Kx++)
          if (xx[Kx].plugin == Ex.plugin) return !1;
        return !0
      }))
    });
    class zE {
      constructor(xx, Ex, Hx, Kx, rx) {
        this.id = xx, this.create = Ex, this.domEventHandlers = Hx, this.domEventObservers = Kx, this.baseExtensions = rx(this), this.extension = this.baseExtensions.concat(iE.of({
          plugin: this,
          arg: void 0
        }))
      }
      of(xx) {
        return this.baseExtensions.concat(iE.of({
          plugin: this,
          arg: xx
        }))
      }
      static define(xx, Ex) {
        const {
          eventHandlers: Hx,
          eventObservers: Kx,
          provide: rx,
          mK: vx
        } = Ex || {};
        return new zE(WE++, xx, Hx, Kx, (xx => {
          let Ex = [];
          return vx && Ex.push(xH.of((Ex => {
            let Hx = Ex.plugin(xx);
            return Hx ? vx(Hx) : Xx.none
          }))), rx && Ex.push(rx(xx)), Ex
        }))
      }
      static fromClass(xx, Ex) {
        return zE.define(((Ex, Hx) => new xx(Ex, Hx)), Ex)
      }
    }
    class NE {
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
            } catch (Ex) {
              if (LE(xx.state, Ex, "CodeMirror plugin crashed"), this.value.destroy) try {
                this.value.destroy()
              } catch (Hx) {}
              this.deactivate()
            }
          }
        } else if (this.spec) try {
          this.value = this.spec.plugin.create(xx, this.spec.arg)
        } catch (Ex) {
          LE(xx.state, Ex, "CodeMirror plugin crashed"), this.deactivate()
        }
        return this
      }
      destroy(xx) {
        var Ex;
        if (null === (Ex = this.value) || void 0 === Ex ? void 0 : Ex.destroy) try {
          this.value.destroy()
        } catch (Hx) {
          LE(xx.state, Hx, "CodeMirror plugin crashed")
        }
      }
      deactivate() {
        this.spec = this.value = null
      }
    }
    const CE = Kx.s.define(),
      sE = Kx.s.define(),
      xH = Kx.s.define(),
      EH = Kx.s.define(),
      HH = Kx.s.define(),
      KH = Kx.s.define(),
      rH = Kx.s.define();

    function vH(xx, Ex) {
      let Hx = xx.state.facet(rH);
      if (!Hx.length) return Hx;
      let rx = Hx.map((Ex => Ex instanceof Function ? Ex(xx) : Ex)),
        vx = [];
      return Kx.D.spans(rx, Ex.from, Ex.to, {
        point() {},
        span(xx, Hx, Kx, rx) {
          let Bx = xx - Ex.from,
            ox = Hx - Ex.from,
            fx = vx;
          for (let vx = Kx.length - 1; vx >= 0; vx--, rx--) {
            let xx, Hx = Kx[vx].spec.bidiIsolate;
            if (null == Hx && (Hx = wE(Ex.text, Bx, ox)), rx > 0 && fx.length && (xx = fx[fx.length - 1]).to == Bx && xx.direction == Hx) xx.to = ox, fx = xx.inner;
            else {
              let xx = {
                from: Bx,
                to: ox,
                direction: Hx,
                inner: []
              };
              fx.push(xx), fx = xx.inner
            }
          }
        }
      }), vx
    }
    const BH = Kx.s.define();

    function oH(xx) {
      let Ex = 0,
        Hx = 0,
        Kx = 0,
        rx = 0;
      for (let vx of xx.state.facet(BH)) {
        let Bx = vx(xx);
        Bx && (null != Bx.left && (Ex = Math.max(Ex, Bx.left)), null != Bx.right && (Hx = Math.max(Hx, Bx.right)), null != Bx.top && (Kx = Math.max(Kx, Bx.top)), null != Bx.bottom && (rx = Math.max(rx, Bx.bottom)))
      }
      return {
        left: Ex,
        right: Hx,
        top: Kx,
        bottom: rx
      }
    }
    const fH = Kx.s.define();
    class cH {
      constructor(xx, Ex, Hx, Kx) {
        this.fromA = xx, this.toA = Ex, this.fromB = Hx, this.toB = Kx
      }
      join(xx) {
        return new cH(Math.min(this.fromA, xx.fromA), Math.max(this.toA, xx.toA), Math.min(this.fromB, xx.fromB), Math.max(this.toB, xx.toB))
      }
      addToSet(xx) {
        let Ex = xx.length,
          Hx = this;
        for (; Ex > 0; Ex--) {
          let Kx = xx[Ex - 1];
          if (!(Kx.fromA > Hx.toA)) {
            if (Kx.toA < Hx.fromA) break;
            Hx = Hx.join(Kx), xx.splice(Ex - 1, 1)
          }
        }
        return xx.splice(Ex, 0, Hx), xx
      }
      static extendWithRanges(xx, Ex) {
        if (0 == Ex.length) return xx;
        let Hx = [];
        for (let Kx = 0, rx = 0, vx = 0;;) {
          let Bx = Kx < xx.length ? xx[Kx].fromB : 1e9,
            ox = rx < Ex.length ? Ex[rx] : 1e9,
            fx = Math.min(Bx, ox);
          if (1e9 == fx) break;
          let cx = fx + vx,
            Tx = fx,
            px = cx;
          for (;;)
            if (rx < Ex.length && Ex[rx] <= Tx) {
              let Hx = Ex[rx + 1];
              rx += 2, Tx = Math.max(Tx, Hx);
              for (let Ex = Kx; Ex < xx.length && xx[Ex].fromB <= Tx; Ex++) vx = xx[Ex].toA - xx[Ex].toB;
              px = Math.max(px, Hx + vx)
            } else {
              if (!(Kx < xx.length && xx[Kx].fromB <= Tx)) break;
              {
                let Ex = xx[Kx++];
                Tx = Math.max(Tx, Ex.toB), px = Math.max(px, Ex.toA), vx = Ex.toA - Ex.toB
              }
            } Hx.push(new cH(cx, px, fx, Tx))
        }
        return Hx
      }
    }
    class TH {
      constructor(xx, Ex, Hx) {
        this.view = xx, this.state = Ex, this.transactions = Hx, this.flags = 0, this.startState = xx.state, this.changes = Kx.ChangeSet.empty(this.startState.doc.length);
        for (let Kx of Hx) this.changes = this.changes.compose(Kx.changes);
        let rx = [];
        this.changes.iterChangedRanges(((xx, Ex, Hx, Kx) => rx.push(new cH(xx, Ex, Hx, Kx)))), this.changedRanges = rx
      }
      static create(xx, Ex, Hx) {
        return new TH(xx, Ex, Hx)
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
    const pH = [];
    class hH {
      constructor(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.dom = xx, this.length = Ex, this.flags = Hx, this.parent = null, xx.cmTile = this
      }
      get breakAfter() {
        return 1 & this.flags
      }
      get children() {
        return pH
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
          xx && function(xx, Ex) {
            for (let Hx = xx.attributes.length - 1; Hx >= 0; Hx--) {
              let Kx = xx.attributes[Hx].name;
              null == Ex[Kx] && xx.removeAttribute(Kx)
            }
            for (let Hx in Ex) {
              let Kx = Ex[Hx];
              "style" == Hx ? xx.style.cssText = Kx : xx.getAttribute(Hx) != Kx && xx.setAttribute(Hx, Kx)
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
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.posAtStart;
        for (let Hx of this.children) {
          if (Hx == xx) return Ex;
          Ex += Hx.length + Hx.breakAfter
        }
        throw new RangeError("Invalid child in posBefore")
      }
      posAfter(xx) {
        return this.posBefore(xx) + xx.length
      }
      covers(xx) {
        return !0
      }
      coordsIn(xx, Ex) {
        return null
      }
      domPosFor(xx, Ex) {
        let Hx = mx(this.dom),
          Kx = this.length ? xx > 0 : Ex > 0;
        return new fE(this.parent.dom, Hx + (Kx ? 1 : 0), 0 == xx || xx == this.length)
      }
      markDirty(xx) {
        this.flags &= -3, xx && (this.flags |= 4), this.parent && 2 & this.parent.flags && this.parent.markDirty(!1)
      }
      get overrideDOMText() {
        return null
      }
      get root() {
        for (let xx = this; xx; xx = xx.parent)
          if (xx instanceof jH) return xx;
        return null
      }
      static get(xx) {
        return xx.cmTile
      }
    }
    class PH extends hH {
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
        let Ex, Hx = this.dom,
          Kx = null,
          rx = (null === xx || void 0 === xx ? void 0 : xx.node) == Hx ? xx : null,
          vx = 0;
        for (let Bx of this.children) {
          if (Bx.sync(xx), vx += Bx.length + Bx.breakAfter, Ex = Kx ? Kx.nextSibling : Hx.firstChild, rx && Ex != Bx.dom && (rx.written = !0), Bx.dom.parentNode == Hx)
            for (; Ex && Ex != Bx.dom;) Ex = ZH(Ex);
          else Hx.insertBefore(Bx.dom, Ex);
          Kx = Bx.dom
        }
        for (Ex = Kx ? Kx.nextSibling : Hx.firstChild, rx && Ex && (rx.written = !0); Ex;) Ex = ZH(Ex);
        this.length = vx
      }
    }

    function ZH(xx) {
      let Ex = xx.nextSibling;
      return xx.parentNode.removeChild(xx), Ex
    }
    class jH extends PH {
      constructor(xx, Ex) {
        super(Ex), this.view = xx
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
          let Ex = hH.get(xx);
          if (Ex && this.owns(Ex)) return Ex;
          xx = xx.parentNode
        }
      }
      blockTiles(xx) {
        for (let Ex = [], Hx = this, Kx = 0, rx = 0;;)
          if (Kx == Hx.children.length) {
            if (!Ex.length) return;
            Hx = Hx.parent, Hx.breakAfter && rx++, Kx = Ex.pop()
          } else {
            let vx = Hx.children[Kx++];
            if (vx instanceof YH) Ex.push(Kx), Hx = vx, Kx = 0;
            else {
              let Ex = rx + vx.length,
                Hx = xx(vx, rx);
              if (void 0 !== Hx) return Hx;
              rx = Ex + vx.breakAfter
            }
          }
      }
      resolveBlock(xx, Ex) {
        let Hx, Kx, rx = -1,
          vx = -1;
        if (this.blockTiles(((Bx, ox) => {
            let fx = ox + Bx.length;
            if (xx >= ox && xx <= fx) {
              if (Bx.isWidget() && Ex >= -1 && Ex <= 1) {
                if (32 & Bx.flags) return !0;
                16 & Bx.flags && (Hx = void 0)
              }(ox < xx || xx == fx && (Ex < -1 ? Bx.length : Bx.covers(1))) && (!Hx || !Bx.isWidget() && Hx.isWidget()) && (Hx = Bx, rx = xx - ox), (fx > xx || xx == ox && (Ex > 1 ? Bx.length : Bx.covers(-1))) && (!Kx || !Bx.isWidget() && Kx.isWidget()) && (Kx = Bx, vx = xx - ox)
            }
          })), !Hx && !Kx) throw new Error("No tile at position " + xx);
        return Hx && Ex < 0 || !Kx ? {
          tile: Hx,
          offset: rx
        } : {
          tile: Kx,
          offset: vx
        }
      }
    }
    class YH extends PH {
      constructor(xx, Ex) {
        super(xx), this.wrapper = Ex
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
      static of (xx, Ex) {
        let Hx = new YH(Ex || document.createElement(xx.tagName), xx);
        return Ex || (Hx.flags |= 4), Hx
      }
    }
    class SH extends PH {
      constructor(xx, Ex) {
        super(xx), this.attrs = Ex
      }
      isLine() {
        return !0
      }
      static start(xx, Ex, Hx) {
        let Kx = new SH(Ex || document.createElement("div"), xx);
        return Ex && Hx || (Kx.flags |= 4), Kx
      }
      get domAttrs() {
        return this.attrs
      }
      resolveInline(xx, Ex, Hx) {
        let Kx = null,
          rx = -1,
          vx = null,
          Bx = -1;
        ! function xx(ox, fx) {
          for (let cx = 0, Tx = 0; cx < ox.children.length && Tx <= fx; cx++) {
            let px = ox.children[cx],
              hx = Tx + px.length;
            hx >= fx && (px.isComposite() ? xx(px, fx - Tx) : (!vx || vx.isHidden && (Ex > 0 || Hx && dH(vx, px))) && (hx > fx || 32 & px.flags) ? (vx = px, Bx = fx - Tx) : (Tx < fx || 16 & px.flags && !px.isHidden) && (Kx = px, rx = fx - Tx)), Tx = hx
          }
        }(this, xx);
        let ox = (Ex < 0 ? Kx : vx) || Kx || vx;
        return ox ? {
          tile: ox,
          offset: ox == Kx ? rx : Bx
        } : null
      }
      coordsIn(xx, Ex) {
        let Hx = this.resolveInline(xx, Ex, !0);
        return Hx ? Hx.tile.coordsIn(Math.max(0, Hx.offset), Ex) : function(xx) {
          let Ex = xx.dom.lastChild;
          if (!Ex) return xx.dom.getBoundingClientRect();
          let Hx = Jx(Ex);
          return Hx[Hx.length - 1] || null
        }(this)
      }
      domIn(xx, Ex) {
        let Hx = this.resolveInline(xx, Ex);
        if (Hx) {
          let {
            tile: xx,
            offset: Kx
          } = Hx;
          if (this.dom.contains(xx.dom)) return xx.isText() ? new fE(xx.dom, Math.min(xx.dom.nodeValue.length, Kx)) : xx.domPosFor(Kx, 16 & xx.flags ? 1 : 32 & xx.flags ? -1 : Ex);
          let rx = Hx.tile.parent,
            vx = !1;
          for (let Ex of rx.children) {
            if (vx) return new fE(Ex.dom, 0);
            Ex == Hx.tile && (vx = !0)
          }
        }
        return new fE(this.dom, 0)
      }
    }

    function dH(xx, Ex) {
      let Hx = xx.coordsIn(0, 1),
        Kx = Ex.coordsIn(0, 1);
      return Hx && Kx && Kx.top < Hx.bottom
    }
    class GH extends PH {
      constructor(xx, Ex) {
        super(xx), this.mark = Ex
      }
      get domAttrs() {
        return this.mark.attrs
      }
      static of (xx, Ex) {
        let Hx = new GH(Ex || document.createElement(xx.tagName), xx);
        return Ex || (Hx.flags |= 4), Hx
      }
    }
    class uH extends hH {
      constructor(xx, Ex) {
        super(xx, Ex.length), this.text = Ex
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
      coordsIn(xx, Ex) {
        let Hx = this.dom.nodeValue.length;
        xx > Hx && (xx = Hx);
        let Kx = xx,
          rx = xx,
          vx = 0;
        0 == xx && Ex < 0 || xx == Hx && Ex >= 0 ? tx.chrome || tx.gecko || (xx ? (Kx--, vx = 1) : rx < Hx && (rx++, vx = -1)) : Ex < 0 ? Kx-- : rx < Hx && rx++;
        let Bx = KE(this.dom, Kx, rx).getClientRects();
        if (!Bx.length) return null;
        let ox = Bx[(vx ? vx < 0 : Ex >= 0) ? 0 : Bx.length - 1];
        return tx.safari && !vx && 0 == ox.width && (ox = Array.prototype.find.call(Bx, (xx => xx.width)) || ox), vx ? ix(ox, vx < 0) : ox || null
      }
      static of (xx, Ex) {
        let Hx = new uH(Ex || document.createTextNode(xx), xx);
        return Ex || (Hx.flags |= 2), Hx
      }
    }
    class aH extends hH {
      constructor(xx, Ex, Hx, Kx) {
        super(xx, Ex, Kx), this.widget = Hx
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
      coordsIn(xx, Ex) {
        return this.coordsInWidget(xx, Ex, !1)
      }
      coordsInWidget(xx, Ex, Hx) {
        let Kx = this.widget.coordsAt(this.dom, xx, Ex);
        if (Kx) return Kx;
        if (Hx) return ix(this.dom.getBoundingClientRect(), this.length ? 0 == xx : Ex <= 0);
        {
          let Ex = this.dom.getClientRects(),
            Hx = null;
          if (!Ex.length) return null;
          let Kx = !!(16 & this.flags) || !(32 & this.flags) && xx > 0;
          for (let rx = Kx ? Ex.length - 1 : 0; Hx = Ex[rx], !(xx > 0 ? 0 == rx : rx == Ex.length - 1 || Hx.top < Hx.bottom); rx += Kx ? -1 : 1);
          return ix(Hx, !Kx)
        }
      }
      get overrideDOMText() {
        if (!this.length) return Kx.R.empty;
        let {
          root: xx
        } = this;
        if (!xx) return Kx.R.empty;
        let Ex = this.posAtStart;
        return xx.view.state.doc.slice(Ex, Ex + this.length)
      }
      destroy() {
        super.destroy(), this.widget.destroy(this.dom)
      }
      static of (xx, Ex, Hx, Kx, rx) {
        return rx || (rx = xx.toDOM(Ex), xx.editable || (rx.contentEditable = "false")), new aH(rx, Hx, xx, Kx)
      }
    }
    class RH extends hH {
      constructor(xx) {
        let Ex = document.createElement("img");
        Ex.className = "cm-widgetBuffer", Ex.setAttribute("aria-hidden", "true"), super(Ex, 0, xx)
      }
      get isHidden() {
        return !0
      }
      get overrideDOMText() {
        return Kx.R.empty
      }
      coordsIn(xx) {
        return this.dom.getBoundingClientRect()
      }
    }
    class tH {
      constructor(xx) {
        this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = xx
      }
      advance(xx, Ex, Hx) {
        let {
          tile: Kx,
          index: rx,
          beforeBreak: vx,
          parents: Bx
        } = this;
        for (; xx || Ex > 0;)
          if (Kx.isComposite())
            if (vx) {
              if (!xx) break;
              Hx && Hx.break(), xx--, vx = !1
            } else if (rx == Kx.children.length) {
          if (!xx && !Bx.length) break;
          Hx && Hx.leave(Kx), vx = !!Kx.breakAfter, ({
            tile: Kx,
            index: rx
          } = Bx.pop()), rx++
        } else {
          let ox = Kx.children[rx],
            fx = ox.breakAfter;
          !(Ex > 0 ? ox.length <= xx : ox.length < xx) || Hx && !1 === Hx.skip(ox, 0, ox.length) && ox.isComposite ? (Bx.push({
            tile: Kx,
            index: rx
          }), Kx = ox, rx = 0, Hx && ox.isComposite() && Hx.enter(ox)) : (vx = !!fx, rx++, xx -= ox.length)
        } else if (rx == Kx.length) vx = !!Kx.breakAfter, ({
          tile: Kx,
          index: rx
        } = Bx.pop()), rx++;
        else {
          if (!xx) break;
          {
            let Ex = Math.min(xx, Kx.length - rx);
            Hx && Hx.skip(Kx, rx, rx + Ex), xx -= Ex, rx += Ex
          }
        }
        return this.tile = Kx, this.index = rx, this.beforeBreak = vx, this
      }
      get root() {
        return this.parents.length ? this.parents[0].tile : this.tile
      }
    }
    class AH {
      constructor(xx, Ex, Hx, Kx) {
        this.from = xx, this.to = Ex, this.wrapper = Hx, this.rank = Kx
      }
    }
    class bH {
      constructor(xx, Ex, Hx) {
        this.cache = xx, this.root = Ex, this.blockWrappers = Hx, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0
      }
      addText(xx, Ex, Hx, Kx) {
        var rx;
        this.flushBuffer();
        let vx = this.ensureMarks(Ex, Hx),
          Bx = vx.lastChild;
        if (Bx && Bx.isText() && !(8 & Bx.flags) && Bx.length + xx.length < 512) {
          this.cache.reused.set(Bx, 2), (vx.children[vx.children.length - 1] = new uH(Bx.dom, Bx.text + xx)).parent = vx
        } else vx.append(Kx || uH.of(xx, null === (rx = this.cache.find(uH)) || void 0 === rx ? void 0 : rx.dom));
        this.pos += xx.length, this.afterWidget = null
      }
      addComposition(xx, Ex) {
        let Hx = this.curLine;
        Hx.dom != Ex.line.dom && (Hx.setDOM(this.cache.reused.has(Ex.line) ? qH(Ex.line.dom) : Ex.line.dom), this.cache.reused.set(Ex.line, 2));
        let Kx = Hx;
        for (let Bx = Ex.marks.length - 1; Bx >= 0; Bx--) {
          let xx = Ex.marks[Bx],
            Hx = Kx.lastChild;
          if (Hx instanceof GH && Hx.mark.eq(xx.mark)) Hx.dom != xx.dom && Hx.setDOM(qH(xx.dom)), Kx = Hx;
          else {
            if (this.cache.reused.get(xx)) {
              let Ex = hH.get(xx.dom);
              Ex && Ex.setDOM(qH(xx.dom))
            }
            let Ex = GH.of(xx.mark, xx.dom);
            Kx.append(Ex), Kx = Ex
          }
          this.cache.reused.set(xx, 2)
        }
        let rx = hH.get(xx.text);
        rx && this.cache.reused.set(rx, 2);
        let vx = new uH(xx.text, xx.text.nodeValue);
        vx.flags |= 8, Kx.append(vx)
      }
      addInlineWidget(xx, Ex, Hx) {
        let Kx = this.afterWidget && 48 & xx.flags && (48 & this.afterWidget.flags) == (48 & xx.flags);
        Kx || this.flushBuffer();
        let rx = this.ensureMarks(Ex, Hx);
        Kx || 16 & xx.flags || rx.append(this.getBuffer(1)), rx.append(xx), this.pos += xx.length, this.afterWidget = xx
      }
      addMark(xx, Ex, Hx) {
        this.flushBuffer(), this.ensureMarks(Ex, Hx).append(xx), this.pos += xx.length, this.afterWidget = null
      }
      addBlockWidget(xx) {
        this.getBlockPos().append(xx), this.pos += xx.length, this.lastBlock = xx, this.endLine()
      }
      continueWidget(xx) {
        (this.afterWidget || this.lastBlock).length += xx, this.pos += xx
      }
      addLineStart(xx, Ex) {
        var Hx;
        xx || (xx = XH);
        let Kx = SH.start(xx, Ex || (null === (Hx = this.cache.find(SH)) || void 0 === Hx ? void 0 : Hx.dom), !!Ex);
        this.getBlockPos().append(this.lastBlock = this.curLine = Kx)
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
      ensureMarks(xx, Ex) {
        var Hx;
        let Kx = this.curLine;
        for (let rx = xx.length - 1; rx >= 0; rx--) {
          let vx, Bx = xx[rx];
          if (Ex > 0 && (vx = Kx.lastChild) && vx instanceof GH && vx.mark.eq(Bx)) Kx = vx, Ex--;
          else {
            let xx = GH.of(Bx, null === (Hx = this.cache.find(GH, (xx => xx.mark.eq(Bx)))) || void 0 === Hx ? void 0 : Hx.dom);
            Kx.append(xx), Kx = xx, Ex = 0
          }
        }
        return Kx
      }
      endLine() {
        if (this.curLine) {
          this.flushBuffer();
          let xx = this.curLine.lastChild;
          xx && FH(this.curLine, !1) && ("BR" == xx.dom.nodeName || !xx.isWidget() || tx.ios && FH(this.curLine, !0)) || this.curLine.append(this.cache.findWidget(VH, 0, 32) || new aH(VH.toDOM(), 0, VH, 32)), this.curLine = this.afterWidget = null
        }
      }
      updateBlockWrappers() {
        this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0);
        for (let xx = this.wrappers.length - 1; xx >= 0; xx--) this.wrappers[xx].to < this.pos && this.wrappers.splice(xx, 1);
        for (let xx = this.blockWrappers; xx.value && xx.from <= this.pos; xx.next())
          if (xx.to >= this.pos) {
            let Ex = new AH(xx.from, xx.to, xx.value, xx.rank),
              Hx = this.wrappers.length;
            for (; Hx > 0 && (this.wrappers[Hx - 1].rank - Ex.rank || this.wrappers[Hx - 1].to - Ex.to) < 0;) Hx--;
            this.wrappers.splice(Hx, 0, Ex)
          } this.wrapperPos = this.pos
      }
      getBlockPos() {
        var xx;
        this.updateBlockWrappers();
        let Ex = this.root;
        for (let Hx of this.wrappers) {
          let Kx = Ex.lastChild;
          if (Hx.from < this.pos && Kx instanceof YH && Kx.wrapper.eq(Hx.wrapper)) Ex = Kx;
          else {
            let Kx = YH.of(Hx.wrapper, null === (xx = this.cache.find(YH, (xx => xx.wrapper.eq(Hx.wrapper)))) || void 0 === xx ? void 0 : xx.dom);
            Ex.append(Kx), Ex = Kx
          }
        }
        return Ex
      }
      blockPosCovered() {
        let xx = this.lastBlock;
        return null != xx && !xx.breakAfter && (!xx.isWidget() || (160 & xx.flags) > 0)
      }
      getBuffer(xx) {
        let Ex = 2 | (xx < 0 ? 16 : 32),
          Hx = this.cache.find(RH, void 0, 1);
        return Hx && (Hx.flags = Ex), Hx || new RH(Ex)
      }
      flushBuffer() {
        !this.afterWidget || 32 & this.afterWidget.flags || (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null)
      }
    }
    class QH {
      constructor(xx) {
        this.skipCount = 0, this.text = "", this.textOff = 0, this.cursor = xx.iter()
      }
      skip(xx) {
        this.textOff + xx <= this.text.length ? this.textOff += xx : (this.skipCount += xx - (this.text.length - this.textOff), this.text = "", this.textOff = 0)
      }
      next(xx) {
        if (this.textOff == this.text.length) {
          let {
            value: Ex,
            lineBreak: Hx,
            done: Kx
          } = this.cursor.next(this.skipCount);
          if (this.skipCount = 0, Kx) throw new Error("Ran out of text content when drawing inline views");
          this.text = Ex;
          let rx = this.textOff = Math.min(xx, Ex.length);
          return Hx ? null : Ex.slice(0, rx)
        }
        let Ex = Math.min(this.text.length, this.textOff + xx),
          Hx = this.text.slice(this.textOff, Ex);
        return this.textOff = Ex, Hx
      }
    }
    const nH = [aH, SH, uH, GH, RH, YH, jH];
    for (let FB = 0; FB < nH.length; FB++) nH[FB].bucket = FB;
    class wH {
      constructor(xx) {
        this.view = xx, this.buckets = nH.map((() => [])), this.index = nH.map((() => 0)), this.reused = new Map
      }
      add(xx) {
        let Ex = xx.constructor.bucket,
          Hx = this.buckets[Ex];
        Hx.length < 6 ? Hx.push(xx) : Hx[this.index[Ex] = (this.index[Ex] + 1) % 6] = xx
      }
      find(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
          Kx = xx.bucket,
          rx = this.buckets[Kx],
          vx = this.index[Kx];
        for (let Bx = rx.length - 1; Bx >= 0; Bx--) {
          let xx = (Bx + vx) % rx.length,
            ox = rx[xx];
          if ((!Ex || Ex(ox)) && !this.reused.has(ox)) return rx.splice(xx, 1), xx < vx && this.index[Kx]--, this.reused.set(ox, Hx), ox
        }
        return null
      }
      findWidget(xx, Ex, Hx) {
        let Kx = this.buckets[0];
        if (Kx.length)
          for (let rx = 0, vx = 0;; rx++) {
            if (rx == Kx.length) {
              if (vx) return null;
              vx = 1, rx = 0
            }
            let Bx = Kx[rx];
            if (!this.reused.has(Bx) && (0 == vx ? Bx.widget.compare(xx) : Bx.widget.constructor == xx.constructor && xx.updateDOM(Bx.dom, this.view, Bx.widget))) return Kx.splice(rx, 1), rx < this.index[0] && this.index[0]--, Bx.widget == xx && Bx.length == Ex && (497 & Bx.flags) == Hx ? (this.reused.set(Bx, 1), Bx) : (this.reused.set(Bx, 2), new aH(Bx.dom, Ex, xx, -498 & Bx.flags | Hx))
          }
      }
      reuse(xx) {
        return this.reused.set(xx, 1), xx
      }
      maybeReuse(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        if (!this.reused.has(xx)) return this.reused.set(xx, Ex), xx.dom
      }
      clear() {
        for (let xx = 0; xx < this.buckets.length; xx++) this.buckets[xx].length = this.index[xx] = 0
      }
    }
    class DH {
      constructor(xx, Ex, Hx, rx, vx) {
        this.view = xx, this.mK = rx, this.disallowBlockEffectsFor = vx, this.openWidget = !1, this.openMarks = 0, this.cache = new wH(xx), this.text = new QH(xx.state.doc), this.builder = new bH(this.cache, new jH(xx, xx.contentDOM), Kx.D.iter(Hx)), this.cache.reused.set(Ex, 2), this.old = new tH(Ex), this.reuseWalker = {
          skip: (xx, Ex, Hx) => {
            if (this.cache.add(xx), xx.isComposite()) return !1
          },
          enter: xx => this.cache.add(xx),
          leave: () => {},
          break: () => {}
        }
      }
      run(xx, Ex) {
        let Hx = Ex && this.getCompositionContext(Ex.text);
        for (let Kx = 0, rx = 0, vx = 0;;) {
          let Bx = vx < xx.length ? xx[vx++] : null,
            ox = Bx ? Bx.fromA : this.old.root.length;
          if (ox > Kx) {
            let xx = ox - Kx;
            this.preserve(xx, !vx, !Bx), Kx = ox, rx += xx
          }
          if (!Bx) break;
          Ex && Bx.fromA <= Ex.range.fromA && Bx.toA >= Ex.range.toA ? (this.forward(Bx.fromA, Ex.range.fromA, Ex.range.fromA < Ex.range.toA ? 1 : -1), this.emit(rx, Ex.range.fromB), this.cache.clear(), this.builder.addComposition(Ex, Hx), this.text.skip(Ex.range.toB - Ex.range.fromB), this.forward(Ex.range.fromA, Bx.toA), this.emit(Ex.range.toB, Bx.toB)) : (this.forward(Bx.fromA, Bx.toA), this.emit(rx, Bx.toB)), rx = Bx.toB, Kx = Bx.toA
        }
        return this.builder.curLine && this.builder.endLine(), this.builder.root
      }
      preserve(xx, Ex, Hx) {
        let Kx = function(xx) {
            let Ex = [];
            for (let Hx = xx.parents.length; Hx > 1; Hx--) {
              let Kx = Hx == xx.parents.length ? xx.tile : xx.parents[Hx].tile;
              Kx instanceof GH && Ex.push(Kx.mark)
            }
            return Ex
          }(this.old),
          rx = this.openMarks;
        this.old.advance(xx, Hx ? 1 : -1, {
          skip: (xx, Ex, Hx) => {
            if (xx.isWidget())
              if (this.openWidget) this.builder.continueWidget(Hx - Ex);
              else {
                let vx = Hx > 0 || Ex < xx.length ? aH.of(xx.widget, this.view, Hx - Ex, 496 & xx.flags, this.cache.maybeReuse(xx)) : this.cache.reuse(xx);
                256 & vx.flags ? (vx.flags &= -2, this.builder.addBlockWidget(vx)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(vx, Kx, rx), rx = Kx.length)
              }
            else if (xx.isText()) this.builder.ensureLine(null), Ex || Hx != xx.length || this.cache.reused.has(xx) ? (this.cache.add(xx), this.builder.addText(xx.text.slice(Ex, Hx), Kx, rx)) : this.builder.addText(xx.text, Kx, rx, this.cache.reuse(xx)), rx = Kx.length;
            else if (xx.isLine()) xx.flags &= -2, this.cache.reused.set(xx, 1), this.builder.addLine(xx);
            else if (xx instanceof RH) this.cache.add(xx);
            else {
              if (!(xx instanceof GH)) return !1;
              this.builder.ensureLine(null), this.builder.addMark(xx, Kx, rx), this.cache.reused.set(xx, 1), rx = Kx.length
            }
            this.openWidget = !1
          },
          enter: xx => {
            xx.isLine() ? this.builder.addLineStart(xx.attrs, this.cache.maybeReuse(xx)) : (this.cache.add(xx), xx instanceof GH && Kx.unshift(xx.mark)), this.openWidget = !1
          },
          leave: xx => {
            xx.isLine() ? Kx.length && (Kx.length = rx = 0) : xx instanceof GH && (Kx.shift(), rx = Math.min(rx, Kx.length))
          },
          break: () => {
            this.builder.addBreak(), this.openWidget = !1
          }
        }), this.text.skip(xx)
      }
      emit(xx, Ex) {
        let Hx = null,
          rx = this.builder,
          vx = 0,
          Bx = Kx.D.spans(this.mK, xx, Ex, {
            point: (xx, Ex, Kx, Bx, ox, fx) => {
              if (Kx instanceof Vx) {
                if (this.disallowBlockEffectsFor[fx]) {
                  if (Kx.block) throw new RangeError("Block decorations may not be specified via plugins");
                  if (Ex > this.view.state.doc.lineAt(xx).to) throw new RangeError("Decorations that replace line breaks may not be specified via plugins")
                }
                if (vx = Bx.length, ox > Bx.length) rx.continueWidget(Ex - xx);
                else {
                  let vx = Kx.widget || (Kx.block ? gH.block : gH.inline),
                    fx = function(xx) {
                      let Ex = xx.isReplace ? (xx.startSide < 0 ? 64 : 0) | (xx.endSide > 0 ? 128 : 0) : xx.startSide > 0 ? 32 : 16;
                      xx.block && (Ex |= 256);
                      return Ex
                    }(Kx),
                    cx = this.cache.findWidget(vx, Ex - xx, fx) || aH.of(vx, this.view, Ex - xx, fx);
                  Kx.block ? (Kx.startSide > 0 && rx.addLineStartIfNotCovered(Hx), rx.addBlockWidget(cx)) : (rx.ensureLine(Hx), rx.addInlineWidget(cx, Bx, ox))
                }
                Hx = null
              } else Hx = function(xx, Ex) {
                let Hx = Ex.spec.attributes,
                  Kx = Ex.spec.class;
                if (!Hx && !Kx) return xx;
                xx || (xx = {
                  class: "cm-line"
                });
                Hx && Ax(Hx, xx);
                Kx && (xx.class += " " + Kx);
                return xx
              }(Hx, Kx);
              Ex > xx && this.text.skip(Ex - xx)
            },
            span: (xx, Ex, Kx, vx) => {
              for (let Bx = xx; Bx < Ex;) {
                let ox = this.text.next(Math.min(512, Ex - Bx));
                null == ox ? (rx.addLineStartIfNotCovered(Hx), rx.addBreak(), Bx++) : (rx.ensureLine(Hx), rx.addText(ox, Kx, Bx == xx ? vx : Kx.length), Bx += ox.length), Hx = null
              }
            }
          });
        rx.addLineStartIfNotCovered(Hx), this.openWidget = Bx > vx, this.openMarks = Bx
      }
      forward(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        Ex - xx <= 10 ? this.old.advance(Ex - xx, Hx, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(Ex - xx - 10, -1), this.old.advance(5, Hx, this.reuseWalker))
      }
      getCompositionContext(xx) {
        let Ex = [],
          Hx = null;
        for (let Kx = xx.parentNode;; Kx = Kx.parentNode) {
          let xx = hH.get(Kx);
          if (Kx == this.view.contentDOM) break;
          xx instanceof GH ? Ex.push(xx) : (null === xx || void 0 === xx ? void 0 : xx.isLine()) ? Hx = xx : xx instanceof YH || ("DIV" != Kx.nodeName || Hx || Kx == this.view.contentDOM ? Hx || Ex.push(GH.of(new qx({
            tagName: Kx.nodeName.toLowerCase(),
            attributes: wx(Kx)
          }), Kx)) : Hx = new SH(Kx, XH))
        }
        return {
          line: Hx,
          marks: Ex
        }
      }
    }

    function FH(xx, Ex) {
      let Hx = xx => {
        for (let Kx of xx.children)
          if ((Ex ? Kx.isText() : Kx.length) || Hx(Kx)) return !0;
        return !1
      };
      return Hx(xx)
    }
    const XH = {
      class: "cm-line"
    };

    function qH(xx) {
      let Ex = hH.get(xx);
      return Ex && Ex.setDOM(xx.cloneNode()), xx
    }
    class gH extends Dx {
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
    gH.inline = new gH("span"), gH.block = new gH("div");
    const VH = new class extends Dx {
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
    class IH {
      constructor(xx) {
        this.view = xx, this.mK = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = Xx.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidthTo = 0, this.impreciseAnchor = null, this.impreciseHead = null, this.forceSelection = !1, this.lastUpdate = Date.now(), this.updateDeco(), this.tile = new jH(xx, xx.contentDOM), this.updateInner([new cH(0, 0, 0, xx.state.doc.length)], null)
      }
      update(xx) {
        var Ex;
        let Hx = xx.changedRanges;
        this.minWidth > 0 && Hx.length && (Hx.every((xx => {
          let {
            fromA: Ex,
            toA: Hx
          } = xx;
          return Hx < this.minWidthFrom || Ex > this.minWidthTo
        })) ? (this.minWidthFrom = xx.changes.mapPos(this.minWidthFrom, 1), this.minWidthTo = xx.changes.mapPos(this.minWidthTo, 1)) : this.minWidth = this.minWidthFrom = this.minWidthTo = 0), this.updateEditContextFormatting(xx);
        let rx = -1;
        this.view.inputState.composing >= 0 && !this.view.observer.editContext && ((null === (Ex = this.domChanged) || void 0 === Ex ? void 0 : Ex.newSel) ? rx = this.domChanged.newSel.head : function(xx, Ex) {
          let Hx = !1;
          Ex && xx.iterChangedRanges(((xx, Kx) => {
            xx < Ex.to && Kx > Ex.from && (Hx = !0)
          }));
          return Hx
        }(xx.changes, this.hasComposition) || xx.selectionSet || (rx = xx.state.selection.main.head));
        let vx = rx > -1 ? function(xx, Ex, Hx) {
          let Kx = yH(xx, Hx);
          if (!Kx) return null;
          let {
            node: rx,
            from: vx,
            to: Bx
          } = Kx, ox = rx.nodeValue;
          if (/[\n\r]/.test(ox)) return null;
          if (xx.state.doc.sliceString(Kx.from, Kx.to) != ox) return null;
          let fx = Ex.invertedDesc;
          return {
            range: new cH(fx.mapPos(vx), fx.mapPos(Bx), vx, Bx),
            text: rx
          }
        }(this.view, xx.changes, rx) : null;
        if (this.domChanged = null, this.hasComposition) {
          let {
            from: Ex,
            to: Kx
          } = this.hasComposition;
          Hx = new cH(Ex, Kx, xx.changes.mapPos(Ex, -1), xx.changes.mapPos(Kx, 1)).addToSet(Hx.slice())
        }
        this.hasComposition = vx ? {
          from: vx.range.fromB,
          to: vx.range.toB
        } : null, (tx.ie || tx.chrome) && !vx && xx && xx.state.doc.lines != xx.startState.doc.lines && (this.forceSelection = !0);
        let Bx = this.mK,
          ox = this.blockWrappers;
        this.updateDeco();
        let fx = function(xx, Ex, Hx) {
          let rx = new UH;
          return Kx.D.compare(xx, Ex, Hx, rx), rx.changes
        }(Bx, this.mK, xx.changes);
        fx.length && (Hx = cH.extendWithRanges(Hx, fx));
        let cx = function(xx, Ex, Hx) {
          let rx = new kH;
          return Kx.D.compare(xx, Ex, Hx, rx), rx.changes
        }(ox, this.blockWrappers, xx.changes);
        return cx.length && (Hx = cH.extendWithRanges(Hx, cx)), vx && !Hx.some((xx => xx.fromA <= vx.range.fromA && xx.toA >= vx.range.toA)) && (Hx = vx.range.addToSet(Hx.slice())), !(2 & this.tile.flags && 0 == Hx.length) && (this.updateInner(Hx, vx), xx.transactions.length && (this.lastUpdate = Date.now()), !0)
      }
      updateInner(xx, Ex) {
        this.view.viewState.mustMeasureContent = !0;
        let {
          observer: Hx
        } = this.view;
        Hx.ignore((() => {
          if (Ex || xx.length) {
            let Hx = this.tile,
              Kx = new DH(this.view, Hx, this.blockWrappers, this.mK, this.dynamicDecorationMap);
            Ex && hH.get(Ex.text) && Kx.cache.reused.set(hH.get(Ex.text), 2), this.tile = Kx.run(xx, Ex), lH(Hx, Kx.cache.reused)
          }
          this.tile.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + "px", this.tile.dom.style.flexBasis = this.minWidth ? this.minWidth + "px" : "";
          let Kx = tx.chrome || tx.ios ? {
            node: Hx.selectionRange.focusNode,
            written: !1
          } : void 0;
          this.tile.sync(Kx), !Kx || !Kx.written && Hx.selectionRange.focusNode == Kx.node && this.tile.dom.contains(Kx.node) || (this.forceSelection = !0), this.tile.dom.style.height = ""
        }));
        let Kx = [];
        if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length)
          for (let rx of this.tile.children) rx.isWidget() && rx.widget instanceof MH && Kx.push(rx.dom);
        Hx.updateGaps(Kx)
      }
      updateEditContextFormatting(xx) {
        this.editContextFormatting = this.editContextFormatting.map(xx.changes);
        for (let Ex of xx.transactions)
          for (let xx of Ex.effects) xx.is(mE) && (this.editContextFormatting = xx.value)
      }
      updateSelection() {
        let xx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this.view.observer.selectionRange.focusNode || this.view.observer.readSelectionRange();
        let {
          dom: Ex
        } = this.tile, Hx = this.view.root.activeElement, Kx = Hx == Ex, rx = !Kx && !(this.view.state.facet(OE) || Ex.tabIndex > -1) && Mx(Ex, this.view.observer.selectionRange) && !(Hx && Ex.contains(Hx));
        if (!(Kx || xx || rx)) return;
        let vx = this.forceSelection;
        this.forceSelection = !1;
        let Bx, ox, fx = this.view.state.selection.main;
        if (fx.empty ? ox = Bx = this.inlineDOMNearPos(fx.anchor, fx.assoc || 1) : (ox = this.inlineDOMNearPos(fx.head, fx.head == fx.from ? 1 : -1), Bx = this.inlineDOMNearPos(fx.anchor, fx.anchor == fx.from ? 1 : -1)), tx.gecko && fx.empty && !this.hasComposition && (1 == (cx = Bx).node.nodeType && cx.node.firstChild && (0 == cx.offset || "false" == cx.node.childNodes[cx.offset - 1].contentEditable) && (cx.offset == cx.node.childNodes.length || "false" == cx.node.childNodes[cx.offset].contentEditable))) {
          let xx = document.createTextNode("");
          this.view.observer.ignore((() => Bx.node.insertBefore(xx, Bx.node.childNodes[Bx.offset] || null))), Bx = ox = new fE(xx, 0), vx = !0
        }
        var cx;
        let Tx = this.view.observer.selectionRange;
        !vx && Tx.focusNode && (ex(Bx.node, Bx.offset, Tx.anchorNode, Tx.anchorOffset) && ex(ox.node, ox.offset, Tx.focusNode, Tx.focusOffset) || this.suppressWidgetCursorChange(Tx, fx)) || (this.view.observer.ignore((() => {
          tx.android && tx.chrome && Ex.contains(Tx.focusNode) && function(xx, Ex) {
            for (let Hx = xx; Hx && Hx != Ex; Hx = Hx.assignedSlot || Hx.parentNode)
              if (1 == Hx.nodeType && "false" == Hx.contentEditable) return !0;
            return !1
          }(Tx.focusNode, Ex) && (Ex.blur(), Ex.focus({
            preventScroll: !0
          }));
          let xx = Ux(this.view.root);
          if (xx)
            if (fx.empty) {
              if (tx.gecko) {
                let xx = (Kx = Bx.node, vx = Bx.offset, 1 != Kx.nodeType ? 0 : (vx && "false" == Kx.childNodes[vx - 1].contentEditable ? 1 : 0) | (vx < Kx.childNodes.length && "false" == Kx.childNodes[vx].contentEditable ? 2 : 0));
                if (xx && 3 != xx) {
                  let Ex = (1 == xx ? BE : oE)(Bx.node, Bx.offset);
                  Ex && (Bx = new fE(Ex.node, Ex.offset))
                }
              }
              xx.collapse(Bx.node, Bx.offset), null != fx.bidiLevel && void 0 !== xx.caretBidiLevel && (xx.caretBidiLevel = fx.bidiLevel)
            } else if (xx.extend) {
            xx.collapse(Bx.node, Bx.offset);
            try {
              xx.extend(ox.node, ox.offset)
            } catch (cx) {}
          } else {
            let Ex = document.createRange();
            fx.anchor > fx.head && ([Bx, ox] = [ox, Bx]), Ex.setEnd(ox.node, ox.offset), Ex.setStart(Bx.node, Bx.offset), xx.removeAllRanges(), xx.addRange(Ex)
          } else;
          var Kx, vx;
          rx && this.view.root.activeElement == Ex && (Ex.blur(), Hx && Hx.focus())
        })), this.view.observer.setSelectionRange(Bx, ox)), this.impreciseAnchor = Bx.precise ? null : new fE(Tx.anchorNode, Tx.anchorOffset), this.impreciseHead = ox.precise ? null : new fE(Tx.focusNode, Tx.focusOffset)
      }
      suppressWidgetCursorChange(xx, Ex) {
        return this.hasComposition && Ex.empty && ex(xx.focusNode, xx.focusOffset, xx.anchorNode, xx.anchorOffset) && this.posFromDOM(xx.focusNode, xx.focusOffset) == Ex.head
      }
      enforceCursorAssoc() {
        if (this.hasComposition) return;
        let {
          view: xx
        } = this, Ex = xx.state.selection.main, Hx = Ux(xx.root), {
          anchorNode: Kx,
          anchorOffset: rx
        } = xx.observer.selectionRange;
        if (!Hx || !Ex.empty || !Ex.assoc || !Hx.modify) return;
        let vx = this.lineAt(Ex.head, Ex.assoc);
        if (!vx) return;
        let Bx = vx.posAtStart;
        if (Ex.head == Bx || Ex.head == Bx + vx.length) return;
        let ox = this.coordsAt(Ex.head, -1),
          fx = this.coordsAt(Ex.head, 1);
        if (!ox || !fx || ox.bottom > fx.top) return;
        let cx = this.domAtPos(Ex.head + Ex.assoc, Ex.assoc);
        Hx.collapse(cx.node, cx.offset), Hx.modify("move", Ex.assoc < 0 ? "forward" : "backward", "lineboundary"), xx.observer.readSelectionRange();
        let Tx = xx.observer.selectionRange;
        xx.docView.posFromDOM(Tx.anchorNode, Tx.anchorOffset) != Ex.from && Hx.collapse(Kx, rx)
      }
      posFromDOM(xx, Ex) {
        let Hx = this.tile.nearest(xx);
        if (!Hx) return 2 & this.tile.dom.compareDocumentPosition(xx) ? 0 : this.view.state.doc.length;
        let Kx = Hx.posAtStart;
        if (!Hx.isComposite()) return Hx.isText() ? xx == Hx.dom ? Kx + Ex : Kx + (Ex ? Hx.length : 0) : Kx;
        {
          let rx;
          if (xx == Hx.dom) rx = Hx.dom.childNodes[Ex];
          else {
            let Kx = 0 == Wx(xx) ? 0 : 0 == Ex ? -1 : 1;
            for (;;) {
              let Ex = xx.parentNode;
              if (Ex == Hx.dom) break;
              0 == Kx && Ex.firstChild != Ex.lastChild && (Kx = xx == Ex.firstChild ? -1 : 1), xx = Ex
            }
            rx = Kx < 0 ? xx : xx.nextSibling
          }
          if (rx == Hx.dom.firstChild) return Kx;
          for (; rx && !hH.get(rx);) rx = rx.nextSibling;
          if (!rx) return Kx + Hx.length;
          for (let xx = 0, Ex = Kx;; xx++) {
            let Kx = Hx.children[xx];
            if (Kx.dom == rx) return Ex;
            Ex += Kx.length + Kx.breakAfter
          }
        }
      }
      domAtPos(xx, Ex) {
        let {
          tile: Hx,
          offset: Kx
        } = this.tile.resolveBlock(xx, Ex);
        return Hx.isWidget() ? Hx.domPosFor(xx, Ex) : Hx.domIn(Kx, Ex)
      }
      inlineDOMNearPos(xx, Ex) {
        let Hx, Kx, rx = -1,
          vx = !1,
          Bx = -1,
          ox = !1;
        return this.tile.blockTiles(((Ex, fx) => {
          if (Ex.isWidget()) {
            if (32 & Ex.flags && fx >= xx) return !0;
            16 & Ex.flags && (vx = !0)
          } else {
            let cx = fx + Ex.length;
            if (fx <= xx && (Hx = Ex, rx = xx - fx, vx = cx < xx), cx >= xx && !Kx && (Kx = Ex, Bx = xx - fx, ox = fx > xx), fx > xx && Kx) return !0
          }
        })), Hx || Kx ? (vx && Kx ? Hx = null : ox && Hx && (Kx = null), Hx && Ex < 0 || !Kx ? Hx.domIn(rx, Ex) : Kx.domIn(Bx, Ex)) : this.domAtPos(xx, Ex)
      }
      coordsAt(xx, Ex) {
        let {
          tile: Hx,
          offset: Kx
        } = this.tile.resolveBlock(xx, Ex);
        return Hx.isWidget() ? Hx.widget instanceof MH ? null : Hx.coordsInWidget(Kx, Ex, !0) : Hx.coordsIn(Kx, Ex)
      }
      lineAt(xx, Ex) {
        let {
          tile: Hx
        } = this.tile.resolveBlock(xx, Ex);
        return Hx.isLine() ? Hx : null
      }
      coordsForChar(xx) {
        let {
          tile: Ex,
          offset: Hx
        } = this.tile.resolveBlock(xx, 1);
        if (!Ex.isLine()) return null;
        return function xx(Ex, Hx) {
          if (Ex.isComposite())
            for (let Kx of Ex.children) {
              if (Kx.length >= Hx) {
                let Ex = xx(Kx, Hx);
                if (Ex) return Ex
              }
              if ((Hx -= Kx.length) < 0) break
            } else if (Ex.isText() && Hx < Ex.length) {
              let xx = (0, Kx.ib)(Ex.text, Hx);
              if (xx == Hx) return null;
              let rx = KE(Ex.dom, Hx, xx).getClientRects();
              for (let Ex = 0; Ex < rx.length; Ex++) {
                let xx = rx[Ex];
                if (Ex == rx.length - 1 || xx.top < xx.bottom && xx.left < xx.right) return xx
              }
            } return null
        }(Ex, Hx)
      }
      measureVisibleLineHeights(xx) {
        let Ex = [],
          {
            from: Hx,
            to: Kx
          } = xx,
          rx = this.view.contentDOM.clientWidth,
          vx = rx > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1,
          Bx = -1,
          ox = this.view.textDirection == cE.LTR,
          fx = 0,
          cx = (xx, Tx, px) => {
            for (let hx = 0; hx < xx.children.length && !(Tx > Kx); hx++) {
              let Kx = xx.children[hx],
                Px = Tx + Kx.length,
                Zx = Kx.dom.getBoundingClientRect(),
                {
                  height: jx
                } = Zx;
              if (px && !hx && (fx += Zx.top - px.top), Kx instanceof YH) Px > Hx && cx(Kx, Tx, Zx);
              else if (Tx >= Hx && (fx > 0 && Ex.push(-fx), Ex.push(jx + fx), fx = 0, vx)) {
                let xx = Kx.dom.lastChild,
                  Ex = xx ? Jx(xx) : [];
                if (Ex.length) {
                  let xx = Ex[Ex.length - 1],
                    Hx = ox ? xx.right - Zx.left : Zx.right - xx.left;
                  Hx > Bx && (Bx = Hx, this.minWidth = rx, this.minWidthFrom = Tx, this.minWidthTo = Px)
                }
              }
              px && hx == xx.children.length - 1 && (fx += px.bottom - Zx.bottom), Tx = Px + Kx.breakAfter
            }
          };
        return cx(this.tile, 0, null), Ex
      }
      textDirectionAt(xx) {
        let {
          tile: Ex
        } = this.tile.resolveBlock(xx, 1);
        return "rtl" == getComputedStyle(Ex.dom).direction ? cE.RTL : cE.LTR
      }
      measureTextSize() {
        let xx = this.tile.blockTiles((xx => {
          if (xx.isLine() && xx.children.length && xx.length <= 20) {
            let Ex, Hx = 0;
            for (let Kx of xx.children) {
              if (!Kx.isText() || /[^ -~]/.test(Kx.text)) return;
              let xx = Jx(Kx.dom);
              if (1 != xx.length) return;
              Hx += xx[0].width, Ex = xx[0].height
            }
            if (Hx) return {
              lineHeight: xx.dom.getBoundingClientRect().height,
              charWidth: Hx / xx.length,
              textHeight: Ex
            }
          }
        }));
        if (xx) return xx;
        let Ex, Hx, Kx, rx = document.createElement("div");
        return rx.className = "cm-line", rx.style.width = "99999px", rx.style.position = "absolute", rx.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore((() => {
          this.tile.dom.appendChild(rx);
          let xx = Jx(rx.firstChild)[0];
          Ex = rx.getBoundingClientRect().height, Hx = xx && xx.width ? xx.width / 27 : 7, Kx = xx && xx.height ? xx.height : Ex, rx.remove()
        })), {
          lineHeight: Ex,
          charWidth: Hx,
          textHeight: Kx
        }
      }
      computeBlockGapDeco() {
        let xx = [],
          Ex = this.view.viewState;
        for (let Hx = 0, Kx = 0;; Kx++) {
          let rx = Kx == Ex.viewports.length ? null : Ex.viewports[Kx],
            vx = rx ? rx.from - 1 : this.view.state.doc.length;
          if (vx > Hx) {
            let Kx = (Ex.lineBlockAt(vx).bottom - Ex.lineBlockAt(Hx).top) / this.view.scaleY;
            xx.push(Xx.replace({
              widget: new MH(Kx),
              block: !0,
              inclusive: !0,
              isBlockGap: !0
            }).range(Hx, vx))
          }
          if (!rx) break;
          Hx = rx.to + 1
        }
        return Xx.set(xx)
      }
      updateDeco() {
        let xx = 1,
          Ex = this.view.state.facet(xH).map((Ex => (this.dynamicDecorationMap[xx++] = "function" == typeof Ex) ? Ex(this.view) : Ex)),
          Hx = !1,
          rx = this.view.state.facet(HH).map(((xx, Ex) => {
            let Kx = "function" == typeof xx;
            return Kx && (Hx = !0), Kx ? xx(this.view) : xx
          }));
        for (rx.length && (this.dynamicDecorationMap[xx++] = Hx, Ex.push(Kx.D.join(rx))), this.mK = [this.editContextFormatting, ...Ex, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; xx < this.mK.length;) this.dynamicDecorationMap[xx++] = !1;
        this.blockWrappers = this.view.state.facet(EH).map((xx => "function" == typeof xx ? xx(this.view) : xx))
      }
      scrollIntoView(xx) {
        var Ex;
        if (xx.isSnapshot) {
          let Ex = this.view.viewState.lineBlockAt(xx.range.head);
          return this.view.scrollDOM.scrollTop = Ex.top - xx.yMargin, void(this.view.scrollDOM.scrollLeft = xx.xMargin)
        }
        for (let Tx of this.view.state.facet(ME)) try {
          if (Tx(this.view, xx.range, xx)) return !0
        } catch (cx) {
          LE(this.view.state, cx, "scroll handler")
        }
        let Hx, {
            range: Kx
          } = xx,
          rx = this.coordsAt(Kx.head, null !== (Ex = Kx.assoc) && void 0 !== Ex ? Ex : Kx.empty ? 0 : Kx.head > Kx.anchor ? -1 : 1);
        if (!rx) return;
        !Kx.empty && (Hx = this.coordsAt(Kx.anchor, Kx.anchor > Kx.head ? -1 : 1)) && (rx = {
          left: Math.min(rx.left, Hx.left),
          top: Math.min(rx.top, Hx.top),
          right: Math.max(rx.right, Hx.right),
          bottom: Math.max(rx.bottom, Hx.bottom)
        });
        let vx = oH(this.view),
          Bx = {
            left: rx.left - vx.left,
            top: rx.top - vx.top,
            right: rx.right + vx.right,
            bottom: rx.bottom + vx.bottom
          },
          {
            offsetWidth: ox,
            offsetHeight: fx
          } = this.view.scrollDOM;
        if (function(xx, Ex, Hx, Kx, rx, vx, Bx, ox) {
            let fx = xx.ownerDocument,
              cx = fx.defaultView || window;
            for (let Tx = xx, px = !1; Tx && !px;)
              if (1 == Tx.nodeType) {
                let xx, hx = Tx == fx.body,
                  Px = 1,
                  Zx = 1;
                if (hx) xx = zx(cx);
                else {
                  if (/^(fixed|sticky)$/.test(getComputedStyle(Tx).position) && (px = !0), Tx.scrollHeight <= Tx.clientHeight && Tx.scrollWidth <= Tx.clientWidth) {
                    Tx = Tx.assignedSlot || Tx.parentNode;
                    continue
                  }
                  let Ex = Tx.getBoundingClientRect();
                  ({
                    scaleX: Px,
                    scaleY: Zx
                  } = Nx(Tx, Ex)), xx = {
                    left: Ex.left,
                    right: Ex.left + Tx.clientWidth * Px,
                    top: Ex.top,
                    bottom: Ex.top + Tx.clientHeight * Zx
                  }
                }
                let jx = 0,
                  Yx = 0;
                if ("nearest" == rx) Ex.top < xx.top + Bx ? (Yx = Ex.top - (xx.top + Bx), Hx > 0 && Ex.bottom > xx.bottom + Yx && (Yx = Ex.bottom - xx.bottom + Bx)) : Ex.bottom > xx.bottom - Bx && (Yx = Ex.bottom - xx.bottom + Bx, Hx < 0 && Ex.top - Yx < xx.top && (Yx = Ex.top - (xx.top + Bx)));
                else {
                  let Kx = Ex.bottom - Ex.top,
                    vx = xx.bottom - xx.top;
                  Yx = ("center" == rx && Kx <= vx ? Ex.top + Kx / 2 - vx / 2 : "start" == rx || "center" == rx && Hx < 0 ? Ex.top - Bx : Ex.bottom - vx + Bx) - xx.top
                }
                if ("nearest" == Kx ? Ex.left < xx.left + vx ? (jx = Ex.left - (xx.left + vx), Hx > 0 && Ex.right > xx.right + jx && (jx = Ex.right - xx.right + vx)) : Ex.right > xx.right - vx && (jx = Ex.right - xx.right + vx, Hx < 0 && Ex.left < xx.left + jx && (jx = Ex.left - (xx.left + vx))) : jx = ("center" == Kx ? Ex.left + (Ex.right - Ex.left) / 2 - (xx.right - xx.left) / 2 : "start" == Kx == ox ? Ex.left - vx : Ex.right - (xx.right - xx.left) + vx) - xx.left, jx || Yx)
                  if (hx) cx.scrollBy(jx, Yx);
                  else {
                    let xx = 0,
                      Hx = 0;
                    if (Yx) {
                      let xx = Tx.scrollTop;
                      Tx.scrollTop += Yx / Zx, Hx = (Tx.scrollTop - xx) * Zx
                    }
                    if (jx) {
                      let Ex = Tx.scrollLeft;
                      Tx.scrollLeft += jx / Px, xx = (Tx.scrollLeft - Ex) * Px
                    }
                    Ex = {
                      left: Ex.left - xx,
                      top: Ex.top - Hx,
                      right: Ex.right - xx,
                      bottom: Ex.bottom - Hx
                    }, xx && Math.abs(xx - jx) < 1 && (Kx = "nearest"), Hx && Math.abs(Hx - Yx) < 1 && (rx = "nearest")
                  } if (hx) break;
                (Ex.top < xx.top || Ex.bottom > xx.bottom || Ex.left < xx.left || Ex.right > xx.right) && (Ex = {
                  left: Math.max(Ex.left, xx.left),
                  right: Math.min(Ex.right, xx.right),
                  top: Math.max(Ex.top, xx.top),
                  bottom: Math.min(Ex.bottom, xx.bottom)
                }), Tx = Tx.assignedSlot || Tx.parentNode
              } else {
                if (11 != Tx.nodeType) break;
                Tx = Tx.host
              }
          }(this.view.scrollDOM, Bx, Kx.head < Kx.anchor ? -1 : 1, xx.x, xx.y, Math.max(Math.min(xx.xMargin, ox), -ox), Math.max(Math.min(xx.yMargin, fx), -fx), this.view.textDirection == cE.LTR), window.visualViewport && window.innerHeight - window.visualViewport.height > 1 && (rx.top > window.pageYOffset + window.visualViewport.offsetTop + window.visualViewport.height || rx.bottom < window.pageYOffset + window.visualViewport.offsetTop)) {
          let xx = this.view.docView.lineAt(Kx.head, 1);
          xx && xx.dom.scrollIntoView({
            block: "nearest"
          })
        }
      }
      lineHasWidget(xx) {
        let Ex = xx => xx.isWidget() || xx.children.some(Ex);
        return Ex(this.tile.resolveBlock(xx, 1).tile)
      }
      destroy() {
        lH(this.tile)
      }
    }

    function lH(xx, Ex) {
      let Hx = null === Ex || void 0 === Ex ? void 0 : Ex.get(xx);
      if (1 != Hx) {
        null == Hx && xx.destroy();
        for (let Hx of xx.children) lH(Hx, Ex)
      }
    }

    function yH(xx, Ex) {
      let Hx = xx.observer.selectionRange;
      if (!Hx.focusNode) return null;
      let Kx = BE(Hx.focusNode, Hx.focusOffset),
        rx = oE(Hx.focusNode, Hx.focusOffset),
        vx = Kx || rx;
      if (rx && Kx && rx.node != Kx.node) {
        let Ex = hH.get(rx.node);
        if (!Ex || Ex.isText() && Ex.text != rx.node.nodeValue) vx = rx;
        else if (xx.docView.lastCompositionAfterCursor) {
          let xx = hH.get(Kx.node);
          !xx || xx.isText() && xx.text != Kx.node.nodeValue || (vx = rx)
        }
      }
      if (xx.docView.lastCompositionAfterCursor = vx != Kx, !vx) return null;
      let Bx = Ex - vx.offset;
      return {
        from: Bx,
        to: Bx + vx.node.nodeValue.length,
        node: vx.node
      }
    }
    let UH = class {
      constructor() {
        this.changes = []
      }
      compareRange(xx, Ex) {
        lx(xx, Ex, this.changes)
      }
      comparePoint(xx, Ex) {
        lx(xx, Ex, this.changes)
      }
      boundChange(xx) {
        lx(xx, xx, this.changes)
      }
    };
    class kH {
      constructor() {
        this.changes = []
      }
      compareRange(xx, Ex) {
        lx(xx, Ex, this.changes)
      }
      comparePoint() {}
      boundChange(xx) {
        lx(xx, xx, this.changes)
      }
    }
    class MH extends Dx {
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

    function JH(xx, Ex, Hx) {
      let Kx = xx.lineBlockAt(Ex);
      if (Array.isArray(Kx.type)) {
        let xx;
        for (let rx of Kx.type) {
          if (rx.from > Ex) break;
          if (!(rx.to < Ex)) {
            if (rx.from < Ex && rx.to > Ex) return rx;
            xx && (rx.type != Fx.Text || xx.type == rx.type && !(Hx < 0 ? rx.from < Ex : rx.to > Ex)) || (xx = rx)
          }
        }
        return xx || Kx
      }
      return Kx
    }

    function eH(xx, Ex, Hx, Kx) {
      let rx = xx.state.doc.lineAt(Ex.head),
        vx = xx.bidiSpans(rx),
        Bx = xx.textDirectionAt(rx.from);
      for (let ox = Ex, fx = null;;) {
        let Ex = nE(rx, vx, Bx, ox, Hx),
          cx = QE;
        if (!Ex) {
          if (rx.number == (Hx ? xx.state.doc.lines : 1)) return ox;
          cx = "\n", rx = xx.state.doc.line(rx.number + (Hx ? 1 : -1)), vx = xx.bidiSpans(rx), Ex = xx.visualLineSide(rx, !Hx)
        }
        if (fx) {
          if (!fx(cx)) return ox
        } else {
          if (!Kx) return Ex;
          fx = Kx(cx)
        }
        ox = Ex
      }
    }

    function mH(xx, Ex, Hx) {
      for (;;) {
        let Kx = 0;
        for (let rx of xx) rx.between(Ex - 1, Ex + 1, ((xx, rx, vx) => {
          if (Ex > xx && Ex < rx) {
            let vx = Kx || Hx || (Ex - xx < rx - Ex ? -1 : 1);
            Ex = vx < 0 ? xx : rx, Kx = vx
          }
        }));
        if (!Kx) return Ex
      }
    }

    function LH(xx, Ex) {
      let Hx = null;
      for (let rx = 0; rx < Ex.Ph.length; rx++) {
        let vx = Ex.Ph[rx],
          Bx = null;
        if (vx.empty) {
          let Ex = mH(xx, vx.from, 0);
          Ex != vx.from && (Bx = Kx.o.cursor(Ex, -1))
        } else {
          let Ex = mH(xx, vx.from, -1),
            Hx = mH(xx, vx.to, 1);
          Ex == vx.from && Hx == vx.to || (Bx = Kx.o.range(vx.from == vx.anchor ? Ex : Hx, vx.from == vx.head ? Ex : Hx))
        }
        Bx && (Hx || (Hx = Ex.Ph.slice()), Hx[rx] = Bx)
      }
      return Hx ? Kx.o.create(Hx, Ex.mainIndex) : Ex
    }

    function OH(xx, Ex, Hx) {
      let rx = mH(xx.state.facet(KH).map((Ex => Ex(xx))), Hx.from, Ex.head > Hx.from ? -1 : 1);
      return rx == Hx.from ? Hx : Kx.o.cursor(rx, rx < Hx.from ? 1 : -1)
    }
    class WH {
      constructor(xx, Ex) {
        this.pos = xx, this.assoc = Ex
      }
    }

    function iH(xx, Ex, Hx, rx) {
      let vx, Bx = xx.contentDOM.getBoundingClientRect(),
        ox = Bx.top + xx.viewState.paddingTop,
        {
          x: fx,
          y: cx
        } = Ex,
        Tx = cx - ox;
      for (;;) {
        if (Tx < 0) return new WH(0, 1);
        if (Tx > xx.viewState.docHeight) return new WH(xx.state.doc.length, -1);
        if (vx = xx.elementAtHeight(Tx), null == rx) break;
        if (vx.type == Fx.Text) {
          if (rx < 0 ? vx.to < xx.viewport.from : vx.from > xx.viewport.to) break;
          let Ex = xx.docView.coordsAt(rx < 0 ? vx.from : vx.to, rx > 0 ? -1 : 1);
          if (Ex && (rx < 0 ? Ex.top <= Tx + ox : Ex.bottom >= Tx + ox)) break
        }
        let Ex = xx.viewState.heightOracle.textHeight / 2;
        Tx = rx > 0 ? vx.bottom + Ex : vx.top - Ex
      }
      if (xx.viewport.from >= vx.to || xx.viewport.to <= vx.from) {
        if (Hx) return null;
        if (vx.type == Fx.Text) {
          let Ex = function(xx, Ex, Hx, rx, vx) {
            let Bx = Math.round((rx - Ex.left) * xx.defaultCharacterWidth);
            if (xx.lineWrapping && Hx.height > 1.5 * xx.defaultLineHeight) {
              let Ex = xx.viewState.heightOracle.textHeight;
              Bx += Math.floor((vx - Hx.top - .5 * (xx.defaultLineHeight - Ex)) / Ex) * xx.viewState.heightOracle.lineLength
            }
            let ox = xx.state.sliceDoc(Hx.from, Hx.to);
            return Hx.from + (0, Kx.kb)(ox, Bx, xx.state.tabSize)
          }(xx, Bx, vx, fx, cx);
          return new WH(Ex, Ex == vx.from ? 1 : -1)
        }
      }
      if (vx.type != Fx.Text) return Tx < (vx.top + vx.bottom) / 2 ? new WH(vx.from, 1) : new WH(vx.to, -1);
      let px = xx.docView.lineAt(vx.from, 2);
      return px && px.length == vx.length || (px = xx.docView.lineAt(vx.from, -2)), new zH(xx, fx, cx, xx.textDirectionAt(vx.from)).scanTile(px, vx.from)
    }
    class zH {
      constructor(xx, Ex, Hx, Kx) {
        this.view = xx, this.x = Ex, this.y = Hx, this.baseDir = Kx, this.line = null, this.spans = null
      }
      bidiSpansAt(xx) {
        return (!this.line || this.line.from > xx || this.line.to < xx) && (this.line = this.view.state.doc.lineAt(xx), this.spans = this.view.bidiSpans(this.line)), this
      }
      baseDirAt(xx, Ex) {
        let {
          line: Hx,
          spans: Kx
        } = this.bidiSpansAt(xx);
        return Kx[GE.find(Kx, xx - Hx.from, -1, Ex)].level == this.baseDir
      }
      dirAt(xx, Ex) {
        let {
          line: Hx,
          spans: Kx
        } = this.bidiSpansAt(xx);
        return Kx[GE.find(Kx, xx - Hx.from, -1, Ex)].dir
      }
      bidiIn(xx, Ex) {
        let {
          spans: Hx,
          line: Kx
        } = this.bidiSpansAt(xx);
        return Hx.length > 1 || Hx.length && (Hx[0].level != this.baseDir || Hx[0].to + Kx.from < Ex)
      }
      scan(xx, Ex) {
        let Hx, Kx, rx, vx = 0,
          Bx = xx.length - 1,
          ox = new Set,
          fx = this.bidiIn(xx[0], xx[Bx]),
          cx = -1,
          Tx = 1e9;
        xx: for (; vx < Bx;) {
          let px = Bx - vx,
            hx = vx + Bx >> 1;
          Ex: if (ox.has(hx)) {
            let xx = vx + Math.floor(Math.random() * px);
            for (let Ex = 0; Ex < px; Ex++) {
              if (!ox.has(xx)) {
                hx = xx;
                break Ex
              }
              xx++, xx == Bx && (xx = vx)
            }
            break xx
          } ox.add(hx);
          let Px = Ex(hx);
          if (Px)
            for (let Ex = 0; Ex < Px.length; Ex++) {
              let ox = Px[Ex],
                px = 0;
              if (!(0 == ox.width && Px.length > 1)) {
                if (ox.bottom < this.y)(!Hx || Hx.bottom < ox.bottom) && (Hx = ox), px = 1;
                else if (ox.top > this.y)(!Kx || Kx.top > ox.top) && (Kx = ox), px = -1;
                else {
                  let xx = ox.left > this.x ? this.x - ox.left : ox.right < this.x ? this.x - ox.right : 0,
                    Ex = Math.abs(xx);
                  Ex < Tx && (cx = hx, Tx = Ex, rx = ox), xx && (px = xx < 0 == (this.baseDir == cE.LTR) ? -1 : 1)
                } - 1 != px || fx && !this.baseDirAt(xx[hx], 1) ? 1 != px || fx && !this.baseDirAt(xx[hx + 1], -1) || (vx = hx + 1) : Bx = hx
              }
            }
        }
        if (!rx) {
          let rx = Hx && (!Kx || this.y - Hx.bottom < Kx.top - this.y) ? Hx : Kx;
          return this.y = (rx.top + rx.bottom) / 2, this.scan(xx, Ex)
        }
        if (Tx) {
          if (Hx && Hx.bottom > rx.top) return this.y = Hx.bottom - 1, this.scan(xx, Ex);
          if (Kx && Kx.top < rx.bottom) return this.y = Kx.top + 1, this.scan(xx, Ex)
        }
        let px = (fx ? this.dirAt(xx[cx], 1) : this.baseDir) == cE.LTR;
        return {
          i: cx,
          after: this.x > (rx.left + rx.right) / 2 == px
        }
      }
      scanText(xx, Ex) {
        let Hx = [];
        for (let vx = 0; vx < xx.length; vx = (0, Kx.ib)(xx.text, vx)) Hx.push(Ex + vx);
        Hx.push(Ex + xx.length);
        let rx = this.scan(Hx, (Kx => {
          let rx = Hx[Kx] - Ex,
            vx = Hx[Kx + 1] - Ex;
          return KE(xx.dom, rx, vx).getClientRects()
        }));
        return rx.after ? new WH(Hx[rx.i + 1], -1) : new WH(Hx[rx.i], 1)
      }
      scanTile(xx, Ex) {
        if (!xx.length) return new WH(Ex, 1);
        if (1 == xx.children.length) {
          let Hx = xx.children[0];
          if (Hx.isText()) return this.scanText(Hx, Ex);
          if (Hx.isComposite()) return this.scanTile(Hx, Ex)
        }
        let Hx = [Ex];
        for (let Bx = 0, ox = Ex; Bx < xx.children.length; Bx++) Hx.push(ox += xx.children[Bx].length);
        let Kx = this.scan(Hx, (Ex => {
            let Hx = xx.children[Ex];
            return 48 & Hx.flags ? null : (1 == Hx.dom.nodeType ? Hx.dom : KE(Hx.dom, 0, Hx.length)).getClientRects()
          })),
          rx = xx.children[Kx.i],
          vx = Hx[Kx.i];
        return rx.isText() ? this.scanText(rx, vx) : rx.isComposite() ? this.scanTile(rx, vx) : Kx.after ? new WH(Hx[Kx.i + 1], -1) : new WH(vx, 1)
      }
    }
    const NH = "\uffff";
    class CH {
      constructor(xx, Ex) {
        this.points = xx, this.view = Ex, this.text = "", this.lineSeparator = Ex.state.facet(Kx.p.lineSeparator)
      }
      append(xx) {
        this.text += xx
      }
      lineBreak() {
        this.text += NH
      }
      readRange(xx, Ex) {
        if (!xx) return this;
        let Hx = xx.parentNode;
        for (let Kx = xx;;) {
          this.findPointBefore(Hx, Kx);
          let xx = this.text.length;
          this.readNode(Kx);
          let rx = hH.get(Kx),
            vx = Kx.nextSibling;
          if (vx == Ex) {
            (null === rx || void 0 === rx ? void 0 : rx.breakAfter) && !vx && Hx != this.view.contentDOM && this.lineBreak();
            break
          }
          let Bx = hH.get(vx);
          (rx && Bx ? rx.breakAfter : (rx ? rx.breakAfter : Lx(Kx)) || Lx(vx) && ("BR" != Kx.nodeName || (null === rx || void 0 === rx ? void 0 : rx.isWidget())) && this.text.length > xx) && !xK(vx, Ex) && this.lineBreak(), Kx = vx
        }
        return this.findPointBefore(Hx, Ex), this
      }
      readTextNode(xx) {
        let Ex = xx.nodeValue;
        for (let Hx of this.points) Hx.node == xx && (Hx.pos = this.text.length + Math.min(Hx.offset, Ex.length));
        for (let Hx = 0, Kx = this.lineSeparator ? null : /\r\n?|\n/g;;) {
          let rx, vx = -1,
            Bx = 1;
          if (this.lineSeparator ? (vx = Ex.indexOf(this.lineSeparator, Hx), Bx = this.lineSeparator.length) : (rx = Kx.exec(Ex)) && (vx = rx.index, Bx = rx[0].length), this.append(Ex.slice(Hx, vx < 0 ? Ex.length : vx)), vx < 0) break;
          if (this.lineBreak(), Bx > 1)
            for (let Ex of this.points) Ex.node == xx && Ex.pos > this.text.length && (Ex.pos -= Bx - 1);
          Hx = vx + Bx
        }
      }
      readNode(xx) {
        let Ex = hH.get(xx),
          Hx = Ex && Ex.overrideDOMText;
        if (null != Hx) {
          this.findPointInside(xx, Hx.length);
          for (let xx = Hx.iter(); !xx.next().done;) xx.lineBreak ? this.lineBreak() : this.append(xx.value)
        } else 3 == xx.nodeType ? this.readTextNode(xx) : "BR" == xx.nodeName ? xx.nextSibling && this.lineBreak() : 1 == xx.nodeType && this.readRange(xx.firstChild, null)
      }
      findPointBefore(xx, Ex) {
        for (let Hx of this.points) Hx.node == xx && xx.childNodes[Hx.offset] == Ex && (Hx.pos = this.text.length)
      }
      findPointInside(xx, Ex) {
        for (let Hx of this.points)(3 == xx.nodeType ? Hx.node == xx : xx.contains(Hx.node)) && (Hx.pos = this.text.length + (sH(xx, Hx.node, Hx.offset) ? Ex : 0))
      }
    }

    function sH(xx, Ex, Hx) {
      for (;;) {
        if (!Ex || Hx < Wx(Ex)) return !1;
        if (Ex == xx) return !0;
        Hx = mx(Ex) + 1, Ex = Ex.parentNode
      }
    }

    function xK(xx, Ex) {
      let Hx;
      for (; xx != Ex && xx; xx = xx.nextSibling) {
        let Ex = hH.get(xx);
        if (!(null === Ex || void 0 === Ex ? void 0 : Ex.isWidget())) return !1;
        Ex && (Hx || (Hx = [])).push(Ex)
      }
      if (Hx)
        for (let Kx of Hx) {
          let xx = Kx.overrideDOMText;
          if (null === xx || void 0 === xx ? void 0 : xx.length) return !1
        }
      return !0
    }
    class EK {
      constructor(xx, Ex) {
        this.node = xx, this.offset = Ex, this.pos = -1
      }
    }
    class HK {
      constructor(xx, Ex, Hx, rx) {
        this.typeOver = rx, this.bounds = null, this.text = "", this.domChanged = Ex > -1;
        let {
          impreciseHead: vx,
          impreciseAnchor: Bx
        } = xx.docView, ox = xx.state.selection;
        if (xx.state.readOnly && Ex > -1) this.newSel = null;
        else if (Ex > -1 && (this.bounds = KK(xx.docView.tile, Ex, Hx, 0))) {
          let Ex = vx || Bx ? [] : function(xx) {
              let Ex = [];
              if (xx.root.activeElement != xx.contentDOM) return Ex;
              let {
                anchorNode: Hx,
                anchorOffset: Kx,
                focusNode: rx,
                focusOffset: vx
              } = xx.observer.selectionRange;
              Hx && (Ex.push(new EK(Hx, Kx)), rx == Hx && vx == Kx || Ex.push(new EK(rx, vx)));
              return Ex
            }(xx),
            Hx = new CH(Ex, xx);
          Hx.readRange(this.bounds.startDOM, this.bounds.endDOM), this.text = Hx.text, this.newSel = function(xx, Ex) {
            if (0 == xx.length) return null;
            let Hx = xx[0].pos,
              rx = 2 == xx.length ? xx[1].pos : Hx;
            return Hx > -1 && rx > -1 ? Kx.o.single(Hx + Ex, rx + Ex) : null
          }(Ex, this.bounds.from)
        } else {
          let Ex = xx.observer.selectionRange,
            Hx = vx && vx.node == Ex.focusNode && vx.offset == Ex.focusOffset || !kx(xx.contentDOM, Ex.focusNode) ? ox.main.head : xx.docView.posFromDOM(Ex.focusNode, Ex.focusOffset),
            rx = Bx && Bx.node == Ex.anchorNode && Bx.offset == Ex.anchorOffset || !kx(xx.contentDOM, Ex.anchorNode) ? ox.main.anchor : xx.docView.posFromDOM(Ex.anchorNode, Ex.anchorOffset),
            fx = xx.viewport;
          if ((tx.ios || tx.chrome) && ox.main.empty && Hx != rx && (fx.from > 0 || fx.to < xx.state.doc.length)) {
            let Ex = Math.min(Hx, rx),
              Kx = Math.max(Hx, rx),
              vx = fx.from - Ex,
              Bx = fx.to - Kx;
            0 != vx && 1 != vx && 0 != Ex || 0 != Bx && -1 != Bx && Kx != xx.state.doc.length || (Hx = 0, rx = xx.state.doc.length)
          }
          if (xx.inputState.composing > -1 && ox.Ph.length > 1) this.newSel = ox.replaceRange(Kx.o.range(rx, Hx));
          else if (xx.lineWrapping && rx == Hx && (!ox.main.empty || ox.main.head != Hx) && xx.inputState.lastTouchTime > Date.now() - 100) {
            let Ex = xx.coordsAtPos(Hx, -1),
              rx = 0;
            Ex && (rx = xx.inputState.lastTouchY <= Ex.bottom ? -1 : 1), this.newSel = Kx.o.create([Kx.o.cursor(Hx, rx)])
          } else this.newSel = Kx.o.single(rx, Hx)
        }
      }
    }

    function KK(xx, Ex, Hx, Kx) {
      if (xx.isComposite()) {
        let rx = -1,
          vx = -1,
          Bx = -1,
          ox = -1;
        for (let fx = 0, cx = Kx, Tx = Kx; fx < xx.children.length; fx++) {
          let Kx = xx.children[fx],
            px = cx + Kx.length;
          if (cx < Ex && px > Hx) return KK(Kx, Ex, Hx, cx);
          if (px >= Ex && -1 == rx && (rx = fx, vx = cx), cx > Hx && Kx.dom.parentNode == xx.dom) {
            Bx = fx, ox = Tx;
            break
          }
          Tx = px, cx = px + Kx.breakAfter
        }
        return {
          from: vx,
          to: ox < 0 ? Kx + xx.length : ox,
          startDOM: (rx ? xx.children[rx - 1].dom.nextSibling : null) || xx.dom.firstChild,
          endDOM: Bx < xx.children.length && Bx >= 0 ? xx.children[Bx].dom : null
        }
      }
      return xx.isText() ? {
        from: Kx,
        to: Kx + xx.length,
        startDOM: xx.dom,
        endDOM: xx.dom.nextSibling
      } : null
    }

    function rK(xx, Ex) {
      let Hx, {
          newSel: rx
        } = Ex,
        {
          state: vx
        } = xx,
        Bx = vx.selection.main,
        ox = xx.inputState.lastKeyTime > Date.now() - 100 ? xx.inputState.lastKeyCode : -1;
      if (Ex.bounds) {
        let {
          from: xx,
          to: rx
        } = Ex.bounds, fx = Bx.from, cx = null;
        (8 === ox || tx.android && Ex.text.length < rx - xx) && (fx = Bx.to, cx = "end");
        let Tx, px, hx = vx.doc.sliceString(xx, rx, NH);
        !Bx.empty && Bx.from >= xx && Bx.to <= rx && (Ex.typeOver || hx != Ex.text) && hx.slice(0, Bx.from - xx) == Ex.text.slice(0, Bx.from - xx) && hx.slice(Bx.to - xx) == Ex.text.slice(Tx = Ex.text.length - (hx.length - (Bx.to - xx))) ? Hx = {
          from: Bx.from,
          to: Bx.to,
          insert: Kx.R.of(Ex.text.slice(Bx.from - xx, Tx).split(NH))
        } : (px = BK(hx, Ex.text, fx - xx, cx)) && (tx.chrome && 13 == ox && px.toB == px.from + 2 && Ex.text.slice(px.from, px.toB) == NH + NH && px.toB--, Hx = {
          from: xx + px.from,
          to: xx + px.toA,
          insert: Kx.R.of(Ex.text.slice(px.from, px.toB).split(NH))
        })
      } else rx && (!xx.hasFocus && vx.facet(OE) || oK(rx, Bx)) && (rx = null);
      if (!Hx && !rx) return !1;
      if ((tx.mac || tx.android) && Hx && Hx.from == Hx.to && Hx.from == Bx.head - 1 && /^\. ?$/.test(Hx.insert.toString()) && "off" == xx.contentDOM.getAttribute("autocorrect") ? (rx && 2 == Hx.insert.length && (rx = Kx.o.single(rx.main.anchor - 1, rx.main.head - 1)), Hx = {
          from: Hx.from,
          to: Hx.to,
          insert: Kx.R.of([Hx.insert.toString().replace(".", " ")])
        }) : vx.doc.lineAt(Bx.from).to < Bx.to && xx.docView.lineHasWidget(Bx.to) && xx.inputState.insertingTextAt > Date.now() - 50 ? Hx = {
          from: Bx.from,
          to: Bx.to,
          insert: vx.toText(xx.inputState.insertingText)
        } : tx.chrome && Hx && Hx.from == Hx.to && Hx.from == Bx.head && "\n " == Hx.insert.toString() && xx.lineWrapping && (rx && (rx = Kx.o.single(rx.main.anchor - 1, rx.main.head - 1)), Hx = {
          from: Bx.from,
          to: Bx.to,
          insert: Kx.R.of([" "])
        }), Hx) return vK(xx, Hx, rx, ox);
      if (rx && !oK(rx, Bx)) {
        let Ex = !1,
          Hx = "select";
        return xx.inputState.lastSelectionTime > Date.now() - 50 && ("select" == xx.inputState.lastSelectionOrigin && (Ex = !0), Hx = xx.inputState.lastSelectionOrigin, "select.pointer" == Hx && (rx = LH(vx.facet(KH).map((Ex => Ex(xx))), rx))), xx.dispatch({
          selection: rx,
          scrollIntoView: Ex,
          userEvent: Hx
        }), !0
      }
      return !1
    }

    function vK(xx, Ex, Hx) {
      let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1;
      if (tx.ios && xx.inputState.flushIOSKey(Ex)) return !0;
      let vx = xx.state.selection.main;
      if (tx.android && (Ex.to == vx.to && (Ex.from == vx.from || Ex.from == vx.from - 1 && " " == xx.state.sliceDoc(Ex.from, vx.from)) && 1 == Ex.insert.length && 2 == Ex.insert.lines && rE(xx.contentDOM, "Enter", 13) || (Ex.from == vx.from - 1 && Ex.to == vx.to && 0 == Ex.insert.length || 8 == rx && Ex.insert.length < Ex.to - Ex.from && Ex.to > vx.head) && rE(xx.contentDOM, "Backspace", 8) || Ex.from == vx.from && Ex.to == vx.to + 1 && 0 == Ex.insert.length && rE(xx.contentDOM, "Delete", 46))) return !0;
      let Bx, ox = Ex.insert.toString();
      xx.inputState.composing >= 0 && xx.inputState.composing++;
      let fx = () => Bx || (Bx = function(xx, Ex, Hx) {
        let rx, vx = xx.state,
          Bx = vx.selection.main,
          ox = -1;
        if (Ex.from == Ex.to && Ex.from < Bx.from || Ex.from > Bx.to) {
          let Hx = Ex.from < Bx.from ? -1 : 1,
            Kx = Hx < 0 ? Bx.from : Bx.to,
            rx = mH(vx.facet(KH).map((Ex => Ex(xx))), Kx, Hx);
          Ex.from == rx && (ox = rx)
        }
        if (ox > -1) rx = {
          changes: Ex,
          selection: Kx.o.cursor(Ex.from + Ex.insert.length, -1)
        };
        else if (Ex.from >= Bx.from && Ex.to <= Bx.to && Ex.to - Ex.from >= (Bx.to - Bx.from) / 3 && (!Hx || Hx.main.empty && Hx.main.from == Ex.from + Ex.insert.length) && xx.inputState.composing < 0) {
          let Hx = Bx.from < Ex.from ? vx.sliceDoc(Bx.from, Ex.from) : "",
            Kx = Bx.to > Ex.to ? vx.sliceDoc(Ex.to, Bx.to) : "";
          rx = vx.replaceSelection(xx.state.toText(Hx + Ex.insert.sliceString(0, void 0, xx.state.lineBreak) + Kx))
        } else {
          let ox = vx.changes(Ex),
            fx = Hx && Hx.main.to <= ox.newLength ? Hx.main : void 0;
          if (vx.selection.Ph.length > 1 && (xx.inputState.composing >= 0 || xx.inputState.compositionPendingChange) && Ex.to <= Bx.to + 10 && Ex.to >= Bx.to - 10) {
            let cx, Tx = xx.state.sliceDoc(Ex.from, Ex.to),
              px = Hx && yH(xx, Hx.main.head);
            if (px) {
              let xx = Ex.insert.length - (Ex.to - Ex.from);
              cx = {
                from: px.from,
                to: px.to - xx
              }
            } else cx = xx.state.doc.lineAt(Bx.head);
            let hx = Bx.to - Ex.to;
            rx = vx.changeByRange((Hx => {
              if (Hx.from == Bx.from && Hx.to == Bx.to) return {
                changes: ox,
                range: fx || Hx.map(ox)
              };
              let rx = Hx.to - hx,
                px = rx - Tx.length;
              if (xx.state.sliceDoc(px, rx) != Tx || rx >= cx.from && px <= cx.to) return {
                range: Hx
              };
              let Px = vx.changes({
                  from: px,
                  to: rx,
                  insert: Ex.insert
                }),
                Zx = Hx.to - Bx.to;
              return {
                changes: Px,
                range: fx ? Kx.o.range(Math.max(0, fx.anchor + Zx), Math.max(0, fx.head + Zx)) : Hx.map(Px)
              }
            }))
          } else rx = {
            changes: ox,
            selection: fx && vx.selection.replaceRange(fx)
          }
        }
        let fx = "input.type";
        (xx.composing || xx.inputState.compositionPendingChange && xx.inputState.compositionEndedAt > Date.now() - 50) && (xx.inputState.compositionPendingChange = !1, fx += ".compose", xx.inputState.compositionFirstChange && (fx += ".start", xx.inputState.compositionFirstChange = !1));
        return vx.update(rx, {
          userEvent: fx,
          scrollIntoView: !0
        })
      }(xx, Ex, Hx));
      return xx.state.facet(VE).some((Hx => Hx(xx, Ex.from, Ex.to, ox, fx))) || xx.dispatch(fx()), !0
    }

    function BK(xx, Ex, Hx, Kx) {
      let rx = Math.min(xx.length, Ex.length),
        vx = 0;
      for (; vx < rx && xx.charCodeAt(vx) == Ex.charCodeAt(vx);) vx++;
      if (vx == rx && xx.length == Ex.length) return null;
      let Bx = xx.length,
        ox = Ex.length;
      for (; Bx > 0 && ox > 0 && xx.charCodeAt(Bx - 1) == Ex.charCodeAt(ox - 1);) Bx--, ox--;
      if ("end" == Kx) {
        Hx -= Bx + Math.max(0, vx - Math.min(Bx, ox)) - vx
      }
      if (Bx < vx && xx.length < Ex.length) {
        vx -= Hx <= vx && Hx >= Bx ? vx - Hx : 0, ox = vx + (ox - Bx), Bx = vx
      } else if (ox < vx) {
        vx -= Hx <= vx && Hx >= ox ? vx - Hx : 0, Bx = vx + (Bx - ox), ox = vx
      }
      return {
        from: vx,
        toA: Bx,
        toB: ox
      }
    }

    function oK(xx, Ex) {
      return Ex.head == xx.main.head && Ex.anchor == xx.main.anchor
    }
    class fK {
      setSelectionOrigin(xx) {
        this.lastSelectionOrigin = xx, this.lastSelectionTime = Date.now()
      }
      constructor(xx) {
        this.view = xx, this.lastKeyCode = 0, this.lastKeyTime = 0, this.lastTouchTime = 0, this.lastTouchX = 0, this.lastTouchY = 0, this.lastFocusTime = 0, this.lastScrollTop = 0, this.lastScrollLeft = 0, this.lastWheelEvent = 0, this.pendingIOSKey = void 0, this.tabFocusMode = -1, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastContextMenu = 0, this.scrollHandlers = [], this.handlers = Object.create(null), this.composing = -1, this.compositionFirstChange = null, this.compositionEndedAt = 0, this.compositionPendingKey = !1, this.compositionPendingChange = !1, this.insertingText = "", this.insertingTextAt = 0, this.mouseSelection = null, this.draggedContent = null, this.handleEvent = this.handleEvent.bind(this), this.notifiedFocused = xx.hasFocus, tx.safari && xx.contentDOM.addEventListener("input", (() => null)), tx.gecko && function(xx) {
          qK.has(xx) || (qK.add(xx), xx.addEventListener("copy", (() => {})), xx.addEventListener("cut", (() => {})))
        }(xx.contentDOM.ownerDocument)
      }
      handleEvent(xx) {
        (function(xx, Ex) {
          if (!Ex.bubbles) return !0;
          if (Ex.defaultPrevented) return !1;
          for (let Hx, Kx = Ex.target; Kx != xx.contentDOM; Kx = Kx.parentNode)
            if (!Kx || 11 == Kx.nodeType || (Hx = hH.get(Kx)) && Hx.isWidget() && !Hx.isHidden && Hx.widget.ignoreEvent(Ex)) return !1;
          return !0
        })(this.view, xx) && !this.ignoreDuringComposition(xx) && ("keydown" == xx.type && this.keydown(xx) || (0 != this.view.updateState ? Promise.resolve().then((() => this.runHandlers(xx.type, xx))) : this.runHandlers(xx.type, xx)))
      }
      runHandlers(xx, Ex) {
        let Hx = this.handlers[xx];
        if (Hx) {
          for (let xx of Hx.observers) xx(this.view, Ex);
          for (let xx of Hx.handlers) {
            if (Ex.defaultPrevented) break;
            if (xx(this.view, Ex)) {
              Ex.preventDefault();
              break
            }
          }
        }
      }
      ensureHandlers(xx) {
        let Ex = TK(xx),
          Hx = this.handlers,
          Kx = this.view.contentDOM;
        for (let rx in Ex)
          if ("scroll" != rx) {
            let xx = !Ex[rx].handlers.length,
              vx = Hx[rx];
            vx && xx != !vx.handlers.length && (Kx.removeEventListener(rx, this.handleEvent), vx = null), vx || Kx.addEventListener(rx, this.handleEvent, {
              passive: xx
            })
          } for (let rx in Hx) "scroll" == rx || Ex[rx] || Kx.removeEventListener(rx, this.handleEvent);
        this.handlers = Ex
      }
      keydown(xx) {
        if (this.lastKeyCode = xx.keyCode, this.lastKeyTime = Date.now(), 9 == xx.keyCode && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
        if (this.tabFocusMode > 0 && 27 != xx.keyCode && PK.indexOf(xx.keyCode) < 0 && (this.tabFocusMode = -1), tx.android && tx.chrome && !xx.synthetic && (13 == xx.keyCode || 8 == xx.keyCode)) return this.view.observer.delayAndroidKey(xx.key, xx.keyCode), !0;
        let Ex;
        return !tx.ios || xx.synthetic || xx.altKey || xx.metaKey || xx.shiftKey || !((Ex = pK.find((Ex => Ex.keyCode == xx.keyCode))) && !xx.ctrlKey || hK.indexOf(xx.key) > -1 && xx.ctrlKey) ? (229 != xx.keyCode && this.view.observer.forceFlush(), !1) : (this.pendingIOSKey = Ex || xx, setTimeout((() => this.flushIOSKey()), 250), !0)
      }
      flushIOSKey(xx) {
        let Ex = this.pendingIOSKey;
        return !!Ex && (!("Enter" == Ex.key && xx && xx.from < xx.to && /^\S+$/.test(xx.insert.toString())) && (this.pendingIOSKey = void 0, rE(this.view.contentDOM, Ex.key, Ex.keyCode, Ex instanceof KeyboardEvent ? Ex : void 0)))
      }
      ignoreDuringComposition(xx) {
        return !(!/^key/.test(xx.type) || xx.synthetic) && (this.composing > 0 || !!(tx.safari && !tx.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100) && (this.compositionPendingKey = !1, !0))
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

    function cK(xx, Ex) {
      return (Hx, Kx) => {
        try {
          return Ex.call(xx, Kx, Hx)
        } catch (rx) {
          LE(Hx.state, rx)
        }
      }
    }

    function TK(xx) {
      let Ex = Object.create(null);

      function Hx(xx) {
        return Ex[xx] || (Ex[xx] = {
          observers: [],
          handlers: []
        })
      }
      for (let Kx of xx) {
        let xx = Kx.spec,
          Ex = xx && xx.plugin.domEventHandlers,
          rx = xx && xx.plugin.domEventObservers;
        if (Ex)
          for (let vx in Ex) {
            let xx = Ex[vx];
            xx && Hx(vx).handlers.push(cK(Kx.value, xx))
          }
        if (rx)
          for (let vx in rx) {
            let xx = rx[vx];
            xx && Hx(vx).observers.push(cK(Kx.value, xx))
          }
      }
      for (let Kx in YK) Hx(Kx).handlers.push(YK[Kx]);
      for (let Kx in SK) Hx(Kx).observers.push(SK[Kx]);
      return Ex
    }
    const pK = [{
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
      hK = "dthko",
      PK = [16, 17, 18, 20, 91, 92, 224, 225];

    function ZK(xx) {
      return .7 * Math.max(0, xx) + 8
    }
    class jK {
      constructor(xx, Ex, Hx, rx) {
        this.view = xx, this.startEvent = Ex, this.style = Hx, this.mustSelect = rx, this.scrollSpeed = {
          x: 0,
          y: 0
        }, this.scrolling = -1, this.lastEvent = Ex, this.scrollParents = Cx(xx.contentDOM), this.atoms = xx.state.facet(KH).map((Ex => Ex(xx)));
        let vx = xx.contentDOM.ownerDocument;
        vx.addEventListener("mousemove", this.move = this.move.bind(this)), vx.addEventListener("mouseup", this.up = this.up.bind(this)), this.extend = Ex.shiftKey, this.multiple = xx.state.facet(Kx.p.allowMultipleSelections) && function(xx, Ex) {
          let Hx = xx.state.facet(DE);
          return Hx.length ? Hx[0](Ex) : tx.mac ? Ex.metaKey : Ex.ctrlKey
        }(xx, Ex), this.dragging = !(! function(xx, Ex) {
          let {
            main: Hx
          } = xx.state.selection;
          if (Hx.empty) return !1;
          let Kx = Ux(xx.root);
          if (!Kx || 0 == Kx.rangeCount) return !0;
          let rx = Kx.getRangeAt(0).getClientRects();
          for (let vx = 0; vx < rx.length; vx++) {
            let xx = rx[vx];
            if (xx.left <= Ex.clientX && xx.right >= Ex.clientX && xx.top <= Ex.clientY && xx.bottom >= Ex.clientY) return !0
          }
          return !1
        }(xx, Ex) || 1 != QK(Ex)) && null
      }
      start(xx) {
        !1 === this.dragging && this.select(xx)
      }
      move(xx) {
        if (0 == xx.buttons) return this.destroy();
        if (this.dragging || null == this.dragging && (Ex = this.startEvent, Hx = xx, Math.max(Math.abs(Ex.clientX - Hx.clientX), Math.abs(Ex.clientY - Hx.clientY)) < 10)) return;
        var Ex, Hx;
        this.select(this.lastEvent = xx);
        let Kx = 0,
          rx = 0,
          vx = 0,
          Bx = 0,
          ox = this.view.win.innerWidth,
          fx = this.view.win.innerHeight;
        this.scrollParents.x && ({
          left: vx,
          right: ox
        } = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({
          top: Bx,
          bottom: fx
        } = this.scrollParents.y.getBoundingClientRect());
        let cx = oH(this.view);
        xx.clientX - cx.left <= vx + 6 ? Kx = -ZK(vx - xx.clientX) : xx.clientX + cx.right >= ox - 6 && (Kx = ZK(xx.clientX - ox)), xx.clientY - cx.top <= Bx + 6 ? rx = -ZK(Bx - xx.clientY) : xx.clientY + cx.bottom >= fx - 6 && (rx = ZK(xx.clientY - fx)), this.setScrollSpeed(Kx, rx)
      }
      up(xx) {
        null == this.dragging && this.select(this.lastEvent), this.dragging || xx.preventDefault(), this.destroy()
      }
      destroy() {
        this.setScrollSpeed(0, 0);
        let xx = this.view.contentDOM.ownerDocument;
        xx.removeEventListener("mousemove", this.move), xx.removeEventListener("mouseup", this.up), this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null
      }
      setScrollSpeed(xx, Ex) {
        this.scrollSpeed = {
          x: xx,
          y: Ex
        }, xx || Ex ? this.scrolling < 0 && (this.scrolling = setInterval((() => this.scroll()), 50)) : this.scrolling > -1 && (clearInterval(this.scrolling), this.scrolling = -1)
      }
      scroll() {
        let {
          x: xx,
          y: Ex
        } = this.scrollSpeed;
        xx && this.scrollParents.x && (this.scrollParents.x.scrollLeft += xx, xx = 0), Ex && this.scrollParents.y && (this.scrollParents.y.scrollTop += Ex, Ex = 0), (xx || Ex) && this.view.win.scrollBy(xx, Ex), !1 === this.dragging && this.select(this.lastEvent)
      }
      select(xx) {
        let {
          view: Ex
        } = this, Hx = LH(this.atoms, this.style.get(xx, this.extend, this.multiple));
        !this.mustSelect && Hx.eq(Ex.state.selection, !1 === this.dragging) || this.view.dispatch({
          selection: Hx,
          userEvent: "select.pointer"
        }), this.mustSelect = !1
      }
      update(xx) {
        xx.transactions.some((xx => xx.isUserEvent("input.type"))) ? this.destroy() : this.style.update(xx) && setTimeout((() => this.select(this.lastEvent)), 20)
      }
    }
    const YK = Object.create(null),
      SK = Object.create(null),
      dK = tx.ie && tx.ie_version < 15 || tx.ios && tx.webkit_version < 604;

    function GK(xx, Ex, Hx) {
      for (let Kx of xx.facet(Ex)) Hx = Kx(Hx, xx);
      return Hx
    }

    function uK(xx, Ex) {
      Ex = GK(xx.state, lE, Ex);
      let Hx, {
          state: rx
        } = xx,
        vx = 1,
        Bx = rx.toText(Ex),
        ox = Bx.lines == rx.selection.Ph.length;
      if (null != wK && rx.selection.Ph.every((xx => xx.empty)) && wK == Bx.toString()) {
        let xx = -1;
        Hx = rx.changeByRange((Hx => {
          let fx = rx.doc.lineAt(Hx.from);
          if (fx.from == xx) return {
            range: Hx
          };
          xx = fx.from;
          let cx = rx.toText((ox ? Bx.line(vx++).text : Ex) + rx.lineBreak);
          return {
            changes: {
              from: fx.from,
              insert: cx
            },
            range: Kx.o.cursor(Hx.from + cx.length)
          }
        }))
      } else Hx = ox ? rx.changeByRange((xx => {
        let Ex = Bx.line(vx++);
        return {
          changes: {
            from: xx.from,
            to: xx.to,
            insert: Ex.text
          },
          range: Kx.o.cursor(xx.from + Ex.length)
        }
      })) : rx.replaceSelection(Bx);
      xx.dispatch(Hx, {
        userEvent: "input.paste",
        scrollIntoView: !0
      })
    }

    function aK(xx, Ex, Hx, rx) {
      if (1 == rx) return Kx.o.cursor(Ex, Hx);
      if (2 == rx) return function(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          rx = xx.charCategorizer(Ex),
          vx = xx.doc.lineAt(Ex),
          Bx = Ex - vx.from;
        if (0 == vx.length) return Kx.o.cursor(Ex);
        0 == Bx ? Hx = 1 : Bx == vx.length && (Hx = -1);
        let ox = Bx,
          fx = Bx;
        Hx < 0 ? ox = (0, Kx.ib)(vx.text, Bx, !1) : fx = (0, Kx.ib)(vx.text, Bx);
        let cx = rx(vx.text.slice(ox, fx));
        for (; ox > 0;) {
          let xx = (0, Kx.ib)(vx.text, ox, !1);
          if (rx(vx.text.slice(xx, ox)) != cx) break;
          ox = xx
        }
        for (; fx < vx.length;) {
          let xx = (0, Kx.ib)(vx.text, fx);
          if (rx(vx.text.slice(fx, xx)) != cx) break;
          fx = xx
        }
        return Kx.o.range(ox + vx.from, fx + vx.from)
      }(xx.state, Ex, Hx);
      {
        let rx = xx.docView.lineAt(Ex, Hx),
          vx = xx.state.doc.lineAt(rx ? rx.posAtEnd : Ex),
          Bx = rx ? rx.posAtStart : vx.from,
          ox = rx ? rx.posAtEnd : vx.to;
        return ox < xx.state.doc.length && ox == vx.to && ox++, Kx.o.range(Bx, ox)
      }
    }
    SK.scroll = xx => {
      xx.inputState.lastScrollTop = xx.scrollDOM.scrollTop, xx.inputState.lastScrollLeft = xx.scrollDOM.scrollLeft
    }, SK.wheel = SK.mousewheel = xx => {
      xx.inputState.lastWheelEvent = Date.now()
    }, YK.keydown = (xx, Ex) => (xx.inputState.setSelectionOrigin("select"), 27 == Ex.keyCode && 0 != xx.inputState.tabFocusMode && (xx.inputState.tabFocusMode = Date.now() + 2e3), !1), SK.touchstart = (xx, Ex) => {
      let Hx = xx.inputState,
        Kx = Ex.targetTouches[0];
      Hx.lastTouchTime = Date.now(), Kx && (Hx.lastTouchX = Kx.clientX, Hx.lastTouchY = Kx.clientY), Hx.setSelectionOrigin("select.pointer")
    }, SK.touchmove = xx => {
      xx.inputState.setSelectionOrigin("select.pointer")
    }, YK.mousedown = (xx, Ex) => {
      if (xx.observer.flush(), xx.inputState.lastTouchTime > Date.now() - 2e3) return !1;
      let Hx = null;
      for (let Kx of xx.state.facet(XE))
        if (Hx = Kx(xx, Ex), Hx) break;
      if (Hx || 0 != Ex.button || (Hx = function(xx, Ex) {
          let Hx = xx.posAndSideAtCoords({
              x: Ex.clientX,
              y: Ex.clientY
            }, !1),
            rx = QK(Ex),
            vx = xx.state.selection;
          return {
            update(xx) {
              xx.docChanged && (Hx.pos = xx.changes.mapPos(Hx.pos), vx = vx.map(xx.changes))
            },
            get(Ex, Bx, ox) {
              let fx, cx = xx.posAndSideAtCoords({
                  x: Ex.clientX,
                  y: Ex.clientY
                }, !1),
                Tx = aK(xx, cx.pos, cx.assoc, rx);
              if (Hx.pos != cx.pos && !Bx) {
                let Ex = aK(xx, Hx.pos, Hx.assoc, rx),
                  vx = Math.min(Ex.from, Tx.from),
                  Bx = Math.max(Ex.to, Tx.to);
                Tx = vx < Tx.from ? Kx.o.range(vx, Bx, Tx.assoc) : Kx.o.range(Bx, vx, Tx.assoc)
              }
              return Bx ? vx.replaceRange(vx.main.extend(Tx.from, Tx.to, Tx.assoc)) : ox && 1 == rx && vx.Ph.length > 1 && (fx = function(xx, Ex) {
                for (let Hx = 0; Hx < xx.Ph.length; Hx++) {
                  let {
                    from: rx,
                    to: vx
                  } = xx.Ph[Hx];
                  if (rx <= Ex && vx >= Ex) return Kx.o.create(xx.Ph.slice(0, Hx).concat(xx.Ph.slice(Hx + 1)), xx.mainIndex == Hx ? 0 : xx.mainIndex - (xx.mainIndex > Hx ? 1 : 0))
                }
                return null
              }(vx, cx.pos)) ? fx : ox ? vx.addRange(Tx) : Kx.o.create([Tx])
            }
          }
        }(xx, Ex)), Hx) {
        let Kx = !xx.hasFocus;
        xx.inputState.startMouseSelection(new jK(xx, Ex, Hx, Kx)), Kx && xx.observer.ignore((() => {
          HE(xx.contentDOM);
          let Ex = xx.root.activeElement;
          Ex && !Ex.contains(xx.contentDOM) && Ex.blur()
        }));
        let rx = xx.inputState.mouseSelection;
        if (rx) return rx.start(Ex), !1 === rx.dragging
      } else xx.inputState.setSelectionOrigin("select.pointer");
      return !1
    };
    const RK = tx.ie && tx.ie_version <= 11;
    let tK = null,
      AK = 0,
      bK = 0;

    function QK(xx) {
      if (!RK) return xx.detail;
      let Ex = tK,
        Hx = bK;
      return tK = xx, bK = Date.now(), AK = !Ex || Hx > Date.now() - 400 && Math.abs(Ex.clientX - xx.clientX) < 2 && Math.abs(Ex.clientY - xx.clientY) < 2 ? (AK + 1) % 3 : 1
    }

    function nK(xx, Ex, Hx, Kx) {
      if (!(Hx = GK(xx.state, lE, Hx))) return;
      let rx = xx.posAtCoords({
          x: Ex.clientX,
          y: Ex.clientY
        }, !1),
        {
          draggedContent: vx
        } = xx.inputState,
        Bx = Kx && vx && function(xx, Ex) {
          let Hx = xx.state.facet(FE);
          return Hx.length ? Hx[0](Ex) : tx.mac ? !Ex.altKey : !Ex.ctrlKey
        }(xx, Ex) ? {
          from: vx.from,
          to: vx.to
        } : null,
        ox = {
          from: rx,
          insert: Hx
        },
        fx = xx.state.changes(Bx ? [Bx, ox] : ox);
      xx.focus(), xx.dispatch({
        changes: fx,
        selection: {
          anchor: fx.mapPos(rx, -1),
          head: fx.mapPos(rx, 1)
        },
        userEvent: Bx ? "move.drop" : "input.drop"
      }), xx.inputState.draggedContent = null
    }
    YK.dragstart = (xx, Ex) => {
      let {
        selection: {
          main: Hx
        }
      } = xx.state;
      if (Ex.target.draggable) {
        let rx = xx.docView.tile.nearest(Ex.target);
        if (rx && rx.isWidget()) {
          let xx = rx.posAtStart,
            Ex = xx + rx.length;
          (xx >= Hx.to || Ex <= Hx.from) && (Hx = Kx.o.range(xx, Ex))
        }
      }
      let {
        inputState: rx
      } = xx;
      return rx.mouseSelection && (rx.mouseSelection.dragging = !0), rx.draggedContent = Hx, Ex.dataTransfer && (Ex.dataTransfer.setData("Text", GK(xx.state, yE, xx.state.sliceDoc(Hx.from, Hx.to))), Ex.dataTransfer.effectAllowed = "copyMove"), !1
    }, YK.dragend = xx => (xx.inputState.draggedContent = null, !1), YK.drop = (xx, Ex) => {
      if (!Ex.dataTransfer) return !1;
      if (xx.state.readOnly) return !0;
      let Hx = Ex.dataTransfer.files;
      if (Hx && Hx.length) {
        let Kx = Array(Hx.length),
          rx = 0,
          vx = () => {
            ++rx == Hx.length && nK(xx, Ex, Kx.filter((xx => null != xx)).join(xx.state.lineBreak), !1)
          };
        for (let xx = 0; xx < Hx.length; xx++) {
          let Ex = new FileReader;
          Ex.onerror = vx, Ex.onload = () => {
            /[\x00-\x08\x0e-\x1f]{2}/.test(Ex.result) || (Kx[xx] = Ex.result), vx()
          }, Ex.readAsText(Hx[xx])
        }
        return !0
      } {
        let Hx = Ex.dataTransfer.getData("Text");
        if (Hx) return nK(xx, Ex, Hx, !0), !0
      }
      return !1
    }, YK.paste = (xx, Ex) => {
      if (xx.state.readOnly) return !0;
      xx.observer.flush();
      let Hx = dK ? null : Ex.clipboardData;
      return Hx ? (uK(xx, Hx.getData("text/plain") || Hx.getData("text/uri-list")), !0) : (function(xx) {
        let Ex = xx.dom.parentNode;
        if (!Ex) return;
        let Hx = Ex.appendChild(document.createElement("textarea"));
        Hx.style.cssText = "position: fixed; left: -10000px; top: 10px", Hx.focus(), setTimeout((() => {
          xx.focus(), Hx.remove(), uK(xx, Hx.value)
        }), 50)
      }(xx), !1)
    };
    let wK = null;
    YK.copy = YK.cut = (xx, Ex) => {
      if (!Mx(xx.contentDOM, xx.observer.selectionRange)) return !1;
      let {
        text: Hx,
        Ph: Kx,
        linewise: rx
      } = function(xx) {
        let Ex = [],
          Hx = [],
          Kx = !1;
        for (let rx of xx.selection.Ph) rx.empty || (Ex.push(xx.sliceDoc(rx.from, rx.to)), Hx.push(rx));
        if (!Ex.length) {
          let rx = -1;
          for (let {
              from: Kx
            }
            of xx.selection.Ph) {
            let vx = xx.doc.lineAt(Kx);
            vx.number > rx && (Ex.push(vx.text), Hx.push({
              from: vx.from,
              to: Math.min(xx.doc.length, vx.to + 1)
            })), rx = vx.number
          }
          Kx = !0
        }
        return {
          text: GK(xx, yE, Ex.join(xx.lineBreak)),
          Ph: Hx,
          linewise: Kx
        }
      }(xx.state);
      if (!Hx && !rx) return !1;
      wK = rx ? Hx : null, "cut" != Ex.type || xx.state.readOnly || xx.dispatch({
        changes: Kx,
        scrollIntoView: !0,
        userEvent: "delete.cut"
      });
      let vx = dK ? null : Ex.clipboardData;
      return vx ? (vx.clearData(), vx.setData("text/plain", Hx), !0) : (function(xx, Ex) {
        let Hx = xx.dom.parentNode;
        if (!Hx) return;
        let Kx = Hx.appendChild(document.createElement("textarea"));
        Kx.style.cssText = "position: fixed; left: -10000px; top: 10px", Kx.value = Ex, Kx.focus(), Kx.selectionEnd = Ex.length, Kx.selectionStart = 0, setTimeout((() => {
          Kx.remove(), xx.focus()
        }), 50)
      }(xx, Hx), !1)
    };
    const DK = Kx.d.define();

    function FK(xx, Ex) {
      let Hx = [];
      for (let Kx of xx.facet(IE)) {
        let rx = Kx(xx, Ex);
        rx && Hx.push(rx)
      }
      return Hx.length ? xx.update({
        effects: Hx,
        annotations: DK.of(!0)
      }) : null
    }

    function XK(xx) {
      setTimeout((() => {
        let Ex = xx.hasFocus;
        if (Ex != xx.inputState.notifiedFocused) {
          let Hx = FK(xx.state, Ex);
          Hx ? xx.dispatch(Hx) : xx.update([])
        }
      }), 10)
    }
    SK.focus = xx => {
      xx.inputState.lastFocusTime = Date.now(), xx.scrollDOM.scrollTop || !xx.inputState.lastScrollTop && !xx.inputState.lastScrollLeft || (xx.scrollDOM.scrollTop = xx.inputState.lastScrollTop, xx.scrollDOM.scrollLeft = xx.inputState.lastScrollLeft), XK(xx)
    }, SK.blur = xx => {
      xx.observer.clearSelectionRange(), XK(xx)
    }, SK.compositionstart = SK.compositionupdate = xx => {
      xx.observer.editContext || (null == xx.inputState.compositionFirstChange && (xx.inputState.compositionFirstChange = !0), xx.inputState.composing < 0 && (xx.inputState.composing = 0))
    }, SK.compositionend = xx => {
      xx.observer.editContext || (xx.inputState.composing = -1, xx.inputState.compositionEndedAt = Date.now(), xx.inputState.compositionPendingKey = !0, xx.inputState.compositionPendingChange = xx.observer.pendingRecords().length > 0, xx.inputState.compositionFirstChange = null, tx.chrome && tx.android ? xx.observer.flushSoon() : xx.inputState.compositionPendingChange ? Promise.resolve().then((() => xx.observer.flush())) : setTimeout((() => {
        xx.inputState.composing < 0 && xx.docView.hasComposition && xx.update([])
      }), 50))
    }, SK.contextmenu = xx => {
      xx.inputState.lastContextMenu = Date.now()
    }, YK.beforeinput = (xx, Ex) => {
      var Hx, Kx;
      if ("insertText" != Ex.inputType && "insertCompositionText" != Ex.inputType || (xx.inputState.insertingText = Ex.data, xx.inputState.insertingTextAt = Date.now()), "insertReplacementText" == Ex.inputType && xx.observer.editContext) {
        let Kx = null === (Hx = Ex.dataTransfer) || void 0 === Hx ? void 0 : Hx.getData("text/plain"),
          rx = Ex.getTargetRanges();
        if (Kx && rx.length) {
          let Ex = rx[0],
            Hx = xx.posAtDOM(Ex.startContainer, Ex.startOffset),
            vx = xx.posAtDOM(Ex.endContainer, Ex.endOffset);
          return vK(xx, {
            from: Hx,
            to: vx,
            insert: xx.state.toText(Kx)
          }, null), !0
        }
      }
      let rx;
      if (tx.chrome && tx.android && (rx = pK.find((xx => xx.inputType == Ex.inputType))) && (xx.observer.delayAndroidKey(rx.key, rx.keyCode), "Backspace" == rx.key || "Delete" == rx.key)) {
        let Ex = (null === (Kx = window.visualViewport) || void 0 === Kx ? void 0 : Kx.height) || 0;
        setTimeout((() => {
          var Hx;
          ((null === (Hx = window.visualViewport) || void 0 === Hx ? void 0 : Hx.height) || 0) > Ex + 10 && xx.hasFocus && (xx.contentDOM.blur(), xx.focus())
        }), 100)
      }
      return tx.ios && "deleteContentForward" == Ex.inputType && xx.observer.flushSoon(), tx.safari && "insertText" == Ex.inputType && xx.inputState.composing >= 0 && setTimeout((() => SK.compositionend(xx, Ex)), 20), !1
    };
    const qK = new Set;
    const gK = ["pre-wrap", "normal", "pre-line", "break-spaces"];
    let VK = !1;

    function IK() {
      VK = !1
    }
    class lK {
      constructor(xx) {
        this.lineWrapping = xx, this.doc = Kx.R.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
      }
      heightForGap(xx, Ex) {
        let Hx = this.doc.lineAt(Ex).number - this.doc.lineAt(xx).number + 1;
        return this.lineWrapping && (Hx += Math.max(0, Math.ceil((Ex - xx - Hx * this.lineLength * .5) / this.lineLength))), this.lineHeight * Hx
      }
      heightForLine(xx) {
        if (!this.lineWrapping) return this.lineHeight;
        return (1 + Math.max(0, Math.ceil((xx - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight
      }
      setDoc(xx) {
        return this.doc = xx, this
      }
      mustRefreshForWrapping(xx) {
        return gK.indexOf(xx) > -1 != this.lineWrapping
      }
      mustRefreshForHeights(xx) {
        let Ex = !1;
        for (let Hx = 0; Hx < xx.length; Hx++) {
          let Kx = xx[Hx];
          Kx < 0 ? Hx++ : this.heightSamples[Math.floor(10 * Kx)] || (Ex = !0, this.heightSamples[Math.floor(10 * Kx)] = !0)
        }
        return Ex
      }
      refresh(xx, Ex, Hx, Kx, rx, vx) {
        let Bx = gK.indexOf(xx) > -1,
          ox = Math.abs(Ex - this.lineHeight) > .3 || this.lineWrapping != Bx || Math.abs(Hx - this.charWidth) > .1;
        if (this.lineWrapping = Bx, this.lineHeight = Ex, this.charWidth = Hx, this.textHeight = Kx, this.lineLength = rx, ox) {
          this.heightSamples = {};
          for (let xx = 0; xx < vx.length; xx++) {
            let Ex = vx[xx];
            Ex < 0 ? xx++ : this.heightSamples[Math.floor(10 * Ex)] = !0
          }
        }
        return ox
      }
    }
    class yK {
      constructor(xx, Ex) {
        this.from = xx, this.heights = Ex, this.index = 0
      }
      get more() {
        return this.index < this.heights.length
      }
    }
    class UK {
      constructor(xx, Ex, Hx, Kx, rx) {
        this.from = xx, this.length = Ex, this.top = Hx, this.height = Kx, this._content = rx
      }
      get type() {
        return "number" == typeof this._content ? Fx.Text : Array.isArray(this._content) ? this._content : this._content.type
      }
      get to() {
        return this.from + this.length
      }
      get bottom() {
        return this.top + this.height
      }
      get widget() {
        return this._content instanceof Vx ? this._content.widget : null
      }
      get widgetLineBreaks() {
        return "number" == typeof this._content ? this._content : 0
      }
      join(xx) {
        let Ex = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(xx._content) ? xx._content : [xx]);
        return new UK(this.from, this.length + xx.length, this.top, this.height + xx.height, Ex)
      }
    }
    var kK = function(xx) {
      return xx[xx.ByPos = 0] = "ByPos", xx[xx.ByHeight = 1] = "ByHeight", xx[xx.ByPosNoHeight = 2] = "ByPosNoHeight", xx
    }(kK || (kK = {}));
    const MK = .001;
    class JK {
      constructor(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.length = xx, this.height = Ex, this.flags = Hx
      }
      get outdated() {
        return (2 & this.flags) > 0
      }
      set outdated(xx) {
        this.flags = (xx ? 2 : 0) | -3 & this.flags
      }
      setHeight(xx) {
        this.height != xx && (Math.abs(this.height - xx) > MK && (VK = !0), this.height = xx)
      }
      replace(xx, Ex, Hx) {
        return JK.of(Hx)
      }
      decomposeLeft(xx, Ex) {
        Ex.push(this)
      }
      decomposeRight(xx, Ex) {
        Ex.push(this)
      }
      applyChanges(xx, Ex, Hx, Kx) {
        let rx = this,
          vx = Hx.doc;
        for (let Bx = Kx.length - 1; Bx >= 0; Bx--) {
          let {
            fromA: ox,
            toA: fx,
            fromB: cx,
            toB: Tx
          } = Kx[Bx], px = rx.lineAt(ox, kK.ByPosNoHeight, Hx.setDoc(Ex), 0, 0), hx = px.to >= fx ? px : rx.lineAt(fx, kK.ByPosNoHeight, Hx, 0, 0);
          for (Tx += hx.to - fx, fx = hx.to; Bx > 0 && px.from <= Kx[Bx - 1].toA;) ox = Kx[Bx - 1].fromA, cx = Kx[Bx - 1].fromB, Bx--, ox < px.from && (px = rx.lineAt(ox, kK.ByPosNoHeight, Hx, 0, 0));
          cx += px.from - ox, ox = px.from;
          let Px = NK.build(Hx.setDoc(vx), xx, cx, Tx);
          rx = eK(rx, rx.replace(ox, fx, Px))
        }
        return rx.updateHeight(Hx, 0)
      }
      static empty() {
        return new OK(0, 0, 0)
      }
      static of (xx) {
        if (1 == xx.length) return xx[0];
        let Ex = 0,
          Hx = xx.length,
          Kx = 0,
          rx = 0;
        for (;;)
          if (Ex == Hx)
            if (Kx > 2 * rx) {
              let rx = xx[Ex - 1];
              rx.break ? xx.splice(--Ex, 1, rx.left, null, rx.right) : xx.splice(--Ex, 1, rx.left, rx.right), Hx += 1 + rx.break, Kx -= rx.size
            } else {
              if (!(rx > 2 * Kx)) break;
              {
                let Ex = xx[Hx];
                Ex.break ? xx.splice(Hx, 1, Ex.left, null, Ex.right) : xx.splice(Hx, 1, Ex.left, Ex.right), Hx += 2 + Ex.break, rx -= Ex.size
              }
            }
        else if (Kx < rx) {
          let Hx = xx[Ex++];
          Hx && (Kx += Hx.size)
        } else {
          let Ex = xx[--Hx];
          Ex && (rx += Ex.size)
        }
        let vx = 0;
        return null == xx[Ex - 1] ? (vx = 1, Ex--) : null == xx[Ex] && (vx = 1, Hx++), new iK(JK.of(xx.slice(0, Ex)), vx, JK.of(xx.slice(Hx)))
      }
    }

    function eK(xx, Ex) {
      return xx == Ex ? xx : (xx.constructor != Ex.constructor && (VK = !0), Ex)
    }
    JK.prototype.size = 1;
    const mK = Xx.replace({});
    class LK extends JK {
      constructor(xx, Ex, Hx) {
        super(xx, Ex), this.deco = Hx, this.spaceAbove = 0
      }
      mainBlock(xx, Ex) {
        return new UK(Ex, this.length, xx + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0)
      }
      blockAt(xx, Ex, Hx, Kx) {
        return this.spaceAbove && xx < Hx + this.spaceAbove ? new UK(Kx, 0, Hx, this.spaceAbove, mK) : this.mainBlock(Hx, Kx)
      }
      lineAt(xx, Ex, Hx, Kx, rx) {
        let vx = this.mainBlock(Kx, rx);
        return this.spaceAbove ? this.blockAt(0, Hx, Kx, rx).join(vx) : vx
      }
      forEachLine(xx, Ex, Hx, Kx, rx, vx) {
        xx <= rx + this.length && Ex >= rx && vx(this.lineAt(0, kK.ByPos, Hx, Kx, rx))
      }
      setMeasuredHeight(xx) {
        let Ex = xx.heights[xx.index++];
        Ex < 0 ? (this.spaceAbove = -Ex, Ex = xx.heights[xx.index++]) : this.spaceAbove = 0, this.setHeight(Ex)
      }
      updateHeight(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Hx = arguments.length > 3 ? arguments[3] : void 0;
        return Hx && Hx.from <= Ex && Hx.more && this.setMeasuredHeight(Hx), this.outdated = !1, this
      }
      toString() {
        return `block(${this.length})`
      }
    }
    class OK extends LK {
      constructor(xx, Ex, Hx) {
        super(xx, Ex, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = Hx
      }
      mainBlock(xx, Ex) {
        return new UK(Ex, this.length, xx + this.spaceAbove, this.height - this.spaceAbove, this.breaks)
      }
      replace(xx, Ex, Hx) {
        let Kx = Hx[0];
        return 1 == Hx.length && (Kx instanceof OK || Kx instanceof WK && 4 & Kx.flags) && Math.abs(this.length - Kx.length) < 10 ? (Kx instanceof WK ? Kx = new OK(Kx.length, this.height, this.spaceAbove) : Kx.height = this.height, this.outdated || (Kx.outdated = !1), Kx) : JK.of(Hx)
      }
      updateHeight(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Kx = arguments.length > 3 ? arguments[3] : void 0;
        return Kx && Kx.from <= Ex && Kx.more ? this.setMeasuredHeight(Kx) : (Hx || this.outdated) && (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, xx.heightForLine(this.length - this.collapsed)) + this.breaks * xx.lineHeight)), this.outdated = !1, this
      }
      toString() {
        return `line(${this.length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`
      }
    }
    class WK extends JK {
      constructor(xx) {
        super(xx, 0)
      }
      heightMetrics(xx, Ex) {
        let Hx, Kx = xx.doc.lineAt(Ex).number,
          rx = xx.doc.lineAt(Ex + this.length).number,
          vx = rx - Kx + 1,
          Bx = 0;
        if (xx.lineWrapping) {
          let Ex = Math.min(this.height, xx.lineHeight * vx);
          Hx = Ex / vx, this.length > vx + 1 && (Bx = (this.height - Ex) / (this.length - vx - 1))
        } else Hx = this.height / vx;
        return {
          firstLine: Kx,
          lastLine: rx,
          perLine: Hx,
          perChar: Bx
        }
      }
      blockAt(xx, Ex, Hx, Kx) {
        let {
          firstLine: rx,
          lastLine: vx,
          perLine: Bx,
          perChar: ox
        } = this.heightMetrics(Ex, Kx);
        if (Ex.lineWrapping) {
          let rx = Kx + (xx < Ex.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (xx - Hx) / this.height)) * this.length)),
            vx = Ex.doc.lineAt(rx),
            fx = Bx + vx.length * ox,
            cx = Math.max(Hx, xx - fx / 2);
          return new UK(vx.from, vx.length, cx, fx, 0)
        } {
          let Kx = Math.max(0, Math.min(vx - rx, Math.floor((xx - Hx) / Bx))),
            {
              from: ox,
              length: fx
            } = Ex.doc.line(rx + Kx);
          return new UK(ox, fx, Hx + Bx * Kx, Bx, 0)
        }
      }
      lineAt(xx, Ex, Hx, Kx, rx) {
        if (Ex == kK.ByHeight) return this.blockAt(xx, Hx, Kx, rx);
        if (Ex == kK.ByPosNoHeight) {
          let {
            from: Ex,
            to: Kx
          } = Hx.doc.lineAt(xx);
          return new UK(Ex, Kx - Ex, 0, 0, 0)
        }
        let {
          firstLine: vx,
          perLine: Bx,
          perChar: ox
        } = this.heightMetrics(Hx, rx), fx = Hx.doc.lineAt(xx), cx = Bx + fx.length * ox, Tx = fx.number - vx, px = Kx + Bx * Tx + ox * (fx.from - rx - Tx);
        return new UK(fx.from, fx.length, Math.max(Kx, Math.min(px, Kx + this.height - cx)), cx, 0)
      }
      forEachLine(xx, Ex, Hx, Kx, rx, vx) {
        xx = Math.max(xx, rx), Ex = Math.min(Ex, rx + this.length);
        let {
          firstLine: Bx,
          perLine: ox,
          perChar: fx
        } = this.heightMetrics(Hx, rx);
        for (let cx = xx, Tx = Kx; cx <= Ex;) {
          let Ex = Hx.doc.lineAt(cx);
          if (cx == xx) {
            let Hx = Ex.number - Bx;
            Tx += ox * Hx + fx * (xx - rx - Hx)
          }
          let Kx = ox + fx * Ex.length;
          vx(new UK(Ex.from, Ex.length, Tx, Kx, 0)), Tx += Kx, cx = Ex.to + 1
        }
      }
      replace(xx, Ex, Hx) {
        let Kx = this.length - Ex;
        if (Kx > 0) {
          let xx = Hx[Hx.length - 1];
          xx instanceof WK ? Hx[Hx.length - 1] = new WK(xx.length + Kx) : Hx.push(null, new WK(Kx - 1))
        }
        if (xx > 0) {
          let Ex = Hx[0];
          Ex instanceof WK ? Hx[0] = new WK(xx + Ex.length) : Hx.unshift(new WK(xx - 1), null)
        }
        return JK.of(Hx)
      }
      decomposeLeft(xx, Ex) {
        Ex.push(new WK(xx - 1), null)
      }
      decomposeRight(xx, Ex) {
        Ex.push(null, new WK(this.length - xx - 1))
      }
      updateHeight(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Kx = arguments.length > 3 ? arguments[3] : void 0,
          rx = Ex + this.length;
        if (Kx && Kx.from <= Ex + this.length && Kx.more) {
          let Hx = [],
            vx = Math.max(Ex, Kx.from),
            Bx = -1;
          for (Kx.from > Ex && Hx.push(new WK(Kx.from - Ex - 1).updateHeight(xx, Ex)); vx <= rx && Kx.more;) {
            let Ex = xx.doc.lineAt(vx).length;
            Hx.length && Hx.push(null);
            let rx = Kx.heights[Kx.index++],
              ox = 0;
            rx < 0 && (ox = -rx, rx = Kx.heights[Kx.index++]), -1 == Bx ? Bx = rx : Math.abs(rx - Bx) >= MK && (Bx = -2);
            let fx = new OK(Ex, rx, ox);
            fx.outdated = !1, Hx.push(fx), vx += Ex + 1
          }
          vx <= rx && Hx.push(null, new WK(rx - vx).updateHeight(xx, vx));
          let ox = JK.of(Hx);
          return (Bx < 0 || Math.abs(ox.height - this.height) >= MK || Math.abs(Bx - this.heightMetrics(xx, Ex).perLine) >= MK) && (VK = !0), eK(this, ox)
        }
        return (Hx || this.outdated) && (this.setHeight(xx.heightForGap(Ex, Ex + this.length)), this.outdated = !1), this
      }
      toString() {
        return `gap(${this.length})`
      }
    }
    class iK extends JK {
      constructor(xx, Ex, Hx) {
        super(xx.length + Ex + Hx.length, xx.height + Hx.height, Ex | (xx.outdated || Hx.outdated ? 2 : 0)), this.left = xx, this.right = Hx, this.size = xx.size + Hx.size
      }
      get break() {
        return 1 & this.flags
      }
      blockAt(xx, Ex, Hx, Kx) {
        let rx = Hx + this.left.height;
        return xx < rx ? this.left.blockAt(xx, Ex, Hx, Kx) : this.right.blockAt(xx, Ex, rx, Kx + this.left.length + this.break)
      }
      lineAt(xx, Ex, Hx, Kx, rx) {
        let vx = Kx + this.left.height,
          Bx = rx + this.left.length + this.break,
          ox = Ex == kK.ByHeight ? xx < vx : xx < Bx,
          fx = ox ? this.left.lineAt(xx, Ex, Hx, Kx, rx) : this.right.lineAt(xx, Ex, Hx, vx, Bx);
        if (this.break || (ox ? fx.to < Bx : fx.from > Bx)) return fx;
        let cx = Ex == kK.ByPosNoHeight ? kK.ByPosNoHeight : kK.ByPos;
        return ox ? fx.join(this.right.lineAt(Bx, cx, Hx, vx, Bx)) : this.left.lineAt(Bx, cx, Hx, Kx, rx).join(fx)
      }
      forEachLine(xx, Ex, Hx, Kx, rx, vx) {
        let Bx = Kx + this.left.height,
          ox = rx + this.left.length + this.break;
        if (this.break) xx < ox && this.left.forEachLine(xx, Ex, Hx, Kx, rx, vx), Ex >= ox && this.right.forEachLine(xx, Ex, Hx, Bx, ox, vx);
        else {
          let fx = this.lineAt(ox, kK.ByPos, Hx, Kx, rx);
          xx < fx.from && this.left.forEachLine(xx, fx.from - 1, Hx, Kx, rx, vx), fx.to >= xx && fx.from <= Ex && vx(fx), Ex > fx.to && this.right.forEachLine(fx.to + 1, Ex, Hx, Bx, ox, vx)
        }
      }
      replace(xx, Ex, Hx) {
        let Kx = this.left.length + this.break;
        if (Ex < Kx) return this.balanced(this.left.replace(xx, Ex, Hx), this.right);
        if (xx > this.left.length) return this.balanced(this.left, this.right.replace(xx - Kx, Ex - Kx, Hx));
        let rx = [];
        xx > 0 && this.decomposeLeft(xx, rx);
        let vx = rx.length;
        for (let Bx of Hx) rx.push(Bx);
        if (xx > 0 && zK(rx, vx - 1), Ex < this.length) {
          let xx = rx.length;
          this.decomposeRight(Ex, rx), zK(rx, xx)
        }
        return JK.of(rx)
      }
      decomposeLeft(xx, Ex) {
        let Hx = this.left.length;
        if (xx <= Hx) return this.left.decomposeLeft(xx, Ex);
        Ex.push(this.left), this.break && (Hx++, xx >= Hx && Ex.push(null)), xx > Hx && this.right.decomposeLeft(xx - Hx, Ex)
      }
      decomposeRight(xx, Ex) {
        let Hx = this.left.length,
          Kx = Hx + this.break;
        if (xx >= Kx) return this.right.decomposeRight(xx - Kx, Ex);
        xx < Hx && this.left.decomposeRight(xx, Ex), this.break && xx < Kx && Ex.push(null), Ex.push(this.right)
      }
      balanced(xx, Ex) {
        return xx.size > 2 * Ex.size || Ex.size > 2 * xx.size ? JK.of(this.break ? [xx, null, Ex] : [xx, Ex]) : (this.left = eK(this.left, xx), this.right = eK(this.right, Ex), this.setHeight(xx.height + Ex.height), this.outdated = xx.outdated || Ex.outdated, this.size = xx.size + Ex.size, this.length = xx.length + this.break+Ex.length, this)
      }
      updateHeight(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Kx = arguments.length > 3 ? arguments[3] : void 0,
          {
            left: rx,
            right: vx
          } = this,
          Bx = Ex + rx.length + this.break,
          ox = null;
        return Kx && Kx.from <= Ex + rx.length && Kx.more ? ox = rx = rx.updateHeight(xx, Ex, Hx, Kx) : rx.updateHeight(xx, Ex, Hx), Kx && Kx.from <= Bx + vx.length && Kx.more ? ox = vx = vx.updateHeight(xx, Bx, Hx, Kx) : vx.updateHeight(xx, Bx, Hx), ox ? this.balanced(rx, vx) : (this.height = this.left.height + this.right.height, this.outdated = !1, this)
      }
      toString() {
        return this.left + (this.break ? " " : "-") + this.right
      }
    }

    function zK(xx, Ex) {
      let Hx, Kx;
      null == xx[Ex] && (Hx = xx[Ex - 1]) instanceof WK && (Kx = xx[Ex + 1]) instanceof WK && xx.splice(Ex - 1, 3, new WK(Hx.length + 1 + Kx.length))
    }
    class NK {
      constructor(xx, Ex) {
        this.pos = xx, this.oracle = Ex, this.nodes = [], this.lineStart = -1, this.lineEnd = -1, this.covering = null, this.writtenTo = xx
      }
      get isCovered() {
        return this.covering && this.nodes[this.nodes.length - 1] == this.covering
      }
      span(xx, Ex) {
        if (this.lineStart > -1) {
          let xx = Math.min(Ex, this.lineEnd),
            Hx = this.nodes[this.nodes.length - 1];
          Hx instanceof OK ? Hx.length += xx - this.pos : (xx > this.pos || !this.isCovered) && this.nodes.push(new OK(xx - this.pos, -1, 0)), this.writtenTo = xx, Ex > xx && (this.nodes.push(null), this.writtenTo++, this.lineStart = -1)
        }
        this.pos = Ex
      }
      point(xx, Ex, Hx) {
        if (xx < Ex || Hx.heightRelevant) {
          let Kx = Hx.widget ? Hx.widget.estimatedHeight : 0,
            rx = Hx.widget ? Hx.widget.lineBreaks : 0;
          Kx < 0 && (Kx = this.oracle.lineHeight);
          let vx = Ex - xx;
          Hx.block ? this.Trx(new LK(vx, Kx, Hx)) : (vx || rx || Kx >= 5) && this.addLineDeco(Kx, rx, vx)
        } else Ex > xx && this.span(xx, Ex);
        this.lineEnd > -1 && this.lineEnd < this.pos && (this.lineEnd = this.oracle.doc.lineAt(this.pos).to)
      }
      enterLine() {
        if (this.lineStart > -1) return;
        let {
          from: xx,
          to: Ex
        } = this.oracle.doc.lineAt(this.pos);
        this.lineStart = xx, this.lineEnd = Ex, this.writtenTo < xx && ((this.writtenTo < xx - 1 || null == this.nodes[this.nodes.length - 1]) && this.nodes.push(this.blankContent(this.writtenTo, xx - 1)), this.nodes.push(null)), this.pos > xx && this.nodes.push(new OK(this.pos - xx, -1, 0)), this.writtenTo = this.pos
      }
      blankContent(xx, Ex) {
        let Hx = new WK(Ex - xx);
        return this.oracle.doc.lineAt(xx).to == Ex && (Hx.flags |= 4), Hx
      }
      ensureLine() {
        this.enterLine();
        let xx = this.nodes.length ? this.nodes[this.nodes.length - 1] : null;
        if (xx instanceof OK) return xx;
        let Ex = new OK(0, -1, 0);
        return this.nodes.push(Ex), Ex
      }
      Trx(xx) {
        this.enterLine();
        let Ex = xx.deco;
        Ex && Ex.startSide > 0 && !this.isCovered && this.ensureLine(), this.nodes.push(xx), this.writtenTo = this.pos = this.pos + xx.length, Ex && Ex.endSide > 0 && (this.covering = xx)
      }
      addLineDeco(xx, Ex, Hx) {
        let Kx = this.ensureLine();
        Kx.length += Hx, Kx.collapsed += Hx, Kx.widgetHeight = Math.max(Kx.widgetHeight, xx), Kx.breaks += Ex, this.writtenTo = this.pos = this.pos + Hx
      }
      finish(xx) {
        let Ex = 0 == this.nodes.length ? null : this.nodes[this.nodes.length - 1];
        !(this.lineStart > -1) || Ex instanceof OK || this.isCovered ? (this.writtenTo < this.pos || null == Ex) && this.nodes.push(this.blankContent(this.writtenTo, this.pos)) : this.nodes.push(new OK(0, -1, 0));
        let Hx = xx;
        for (let Kx of this.nodes) Kx instanceof OK && Kx.updateHeight(this.oracle, Hx), Hx += Kx ? Kx.length : 1;
        return this.nodes
      }
      static build(xx, Ex, Hx, rx) {
        let vx = new NK(Hx, xx);
        return Kx.D.spans(Ex, Hx, rx, vx, 0), vx.finish(Hx)
      }
    }
    class CK {
      constructor() {
        this.changes = []
      }
      compareRange() {}
      comparePoint(xx, Ex, Hx, Kx) {
        (xx < Ex || Hx && Hx.heightRelevant || Kx && Kx.heightRelevant) && lx(xx, Ex, this.changes, 5)
      }
    }

    function sK(xx, Ex) {
      let Hx = xx.getBoundingClientRect(),
        Kx = xx.ownerDocument,
        rx = Kx.defaultView || window,
        vx = Math.max(0, Hx.left),
        Bx = Math.min(rx.innerWidth, Hx.right),
        ox = Math.max(0, Hx.top),
        fx = Math.min(rx.innerHeight, Hx.bottom);
      for (let cx = xx.parentNode; cx && cx != Kx.body;)
        if (1 == cx.nodeType) {
          let Ex = cx,
            Hx = window.getComputedStyle(Ex);
          if ((Ex.scrollHeight > Ex.clientHeight || Ex.scrollWidth > Ex.clientWidth) && "visible" != Hx.overflow) {
            let Hx = Ex.getBoundingClientRect();
            vx = Math.max(vx, Hx.left), Bx = Math.min(Bx, Hx.right), ox = Math.max(ox, Hx.top), fx = Math.min(cx == xx.parentNode ? rx.innerHeight : fx, Hx.bottom)
          }
          cx = "absolute" == Hx.position || "fixed" == Hx.position ? Ex.offsetParent : Ex.parentNode
        } else {
          if (11 != cx.nodeType) break;
          cx = cx.host
        } return {
        left: vx - Hx.left,
        right: Math.max(vx, Bx) - Hx.left,
        top: ox - (Hx.top + Ex),
        bottom: Math.max(ox, fx) - (Hx.top + Ex)
      }
    }

    function xr(xx, Ex) {
      let Hx = xx.getBoundingClientRect();
      return {
        left: 0,
        right: Hx.right - Hx.left,
        top: Ex,
        bottom: Hx.bottom - (Hx.top + Ex)
      }
    }
    class Er {
      constructor(xx, Ex, Hx, Kx) {
        this.from = xx, this.to = Ex, this.size = Hx, this.displaySize = Kx
      }
      static same(xx, Ex) {
        if (xx.length != Ex.length) return !1;
        for (let Hx = 0; Hx < xx.length; Hx++) {
          let Kx = xx[Hx],
            rx = Ex[Hx];
          if (Kx.from != rx.from || Kx.to != rx.to || Kx.size != rx.size) return !1
        }
        return !0
      }
      draw(xx, Ex) {
        return Xx.replace({
          widget: new Hr(this.displaySize * (Ex ? xx.scaleY : xx.scaleX), Ex)
        }).range(this.from, this.to)
      }
    }
    class Hr extends Dx {
      constructor(xx, Ex) {
        super(), this.size = xx, this.vertical = Ex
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
    class Kr {
      constructor(xx, Ex) {
        this.view = xx, this.state = Ex, this.pixelViewport = {
          left: 0,
          right: window.innerWidth,
          top: 0,
          bottom: 0
        }, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos = 0, this.scrollAnchorHeight = -1, this.scaler = or, this.scrollTarget = null, this.printing = !1, this.mustMeasureContent = !0, this.defaultTextDirection = cE.LTR, this.crx = [], this.mustEnforceCursorAssoc = !1;
        let Hx = Ex.facet(sE).some((xx => "function" != typeof xx && "cm-lineWrapping" == xx.class));
        this.heightOracle = new lK(Hx), this.stateDeco = fr(Ex), this.heightMap = JK.empty().applyChanges(this.stateDeco, Kx.R.empty, this.heightOracle.setDoc(Ex.doc), [new cH(0, 0, 0, Ex.doc.length)]);
        for (let Kx = 0; Kx < 2 && (this.viewport = this.getViewport(0, null), this.updateForViewport()); Kx++);
        this.updateViewportLines(), this.lineGaps = this.ensureLineGaps([]), this.lineGapDeco = Xx.set(this.lineGaps.map((xx => xx.draw(this, !1)))), this.scrollParent = xx.scrollDOM, this.computeVisibleRanges()
      }
      updateForViewport() {
        let xx = [this.viewport],
          {
            main: Ex
          } = this.state.selection;
        for (let Hx = 0; Hx <= 1; Hx++) {
          let Kx = Hx ? Ex.head : Ex.anchor;
          if (!xx.some((xx => {
              let {
                from: Ex,
                to: Hx
              } = xx;
              return Kx >= Ex && Kx <= Hx
            }))) {
            let {
              from: Ex,
              to: Hx
            } = this.lineBlockAt(Kx);
            xx.push(new rr(Ex, Hx))
          }
        }
        return this.viewports = xx.sort(((xx, Ex) => xx.from - Ex.from)), this.updateScaler()
      }
      updateScaler() {
        let xx = this.scaler;
        return this.scaler = this.heightMap.height <= 7e6 ? or : new cr(this.heightOracle, this.heightMap, this.viewports), xx.eq(this.scaler) ? 0 : 2
      }
      updateViewportLines() {
        this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (xx => {
          this.viewportLines.push(Tr(xx, this.scaler))
        }))
      }
      update(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.state = xx.state;
        let Hx = this.stateDeco;
        this.stateDeco = fr(this.state);
        let rx = xx.changedRanges,
          vx = cH.extendWithRanges(rx, function(xx, Ex, Hx) {
            let rx = new CK;
            return Kx.D.compare(xx, Ex, Hx, rx, 0), rx.changes
          }(Hx, this.stateDeco, xx ? xx.changes : Kx.ChangeSet.empty(this.state.doc.length))),
          Bx = this.heightMap.height,
          ox = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset);
        IK(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, xx.startState.doc, this.heightOracle.setDoc(this.state.doc), vx), (this.heightMap.height != Bx || VK) && (xx.flags |= 2), ox ? (this.scrollAnchorPos = xx.changes.mapPos(ox.from, -1), this.scrollAnchorHeight = ox.top) : (this.scrollAnchorPos = -1, this.scrollAnchorHeight = Bx);
        let fx = vx.length ? this.mapViewport(this.viewport, xx.changes) : this.viewport;
        (Ex && (Ex.range.head < fx.from || Ex.range.head > fx.to) || !this.viewportIsAppropriate(fx)) && (fx = this.getViewport(0, Ex));
        let cx = fx.from != this.viewport.from || fx.to != this.viewport.to;
        this.viewport = fx, xx.flags |= this.updateForViewport(), (cx || !xx.changes.empty || 2 & xx.flags) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, xx.changes))), xx.flags |= this.computeVisibleRanges(xx.changes), Ex && (this.scrollTarget = Ex), !this.mustEnforceCursorAssoc && (xx.selectionSet || xx.focusChanged) && xx.view.lineWrapping && xx.state.selection.main.empty && xx.state.selection.main.assoc && !xx.state.facet(kE) && (this.mustEnforceCursorAssoc = !0)
      }
      measure() {
        let {
          view: xx
        } = this, Ex = xx.contentDOM, Hx = window.getComputedStyle(Ex), rx = this.heightOracle, vx = Hx.whiteSpace;
        this.defaultTextDirection = "rtl" == Hx.direction ? cE.RTL : cE.LTR;
        let Bx = this.heightOracle.mustRefreshForWrapping(vx) || "refresh" === this.mustMeasureContent,
          ox = Ex.getBoundingClientRect(),
          fx = Bx || this.mustMeasureContent || this.contentDOMHeight != ox.height;
        this.contentDOMHeight = ox.height, this.mustMeasureContent = !1;
        let cx = 0,
          Tx = 0;
        if (ox.width && ox.height) {
          let {
            scaleX: xx,
            scaleY: Hx
          } = Nx(Ex, ox);
          (xx > .005 && Math.abs(this.scaleX - xx) > .005 || Hx > .005 && Math.abs(this.scaleY - Hx) > .005) && (this.scaleX = xx, this.scaleY = Hx, cx |= 16, Bx = fx = !0)
        }
        let px = (parseInt(Hx.paddingTop) || 0) * this.scaleY,
          hx = (parseInt(Hx.paddingBottom) || 0) * this.scaleY;
        this.paddingTop == px && this.paddingBottom == hx || (this.paddingTop = px, this.paddingBottom = hx, cx |= 18), this.editorWidth != xx.scrollDOM.clientWidth && (rx.lineWrapping && (fx = !0), this.editorWidth = xx.scrollDOM.clientWidth, cx |= 16);
        let Px = Cx(this.view.contentDOM, !1).y;
        Px != this.scrollParent && (this.scrollParent = Px, this.scrollAnchorHeight = -1, this.scrollOffset = 0);
        let Zx = this.getScrollOffset();
        this.scrollOffset != Zx && (this.scrollAnchorHeight = -1, this.scrollOffset = Zx), this.scrolledToBottom = vE(this.scrollParent || xx.win);
        let jx = (this.printing ? xr : sK)(Ex, this.paddingTop),
          Yx = jx.top - this.pixelViewport.top,
          Sx = jx.bottom - this.pixelViewport.bottom;
        this.pixelViewport = jx;
        let dx = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left;
        if (dx != this.inView && (this.inView = dx, dx && (fx = !0)), !this.inView && !this.scrollTarget && ! function(xx) {
            let Ex = xx.getBoundingClientRect(),
              Hx = xx.ownerDocument.defaultView || window;
            return Ex.left < Hx.innerWidth && Ex.right > 0 && Ex.top < Hx.innerHeight && Ex.bottom > 0
          }(xx.dom)) return 0;
        let Gx = ox.width;
        if (this.contentDOMWidth == Gx && this.editorHeight == xx.scrollDOM.clientHeight || (this.contentDOMWidth = ox.width, this.editorHeight = xx.scrollDOM.clientHeight, cx |= 16), fx) {
          let Ex = xx.docView.measureVisibleLineHeights(this.viewport);
          if (rx.mustRefreshForHeights(Ex) && (Bx = !0), Bx || rx.lineWrapping && Math.abs(Gx - this.contentDOMWidth) > rx.charWidth) {
            let {
              lineHeight: Hx,
              charWidth: Kx,
              textHeight: ox
            } = xx.docView.measureTextSize();
            Bx = Hx > 0 && rx.refresh(vx, Hx, Kx, ox, Math.max(5, Gx / Kx), Ex), Bx && (xx.docView.minWidth = 0, cx |= 16)
          }
          Yx > 0 && Sx > 0 ? Tx = Math.max(Yx, Sx) : Yx < 0 && Sx < 0 && (Tx = Math.min(Yx, Sx)), IK();
          for (let Hx of this.viewports) {
            let vx = Hx.from == this.viewport.from ? Ex : xx.docView.measureVisibleLineHeights(Hx);
            this.heightMap = (Bx ? JK.empty().applyChanges(this.stateDeco, Kx.R.empty, this.heightOracle, [new cH(0, 0, 0, xx.state.doc.length)]) : this.heightMap).updateHeight(rx, 0, Bx, new yK(Hx.from, vx))
          }
          VK && (cx |= 2)
        }
        let ux = !this.viewportIsAppropriate(this.viewport, Tx) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
        return ux && (2 & cx && (cx |= this.updateScaler()), this.viewport = this.getViewport(Tx, this.scrollTarget), cx |= this.updateForViewport()), (2 & cx || ux) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(Bx ? [] : this.lineGaps, xx)), cx |= this.computeVisibleRanges(), this.mustEnforceCursorAssoc && (this.mustEnforceCursorAssoc = !1, xx.docView.enforceCursorAssoc()), cx
      }
      get visibleTop() {
        return this.scaler.fromDOM(this.pixelViewport.top)
      }
      get visibleBottom() {
        return this.scaler.fromDOM(this.pixelViewport.bottom)
      }
      getViewport(xx, Ex) {
        let Hx = .5 - Math.max(-.5, Math.min(.5, xx / 1e3 / 2)),
          Kx = this.heightMap,
          rx = this.heightOracle,
          {
            visibleTop: vx,
            visibleBottom: Bx
          } = this,
          ox = new rr(Kx.lineAt(vx - 1e3 * Hx, kK.ByHeight, rx, 0, 0).from, Kx.lineAt(Bx + 1e3 * (1 - Hx), kK.ByHeight, rx, 0, 0).to);
        if (Ex) {
          let {
            head: xx
          } = Ex.range;
          if (xx < ox.from || xx > ox.to) {
            let Hx, vx = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top),
              Bx = Kx.lineAt(xx, kK.ByPos, rx, 0, 0);
            Hx = "center" == Ex.y ? (Bx.top + Bx.bottom) / 2 - vx / 2 : "start" == Ex.y || "nearest" == Ex.y && xx < ox.from ? Bx.top : Bx.bottom - vx, ox = new rr(Kx.lineAt(Hx - 500, kK.ByHeight, rx, 0, 0).from, Kx.lineAt(Hx + vx + 500, kK.ByHeight, rx, 0, 0).to)
          }
        }
        return ox
      }
      mapViewport(xx, Ex) {
        let Hx = Ex.mapPos(xx.from, -1),
          Kx = Ex.mapPos(xx.to, 1);
        return new rr(this.heightMap.lineAt(Hx, kK.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(Kx, kK.ByPos, this.heightOracle, 0, 0).to)
      }
      viewportIsAppropriate(xx) {
        let {
          from: Ex,
          to: Hx
        } = xx, Kx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!this.inView) return !0;
        let {
          top: rx
        } = this.heightMap.lineAt(Ex, kK.ByPos, this.heightOracle, 0, 0), {
          bottom: vx
        } = this.heightMap.lineAt(Hx, kK.ByPos, this.heightOracle, 0, 0), {
          visibleTop: Bx,
          visibleBottom: ox
        } = this;
        return (0 == Ex || rx <= Bx - Math.max(10, Math.min(-Kx, 250))) && (Hx == this.state.doc.length || vx >= ox + Math.max(10, Math.min(Kx, 250))) && rx > Bx - 2e3 && vx < ox + 2e3
      }
      mapLineGaps(xx, Ex) {
        if (!xx.length || Ex.empty) return xx;
        let Hx = [];
        for (let Kx of xx) Ex.touchesRange(Kx.from, Kx.to) || Hx.push(new Er(Ex.mapPos(Kx.from), Ex.mapPos(Kx.to), Kx.size, Kx.displaySize));
        return Hx
      }
      ensureLineGaps(xx, Ex) {
        let Hx = this.heightOracle.lineWrapping,
          rx = Hx ? 1e4 : 2e3,
          vx = rx >> 1,
          Bx = rx << 1;
        if (this.defaultTextDirection != cE.LTR && !Hx) return [];
        let ox = [],
          fx = (rx, Bx, cx, Tx) => {
            if (Bx - rx < vx) return;
            let px = this.state.selection.main,
              hx = [px.from];
            px.empty || hx.push(px.to);
            for (let xx of hx)
              if (xx > rx && xx < Bx) return fx(rx, xx - 10, cx, Tx), void fx(xx + 10, Bx, cx, Tx);
            let Px = function(xx, Ex) {
              for (let Hx of xx)
                if (Ex(Hx)) return Hx;
              return
            }(xx, (xx => xx.from >= cx.from && xx.to <= cx.to && Math.abs(xx.from - rx) < vx && Math.abs(xx.to - Bx) < vx && !hx.some((Ex => xx.from < Ex && xx.to > Ex))));
            if (!Px) {
              if (Bx < cx.to && Ex && Hx && Ex.crx.some((xx => xx.from <= Bx && xx.to >= Bx))) {
                let xx = Ex.moveToLineBoundary(Kx.o.cursor(Bx), !1, !0).head;
                xx > rx && (Bx = xx)
              }
              let xx = this.gapSize(cx, rx, Bx, Tx);
              Px = new Er(rx, Bx, xx, Hx || xx < 2e6 ? xx : 2e6)
            }
            ox.push(Px)
          },
          cx = Ex => {
            if (Ex.length < Bx || Ex.type != Fx.Text) return;
            let vx = function(xx, Ex, Hx) {
              let rx = [],
                vx = xx,
                Bx = 0;
              Kx.D.spans(Hx, xx, Ex, {
                span() {},
                point(xx, Ex) {
                  xx > vx && (rx.push({
                    from: vx,
                    to: xx
                  }), Bx += xx - vx), vx = Ex
                }
              }, 20), vx < Ex && (rx.push({
                from: vx,
                to: Ex
              }), Bx += Ex - vx);
              return {
                total: Bx,
                Ph: rx
              }
            }(Ex.from, Ex.to, this.stateDeco);
            if (vx.total < Bx) return;
            let ox, cx, Tx = this.scrollTarget ? this.scrollTarget.range.head : null;
            if (Hx) {
              let xx, Hx, Kx = rx / this.heightOracle.lineLength * this.heightOracle.lineHeight;
              if (null != Tx) {
                let rx = Br(vx, Tx),
                  Bx = ((this.visibleBottom - this.visibleTop) / 2 + Kx) / Ex.height;
                xx = rx - Bx, Hx = rx + Bx
              } else xx = (this.visibleTop - Ex.top - Kx) / Ex.height, Hx = (this.visibleBottom - Ex.top + Kx) / Ex.height;
              ox = vr(vx, xx), cx = vr(vx, Hx)
            } else {
              let Hx = vx.total * this.heightOracle.charWidth,
                Kx = rx * this.heightOracle.charWidth,
                Bx = 0;
              if (Hx > 2e6)
                for (let rx of xx) rx.from >= Ex.from && rx.from < Ex.to && rx.size != rx.displaySize && rx.from * this.heightOracle.charWidth + Bx < this.pixelViewport.left && (Bx = rx.size - rx.displaySize);
              let fx, px, hx = this.pixelViewport.left + Bx,
                Px = this.pixelViewport.right + Bx;
              if (null != Tx) {
                let xx = Br(vx, Tx),
                  Ex = ((Px - hx) / 2 + Kx) / Hx;
                fx = xx - Ex, px = xx + Ex
              } else fx = (hx - Kx) / Hx, px = (Px + Kx) / Hx;
              ox = vr(vx, fx), cx = vr(vx, px)
            }
            ox > Ex.from && fx(Ex.from, ox, Ex, vx), cx < Ex.to && fx(cx, Ex.to, Ex, vx)
          };
        for (let Kx of this.viewportLines) Array.isArray(Kx.type) ? Kx.type.forEach(cx) : cx(Kx);
        return ox
      }
      gapSize(xx, Ex, Hx, Kx) {
        let rx = Br(Kx, Hx) - Br(Kx, Ex);
        return this.heightOracle.lineWrapping ? xx.height * rx : Kx.total * this.heightOracle.charWidth * rx
      }
      updateLineGaps(xx) {
        Er.same(xx, this.lineGaps) || (this.lineGaps = xx, this.lineGapDeco = Xx.set(xx.map((xx => xx.draw(this, this.heightOracle.lineWrapping)))))
      }
      computeVisibleRanges(xx) {
        let Ex = this.stateDeco;
        this.lineGaps.length && (Ex = Ex.concat(this.lineGapDeco));
        let Hx = [];
        Kx.D.spans(Ex, this.viewport.from, this.viewport.to, {
          span(xx, Ex) {
            Hx.push({
              from: xx,
              to: Ex
            })
          },
          point() {}
        }, 20);
        let rx = 0;
        if (Hx.length != this.crx.length) rx = 12;
        else
          for (let Kx = 0; Kx < Hx.length && !(8 & rx); Kx++) {
            let Ex = this.crx[Kx],
              vx = Hx[Kx];
            Ex.from == vx.from && Ex.to == vx.to || (rx |= 4, xx && xx.mapPos(Ex.from, -1) == vx.from && xx.mapPos(Ex.to, 1) == vx.to || (rx |= 8))
          }
        return this.crx = Hx, rx
      }
      lineBlockAt(xx) {
        return xx >= this.viewport.from && xx <= this.viewport.to && this.viewportLines.find((Ex => Ex.from <= xx && Ex.to >= xx)) || Tr(this.heightMap.lineAt(xx, kK.ByPos, this.heightOracle, 0, 0), this.scaler)
      }
      lineBlockAtHeight(xx) {
        return xx >= this.viewportLines[0].top && xx <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((Ex => Ex.top <= xx && Ex.bottom >= xx)) || Tr(this.heightMap.lineAt(this.scaler.fromDOM(xx), kK.ByHeight, this.heightOracle, 0, 0), this.scaler)
      }
      getScrollOffset() {
        return (this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top) * this.scaleY
      }
      scrollAnchorAt(xx) {
        let Ex = this.lineBlockAtHeight(xx + 8);
        return Ex.from >= this.viewport.from || this.viewportLines[0].top - xx > 200 ? Ex : this.viewportLines[0]
      }
      elementAtHeight(xx) {
        return Tr(this.heightMap.blockAt(this.scaler.fromDOM(xx), this.heightOracle, 0, 0), this.scaler)
      }
      get docHeight() {
        return this.scaler.toDOM(this.heightMap.height)
      }
      get contentHeight() {
        return this.docHeight + this.paddingTop + this.paddingBottom
      }
    }
    class rr {
      constructor(xx, Ex) {
        this.from = xx, this.to = Ex
      }
    }

    function vr(xx, Ex) {
      let {
        total: Hx,
        Ph: Kx
      } = xx;
      if (Ex <= 0) return Kx[0].from;
      if (Ex >= 1) return Kx[Kx.length - 1].to;
      let rx = Math.floor(Hx * Ex);
      for (let vx = 0;; vx++) {
        let {
          from: xx,
          to: Ex
        } = Kx[vx], Hx = Ex - xx;
        if (rx <= Hx) return xx + rx;
        rx -= Hx
      }
    }

    function Br(xx, Ex) {
      let Hx = 0;
      for (let {
          from: Kx,
          to: rx
        }
        of xx.Ph) {
        if (Ex <= rx) {
          Hx += Ex - Kx;
          break
        }
        Hx += rx - Kx
      }
      return Hx / xx.total
    }
    const or = {
      toDOM: xx => xx,
      fromDOM: xx => xx,
      scale: 1,
      eq(xx) {
        return xx == this
      }
    };

    function fr(xx) {
      let Ex = xx.facet(xH).filter((xx => "function" != typeof xx)),
        Hx = xx.facet(HH).filter((xx => "function" != typeof xx));
      return Hx.length && Ex.push(Kx.D.join(Hx)), Ex
    }
    class cr {
      constructor(xx, Ex, Hx) {
        let Kx = 0,
          rx = 0,
          vx = 0;
        this.viewports = Hx.map((Hx => {
          let {
            from: rx,
            to: vx
          } = Hx, Bx = Ex.lineAt(rx, kK.ByPos, xx, 0, 0).top, ox = Ex.lineAt(vx, kK.ByPos, xx, 0, 0).bottom;
          return Kx += ox - Bx, {
            from: rx,
            to: vx,
            top: Bx,
            bottom: ox,
            domTop: 0,
            domBottom: 0
          }
        })), this.scale = (7e6 - Kx) / (Ex.height - Kx);
        for (let Bx of this.viewports) Bx.domTop = vx + (Bx.top - rx) * this.scale, vx = Bx.domBottom = Bx.domTop + (Bx.bottom - Bx.top), rx = Bx.bottom
      }
      toDOM(xx) {
        for (let Ex = 0, Hx = 0, Kx = 0;; Ex++) {
          let rx = Ex < this.viewports.length ? this.viewports[Ex] : null;
          if (!rx || xx < rx.top) return Kx + (xx - Hx) * this.scale;
          if (xx <= rx.bottom) return rx.domTop + (xx - rx.top);
          Hx = rx.bottom, Kx = rx.domBottom
        }
      }
      fromDOM(xx) {
        for (let Ex = 0, Hx = 0, Kx = 0;; Ex++) {
          let rx = Ex < this.viewports.length ? this.viewports[Ex] : null;
          if (!rx || xx < rx.domTop) return Hx + (xx - Kx) / this.scale;
          if (xx <= rx.domBottom) return rx.top + (xx - rx.domTop);
          Hx = rx.bottom, Kx = rx.domBottom
        }
      }
      eq(xx) {
        return xx instanceof cr && (this.scale == xx.scale && this.viewports.length == xx.viewports.length && this.viewports.every(((Ex, Hx) => Ex.from == xx.viewports[Hx].from && Ex.to == xx.viewports[Hx].to)))
      }
    }

    function Tr(xx, Ex) {
      if (1 == Ex.scale) return xx;
      let Hx = Ex.toDOM(xx.top),
        Kx = Ex.toDOM(xx.bottom);
      return new UK(xx.from, xx.length, Hx, Kx - Hx, Array.isArray(xx._content) ? xx._content.map((xx => Tr(xx, Ex))) : xx._content)
    }
    const pr = Kx.s.define({
        combine: xx => xx.join(" ")
      }),
      hr = Kx.s.define({
        combine: xx => xx.indexOf(!0) > -1
      }),
      Pr = rx.b.newName(),
      Zr = rx.b.newName(),
      jr = rx.b.newName(),
      Yr = {
        "&light": "." + Zr,
        "&dark": "." + jr
      };

    function Sr(xx, Ex, Hx) {
      return new rx.b(Ex, {
        finish: Ex => /&/.test(Ex) ? Ex.replace(/&\w*/, (Ex => {
          if ("&" == Ex) return xx;
          if (!Hx || !Hx[Ex]) throw new RangeError(`Unsupported selector: ${Ex}`);
          return Hx[Ex]
        })) : xx + " " + Ex
      })
    }
    const dr = Sr("." + Pr, {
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
      }, Yr),
      Gr = {
        childList: !0,
        characterData: !0,
        subtree: !0,
        attributes: !0,
        characterDataOldValue: !0
      },
      ur = tx.ie && tx.ie_version <= 11;
    class ar {
      constructor(xx) {
        this.view = xx, this.active = !1, this.editContext = null, this.selectionRange = new sx, this.selectionChanged = !1, this.delayedFlush = -1, this.resizeTimeout = -1, this.queue = [], this.delayedAndroidKey = null, this.flushingAndroidKey = -1, this.lastChange = 0, this.scrollTargets = [], this.intersection = null, this.resizeScroll = null, this.intersecting = !1, this.gapIntersection = null, this.gaps = [], this.printQuery = null, this.parentCheck = -1, this.dom = xx.contentDOM, this.observer = new MutationObserver((Ex => {
          for (let xx of Ex) this.queue.push(xx);
          (tx.ie && tx.ie_version <= 11 || tx.ios && xx.composing) && Ex.some((xx => "childList" == xx.type && xx.removedNodes.length || "characterData" == xx.type && xx.oldValue.length > xx.target.nodeValue.length)) ? this.flushSoon() : this.flush()
        })), !window.EditContext || !tx.android || !1 === xx.constructor.EDIT_CONTEXT || tx.chrome && tx.chrome_version < 126 || (this.editContext = new Ar(xx), xx.state.facet(OE) && (xx.contentDOM.editContext = this.editContext.editContext)), ur && (this.onCharData = xx => {
          this.queue.push({
            target: xx.target,
            type: "characterData",
            oldValue: xx.prevValue
          }), this.flushSoon()
        }), this.onSelectionChange = this.onSelectionChange.bind(this), this.pG = this.pG.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), "function" == typeof ResizeObserver && (this.resizeScroll = new ResizeObserver((() => {
          var xx;
          (null === (xx = this.view.docView) || void 0 === xx ? void 0 : xx.lastUpdate) < Date.now() - 75 && this.pG()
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
      pG() {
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
        if (this.gapIntersection && (xx.length != this.gaps.length || this.gaps.some(((Ex, Hx) => Ex != xx[Hx])))) {
          this.gapIntersection.disconnect();
          for (let Ex of xx) this.gapIntersection.observe(Ex);
          this.gaps = xx
        }
      }
      onSelectionChange(xx) {
        let Ex = this.selectionChanged;
        if (!this.readSelectionRange() || this.delayedAndroidKey) return;
        let {
          view: Hx
        } = this, Kx = this.selectionRange;
        if (Hx.state.facet(OE) ? Hx.root.activeElement != this.dom : !Mx(this.dom, Kx)) return;
        let rx = Kx.anchorNode && Hx.docView.tile.nearest(Kx.anchorNode);
        rx && rx.isWidget() && rx.widget.ignoreEvent(xx) ? Ex || (this.selectionChanged = !1) : (tx.ie && tx.ie_version <= 11 || tx.android && tx.chrome) && !Hx.state.selection.main.empty && Kx.focusNode && ex(Kx.focusNode, Kx.focusOffset, Kx.anchorNode, Kx.anchorOffset) ? this.flushSoon() : this.flush(!1)
      }
      readSelectionRange() {
        let {
          view: xx
        } = this, Ex = Ux(xx.root);
        if (!Ex) return !1;
        let Hx = tx.safari && 11 == xx.root.nodeType && xx.root.activeElement == this.dom && function(xx, Ex) {
          if (Ex.getComposedRanges) {
            let Hx = Ex.getComposedRanges(xx.root)[0];
            if (Hx) return tr(xx, Hx)
          }
          let Hx = null;

          function Kx(xx) {
            xx.preventDefault(), xx.stopImmediatePropagation(), Hx = xx.getTargetRanges()[0]
          }
          return xx.contentDOM.addEventListener("beforeinput", Kx, !0), xx.dom.ownerDocument.execCommand("indent"), xx.contentDOM.removeEventListener("beforeinput", Kx, !0), Hx ? tr(xx, Hx) : null
        }(this.view, Ex) || Ex;
        if (!Hx || this.selectionRange.eq(Hx)) return !1;
        let Kx = Mx(this.dom, Hx);
        return Kx && !this.selectionChanged && xx.inputState.lastFocusTime > Date.now() - 200 && xx.inputState.lastTouchTime < Date.now() - 300 && function(xx, Ex) {
          let Hx = Ex.focusNode,
            Kx = Ex.focusOffset;
          if (!Hx || Ex.anchorNode != Hx || Ex.anchorOffset != Kx) return !1;
          for (Kx = Math.min(Kx, Wx(Hx));;)
            if (Kx) {
              if (1 != Hx.nodeType) return !1;
              let xx = Hx.childNodes[Kx - 1];
              "false" == xx.contentEditable ? Kx-- : (Hx = xx, Kx = Wx(Hx))
            } else {
              if (Hx == xx) return !0;
              Kx = mx(Hx), Hx = Hx.parentNode
            }
        }(this.dom, Hx) ? (this.view.inputState.lastFocusTime = 0, xx.docView.updateSelection(), !1) : (this.selectionRange.setRange(Hx), Kx && (this.selectionChanged = !0), !0)
      }
      setSelectionRange(xx, Ex) {
        this.selectionRange.set(xx.node, xx.offset, Ex.node, Ex.offset), this.selectionChanged = !1
      }
      clearSelectionRange() {
        this.selectionRange.set(null, 0, null, 0)
      }
      listenForScroll() {
        this.parentCheck = -1;
        let xx = 0,
          Ex = null;
        for (let Hx = this.dom; Hx;)
          if (1 == Hx.nodeType) !Ex && xx < this.scrollTargets.length && this.scrollTargets[xx] == Hx ? xx++ : Ex || (Ex = this.scrollTargets.slice(0, xx)), Ex && Ex.push(Hx), Hx = Hx.assignedSlot || Hx.parentNode;
          else {
            if (11 != Hx.nodeType) break;
            Hx = Hx.host
          } if (xx < this.scrollTargets.length && !Ex && (Ex = this.scrollTargets.slice(0, xx)), Ex) {
          for (let xx of this.scrollTargets) xx.removeEventListener("scroll", this.onScroll);
          for (let xx of this.scrollTargets = Ex) xx.addEventListener("scroll", this.onScroll)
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
        this.active || (this.observer.observe(this.dom, Gr), ur && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.active = !0)
      }
      stop() {
        this.active && (this.active = !1, this.observer.disconnect(), ur && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData))
      }
      clear() {
        this.processRecords(), this.queue.length = 0, this.selectionChanged = !1
      }
      delayAndroidKey(xx, Ex) {
        var Hx;
        if (!this.delayedAndroidKey) {
          let xx = () => {
            let xx = this.delayedAndroidKey;
            if (xx) {
              this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = xx.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && xx.force && rE(this.dom, xx.key, xx.keyCode)
            }
          };
          this.flushingAndroidKey = this.view.win.requestAnimationFrame(xx)
        }
        this.delayedAndroidKey && "Enter" != xx || (this.delayedAndroidKey = {
          key: xx,
          keyCode: Ex,
          force: this.lastChange < Date.now() - 50 || !!(null === (Hx = this.delayedAndroidKey) || void 0 === Hx ? void 0 : Hx.force)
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
        let Ex = -1,
          Hx = -1,
          Kx = !1;
        for (let rx of xx) {
          let xx = this.readMutation(rx);
          xx && (xx.typeOver && (Kx = !0), -1 == Ex ? ({
            from: Ex,
            to: Hx
          } = xx) : (Ex = Math.min(xx.from, Ex), Hx = Math.max(xx.to, Hx)))
        }
        return {
          from: Ex,
          to: Hx,
          typeOver: Kx
        }
      }
      readChange() {
        let {
          from: xx,
          to: Ex,
          typeOver: Hx
        } = this.processRecords(), Kx = this.selectionChanged && Mx(this.dom, this.selectionRange);
        if (xx < 0 && !Kx) return null;
        xx > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
        let rx = new HK(this.view, xx, Ex, Hx);
        return this.view.docView.domChanged = {
          newSel: rx.newSel ? rx.newSel.main : null
        }, rx
      }
      flush() {
        let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.delayedFlush >= 0 || this.delayedAndroidKey) return !1;
        xx && this.readSelectionRange();
        let Ex = this.readChange();
        if (!Ex) return this.view.requestMeasure(), !1;
        let Hx = this.view.state,
          Kx = rK(this.view, Ex);
        return this.view.state == Hx && (Ex.domChanged || Ex.newSel && !oK(this.view.state.selection, Ex.newSel.main)) && this.view.update([]), Kx
      }
      readMutation(xx) {
        let Ex = this.view.docView.tile.nearest(xx.target);
        if (!Ex || Ex.isWidget()) return null;
        if (Ex.markDirty("attributes" == xx.type), "childList" == xx.type) {
          let Hx = Rr(Ex, xx.previousSibling || xx.target.previousSibling, -1),
            Kx = Rr(Ex, xx.nextSibling || xx.target.nextSibling, 1);
          return {
            from: Hx ? Ex.posAfter(Hx) : Ex.posAtStart,
            to: Kx ? Ex.posBefore(Kx) : Ex.posAtEnd,
            typeOver: !1
          }
        }
        return "characterData" == xx.type ? {
          from: Ex.posAtStart,
          to: Ex.posAtEnd,
          typeOver: xx.target.nodeValue == xx.oldValue
        } : null
      }
      setWindow(xx) {
        xx != this.win && (this.removeWindowListeners(this.win), this.win = xx, this.addWindowListeners(this.win))
      }
      addWindowListeners(xx) {
        xx.addEventListener("resize", this.pG), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : xx.addEventListener("beforeprint", this.onPrint), xx.addEventListener("scroll", this.onScroll), xx.document.addEventListener("selectionchange", this.onSelectionChange)
      }
      removeWindowListeners(xx) {
        xx.removeEventListener("scroll", this.onScroll), xx.removeEventListener("resize", this.pG), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : xx.removeEventListener("beforeprint", this.onPrint), xx.document.removeEventListener("selectionchange", this.onSelectionChange)
      }
      update(xx) {
        this.editContext && (this.editContext.update(xx), xx.startState.facet(OE) != xx.state.facet(OE) && (xx.view.contentDOM.editContext = xx.state.facet(OE) ? this.editContext.editContext : null))
      }
      destroy() {
        var xx, Ex, Hx;
        this.stop(), null === (xx = this.intersection) || void 0 === xx || xx.disconnect(), null === (Ex = this.gapIntersection) || void 0 === Ex || Ex.disconnect(), null === (Hx = this.resizeScroll) || void 0 === Hx || Hx.disconnect();
        for (let Kx of this.scrollTargets) Kx.removeEventListener("scroll", this.onScroll);
        this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null, this.editContext.destroy())
      }
    }

    function Rr(xx, Ex, Hx) {
      for (; Ex;) {
        let Kx = hH.get(Ex);
        if (Kx && Kx.parent == xx) return Kx;
        let rx = Ex.parentNode;
        Ex = rx != xx.dom ? rx : Hx > 0 ? Ex.nextSibling : Ex.previousSibling
      }
      return null
    }

    function tr(xx, Ex) {
      let Hx = Ex.startContainer,
        Kx = Ex.startOffset,
        rx = Ex.endContainer,
        vx = Ex.endOffset,
        Bx = xx.docView.domAtPos(xx.state.selection.main.anchor, 1);
      return ex(Bx.node, Bx.offset, rx, vx) && ([Hx, Kx, rx, vx] = [rx, vx, Hx, Kx]), {
        anchorNode: Hx,
        anchorOffset: Kx,
        focusNode: rx,
        focusOffset: vx
      }
    }
    class Ar {
      constructor(xx) {
        this.from = 0, this.to = 0, this.pendingContextChange = null, this.handlers = Object.create(null), this.composing = null, this.resetRange(xx.state);
        let Ex = this.editContext = new window.EditContext({
          text: xx.state.doc.sliceString(this.from, this.to),
          selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, xx.state.selection.main.anchor))),
          selectionEnd: this.toContextPos(xx.state.selection.main.head)
        });
        this.handlers.textupdate = Hx => {
          let rx = xx.state.selection.main,
            {
              anchor: vx,
              head: Bx
            } = rx,
            ox = this.toEditorPos(Hx.updateRangeStart),
            fx = this.toEditorPos(Hx.updateRangeEnd);
          xx.inputState.composing >= 0 && !this.composing && (this.composing = {
            contextBase: Hx.updateRangeStart,
            editorBase: ox,
            drifted: !1
          });
          let cx = fx - ox > Hx.text.length;
          ox == this.from && vx < this.from ? ox = vx : fx == this.to && vx > this.to && (fx = vx);
          let Tx = BK(xx.state.sliceDoc(ox, fx), Hx.text, (cx ? rx.from : rx.to) - ox, cx ? "end" : null);
          if (!Tx) {
            let Ex = Kx.o.single(this.toEditorPos(Hx.selectionStart), this.toEditorPos(Hx.selectionEnd));
            return void(oK(Ex, rx) || xx.dispatch({
              selection: Ex,
              userEvent: "select"
            }))
          }
          let px = {
            from: Tx.from + ox,
            to: Tx.toA + ox,
            insert: Kx.R.of(Hx.text.slice(Tx.from, Tx.toB).split("\n"))
          };
          if ((tx.mac || tx.android) && px.from == Bx - 1 && /^\. ?$/.test(Hx.text) && "off" == xx.contentDOM.getAttribute("autocorrect") && (px = {
              from: ox,
              to: fx,
              insert: Kx.R.of([Hx.text.replace(".", " ")])
            }), this.pendingContextChange = px, !xx.state.readOnly) {
            let Ex = this.to - this.from + (px.to - px.from + px.insert.length);
            vK(xx, px, Kx.o.single(this.toEditorPos(Hx.selectionStart, Ex), this.toEditorPos(Hx.selectionEnd, Ex)))
          }
          this.pendingContextChange && (this.revertPending(xx.state), this.setSelection(xx.state)), px.from < px.to && !px.insert.length && xx.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(Ex.text.slice(Math.max(0, Hx.updateRangeStart - 1), Math.min(Ex.text.length, Hx.updateRangeStart + 1))) && this.handlers.compositionend(Hx)
        }, this.handlers.characterboundsupdate = Hx => {
          let Kx = [],
            rx = null;
          for (let Ex = this.toEditorPos(Hx.rangeStart), vx = this.toEditorPos(Hx.rangeEnd); Ex < vx; Ex++) {
            let Hx = xx.coordsForChar(Ex);
            rx = Hx && new DOMRect(Hx.left, Hx.top, Hx.right - Hx.left, Hx.bottom - Hx.top) || rx || new DOMRect, Kx.push(rx)
          }
          Ex.updateCharacterBounds(Hx.rangeStart, Kx)
        }, this.handlers.textformatupdate = Ex => {
          let Hx = [];
          for (let xx of Ex.getTextFormats()) {
            let Ex = xx.underlineStyle,
              Kx = xx.underlineThickness;
            if (!/none/i.test(Ex) && !/none/i.test(Kx)) {
              let rx = this.toEditorPos(xx.rangeStart),
                vx = this.toEditorPos(xx.rangeEnd);
              if (rx < vx) {
                let xx = `text-decoration: underline ${/^[a-z]/.test(Ex)?Ex+" ":"Dashed"==Ex?"dashed ":"Squiggle"==Ex?"wavy ":""}${/thin/i.test(Kx)?1:2}px`;
                Hx.push(Xx.mark({
                  attributes: {
                    style: xx
                  }
                }).range(rx, vx))
              }
            }
          }
          xx.dispatch({
            effects: mE.of(Xx.set(Hx))
          })
        }, this.handlers.compositionstart = () => {
          xx.inputState.composing < 0 && (xx.inputState.composing = 0, xx.inputState.compositionFirstChange = !0)
        }, this.handlers.compositionend = () => {
          if (xx.inputState.composing = -1, xx.inputState.compositionFirstChange = null, this.composing) {
            let {
              drifted: Ex
            } = this.composing;
            this.composing = null, Ex && this.reset(xx.state)
          }
        };
        for (let Hx in this.handlers) Ex.addEventListener(Hx, this.handlers[Hx]);
        this.measureReq = {
          read: xx => {
            this.editContext.updateControlBounds(xx.contentDOM.getBoundingClientRect());
            let Ex = Ux(xx.root);
            Ex && Ex.rangeCount && this.editContext.updateSelectionBounds(Ex.getRangeAt(0).getBoundingClientRect())
          }
        }
      }
      applyEdits(xx) {
        let Ex = 0,
          Hx = !1,
          Kx = this.pendingContextChange;
        return xx.changes.iterChanges(((rx, vx, Bx, ox, fx) => {
          if (Hx) return;
          let cx = fx.length - (vx - rx);
          if (Kx && vx >= Kx.to) {
            if (Kx.from == rx && Kx.to == vx && Kx.insert.eq(fx)) return Kx = this.pendingContextChange = null, Ex += cx, void(this.to += cx);
            Kx = null, this.revertPending(xx.state)
          }
          if (rx += Ex, (vx += Ex) <= this.from) this.from += cx, this.to += cx;
          else if (rx < this.to) {
            if (rx < this.from || vx > this.to || this.to - this.from + fx.length > 3e4) return void(Hx = !0);
            this.editContext.updateText(this.toContextPos(rx), this.toContextPos(vx), fx.toString()), this.to += cx
          }
          Ex += cx
        })), Kx && !Hx && this.revertPending(xx.state), !Hx
      }
      update(xx) {
        let Ex = this.pendingContextChange,
          Hx = xx.startState.selection.main;
        this.composing && (this.composing.drifted || !xx.changes.touchesRange(Hx.from, Hx.to) && xx.transactions.some((xx => !xx.isUserEvent("input.type") && xx.changes.touchesRange(this.from, this.to)))) ? (this.composing.drifted = !0, this.composing.editorBase = xx.changes.mapPos(this.composing.editorBase)) : this.applyEdits(xx) && this.rangeIsValid(xx.state) ? (xx.docChanged || xx.selectionSet || Ex) && this.setSelection(xx.state) : (this.pendingContextChange = null, this.reset(xx.state)), (xx.geometryChanged || xx.docChanged || xx.selectionSet) && xx.view.requestMeasure(this.measureReq)
      }
      resetRange(xx) {
        let {
          head: Ex
        } = xx.selection.main;
        this.from = Math.max(0, Ex - 1e4), this.to = Math.min(xx.doc.length, Ex + 1e4)
      }
      reset(xx) {
        this.resetRange(xx), this.editContext.updateText(0, this.editContext.text.length, xx.doc.sliceString(this.from, this.to)), this.setSelection(xx)
      }
      revertPending(xx) {
        let Ex = this.pendingContextChange;
        this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(Ex.from), this.toContextPos(Ex.from + Ex.insert.length), xx.doc.sliceString(Ex.from, Ex.to))
      }
      setSelection(xx) {
        let {
          main: Ex
        } = xx.selection, Hx = this.toContextPos(Math.max(this.from, Math.min(this.to, Ex.anchor))), Kx = this.toContextPos(Ex.head);
        this.editContext.selectionStart == Hx && this.editContext.selectionEnd == Kx || this.editContext.updateSelection(Hx, Kx)
      }
      rangeIsValid(xx) {
        let {
          head: Ex
        } = xx.selection.main;
        return !(this.from > 0 && Ex - this.from < 500 || this.to < xx.doc.length && this.to - Ex < 500 || this.to - this.from > 3e4)
      }
      toEditorPos(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.to - this.from;
        xx = Math.min(xx, Ex);
        let Hx = this.composing;
        return Hx && Hx.drifted ? Hx.editorBase + (xx - Hx.contextBase) : xx + this.from
      }
      toContextPos(xx) {
        let Ex = this.composing;
        return Ex && Ex.drifted ? Ex.contextBase + (xx - Ex.editorBase) : xx - this.from
      }
      destroy() {
        for (let xx in this.handlers) this.editContext.removeEventListener(xx, this.handlers[xx])
      }
    }
    class br {
      get state() {
        return this.viewState.state
      }
      get viewport() {
        return this.viewState.viewport
      }
      get crx() {
        return this.viewState.crx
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
        var Ex;
        this.plugins = [], this.pluginMap = new Map, this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.contentDOM = document.createElement("div"), this.scrollDOM = document.createElement("div"), this.scrollDOM.tabIndex = -1, this.scrollDOM.className = "cm-scroller", this.scrollDOM.appendChild(this.contentDOM), this.announceDOM = document.createElement("div"), this.announceDOM.className = "cm-announced", this.announceDOM.setAttribute("aria-live", "polite"), this.dom = document.createElement("div"), this.dom.appendChild(this.announceDOM), this.dom.appendChild(this.scrollDOM), xx.parent && xx.parent.appendChild(this.dom);
        let {
          dispatch: Hx
        } = xx;
        this.dispatchTransactions = xx.dispatchTransactions || Hx && (xx => xx.forEach((xx => Hx(xx, this)))) || (xx => this.update(xx)), this.dispatch = this.dispatch.bind(this), this._root = xx.root || function(xx) {
          for (; xx;) {
            if (xx && (9 == xx.nodeType || 11 == xx.nodeType && xx.host)) return xx;
            xx = xx.assignedSlot || xx.parentNode
          }
          return null
        }(xx.parent) || document, this.viewState = new Kr(this, xx.state || Kx.p.create(xx)), xx.scrollTo && xx.scrollTo.is(eE) && (this.viewState.scrollTarget = xx.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(iE).map((xx => new NE(xx)));
        for (let Kx of this.plugins) Kx.update(this);
        this.observer = new ar(this), this.inputState = new fK(this), this.inputState.ensureHandlers(this.plugins), this.docView = new IH(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), (null === (Ex = document.fonts) || void 0 === Ex ? void 0 : Ex.ready) && document.fonts.ready.then((() => {
          this.viewState.mustMeasureContent = "refresh", this.requestMeasure()
        }))
      }
      dispatch() {
        for (var xx = arguments.length, Ex = new Array(xx), Hx = 0; Hx < xx; Hx++) Ex[Hx] = arguments[Hx];
        let rx = 1 == Ex.length && Ex[0] instanceof Kx.V ? Ex : 1 == Ex.length && Array.isArray(Ex[0]) ? Ex[0] : [this.state.update(...Ex)];
        this.dispatchTransactions(rx, this)
      }
      update(xx) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.update are not allowed while an update is in progress");
        let Ex, Hx = !1,
          rx = !1,
          vx = this.state;
        for (let Kx of xx) {
          if (Kx.startState != vx) throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
          vx = Kx.state
        }
        if (this.destroyed) return void(this.viewState.state = vx);
        let Bx = this.hasFocus,
          ox = 0,
          fx = null;
        xx.some((xx => xx.annotation(DK))) ? (this.inputState.notifiedFocused = Bx, ox = 1) : Bx != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = Bx, fx = FK(vx, Bx), fx || (ox = 1));
        let cx = this.observer.delayedAndroidKey,
          Tx = null;
        if (cx ? (this.observer.clearDelayedAndroidKey(), Tx = this.observer.readChange(), (Tx && !this.state.doc.eq(vx.doc) || !this.state.selection.eq(vx.selection)) && (Tx = null)) : this.observer.clear(), vx.facet(Kx.p.phrases) != this.state.facet(Kx.p.phrases)) return this.setState(vx);
        Ex = TH.create(this, vx, xx), Ex.flags |= ox;
        let px = this.viewState.scrollTarget;
        try {
          this.updateState = 2;
          for (let Ex of xx) {
            if (px && (px = px.map(Ex.changes)), Ex.scrollIntoView) {
              let {
                main: xx
              } = Ex.state.selection, {
                x: Hx,
                y: rx
              } = this.state.facet(br.cursorScrollMargin);
              px = new JE(xx.empty ? xx : Kx.o.cursor(xx.head, xx.head > xx.anchor ? -1 : 1), "nearest", "nearest", rx, Hx)
            }
            for (let xx of Ex.effects) xx.is(eE) && (px = xx.value.clip(this.state))
          }
          this.viewState.update(Ex, px), this.bidiCache = wr.update(this.bidiCache, Ex.changes), Ex.empty || (this.updatePlugins(Ex), this.inputState.update(Ex)), Hx = this.docView.update(Ex), this.state.facet(fH) != this.styleModules && this.mountStyles(), rx = this.updateAttrs(), this.showAnnouncements(xx), this.docView.updateSelection(Hx, xx.some((xx => xx.isUserEvent("select.pointer"))))
        } finally {
          this.updateState = 0
        }
        if (Ex.startState.facet(pr) != Ex.state.facet(pr) && (this.viewState.mustMeasureContent = !0), (Hx || rx || px || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), Hx && this.docViewUpdate(), !Ex.empty)
          for (let Kx of this.state.facet(gE)) try {
            Kx(Ex)
          } catch (hx) {
            LE(this.state, hx, "update listener")
          }(fx || Tx) && Promise.resolve().then((() => {
            fx && this.state == fx.startState && this.dispatch(fx), Tx && !rK(this, Tx) && cx.force && rE(this.contentDOM, cx.key, cx.keyCode)
          }))
      }
      setState(xx) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
        if (this.destroyed) return void(this.viewState.state = xx);
        this.updateState = 2;
        let Ex = this.hasFocus;
        try {
          for (let xx of this.plugins) xx.destroy(this);
          this.viewState = new Kr(this, xx), this.plugins = xx.facet(iE).map((xx => new NE(xx))), this.pluginMap.clear();
          for (let xx of this.plugins) xx.update(this);
          this.docView.destroy(), this.docView = new IH(this), this.inputState.ensureHandlers(this.plugins), this.mountStyles(), this.updateAttrs(), this.bidiCache = []
        } finally {
          this.updateState = 0
        }
        Ex && this.focus(), this.requestMeasure()
      }
      updatePlugins(xx) {
        let Ex = xx.startState.facet(iE),
          Hx = xx.state.facet(iE);
        if (Ex != Hx) {
          let Kx = [];
          for (let rx of Hx) {
            let Hx = Ex.indexOf(rx);
            if (Hx < 0) Kx.push(new NE(rx));
            else {
              let Ex = this.plugins[Hx];
              Ex.mustUpdate = xx, Kx.push(Ex)
            }
          }
          for (let Ex of this.plugins) Ex.mustUpdate != xx && Ex.destroy(this);
          this.plugins = Kx, this.pluginMap.clear()
        } else
          for (let Kx of this.plugins) Kx.mustUpdate = xx;
        for (let Kx = 0; Kx < this.plugins.length; Kx++) this.plugins[Kx].update(this);
        Ex != Hx && this.inputState.ensureHandlers(this.plugins)
      }
      docViewUpdate() {
        for (let Ex of this.plugins) {
          let Hx = Ex.value;
          if (Hx && Hx.docViewUpdate) try {
            Hx.docViewUpdate(this)
          } catch (xx) {
            LE(this.state, xx, "doc view update listener")
          }
        }
      }
      measure() {
        let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.destroyed) return;
        if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) return this.measureScheduled = -1, void this.requestMeasure();
        this.measureScheduled = 0, xx && this.observer.forceFlush();
        let Ex = null,
          Hx = this.viewState.scrollParent,
          Kx = this.viewState.getScrollOffset(),
          {
            scrollAnchorPos: rx,
            scrollAnchorHeight: vx
          } = this.viewState;
        Math.abs(Kx - this.viewState.scrollOffset) > 1 && (vx = -1), this.viewState.scrollAnchorHeight = -1;
        try {
          for (let xx = 0;; xx++) {
            if (vx < 0)
              if (vE(Hx || this.win)) rx = -1, vx = this.viewState.heightMap.height;
              else {
                let xx = this.viewState.scrollAnchorAt(Kx);
                rx = xx.from, vx = xx.top
              } this.updateState = 1;
            let ox = this.viewState.measure();
            if (!ox && !this.measureRequests.length && null == this.viewState.scrollTarget) break;
            if (xx > 5) {
              console.warn(this.measureRequests.length ? "Measure loop restarted more than 5 times" : "Viewport failed to stabilize");
              break
            }
            let fx = [];
            4 & ox || ([this.measureRequests, fx] = [fx, this.measureRequests]);
            let cx = fx.map((xx => {
                try {
                  return xx.read(this)
                } catch (Ex) {
                  return LE(this.state, Ex), nr
                }
              })),
              Tx = TH.create(this, this.state, []),
              px = !1;
            Tx.flags |= ox, Ex ? Ex.flags |= ox : Ex = Tx, this.updateState = 2, Tx.empty || (this.updatePlugins(Tx), this.inputState.update(Tx), this.updateAttrs(), px = this.docView.update(Tx), px && this.docViewUpdate());
            for (let xx = 0; xx < fx.length; xx++)
              if (cx[xx] != nr) try {
                let Ex = fx[xx];
                Ex.write && Ex.write(cx[xx], this)
              } catch (Bx) {
                LE(this.state, Bx)
              }
            if (px && this.docView.updateSelection(!0), !Tx.viewportChanged && 0 == this.measureRequests.length) {
              if (this.viewState.editorHeight) {
                if (this.viewState.scrollTarget) {
                  this.docView.scrollIntoView(this.viewState.scrollTarget), this.viewState.scrollTarget = null, vx = -1;
                  continue
                } {
                  let xx = ((rx < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(rx).top) - vx) / this.scaleY;
                  if ((xx > 1 || xx < -1) && (Hx == this.scrollDOM || this.hasFocus || Math.max(this.inputState.lastWheelEvent, this.inputState.lastTouchTime) > Date.now() - 100)) {
                    Kx += xx, Hx ? Hx.scrollTop += xx : this.win.scrollBy(0, xx), vx = -1;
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
        if (Ex && !Ex.empty)
          for (let ox of this.state.facet(gE)) ox(Ex)
      }
      get themeClasses() {
        return Pr + " " + (this.state.facet(hr) ? jr : Zr) + " " + this.state.facet(pr)
      }
      updateAttrs() {
        let xx = Dr(this, CE, {
            class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
          }),
          Ex = {
            spellcheck: "false",
            autocorrect: "off",
            autocapitalize: "off",
            writingsuggestions: "false",
            translate: "no",
            contenteditable: this.state.facet(OE) ? "true" : "false",
            class: "cm-content",
            style: `${tx.tabSize}: ${this.state.tabSize}`,
            role: "textbox",
            "aria-multiline": "true"
          };
        this.state.readOnly && (Ex["aria-readonly"] = "true"), Dr(this, sE, Ex);
        let Hx = this.observer.ignore((() => {
          let Hx = nx(this.contentDOM, this.contentAttrs, Ex),
            Kx = nx(this.dom, this.editorAttrs, xx);
          return Hx || Kx
        }));
        return this.editorAttrs = xx, this.contentAttrs = Ex, Hx
      }
      showAnnouncements(xx) {
        let Ex = !0;
        for (let Hx of xx)
          for (let xx of Hx.effects)
            if (xx.is(br.announce)) {
              Ex && (this.announceDOM.textContent = ""), Ex = !1, this.announceDOM.appendChild(document.createElement("div")).textContent = xx.value
            }
      }
      mountStyles() {
        this.styleModules = this.state.facet(fH);
        let xx = this.state.facet(br.cspNonce);
        rx.b.mount(this.root, this.styleModules.concat(dr).reverse(), xx ? {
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
            for (let Ex = 0; Ex < this.measureRequests.length; Ex++)
              if (this.measureRequests[Ex].key === xx.key) return void(this.measureRequests[Ex] = xx);
          this.measureRequests.push(xx)
        }
      }
      plugin(xx) {
        let Ex = this.pluginMap.get(xx);
        return (void 0 === Ex || Ex && Ex.plugin != xx) && this.pluginMap.set(xx, Ex = this.plugins.find((Ex => Ex.plugin == xx)) || null), Ex && Ex.update(this).value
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
      moveByChar(xx, Ex, Hx) {
        return OH(this, xx, eH(this, xx, Ex, Hx))
      }
      moveByGroup(xx, Ex) {
        return OH(this, xx, eH(this, xx, Ex, (Ex => function(xx, Ex, Hx) {
          let rx = xx.state.charCategorizer(Ex),
            vx = rx(Hx);
          return xx => {
            let Ex = rx(xx);
            return vx == Kx.k.Space && (vx = Ex), vx == Ex
          }
        }(this, xx.head, Ex))))
      }
      visualLineSide(xx, Ex) {
        let Hx = this.bidiSpans(xx),
          rx = this.textDirectionAt(xx.from),
          vx = Hx[Ex ? Hx.length - 1 : 0];
        return Kx.o.cursor(vx.side(Ex, rx) + xx.from, vx.forward(!Ex, rx) ? 1 : -1)
      }
      moveToLineBoundary(xx, Ex) {
        return function(xx, Ex, Hx, rx) {
          let vx = JH(xx, Ex.head, Ex.assoc || -1),
            Bx = rx && vx.type == Fx.Text && (xx.lineWrapping || vx.widgetLineBreaks) ? xx.coordsAtPos(Ex.assoc < 0 && Ex.head > vx.from ? Ex.head - 1 : Ex.head) : null;
          if (Bx) {
            let Ex = xx.dom.getBoundingClientRect(),
              rx = xx.textDirectionAt(vx.from),
              ox = xx.posAtCoords({
                x: Hx == (rx == cE.LTR) ? Ex.right - 1 : Ex.left + 1,
                y: (Bx.top + Bx.bottom) / 2
              });
            if (null != ox) return Kx.o.cursor(ox, Hx ? -1 : 1)
          }
          return Kx.o.cursor(Hx ? vx.to : vx.from, Hx ? -1 : 1)
        }(this, xx, Ex, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2])
      }
      moveVertically(xx, Ex, Hx) {
        return OH(this, xx, function(xx, Ex, Hx, rx) {
          let vx = Ex.head,
            Bx = Hx ? 1 : -1;
          if (vx == (Hx ? xx.state.doc.length : 0)) return Kx.o.cursor(vx, Ex.assoc);
          let ox, fx = Ex.goalColumn,
            cx = xx.contentDOM.getBoundingClientRect(),
            Tx = xx.coordsAtPos(vx, Ex.assoc || ((Ex.empty ? Hx : Ex.head == Ex.from) ? 1 : -1)),
            px = xx.documentTop;
          if (Tx) null == fx && (fx = Tx.left - cx.left), ox = Bx < 0 ? Tx.top : Tx.bottom;
          else {
            let Ex = xx.viewState.lineBlockAt(vx);
            null == fx && (fx = Math.min(cx.right - cx.left, xx.defaultCharacterWidth * (vx - Ex.from))), ox = (Bx < 0 ? Ex.top : Ex.bottom) + px
          }
          let hx = cx.left + fx,
            Px = xx.viewState.heightOracle.textHeight >> 1,
            Zx = null !== rx && void 0 !== rx ? rx : Px;
          for (let jx = 0;; jx += Px) {
            let Ex = ox + (Zx + jx) * Bx,
              rx = iH(xx, {
                x: hx,
                y: Ex
              }, !1, Bx);
            if (Hx ? Ex > cx.bottom : Ex < cx.top) return Kx.o.cursor(rx.pos, rx.assoc);
            let vx = xx.coordsAtPos(rx.pos, rx.assoc),
              Tx = vx ? (vx.top + vx.bottom) / 2 : 0;
            if (!vx || (Hx ? Tx > ox : Tx < ox)) return Kx.o.cursor(rx.pos, rx.assoc, void 0, fx)
          }
        }(this, xx, Ex, Hx))
      }
      domAtPos(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return this.docView.domAtPos(xx, Ex)
      }
      posAtDOM(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.docView.posFromDOM(xx, Ex)
      }
      posAtCoords(xx) {
        let Ex = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this.readMeasured();
        let Hx = iH(this, xx, Ex);
        return Hx && Hx.pos
      }
      posAndSideAtCoords(xx) {
        let Ex = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return this.readMeasured(), iH(this, xx, Ex)
      }
      coordsAtPos(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.readMeasured();
        let Hx = this.docView.coordsAt(xx, Ex);
        if (!Hx || Hx.left == Hx.right) return Hx;
        let Kx = this.state.doc.lineAt(xx),
          rx = this.bidiSpans(Kx);
        return ix(Hx, rx[GE.find(rx, xx - Kx.from, -1, Ex)].dir == cE.LTR == Ex > 0)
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
        return !this.state.facet(UE) || xx < this.viewport.from || xx > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(xx))
      }
      get lineWrapping() {
        return this.viewState.heightOracle.lineWrapping
      }
      bidiSpans(xx) {
        if (xx.length > Qr) return bE(xx.length);
        let Ex, Hx = this.textDirectionAt(xx.from);
        for (let rx of this.bidiCache)
          if (rx.from == xx.from && rx.dir == Hx && (rx.fresh || uE(rx.isolates, Ex = vH(this, xx)))) return rx.order;
        Ex || (Ex = vH(this, xx));
        let Kx = AE(xx.text, Hx, Ex);
        return this.bidiCache.push(new wr(xx.from, xx.to, Hx, Ex, !0, Kx)), Kx
      }
      get hasFocus() {
        var xx;
        return (this.dom.ownerDocument.hasFocus() || tx.safari && (null === (xx = this.inputState) || void 0 === xx ? void 0 : xx.lastContextMenu) > Date.now() - 3e4) && this.root.activeElement == this.contentDOM
      }
      focus() {
        this.observer.ignore((() => {
          HE(this.contentDOM), this.docView.updateSelection()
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
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var Hx, rx, vx, Bx;
        return eE.of(new JE("number" == typeof xx ? Kx.o.cursor(xx) : xx, null !== (Hx = Ex.y) && void 0 !== Hx ? Hx : "nearest", null !== (rx = Ex.x) && void 0 !== rx ? rx : "nearest", null !== (vx = Ex.yMargin) && void 0 !== vx ? vx : 5, null !== (Bx = Ex.xMargin) && void 0 !== Bx ? Bx : 5))
      }
      scrollSnapshot() {
        let {
          scrollTop: xx,
          scrollLeft: Ex
        } = this.scrollDOM, Hx = this.viewState.scrollAnchorAt(xx);
        return eE.of(new JE(Kx.o.cursor(Hx.from), "start", "start", Hx.top - xx, Ex, !0))
      }
      setTabFocusMode(xx) {
        null == xx ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : "boolean" == typeof xx ? this.inputState.tabFocusMode = xx ? 0 : -1 : 0 != this.inputState.tabFocusMode && (this.inputState.tabFocusMode = Date.now() + xx)
      }
      static domEventHandlers(xx) {
        return zE.define((() => ({})), {
          eventHandlers: xx
        })
      }
      static domEventObservers(xx) {
        return zE.define((() => ({})), {
          eventObservers: xx
        })
      }
      static theme(xx, Ex) {
        let Hx = rx.b.newName(),
          Kx = [pr.of(Hx), fH.of(Sr(`.${Hx}`, xx))];
        return Ex && Ex.dark && Kx.push(hr.of(!0)), Kx
      }
      static baseTheme(xx) {
        return Kx.w.lowest(fH.of(Sr("." + Pr, xx, Yr)))
      }
      static findFromDOM(xx) {
        var Ex;
        let Hx = xx.querySelector(".cm-content"),
          Kx = Hx && hH.get(Hx) || hH.get(xx);
        return (null === (Ex = null === Kx || void 0 === Kx ? void 0 : Kx.root) || void 0 === Ex ? void 0 : Ex.view) || null
      }
    }
    br.styleModule = fH, br.inputHandler = VE, br.clipboardInputFilter = lE, br.clipboardOutputFilter = yE, br.scrollHandler = ME, br.focusChangeEffect = IE, br.perLineTextDirection = UE, br.exceptionSink = qE, br.updateListener = gE, br.editable = OE, br.mouseSelectionStyle = XE, br.dragMovesSelection = FE, br.clickAddsSelectionRange = DE, br.mK = xH, br.blockWrappers = EH, br.outerDecorations = HH, br.atomicRanges = KH, br.bidiIsolatedRanges = rH, br.cursorScrollMargin = Kx.s.define({
      combine: xx => {
        let Ex = 5,
          Hx = 5;
        for (let Kx of xx) "number" == typeof Kx ? Ex = Hx = Kx : ({
          x: Ex,
          y: Hx
        } = Kx);
        return {
          x: Ex,
          y: Hx
        }
      }
    }), br.scrollMargins = BH, br.darkTheme = hr, br.cspNonce = Kx.s.define({
      combine: xx => xx.length ? xx[0] : ""
    }), br.contentAttributes = sE, br.editorAttributes = CE, br.lineWrapping = br.contentAttributes.of({
      class: "cm-lineWrapping"
    }), br.announce = Kx.L.define();
    const Qr = 4096,
      nr = {};
    class wr {
      constructor(xx, Ex, Hx, Kx, rx, vx) {
        this.from = xx, this.to = Ex, this.dir = Hx, this.isolates = Kx, this.fresh = rx, this.order = vx
      }
      static update(xx, Ex) {
        if (Ex.empty && !xx.some((xx => xx.fresh))) return xx;
        let Hx = [],
          Kx = xx.length ? xx[xx.length - 1].dir : cE.LTR;
        for (let rx = Math.max(0, xx.length - 10); rx < xx.length; rx++) {
          let vx = xx[rx];
          vx.dir != Kx || Ex.touchesRange(vx.from, vx.to) || Hx.push(new wr(Ex.mapPos(vx.from, 1), Ex.mapPos(vx.to, -1), vx.dir, vx.isolates, !1, vx.order))
        }
        return Hx
      }
    }

    function Dr(xx, Ex, Hx) {
      for (let Kx = xx.state.facet(Ex), rx = Kx.length - 1; rx >= 0; rx--) {
        let Ex = Kx[rx],
          vx = "function" == typeof Ex ? Ex(xx) : Ex;
        vx && Ax(vx, Hx)
      }
      return Hx
    }
    const Fr = tx.mac ? "mac" : tx.windows ? "win" : tx.linux ? "linux" : "key";

    function Xr(xx, Ex, Hx) {
      return Ex.altKey && (xx = "Alt-" + xx), Ex.ctrlKey && (xx = "Ctrl-" + xx), Ex.metaKey && (xx = "Meta-" + xx), !1 !== Hx && Ex.shiftKey && (xx = "Shift-" + xx), xx
    }
    const qr = Kx.w.default(br.domEventHandlers({
        keydown: (xx, Ex) => Mr(Ir(Ex.state), xx, Ex, "editor")
      })),
      gr = Kx.s.define({
        enables: qr
      }),
      Vr = new WeakMap;

    function Ir(xx) {
      let Ex = xx.facet(gr),
        Hx = Vr.get(Ex);
      return Hx || Vr.set(Ex, Hx = function(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Fr,
          Hx = Object.create(null),
          Kx = Object.create(null),
          rx = (xx, Ex) => {
            let Hx = Kx[xx];
            if (null == Hx) Kx[xx] = Ex;
            else if (Hx != Ex) throw new Error("Key binding " + xx + " is used both as a regular binding and as a multi-stroke prefix")
          },
          vx = (xx, Kx, vx, Bx, ox) => {
            var fx, cx;
            let Tx = Hx[xx] || (Hx[xx] = Object.create(null)),
              px = Kx.split(/ (?!$)/).map((xx => function(xx, Ex) {
                const Hx = xx.split(/-(?!$)/);
                let Kx, rx, vx, Bx, ox = Hx[Hx.length - 1];
                "Space" == ox && (ox = " ");
                for (let fx = 0; fx < Hx.length - 1; ++fx) {
                  const xx = Hx[fx];
                  if (/^(cmd|meta|m)$/i.test(xx)) Bx = !0;
                  else if (/^a(lt)?$/i.test(xx)) Kx = !0;
                  else if (/^(c|ctrl|control)$/i.test(xx)) rx = !0;
                  else if (/^s(hift)?$/i.test(xx)) vx = !0;
                  else {
                    if (!/^mod$/i.test(xx)) throw new Error("Unrecognized modifier name: " + xx);
                    "mac" == Ex ? Bx = !0 : rx = !0
                  }
                }
                return Kx && (ox = "Alt-" + ox), rx && (ox = "Ctrl-" + ox), Bx && (ox = "Meta-" + ox), vx && (ox = "Shift-" + ox), ox
              }(xx, Ex)));
            for (let Ex = 1; Ex < px.length; Ex++) {
              let Hx = px.slice(0, Ex).join(" ");
              rx(Hx, !0), Tx[Hx] || (Tx[Hx] = {
                preventDefault: !0,
                stopPropagation: !1,
                run: [Ex => {
                  let Kx = yr = {
                    view: Ex,
                    prefix: Hx,
                    scope: xx
                  };
                  return setTimeout((() => {
                    yr == Kx && (yr = null)
                  }), Ur), !0
                }]
              })
            }
            let hx = px.join(" ");
            rx(hx, !1);
            let Px = Tx[hx] || (Tx[hx] = {
              preventDefault: !1,
              stopPropagation: !1,
              run: (null === (cx = null === (fx = Tx._any) || void 0 === fx ? void 0 : fx.run) || void 0 === cx ? void 0 : cx.slice()) || []
            });
            vx && Px.run.push(vx), Bx && (Px.preventDefault = !0), ox && (Px.stopPropagation = !0)
          };
        for (let Bx of xx) {
          let xx = Bx.scope ? Bx.scope.split(" ") : ["editor"];
          if (Bx.any)
            for (let Ex of xx) {
              let xx = Hx[Ex] || (Hx[Ex] = Object.create(null));
              xx._any || (xx._any = {
                preventDefault: !1,
                stopPropagation: !1,
                run: []
              });
              let {
                any: Kx
              } = Bx;
              for (let Ex in xx) xx[Ex].run.push((xx => Kx(xx, kr)))
            }
          let Kx = Bx[Ex] || Bx.key;
          if (Kx)
            for (let Ex of xx) vx(Ex, Kx, Bx.run, Bx.preventDefault, Bx.stopPropagation), Bx.shift && vx(Ex, "Shift-" + Kx, Bx.shift, Bx.preventDefault, Bx.stopPropagation)
        }
        return Hx
      }(Ex.reduce(((xx, Ex) => xx.concat(Ex)), []))), Hx
    }

    function lr(xx, Ex, Hx) {
      return Mr(Ir(xx.state), Ex, xx, Hx)
    }
    let yr = null;
    const Ur = 4e3;
    let kr = null;

    function Mr(xx, Ex, Hx, rx) {
      kr = Ex;
      let cx = function(xx) {
          var Ex = !(ox && xx.metaKey && xx.shiftKey && !xx.ctrlKey && !xx.altKey || fx && xx.shiftKey && xx.key && 1 == xx.key.length || "Unidentified" == xx.key) && xx.key || (xx.shiftKey ? Bx : vx)[xx.keyCode] || xx.key || "Unidentified";
          return "Esc" == Ex && (Ex = "Escape"), "Del" == Ex && (Ex = "Delete"), "Left" == Ex && (Ex = "ArrowLeft"), "Up" == Ex && (Ex = "ArrowUp"), "Right" == Ex && (Ex = "ArrowRight"), "Down" == Ex && (Ex = "ArrowDown"), Ex
        }(Ex),
        Tx = (0, Kx.Y)(cx, 0),
        px = (0, Kx.ab)(Tx) == cx.length && " " != cx,
        hx = "",
        Px = !1,
        Zx = !1,
        jx = !1;
      yr && yr.view == Hx && yr.scope == rx && (hx = yr.prefix + " ", PK.indexOf(Ex.keyCode) < 0 && (Zx = !0, yr = null));
      let Yx, Sx, dx = new Set,
        Gx = xx => {
          if (xx) {
            for (let Ex of xx.run)
              if (!dx.has(Ex) && (dx.add(Ex), Ex(Hx))) return xx.stopPropagation && (jx = !0), !0;
            xx.preventDefault && (xx.stopPropagation && (jx = !0), Zx = !0)
          }
          return !1
        },
        ux = xx[rx];
      return ux && (Gx(ux[hx + Xr(cx, Ex, !px)]) ? Px = !0 : !px || !(Ex.altKey || Ex.metaKey || Ex.ctrlKey) || tx.windows && Ex.ctrlKey && Ex.altKey || tx.mac && Ex.altKey && !Ex.ctrlKey && !Ex.metaKey || !(Yx = vx[Ex.keyCode]) || Yx == cx ? px && Ex.shiftKey && Gx(ux[hx + Xr(cx, Ex, !0)]) && (Px = !0) : (Gx(ux[hx + Xr(Yx, Ex, !0)]) || Ex.shiftKey && (Sx = Bx[Ex.keyCode]) != cx && Sx != Yx && Gx(ux[hx + Xr(Sx, Ex, !1)])) && (Px = !0), !Px && Gx(ux._any) && (Px = !0)), Zx && (Px = !0), Px && jx && Ex.stopPropagation(), kr = null, Px
    }
    class Jr {
      constructor(xx, Ex, Hx, Kx, rx) {
        this.className = xx, this.left = Ex, this.top = Hx, this.width = Kx, this.height = rx
      }
      draw() {
        let xx = document.createElement("div");
        return xx.className = this.className, this.adjust(xx), xx
      }
      update(xx, Ex) {
        return Ex.className == this.className && (this.adjust(xx), !0)
      }
      adjust(xx) {
        xx.style.left = this.left + "px", xx.style.top = this.top + "px", null != this.width && (xx.style.width = this.width + "px"), xx.style.height = this.height + "px"
      }
      eq(xx) {
        return this.left == xx.left && this.top == xx.top && this.width == xx.width && this.height == xx.height && this.className == xx.className
      }
      static forRange(xx, Ex, Hx) {
        if (Hx.empty) {
          let Kx = xx.coordsAtPos(Hx.head, Hx.assoc || 1);
          if (!Kx) return [];
          let rx = er(xx);
          return [new Jr(Ex, Kx.left - rx.left, Kx.top - rx.top, null, Kx.bottom - Kx.top)]
        }
        return function(xx, Ex, Hx) {
          if (Hx.to <= xx.viewport.from || Hx.from >= xx.viewport.to) return [];
          let Kx = Math.max(Hx.from, xx.viewport.from),
            rx = Math.min(Hx.to, xx.viewport.to),
            vx = xx.textDirection == cE.LTR,
            Bx = xx.contentDOM,
            ox = Bx.getBoundingClientRect(),
            fx = er(xx),
            cx = Bx.querySelector(".cm-line"),
            Tx = cx && window.getComputedStyle(cx),
            px = ox.left + (Tx ? parseInt(Tx.paddingLeft) + Math.min(0, parseInt(Tx.textIndent)) : 0),
            hx = ox.right - (Tx ? parseInt(Tx.paddingRight) : 0),
            Px = JH(xx, Kx, 1),
            Zx = JH(xx, rx, -1),
            jx = Px.type == Fx.Text ? Px : null,
            Yx = Zx.type == Fx.Text ? Zx : null;
          jx && (xx.lineWrapping || Px.widgetLineBreaks) && (jx = mr(xx, Kx, 1, jx));
          Yx && (xx.lineWrapping || Zx.widgetLineBreaks) && (Yx = mr(xx, rx, -1, Yx));
          if (jx && Yx && jx.from == Yx.from && jx.to == Yx.to) return dx(Gx(Hx.from, Hx.to, jx));
          {
            let Ex = jx ? Gx(Hx.from, null, jx) : ux(Px, !1),
              Kx = Yx ? Gx(null, Hx.to, Yx) : ux(Zx, !0),
              rx = [];
            return (jx || Px).to < (Yx || Zx).from - (jx && Yx ? 1 : 0) || Px.widgetLineBreaks > 1 && Ex.bottom + xx.defaultLineHeight / 2 < Kx.top ? rx.push(Sx(px, Ex.bottom, hx, Kx.top)) : Ex.bottom < Kx.top && xx.elementAtHeight((Ex.bottom + Kx.top) / 2).type == Fx.Text && (Ex.bottom = Kx.top = (Ex.bottom + Kx.top) / 2), dx(Ex).concat(rx).concat(dx(Kx))
          }

          function Sx(xx, Hx, Kx, rx) {
            return new Jr(Ex, xx - fx.left, Hx - fx.top, Math.max(0, Kx - xx), rx - Hx)
          }

          function dx(xx) {
            let {
              top: Ex,
              bottom: Hx,
              horizontal: Kx
            } = xx, rx = [];
            for (let vx = 0; vx < Kx.length; vx += 2) rx.push(Sx(Kx[vx], Ex, Kx[vx + 1], Hx));
            return rx
          }

          function Gx(Ex, Hx, Kx) {
            let rx = 1e9,
              Bx = -1e9,
              ox = [];

            function fx(Ex, Hx, fx, cx, Tx) {
              let Px = xx.coordsAtPos(Ex, Ex == Kx.to ? -2 : 2),
                Zx = xx.coordsAtPos(fx, fx == Kx.from ? 2 : -2);
              Px && Zx && (rx = Math.min(Px.top, Zx.top, rx), Bx = Math.max(Px.bottom, Zx.bottom, Bx), Tx == cE.LTR ? ox.push(vx && Hx ? px : Px.left, vx && cx ? hx : Zx.right) : ox.push(!vx && cx ? px : Zx.left, !vx && Hx ? hx : Px.right))
            }
            let cx = null !== Ex && void 0 !== Ex ? Ex : Kx.from,
              Tx = null !== Hx && void 0 !== Hx ? Hx : Kx.to;
            for (let vx of xx.crx)
              if (vx.to > cx && vx.from < Tx)
                for (let Kx = Math.max(vx.from, cx), rx = Math.min(vx.to, Tx);;) {
                  let vx = xx.state.doc.lineAt(Kx);
                  for (let Bx of xx.bidiSpans(vx)) {
                    let xx = Bx.from + vx.from,
                      ox = Bx.to + vx.from;
                    if (xx >= rx) break;
                    ox > Kx && fx(Math.max(xx, Kx), null == Ex && xx <= cx, Math.min(ox, rx), null == Hx && ox >= Tx, Bx.dir)
                  }
                  if (Kx = vx.to + 1, Kx >= rx) break
                }
            return 0 == ox.length && fx(cx, null == Ex, Tx, null == Hx, xx.textDirection), {
              top: rx,
              bottom: Bx,
              horizontal: ox
            }
          }

          function ux(xx, Ex) {
            let Hx = ox.top + (Ex ? xx.top : xx.bottom);
            return {
              top: Hx,
              bottom: Hx,
              horizontal: []
            }
          }
        }(xx, Ex, Hx)
      }
    }

    function er(xx) {
      let Ex = xx.scrollDOM.getBoundingClientRect();
      return {
        left: (xx.textDirection == cE.LTR ? Ex.left : Ex.right - xx.scrollDOM.clientWidth * xx.scaleX) - xx.scrollDOM.scrollLeft * xx.scaleX,
        top: Ex.top - xx.scrollDOM.scrollTop * xx.scaleY
      }
    }

    function mr(xx, Ex, Hx, Kx) {
      let rx = xx.coordsAtPos(Ex, 2 * Hx);
      if (!rx) return Kx;
      let vx = xx.dom.getBoundingClientRect(),
        Bx = (rx.top + rx.bottom) / 2,
        ox = xx.posAtCoords({
          x: vx.left + 1,
          y: Bx
        }),
        fx = xx.posAtCoords({
          x: vx.right - 1,
          y: Bx
        });
      return null == ox || null == fx ? Kx : {
        from: Math.max(Kx.from, Math.min(ox, fx)),
        to: Math.min(Kx.to, Math.max(ox, fx))
      }
    }
    class Lr {
      constructor(xx, Ex) {
        this.view = xx, this.layer = Ex, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
          read: this.measure.bind(this),
          write: this.draw.bind(this)
        }, this.dom = xx.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), Ex.above && this.dom.classList.add("cm-layer-above"), Ex.class && this.dom.classList.add(Ex.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this.setOrder(xx.state), xx.requestMeasure(this.measureReq), Ex.mount && Ex.mount(this.dom, xx)
      }
      update(xx) {
        xx.startState.facet(Or) != xx.state.facet(Or) && this.setOrder(xx.state), (this.layer.update(xx, this.dom) || xx.geometryChanged) && (this.scale(), xx.view.requestMeasure(this.measureReq))
      }
      docViewUpdate(xx) {
        !1 !== this.layer.updateOnDocViewUpdate && xx.requestMeasure(this.measureReq)
      }
      setOrder(xx) {
        let Ex = 0,
          Hx = xx.facet(Or);
        for (; Ex < Hx.length && Hx[Ex] != this.layer;) Ex++;
        this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - Ex)
      }
      measure() {
        return this.layer.markers(this.view)
      }
      scale() {
        let {
          scaleX: xx,
          scaleY: Ex
        } = this.view;
        xx == this.scaleX && Ex == this.scaleY || (this.scaleX = xx, this.scaleY = Ex, this.dom.style.transform = `scale(${1/xx}, ${1/Ex})`)
      }
      draw(xx) {
        if (xx.length != this.drawn.length || xx.some(((xx, Ex) => {
            return Hx = xx, Kx = this.drawn[Ex], !(Hx.constructor == Kx.constructor && Hx.eq(Kx));
            var Hx, Kx
          }))) {
          let Ex = this.dom.firstChild,
            Hx = 0;
          for (let Kx of xx) Kx.update && Ex && Kx.constructor && this.drawn[Hx].constructor && Kx.update(Ex, this.drawn[Hx]) ? (Ex = Ex.nextSibling, Hx++) : this.dom.insertBefore(Kx.draw(), Ex);
          for (; Ex;) {
            let xx = Ex.nextSibling;
            Ex.remove(), Ex = xx
          }
          this.drawn = xx, tx.webkit && (this.dom.style.display = this.dom.firstChild ? "" : "none")
        }
      }
      destroy() {
        this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove()
      }
    }
    const Or = Kx.s.define();

    function Wr(xx) {
      return [zE.define((Ex => new Lr(Ex, xx))), Or.of(xx)]
    }
    const ir = Kx.s.define({
      combine: xx => (0, Kx.bb)(xx, {
        cursorBlinkRate: 1200,
        drawRangeCursor: !0,
        iosSelectionHandles: !0
      }, {
        cursorBlinkRate: (xx, Ex) => Math.min(xx, Ex),
        drawRangeCursor: (xx, Ex) => xx || Ex
      })
    });

    function zr() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [ir.of(xx), Cr, xv, Ev, kE.of(!0)]
    }

    function Nr(xx) {
      return xx.startState.facet(ir) != xx.state.facet(ir)
    }
    const Cr = Wr({
      above: !0,
      markers(xx) {
        let {
          state: Ex
        } = xx, Hx = Ex.facet(ir), rx = [];
        for (let vx of Ex.selection.Ph) {
          let Bx = vx == Ex.selection.main;
          if (vx.empty || Hx.drawRangeCursor && !(Bx && tx.ios && Hx.iosSelectionHandles)) {
            let Ex = Bx ? "cm-cursor cm-cursor-primary" : "cm-cursor cm-cursor-secondary",
              Hx = vx.empty ? vx : Kx.o.cursor(vx.head, vx.assoc);
            for (let Kx of Jr.forRange(xx, Ex, Hx)) rx.push(Kx)
          }
        }
        return rx
      },
      update(xx, Ex) {
        xx.transactions.some((xx => xx.selection)) && (Ex.style.animationName = "cm-blink" == Ex.style.animationName ? "cm-blink2" : "cm-blink");
        let Hx = Nr(xx);
        return Hx && sr(xx.state, Ex), xx.docChanged || xx.selectionSet || Hx
      },
      mount(xx, Ex) {
        sr(Ex.state, xx)
      },
      class: "cm-cursorLayer"
    });

    function sr(xx, Ex) {
      Ex.style.animationDuration = xx.facet(ir).cursorBlinkRate + "ms"
    }
    const xv = Wr({
        above: !1,
        markers(xx) {
          let Ex = [],
            {
              main: Hx,
              Ph: rx
            } = xx.state.selection;
          for (let Kx of rx)
            if (!Kx.empty)
              for (let Hx of Jr.forRange(xx, "cm-selectionBackground", Kx)) Ex.push(Hx);
          if (tx.ios && !Hx.empty && xx.state.facet(ir).iosSelectionHandles) {
            for (let rx of Jr.forRange(xx, "cm-selectionHandle cm-selectionHandle-start", Kx.o.cursor(Hx.from, 1))) Ex.push(rx);
            for (let rx of Jr.forRange(xx, "cm-selectionHandle cm-selectionHandle-end", Kx.o.cursor(Hx.to, 1))) Ex.push(rx)
          }
          return Ex
        },
        update: (xx, Ex) => xx.docChanged || xx.selectionSet || xx.viewportChanged || Nr(xx),
        class: "cm-selectionLayer"
      }),
      Ev = Kx.w.highest(br.theme({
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
      Hv = Kx.L.define({
        map: (xx, Ex) => null == xx ? null : Ex.mapPos(xx)
      }),
      Kv = Kx.P.define({
        create: () => null,
        update: (xx, Ex) => (null != xx && (xx = Ex.changes.mapPos(xx)), Ex.effects.reduce(((xx, Ex) => Ex.is(Hv) ? Ex.value : xx), xx))
      }),
      rv = zE.fromClass(class {
        constructor(xx) {
          this.view = xx, this.cursor = null, this.measureReq = {
            read: this.readPos.bind(this),
            write: this.drawCursor.bind(this)
          }
        }
        update(xx) {
          var Ex;
          let Hx = xx.state.field(Kv);
          null == Hx ? null != this.cursor && (null === (Ex = this.cursor) || void 0 === Ex || Ex.remove(), this.cursor = null) : (this.cursor || (this.cursor = this.view.scrollDOM.appendChild(document.createElement("div")), this.cursor.className = "cm-dropCursor"), (xx.startState.field(Kv) != Hx || xx.docChanged || xx.geometryChanged) && this.view.requestMeasure(this.measureReq))
        }
        readPos() {
          let {
            view: xx
          } = this, Ex = xx.state.field(Kv), Hx = null != Ex && xx.coordsAtPos(Ex);
          if (!Hx) return null;
          let Kx = xx.scrollDOM.getBoundingClientRect();
          return {
            left: Hx.left - Kx.left + xx.scrollDOM.scrollLeft * xx.scaleX,
            top: Hx.top - Kx.top + xx.scrollDOM.scrollTop * xx.scaleY,
            height: Hx.bottom - Hx.top
          }
        }
        drawCursor(xx) {
          if (this.cursor) {
            let {
              scaleX: Ex,
              scaleY: Hx
            } = this.view;
            xx ? (this.cursor.style.left = xx.left / Ex + "px", this.cursor.style.top = xx.top / Hx + "px", this.cursor.style.height = xx.height / Hx + "px") : this.cursor.style.left = "-100000px"
          }
        }
        destroy() {
          this.cursor && this.cursor.remove()
        }
        setDropPos(xx) {
          this.view.state.field(Kv) != xx && this.view.dispatch({
            effects: Hv.of(xx)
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

    function vv() {
      return [Kv, rv]
    }

    function Bv(xx, Ex, Hx, Kx, rx) {
      Ex.lastIndex = 0;
      for (let vx, Bx = xx.iterRange(Hx, Kx), ox = Hx; !Bx.next().done; ox += Bx.value.length)
        if (!Bx.lineBreak)
          for (; vx = Ex.exec(Bx.value);) rx(ox + vx.index, vx)
    }
    class ov {
      constructor(xx) {
        const {
          regexp: Ex,
          decoration: Hx,
          decorate: Kx,
          boundary: rx,
          maxLength: vx = 1e3
        } = xx;
        if (!Ex.global) throw new RangeError("The regular expression given to MatchDecorator should have its 'g' flag set");
        if (this.regexp = Ex, Kx) this.addMatch = (xx, Ex, Hx, rx) => Kx(rx, Hx, Hx + xx[0].length, xx, Ex);
        else if ("function" == typeof Hx) this.addMatch = (xx, Ex, Kx, rx) => {
          let vx = Hx(xx, Ex, Kx);
          vx && rx(Kx, Kx + xx[0].length, vx)
        };
        else {
          if (!Hx) throw new RangeError("Either 'decorate' or 'decoration' should be provided to MatchDecorator");
          this.addMatch = (xx, Ex, Kx, rx) => rx(Kx, Kx + xx[0].length, Hx)
        }
        this.boundary = rx, this.maxLength = vx
      }
      createDeco(xx) {
        let Ex = new Kx.A,
          Hx = Ex.add.bind(Ex);
        for (let {
            from: Kx,
            to: rx
          }
          of
          function(xx, Ex) {
            let Hx = xx.crx;
            if (1 == Hx.length && Hx[0].from == xx.viewport.from && Hx[0].to == xx.viewport.to) return Hx;
            let Kx = [];
            for (let {
                from: rx,
                to: vx
              }
              of Hx) rx = Math.max(xx.state.doc.lineAt(rx).from, rx - Ex), vx = Math.min(xx.state.doc.lineAt(vx).to, vx + Ex), Kx.length && Kx[Kx.length - 1].to >= rx ? Kx[Kx.length - 1].to = vx : Kx.push({
              from: rx,
              to: vx
            });
            return Kx
          }(xx, this.maxLength)) Bv(xx.state.doc, this.regexp, Kx, rx, ((Ex, Kx) => this.addMatch(Kx, xx, Ex, Hx)));
        return Ex.finish()
      }
      updateDeco(xx, Ex) {
        let Hx = 1e9,
          Kx = -1;
        return xx.docChanged && xx.changes.iterChanges(((Ex, rx, vx, Bx) => {
          Bx >= xx.view.viewport.from && vx <= xx.view.viewport.to && (Hx = Math.min(vx, Hx), Kx = Math.max(Bx, Kx))
        })), xx.viewportMoved || Kx - Hx > 1e3 ? this.createDeco(xx.view) : Kx > -1 ? this.updateRange(xx.view, Ex.map(xx.changes), Hx, Kx) : Ex
      }
      updateRange(xx, Ex, Hx, Kx) {
        for (let rx of xx.crx) {
          let vx = Math.max(rx.from, Hx),
            Bx = Math.min(rx.to, Kx);
          if (Bx >= vx) {
            let Hx = xx.state.doc.lineAt(vx),
              Kx = Hx.to < Bx ? xx.state.doc.lineAt(Bx) : Hx,
              ox = Math.max(rx.from, Hx.from),
              fx = Math.min(rx.to, Kx.to);
            if (this.boundary) {
              for (; vx > Hx.from; vx--)
                if (this.boundary.test(Hx.text[vx - 1 - Hx.from])) {
                  ox = vx;
                  break
                } for (; Bx < Kx.to; Bx++)
                if (this.boundary.test(Kx.text[Bx - Kx.from])) {
                  fx = Bx;
                  break
                }
            }
            let cx, Tx = [],
              px = (xx, Ex, Hx) => Tx.push(Hx.range(xx, Ex));
            if (Hx == Kx)
              for (this.regexp.lastIndex = ox - Hx.from;
                (cx = this.regexp.exec(Hx.text)) && cx.index < fx - Hx.from;) this.addMatch(cx, xx, cx.index + Hx.from, px);
            else Bv(xx.state.doc, this.regexp, ox, fx, ((Ex, Hx) => this.addMatch(Hx, xx, Ex, px)));
            Ex = Ex.update({
              filterFrom: ox,
              filterTo: fx,
              filter: (xx, Ex) => xx < ox || Ex > fx,
              add: Tx
            })
          }
        }
        return Ex
      }
    }
    const fv = null != /x/.unicode ? "gu" : "g",
      cv = new RegExp("[\0-\b\n-\x1f\x7f-\x9f\xad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]", fv),
      Tv = {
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
    let pv = null;
    const hv = Kx.s.define({
      combine(xx) {
        let Ex = (0, Kx.bb)(xx, {
          render: null,
          specialChars: cv,
          addSpecialChars: null
        });
        return (Ex.replaceTabs = ! function() {
          var xx;
          if (null == pv && "undefined" != typeof document && document.body) {
            let Ex = document.body.style;
            pv = null != (null !== (xx = Ex.tabSize) && void 0 !== xx ? xx : Ex.MozTabSize)
          }
          return pv || !1
        }()) && (Ex.specialChars = new RegExp("\t|" + Ex.specialChars.source, fv)), Ex.addSpecialChars && (Ex.specialChars = new RegExp(Ex.specialChars.source + "|" + Ex.addSpecialChars.source, fv)), Ex
      }
    });

    function Pv() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [hv.of(xx), Zv || (Zv = zE.fromClass(class {
        constructor(xx) {
          this.view = xx, this.mK = Xx.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(xx.state.facet(hv)), this.mK = this.decorator.createDeco(xx)
        }
        makeDecorator(xx) {
          return new ov({
            regexp: xx.specialChars,
            decoration: (Ex, Hx, rx) => {
              let {
                doc: vx
              } = Hx.state, Bx = (0, Kx.Y)(Ex[0], 0);
              if (9 == Bx) {
                let xx = vx.lineAt(rx),
                  Ex = Hx.state.tabSize,
                  Bx = (0, Kx.fb)(xx.text, Ex, rx - xx.from);
                return Xx.replace({
                  widget: new Yv((Ex - Bx % Ex) * this.view.defaultCharacterWidth / this.view.scaleX)
                })
              }
              return this.decorationCache[Bx] || (this.decorationCache[Bx] = Xx.replace({
                widget: new jv(xx, Bx)
              }))
            },
            boundary: xx.replaceTabs ? void 0 : /[^]/
          })
        }
        update(xx) {
          let Ex = xx.state.facet(hv);
          xx.startState.facet(hv) != Ex ? (this.decorator = this.makeDecorator(Ex), this.mK = this.decorator.createDeco(xx.view)) : this.mK = this.decorator.updateDeco(xx, this.mK)
        }
      }, {
        mK: xx => xx.mK
      }))]
    }
    let Zv = null;
    class jv extends Dx {
      constructor(xx, Ex) {
        super(), this.options = xx, this.code = Ex
      }
      eq(xx) {
        return xx.code == this.code
      }
      toDOM(xx) {
        let Ex = function(xx) {
            return xx >= 32 ? "\u2022" : 10 == xx ? "\u2424" : String.fromCharCode(9216 + xx)
          }(this.code),
          Hx = xx.state.phrase("Control character") + " " + (Tv[this.code] || "0x" + this.code.toString(16)),
          Kx = this.options.render && this.options.render(this.code, Hx, Ex);
        if (Kx) return Kx;
        let rx = document.createElement("span");
        return rx.textContent = Ex, rx.title = Hx, rx.setAttribute("aria-label", Hx), rx.className = "cm-specialChar", rx
      }
      ignoreEvent() {
        return !1
      }
    }
    class Yv extends Dx {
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

    function Sv() {
      return Gv
    }
    const dv = Xx.line({
        class: "cm-activeLine"
      }),
      Gv = zE.fromClass(class {
        constructor(xx) {
          this.mK = this.getDeco(xx)
        }
        update(xx) {
          (xx.docChanged || xx.selectionSet) && (this.mK = this.getDeco(xx.view))
        }
        getDeco(xx) {
          let Ex = -1,
            Hx = [];
          for (let Kx of xx.state.selection.Ph) {
            let rx = xx.lineBlockAt(Kx.head);
            rx.from > Ex && (Hx.push(dv.range(rx.from)), Ex = rx.from)
          }
          return Xx.set(Hx)
        }
      }, {
        mK: xx => xx.mK
      });
    class uv extends Dx {
      constructor(xx) {
        super(), this.content = xx
      }
      toDOM(xx) {
        let Ex = document.createElement("span");
        return Ex.className = "cm-placeholder", Ex.style.pointerEvents = "none", Ex.appendChild("string" == typeof this.content ? document.createTextNode(this.content) : "function" == typeof this.content ? this.content(xx) : this.content.cloneNode(!0)), Ex.setAttribute("aria-hidden", "true"), Ex
      }
      coordsAt(xx) {
        let Ex = xx.firstChild ? Jx(xx.firstChild) : [];
        if (!Ex.length) return null;
        let Hx = window.getComputedStyle(xx.parentNode),
          Kx = ix(Ex[0], "rtl" != Hx.direction),
          rx = parseInt(Hx.lineHeight);
        return Kx.bottom - Kx.top > 1.5 * rx ? {
          left: Kx.left,
          right: Kx.right,
          top: Kx.top,
          bottom: Kx.top + rx
        } : Kx
      }
      ignoreEvent() {
        return !1
      }
    }

    function av(xx) {
      let Ex = zE.fromClass(class {
        constructor(Ex) {
          this.view = Ex, this.placeholder = xx ? Xx.set([Xx.widget({
            widget: new uv(xx),
            side: 1
          }).range(0)]) : Xx.none
        }
        get mK() {
          return this.view.state.doc.length ? Xx.none : this.placeholder
        }
      }, {
        mK: xx => xx.mK
      });
      return "string" == typeof xx ? [Ex, br.contentAttributes.of({
        "aria-placeholder": xx
      })] : Ex
    }
    const Rv = 2e3;

    function tv(xx, Ex) {
      let Hx = xx.posAtCoords({
          x: Ex.clientX,
          y: Ex.clientY
        }, !1),
        rx = xx.state.doc.lineAt(Hx),
        vx = Hx - rx.from,
        Bx = vx > Rv ? -1 : vx == rx.length ? function(xx, Ex) {
          let Hx = xx.coordsAtPos(xx.viewport.from);
          return Hx ? Math.round(Math.abs((Hx.left - Ex) / xx.defaultCharacterWidth)) : -1
        }(xx, Ex.clientX) : (0, Kx.fb)(rx.text, xx.state.tabSize, Hx - rx.from);
      return {
        line: rx.number,
        col: Bx,
        off: vx
      }
    }

    function Av(xx, Ex) {
      let Hx = tv(xx, Ex),
        rx = xx.state.selection;
      return Hx ? {
        update(xx) {
          if (xx.docChanged) {
            let Ex = xx.changes.mapPos(xx.startState.doc.line(Hx.line).from),
              Kx = xx.state.doc.lineAt(Ex);
            Hx = {
              line: Kx.number,
              col: Hx.col,
              off: Math.min(Hx.off, Kx.length)
            }, rx = rx.map(xx.changes)
          }
        },
        get(Ex, vx, Bx) {
          let ox = tv(xx, Ex);
          if (!ox) return rx;
          let fx = function(xx, Ex, Hx) {
            let rx = Math.min(Ex.line, Hx.line),
              vx = Math.max(Ex.line, Hx.line),
              Bx = [];
            if (Ex.off > Rv || Hx.off > Rv || Ex.col < 0 || Hx.col < 0) {
              let ox = Math.min(Ex.off, Hx.off),
                fx = Math.max(Ex.off, Hx.off);
              for (let Ex = rx; Ex <= vx; Ex++) {
                let Hx = xx.doc.line(Ex);
                Hx.length <= fx && Bx.push(Kx.o.range(Hx.from + ox, Hx.to + fx))
              }
            } else {
              let ox = Math.min(Ex.col, Hx.col),
                fx = Math.max(Ex.col, Hx.col);
              for (let Ex = rx; Ex <= vx; Ex++) {
                let Hx = xx.doc.line(Ex),
                  rx = (0, Kx.kb)(Hx.text, ox, xx.tabSize, !0);
                if (rx < 0) Bx.push(Kx.o.cursor(Hx.to));
                else {
                  let Ex = (0, Kx.kb)(Hx.text, fx, xx.tabSize);
                  Bx.push(Kx.o.range(Hx.from + rx, Hx.from + Ex))
                }
              }
            }
            return Bx
          }(xx.state, Hx, ox);
          return fx.length ? Bx ? Kx.o.create(fx.concat(rx.Ph)) : Kx.o.create(fx) : rx
        }
      } : null
    }

    function bv(xx) {
      let Ex = (null === xx || void 0 === xx ? void 0 : xx.eventFilter) || (xx => xx.altKey && 0 == xx.button);
      return br.mouseSelectionStyle.of(((xx, Hx) => Ex(Hx) ? Av(xx, Hx) : null))
    }
    const Qv = {
        Alt: [18, xx => !!xx.altKey],
        Control: [17, xx => !!xx.ctrlKey],
        Shift: [16, xx => !!xx.shiftKey],
        Meta: [91, xx => !!xx.metaKey]
      },
      nv = {
        style: "cursor: crosshair"
      };

    function wv() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        [Ex, Hx] = Qv[xx.key || "Alt"],
        Kx = zE.fromClass(class {
          constructor(xx) {
            this.view = xx, this.isDown = !1
          }
          set(xx) {
            this.isDown != xx && (this.isDown = xx, this.view.update([]))
          }
        }, {
          eventObservers: {
            keydown(xx) {
              this.set(xx.keyCode == Ex || Hx(xx))
            },
            keyup(xx) {
              xx.keyCode != Ex && Hx(xx) || this.set(!1)
            },
            mousemove(xx) {
              this.set(Hx(xx))
            }
          }
        });
      return [Kx, br.contentAttributes.of((xx => {
        var Ex;
        return (null === (Ex = xx.plugin(Kx)) || void 0 === Ex ? void 0 : Ex.isDown) ? nv : null
      }))]
    }
    const Dv = "-10000px";
    class Fv {
      constructor(xx, Ex, Hx, Kx) {
        this.facet = Ex, this.createTooltipView = Hx, this.removeTooltipView = Kx, this.input = xx.state.facet(Ex), this.tooltips = this.input.filter((xx => xx));
        let rx = null;
        this.tooltipViews = this.tooltips.map((xx => rx = Hx(xx, rx)))
      }
      update(xx, Ex) {
        var Hx;
        let Kx = xx.state.facet(this.facet),
          rx = Kx.filter((xx => xx));
        if (Kx === this.input) {
          for (let Ex of this.tooltipViews) Ex.update && Ex.update(xx);
          return !1
        }
        let vx = [],
          Bx = Ex ? [] : null;
        for (let ox = 0; ox < rx.length; ox++) {
          let Hx = rx[ox],
            Kx = -1;
          if (Hx) {
            for (let xx = 0; xx < this.tooltips.length; xx++) {
              let Ex = this.tooltips[xx];
              Ex && Ex.create == Hx.create && (Kx = xx)
            }
            if (Kx < 0) vx[ox] = this.createTooltipView(Hx, ox ? vx[ox - 1] : null), Bx && (Bx[ox] = !!Hx.above);
            else {
              let Hx = vx[ox] = this.tooltipViews[Kx];
              Bx && (Bx[ox] = Ex[Kx]), Hx.update && Hx.update(xx)
            }
          }
        }
        for (let ox of this.tooltipViews) vx.indexOf(ox) < 0 && (this.removeTooltipView(ox), null === (Hx = ox.destroy) || void 0 === Hx || Hx.call(ox));
        return Ex && (Bx.forEach(((xx, Hx) => Ex[Hx] = xx)), Ex.length = Bx.length), this.input = Kx, this.tooltips = rx, this.tooltipViews = vx, !0
      }
    }

    function Xv(xx) {
      let Ex = xx.dom.ownerDocument.documentElement;
      return {
        top: 0,
        left: 0,
        bottom: Ex.clientHeight,
        right: Ex.clientWidth
      }
    }
    const qv = Kx.s.define({
        combine: xx => {
          var Ex, Hx, Kx;
          return {
            position: tx.ios ? "absolute" : (null === (Ex = xx.find((xx => xx.position))) || void 0 === Ex ? void 0 : Ex.position) || "fixed",
            parent: (null === (Hx = xx.find((xx => xx.parent))) || void 0 === Hx ? void 0 : Hx.parent) || null,
            tooltipSpace: (null === (Kx = xx.find((xx => xx.tooltipSpace))) || void 0 === Kx ? void 0 : Kx.tooltipSpace) || Xv
          }
        }
      }),
      gv = new WeakMap,
      Vv = zE.fromClass(class {
        constructor(xx) {
          this.view = xx, this.above = [], this.inView = !0, this.madeAbsolute = !1, this.lastTransaction = 0, this.measureTimeout = -1;
          let Ex = xx.state.facet(qv);
          this.position = Ex.position, this.parent = Ex.parent, this.classes = xx.themeClasses, this.createContainer(), this.measureReq = {
            read: this.readMeasure.bind(this),
            write: this.writeMeasure.bind(this),
            key: this
          }, this.resizeObserver = "function" == typeof ResizeObserver ? new ResizeObserver((() => this.measureSoon())) : null, this.manager = new Fv(xx, Uv, ((xx, Ex) => this.createTooltip(xx, Ex)), (xx => {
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
          let Ex = this.manager.update(xx, this.above);
          Ex && this.observeIntersection();
          let Hx = Ex || xx.geometryChanged,
            Kx = xx.state.facet(qv);
          if (Kx.position != this.position && !this.madeAbsolute) {
            this.position = Kx.position;
            for (let xx of this.manager.tooltipViews) xx.dom.style.position = this.position;
            Hx = !0
          }
          if (Kx.parent != this.parent) {
            this.parent && this.container.remove(), this.parent = Kx.parent, this.createContainer();
            for (let xx of this.manager.tooltipViews) this.container.appendChild(xx.dom);
            Hx = !0
          } else this.parent && this.view.themeClasses != this.classes && (this.classes = this.container.className = this.view.themeClasses);
          Hx && this.maybeMeasure()
        }
        createTooltip(xx, Ex) {
          let Hx = xx.create(this.view),
            Kx = Ex ? Ex.dom : null;
          if (Hx.dom.classList.add("cm-tooltip"), xx.arrow && !Hx.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")) {
            let xx = document.createElement("div");
            xx.className = "cm-tooltip-arrow", Hx.dom.appendChild(xx)
          }
          return Hx.dom.style.position = this.position, Hx.dom.style.top = Dv, Hx.dom.style.left = "0px", this.container.insertBefore(Hx.dom, Kx), Hx.mount && Hx.mount(this.view), this.resizeObserver && this.resizeObserver.observe(Hx.dom), Hx
        }
        destroy() {
          var xx, Ex, Hx;
          this.view.win.removeEventListener("resize", this.measureSoon);
          for (let Kx of this.manager.tooltipViews) Kx.dom.remove(), null === (xx = Kx.destroy) || void 0 === xx || xx.call(Kx);
          this.parent && this.container.remove(), null === (Ex = this.resizeObserver) || void 0 === Ex || Ex.disconnect(), null === (Hx = this.intersectionObserver) || void 0 === Hx || Hx.disconnect(), clearTimeout(this.measureTimeout)
        }
        readMeasure() {
          let xx = 1,
            Ex = 1,
            Hx = !1;
          if ("fixed" == this.position && this.manager.tooltipViews.length) {
            let {
              dom: xx
            } = this.manager.tooltipViews[0];
            if (tx.safari) {
              let Ex = xx.getBoundingClientRect();
              Hx = Math.abs(Ex.top + 1e4) > 1 || Math.abs(Ex.left) > 1
            } else Hx = !!xx.offsetParent && xx.offsetParent != this.container.ownerDocument.body
          }
          if (Hx || "absolute" == this.position)
            if (this.parent) {
              let Hx = this.parent.getBoundingClientRect();
              Hx.width && Hx.height && (xx = Hx.width / this.parent.offsetWidth, Ex = Hx.height / this.parent.offsetHeight)
            } else({
              scaleX: xx,
              scaleY: Ex
            } = this.view.viewState);
          let Kx = this.view.scrollDOM.getBoundingClientRect(),
            rx = oH(this.view);
          return {
            visible: {
              left: Kx.left + rx.left,
              top: Kx.top + rx.top,
              right: Kx.right - rx.right,
              bottom: Kx.bottom - rx.bottom
            },
            parent: this.parent ? this.container.getBoundingClientRect() : this.view.dom.getBoundingClientRect(),
            pos: this.manager.tooltips.map(((xx, Ex) => {
              let Hx = this.manager.tooltipViews[Ex];
              return Hx.getCoords ? Hx.getCoords(xx.pos) : this.view.coordsAtPos(xx.pos)
            })),
            size: this.manager.tooltipViews.map((xx => {
              let {
                dom: Ex
              } = xx;
              return Ex.getBoundingClientRect()
            })),
            space: this.view.state.facet(qv).tooltipSpace(this.view),
            scaleX: xx,
            scaleY: Ex,
            makeAbsolute: Hx
          }
        }
        writeMeasure(xx) {
          var Ex;
          if (xx.makeAbsolute) {
            this.madeAbsolute = !0, this.position = "absolute";
            for (let xx of this.manager.tooltipViews) xx.dom.style.position = "absolute"
          }
          let {
            visible: Hx,
            space: Kx,
            scaleX: rx,
            scaleY: vx
          } = xx, Bx = [];
          for (let ox = 0; ox < this.manager.tooltips.length; ox++) {
            let fx = this.manager.tooltips[ox],
              cx = this.manager.tooltipViews[ox],
              {
                dom: Tx
              } = cx,
              px = xx.pos[ox],
              hx = xx.size[ox];
            if (!px || !1 !== fx.clip && (px.bottom <= Math.max(Hx.top, Kx.top) || px.top >= Math.min(Hx.bottom, Kx.bottom) || px.right < Math.max(Hx.left, Kx.left) - .1 || px.left > Math.min(Hx.right, Kx.right) + .1)) {
              Tx.style.top = Dv;
              continue
            }
            let Px = fx.arrow ? cx.dom.querySelector(".cm-tooltip-arrow") : null,
              Zx = Px ? 7 : 0,
              jx = hx.right - hx.left,
              Yx = null !== (Ex = gv.get(cx)) && void 0 !== Ex ? Ex : hx.bottom - hx.top,
              Sx = cx.offset || yv,
              dx = this.view.textDirection == cE.LTR,
              Gx = hx.width > Kx.right - Kx.left ? dx ? Kx.left : Kx.right - hx.width : dx ? Math.max(Kx.left, Math.min(px.left - (Px ? 14 : 0) + Sx.x, Kx.right - jx)) : Math.min(Math.max(Kx.left, px.left - jx + (Px ? 14 : 0) - Sx.x), Kx.right - jx),
              ux = this.above[ox];
            !fx.strictSide && (ux ? px.top - Yx - Zx - Sx.y < Kx.top : px.bottom + Yx + Zx + Sx.y > Kx.bottom) && ux == Kx.bottom - px.bottom > px.top - Kx.top && (ux = this.above[ox] = !ux);
            let ax = (ux ? px.top - Kx.top : Kx.bottom - px.bottom) - Zx;
            if (ax < Yx && !1 !== cx.resize) {
              if (ax < this.view.defaultLineHeight) {
                Tx.style.top = Dv;
                continue
              }
              gv.set(cx, Yx), Tx.style.height = (Yx = ax) / vx + "px"
            } else Tx.style.height && (Tx.style.height = "");
            let Rx = ux ? px.top - Yx - Zx - Sx.y : px.bottom + Zx + Sx.y,
              tx = Gx + jx;
            if (!0 !== cx.overlap)
              for (let xx of Bx) xx.left < tx && xx.right > Gx && xx.top < Rx + Yx && xx.bottom > Rx && (Rx = ux ? xx.top - Yx - 2 - Zx : xx.bottom + Zx + 2);
            if ("absolute" == this.position ? (Tx.style.top = (Rx - xx.parent.top) / vx + "px", Iv(Tx, (Gx - xx.parent.left) / rx)) : (Tx.style.top = Rx / vx + "px", Iv(Tx, Gx / rx)), Px) {
              let xx = px.left + (dx ? Sx.x : -Sx.x) - (Gx + 14 - 7);
              Px.style.left = xx / rx + "px"
            }!0 !== cx.overlap && Bx.push({
              left: Gx,
              top: Rx,
              right: tx,
              bottom: Rx + Yx
            }), Tx.classList.toggle("cm-tooltip-above", ux), Tx.classList.toggle("cm-tooltip-below", !ux), cx.positioned && cx.positioned(xx.space)
          }
        }
        maybeMeasure() {
          if (this.manager.tooltips.length && (this.view.inView && this.view.requestMeasure(this.measureReq), this.inView != this.view.inView && (this.inView = this.view.inView, !this.inView)))
            for (let xx of this.manager.tooltipViews) xx.dom.style.top = Dv
        }
      }, {
        eventObservers: {
          scroll() {
            this.maybeMeasure()
          }
        }
      });

    function Iv(xx, Ex) {
      let Hx = parseInt(xx.style.left, 10);
      (isNaN(Hx) || Math.abs(Ex - Hx) > 1) && (xx.style.left = Ex + "px")
    }
    const lv = br.baseTheme({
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
      yv = {
        x: 0,
        y: 0
      },
      Uv = Kx.s.define({
        enables: [Vv, lv]
      }),
      kv = Kx.s.define({
        combine: xx => xx.reduce(((xx, Ex) => xx.concat(Ex)), [])
      });
    class Mv {
      static create(xx) {
        return new Mv(xx)
      }
      constructor(xx) {
        this.view = xx, this.mounted = !1, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new Fv(xx, kv, ((xx, Ex) => this.createHostedView(xx, Ex)), (xx => xx.dom.remove()))
      }
      createHostedView(xx, Ex) {
        let Hx = xx.create(this.view);
        return Hx.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(Hx.dom, Ex ? Ex.dom.nextSibling : this.dom.firstChild), this.mounted && Hx.mount && Hx.mount(this.view), Hx
      }
      mount(xx) {
        for (let Ex of this.manager.tooltipViews) Ex.mount && Ex.mount(xx);
        this.mounted = !0
      }
      positioned(xx) {
        for (let Ex of this.manager.tooltipViews) Ex.positioned && Ex.positioned(xx)
      }
      update(xx) {
        this.manager.update(xx)
      }
      destroy() {
        var xx;
        for (let Ex of this.manager.tooltipViews) null === (xx = Ex.destroy) || void 0 === xx || xx.call(Ex)
      }
      passProp(xx) {
        let Ex;
        for (let Hx of this.manager.tooltipViews) {
          let Kx = Hx[xx];
          if (void 0 !== Kx)
            if (void 0 === Ex) Ex = Kx;
            else if (Ex !== Kx) return
        }
        return Ex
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
    const Jv = Uv.compute([kv], (xx => {
      let Ex = xx.facet(kv);
      return 0 === Ex.length ? null : {
        pos: Math.min(...Ex.map((xx => xx.pos))),
        end: Math.max(...Ex.map((xx => {
          var Ex;
          return null !== (Ex = xx.end) && void 0 !== Ex ? Ex : xx.pos
        }))),
        create: Mv.create,
        above: Ex[0].above,
        arrow: Ex.some((xx => xx.arrow))
      }
    }));
    class ev {
      constructor(xx, Ex, Hx, Kx, rx) {
        this.view = xx, this.source = Ex, this.field = Hx, this.setHover = Kx, this.hoverTime = rx, this.hoverTimeout = -1, this.restartTimeout = -1, this.pending = null, this.lastMove = {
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
          lastMove: Ex
        } = this, Hx = xx.docView.tile.nearest(Ex.target);
        if (!Hx) return;
        let Kx, rx = 1;
        if (Hx.isWidget()) Kx = Hx.posAtStart;
        else {
          if (Kx = xx.posAtCoords(Ex), null == Kx) return;
          let Hx = xx.coordsAtPos(Kx);
          if (!Hx || Ex.y < Hx.top || Ex.y > Hx.bottom || Ex.x < Hx.left - xx.defaultCharacterWidth || Ex.x > Hx.right + xx.defaultCharacterWidth) return;
          let vx = xx.bidiSpans(xx.state.doc.lineAt(Kx)).find((xx => xx.from <= Kx && xx.to >= Kx)),
            Bx = vx && vx.dir == cE.RTL ? -1 : 1;
          rx = Ex.x < Hx.left ? -Bx : Bx
        }
        let vx = this.source(xx, Kx, rx);
        if (null === vx || void 0 === vx ? void 0 : vx.then) {
          let Ex = this.pending = {
            pos: Kx
          };
          vx.then((Hx => {
            this.pending == Ex && (this.pending = null, !Hx || Array.isArray(Hx) && !Hx.length || xx.dispatch({
              effects: this.setHover.of(Array.isArray(Hx) ? Hx : [Hx])
            }))
          }), (Ex => LE(xx.state, Ex, "hover tooltip")))
        } else !vx || Array.isArray(vx) && !vx.length || xx.dispatch({
          effects: this.setHover.of(Array.isArray(vx) ? vx : [vx])
        })
      }
      get tooltip() {
        let xx = this.view.plugin(Vv),
          Ex = xx ? xx.manager.tooltips.findIndex((xx => xx.create == Mv.create)) : -1;
        return Ex > -1 ? xx.manager.tooltipViews[Ex] : null
      }
      mousemove(xx) {
        var Ex, Hx;
        this.lastMove = {
          x: xx.clientX,
          y: xx.clientY,
          target: xx.target,
          time: Date.now()
        }, this.hoverTimeout < 0 && (this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime));
        let {
          active: Kx,
          tooltip: rx
        } = this;
        if (Kx.length && rx && ! function(xx, Ex) {
            let Hx, {
              left: Kx,
              right: rx,
              top: vx,
              bottom: Bx
            } = xx.getBoundingClientRect();
            if (Hx = xx.querySelector(".cm-tooltip-arrow")) {
              let xx = Hx.getBoundingClientRect();
              vx = Math.min(xx.top, vx), Bx = Math.max(xx.bottom, Bx)
            }
            return Ex.clientX >= Kx - mv && Ex.clientX <= rx + mv && Ex.clientY >= vx - mv && Ex.clientY <= Bx + mv
          }(rx.dom, xx) || this.pending) {
          let {
            pos: rx
          } = Kx[0] || this.pending, vx = null !== (Hx = null === (Ex = Kx[0]) || void 0 === Ex ? void 0 : Ex.end) && void 0 !== Hx ? Hx : rx;
          (rx == vx ? this.view.posAtCoords(this.lastMove) == rx : function(xx, Ex, Hx, Kx, rx) {
            let vx = xx.scrollDOM.getBoundingClientRect(),
              Bx = xx.documentTop + xx.documentPadding.top + xx.contentHeight;
            if (vx.left > Kx || vx.right < Kx || vx.top > rx || Math.min(vx.bottom, Bx) < rx) return !1;
            let ox = xx.posAtCoords({
              x: Kx,
              y: rx
            }, !1);
            return ox >= Ex && ox <= Hx
          }(this.view, rx, vx, xx.clientX, xx.clientY)) || (this.view.dispatch({
            effects: this.setHover.of([])
          }), this.pending = null)
        }
      }
      mouseleave(xx) {
        clearTimeout(this.hoverTimeout), this.hoverTimeout = -1;
        let {
          active: Ex
        } = this;
        if (Ex.length) {
          let {
            tooltip: Ex
          } = this;
          Ex && Ex.dom.contains(xx.relatedTarget) ? this.watchTooltipLeave(Ex.dom) : this.view.dispatch({
            effects: this.setHover.of([])
          })
        }
      }
      watchTooltipLeave(xx) {
        let Ex = Hx => {
          xx.removeEventListener("mouseleave", Ex), this.active.length && !this.view.dom.contains(Hx.relatedTarget) && this.view.dispatch({
            effects: this.setHover.of([])
          })
        };
        xx.addEventListener("mouseleave", Ex)
      }
      destroy() {
        clearTimeout(this.hoverTimeout), clearTimeout(this.restartTimeout), this.view.dom.removeEventListener("mouseleave", this.mouseleave), this.view.dom.removeEventListener("mousemove", this.mousemove)
      }
    }
    const mv = 4;

    function Lv(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        Hx = Kx.L.define(),
        rx = Kx.P.define({
          create: () => [],
          update(xx, rx) {
            if (xx.length && (Ex.hideOnChange && (rx.docChanged || rx.selection) ? xx = [] : Ex.hideOn && (xx = xx.filter((xx => !Ex.hideOn(rx, xx)))), rx.docChanged)) {
              let Ex = [];
              for (let Hx of xx) {
                let xx = rx.changes.mapPos(Hx.pos, -1, Kx.v.TrackDel);
                if (null != xx) {
                  let Kx = Object.assign(Object.create(null), Hx);
                  Kx.pos = xx, null != Kx.end && (Kx.end = rx.changes.mapPos(Kx.end)), Ex.push(Kx)
                }
              }
              xx = Ex
            }
            for (let Ex of rx.effects) Ex.is(Hx) && (xx = Ex.value), Ex.is(Wv) && (xx = []);
            return xx
          },
          provide: xx => kv.from(xx)
        });
      return {
        active: rx,
        extension: [rx, zE.define((Kx => new ev(Kx, xx, rx, Hx, Ex.hoverTime || 300))), Jv]
      }
    }

    function Ov(xx, Ex) {
      let Hx = xx.plugin(Vv);
      if (!Hx) return null;
      let Kx = Hx.manager.tooltips.indexOf(Ex);
      return Kx < 0 ? null : Hx.manager.tooltipViews[Kx]
    }
    const Wv = Kx.L.define();
    const iv = Kx.s.define({
      combine(xx) {
        let Ex, Hx;
        for (let Kx of xx) Ex = Ex || Kx.topContainer, Hx = Hx || Kx.bottomContainer;
        return {
          topContainer: Ex,
          bottomContainer: Hx
        }
      }
    });

    function zv(xx, Ex) {
      let Hx = xx.plugin(Nv),
        Kx = Hx ? Hx.specs.indexOf(Ex) : -1;
      return Kx > -1 ? Hx.panels[Kx] : null
    }
    const Nv = zE.fromClass(class {
      constructor(xx) {
        this.input = xx.state.facet(xB), this.specs = this.input.filter((xx => xx)), this.panels = this.specs.map((Ex => Ex(xx)));
        let Ex = xx.state.facet(iv);
        this.top = new Cv(xx, !0, Ex.topContainer), this.bottom = new Cv(xx, !1, Ex.bottomContainer), this.top.sync(this.panels.filter((xx => xx.top))), this.bottom.sync(this.panels.filter((xx => !xx.top)));
        for (let Hx of this.panels) Hx.dom.classList.add("cm-panel"), Hx.mount && Hx.mount()
      }
      update(xx) {
        let Ex = xx.state.facet(iv);
        this.top.container != Ex.topContainer && (this.top.sync([]), this.top = new Cv(xx.view, !0, Ex.topContainer)), this.bottom.container != Ex.bottomContainer && (this.bottom.sync([]), this.bottom = new Cv(xx.view, !1, Ex.bottomContainer)), this.top.syncClasses(), this.bottom.syncClasses();
        let Hx = xx.state.facet(xB);
        if (Hx != this.input) {
          let Ex = Hx.filter((xx => xx)),
            Kx = [],
            rx = [],
            vx = [],
            Bx = [];
          for (let Hx of Ex) {
            let Ex, ox = this.specs.indexOf(Hx);
            ox < 0 ? (Ex = Hx(xx.view), Bx.push(Ex)) : (Ex = this.panels[ox], Ex.update && Ex.update(xx)), Kx.push(Ex), (Ex.top ? rx : vx).push(Ex)
          }
          this.specs = Ex, this.panels = Kx, this.top.sync(rx), this.bottom.sync(vx);
          for (let xx of Bx) xx.dom.classList.add("cm-panel"), xx.mount && xx.mount()
        } else
          for (let Kx of this.panels) Kx.update && Kx.update(xx)
      }
      destroy() {
        this.top.sync([]), this.bottom.sync([])
      }
    }, {
      provide: xx => br.scrollMargins.of((Ex => {
        let Hx = Ex.plugin(xx);
        return Hx && {
          top: Hx.top.scrollMargin(),
          bottom: Hx.bottom.scrollMargin()
        }
      }))
    });
    class Cv {
      constructor(xx, Ex, Hx) {
        this.view = xx, this.top = Ex, this.container = Hx, this.dom = void 0, this.classes = "", this.panels = [], this.syncClasses()
      }
      sync(xx) {
        for (let Ex of this.panels) Ex.destroy && xx.indexOf(Ex) < 0 && Ex.destroy();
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
        for (let Ex of this.panels)
          if (Ex.dom.parentNode == this.dom) {
            for (; xx != Ex.dom;) xx = sv(xx);
            xx = xx.nextSibling
          } else this.dom.insertBefore(Ex.dom, xx);
        for (; xx;) xx = sv(xx)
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

    function sv(xx) {
      let Ex = xx.nextSibling;
      return xx.remove(), Ex
    }
    const xB = Kx.s.define({
      enables: Nv
    });

    function EB(xx, Ex) {
      let Hx, rx = new Promise((xx => Hx = xx)),
        vx = xx => function(xx, Ex, Hx) {
          let Kx = Ex.content ? Ex.content(xx, (() => Bx(null))) : null;
          if (!Kx) {
            if (Kx = (0, px.e)("form"), Ex.input) {
              let xx = (0, px.e)("input", Ex.input);
              /^(text|password|number|email|tel|url)$/.test(xx.type) && xx.classList.add("cm-textfield"), xx.name || (xx.name = "input"), Kx.appendChild((0, px.e)("label", (Ex.label || "") + ": ", xx))
            } else Kx.appendChild(document.createTextNode(Ex.label || ""));
            Kx.appendChild(document.createTextNode(" ")), Kx.appendChild((0, px.e)("button", {
              class: "cm-button",
              type: "submit"
            }, Ex.submitLabel || "OK"))
          }
          let rx = "FORM" == Kx.nodeName ? [Kx] : Kx.querySelectorAll("form");
          for (let ox = 0; ox < rx.length; ox++) {
            let xx = rx[ox];
            xx.addEventListener("keydown", (Ex => {
              27 == Ex.keyCode ? (Ex.preventDefault(), Bx(null)) : 13 == Ex.keyCode && (Ex.preventDefault(), Bx(xx))
            })), xx.addEventListener("submit", (Ex => {
              Ex.preventDefault(), Bx(xx)
            }))
          }
          let vx = (0, px.e)("div", Kx, (0, px.e)("button", {
            onclick: () => Bx(null),
            "aria-label": xx.state.phrase("close"),
            class: "cm-dialog-close",
            type: "button"
          }, ["\xd7"]));
          Ex.class && (vx.className = Ex.class);

          function Bx(Ex) {
            vx.contains(vx.ownerDocument.activeElement) && xx.focus(), Hx(Ex)
          }
          return vx.classList.add("cm-dialog"), {
            dom: vx,
            top: Ex.top,
            mount: () => {
              if (Ex.focus) {
                let xx;
                xx = "string" == typeof Ex.focus ? Kx.querySelector(Ex.focus) : Kx.querySelector("input") || Kx.querySelector("button"), xx && "select" in xx ? xx.select() : xx && "focus" in xx && xx.focus()
              }
            }
          }
        }(xx, Ex, Hx);
      xx.state.field(HB, !1) ? xx.dispatch({
        effects: KB.of(vx)
      }) : xx.dispatch({
        effects: Kx.L.appendConfig.of(HB.init((() => [vx])))
      });
      let Bx = rB.of(vx);
      return {
        close: Bx,
        result: rx.then((Ex => ((xx.win.queueMicrotask || (Ex => xx.win.setTimeout(Ex, 10)))((() => {
          xx.state.field(HB).indexOf(vx) > -1 && xx.dispatch({
            effects: Bx
          })
        })), Ex)))
      }
    }
    const HB = Kx.P.define({
        create: () => [],
        update(xx, Ex) {
          for (let Hx of Ex.effects) Hx.is(KB) ? xx = [Hx.value].concat(xx) : Hx.is(rB) && (xx = xx.filter((xx => xx != Hx.value)));
          return xx
        },
        provide: xx => xB.computeN([xx], (Ex => Ex.field(xx)))
      }),
      KB = Kx.L.define(),
      rB = Kx.L.define();
    class vB extends Kx.H {
      compare(xx) {
        return this == xx || this.constructor == xx.constructor && this.eq(xx)
      }
      eq(xx) {
        return !1
      }
      destroy(xx) {}
    }
    vB.prototype.elementClass = "", vB.prototype.toDOM = void 0, vB.prototype.mapMode = Kx.v.TrackBefore, vB.prototype.startSide = vB.prototype.endSide = -1, vB.prototype.point = !0;
    const BB = Kx.s.define(),
      oB = Kx.s.define(),
      fB = {
        class: "",
        renderEmptyElements: !1,
        elementStyle: "",
        markers: () => Kx.D.empty,
        lineMarker: () => null,
        widgetMarker: () => null,
        lineMarkerChange: null,
        initialSpacer: null,
        updateSpacer: null,
        domEventHandlers: {},
        side: "before"
      },
      cB = Kx.s.define();

    function TB(xx) {
      return [hB(), cB.of({
        ...fB,
        ...xx
      })]
    }
    const pB = Kx.s.define({
      combine: xx => xx.some((xx => xx))
    });

    function hB(xx) {
      let Ex = [PB];
      return xx && !1 === xx.fixed && Ex.push(pB.of(!0)), Ex
    }
    const PB = zE.fromClass(class {
      constructor(xx) {
        this.view = xx, this.domAfter = null, this.prevViewport = xx.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.gutters = xx.state.facet(cB).map((Ex => new SB(xx, Ex))), this.fixed = !xx.state.facet(pB);
        for (let Ex of this.gutters) "after" == Ex.config.side ? this.getDOMAfter().appendChild(Ex.dom) : this.dom.appendChild(Ex.dom);
        this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), xx.scrollDOM.insertBefore(this.dom, xx.contentDOM)
      }
      getDOMAfter() {
        return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domAfter.style.position = this.fixed ? "sticky" : "", this.view.scrollDOM.appendChild(this.domAfter)), this.domAfter
      }
      update(xx) {
        if (this.updateGutters(xx)) {
          let Ex = this.prevViewport,
            Hx = xx.view.viewport,
            Kx = Math.min(Ex.to, Hx.to) - Math.max(Ex.from, Hx.from);
          this.syncGutters(Kx < .8 * (Hx.to - Hx.from))
        }
        if (xx.geometryChanged) {
          let xx = this.view.contentHeight / this.view.scaleY + "px";
          this.dom.style.minHeight = xx, this.domAfter && (this.domAfter.style.minHeight = xx)
        }
        this.view.state.facet(pB) != !this.fixed && (this.fixed = !this.fixed, this.dom.style.position = this.fixed ? "sticky" : "", this.domAfter && (this.domAfter.style.position = this.fixed ? "sticky" : "")), this.prevViewport = xx.view.viewport
      }
      syncGutters(xx) {
        let Ex = this.dom.nextSibling;
        xx && (this.dom.remove(), this.domAfter && this.domAfter.remove());
        let Hx = Kx.D.iter(this.view.state.facet(BB), this.view.viewport.from),
          rx = [],
          vx = this.gutters.map((xx => new YB(xx, this.view.viewport, -this.view.documentPadding.top)));
        for (let Kx of this.view.viewportLineBlocks)
          if (rx.length && (rx = []), Array.isArray(Kx.type)) {
            let xx = !0;
            for (let Ex of Kx.type)
              if (Ex.type == Fx.Text && xx) {
                jB(Hx, rx, Ex.from);
                for (let xx of vx) xx.line(this.view, Ex, rx);
                xx = !1
              } else if (Ex.widget)
              for (let xx of vx) xx.widget(this.view, Ex)
          } else if (Kx.type == Fx.Text) {
          jB(Hx, rx, Kx.from);
          for (let xx of vx) xx.line(this.view, Kx, rx)
        } else if (Kx.widget)
          for (let xx of vx) xx.widget(this.view, Kx);
        for (let Kx of vx) Kx.finish();
        xx && (this.view.scrollDOM.insertBefore(this.dom, Ex), this.domAfter && this.view.scrollDOM.appendChild(this.domAfter))
      }
      updateGutters(xx) {
        let Ex = xx.startState.facet(cB),
          Hx = xx.state.facet(cB),
          rx = xx.docChanged || xx.heightChanged || xx.viewportChanged || !Kx.D.eq(xx.startState.facet(BB), xx.state.facet(BB), xx.view.viewport.from, xx.view.viewport.to);
        if (Ex == Hx)
          for (let Kx of this.gutters) Kx.update(xx) && (rx = !0);
        else {
          rx = !0;
          let Kx = [];
          for (let rx of Hx) {
            let Hx = Ex.indexOf(rx);
            Hx < 0 ? Kx.push(new SB(this.view, rx)) : (this.gutters[Hx].update(xx), Kx.push(this.gutters[Hx]))
          }
          for (let xx of this.gutters) xx.dom.remove(), Kx.indexOf(xx) < 0 && xx.destroy();
          for (let xx of Kx) "after" == xx.config.side ? this.getDOMAfter().appendChild(xx.dom) : this.dom.appendChild(xx.dom);
          this.gutters = Kx
        }
        return rx
      }
      destroy() {
        for (let xx of this.gutters) xx.destroy();
        this.dom.remove(), this.domAfter && this.domAfter.remove()
      }
    }, {
      provide: xx => br.scrollMargins.of((Ex => {
        let Hx = Ex.plugin(xx);
        if (!Hx || 0 == Hx.gutters.length || !Hx.fixed) return null;
        let Kx = Hx.dom.offsetWidth * Ex.scaleX,
          rx = Hx.domAfter ? Hx.domAfter.offsetWidth * Ex.scaleX : 0;
        return Ex.textDirection == cE.LTR ? {
          left: Kx,
          right: rx
        } : {
          right: Kx,
          left: rx
        }
      }))
    });

    function ZB(xx) {
      return Array.isArray(xx) ? xx : [xx]
    }

    function jB(xx, Ex, Hx) {
      for (; xx.value && xx.from <= Hx;) xx.from == Hx && Ex.push(xx.value), xx.next()
    }
    class YB {
      constructor(xx, Ex, Hx) {
        this.gutter = xx, this.height = Hx, this.i = 0, this.cursor = Kx.D.iter(xx.markers, Ex.from)
      }
      addElement(xx, Ex, Hx) {
        let {
          gutter: Kx
        } = this, rx = (Ex.top - this.height) / xx.scaleY, vx = Ex.height / xx.scaleY;
        if (this.i == Kx.elements.length) {
          let Ex = new dB(xx, vx, rx, Hx);
          Kx.elements.push(Ex), Kx.dom.appendChild(Ex.dom)
        } else Kx.elements[this.i].update(xx, vx, rx, Hx);
        this.height = Ex.bottom, this.i++
      }
      line(xx, Ex, Hx) {
        let Kx = [];
        jB(this.cursor, Kx, Ex.from), Hx.length && (Kx = Kx.concat(Hx));
        let rx = this.gutter.config.lineMarker(xx, Ex, Kx);
        rx && Kx.unshift(rx);
        let vx = this.gutter;
        (0 != Kx.length || vx.config.renderEmptyElements) && this.addElement(xx, Ex, Kx)
      }
      widget(xx, Ex) {
        let Hx = this.gutter.config.widgetMarker(xx, Ex.widget, Ex),
          Kx = Hx ? [Hx] : null;
        for (let rx of xx.state.facet(oB)) {
          let Hx = rx(xx, Ex.widget, Ex);
          Hx && (Kx || (Kx = [])).push(Hx)
        }
        Kx && this.addElement(xx, Ex, Kx)
      }
      finish() {
        let xx = this.gutter;
        for (; xx.elements.length > this.i;) {
          let Ex = xx.elements.pop();
          xx.dom.removeChild(Ex.dom), Ex.destroy()
        }
      }
    }
    class SB {
      constructor(xx, Ex) {
        this.view = xx, this.config = Ex, this.elements = [], this.spacer = null, this.dom = document.createElement("div"), this.dom.className = "cm-gutter" + (this.config.class ? " " + this.config.class : "");
        for (let Hx in Ex.domEventHandlers) this.dom.addEventListener(Hx, (Kx => {
          let rx, vx = Kx.target;
          if (vx != this.dom && this.dom.contains(vx)) {
            for (; vx.parentNode != this.dom;) vx = vx.parentNode;
            let xx = vx.getBoundingClientRect();
            rx = (xx.top + xx.bottom) / 2
          } else rx = Kx.clientY;
          let Bx = xx.lineBlockAtHeight(rx - xx.documentTop);
          Ex.domEventHandlers[Hx](xx, Bx, Kx) && Kx.preventDefault()
        }));
        this.markers = ZB(Ex.markers(xx)), Ex.initialSpacer && (this.spacer = new dB(xx, 0, 0, [Ex.initialSpacer(xx)]), this.dom.appendChild(this.spacer.dom), this.spacer.dom.style.cssText += "visibility: hidden; pointer-events: none")
      }
      update(xx) {
        let Ex = this.markers;
        if (this.markers = ZB(this.config.markers(xx.view)), this.spacer && this.config.updateSpacer) {
          let Ex = this.config.updateSpacer(this.spacer.markers[0], xx);
          Ex != this.spacer.markers[0] && this.spacer.update(xx.view, 0, 0, [Ex])
        }
        let Hx = xx.view.viewport;
        return !Kx.D.eq(this.markers, Ex, Hx.from, Hx.to) || !!this.config.lineMarkerChange && this.config.lineMarkerChange(xx)
      }
      destroy() {
        for (let xx of this.elements) xx.destroy()
      }
    }
    class dB {
      constructor(xx, Ex, Hx, Kx) {
        this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(xx, Ex, Hx, Kx)
      }
      update(xx, Ex, Hx, Kx) {
        this.height != Ex && (this.height = Ex, this.dom.style.height = Ex + "px"), this.above != Hx && (this.dom.style.marginTop = (this.above = Hx) ? Hx + "px" : ""),
          function(xx, Ex) {
            if (xx.length != Ex.length) return !1;
            for (let Hx = 0; Hx < xx.length; Hx++)
              if (!xx[Hx].compare(Ex[Hx])) return !1;
            return !0
          }(this.markers, Kx) || this.setMarkers(xx, Kx)
      }
      setMarkers(xx, Ex) {
        let Hx = "cm-gutterElement",
          Kx = this.dom.firstChild;
        for (let rx = 0, vx = 0;;) {
          let Bx = vx,
            ox = rx < Ex.length ? Ex[rx++] : null,
            fx = !1;
          if (ox) {
            let xx = ox.elementClass;
            xx && (Hx += " " + xx);
            for (let Ex = vx; Ex < this.markers.length; Ex++)
              if (this.markers[Ex].compare(ox)) {
                Bx = Ex, fx = !0;
                break
              }
          } else Bx = this.markers.length;
          for (; vx < Bx;) {
            let xx = this.markers[vx++];
            if (xx.toDOM) {
              xx.destroy(Kx);
              let Ex = Kx.nextSibling;
              Kx.remove(), Kx = Ex
            }
          }
          if (!ox) break;
          ox.toDOM && (fx ? Kx = Kx.nextSibling : this.dom.insertBefore(ox.toDOM(xx), Kx)), fx && vx++
        }
        this.dom.className = Hx, this.markers = Ex
      }
      destroy() {
        this.setMarkers(null, [])
      }
    }
    const GB = Kx.s.define(),
      uB = Kx.s.define(),
      aB = Kx.s.define({
        combine: xx => (0, Kx.bb)(xx, {
          formatNumber: String,
          domEventHandlers: {}
        }, {
          domEventHandlers(xx, Ex) {
            let Hx = Object.assign({}, xx);
            for (let Kx in Ex) {
              let xx = Hx[Kx],
                rx = Ex[Kx];
              Hx[Kx] = xx ? (Ex, Hx, Kx) => xx(Ex, Hx, Kx) || rx(Ex, Hx, Kx) : rx
            }
            return Hx
          }
        })
      });
    class RB extends vB {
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

    function tB(xx, Ex) {
      return xx.state.facet(aB).formatNumber(Ex, xx.state)
    }
    const AB = cB.compute([aB], (xx => ({
      class: "cm-lineNumbers",
      renderEmptyElements: !1,
      markers: xx => xx.state.facet(GB),
      lineMarker: (xx, Ex, Hx) => Hx.some((xx => xx.toDOM)) ? null : new RB(tB(xx, xx.state.doc.lineAt(Ex.from).number)),
      widgetMarker: (xx, Ex, Hx) => {
        for (let Kx of xx.state.facet(uB)) {
          let rx = Kx(xx, Ex, Hx);
          if (rx) return rx
        }
        return null
      },
      lineMarkerChange: xx => xx.startState.facet(aB) != xx.state.facet(aB),
      initialSpacer: xx => new RB(tB(xx, QB(xx.state.doc.lines))),
      updateSpacer(xx, Ex) {
        let Hx = tB(Ex.view, QB(Ex.view.state.doc.lines));
        return Hx == xx.number ? xx : new RB(Hx)
      },
      domEventHandlers: xx.facet(aB).domEventHandlers,
      side: "before"
    })));

    function bB() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [aB.of(xx), hB(), AB]
    }

    function QB(xx) {
      let Ex = 9;
      for (; Ex < xx;) Ex = 10 * Ex + 9;
      return Ex
    }
    const nB = new class extends vB {
        constructor() {
          super(...arguments), this.elementClass = "cm-activeLineGutter"
        }
      },
      wB = BB.compute(["selection"], (xx => {
        let Ex = [],
          Hx = -1;
        for (let Kx of xx.selection.Ph) {
          let rx = xx.doc.lineAt(Kx.head).from;
          rx > Hx && (Hx = rx, Ex.push(nB.range(rx)))
        }
        return Kx.D.of(Ex)
      }));

    function DB() {
      return wB
    }
  },
  53449: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Kx,
      f: () => Px,
      i: () => Bx,
      j: () => Tx,
      n: () => cx,
      q: () => qx,
      r: () => Vx,
      v: () => gx,
      y: () => Zx
    });
    const Kx = 1024;
    let rx = 0;
    class vx {
      constructor(xx, Ex) {
        this.from = xx, this.to = Ex
      }
    }
    class Bx {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.id = rx++, this.perNode = !!xx.perNode, this.deserialize = xx.deserialize || (() => {
          throw new Error("This node type doesn't define a deserialize function")
        }), this.combine = xx.combine || null
      }
      add(xx) {
        if (this.perNode) throw new RangeError("Can't add per-node props to node types");
        return "function" != typeof xx && (xx = cx.match(xx)), Ex => {
          let Hx = xx(Ex);
          return void 0 === Hx ? null : [this, Hx]
        }
      }
    }
    Bx.closedBy = new Bx({
      deserialize: xx => xx.split(" ")
    }), Bx.openedBy = new Bx({
      deserialize: xx => xx.split(" ")
    }), Bx.group = new Bx({
      deserialize: xx => xx.split(" ")
    }), Bx.isolate = new Bx({
      deserialize: xx => {
        if (xx && "rtl" != xx && "ltr" != xx && "auto" != xx) throw new RangeError("Invalid value for isolate: " + xx);
        return xx || "auto"
      }
    }), Bx.contextHash = new Bx({
      perNode: !0
    }), Bx.lookAhead = new Bx({
      perNode: !0
    }), Bx.mounted = new Bx({
      perNode: !0
    });
    class ox {
      constructor(xx, Ex, Hx) {
        let Kx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.tree = xx, this.overlay = Ex, this.parser = Hx, this.bracketed = Kx
      }
      static get(xx) {
        return xx && xx.props && xx.props[Bx.mounted.id]
      }
    }
    const fx = Object.create(null);
    class cx {
      constructor(xx, Ex, Hx) {
        let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.name = xx, this.props = Ex, this.id = Hx, this.flags = Kx
      }
      static define(xx) {
        let Ex = xx.props && xx.props.length ? Object.create(null) : fx,
          Hx = (xx.top ? 1 : 0) | (xx.skipped ? 2 : 0) | (xx.error ? 4 : 0) | (null == xx.name ? 8 : 0),
          Kx = new cx(xx.name || "", Ex, xx.id, Hx);
        if (xx.props)
          for (let rx of xx.props)
            if (Array.isArray(rx) || (rx = rx(Kx)), rx) {
              if (rx[0].perNode) throw new RangeError("Can't store a per-node prop on a node type");
              Ex[rx[0].id] = rx[1]
            } return Kx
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
          let Ex = this.prop(Bx.group);
          return !!Ex && Ex.indexOf(xx) > -1
        }
        return this.id == xx
      }
      static match(xx) {
        let Ex = Object.create(null);
        for (let Hx in xx)
          for (let Kx of Hx.split(" ")) Ex[Kx] = xx[Hx];
        return xx => {
          for (let Hx = xx.prop(Bx.group), Kx = -1; Kx < (Hx ? Hx.length : 0); Kx++) {
            let rx = Ex[Kx < 0 ? xx.name : Hx[Kx]];
            if (rx) return rx
          }
        }
      }
    }
    cx.none = new cx("", Object.create(null), 0, 8);
    class Tx {
      constructor(xx) {
        this.types = xx;
        for (let Ex = 0; Ex < xx.length; Ex++)
          if (xx[Ex].id != Ex) throw new RangeError("Node type ids should correspond to array positions when creating a node set")
      }
      extend() {
        let xx = [];
        for (var Ex = arguments.length, Hx = new Array(Ex), Kx = 0; Kx < Ex; Kx++) Hx[Kx] = arguments[Kx];
        for (let rx of this.types) {
          let Ex = null;
          for (let xx of Hx) {
            let Hx = xx(rx);
            if (Hx) {
              Ex || (Ex = Object.assign({}, rx.props));
              let xx = Hx[1],
                Kx = Hx[0];
              Kx.combine && Kx.id in Ex && (xx = Kx.combine(Ex[Kx.id], xx)), Ex[Kx.id] = xx
            }
          }
          xx.push(Ex ? new cx(rx.name, Ex, rx.id, rx.flags) : rx)
        }
        return new Tx(xx)
      }
    }
    const px = new WeakMap,
      hx = new WeakMap;
    var Px;
    ! function(xx) {
      xx[xx.ExcludeBuffers = 1] = "ExcludeBuffers", xx[xx.IncludeAnonymous = 2] = "IncludeAnonymous", xx[xx.IgnoreMounts = 4] = "IgnoreMounts", xx[xx.IgnoreOverlays = 8] = "IgnoreOverlays", xx[xx.EnterBracketed = 16] = "EnterBracketed"
    }(Px || (Px = {}));
    class Zx {
      constructor(xx, Ex, Hx, Kx, rx) {
        if (this.type = xx, this.children = Ex, this.positions = Hx, this.length = Kx, this.props = null, rx && rx.length) {
          this.props = Object.create(null);
          for (let [xx, Ex] of rx) this.props["number" == typeof xx ? xx : xx.id] = Ex
        }
      }
      toString() {
        let xx = ox.get(this);
        if (xx && !xx.overlay) return xx.tree.toString();
        let Ex = "";
        for (let Hx of this.children) {
          let xx = Hx.toString();
          xx && (Ex && (Ex += ","), Ex += xx)
        }
        return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (Ex.length ? "(" + Ex + ")" : "") : Ex
      }
      cursor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return new nx(this.topNode, xx)
      }
      cursorAt(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Hx = px.get(this) || this.topNode,
          Kx = new nx(Hx);
        return Kx.moveTo(xx, Ex), px.set(this, Kx._tree), Kx
      }
      get topNode() {
        return new ux(this, 0, 0, null)
      }
      resolve(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Hx = dx(px.get(this) || this.topNode, xx, Ex, !1);
        return px.set(this, Hx), Hx
      }
      resolveInner(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Hx = dx(hx.get(this) || this.topNode, xx, Ex, !0);
        return hx.set(this, Hx), Hx
      }
      resolveStack(xx) {
        return function(xx, Ex, Hx) {
          let Kx = xx.resolveInner(Ex, Hx),
            rx = null;
          for (let vx = Kx instanceof ux ? Kx : Kx.context.parent; vx; vx = vx.parent)
            if (vx.index < 0) {
              let xx = vx.parent;
              (rx || (rx = [Kx])).push(xx.resolve(Ex, Hx)), vx = xx
            } else {
              let xx = ox.get(vx.tree);
              if (xx && xx.overlay && xx.overlay[0].from <= Ex && xx.overlay[xx.overlay.length - 1].to >= Ex) {
                let Bx = new ux(xx.tree, xx.overlay[0].from + vx.from, -1, vx);
                (rx || (rx = [Kx])).push(dx(Bx, Ex, Hx, !1))
              }
            } return rx ? bx(rx) : Kx
        }(this, xx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0)
      }
      iterate(xx) {
        let {
          enter: Ex,
          leave: Hx,
          from: Kx = 0,
          to: rx = this.length
        } = xx, vx = xx.mode || 0, Bx = (vx & Px.IncludeAnonymous) > 0;
        for (let ox = this.cursor(vx | Px.IncludeAnonymous);;) {
          let xx = !1;
          if (ox.from <= rx && ox.to >= Kx && (!Bx && ox.type.isAnonymous || !1 !== Ex(ox))) {
            if (ox.firstChild()) continue;
            xx = !0
          }
          for (; xx && Hx && (Bx || !ox.type.isAnonymous) && Hx(ox), !ox.nextSibling();) {
            if (!ox.parent()) return;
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
          for (let Ex in this.props) xx.push([+Ex, this.props[Ex]]);
        return xx
      }
      balance() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return this.children.length <= 8 ? this : Xx(cx.none, this.children, this.positions, 0, this.children.length, 0, this.length, ((xx, Ex, Hx) => new Zx(this.type, xx, Ex, Hx, this.propValues)), xx.makeTree || ((xx, Ex, Hx) => new Zx(cx.none, xx, Ex, Hx)))
      }
      static build(xx) {
        return function(xx) {
          var Ex;
          let {
            buffer: Hx,
            nodeSet: rx,
            maxBufferLength: vx = Kx,
            reused: ox = [],
            minRepeatType: fx = rx.types.length
          } = xx, cx = Array.isArray(Hx) ? new jx(Hx, Hx.length) : Hx, Tx = rx.types, px = 0, hx = 0;

          function Px(xx, Ex, Hx, Kx, Bx, Zx) {
            let {
              id: jx,
              start: tx,
              end: Ax,
              size: bx
            } = cx, Qx = hx, nx = px;
            if (bx < 0) {
              if (cx.next(), -1 == bx) {
                let Ex = ox[jx];
                return Hx.push(Ex), void Kx.push(tx - xx)
              }
              if (-3 == bx) return void(px = jx);
              if (-4 == bx) return void(hx = jx);
              throw new RangeError(`Unrecognized record size: ${bx}`)
            }
            let wx, Dx, Fx = Tx[jx],
              qx = tx - xx;
            if (Ax - tx <= vx && (Dx = ax(cx.pos - Ex, Bx))) {
              let Ex = new Uint16Array(Dx.size - Dx.skip),
                Hx = cx.pos - Dx.size,
                Kx = Ex.length;
              for (; cx.pos > Hx;) Kx = Rx(Dx.start, Ex, Kx);
              wx = new Yx(Ex, Ax - Dx.start, rx), qx = Dx.start - xx
            } else {
              let xx = cx.pos - bx;
              cx.next();
              let Ex = [],
                Hx = [],
                Kx = jx >= fx ? jx : -1,
                rx = 0,
                Bx = Ax;
              for (; cx.pos > xx;) Kx >= 0 && cx.id == Kx && cx.size >= 0 ? (cx.end <= Bx - vx && (Gx(Ex, Hx, tx, rx, cx.end, Bx, Kx, Qx, nx), rx = Ex.length, Bx = cx.end), cx.next()) : Zx > 2500 ? Sx(tx, xx, Ex, Hx) : Px(tx, xx, Ex, Hx, Kx, Zx + 1);
              if (Kx >= 0 && rx > 0 && rx < Ex.length && Gx(Ex, Hx, tx, rx, tx, Bx, Kx, Qx, nx), Ex.reverse(), Hx.reverse(), Kx > -1 && rx > 0) {
                let xx = dx(Fx, nx);
                wx = Xx(Fx, Ex, Hx, 0, Ex.length, 0, Ax - tx, xx, xx)
              } else wx = ux(Fx, Ex, Hx, Ax - tx, Qx - Ax, nx)
            }
            Hx.push(wx), Kx.push(qx)
          }

          function Sx(xx, Ex, Hx, Kx) {
            let Bx = [],
              ox = 0,
              fx = -1;
            for (; cx.pos > Ex;) {
              let {
                id: xx,
                start: Ex,
                end: Hx,
                size: Kx
              } = cx;
              if (Kx > 4) cx.next();
              else {
                if (fx > -1 && Ex < fx) break;
                fx < 0 && (fx = Hx - vx), Bx.push(xx, Ex, Hx), ox++, cx.next()
              }
            }
            if (ox) {
              let Ex = new Uint16Array(4 * ox),
                vx = Bx[Bx.length - 2];
              for (let xx = Bx.length - 3, Hx = 0; xx >= 0; xx -= 3) Ex[Hx++] = Bx[xx], Ex[Hx++] = Bx[xx + 1] - vx, Ex[Hx++] = Bx[xx + 2] - vx, Ex[Hx++] = Hx;
              Hx.push(new Yx(Ex, Bx[2] - vx, rx)), Kx.push(vx - xx)
            }
          }

          function dx(xx, Ex) {
            return (Hx, Kx, rx) => {
              let vx, ox, fx = 0,
                cx = Hx.length - 1;
              if (cx >= 0 && (vx = Hx[cx]) instanceof Zx) {
                if (!cx && vx.type == xx && vx.length == rx) return vx;
                (ox = vx.prop(Bx.lookAhead)) && (fx = Kx[cx] + vx.length + ox)
              }
              return ux(xx, Hx, Kx, rx, fx, Ex)
            }
          }

          function Gx(xx, Ex, Hx, Kx, vx, Bx, ox, fx, cx) {
            let Tx = [],
              px = [];
            for (; xx.length > Kx;) Tx.push(xx.pop()), px.push(Ex.pop() + Hx - vx);
            xx.push(ux(rx.types[ox], Tx, px, Bx - vx, fx - Bx, cx)), Ex.push(vx - Hx)
          }

          function ux(xx, Ex, Hx, Kx, rx, vx, ox) {
            if (vx) {
              let xx = [Bx.contextHash, vx];
              ox = ox ? [xx].concat(ox) : [xx]
            }
            if (rx > 25) {
              let xx = [Bx.lookAhead, rx];
              ox = ox ? [xx].concat(ox) : [xx]
            }
            return new Zx(xx, Ex, Hx, Kx, ox)
          }

          function ax(xx, Ex) {
            let Hx = cx.fork(),
              Kx = 0,
              rx = 0,
              Bx = 0,
              ox = Hx.end - vx,
              Tx = {
                size: 0,
                start: 0,
                skip: 0
              };
            xx: for (let vx = Hx.pos - xx; Hx.pos > vx;) {
              let xx = Hx.size;
              if (Hx.id == Ex && xx >= 0) {
                Tx.size = Kx, Tx.start = rx, Tx.skip = Bx, Bx += 4, Kx += 4, Hx.next();
                continue
              }
              let cx = Hx.pos - xx;
              if (xx < 0 || cx < vx || Hx.start < ox) break;
              let px = Hx.id >= fx ? 4 : 0,
                hx = Hx.start;
              for (Hx.next(); Hx.pos > cx;) {
                if (Hx.size < 0) {
                  if (-3 != Hx.size && -4 != Hx.size) break xx;
                  px += 4
                } else Hx.id >= fx && (px += 4);
                Hx.next()
              }
              rx = hx, Kx += xx, Bx += px
            }
            return (Ex < 0 || Kx == xx) && (Tx.size = Kx, Tx.start = rx, Tx.skip = Bx), Tx.size > 4 ? Tx : void 0
          }

          function Rx(xx, Ex, Hx) {
            let {
              id: Kx,
              start: rx,
              end: vx,
              size: Bx
            } = cx;
            if (cx.next(), Bx >= 0 && Kx < fx) {
              let ox = Hx;
              if (Bx > 4) {
                let Kx = cx.pos - (Bx - 4);
                for (; cx.pos > Kx;) Hx = Rx(xx, Ex, Hx)
              }
              Ex[--Hx] = ox, Ex[--Hx] = vx - xx, Ex[--Hx] = rx - xx, Ex[--Hx] = Kx
            } else - 3 == Bx ? px = Kx : -4 == Bx && (hx = Kx);
            return Hx
          }
          let tx = [],
            Ax = [];
          for (; cx.pos > 0;) Px(xx.start || 0, xx.bufferStart || 0, tx, Ax, -1, 0);
          let bx = null !== (Ex = xx.length) && void 0 !== Ex ? Ex : tx.length ? Ax[0] + tx[0].length : 0;
          return new Zx(Tx[xx.topID], tx.reverse(), Ax.reverse(), bx)
        }(xx)
      }
    }
    Zx.empty = new Zx(cx.none, [], [], 0);
    class jx {
      constructor(xx, Ex) {
        this.buffer = xx, this.index = Ex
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
    class Yx {
      constructor(xx, Ex, Hx) {
        this.buffer = xx, this.length = Ex, this.set = Hx
      }
      get type() {
        return cx.none
      }
      toString() {
        let xx = [];
        for (let Ex = 0; Ex < this.buffer.length;) xx.push(this.childString(Ex)), Ex = this.buffer[Ex + 3];
        return xx.join(",")
      }
      childString(xx) {
        let Ex = this.buffer[xx],
          Hx = this.buffer[xx + 3],
          Kx = this.set.types[Ex],
          rx = Kx.name;
        if (/\W/.test(rx) && !Kx.isError && (rx = JSON.stringify(rx)), Hx == (xx += 4)) return rx;
        let vx = [];
        for (; xx < Hx;) vx.push(this.childString(xx)), xx = this.buffer[xx + 3];
        return rx + "(" + vx.join(",") + ")"
      }
      findChild(xx, Ex, Hx, Kx, rx) {
        let {
          buffer: vx
        } = this, Bx = -1;
        for (let ox = xx; ox != Ex && !(Sx(rx, Kx, vx[ox + 1], vx[ox + 2]) && (Bx = ox, Hx > 0)); ox = vx[ox + 3]);
        return Bx
      }
      slice(xx, Ex, Hx) {
        let Kx = this.buffer,
          rx = new Uint16Array(Ex - xx),
          vx = 0;
        for (let Bx = xx, ox = 0; Bx < Ex;) {
          rx[ox++] = Kx[Bx++], rx[ox++] = Kx[Bx++] - Hx;
          let Ex = rx[ox++] = Kx[Bx++] - Hx;
          rx[ox++] = Kx[Bx++] - xx, vx = Math.max(vx, Ex)
        }
        return new Yx(rx, vx, this.set)
      }
    }

    function Sx(xx, Ex, Hx, Kx) {
      switch (xx) {
        case -2:
          return Hx < Ex;
        case -1:
          return Kx >= Ex && Hx < Ex;
        case 0:
          return Hx < Ex && Kx > Ex;
        case 1:
          return Hx <= Ex && Kx > Ex;
        case 2:
          return Kx > Ex;
        case 4:
          return !0
      }
    }

    function dx(xx, Ex, Hx, Kx) {
      for (var rx; xx.from == xx.to || (Hx < 1 ? xx.from >= Ex : xx.from > Ex) || (Hx > -1 ? xx.to <= Ex : xx.to < Ex);) {
        let Ex = !Kx && xx instanceof ux && xx.index < 0 ? null : xx.parent;
        if (!Ex) return xx;
        xx = Ex
      }
      let vx = Kx ? 0 : Px.IgnoreOverlays;
      if (Kx)
        for (let Bx = xx, ox = Bx.parent; ox; Bx = ox, ox = Bx.parent) Bx instanceof ux && Bx.index < 0 && (null === (rx = ox.enter(Ex, Hx, vx)) || void 0 === rx ? void 0 : rx.from) != Bx.from && (xx = ox);
      for (;;) {
        let Kx = xx.enter(Ex, Hx, vx);
        if (!Kx) return xx;
        xx = Kx
      }
    }
    class Gx {
      cursor() {
        return new nx(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)
      }
      getChild(xx) {
        let Ex = ax(this, xx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null);
        return Ex.length ? Ex[0] : null
      }
      getChildren(xx) {
        return ax(this, xx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
      }
      resolve(xx) {
        return dx(this, xx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !1)
      }
      resolveInner(xx) {
        return dx(this, xx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !0)
      }
      matchContext(xx) {
        return Rx(this.parent, xx)
      }
      enterUnfinishedNodesBefore(xx) {
        let Ex = this.childBefore(xx),
          Hx = this;
        for (; Ex;) {
          let xx = Ex.lastChild;
          if (!xx || xx.to != Ex.to) break;
          xx.type.isError && xx.from == xx.to ? (Hx = Ex, Ex = xx.prevSibling) : Ex = xx
        }
        return Hx
      }
      get node() {
        return this
      }
      get next() {
        return this.parent
      }
    }
    class ux extends Gx {
      constructor(xx, Ex, Hx, Kx) {
        super(), this._tree = xx, this.from = Ex, this.index = Hx, this._parent = Kx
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
      nextChild(xx, Ex, Hx, Kx) {
        let rx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        for (let vx = this;;) {
          for (let {
              children: Bx,
              positions: fx
            } = vx._tree, cx = Ex > 0 ? Bx.length : -1; xx != cx; xx += Ex) {
            let cx, Tx = Bx[xx],
              px = fx[xx] + vx.from;
            if (rx & Px.EnterBracketed && Tx instanceof Zx && (cx = ox.get(Tx)) && !cx.overlay && cx.bracketed && Hx >= px && Hx <= px + Tx.length || Sx(Kx, Hx, px, px + Tx.length))
              if (Tx instanceof Yx) {
                if (rx & Px.ExcludeBuffers) continue;
                let Bx = Tx.findChild(0, Tx.buffer.length, Ex, Hx - px, Kx);
                if (Bx > -1) return new Ax(new tx(vx, Tx, xx, px), null, Bx)
              } else if (rx & Px.IncludeAnonymous || !Tx.type.isAnonymous || wx(Tx)) {
              let Bx;
              if (!(rx & Px.IgnoreMounts) && (Bx = ox.get(Tx)) && !Bx.overlay) return new ux(Bx.tree, px, xx, vx);
              let fx = new ux(Tx, px, xx, vx);
              return rx & Px.IncludeAnonymous || !fx.type.isAnonymous ? fx : fx.nextChild(Ex < 0 ? Tx.children.length - 1 : 0, Ex, Hx, Kx, rx)
            }
          }
          if (rx & Px.IncludeAnonymous || !vx.type.isAnonymous) return null;
          if (xx = vx.index >= 0 ? vx.index + Ex : Ex < 0 ? -1 : vx._parent._tree.children.length, vx = vx._parent, !vx) return null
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
      enter(xx, Ex) {
        let Hx, Kx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (!(Kx & Px.IgnoreOverlays) && (Hx = ox.get(this._tree)) && Hx.overlay) {
          let rx = xx - this.from,
            vx = Kx & Px.EnterBracketed && Hx.bracketed;
          for (let {
              from: xx,
              to: Kx
            }
            of Hx.overlay)
            if ((Ex > 0 || vx ? xx <= rx : xx < rx) && (Ex < 0 || vx ? Kx >= rx : Kx > rx)) return new ux(Hx.tree, Hx.overlay[0].from + this.from, -1, this)
        }
        return this.nextChild(0, 1, xx, Ex, Kx)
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

    function ax(xx, Ex, Hx, Kx) {
      let rx = xx.cursor(),
        vx = [];
      if (!rx.firstChild()) return vx;
      if (null != Hx)
        for (let Bx = !1; !Bx;)
          if (Bx = rx.type.is(Hx), !rx.nextSibling()) return vx;
      for (;;) {
        if (null != Kx && rx.type.is(Kx)) return vx;
        if (rx.type.is(Ex) && vx.push(rx.node), !rx.nextSibling()) return null == Kx ? vx : []
      }
    }

    function Rx(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ex.length - 1;
      for (let Kx = xx; Hx >= 0; Kx = Kx.parent) {
        if (!Kx) return !1;
        if (!Kx.type.isAnonymous) {
          if (Ex[Hx] && Ex[Hx] != Kx.name) return !1;
          Hx--
        }
      }
      return !0
    }
    class tx {
      constructor(xx, Ex, Hx, Kx) {
        this.parent = xx, this.buffer = Ex, this.index = Hx, this.start = Kx
      }
    }
    class Ax extends Gx {
      get name() {
        return this.type.name
      }
      get from() {
        return this.context.start + this.context.buffer.buffer[this.index + 1]
      }
      get to() {
        return this.context.start + this.context.buffer.buffer[this.index + 2]
      }
      constructor(xx, Ex, Hx) {
        super(), this.context = xx, this._parent = Ex, this.index = Hx, this.type = xx.buffer.set.types[xx.buffer.buffer[Hx]]
      }
      child(xx, Ex, Hx) {
        let {
          buffer: Kx
        } = this.context, rx = Kx.findChild(this.index + 4, Kx.buffer[this.index + 3], xx, Ex - this.context.start, Hx);
        return rx < 0 ? null : new Ax(this.context, this, rx)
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
      enter(xx, Ex) {
        if ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0) & Px.ExcludeBuffers) return null;
        let {
          buffer: Hx
        } = this.context, Kx = Hx.findChild(this.index + 4, Hx.buffer[this.index + 3], Ex > 0 ? 1 : -1, xx - this.context.start, Ex);
        return Kx < 0 ? null : new Ax(this.context, this, Kx)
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
        } = this.context, Ex = xx.buffer[this.index + 3];
        return Ex < (this._parent ? xx.buffer[this._parent.index + 3] : xx.buffer.length) ? new Ax(this.context, this._parent, Ex) : this.externalSibling(1)
      }
      get prevSibling() {
        let {
          buffer: xx
        } = this.context, Ex = this._parent ? this._parent.index + 4 : 0;
        return this.index == Ex ? this.externalSibling(-1) : new Ax(this.context, this._parent, xx.findChild(Ex, this.index, -1, 0, 4))
      }
      get tree() {
        return null
      }
      toTree() {
        let xx = [],
          Ex = [],
          {
            buffer: Hx
          } = this.context,
          Kx = this.index + 4,
          rx = Hx.buffer[this.index + 3];
        if (rx > Kx) {
          let vx = Hx.buffer[this.index + 1];
          xx.push(Hx.slice(Kx, rx, vx)), Ex.push(0)
        }
        return new Zx(this.type, xx, Ex, this.to - this.from)
      }
      toString() {
        return this.context.buffer.childString(this.index)
      }
    }

    function bx(xx) {
      if (!xx.length) return null;
      let Ex = 0,
        Hx = xx[0];
      for (let vx = 1; vx < xx.length; vx++) {
        let Kx = xx[vx];
        (Kx.from > Hx.from || Kx.to < Hx.to) && (Hx = Kx, Ex = vx)
      }
      let Kx = Hx instanceof ux && Hx.index < 0 ? null : Hx.parent,
        rx = xx.slice();
      return Kx ? rx[Ex] = Kx : rx.splice(Ex, 1), new Qx(rx, Hx)
    }
    class Qx {
      constructor(xx, Ex) {
        this.heads = xx, this.node = Ex
      }
      get next() {
        return bx(this.heads)
      }
    }
    class nx {
      get name() {
        return this.type.name
      }
      constructor(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = Ex & ~Px.EnterBracketed, xx instanceof ux) this.yieldNode(xx);
        else {
          this._tree = xx.context.parent, this.buffer = xx.context;
          for (let Ex = xx._parent; Ex; Ex = Ex._parent) this.stack.unshift(Ex.index);
          this.bufferNode = xx, this.yieldBuf(xx.index)
        }
      }
      yieldNode(xx) {
        return !!xx && (this._tree = xx, this.type = xx.type, this.from = xx.from, this.to = xx.to, !0)
      }
      yieldBuf(xx, Ex) {
        this.index = xx;
        let {
          start: Hx,
          buffer: Kx
        } = this.buffer;
        return this.type = Ex || Kx.set.types[Kx.buffer[xx]], this.from = Hx + Kx.buffer[xx + 1], this.to = Hx + Kx.buffer[xx + 2], !0
      }
      yield(xx) {
        return !!xx && (xx instanceof ux ? (this.buffer = null, this.yieldNode(xx)) : (this.buffer = xx.context, this.yieldBuf(xx.index, xx.type)))
      }
      toString() {
        return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString()
      }
      enterChild(xx, Ex, Hx) {
        if (!this.buffer) return this.yield(this._tree.nextChild(xx < 0 ? this._tree._tree.children.length - 1 : 0, xx, Ex, Hx, this.mode));
        let {
          buffer: Kx
        } = this.buffer, rx = Kx.findChild(this.index + 4, Kx.buffer[this.index + 3], xx, Ex - this.buffer.start, Hx);
        return !(rx < 0) && (this.stack.push(this.index), this.yieldBuf(rx))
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
      enter(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.mode;
        return this.buffer ? !(Hx & Px.ExcludeBuffers) && this.enterChild(1, xx, Ex) : this.yield(this._tree.enter(xx, Ex, Hx))
      }
      parent() {
        if (!this.buffer) return this.yieldNode(this.mode & Px.IncludeAnonymous ? this._tree._parent : this._tree.parent);
        if (this.stack.length) return this.yieldBuf(this.stack.pop());
        let xx = this.mode & Px.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
        return this.buffer = null, this.yieldNode(xx)
      }
      sibling(xx) {
        if (!this.buffer) return !!this._tree._parent && this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + xx, xx, 0, 4, this.mode));
        let {
          buffer: Ex
        } = this.buffer, Hx = this.stack.length - 1;
        if (xx < 0) {
          let xx = Hx < 0 ? 0 : this.stack[Hx] + 4;
          if (this.index != xx) return this.yieldBuf(Ex.findChild(xx, this.index, -1, 0, 4))
        } else {
          let xx = Ex.buffer[this.index + 3];
          if (xx < (Hx < 0 ? Ex.buffer.length : Ex.buffer[this.stack[Hx] + 3])) return this.yieldBuf(xx)
        }
        return Hx < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + xx, xx, 0, 4, this.mode))
      }
      nextSibling() {
        return this.sibling(1)
      }
      prevSibling() {
        return this.sibling(-1)
      }
      atLastNode(xx) {
        let Ex, Hx, {
          buffer: Kx
        } = this;
        if (Kx) {
          if (xx > 0) {
            if (this.index < Kx.buffer.buffer.length) return !1
          } else
            for (let xx = 0; xx < this.index; xx++)
              if (Kx.buffer.buffer[xx + 3] < this.index) return !1;
          ({
            index: Ex,
            parent: Hx
          } = Kx)
        } else({
          index: Ex,
          _parent: Hx
        } = this._tree);
        for (; Hx;
          ({
            index: Ex,
            _parent: Hx
          } = Hx))
          if (Ex > -1)
            for (let Kx = Ex + xx, rx = xx < 0 ? -1 : Hx._tree.children.length; Kx != rx; Kx += xx) {
              let xx = Hx._tree.children[Kx];
              if (this.mode & Px.IncludeAnonymous || xx instanceof Yx || !xx.type.isAnonymous || wx(xx)) return !1
            }
        return !0
      }
      move(xx, Ex) {
        if (Ex && this.enterChild(xx, 0, 4)) return !0;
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
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        for (;
          (this.from == this.to || (Ex < 1 ? this.from >= xx : this.from > xx) || (Ex > -1 ? this.to <= xx : this.to < xx)) && this.parent(););
        for (; this.enterChild(1, xx, Ex););
        return this
      }
      get node() {
        if (!this.buffer) return this._tree;
        let xx = this.bufferNode,
          Ex = null,
          Hx = 0;
        if (xx && xx.context == this.buffer) xx: for (let Kx = this.index, rx = this.stack.length; rx >= 0;) {
          for (let vx = xx; vx; vx = vx._parent)
            if (vx.index == Kx) {
              if (Kx == this.index) return vx;
              Ex = vx, Hx = rx + 1;
              break xx
            } Kx = this.stack[--rx]
        }
        for (let Kx = Hx; Kx < this.stack.length; Kx++) Ex = new Ax(this.buffer, Ex, this.stack[Kx]);
        return this.bufferNode = new Ax(this.buffer, Ex, this.index)
      }
      get tree() {
        return this.buffer ? null : this._tree._tree
      }
      iterate(xx, Ex) {
        for (let Hx = 0;;) {
          let Kx = !1;
          if (this.type.isAnonymous || !1 !== xx(this)) {
            if (this.firstChild()) {
              Hx++;
              continue
            }
            this.type.isAnonymous || (Kx = !0)
          }
          for (;;) {
            if (Kx && Ex && Ex(this), Kx = this.type.isAnonymous, !Hx) return;
            if (this.nextSibling()) break;
            this.parent(), Hx--, Kx = !0
          }
        }
      }
      matchContext(xx) {
        if (!this.buffer) return Rx(this.node.parent, xx);
        let {
          buffer: Ex
        } = this.buffer, {
          types: Hx
        } = Ex.set;
        for (let Kx = xx.length - 1, rx = this.stack.length - 1; Kx >= 0; rx--) {
          if (rx < 0) return Rx(this._tree, xx, Kx);
          let vx = Hx[Ex.buffer[this.stack[rx]]];
          if (!vx.isAnonymous) {
            if (xx[Kx] && xx[Kx] != vx.name) return !1;
            Kx--
          }
        }
        return !0
      }
    }

    function wx(xx) {
      return xx.children.some((xx => xx instanceof Yx || !xx.type.isAnonymous || wx(xx)))
    }
    const Dx = new WeakMap;

    function Fx(xx, Ex) {
      if (!xx.isAnonymous || Ex instanceof Yx || Ex.type != xx) return 1;
      let Hx = Dx.get(Ex);
      if (null == Hx) {
        Hx = 1;
        for (let Kx of Ex.children) {
          if (Kx.type != xx || !(Kx instanceof Zx)) {
            Hx = 1;
            break
          }
          Hx += Fx(xx, Kx)
        }
        Dx.set(Ex, Hx)
      }
      return Hx
    }

    function Xx(xx, Ex, Hx, Kx, rx, vx, Bx, ox, fx) {
      let cx = 0;
      for (let Px = Kx; Px < rx; Px++) cx += Fx(xx, Ex[Px]);
      let Tx = Math.ceil(1.5 * cx / 8),
        px = [],
        hx = [];
      return function Ex(Hx, Kx, rx, Bx, ox) {
        for (let cx = rx; cx < Bx;) {
          let rx = cx,
            Px = Kx[cx],
            Zx = Fx(xx, Hx[cx]);
          for (cx++; cx < Bx; cx++) {
            let Ex = Fx(xx, Hx[cx]);
            if (Zx + Ex >= Tx) break;
            Zx += Ex
          }
          if (cx == rx + 1) {
            if (Zx > Tx) {
              let xx = Hx[rx];
              Ex(xx.children, xx.positions, 0, xx.children.length, Kx[rx] + ox);
              continue
            }
            px.push(Hx[rx])
          } else {
            let Ex = Kx[cx - 1] + Hx[cx - 1].length - Px;
            px.push(Xx(xx, Hx, Kx, rx, cx, Px, Ex, null, fx))
          }
          hx.push(Px + ox - vx)
        }
      }(Ex, Hx, Kx, rx, 0), (ox || fx)(px, hx, Bx)
    }
    class qx {
      constructor() {
        this.map = new WeakMap
      }
      setBuffer(xx, Ex, Hx) {
        let Kx = this.map.get(xx);
        Kx || this.map.set(xx, Kx = new Map), Kx.set(Ex, Hx)
      }
      getBuffer(xx, Ex) {
        let Hx = this.map.get(xx);
        return Hx && Hx.get(Ex)
      }
      set(xx, Ex) {
        xx instanceof Ax ? this.setBuffer(xx.context.buffer, xx.index, Ex) : xx instanceof ux && this.map.set(xx.tree, Ex)
      }
      get(xx) {
        return xx instanceof Ax ? this.getBuffer(xx.context.buffer, xx.index) : xx instanceof ux ? this.map.get(xx.tree) : void 0
      }
      cursorSet(xx, Ex) {
        xx.buffer ? this.setBuffer(xx.buffer.buffer, xx.index, Ex) : this.map.set(xx.tree, Ex)
      }
      cursorGet(xx) {
        return xx.buffer ? this.getBuffer(xx.buffer.buffer, xx.index) : this.map.get(xx.tree)
      }
    }
    class gx {
      constructor(xx, Ex, Hx, Kx) {
        let rx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          vx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.from = xx, this.to = Ex, this.tree = Hx, this.offset = Kx, this.open = (rx ? 1 : 0) | (vx ? 2 : 0)
      }
      get openStart() {
        return (1 & this.open) > 0
      }
      get openEnd() {
        return (2 & this.open) > 0
      }
      static addTree(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Kx = [new gx(0, xx.length, xx, 0, !1, Hx)];
        for (let rx of Ex) rx.to > xx.length && Kx.push(rx);
        return Kx
      }
      static applyChanges(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
        if (!Ex.length) return xx;
        let Kx = [],
          rx = 1,
          vx = xx.length ? xx[0] : null;
        for (let Bx = 0, ox = 0, fx = 0;; Bx++) {
          let cx = Bx < Ex.length ? Ex[Bx] : null,
            Tx = cx ? cx.fromA : 1e9;
          if (Tx - ox >= Hx)
            for (; vx && vx.from < Tx;) {
              let Ex = vx;
              if (ox >= Ex.from || Tx <= Ex.to || fx) {
                let xx = Math.max(Ex.from, ox) - fx,
                  Hx = Math.min(Ex.to, Tx) - fx;
                Ex = xx >= Hx ? null : new gx(xx, Hx, Ex.tree, Ex.offset + fx, Bx > 0, !!cx)
              }
              if (Ex && Kx.push(Ex), vx.to > Tx) break;
              vx = rx < xx.length ? xx[rx++] : null
            }
          if (!cx) break;
          ox = cx.toA, fx = cx.toA - cx.toB
        }
        return Kx
      }
    }
    class Vx {
      startParse(xx, Ex, Hx) {
        return "string" == typeof xx && (xx = new Ix(xx)), Hx = Hx ? Hx.length ? Hx.map((xx => new vx(xx.from, xx.to))) : [new vx(0, 0)] : [new vx(0, xx.length)], this.createParse(xx, Ex || [], Hx)
      }
      parse(xx, Ex, Hx) {
        let Kx = this.startParse(xx, Ex, Hx);
        for (;;) {
          let xx = Kx.advance();
          if (xx) return xx
        }
      }
    }
    class Ix {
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
      read(xx, Ex) {
        return this.string.slice(xx, Ex)
      }
    }
    new Bx({
      perNode: !0
    })
  },
  53455: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => hx,
      e: () => fx,
      g: () => px,
      k: () => Dx
    });
    var Kx = Hx(53449);
    let rx = 0;
    class vx {
      constructor(xx, Ex, Hx, Kx) {
        this.name = xx, this.set = Ex, this.base = Hx, this.modified = Kx, this.id = rx++
      }
      toString() {
        let {
          name: xx
        } = this;
        for (let Ex of this.modified) Ex.name && (xx = `${Ex.name}(${xx})`);
        return xx
      }
      static define(xx, Ex) {
        let Hx = "string" == typeof xx ? xx : "?";
        if (xx instanceof vx && (Ex = xx), null === Ex || void 0 === Ex ? void 0 : Ex.base) throw new Error("Can not derive from a modified tag");
        let Kx = new vx(Hx, [], null, []);
        if (Kx.set.push(Kx), Ex)
          for (let rx of Ex.set) Kx.set.push(rx);
        return Kx
      }
      static defineModifier(xx) {
        let Ex = new ox(xx);
        return xx => xx.modified.indexOf(Ex) > -1 ? xx : ox.get(xx.base || xx, xx.modified.concat(Ex).sort(((xx, Ex) => xx.id - Ex.id)))
      }
    }
    let Bx = 0;
    class ox {
      constructor(xx) {
        this.name = xx, this.instances = [], this.id = Bx++
      }
      static get(xx, Ex) {
        if (!Ex.length) return xx;
        let Hx = Ex[0].instances.find((Hx => {
          return Hx.base == xx && (Kx = Ex, rx = Hx.modified, Kx.length == rx.length && Kx.every(((xx, Ex) => xx == rx[Ex])));
          var Kx, rx
        }));
        if (Hx) return Hx;
        let Kx = [],
          rx = new vx(xx.name, Kx, xx, Ex);
        for (let vx of Ex) vx.instances.push(rx);
        let Bx = function(xx) {
          let Ex = [
            []
          ];
          for (let Hx = 0; Hx < xx.length; Hx++)
            for (let Kx = 0, rx = Ex.length; Kx < rx; Kx++) Ex.push(Ex[Kx].concat(xx[Hx]));
          return Ex.sort(((xx, Ex) => Ex.length - xx.length))
        }(Ex);
        for (let vx of xx.set)
          if (!vx.modified.length)
            for (let xx of Bx) Kx.push(ox.get(vx, xx));
        return rx
      }
    }

    function fx(xx) {
      let Ex = Object.create(null);
      for (let Hx in xx) {
        let Kx = xx[Hx];
        Array.isArray(Kx) || (Kx = [Kx]);
        for (let xx of Hx.split(" "))
          if (xx) {
            let Hx = [],
              rx = 2,
              vx = xx;
            for (let Ex = 0;;) {
              if ("..." == vx && Ex > 0 && Ex + 3 == xx.length) {
                rx = 1;
                break
              }
              let Kx = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(vx);
              if (!Kx) throw new RangeError("Invalid path: " + xx);
              if (Hx.push("*" == Kx[0] ? "" : '"' == Kx[0][0] ? JSON.parse(Kx[0]) : Kx[0]), Ex += Kx[0].length, Ex == xx.length) break;
              let Bx = xx[Ex++];
              if (Ex == xx.length && "!" == Bx) {
                rx = 0;
                break
              }
              if ("/" != Bx) throw new RangeError("Invalid path: " + xx);
              vx = xx.slice(Ex)
            }
            let Bx = Hx.length - 1,
              ox = Hx[Bx];
            if (!ox) throw new RangeError("Invalid path: " + xx);
            let fx = new Tx(Kx, rx, Bx > 0 ? Hx.slice(0, Bx) : null);
            Ex[ox] = fx.sort(Ex[ox])
          }
      }
      return cx.add(Ex)
    }
    const cx = new Kx.i({
      combine(xx, Ex) {
        let Hx, Kx, rx;
        for (; xx || Ex;) {
          if (!xx || Ex && xx.depth >= Ex.depth ? (rx = Ex, Ex = Ex.next) : (rx = xx, xx = xx.next), Hx && Hx.mode == rx.mode && !rx.context && !Hx.context) continue;
          let vx = new Tx(rx.tags, rx.mode, rx.context);
          Hx ? Hx.next = vx : Kx = vx, Hx = vx
        }
        return Kx
      }
    });
    class Tx {
      constructor(xx, Ex, Hx, Kx) {
        this.tags = xx, this.mode = Ex, this.context = Hx, this.next = Kx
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

    function px(xx, Ex) {
      let Hx = Object.create(null);
      for (let vx of xx)
        if (Array.isArray(vx.tag))
          for (let xx of vx.tag) Hx[xx.id] = vx.class;
        else Hx[vx.tag.id] = vx.class;
      let {
        scope: Kx,
        all: rx = null
      } = Ex || {};
      return {
        style: xx => {
          let Ex = rx;
          for (let Kx of xx)
            for (let xx of Kx.set) {
              let Kx = Hx[xx.id];
              if (Kx) {
                Ex = Ex ? Ex + " " + Kx : Kx;
                break
              }
            }
          return Ex
        },
        scope: Kx
      }
    }

    function hx(xx, Ex, Hx) {
      let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        rx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : xx.length,
        vx = new Px(Kx, Array.isArray(Ex) ? Ex : [Ex], Hx);
      vx.highlightRange(xx.cursor(), Kx, rx, "", vx.highlighters), vx.flush(rx)
    }
    Tx.empty = new Tx([], 2, null);
    class Px {
      constructor(xx, Ex, Hx) {
        this.at = xx, this.highlighters = Ex, this.span = Hx, this.class = ""
      }
      startSpan(xx, Ex) {
        Ex != this.class && (this.flush(xx), xx > this.at && (this.at = xx), this.class = Ex)
      }
      flush(xx) {
        xx > this.at && this.class && this.span(this.at, xx, this.class)
      }
      highlightRange(xx, Ex, Hx, rx, vx) {
        let {
          type: Bx,
          from: ox,
          to: fx
        } = xx;
        if (ox >= Hx || fx <= Ex) return;
        Bx.isTop && (vx = this.highlighters.filter((xx => !xx.scope || xx.scope(Bx))));
        let px = rx,
          hx = function(xx) {
            let Ex = xx.type.prop(cx);
            for (; Ex && Ex.context && !xx.matchContext(Ex.context);) Ex = Ex.next;
            return Ex || null
          }(xx) || Tx.empty,
          Px = function(xx, Ex) {
            let Hx = null;
            for (let Kx of xx) {
              let xx = Kx.style(Ex);
              xx && (Hx = Hx ? Hx + " " + xx : xx)
            }
            return Hx
          }(vx, hx.tags);
        if (Px && (px && (px += " "), px += Px, 1 == hx.mode && (rx += (rx ? " " : "") + Px)), this.startSpan(Math.max(Ex, ox), px), hx.opaque) return;
        let Zx = xx.tree && xx.tree.prop(Kx.i.mounted);
        if (Zx && Zx.overlay) {
          let Kx = xx.node.enter(Zx.overlay[0].from + ox, 1),
            Bx = this.highlighters.filter((xx => !xx.scope || xx.scope(Zx.tree.type))),
            cx = xx.firstChild();
          for (let Tx = 0, hx = ox;; Tx++) {
            let Px = Tx < Zx.overlay.length ? Zx.overlay[Tx] : null,
              jx = Px ? Px.from + ox : fx,
              Yx = Math.max(Ex, hx),
              Sx = Math.min(Hx, jx);
            if (Yx < Sx && cx)
              for (; xx.from < Sx && (this.highlightRange(xx, Yx, Sx, rx, vx), this.startSpan(Math.min(Sx, xx.to), px), !(xx.to >= jx) && xx.nextSibling()););
            if (!Px || jx > Hx) break;
            hx = Px.to + ox, hx > Ex && (this.highlightRange(Kx.cursor(), Math.max(Ex, Px.from + ox), Math.min(Hx, hx), "", Bx), this.startSpan(Math.min(Hx, hx), px))
          }
          cx && xx.parent()
        } else if (xx.firstChild()) {
          Zx && (rx = "");
          do {
            if (!(xx.to <= Ex)) {
              if (xx.from >= Hx) break;
              this.highlightRange(xx, Ex, Hx, rx, vx), this.startSpan(Math.min(Hx, xx.to), px)
            }
          } while (xx.nextSibling());
          xx.parent()
        }
      }
    }
    const Zx = vx.define,
      jx = Zx(),
      Yx = Zx(),
      Sx = Zx(Yx),
      dx = Zx(Yx),
      Gx = Zx(),
      ux = Zx(Gx),
      ax = Zx(Gx),
      Rx = Zx(),
      tx = Zx(Rx),
      Ax = Zx(),
      bx = Zx(),
      Qx = Zx(),
      nx = Zx(Qx),
      wx = Zx(),
      Dx = {
        comment: jx,
        lineComment: Zx(jx),
        blockComment: Zx(jx),
        docComment: Zx(jx),
        name: Yx,
        variableName: Zx(Yx),
        typeName: Sx,
        tagName: Zx(Sx),
        propertyName: dx,
        attributeName: Zx(dx),
        className: Zx(Yx),
        labelName: Zx(Yx),
        namespace: Zx(Yx),
        macroName: Zx(Yx),
        literal: Gx,
        string: ux,
        docString: Zx(ux),
        character: Zx(ux),
        attributeValue: Zx(ux),
        number: ax,
        integer: Zx(ax),
        float: Zx(ax),
        bool: Zx(Gx),
        regexp: Zx(Gx),
        escape: Zx(Gx),
        color: Zx(Gx),
        url: Zx(Gx),
        keyword: Ax,
        self: Zx(Ax),
        null: Zx(Ax),
        atom: Zx(Ax),
        unit: Zx(Ax),
        modifier: Zx(Ax),
        operatorKeyword: Zx(Ax),
        controlKeyword: Zx(Ax),
        definitionKeyword: Zx(Ax),
        moduleKeyword: Zx(Ax),
        operator: bx,
        derefOperator: Zx(bx),
        arithmeticOperator: Zx(bx),
        logicOperator: Zx(bx),
        bitwiseOperator: Zx(bx),
        compareOperator: Zx(bx),
        updateOperator: Zx(bx),
        definitionOperator: Zx(bx),
        typeOperator: Zx(bx),
        controlOperator: Zx(bx),
        punctuation: Qx,
        separator: Zx(Qx),
        bracket: nx,
        angleBracket: Zx(nx),
        squareBracket: Zx(nx),
        paren: Zx(nx),
        brace: Zx(nx),
        content: Rx,
        heading: tx,
        heading1: Zx(tx),
        heading2: Zx(tx),
        heading3: Zx(tx),
        heading4: Zx(tx),
        heading5: Zx(tx),
        heading6: Zx(tx),
        contentSeparator: Zx(Rx),
        list: Zx(Rx),
        quote: Zx(Rx),
        emphasis: Zx(Rx),
        strong: Zx(Rx),
        link: Zx(Rx),
        monospace: Zx(Rx),
        strikethrough: Zx(Rx),
        inserted: Zx(),
        deleted: Zx(),
        changed: Zx(),
        invalid: Zx(),
        meta: wx,
        documentMeta: Zx(wx),
        annotation: Zx(wx),
        processingInstruction: Zx(wx),
        definition: vx.defineModifier("definition"),
        constant: vx.defineModifier("constant"),
        function: vx.defineModifier("function"),
        standard: vx.defineModifier("standard"),
        local: vx.defineModifier("local"),
        special: vx.defineModifier("special")
      };
    for (let Fx in Dx) {
      let xx = Dx[Fx];
      xx instanceof vx && (xx.name = Fx)
    }
    px([{
      tag: Dx.link,
      class: "tok-link"
    }, {
      tag: Dx.heading,
      class: "tok-heading"
    }, {
      tag: Dx.emphasis,
      class: "tok-emphasis"
    }, {
      tag: Dx.strong,
      class: "tok-strong"
    }, {
      tag: Dx.keyword,
      class: "tok-keyword"
    }, {
      tag: Dx.atom,
      class: "tok-atom"
    }, {
      tag: Dx.bool,
      class: "tok-bool"
    }, {
      tag: Dx.url,
      class: "tok-url"
    }, {
      tag: Dx.labelName,
      class: "tok-labelName"
    }, {
      tag: Dx.inserted,
      class: "tok-inserted"
    }, {
      tag: Dx.deleted,
      class: "tok-deleted"
    }, {
      tag: Dx.literal,
      class: "tok-literal"
    }, {
      tag: Dx.string,
      class: "tok-string"
    }, {
      tag: Dx.number,
      class: "tok-number"
    }, {
      tag: [Dx.regexp, Dx.escape, Dx.special(Dx.string)],
      class: "tok-string2"
    }, {
      tag: Dx.variableName,
      class: "tok-variableName"
    }, {
      tag: Dx.local(Dx.variableName),
      class: "tok-variableName tok-local"
    }, {
      tag: Dx.definition(Dx.variableName),
      class: "tok-variableName tok-definition"
    }, {
      tag: Dx.special(Dx.variableName),
      class: "tok-variableName2"
    }, {
      tag: Dx.definition(Dx.propertyName),
      class: "tok-propertyName tok-definition"
    }, {
      tag: Dx.typeName,
      class: "tok-typeName"
    }, {
      tag: Dx.namespace,
      class: "tok-namespace"
    }, {
      tag: Dx.className,
      class: "tok-className"
    }, {
      tag: Dx.macroName,
      class: "tok-macroName"
    }, {
      tag: Dx.propertyName,
      class: "tok-propertyName"
    }, {
      tag: Dx.operator,
      class: "tok-operator"
    }, {
      tag: Dx.comment,
      class: "tok-comment"
    }, {
      tag: Dx.meta,
      class: "tok-meta"
    }, {
      tag: Dx.invalid,
      class: "tok-invalid"
    }, {
      tag: Dx.punctuation,
      class: "tok-punctuation"
    }])
  },
  53464: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => ox.h,
      h: () => Bx.w,
      i: () => Bx.L,
      j: () => Bx.P,
      l: () => ox.m,
      p: () => tH,
      t: () => ox.J,
      v: () => ox.bb
    });
    var Kx = Hx(1685),
      rx = Hx(1680),
      vx = Hx(76),
      Bx = Hx(53421),
      ox = Hx(53423),
      fx = Hx(53441),
      cx = Hx(53449);

    function Tx(xx, Ex) {
      return Hx => {
        let {
          state: Kx,
          dispatch: rx
        } = Hx;
        if (Kx.readOnly) return !1;
        let vx = xx(Ex, Kx);
        return !!vx && (rx(Kx.update(vx)), !0)
      }
    }
    const px = Tx(Sx, 0),
      hx = Tx(Yx, 0),
      Px = Tx(((xx, Ex) => Yx(xx, Ex, function(xx) {
        let Ex = [];
        for (let Hx of xx.selection.Ph) {
          let Kx = xx.doc.lineAt(Hx.from),
            rx = Hx.to <= Kx.to ? Kx : xx.doc.lineAt(Hx.to);
          rx.from > Kx.from && rx.from == Hx.to && (rx = Hx.to == Kx.to + 1 ? Kx : xx.doc.lineAt(Hx.to - 1));
          let vx = Ex.length - 1;
          vx >= 0 && Ex[vx].to > Kx.from ? Ex[vx].to = rx.to : Ex.push({
            from: Kx.from + /^\s*/.exec(Kx.text)[0].length,
            to: rx.to
          })
        }
        return Ex
      }(Ex))), 0);

    function Zx(xx, Ex) {
      let Hx = xx.languageDataAt("commentTokens", Ex, 1);
      return Hx.length ? Hx[0] : {}
    }
    const jx = 50;

    function Yx(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ex.selection.Ph,
        Kx = Hx.map((xx => Zx(Ex, xx.from).block));
      if (!Kx.every((xx => xx))) return null;
      let rx = Hx.map(((xx, Hx) => function(xx, Ex, Hx, Kx) {
        let rx, vx, {
            open: Bx,
            close: ox
          } = Ex,
          fx = xx.sliceDoc(Hx - jx, Hx),
          cx = xx.sliceDoc(Kx, Kx + jx),
          Tx = /\s*$/.exec(fx)[0].length,
          px = /^\s*/.exec(cx)[0].length,
          hx = fx.length - Tx;
        if (fx.slice(hx - Bx.length, hx) == Bx && cx.slice(px, px + ox.length) == ox) return {
          open: {
            pos: Hx - Tx,
            margin: Tx && 1
          },
          close: {
            pos: Kx + px,
            margin: px && 1
          }
        };
        Kx - Hx <= 2 * jx ? rx = vx = xx.sliceDoc(Hx, Kx) : (rx = xx.sliceDoc(Hx, Hx + jx), vx = xx.sliceDoc(Kx - jx, Kx));
        let Px = /^\s*/.exec(rx)[0].length,
          Zx = /\s*$/.exec(vx)[0].length,
          Yx = vx.length - Zx - ox.length;
        return rx.slice(Px, Px + Bx.length) == Bx && vx.slice(Yx, Yx + ox.length) == ox ? {
          open: {
            pos: Hx + Px + Bx.length,
            margin: /\s/.test(rx.charAt(Px + Bx.length)) ? 1 : 0
          },
          close: {
            pos: Kx - Zx - ox.length,
            margin: /\s/.test(vx.charAt(Yx - 1)) ? 1 : 0
          }
        } : null
      }(Ex, Kx[Hx], xx.from, xx.to)));
      if (2 != xx && !rx.every((xx => xx))) return {
        changes: Ex.changes(Hx.map(((xx, Ex) => rx[Ex] ? [] : [{
          from: xx.from,
          insert: Kx[Ex].open + " "
        }, {
          from: xx.to,
          insert: " " + Kx[Ex].close
        }])))
      };
      if (1 != xx && rx.some((xx => xx))) {
        let xx = [];
        for (let Ex, Hx = 0; Hx < rx.length; Hx++)
          if (Ex = rx[Hx]) {
            let rx = Kx[Hx],
              {
                open: vx,
                close: Bx
              } = Ex;
            xx.push({
              from: vx.pos - rx.open.length,
              to: vx.pos + vx.margin
            }, {
              from: Bx.pos - Bx.margin,
              to: Bx.pos + rx.close.length
            })
          } return {
          changes: xx
        }
      }
      return null
    }

    function Sx(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ex.selection.Ph,
        Kx = [],
        rx = -1;
      xx: for (let {
          from: vx,
          to: Bx
        }
        of Hx) {
        let xx, Hx = Kx.length,
          ox = 1e9;
        for (let fx = vx; fx <= Bx;) {
          let Hx = Ex.doc.lineAt(fx);
          if (void 0 == xx && (xx = Zx(Ex, Hx.from).line, !xx)) continue xx;
          if (Hx.from > rx && (vx == Bx || Bx > Hx.from)) {
            rx = Hx.from;
            let Ex = /^\s*/.exec(Hx.text)[0].length,
              vx = Ex == Hx.length,
              Bx = Hx.text.slice(Ex, Ex + xx.length) == xx ? Ex : -1;
            Ex < Hx.text.length && Ex < ox && (ox = Ex), Kx.push({
              line: Hx,
              comment: Bx,
              token: xx,
              indent: Ex,
              empty: vx,
              single: !1
            })
          }
          fx = Hx.to + 1
        }
        if (ox < 1e9)
          for (let Ex = Hx; Ex < Kx.length; Ex++) Kx[Ex].indent < Kx[Ex].line.text.length && (Kx[Ex].indent = ox);
        Kx.length == Hx + 1 && (Kx[Hx].single = !0)
      }
      if (2 != xx && Kx.some((xx => xx.comment < 0 && (!xx.empty || xx.single)))) {
        let xx = [];
        for (let {
            line: Ex,
            token: rx,
            indent: vx,
            empty: Bx,
            single: ox
          }
          of Kx) !ox && Bx || xx.push({
          from: Ex.from + vx,
          insert: rx + " "
        });
        let Hx = Ex.changes(xx);
        return {
          changes: Hx,
          selection: Ex.selection.map(Hx, 1)
        }
      }
      if (1 != xx && Kx.some((xx => xx.comment >= 0))) {
        let xx = [];
        for (let {
            line: Ex,
            comment: Hx,
            token: rx
          }
          of Kx)
          if (Hx >= 0) {
            let Kx = Ex.from + Hx,
              vx = Kx + rx.length;
            " " == Ex.text[vx - Ex.from] && vx++, xx.push({
              from: Kx,
              to: vx
            })
          } return {
          changes: xx
        }
      }
      return null
    }
    const dx = Bx.d.define(),
      Gx = Bx.d.define(),
      ux = Bx.s.define(),
      ax = Bx.s.define({
        combine: xx => (0, Bx.bb)(xx, {
          minDepth: 100,
          newGroupDelay: 500,
          joinToEvent: (xx, Ex) => Ex
        }, {
          minDepth: Math.max,
          newGroupDelay: Math.min,
          joinToEvent: (xx, Ex) => (Hx, Kx) => xx(Hx, Kx) || Ex(Hx, Kx)
        })
      }),
      Rx = Bx.P.define({
        create: () => Ux.empty,
        update(xx, Ex) {
          let Hx = Ex.state.facet(ax),
            Kx = Ex.annotation(dx);
          if (Kx) {
            let rx = wx.fromTransaction(Ex, Kx.selection),
              vx = Kx.side,
              Bx = 0 == vx ? xx.undone : xx.done;
            return Bx = rx ? Dx(Bx, Bx.length, Hx.minDepth, rx) : gx(Bx, Ex.startState.selection), new Ux(0 == vx ? Kx.rest : Bx, 0 == vx ? Bx : Kx.rest)
          }
          let rx = Ex.annotation(Gx);
          if ("full" != rx && "before" != rx || (xx = xx.isolate()), !1 === Ex.annotation(Bx.V.addToHistory)) return Ex.changes.empty ? xx : xx.addMapping(Ex.changes.desc);
          let vx = wx.fromTransaction(Ex),
            ox = Ex.annotation(Bx.V.time),
            fx = Ex.annotation(Bx.V.userEvent);
          return vx ? xx = xx.addChanges(vx, ox, fx, Hx, Ex) : Ex.selection && (xx = xx.addSelection(Ex.startState.selection, ox, fx, Hx.newGroupDelay)), "full" != rx && "after" != rx || (xx = xx.isolate()), xx
        },
        toJSON: xx => ({
          done: xx.done.map((xx => xx.toJSON())),
          undone: xx.undone.map((xx => xx.toJSON()))
        }),
        fromJSON: xx => new Ux(xx.done.map(wx.fromJSON), xx.undone.map(wx.fromJSON))
      });

    function tx(xx, Ex) {
      return function(Hx) {
        let {
          state: Kx,
          dispatch: rx
        } = Hx;
        if (!Ex && Kx.readOnly) return !1;
        let vx = Kx.field(Rx, !1);
        if (!vx) return !1;
        let Bx = vx.pop(xx, Kx, Ex);
        return !!Bx && (rx(Bx), !0)
      }
    }
    const Ax = tx(0, !1),
      bx = tx(1, !1),
      Qx = tx(0, !0),
      nx = tx(1, !0);
    class wx {
      constructor(xx, Ex, Hx, Kx, rx) {
        this.changes = xx, this.effects = Ex, this.mapped = Hx, this.startSelection = Kx, this.selectionsAfter = rx
      }
      setSelAfter(xx) {
        return new wx(this.changes, this.effects, this.mapped, this.startSelection, xx)
      }
      toJSON() {
        var xx, Ex, Hx;
        return {
          changes: null === (xx = this.changes) || void 0 === xx ? void 0 : xx.toJSON(),
          mapped: null === (Ex = this.mapped) || void 0 === Ex ? void 0 : Ex.toJSON(),
          startSelection: null === (Hx = this.startSelection) || void 0 === Hx ? void 0 : Hx.toJSON(),
          selectionsAfter: this.selectionsAfter.map((xx => xx.toJSON()))
        }
      }
      static fromJSON(xx) {
        return new wx(xx.changes && Bx.ChangeSet.fromJSON(xx.changes), [], xx.mapped && Bx.h.fromJSON(xx.mapped), xx.startSelection && Bx.o.fromJSON(xx.startSelection), xx.selectionsAfter.map(Bx.o.fromJSON))
      }
      static fromTransaction(xx, Ex) {
        let Hx = Xx;
        for (let Kx of xx.startState.facet(ux)) {
          let Ex = Kx(xx);
          Ex.length && (Hx = Hx.concat(Ex))
        }
        return !Hx.length && xx.changes.empty ? null : new wx(xx.changes.invert(xx.startState.doc), Hx, void 0, Ex || xx.startState.selection, Xx)
      }
      static selection(xx) {
        return new wx(void 0, Xx, void 0, void 0, xx)
      }
    }

    function Dx(xx, Ex, Hx, Kx) {
      let rx = Ex + 1 > Hx + 20 ? Ex - Hx - 1 : 0,
        vx = xx.slice(rx, Ex);
      return vx.push(Kx), vx
    }

    function Fx(xx, Ex) {
      return xx.length ? Ex.length ? xx.concat(Ex) : xx : Ex
    }
    const Xx = [],
      qx = 200;

    function gx(xx, Ex) {
      if (xx.length) {
        let Hx = xx[xx.length - 1],
          Kx = Hx.selectionsAfter.slice(Math.max(0, Hx.selectionsAfter.length - qx));
        return Kx.length && Kx[Kx.length - 1].eq(Ex) ? xx : (Kx.push(Ex), Dx(xx, xx.length - 1, 1e9, Hx.setSelAfter(Kx)))
      }
      return [wx.selection([Ex])]
    }

    function Vx(xx) {
      let Ex = xx[xx.length - 1],
        Hx = xx.slice();
      return Hx[xx.length - 1] = Ex.setSelAfter(Ex.selectionsAfter.slice(0, Ex.selectionsAfter.length - 1)), Hx
    }

    function Ix(xx, Ex) {
      if (!xx.length) return xx;
      let Hx = xx.length,
        Kx = Xx;
      for (; Hx;) {
        let rx = lx(xx[Hx - 1], Ex, Kx);
        if (rx.changes && !rx.changes.empty || rx.effects.length) {
          let Ex = xx.slice(0, Hx);
          return Ex[Hx - 1] = rx, Ex
        }
        Ex = rx.mapped, Hx--, Kx = rx.selectionsAfter
      }
      return Kx.length ? [wx.selection(Kx)] : Xx
    }

    function lx(xx, Ex, Hx) {
      let Kx = Fx(xx.selectionsAfter.length ? xx.selectionsAfter.map((xx => xx.map(Ex))) : Xx, Hx);
      if (!xx.changes) return wx.selection(Kx);
      let rx = xx.changes.map(Ex),
        vx = Ex.mapDesc(xx.changes, !0),
        ox = xx.mapped ? xx.mapped.composeDesc(vx) : vx;
      return new wx(rx, Bx.L.mapEffects(xx.effects, Ex), ox, xx.startSelection.map(vx), Kx)
    }
    const yx = /^(input\.type|delete)($|\.)/;
    class Ux {
      constructor(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
        this.done = xx, this.undone = Ex, this.prevTime = Hx, this.prevUserEvent = Kx
      }
      isolate() {
        return this.prevTime ? new Ux(this.done, this.undone) : this
      }
      addChanges(xx, Ex, Hx, Kx, rx) {
        let vx = this.done,
          ox = vx[vx.length - 1];
        return vx = ox && ox.changes && !ox.changes.empty && xx.changes && (!Hx || yx.test(Hx)) && (!ox.selectionsAfter.length && Ex - this.prevTime < Kx.newGroupDelay && Kx.joinToEvent(rx, function(xx, Ex) {
          let Hx = [],
            Kx = !1;
          return xx.iterChangedRanges(((xx, Ex) => Hx.push(xx, Ex))), Ex.iterChangedRanges(((xx, Ex, rx, vx) => {
            for (let Bx = 0; Bx < Hx.length;) {
              let xx = Hx[Bx++],
                Ex = Hx[Bx++];
              vx >= xx && rx <= Ex && (Kx = !0)
            }
          })), Kx
        }(ox.changes, xx.changes)) || "input.type.compose" == Hx) ? Dx(vx, vx.length - 1, Kx.minDepth, new wx(xx.changes.compose(ox.changes), Fx(Bx.L.mapEffects(xx.effects, ox.changes), ox.effects), ox.mapped, ox.startSelection, Xx)) : Dx(vx, vx.length, Kx.minDepth, xx), new Ux(vx, Xx, Ex, Hx)
      }
      addSelection(xx, Ex, Hx, Kx) {
        let rx = this.done.length ? this.done[this.done.length - 1].selectionsAfter : Xx;
        return rx.length > 0 && Ex - this.prevTime < Kx && Hx == this.prevUserEvent && Hx && /^select($|\.)/.test(Hx) && (vx = rx[rx.length - 1], Bx = xx, vx.Ph.length == Bx.Ph.length && 0 === vx.Ph.filter(((xx, Ex) => xx.empty != Bx.Ph[Ex].empty)).length) ? this : new Ux(gx(this.done, xx), this.undone, Ex, Hx);
        var vx, Bx
      }
      addMapping(xx) {
        return new Ux(Ix(this.done, xx), Ix(this.undone, xx), this.prevTime, this.prevUserEvent)
      }
      pop(xx, Ex, Hx) {
        let Kx = 0 == xx ? this.done : this.undone;
        if (0 == Kx.length) return null;
        let rx = Kx[Kx.length - 1],
          vx = rx.selectionsAfter[0] || (rx.startSelection ? rx.startSelection.map(rx.changes.invertedDesc, 1) : Ex.selection);
        if (Hx && rx.selectionsAfter.length) return Ex.update({
          selection: rx.selectionsAfter[rx.selectionsAfter.length - 1],
          annotations: dx.of({
            side: xx,
            rest: Vx(Kx),
            selection: vx
          }),
          userEvent: 0 == xx ? "select.undo" : "select.redo",
          scrollIntoView: !0
        });
        if (rx.changes) {
          let Hx = 1 == Kx.length ? Xx : Kx.slice(0, Kx.length - 1);
          return rx.mapped && (Hx = Ix(Hx, rx.mapped)), Ex.update({
            changes: rx.changes,
            selection: rx.startSelection,
            effects: rx.effects,
            annotations: dx.of({
              side: xx,
              rest: Hx,
              selection: vx
            }),
            filter: !1,
            userEvent: 0 == xx ? "undo" : "redo",
            scrollIntoView: !0
          })
        }
        return null
      }
    }
    Ux.empty = new Ux(Xx, Xx);
    const kx = [{
      key: "Mod-z",
      run: Ax,
      preventDefault: !0
    }, {
      key: "Mod-y",
      mac: "Mod-Shift-z",
      run: bx,
      preventDefault: !0
    }, {
      linux: "Ctrl-Shift-z",
      run: bx,
      preventDefault: !0
    }, {
      key: "Mod-u",
      run: Qx,
      preventDefault: !0
    }, {
      key: "Alt-u",
      mac: "Mod-Shift-u",
      run: nx,
      preventDefault: !0
    }];

    function Mx(xx, Ex) {
      return Bx.o.create(xx.Ph.map(Ex), xx.mainIndex)
    }

    function Jx(xx, Ex) {
      return xx.update({
        selection: Ex,
        scrollIntoView: !0,
        userEvent: "select"
      })
    }

    function ex(xx, Ex) {
      let {
        state: Hx,
        dispatch: Kx
      } = xx, rx = Mx(Hx.selection, Ex);
      return !rx.eq(Hx.selection, !0) && (Kx(Jx(Hx, rx)), !0)
    }

    function mx(xx, Ex) {
      return Bx.o.cursor(Ex ? xx.to : xx.from)
    }

    function Lx(xx, Ex) {
      return ex(xx, (Hx => Hx.empty ? xx.moveByChar(Hx, Ex) : mx(Hx, Ex)))
    }

    function Ox(xx) {
      return xx.textDirectionAt(xx.state.selection.main.head) == ox.f.LTR
    }
    const Wx = xx => Lx(xx, !Ox(xx)),
      ix = xx => Lx(xx, Ox(xx));

    function zx(xx, Ex) {
      return ex(xx, (Hx => Hx.empty ? xx.moveByGroup(Hx, Ex) : mx(Hx, Ex)))
    }
    "undefined" != typeof Intl && Intl.Segmenter;

    function Nx(xx, Ex, Hx) {
      if (Ex.type.prop(Hx)) return !0;
      let Kx = Ex.to - Ex.from;
      return Kx && (Kx > 2 || /[^\s,.;:]/.test(xx.sliceDoc(Ex.from, Ex.to))) || Ex.firstChild
    }

    function Cx(xx, Ex, Hx) {
      let Kx, rx, vx = (0, fx.sb)(xx).resolveInner(Ex.head),
        ox = Hx ? cx.i.closedBy : cx.i.openedBy;
      for (let Bx = Ex.head;;) {
        let Ex = Hx ? vx.childAfter(Bx) : vx.childBefore(Bx);
        if (!Ex) break;
        Nx(xx, Ex, ox) ? vx = Ex : Bx = Hx ? Ex.to : Ex.from
      }
      return rx = vx.type.prop(ox) && (Kx = Hx ? (0, fx.db)(xx, vx.from, 1) : (0, fx.db)(xx, vx.to, -1)) && Kx.matched ? Hx ? Kx.end.to : Kx.end.from : Hx ? vx.to : vx.from, Bx.o.cursor(rx, Hx ? -1 : 1)
    }

    function sx(xx, Ex) {
      return ex(xx, (Hx => {
        if (!Hx.empty) return mx(Hx, Ex);
        let Kx = xx.moveVertically(Hx, Ex);
        return Kx.head != Hx.head ? Kx : xx.moveToLineBoundary(Hx, Ex)
      }))
    }
    const xE = xx => sx(xx, !1),
      EE = xx => sx(xx, !0);

    function HE(xx) {
      let Ex, Hx = xx.scrollDOM.clientHeight < xx.scrollDOM.scrollHeight - 2,
        Kx = 0,
        rx = 0;
      if (Hx) {
        for (let Ex of xx.state.facet(ox.h.scrollMargins)) {
          let Hx = Ex(xx);
          (null === Hx || void 0 === Hx ? void 0 : Hx.top) && (Kx = Math.max(null === Hx || void 0 === Hx ? void 0 : Hx.top, Kx)), (null === Hx || void 0 === Hx ? void 0 : Hx.bottom) && (rx = Math.max(null === Hx || void 0 === Hx ? void 0 : Hx.bottom, rx))
        }
        Ex = xx.scrollDOM.clientHeight - Kx - rx
      } else Ex = (xx.dom.ownerDocument.defaultView || window).innerHeight;
      return {
        marginTop: Kx,
        marginBottom: rx,
        selfScroll: Hx,
        height: Math.max(xx.defaultLineHeight, Ex - 5)
      }
    }

    function KE(xx, Ex) {
      let Hx, Kx = HE(xx),
        {
          state: rx
        } = xx,
        vx = Mx(rx.selection, (Hx => Hx.empty ? xx.moveVertically(Hx, Ex, Kx.height) : mx(Hx, Ex)));
      if (vx.eq(rx.selection)) return !1;
      if (Kx.selfScroll) {
        let Ex = xx.coordsAtPos(rx.selection.main.head),
          Bx = xx.scrollDOM.getBoundingClientRect(),
          fx = Bx.top + Kx.marginTop,
          cx = Bx.bottom - Kx.marginBottom;
        Ex && Ex.top > fx && Ex.bottom < cx && (Hx = ox.h.scrollIntoView(vx.main.head, {
          y: "start",
          yMargin: Ex.top - fx
        }))
      }
      return xx.dispatch(Jx(rx, vx), {
        effects: Hx
      }), !0
    }
    const rE = xx => KE(xx, !1),
      vE = xx => KE(xx, !0);

    function BE(xx, Ex, Hx) {
      let Kx = xx.lineBlockAt(Ex.head),
        rx = xx.moveToLineBoundary(Ex, Hx);
      if (rx.head == Ex.head && rx.head != (Hx ? Kx.to : Kx.from) && (rx = xx.moveToLineBoundary(Ex, Hx, !1)), !Hx && rx.head == Kx.from && Kx.length) {
        let Hx = /^\s*/.exec(xx.state.sliceDoc(Kx.from, Math.min(Kx.from + 100, Kx.to)))[0].length;
        Hx && Ex.head != Kx.from + Hx && (rx = Bx.o.cursor(Kx.from + Hx))
      }
      return rx
    }

    function oE(xx, Ex, Hx) {
      let Kx = !1,
        rx = Mx(xx.selection, (Ex => {
          let rx = (0, fx.db)(xx, Ex.head, -1) || (0, fx.db)(xx, Ex.head, 1) || Ex.head > 0 && (0, fx.db)(xx, Ex.head - 1, 1) || Ex.head < xx.doc.length && (0, fx.db)(xx, Ex.head + 1, -1);
          if (!rx || !rx.end) return Ex;
          Kx = !0;
          let vx = rx.start.from == Ex.head ? rx.end.to : rx.end.from;
          return Hx ? Bx.o.range(Ex.anchor, vx) : Bx.o.cursor(vx)
        }));
      return !!Kx && (Ex(Jx(xx, rx)), !0)
    }

    function fE(xx, Ex) {
      let Hx = Mx(xx.state.selection, (xx => {
        let Hx = Ex(xx);
        return Bx.o.range(xx.anchor, Hx.head, Hx.goalColumn, Hx.bidiLevel || void 0, Hx.assoc)
      }));
      return !Hx.eq(xx.state.selection) && (xx.dispatch(Jx(xx.state, Hx)), !0)
    }

    function cE(xx, Ex) {
      return fE(xx, (Hx => xx.moveByChar(Hx, Ex)))
    }
    const TE = xx => cE(xx, !Ox(xx)),
      pE = xx => cE(xx, Ox(xx));

    function hE(xx, Ex) {
      return fE(xx, (Hx => xx.moveByGroup(Hx, Ex)))
    }

    function PE(xx, Ex) {
      return fE(xx, (Hx => xx.moveVertically(Hx, Ex)))
    }
    const ZE = xx => PE(xx, !1),
      jE = xx => PE(xx, !0);

    function YE(xx, Ex) {
      return fE(xx, (Hx => xx.moveVertically(Hx, Ex, HE(xx).height)))
    }
    const SE = xx => YE(xx, !1),
      dE = xx => YE(xx, !0),
      GE = xx => {
        let {
          state: Ex,
          dispatch: Hx
        } = xx;
        return Hx(Jx(Ex, {
          anchor: 0
        })), !0
      },
      uE = xx => {
        let {
          state: Ex,
          dispatch: Hx
        } = xx;
        return Hx(Jx(Ex, {
          anchor: Ex.doc.length
        })), !0
      },
      aE = xx => {
        let {
          state: Ex,
          dispatch: Hx
        } = xx;
        return Hx(Jx(Ex, {
          anchor: Ex.selection.main.anchor,
          head: 0
        })), !0
      },
      RE = xx => {
        let {
          state: Ex,
          dispatch: Hx
        } = xx;
        return Hx(Jx(Ex, {
          anchor: Ex.selection.main.anchor,
          head: Ex.doc.length
        })), !0
      };

    function tE(xx, Ex) {
      let {
        state: Hx
      } = xx, Kx = Hx.selection, rx = Hx.selection.Ph.slice();
      for (let vx of Hx.selection.Ph) {
        let Kx = Hx.doc.lineAt(vx.head);
        if (Ex ? Kx.to < xx.state.doc.length : Kx.from > 0)
          for (let Hx = vx;;) {
            let vx = xx.moveVertically(Hx, Ex);
            if (vx.head < Kx.from || vx.head > Kx.to) {
              rx.some((xx => xx.head == vx.head)) || rx.push(vx);
              break
            }
            if (vx.head == Hx.head) break;
            Hx = vx
          }
      }
      return rx.length != Kx.Ph.length && (xx.dispatch(Jx(Hx, Bx.o.create(rx, rx.length - 1))), !0)
    }

    function AE(xx, Ex) {
      if (xx.state.readOnly) return !1;
      let Hx = "delete.selection",
        {
          state: Kx
        } = xx,
        rx = Kx.changeByRange((Kx => {
          let {
            from: rx,
            to: vx
          } = Kx;
          if (rx == vx) {
            let Bx = Ex(Kx);
            Bx < rx ? (Hx = "delete.backward", Bx = bE(xx, Bx, !1)) : Bx > rx && (Hx = "delete.forward", Bx = bE(xx, Bx, !0)), rx = Math.min(rx, Bx), vx = Math.max(vx, Bx)
          } else rx = bE(xx, rx, !1), vx = bE(xx, vx, !0);
          return rx == vx ? {
            range: Kx
          } : {
            changes: {
              from: rx,
              to: vx
            },
            range: Bx.o.cursor(rx, rx < Kx.head ? -1 : 1)
          }
        }));
      return !rx.changes.empty && (xx.dispatch(Kx.update(rx, {
        scrollIntoView: !0,
        userEvent: Hx,
        effects: "delete.selection" == Hx ? ox.h.announce.of(Kx.phrase("Selection deleted")) : void 0
      })), !0)
    }

    function bE(xx, Ex, Hx) {
      if (xx instanceof ox.h)
        for (let Kx of xx.state.facet(ox.h.atomicRanges).map((Ex => Ex(xx)))) Kx.between(Ex, Ex, ((xx, Kx) => {
          xx < Ex && Kx > Ex && (Ex = Hx ? Kx : xx)
        }));
      return Ex
    }
    const QE = (xx, Ex, Hx) => AE(xx, (Kx => {
        let rx, vx, ox = Kx.from,
          {
            state: cx
          } = xx,
          Tx = cx.doc.lineAt(ox);
        if (Hx && !Ex && ox > Tx.from && ox < Tx.from + 200 && !/[^ \t]/.test(rx = Tx.text.slice(0, ox - Tx.from))) {
          if ("\t" == rx[rx.length - 1]) return ox - 1;
          let xx = (0, Bx.fb)(rx, cx.tabSize) % (0, fx.R)(cx) || (0, fx.R)(cx);
          for (let Ex = 0; Ex < xx && " " == rx[rx.length - 1 - Ex]; Ex++) ox--;
          vx = ox
        } else vx = (0, Bx.ib)(Tx.text, ox - Tx.from, Ex, Ex) + Tx.from, vx == ox && Tx.number != (Ex ? cx.doc.lines : 1) ? vx += Ex ? 1 : -1 : !Ex && /[\ufe00-\ufe0f]/.test(Tx.text.slice(vx - Tx.from, ox - Tx.from)) && (vx = (0, Bx.ib)(Tx.text, vx - Tx.from, !1, !1) + Tx.from);
        return vx
      })),
      nE = xx => QE(xx, !1, !0),
      wE = xx => QE(xx, !0, !1),
      DE = (xx, Ex) => AE(xx, (Hx => {
        let Kx = Hx.head,
          {
            state: rx
          } = xx,
          vx = rx.doc.lineAt(Kx),
          ox = rx.charCategorizer(Kx);
        for (let xx = null;;) {
          if (Kx == (Ex ? vx.to : vx.from)) {
            Kx == Hx.head && vx.number != (Ex ? rx.doc.lines : 1) && (Kx += Ex ? 1 : -1);
            break
          }
          let fx = (0, Bx.ib)(vx.text, Kx - vx.from, Ex) + vx.from,
            cx = vx.text.slice(Math.min(Kx, fx) - vx.from, Math.max(Kx, fx) - vx.from),
            Tx = ox(cx);
          if (null != xx && Tx != xx) break;
          " " == cx && Kx == Hx.head || (xx = Tx), Kx = fx
        }
        return Kx
      })),
      FE = xx => DE(xx, !1);

    function XE(xx) {
      let Ex = [],
        Hx = -1;
      for (let Kx of xx.selection.Ph) {
        let rx = xx.doc.lineAt(Kx.from),
          vx = xx.doc.lineAt(Kx.to);
        if (Kx.empty || Kx.to != vx.from || (vx = xx.doc.lineAt(Kx.to - 1)), Hx >= rx.number) {
          let xx = Ex[Ex.length - 1];
          xx.to = vx.to, xx.Ph.push(Kx)
        } else Ex.push({
          from: rx.from,
          to: vx.to,
          Ph: [Kx]
        });
        Hx = vx.number + 1
      }
      return Ex
    }

    function qE(xx, Ex, Hx) {
      if (xx.readOnly) return !1;
      let Kx = [],
        rx = [];
      for (let vx of XE(xx)) {
        if (Hx ? vx.to == xx.doc.length : 0 == vx.from) continue;
        let Ex = xx.doc.lineAt(Hx ? vx.to + 1 : vx.from - 1),
          ox = Ex.length + 1;
        if (Hx) {
          Kx.push({
            from: vx.to,
            to: Ex.to
          }, {
            from: vx.from,
            insert: Ex.text + xx.lineBreak
          });
          for (let Ex of vx.Ph) rx.push(Bx.o.range(Math.min(xx.doc.length, Ex.anchor + ox), Math.min(xx.doc.length, Ex.head + ox)))
        } else {
          Kx.push({
            from: Ex.from,
            to: vx.from
          }, {
            from: vx.to,
            insert: xx.lineBreak + Ex.text
          });
          for (let xx of vx.Ph) rx.push(Bx.o.range(xx.anchor - ox, xx.head - ox))
        }
      }
      return !!Kx.length && (Ex(xx.update({
        changes: Kx,
        scrollIntoView: !0,
        selection: Bx.o.create(rx, xx.selection.mainIndex),
        userEvent: "move.line"
      })), !0)
    }

    function gE(xx, Ex, Hx) {
      if (xx.readOnly) return !1;
      let Kx = [];
      for (let vx of XE(xx)) Hx ? Kx.push({
        from: vx.from,
        insert: xx.doc.slice(vx.from, vx.to) + xx.lineBreak
      }) : Kx.push({
        from: vx.to,
        insert: xx.lineBreak + xx.doc.slice(vx.from, vx.to)
      });
      let rx = xx.changes(Kx);
      return Ex(xx.update({
        changes: rx,
        selection: xx.selection.map(rx, Hx ? 1 : -1),
        scrollIntoView: !0,
        userEvent: "input.copyline"
      })), !0
    }
    const VE = IE(!1);

    function IE(xx) {
      return Ex => {
        let {
          state: Hx,
          dispatch: Kx
        } = Ex;
        if (Hx.readOnly) return !1;
        let rx = Hx.changeByRange((Ex => {
          let {
            from: Kx,
            to: rx
          } = Ex, vx = Hx.doc.lineAt(Kx), ox = !xx && Kx == rx && function(xx, Ex) {
            if (/\(\)|\[\]|\{\}/.test(xx.sliceDoc(Ex - 1, Ex + 1))) return {
              from: Ex,
              to: Ex
            };
            let Hx, Kx = (0, fx.sb)(xx).resolveInner(Ex),
              rx = Kx.childBefore(Ex),
              vx = Kx.childAfter(Ex);
            return rx && vx && rx.to <= Ex && vx.from >= Ex && (Hx = rx.type.prop(cx.i.closedBy)) && Hx.indexOf(vx.name) > -1 && xx.doc.lineAt(rx.to).from == xx.doc.lineAt(vx.from).from && !/\S/.test(xx.sliceDoc(rx.to, vx.from)) ? {
              from: rx.to,
              to: vx.from
            } : null
          }(Hx, Kx);
          xx && (Kx = rx = (rx <= vx.to ? vx : Hx.doc.lineAt(rx)).to);
          let Tx = new fx.e(Hx, {
              simulateBreak: Kx,
              simulateDoubleBreak: !!ox
            }),
            px = (0, fx.U)(Tx, Kx);
          for (null == px && (px = (0, Bx.fb)(/^\s*/.exec(Hx.doc.lineAt(Kx).text)[0], Hx.tabSize)); rx < vx.to && /\s/.test(vx.text[rx - vx.from]);) rx++;
          ox ? ({
            from: Kx,
            to: rx
          } = ox) : Kx > vx.from && Kx < vx.from + 100 && !/\S/.test(vx.text.slice(0, Kx)) && (Kx = vx.from);
          let hx = ["", (0, fx.ab)(Hx, px)];
          return ox && hx.push((0, fx.ab)(Hx, Tx.lineIndent(vx.from, -1))), {
            changes: {
              from: Kx,
              to: rx,
              insert: Bx.R.of(hx)
            },
            range: Bx.o.cursor(Kx + 1 + hx[1].length)
          }
        }));
        return Kx(Hx.update(rx, {
          scrollIntoView: !0,
          userEvent: "input"
        })), !0
      }
    }

    function lE(xx, Ex) {
      let Hx = -1;
      return xx.changeByRange((Kx => {
        let rx = [];
        for (let Bx = Kx.from; Bx <= Kx.to;) {
          let vx = xx.doc.lineAt(Bx);
          vx.number > Hx && (Kx.empty || Kx.to > vx.from) && (Ex(vx, rx, Kx), Hx = vx.number), Bx = vx.to + 1
        }
        let vx = xx.changes(rx);
        return {
          changes: rx,
          range: Bx.o.range(vx.mapPos(Kx.anchor, 1), vx.mapPos(Kx.head, 1))
        }
      }))
    }
    const yE = xx => {
        let {
          state: Ex,
          dispatch: Hx
        } = xx;
        return !Ex.readOnly && (Hx(Ex.update(lE(Ex, ((xx, Hx) => {
          Hx.push({
            from: xx.from,
            insert: Ex.facet(fx.bb)
          })
        })), {
          userEvent: "input.indent"
        })), !0)
      },
      UE = xx => {
        let {
          state: Ex,
          dispatch: Hx
        } = xx;
        return !Ex.readOnly && (Hx(Ex.update(lE(Ex, ((xx, Hx) => {
          let Kx = /^\s*/.exec(xx.text)[0];
          if (!Kx) return;
          let rx = (0, Bx.fb)(Kx, Ex.tabSize),
            vx = 0,
            ox = (0, fx.ab)(Ex, Math.max(0, rx - (0, fx.R)(Ex)));
          for (; vx < Kx.length && vx < ox.length && Kx.charCodeAt(vx) == ox.charCodeAt(vx);) vx++;
          Hx.push({
            from: xx.from + vx,
            to: xx.from + Kx.length,
            insert: ox.slice(vx)
          })
        })), {
          userEvent: "delete.dedent"
        })), !0)
      },
      kE = [{
        key: "Alt-ArrowLeft",
        mac: "Ctrl-ArrowLeft",
        run: xx => ex(xx, (Ex => Cx(xx.state, Ex, !Ox(xx)))),
        shift: xx => fE(xx, (Ex => Cx(xx.state, Ex, !Ox(xx))))
      }, {
        key: "Alt-ArrowRight",
        mac: "Ctrl-ArrowRight",
        run: xx => ex(xx, (Ex => Cx(xx.state, Ex, Ox(xx)))),
        shift: xx => fE(xx, (Ex => Cx(xx.state, Ex, Ox(xx))))
      }, {
        key: "Alt-ArrowUp",
        run: xx => {
          let {
            state: Ex,
            dispatch: Hx
          } = xx;
          return qE(Ex, Hx, !1)
        }
      }, {
        key: "Shift-Alt-ArrowUp",
        run: xx => {
          let {
            state: Ex,
            dispatch: Hx
          } = xx;
          return gE(Ex, Hx, !1)
        }
      }, {
        key: "Alt-ArrowDown",
        run: xx => {
          let {
            state: Ex,
            dispatch: Hx
          } = xx;
          return qE(Ex, Hx, !0)
        }
      }, {
        key: "Shift-Alt-ArrowDown",
        run: xx => {
          let {
            state: Ex,
            dispatch: Hx
          } = xx;
          return gE(Ex, Hx, !0)
        }
      }, {
        key: "Mod-Alt-ArrowUp",
        run: xx => tE(xx, !1)
      }, {
        key: "Mod-Alt-ArrowDown",
        run: xx => tE(xx, !0)
      }, {
        key: "Escape",
        run: xx => {
          let {
            state: Ex,
            dispatch: Hx
          } = xx, Kx = Ex.selection, rx = null;
          return Kx.Ph.length > 1 ? rx = Bx.o.create([Kx.main]) : Kx.main.empty || (rx = Bx.o.create([Bx.o.cursor(Kx.main.head)])), !!rx && (Hx(Jx(Ex, rx)), !0)
        }
      }, {
        key: "Mod-Enter",
        run: IE(!0)
      }, {
        key: "Alt-l",
        mac: "Ctrl-l",
        run: xx => {
          let {
            state: Ex,
            dispatch: Hx
          } = xx, Kx = XE(Ex).map((xx => {
            let {
              from: Hx,
              to: Kx
            } = xx;
            return Bx.o.range(Hx, Math.min(Kx + 1, Ex.doc.length))
          }));
          return Hx(Ex.update({
            selection: Bx.o.create(Kx),
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Mod-i",
        run: xx => {
          let {
            state: Ex,
            dispatch: Hx
          } = xx, Kx = Mx(Ex.selection, (xx => {
            let Hx = (0, fx.sb)(Ex),
              Kx = Hx.resolveStack(xx.from, 1);
            if (xx.empty) {
              let Ex = Hx.resolveStack(xx.from, -1);
              Ex.node.from >= Kx.node.from && Ex.node.to <= Kx.node.to && (Kx = Ex)
            }
            for (let Ex = Kx; Ex; Ex = Ex.next) {
              let {
                node: Hx
              } = Ex;
              if ((Hx.from < xx.from && Hx.to >= xx.to || Hx.to > xx.to && Hx.from <= xx.from) && Ex.next) return Bx.o.range(Hx.to, Hx.from)
            }
            return xx
          }));
          return !Kx.eq(Ex.selection) && (Hx(Jx(Ex, Kx)), !0)
        },
        preventDefault: !0
      }, {
        key: "Mod-[",
        run: UE
      }, {
        key: "Mod-]",
        run: yE
      }, {
        key: "Mod-Alt-\\",
        run: xx => {
          let {
            state: Ex,
            dispatch: Hx
          } = xx;
          if (Ex.readOnly) return !1;
          let Kx = Object.create(null),
            rx = new fx.e(Ex, {
              overrideIndentation: xx => {
                let Ex = Kx[xx];
                return null == Ex ? -1 : Ex
              }
            }),
            vx = lE(Ex, ((xx, Hx, vx) => {
              let Bx = (0, fx.U)(rx, xx.from);
              if (null == Bx) return;
              /\S/.test(xx.text) || (Bx = 0);
              let ox = /^\s*/.exec(xx.text)[0],
                cx = (0, fx.ab)(Ex, Bx);
              (ox != cx || vx.from < xx.from + ox.length) && (Kx[xx.from] = Bx, Hx.push({
                from: xx.from,
                to: xx.from + ox.length,
                insert: cx
              }))
            }));
          return vx.changes.empty || Hx(Ex.update(vx, {
            userEvent: "indent"
          })), !0
        }
      }, {
        key: "Shift-Mod-k",
        run: xx => {
          if (xx.state.readOnly) return !1;
          let {
            state: Ex
          } = xx, Hx = Ex.changes(XE(Ex).map((xx => {
            let {
              from: Hx,
              to: Kx
            } = xx;
            return Hx > 0 ? Hx-- : Kx < Ex.doc.length && Kx++, {
              from: Hx,
              to: Kx
            }
          }))), Kx = Mx(Ex.selection, (Ex => {
            let Hx;
            if (xx.lineWrapping) {
              let Kx = xx.lineBlockAt(Ex.head),
                rx = xx.coordsAtPos(Ex.head, Ex.assoc || 1);
              rx && (Hx = Kx.bottom + xx.documentTop - rx.bottom + xx.defaultLineHeight / 2)
            }
            return xx.moveVertically(Ex, !0, Hx)
          })).map(Hx);
          return xx.dispatch({
            changes: Hx,
            selection: Kx,
            scrollIntoView: !0,
            userEvent: "delete.line"
          }), !0
        }
      }, {
        key: "Shift-Mod-\\",
        run: xx => {
          let {
            state: Ex,
            dispatch: Hx
          } = xx;
          return oE(Ex, Hx, !1)
        }
      }, {
        key: "Mod-/",
        run: xx => {
          let {
            state: Ex
          } = xx, Hx = Ex.doc.lineAt(Ex.selection.main.from), Kx = Zx(xx.state, Hx.from);
          return Kx.line ? px(xx) : !!Kx.block && Px(xx)
        }
      }, {
        key: "Alt-A",
        run: hx
      }, {
        key: "Ctrl-m",
        mac: "Shift-Alt-m",
        run: xx => (xx.setTabFocusMode(), !0)
      }].concat([{
        key: "ArrowLeft",
        run: Wx,
        shift: TE,
        preventDefault: !0
      }, {
        key: "Mod-ArrowLeft",
        mac: "Alt-ArrowLeft",
        run: xx => zx(xx, !Ox(xx)),
        shift: xx => hE(xx, !Ox(xx)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowLeft",
        run: xx => ex(xx, (Ex => BE(xx, Ex, !Ox(xx)))),
        shift: xx => fE(xx, (Ex => BE(xx, Ex, !Ox(xx)))),
        preventDefault: !0
      }, {
        key: "ArrowRight",
        run: ix,
        shift: pE,
        preventDefault: !0
      }, {
        key: "Mod-ArrowRight",
        mac: "Alt-ArrowRight",
        run: xx => zx(xx, Ox(xx)),
        shift: xx => hE(xx, Ox(xx)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowRight",
        run: xx => ex(xx, (Ex => BE(xx, Ex, Ox(xx)))),
        shift: xx => fE(xx, (Ex => BE(xx, Ex, Ox(xx)))),
        preventDefault: !0
      }, {
        key: "ArrowUp",
        run: xE,
        shift: ZE,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowUp",
        run: GE,
        shift: aE
      }, {
        mac: "Ctrl-ArrowUp",
        run: rE,
        shift: SE
      }, {
        key: "ArrowDown",
        run: EE,
        shift: jE,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowDown",
        run: uE,
        shift: RE
      }, {
        mac: "Ctrl-ArrowDown",
        run: vE,
        shift: dE
      }, {
        key: "PageUp",
        run: rE,
        shift: SE
      }, {
        key: "PageDown",
        run: vE,
        shift: dE
      }, {
        key: "Home",
        run: xx => ex(xx, (Ex => BE(xx, Ex, !1))),
        shift: xx => fE(xx, (Ex => BE(xx, Ex, !1))),
        preventDefault: !0
      }, {
        key: "Mod-Home",
        run: GE,
        shift: aE
      }, {
        key: "End",
        run: xx => ex(xx, (Ex => BE(xx, Ex, !0))),
        shift: xx => fE(xx, (Ex => BE(xx, Ex, !0))),
        preventDefault: !0
      }, {
        key: "Mod-End",
        run: uE,
        shift: RE
      }, {
        key: "Enter",
        run: VE,
        shift: VE
      }, {
        key: "Mod-a",
        run: xx => {
          let {
            state: Ex,
            dispatch: Hx
          } = xx;
          return Hx(Ex.update({
            selection: {
              anchor: 0,
              head: Ex.doc.length
            },
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Backspace",
        run: nE,
        shift: nE,
        preventDefault: !0
      }, {
        key: "Delete",
        run: wE,
        preventDefault: !0
      }, {
        key: "Mod-Backspace",
        mac: "Alt-Backspace",
        run: FE,
        preventDefault: !0
      }, {
        key: "Mod-Delete",
        mac: "Alt-Delete",
        run: xx => DE(xx, !0),
        preventDefault: !0
      }, {
        mac: "Mod-Backspace",
        run: xx => AE(xx, (Ex => {
          let Hx = xx.moveToLineBoundary(Ex, !1).head;
          return Ex.head > Hx ? Hx : Math.max(0, Ex.head - 1)
        })),
        preventDefault: !0
      }, {
        mac: "Mod-Delete",
        run: xx => AE(xx, (Ex => {
          let Hx = xx.moveToLineBoundary(Ex, !0).head;
          return Ex.head < Hx ? Hx : Math.min(xx.state.doc.length, Ex.head + 1)
        })),
        preventDefault: !0
      }].concat([{
        key: "Ctrl-b",
        run: Wx,
        shift: TE,
        preventDefault: !0
      }, {
        key: "Ctrl-f",
        run: ix,
        shift: pE
      }, {
        key: "Ctrl-p",
        run: xE,
        shift: ZE
      }, {
        key: "Ctrl-n",
        run: EE,
        shift: jE
      }, {
        key: "Ctrl-a",
        run: xx => ex(xx, (Ex => Bx.o.cursor(xx.lineBlockAt(Ex.head).from, 1))),
        shift: xx => fE(xx, (Ex => Bx.o.cursor(xx.lineBlockAt(Ex.head).from)))
      }, {
        key: "Ctrl-e",
        run: xx => ex(xx, (Ex => Bx.o.cursor(xx.lineBlockAt(Ex.head).to, -1))),
        shift: xx => fE(xx, (Ex => Bx.o.cursor(xx.lineBlockAt(Ex.head).to)))
      }, {
        key: "Ctrl-d",
        run: wE
      }, {
        key: "Ctrl-h",
        run: nE
      }, {
        key: "Ctrl-k",
        run: xx => AE(xx, (Ex => {
          let Hx = xx.lineBlockAt(Ex.head).to;
          return Ex.head < Hx ? Hx : Math.min(xx.state.doc.length, Ex.head + 1)
        }))
      }, {
        key: "Ctrl-Alt-h",
        run: FE
      }, {
        key: "Ctrl-o",
        run: xx => {
          let {
            state: Ex,
            dispatch: Hx
          } = xx;
          if (Ex.readOnly) return !1;
          let Kx = Ex.changeByRange((xx => ({
            changes: {
              from: xx.from,
              to: xx.to,
              insert: Bx.R.of(["", ""])
            },
            range: Bx.o.cursor(xx.from)
          })));
          return Hx(Ex.update(Kx, {
            scrollIntoView: !0,
            userEvent: "input"
          })), !0
        }
      }, {
        key: "Ctrl-t",
        run: xx => {
          let {
            state: Ex,
            dispatch: Hx
          } = xx;
          if (Ex.readOnly) return !1;
          let Kx = Ex.changeByRange((xx => {
            if (!xx.empty || 0 == xx.from || xx.from == Ex.doc.length) return {
              range: xx
            };
            let Hx = xx.from,
              Kx = Ex.doc.lineAt(Hx),
              rx = Hx == Kx.from ? Hx - 1 : (0, Bx.ib)(Kx.text, Hx - Kx.from, !1) + Kx.from,
              vx = Hx == Kx.to ? Hx + 1 : (0, Bx.ib)(Kx.text, Hx - Kx.from, !0) + Kx.from;
            return {
              changes: {
                from: rx,
                to: vx,
                insert: Ex.doc.slice(Hx, vx).append(Ex.doc.slice(rx, Hx))
              },
              range: Bx.o.cursor(vx)
            }
          }));
          return !Kx.changes.empty && (Hx(Ex.update(Kx, {
            scrollIntoView: !0,
            userEvent: "move.character"
          })), !0)
        }
      }, {
        key: "Ctrl-v",
        run: vE
      }].map((xx => ({
        mac: xx.key,
        run: xx.run,
        shift: xx.shift
      }))))),
      ME = {
        key: "Tab",
        run: yE,
        shift: UE
      };
    var JE = Hx(53470),
      eE = Hx(53415),
      mE = Hx(53476),
      LE = function(xx) {
        void 0 === xx && (xx = {});
        var {
          crosshairCursor: Ex = !1
        } = xx, Hx = [];
        !1 !== xx.closeBracketsKeymap && (Hx = Hx.concat(eE.g)), !1 !== xx.defaultKeymap && (Hx = Hx.concat(kE)), !1 !== xx.searchKeymap && (Hx = Hx.concat(JE.h)), !1 !== xx.historyKeymap && (Hx = Hx.concat(kx)), !1 !== xx.foldKeymap && (Hx = Hx.concat(fx.J)), !1 !== xx.completionKeymap && (Hx = Hx.concat(eE.l)), !1 !== xx.lintKeymap && (Hx = Hx.concat(mE.b));
        var Kx = [];
        return !1 !== xx.lineNumbers && Kx.push((0, ox.N)()), !1 !== xx.highlightActiveLineGutter && Kx.push((0, ox.D)()), !1 !== xx.highlightSpecialChars && Kx.push((0, ox.I)()), !1 !== xx.history && Kx.push(function() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return [Rx, ax.of(xx), ox.h.domEventHandlers({
            beforeinput(xx, Ex) {
              let Hx = "historyUndo" == xx.inputType ? Ax : "historyRedo" == xx.inputType ? bx : null;
              return !!Hx && (xx.preventDefault(), Hx(Ex))
            }
          })]
        }()), !1 !== xx.foldGutter && Kx.push((0, fx.C)()), !1 !== xx.drawSelection && Kx.push((0, ox.r)()), !1 !== xx.dropCursor && Kx.push((0, ox.v)()), !1 !== xx.allowMultipleSelections && Kx.push(Bx.p.allowMultipleSelections.of(!0)), !1 !== xx.indentOnInput && Kx.push((0, fx.Z)()), !1 !== xx.syntaxHighlighting && Kx.push((0, fx.kb)(fx.t, {
          fallback: !0
        })), !1 !== xx.bracketMatching && Kx.push((0, fx.m)()), !1 !== xx.closeBrackets && Kx.push((0, eE.h)()), !1 !== xx.autocompletion && Kx.push((0, eE.c)()), !1 !== xx.rectangularSelection && Kx.push((0, ox.T)()), !1 !== Ex && Kx.push((0, ox.q)()), !1 !== xx.highlightActiveLine && Kx.push((0, ox.E)()), !1 !== xx.highlightSelectionMatches && Kx.push((0, JE.f)()), xx.tabSize && "number" === typeof xx.tabSize && Kx.push(fx.bb.of(" ".repeat(xx.tabSize))), Kx.concat([ox.K.of(Hx.flat())]).filter(Boolean)
      },
      OE = Hx(53455);
    const WE = "#e5c07b",
      iE = "#e06c75",
      zE = "#56b6c2",
      NE = "#ffffff",
      CE = "#abb2bf",
      sE = "#7d8799",
      xH = "#61afef",
      EH = "#98c379",
      HH = "#d19a66",
      KH = "#c678dd",
      rH = "#21252b",
      vH = "#2c313a",
      BH = "#282c34",
      oH = "#353a42",
      fH = "#3E4451",
      cH = "#528bff",
      TH = ox.h.theme({
        "&": {
          color: CE,
          backgroundColor: BH
        },
        ".cm-content": {
          caretColor: cH
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: cH
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: fH
        },
        ".cm-panels": {
          backgroundColor: rH,
          color: CE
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
          backgroundColor: BH,
          color: sE,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: vH
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#ddd"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: oH
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: oH,
          borderBottomColor: oH
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: vH,
            color: CE
          }
        }
      }, {
        dark: !0
      }),
      pH = fx.c.define([{
        tag: OE.k.keyword,
        color: KH
      }, {
        tag: [OE.k.name, OE.k.deleted, OE.k.character, OE.k.propertyName, OE.k.macroName],
        color: iE
      }, {
        tag: [OE.k.function(OE.k.variableName), OE.k.labelName],
        color: xH
      }, {
        tag: [OE.k.color, OE.k.constant(OE.k.name), OE.k.standard(OE.k.name)],
        color: HH
      }, {
        tag: [OE.k.definition(OE.k.name), OE.k.separator],
        color: CE
      }, {
        tag: [OE.k.typeName, OE.k.className, OE.k.number, OE.k.changed, OE.k.annotation, OE.k.modifier, OE.k.self, OE.k.namespace],
        color: WE
      }, {
        tag: [OE.k.operator, OE.k.operatorKeyword, OE.k.url, OE.k.escape, OE.k.regexp, OE.k.link, OE.k.special(OE.k.string)],
        color: zE
      }, {
        tag: [OE.k.meta, OE.k.comment],
        color: sE
      }, {
        tag: OE.k.strong,
        fontWeight: "bold"
      }, {
        tag: OE.k.emphasis,
        fontStyle: "italic"
      }, {
        tag: OE.k.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: OE.k.link,
        color: sE,
        textDecoration: "underline"
      }, {
        tag: OE.k.heading,
        fontWeight: "bold",
        color: iE
      }, {
        tag: [OE.k.atom, OE.k.bool, OE.k.special(OE.k.variableName)],
        color: HH
      }, {
        tag: [OE.k.processingInstruction, OE.k.string, OE.k.inserted],
        color: EH
      }, {
        tag: OE.k.invalid,
        color: NE
      }]),
      hH = [TH, (0, fx.kb)(pH)];
    var PH = ox.h.theme({
      "&": {
        backgroundColor: "#fff"
      }
    }, {
      dark: !1
    });
    class ZH {
      constructor(xx, Ex) {
        this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = Ex, this.timeoutMS = Ex, this.callbacks.push(xx)
      }
      zp() {
        if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
          this.isTimeExhausted = !0;
          var xx = this.callbacks.slice();
          this.callbacks.length = 0, xx.forEach((xx => {
            try {
              xx()
            } catch (Ex) {
              console.error("TimeoutLatch callback error:", Ex)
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
    class jH {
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
            xx.zp(), xx.isDone && this.remove(xx)
          }))
        }), 1))
      }
      stop() {
        null !== this.interval && (clearInterval(this.interval), this.interval = null)
      }
    }
    var YH = null,
      SH = Bx.d.define(),
      dH = [];

    function GH(xx) {
      var {
        value: Ex,
        selection: Hx,
        onChange: Kx,
        onStatistics: rx,
        onCreateEditor: fx,
        onUpdate: cx,
        extensions: Tx = dH,
        autoFocus: px,
        theme: hx = "light",
        height: Px = null,
        minHeight: Zx = null,
        maxHeight: jx = null,
        width: Yx = null,
        minWidth: Sx = null,
        maxWidth: dx = null,
        placeholder: Gx = "",
        editable: ux = !0,
        readOnly: ax = !1,
        indentWithTab: Rx = !0,
        basicSetup: tx = !0,
        root: Ax,
        initialState: bx
      } = xx, [Qx, nx] = (0, vx.useState)(), [wx, Dx] = (0, vx.useState)(), [Fx, Xx] = (0, vx.useState)(), qx = (0, vx.useState)((() => ({
        current: null
      })))[0], gx = (0, vx.useState)((() => ({
        current: null
      })))[0], Vx = ox.h.theme({
        "&": {
          height: Px,
          minHeight: Zx,
          maxHeight: jx,
          width: Yx,
          minWidth: Sx,
          maxWidth: dx
        },
        "& .cm-scroller": {
          height: "100% !important"
        }
      }), Ix = ox.h.updateListener.of((xx => {
        if (xx.docChanged && "function" === typeof Kx && !xx.transactions.some((xx => xx.annotation(SH)))) {
          qx.current ? qx.current.reset() : (qx.current = new ZH((() => {
            if (gx.current) {
              var xx = gx.current;
              gx.current = null, xx()
            }
            qx.current = null
          }), 200), ("undefined" === typeof window ? new jH : (YH || (YH = new jH), YH)).add(qx.current));
          var Ex = xx.state.doc.toString();
          Kx(Ex, xx)
        }
        rx && rx((xx => ({
          line: xx.state.doc.lineAt(xx.state.selection.main.from),
          lineCount: xx.state.doc.lines,
          lineBreak: xx.state.lineBreak,
          length: xx.state.doc.length,
          readOnly: xx.state.readOnly,
          tabSize: xx.state.tabSize,
          selection: xx.state.selection,
          selectionAsSingle: xx.state.selection.asSingle().main,
          Ph: xx.state.selection.Ph,
          selectionCode: xx.state.sliceDoc(xx.state.selection.main.from, xx.state.selection.main.to),
          selections: xx.state.selection.Ph.map((Ex => xx.state.sliceDoc(Ex.from, Ex.to))),
          selectedText: xx.state.selection.Ph.some((xx => !xx.empty))
        }))(xx))
      })), lx = function(xx) {
        void 0 === xx && (xx = {});
        var {
          indentWithTab: Ex = !0,
          editable: Hx = !0,
          readOnly: Kx = !1,
          theme: rx = "light",
          placeholder: vx = "",
          basicSetup: fx = !0
        } = xx, cx = [];
        switch (Ex && cx.unshift(ox.K.of([ME])), fx && ("boolean" === typeof fx ? cx.unshift(LE()) : cx.unshift(LE(fx))), vx && cx.unshift((0, ox.S)(vx)), rx) {
          case "light":
            cx.push(PH);
            break;
          case "dark":
            cx.push(hH);
            break;
          case "none":
            break;
          default:
            cx.push(rx)
        }
        return !1 === Hx && cx.push(ox.h.editable.of(!1)), Kx && cx.push(Bx.p.readOnly.of(!0)), [...cx]
      }({
        theme: hx,
        editable: ux,
        readOnly: ax,
        placeholder: Gx,
        indentWithTab: Rx,
        basicSetup: tx
      }), yx = [Ix, Vx, ...lx];
      return cx && "function" === typeof cx && yx.push(ox.h.updateListener.of(cx)), yx = yx.concat(Tx), (0, vx.useLayoutEffect)((() => {
        if (Qx && !Fx) {
          var xx = {
              doc: Ex,
              selection: Hx,
              extensions: yx
            },
            Kx = bx ? Bx.p.fromJSON(bx.json, xx, bx.fields) : Bx.p.create(xx);
          if (Xx(Kx), !wx) {
            var rx = new ox.h({
              state: Kx,
              parent: Qx,
              root: Ax
            });
            Dx(rx), fx && fx(rx, Kx)
          }
        }
        return () => {
          wx && (Xx(void 0), Dx(void 0))
        }
      }), [Qx, Fx]), (0, vx.useEffect)((() => {
        xx.container && nx(xx.container)
      }), [xx.container]), (0, vx.useEffect)((() => () => {
        wx && (wx.destroy(), Dx(void 0)), qx.current && (qx.current.cancel(), qx.current = null)
      }), [wx]), (0, vx.useEffect)((() => {
        px && wx && wx.focus()
      }), [px, wx]), (0, vx.useEffect)((() => {
        wx && wx.dispatch({
          effects: Bx.L.reconfigure.of(yx)
        })
      }), [hx, Tx, Px, Zx, jx, Yx, Sx, dx, Gx, ux, ax, Rx, tx, Kx, cx]), (0, vx.useEffect)((() => {
        if (void 0 !== Ex) {
          var xx = wx ? wx.state.doc.toString() : "";
          if (wx && Ex !== xx) {
            var Hx = () => {
              wx && Ex !== wx.state.doc.toString() && wx.dispatch({
                changes: {
                  from: 0,
                  to: wx.state.doc.toString().length,
                  insert: Ex || ""
                },
                annotations: [SH.of(!0)]
              })
            };
            qx.current && !qx.current.isDone ? gx.current = Hx : Hx()
          }
        }
      }), [Ex, wx]), {
        state: Fx,
        setState: Xx,
        view: wx,
        setView: Dx,
        container: Qx,
        setContainer: nx
      }
    }
    var uH = Hx(1482),
      aH = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly", "root", "initialState"],
      RH = (0, vx.forwardRef)(((xx, Ex) => {
        var {
          className: Hx,
          value: Bx = "",
          selection: ox,
          extensions: fx = [],
          onChange: cx,
          onStatistics: Tx,
          onCreateEditor: px,
          onUpdate: hx,
          autoFocus: Px,
          theme: Zx = "light",
          height: jx,
          minHeight: Yx,
          maxHeight: Sx,
          width: dx,
          minWidth: Gx,
          maxWidth: ux,
          basicSetup: ax,
          placeholder: Rx,
          indentWithTab: tx,
          editable: Ax,
          readOnly: bx,
          root: Qx,
          initialState: nx
        } = xx, wx = (0, rx.b)(xx, aH), Dx = (0, vx.useRef)(null), {
          state: Fx,
          view: Xx,
          container: qx,
          setContainer: gx
        } = GH({
          root: Qx,
          value: Bx,
          autoFocus: Px,
          theme: Zx,
          height: jx,
          minHeight: Yx,
          maxHeight: Sx,
          width: dx,
          minWidth: Gx,
          maxWidth: ux,
          basicSetup: ax,
          placeholder: Rx,
          indentWithTab: tx,
          editable: Ax,
          readOnly: bx,
          selection: ox,
          onChange: cx,
          onStatistics: Tx,
          onCreateEditor: px,
          onUpdate: hx,
          extensions: fx,
          initialState: nx
        });
        (0, vx.useImperativeHandle)(Ex, (() => ({
          editor: Dx.current,
          state: Fx,
          view: Xx
        })), [Dx, qx, Fx, Xx]);
        var Vx = (0, vx.useCallback)((xx => {
          Dx.current = xx, gx(xx)
        }), [gx]);
        if ("string" !== typeof Bx) throw new Error("value must be typeof string but got " + typeof Bx);
        var Ix = "string" === typeof Zx ? "cm-theme-" + Zx : "cm-theme";
        return (0, uH.jsx)("div", (0, Kx.d)({
          ref: Vx,
          className: Ix + (Hx ? " " + Hx : "")
        }, wx))
      }));
    RH.displayName = "CodeMirror";
    const tH = RH
  },
  53437: (xx, Ex, Hx) => {
    function Kx() {
      var xx = arguments[0];
      "string" == typeof xx && (xx = document.createElement(xx));
      var Ex = 1,
        Hx = arguments[1];
      if (Hx && "object" == typeof Hx && null == Hx.nodeType && !Array.isArray(Hx)) {
        for (var Kx in Hx)
          if (Object.prototype.hasOwnProperty.call(Hx, Kx)) {
            var vx = Hx[Kx];
            "string" == typeof vx ? xx.setAttribute(Kx, vx) : null != vx && (xx[Kx] = vx)
          } Ex++
      }
      for (; Ex < arguments.length; Ex++) rx(xx, arguments[Ex]);
      return xx
    }

    function rx(xx, Ex) {
      if ("string" == typeof Ex) xx.appendChild(document.createTextNode(Ex));
      else if (null == Ex);
      else if (null != Ex.nodeType) xx.appendChild(Ex);
      else {
        if (!Array.isArray(Ex)) throw new RangeError("Unsupported child node: " + Ex);
        for (var Hx = 0; Hx < Ex.length; Hx++) rx(xx, Ex[Hx])
      }
    }
    Hx.d(Ex, {
      e: () => Kx
    })
  },
  53431: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Bx
    });
    const Kx = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
      rx = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
      vx = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
    class Bx {
      constructor(xx, Ex) {
        this.rules = [];
        let {
          finish: Hx
        } = Ex || {};

        function Kx(xx) {
          return /^@/.test(xx) ? [xx] : xx.split(/,\s*/)
        }

        function rx(xx, Ex, vx, Bx) {
          let ox = [],
            fx = /^@(\w+)\b/.exec(xx[0]),
            cx = fx && "keyframes" == fx[1];
          if (fx && null == Ex) return vx.push(xx[0] + ";");
          for (let Hx in Ex) {
            let Bx = Ex[Hx];
            if (/&/.test(Hx)) rx(Hx.split(/,\s*/).map((Ex => xx.map((xx => Ex.replace(/&/, xx))))).reduce(((xx, Ex) => xx.concat(Ex))), Bx, vx);
            else if (Bx && "object" == typeof Bx) {
              if (!fx) throw new RangeError("The value of a property (" + Hx + ") should be a primitive value.");
              rx(Kx(Hx), Bx, ox, cx)
            } else null != Bx && ox.push(Hx.replace(/_.*/, "").replace(/[A-Z]/g, (xx => "-" + xx.toLowerCase())) + ": " + Bx + ";")
          }(ox.length || cx) && vx.push((!Hx || fx || Bx ? xx : xx.map(Hx)).join(", ") + " {" + ox.join(" ") + "}")
        }
        for (let vx in xx) rx(Kx(vx), xx[vx], this.rules)
      }
      getRules() {
        return this.rules.join("\n")
      }
      static newName() {
        let xx = vx[Kx] || 1;
        return vx[Kx] = xx + 1, "\u037c" + xx.toString(36)
      }
      static mount(xx, Ex, Hx) {
        let Kx = xx[rx],
          vx = Hx && Hx.nonce;
        Kx ? vx && Kx.setNonce(vx) : Kx = new fx(xx, vx), Kx.mount(Array.isArray(Ex) ? Ex : [Ex], xx)
      }
    }
    let ox = new Map;
    class fx {
      constructor(xx, Ex) {
        let Hx = xx.ownerDocument || xx,
          Kx = Hx.defaultView;
        if (!xx.head && xx.adoptedStyleSheets && Kx.CSSStyleSheet) {
          let Ex = ox.get(Hx);
          if (Ex) return xx[rx] = Ex;
          this.sheet = new Kx.CSSStyleSheet, ox.set(Hx, this)
        } else this.styleTag = Hx.createElement("style"), Ex && this.styleTag.setAttribute("nonce", Ex);
        this.modules = [], xx[rx] = this
      }
      mount(xx, Ex) {
        let Hx = this.sheet,
          Kx = 0,
          rx = 0;
        for (let vx = 0; vx < xx.length; vx++) {
          let Ex = xx[vx],
            Bx = this.modules.indexOf(Ex);
          if (Bx < rx && Bx > -1 && (this.modules.splice(Bx, 1), rx--, Bx = -1), -1 == Bx) {
            if (this.modules.splice(rx++, 0, Ex), Hx)
              for (let xx = 0; xx < Ex.rules.length; xx++) Hx.insertRule(Ex.rules[xx], Kx++)
          } else {
            for (; rx < Bx;) Kx += this.modules[rx++].rules.length;
            Kx += Ex.rules.length, rx++
          }
        }
        if (Hx) Ex.adoptedStyleSheets.indexOf(this.sheet) < 0 && (Ex.adoptedStyleSheets = [this.sheet, ...Ex.adoptedStyleSheets]);
        else {
          let xx = "";
          for (let Ex = 0; Ex < this.modules.length; Ex++) xx += this.modules[Ex].getRules() + "\n";
          this.styleTag.textContent = xx;
          let Hx = Ex.head || Ex;
          this.styleTag.parentNode != Hx && Hx.insertBefore(this.styleTag, Hx.firstChild)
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