export const id = 654;
export const ids = [654];
export const modules = {
  56582: (xx, px, gx) => {
    gx.d(px, {
      b: () => yp,
      e: () => op,
      i: () => vp,
      j: () => fx,
      k: () => Dp,
      l: () => zx,
      n: () => ap
    });
    var Zx = gx(56585),
      Px = gx(56594),
      Ux = gx(56608);
    class bx {
      constructor(xx, px, gx, Zx) {
        this.state = xx, this.pos = px, this.explicit = gx, this.view = Zx, this.abortListeners = [], this.abortOnDocChange = !1
      }
      tokenBefore(xx) {
        let px = (0, Ux.gb)(this.state).resolveInner(this.pos, -1);
        for (; px && xx.indexOf(px.name) < 0;) px = px.parent;
        return px ? {
          from: px.from,
          to: this.pos,
          text: this.state.sliceDoc(px.from, this.pos),
          type: px.type
        } : null
      }
      matchBefore(xx) {
        let px = this.state.doc.lineAt(this.pos),
          gx = Math.max(px.from, this.pos - 250),
          Zx = px.text.slice(gx - px.from, this.pos - px.from),
          Px = Zx.search(ax(xx, !1));
        return Px < 0 ? null : {
          from: gx + Px,
          to: this.pos,
          text: Zx.slice(Px)
        }
      }
      get aborted() {
        return null == this.abortListeners
      }
      addEventListener(xx, px, gx) {
        "abort" == xx && this.abortListeners && (this.abortListeners.push(px), gx && gx.onDocChange && (this.abortOnDocChange = !0))
      }
    }

    function Fx(xx) {
      let px = Object.keys(xx).join(""),
        gx = /\w/.test(px);
      return gx && (px = px.replace(/\w/g, "")), `[${gx?"\\w":""}${px.replace(/[^\w\s]/g,"\\$&")}]`
    }

    function fx(xx) {
      let px = xx.map((xx => "string" == typeof xx ? {
          label: xx
        } : xx)),
        [gx, Zx] = px.every((xx => /^\w+$/.test(xx.label))) ? [/\w*$/, /\w+$/] : function(xx) {
          let px = Object.create(null),
            gx = Object.create(null);
          for (let {
              label: Px
            }
            of xx) {
            px[Px[0]] = !0;
            for (let xx = 1; xx < Px.length; xx++) gx[Px[xx]] = !0
          }
          let Zx = Fx(px) + Fx(gx) + "*$";
          return [new RegExp("^" + Zx), new RegExp(Zx)]
        }(px);
      return xx => {
        let Px = xx.matchBefore(Zx);
        return Px || xx.explicit ? {
          from: Px ? Px.from : xx.pos,
          options: px,
          validFor: gx
        } : null
      }
    }

    function zx(xx, px) {
      return gx => {
        for (let px = (0, Ux.gb)(gx.state).resolveInner(gx.pos, -1); px; px = px.parent) {
          if (xx.indexOf(px.name) > -1) return null;
          if (px.type.isTop) break
        }
        return px(gx)
      }
    }
    class kx {
      constructor(xx, px, gx, Zx) {
        this.completion = xx, this.source = px, this.match = gx, this.score = Zx
      }
    }

    function sx(xx) {
      return xx.selection.main.from
    }

    function ax(xx, px) {
      var gx;
      let {
        source: Zx
      } = xx, Px = px && "^" != Zx[0], Ux = "$" != Zx[Zx.length - 1];
      return Px || Ux ? new RegExp(`${Px?"^":""}(?:${Zx})${Ux?"$":""}`, null !== (gx = xx.flags) && void 0 !== gx ? gx : xx.ignoreCase ? "i" : "") : xx
    }
    const wx = Zx.e.define();

    function Nx(xx, px, gx, Px) {
      let {
        main: Ux
      } = xx.selection, bx = gx - Ux.from, Fx = Px - Ux.from;
      return {
        ...xx.changeByRange((fx => {
          if (fx != Ux && gx != Px && xx.sliceDoc(fx.from + bx, fx.from + Fx) != xx.sliceDoc(gx, Px)) return {
            range: fx
          };
          let zx = xx.toText(px);
          return {
            changes: {
              from: fx.from + bx,
              to: Px == Ux.from ? fx.to : fx.from + Fx,
              insert: zx
            },
            range: Zx.l.cursor(fx.from + bx + zx.length)
          }
        })),
        scrollIntoView: !0,
        userEvent: "input.complete"
      }
    }
    const lx = new WeakMap;

    function Ix(xx) {
      if (!Array.isArray(xx)) return xx;
      let px = lx.get(xx);
      return px || lx.set(xx, px = fx(xx)), px
    }
    const cx = Zx.D.define(),
      vx = Zx.D.define();
    class dx {
      constructor(xx) {
        this.pattern = xx, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
        for (let px = 0; px < xx.length;) {
          let gx = (0, Zx.O)(xx, px),
            Px = (0, Zx.Q)(gx);
          this.chars.push(gx);
          let Ux = xx.slice(px, px + Px),
            bx = Ux.toUpperCase();
          this.folded.push((0, Zx.O)(bx == Ux ? Ux.toLowerCase() : bx, 0)), px += Px
        }
        this.astral = xx.length != this.chars.length
      }
      ret(xx, px) {
        return this.score = xx, this.matched = px, this
      }
      match(xx) {
        if (0 == this.pattern.length) return this.ret(-100, []);
        if (xx.length < this.pattern.length) return null;
        let {
          chars: px,
          folded: gx,
          any: Px,
          precise: Ux,
          byWord: bx
        } = this;
        if (1 == px.length) {
          let Px = (0, Zx.O)(xx, 0),
            Ux = (0, Zx.Q)(Px),
            bx = Ux == xx.length ? 0 : -100;
          if (Px == px[0]);
          else {
            if (Px != gx[0]) return null;
            bx += -200
          }
          return this.ret(bx, [0, Ux])
        }
        let Fx = xx.indexOf(this.pattern);
        if (0 == Fx) return this.ret(xx.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
        let fx = px.length,
          zx = 0;
        if (Fx < 0) {
          for (let Ux = 0, bx = Math.min(xx.length, 200); Ux < bx && zx < fx;) {
            let bx = (0, Zx.O)(xx, Ux);
            bx != px[zx] && bx != gx[zx] || (Px[zx++] = Ux), Ux += (0, Zx.Q)(bx)
          }
          if (zx < fx) return null
        }
        let kx = 0,
          sx = 0,
          ax = !1,
          wx = 0,
          Nx = -1,
          lx = -1,
          Ix = /[a-z]/.test(xx),
          cx = !0;
        for (let vx = 0, dx = Math.min(xx.length, 200), Yx = 0; vx < dx && sx < fx;) {
          let Px = (0, Zx.O)(xx, vx);
          Fx < 0 && (kx < fx && Px == px[kx] && (Ux[kx++] = vx), wx < fx && (Px == px[wx] || Px == gx[wx] ? (0 == wx && (Nx = vx), lx = vx + 1, wx++) : wx = 0));
          let zx, dx = Px < 255 ? Px >= 48 && Px <= 57 || Px >= 97 && Px <= 122 ? 2 : Px >= 65 && Px <= 90 ? 1 : 0 : (zx = (0, Zx.$)(Px)) != zx.toLowerCase() ? 1 : zx != zx.toUpperCase() ? 2 : 0;
          (!vx || 1 == dx && Ix || 0 == Yx && 0 != dx) && (px[sx] == Px || gx[sx] == Px && (ax = !0) ? bx[sx++] = vx : bx.length && (cx = !1)), Yx = dx, vx += (0, Zx.Q)(Px)
        }
        return sx == fx && 0 == bx[0] && cx ? this.result((ax ? -200 : 0) - 100, bx, xx) : wx == fx && 0 == Nx ? this.ret(-200 - xx.length + (lx == xx.length ? 0 : -100), [0, lx]) : Fx > -1 ? this.ret(-700 - xx.length, [Fx, Fx + this.pattern.length]) : wx == fx ? this.ret(-900 - xx.length, [Nx, lx]) : sx == fx ? this.result((ax ? -200 : 0) - 100 - 700 + (cx ? 0 : -1100), bx, xx) : 2 == px.length ? null : this.result((Px[0] ? -700 : 0) - 200 - 1100, Px, xx)
      }
      result(xx, px, gx) {
        let Px = [],
          Ux = 0;
        for (let bx of px) {
          let xx = bx + (this.astral ? (0, Zx.Q)((0, Zx.O)(gx, bx)) : 1);
          Ux && Px[Ux - 1] == bx ? Px[Ux - 1] = xx : (Px[Ux++] = bx, Px[Ux++] = xx)
        }
        return this.ret(xx - gx.length, Px)
      }
    }
    class Yx {
      constructor(xx) {
        this.pattern = xx, this.matched = [], this.score = 0, this.folded = xx.toLowerCase()
      }
      match(xx) {
        if (xx.length < this.pattern.length) return null;
        let px = xx.slice(0, this.pattern.length),
          gx = px == this.pattern ? 0 : px.toLowerCase() == this.folded ? -200 : null;
        return null == gx ? null : (this.matched = [0, px.length], this.score = gx + (xx.length == this.pattern.length ? 0 : -100), this)
      }
    }
    const qx = Zx.p.define({
      combine: xx => (0, Zx.U)(xx, {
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
        positionInfo: nx,
        filterStrict: !1,
        compareCompletions: (xx, px) => (xx.sortText || xx.label).localeCompare(px.sortText || px.label),
        interactionDelay: 75,
        updateSyncTime: 100
      }, {
        defaultKeymap: (xx, px) => xx && px,
        closeOnBlur: (xx, px) => xx && px,
        icons: (xx, px) => xx && px,
        tooltipClass: (xx, px) => gx => hx(xx(gx), px(gx)),
        optionClass: (xx, px) => gx => hx(xx(gx), px(gx)),
        addToOptions: (xx, px) => xx.concat(px),
        filterStrict: (xx, px) => xx || px
      })
    });

    function hx(xx, px) {
      return xx ? px ? xx + " " + px : xx : px
    }

    function nx(xx, px, gx, Zx, Ux, bx) {
      let Fx, fx, zx = xx.textDirection == Px.f.RTL,
        kx = zx,
        sx = !1,
        ax = "top",
        wx = px.left - Ux.left,
        Nx = Ux.right - px.right,
        lx = Zx.right - Zx.left,
        Ix = Zx.bottom - Zx.top;
      if (kx && wx < Math.min(lx, Nx) ? kx = !1 : !kx && Nx < Math.min(lx, wx) && (kx = !0), lx <= (kx ? wx : Nx)) Fx = Math.max(Ux.top, Math.min(gx.top, Ux.bottom - Ix)) - px.top, fx = Math.min(400, kx ? wx : Nx);
      else {
        sx = !0, fx = Math.min(400, (zx ? px.right : Ux.right - px.left) - 30);
        let xx = Ux.bottom - px.bottom;
        xx >= Ix || xx > px.top ? Fx = gx.bottom - px.top : (ax = "bottom", Fx = px.bottom - gx.top)
      }
      return {
        style: `${ax}: ${Fx/((px.bottom-px.top)/bx.offsetHeight)}px; max-width: ${fx/((px.right-px.left)/bx.offsetWidth)}px`,
        class: "cm-completionInfo-" + (sx ? zx ? "left-narrow" : "right-narrow" : kx ? "left" : "right")
      }
    }
    const ox = Zx.D.define();

    function Lx(xx, px, gx) {
      if (xx <= gx) return {
        from: 0,
        to: xx
      };
      if (px < 0 && (px = 0), px <= xx >> 1) {
        let xx = Math.floor(px / gx);
        return {
          from: xx * gx,
          to: (xx + 1) * gx
        }
      }
      let Zx = Math.floor((xx - px) / gx);
      return {
        from: xx - (Zx + 1) * gx,
        to: xx - Zx * gx
      }
    }
    class Tx {
      constructor(xx, px, gx) {
        this.view = xx, this.stateField = px, this.applyCompletion = gx, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
          read: () => this.measureInfo(),
          write: xx => this.placeInfo(xx),
          key: this
        }, this.space = null, this.currentClass = "";
        let Zx = xx.state.field(px),
          {
            options: Px,
            selected: Ux
          } = Zx.open,
          bx = xx.state.facet(qx);
        this.optionContent = function(xx) {
          let px = xx.addToOptions.slice();
          return xx.icons && px.push({
            render(xx) {
              let px = document.createElement("div");
              return px.classList.add("cm-completionIcon"), xx.type && px.classList.add(...xx.type.split(/\s+/g).map((xx => "cm-completionIcon-" + xx))), px.setAttribute("aria-hidden", "true"), px
            },
            position: 20
          }), px.push({
            render(xx, px, gx, Zx) {
              let Px = document.createElement("span");
              Px.className = "cm-completionLabel";
              let Ux = xx.displayLabel || xx.label,
                bx = 0;
              for (let Fx = 0; Fx < Zx.length;) {
                let xx = Zx[Fx++],
                  px = Zx[Fx++];
                xx > bx && Px.appendChild(document.createTextNode(Ux.slice(bx, xx)));
                let gx = Px.appendChild(document.createElement("span"));
                gx.appendChild(document.createTextNode(Ux.slice(xx, px))), gx.className = "cm-completionMatchedText", bx = px
              }
              return bx < Ux.length && Px.appendChild(document.createTextNode(Ux.slice(bx))), Px
            },
            position: 50
          }, {
            render(xx) {
              if (!xx.detail) return null;
              let px = document.createElement("span");
              return px.className = "cm-completionDetail", px.textContent = xx.detail, px
            },
            position: 80
          }), px.sort(((xx, px) => xx.position - px.position)).map((xx => xx.render))
        }(bx), this.optionClass = bx.optionClass, this.tooltipClass = bx.tooltipClass, this.range = Lx(Px.length, Ux, bx.maxRenderedOptions), this.dom = document.createElement("div"), this.dom.className = "cm-tooltip-autocomplete", this.updateTooltipClass(xx.state), this.dom.addEventListener("mousedown", (gx => {
          let {
            options: Zx
          } = xx.state.field(px).open;
          for (let px, Px = gx.target; Px && Px != this.dom; Px = Px.parentNode)
            if ("LI" == Px.nodeName && (px = /-(\d+)$/.exec(Px.id)) && +px[1] < Zx.length) return this.applyCompletion(xx, Zx[+px[1]]), void gx.preventDefault();
          if (gx.target == this.list) {
            let px = this.list.classList.contains("cm-completionListIncompleteTop") && gx.clientY < this.list.firstChild.getBoundingClientRect().top ? this.range.from - 1 : this.list.classList.contains("cm-completionListIncompleteBottom") && gx.clientY > this.list.lastChild.getBoundingClientRect().bottom ? this.range.to : null;
            null != px && (xx.dispatch({
              effects: ox.of(px)
            }), gx.preventDefault())
          }
        })), this.dom.addEventListener("focusout", (px => {
          let gx = xx.state.field(this.stateField, !1);
          gx && gx.tooltip && xx.state.facet(qx).closeOnBlur && px.relatedTarget != xx.contentDOM && xx.dispatch({
            effects: vx.of(null)
          })
        })), this.showOptions(Px, Zx.id)
      }
      mount() {
        this.updateSel()
      }
      showOptions(xx, px) {
        this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(xx, px, this.range)), this.list.addEventListener("scroll", (() => {
          this.info && this.view.requestMeasure(this.placeInfoReq)
        }))
      }
      update(xx) {
        var px;
        let gx = xx.state.field(this.stateField),
          Zx = xx.startState.field(this.stateField);
        if (this.updateTooltipClass(xx.state), gx != Zx) {
          let {
            options: Px,
            selected: Ux,
            disabled: bx
          } = gx.open;
          Zx.open && Zx.open.options == Px || (this.range = Lx(Px.length, Ux, xx.state.facet(qx).maxRenderedOptions), this.showOptions(Px, gx.id)), this.updateSel(), bx != (null === (px = Zx.open) || void 0 === px ? void 0 : px.disabled) && this.dom.classList.toggle("cm-tooltip-autocomplete-disabled", !!bx)
        }
      }
      updateTooltipClass(xx) {
        let px = this.tooltipClass(xx);
        if (px != this.currentClass) {
          for (let xx of this.currentClass.split(" ")) xx && this.dom.classList.remove(xx);
          for (let xx of px.split(" ")) xx && this.dom.classList.add(xx);
          this.currentClass = px
        }
      }
      positioned(xx) {
        this.space = xx, this.info && this.view.requestMeasure(this.placeInfoReq)
      }
      updateSel() {
        let xx = this.view.state.field(this.stateField),
          px = xx.open;
        (px.selected > -1 && px.selected < this.range.from || px.selected >= this.range.to) && (this.range = Lx(px.options.length, px.selected, this.view.state.facet(qx).maxRenderedOptions), this.showOptions(px.options, xx.id));
        let gx = this.updateSelectedOption(px.selected);
        if (gx) {
          this.destroyInfo();
          let {
            completion: Zx
          } = px.options[px.selected], {
            info: Ux
          } = Zx;
          if (!Ux) return;
          let bx = "string" === typeof Ux ? document.createTextNode(Ux) : Ux(Zx);
          if (!bx) return;
          "then" in bx ? bx.then((px => {
            px && this.view.state.field(this.stateField, !1) == xx && this.addInfoPane(px, Zx)
          })).catch((xx => (0, Px.T)(this.view.state, xx, "completion info"))) : (this.addInfoPane(bx, Zx), gx.setAttribute("aria-describedby", this.info.id))
        }
      }
      addInfoPane(xx, px) {
        this.destroyInfo();
        let gx = this.info = document.createElement("div");
        if (gx.className = "cm-tooltip cm-completionInfo", gx.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != xx.nodeType) gx.appendChild(xx), this.infoDestroy = null;
        else {
          let {
            dom: px,
            destroy: Zx
          } = xx;
          gx.appendChild(px), this.infoDestroy = Zx || null
        }
        this.dom.appendChild(gx), this.view.requestMeasure(this.placeInfoReq)
      }
      updateSelectedOption(xx) {
        let px = null;
        for (let gx = this.list.firstChild, Zx = this.range.from; gx; gx = gx.nextSibling, Zx++) "LI" == gx.nodeName && gx.id ? Zx == xx ? gx.hasAttribute("aria-selected") || (gx.setAttribute("aria-selected", "true"), px = gx) : gx.hasAttribute("aria-selected") && (gx.removeAttribute("aria-selected"), gx.removeAttribute("aria-describedby")) : Zx--;
        return px && function(xx, px) {
          let gx = xx.getBoundingClientRect(),
            Zx = px.getBoundingClientRect(),
            Px = gx.height / xx.offsetHeight;
          Zx.top < gx.top ? xx.scrollTop -= (gx.top - Zx.top) / Px : Zx.bottom > gx.bottom && (xx.scrollTop += (Zx.bottom - gx.bottom) / Px)
        }(this.list, px), px
      }
      measureInfo() {
        let xx = this.dom.querySelector("[aria-selected]");
        if (!xx || !this.info) return null;
        let px = this.dom.getBoundingClientRect(),
          gx = this.info.getBoundingClientRect(),
          Zx = xx.getBoundingClientRect(),
          Px = this.space;
        if (!Px) {
          let xx = this.dom.ownerDocument.documentElement;
          Px = {
            left: 0,
            top: 0,
            right: xx.clientWidth,
            bottom: xx.clientHeight
          }
        }
        return Zx.top > Math.min(Px.bottom, px.bottom) - 10 || Zx.bottom < Math.max(Px.top, px.top) + 10 ? null : this.view.state.facet(qx).positionInfo(this.view, px, Zx, gx, Px, this.dom)
      }
      placeInfo(xx) {
        this.info && (xx ? (xx.style && (this.info.style.cssText = xx.style), this.info.className = "cm-tooltip cm-completionInfo " + (xx.class || "")) : this.info.style.cssText = "top: -1e6px")
      }
      createListBox(xx, px, gx) {
        const Zx = document.createElement("ul");
        Zx.id = px, Zx.setAttribute("role", "listbox"), Zx.setAttribute("aria-expanded", "true"), Zx.setAttribute("aria-label", this.view.state.phrase("Completions")), Zx.addEventListener("mousedown", (xx => {
          xx.target == Zx && xx.preventDefault()
        }));
        let Px = null;
        for (let Ux = gx.from; Ux < gx.to; Ux++) {
          let {
            completion: bx,
            match: Fx
          } = xx[Ux], {
            section: fx
          } = bx;
          if (fx) {
            let xx = "string" == typeof fx ? fx : fx.name;
            if (xx != Px && (Ux > gx.from || 0 == gx.from))
              if (Px = xx, "string" != typeof fx && fx.header) Zx.appendChild(fx.header(fx));
              else {
                Zx.appendChild(document.createElement("completion-section")).textContent = xx
              }
          }
          const zx = Zx.appendChild(document.createElement("li"));
          zx.id = px + "-" + Ux, zx.setAttribute("role", "option");
          let kx = this.optionClass(bx);
          kx && (zx.className = kx);
          for (let xx of this.optionContent) {
            let px = xx(bx, this.view.state, this.view, Fx);
            px && zx.appendChild(px)
          }
        }
        return gx.from && Zx.classList.add("cm-completionListIncompleteTop"), gx.to < xx.length && Zx.classList.add("cm-completionListIncompleteBottom"), Zx
      }
      destroyInfo() {
        this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
      }
      destroy() {
        this.destroyInfo()
      }
    }

    function Cx(xx, px) {
      return gx => new Tx(gx, xx, px)
    }

    function Hx(xx) {
      return 100 * (xx.boost || 0) + (xx.apply ? 10 : 0) + (xx.info ? 5 : 0) + (xx.type ? 1 : 0)
    }
    class Bx {
      constructor(xx, px, gx, Zx, Px, Ux) {
        this.options = xx, this.attrs = px, this.tooltip = gx, this.timestamp = Zx, this.selected = Px, this.disabled = Ux
      }
      setSelected(xx, px) {
        return xx == this.selected || xx >= this.options.length ? this : new Bx(this.options, Dx(px, xx), this.tooltip, this.timestamp, xx, this.disabled)
      }
      static build(xx, px, gx, Zx, Px, Ux) {
        if (Zx && !Ux && xx.some((xx => xx.isPending))) return Zx.setDisabled();
        let bx = function(xx, px) {
          let gx = [],
            Zx = null,
            Px = null,
            Ux = xx => {
              gx.push(xx);
              let {
                section: px
              } = xx.completion;
              if (px) {
                Zx || (Zx = []);
                let xx = "string" == typeof px ? px : px.name;
                Zx.some((px => px.name == xx)) || Zx.push("string" == typeof px ? {
                  name: xx
                } : px)
              }
            },
            bx = px.facet(qx);
          for (let sx of xx)
            if (sx.hasResult()) {
              let xx = sx.result.getMatch;
              if (!1 === sx.result.filter)
                for (let px of sx.result.options) Ux(new kx(px, sx.source, xx ? xx(px) : [], 1e9 - gx.length));
              else {
                let gx, Zx = px.sliceDoc(sx.from, sx.to),
                  Fx = bx.filterStrict ? new Yx(Zx) : new dx(Zx);
                for (let px of sx.result.options)
                  if (gx = Fx.match(px.label)) {
                    let Zx = px.displayLabel ? xx ? xx(px, gx.matched) : [] : gx.matched,
                      bx = gx.score + (px.boost || 0);
                    if (Ux(new kx(px, sx.source, Zx, bx)), "object" == typeof px.section && "dynamic" === px.section.rank) {
                      let {
                        name: xx
                      } = px.section;
                      Px || (Px = Object.create(null)), Px[xx] = Math.max(bx, Px[xx] || -1e9)
                    }
                  }
              }
            } if (Zx) {
            let xx = Object.create(null),
              px = 0,
              Ux = (xx, px) => ("dynamic" === xx.rank && "dynamic" === px.rank ? Px[px.name] - Px[xx.name] : 0) || ("number" == typeof xx.rank ? xx.rank : 1e9) - ("number" == typeof px.rank ? px.rank : 1e9) || (xx.name < px.name ? -1 : 1);
            for (let gx of Zx.sort(Ux)) px -= 1e5, xx[gx.name] = px;
            for (let Zx of gx) {
              let {
                section: px
              } = Zx.completion;
              px && (Zx.score += xx["string" == typeof px ? px : px.name])
            }
          }
          let Fx = [],
            fx = null,
            zx = bx.compareCompletions;
          for (let kx of gx.sort(((xx, px) => px.score - xx.score || zx(xx.completion, px.completion)))) {
            let xx = kx.completion;
            !fx || fx.label != xx.label || fx.detail != xx.detail || null != fx.type && null != xx.type && fx.type != xx.type || fx.apply != xx.apply || fx.boost != xx.boost ? Fx.push(kx) : Hx(kx.completion) > Hx(fx) && (Fx[Fx.length - 1] = kx), fx = kx.completion
          }
          return Fx
        }(xx, px);
        if (!bx.length) return Zx && xx.some((xx => xx.isPending)) ? Zx.setDisabled() : null;
        let Fx = px.facet(qx).selectOnOpen ? 0 : -1;
        if (Zx && Zx.selected != Fx && -1 != Zx.selected) {
          let xx = Zx.options[Zx.selected].completion;
          for (let px = 0; px < bx.length; px++)
            if (bx[px].completion == xx) {
              Fx = px;
              break
            }
        }
        return new Bx(bx, Dx(gx, Fx), {
          pos: xx.reduce(((xx, px) => px.hasResult() ? Math.min(xx, px.from) : xx), 1e8),
          create: Mx,
          above: Px.aboveCursor
        }, Zx ? Zx.timestamp : Date.now(), Fx, !1)
      }
      map(xx) {
        return new Bx(this.options, this.attrs, {
          ...this.tooltip,
          pos: xx.mapPos(this.tooltip.pos)
        }, this.timestamp, this.selected, this.disabled)
      }
      setDisabled() {
        return new Bx(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
      }
    }
    class ex {
      constructor(xx, px, gx) {
        this.active = xx, this.id = px, this.open = gx
      }
      static start() {
        return new ex(Jx, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
      }
      update(xx) {
        let {
          state: px
        } = xx, gx = px.facet(qx), Zx = (gx.override || px.languageDataAt("autocomplete", sx(px)).map(Ix)).map((px => (this.active.find((xx => xx.source == px)) || new Kx(px, this.active.some((xx => 0 != xx.state)) ? 1 : 0)).update(xx, gx)));
        Zx.length == this.active.length && Zx.every(((xx, px) => xx == this.active[px])) && (Zx = this.active);
        let Px = this.open,
          Ux = xx.effects.some((xx => xx.is(tx)));
        Px && xx.docChanged && (Px = Px.map(xx.changes)), xx.selection || Zx.some((px => px.hasResult() && xx.changes.touchesRange(px.from, px.to))) || ! function(xx, px) {
          if (xx == px) return !0;
          for (let gx = 0, Zx = 0;;) {
            for (; gx < xx.length && !xx[gx].hasResult();) gx++;
            for (; Zx < px.length && !px[Zx].hasResult();) Zx++;
            let Px = gx == xx.length,
              Ux = Zx == px.length;
            if (Px || Ux) return Px == Ux;
            if (xx[gx++].result != px[Zx++].result) return !1
          }
        }(Zx, this.active) || Ux ? Px = Bx.build(Zx, px, this.id, Px, gx, Ux) : Px && Px.disabled && !Zx.some((xx => xx.isPending)) && (Px = null), !Px && Zx.every((xx => !xx.isPending)) && Zx.some((xx => xx.hasResult())) && (Zx = Zx.map((xx => xx.hasResult() ? new Kx(xx.source, 0) : xx)));
        for (let bx of xx.effects) bx.is(ox) && (Px = Px && Px.setSelected(bx.value, this.id));
        return Zx == this.active && Px == this.open ? this : new ex(Zx, this.id, Px)
      }
      get tooltip() {
        return this.open ? this.open.tooltip : null
      }
      get attrs() {
        return this.open ? this.open.attrs : this.active.length ? Xx : yx
      }
    }
    const Xx = {
        "aria-autocomplete": "list"
      },
      yx = {};

    function Dx(xx, px) {
      let gx = {
        "aria-autocomplete": "list",
        "aria-haspopup": "listbox",
        "aria-controls": xx
      };
      return px > -1 && (gx["aria-activedescendant"] = xx + "-" + px), gx
    }
    const Jx = [];

    function Qx(xx, px) {
      if (xx.isUserEvent("input.complete")) {
        let gx = xx.annotation(wx);
        if (gx && px.activateOnCompletion(gx)) return 12
      }
      let gx = xx.isUserEvent("input.type");
      return gx && px.activateOnTyping ? 5 : gx ? 1 : xx.isUserEvent("delete.backward") ? 2 : xx.selection ? 8 : xx.docChanged ? 16 : 0
    }
    class Kx {
      constructor(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.source = xx, this.state = px, this.explicit = gx
      }
      hasResult() {
        return !1
      }
      get isPending() {
        return 1 == this.state
      }
      update(xx, px) {
        let gx = Qx(xx, px),
          Zx = this;
        (8 & gx || 16 & gx && this.touches(xx)) && (Zx = new Kx(Zx.source, 0)), 4 & gx && 0 == Zx.state && (Zx = new Kx(this.source, 1)), Zx = Zx.updateFor(xx, gx);
        for (let Px of xx.effects)
          if (Px.is(cx)) Zx = new Kx(Zx.source, 1, Px.value);
          else if (Px.is(vx)) Zx = new Kx(Zx.source, 0);
        else if (Px.is(tx))
          for (let xx of Px.value) xx.source == Zx.source && (Zx = xx);
        return Zx
      }
      updateFor(xx, px) {
        return this.map(xx.changes)
      }
      map(xx) {
        return this
      }
      touches(xx) {
        return xx.changes.touchesRange(sx(xx.state))
      }
    }
    class Wx extends Kx {
      constructor(xx, px, gx, Zx, Px, Ux) {
        super(xx, 3, px), this.limit = gx, this.result = Zx, this.from = Px, this.to = Ux
      }
      hasResult() {
        return !0
      }
      updateFor(xx, px) {
        var gx;
        if (!(3 & px)) return this.map(xx.changes);
        let Zx = this.result;
        Zx.map && !xx.changes.empty && (Zx = Zx.map(Zx, xx.changes));
        let Px = xx.changes.mapPos(this.from),
          Ux = xx.changes.mapPos(this.to, 1),
          Fx = sx(xx.state);
        if (Fx > Ux || !Zx || 2 & px && (sx(xx.startState) == this.from || Fx < this.limit)) return new Kx(this.source, 4 & px ? 1 : 0);
        let fx = xx.changes.mapPos(this.limit);
        return function(xx, px, gx, Zx) {
          if (!xx) return !1;
          let Px = px.sliceDoc(gx, Zx);
          return "function" == typeof xx ? xx(Px, gx, Zx, px) : ax(xx, !0).test(Px)
        }(Zx.validFor, xx.state, Px, Ux) ? new Wx(this.source, this.explicit, fx, Zx, Px, Ux) : Zx.update && (Zx = Zx.update(Zx, Px, Ux, new bx(xx.state, Fx, !1))) ? new Wx(this.source, this.explicit, fx, Zx, Zx.from, null !== (gx = Zx.to) && void 0 !== gx ? gx : sx(xx.state)) : new Kx(this.source, 1, this.explicit)
      }
      map(xx) {
        if (xx.empty) return this;
        return (this.result.map ? this.result.map(this.result, xx) : this.result) ? new Wx(this.source, this.explicit, xx.mapPos(this.limit), this.result, xx.mapPos(this.from), xx.mapPos(this.to, 1)) : new Kx(this.source, 0)
      }
      touches(xx) {
        return xx.changes.touchesRange(this.from, this.to)
      }
    }
    const tx = Zx.D.define({
        map: (xx, px) => xx.map((xx => xx.map(px)))
      }),
      Ox = Zx.F.define({
        create: () => ex.start(),
        update: (xx, px) => xx.update(px),
        provide: xx => [Px.gb.from(xx, (xx => xx.tooltip)), Px.j.contentAttributes.from(xx, (xx => xx.attrs))]
      });

    function Vx(xx, px) {
      const gx = px.completion.apply || px.completion.label;
      let Zx = xx.state.field(Ox).active.find((xx => xx.source == px.source));
      return Zx instanceof Wx && ("string" == typeof gx ? xx.dispatch({
        ...Nx(xx.state, gx, Zx.from, Zx.to),
        annotations: wx.of(px.completion)
      }) : gx(xx, px.completion, Zx.from, Zx.to), !0)
    }
    const Mx = Cx(Ox, Vx);

    function Gx(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
      return gx => {
        let Zx = gx.state.field(Ox, !1);
        if (!Zx || !Zx.open || Zx.open.disabled || Date.now() - Zx.open.timestamp < gx.state.facet(qx).interactionDelay) return !1;
        let Ux, bx = 1;
        "page" == px && (Ux = (0, Px.A)(gx, Zx.open.tooltip)) && (bx = Math.max(2, Math.floor(Ux.dom.offsetHeight / Ux.dom.querySelector("li").offsetHeight) - 1));
        let {
          length: Fx
        } = Zx.open.options, fx = Zx.open.selected > -1 ? Zx.open.selected + bx * (xx ? 1 : -1) : xx ? 0 : Fx - 1;
        return fx < 0 ? fx = "page" == px ? 0 : Fx - 1 : fx >= Fx && (fx = "page" == px ? Fx - 1 : 0), gx.dispatch({
          effects: ox.of(fx)
        }), !0
      }
    }
    const Sx = xx => !!xx.state.field(Ox, !1) && (xx.dispatch({
      effects: cx.of(!0)
    }), !0);
    class ux {
      constructor(xx, px) {
        this.active = xx, this.context = px, this.time = Date.now(), this.updates = [], this.done = void 0
      }
    }
    const ix = Px.n.fromClass(class {
        constructor(xx) {
          this.view = xx, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
          for (let px of xx.state.field(Ox).active) px.isPending && this.startQuery(px)
        }
        update(xx) {
          let px = xx.state.field(Ox),
            gx = xx.state.facet(qx);
          if (!xx.selectionSet && !xx.docChanged && xx.startState.field(Ox) == px) return;
          let Zx = xx.transactions.some((xx => {
            let px = Qx(xx, gx);
            return 8 & px || (xx.selection || xx.docChanged) && !(3 & px)
          }));
          for (let Fx = 0; Fx < this.running.length; Fx++) {
            let px = this.running[Fx];
            if (Zx || px.context.abortOnDocChange && xx.docChanged || px.updates.length + xx.transactions.length > 50 && Date.now() - px.time > 1e3) {
              for (let xx of px.context.abortListeners) try {
                xx()
              } catch (bx) {
                (0, Px.T)(this.view.state, bx)
              }
              px.context.abortListeners = null, this.running.splice(Fx--, 1)
            } else px.updates.push(...xx.transactions)
          }
          this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), xx.transactions.some((xx => xx.effects.some((xx => xx.is(cx))))) && (this.pendingStart = !0);
          let Ux = this.pendingStart ? 50 : gx.activateOnTypingDelay;
          if (this.debounceUpdate = px.active.some((xx => xx.isPending && !this.running.some((px => px.active.source == xx.source)))) ? setTimeout((() => this.startUpdate()), Ux) : -1, 0 != this.composing)
            for (let Px of xx.transactions) Px.isUserEvent("input.type") ? this.composing = 2 : 2 == this.composing && Px.selection && (this.composing = 3)
        }
        startUpdate() {
          this.debounceUpdate = -1, this.pendingStart = !1;
          let {
            state: xx
          } = this.view, px = xx.field(Ox);
          for (let gx of px.active) gx.isPending && !this.running.some((xx => xx.active.source == gx.source)) && this.startQuery(gx);
          this.running.length && px.open && px.open.disabled && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(qx).updateSyncTime))
        }
        startQuery(xx) {
          let {
            state: px
          } = this.view, gx = sx(px), Zx = new bx(px, gx, xx.explicit, this.view), Ux = new ux(xx, Zx);
          this.running.push(Ux), Promise.resolve(xx.source(Zx)).then((xx => {
            Ux.context.aborted || (Ux.done = xx || null, this.scheduleAccept())
          }), (xx => {
            this.view.dispatch({
              effects: vx.of(null)
            }), (0, Px.T)(this.view.state, xx)
          }))
        }
        scheduleAccept() {
          this.running.every((xx => void 0 !== xx.done)) ? this.accept() : this.debounceAccept < 0 && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(qx).updateSyncTime))
        }
        accept() {
          var xx;
          this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
          let px = [],
            gx = this.view.state.facet(qx),
            Zx = this.view.state.field(Ox);
          for (let Px = 0; Px < this.running.length; Px++) {
            let Ux = this.running[Px];
            if (void 0 === Ux.done) continue;
            if (this.running.splice(Px--, 1), Ux.done) {
              let Zx = sx(Ux.updates.length ? Ux.updates[0].startState : this.view.state),
                Px = Math.min(Zx, Ux.done.from + (Ux.active.explicit ? 0 : 1)),
                bx = new Wx(Ux.active.source, Ux.active.explicit, Px, Ux.done, Ux.done.from, null !== (xx = Ux.done.to) && void 0 !== xx ? xx : Zx);
              for (let xx of Ux.updates) bx = bx.update(xx, gx);
              if (bx.hasResult()) {
                px.push(bx);
                continue
              }
            }
            let bx = Zx.active.find((xx => xx.source == Ux.active.source));
            if (bx && bx.isPending)
              if (null == Ux.done) {
                let xx = new Kx(Ux.active.source, 0);
                for (let px of Ux.updates) xx = xx.update(px, gx);
                xx.isPending || px.push(xx)
              } else this.startQuery(bx)
          }(px.length || Zx.open && Zx.open.disabled) && this.view.dispatch({
            effects: tx.of(px)
          })
        }
      }, {
        eventHandlers: {
          blur(xx) {
            let px = this.view.state.field(Ox, !1);
            if (px && px.tooltip && this.view.state.facet(qx).closeOnBlur) {
              let gx = px.open && (0, Px.A)(this.view, px.open.tooltip);
              gx && gx.dom.contains(xx.relatedTarget) || setTimeout((() => this.view.dispatch({
                effects: vx.of(null)
              })), 10)
            }
          },
          compositionstart() {
            this.composing = 1
          },
          compositionend() {
            3 == this.composing && setTimeout((() => this.view.dispatch({
              effects: cx.of(!1)
            })), 20), this.composing = 0
          }
        }
      }),
      rx = "object" == typeof navigator && /Win/.test(navigator.platform),
      mx = Zx.v.highest(Px.j.domEventHandlers({
        keydown(xx, px) {
          let gx = px.state.field(Ox, !1);
          if (!gx || !gx.open || gx.open.disabled || gx.open.selected < 0 || xx.key.length > 1 || xx.ctrlKey && (!rx || !xx.altKey) || xx.metaKey) return !1;
          let Zx = gx.open.options[gx.open.selected],
            Px = gx.active.find((xx => xx.source == Zx.source)),
            Ux = Zx.completion.commitCharacters || Px.result.commitCharacters;
          return Ux && Ux.indexOf(xx.key) > -1 && Vx(px, Zx), !1
        }
      })),
      Ex = Px.j.baseTheme({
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
    class jx {
      constructor(xx, px, gx, Zx) {
        this.field = xx, this.line = px, this.from = gx, this.to = Zx
      }
    }
    class Rx {
      constructor(xx, px, gx) {
        this.field = xx, this.from = px, this.to = gx
      }
      map(xx) {
        let px = xx.mapPos(this.from, -1, Zx.r.TrackDel),
          gx = xx.mapPos(this.to, 1, Zx.r.TrackDel);
        return null == px || null == gx ? null : new Rx(this.field, px, gx)
      }
    }
    class Ax {
      constructor(xx, px) {
        this.lines = xx, this.fieldPositions = px
      }
      instantiate(xx, px) {
        let gx = [],
          Zx = [px],
          Px = xx.doc.lineAt(px),
          bx = /^\s*/.exec(Px.text)[0];
        for (let fx of this.lines) {
          if (gx.length) {
            let gx = bx,
              Px = /^\t*/.exec(fx)[0].length;
            for (let px = 0; px < Px; px++) gx += xx.facet(Ux.Z);
            Zx.push(px + gx.length - Px), fx = gx + fx.slice(Px)
          }
          gx.push(fx), px += fx.length + 1
        }
        let Fx = this.fieldPositions.map((xx => new Rx(xx.field, Zx[xx.line] + xx.from, Zx[xx.line] + xx.to)));
        return {
          text: gx,
          hI: Fx
        }
      }
      static parse(xx) {
        let px, gx = [],
          Zx = [],
          Px = [];
        for (let Ux of xx.split(/\r\n?|\n/)) {
          for (; px = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(Ux);) {
            let xx = px[1] ? +px[1] : null,
              bx = px[2] || px[3] || "",
              Fx = -1,
              fx = bx.replace(/\\[{}]/g, (xx => xx[1]));
            for (let px = 0; px < gx.length; px++)(null != xx ? gx[px].seq == xx : fx && gx[px].name == fx) && (Fx = px);
            if (Fx < 0) {
              let px = 0;
              for (; px < gx.length && (null == xx || null != gx[px].seq && gx[px].seq < xx);) px++;
              gx.splice(px, 0, {
                seq: xx,
                name: fx
              }), Fx = px;
              for (let xx of Px) xx.field >= Fx && xx.field++
            }
            for (let gx of Px)
              if (gx.line == Zx.length && gx.from > px.index) {
                let xx = px[2] ? 3 + (px[1] || "").length : 2;
                gx.from -= xx, gx.to -= xx
              } Px.push(new jx(Fx, Zx.length, px.index, px.index + fx.length)), Ux = Ux.slice(0, px.index) + bx + Ux.slice(px.index + px[0].length)
          }
          Ux = Ux.replace(/\\([{}])/g, ((xx, px, gx) => {
            for (let Ux of Px) Ux.line == Zx.length && Ux.from > gx && (Ux.from--, Ux.to--);
            return px
          })), Zx.push(Ux)
        }
        return new Ax(Zx, Px)
      }
    }
    let xp = Px.d.widget({
        widget: new class extends Px.o {
          toDOM() {
            let xx = document.createElement("span");
            return xx.className = "cm-snippetFieldPosition", xx
          }
          ignoreEvent() {
            return !1
          }
        }
      }),
      pp = Px.d.mark({
        class: "cm-snippetField"
      });
    class gp {
      constructor(xx, px) {
        this.hI = xx, this.active = px, this.deco = Px.d.set(xx.map((xx => (xx.from == xx.to ? xp : pp).range(xx.from, xx.to))), !0)
      }
      map(xx) {
        let px = [];
        for (let gx of this.hI) {
          let Zx = gx.map(xx);
          if (!Zx) return null;
          px.push(Zx)
        }
        return new gp(px, this.active)
      }
      selectionInsideField(xx) {
        return xx.hI.every((xx => this.hI.some((px => px.field == this.active && px.from <= xx.from && px.to >= xx.to))))
      }
    }
    const Zp = Zx.D.define({
        map: (xx, px) => xx && xx.map(px)
      }),
      Pp = Zx.D.define(),
      Up = Zx.F.define({
        create: () => null,
        update(xx, px) {
          for (let gx of px.effects) {
            if (gx.is(Zp)) return gx.value;
            if (gx.is(Pp) && xx) return new gp(xx.hI, gx.value)
          }
          return xx && px.docChanged && (xx = xx.map(px.changes)), xx && px.selection && !xx.selectionInsideField(px.selection) && (xx = null), xx
        },
        provide: xx => Px.j.UZ.from(xx, (xx => xx ? xx.deco : Px.d.none))
      });

    function bp(xx, px) {
      return Zx.l.create(xx.filter((xx => xx.field == px)).map((xx => Zx.l.range(xx.from, xx.to))))
    }

    function Fp(xx) {
      let px = Ax.parse(xx);
      return (xx, gx, Px, Ux) => {
        let {
          text: bx,
          hI: Fx
        } = px.instantiate(xx.state, Px), {
          main: fx
        } = xx.state.selection, zx = {
          changes: {
            from: Px,
            to: Ux == fx.from ? fx.to : Ux,
            insert: Zx.I.of(bx)
          },
          scrollIntoView: !0,
          annotations: gx ? [wx.of(gx), Zx.L.userEvent.of("input.complete")] : void 0
        };
        if (Fx.length && (zx.selection = bp(Fx, 0)), Fx.some((xx => xx.field > 0))) {
          let px = new gp(Fx, 0),
            gx = zx.effects = [Zp.of(px)];
          void 0 === xx.state.field(Up, !1) && gx.push(Zx.D.appendConfig.of([Up, sp, wp, Ex]))
        }
        xx.dispatch(xx.state.update(zx))
      }
    }

    function fp(xx) {
      return px => {
        let {
          state: gx,
          dispatch: Zx
        } = px, Px = gx.field(Up, !1);
        if (!Px || xx < 0 && 0 == Px.active) return !1;
        let Ux = Px.active + xx,
          bx = xx > 0 && !Px.hI.some((px => px.field == Ux + xx));
        return Zx(gx.update({
          selection: bp(Px.hI, Ux),
          effects: Zp.of(bx ? null : new gp(Px.hI, Ux)),
          scrollIntoView: !0
        })), !0
      }
    }
    const zp = [{
        key: "Tab",
        run: fp(1),
        shift: fp(-1)
      }, {
        key: "Escape",
        run: xx => {
          let {
            state: px,
            dispatch: gx
          } = xx;
          return !!px.field(Up, !1) && (gx(px.update({
            effects: Zp.of(null)
          })), !0)
        }
      }],
      kp = Zx.p.define({
        combine: xx => xx.length ? xx[0] : zp
      }),
      sp = Zx.v.highest(Px.Q.compute([kp], (xx => xx.facet(kp))));

    function ap(xx, px) {
      return {
        ...px,
        apply: Fp(xx)
      }
    }
    const wp = Px.j.domEventHandlers({
      mousedown(xx, px) {
        let gx, Zx = px.state.field(Up, !1);
        if (!Zx || null == (gx = px.posAtCoords({
            x: xx.clientX,
            y: xx.clientY
          }))) return !1;
        let Px = Zx.hI.find((xx => xx.from <= gx && xx.to >= gx));
        return !(!Px || Px.field == Zx.active) && (px.dispatch({
          selection: bp(Zx.hI, Px.field),
          effects: Zp.of(Zx.hI.some((xx => xx.field > Px.field)) ? new gp(Zx.hI, Px.field) : null),
          scrollIntoView: !0
        }), !0)
      }
    });
    const Np = {
        brackets: ["(", "[", "{", "'", '"'],
        before: ")]}:;>",
        stringPrefixes: []
      },
      lp = Zx.D.define({
        map(xx, px) {
          let gx = px.mapPos(xx, -1, Zx.r.TrackAfter);
          return null == gx ? void 0 : gx
        }
      }),
      Ip = new class extends Zx.A {};
    Ip.startSide = 1, Ip.endSide = -1;
    const cp = Zx.F.define({
      create: () => Zx.y.empty,
      update(xx, px) {
        if (xx = xx.map(px.changes), px.selection) {
          let gx = px.state.doc.lineAt(px.selection.main.head);
          xx = xx.update({
            filter: xx => xx >= gx.from && xx <= gx.to
          })
        }
        for (let gx of px.effects) gx.is(lp) && (xx = xx.update({
          add: [Ip.range(gx.value, gx.value + 1)]
        }));
        return xx
      }
    });

    function vp() {
      return [np, cp]
    }
    const dp = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";

    function Yp(xx) {
      for (let px = 0; px < 16; px += 2)
        if (dp.charCodeAt(px) == xx) return dp.charAt(px + 1);
      return (0, Zx.$)(xx < 128 ? xx : xx + 1)
    }

    function qp(xx, px) {
      return xx.languageDataAt("closeBrackets", px)[0] || Np
    }
    const hp = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      np = Px.j.inputHandler.of(((xx, px, gx, Px) => {
        if ((hp ? xx.composing : xx.compositionStarted) || xx.state.readOnly) return !1;
        let Ux = xx.state.selection.main;
        if (Px.length > 2 || 2 == Px.length && 1 == (0, Zx.Q)((0, Zx.O)(Px, 0)) || px != Ux.from || gx != Ux.to) return !1;
        let bx = function(xx, px) {
          let gx = qp(xx, xx.selection.main.head),
            Px = gx.brackets || Np.brackets;
          for (let Ux of Px) {
            let bx = Yp((0, Zx.O)(Ux, 0));
            if (px == Ux) return bx == Ux ? Bp(xx, Ux, Px.indexOf(Ux + Ux + Ux) > -1, gx) : Cp(xx, Ux, bx, gx.before || Np.before);
            if (px == bx && Lp(xx, xx.selection.main.from)) return Hp(xx, Ux, bx)
          }
          return null
        }(xx.state, Px);
        return !!bx && (xx.dispatch(bx), !0)
      })),
      op = [{
        key: "Backspace",
        run: xx => {
          let {
            state: px,
            dispatch: gx
          } = xx;
          if (px.readOnly) return !1;
          let Px = qp(px, px.selection.main.head).brackets || Np.brackets,
            Ux = null,
            bx = px.changeByRange((xx => {
              if (xx.empty) {
                let gx = function(xx, px) {
                  let gx = xx.sliceString(px - 2, px);
                  return (0, Zx.Q)((0, Zx.O)(gx, 0)) == gx.length ? gx : gx.slice(1)
                }(px.doc, xx.head);
                for (let Ux of Px)
                  if (Ux == gx && Tp(px.doc, xx.head) == Yp((0, Zx.O)(Ux, 0))) return {
                    changes: {
                      from: xx.head - Ux.length,
                      to: xx.head + Ux.length
                    },
                    range: Zx.l.cursor(xx.head - Ux.length)
                  }
              }
              return {
                range: Ux = xx
              }
            }));
          return Ux || gx(px.update(bx, {
            scrollIntoView: !0,
            userEvent: "delete.backward"
          })), !Ux
        }
      }];

    function Lp(xx, px) {
      let gx = !1;
      return xx.field(cp).between(0, xx.doc.length, (xx => {
        xx == px && (gx = !0)
      })), gx
    }

    function Tp(xx, px) {
      let gx = xx.sliceString(px, px + 2);
      return gx.slice(0, (0, Zx.Q)((0, Zx.O)(gx, 0)))
    }

    function Cp(xx, px, gx, Px) {
      let Ux = null,
        bx = xx.changeByRange((bx => {
          if (!bx.empty) return {
            changes: [{
              insert: px,
              from: bx.from
            }, {
              insert: gx,
              from: bx.to
            }],
            effects: lp.of(bx.to + px.length),
            range: Zx.l.range(bx.anchor + px.length, bx.head + px.length)
          };
          let Fx = Tp(xx.doc, bx.head);
          return !Fx || /\s/.test(Fx) || Px.indexOf(Fx) > -1 ? {
            changes: {
              insert: px + gx,
              from: bx.head
            },
            effects: lp.of(bx.head + px.length),
            range: Zx.l.cursor(bx.head + px.length)
          } : {
            range: Ux = bx
          }
        }));
      return Ux ? null : xx.update(bx, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function Hp(xx, px, gx) {
      let Px = null,
        Ux = xx.changeByRange((px => px.empty && Tp(xx.doc, px.head) == gx ? {
          changes: {
            from: px.head,
            to: px.head + gx.length,
            insert: gx
          },
          range: Zx.l.cursor(px.head + gx.length)
        } : Px = {
          range: px
        }));
      return Px ? null : xx.update(Ux, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function Bp(xx, px, gx, Px) {
      let bx = Px.stringPrefixes || Np.stringPrefixes,
        Fx = null,
        fx = xx.changeByRange((Px => {
          if (!Px.empty) return {
            changes: [{
              insert: px,
              from: Px.from
            }, {
              insert: px,
              from: Px.to
            }],
            effects: lp.of(Px.to + px.length),
            range: Zx.l.range(Px.anchor + px.length, Px.head + px.length)
          };
          let fx, zx = Px.head,
            kx = Tp(xx.doc, zx);
          if (kx == px) {
            if (ep(xx, zx)) return {
              changes: {
                insert: px + px,
                from: zx
              },
              effects: lp.of(zx + px.length),
              range: Zx.l.cursor(zx + px.length)
            };
            if (Lp(xx, zx)) {
              let Px = gx && xx.sliceDoc(zx, zx + 3 * px.length) == px + px + px ? px + px + px : px;
              return {
                changes: {
                  from: zx,
                  to: zx + Px.length,
                  insert: Px
                },
                range: Zx.l.cursor(zx + Px.length)
              }
            }
          } else {
            if (gx && xx.sliceDoc(zx - 2 * px.length, zx) == px + px && (fx = Xp(xx, zx - 2 * px.length, bx)) > -1 && ep(xx, fx)) return {
              changes: {
                insert: px + px + px + px,
                from: zx
              },
              effects: lp.of(zx + px.length),
              range: Zx.l.cursor(zx + px.length)
            };
            if (xx.charCategorizer(zx)(kx) != Zx.i.Word && Xp(xx, zx, bx) > -1 && ! function(xx, px, gx, Zx) {
                let Px = (0, Ux.gb)(xx).resolveInner(px, -1),
                  bx = Zx.reduce(((xx, px) => Math.max(xx, px.length)), 0);
                for (let Ux = 0; Ux < 5; Ux++) {
                  let Ux = xx.sliceDoc(Px.from, Math.min(Px.to, Px.from + gx.length + bx)),
                    Fx = Ux.indexOf(gx);
                  if (!Fx || Fx > -1 && Zx.indexOf(Ux.slice(0, Fx)) > -1) {
                    let px = Px.firstChild;
                    for (; px && px.from == Px.from && px.to - px.from > gx.length + Fx;) {
                      if (xx.sliceDoc(px.to - gx.length, px.to) == gx) return !1;
                      px = px.firstChild
                    }
                    return !0
                  }
                  let fx = Px.to == px && Px.parent;
                  if (!fx) break;
                  Px = fx
                }
                return !1
              }(xx, zx, px, bx)) return {
              changes: {
                insert: px + px,
                from: zx
              },
              effects: lp.of(zx + px.length),
              range: Zx.l.cursor(zx + px.length)
            }
          }
          return {
            range: Fx = Px
          }
        }));
      return Fx ? null : xx.update(fx, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function ep(xx, px) {
      let gx = (0, Ux.gb)(xx).resolveInner(px + 1);
      return gx.parent && gx.from == px
    }

    function Xp(xx, px, gx) {
      let Px = xx.charCategorizer(px);
      if (Px(xx.sliceDoc(px - 1, px)) != Zx.i.Word) return px;
      for (let Ux of gx) {
        let gx = px - Ux.length;
        if (xx.sliceDoc(gx, px) == Ux && Px(xx.sliceDoc(gx - 1, gx)) != Zx.i.Word) return gx
      }
      return -1
    }

    function yp() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [mx, Ox, qx.of(xx), ix, Jp, Ex]
    }
    const Dp = [{
        key: "Ctrl-Space",
        run: Sx
      }, {
        mac: "Alt-`",
        run: Sx
      }, {
        mac: "Alt-i",
        run: Sx
      }, {
        key: "Escape",
        run: xx => {
          let px = xx.state.field(Ox, !1);
          return !(!px || !px.active.some((xx => 0 != xx.state))) && (xx.dispatch({
            effects: vx.of(null)
          }), !0)
        }
      }, {
        key: "ArrowDown",
        run: Gx(!0)
      }, {
        key: "ArrowUp",
        run: Gx(!1)
      }, {
        key: "PageDown",
        run: Gx(!0, "page")
      }, {
        key: "PageUp",
        run: Gx(!1, "page")
      }, {
        key: "Enter",
        run: xx => {
          let px = xx.state.field(Ox, !1);
          return !(xx.state.readOnly || !px || !px.open || px.open.selected < 0 || px.open.disabled || Date.now() - px.open.timestamp < xx.state.facet(qx).interactionDelay) && Vx(xx, px.open.options[px.open.selected])
        }
      }],
      Jp = Zx.v.highest(Px.Q.computeN([qx], (xx => xx.facet(qx).defaultKeymap ? [Dp] : [])))
  },
  56737: (xx, px, gx) => {
    gx.d(px, {
      b: () => zx,
      f: () => ax,
      i: () => kx,
      m: () => sx
    });
    var Zx = gx(56585);
    class Px {
      constructor(xx, px, gx, Zx) {
        this.origin = xx, this.changes = px, this.effects = gx, this.clientID = Zx
      }
    }
    class Ux {
      constructor(xx, px) {
        this.version = xx, this.unconfirmed = px
      }
    }
    const bx = Zx.p.define({
        combine(xx) {
          let px = (0, Zx.U)(xx, {
            startVersion: 0,
            clientID: null,
            sharedEffects: () => []
          }, {
            generatedID: xx => xx
          });
          return null == px.clientID && (px.clientID = xx.length && xx[0].generatedID || ""), px
        }
      }),
      Fx = Zx.e.define(),
      fx = Zx.F.define({
        create: xx => new Ux(xx.facet(bx).startVersion, []),
        update(xx, px) {
          let gx = px.annotation(Fx);
          if (gx) return gx;
          let {
            sharedEffects: Zx,
            clientID: fx
          } = px.startState.facet(bx), zx = Zx(px);
          return zx.length || !px.changes.empty ? new Ux(xx.version, xx.unconfirmed.concat(new Px(px, px.changes, zx, fx))) : xx
        }
      });

    function zx() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [fx, bx.of(Object.assign({
        generatedID: Math.floor(1e9 * Math.random()).toString(36)
      }, xx))]
    }

    function kx(xx, px) {
      let {
        version: gx,
        unconfirmed: zx
      } = xx.field(fx), {
        clientID: kx
      } = xx.facet(bx);
      gx += px.length;
      let sx = [],
        ax = null,
        wx = 0;
      for (let Px of px) {
        let xx = wx < zx.length ? zx[wx] : null;
        xx && xx.clientID == Px.clientID ? (ax && (ax = ax.map(xx.changes, !0)), sx = Zx.D.mapEffects(sx, Px.changes), wx++) : (sx = Zx.D.mapEffects(sx, Px.changes), Px.effects && (sx = sx.concat(Px.effects)), ax = ax ? ax.compose(Px.changes) : Px.changes)
      }
      if (wx && (zx = zx.slice(wx)), zx.length && (ax && (zx = zx.map((xx => {
          let px = xx.changes.map(ax);
          return ax = ax.map(xx.changes, !0), new Px(xx.origin, px, Zx.D.mapEffects(xx.effects, ax), kx)
        }))), sx.length)) {
        let xx = zx.reduce(((xx, px) => xx.compose(px.changes)), Zx.ChangeSet.empty(zx[0].changes.length));
        sx = Zx.D.mapEffects(sx, xx)
      }
      return ax ? xx.update({
        changes: ax,
        effects: sx,
        annotations: [Zx.L.addToHistory.of(!1), Zx.L.remote.of(!0), Fx.of(new Ux(gx, zx))],
        filter: !1
      }) : xx.update({
        annotations: [Fx.of(new Ux(gx, zx))]
      })
    }

    function sx(xx) {
      return xx.field(fx).unconfirmed
    }

    function ax(xx) {
      return xx.field(fx).version
    }
  },
  56626: (xx, px, gx) => {
    gx.d(px, {
      b: () => lp
    });
    var Zx = gx(56617);
    class Px {
      constructor(xx, px, gx, Zx, Px, Ux, bx, Fx, fx) {
        let zx = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          kx = arguments.length > 10 ? arguments[10] : void 0;
        this.p = xx, this.stack = px, this.state = gx, this.reducePos = Zx, this.pos = Px, this.score = Ux, this.buffer = bx, this.bufferBase = Fx, this.curContext = fx, this.lookAhead = zx, this.parent = kx
      }
      toString() {
        return `[${this.stack.filter(((xx,px)=>px%3==0)).concat(this.state)}]@${this.pos}${this.score?"!"+this.score:""}`
      }
      static start(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Zx = xx.parser.context;
        return new Px(xx, [], px, gx, gx, 0, [], 0, Zx ? new Ux(Zx, Zx.start) : null, 0, null)
      }
      get context() {
        return this.curContext ? this.curContext.context : null
      }
      pushState(xx, px) {
        this.stack.push(this.state, px, this.bufferBase + this.buffer.length), this.state = xx
      }
      reduce(xx) {
        var px;
        let gx = xx >> 19,
          Zx = 65535 & xx,
          {
            parser: Px
          } = this.p,
          Ux = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos),
          bx = Px.dynamicPrecedence(Zx);
        if (bx && (this.score += bx), 0 == gx) return this.pushState(Px.getGoto(this.state, Zx, !0), this.reducePos), Zx < Px.minRepeatTerm && this.storeNode(Zx, this.reducePos, this.reducePos, Ux ? 8 : 4, !0), void this.reduceContext(Zx, this.reducePos);
        let Fx = this.stack.length - 3 * (gx - 1) - (262144 & xx ? 6 : 0),
          fx = Fx ? this.stack[Fx - 2] : this.p.hI[0].from,
          zx = this.reducePos - fx;
        zx >= 2e3 && !(null === (px = this.p.parser.nodeSet.types[Zx]) || void 0 === px ? void 0 : px.isAnonymous) && (fx == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = zx) : this.p.lastBigReductionSize < zx && (this.p.bigReductionCount = 1, this.p.lastBigReductionStart = fx, this.p.lastBigReductionSize = zx));
        let kx = Fx ? this.stack[Fx - 1] : 0,
          sx = this.bufferBase + this.buffer.length - kx;
        if (Zx < Px.minRepeatTerm || 131072 & xx) {
          let xx = Px.stateFlag(this.state, 1) ? this.pos : this.reducePos;
          this.storeNode(Zx, fx, xx, sx + 4, !0)
        }
        if (262144 & xx) this.state = this.stack[Fx];
        else {
          let xx = this.stack[Fx - 3];
          this.state = Px.getGoto(xx, Zx, !0)
        }
        for (; this.stack.length > Fx;) this.stack.pop();
        this.reduceContext(Zx, fx)
      }
      storeNode(xx, px, gx) {
        let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
          Px = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (0 == xx && (!this.stack.length || this.stack[this.stack.length - 1] < this.buffer.length + this.bufferBase)) {
          let xx = this,
            Zx = this.buffer.length;
          if (0 == Zx && xx.parent && (Zx = xx.bufferBase - xx.parent.bufferBase, xx = xx.parent), Zx > 0 && 0 == xx.buffer[Zx - 4] && xx.buffer[Zx - 1] > -1) {
            if (px == gx) return;
            if (xx.buffer[Zx - 2] >= px) return void(xx.buffer[Zx - 2] = gx)
          }
        }
        if (Px && this.pos != gx) {
          let Px = this.buffer.length;
          if (Px > 0 && (0 != this.buffer[Px - 4] || this.buffer[Px - 1] < 0)) {
            let xx = !1;
            for (let px = Px; px > 0 && this.buffer[px - 2] > gx; px -= 4)
              if (this.buffer[px - 1] >= 0) {
                xx = !0;
                break
              } if (xx)
              for (; Px > 0 && this.buffer[Px - 2] > gx;) this.buffer[Px] = this.buffer[Px - 4], this.buffer[Px + 1] = this.buffer[Px - 3], this.buffer[Px + 2] = this.buffer[Px - 2], this.buffer[Px + 3] = this.buffer[Px - 1], Px -= 4, Zx > 4 && (Zx -= 4)
          }
          this.buffer[Px] = xx, this.buffer[Px + 1] = px, this.buffer[Px + 2] = gx, this.buffer[Px + 3] = Zx
        } else this.buffer.push(xx, px, gx, Zx)
      }
      shift(xx, px, gx, Zx) {
        if (131072 & xx) this.pushState(65535 & xx, this.pos);
        else if (0 == (262144 & xx)) {
          let Px = xx,
            {
              parser: Ux
            } = this.p;
          this.pos = Zx;
          let bx = Ux.stateFlag(Px, 1);
          !bx && (Zx > gx || px <= Ux.maxNode) && (this.reducePos = Zx), this.pushState(Px, bx ? gx : Math.min(gx, this.reducePos)), this.shiftContext(px, gx), px <= Ux.maxNode && this.buffer.push(px, gx, Zx, 4)
        } else this.pos = Zx, this.shiftContext(px, gx), px <= this.p.parser.maxNode && this.buffer.push(px, gx, Zx, 4)
      }
      apply(xx, px, gx, Zx) {
        65536 & xx ? this.reduce(xx) : this.shift(xx, px, gx, Zx)
      }
      useNode(xx, px) {
        let gx = this.p.reused.length - 1;
        (gx < 0 || this.p.reused[gx] != xx) && (this.p.reused.push(xx), gx++);
        let Zx = this.pos;
        this.reducePos = this.pos = Zx + xx.length, this.pushState(px, Zx), this.buffer.push(gx, Zx, this.reducePos, -1), this.curContext && this.updateContext(this.curContext.tracker.reuse(this.curContext.context, xx, this, this.p.stream.reset(this.pos - xx.length)))
      }
      split() {
        let xx = this,
          px = xx.buffer.length;
        for (; px > 0 && xx.buffer[px - 2] > xx.reducePos;) px -= 4;
        let gx = xx.buffer.slice(px),
          Zx = xx.bufferBase + px;
        for (; xx && Zx == xx.bufferBase;) xx = xx.parent;
        return new Px(this.p, this.stack.slice(), this.state, this.reducePos, this.pos, this.score, gx, Zx, this.curContext, this.lookAhead, xx)
      }
      recoverByDelete(xx, px) {
        let gx = xx <= this.p.parser.maxNode;
        gx && this.storeNode(xx, this.pos, px, 4), this.storeNode(0, this.pos, px, gx ? 8 : 4), this.pos = this.reducePos = px, this.score -= 190
      }
      canShift(xx) {
        for (let px = new bx(this);;) {
          let gx = this.p.parser.stateSlot(px.state, 4) || this.p.parser.hasAction(px.state, xx);
          if (0 == gx) return !1;
          if (0 == (65536 & gx)) return !0;
          px.reduce(gx)
        }
      }
      recoverByInsert(xx) {
        if (this.stack.length >= 300) return [];
        let px = this.p.parser.nextStates(this.state);
        if (px.length > 8 || this.stack.length >= 120) {
          let gx = [];
          for (let Zx, Px = 0; Px < px.length; Px += 2)(Zx = px[Px + 1]) != this.state && this.p.parser.hasAction(Zx, xx) && gx.push(px[Px], Zx);
          if (this.stack.length < 120)
            for (let xx = 0; gx.length < 8 && xx < px.length; xx += 2) {
              let Zx = px[xx + 1];
              gx.some(((xx, px) => 1 & px && xx == Zx)) || gx.push(px[xx], Zx)
            }
          px = gx
        }
        let gx = [];
        for (let Zx = 0; Zx < px.length && gx.length < 4; Zx += 2) {
          let xx = px[Zx + 1];
          if (xx == this.state) continue;
          let Px = this.split();
          Px.pushState(xx, this.pos), Px.storeNode(0, Px.pos, Px.pos, 4, !0), Px.shiftContext(px[Zx], this.pos), Px.reducePos = this.pos, Px.score -= 200, gx.push(Px)
        }
        return gx
      }
      forceReduce() {
        let {
          parser: xx
        } = this.p, px = xx.stateSlot(this.state, 5);
        if (0 == (65536 & px)) return !1;
        if (!xx.validAction(this.state, px)) {
          let gx = px >> 19,
            Zx = 65535 & px,
            Px = this.stack.length - 3 * gx;
          if (Px < 0 || xx.getGoto(this.stack[Px], Zx, !1) < 0) {
            let xx = this.findForcedReduction();
            if (null == xx) return !1;
            px = xx
          }
          this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100
        }
        return this.reducePos = this.pos, this.reduce(px), !0
      }
      findForcedReduction() {
        let {
          parser: xx
        } = this.p, px = [], gx = (Zx, Px) => {
          if (!px.includes(Zx)) return px.push(Zx), xx.allActions(Zx, (px => {
            if (393216 & px);
            else if (65536 & px) {
              let gx = (px >> 19) - Px;
              if (gx > 1) {
                let Zx = 65535 & px,
                  Px = this.stack.length - 3 * gx;
                if (Px >= 0 && xx.getGoto(this.stack[Px], Zx, !1) >= 0) return gx << 19 | 65536 | Zx
              }
            } else {
              let xx = gx(px, Px + 1);
              if (null != xx) return xx
            }
          }))
        };
        return gx(this.state, 0)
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
        for (let px = 0; px < this.stack.length; px += 3)
          if (this.stack[px] != xx.stack[px]) return !1;
        return !0
      }
      get parser() {
        return this.p.parser
      }
      dialectEnabled(xx) {
        return this.p.parser.dialect.flags[xx]
      }
      shiftContext(xx, px) {
        this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, xx, this, this.p.stream.reset(px)))
      }
      reduceContext(xx, px) {
        this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, xx, this, this.p.stream.reset(px)))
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
          let px = new Ux(this.curContext.tracker, xx);
          px.hash != this.curContext.hash && this.emitContext(), this.curContext = px
        }
      }
      setLookAhead(xx) {
        return !(xx <= this.lookAhead) && (this.emitLookAhead(), this.lookAhead = xx, !0)
      }
      close() {
        this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead()
      }
    }
    class Ux {
      constructor(xx, px) {
        this.tracker = xx, this.context = px, this.hash = xx.strict ? xx.hash(px) : 0
      }
    }
    class bx {
      constructor(xx) {
        this.start = xx, this.state = xx.state, this.stack = xx.stack, this.base = this.stack.length
      }
      reduce(xx) {
        let px = 65535 & xx,
          gx = xx >> 19;
        0 == gx ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= 3 * (gx - 1);
        let Zx = this.start.p.parser.getGoto(this.stack[this.base - 3], px, !0);
        this.state = Zx
      }
    }
    class Fx {
      constructor(xx, px, gx) {
        this.stack = xx, this.pos = px, this.index = gx, this.buffer = xx.buffer, 0 == this.index && this.maybeNext()
      }
      static create(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx.bufferBase + xx.buffer.length;
        return new Fx(xx, px, px - xx.bufferBase)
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
        return new Fx(this.stack, this.pos, this.index)
      }
    }

    function fx(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uint16Array;
      if ("string" != typeof xx) return xx;
      let gx = null;
      for (let Zx = 0, Px = 0; Zx < xx.length;) {
        let Ux = 0;
        for (;;) {
          let px = xx.charCodeAt(Zx++),
            gx = !1;
          if (126 == px) {
            Ux = 65535;
            break
          }
          px >= 92 && px--, px >= 34 && px--;
          let Px = px - 32;
          if (Px >= 46 && (Px -= 46, gx = !0), Ux += Px, gx) break;
          Ux *= 46
        }
        gx ? gx[Px++] = Ux : gx = new px(Ux)
      }
      return gx
    }
    class zx {
      constructor() {
        this.start = -1, this.value = -1, this.end = -1, this.extended = -1, this.lookAhead = 0, this.mask = 0, this.context = 0
      }
    }
    const kx = new zx;
    class sx {
      constructor(xx, px) {
        this.input = xx, this.hI = px, this.chunk = "", this.chunkOff = 0, this.chunk2 = "", this.chunk2Pos = 0, this.next = -1, this.token = kx, this.rangeIndex = 0, this.pos = this.chunkPos = px[0].from, this.range = px[0], this.end = px[px.length - 1].to, this.readNext()
      }
      resolveOffset(xx, px) {
        let gx = this.range,
          Zx = this.rangeIndex,
          Px = this.pos + xx;
        for (; Px < gx.from;) {
          if (!Zx) return null;
          let xx = this.hI[--Zx];
          Px -= gx.from - xx.to, gx = xx
        }
        for (; px < 0 ? Px > gx.to : Px >= gx.to;) {
          if (Zx == this.hI.length - 1) return null;
          let xx = this.hI[++Zx];
          Px += xx.from - gx.to, gx = xx
        }
        return Px
      }
      clipPos(xx) {
        if (xx >= this.range.from && xx < this.range.to) return xx;
        for (let px of this.hI)
          if (px.to > xx) return Math.max(xx, px.from);
        return this.end
      }
      peek(xx) {
        let px, gx, Zx = this.chunkOff + xx;
        if (Zx >= 0 && Zx < this.chunk.length) px = this.pos + xx, gx = this.chunk.charCodeAt(Zx);
        else {
          let Zx = this.resolveOffset(xx, 1);
          if (null == Zx) return -1;
          if (px = Zx, px >= this.chunk2Pos && px < this.chunk2Pos + this.chunk2.length) gx = this.chunk2.charCodeAt(px - this.chunk2Pos);
          else {
            let xx = this.rangeIndex,
              Zx = this.range;
            for (; Zx.to <= px;) Zx = this.hI[++xx];
            this.chunk2 = this.input.chunk(this.chunk2Pos = px), px + this.chunk2.length > Zx.to && (this.chunk2 = this.chunk2.slice(0, Zx.to - px)), gx = this.chunk2.charCodeAt(0)
          }
        }
        return px >= this.token.lookAhead && (this.token.lookAhead = px + 1), gx
      }
      acceptToken(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          gx = px ? this.resolveOffset(px, -1) : this.pos;
        if (null == gx || gx < this.token.start) throw new RangeError("Token end out of bounds");
        this.token.value = xx, this.token.end = gx
      }
      acceptTokenTo(xx, px) {
        this.token.value = xx, this.token.end = px
      }
      getChunk() {
        if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
          let {
            chunk: xx,
            chunkPos: px
          } = this;
          this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = xx, this.chunk2Pos = px, this.chunkOff = this.pos - this.chunkPos
        } else {
          this.chunk2 = this.chunk, this.chunk2Pos = this.chunkPos;
          let xx = this.input.chunk(this.pos),
            px = this.pos + xx.length;
          this.chunk = px > this.range.to ? xx.slice(0, this.range.to - this.pos) : xx, this.chunkPos = this.pos, this.chunkOff = 0
        }
      }
      readNext() {
        return this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? this.next = -1 : this.next = this.chunk.charCodeAt(this.chunkOff)
      }
      advance() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        for (this.chunkOff += xx; this.pos + xx >= this.range.to;) {
          if (this.rangeIndex == this.hI.length - 1) return this.setDone();
          xx -= this.range.to - this.pos, this.range = this.hI[++this.rangeIndex], this.pos = this.range.from
        }
        return this.pos += xx, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext()
      }
      setDone() {
        return this.pos = this.chunkPos = this.end, this.range = this.hI[this.rangeIndex = this.hI.length - 1], this.chunk = "", this.next = -1
      }
      reset(xx, px) {
        if (px ? (this.token = px, px.start = xx, px.lookAhead = xx + 1, px.value = px.extended = -1) : this.token = kx, this.pos != xx) {
          if (this.pos = xx, xx == this.end) return this.setDone(), this;
          for (; xx < this.range.from;) this.range = this.hI[--this.rangeIndex];
          for (; xx >= this.range.to;) this.range = this.hI[++this.rangeIndex];
          xx >= this.chunkPos && xx < this.chunkPos + this.chunk.length ? this.chunkOff = xx - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext()
        }
        return this
      }
      read(xx, px) {
        if (xx >= this.chunkPos && px <= this.chunkPos + this.chunk.length) return this.chunk.slice(xx - this.chunkPos, px - this.chunkPos);
        if (xx >= this.chunk2Pos && px <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(xx - this.chunk2Pos, px - this.chunk2Pos);
        if (xx >= this.range.from && px <= this.range.to) return this.input.read(xx, px);
        let gx = "";
        for (let Zx of this.hI) {
          if (Zx.from >= px) break;
          Zx.to > xx && (gx += this.input.read(Math.max(Zx.from, xx), Math.min(Zx.to, px)))
        }
        return gx
      }
    }
    class ax {
      constructor(xx, px) {
        this.data = xx, this.id = px
      }
      token(xx, px) {
        let {
          parser: gx
        } = px.p;
        lx(this.data, xx, px, this.id, gx.data, gx.tokenPrecTable)
      }
    }
    ax.prototype.contextual = ax.prototype.fallback = ax.prototype.extend = !1;
    class wx {
      constructor(xx, px, gx) {
        this.precTable = px, this.elseToken = gx, this.data = "string" == typeof xx ? fx(xx) : xx
      }
      token(xx, px) {
        let gx = xx.pos,
          Zx = 0;
        for (;;) {
          let gx = xx.next < 0,
            Px = xx.resolveOffset(1, 1);
          if (lx(this.data, xx, px, 0, this.data, this.precTable), xx.token.value > -1) break;
          if (null == this.elseToken) return;
          if (gx || Zx++, null == Px) break;
          xx.reset(Px, xx.token)
        }
        Zx && (xx.reset(gx, xx.token), xx.acceptToken(this.elseToken, Zx))
      }
    }
    wx.prototype.contextual = ax.prototype.fallback = ax.prototype.extend = !1;
    class Nx {
      constructor(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.token = xx, this.contextual = !!px.contextual, this.fallback = !!px.fallback, this.extend = !!px.extend
      }
    }

    function lx(xx, px, gx, Zx, Px, Ux) {
      let bx = 0,
        Fx = 1 << Zx,
        {
          dialect: fx
        } = gx.p.parser;
      xx: for (; 0 != (Fx & xx[bx]);) {
        let gx = xx[bx + 1];
        for (let sx = bx + 3; sx < gx; sx += 2)
          if ((xx[sx + 1] & Fx) > 0) {
            let gx = xx[sx];
            if (fx.allows(gx) && (-1 == px.token.value || px.token.value == gx || cx(gx, px.token.value, Px, Ux))) {
              px.acceptToken(gx);
              break
            }
          } let Zx = px.next,
          zx = 0,
          kx = xx[bx + 2];
        if (!(px.next < 0 && kx > zx && 65535 == xx[gx + 3 * kx - 3])) {
          for (; zx < kx;) {
            let Px = zx + kx >> 1,
              Ux = gx + Px + (Px << 1),
              Fx = xx[Ux],
              fx = xx[Ux + 1] || 65536;
            if (Zx < Fx) kx = Px;
            else {
              if (!(Zx >= fx)) {
                bx = xx[Ux + 2], px.advance();
                continue xx
              }
              zx = Px + 1
            }
          }
          break
        }
        bx = xx[gx + 3 * kx - 1]
      }
    }

    function Ix(xx, px, gx) {
      for (let Zx, Px = px; 65535 != (Zx = xx[Px]); Px++)
        if (Zx == gx) return Px - px;
      return -1
    }

    function cx(xx, px, gx, Zx) {
      let Px = Ix(gx, Zx, px);
      return Px < 0 || Ix(gx, Zx, xx) < Px
    }
    const vx = "undefined" != typeof process && {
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
    let dx = null;

    function Yx(xx, px, gx) {
      let Px = xx.cursor(Zx.h.IncludeAnonymous);
      for (Px.moveTo(px);;)
        if (!(gx < 0 ? Px.childBefore(px) : Px.childAfter(px)))
          for (;;) {
            if ((gx < 0 ? Px.to < px : Px.from > px) && !Px.type.isError) return gx < 0 ? Math.max(0, Math.min(Px.to - 1, px - 25)) : Math.min(xx.length, Math.max(Px.from + 1, px + 25));
            if (gx < 0 ? Px.prevSibling() : Px.nextSibling()) break;
            if (!Px.parent()) return gx < 0 ? 0 : xx.length
          }
    }
    class qx {
      constructor(xx, px) {
        this.fragments = xx, this.nodeSet = px, this.i = 0, this.fragment = null, this.safeFrom = -1, this.safeTo = -1, this.trees = [], this.start = [], this.index = [], this.nextFragment()
      }
      nextFragment() {
        let xx = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
        if (xx) {
          for (this.safeFrom = xx.openStart ? Yx(xx.tree, xx.from + xx.offset, 1) - xx.offset : xx.from, this.safeTo = xx.openEnd ? Yx(xx.tree, xx.to + xx.offset, -1) - xx.offset : xx.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
          this.trees.push(xx.tree), this.start.push(-xx.offset), this.index.push(0), this.nextStart = this.safeFrom
        } else this.nextStart = 1e9
      }
      nodeAt(xx) {
        if (xx < this.nextStart) return null;
        for (; this.fragment && this.safeTo <= xx;) this.nextFragment();
        if (!this.fragment) return null;
        for (;;) {
          let px = this.trees.length - 1;
          if (px < 0) return this.nextFragment(), null;
          let gx = this.trees[px],
            Px = this.index[px];
          if (Px == gx.children.length) {
            this.trees.pop(), this.start.pop(), this.index.pop();
            continue
          }
          let Ux = gx.children[Px],
            bx = this.start[px] + gx.positions[Px];
          if (bx > xx) return this.nextStart = bx, null;
          if (Ux instanceof Zx.x) {
            if (bx == xx) {
              if (bx < this.safeFrom) return null;
              let xx = bx + Ux.length;
              if (xx <= this.safeTo) {
                let px = Ux.prop(Zx.k.lookAhead);
                if (!px || xx + px < this.fragment.to) return Ux
              }
            }
            this.index[px]++, bx + Ux.length >= Math.max(this.safeFrom, xx) && (this.trees.push(Ux), this.start.push(bx), this.index.push(0))
          } else this.index[px]++, this.nextStart = bx + Ux.length
        }
      }
    }
    class hx {
      constructor(xx, px) {
        this.stream = px, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = xx.tokenizers.map((xx => new zx))
      }
      getActions(xx) {
        let px = 0,
          gx = null,
          {
            parser: Zx
          } = xx.p,
          {
            tokenizers: Px
          } = Zx,
          Ux = Zx.stateSlot(xx.state, 3),
          bx = xx.curContext ? xx.curContext.hash : 0,
          Fx = 0;
        for (let fx = 0; fx < Px.length; fx++) {
          if (0 == (1 << fx & Ux)) continue;
          let Zx = Px[fx],
            zx = this.tokens[fx];
          if ((!gx || Zx.fallback) && ((Zx.contextual || zx.start != xx.pos || zx.mask != Ux || zx.context != bx) && (this.updateCachedToken(zx, Zx, xx), zx.mask = Ux, zx.context = bx), zx.lookAhead > zx.end + 25 && (Fx = Math.max(zx.lookAhead, Fx)), 0 != zx.value)) {
            let Px = px;
            if (zx.extended > -1 && (px = this.addActions(xx, zx.extended, zx.end, px)), px = this.addActions(xx, zx.value, zx.end, px), !Zx.extend && (gx = zx, px > Px)) break
          }
        }
        for (; this.actions.length > px;) this.actions.pop();
        return Fx && xx.setLookAhead(Fx), gx || xx.pos != this.stream.end || (gx = new zx, gx.value = xx.p.parser.eofTerm, gx.start = gx.end = xx.pos, px = this.addActions(xx, gx.value, gx.end, px)), this.mainToken = gx, this.actions
      }
      getMainToken(xx) {
        if (this.mainToken) return this.mainToken;
        let px = new zx,
          {
            pos: gx,
            p: Zx
          } = xx;
        return px.start = gx, px.end = Math.min(gx + 1, Zx.stream.end), px.value = gx == Zx.stream.end ? Zx.parser.eofTerm : 0, px
      }
      updateCachedToken(xx, px, gx) {
        let Zx = this.stream.clipPos(gx.pos);
        if (px.token(this.stream.reset(Zx, xx), gx), xx.value > -1) {
          let {
            parser: px
          } = gx.p;
          for (let Zx = 0; Zx < px.specialized.length; Zx++)
            if (px.specialized[Zx] == xx.value) {
              let Px = px.specializers[Zx](this.stream.read(xx.start, xx.end), gx);
              if (Px >= 0 && gx.p.parser.dialect.allows(Px >> 1)) {
                0 == (1 & Px) ? xx.value = Px >> 1 : xx.extended = Px >> 1;
                break
              }
            }
        } else xx.value = 0, xx.end = this.stream.clipPos(Zx + 1)
      }
      putAction(xx, px, gx, Zx) {
        for (let Px = 0; Px < Zx; Px += 3)
          if (this.actions[Px] == xx) return Zx;
        return this.actions[Zx++] = xx, this.actions[Zx++] = px, this.actions[Zx++] = gx, Zx
      }
      addActions(xx, px, gx, Zx) {
        let {
          state: Px
        } = xx, {
          parser: Ux
        } = xx.p, {
          data: bx
        } = Ux;
        for (let Fx = 0; Fx < 2; Fx++)
          for (let xx = Ux.stateSlot(Px, Fx ? 2 : 1);; xx += 3) {
            if (65535 == bx[xx]) {
              if (1 != bx[xx + 1]) {
                0 == Zx && 2 == bx[xx + 1] && (Zx = this.putAction(Hx(bx, xx + 2), px, gx, Zx));
                break
              }
              xx = Hx(bx, xx + 2)
            }
            bx[xx] == px && (Zx = this.putAction(Hx(bx, xx + 1), px, gx, Zx))
          }
        return Zx
      }
    }
    class nx {
      constructor(xx, px, gx, Zx) {
        this.parser = xx, this.input = px, this.hI = Zx, this.recovering = 0, this.nextStackID = 9812, this.minStackPos = 0, this.reused = [], this.stoppedAt = null, this.lastBigReductionStart = -1, this.lastBigReductionSize = 0, this.bigReductionCount = 0, this.stream = new sx(px, Zx), this.tokens = new hx(xx, this.stream), this.topTerm = xx.top[1];
        let {
          from: Ux
        } = Zx[0];
        this.stacks = [Px.start(this, xx.top[0], Ux)], this.fragments = gx.length && this.stream.end - Ux > 4 * xx.bufferLength ? new qx(gx, xx.nodeSet) : null
      }
      get parsedPos() {
        return this.minStackPos
      }
      advance() {
        let xx, px, gx = this.stacks,
          Zx = this.minStackPos,
          Px = this.stacks = [];
        if (this.bigReductionCount > 300 && 1 == gx.length) {
          let [xx] = gx;
          for (; xx.forceReduce() && xx.stack.length && xx.stack[xx.stack.length - 2] >= this.lastBigReductionStart;);
          this.bigReductionCount = this.lastBigReductionSize = 0
        }
        for (let Ux = 0; Ux < gx.length; Ux++) {
          let bx = gx[Ux];
          for (;;) {
            if (this.tokens.mainToken = null, bx.pos > Zx) Px.push(bx);
            else {
              if (this.advanceStack(bx, Px, gx)) continue;
              {
                xx || (xx = [], px = []), xx.push(bx);
                let gx = this.tokens.getMainToken(bx);
                px.push(gx.value, gx.end)
              }
            }
            break
          }
        }
        if (!Px.length) {
          let px = xx && function(xx) {
            let px = null;
            for (let gx of xx) {
              let xx = gx.p.stoppedAt;
              (gx.pos == gx.p.stream.end || null != xx && gx.pos > xx) && gx.p.parser.stateFlag(gx.state, 2) && (!px || px.score < gx.score) && (px = gx)
            }
            return px
          }(xx);
          if (px) return vx && console.log("Finish with " + this.stackID(px)), this.stackToTree(px);
          if (this.parser.strict) throw vx && xx && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), new SyntaxError("No parse at " + Zx);
          this.recovering || (this.recovering = 5)
        }
        if (this.recovering && xx) {
          let gx = null != this.stoppedAt && xx[0].pos > this.stoppedAt ? xx[0] : this.runRecovery(xx, px, Px);
          if (gx) return vx && console.log("Force-finish " + this.stackID(gx)), this.stackToTree(gx.forceAll())
        }
        if (this.recovering) {
          let xx = 1 == this.recovering ? 1 : 3 * this.recovering;
          if (Px.length > xx)
            for (Px.sort(((xx, px) => px.score - xx.score)); Px.length > xx;) Px.pop();
          Px.some((xx => xx.reducePos > Zx)) && this.recovering--
        } else if (Px.length > 1) {
          xx: for (let xx = 0; xx < Px.length - 1; xx++) {
            let px = Px[xx];
            for (let gx = xx + 1; gx < Px.length; gx++) {
              let Zx = Px[gx];
              if (px.sameState(Zx) || px.buffer.length > 500 && Zx.buffer.length > 500) {
                if (!((px.score - Zx.score || px.buffer.length - Zx.buffer.length) > 0)) {
                  Px.splice(xx--, 1);
                  continue xx
                }
                Px.splice(gx--, 1)
              }
            }
          }
          Px.length > 12 && (Px.sort(((xx, px) => px.score - xx.score)), Px.splice(12, Px.length - 12))
        }
        this.minStackPos = Px[0].pos;
        for (let Ux = 1; Ux < Px.length; Ux++) Px[Ux].pos < this.minStackPos && (this.minStackPos = Px[Ux].pos);
        return null
      }
      stopAt(xx) {
        if (null != this.stoppedAt && this.stoppedAt < xx) throw new RangeError("Can't move stoppedAt forward");
        this.stoppedAt = xx
      }
      advanceStack(xx, px, gx) {
        let Px = xx.pos,
          {
            parser: Ux
          } = this,
          bx = vx ? this.stackID(xx) + " -> " : "";
        if (null != this.stoppedAt && Px > this.stoppedAt) return xx.forceReduce() ? xx : null;
        if (this.fragments) {
          let px = xx.curContext && xx.curContext.tracker.strict,
            gx = px ? xx.curContext.hash : 0;
          for (let Fx = this.fragments.nodeAt(Px); Fx;) {
            let Px = this.parser.nodeSet.types[Fx.type.id] == Fx.type ? Ux.getGoto(xx.state, Fx.type.id) : -1;
            if (Px > -1 && Fx.length && (!px || (Fx.prop(Zx.k.contextHash) || 0) == gx)) return xx.useNode(Fx, Px), vx && console.log(bx + this.stackID(xx) + ` (via reuse of ${Ux.getName(Fx.type.id)})`), !0;
            if (!(Fx instanceof Zx.x) || 0 == Fx.children.length || Fx.positions[0] > 0) break;
            let fx = Fx.children[0];
            if (!(fx instanceof Zx.x && 0 == Fx.positions[0])) break;
            Fx = fx
          }
        }
        let Fx = Ux.stateSlot(xx.state, 4);
        if (Fx > 0) return xx.reduce(Fx), vx && console.log(bx + this.stackID(xx) + ` (via always-reduce ${Ux.getName(65535&Fx)})`), !0;
        if (xx.stack.length >= 8400)
          for (; xx.stack.length > 6e3 && xx.forceReduce(););
        let fx = this.tokens.getActions(xx);
        for (let Zx = 0; Zx < fx.length;) {
          let Fx = fx[Zx++],
            zx = fx[Zx++],
            kx = fx[Zx++],
            sx = Zx == fx.length || !gx,
            ax = sx ? xx : xx.split(),
            wx = this.tokens.mainToken;
          if (ax.apply(Fx, zx, wx ? wx.start : ax.pos, kx), vx && console.log(bx + this.stackID(ax) + ` (via ${0==(65536&Fx)?"shift":`reduce of ${Ux.getName(65535&Fx)}`} for ${Ux.getName(zx)} @ ${Px}${ax==xx?"":", split"})`), sx) return !0;
          ax.pos > Px ? px.push(ax) : gx.push(ax)
        }
        return !1
      }
      advanceFully(xx, px) {
        let gx = xx.pos;
        for (;;) {
          if (!this.advanceStack(xx, null, null)) return !1;
          if (xx.pos > gx) return ox(xx, px), !0
        }
      }
      runRecovery(xx, px, gx) {
        let Zx = null,
          Px = !1;
        for (let Ux = 0; Ux < xx.length; Ux++) {
          let bx = xx[Ux],
            Fx = px[Ux << 1],
            fx = px[1 + (Ux << 1)],
            zx = vx ? this.stackID(bx) + " -> " : "";
          if (bx.deadEnd) {
            if (Px) continue;
            if (Px = !0, bx.restart(), vx && console.log(zx + this.stackID(bx) + " (restarted)"), this.advanceFully(bx, gx)) continue
          }
          let kx = bx.split(),
            sx = zx;
          for (let xx = 0; xx < 10 && kx.forceReduce(); xx++) {
            if (vx && console.log(sx + this.stackID(kx) + " (via force-reduce)"), this.advanceFully(kx, gx)) break;
            vx && (sx = this.stackID(kx) + " -> ")
          }
          for (let xx of bx.recoverByInsert(Fx)) vx && console.log(zx + this.stackID(xx) + " (via recover-insert)"), this.advanceFully(xx, gx);
          this.stream.end > bx.pos ? (fx == bx.pos && (fx++, Fx = 0), bx.recoverByDelete(Fx, fx), vx && console.log(zx + this.stackID(bx) + ` (via recover-delete ${this.parser.getName(Fx)})`), ox(bx, gx)) : (!Zx || Zx.score < kx.score) && (Zx = kx)
        }
        return Zx
      }
      stackToTree(xx) {
        return xx.close(), Zx.x.build({
          buffer: Fx.create(xx),
          nodeSet: this.parser.nodeSet,
          topID: this.topTerm,
          maxBufferLength: this.parser.bufferLength,
          reused: this.reused,
          start: this.hI[0].from,
          length: xx.pos - this.hI[0].from,
          minRepeatType: this.parser.minRepeatTerm
        })
      }
      stackID(xx) {
        let px = (dx || (dx = new WeakMap)).get(xx);
        return px || dx.set(xx, px = String.fromCodePoint(this.nextStackID++)), px + xx
      }
    }

    function ox(xx, px) {
      for (let gx = 0; gx < px.length; gx++) {
        let Zx = px[gx];
        if (Zx.pos == xx.pos && Zx.sameState(xx)) return void(px[gx].score < xx.score && (px[gx] = xx))
      }
      px.push(xx)
    }
    class Lx {
      constructor(xx, px, gx) {
        this.source = xx, this.flags = px, this.disabled = gx
      }
      allows(xx) {
        return !this.disabled || 0 == this.disabled[xx]
      }
    }
    const Tx = xx => xx;
    class Cx extends Zx.t {
      constructor(xx) {
        if (super(), this.wrappers = [], 14 != xx.version) throw new RangeError(`Parser version (${xx.version}) doesn't match runtime version (14)`);
        let px = xx.nodeNames.split(" ");
        this.minRepeatTerm = px.length;
        for (let Zx = 0; Zx < xx.repeatNodeCount; Zx++) px.push("");
        let gx = Object.keys(xx.topRules).map((px => xx.topRules[px][1])),
          Px = [];
        for (let Zx = 0; Zx < px.length; Zx++) Px.push([]);

        function Ux(xx, px, gx) {
          Px[xx].push([px, px.deserialize(String(gx))])
        }
        if (xx.nodeProps)
          for (let Fx of xx.nodeProps) {
            let xx = Fx[0];
            "string" == typeof xx && (xx = Zx.k[xx]);
            for (let px = 1; px < Fx.length;) {
              let gx = Fx[px++];
              if (gx >= 0) Ux(gx, xx, Fx[px++]);
              else {
                let Zx = Fx[px + -gx];
                for (let Px = -gx; Px > 0; Px--) Ux(Fx[px++], xx, Zx);
                px++
              }
            }
          }
        this.nodeSet = new Zx.n(px.map(((px, Ux) => Zx.q.define({
          name: Ux >= this.minRepeatTerm ? void 0 : px,
          id: Ux,
          props: Px[Ux],
          top: gx.indexOf(Ux) > -1,
          error: 0 == Ux,
          skipped: xx.skippedNodes && xx.skippedNodes.indexOf(Ux) > -1
        })))), xx.propSources && (this.nodeSet = this.nodeSet.extend(...xx.propSources)), this.strict = !1, this.bufferLength = Zx.d;
        let bx = fx(xx.tokenData);
        this.context = xx.context, this.specializerSpecs = xx.specialized || [], this.specialized = new Uint16Array(this.specializerSpecs.length);
        for (let Zx = 0; Zx < this.specializerSpecs.length; Zx++) this.specialized[Zx] = this.specializerSpecs[Zx].term;
        this.specializers = this.specializerSpecs.map(Bx), this.states = fx(xx.states, Uint32Array), this.data = fx(xx.stateData), this.goto = fx(xx.goto), this.maxTerm = xx.maxTerm, this.tokenizers = xx.tokenizers.map((xx => "number" == typeof xx ? new ax(bx, xx) : xx)), this.topRules = xx.topRules, this.dialects = xx.dialects || {}, this.dynamicPrecedences = xx.dynamicPrecedences || null, this.tokenPrecTable = xx.tokenPrec, this.termNames = xx.termNames || null, this.maxNode = this.nodeSet.types.length - 1, this.dialect = this.parseDialect(), this.top = this.topRules[Object.keys(this.topRules)[0]]
      }
      createParse(xx, px, gx) {
        let Zx = new nx(this, xx, px, gx);
        for (let Px of this.wrappers) Zx = Px(Zx, xx, px, gx);
        return Zx
      }
      getGoto(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Zx = this.goto;
        if (px >= Zx[0]) return -1;
        for (let Px = Zx[px + 1];;) {
          let px = Zx[Px++],
            Ux = 1 & px,
            bx = Zx[Px++];
          if (Ux && gx) return bx;
          for (let gx = Px + (px >> 1); Px < gx; Px++)
            if (Zx[Px] == xx) return bx;
          if (Ux) return -1
        }
      }
      hasAction(xx, px) {
        let gx = this.data;
        for (let Zx = 0; Zx < 2; Zx++)
          for (let Px, Ux = this.stateSlot(xx, Zx ? 2 : 1);; Ux += 3) {
            if (65535 == (Px = gx[Ux])) {
              if (1 != gx[Ux + 1]) {
                if (2 == gx[Ux + 1]) return Hx(gx, Ux + 2);
                break
              }
              Px = gx[Ux = Hx(gx, Ux + 2)]
            }
            if (Px == px || 0 == Px) return Hx(gx, Ux + 1)
          }
        return 0
      }
      stateSlot(xx, px) {
        return this.states[6 * xx + px]
      }
      stateFlag(xx, px) {
        return (this.stateSlot(xx, 0) & px) > 0
      }
      validAction(xx, px) {
        return !!this.allActions(xx, (xx => xx == px || null))
      }
      allActions(xx, px) {
        let gx = this.stateSlot(xx, 4),
          Zx = gx ? px(gx) : void 0;
        for (let Px = this.stateSlot(xx, 1); null == Zx; Px += 3) {
          if (65535 == this.data[Px]) {
            if (1 != this.data[Px + 1]) break;
            Px = Hx(this.data, Px + 2)
          }
          Zx = px(Hx(this.data, Px + 1))
        }
        return Zx
      }
      nextStates(xx) {
        let px = [];
        for (let gx = this.stateSlot(xx, 1);; gx += 3) {
          if (65535 == this.data[gx]) {
            if (1 != this.data[gx + 1]) break;
            gx = Hx(this.data, gx + 2)
          }
          if (0 == (1 & this.data[gx + 2])) {
            let xx = this.data[gx + 1];
            px.some(((px, gx) => 1 & gx && px == xx)) || px.push(this.data[gx], xx)
          }
        }
        return px
      }
      configure(xx) {
        let px = Object.assign(Object.create(Cx.prototype), this);
        if (xx.props && (px.nodeSet = this.nodeSet.extend(...xx.props)), xx.top) {
          let gx = this.topRules[xx.top];
          if (!gx) throw new RangeError(`Invalid top rule name ${xx.top}`);
          px.top = gx
        }
        return xx.tokenizers && (px.tokenizers = this.tokenizers.map((px => {
          let gx = xx.tokenizers.find((xx => xx.from == px));
          return gx ? gx.to : px
        }))), xx.specializers && (px.specializers = this.specializers.slice(), px.specializerSpecs = this.specializerSpecs.map(((gx, Zx) => {
          let Px = xx.specializers.find((xx => xx.from == gx.external));
          if (!Px) return gx;
          let Ux = Object.assign(Object.assign({}, gx), {
            external: Px.to
          });
          return px.specializers[Zx] = Bx(Ux), Ux
        }))), xx.contextTracker && (px.context = xx.contextTracker), xx.dialect && (px.dialect = this.parseDialect(xx.dialect)), null != xx.strict && (px.strict = xx.strict), xx.wrap && (px.wrappers = px.wrappers.concat(xx.wrap)), null != xx.bufferLength && (px.bufferLength = xx.bufferLength), px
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
        let px = this.dynamicPrecedences;
        return null == px ? 0 : px[xx] || 0
      }
      parseDialect(xx) {
        let px = Object.keys(this.dialects),
          gx = px.map((() => !1));
        if (xx)
          for (let Px of xx.split(" ")) {
            let xx = px.indexOf(Px);
            xx >= 0 && (gx[xx] = !0)
          }
        let Zx = null;
        for (let Px = 0; Px < px.length; Px++)
          if (!gx[Px])
            for (let xx, gx = this.dialects[px[Px]]; 65535 != (xx = this.data[gx++]);)(Zx || (Zx = new Uint8Array(this.maxTerm + 1)))[xx] = 1;
        return new Lx(xx, gx, Zx)
      }
      static deserialize(xx) {
        return new Cx(xx)
      }
    }

    function Hx(xx, px) {
      return xx[px] | xx[px + 1] << 16
    }

    function Bx(xx) {
      if (xx.external) {
        let px = xx.extend ? 1 : 0;
        return (gx, Zx) => xx.external(gx, Zx) << 1 | px
      }
      return xx.get
    }
    var ex = gx(56620);
    const Xx = [9, 10, 11, 12, 13, 32, 133, 160, 5760, 8192, 8193, 8194, 8195, 8196, 8197, 8198, 8199, 8200, 8201, 8202, 8232, 8233, 8239, 8287, 12288],
      yx = new class {
        constructor(xx) {
          this.start = xx.start, this.shift = xx.shift || Tx, this.reduce = xx.reduce || Tx, this.reuse = xx.reuse || Tx, this.hash = xx.hash || (() => 0), this.strict = !1 !== xx.strict
        }
      }({
        start: !1,
        shift: (xx, px) => 5 == px || 6 == px || 320 == px ? xx : 321 == px,
        strict: !1
      }),
      Dx = new Nx(((xx, px) => {
        let {
          next: gx
        } = xx;
        (125 == gx || -1 == gx || px.context) && xx.acceptToken(318)
      }), {
        contextual: !0,
        fallback: !0
      }),
      Jx = new Nx(((xx, px) => {
        let gx, {
          next: Zx
        } = xx;
        Xx.indexOf(Zx) > -1 || (47 != Zx || 47 != (gx = xx.peek(1)) && 42 != gx) && (125 == Zx || 59 == Zx || -1 == Zx || px.context || xx.acceptToken(316))
      }), {
        contextual: !0
      }),
      Qx = new Nx(((xx, px) => {
        91 != xx.next || px.context || xx.acceptToken(317)
      }), {
        contextual: !0
      }),
      Kx = new Nx(((xx, px) => {
        let {
          next: gx
        } = xx;
        if (43 == gx || 45 == gx) {
          if (xx.advance(), gx == xx.next) {
            xx.advance();
            let gx = !px.context && px.canShift(1);
            xx.acceptToken(gx ? 1 : 2)
          }
        } else 63 == gx && 46 == xx.peek(1) && (xx.advance(), xx.advance(), (xx.next < 48 || xx.next > 57) && xx.acceptToken(3))
      }), {
        contextual: !0
      });

    function Wx(xx, px) {
      return xx >= 65 && xx <= 90 || xx >= 97 && xx <= 122 || 95 == xx || xx >= 192 || !px && xx >= 48 && xx <= 57
    }
    const tx = new Nx(((xx, px) => {
        if (60 != xx.next || !px.dialectEnabled(0)) return;
        if (xx.advance(), 47 == xx.next) return;
        let gx = 0;
        for (; Xx.indexOf(xx.next) > -1;) xx.advance(), gx++;
        if (Wx(xx.next, !0)) {
          for (xx.advance(), gx++; Wx(xx.next, !1);) xx.advance(), gx++;
          for (; Xx.indexOf(xx.next) > -1;) xx.advance(), gx++;
          if (44 == xx.next) return;
          for (let px = 0;; px++) {
            if (7 == px) {
              if (!Wx(xx.next, !0)) return;
              break
            }
            if (xx.next != "extends".charCodeAt(px)) break;
            xx.advance(), gx++
          }
        }
        xx.acceptToken(4, -gx)
      })),
      Ox = (0, ex.e)({
        "get set async static": ex.j.modifier,
        "for while do if else switch try catch finally return throw break continue default case defer": ex.j.controlKeyword,
        "in of await yield void typeof delete instanceof as satisfies": ex.j.operatorKeyword,
        "let var const using function class extends": ex.j.definitionKeyword,
        "import export from": ex.j.moduleKeyword,
        "with debugger new": ex.j.keyword,
        TemplateString: ex.j.special(ex.j.string),
        super: ex.j.atom,
        BooleanLiteral: ex.j.bool,
        this: ex.j.self,
        null: ex.j.null,
        Star: ex.j.modifier,
        VariableName: ex.j.variableName,
        "CallExpression/VariableName TaggedTemplateExpression/VariableName": ex.j.function(ex.j.variableName),
        VariableDefinition: ex.j.definition(ex.j.variableName),
        Label: ex.j.labelName,
        PropertyName: ex.j.propertyName,
        PrivatePropertyName: ex.j.special(ex.j.propertyName),
        "CallExpression/MemberExpression/PropertyName": ex.j.function(ex.j.propertyName),
        "FunctionDeclaration/VariableDefinition": ex.j.function(ex.j.definition(ex.j.variableName)),
        "ClassDeclaration/VariableDefinition": ex.j.definition(ex.j.className),
        "NewExpression/VariableName": ex.j.className,
        PropertyDefinition: ex.j.definition(ex.j.propertyName),
        PrivatePropertyDefinition: ex.j.definition(ex.j.special(ex.j.propertyName)),
        UpdateOp: ex.j.updateOperator,
        "LineComment Hashbang": ex.j.lineComment,
        BlockComment: ex.j.blockComment,
        Number: ex.j.number,
        String: ex.j.string,
        Escape: ex.j.escape,
        ArithOp: ex.j.arithmeticOperator,
        LogicOp: ex.j.logicOperator,
        BitOp: ex.j.bitwiseOperator,
        CompareOp: ex.j.compareOperator,
        RegExp: ex.j.regexp,
        Equals: ex.j.definitionOperator,
        Arrow: ex.j.function(ex.j.punctuation),
        ": Spread": ex.j.punctuation,
        "( )": ex.j.paren,
        "[ ]": ex.j.squareBracket,
        "{ }": ex.j.brace,
        "InterpolationStart InterpolationEnd": ex.j.special(ex.j.brace),
        ".": ex.j.derefOperator,
        ", ;": ex.j.separator,
        "@": ex.j.meta,
        TypeName: ex.j.typeName,
        TypeDefinition: ex.j.definition(ex.j.typeName),
        "type enum interface implements namespace module declare": ex.j.definitionKeyword,
        "abstract global Privacy readonly override": ex.j.modifier,
        "is keyof unique infer asserts": ex.j.operatorKeyword,
        JSXAttributeValue: ex.j.attributeValue,
        JSXText: ex.j.content,
        "JSXStartTag JSXStartCloseTag JSXSelfCloseEndTag JSXEndTag": ex.j.angleBracket,
        "JSXIdentifier JSXNameSpacedName": ex.j.tagName,
        "JSXAttribute/JSXIdentifier JSXAttribute/JSXNameSpacedName": ex.j.attributeName,
        "JSXBuiltin/JSXIdentifier": ex.j.standard(ex.j.tagName)
      }),
      Vx = {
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
      Mx = {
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
      Gx = {
        __proto__: null,
        "<": 193
      },
      Sx = Cx.deserialize({
        version: 14,
        states: "$F|Q%TQlOOO%[QlOOO'_QpOOP(lO`OOO*zQ!0MxO'#CiO+RO#tO'#CjO+aO&jO'#CjO+oO#@ItO'#DaO.QQlO'#DgO.bQlO'#DrO%[QlO'#DzO0fQlO'#ESOOQ!0Lf'#E['#E[O1PQ`O'#EXOOQO'#Ep'#EpOOQO'#Il'#IlO1XQ`O'#GsO1dQ`O'#EoO1iQ`O'#EoO3hQ!0MxO'#JrO6[Q!0MxO'#JsO6uQ`O'#F]O6zQ,UO'#FtOOQ!0Lf'#Ff'#FfO7VO7dO'#FfO9XQMhO'#F|O9`Q`O'#F{OOQ!0Lf'#Js'#JsOOQ!0Lb'#Jr'#JrO9eQ`O'#GwOOQ['#K_'#K_O9pQ`O'#IYO9uQ!0LrO'#IZOOQ['#J`'#J`OOQ['#I_'#I_Q`QlOOQ`QlOOO9}Q!L^O'#DvO:UQlO'#EOO:]QlO'#EQO9kQ`O'#GsO:dQMhO'#CoO:rQ`O'#EnO:}Q`O'#EyO;hQMhO'#FeO;xQ`O'#GsOOQO'#K`'#K`O;}Q`O'#K`O<]Q`O'#G{O<]Q`O'#G|O<]Q`O'#HOO9kQ`O'#HRO=SQ`O'#HUO>kQ`O'#CeO>{Q`O'#HcO?TQ`O'#HiO?TQ`O'#HkO`QlO'#HmO?TQ`O'#HoO?TQ`O'#HrO?YQ`O'#HxO?_Q!0LsO'#IOO%[QlO'#IQO?jQ!0LsO'#ISO?uQ!0LsO'#IUO9uQ!0LrO'#IWO@QQ!0MxO'#CiOASQpO'#DlQOQ`OOO%[QlO'#EQOAjQ`O'#ETO:dQMhO'#EnOAuQ`O'#EnOBQQ!bO'#FeOOQ['#Cg'#CgOOQ!0Lb'#Dq'#DqOOQ!0Lb'#Jv'#JvO%[QlO'#JvOOQO'#Jy'#JyOOQO'#Ih'#IhOCQQpO'#EgOOQ!0Lb'#Ef'#EfOOQ!0Lb'#J}'#J}OC|Q!0MSO'#EgODWQpO'#EWOOQO'#Jx'#JxODlQpO'#JyOEyQpO'#EWODWQpO'#EgPFWO&2DjO'#CbPOOO)CD})CD}OOOO'#I`'#I`OFcO#tO,59UOOQ!0Lh,59U,59UOOOO'#Ia'#IaOFqO&jO,59UOGPQ!L^O'#DcOOOO'#Ic'#IcOGWO#@ItO,59{OOQ!0Lf,59{,59{OGfQlO'#IdOGyQ`O'#JtOIxQ!fO'#JtO+}QlO'#JtOJPQ`O,5:ROJgQ`O'#EpOJtQ`O'#KTOKPQ`O'#KSOKPQ`O'#KSOKXQ`O,5;^OK^Q`O'#KROOQ!0Ln,5:^,5:^OKeQlO,5:^OMcQ!0MxO,5:fONSQ`O,5:nONmQ!0LrO'#KQONtQ`O'#KPO9eQ`O'#KPO! YQ`O'#KPO! bQ`O,5;]O! gQ`O'#KPO!#lQ!fO'#JsOOQ!0Lh'#Ci'#CiO%[QlO'#ESO!$[Q!fO,5:sOOQS'#Jz'#JzOOQO-E<j-E<jO9kQ`O,5=_O!$rQ`O,5=_O!$wQlO,5;ZO!&zQMhO'#EkO!(eQ`O,5;ZO!(jQlO'#DyO!(tQpO,5;dO!(|QpO,5;dO%[QlO,5;dOOQ['#FT'#FTOOQ['#FV'#FVO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eOOQ['#FZ'#FZO!)[QlO,5;tOOQ!0Lf,5;y,5;yOOQ!0Lf,5;z,5;zOOQ!0Lf,5;|,5;|O%[QlO'#IpO!+_Q!0LrO,5<iO%[QlO,5;eO!&zQMhO,5;eO!+|QMhO,5;eO!-nQMhO'#E^O%[QlO,5;wOOQ!0Lf,5;{,5;{O!-uQ,UO'#FjO!.rQ,UO'#KXO!.^Q,UO'#KXO!.yQ,UO'#KXOOQO'#KX'#KXO!/_Q,UO,5<SOOOW,5<`,5<`O!/pQlO'#FvOOOW'#Io'#IoO7VO7dO,5<QO!/wQ,UO'#FxOOQ!0Lf,5<Q,5<QO!0hQ$IUO'#CyOOQ!0Lh'#C}'#C}O!0{O#@ItO'#DRO!1iQMjO,5<eO!1pQ`O,5<hO!3YQ(CWO'#GXO!3jQ`O'#GYO!3oQ`O'#GYO!5_Q(CWO'#G^O!6dQpO'#GbOOQO'#Gn'#GnO!,TQMhO'#GmOOQO'#Gp'#GpO!,TQMhO'#GoO!7VQ$IUO'#JlOOQ!0Lh'#Jl'#JlO!7aQ`O'#JkO!7oQ`O'#JjO!7wQ`O'#CuOOQ!0Lh'#C{'#C{O!8YQ`O'#C}OOQ!0Lh'#DV'#DVOOQ!0Lh'#DX'#DXO!8_Q`O,5<eO1SQ`O'#DZO!,TQMhO'#GPO!,TQMhO'#GRO!8gQ`O'#GTO!8lQ`O'#GUO!3oQ`O'#G[O!,TQMhO'#GaO<]Q`O'#JkO!8qQ`O'#EqO!9`Q`O,5<gOOQ!0Lb'#Cr'#CrO!9hQ`O'#ErO!:bQpO'#EsOOQ!0Lb'#KR'#KRO!:iQ!0LrO'#KaO9uQ!0LrO,5=cO`QlO,5>tOOQ['#Jh'#JhOOQ[,5>u,5>uOOQ[-E<]-E<]O!<hQ!0MxO,5:bO!:]QpO,5:`O!?RQ!0MxO,5:jO%[QlO,5:jO!AiQ!0MxO,5:lOOQO,5@z,5@zO!BYQMhO,5=_O!BhQ!0LrO'#JiO9`Q`O'#JiO!ByQ!0LrO,59ZO!CUQpO,59ZO!C^QMhO,59ZO:dQMhO,59ZO!CiQ`O,5;ZO!CqQ`O'#HbO!DVQ`O'#KdO%[QlO,5;}O!:]QpO,5<PO!D_Q`O,5=zO!DdQ`O,5=zO!DiQ`O,5=zO!DwQ`O,5=zO9uQ!0LrO,5=zO<]Q`O,5=jOOQO'#Cy'#CyO!EOQpO,5=gO!EWQMhO,5=hO!EcQ`O,5=jO!EhQ!bO,5=mO!EpQ`O'#K`O?YQ`O'#HWO9kQ`O'#HYO!EuQ`O'#HYO:dQMhO'#H[O!EzQ`O'#H[OOQ[,5=p,5=pO!FPQ`O'#H]O!FbQ`O'#CoO!FgQ`O,59PO!FqQ`O,59PO!HvQlO,59POOQ[,59P,59PO!IWQ!0LrO,59PO%[QlO,59PO!KcQlO'#HeOOQ['#Hf'#HfOOQ['#Hg'#HgO`QlO,5=}O!KyQ`O,5=}O`QlO,5>TO`QlO,5>VO!LOQ`O,5>XO`QlO,5>ZO!LTQ`O,5>^O!LYQlO,5>dOOQ[,5>j,5>jO%[QlO,5>jO9uQ!0LrO,5>lOOQ[,5>n,5>nO#!dQ`O,5>nOOQ[,5>p,5>pO#!dQ`O,5>pOOQ[,5>r,5>rO##QQpO'#D_O%[QlO'#JvO##sQpO'#JvO##}QpO'#DmO#$`QpO'#DmO#&qQlO'#DmO#&xQ`O'#JuO#'QQ`O,5:WO#'VQ`O'#EtO#'eQ`O'#KUO#'mQ`O,5;_O#'rQpO'#DmO#(PQpO'#EVOOQ!0Lf,5:o,5:oO%[QlO,5:oO#(WQ`O,5:oO?YQ`O,5;YO!CUQpO,5;YO!C^QMhO,5;YO:dQMhO,5;YO#(`Q`O,5@bO#(eQ07dO,5:sOOQO-E<f-E<fO#)kQ!0MSO,5;RODWQpO,5:rO#)uQpO,5:rODWQpO,5;RO!ByQ!0LrO,5:rOOQ!0Lb'#Ej'#EjOOQO,5;R,5;RO%[QlO,5;RO#*SQ!0LrO,5;RO#*_Q!0LrO,5;RO!CUQpO,5:rOOQO,5;X,5;XO#*mQ!0LrO,5;RPOOO'#I^'#I^P#+RO&2DjO,58|POOO,58|,58|OOOO-E<^-E<^OOQ!0Lh1G.p1G.pOOOO-E<_-E<_OOOO,59},59}O#+^Q!bO,59}OOOO-E<a-E<aOOQ!0Lf1G/g1G/gO#+cQ!fO,5?OO+}QlO,5?OOOQO,5?U,5?UO#+mQlO'#IdOOQO-E<b-E<bO#+zQ`O,5@`O#,SQ!fO,5@`O#,ZQ`O,5@nOOQ!0Lf1G/m1G/mO%[QlO,5@oO#,cQ`O'#IjOOQO-E<h-E<hO#,ZQ`O,5@nOOQ!0Lb1G0x1G0xOOQ!0Ln1G/x1G/xOOQ!0Ln1G0Y1G0YO%[QlO,5@lO#,wQ!0LrO,5@lO#-YQ!0LrO,5@lO#-aQ`O,5@kO9eQ`O,5@kO#-iQ`O,5@kO#-wQ`O'#ImO#-aQ`O,5@kOOQ!0Lb1G0w1G0wO!(tQpO,5:uO!)PQpO,5:uOOQS,5:w,5:wO#.iQdO,5:wO#.qQMhO1G2yO9kQ`O1G2yOOQ!0Lf1G0u1G0uO#/PQ!0MxO1G0uO#0UQ!0MvO,5;VOOQ!0Lh'#GW'#GWO#0rQ!0MzO'#JlO!$wQlO1G0uO#2}Q!fO'#JwO%[QlO'#JwO#3XQ`O,5:eOOQ!0Lh'#D_'#D_OOQ!0Lf1G1O1G1OO%[QlO1G1OOOQ!0Lf1G1f1G1fO#3^Q`O1G1OO#5rQ!0MxO1G1PO#5yQ!0MxO1G1PO#8aQ!0MxO1G1PO#8hQ!0MxO1G1PO#;OQ!0MxO1G1PO#=fQ!0MxO1G1PO#=mQ!0MxO1G1PO#=tQ!0MxO1G1PO#@[Q!0MxO1G1PO#@cQ!0MxO1G1PO#BpQ?MtO'#CiO#DkQ?MtO1G1`O#DrQ?MtO'#JsO#EVQ!0MxO,5?[OOQ!0Lb-E<n-E<nO#GdQ!0MxO1G1PO#HaQ!0MzO1G1POOQ!0Lf1G1P1G1PO#IdQMjO'#J|O#InQ`O,5:xO#IsQ!0MxO1G1cO#JgQ,UO,5<WO#JoQ,UO,5<XO#JwQ,UO'#FoO#K`Q`O'#FnOOQO'#KY'#KYOOQO'#In'#InO#KeQ,UO1G1nOOQ!0Lf1G1n1G1nOOOW1G1y1G1yO#KvQ?MtO'#JrO#LQQ`O,5<bO!)[QlO,5<bOOOW-E<m-E<mOOQ!0Lf1G1l1G1lO#LVQpO'#KXOOQ!0Lf,5<d,5<dO#L_QpO,5<dO#LdQMhO'#DTOOOO'#Ib'#IbO#LkO#@ItO,59mOOQ!0Lh,59m,59mO%[QlO1G2PO!8lQ`O'#IrO#LvQ`O,5<zOOQ!0Lh,5<w,5<wO!,TQMhO'#IuO#MdQMjO,5=XO!,TQMhO'#IwO#NVQMjO,5=ZO!&zQMhO,5=]OOQO1G2S1G2SO#NaQ!dO'#CrO#NtQ(CWO'#ErO$ |QpO'#GbO$!dQ!dO,5<sO$!kQ`O'#K[O9eQ`O'#K[O$!yQ`O,5<uO$#aQ!dO'#C{O!,TQMhO,5<tO$#kQ`O'#GZO$$PQ`O,5<tO$$UQ!dO'#GWO$$cQ!dO'#K]O$$mQ`O'#K]O!&zQMhO'#K]O$$rQ`O,5<xO$$wQlO'#JvO$%RQpO'#GcO#$`QpO'#GcO$%dQ`O'#GgO!3oQ`O'#GkO$%iQ!0LrO'#ItO$%tQpO,5<|OOQ!0Lp,5<|,5<|O$%{QpO'#GcO$&YQpO'#GdO$&kQpO'#GdO$&pQMjO,5=XO$'QQMjO,5=ZOOQ!0Lh,5=^,5=^O!,TQMhO,5@VO!,TQMhO,5@VO$'bQ`O'#IyO$'vQ`O,5@UO$(OQ`O,59aOOQ!0Lh,59i,59iO$(TQ`O,5@VO$)TQ$IYO,59uOOQ!0Lh'#Jp'#JpO$)vQMjO,5<kO$*iQMjO,5<mO@zQ`O,5<oOOQ!0Lh,5<p,5<pO$*sQ`O,5<vO$*xQMjO,5<{O$+YQ`O'#KPO!$wQlO1G2RO$+_Q`O1G2RO9eQ`O'#KSO9eQ`O'#EtO%[QlO'#EtO9eQ`O'#I{O$+dQ!0LrO,5@{OOQ[1G2}1G2}OOQ[1G4`1G4`OOQ!0Lf1G/|1G/|OOQ!0Lf1G/z1G/zO$-fQ!0MxO1G0UOOQ[1G2y1G2yO!&zQMhO1G2yO%[QlO1G2yO#.tQ`O1G2yO$/jQMhO'#EkOOQ!0Lb,5@T,5@TO$/wQ!0LrO,5@TOOQ[1G.u1G.uO!ByQ!0LrO1G.uO!CUQpO1G.uO!C^QMhO1G.uO$0YQ`O1G0uO$0_Q`O'#CiO$0jQ`O'#KeO$0rQ`O,5=|O$0wQ`O'#KeO$0|Q`O'#KeO$1[Q`O'#JRO$1jQ`O,5AOO$1rQ!fO1G1iOOQ!0Lf1G1k1G1kO9kQ`O1G3fO@zQ`O1G3fO$1yQ`O1G3fO$2OQ`O1G3fO!DiQ`O1G3fO9uQ!0LrO1G3fOOQ[1G3f1G3fO!EcQ`O1G3UO!&zQMhO1G3RO$2TQ`O1G3ROOQ[1G3S1G3SO!&zQMhO1G3SO$2YQ`O1G3SO$2bQpO'#HQOOQ[1G3U1G3UO!6_QpO'#I}O!EhQ!bO1G3XOOQ[1G3X1G3XOOQ[,5=r,5=rO$2jQMhO,5=tO9kQ`O,5=tO$%dQ`O,5=vO9`Q`O,5=vO!CUQpO,5=vO!C^QMhO,5=vO:dQMhO,5=vO$2xQ`O'#KcO$3TQ`O,5=wOOQ[1G.k1G.kO$3YQ!0LrO1G.kO@zQ`O1G.kO$3eQ`O1G.kO9uQ!0LrO1G.kO$5mQ!fO,5AQO$5zQ`O,5AQO9eQ`O,5AQO$6VQlO,5>PO$6^Q`O,5>POOQ[1G3i1G3iO`QlO1G3iOOQ[1G3o1G3oOOQ[1G3q1G3qO?TQ`O1G3sO$6cQlO1G3uO$:gQlO'#HtOOQ[1G3x1G3xO$:tQ`O'#HzO?YQ`O'#H|OOQ[1G4O1G4OO$:|QlO1G4OO9uQ!0LrO1G4UOOQ[1G4W1G4WOOQ!0Lb'#G_'#G_O9uQ!0LrO1G4YO9uQ!0LrO1G4[O$?TQ`O,5@bO!)[QlO,5;`O9eQ`O,5;`O?YQ`O,5:XO!)[QlO,5:XO!CUQpO,5:XO$?YQ?MtO,5:XOOQO,5;`,5;`O$?dQpO'#IeO$?zQ`O,5@aOOQ!0Lf1G/r1G/rO$@SQpO'#IkO$@^Q`O,5@pOOQ!0Lb1G0y1G0yO#$`QpO,5:XOOQO'#Ig'#IgO$@fQpO,5:qOOQ!0Ln,5:q,5:qO#(ZQ`O1G0ZOOQ!0Lf1G0Z1G0ZO%[QlO1G0ZOOQ!0Lf1G0t1G0tO?YQ`O1G0tO!CUQpO1G0tO!C^QMhO1G0tOOQ!0Lb1G5|1G5|O!ByQ!0LrO1G0^OOQO1G0m1G0mO%[QlO1G0mO$@mQ!0LrO1G0mO$@xQ!0LrO1G0mO!CUQpO1G0^ODWQpO1G0^O$AWQ!0LrO1G0mOOQO1G0^1G0^O$AlQ!0MxO1G0mPOOO-E<[-E<[POOO1G.h1G.hOOOO1G/i1G/iO$AvQ!bO,5<iO$BOQ!fO1G4jOOQO1G4p1G4pO%[QlO,5?OO$BYQ`O1G5zO$BbQ`O1G6YO$BjQ!fO1G6ZO9eQ`O,5?UO$BtQ!0MxO1G6WO%[QlO1G6WO$CUQ!0LrO1G6WO$CgQ`O1G6VO$CgQ`O1G6VO9eQ`O1G6VO$CoQ`O,5?XO9eQ`O,5?XOOQO,5?X,5?XO$DTQ`O,5?XO$+YQ`O,5?XOOQO-E<k-E<kOOQS1G0a1G0aOOQS1G0c1G0cO#.lQ`O1G0cOOQ[7+(e7+(eO!&zQMhO7+(eO%[QlO7+(eO$DcQ`O7+(eO$DnQMhO7+(eO$D|Q!0MzO,5=XO$GXQ!0MzO,5=ZO$IdQ!0MzO,5=XO$KuQ!0MzO,5=ZO$NWQ!0MzO,59uO%!]Q!0MzO,5<kO%$hQ!0MzO,5<mO%&sQ!0MzO,5<{OOQ!0Lf7+&a7+&aO%)UQ!0MxO7+&aO%)xQlO'#IfO%*VQ`O,5@cO%*_Q!fO,5@cOOQ!0Lf1G0P1G0PO%*iQ`O7+&jOOQ!0Lf7+&j7+&jO%*nQ?MtO,5:fO%[QlO7+&zO%*xQ?MtO,5:bO%+VQ?MtO,5:jO%+aQ?MtO,5:lO%+kQMhO'#IiO%+uQ`O,5@hOOQ!0Lh1G0d1G0dOOQO1G1r1G1rOOQO1G1s1G1sO%+}Q!jO,5<ZO!)[QlO,5<YOOQO-E<l-E<lOOQ!0Lf7+'Y7+'YOOOW7+'e7+'eOOOW1G1|1G1|O%,YQ`O1G1|OOQ!0Lf1G2O1G2OOOOO,59o,59oO%,_Q!dO,59oOOOO-E<`-E<`OOQ!0Lh1G/X1G/XO%,fQ!0MxO7+'kOOQ!0Lh,5?^,5?^O%-YQMhO1G2fP%-aQ`O'#IrPOQ!0Lh-E<p-E<pO%-}QMjO,5?aOOQ!0Lh-E<s-E<sO%.pQMjO,5?cOOQ!0Lh-E<u-E<uO%.zQ!dO1G2wO%/RQ!dO'#CrO%/iQMhO'#KSO$$wQlO'#JvOOQ!0Lh1G2_1G2_O%/sQ`O'#IqO%0[Q`O,5@vO%0[Q`O,5@vO%0dQ`O,5@vO%0oQ`O,5@vOOQO1G2a1G2aO%0}QMjO1G2`O$+YQ`O'#K[O!,TQMhO1G2`O%1_Q(CWO'#IsO%1lQ`O,5@wO!&zQMhO,5@wO%1tQ!dO,5@wOOQ!0Lh1G2d1G2dO%4UQ!fO'#CiO%4`Q`O,5=POOQ!0Lb,5<},5<}O%4hQpO,5<}OOQ!0Lb,5=O,5=OOCwQ`O,5<}O%4sQpO,5<}OOQ!0Lb,5=R,5=RO$+YQ`O,5=VOOQO,5?`,5?`OOQO-E<r-E<rOOQ!0Lp1G2h1G2hO#$`QpO,5<}O$$wQlO,5=PO%5RQ`O,5=OO%5^QpO,5=OO!,TQMhO'#IuO%6WQMjO1G2sO!,TQMhO'#IwO%6yQMjO1G2uO%7TQMjO1G5qO%7_QMjO1G5qOOQO,5?e,5?eOOQO-E<w-E<wOOQO1G.{1G.{O!,TQMhO1G5qO!,TQMhO1G5qO!:]QpO,59wO%[QlO,59wOOQ!0Lh,5<j,5<jO%7lQ`O1G2ZO!,TQMhO1G2bO%7qQ!0MxO7+'mOOQ!0Lf7+'m7+'mO!$wQlO7+'mO%8eQ`O,5;`OOQ!0Lb,5?g,5?gOOQ!0Lb-E<y-E<yO%8jQ!dO'#K^O#(ZQ`O7+(eO4UQ!fO7+(eO$DfQ`O7+(eO%8tQ!0MvO'#CiO%9XQ!0MvO,5=SO%9lQ`O,5=SO%9tQ`O,5=SOOQ!0Lb1G5o1G5oOOQ[7+$a7+$aO!ByQ!0LrO7+$aO!CUQpO7+$aO!$wQlO7+&aO%9yQ`O'#JQO%:bQ`O,5APOOQO1G3h1G3hO9kQ`O,5APO%:bQ`O,5APO%:jQ`O,5APOOQO,5?m,5?mOOQO-E=P-E=POOQ!0Lf7+'T7+'TO%:oQ`O7+)QO9uQ!0LrO7+)QO9kQ`O7+)QO@zQ`O7+)QO%:tQ`O7+)QOOQ[7+)Q7+)QOOQ[7+(p7+(pO%:yQ!0MvO7+(mO!&zQMhO7+(mO!E^Q`O7+(nOOQ[7+(n7+(nO!&zQMhO7+(nO%;TQ`O'#KbO%;`Q`O,5=lOOQO,5?i,5?iOOQO-E<{-E<{OOQ[7+(s7+(sO%<rQpO'#HZOOQ[1G3`1G3`O!&zQMhO1G3`O%[QlO1G3`O%<yQ`O1G3`O%=UQMhO1G3`O9uQ!0LrO1G3bO$%dQ`O1G3bO9`Q`O1G3bO!CUQpO1G3bO!C^QMhO1G3bO%=dQ`O'#JPO%=xQ`O,5@}O%>QQpO,5@}OOQ!0Lb1G3c1G3cOOQ[7+$V7+$VO@zQ`O7+$VO9uQ!0LrO7+$VO%>]Q`O7+$VO%[QlO1G6lO%[QlO1G6mO%>bQ!0LrO1G6lO%>lQlO1G3kO%>sQ`O1G3kO%>xQlO1G3kOOQ[7+)T7+)TO9uQ!0LrO7+)_O`QlO7+)aOOQ['#Kh'#KhOOQ['#JS'#JSO%?PQlO,5>`OOQ[,5>`,5>`O%[QlO'#HuO%?^Q`O'#HwOOQ[,5>f,5>fO9eQ`O,5>fOOQ[,5>h,5>hOOQ[7+)j7+)jOOQ[7+)p7+)pOOQ[7+)t7+)tOOQ[7+)v7+)vO%?cQpO1G5|O%?}Q?MtO1G0zO%@XQ`O1G0zOOQO1G/s1G/sO%@dQ?MtO1G/sO?YQ`O1G/sO!)[QlO'#DmOOQO,5?P,5?POOQO-E<c-E<cOOQO,5?V,5?VOOQO-E<i-E<iO!CUQpO1G/sOOQO-E<e-E<eOOQ!0Ln1G0]1G0]OOQ!0Lf7+%u7+%uO#(ZQ`O7+%uOOQ!0Lf7+&`7+&`O?YQ`O7+&`O!CUQpO7+&`OOQO7+%x7+%xO$AlQ!0MxO7+&XOOQO7+&X7+&XO%[QlO7+&XO%@nQ!0LrO7+&XO!ByQ!0LrO7+%xO!CUQpO7+%xO%@yQ!0LrO7+&XO%AXQ!0MxO7++rO%[QlO7++rO%AiQ`O7++qO%AiQ`O7++qOOQO1G4s1G4sO9eQ`O1G4sO%AqQ`O1G4sOOQS7+%}7+%}O#(ZQ`O<<LPO4UQ!fO<<LPO%BPQ`O<<LPOOQ[<<LP<<LPO!&zQMhO<<LPO%[QlO<<LPO%BXQ`O<<LPO%BdQ!0MzO,5?aO%DoQ!0MzO,5?cO%FzQ!0MzO1G2`O%I]Q!0MzO1G2sO%KhQ!0MzO1G2uO%MsQ!fO,5?QO%[QlO,5?QOOQO-E<d-E<dO%M}Q`O1G5}OOQ!0Lf<<JU<<JUO%NVQ?MtO1G0uO&!^Q?MtO1G1PO&!eQ?MtO1G1PO&$fQ?MtO1G1PO&$mQ?MtO1G1PO&&nQ?MtO1G1PO&(oQ?MtO1G1PO&(vQ?MtO1G1PO&(}Q?MtO1G1PO&+OQ?MtO1G1PO&+VQ?MtO1G1PO&+^Q!0MxO<<JfO&-UQ?MtO1G1PO&.RQ?MvO1G1PO&/UQ?MvO'#JlO&1[Q?MtO1G1cO&1iQ?MtO1G0UO&1sQMjO,5?TOOQO-E<g-E<gO!)[QlO'#FqOOQO'#KZ'#KZOOQO1G1u1G1uO&1}Q`O1G1tO&2SQ?MtO,5?[OOOW7+'h7+'hOOOO1G/Z1G/ZO&2^Q!dO1G4xOOQ!0Lh7+(Q7+(QP!&zQMhO,5?^O!,TQMhO7+(cO&2eQ`O,5?]O9eQ`O,5?]O$+YQ`O,5?]OOQO-E<o-E<oO&2sQ`O1G6bO&2sQ`O1G6bO&2{Q`O1G6bO&3WQMjO7+'zO&3hQ!dO,5?_O&3rQ`O,5?_O!&zQMhO,5?_OOQO-E<q-E<qO&3wQ!dO1G6cO&4RQ`O1G6cO&4ZQ`O1G2kO!&zQMhO1G2kOOQ!0Lb1G2i1G2iOOQ!0Lb1G2j1G2jO%4hQpO1G2iO!CUQpO1G2iOCwQ`O1G2iOOQ!0Lb1G2q1G2qO&4`QpO1G2iO&4nQ`O1G2kO$+YQ`O1G2jOCwQ`O1G2jO$$wQlO1G2kO&4vQ`O1G2jO&5jQMjO,5?aOOQ!0Lh-E<t-E<tO&6]QMjO,5?cOOQ!0Lh-E<v-E<vO!,TQMhO7++]O&6gQMjO7++]O&6qQMjO7++]OOQ!0Lh1G/c1G/cO&7OQ`O1G/cOOQ!0Lh7+'u7+'uO&7TQMjO7+'|O&7eQ!0MxO<<KXOOQ!0Lf<<KX<<KXO&8XQ`O1G0zO!&zQMhO'#IzO&8^Q`O,5@xO&:`Q!fO<<LPO!&zQMhO1G2nO&:gQ!0LrO1G2nOOQ[<<G{<<G{O!ByQ!0LrO<<G{O&:xQ!0MxO<<I{OOQ!0Lf<<I{<<I{OOQO,5?l,5?lO&;lQ`O,5?lO&;qQ`O,5?lOOQO-E=O-E=OO&<PQ`O1G6kO&<PQ`O1G6kO9kQ`O1G6kO@zQ`O<<LlOOQ[<<Ll<<LlO&<XQ`O<<LlO9uQ!0LrO<<LlO9kQ`O<<LlOOQ[<<LX<<LXO%:yQ!0MvO<<LXOOQ[<<LY<<LYO!E^Q`O<<LYO&<^QpO'#I|O&<iQ`O,5@|O!)[QlO,5@|OOQ[1G3W1G3WOOQO'#JO'#JOO9uQ!0LrO'#JOO&<qQpO,5=uOOQ[,5=u,5=uO&<xQpO'#EgO&=PQpO'#GeO&=UQ`O7+(zO&=ZQ`O7+(zOOQ[7+(z7+(zO!&zQMhO7+(zO%[QlO7+(zO&=cQ`O7+(zOOQ[7+(|7+(|O9uQ!0LrO7+(|O$%dQ`O7+(|O9`Q`O7+(|O!CUQpO7+(|O&=nQ`O,5?kOOQO-E<}-E<}OOQO'#H^'#H^O&=yQ`O1G6iO9uQ!0LrO<<GqOOQ[<<Gq<<GqO@zQ`O<<GqO&>RQ`O7+,WO&>WQ`O7+,XO%[QlO7+,WO%[QlO7+,XOOQ[7+)V7+)VO&>]Q`O7+)VO&>bQlO7+)VO&>iQ`O7+)VOOQ[<<Ly<<LyOOQ[<<L{<<L{OOQ[-E=Q-E=QOOQ[1G3z1G3zO&>nQ`O,5>aOOQ[,5>c,5>cO&>sQ`O1G4QO9eQ`O7+&fO!)[QlO7+&fOOQO7+%_7+%_O&>xQ?MtO1G6ZO?YQ`O7+%_OOQ!0Lf<<Ia<<IaOOQ!0Lf<<Iz<<IzO?YQ`O<<IzOOQO<<Is<<IsO$AlQ!0MxO<<IsO%[QlO<<IsOOQO<<Id<<IdO!ByQ!0LrO<<IdO&?SQ!0LrO<<IsO&?_Q!0MxO<= ^O&?oQ`O<= ]OOQO7+*_7+*_O9eQ`O7+*_OOQ[ANAkANAkO&?wQ!fOANAkO!&zQMhOANAkO#(ZQ`OANAkO4UQ!fOANAkO&@OQ`OANAkO%[QlOANAkO&@WQ!0MzO7+'zO&BiQ!0MzO,5?aO&DtQ!0MzO,5?cO&GPQ!0MzO7+'|O&IbQ!fO1G4lO&IlQ?MtO7+&aO&KpQ?MvO,5=XO&MwQ?MvO,5=ZO&NXQ?MvO,5=XO&NiQ?MvO,5=ZO&NyQ?MvO,59uO'#PQ?MvO,5<kO'%SQ?MvO,5<mO''hQ?MvO,5<{O')^Q?MtO7+'kO')kQ?MtO7+'mO')xQ`O,5<]OOQO7+'`7+'`OOQ!0Lh7+*d7+*dO')}QMjO<<K}OOQO1G4w1G4wO'*UQ`O1G4wO'*aQ`O1G4wO'*oQ`O7++|O'*oQ`O7++|O!&zQMhO1G4yO'*wQ!dO1G4yO'+RQ`O7++}O'+ZQ`O7+(VO'+fQ!dO7+(VOOQ!0Lb7+(T7+(TOOQ!0Lb7+(U7+(UO!CUQpO7+(TOCwQ`O7+(TO'+pQ`O7+(VO!&zQMhO7+(VO$+YQ`O7+(UO'+uQ`O7+(VOCwQ`O7+(UO'+}QMjO<<NwO!,TQMhO<<NwOOQ!0Lh7+$}7+$}O',XQ!dO,5?fOOQO-E<x-E<xO',cQ!0MvO7+(YO!&zQMhO7+(YOOQ[AN=gAN=gO9kQ`O1G5WOOQO1G5W1G5WO',sQ`O1G5WO',xQ`O7+,VO',xQ`O7+,VO9uQ!0LrOANBWO@zQ`OANBWOOQ[ANBWANBWO'-QQ`OANBWOOQ[ANAsANAsOOQ[ANAtANAtO'-VQ`O,5?hOOQO-E<z-E<zO'-bQ?MtO1G6hOOQO,5?j,5?jOOQO-E<|-E<|OOQ[1G3a1G3aO'-lQ`O,5=POOQ[<<Lf<<LfO!&zQMhO<<LfO&=UQ`O<<LfO'-qQ`O<<LfO%[QlO<<LfOOQ[<<Lh<<LhO9uQ!0LrO<<LhO$%dQ`O<<LhO9`Q`O<<LhO'-yQpO1G5VO'.UQ`O7+,TOOQ[AN=]AN=]O9uQ!0LrOAN=]OOQ[<= r<= rOOQ[<= s<= sO'.^Q`O<= rO'.cQ`O<= sOOQ[<<Lq<<LqO'.hQ`O<<LqO'.mQlO<<LqOOQ[1G3{1G3{O?YQ`O7+)lO'.tQ`O<<JQO'/PQ?MtO<<JQOOQO<<Hy<<HyOOQ!0LfAN?fAN?fOOQOAN?_AN?_O$AlQ!0MxOAN?_OOQOAN?OAN?OO%[QlOAN?_OOQO<<My<<MyOOQ[G27VG27VO!&zQMhOG27VO#(ZQ`OG27VO'/ZQ!fOG27VO4UQ!fOG27VO'/bQ`OG27VO'/jQ?MtO<<JfO'/wQ?MvO1G2`O'1mQ?MvO,5?aO'3pQ?MvO,5?cO'5sQ?MvO1G2sO'7vQ?MvO1G2uO'9yQ?MtO<<KXO':WQ?MtO<<I{OOQO1G1w1G1wO!,TQMhOANAiOOQO7+*c7+*cO':eQ`O7+*cO':pQ`O<= hO':xQ!dO7+*eOOQ!0Lb<<Kq<<KqO$+YQ`O<<KqOCwQ`O<<KqO';SQ`O<<KqO!&zQMhO<<KqOOQ!0Lb<<Ko<<KoO!CUQpO<<KoO';_Q!dO<<KqOOQ!0Lb<<Kp<<KpO';iQ`O<<KqO!&zQMhO<<KqO$+YQ`O<<KpO';nQMjOANDcO';xQ!0MvO<<KtOOQO7+*r7+*rO9kQ`O7+*rO'<YQ`O<= qOOQ[G27rG27rO9uQ!0LrOG27rO@zQ`OG27rO!)[QlO1G5SO'<bQ`O7+,SO'<jQ`O1G2kO&=UQ`OANBQOOQ[ANBQANBQO!&zQMhOANBQO'<oQ`OANBQOOQ[ANBSANBSO9uQ!0LrOANBSO$%dQ`OANBSOOQO'#H_'#H_OOQO7+*q7+*qOOQ[G22wG22wOOQ[ANE^ANE^OOQ[ANE_ANE_OOQ[ANB]ANB]O'<wQ`OANB]OOQ[<<MW<<MWO!)[QlOAN?lOOQOG24yG24yO$AlQ!0MxOG24yO#(ZQ`OLD,qOOQ[LD,qLD,qO!&zQMhOLD,qO'<|Q!fOLD,qO'=TQ?MvO7+'zO'>yQ?MvO,5?aO'@|Q?MvO,5?cO'CPQ?MvO7+'|O'DuQMjOG27TOOQO<<M}<<M}OOQ!0LbANA]ANA]O$+YQ`OANA]OCwQ`OANA]O'EVQ!dOANA]OOQ!0LbANAZANAZO'E^Q`OANA]O!&zQMhOANA]O'EiQ!dOANA]OOQ!0LbANA[ANA[OOQO<<N^<<N^OOQ[LD-^LD-^O9uQ!0LrOLD-^O'EsQ?MtO7+*nOOQO'#Gf'#GfOOQ[G27lG27lO&=UQ`OG27lO!&zQMhOG27lOOQ[G27nG27nO9uQ!0LrOG27nOOQ[G27wG27wO'E}Q?MtOG25WOOQOLD*eLD*eOOQ[!$(!]!$(!]O#(ZQ`O!$(!]O!&zQMhO!$(!]O'FXQ!0MzOG27TOOQ!0LbG26wG26wO$+YQ`OG26wO'HjQ`OG26wOCwQ`OG26wO'HuQ!dOG26wO!&zQMhOG26wOOQ[!$(!x!$(!xOOQ[LD-WLD-WO&=UQ`OLD-WOOQ[LD-YLD-YOOQ[!)9Ew!)9EwO#(ZQ`O!)9EwOOQ!0LbLD,cLD,cO$+YQ`OLD,cOCwQ`OLD,cO'H|Q`OLD,cO'IXQ!dOLD,cOOQ[!$(!r!$(!rOOQ[!.K;c!.K;cO'I`Q?MvOG27TOOQ!0Lb!$( }!$( }O$+YQ`O!$( }OCwQ`O!$( }O'KUQ`O!$( }OOQ!0Lb!)9Ei!)9EiO$+YQ`O!)9EiOCwQ`O!)9EiOOQ!0Lb!.K;T!.K;TO$+YQ`O!.K;TOOQ!0Lb!4/0o!4/0oO!)[QlO'#DzO1PQ`O'#EXO'KaQ!fO'#JrO'KhQ!L^O'#DvO'KoQlO'#EOO'KvQ!fO'#CiO'N^Q!fO'#CiO!)[QlO'#EQO'NnQlO,5;ZO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO'#IpO(!qQ`O,5<iO!)[QlO,5;eO(!yQMhO,5;eO($dQMhO,5;eO!)[QlO,5;wO!&zQMhO'#GmO(!yQMhO'#GmO!&zQMhO'#GoO(!yQMhO'#GoO1SQ`O'#DZO1SQ`O'#DZO!&zQMhO'#GPO(!yQMhO'#GPO!&zQMhO'#GRO(!yQMhO'#GRO!&zQMhO'#GaO(!yQMhO'#GaO!)[QlO,5:jO($kQpO'#D_O($uQpO'#JvO!)[QlO,5@oO'NnQlO1G0uO(%PQ?MtO'#CiO!)[QlO1G2PO!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO(%ZQ!dO'#CrO!&zQMhO,5<tO(!yQMhO,5<tO'NnQlO1G2RO!)[QlO7+&zO!&zQMhO1G2`O(!yQMhO1G2`O!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO!&zQMhO1G2bO(!yQMhO1G2bO'NnQlO7+'mO'NnQlO7+&aO!&zQMhOANAiO(!yQMhOANAiO(%nQ`O'#EoO(%sQ`O'#EoO(%{Q`O'#F]O(&QQ`O'#EyO(&VQ`O'#KTO(&bQ`O'#KRO(&mQ`O,5;ZO(&rQMjO,5<eO(&yQ`O'#GYO('OQ`O'#GYO('TQ`O,5<eO(']Q`O,5<gO('eQ`O,5;ZO('mQ?MtO1G1`O('tQ`O,5<tO('yQ`O,5<tO((OQ`O,5<vO((TQ`O,5<vO((YQ`O1G2RO((_Q`O1G0uO((dQMjO<<K}O((kQMjO<<K}O((rQMhO'#F|O9`Q`O'#F{OAuQ`O'#EnO!)[QlO,5;tO!3oQ`O'#GYO!3oQ`O'#GYO!3oQ`O'#G[O!3oQ`O'#G[O!,TQMhO7+(cO!,TQMhO7+(cO%.zQ!dO1G2wO%.zQ!dO1G2wO!&zQMhO,5=]O!&zQMhO,5=]",
        stateData: "()x~O'|OS'}OSTOS(ORQ~OPYOQYOSfOY!VOaqOdzOeyOl!POpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!uwO!xxO!|]O$W|O$niO%h}O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO&W!WO&^!XO&`!YO&b!ZO&d![O&g!]O&m!^O&s!_O&u!`O&w!aO&y!bO&{!cO(TSO(VTO(YUO(aVO(o[O~OWtO~P`OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa!wOs!nO!S!oO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!xO#W!pO#X!pO#[!zO#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O(O!{O~OP]XR]X[]Xa]Xj]Xr]X!Q]X!S]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X'z]X(a]X(r]X(y]X(z]X~O!g%RX~P(qO_!}O(V#PO(W!}O(X#PO~O_#QO(X#PO(Y#PO(Z#QO~Ox#SO!U#TO(b#TO(c#VO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T<ZO(VTO(YUO(aVO(o[O~O![#ZO!]#WO!Y(hP!Y(vP~P+}O!^#cO~P`OPYOQYOSfOd!jOe!iOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(VTO(YUO(aVO(o[O~Op#mO![#iO!|]O#i#lO#j#iO(T<[O!k(sP~P.iO!l#oO(T#nO~O!x#sO!|]O%h#tO~O#k#uO~O!g#vO#k#uO~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!]$_O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa(fX'z(fX'w(fX!k(fX!Y(fX!_(fX%i(fX!g(fX~P1qO#S$dO#`$eO$Q$eOP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX!_(gX%i(gX~Oa(gX'z(gX'w(gX!Y(gX!k(gXv(gX!g(gX~P4UO#`$eO~O$]$hO$_$gO$f$mO~OSfO!_$nO$i$oO$k$qO~Oh%VOj%dOk%dOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T$sO(VTO(YUO(a$uO(y$}O(z%POg(^P~Ol%[O~P7eO!l%eO~O!S%hO!_%iO(T%gO~O!g%mO~Oa%nO'z%nO~O!Q%rO~P%[O(U!lO~P%[O%n%vO~P%[Oh%VO!l%eO(T%gO(U!lO~Oe%}O!l%eO(T%gO~Oj$RO~O!_&PO(T%gO(U!lO(VTO(YUO`)WP~O!Q&SO!l&RO%j&VO&T&WO~P;SO!x#sO~O%s&YO!S)SX!_)SX(T)SX~O(T&ZO~Ol!PO!u&`O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO~Od&eOe&dO!x&bO%h&cO%{&aO~P<bOd&hOeyOl!PO!_&gO!u&`O!xxO!|]O%h}O%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO~Ob&kO#`&nO%j&iO(U!lO~P=gO!l&oO!u&sO~O!l#oO~O!_XO~Oa%nO'x&{O'z%nO~Oa%nO'x'OO'z%nO~Oa%nO'x'QO'z%nO~O'w]X!Y]Xv]X!k]X&[]X!_]X%i]X!g]X~P(qO!b'_O!c'WO!d'WO(U!lO(VTO(YUO~Os'UO!S'TO!['XO(e'SO!^(iP!^(xP~P@nOn'bO!_'`O(T%gO~Oe'gO!l%eO(T%gO~O!Q&SO!l&RO~Os!nO!S!oO!|<VO#T!pO#U!pO#W!pO#X!pO(U!lO(VTO(YUO(e!mO(o!sO~O!b'mO!c'lO!d'lO#V!pO#['nO#]'nO~PBYOa%nOh%VO!g#vO!l%eO'z%nO(r'pO~O!p'tO#`'rO~PChOs!nO!S!oO(VTO(YUO(e!mO(o!sO~O!_XOs(mX!S(mX!b(mX!c(mX!d(mX!|(mX#T(mX#U(mX#V(mX#W(mX#X(mX#[(mX#](mX(U(mX(V(mX(Y(mX(e(mX(o(mX~O!c'lO!d'lO(U!lO~PDWO(P'xO(Q'xO(R'zO~O_!}O(V'|O(W!}O(X'|O~O_#QO(X'|O(Y'|O(Z#QO~Ov(OO~P%[Ox#SO!U#TO(b#TO(c(RO~O![(TO!Y'WX!Y'^X!]'WX!]'^X~P+}O!](VO!Y(hX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!](VO!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~O!Y(hX~PHRO!Y([O~O!Y(uX!](uX!g(uX!k(uX(r(uX~O#`(uX#k#dX!^(uX~PJUO#`(]O!Y(wX!](wX~O!](^O!Y(vX~O!Y(aO~O#`$eO~PJUO!^(bO~P`OR#zO!Q#yO!S#{O!l#xO(aVOP!na[!naj!nar!na!]!na!p!na#R!na#n!na#o!na#p!na#q!na#r!na#s!na#t!na#u!na#v!na#x!na#z!na#{!na(r!na(y!na(z!na~Oa!na'z!na'w!na!Y!na!k!nav!na!_!na%i!na!g!na~PKlO!k(cO~O!g#vO#`(dO(r'pO!](tXa(tX'z(tX~O!k(tX~PNXO!S%hO!_%iO!|]O#i(iO#j(hO(T%gO~O!](jO!k(sX~O!k(lO~O!S%hO!_%iO#j(hO(T%gO~OP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~O!g#vO!k(gX~P! uOR(nO!Q(mO!l#xO#S$dO!|!{a!S!{a~O!x!{a%h!{a!_!{a#i!{a#j!{a(T!{a~P!#vO!x(rO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~O#k(xO~O![(zO!k(kP~P%[O(e(|O(o[O~O!S)OO!l#xO(e(|O(o[O~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]$_Oa$qa'z$qa'w$qa!k$qa!Y$qa!_$qa%i$qa!g$qa~Ol)dO~P!&zOh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Og(pP~P!,TO!Q)iO!g)hO!_$^X$Z$^X$]$^X$_$^X$f$^X~O!g)hO!_({X$Z({X$]({X$_({X$f({X~O!Q)iO~P!.^O!Q)iO!_({X$Z({X$]({X$_({X$f({X~O!_)kO$Z)oO$])jO$_)jO$f)pO~O![)sO~P!)[O$]$hO$_$gO$f)wO~On$zX!Q$zX#S$zX'y$zX(y$zX(z$zX~OgmXg$zXnmX!]mX#`mX~P!0SOx)yO(b)zO(c)|O~On*VO!Q*OO'y*PO(y$}O(z%PO~Og)}O~P!1WOg*WO~Oh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S*YO!_*ZO!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op*`O![*^O(T*XO!k)OP~P!1uO#k*aO~O!l*bO~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T*dO(VTO(YUO(a$uO(y$}O(z%PO~O![*gO!Y)PP~P!3tOr*sOs!nO!S*iO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO(e!mO~O!^*pO~P!5iO#S$dOn(`X!Q(`X'y(`X(y(`X(z(`X!](`X#`(`X~Og(`X$O(`X~P!6kOn*xO#`*wOg(_X!](_X~O!]*yOg(^X~Oj%dOk%dOl%dO(T&ZOg(^P~Os*|O~Og)}O(T&ZO~O!l+SO~O(T(vO~Op+WO!S%hO![#iO!_%iO!|]O#i#lO#j#iO(T%gO!k(sP~O!g#vO#k+XO~O!S%hO![+ZO!](^O!_%iO(T%gO!Y(vP~Os'[O!S+]O![+[O(VTO(YUO(e(|O~O!^(xP~P!9|O!]+^Oa)TX'z)TX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa!ja!]!ja'z!ja'w!ja!Y!ja!k!jav!ja!_!ja%i!ja!g!ja~P!:tOR#zO!Q#yO!S#{O!l#xO(aVOP!ra[!raj!rar!ra!]!ra!p!ra#R!ra#n!ra#o!ra#p!ra#q!ra#r!ra#s!ra#t!ra#u!ra#v!ra#x!ra#z!ra#{!ra(r!ra(y!ra(z!ra~Oa!ra'z!ra'w!ra!Y!ra!k!rav!ra!_!ra%i!ra!g!ra~P!=[OR#zO!Q#yO!S#{O!l#xO(aVOP!ta[!taj!tar!ta!]!ta!p!ta#R!ta#n!ta#o!ta#p!ta#q!ta#r!ta#s!ta#t!ta#u!ta#v!ta#x!ta#z!ta#{!ta(r!ta(y!ta(z!ta~Oa!ta'z!ta'w!ta!Y!ta!k!tav!ta!_!ta%i!ta!g!ta~P!?rOh%VOn+gO!_'`O%i+fO~O!g+iOa(]X!_(]X'z(]X!](]X~Oa%nO!_XO'z%nO~Oh%VO!l%eO~Oh%VO!l%eO(T%gO~O!g#vO#k(xO~Ob+tO%j+uO(T+qO(VTO(YUO!^)XP~O!]+vO`)WX~O[+zO~O`+{O~O!_&PO(T%gO(U!lO`)WP~O%j,OO~P;SOh%VO#`,SO~Oh%VOn,VO!_$|O~O!_,XO~O!Q,ZO!_XO~O%n%vO~O!x,`O~Oe,eO~Ob,fO(T#nO(VTO(YUO!^)VP~Oe%}O~O%j!QO(T&ZO~P=gO[,kO`,jO~OPYOQYOSfOdzOeyOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!iuO!lZO!oYO!pYO!qYO!svO!xxO!|]O$niO%h}O(VTO(YUO(aVO(o[O~O!_!eO!u!gO$W!kO(T!dO~P!FyO`,jOa%nO'z%nO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa,pOl!OO!uwO%l!OO%m!OO%n!OO~P!IcO!l&oO~O&^,vO~O!_,xO~O&o,zO&q,{OP&laQ&laS&laY&laa&lad&lae&lal&lap&lar&las&lat&laz&la|&la!O&la!S&la!W&la!X&la!_&la!i&la!l&la!o&la!p&la!q&la!s&la!u&la!x&la!|&la$W&la$n&la%h&la%j&la%l&la%m&la%n&la%q&la%s&la%v&la%w&la%y&la&W&la&^&la&`&la&b&la&d&la&g&la&m&la&s&la&u&la&w&la&y&la&{&la'w&la(T&la(V&la(Y&la(a&la(o&la!^&la&e&lab&la&j&la~O(T-QO~Oh!eX!]!RX!^!RX!g!RX!g!eX!l!eX#`!RX~O!]!eX!^!eX~P#!iO!g-VO#`-UOh(jX!]#hX!^#hX!g(jX!l(jX~O!](jX!^(jX~P##[Oh%VO!g-XO!l%eO!]!aX!^!aX~Os!nO!S!oO(VTO(YUO(e!mO~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(VTO(YUO(aVO(o[O~O(T=QO~P#$qO!]-]O!^(iX~O!^-_O~O!g-VO#`-UO!]#hX!^#hX~O!]-`O!^(xX~O!^-bO~O!c-cO!d-cO(U!lO~P#$`O!^-fO~P'_On-iO!_'`O~O!Y-nO~Os!{a!b!{a!c!{a!d!{a#T!{a#U!{a#V!{a#W!{a#X!{a#[!{a#]!{a(U!{a(V!{a(Y!{a(e!{a(o!{a~P!#vO!p-sO#`-qO~PChO!c-uO!d-uO(U!lO~PDWOa%nO#`-qO'z%nO~Oa%nO!g#vO#`-qO'z%nO~Oa%nO!g#vO!p-sO#`-qO'z%nO(r'pO~O(P'xO(Q'xO(R-zO~Ov-{O~O!Y'Wa!]'Wa~P!:tO![.PO!Y'WX!]'WX~P%[O!](VO!Y(ha~O!Y(ha~PHRO!](^O!Y(va~O!S%hO![.TO!_%iO(T%gO!Y'^X!]'^X~O#`.VO!](ta!k(taa(ta'z(ta~O!g#vO~P#,wO!](jO!k(sa~O!S%hO!_%iO#j.ZO(T%gO~Op.`O!S%hO![.]O!_%iO!|]O#i._O#j.]O(T%gO!]'aX!k'aX~OR.dO!l#xO~Oh%VOn.gO!_'`O%i.fO~Oa#ci!]#ci'z#ci'w#ci!Y#ci!k#civ#ci!_#ci%i#ci!g#ci~P!:tOn>]O!Q*OO'y*PO(y$}O(z%PO~O#k#_aa#_a#`#_a'z#_a!]#_a!k#_a!_#_a!Y#_a~P#/sO#k(`XP(`XR(`X[(`Xa(`Xj(`Xr(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X'z(`X(a(`X(r(`X!k(`X!Y(`X'w(`Xv(`X!_(`X%i(`X!g(`X~P!6kO!].tO!k(kX~P!:tO!k.wO~O!Y.yO~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mia#mij#mir#mi!]#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#n#mi~P#3cO#n$OO~P#3cOP$[OR#zOr$aO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO[#mia#mij#mi!]#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#r#mi~P#6QO#r$QO~P#6QOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO(aVOa#mi!]#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#v#mi~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO(aVO(z#}Oa#mi!]#mi#z#mi#{#mi'z#mi(r#mi(y#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#x$UO~P#;VO#x#mi~P#;VO#v$SO~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO(aVO(y#|O(z#}Oa#mi!]#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#z#mi~P#={O#z$WO~P#={OP]XR]X[]Xj]Xr]X!Q]X!S]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X!]]X!^]X~O$O]X~P#@jOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO#z<gO#{<hO(aVO(r$YO(y#|O(z#}O~O$O.{O~P#BwO#S$dO#`<nO$Q<nO$O(gX!^(gX~P! uOa'da!]'da'z'da'w'da!k'da!Y'dav'da!_'da%i'da!g'da~P!:tO[#mia#mij#mir#mi!]#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO(y#mi(z#mi~P#EyOn>]O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P#EyO!]/POg(pX~P!1WOg/RO~Oa$Pi!]$Pi'z$Pi'w$Pi!Y$Pi!k$Piv$Pi!_$Pi%i$Pi!g$Pi~P!:tO$]/SO$_/SO~O$]/TO$_/TO~O!g)hO#`/UO!_$cX$Z$cX$]$cX$_$cX$f$cX~O![/VO~O!_)kO$Z/XO$])jO$_)jO$f/YO~O!]<iO!^(fX~P#BwO!^/ZO~O!g)hO$f({X~O$f/]O~Ov/^O~P!&zOx)yO(b)zO(c/aO~O!S/dO~O(y$}On%aa!Q%aa'y%aa(z%aa!]%aa#`%aa~Og%aa$O%aa~P#L{O(z%POn%ca!Q%ca'y%ca(y%ca!]%ca#`%ca~Og%ca$O%ca~P#MnO!]fX!gfX!kfX!k$zX(rfX~P!0SOp%WO![/mO!](^O(T/lO!Y(vP!Y)PP~P!1uOr*sO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO~Os<}O!S/nO![+[O!^*pO(e<|O!^(xP~P$ [O!k/oO~P#/sO!]/pO!g#vO(r'pO!k)OX~O!k/uO~OnoX!QoX'yoX(yoX(zoX~O!g#vO!koX~P$#OOp/wO!S%hO![*^O!_%iO(T%gO!k)OP~O#k/xO~O!Y$zX!]$zX!g%RX~P!0SO!]/yO!Y)PX~P#/sO!g/{O~O!Y/}O~OpkO(T0OO~P.iOh%VOr0TO!g#vO!l%eO(r'pO~O!g+iO~Oa%nO!]0XO'z%nO~O!^0ZO~P!5iO!c0[O!d0[O(U!lO~P#$`Os!nO!S0]O(VTO(YUO(e!mO~O#[0_O~Og%aa!]%aa#`%aa$O%aa~P!1WOg%ca!]%ca#`%ca$O%ca~P!1WOj%dOk%dOl%dO(T&ZOg'mX!]'mX~O!]*yOg(^a~Og0hO~On0jO#`0iOg(_a!](_a~OR0kO!Q0kO!S0lO#S$dOn}a'y}a(y}a(z}a!]}a#`}a~Og}a$O}a~P$(cO!Q*OO'y*POn$sa(y$sa(z$sa!]$sa#`$sa~Og$sa$O$sa~P$)_O!Q*OO'y*POn$ua(y$ua(z$ua!]$ua#`$ua~Og$ua$O$ua~P$*QO#k0oO~Og%Ta!]%Ta#`%Ta$O%Ta~P!1WO!g#vO~O#k0rO~O!]+^Oa)Ta'z)Ta~OR#zO!Q#yO!S#{O!l#xO(aVOP!ri[!rij!rir!ri!]!ri!p!ri#R!ri#n!ri#o!ri#p!ri#q!ri#r!ri#s!ri#t!ri#u!ri#v!ri#x!ri#z!ri#{!ri(r!ri(y!ri(z!ri~Oa!ri'z!ri'w!ri!Y!ri!k!riv!ri!_!ri%i!ri!g!ri~P$+oOh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op0{O%]0|O(T0zO~P$.VO!g+iOa(]a!_(]a'z(]a!](]a~O#k1SO~O[]X!]fX!^fX~O!]1TO!^)XX~O!^1VO~O[1WO~Ob1YO(T+qO(VTO(YUO~O!_&PO(T%gO`'uX!]'uX~O!]+vO`)Wa~O!k1]O~P!:tO[1`O~O`1aO~O#`1fO~On1iO!_$|O~O(e(|O!^)UP~Oh%VOn1rO!_1oO%i1qO~O[1|O!]1zO!^)VX~O!^1}O~O`2POa%nO'z%nO~O(T#nO(VTO(YUO~O#S$dO#`$eO$Q$eOP(gXR(gX[(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~Oj2SO&[2TOa(gX~P$3pOj2SO#`$eO&[2TO~Oa2VO~P%[Oa2XO~O&e2[OP&ciQ&ciS&ciY&cia&cid&cie&cil&cip&cir&cis&cit&ciz&ci|&ci!O&ci!S&ci!W&ci!X&ci!_&ci!i&ci!l&ci!o&ci!p&ci!q&ci!s&ci!u&ci!x&ci!|&ci$W&ci$n&ci%h&ci%j&ci%l&ci%m&ci%n&ci%q&ci%s&ci%v&ci%w&ci%y&ci&W&ci&^&ci&`&ci&b&ci&d&ci&g&ci&m&ci&s&ci&u&ci&w&ci&y&ci&{&ci'w&ci(T&ci(V&ci(Y&ci(a&ci(o&ci!^&cib&ci&j&ci~Ob2bO!^2`O&j2aO~P`O!_XO!l2dO~O&q,{OP&liQ&liS&liY&lia&lid&lie&lil&lip&lir&lis&lit&liz&li|&li!O&li!S&li!W&li!X&li!_&li!i&li!l&li!o&li!p&li!q&li!s&li!u&li!x&li!|&li$W&li$n&li%h&li%j&li%l&li%m&li%n&li%q&li%s&li%v&li%w&li%y&li&W&li&^&li&`&li&b&li&d&li&g&li&m&li&s&li&u&li&w&li&y&li&{&li'w&li(T&li(V&li(Y&li(a&li(o&li!^&li&e&lib&li&j&li~O!Y2jO~O!]!aa!^!aa~P#BwOs!nO!S!oO![2pO(e!mO!]'XX!^'XX~P@nO!]-]O!^(ia~O!]'_X!^'_X~P!9|O!]-`O!^(xa~O!^2wO~P'_Oa%nO#`3QO'z%nO~Oa%nO!g#vO#`3QO'z%nO~Oa%nO!g#vO!p3UO#`3QO'z%nO(r'pO~Oa%nO'z%nO~P!:tO!]$_Ov$qa~O!Y'Wi!]'Wi~P!:tO!](VO!Y(hi~O!](^O!Y(vi~O!Y(wi!](wi~P!:tO!](ti!k(tia(ti'z(ti~P!:tO#`3WO!](ti!k(tia(ti'z(ti~O!](jO!k(si~O!S%hO!_%iO!|]O#i3]O#j3[O(T%gO~O!S%hO!_%iO#j3[O(T%gO~On3dO!_'`O%i3cO~Oh%VOn3dO!_'`O%i3cO~O#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aav%aa!_%aa%i%aa!g%aa~P#L{O#k%caP%caR%ca[%caa%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%cav%ca!_%ca%i%ca!g%ca~P#MnO#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!]%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aa#`%aav%aa!_%aa%i%aa!g%aa~P#/sO#k%caP%caR%ca[%caa%caj%car%ca!S%ca!]%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%ca#`%cav%ca!_%ca%i%ca!g%ca~P#/sO#k}aP}a[}aa}aj}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a'z}a(a}a(r}a!k}a!Y}a'w}av}a!_}a%i}a!g}a~P$(cO#k$saP$saR$sa[$saa$saj$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa'z$sa(a$sa(r$sa!k$sa!Y$sa'w$sav$sa!_$sa%i$sa!g$sa~P$)_O#k$uaP$uaR$ua[$uaa$uaj$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua'z$ua(a$ua(r$ua!k$ua!Y$ua'w$uav$ua!_$ua%i$ua!g$ua~P$*QO#k%TaP%TaR%Ta[%Taa%Taj%Tar%Ta!S%Ta!]%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta'z%Ta(a%Ta(r%Ta!k%Ta!Y%Ta'w%Ta#`%Tav%Ta!_%Ta%i%Ta!g%Ta~P#/sOa#cq!]#cq'z#cq'w#cq!Y#cq!k#cqv#cq!_#cq%i#cq!g#cq~P!:tO![3lO!]'YX!k'YX~P%[O!].tO!k(ka~O!].tO!k(ka~P!:tO!Y3oO~O$O!na!^!na~PKlO$O!ja!]!ja!^!ja~P#BwO$O!ra!^!ra~P!=[O$O!ta!^!ta~P!?rOg']X!]']X~P!,TO!]/POg(pa~OSfO!_4TO$d4UO~O!^4YO~Ov4ZO~P#/sOa$mq!]$mq'z$mq'w$mq!Y$mq!k$mqv$mq!_$mq%i$mq!g$mq~P!:tO!Y4]O~P!&zO!S4^O~O!Q*OO'y*PO(z%POn'ia(y'ia!]'ia#`'ia~Og'ia$O'ia~P%-fO!Q*OO'y*POn'ka(y'ka(z'ka!]'ka#`'ka~Og'ka$O'ka~P%.XO(r$YO~P#/sO!YfX!Y$zX!]fX!]$zX!g%RX#`fX~P!0SOp%WO(T=WO~P!1uOp4bO!S%hO![4aO!_%iO(T%gO!]'eX!k'eX~O!]/pO!k)Oa~O!]/pO!g#vO!k)Oa~O!]/pO!g#vO(r'pO!k)Oa~Og$|i!]$|i#`$|i$O$|i~P!1WO![4jO!Y'gX!]'gX~P!3tO!]/yO!Y)Pa~O!]/yO!Y)Pa~P#/sOP]XR]X[]Xj]Xr]X!Q]X!S]X!Y]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~Oj%YX!g%YX~P%2OOj4oO!g#vO~Oh%VO!g#vO!l%eO~Oh%VOr4tO!l%eO(r'pO~Or4yO!g#vO(r'pO~Os!nO!S4zO(VTO(YUO(e!mO~O(y$}On%ai!Q%ai'y%ai(z%ai!]%ai#`%ai~Og%ai$O%ai~P%5oO(z%POn%ci!Q%ci'y%ci(y%ci!]%ci#`%ci~Og%ci$O%ci~P%6bOg(_i!](_i~P!1WO#`5QOg(_i!](_i~P!1WO!k5VO~Oa$oq!]$oq'z$oq'w$oq!Y$oq!k$oqv$oq!_$oq%i$oq!g$oq~P!:tO!Y5ZO~O!]5[O!_)QX~P#/sOa$zX!_$zX%^]X'z$zX!]$zX~P!0SO%^5_OaoX!_oX'zoX!]oX~P$#OOp5`O(T#nO~O%^5_O~Ob5fO%j5gO(T+qO(VTO(YUO!]'tX!^'tX~O!]1TO!^)Xa~O[5kO~O`5lO~O[5pO~Oa%nO'z%nO~P#/sO!]5uO#`5wO!^)UX~O!^5xO~Or6OOs!nO!S*iO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!pO#W!pO#X!pO#[5}O#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O!^5|O~P%;eOn6TO!_1oO%i6SO~Oh%VOn6TO!_1oO%i6SO~Ob6[O(T#nO(VTO(YUO!]'sX!^'sX~O!]1zO!^)Va~O(VTO(YUO(e6^O~O`6bO~Oj6eO&[6fO~PNXO!k6gO~P%[Oa6iO~Oa6iO~P%[Ob2bO!^6nO&j2aO~P`O!g6pO~O!g6rOh(ji!](ji!^(ji!g(ji!l(jir(ji(r(ji~O!]#hi!^#hi~P#BwO#`6sO!]#hi!^#hi~O!]!ai!^!ai~P#BwOa%nO#`6|O'z%nO~Oa%nO!g#vO#`6|O'z%nO~O!](tq!k(tqa(tq'z(tq~P!:tO!](jO!k(sq~O!S%hO!_%iO#j7TO(T%gO~O!_'`O%i7WO~On7[O!_'`O%i7WO~O#k'iaP'iaR'ia['iaa'iaj'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia'z'ia(a'ia(r'ia!k'ia!Y'ia'w'iav'ia!_'ia%i'ia!g'ia~P%-fO#k'kaP'kaR'ka['kaa'kaj'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka'z'ka(a'ka(r'ka!k'ka!Y'ka'w'kav'ka!_'ka%i'ka!g'ka~P%.XO#k$|iP$|iR$|i[$|ia$|ij$|ir$|i!S$|i!]$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i'z$|i(a$|i(r$|i!k$|i!Y$|i'w$|i#`$|iv$|i!_$|i%i$|i!g$|i~P#/sO#k%aiP%aiR%ai[%aia%aij%air%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai'z%ai(a%ai(r%ai!k%ai!Y%ai'w%aiv%ai!_%ai%i%ai!g%ai~P%5oO#k%ciP%ciR%ci[%cia%cij%cir%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci'z%ci(a%ci(r%ci!k%ci!Y%ci'w%civ%ci!_%ci%i%ci!g%ci~P%6bO!]'Ya!k'Ya~P!:tO!].tO!k(ki~O$O#ci!]#ci!^#ci~P#BwOP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mij#mir#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#n#mi~P%NdO#n<_O~P%NdOP$[OR#zOr<kO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO[#mij#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#r#mi~P&!lO#r<aO~P&!lOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO(aVO#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#v#mi~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO(aVO(z#}O#z#mi#{#mi$O#mi(r#mi(y#mi!]#mi!^#mi~O#x<eO~P&&uO#x#mi~P&&uO#v<cO~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO(aVO(y#|O(z#}O#{#mi$O#mi(r#mi!]#mi!^#mi~O#z#mi~P&)UO#z<gO~P&)UOa#|y!]#|y'z#|y'w#|y!Y#|y!k#|yv#|y!_#|y%i#|y!g#|y~P!:tO[#mij#mir#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi!]#mi!^#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO(y#mi(z#mi~P&,QOn>^O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P&,QO#S$dOP(`XR(`X[(`Xj(`Xn(`Xr(`X!Q(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X$O(`X'y(`X(a(`X(r(`X(y(`X(z(`X!](`X!^(`X~O$O$Pi!]$Pi!^$Pi~P#BwO$O!ri!^!ri~P$+oOg']a!]']a~P!1WO!^7nO~O!]'da!^'da~P#BwO!Y7oO~P#/sO!g#vO(r'pO!]'ea!k'ea~O!]/pO!k)Oi~O!]/pO!g#vO!k)Oi~Og$|q!]$|q#`$|q$O$|q~P!1WO!Y'ga!]'ga~P#/sO!g7vO~O!]/yO!Y)Pi~P#/sO!]/yO!Y)Pi~O!Y7yO~Oh%VOr8OO!l%eO(r'pO~Oj8QO!g#vO~Or8TO!g#vO(r'pO~O!Q*OO'y*PO(z%POn'ja(y'ja!]'ja#`'ja~Og'ja$O'ja~P&5RO!Q*OO'y*POn'la(y'la(z'la!]'la#`'la~Og'la$O'la~P&5tOg(_q!](_q~P!1WO#`8VOg(_q!](_q~P!1WO!Y8WO~Og%Oq!]%Oq#`%Oq$O%Oq~P!1WOa$oy!]$oy'z$oy'w$oy!Y$oy!k$oyv$oy!_$oy%i$oy!g$oy~P!:tO!g6rO~O!]5[O!_)Qa~O!_'`OP$TaR$Ta[$Taj$Tar$Ta!Q$Ta!S$Ta!]$Ta!l$Ta!p$Ta#R$Ta#n$Ta#o$Ta#p$Ta#q$Ta#r$Ta#s$Ta#t$Ta#u$Ta#v$Ta#x$Ta#z$Ta#{$Ta(a$Ta(r$Ta(y$Ta(z$Ta~O%i7WO~P&8fO%^8[Oa%[i!_%[i'z%[i!]%[i~Oa#cy!]#cy'z#cy'w#cy!Y#cy!k#cyv#cy!_#cy%i#cy!g#cy~P!:tO[8^O~Ob8`O(T+qO(VTO(YUO~O!]1TO!^)Xi~O`8dO~O(e(|O!]'pX!^'pX~O!]5uO!^)Ua~O!^8nO~P%;eO(o!sO~P$&YO#[8oO~O!_1oO~O!_1oO%i8qO~On8tO!_1oO%i8qO~O[8yO!]'sa!^'sa~O!]1zO!^)Vi~O!k8}O~O!k9OO~O!k9RO~O!k9RO~P%[Oa9TO~O!g9UO~O!k9VO~O!](wi!^(wi~P#BwOa%nO#`9_O'z%nO~O!](ty!k(tya(ty'z(ty~P!:tO!](jO!k(sy~O%i9bO~P&8fO!_'`O%i9bO~O#k$|qP$|qR$|q[$|qa$|qj$|qr$|q!S$|q!]$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q'z$|q(a$|q(r$|q!k$|q!Y$|q'w$|q#`$|qv$|q!_$|q%i$|q!g$|q~P#/sO#k'jaP'jaR'ja['jaa'jaj'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja'z'ja(a'ja(r'ja!k'ja!Y'ja'w'jav'ja!_'ja%i'ja!g'ja~P&5RO#k'laP'laR'la['laa'laj'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la'z'la(a'la(r'la!k'la!Y'la'w'lav'la!_'la%i'la!g'la~P&5tO#k%OqP%OqR%Oq[%Oqa%Oqj%Oqr%Oq!S%Oq!]%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq'z%Oq(a%Oq(r%Oq!k%Oq!Y%Oq'w%Oq#`%Oqv%Oq!_%Oq%i%Oq!g%Oq~P#/sO!]'Yi!k'Yi~P!:tO$O#cq!]#cq!^#cq~P#BwO(y$}OP%aaR%aa[%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa$O%aa(a%aa(r%aa!]%aa!^%aa~On%aa!Q%aa'y%aa(z%aa~P&IyO(z%POP%caR%ca[%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca$O%ca(a%ca(r%ca!]%ca!^%ca~On%ca!Q%ca'y%ca(y%ca~P&LQOn>^O!Q*OO'y*PO(z%PO~P&IyOn>^O!Q*OO'y*PO(y$}O~P&LQOR0kO!Q0kO!S0lO#S$dOP}a[}aj}an}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a$O}a'y}a(a}a(r}a(y}a(z}a!]}a!^}a~O!Q*OO'y*POP$saR$sa[$saj$san$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa$O$sa(a$sa(r$sa(y$sa(z$sa!]$sa!^$sa~O!Q*OO'y*POP$uaR$ua[$uaj$uan$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua$O$ua(a$ua(r$ua(y$ua(z$ua!]$ua!^$ua~On>^O!Q*OO'y*PO(y$}O(z%PO~OP%TaR%Ta[%Taj%Tar%Ta!S%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta$O%Ta(a%Ta(r%Ta!]%Ta!^%Ta~P''VO$O$mq!]$mq!^$mq~P#BwO$O$oq!]$oq!^$oq~P#BwO!^9oO~O$O9pO~P!1WO!g#vO!]'ei!k'ei~O!g#vO(r'pO!]'ei!k'ei~O!]/pO!k)Oq~O!Y'gi!]'gi~P#/sO!]/yO!Y)Pq~Or9wO!g#vO(r'pO~O[9yO!Y9xO~P#/sO!Y9xO~Oj:PO!g#vO~Og(_y!](_y~P!1WO!]'na!_'na~P#/sOa%[q!_%[q'z%[q!]%[q~P#/sO[:UO~O!]1TO!^)Xq~O`:YO~O#`:ZO!]'pa!^'pa~O!]5uO!^)Ui~P#BwO!S:]O~O!_1oO%i:`O~O(VTO(YUO(e:eO~O!]1zO!^)Vq~O!k:hO~O!k:iO~O!k:jO~O!k:jO~P%[O#`:mO!]#hy!^#hy~O!]#hy!^#hy~P#BwO%i:rO~P&8fO!_'`O%i:rO~O$O#|y!]#|y!^#|y~P#BwOP$|iR$|i[$|ij$|ir$|i!S$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i$O$|i(a$|i(r$|i!]$|i!^$|i~P''VO!Q*OO'y*PO(z%POP'iaR'ia['iaj'ian'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia$O'ia(a'ia(r'ia(y'ia!]'ia!^'ia~O!Q*OO'y*POP'kaR'ka['kaj'kan'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka$O'ka(a'ka(r'ka(y'ka(z'ka!]'ka!^'ka~O(y$}OP%aiR%ai[%aij%ain%air%ai!Q%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai$O%ai'y%ai(a%ai(r%ai(z%ai!]%ai!^%ai~O(z%POP%ciR%ci[%cij%cin%cir%ci!Q%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci$O%ci'y%ci(a%ci(r%ci(y%ci!]%ci!^%ci~O$O$oy!]$oy!^$oy~P#BwO$O#cy!]#cy!^#cy~P#BwO!g#vO!]'eq!k'eq~O!]/pO!k)Oy~O!Y'gq!]'gq~P#/sOr:|O!g#vO(r'pO~O[;QO!Y;PO~P#/sO!Y;PO~Og(_!R!](_!R~P!1WOa%[y!_%[y'z%[y!]%[y~P#/sO!]1TO!^)Xy~O!]5uO!^)Uq~O(T;XO~O!_1oO%i;[O~O!k;_O~O%i;dO~P&8fOP$|qR$|q[$|qj$|qr$|q!S$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q$O$|q(a$|q(r$|q!]$|q!^$|q~P''VO!Q*OO'y*PO(z%POP'jaR'ja['jaj'jan'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja$O'ja(a'ja(r'ja(y'ja!]'ja!^'ja~O!Q*OO'y*POP'laR'la['laj'lan'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la$O'la(a'la(r'la(y'la(z'la!]'la!^'la~OP%OqR%Oq[%Oqj%Oqr%Oq!S%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq$O%Oq(a%Oq(r%Oq!]%Oq!^%Oq~P''VOg%e!Z!]%e!Z#`%e!Z$O%e!Z~P!1WO!Y;hO~P#/sOr;iO!g#vO(r'pO~O[;kO!Y;hO~P#/sO!]'pq!^'pq~P#BwO!]#h!Z!^#h!Z~P#BwO#k%e!ZP%e!ZR%e!Z[%e!Za%e!Zj%e!Zr%e!Z!S%e!Z!]%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z'z%e!Z(a%e!Z(r%e!Z!k%e!Z!Y%e!Z'w%e!Z#`%e!Zv%e!Z!_%e!Z%i%e!Z!g%e!Z~P#/sOr;tO!g#vO(r'pO~O!Y;uO~P#/sOr;|O!g#vO(r'pO~O!Y;}O~P#/sOP%e!ZR%e!Z[%e!Zj%e!Zr%e!Z!S%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z$O%e!Z(a%e!Z(r%e!Z!]%e!Z!^%e!Z~P''VOr<QO!g#vO(r'pO~Ov(fX~P1qO!Q%rO~P!)[O(U!lO~P!)[O!YfX!]fX#`fX~P%2OOP]XR]X[]Xj]Xr]X!Q]X!S]X!]]X!]fX!l]X!p]X#R]X#S]X#`]X#`fX#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~O!gfX!k]X!kfX(rfX~P'LTOP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_XO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]<iO!^$qa~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<tO!S${O!_$|O!i>WO!l$xO#j<zO$W%`O$t<vO$v<xO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Ol)dO~P(!yOr!eX(r!eX~P#!iOr(jX(r(jX~P##[O!^]X!^fX~P'LTO!YfX!Y$zX!]fX!]$zX#`fX~P!0SO#k<^O~O!g#vO#k<^O~O#`<nO~Oj<bO~O#`=OO!](wX!^(wX~O#`<nO!](uX!^(uX~O#k=PO~Og=RO~P!1WO#k=XO~O#k=YO~Og=RO(T&ZO~O!g#vO#k=ZO~O!g#vO#k=PO~O$O=[O~P#BwO#k=]O~O#k=^O~O#k=cO~O#k=dO~O#k=eO~O#k=fO~O$O=gO~P!1WO$O=hO~P!1WOl=sO~P7eOk#S#T#U#W#X#[#i#j#u$n$t$v$y%]%^%h%i%j%q%s%v%w%y%{~(OT#o!X'|(U#ps#n#qr!Q'}$]'}(T$_(e~",
        goto: "$9Y)]PPPPPP)^PP)aP)rP+W/]PPPP6mPP7TPP=QPPP@tPA^PA^PPPA^PCfPA^PA^PA^PCjPCoPD^PIWPPPI[PPPPI[L_PPPLeMVPI[PI[PP! eI[PPPI[PI[P!#lI[P!'S!(X!(bP!)U!)Y!)U!,gPPPPPPP!-W!(XPP!-h!/YP!2iI[I[!2n!5z!:h!:h!>gPPP!>oI[PPPPPPPPP!BOP!C]PPI[!DnPI[PI[I[I[I[I[PI[!FQP!I[P!LbP!Lf!Lp!Lt!LtP!IXP!Lx!LxP#!OP#!SI[PI[#!Y#%_CjA^PA^PA^A^P#&lA^A^#)OA^#+vA^#.SA^A^#.r#1W#1W#1]#1f#1W#1qPP#1WPA^#2ZA^#6YA^A^6mPPP#:_PPP#:x#:xP#:xP#;`#:xPP#;fP#;]P#;]#;y#;]#<e#<k#<n)aP#<q)aP#<z#<z#<zP)aP)aP)aP)aPP)aP#=Q#=TP#=T)aP#=XP#=[P)aP)aP)aP)aP)aP)a)aPP#=b#=h#=s#=y#>P#>V#>]#>k#>q#>{#?R#?]#?c#?s#?y#@k#@}#AT#AZ#Ai#BO#Cs#DR#DY#Et#FS#Gt#HS#HY#H`#Hf#Hp#Hv#H|#IW#Ij#IpPPPPPPPPPPP#IvPPPPPPP#Jk#Mx$ b$ i$ qPPP$']P$'f$*_$0x$0{$1O$1}$2Q$2X$2aP$2g$2jP$3W$3[$4S$5b$5g$5}PP$6S$6Y$6^$6a$6e$6i$7e$7|$8e$8i$8l$8o$8y$8|$9Q$9UR!|RoqOXst!Z#d%m&r&t&u&w,s,x2[2_Y!vQ'`-e1o5{Q%tvQ%|yQ&T|Q&j!VS'W!e-]Q'f!iS'l!r!yU*k$|*Z*oQ+o%}S+|&V&WQ,d&dQ-c'_Q-m'gQ-u'mQ0[*qQ1b,OQ1y,eR<{<Y%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_S#q]<V!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU+P%]<s<tQ+t&PQ,f&gQ,m&oQ0x+gQ0}+iQ1Y+uQ2R,kQ3`.gQ5`0|Q5f1TQ6[1zQ7Y3dQ8`5gR9e7['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S!S!nQ!r!v!y!z$|'W'_'`'l'm'n*k*o*q*r-]-c-e-u0[0_1o5{5}%[$ti#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q&X|Q'U!eS'[%i-`Q+t&PQ,P&WQ,f&gQ0n+SQ1Y+uQ1_+{Q2Q,jQ2R,kQ5f1TQ5o1aQ6[1zQ6_1|Q6`2PQ8`5gQ8c5lQ8|6bQ:X8dQ:f8yQ;V:YR<}*ZrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R,h&k&z^OPXYstuvwz!Z!`!g!j!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'b'r(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>R>S[#]WZ#W#Z'X(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ%wxQ%{yW&Q|&V&W,OQ&_!TQ'c!hQ'e!iQ(q#sS+n%|%}Q+r&PQ,_&bQ,c&dS-l'f'gQ.i(rQ1R+oQ1X+uQ1Z+vQ1^+zQ1t,`S1x,d,eQ2|-mQ5e1TQ5i1WQ5n1`Q6Z1yQ8_5gQ8b5kQ8f5pQ:T8^R;T:U!U$zi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y!^%yy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{Q+h%wQ,T&[Q,W&]Q,b&dQ.h(qQ1s,_U1w,c,d,eQ3e.iQ6U1tS6Y1x1yQ8x6Z#f>T#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o>U<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hW%Ti%V*y>PS&[!Q&iQ&]!RQ&^!SU*}%[%d=sR,R&Y%]%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^T)z$u){V+P%]<s<tW'[!e%i*Z-`S(}#y#zQ+c%rQ+y&SS.b(m(nQ1j,XQ5T0kR8i5u'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S$i$^c#Y#e%q%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.|.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vT#TV#U'RkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ'Y!eR2q-]!W!nQ!e!r!v!y!z$|'W'_'`'l'm'n*Z*k*o*q*r-]-c-e-u0[0_1o5{5}R1l,ZnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&y!^Q'v!xS(s#u<^Q+l%zQ,]&_Q,^&aQ-j'dQ-w'oS.r(x=PS0q+X=ZQ1P+mQ1n,[Q2c,zQ2e,{Q2m-WQ2z-kQ2}-oS5Y0r=eQ5a1QS5d1S=fQ6t2oQ6x2{Q6}3SQ8]5bQ9Y6vQ9Z6yQ9^7OR:l9V$d$]c#Y#e%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vS(o#p'iQ)P#zS+b%q.|S.c(n(pR3^.d'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS#q]<VQ&t!XQ&u!YQ&w![Q&x!]R2Z,vQ'a!hQ+e%wQ-h'cS.e(q+hQ2x-gW3b.h.i0w0yQ6w2yW7U3_3a3e5^U9a7V7X7ZU:q9c9d9fS;b:p:sQ;p;cR;x;qU!wQ'`-eT5y1o5{!Q_OXZ`st!V!Z#d#h%e%m&i&k&r&t&u&w(j,s,x.[2[2_]!pQ!r'`-e1o5{T#q]<V%^{OPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S(}#y#zS.b(m(n!s=l$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU$fd)_,mS(p#p'iU*v%R(w4OU0m+O.n7gQ5^0xQ7V3`Q9d7YR:s9em!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}Q't!uS(f#g2US-s'k'wQ/s*]Q0R*jQ3U-vQ4f/tQ4r0TQ4s0UQ4x0^Q7r4`S7}4t4vS8R4y4{Q9r7sQ9v7yQ9{8OQ:Q8TS:{9w9xS;g:|;PS;s;h;iS;{;t;uS<P;|;}R<S<QQ#wbQ's!uS(e#g2US(g#m+WQ+Y%fQ+j%xQ+p&OU-r'k't'wQ.W(fU/r*]*`/wQ0S*jQ0V*lQ1O+kQ1u,aS3R-s-vQ3Z.`S4e/s/tQ4n0PS4q0R0^Q4u0WQ6W1vQ7P3US7q4`4bQ7u4fU7|4r4x4{Q8P4wQ8v6XS9q7r7sQ9u7yQ9}8RQ:O8SQ:c8wQ:y9rS:z9v9xQ;S:QQ;^:dS;f:{;PS;r;g;hS;z;s;uS<O;{;}Q<R<PQ<T<SQ=o=jQ={=tR=|=uV!wQ'`-e%^aOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S#wz!j!r=i$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=o>R%^bOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Q%fj!^%xy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{S&Oz!jQ+k%yQ,a&dW1v,b,c,d,eU6X1w1x1yS8w6Y6ZQ:d8x!r=j$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ=t>QR=u>R%QeOPXYstuvw!Z!`!g!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Y#bWZ#W#Z(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ,n&o!p=k$Z$n)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=n'XU']!e%i*ZR2s-`%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ,m&oQ0x+gQ3`.gQ7Y3dR9e7[!b$Tc#Y%q(S(Y(t(y)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!P<d)^)q-Z.|2k2n3p3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!f$Vc#Y%q(S(Y(t(y)W)X)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!T<f)^)q-Z.|2k2n3p3v3w3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!^$Zc#Y%q(S(Y(t(y)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<WQ4_/kz>S)^)q-Z.|2k2n3p4P4X6u7b7k7l8k9X9g9m9n;W;`=vQ>X>ZR>Y>['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS$oh$pR4U/U'XgOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$kf$qQ$ifS)j$l)nR)v$qT$jf$qT)l$l)n'XhOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$oh$pQ$rhR)u$p%^jOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_!s>Q$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S#glOPXZst!Z!`!o#S#d#o#{$n%m&k&n&o&r&t&u&w&{'T'b)O)s*i+]+g,p,s,x-i.g/V/n0]0l1r2S2T2V2X2[2_2a3d4T4z6T6e6f6i7[8t9T!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^Q+T%aQ/c*Oo4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!U$yi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>YQ*c$zU*l$|*Z*oQ+U%bQ0W*m#f=q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n=r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hQ=w>TQ=x>UQ=y>VR=z>W!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hnoOXst!Z#d%m&r&t&u&w,s,x2[2_S*f${*YQ-R'OQ-S'QR4i/y%[%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q,U&]Q1h,WQ5s1gR8h5tV*n$|*Z*oU*n$|*Z*oT5z1o5{S0P*i/nQ4w0]T8S4z:]Q+j%xQ0V*lQ1O+kQ1u,aQ6W1vQ8v6XQ:c8wR;^:d!U%Oi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Yx*R$v)e*S*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>OS0`*t0a#f<o#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<p<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!d=S(u)c*[*e.j.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[`=T3}7c7f7j9h:t:w;yS=_.l3iT=`7e9k!U%Qi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y|*T$v)e*U*t+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>OS0b*u0c#f<q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!h=U(u)c*[*e.k.l.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[d=V3}7d7e7j9h9i:t:u:w;yS=a.m3jT=b7f9lrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q&f!UR,p&ornOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R&f!UQ,Y&^R1d,RsnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q1p,_S6R1s1tU8p6P6Q6US:_8r8sS;Y:^:aQ;m;ZR;w;nQ&m!VR,i&iR6_1|R:f8yW&Q|&V&W,OR1Z+vQ&r!WR,s&sR,y&xT2],x2_R,}&yQ,|&yR2f,}Q'y!{R-y'ySsOtQ#dXT%ps#dQ#OTR'{#OQ#RUR'}#RQ){$uR/`){Q#UVR(Q#UQ#XWU(W#X(X.QQ(X#YR.Q(YQ-^'YR2r-^Q.u(yS3m.u3nR3n.vQ-e'`R2v-eY!rQ'`-e1o5{R'j!rQ/Q)eR4S/QU#_W%h*YU(_#_(`.RQ(`#`R.R(ZQ-a']R2t-at`OXst!V!Z#d%m&i&k&r&t&u&w,s,x2[2_S#hZ%eU#r`#h.[R.[(jQ(k#jQ.X(gW.a(k.X3X7RQ3X.YR7R3YQ)n$lR/W)nQ$phR)t$pQ$`cU)a$`-|<jQ-|<WR<j)qQ/q*]W4c/q4d7t9sU4d/r/s/tS7t4e4fR9s7u$e*Q$v(u)c)e*[*e*t*u+Q+R+V.l.m.o.p.q/_/g/i/k/v/|0d0e0v1e3f3g3h3}4R4[4g4h4l4|5O5R5S5W5r7]7^7_7`7e7f7h7i7j7p7w7z8U8X8Z9h9i9j9t9|:R:S:t:u:v:w:x:};R;e;j;v;y=p=}>O>Z>[Q/z*eU4k/z4m7xQ4m/|R7x4lS*o$|*ZR0Y*ox*S$v)e*t*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>O!d.j(u)c*[*e.l.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/h*S.j7ca7c3}7e7f7j9h:t:w;yQ0a*tQ3i.lU4}0a3i9kR9k7e|*U$v)e*t*u+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>O!h.k(u)c*[*e.l.m.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/j*U.k7de7d3}7e7f7j9h9i:t:u:w;yQ0c*uQ3j.mU5P0c3j9lR9l7fQ*z%UR0g*zQ5]0vR8Y5]Q+_%kR0u+_Q5v1jS8j5v:[R:[8kQ,[&_R1m,[Q5{1oR8m5{Q1{,fS6]1{8zR8z6_Q1U+rW5h1U5j8a:VQ5j1XQ8a5iR:V8bQ+w&QR1[+wQ2_,xR6m2_YrOXst#dQ&v!ZQ+a%mQ,r&rQ,t&tQ,u&uQ,w&wQ2Y,sS2],x2_R6l2[Q%opQ&z!_Q&}!aQ'P!bQ'R!cQ'q!uQ+`%lQ+l%zQ,Q&XQ,h&mQ-P&|W-p'k's't'wQ-w'oQ0X*nQ1P+mQ1c,PS2O,i,lQ2g-OQ2h-RQ2i-SQ2}-oW3P-r-s-v-xQ5a1QQ5m1_Q5q1eQ6V1uQ6a2QQ6k2ZU6z3O3R3UQ6}3SQ8]5bQ8e5oQ8g5rQ8l5zQ8u6WQ8{6`S9[6{7PQ9^7OQ:W8cQ:b8vQ:g8|Q:n9]Q;U:XQ;]:cQ;a:oQ;l;VR;o;^Q%zyQ'd!iQ'o!uU+m%{%|%}Q-W'VU-k'e'f'gS-o'k'uQ0Q*jS1Q+n+oQ2o-YS2{-l-mQ3S-tS4p0R0UQ5b1RQ6v2uQ6y2|Q7O3TU7{4r4s4vQ9z7}R;O9{S$wi>PR*{%VU%Ui%V>PR0f*yQ$viS(u#v+iS)c$b$cQ)e$dQ*[$xS*e${*YQ*t%OQ*u%QQ+Q%^Q+R%_Q+V%cQ.l<oQ.m<qQ.o<uQ.p<wQ.q<yQ/_)yQ/g*RQ/i*TQ/k*VQ/v*aS/|*g/mQ0d*wQ0e*xl0v+f,V.f1i1q3c6S7W8q9b:`:r;[;dQ1e,SQ3f=SQ3g=UQ3h=XS3}<l<mQ4R/PS4[/d4^Q4g/xQ4h/yQ4l/{Q4|0`Q5O0bQ5R0iQ5S0jQ5W0oQ5r1fQ7]=]Q7^=_Q7_=aQ7`=cQ7e<pQ7f<rQ7h<vQ7i<xQ7j<zQ7p4_Q7w4jQ7z4oQ8U5QQ8X5[Q8Z5_Q9h=YQ9i=TQ9j=VQ9t7vQ9|8QQ:R8VQ:S8[Q:t=^Q:u=`Q:v=bQ:w=dQ:x9pQ:}9yQ;R:PQ;e=gQ;j;QQ;v;kQ;y=hQ=p>PQ=}>XQ>O>YQ>Z>]R>[>^Q+O%]Q.n<sR7g<tnpOXst!Z#d%m&r&t&u&w,s,x2[2_Q!fPS#fZ#oQ&|!`W'h!o*i0]4zQ(P#SQ)Q#{Q)r$nS,l&k&nQ,q&oQ-O&{S-T'T/nQ-g'bQ.x)OQ/[)sQ0s+]Q0y+gQ2W,pQ2y-iQ3a.gQ4W/VQ5U0lQ6Q1rQ6c2SQ6d2TQ6h2VQ6j2XQ6o2aQ7Z3dQ7m4TQ8s6TQ9P6eQ9Q6fQ9S6iQ9f7[Q:a8tR:k9T#[cOPXZst!Z!`!o#d#o#{%m&k&n&o&r&t&u&w&{'T'b)O*i+]+g,p,s,x-i.g/n0]0l1r2S2T2V2X2[2_2a3d4z6T6e6f6i7[8t9TQ#YWQ#eYQ%quQ%svS%uw!gS(S#W(VQ(Y#ZQ(t#uQ(y#xQ)R$OQ)S$PQ)T$QQ)U$RQ)V$SQ)W$TQ)X$UQ)Y$VQ)Z$WQ)[$XQ)^$ZQ)`$_Q)b$aQ)g$eW)q$n)s/V4TQ+d%tQ+x&RS-Z'X2pQ-x'rS-}(T.PQ.S(]Q.U(dQ.s(xQ.v(zQ.z<UQ.|<XQ.}<YQ/O<]Q/b)}Q0p+XQ2k-UQ2n-XQ3O-qQ3V.VQ3k.tQ3p<^Q3q<_Q3r<`Q3s<aQ3t<bQ3u<cQ3v<dQ3w<eQ3x<fQ3y<gQ3z<hQ3{.{Q3|<kQ4P<nQ4Q<{Q4X<iQ5X0rQ5c1SQ6u=OQ6{3QQ7Q3WQ7a3lQ7b=PQ7k=RQ7l=ZQ8k5wQ9X6sQ9]6|Q9g=[Q9m=eQ9n=fQ:o9_Q;W:ZQ;`:mQ<W#SR=v>SR#[WR'Z!el!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}S'V!e-]U*j$|*Z*oS-Y'W'_S0U*k*qQ0^*rQ2u-cQ4v0[R4{0_R({#xQ!fQT-d'`-e]!qQ!r'`-e1o5{Q#p]R'i<VR)f$dY!uQ'`-e1o5{Q'k!rS'u!v!yS'w!z5}S-t'l'mQ-v'nR3T-uT#kZ%eS#jZ%eS%km,oU(g#h#i#lS.Y(h(iQ.^(jQ0t+^Q3Y.ZU3Z.[.]._S7S3[3]R9`7Td#^W#W#Z%h(T(^*Y+Z.T/mr#gZm#h#i#l%e(h(i(j+^.Z.[.]._3[3]7TS*]$x*bQ/t*^Q2U,oQ2l-VQ4`/pQ6q2dQ7s4aQ9W6rT=m'X+[V#aW%h*YU#`W%h*YS(U#W(^U(Z#Z+Z/mS-['X+[T.O(T.TV'^!e%i*ZQ$lfR)x$qT)m$l)nR4V/UT*_$x*bT*h${*YQ0w+fQ1g,VQ3_.fQ5t1iQ6P1qQ7X3cQ8r6SQ9c7WQ:^8qQ:p9bQ;Z:`Q;c:rQ;n;[R;q;dnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&l!VR,h&itmOXst!U!V!Z#d%m&i&r&t&u&w,s,x2[2_R,o&oT%lm,oR1k,XR,g&gQ&U|S+}&V&WR1^,OR+s&PT&p!W&sT&q!W&sT2^,x2_",
        nodeNames: "\u26a0 ArithOp ArithOp ?. JSXStartTag LineComment BlockComment Script Hashbang ExportDeclaration export Star as VariableName String Escape from ; default FunctionDeclaration async function VariableDefinition > < TypeParamList in out const TypeDefinition extends ThisType this LiteralType ArithOp Number BooleanLiteral TemplateType InterpolationEnd Interpolation InterpolationStart NullType null VoidType void TypeofType typeof MemberExpression . PropertyName [ TemplateString Escape Interpolation super RegExp ] ArrayExpression Spread , } { ObjectExpression Property async get set PropertyDefinition Block : NewTarget new NewExpression ) ( ArgList UnaryExpression delete LogicOp BitOp YieldExpression yield AwaitExpression await ParenthesizedExpression ClassExpression class ClassBody MethodDeclaration Decorator @ MemberExpression PrivatePropertyName CallExpression TypeArgList CompareOp < declare Privacy static abstract override PrivatePropertyDefinition PropertyDeclaration readonly accessor Optional TypeAnnotation Equals StaticBlock FunctionExpression ArrowFunction ParamList ParamList ArrayPattern ObjectPattern PatternProperty Privacy readonly Arrow MemberExpression BinaryExpression ArithOp ArithOp ArithOp ArithOp BitOp CompareOp instanceof satisfies CompareOp BitOp BitOp BitOp LogicOp LogicOp ConditionalExpression LogicOp LogicOp AssignmentExpression UpdateOp PostfixExpression CallExpression InstantiationExpression TaggedTemplateExpression DynamicImport import ImportMeta JSXElement JSXSelfCloseEndTag JSXSelfClosingTag JSXIdentifier JSXBuiltin JSXIdentifier JSXNamespacedName JSXMemberExpression JSXSpreadAttribute JSXAttribute JSXAttributeValue JSXEscape JSXEndTag JSXOpenTag JSXFragmentTag JSXText JSXEscape JSXStartCloseTag JSXCloseTag PrefixCast < ArrowFunction TypeParamList SequenceExpression InstantiationExpression KeyofType keyof UniqueType unique ImportType InferredType infer TypeName ParenthesizedType FunctionSignature ParamList NewSignature IndexedType TupleType Label ArrayType ReadonlyType ObjectType MethodType PropertyType IndexSignature PropertyDefinition CallSignature TypePredicate asserts is NewSignature new UnionType LogicOp IntersectionType LogicOp ConditionalType ParameterizedType ClassDeclaration abstract implements type VariableDeclaration let var using TypeAliasDeclaration InterfaceDeclaration interface EnumDeclaration enum EnumBody NamespaceDeclaration namespace module AmbientDeclaration declare GlobalDeclaration global ClassDeclaration ClassBody AmbientFunctionDeclaration ExportGroup VariableName VariableName ImportDeclaration defer ImportGroup ForStatement for ForSpec ForInSpec ForOfSpec of WhileStatement while WithStatement with DoStatement do IfStatement if else SwitchStatement switch SwitchBody CaseLabel case DefaultLabel TryStatement try CatchClause catch FinallyClause finally ReturnStatement return ThrowStatement throw BreakStatement break ContinueStatement continue DebuggerStatement debugger LabeledStatement ExpressionStatement SingleExpression SingleClassItem",
        maxTerm: 380,
        context: yx,
        nodeProps: [
          ["isolate", -8, 5, 6, 14, 37, 39, 51, 53, 55, ""],
          ["group", -26, 9, 17, 19, 68, 207, 211, 215, 216, 218, 221, 224, 234, 237, 243, 245, 247, 249, 252, 258, 264, 266, 268, 270, 272, 274, 275, "Statement", -34, 13, 14, 32, 35, 36, 42, 51, 54, 55, 57, 62, 70, 72, 76, 80, 82, 84, 85, 110, 111, 120, 121, 136, 139, 141, 142, 143, 144, 145, 147, 148, 167, 169, 171, "Expression", -23, 31, 33, 37, 41, 43, 45, 173, 175, 177, 178, 180, 181, 182, 184, 185, 186, 188, 189, 190, 201, 203, 205, 206, "Type", -3, 88, 103, 109, "ClassItem"],
          ["openedBy", 23, "<", 38, "InterpolationStart", 56, "[", 60, "{", 73, "(", 160, "JSXStartCloseTag"],
          ["closedBy", -2, 24, 168, ">", 40, "InterpolationEnd", 50, "]", 61, "}", 74, ")", 165, "JSXEndTag"]
        ],
        propSources: [Ox],
        skippedNodes: [0, 5, 6, 278],
        repeatNodeCount: 37,
        tokenData: "$Fq07[R!bOX%ZXY+gYZ-yZ[+g[]%Z]^.c^p%Zpq+gqr/mrs3cst:_tuEruvJSvwLkwx! Yxy!'iyz!(sz{!)}{|!,q|}!.O}!O!,q!O!P!/Y!P!Q!9j!Q!R#:O!R![#<_![!]#I_!]!^#Jk!^!_#Ku!_!`$![!`!a$$v!a!b$*T!b!c$,r!c!}Er!}#O$-|#O#P$/W#P#Q$4o#Q#R$5y#R#SEr#S#T$7W#T#o$8b#o#p$<r#p#q$=h#q#r$>x#r#s$@U#s$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$I|Er$I|$I}$Dk$I}$JO$Dk$JO$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr(n%d_$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z&j&hT$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c&j&zP;=`<%l&c'|'U]$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!b(SU(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!b(iP;=`<%l'}'|(oP;=`<%l&}'[(y]$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(rp)wU(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)rp*^P;=`<%l)r'[*dP;=`<%l(r#S*nX(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g#S+^P;=`<%l*g(n+dP;=`<%l%Z07[+rq$i&j(Wp(Z!b'|0/lOX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p$f%Z$f$g+g$g#BY%Z#BY#BZ+g#BZ$IS%Z$IS$I_+g$I_$JT%Z$JT$JU+g$JU$KV%Z$KV$KW+g$KW&FU%Z&FU&FV+g&FV;'S%Z;'S;=`+a<%l?HT%Z?HT?HU+g?HUO%Z07[.ST(X#S$i&j'}0/lO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c07[.n_$i&j(Wp(Z!b'}0/lOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)3p/x`$i&j!p),Q(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW1V`#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`2X!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW2d_#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At3l_(V':f$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k(^4r_$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k&z5vX$i&jOr5qrs6cs!^5q!^!_6y!_#o5q#o#p6y#p;'S5q;'S;=`7h<%lO5q&z6jT$d`$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c`6|TOr6yrs7]s;'S6y;'S;=`7b<%lO6y`7bO$d``7eP;=`<%l6y&z7kP;=`<%l5q(^7w]$d`$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!r8uZ(Z!bOY8pYZ6yZr8prs9hsw8pwx6yx#O8p#O#P6y#P;'S8p;'S;=`:R<%lO8p!r9oU$d`(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!r:UP;=`<%l8p(^:[P;=`<%l4k%9[:hh$i&j(Wp(Z!bOY%ZYZ&cZq%Zqr<Srs&}st%ZtuCruw%Zwx(rx!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr(r<__WS$i&j(Wp(Z!bOY<SYZ&cZr<Srs=^sw<Swx@nx!^<S!^!_Bm!_#O<S#O#P>`#P#o<S#o#pBm#p;'S<S;'S;=`Cl<%lO<S(Q=g]WS$i&j(Z!bOY=^YZ&cZw=^wx>`x!^=^!^!_?q!_#O=^#O#P>`#P#o=^#o#p?q#p;'S=^;'S;=`@h<%lO=^&n>gXWS$i&jOY>`YZ&cZ!^>`!^!_?S!_#o>`#o#p?S#p;'S>`;'S;=`?k<%lO>`S?XSWSOY?SZ;'S?S;'S;=`?e<%lO?SS?hP;=`<%l?S&n?nP;=`<%l>`!f?xWWS(Z!bOY?qZw?qwx?Sx#O?q#O#P?S#P;'S?q;'S;=`@b<%lO?q!f@eP;=`<%l?q(Q@kP;=`<%l=^'`@w]WS$i&j(WpOY@nYZ&cZr@nrs>`s!^@n!^!_Ap!_#O@n#O#P>`#P#o@n#o#pAp#p;'S@n;'S;=`Bg<%lO@ntAwWWS(WpOYApZrAprs?Ss#OAp#O#P?S#P;'SAp;'S;=`Ba<%lOAptBdP;=`<%lAp'`BjP;=`<%l@n#WBvYWS(Wp(Z!bOYBmZrBmrs?qswBmwxApx#OBm#O#P?S#P;'SBm;'S;=`Cf<%lOBm#WCiP;=`<%lBm(rCoP;=`<%l<S%9[C}i$i&j(o%1l(Wp(Z!bOY%ZYZ&cZr%Zrs&}st%ZtuCruw%Zwx(rx!Q%Z!Q![Cr![!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr%9[EoP;=`<%lCr07[FRk$i&j(Wp(Z!b$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr+dHRk$i&j(Wp(Z!b$]#tOY%ZYZ&cZr%Zrs&}st%ZtuGvuw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Gv![!^%Z!^!_*g!_!c%Z!c!}Gv!}#O%Z#O#P&c#P#R%Z#R#SGv#S#T%Z#T#oGv#o#p*g#p$g%Z$g;'SGv;'S;=`Iv<%lOGv+dIyP;=`<%lGv07[JPP;=`<%lEr(KWJ_`$i&j(Wp(Z!b#p(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWKl_$i&j$Q(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,#xLva(z+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sv%ZvwM{wx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWNW`$i&j#z(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At! c_(Y';W$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b'l!!i_$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b&z!#mX$i&jOw!#hwx6cx!^!#h!^!_!$Y!_#o!#h#o#p!$Y#p;'S!#h;'S;=`!$r<%lO!#h`!$]TOw!$Ywx7]x;'S!$Y;'S;=`!$l<%lO!$Y`!$oP;=`<%l!$Y&z!$uP;=`<%l!#h'l!%R]$d`$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r!Q!&PZ(WpOY!%zYZ!$YZr!%zrs!$Ysw!%zwx!&rx#O!%z#O#P!$Y#P;'S!%z;'S;=`!']<%lO!%z!Q!&yU$d`(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)r!Q!'`P;=`<%l!%z'l!'fP;=`<%l!!b/5|!'t_!l/.^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#&U!)O_!k!Lf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z-!n!*[b$i&j(Wp(Z!b(U%&f#q(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rxz%Zz{!+d{!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW!+o`$i&j(Wp(Z!b#n(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;x!,|`$i&j(Wp(Z!br+4YOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,$U!.Z_!]+Jf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!/ec$i&j(Wp(Z!b!Q.2^OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!0p!P!Q%Z!Q![!3Y![!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!0ya$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!2O!P!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!2Z_![!L^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!3eg$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!3Y![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S!3Y#S#X%Z#X#Y!4|#Y#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!5Vg$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx{%Z{|!6n|}%Z}!O!6n!O!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!6wc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!8_c$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!9uf$i&j(Wp(Z!b#o(ChOY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcxz!;Zz{#-}{!P!;Z!P!Q#/d!Q!^!;Z!^!_#(i!_!`#7S!`!a#8i!a!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z?O!;fb$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z>^!<w`$i&j(Z!b!X7`OY!<nYZ&cZw!<nwx!=yx!P!<n!P!Q!Eq!Q!^!<n!^!_!Gr!_!}!<n!}#O!KS#O#P!Dy#P#o!<n#o#p!Gr#p;'S!<n;'S;=`!L]<%lO!<n<z!>Q^$i&j!X7`OY!=yYZ&cZ!P!=y!P!Q!>|!Q!^!=y!^!_!@c!_!}!=y!}#O!CW#O#P!Dy#P#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!?Td$i&j!X7`O!^&c!_#W&c#W#X!>|#X#Z&c#Z#[!>|#[#]&c#]#^!>|#^#a&c#a#b!>|#b#g&c#g#h!>|#h#i&c#i#j!>|#j#k!>|#k#m&c#m#n!>|#n#o&c#p;'S&c;'S;=`&w<%lO&c7`!@hX!X7`OY!@cZ!P!@c!P!Q!AT!Q!}!@c!}#O!Ar#O#P!Bq#P;'S!@c;'S;=`!CQ<%lO!@c7`!AYW!X7`#W#X!AT#Z#[!AT#]#^!AT#a#b!AT#g#h!AT#i#j!AT#j#k!AT#m#n!AT7`!AuVOY!ArZ#O!Ar#O#P!B[#P#Q!@c#Q;'S!Ar;'S;=`!Bk<%lO!Ar7`!B_SOY!ArZ;'S!Ar;'S;=`!Bk<%lO!Ar7`!BnP;=`<%l!Ar7`!BtSOY!@cZ;'S!@c;'S;=`!CQ<%lO!@c7`!CTP;=`<%l!@c<z!C][$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#O!CW#O#P!DR#P#Q!=y#Q#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DWX$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DvP;=`<%l!CW<z!EOX$i&jOY!=yYZ&cZ!^!=y!^!_!@c!_#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!EnP;=`<%l!=y>^!Ezl$i&j(Z!b!X7`OY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#W&}#W#X!Eq#X#Z&}#Z#[!Eq#[#]&}#]#^!Eq#^#a&}#a#b!Eq#b#g&}#g#h!Eq#h#i&}#i#j!Eq#j#k!Eq#k#m&}#m#n!Eq#n#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}8r!GyZ(Z!b!X7`OY!GrZw!Grwx!@cx!P!Gr!P!Q!Hl!Q!}!Gr!}#O!JU#O#P!Bq#P;'S!Gr;'S;=`!J|<%lO!Gr8r!Hse(Z!b!X7`OY'}Zw'}x#O'}#P#W'}#W#X!Hl#X#Z'}#Z#[!Hl#[#]'}#]#^!Hl#^#a'}#a#b!Hl#b#g'}#g#h!Hl#h#i'}#i#j!Hl#j#k!Hl#k#m'}#m#n!Hl#n;'S'};'S;=`(f<%lO'}8r!JZX(Z!bOY!JUZw!JUwx!Arx#O!JU#O#P!B[#P#Q!Gr#Q;'S!JU;'S;=`!Jv<%lO!JU8r!JyP;=`<%l!JU8r!KPP;=`<%l!Gr>^!KZ^$i&j(Z!bOY!KSYZ&cZw!KSwx!CWx!^!KS!^!_!JU!_#O!KS#O#P!DR#P#Q!<n#Q#o!KS#o#p!JU#p;'S!KS;'S;=`!LV<%lO!KS>^!LYP;=`<%l!KS>^!L`P;=`<%l!<n=l!Ll`$i&j(Wp!X7`OY!LcYZ&cZr!Lcrs!=ys!P!Lc!P!Q!Mn!Q!^!Lc!^!_# o!_!}!Lc!}#O#%P#O#P!Dy#P#o!Lc#o#p# o#p;'S!Lc;'S;=`#&Y<%lO!Lc=l!Mwl$i&j(Wp!X7`OY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#W(r#W#X!Mn#X#Z(r#Z#[!Mn#[#](r#]#^!Mn#^#a(r#a#b!Mn#b#g(r#g#h!Mn#h#i(r#i#j!Mn#j#k!Mn#k#m(r#m#n!Mn#n#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r8Q# vZ(Wp!X7`OY# oZr# ors!@cs!P# o!P!Q#!i!Q!}# o!}#O#$R#O#P!Bq#P;'S# o;'S;=`#$y<%lO# o8Q#!pe(Wp!X7`OY)rZr)rs#O)r#P#W)r#W#X#!i#X#Z)r#Z#[#!i#[#])r#]#^#!i#^#a)r#a#b#!i#b#g)r#g#h#!i#h#i)r#i#j#!i#j#k#!i#k#m)r#m#n#!i#n;'S)r;'S;=`*Z<%lO)r8Q#$WX(WpOY#$RZr#$Rrs!Ars#O#$R#O#P!B[#P#Q# o#Q;'S#$R;'S;=`#$s<%lO#$R8Q#$vP;=`<%l#$R8Q#$|P;=`<%l# o=l#%W^$i&j(WpOY#%PYZ&cZr#%Prs!CWs!^#%P!^!_#$R!_#O#%P#O#P!DR#P#Q!Lc#Q#o#%P#o#p#$R#p;'S#%P;'S;=`#&S<%lO#%P=l#&VP;=`<%l#%P=l#&]P;=`<%l!Lc?O#&kn$i&j(Wp(Z!b!X7`OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#W%Z#W#X#&`#X#Z%Z#Z#[#&`#[#]%Z#]#^#&`#^#a%Z#a#b#&`#b#g%Z#g#h#&`#h#i%Z#i#j#&`#j#k#&`#k#m%Z#m#n#&`#n#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z9d#(r](Wp(Z!b!X7`OY#(iZr#(irs!Grsw#(iwx# ox!P#(i!P!Q#)k!Q!}#(i!}#O#+`#O#P!Bq#P;'S#(i;'S;=`#,`<%lO#(i9d#)th(Wp(Z!b!X7`OY*gZr*grs'}sw*gwx)rx#O*g#P#W*g#W#X#)k#X#Z*g#Z#[#)k#[#]*g#]#^#)k#^#a*g#a#b#)k#b#g*g#g#h#)k#h#i*g#i#j#)k#j#k#)k#k#m*g#m#n#)k#n;'S*g;'S;=`+Z<%lO*g9d#+gZ(Wp(Z!bOY#+`Zr#+`rs!JUsw#+`wx#$Rx#O#+`#O#P!B[#P#Q#(i#Q;'S#+`;'S;=`#,Y<%lO#+`9d#,]P;=`<%l#+`9d#,cP;=`<%l#(i?O#,o`$i&j(Wp(Z!bOY#,fYZ&cZr#,frs!KSsw#,fwx#%Px!^#,f!^!_#+`!_#O#,f#O#P!DR#P#Q!;Z#Q#o#,f#o#p#+`#p;'S#,f;'S;=`#-q<%lO#,f?O#-tP;=`<%l#,f?O#-zP;=`<%l!;Z07[#.[b$i&j(Wp(Z!b(O0/l!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z07[#/o_$i&j(Wp(Z!bT0/lOY#/dYZ&cZr#/drs#0nsw#/dwx#4Ox!^#/d!^!_#5}!_#O#/d#O#P#1p#P#o#/d#o#p#5}#p;'S#/d;'S;=`#6|<%lO#/d06j#0w]$i&j(Z!bT0/lOY#0nYZ&cZw#0nwx#1px!^#0n!^!_#3R!_#O#0n#O#P#1p#P#o#0n#o#p#3R#p;'S#0n;'S;=`#3x<%lO#0n05W#1wX$i&jT0/lOY#1pYZ&cZ!^#1p!^!_#2d!_#o#1p#o#p#2d#p;'S#1p;'S;=`#2{<%lO#1p0/l#2iST0/lOY#2dZ;'S#2d;'S;=`#2u<%lO#2d0/l#2xP;=`<%l#2d05W#3OP;=`<%l#1p01O#3YW(Z!bT0/lOY#3RZw#3Rwx#2dx#O#3R#O#P#2d#P;'S#3R;'S;=`#3r<%lO#3R01O#3uP;=`<%l#3R06j#3{P;=`<%l#0n05x#4X]$i&j(WpT0/lOY#4OYZ&cZr#4Ors#1ps!^#4O!^!_#5Q!_#O#4O#O#P#1p#P#o#4O#o#p#5Q#p;'S#4O;'S;=`#5w<%lO#4O00^#5XW(WpT0/lOY#5QZr#5Qrs#2ds#O#5Q#O#P#2d#P;'S#5Q;'S;=`#5q<%lO#5Q00^#5tP;=`<%l#5Q05x#5zP;=`<%l#4O01p#6WY(Wp(Z!bT0/lOY#5}Zr#5}rs#3Rsw#5}wx#5Qx#O#5}#O#P#2d#P;'S#5};'S;=`#6v<%lO#5}01p#6yP;=`<%l#5}07[#7PP;=`<%l#/d)3h#7ab$i&j$Q(Ch(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;ZAt#8vb$Z#t$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z'Ad#:Zp$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#U%Z#U#V#?i#V#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#d#Bq#d#l%Z#l#m#Es#m#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#<jk$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#>j_$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#?rd$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#A]f$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Bzc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Dbe$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#E|g$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Gpi$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x#Il_!g$b$i&j$O)Lv(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)[#Jv_al$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f#LS^h#)`#R-<U(Wp(Z!b$n7`OY*gZr*grs'}sw*gwx)rx!P*g!P!Q#MO!Q!^*g!^!_#Mt!_!`$ f!`#O*g#P;'S*g;'S;=`+Z<%lO*g(n#MXX$k&j(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El#M}Z#r(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx!_*g!_!`#Np!`#O*g#P;'S*g;'S;=`+Z<%lO*g(El#NyX$Q(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El$ oX#s(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g*)x$!ga#`*!Y$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`!a$#l!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(K[$#w_#k(Cl$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x$%Vag!*r#s(Ch$f#|$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`$&[!`!a$'f!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$&g_#s(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$'qa#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`!a$(v!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$)R`#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(Kd$*`a(r(Ct$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!a%Z!a!b$+e!b#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$+p`$i&j#{(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z%#`$,}_!|$Ip$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f$.X_!S0,v$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(n$/]Z$i&jO!^$0O!^!_$0f!_#i$0O#i#j$0k#j#l$0O#l#m$2^#m#o$0O#o#p$0f#p;'S$0O;'S;=`$4i<%lO$0O(n$0VT_#S$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c#S$0kO_#S(n$0p[$i&jO!Q&c!Q![$1f![!^&c!_!c&c!c!i$1f!i#T&c#T#Z$1f#Z#o&c#o#p$3|#p;'S&c;'S;=`&w<%lO&c(n$1kZ$i&jO!Q&c!Q![$2^![!^&c!_!c&c!c!i$2^!i#T&c#T#Z$2^#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$2cZ$i&jO!Q&c!Q![$3U![!^&c!_!c&c!c!i$3U!i#T&c#T#Z$3U#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$3ZZ$i&jO!Q&c!Q![$0O![!^&c!_!c&c!c!i$0O!i#T&c#T#Z$0O#Z#o&c#p;'S&c;'S;=`&w<%lO&c#S$4PR!Q![$4Y!c!i$4Y#T#Z$4Y#S$4]S!Q![$4Y!c!i$4Y#T#Z$4Y#q#r$0f(n$4lP;=`<%l$0O#1[$4z_!Y#)l$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$6U`#x(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;p$7c_$i&j(Wp(Z!b(a+4QOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$8qk$i&j(Wp(Z!b(T,2j$_#t(e$I[OY%ZYZ&cZr%Zrs&}st%Ztu$8buw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$8b![!^%Z!^!_*g!_!c%Z!c!}$8b!}#O%Z#O#P&c#P#R%Z#R#S$8b#S#T%Z#T#o$8b#o#p*g#p$g%Z$g;'S$8b;'S;=`$<l<%lO$8b+d$:qk$i&j(Wp(Z!b$_#tOY%ZYZ&cZr%Zrs&}st%Ztu$:fuw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$:f![!^%Z!^!_*g!_!c%Z!c!}$:f!}#O%Z#O#P&c#P#R%Z#R#S$:f#S#T%Z#T#o$:f#o#p*g#p$g%Z$g;'S$:f;'S;=`$<f<%lO$:f+d$<iP;=`<%l$:f07[$<oP;=`<%l$8b#Jf$<{X!_#Hb(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g,#x$=sa(y+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p#q$+e#q;'S%Z;'S;=`+a<%lO%Z)>v$?V_!^(CdvBr$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z?O$@a_!q7`$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$Aq|$i&j(Wp(Z!b'|0/l$]#t(T,2j(e$I[OX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr07[$D|k$i&j(Wp(Z!b'}0/l$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr",
        tokenizers: [Jx, Qx, Kx, tx, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, Dx, new wx("$S~RRtu[#O#Pg#S#T#|~_P#o#pb~gOx~~jVO#i!P#i#j!U#j#l!P#l#m!q#m;'S!P;'S;=`#v<%lO!P~!UO!U~~!XS!Q![!e!c!i!e#T#Z!e#o#p#Z~!hR!Q![!q!c!i!q#T#Z!q~!tR!Q![!}!c!i!}#T#Z!}~#QR!Q![!P!c!i!P#T#Z!P~#^R!Q![#g!c!i#g#T#Z#g~#jS!Q![#g!c!i#g#T#Z#g#q#r!P~#yP;=`<%l!P~$RO(c~~", 141, 340), new wx("j~RQYZXz{^~^O(Q~~aP!P!Qd~iO(R~~", 25, 323)],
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
          get: xx => Vx[xx] || -1
        }, {
          term: 343,
          get: xx => Mx[xx] || -1
        }, {
          term: 95,
          get: xx => Gx[xx] || -1
        }],
        tokenPrec: 15201
      });
    var ux = gx(56608),
      ix = gx(56585),
      rx = gx(56594),
      mx = gx(56582);
    const Ex = [(0, mx.n)("function ${name}(${params}) {\n\t${}\n}", {
        label: "function",
        detail: "definition",
        type: "keyword"
      }), (0, mx.n)("for (let ${index} = 0; ${index} < ${bound}; ${index}++) {\n\t${}\n}", {
        label: "for",
        detail: "loop",
        type: "keyword"
      }), (0, mx.n)("for (let ${name} of ${collection}) {\n\t${}\n}", {
        label: "for",
        detail: "of loop",
        type: "keyword"
      }), (0, mx.n)("do {\n\t${}\n} while (${})", {
        label: "do",
        detail: "loop",
        type: "keyword"
      }), (0, mx.n)("while (${}) {\n\t${}\n}", {
        label: "while",
        detail: "loop",
        type: "keyword"
      }), (0, mx.n)("try {\n\t${}\n} catch (${error}) {\n\t${}\n}", {
        label: "try",
        detail: "/ catch block",
        type: "keyword"
      }), (0, mx.n)("if (${}) {\n\t${}\n}", {
        label: "if",
        detail: "block",
        type: "keyword"
      }), (0, mx.n)("if (${}) {\n\t${}\n} else {\n\t${}\n}", {
        label: "if",
        detail: "/ else block",
        type: "keyword"
      }), (0, mx.n)("class ${name} {\n\tconstructor(${params}) {\n\t\t${}\n\t}\n}", {
        label: "class",
        detail: "definition",
        type: "keyword"
      }), (0, mx.n)('import {${names}} from "${module}"\n${}', {
        label: "import",
        detail: "named",
        type: "keyword"
      }), (0, mx.n)('import ${name} from "${module}"\n${}', {
        label: "import",
        detail: "default",
        type: "keyword"
      })],
      jx = Ex.concat([(0, mx.n)("interface ${name} {\n\t${}\n}", {
        label: "interface",
        detail: "definition",
        type: "keyword"
      }), (0, mx.n)("type ${name} = ${type}", {
        label: "type",
        detail: "definition",
        type: "keyword"
      }), (0, mx.n)("enum ${name} {\n\t${}\n}", {
        label: "enum",
        detail: "definition",
        type: "keyword"
      })]),
      Rx = new Zx.s,
      Ax = new Set(["Script", "Block", "FunctionExpression", "FunctionDeclaration", "ArrowFunction", "MethodDeclaration", "ForStatement"]);

    function xp(xx) {
      return (px, gx) => {
        let Zx = px.node.getChild("VariableDefinition");
        return Zx && gx(Zx, xx), !0
      }
    }
    const pp = ["FunctionDeclaration"],
      gp = {
        FunctionDeclaration: xp("function"),
        ClassDeclaration: xp("class"),
        ClassExpression: () => !0,
        EnumDeclaration: xp("constant"),
        TypeAliasDeclaration: xp("type"),
        NamespaceDeclaration: xp("namespace"),
        VariableDefinition(xx, px) {
          xx.matchContext(pp) || px(xx, "variable")
        },
        TypeDefinition(xx, px) {
          px(xx, "type")
        },
        __proto__: null
      };

    function Zp(xx, px) {
      let gx = Rx.get(px);
      if (gx) return gx;
      let Px = [],
        Ux = !0;

      function bx(px, gx) {
        let Zx = xx.sliceString(px.from, px.to);
        Px.push({
          label: Zx,
          type: gx
        })
      }
      return px.cursor(Zx.h.IncludeAnonymous).iterate((px => {
        if (Ux) Ux = !1;
        else if (px.name) {
          let xx = gp[px.name];
          if (xx && xx(px, bx) || Ax.has(px.name)) return !1
        } else if (px.to - px.from > 8192) {
          for (let gx of Zp(xx, px.node)) Px.push(gx);
          return !1
        }
      })), Rx.set(px, Px), Px
    }
    const Pp = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,
      Up = ["TemplateString", "String", "RegExp", "LineComment", "BlockComment", "VariableDefinition", "TypeDefinition", "Label", "PropertyDefinition", "PropertyName", "PrivatePropertyDefinition", "PrivatePropertyName", "JSXText", "JSXAttributeValue", "JSXOpenTag", "JSXCloseTag", "JSXSelfClosingTag", ".", "?."];

    function bp(xx) {
      let px = (0, ux.gb)(xx.state).resolveInner(xx.pos, -1);
      if (Up.indexOf(px.name) > -1) return null;
      let gx = "VariableName" == px.name || px.to - px.from < 20 && Pp.test(xx.state.sliceDoc(px.from, px.to));
      if (!gx && !xx.explicit) return null;
      let Zx = [];
      for (let Px = px; Px; Px = Px.parent) Ax.has(Px.name) && (Zx = Zx.concat(Zp(xx.state.doc, Px)));
      return {
        options: Zx,
        from: gx ? px.from : xx.pos,
        validFor: Pp
      }
    }
    const Fp = ux.h.define({
        name: "javascript",
        parser: Sx.configure({
          props: [ux.U.add({
            IfStatement: (0, ux.r)({
              except: /^\s*({|else\b)/
            }),
            TryStatement: (0, ux.r)({
              except: /^\s*({|catch\b|finally\b)/
            }),
            LabeledStatement: ux.D,
            SwitchBody: xx => {
              let px = xx.textAfter,
                gx = /^\s*\}/.test(px),
                Zx = /^\s*(case|default)\b/.test(px);
              return xx.baseIndent + (gx ? 0 : Zx ? 1 : 2) * xx.unit
            },
            Block: (0, ux.B)({
              closing: "}"
            }),
            ArrowFunction: xx => xx.baseIndent + xx.unit,
            "TemplateString BlockComment": () => null,
            "Statement Property": (0, ux.r)({
              except: /^\s*{/
            }),
            JSXElement(xx) {
              let px = /^\s*<\//.test(xx.textAfter);
              return xx.lineIndent(xx.node.from) + (px ? 0 : xx.unit)
            },
            JSXEscape(xx) {
              let px = /\s*\}/.test(xx.textAfter);
              return xx.lineIndent(xx.node.from) + (px ? 0 : xx.unit)
            },
            "JSXOpenTag JSXSelfClosingTag": xx => xx.column(xx.node.from) + xx.unit
          }), ux.K.add({
            "Block ClassBody SwitchBody EnumBody ObjectExpression ArrayExpression ObjectType": ux.F,
            BlockComment: xx => ({
              from: xx.from + 2,
              to: xx.to - 2
            }),
            JSXElement(xx) {
              let px = xx.firstChild;
              if (!px || "JSXSelfClosingTag" == px.name) return null;
              let gx = xx.lastChild;
              return {
                from: px.to,
                to: gx.type.isError ? xx.to : gx.from
              }
            },
            "JSXSelfClosingTag JSXOpenTag"(xx) {
              var px;
              let gx = null === (px = xx.firstChild) || void 0 === px ? void 0 : px.nextSibling,
                Zx = xx.lastChild;
              return !gx || gx.type.isError ? null : {
                from: gx.to,
                to: Zx.type.isError ? xx.to : Zx.from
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
      fp = {
        test: xx => /^JSX/.test(xx.name),
        facet: (0, ux.z)({
          commentTokens: {
            block: {
              open: "{/*",
              close: "*/}"
            }
          }
        })
      },
      zp = Fp.configure({
        dialect: "ts"
      }, "typescript"),
      kp = Fp.configure({
        dialect: "jsx",
        props: [ux.bb.add((xx => xx.isTop ? [fp] : void 0))]
      }),
      sp = Fp.configure({
        dialect: "jsx ts",
        props: [ux.bb.add((xx => xx.isTop ? [fp] : void 0))]
      }, "typescript");
    let ap = xx => ({
      label: xx,
      type: "keyword"
    });
    const wp = "break case const continue default delete export extends false finally in instanceof let new return static super switch this throw true typeof var yield".split(" ").map(ap),
      Np = wp.concat(["declare", "implements", "private", "protected", "public"].map(ap));

    function lp() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        px = xx.jsx ? xx.typescript ? sp : kp : xx.typescript ? zp : Fp,
        gx = xx.typescript ? jx.concat(Np) : Ex.concat(wp);
      return new ux.k(px, [Fp.data.of({
        autocomplete: (0, mx.l)(Up, (0, mx.j)(gx))
      }), Fp.data.of({
        autocomplete: bp
      }), xx.jsx ? vp : []])
    }

    function Ip(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xx.length;
      for (let Zx = null === px || void 0 === px ? void 0 : px.firstChild; Zx; Zx = Zx.nextSibling)
        if ("JSXIdentifier" == Zx.name || "JSXBuiltin" == Zx.name || "JSXNamespacedName" == Zx.name || "JSXMemberExpression" == Zx.name) return xx.sliceString(Zx.from, Math.min(Zx.to, gx));
      return ""
    }
    const cp = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      vp = rx.j.inputHandler.of(((xx, px, gx, Zx, Px) => {
        if ((cp ? xx.composing : xx.compositionStarted) || xx.state.readOnly || px != gx || ">" != Zx && "/" != Zx || !Fp.isActiveAt(xx.state, px, -1)) return !1;
        let Ux = Px(),
          {
            state: bx
          } = Ux,
          Fx = bx.changeByRange((xx => {
            var px;
            let gx, {
                head: Px
              } = xx,
              Ux = (0, ux.gb)(bx).resolveInner(Px - 1, -1);
            if ("JSXStartTag" == Ux.name && (Ux = Ux.parent), bx.doc.sliceString(Px - 1, Px) != Zx || "JSXAttributeValue" == Ux.name && Ux.to > Px);
            else {
              if (">" == Zx && "JSXFragmentTag" == Ux.name) return {
                range: xx,
                changes: {
                  from: Px,
                  insert: "</>"
                }
              };
              if ("/" == Zx && "JSXStartCloseTag" == Ux.name) {
                let xx = Ux.parent,
                  Zx = xx.parent;
                if (Zx && xx.from == Px - 2 && ((gx = Ip(bx.doc, Zx.firstChild, Px)) || "JSXFragmentTag" == (null === (px = Zx.firstChild) || void 0 === px ? void 0 : px.name))) {
                  let xx = `${gx}>`;
                  return {
                    range: ix.l.cursor(Px + xx.length, -1),
                    changes: {
                      from: Px,
                      insert: xx
                    }
                  }
                }
              } else if (">" == Zx) {
                let px = function(xx) {
                  for (;;) {
                    if ("JSXOpenTag" == xx.name || "JSXSelfClosingTag" == xx.name || "JSXFragmentTag" == xx.name) return xx;
                    if ("JSXEscape" == xx.name || !xx.parent) return null;
                    xx = xx.parent
                  }
                }(Ux);
                if (px && "JSXOpenTag" == px.name && !/^\/?>|^<\//.test(bx.doc.sliceString(Px, Px + 2)) && (gx = Ip(bx.doc, px, Px))) return {
                  range: xx,
                  changes: {
                    from: Px,
                    insert: `</${gx}>`
                  }
                }
              }
            }
            return {
              range: xx
            }
          }));
        return !Fx.changes.empty && (xx.dispatch([Ux, bx.update(Fx, {
          userEvent: "input.complete",
          scrollIntoView: !0
        })]), !0)
      }))
  },
  56608: (xx, px, gx) => {
    gx.d(px, {
      B: () => Vx,
      D: () => Gx,
      E: () => vp,
      F: () => Ex,
      J: () => zp,
      K: () => mx,
      O: () => cx,
      Q: () => ex,
      T: () => yx,
      U: () => Jx,
      V: () => ix,
      W: () => Xx,
      Z: () => Bx,
      ab: () => Mp,
      b: () => Yp,
      bb: () => sx,
      db: () => op,
      eb: () => Ix,
      f: () => Dx,
      gb: () => lx,
      h: () => Nx,
      k: () => Cx,
      n: () => Wp,
      r: () => Sx,
      v: () => Cp,
      z: () => kx
    });
    var Zx, Px = gx(56617),
      Ux = gx(56585),
      bx = gx(56594),
      Fx = gx(56620),
      fx = gx(56599);
    const zx = new Px.k;

    function kx(xx) {
      return Ux.p.define({
        combine: xx ? px => px.concat(xx) : void 0
      })
    }
    const sx = new Px.k;
    class ax {
      constructor(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this.data = xx, this.name = Zx, Ux.n.prototype.hasOwnProperty("tree") || Object.defineProperty(Ux.n.prototype, "tree", {
          get() {
            return lx(this)
          }
        }), this.parser = px, this.extension = [Tx.of(this), Ux.n.languageData.of(((xx, px, gx) => {
          let Zx = wx(xx, px, gx),
            Px = Zx.type.prop(zx);
          if (!Px) return [];
          let Ux = xx.facet(Px),
            bx = Zx.type.prop(sx);
          if (bx) {
            let Px = Zx.resolve(px - Zx.from, gx);
            for (let px of bx)
              if (px.test(Px, xx)) {
                let gx = xx.facet(px.facet);
                return "replace" == px.type ? gx : gx.concat(Ux)
              }
          }
          return Ux
        }))].concat(gx)
      }
      isActiveAt(xx, px) {
        return wx(xx, px, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1).type.prop(zx) == this.data
      }
      findRegions(xx) {
        let px = xx.facet(Tx);
        if ((null === px || void 0 === px ? void 0 : px.data) == this.data) return [{
          from: 0,
          to: xx.doc.length
        }];
        if (!px || !px.allowsNesting) return [];
        let gx = [],
          Zx = (xx, px) => {
            if (xx.prop(zx) == this.data) return void gx.push({
              from: px,
              to: px + xx.length
            });
            let Ux = xx.prop(Px.k.mounted);
            if (Ux) {
              if (Ux.tree.prop(zx) == this.data) {
                if (Ux.overlay)
                  for (let xx of Ux.overlay) gx.push({
                    from: xx.from + px,
                    to: xx.to + px
                  });
                else gx.push({
                  from: px,
                  to: px + xx.length
                });
                return
              }
              if (Ux.overlay) {
                let xx = gx.length;
                if (Zx(Ux.tree, Ux.overlay[0].from + px), gx.length > xx) return
              }
            }
            for (let gx = 0; gx < xx.children.length; gx++) {
              let Ux = xx.children[gx];
              Ux instanceof Px.x && Zx(Ux, xx.positions[gx] + px)
            }
          };
        return Zx(lx(xx), 0), gx
      }
      get allowsNesting() {
        return !0
      }
    }

    function wx(xx, px, gx) {
      let Zx = xx.facet(Tx),
        Ux = lx(xx).topNode;
      if (!Zx || Zx.allowsNesting)
        for (let bx = Ux; bx; bx = bx.enter(px, gx, Px.h.ExcludeBuffers | Px.h.EnterBracketed)) bx.type.isTop && (Ux = bx);
      return Ux
    }
    ax.setState = Ux.D.define();
    class Nx extends ax {
      constructor(xx, px, gx) {
        super(xx, px, [], gx), this.parser = px
      }
      static define(xx) {
        let px = kx(xx.languageData);
        return new Nx(px, xx.parser.configure({
          props: [zx.add((xx => xx.isTop ? px : void 0))]
        }), xx.name)
      }
      configure(xx, px) {
        return new Nx(this.data, this.parser.configure(xx), px || this.name)
      }
      get allowsNesting() {
        return this.parser.hasWrappers()
      }
    }

    function lx(xx) {
      let px = xx.field(ax.state, !1);
      return px ? px.tree : Px.x.empty
    }

    function Ix(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx.doc.length;
      var gx;
      return (null === (gx = xx.field(ax.state, !1)) || void 0 === gx ? void 0 : gx.context.isDone(px)) || !1
    }

    function cx(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx.viewport.to,
        gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        Zx = function(xx, px) {
          let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
          var Zx;
          let Px = null === (Zx = xx.field(ax.state, !1)) || void 0 === Zx ? void 0 : Zx.context;
          if (!Px) return null;
          let Ux = Px.viewport;
          Px.updateViewport({
            from: 0,
            to: px
          });
          let bx = Px.isDone(px) || Px.work(gx, px) ? Px.tree : null;
          return Px.updateViewport(Ux), bx
        }(xx.state, px, gx);
      return Zx != lx(xx.state) && xx.dispatch({}), !!Zx
    }
    class vx {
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
      read(xx, px) {
        let gx = this.cursorPos - this.string.length;
        return xx < gx || px >= this.cursorPos ? this.doc.sliceString(xx, px) : this.string.slice(xx - gx, px - gx)
      }
    }
    let dx = null;
    class Yx {
      constructor(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          Zx = arguments.length > 3 ? arguments[3] : void 0,
          Px = arguments.length > 4 ? arguments[4] : void 0,
          Ux = arguments.length > 5 ? arguments[5] : void 0,
          bx = arguments.length > 6 ? arguments[6] : void 0,
          Fx = arguments.length > 7 ? arguments[7] : void 0;
        this.parser = xx, this.state = px, this.fragments = gx, this.tree = Zx, this.treeLen = Px, this.viewport = Ux, this.skipped = bx, this.scheduleOn = Fx, this.parse = null, this.tempSkipped = []
      }
      static create(xx, px, gx) {
        return new Yx(xx, px, [], Px.x.empty, 0, gx, [], null)
      }
      startParse() {
        return this.parser.startParse(new vx(this.state.doc), this.fragments)
      }
      work(xx, px) {
        return null != px && px >= this.state.doc.length && (px = void 0), this.tree != Px.x.empty && this.isDone(null !== px && void 0 !== px ? px : this.state.doc.length) ? (this.takeTree(), !0) : this.withContext((() => {
          var gx;
          if ("number" == typeof xx) {
            let px = Date.now() + xx;
            xx = () => Date.now() > px
          }
          for (this.parse || (this.parse = this.startParse()), null != px && (null == this.parse.stoppedAt || this.parse.stoppedAt > px) && px < this.state.doc.length && this.parse.stopAt(px);;) {
            let Zx = this.parse.advance();
            if (Zx) {
              if (this.fragments = this.withoutTempSkipped(Px.v.addTree(Zx, this.fragments, null != this.parse.stoppedAt)), this.treeLen = null !== (gx = this.parse.stoppedAt) && void 0 !== gx ? gx : this.state.doc.length, this.tree = Zx, this.parse = null, !(this.treeLen < (null !== px && void 0 !== px ? px : this.state.doc.length))) return !0;
              this.parse = this.startParse()
            }
            if (xx()) return !1
          }
        }))
      }
      takeTree() {
        let xx, px;
        this.parse && (xx = this.parse.parsedPos) >= this.treeLen && ((null == this.parse.stoppedAt || this.parse.stoppedAt > xx) && this.parse.stopAt(xx), this.withContext((() => {
          for (; !(px = this.parse.advance()););
        })), this.treeLen = xx, this.tree = px, this.fragments = this.withoutTempSkipped(Px.v.addTree(this.tree, this.fragments, !0)), this.parse = null)
      }
      withContext(xx) {
        let px = dx;
        dx = this;
        try {
          return xx()
        } finally {
          dx = px
        }
      }
      withoutTempSkipped(xx) {
        for (let px; px = this.tempSkipped.pop();) xx = qx(xx, px.from, px.to);
        return xx
      }
      changes(xx, px) {
        let {
          fragments: gx,
          tree: Zx,
          treeLen: Ux,
          viewport: bx,
          skipped: Fx
        } = this;
        if (this.takeTree(), !xx.empty) {
          let px = [];
          if (xx.iterChangedRanges(((xx, gx, Zx, Px) => px.push({
              fromA: xx,
              toA: gx,
              fromB: Zx,
              toB: Px
            }))), gx = Px.v.applyChanges(gx, px), Zx = Px.x.empty, Ux = 0, bx = {
              from: xx.mapPos(bx.from, -1),
              to: xx.mapPos(bx.to, 1)
            }, this.skipped.length) {
            Fx = [];
            for (let px of this.skipped) {
              let gx = xx.mapPos(px.from, 1),
                Zx = xx.mapPos(px.to, -1);
              gx < Zx && Fx.push({
                from: gx,
                to: Zx
              })
            }
          }
        }
        return new Yx(this.parser, px, gx, Zx, Ux, bx, Fx, this.scheduleOn)
      }
      updateViewport(xx) {
        if (this.viewport.from == xx.from && this.viewport.to == xx.to) return !1;
        this.viewport = xx;
        let px = this.skipped.length;
        for (let gx = 0; gx < this.skipped.length; gx++) {
          let {
            from: px,
            to: Zx
          } = this.skipped[gx];
          px < xx.to && Zx > xx.from && (this.fragments = qx(this.fragments, px, Zx), this.skipped.splice(gx--, 1))
        }
        return !(this.skipped.length >= px) && (this.reset(), !0)
      }
      reset() {
        this.parse && (this.takeTree(), this.parse = null)
      }
      skipUntilInView(xx, px) {
        this.skipped.push({
          from: xx,
          to: px
        })
      }
      static getSkippingParser(xx) {
        return new class extends Px.t {
          createParse(px, gx, Zx) {
            let Ux = Zx[0].from,
              bx = Zx[Zx.length - 1].to;
            return {
              parsedPos: Ux,
              advance() {
                let px = dx;
                if (px) {
                  for (let xx of Zx) px.tempSkipped.push(xx);
                  xx && (px.scheduleOn = px.scheduleOn ? Promise.all([px.scheduleOn, xx]) : xx)
                }
                return this.parsedPos = bx, new Px.x(Px.q.none, [], [], bx - Ux)
              },
              stoppedAt: null,
              stopAt() {}
            }
          }
        }
      }
      isDone(xx) {
        xx = Math.min(xx, this.state.doc.length);
        let px = this.fragments;
        return this.treeLen >= xx && px.length && 0 == px[0].from && px[0].to >= xx
      }
      static get() {
        return dx
      }
    }

    function qx(xx, px, gx) {
      return Px.v.applyChanges(xx, [{
        fromA: px,
        toA: gx,
        fromB: px,
        toB: gx
      }])
    }
    class hx {
      constructor(xx) {
        this.context = xx, this.tree = xx.tree
      }
      apply(xx) {
        if (!xx.docChanged && this.tree == this.context.tree) return this;
        let px = this.context.changes(xx.changes, xx.state),
          gx = this.context.treeLen == xx.startState.doc.length ? void 0 : Math.max(xx.changes.mapPos(this.context.treeLen), px.viewport.to);
        return px.work(20, gx) || px.takeTree(), new hx(px)
      }
      static init(xx) {
        let px = Math.min(3e3, xx.doc.length),
          gx = Yx.create(xx.facet(Tx).parser, xx, {
            from: 0,
            to: px
          });
        return gx.work(20, px) || gx.takeTree(), new hx(gx)
      }
    }
    ax.state = Ux.F.define({
      create: hx.init,
      update(xx, px) {
        for (let gx of px.effects)
          if (gx.is(ax.setState)) return gx.value;
        return px.startState.facet(Tx) != px.state.facet(Tx) ? hx.init(px.state) : xx.apply(px)
      }
    });
    let nx = xx => {
      let px = setTimeout((() => xx()), 500);
      return () => clearTimeout(px)
    };
    "undefined" != typeof requestIdleCallback && (nx = xx => {
      let px = -1,
        gx = setTimeout((() => {
          px = requestIdleCallback(xx, {
            timeout: 400
          })
        }), 100);
      return () => px < 0 ? clearTimeout(gx) : cancelIdleCallback(px)
    });
    const ox = "undefined" != typeof navigator && (null === (Zx = navigator.scheduling) || void 0 === Zx ? void 0 : Zx.isInputPending) ? () => navigator.scheduling.isInputPending() : null,
      Lx = bx.n.fromClass(class {
        constructor(xx) {
          this.view = xx, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork()
        }
        update(xx) {
          let px = this.view.state.field(ax.state).context;
          (px.updateViewport(xx.view.viewport) || this.view.viewport.to > px.treeLen) && this.scheduleWork(), (xx.docChanged || xx.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(px)
        }
        scheduleWork() {
          if (this.working) return;
          let {
            state: xx
          } = this.view, px = xx.field(ax.state);
          px.tree == px.context.tree && px.context.isDone(xx.doc.length) || (this.working = nx(this.work))
        }
        work(xx) {
          this.working = null;
          let px = Date.now();
          if (this.chunkEnd < px && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = px + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return;
          let {
            state: gx,
            viewport: {
              to: Zx
            }
          } = this.view, Px = gx.field(ax.state);
          if (Px.tree == Px.context.tree && Px.context.isDone(Zx + 1e5)) return;
          let Ux = Date.now() + Math.min(this.chunkBudget, 100, xx && !ox ? Math.max(25, xx.timeRemaining() - 5) : 1e9),
            bx = Px.context.treeLen < Zx && gx.doc.length > Zx + 1e3,
            Fx = Px.context.work((() => ox && ox() || Date.now() > Ux), Zx + (bx ? 0 : 1e5));
          this.chunkBudget -= Date.now() - px, (Fx || this.chunkBudget <= 0) && (Px.context.takeTree(), this.view.dispatch({
            effects: ax.setState.of(new hx(Px.context))
          })), this.chunkBudget > 0 && (!Fx || bx) && this.scheduleWork(), this.checkAsyncSchedule(Px.context)
        }
        checkAsyncSchedule(xx) {
          xx.scheduleOn && (this.workScheduled++, xx.scheduleOn.then((() => this.scheduleWork())).catch((xx => (0, bx.T)(this.view.state, xx))).then((() => this.workScheduled--)), xx.scheduleOn = null)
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
      Tx = Ux.p.define({
        combine: xx => xx.length ? xx[0] : null,
        enables: xx => [ax.state, Lx, bx.j.contentAttributes.compute([xx], (px => {
          let gx = px.facet(xx);
          return gx && gx.name ? {
            "data-language": gx.name
          } : {}
        }))]
      });
    class Cx {
      constructor(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        this.language = xx, this.support = px, this.extension = [xx, px]
      }
    }
    const Hx = Ux.p.define(),
      Bx = Ux.p.define({
        combine: xx => {
          if (!xx.length) return "  ";
          let px = xx[0];
          if (!px || /\S/.test(px) || Array.from(px).some((xx => xx != px[0]))) throw new Error("Invalid indent unit: " + JSON.stringify(xx[0]));
          return px
        }
      });

    function ex(xx) {
      let px = xx.facet(Bx);
      return 9 == px.charCodeAt(0) ? xx.tabSize * px.length : px.length
    }

    function Xx(xx, px) {
      let gx = "",
        Zx = xx.tabSize,
        Px = xx.facet(Bx)[0];
      if ("\t" == Px) {
        for (; px >= Zx;) gx += "\t", px -= Zx;
        Px = " "
      }
      for (let Ux = 0; Ux < px; Ux++) gx += Px;
      return gx
    }

    function yx(xx, px) {
      xx instanceof Ux.n && (xx = new Dx(xx));
      for (let Zx of xx.state.facet(Hx)) {
        let gx = Zx(xx, px);
        if (void 0 !== gx) return gx
      }
      let gx = lx(xx.state);
      return gx.length >= px ? function(xx, px, gx) {
        let Zx = px.resolveStack(gx),
          Px = px.resolveInner(gx, -1).resolve(gx, 0).enterUnfinishedNodesBefore(gx);
        if (Px != Zx.node) {
          let xx = [];
          for (let px = Px; px && !(px.from < Zx.node.from || px.to > Zx.node.to || px.from == Zx.node.from && px.type == Zx.node.type); px = px.parent) xx.push(px);
          for (let px = xx.length - 1; px >= 0; px--) Zx = {
            node: xx[px],
            next: Zx
          }
        }
        return Qx(Zx, xx, gx)
      }(xx, gx, px) : null
    }
    class Dx {
      constructor(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.state = xx, this.options = px, this.unit = ex(xx)
      }
      lineAt(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          gx = this.state.doc.lineAt(xx),
          {
            simulateBreak: Zx,
            simulateDoubleBreak: Px
          } = this.options;
        return null != Zx && Zx >= gx.from && Zx <= gx.to ? Px && Zx == xx ? {
          text: "",
          from: xx
        } : (px < 0 ? Zx < xx : Zx <= xx) ? {
          text: gx.text.slice(Zx - gx.from),
          from: Zx
        } : {
          text: gx.text.slice(0, Zx - gx.from),
          from: gx.from
        } : gx
      }
      textAfterPos(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        if (this.options.simulateDoubleBreak && xx == this.options.simulateBreak) return "";
        let {
          text: gx,
          from: Zx
        } = this.lineAt(xx, px);
        return gx.slice(xx - Zx, Math.min(gx.length, xx + 100 - Zx))
      }
      column(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: gx,
            from: Zx
          } = this.lineAt(xx, px),
          Px = this.countColumn(gx, xx - Zx),
          Ux = this.options.overrideIndentation ? this.options.overrideIndentation(Zx) : -1;
        return Ux > -1 && (Px += Ux - this.countColumn(gx, gx.search(/\S|$/))), Px
      }
      countColumn(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx.length;
        return (0, Ux.X)(xx, this.state.tabSize, px)
      }
      lineIndent(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: gx,
            from: Zx
          } = this.lineAt(xx, px),
          Px = this.options.overrideIndentation;
        if (Px) {
          let xx = Px(Zx);
          if (xx > -1) return xx
        }
        return this.countColumn(gx, gx.search(/\S|$/))
      }
      get simulatedBreak() {
        return this.options.simulateBreak || null
      }
    }
    const Jx = new Px.k;

    function Qx(xx, px, gx) {
      for (let Zx = xx; Zx; Zx = Zx.next) {
        let xx = Kx(Zx.node);
        if (xx) return xx(tx.create(px, gx, Zx))
      }
      return 0
    }

    function Kx(xx) {
      let px = xx.type.prop(Jx);
      if (px) return px;
      let gx, Zx = xx.firstChild;
      if (Zx && (gx = Zx.type.prop(Px.k.closedBy))) {
        let px = xx.lastChild,
          Zx = px && gx.indexOf(px.name) > -1;
        return xx => Mx(xx, !0, 1, void 0, Zx && ! function(xx) {
          return xx.pos == xx.options.simulateBreak && xx.options.simulateDoubleBreak
        }(xx) ? px.from : void 0)
      }
      return null == xx.parent ? Wx : null
    }

    function Wx() {
      return 0
    }
    class tx extends Dx {
      constructor(xx, px, gx) {
        super(xx.state, xx.options), this.base = xx, this.pos = px, this.context = gx
      }
      get node() {
        return this.context.node
      }
      static create(xx, px, gx) {
        return new tx(xx, px, gx)
      }
      get textAfter() {
        return this.textAfterPos(this.pos)
      }
      get baseIndent() {
        return this.baseIndentFor(this.node)
      }
      baseIndentFor(xx) {
        let px = this.state.doc.lineAt(xx.from);
        for (;;) {
          let gx = xx.resolve(px.from);
          for (; gx.parent && gx.parent.from == gx.from;) gx = gx.parent;
          if (Ox(gx, xx)) break;
          px = this.state.doc.lineAt(gx.from)
        }
        return this.lineIndent(px.from)
      }
      continue () {
        return Qx(this.context.next, this.base, this.pos)
      }
    }

    function Ox(xx, px) {
      for (let gx = px; gx; gx = gx.parent)
        if (xx == gx) return !0;
      return !1
    }

    function Vx(xx) {
      let {
        closing: px,
        align: gx = !0,
        units: Zx = 1
      } = xx;
      return xx => Mx(xx, gx, Zx, px)
    }

    function Mx(xx, px, gx, Zx, Px) {
      let Ux = xx.textAfter,
        bx = Ux.match(/^\s*/)[0].length,
        Fx = Zx && Ux.slice(bx, bx + Zx.length) == Zx || Px == xx.pos + bx,
        fx = px ? function(xx) {
          let px = xx.node,
            gx = px.childAfter(px.from),
            Zx = px.lastChild;
          if (!gx) return null;
          let Px = xx.options.simulateBreak,
            Ux = xx.state.doc.lineAt(gx.from),
            bx = null == Px || Px <= Ux.from ? Ux.to : Math.min(Ux.to, Px);
          for (let Fx = gx.to;;) {
            let xx = px.childAfter(Fx);
            if (!xx || xx == Zx) return null;
            if (!xx.type.isSkipped) {
              if (xx.from >= bx) return null;
              let px = /^ */.exec(Ux.text.slice(gx.to - Ux.from))[0].length;
              return {
                from: gx.from,
                to: gx.to + px
              }
            }
            Fx = xx.to
          }
        }(xx) : null;
      return fx ? Fx ? xx.column(fx.from) : xx.column(fx.to) : xx.baseIndent + (Fx ? 0 : xx.unit * gx)
    }
    const Gx = xx => xx.baseIndent;

    function Sx() {
      let {
        except: xx,
        units: px = 1
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return gx => {
        let Zx = xx && xx.test(gx.textAfter);
        return gx.baseIndent + (Zx ? 0 : px * gx.unit)
      }
    }
    const ux = 200;

    function ix() {
      return Ux.n.transactionFilter.of((xx => {
        if (!xx.docChanged || !xx.isUserEvent("input.type") && !xx.isUserEvent("input.complete")) return xx;
        let px = xx.startState.languageDataAt("indentOnInput", xx.startState.selection.main.head);
        if (!px.length) return xx;
        let gx = xx.newDoc,
          {
            head: Zx
          } = xx.newSelection.main,
          Px = gx.lineAt(Zx);
        if (Zx > Px.from + ux) return xx;
        let Ux = gx.sliceString(Px.from, Zx);
        if (!px.some((xx => xx.test(Ux)))) return xx;
        let {
          state: bx
        } = xx, Fx = -1, fx = [];
        for (let {
            head: zx
          }
          of bx.selection.hI) {
          let xx = bx.doc.lineAt(zx);
          if (xx.from == Fx) continue;
          Fx = xx.from;
          let px = yx(bx, xx.from);
          if (null == px) continue;
          let gx = /^\s*/.exec(xx.text)[0],
            Zx = Xx(bx, px);
          gx != Zx && fx.push({
            from: xx.from,
            to: xx.from + gx.length,
            insert: Zx
          })
        }
        return fx.length ? [xx, {
          changes: fx,
          sequential: !0
        }] : xx
      }))
    }
    const rx = Ux.p.define(),
      mx = new Px.k;

    function Ex(xx) {
      let px = xx.firstChild,
        gx = xx.lastChild;
      return px && px.to < gx.from ? {
        from: px.to,
        to: gx.type.isError ? xx.to : gx.from
      } : null
    }

    function jx(xx) {
      let px = xx.lastChild;
      return px && px.to == xx.to && px.type.isError
    }

    function Rx(xx, px, gx) {
      for (let Zx of xx.facet(rx)) {
        let Px = Zx(xx, px, gx);
        if (Px) return Px
      }
      return function(xx, px, gx) {
        let Zx = lx(xx);
        if (Zx.length < gx) return null;
        let Px = null;
        for (let Ux = Zx.resolveStack(gx, 1); Ux; Ux = Ux.next) {
          let bx = Ux.node;
          if (bx.to <= gx || bx.from > gx) continue;
          if (Px && bx.from < px) break;
          let Fx = bx.type.prop(mx);
          if (Fx && (bx.to < Zx.length - 50 || Zx.length == xx.doc.length || !jx(bx))) {
            let Zx = Fx(bx, xx);
            Zx && Zx.from <= gx && Zx.from >= px && Zx.to > gx && (Px = Zx)
          }
        }
        return Px
      }(xx, px, gx)
    }

    function Ax(xx, px) {
      let gx = px.mapPos(xx.from, 1),
        Zx = px.mapPos(xx.to, -1);
      return gx >= Zx ? void 0 : {
        from: gx,
        to: Zx
      }
    }
    const xp = Ux.D.define({
        map: Ax
      }),
      pp = Ux.D.define({
        map: Ax
      });

    function gp(xx) {
      let px = [];
      for (let {
          head: gx
        }
        of xx.state.selection.hI) px.some((xx => xx.from <= gx && xx.to >= gx)) || px.push(xx.lineBlockAt(gx));
      return px
    }
    const Zp = Ux.F.define({
      create: () => bx.d.none,
      update(xx, px) {
        px.isUserEvent("delete") && px.changes.iterChangedRanges(((px, gx) => xx = Pp(xx, px, gx))), xx = xx.map(px.changes);
        for (let gx of px.effects)
          if (gx.is(xp) && !bp(xx, gx.value.from, gx.value.to)) {
            let {
              preparePlaceholder: Zx
            } = px.state.facet(sp), Px = Zx ? bx.d.replace({
              widget: new lp(Zx(px.state, gx.value))
            }) : Np;
            xx = xx.update({
              add: [Px.range(gx.value.from, gx.value.to)]
            })
          } else gx.is(pp) && (xx = xx.update({
            filter: (xx, px) => gx.value.from != xx || gx.value.to != px,
            filterFrom: gx.value.from,
            filterTo: gx.value.to
          }));
        return px.selection && (xx = Pp(xx, px.selection.main.head)), xx
      },
      provide: xx => bx.j.UZ.from(xx),
      toJSON(xx, px) {
        let gx = [];
        return xx.between(0, px.doc.length, ((xx, px) => {
          gx.push(xx, px)
        })), gx
      },
      fromJSON(xx) {
        if (!Array.isArray(xx) || xx.length % 2) throw new RangeError("Invalid JSON for fold state");
        let px = [];
        for (let gx = 0; gx < xx.length;) {
          let Zx = xx[gx++],
            Px = xx[gx++];
          if ("number" != typeof Zx || "number" != typeof Px) throw new RangeError("Invalid JSON for fold state");
          px.push(Np.range(Zx, Px))
        }
        return bx.d.set(px, !0)
      }
    });

    function Pp(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : px,
        Zx = !1;
      return xx.between(px, gx, ((xx, Px) => {
        xx < gx && Px > px && (Zx = !0)
      })), Zx ? xx.update({
        filterFrom: px,
        filterTo: gx,
        filter: (xx, Zx) => xx >= gx || Zx <= px
      }) : xx
    }

    function Up(xx, px, gx) {
      var Zx;
      let Px = null;
      return null === (Zx = xx.field(Zp, !1)) || void 0 === Zx || Zx.between(px, gx, ((xx, px) => {
        (!Px || Px.from > xx) && (Px = {
          from: xx,
          to: px
        })
      })), Px
    }

    function bp(xx, px, gx) {
      let Zx = !1;
      return xx.between(px, px, ((xx, Px) => {
        xx == px && Px == gx && (Zx = !0)
      })), Zx
    }

    function Fp(xx, px) {
      return xx.field(Zp, !1) ? px : px.concat(Ux.D.appendConfig.of(ap()))
    }

    function fp(xx, px) {
      let gx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
        Zx = xx.state.doc.lineAt(px.from).number,
        Px = xx.state.doc.lineAt(px.to).number;
      return bx.j.announce.of(`${xx.state.phrase(gx?"Folded lines":"Unfolded lines")} ${Zx} ${xx.state.phrase("to")} ${Px}.`)
    }
    const zp = [{
        key: "Ctrl-Shift-[",
        mac: "Cmd-Alt-[",
        run: xx => {
          for (let px of gp(xx)) {
            let gx = Rx(xx.state, px.from, px.to);
            if (gx) return xx.dispatch({
              effects: Fp(xx.state, [xp.of(gx), fp(xx, gx)])
            }), !0
          }
          return !1
        }
      }, {
        key: "Ctrl-Shift-]",
        mac: "Cmd-Alt-]",
        run: xx => {
          if (!xx.state.field(Zp, !1)) return !1;
          let px = [];
          for (let gx of gp(xx)) {
            let Zx = Up(xx.state, gx.from, gx.to);
            Zx && px.push(pp.of(Zx), fp(xx, Zx, !1))
          }
          return px.length && xx.dispatch({
            effects: px
          }), px.length > 0
        }
      }, {
        key: "Ctrl-Alt-[",
        run: xx => {
          let {
            state: px
          } = xx, gx = [];
          for (let Zx = 0; Zx < px.doc.length;) {
            let Px = xx.lineBlockAt(Zx),
              Ux = Rx(px, Px.from, Px.to);
            Ux && gx.push(xp.of(Ux)), Zx = (Ux ? xx.lineBlockAt(Ux.to) : Px).to + 1
          }
          return gx.length && xx.dispatch({
            effects: Fp(xx.state, gx)
          }), !!gx.length
        }
      }, {
        key: "Ctrl-Alt-]",
        run: xx => {
          let px = xx.state.field(Zp, !1);
          if (!px || !px.size) return !1;
          let gx = [];
          return px.between(0, xx.state.doc.length, ((xx, px) => {
            gx.push(pp.of({
              from: xx,
              to: px
            }))
          })), xx.dispatch({
            effects: gx
          }), !0
        }
      }],
      kp = {
        placeholderDOM: null,
        preparePlaceholder: null,
        placeholderText: "\u2026"
      },
      sp = Ux.p.define({
        combine: xx => (0, Ux.U)(xx, kp)
      });

    function ap(xx) {
      let px = [Zp, dp];
      return xx && px.push(sp.of(xx)), px
    }

    function wp(xx, px) {
      let {
        state: gx
      } = xx, Zx = gx.facet(sp), Px = px => {
        let gx = xx.lineBlockAt(xx.posAtDOM(px.target)),
          Zx = Up(xx.state, gx.from, gx.to);
        Zx && xx.dispatch({
          effects: pp.of(Zx)
        }), px.preventDefault()
      };
      if (Zx.placeholderDOM) return Zx.placeholderDOM(xx, Px, px);
      let Ux = document.createElement("span");
      return Ux.textContent = Zx.placeholderText, Ux.setAttribute("aria-label", gx.phrase("folded code")), Ux.title = gx.phrase("unfold"), Ux.className = "cm-foldPlaceholder", Ux.onclick = Px, Ux
    }
    const Np = bx.d.replace({
      widget: new class extends bx.o {
        toDOM(xx) {
          return wp(xx, null)
        }
      }
    });
    class lp extends bx.o {
      constructor(xx) {
        super(), this.value = xx
      }
      eq(xx) {
        return this.value == xx.value
      }
      toDOM(xx) {
        return wp(xx, this.value)
      }
    }
    const Ip = {
      openText: "\u2304",
      closedText: "\u203a",
      markerDOM: null,
      domEventHandlers: {},
      foldingChanged: () => !1
    };
    class cp extends bx.l {
      constructor(xx, px) {
        super(), this.config = xx, this.open = px
      }
      eq(xx) {
        return this.config == xx.config && this.open == xx.open
      }
      toDOM(xx) {
        if (this.config.markerDOM) return this.config.markerDOM(this.open);
        let px = document.createElement("span");
        return px.textContent = this.open ? this.config.openText : this.config.closedText, px.title = xx.state.phrase(this.open ? "Fold line" : "Unfold line"), px
      }
    }

    function vp() {
      let xx = {
          ...Ip,
          ...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
        },
        px = new cp(xx, !0),
        gx = new cp(xx, !1),
        Zx = bx.n.fromClass(class {
          constructor(xx) {
            this.from = xx.viewport.from, this.markers = this.buildMarkers(xx)
          }
          update(px) {
            (px.docChanged || px.viewportChanged || px.startState.facet(Tx) != px.state.facet(Tx) || px.startState.field(Zp, !1) != px.state.field(Zp, !1) || lx(px.startState) != lx(px.state) || xx.foldingChanged(px)) && (this.markers = this.buildMarkers(px.view))
          }
          buildMarkers(xx) {
            let Zx = new Ux.w;
            for (let Px of xx.viewportLineBlocks) {
              let Ux = Up(xx.state, Px.from, Px.to) ? gx : Rx(xx.state, Px.from, Px.to) ? px : null;
              Ux && Zx.add(Px.from, Px.from, Ux)
            }
            return Zx.finish()
          }
        }),
        {
          domEventHandlers: Px
        } = xx;
      return [Zx, (0, bx.E)({
        class: "cm-foldGutter",
        markers(xx) {
          var px;
          return (null === (px = xx.plugin(Zx)) || void 0 === px ? void 0 : px.markers) || Ux.y.empty
        },
        initialSpacer: () => new cp(xx, !1),
        domEventHandlers: {
          ...Px,
          click: (xx, px, gx) => {
            if (Px.click && Px.click(xx, px, gx)) return !0;
            let Zx = Up(xx.state, px.from, px.to);
            if (Zx) return xx.dispatch({
              effects: pp.of(Zx)
            }), !0;
            let Ux = Rx(xx.state, px.from, px.to);
            return !!Ux && (xx.dispatch({
              effects: xp.of(Ux)
            }), !0)
          }
        }
      }), ap()]
    }
    const dp = bx.j.baseTheme({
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
    class Yp {
      constructor(xx, px) {
        let gx;

        function Zx(xx) {
          let px = fx.b.newName();
          return (gx || (gx = Object.create(null)))["." + px] = xx, px
        }
        this.specs = xx;
        const Px = "string" == typeof px.all ? px.all : px.all ? Zx(px.all) : void 0,
          Ux = px.scope;
        this.scope = Ux instanceof ax ? xx => xx.prop(zx) == Ux.data : Ux ? xx => xx == Ux : void 0, this.style = (0, Fx.h)(xx.map((xx => ({
          tag: xx.tag,
          class: xx.class || Zx(Object.assign({}, xx, {
            tag: null
          }))
        }))), {
          all: Px
        }).style, this.module = gx ? new fx.b(gx) : null, this.themeType = px.themeType
      }
      static define(xx, px) {
        return new Yp(xx, px || {})
      }
    }
    const qp = Ux.p.define(),
      hp = Ux.p.define({
        combine: xx => xx.length ? [xx[0]] : null
      });

    function np(xx) {
      let px = xx.facet(qp);
      return px.length ? px : xx.facet(hp)
    }

    function op(xx, px) {
      let gx, Zx = [Tp];
      return xx instanceof Yp && (xx.module && Zx.push(bx.j.styleModule.of(xx.module)), gx = xx.themeType), (null === px || void 0 === px ? void 0 : px.fallback) ? Zx.push(hp.of(xx)) : gx ? Zx.push(qp.computeN([bx.j.darkTheme], (px => px.facet(bx.j.darkTheme) == ("dark" == gx) ? [xx] : []))) : Zx.push(qp.of(xx)), Zx
    }
    class Lp {
      constructor(xx) {
        this.markCache = Object.create(null), this.tree = lx(xx.state), this.UZ = this.buildDeco(xx, np(xx.state)), this.decoratedTo = xx.viewport.to
      }
      update(xx) {
        let px = lx(xx.state),
          gx = np(xx.state),
          Zx = gx != np(xx.startState),
          {
            viewport: Px
          } = xx.view,
          Ux = xx.changes.mapPos(this.decoratedTo, 1);
        px.length < Px.to && !Zx && px.type == this.tree.type && Ux >= Px.to ? (this.UZ = this.UZ.map(xx.changes), this.decoratedTo = Ux) : (px != this.tree || xx.viewportChanged || Zx) && (this.tree = px, this.UZ = this.buildDeco(xx.view, gx), this.decoratedTo = Px.to)
      }
      buildDeco(xx, px) {
        if (!px || !this.tree.length) return bx.d.none;
        let gx = new Ux.w;
        for (let {
            from: Zx,
            to: Px
          }
          of xx.Ogx)(0, Fx.c)(this.tree, px, ((xx, px, Zx) => {
          gx.add(xx, px, this.markCache[Zx] || (this.markCache[Zx] = bx.d.mark({
            class: Zx
          })))
        }), Zx, Px);
        return gx.finish()
      }
    }
    const Tp = Ux.v.high(bx.n.fromClass(Lp, {
        UZ: xx => xx.UZ
      })),
      Cp = Yp.define([{
        tag: Fx.j.meta,
        color: "#404740"
      }, {
        tag: Fx.j.link,
        textDecoration: "underline"
      }, {
        tag: Fx.j.heading,
        textDecoration: "underline",
        fontWeight: "bold"
      }, {
        tag: Fx.j.emphasis,
        fontStyle: "italic"
      }, {
        tag: Fx.j.strong,
        fontWeight: "bold"
      }, {
        tag: Fx.j.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: Fx.j.keyword,
        color: "#708"
      }, {
        tag: [Fx.j.atom, Fx.j.bool, Fx.j.url, Fx.j.contentSeparator, Fx.j.labelName],
        color: "#219"
      }, {
        tag: [Fx.j.literal, Fx.j.inserted],
        color: "#164"
      }, {
        tag: [Fx.j.string, Fx.j.deleted],
        color: "#a11"
      }, {
        tag: [Fx.j.regexp, Fx.j.escape, Fx.j.special(Fx.j.string)],
        color: "#e40"
      }, {
        tag: Fx.j.definition(Fx.j.variableName),
        color: "#00f"
      }, {
        tag: Fx.j.local(Fx.j.variableName),
        color: "#30a"
      }, {
        tag: [Fx.j.typeName, Fx.j.namespace],
        color: "#085"
      }, {
        tag: Fx.j.className,
        color: "#167"
      }, {
        tag: [Fx.j.special(Fx.j.variableName), Fx.j.macroName],
        color: "#256"
      }, {
        tag: Fx.j.definition(Fx.j.propertyName),
        color: "#00c"
      }, {
        tag: Fx.j.comment,
        color: "#940"
      }, {
        tag: Fx.j.invalid,
        color: "#f00"
      }]),
      Hp = bx.j.baseTheme({
        "&.cm-focused .cm-matchingBracket": {
          backgroundColor: "#328c8252"
        },
        "&.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#bb555544"
        }
      }),
      Bp = 1e4,
      ep = "()[]{}",
      Xp = Ux.p.define({
        combine: xx => (0, Ux.U)(xx, {
          afterCursor: !0,
          brackets: ep,
          maxScanDistance: Bp,
          renderMatch: Jp
        })
      }),
      yp = bx.d.mark({
        class: "cm-matchingBracket"
      }),
      Dp = bx.d.mark({
        class: "cm-nonmatchingBracket"
      });

    function Jp(xx) {
      let px = [],
        gx = xx.matched ? yp : Dp;
      return px.push(gx.range(xx.start.from, xx.start.to)), xx.end && px.push(gx.range(xx.end.from, xx.end.to)), px
    }

    function Qp(xx) {
      let px = [],
        gx = xx.facet(Xp);
      for (let Zx of xx.selection.hI) {
        if (!Zx.empty) continue;
        let Px = Mp(xx, Zx.head, -1, gx) || Zx.head > 0 && Mp(xx, Zx.head - 1, 1, gx) || gx.afterCursor && (Mp(xx, Zx.head, 1, gx) || Zx.head < xx.doc.length && Mp(xx, Zx.head + 1, -1, gx));
        Px && (px = px.concat(gx.renderMatch(Px, xx)))
      }
      return bx.d.set(px, !0)
    }
    const Kp = [bx.n.fromClass(class {
      constructor(xx) {
        this.paused = !1, this.UZ = Qp(xx.state)
      }
      update(xx) {
        (xx.docChanged || xx.selectionSet || this.paused) && (xx.view.composing ? (this.UZ = this.UZ.map(xx.changes), this.paused = !0) : (this.UZ = Qp(xx.state), this.paused = !1))
      }
    }, {
      UZ: xx => xx.UZ
    }), Hp];

    function Wp() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Xp.of(xx), Kp]
    }
    const tp = new Px.k;

    function Op(xx, px, gx) {
      let Zx = xx.prop(px < 0 ? Px.k.openedBy : Px.k.closedBy);
      if (Zx) return Zx;
      if (1 == xx.name.length) {
        let Zx = gx.indexOf(xx.name);
        if (Zx > -1 && Zx % 2 == (px < 0 ? 1 : 0)) return [gx[Zx + px]]
      }
      return null
    }

    function Vp(xx) {
      let px = xx.type.prop(tp);
      return px ? px(xx.node) : xx
    }

    function Mp(xx, px, gx) {
      let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        Px = Zx.maxScanDistance || Bp,
        Ux = Zx.brackets || ep,
        bx = lx(xx),
        Fx = bx.resolveInner(px, gx);
      for (let fx = Fx; fx; fx = fx.parent) {
        let Zx = Op(fx.type, gx, Ux);
        if (Zx && fx.from < fx.to) {
          let Px = Vp(fx);
          if (Px && (gx > 0 ? px >= Px.from && px < Px.to : px > Px.from && px <= Px.to)) return Gp(xx, px, gx, fx, Px, Zx, Ux)
        }
      }
      return function(xx, px, gx, Zx, Px, Ux, bx) {
        if (gx < 0 ? !px : px == xx.doc.length) return null;
        let Fx = gx < 0 ? xx.sliceDoc(px - 1, px) : xx.sliceDoc(px, px + 1),
          fx = bx.indexOf(Fx);
        if (fx < 0 || fx % 2 == 0 != gx > 0) return null;
        let zx = {
            from: gx < 0 ? px - 1 : px,
            to: gx > 0 ? px + 1 : px
          },
          kx = xx.doc.iterRange(px, gx > 0 ? xx.doc.length : 0),
          sx = 0;
        for (let ax = 0; !kx.next().done && ax <= Ux;) {
          let xx = kx.value;
          gx < 0 && (ax += xx.length);
          let Ux = px + ax * gx;
          for (let px = gx > 0 ? 0 : xx.length - 1, Fx = gx > 0 ? xx.length : -1; px != Fx; px += gx) {
            let Fx = bx.indexOf(xx[px]);
            if (!(Fx < 0 || Zx.resolveInner(Ux + px, 1).type != Px))
              if (Fx % 2 == 0 == gx > 0) sx++;
              else {
                if (1 == sx) return {
                  start: zx,
                  end: {
                    from: Ux + px,
                    to: Ux + px + 1
                  },
                  matched: Fx >> 1 == fx >> 1
                };
                sx--
              }
          }
          gx > 0 && (ax += xx.length)
        }
        return kx.done ? {
          start: zx,
          matched: !1
        } : null
      }(xx, px, gx, bx, Fx.type, Px, Ux)
    }

    function Gp(xx, px, gx, Zx, Px, Ux, bx) {
      let Fx = Zx.parent,
        fx = {
          from: Px.from,
          to: Px.to
        },
        zx = 0,
        kx = null === Fx || void 0 === Fx ? void 0 : Fx.cursor();
      if (kx && (gx < 0 ? kx.childBefore(Zx.from) : kx.childAfter(Zx.to)))
        do {
          if (gx < 0 ? kx.to <= Zx.from : kx.from >= Zx.to) {
            if (0 == zx && Ux.indexOf(kx.type.name) > -1 && kx.from < kx.to) {
              let xx = Vp(kx);
              return {
                start: fx,
                end: xx ? {
                  from: xx.from,
                  to: xx.to
                } : void 0,
                matched: !0
              }
            }
            if (Op(kx.type, gx, bx)) zx++;
            else if (Op(kx.type, -gx, bx)) {
              if (0 == zx) {
                let xx = Vp(kx);
                return {
                  start: fx,
                  end: xx && xx.from < xx.to ? {
                    from: xx.from,
                    to: xx.to
                  } : void 0,
                  matched: !1
                }
              }
              zx--
            }
          }
        } while (gx < 0 ? kx.prevSibling() : kx.nextSibling());
      return {
        start: fx,
        matched: !1
      }
    }
    const Sp = Object.create(null),
      ip = [Px.q.none],
      rp = [],
      mp = Object.create(null),
      Ep = Object.create(null);
    for (let [Ap, xg] of [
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
      ]) Ep[Ap] = Rp(Sp, xg);

    function jp(xx, px) {
      rp.indexOf(xx) > -1 || (rp.push(xx), console.warn(px))
    }

    function Rp(xx, px) {
      let gx = [];
      for (let Px of px.split(" ")) {
        let px = [];
        for (let gx of Px.split(".")) {
          let Zx = xx[gx] || Fx.j[gx];
          Zx ? "function" == typeof Zx ? px.length ? px = px.map(Zx) : jp(gx, `Modifier ${gx} used at start of tag`) : px.length ? jp(gx, `Tag ${gx} used as modifier`) : px = Array.isArray(Zx) ? Zx : [Zx] : jp(gx, `Unknown highlighting tag ${gx}`)
        }
        for (let xx of px) gx.push(xx)
      }
      if (!gx.length) return 0;
      let Zx = px.replace(/ /g, "_"),
        Ux = Zx + " " + gx.map((xx => xx.id)),
        bx = mp[Ux];
      if (bx) return bx.id;
      let fx = mp[Ux] = Px.q.define({
        id: ip.length,
        name: Zx,
        props: [(0, Fx.e)({
          [Zx]: gx
        })]
      });
      return ip.push(fx), fx.id
    }
    bx.f.RTL, bx.f.LTR
  },
  56647: (xx, px, gx) => {
    gx.d(px, {
      d: () => dx,
      g: () => nx
    });
    var Zx = gx(56594),
      Px = gx(56585),
      Ux = gx(56603);
    class bx {
      constructor(xx, px, gx) {
        this.from = xx, this.to = px, this.diagnostic = gx
      }
    }
    class Fx {
      constructor(xx, px, gx) {
        this.diagnostics = xx, this.panel = px, this.selected = gx
      }
      static init(xx, px, gx) {
        let Ux = gx.facet(qx).markerFilter;
        Ux && (xx = Ux(xx, gx));
        let bx = xx.slice().sort(((xx, px) => xx.from - px.from || xx.to - px.to)),
          zx = new Px.w,
          kx = [],
          sx = 0,
          ax = gx.doc.iter(),
          wx = 0,
          Nx = gx.doc.length;
        for (let Px = 0;;) {
          let xx, px, gx = Px == bx.length ? null : bx[Px];
          if (!gx && !kx.length) break;
          if (kx.length) xx = sx, px = kx.reduce(((xx, px) => Math.min(xx, px.to)), gx && gx.from > xx ? gx.from : 1e8);
          else {
            if (xx = gx.from, xx > Nx) break;
            px = gx.to, kx.push(gx), Px++
          }
          for (; Px < bx.length;) {
            let gx = bx[Px];
            if (gx.from != xx || !(gx.to > gx.from || gx.to == xx)) {
              px = Math.min(gx.from, px);
              break
            }
            kx.push(gx), Px++, px = Math.min(gx.to, px)
          }
          px = Math.min(px, Nx);
          let Ux = !1;
          if (kx.some((gx => gx.from == xx && (gx.to == px || px == Nx))) && (Ux = xx == px, !Ux && px - xx < 10)) {
            let gx = xx - (wx + ax.value.length);
            gx > 0 && (ax.next(gx), wx = xx);
            for (let Zx = xx;;) {
              if (Zx >= px) {
                Ux = !0;
                break
              }
              if (!ax.lineBreak && wx + ax.value.length > Zx) break;
              Zx = wx + ax.value.length, wx += ax.value.length, ax.next()
            }
          }
          let Fx = Dx(kx);
          if (Ux) zx.add(xx, xx, Zx.d.widget({
            widget: new Tx(Fx),
            diagnostics: kx.slice()
          }));
          else {
            let gx = kx.reduce(((xx, px) => px.markClass ? xx + " " + px.markClass : xx), "");
            zx.add(xx, px, Zx.d.mark({
              class: "cm-lintRange cm-lintRange-" + Fx + gx,
              diagnostics: kx.slice(),
              inclusiveEnd: kx.some((xx => xx.to > px))
            }))
          }
          if (sx = px, sx == Nx) break;
          for (let Zx = 0; Zx < kx.length; Zx++) kx[Zx].to <= sx && kx.splice(Zx--, 1)
        }
        let lx = zx.finish();
        return new Fx(lx, px, fx(lx))
      }
    }

    function fx(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        Zx = null;
      return xx.between(gx, 1e9, ((xx, gx, Px) => {
        let {
          spec: Ux
        } = Px;
        if (!(px && Ux.diagnostics.indexOf(px) < 0))
          if (Zx) {
            if (Ux.diagnostics.indexOf(Zx.diagnostic) < 0) return !1;
            Zx = new bx(Zx.from, gx, Zx.diagnostic)
          } else Zx = new bx(xx, gx, px || Ux.diagnostics[0])
      })), Zx
    }

    function zx(xx, px) {
      let gx = px.pos,
        Zx = px.end || gx,
        Px = xx.state.facet(qx).hideOn(xx, gx, Zx);
      if (null != Px) return Px;
      let Ux = xx.startState.doc.lineAt(px.pos);
      return !(!xx.effects.some((xx => xx.is(sx))) && !xx.changes.touchesRange(Ux.from, Math.max(Ux.to, Zx)))
    }

    function kx(xx, px) {
      return xx.field(Nx, !1) ? px : px.concat(Px.D.appendConfig.of(Jx))
    }
    const sx = Px.D.define(),
      ax = Px.D.define(),
      wx = Px.D.define(),
      Nx = Px.F.define({
        create: () => new Fx(Zx.d.none, null, null),
        update(xx, px) {
          if (px.docChanged && xx.diagnostics.size) {
            let gx = xx.diagnostics.map(px.changes),
              Zx = null,
              Px = xx.panel;
            if (xx.selected) {
              let Px = px.changes.mapPos(xx.selected.from, 1);
              Zx = fx(gx, xx.selected.diagnostic, Px) || fx(gx, null, Px)
            }!gx.size && Px && px.state.facet(qx).autoPanel && (Px = null), xx = new Fx(gx, Px, Zx)
          }
          for (let gx of px.effects)
            if (gx.is(sx)) {
              let Zx = px.state.facet(qx).autoPanel ? gx.value.length ? Hx.open : null : xx.panel;
              xx = Fx.init(gx.value, Zx, px.state)
            } else gx.is(ax) ? xx = new Fx(xx.diagnostics, gx.value ? Hx.open : null, xx.selected) : gx.is(wx) && (xx = new Fx(xx.diagnostics, xx.panel, gx.value));
          return xx
        },
        provide: xx => [Zx.cb.from(xx, (xx => xx.panel)), Zx.j.UZ.from(xx, (xx => xx.diagnostics))]
      });
    const lx = Zx.d.mark({
      class: "cm-lintRange cm-lintRange-active"
    });

    function Ix(xx, px, gx) {
      let Zx, {
          diagnostics: Px
        } = xx.state.field(Nx),
        Ux = -1,
        bx = -1;
      Px.between(px - (gx < 0 ? 1 : 0), px + (gx > 0 ? 1 : 0), ((xx, Px, Fx) => {
        let {
          spec: fx
        } = Fx;
        if (px >= xx && px <= Px && (xx == Px || (px > xx || gx > 0) && (px < Px || gx < 0))) return Zx = fx.diagnostics, Ux = xx, bx = Px, !1
      }));
      let Fx = xx.state.facet(qx).tooltipFilter;
      return Zx && Fx && (Zx = Fx(Zx, xx.state)), Zx ? {
        pos: Ux,
        end: bx,
        above: xx.state.doc.lineAt(Ux).to < bx,
        create: () => ({
          dom: cx(xx, Zx)
        })
      } : null
    }

    function cx(xx, px) {
      return (0, Ux.e)("ul", {
        class: "cm-tooltip-lint"
      }, px.map((px => Lx(xx, px, !1))))
    }
    const vx = xx => {
        let px = xx.state.field(Nx, !1);
        return !(!px || !px.panel) && (xx.dispatch({
          effects: ax.of(!1)
        }), !0)
      },
      dx = [{
        key: "Mod-Shift-m",
        run: xx => {
          let px = xx.state.field(Nx, !1);
          px && px.panel || xx.dispatch({
            effects: kx(xx.state, [ax.of(!0)])
          });
          let gx = (0, Zx.z)(xx, Hx.open);
          return gx && gx.dom.querySelector(".cm-panel-lint ul").focus(), !0
        },
        preventDefault: !0
      }, {
        key: "F8",
        run: xx => {
          let px = xx.state.field(Nx, !1);
          if (!px) return !1;
          let gx = xx.state.selection.main,
            Zx = fx(px.diagnostics, null, gx.to + 1);
          return !(!Zx && (Zx = fx(px.diagnostics, null, 0), !Zx || Zx.from == gx.from && Zx.to == gx.to)) && (xx.dispatch({
            selection: {
              anchor: Zx.from,
              head: Zx.to
            },
            scrollIntoView: !0
          }), !0)
        }
      }],
      Yx = Zx.n.fromClass(class {
        constructor(xx) {
          this.view = xx, this.timeout = -1, this.set = !0;
          let {
            delay: px
          } = xx.state.facet(qx);
          this.lintTime = Date.now() + px, this.run = this.run.bind(this), this.timeout = setTimeout(this.run, px)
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
              sources: px
            } = xx.facet(qx);
            px.length && function(xx, px, gx) {
              let Zx = [],
                Px = -1;
              for (let Ux of xx) Ux.then((gx => {
                Zx.push(gx), clearTimeout(Px), Zx.length == xx.length ? px(Zx) : Px = setTimeout((() => px(Zx)), 200)
              }), gx)
            }(px.map((xx => Promise.resolve(xx(this.view)))), (px => {
              this.view.state.doc == xx.doc && this.view.dispatch(function(xx, px) {
                return {
                  effects: kx(xx, [sx.of(px)])
                }
              }(this.view.state, px.reduce(((xx, px) => xx.concat(px)))))
            }), (xx => {
              (0, Zx.T)(this.view.state, xx)
            }))
          }
        }
        update(xx) {
          let px = xx.state.facet(qx);
          (xx.docChanged || px != xx.startState.facet(qx) || px.needsRefresh && px.needsRefresh(xx)) && (this.lintTime = Date.now() + px.delay, this.set || (this.set = !0, this.timeout = setTimeout(this.run, px.delay)))
        }
        force() {
          this.set && (this.lintTime = Date.now(), this.run())
        }
        destroy() {
          clearTimeout(this.timeout)
        }
      });
    const qx = Px.p.define({
      combine: xx => ({
        sources: xx.map((xx => xx.source)).filter((xx => null != xx)),
        ...(0, Px.U)(xx.map((xx => xx.config)), {
          delay: 750,
          markerFilter: null,
          tooltipFilter: null,
          needsRefresh: null,
          hideOn: () => null
        }, {
          delay: Math.max,
          markerFilter: hx,
          tooltipFilter: hx,
          needsRefresh: (xx, px) => xx ? px ? gx => xx(gx) || px(gx) : xx : px,
          hideOn: (xx, px) => xx ? px ? (gx, Zx, Px) => xx(gx, Zx, Px) || px(gx, Zx, Px) : xx : px,
          autoPanel: (xx, px) => xx || px
        })
      })
    });

    function hx(xx, px) {
      return xx ? px ? (gx, Zx) => px(xx(gx, Zx), Zx) : xx : px
    }

    function nx(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return [qx.of({
        source: xx,
        config: px
      }), Yx, Jx]
    }

    function ox(xx) {
      let px = [];
      if (xx) xx: for (let {
          name: gx
        }
        of xx) {
        for (let xx = 0; xx < gx.length; xx++) {
          let Zx = gx[xx];
          if (/[a-zA-Z]/.test(Zx) && !px.some((xx => xx.toLowerCase() == Zx.toLowerCase()))) {
            px.push(Zx);
            continue xx
          }
        }
        px.push("")
      }
      return px
    }

    function Lx(xx, px, gx) {
      var Zx;
      let Px = gx ? ox(px.actions) : [];
      return (0, Ux.e)("li", {
        class: "cm-diagnostic cm-diagnostic-" + px.severity
      }, (0, Ux.e)("span", {
        class: "cm-diagnosticText"
      }, px.renderMessage ? px.renderMessage(xx) : px.message), null === (Zx = px.actions) || void 0 === Zx ? void 0 : Zx.map(((gx, Zx) => {
        let bx = !1,
          Fx = Zx => {
            if (Zx.preventDefault(), bx) return;
            bx = !0;
            let Px = fx(xx.state.field(Nx).diagnostics, px);
            Px && gx.apply(xx, Px.from, Px.to)
          },
          {
            name: zx
          } = gx,
          kx = Px[Zx] ? zx.indexOf(Px[Zx]) : -1,
          sx = kx < 0 ? zx : [zx.slice(0, kx), (0, Ux.e)("u", zx.slice(kx, kx + 1)), zx.slice(kx + 1)],
          ax = gx.markClass ? " " + gx.markClass : "";
        return (0, Ux.e)("button", {
          type: "button",
          class: "cm-diagnosticAction" + ax,
          onclick: Fx,
          onmousedown: Fx,
          "aria-label": ` Action: ${zx}${kx<0?"":` (access key "${Px[Zx]})"`}.`
        }, sx)
      })), px.source && (0, Ux.e)("div", {
        class: "cm-diagnosticSource"
      }, px.source))
    }
    class Tx extends Zx.o {
      constructor(xx) {
        super(), this.sev = xx
      }
      eq(xx) {
        return xx.sev == this.sev
      }
      toDOM() {
        return (0, Ux.e)("span", {
          class: "cm-lintPoint cm-lintPoint-" + this.sev
        })
      }
    }
    class Cx {
      constructor(xx, px) {
        this.diagnostic = px, this.id = "item_" + Math.floor(4294967295 * Math.random()).toString(16), this.dom = Lx(xx, px, !0), this.dom.id = this.id, this.dom.setAttribute("role", "option")
      }
    }
    class Hx {
      constructor(xx) {
        this.view = xx, this.items = [];
        this.list = (0, Ux.e)("ul", {
          tabIndex: 0,
          role: "listbox",
          "aria-label": this.view.state.phrase("Diagnostics"),
          onkeydown: px => {
            if (!(px.ctrlKey || px.altKey || px.metaKey)) {
              if (27 == px.keyCode) vx(this.view), this.view.focus();
              else if (38 == px.keyCode || 33 == px.keyCode) this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
              else if (40 == px.keyCode || 34 == px.keyCode) this.moveSelection((this.selectedIndex + 1) % this.items.length);
              else if (36 == px.keyCode) this.moveSelection(0);
              else if (35 == px.keyCode) this.moveSelection(this.items.length - 1);
              else if (13 == px.keyCode) this.view.focus();
              else {
                if (!(px.keyCode >= 65 && px.keyCode <= 90 && this.selectedIndex >= 0)) return;
                {
                  let {
                    diagnostic: gx
                  } = this.items[this.selectedIndex], Zx = ox(gx.actions);
                  for (let Px = 0; Px < Zx.length; Px++)
                    if (Zx[Px].toUpperCase().charCodeAt(0) == px.keyCode) {
                      let px = fx(this.view.state.field(Nx).diagnostics, gx);
                      px && gx.actions[Px].apply(xx, px.from, px.to)
                    }
                }
              }
              px.preventDefault()
            }
          },
          onclick: xx => {
            for (let px = 0; px < this.items.length; px++) this.items[px].dom.contains(xx.target) && this.moveSelection(px)
          }
        }), this.dom = (0, Ux.e)("div", {
          class: "cm-panel-lint"
        }, this.list, (0, Ux.e)("button", {
          type: "button",
          name: "close",
          "aria-label": this.view.state.phrase("close"),
          onclick: () => vx(this.view)
        }, "\xd7")), this.update()
      }
      get selectedIndex() {
        let xx = this.view.state.field(Nx).selected;
        if (!xx) return -1;
        for (let px = 0; px < this.items.length; px++)
          if (this.items[px].diagnostic == xx.diagnostic) return px;
        return -1
      }
      update() {
        let {
          diagnostics: xx,
          selected: px
        } = this.view.state.field(Nx), gx = 0, Zx = !1, Px = null, Ux = new Set;
        for (xx.between(0, this.view.state.doc.length, ((xx, bx, Fx) => {
            let {
              spec: fx
            } = Fx;
            for (let zx of fx.diagnostics) {
              if (Ux.has(zx)) continue;
              Ux.add(zx);
              let xx, bx = -1;
              for (let px = gx; px < this.items.length; px++)
                if (this.items[px].diagnostic == zx) {
                  bx = px;
                  break
                } bx < 0 ? (xx = new Cx(this.view, zx), this.items.splice(gx, 0, xx), Zx = !0) : (xx = this.items[bx], bx > gx && (this.items.splice(gx, bx - gx), Zx = !0)), px && xx.diagnostic == px.diagnostic ? xx.dom.hasAttribute("aria-selected") || (xx.dom.setAttribute("aria-selected", "true"), Px = xx) : xx.dom.hasAttribute("aria-selected") && xx.dom.removeAttribute("aria-selected"), gx++
            }
          })); gx < this.items.length && !(1 == this.items.length && this.items[0].diagnostic.from < 0);) Zx = !0, this.items.pop();
        0 == this.items.length && (this.items.push(new Cx(this.view, {
          from: -1,
          to: -1,
          severity: "info",
          message: this.view.state.phrase("No diagnostics")
        })), Zx = !0), Px ? (this.list.setAttribute("aria-activedescendant", Px.id), this.view.requestMeasure({
          key: this,
          read: () => ({
            sel: Px.dom.getBoundingClientRect(),
            panel: this.list.getBoundingClientRect()
          }),
          write: xx => {
            let {
              sel: px,
              panel: gx
            } = xx, Zx = gx.height / this.list.offsetHeight;
            px.top < gx.top ? this.list.scrollTop -= (gx.top - px.top) / Zx : px.bottom > gx.bottom && (this.list.scrollTop += (px.bottom - gx.bottom) / Zx)
          }
        })) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), Zx && this.sync()
      }
      sync() {
        let xx = this.list.firstChild;

        function px() {
          let px = xx;
          xx = px.nextSibling, px.remove()
        }
        for (let gx of this.items)
          if (gx.dom.parentNode == this.list) {
            for (; xx != gx.dom;) px();
            xx = gx.dom.nextSibling
          } else this.list.insertBefore(gx.dom, xx);
        for (; xx;) px()
      }
      moveSelection(xx) {
        if (this.selectedIndex < 0) return;
        let px = fx(this.view.state.field(Nx).diagnostics, this.items[xx].diagnostic);
        px && this.view.dispatch({
          selection: {
            anchor: px.from,
            head: px.to
          },
          scrollIntoView: !0,
          effects: wx.of(px)
        })
      }
      static open(xx) {
        return new Hx(xx)
      }
    }

    function Bx(xx) {
      return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(xx)}</svg>')`
    }

    function ex(xx) {
      return Bx(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${xx}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
    }
    const Xx = Zx.j.baseTheme({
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
        backgroundImage: ex("#d11")
      },
      ".cm-lintRange-warning": {
        backgroundImage: ex("orange")
      },
      ".cm-lintRange-info": {
        backgroundImage: ex("#999")
      },
      ".cm-lintRange-hint": {
        backgroundImage: ex("#66d")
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

    function yx(xx) {
      return "error" == xx ? 4 : "warning" == xx ? 3 : "info" == xx ? 2 : 1
    }

    function Dx(xx) {
      let px = "hint",
        gx = 1;
      for (let Zx of xx) {
        let xx = yx(Zx.severity);
        xx > gx && (gx = xx, px = Zx.severity)
      }
      return px
    }
    Zx.l;
    const Jx = [Nx, Zx.j.UZ.compute([Nx], (xx => {
      let {
        selected: px,
        panel: gx
      } = xx.field(Nx);
      return px && gx && px.from != px.to ? Zx.d.set([lx.range(px.from, px.to)]) : Zx.d.none
    })), (0, Zx.N)(Ix, {
      hideOn: zx
    }), Xx]
  },
  56642: (xx, px, gx) => {
    gx.d(px, {
      e: () => Rx,
      g: () => cx,
      k: () => Ax
    });
    var Zx = gx(56594),
      Px = gx(56585),
      Ux = gx(56603);
    const bx = "function" == typeof String.prototype.normalize ? xx => xx.normalize("NFKD") : xx => xx;
    class Fx {
      constructor(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xx.length,
          Px = arguments.length > 4 ? arguments[4] : void 0,
          Ux = arguments.length > 5 ? arguments[5] : void 0;
        this.test = Ux, this.value = {
          from: 0,
          to: 0
        }, this.done = !1, this.matches = [], this.buffer = "", this.bufferPos = 0, this.iter = xx.iterRange(gx, Zx), this.bufferStart = gx, this.normalize = Px ? xx => Px(bx(xx)) : bx, this.query = this.normalize(px)
      }
      peek() {
        if (this.bufferPos == this.buffer.length) {
          if (this.bufferStart += this.buffer.length, this.iter.next(), this.iter.done) return -1;
          this.bufferPos = 0, this.buffer = this.iter.value
        }
        return (0, Px.O)(this.buffer, this.bufferPos)
      }
      next() {
        for (; this.matches.length;) this.matches.pop();
        return this.nextOverlapping()
      }
      nextOverlapping() {
        for (;;) {
          let xx = this.peek();
          if (xx < 0) return this.done = !0, this;
          let px = (0, Px.$)(xx),
            gx = this.bufferStart + this.bufferPos;
          this.bufferPos += (0, Px.Q)(xx);
          let Zx = this.normalize(px);
          if (Zx.length)
            for (let Px = 0, Ux = gx;; Px++) {
              let xx = Zx.charCodeAt(Px),
                bx = this.match(xx, Ux, this.bufferPos + this.bufferStart);
              if (Px == Zx.length - 1) {
                if (bx) return this.value = bx, this;
                break
              }
              Ux == gx && Px < px.length && px.charCodeAt(Px) == xx && Ux++
            }
        }
      }
      match(xx, px, gx) {
        let Zx = null;
        for (let Px = 0; Px < this.matches.length; Px += 2) {
          let px = this.matches[Px],
            Ux = !1;
          this.query.charCodeAt(px) == xx && (px == this.query.length - 1 ? Zx = {
            from: this.matches[Px + 1],
            to: gx
          } : (this.matches[Px]++, Ux = !0)), Ux || (this.matches.splice(Px, 2), Px -= 2)
        }
        return this.query.charCodeAt(0) == xx && (1 == this.query.length ? Zx = {
          from: px,
          to: gx
        } : this.matches.push(1, px)), Zx && this.test && !this.test(Zx.from, Zx.to, this.buffer, this.bufferStart) && (Zx = null), Zx
      }
    }
    "undefined" != typeof Symbol && (Fx.prototype[Symbol.iterator] = function() {
      return this
    });
    const fx = {
        from: -1,
        to: -1,
        match: /.*/.exec("")
      },
      zx = "gm" + (null == /x/.unicode ? "" : "u");
    class kx {
      constructor(xx, px, gx) {
        let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : xx.length;
        if (this.text = xx, this.to = Px, this.curLine = "", this.done = !1, this.value = fx, /\\[sWDnr]|\n|\r|\[\^/.test(px)) return new wx(xx, px, gx, Zx, Px);
        this.re = new RegExp(px, zx + ((null === gx || void 0 === gx ? void 0 : gx.ignoreCase) ? "i" : "")), this.test = null === gx || void 0 === gx ? void 0 : gx.test, this.iter = xx.iter();
        let Ux = xx.lineAt(Zx);
        this.curLineStart = Ux.from, this.matchPos = Nx(xx, Zx), this.getLine(this.curLineStart)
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
          let px = this.matchPos <= this.to && this.re.exec(this.curLine);
          if (px) {
            let gx = this.curLineStart + px.index,
              Zx = gx + px[0].length;
            if (this.matchPos = Nx(this.text, Zx + (gx == Zx ? 1 : 0)), gx == this.curLineStart + this.curLine.length && this.nextLine(), (gx < Zx || gx > this.value.to) && (!this.test || this.test(gx, Zx, px))) return this.value = {
              from: gx,
              to: Zx,
              match: px
            }, this;
            xx = this.matchPos - this.curLineStart
          } else {
            if (!(this.curLineStart + this.curLine.length < this.to)) return this.done = !0, this;
            this.nextLine(), xx = 0
          }
        }
      }
    }
    const sx = new WeakMap;
    class ax {
      constructor(xx, px) {
        this.from = xx, this.text = px
      }
      get to() {
        return this.from + this.text.length
      }
      static get(xx, px, gx) {
        let Zx = sx.get(xx);
        if (!Zx || Zx.from >= gx || Zx.to <= px) {
          let Zx = new ax(px, xx.sliceString(px, gx));
          return sx.set(xx, Zx), Zx
        }
        if (Zx.from == px && Zx.to == gx) return Zx;
        let {
          text: Px,
          from: Ux
        } = Zx;
        return Ux > px && (Px = xx.sliceString(px, Ux) + Px, Ux = px), Zx.to < gx && (Px += xx.sliceString(Zx.to, gx)), sx.set(xx, new ax(Ux, Px)), new ax(px, Px.slice(px - Ux, gx - Ux))
      }
    }
    class wx {
      constructor(xx, px, gx, Zx, Px) {
        this.text = xx, this.to = Px, this.done = !1, this.value = fx, this.matchPos = Nx(xx, Zx), this.re = new RegExp(px, zx + ((null === gx || void 0 === gx ? void 0 : gx.ignoreCase) ? "i" : "")), this.test = null === gx || void 0 === gx ? void 0 : gx.test, this.flat = ax.get(xx, Zx, this.chunkEnd(Zx + 5e3))
      }
      chunkEnd(xx) {
        return xx >= this.to ? this.to : this.text.lineAt(xx).to
      }
      next() {
        for (;;) {
          let xx = this.re.lastIndex = this.matchPos - this.flat.from,
            px = this.re.exec(this.flat.text);
          if (px && !px[0] && px.index == xx && (this.re.lastIndex = xx + 1, px = this.re.exec(this.flat.text)), px) {
            let xx = this.flat.from + px.index,
              gx = xx + px[0].length;
            if ((this.flat.to >= this.to || px.index + px[0].length <= this.flat.text.length - 10) && (!this.test || this.test(xx, gx, px))) return this.value = {
              from: xx,
              to: gx,
              match: px
            }, this.matchPos = Nx(this.text, gx + (xx == gx ? 1 : 0)), this
          }
          if (this.flat.to == this.to) return this.done = !0, this;
          this.flat = ax.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + 2 * this.flat.text.length))
        }
      }
    }

    function Nx(xx, px) {
      if (px >= xx.length) return px;
      let gx, Zx = xx.lineAt(px);
      for (; px < Zx.to && (gx = Zx.text.charCodeAt(px - Zx.from)) >= 56320 && gx < 57344;) px++;
      return px
    }
    "undefined" != typeof Symbol && (kx.prototype[Symbol.iterator] = wx.prototype[Symbol.iterator] = function() {
      return this
    });
    const lx = {
        highlightWordAroundCursor: !1,
        minSelectionLength: 1,
        maxMatches: 100,
        wholeWords: !1
      },
      Ix = Px.p.define({
        combine: xx => (0, Px.U)(xx, lx, {
          highlightWordAroundCursor: (xx, px) => xx || px,
          minSelectionLength: Math.min,
          maxMatches: Math.min
        })
      });

    function cx(xx) {
      let px = [hx, qx];
      return xx && px.push(Ix.of(xx)), px
    }
    const vx = Zx.d.mark({
        class: "cm-selectionMatch"
      }),
      dx = Zx.d.mark({
        class: "cm-selectionMatch cm-selectionMatch-main"
      });

    function Yx(xx, px, gx, Zx) {
      return (0 == gx || xx(px.sliceDoc(gx - 1, gx)) != Px.i.Word) && (Zx == px.doc.length || xx(px.sliceDoc(Zx, Zx + 1)) != Px.i.Word)
    }
    const qx = Zx.n.fromClass(class {
        constructor(xx) {
          this.UZ = this.getDeco(xx)
        }
        update(xx) {
          (xx.selectionSet || xx.docChanged || xx.viewportChanged) && (this.UZ = this.getDeco(xx.view))
        }
        getDeco(xx) {
          let px = xx.state.facet(Ix),
            {
              state: gx
            } = xx,
            Ux = gx.selection;
          if (Ux.hI.length > 1) return Zx.d.none;
          let bx, fx = Ux.main,
            zx = null;
          if (fx.empty) {
            if (!px.highlightWordAroundCursor) return Zx.d.none;
            let xx = gx.wordAt(fx.head);
            if (!xx) return Zx.d.none;
            zx = gx.charCategorizer(fx.head), bx = gx.sliceDoc(xx.from, xx.to)
          } else {
            let xx = fx.to - fx.from;
            if (xx < px.minSelectionLength || xx > 200) return Zx.d.none;
            if (px.wholeWords) {
              if (bx = gx.sliceDoc(fx.from, fx.to), zx = gx.charCategorizer(fx.head), !Yx(zx, gx, fx.from, fx.to) || ! function(xx, px, gx, Zx) {
                  return xx(px.sliceDoc(gx, gx + 1)) == Px.i.Word && xx(px.sliceDoc(Zx - 1, Zx)) == Px.i.Word
                }(zx, gx, fx.from, fx.to)) return Zx.d.none
            } else if (bx = gx.sliceDoc(fx.from, fx.to), !bx) return Zx.d.none
          }
          let kx = [];
          for (let Px of xx.Ogx) {
            let xx = new Fx(gx.doc, bx, Px.from, Px.to);
            for (; !xx.next().done;) {
              let {
                from: Px,
                to: Ux
              } = xx.value;
              if ((!zx || Yx(zx, gx, Px, Ux)) && (fx.empty && Px <= fx.from && Ux >= fx.to ? kx.push(dx.range(Px, Ux)) : (Px >= fx.to || Ux <= fx.from) && kx.push(vx.range(Px, Ux)), kx.length > px.maxMatches)) return Zx.d.none
            }
          }
          return Zx.d.set(kx)
        }
      }, {
        UZ: xx => xx.UZ
      }),
      hx = Zx.j.baseTheme({
        ".cm-selectionMatch": {
          backgroundColor: "#99ff7780"
        },
        ".cm-searchMatch .cm-selectionMatch": {
          backgroundColor: "transparent"
        }
      });
    const nx = Px.p.define({
      combine: xx => (0, Px.U)(xx, {
        top: !1,
        caseSensitive: !1,
        literal: !1,
        regexp: !1,
        wholeWord: !1,
        createPanel: xx => new xp(xx),
        scrollToMatch: xx => Zx.j.scrollIntoView(xx)
      })
    });
    class ox {
      constructor(xx) {
        this.search = xx.search, this.caseSensitive = !!xx.caseSensitive, this.literal = !!xx.literal, this.regexp = !!xx.regexp, this.replace = xx.replace || "", this.valid = !!this.search && (!this.regexp || function(xx) {
          try {
            return new RegExp(xx, zx), !0
          } catch (px) {
            return !1
          }
        }(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!xx.wholeWord, this.test = xx.test
      }
      unquote(xx) {
        return this.literal ? xx : xx.replace(/\\([nrt\\])/g, ((xx, px) => "n" == px ? "\n" : "r" == px ? "\r" : "t" == px ? "\t" : "\\"))
      }
      eq(xx) {
        return this.search == xx.search && this.replace == xx.replace && this.caseSensitive == xx.caseSensitive && this.regexp == xx.regexp && this.wholeWord == xx.wholeWord && this.test == xx.test
      }
      create() {
        return this.regexp ? new Xx(this) : new Cx(this)
      }
      getCursor(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          gx = arguments.length > 2 ? arguments[2] : void 0,
          Zx = xx.doc ? xx : Px.n.create({
            doc: xx
          });
        return null == gx && (gx = Zx.doc.length), this.regexp ? Hx(this, Zx, px, gx) : Tx(this, Zx, px, gx)
      }
    }
    class Lx {
      constructor(xx) {
        this.spec = xx
      }
    }

    function Tx(xx, px, gx, Zx) {
      let Ux;
      var bx, fx;
      return xx.wholeWord && (bx = px.doc, fx = px.charCategorizer(px.selection.main.head), Ux = (xx, px, gx, Zx) => ((Zx > xx || Zx + gx.length < px) && (Zx = Math.max(0, xx - 2), gx = bx.sliceString(Zx, Math.min(bx.length, px + 2))), (fx(Bx(gx, xx - Zx)) != Px.i.Word || fx(ex(gx, xx - Zx)) != Px.i.Word) && (fx(ex(gx, px - Zx)) != Px.i.Word || fx(Bx(gx, px - Zx)) != Px.i.Word))), xx.test && (Ux = function(xx, px, gx) {
        return (Zx, Px, Ux, bx) => {
          if (gx && !gx(Zx, Px, Ux, bx)) return !1;
          let Fx = Zx >= bx && Px <= bx + Ux.length ? Ux.slice(Zx - bx, Px - bx) : px.doc.sliceString(Zx, Px);
          return xx(Fx, px, Zx, Px)
        }
      }(xx.test, px, Ux)), new Fx(px.doc, xx.unquoted, gx, Zx, xx.caseSensitive ? void 0 : xx => xx.toLowerCase(), Ux)
    }
    class Cx extends Lx {
      constructor(xx) {
        super(xx)
      }
      nextMatch(xx, px, gx) {
        let Zx = Tx(this.spec, xx, gx, xx.doc.length).nextOverlapping();
        if (Zx.done) {
          let gx = Math.min(xx.doc.length, px + this.spec.unquoted.length);
          Zx = Tx(this.spec, xx, 0, gx).nextOverlapping()
        }
        return Zx.done || Zx.value.from == px && Zx.value.to == gx ? null : Zx.value
      }
      prevMatchInRange(xx, px, gx) {
        for (let Zx = gx;;) {
          let gx = Math.max(px, Zx - 1e4 - this.spec.unquoted.length),
            Px = Tx(this.spec, xx, gx, Zx),
            Ux = null;
          for (; !Px.nextOverlapping().done;) Ux = Px.value;
          if (Ux) return Ux;
          if (gx == px) return null;
          Zx -= 1e4
        }
      }
      prevMatch(xx, px, gx) {
        let Zx = this.prevMatchInRange(xx, 0, px);
        return Zx || (Zx = this.prevMatchInRange(xx, Math.max(0, gx - this.spec.unquoted.length), xx.doc.length)), !Zx || Zx.from == px && Zx.to == gx ? null : Zx
      }
      getReplacement(xx) {
        return this.spec.unquote(this.spec.replace)
      }
      matchAll(xx, px) {
        let gx = Tx(this.spec, xx, 0, xx.doc.length),
          Zx = [];
        for (; !gx.next().done;) {
          if (Zx.length >= px) return null;
          Zx.push(gx.value)
        }
        return Zx
      }
      highlight(xx, px, gx, Zx) {
        let Px = Tx(this.spec, xx, Math.max(0, px - this.spec.unquoted.length), Math.min(gx + this.spec.unquoted.length, xx.doc.length));
        for (; !Px.next().done;) Zx(Px.value.from, Px.value.to)
      }
    }

    function Hx(xx, px, gx, Zx) {
      let Ux;
      var bx;
      return xx.wholeWord && (bx = px.charCategorizer(px.selection.main.head), Ux = (xx, px, gx) => !gx[0].length || (bx(Bx(gx.input, gx.index)) != Px.i.Word || bx(ex(gx.input, gx.index)) != Px.i.Word) && (bx(ex(gx.input, gx.index + gx[0].length)) != Px.i.Word || bx(Bx(gx.input, gx.index + gx[0].length)) != Px.i.Word)), xx.test && (Ux = function(xx, px, gx) {
        return (Zx, Px, Ux) => (!gx || gx(Zx, Px, Ux)) && xx(Ux[0], px, Zx, Px)
      }(xx.test, px, Ux)), new kx(px.doc, xx.search, {
        ignoreCase: !xx.caseSensitive,
        test: Ux
      }, gx, Zx)
    }

    function Bx(xx, px) {
      return xx.slice((0, Px.Y)(xx, px, !1), px)
    }

    function ex(xx, px) {
      return xx.slice(px, (0, Px.Y)(xx, px))
    }
    class Xx extends Lx {
      nextMatch(xx, px, gx) {
        let Zx = Hx(this.spec, xx, gx, xx.doc.length).next();
        return Zx.done && (Zx = Hx(this.spec, xx, 0, px).next()), Zx.done ? null : Zx.value
      }
      prevMatchInRange(xx, px, gx) {
        for (let Zx = 1;; Zx++) {
          let Px = Math.max(px, gx - 1e4 * Zx),
            Ux = Hx(this.spec, xx, Px, gx),
            bx = null;
          for (; !Ux.next().done;) bx = Ux.value;
          if (bx && (Px == px || bx.from > Px + 10)) return bx;
          if (Px == px) return null
        }
      }
      prevMatch(xx, px, gx) {
        return this.prevMatchInRange(xx, 0, px) || this.prevMatchInRange(xx, gx, xx.doc.length)
      }
      getReplacement(xx) {
        return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g, ((px, gx) => {
          if ("&" == gx) return xx.match[0];
          if ("$" == gx) return "$";
          for (let Zx = gx.length; Zx > 0; Zx--) {
            let px = +gx.slice(0, Zx);
            if (px > 0 && px < xx.match.length) return xx.match[px] + gx.slice(Zx)
          }
          return px
        }))
      }
      matchAll(xx, px) {
        let gx = Hx(this.spec, xx, 0, xx.doc.length),
          Zx = [];
        for (; !gx.next().done;) {
          if (Zx.length >= px) return null;
          Zx.push(gx.value)
        }
        return Zx
      }
      highlight(xx, px, gx, Zx) {
        let Px = Hx(this.spec, xx, Math.max(0, px - 250), Math.min(gx + 250, xx.doc.length));
        for (; !Px.next().done;) Zx(Px.value.from, Px.value.to)
      }
    }
    const yx = Px.D.define(),
      Dx = Px.D.define(),
      Jx = Px.F.define({
        create: xx => new Qx(rx(xx).create(), null),
        update(xx, px) {
          for (let gx of px.effects) gx.is(yx) ? xx = new Qx(gx.value.create(), xx.panel) : gx.is(Dx) && (xx = new Qx(xx.query, gx.value ? ix : null));
          return xx
        },
        provide: xx => Zx.cb.from(xx, (xx => xx.panel))
      });
    class Qx {
      constructor(xx, px) {
        this.query = xx, this.panel = px
      }
    }
    const Kx = Zx.d.mark({
        class: "cm-searchMatch"
      }),
      Wx = Zx.d.mark({
        class: "cm-searchMatch cm-searchMatch-selected"
      }),
      tx = Zx.n.fromClass(class {
        constructor(xx) {
          this.view = xx, this.UZ = this.highlight(xx.state.field(Jx))
        }
        update(xx) {
          let px = xx.state.field(Jx);
          (px != xx.startState.field(Jx) || xx.docChanged || xx.selectionSet || xx.viewportChanged) && (this.UZ = this.highlight(px))
        }
        highlight(xx) {
          let {
            query: px,
            panel: gx
          } = xx;
          if (!gx || !px.spec.valid) return Zx.d.none;
          let {
            view: Ux
          } = this, bx = new Px.w;
          for (let Zx = 0, Px = Ux.Ogx, Fx = Px.length; Zx < Fx; Zx++) {
            let {
              from: xx,
              to: gx
            } = Px[Zx];
            for (; Zx < Fx - 1 && gx > Px[Zx + 1].from - 500;) gx = Px[++Zx].to;
            px.highlight(Ux.state, xx, gx, ((xx, px) => {
              let gx = Ux.state.selection.hI.some((gx => gx.from == xx && gx.to == px));
              bx.add(xx, px, gx ? Wx : Kx)
            }))
          }
          return bx.finish()
        }
      }, {
        UZ: xx => xx.UZ
      });

    function Ox(xx) {
      return px => {
        let gx = px.state.field(Jx, !1);
        return gx && gx.query.spec.valid ? xx(px, gx) : jx(px)
      }
    }
    const Vx = Ox(((xx, px) => {
        let {
          query: gx
        } = px, {
          to: Zx
        } = xx.state.selection.main, Ux = gx.nextMatch(xx.state, Zx, Zx);
        if (!Ux) return !1;
        let bx = Px.l.single(Ux.from, Ux.to),
          Fx = xx.state.facet(nx);
        return xx.dispatch({
          selection: bx,
          effects: [Pp(xx, Ux), Fx.scrollToMatch(bx.main, xx)],
          userEvent: "select.search"
        }), Ex(xx), !0
      })),
      Mx = Ox(((xx, px) => {
        let {
          query: gx
        } = px, {
          state: Zx
        } = xx, {
          from: Ux
        } = Zx.selection.main, bx = gx.prevMatch(Zx, Ux, Ux);
        if (!bx) return !1;
        let Fx = Px.l.single(bx.from, bx.to),
          fx = xx.state.facet(nx);
        return xx.dispatch({
          selection: Fx,
          effects: [Pp(xx, bx), fx.scrollToMatch(Fx.main, xx)],
          userEvent: "select.search"
        }), Ex(xx), !0
      })),
      Gx = Ox(((xx, px) => {
        let {
          query: gx
        } = px, Zx = gx.matchAll(xx.state, 1e3);
        return !(!Zx || !Zx.length) && (xx.dispatch({
          selection: Px.l.create(Zx.map((xx => Px.l.range(xx.from, xx.to)))),
          userEvent: "select.search.matches"
        }), !0)
      })),
      Sx = Ox(((xx, px) => {
        let {
          query: gx
        } = px, {
          state: Ux
        } = xx, {
          from: bx,
          to: Fx
        } = Ux.selection.main;
        if (Ux.readOnly) return !1;
        let fx = gx.nextMatch(Ux, bx, bx);
        if (!fx) return !1;
        let zx, kx, sx = fx,
          ax = [],
          wx = [];
        sx.from == bx && sx.to == Fx && (kx = Ux.toText(gx.getReplacement(sx)), ax.push({
          from: sx.from,
          to: sx.to,
          insert: kx
        }), sx = gx.nextMatch(Ux, sx.from, sx.to), wx.push(Zx.j.announce.of(Ux.phrase("replaced match on line $", Ux.doc.lineAt(bx).number) + ".")));
        let Nx = xx.state.changes(ax);
        return sx && (zx = Px.l.single(sx.from, sx.to).map(Nx), wx.push(Pp(xx, sx)), wx.push(Ux.facet(nx).scrollToMatch(zx.main, xx))), xx.dispatch({
          changes: Nx,
          selection: zx,
          effects: wx,
          userEvent: "input.replace"
        }), !0
      })),
      ux = Ox(((xx, px) => {
        let {
          query: gx
        } = px;
        if (xx.state.readOnly) return !1;
        let Px = gx.matchAll(xx.state, 1e9).map((xx => {
          let {
            from: px,
            to: Zx
          } = xx;
          return {
            from: px,
            to: Zx,
            insert: gx.getReplacement(xx)
          }
        }));
        if (!Px.length) return !1;
        let Ux = xx.state.phrase("replaced $ matches", Px.length) + ".";
        return xx.dispatch({
          changes: Px,
          effects: Zx.j.announce.of(Ux),
          userEvent: "input.replace.all"
        }), !0
      }));

    function ix(xx) {
      return xx.state.facet(nx).createPanel(xx)
    }

    function rx(xx, px) {
      var gx, Zx, Px, Ux, bx;
      let Fx = xx.selection.main,
        fx = Fx.empty || Fx.to > Fx.from + 100 ? "" : xx.sliceDoc(Fx.from, Fx.to);
      if (px && !fx) return px;
      let zx = xx.facet(nx);
      return new ox({
        search: (null !== (gx = null === px || void 0 === px ? void 0 : px.literal) && void 0 !== gx ? gx : zx.literal) ? fx : fx.replace(/\n/g, "\\n"),
        caseSensitive: null !== (Zx = null === px || void 0 === px ? void 0 : px.caseSensitive) && void 0 !== Zx ? Zx : zx.caseSensitive,
        literal: null !== (Px = null === px || void 0 === px ? void 0 : px.literal) && void 0 !== Px ? Px : zx.literal,
        regexp: null !== (Ux = null === px || void 0 === px ? void 0 : px.regexp) && void 0 !== Ux ? Ux : zx.regexp,
        wholeWord: null !== (bx = null === px || void 0 === px ? void 0 : px.wholeWord) && void 0 !== bx ? bx : zx.wholeWord
      })
    }

    function mx(xx) {
      let px = (0, Zx.z)(xx, ix);
      return px && px.dom.querySelector("[main-field]")
    }

    function Ex(xx) {
      let px = mx(xx);
      px && px == xx.root.activeElement && px.select()
    }
    const jx = xx => {
        let px = xx.state.field(Jx, !1);
        if (px && px.panel) {
          let gx = mx(xx);
          if (gx && gx != xx.root.activeElement) {
            let Zx = rx(xx.state, px.query.spec);
            Zx.valid && xx.dispatch({
              effects: yx.of(Zx)
            }), gx.focus(), gx.select()
          }
        } else xx.dispatch({
          effects: [Dx.of(!0), px ? yx.of(rx(xx.state, px.query.spec)) : Px.D.appendConfig.of(bp)]
        });
        return !0
      },
      Rx = xx => {
        let px = xx.state.field(Jx, !1);
        if (!px || !px.panel) return !1;
        let gx = (0, Zx.z)(xx, ix);
        return gx && gx.dom.contains(xx.root.activeElement) && xx.focus(), xx.dispatch({
          effects: Dx.of(!1)
        }), !0
      },
      Ax = [{
        key: "Mod-f",
        run: jx,
        scope: "editor search-panel"
      }, {
        key: "F3",
        run: Vx,
        shift: Mx,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Mod-g",
        run: Vx,
        shift: Mx,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Escape",
        run: Rx,
        scope: "editor search-panel"
      }, {
        key: "Mod-Shift-l",
        run: xx => {
          let {
            state: px,
            dispatch: gx
          } = xx, Zx = px.selection;
          if (Zx.hI.length > 1 || Zx.main.empty) return !1;
          let {
            from: Ux,
            to: bx
          } = Zx.main, fx = [], zx = 0;
          for (let kx = new Fx(px.doc, px.sliceDoc(Ux, bx)); !kx.next().done;) {
            if (fx.length > 1e3) return !1;
            kx.value.from == Ux && (zx = fx.length), fx.push(Px.l.range(kx.value.from, kx.value.to))
          }
          return gx(px.update({
            selection: Px.l.create(fx, zx),
            userEvent: "select.search.matches"
          })), !0
        }
      }, {
        key: "Mod-Alt-g",
        run: xx => {
          let {
            state: px
          } = xx, gx = String(px.doc.lineAt(xx.state.selection.main.head).number), {
            close: Ux,
            result: bx
          } = (0, Zx.$)(xx, {
            label: px.phrase("Go to line"),
            input: {
              type: "text",
              name: "line",
              value: gx
            },
            focus: !0,
            submitLabel: px.phrase("go")
          });
          return bx.then((gx => {
            let bx = gx && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(gx.elements.line.value);
            if (!bx) return void xx.dispatch({
              effects: Ux
            });
            let Fx = px.doc.lineAt(px.selection.main.head),
              [, fx, zx, kx, sx] = bx,
              ax = kx ? +kx.slice(1) : 0,
              wx = zx ? +zx : Fx.number;
            if (zx && sx) {
              let xx = wx / 100;
              fx && (xx = xx * ("-" == fx ? -1 : 1) + Fx.number / px.doc.lines), wx = Math.round(px.doc.lines * xx)
            } else zx && fx && (wx = wx * ("-" == fx ? -1 : 1) + Fx.number);
            let Nx = px.doc.line(Math.max(1, Math.min(px.doc.lines, wx))),
              lx = Px.l.cursor(Nx.from + Math.max(0, Math.min(ax, Nx.length)));
            xx.dispatch({
              effects: [Ux, Zx.j.scrollIntoView(lx.from, {
                y: "center"
              })],
              selection: lx
            })
          })), !0
        }
      }, {
        key: "Mod-d",
        run: xx => {
          let {
            state: px,
            dispatch: gx
          } = xx, {
            hI: Ux
          } = px.selection;
          if (Ux.some((xx => xx.from === xx.to))) return (xx => {
            let {
              state: px,
              dispatch: gx
            } = xx, {
              selection: Zx
            } = px, Ux = Px.l.create(Zx.hI.map((xx => px.wordAt(xx.head) || Px.l.cursor(xx.head))), Zx.mainIndex);
            return !Ux.eq(Zx) && (gx(px.update({
              selection: Ux
            })), !0)
          })({
            state: px,
            dispatch: gx
          });
          let bx = px.sliceDoc(Ux[0].from, Ux[0].to);
          if (px.selection.hI.some((xx => px.sliceDoc(xx.from, xx.to) != bx))) return !1;
          let fx = function(xx, px) {
            let {
              main: gx,
              hI: Zx
            } = xx.selection, Px = xx.wordAt(gx.head), Ux = Px && Px.from == gx.from && Px.to == gx.to;
            for (let bx = !1, fx = new Fx(xx.doc, px, Zx[Zx.length - 1].to);;) {
              if (fx.next(), !fx.done) {
                if (bx && Zx.some((xx => xx.from == fx.value.from))) continue;
                if (Ux) {
                  let px = xx.wordAt(fx.value.from);
                  if (!px || px.from != fx.value.from || px.to != fx.value.to) continue
                }
                return fx.value
              }
              if (bx) return null;
              fx = new Fx(xx.doc, px, 0, Math.max(0, Zx[Zx.length - 1].from - 1)), bx = !0
            }
          }(px, bx);
          return !!fx && (gx(px.update({
            selection: px.selection.addRange(Px.l.range(fx.from, fx.to), !1),
            effects: Zx.j.scrollIntoView(fx.to)
          })), !0)
        },
        preventDefault: !0
      }];
    class xp {
      constructor(xx) {
        this.view = xx;
        let px = this.query = xx.state.field(Jx).query.spec;

        function gx(xx, px, gx) {
          return (0, Ux.e)("button", {
            class: "cm-button",
            name: xx,
            onclick: px,
            type: "button"
          }, gx)
        }
        this.commit = this.commit.bind(this), this.searchField = (0, Ux.e)("input", {
          value: px.search,
          placeholder: pp(xx, "Find"),
          "aria-label": pp(xx, "Find"),
          class: "cm-textfield",
          name: "search",
          form: "",
          "main-field": "true",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.replaceField = (0, Ux.e)("input", {
          value: px.replace,
          placeholder: pp(xx, "Replace"),
          "aria-label": pp(xx, "Replace"),
          class: "cm-textfield",
          name: "replace",
          form: "",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.caseField = (0, Ux.e)("input", {
          type: "checkbox",
          name: "case",
          form: "",
          checked: px.caseSensitive,
          onchange: this.commit
        }), this.reField = (0, Ux.e)("input", {
          type: "checkbox",
          name: "re",
          form: "",
          checked: px.regexp,
          onchange: this.commit
        }), this.wordField = (0, Ux.e)("input", {
          type: "checkbox",
          name: "word",
          form: "",
          checked: px.wholeWord,
          onchange: this.commit
        }), this.dom = (0, Ux.e)("div", {
          onkeydown: xx => this.keydown(xx),
          class: "cm-search"
        }, [this.searchField, gx("next", (() => Vx(xx)), [pp(xx, "next")]), gx("prev", (() => Mx(xx)), [pp(xx, "previous")]), gx("select", (() => Gx(xx)), [pp(xx, "all")]), (0, Ux.e)("label", null, [this.caseField, pp(xx, "match case")]), (0, Ux.e)("label", null, [this.reField, pp(xx, "regexp")]), (0, Ux.e)("label", null, [this.wordField, pp(xx, "by word")]), ...xx.state.readOnly ? [] : [(0, Ux.e)("br"), this.replaceField, gx("replace", (() => Sx(xx)), [pp(xx, "replace")]), gx("replaceAll", (() => ux(xx)), [pp(xx, "replace all")])], (0, Ux.e)("button", {
          name: "close",
          onclick: () => Rx(xx),
          "aria-label": pp(xx, "close"),
          type: "button"
        }, ["\xd7"])])
      }
      commit() {
        let xx = new ox({
          search: this.searchField.value,
          caseSensitive: this.caseField.checked,
          regexp: this.reField.checked,
          wholeWord: this.wordField.checked,
          replace: this.replaceField.value
        });
        xx.eq(this.query) || (this.query = xx, this.view.dispatch({
          effects: yx.of(xx)
        }))
      }
      keydown(xx) {
        (0, Zx._)(this.view, xx, "search-panel") ? xx.preventDefault(): 13 == xx.keyCode && xx.target == this.searchField ? (xx.preventDefault(), (xx.shiftKey ? Mx : Vx)(this.view)) : 13 == xx.keyCode && xx.target == this.replaceField && (xx.preventDefault(), Sx(this.view))
      }
      update(xx) {
        for (let px of xx.transactions)
          for (let xx of px.effects) xx.is(yx) && !xx.value.eq(this.query) && this.setQuery(xx.value)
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
        return this.view.state.facet(nx).top
      }
    }

    function pp(xx, px) {
      return xx.state.phrase(px)
    }
    const gp = 30,
      Zp = /[\s\.,:;?!]/;

    function Pp(xx, px) {
      let {
        from: gx,
        to: Px
      } = px, Ux = xx.state.doc.lineAt(gx), bx = xx.state.doc.lineAt(Px).to, Fx = Math.max(Ux.from, gx - gp), fx = Math.min(bx, Px + gp), zx = xx.state.sliceDoc(Fx, fx);
      if (Fx != Ux.from)
        for (let Zx = 0; Zx < gp; Zx++)
          if (!Zp.test(zx[Zx + 1]) && Zp.test(zx[Zx])) {
            zx = zx.slice(Zx);
            break
          } if (fx != bx)
        for (let Zx = zx.length - 1; Zx > zx.length - gp; Zx--)
          if (!Zp.test(zx[Zx - 1]) && Zp.test(zx[Zx])) {
            zx = zx.slice(0, Zx);
            break
          } return Zx.j.announce.of(`${xx.state.phrase("current match")}. ${zx} ${xx.state.phrase("on line")} ${Ux.number}.`)
    }
    const Up = Zx.j.baseTheme({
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
      bp = [Jx, Px.v.low(tx), Up]
  },
  56594: (xx, px, gx) => {
    gx.d(px, {
      d: () => Xx,
      f: () => zp,
      j: () => TP,
      l: () => bb,
      n: () => jp,
      o: () => Bx,
      q: () => BU,
      s: () => jP,
      w: () => bU,
      z: () => jU,
      A: () => rU,
      E: () => sb,
      J: () => vU,
      I: () => eb,
      L: () => NU,
      N: () => iU,
      Q: () => JP,
      R: () => Tb,
      T: () => ip,
      U: () => hU,
      Y: () => TU,
      _: () => WP,
      $: () => gb,
      cb: () => pb,
      gb: () => OU
    });
    for (var Zx = gx(56585), Px = gx(56599), Ux = {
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
      }, bx = {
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
      }, Fx = "undefined" != typeof navigator && /Mac/.test(navigator.platform), fx = "undefined" != typeof navigator && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent), zx = 0; zx < 10; zx++) Ux[48 + zx] = Ux[96 + zx] = String(zx);
    for (zx = 1; zx <= 24; zx++) Ux[zx + 111] = "F" + zx;
    for (zx = 65; zx <= 90; zx++) Ux[zx] = String.fromCharCode(zx + 32), bx[zx] = String.fromCharCode(zx);
    for (var kx in Ux) bx.hasOwnProperty(kx) || (bx[kx] = Ux[kx]);
    var sx = gx(56603);
    let ax = "undefined" != typeof navigator ? navigator : {
        userAgent: "",
        vendor: "",
        platform: ""
      },
      wx = "undefined" != typeof document ? document : {
        documentElement: {
          style: {}
        }
      };
    const Nx = /Edge\/(\d+)/.exec(ax.userAgent),
      lx = /MSIE \d/.test(ax.userAgent),
      Ix = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(ax.userAgent),
      cx = !!(lx || Ix || Nx),
      vx = !cx && /gecko\/(\d+)/i.test(ax.userAgent),
      dx = !cx && /Chrome\/(\d+)/.exec(ax.userAgent),
      Yx = "webkitFontSmoothing" in wx.documentElement.style,
      qx = !cx && /Apple Computer/.test(ax.vendor),
      hx = qx && (/Mobile\/\w+/.test(ax.userAgent) || ax.maxTouchPoints > 2);
    var nx = {
      mac: hx || /Mac/.test(ax.platform),
      windows: /Win/.test(ax.platform),
      linux: /Linux|X11/.test(ax.platform),
      ie: cx,
      ie_version: lx ? wx.documentMode || 6 : Ix ? +Ix[1] : Nx ? +Nx[1] : 0,
      gecko: vx,
      gecko_version: vx ? +(/Firefox\/(\d+)/.exec(ax.userAgent) || [0, 0])[1] : 0,
      chrome: !!dx,
      chrome_version: dx ? +dx[1] : 0,
      ios: hx,
      android: /Android\b/.test(ax.userAgent),
      webkit: Yx,
      webkit_version: Yx ? +(/\bAppleWebKit\/(\d+)/.exec(ax.userAgent) || [0, 0])[1] : 0,
      safari: qx,
      safari_version: qx ? +(/\bVersion\/(\d+(\.\d+)?)/.exec(ax.userAgent) || [0, 0])[1] : 0,
      tabSize: null != wx.documentElement.style.tabSize ? "tab-size" : "-moz-tab-size"
    };

    function ox(xx, px) {
      for (let gx in xx) "class" == gx && px.class ? px.class += " " + xx.class : "style" == gx && px.style ? px.style += ";" + xx.style : px[gx] = xx[gx];
      return px
    }
    const Lx = Object.create(null);

    function Tx(xx, px, gx) {
      if (xx == px) return !0;
      xx || (xx = Lx), px || (px = Lx);
      let Zx = Object.keys(xx),
        Px = Object.keys(px);
      if (Zx.length - (gx && Zx.indexOf(gx) > -1 ? 1 : 0) != Px.length - (gx && Px.indexOf(gx) > -1 ? 1 : 0)) return !1;
      for (let Ux of Zx)
        if (Ux != gx && (-1 == Px.indexOf(Ux) || xx[Ux] !== px[Ux])) return !1;
      return !0
    }

    function Cx(xx, px, gx) {
      let Zx = !1;
      if (px)
        for (let Px in px) gx && Px in gx || (Zx = !0, "style" == Px ? xx.style.cssText = "" : xx.removeAttribute(Px));
      if (gx)
        for (let Px in gx) px && px[Px] == gx[Px] || (Zx = !0, "style" == Px ? xx.style.cssText = gx[Px] : xx.setAttribute(Px, gx[Px]));
      return Zx
    }

    function Hx(xx) {
      let px = Object.create(null);
      for (let gx = 0; gx < xx.attributes.length; gx++) {
        let Zx = xx.attributes[gx];
        px[Zx.name] = Zx.value
      }
      return px
    }
    class Bx {
      eq(xx) {
        return !1
      }
      updateDOM(xx, px, gx) {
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
      coordsAt(xx, px, gx) {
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
    var ex = function(xx) {
      return xx[xx.Text = 0] = "Text", xx[xx.WidgetBefore = 1] = "WidgetBefore", xx[xx.WidgetAfter = 2] = "WidgetAfter", xx[xx.WidgetRange = 3] = "WidgetRange", xx
    }(ex || (ex = {}));
    class Xx extends Zx.A {
      constructor(xx, px, gx, Zx) {
        super(), this.startSide = xx, this.endSide = px, this.widget = gx, this.spec = Zx
      }
      get heightRelevant() {
        return !1
      }
      static mark(xx) {
        return new yx(xx)
      }
      static widget(xx) {
        let px = Math.max(-1e4, Math.min(1e4, xx.side || 0)),
          gx = !!xx.block;
        return px += gx && !xx.inlineOrder ? px > 0 ? 3e8 : -4e8 : px > 0 ? 1e8 : -1e8, new Jx(xx, px, px, gx, xx.widget || null, !1)
      }
      static replace(xx) {
        let px, gx, Zx = !!xx.block;
        if (xx.isBlockGap) px = -5e8, gx = 4e8;
        else {
          let {
            start: Px,
            end: Ux
          } = Qx(xx, Zx);
          px = (Px ? Zx ? -3e8 : -1 : 5e8) - 1, gx = 1 + (Ux ? Zx ? 2e8 : 1 : -6e8)
        }
        return new Jx(xx, px, gx, Zx, xx.widget || null, !0)
      }
      static line(xx) {
        return new Dx(xx)
      }
      static set(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return Zx.y.of(xx, px)
      }
      hasHeight() {
        return !!this.widget && this.widget.estimatedHeight > -1
      }
    }
    Xx.none = Zx.y.empty;
    class yx extends Xx {
      constructor(xx) {
        let {
          start: px,
          end: gx
        } = Qx(xx);
        super(px ? -1 : 5e8, gx ? 1 : -6e8, null, xx), this.tagName = xx.tagName || "span", this.attrs = xx.class && xx.attributes ? ox(xx.attributes, {
          class: xx.class
        }) : xx.class ? {
          class: xx.class
        } : xx.attributes || Lx
      }
      eq(xx) {
        return this == xx || xx instanceof yx && this.tagName == xx.tagName && Tx(this.attrs, xx.attrs)
      }
      range(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx;
        if (xx >= px) throw new RangeError("Mark decorations may not be empty");
        return super.range(xx, px)
      }
    }
    yx.prototype.point = !1;
    class Dx extends Xx {
      constructor(xx) {
        super(-2e8, -2e8, null, xx)
      }
      eq(xx) {
        return xx instanceof Dx && this.spec.class == xx.spec.class && Tx(this.spec.attributes, xx.spec.attributes)
      }
      range(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx;
        if (px != xx) throw new RangeError("Line decoration ranges must be zero-length");
        return super.range(xx, px)
      }
    }
    Dx.prototype.mapMode = Zx.r.TrackBefore, Dx.prototype.point = !0;
    class Jx extends Xx {
      constructor(xx, px, gx, Px, Ux, bx) {
        super(px, gx, Ux, xx), this.block = Px, this.isReplace = bx, this.mapMode = Px ? px <= 0 ? Zx.r.TrackBefore : Zx.r.TrackAfter : Zx.r.TrackDel
      }
      get type() {
        return this.startSide != this.endSide ? ex.WidgetRange : this.startSide <= 0 ? ex.WidgetBefore : ex.WidgetAfter
      }
      get heightRelevant() {
        return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0)
      }
      eq(xx) {
        return xx instanceof Jx && (px = this.widget, gx = xx.widget, px == gx || !!(px && gx && px.compare(gx))) && this.block == xx.block && this.startSide == xx.startSide && this.endSide == xx.endSide;
        var px, gx
      }
      range(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx;
        if (this.isReplace && (xx > px || xx == px && this.startSide > 0 && this.endSide <= 0)) throw new RangeError("Invalid range for replacement decoration");
        if (!this.isReplace && px != xx) throw new RangeError("Widget decorations can only have zero-length ranges");
        return super.range(xx, px)
      }
    }

    function Qx(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        {
          inclusiveStart: gx,
          inclusiveEnd: Zx
        } = xx;
      return null == gx && (gx = xx.inclusive), null == Zx && (Zx = xx.inclusive), {
        start: null !== gx && void 0 !== gx ? gx : px,
        end: null !== Zx && void 0 !== Zx ? Zx : px
      }
    }

    function Kx(xx, px, gx) {
      let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Px = gx.length - 1;
      Px >= 0 && gx[Px] + Zx >= xx ? gx[Px] = Math.max(gx[Px], px) : gx.push(xx, px)
    }
    Jx.prototype.point = !0;
    class Wx extends Zx.A {
      constructor(xx, px) {
        super(), this.tagName = xx, this.attributes = px
      }
      eq(xx) {
        return xx == this || xx instanceof Wx && this.tagName == xx.tagName && Tx(this.attributes, xx.attributes)
      }
      static create(xx) {
        return new Wx(xx.tagName, xx.attributes || Lx)
      }
      static set(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return Zx.y.of(xx, px)
      }
    }

    function tx(xx) {
      let px;
      return px = 11 == xx.nodeType ? xx.getSelection ? xx : xx.ownerDocument : xx, px.getSelection()
    }

    function Ox(xx, px) {
      return !!px && (xx == px || xx.contains(1 != px.nodeType ? px.parentNode : px))
    }

    function Vx(xx, px) {
      if (!px.anchorNode) return !1;
      try {
        return Ox(xx, px.anchorNode)
      } catch (gx) {
        return !1
      }
    }

    function Mx(xx) {
      return 3 == xx.nodeType ? Zp(xx, 0, xx.nodeValue.length).getClientRects() : 1 == xx.nodeType ? xx.getClientRects() : []
    }

    function Gx(xx, px, gx, Zx) {
      return !!gx && (ix(xx, px, gx, Zx, -1) || ix(xx, px, gx, Zx, 1))
    }

    function Sx(xx) {
      for (var px = 0;; px++)
        if (!(xx = xx.previousSibling)) return px
    }

    function ux(xx) {
      return 1 == xx.nodeType && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(xx.nodeName)
    }

    function ix(xx, px, gx, Zx, Px) {
      for (;;) {
        if (xx == gx && px == Zx) return !0;
        if (px == (Px < 0 ? 0 : rx(xx))) {
          if ("DIV" == xx.nodeName) return !1;
          let gx = xx.parentNode;
          if (!gx || 1 != gx.nodeType) return !1;
          px = Sx(xx) + (Px < 0 ? 0 : 1), xx = gx
        } else {
          if (1 != xx.nodeType) return !1;
          if (1 == (xx = xx.childNodes[px + (Px < 0 ? -1 : 0)]).nodeType && "false" == xx.contentEditable) return !1;
          px = Px < 0 ? rx(xx) : 0
        }
      }
    }

    function rx(xx) {
      return 3 == xx.nodeType ? xx.nodeValue.length : xx.childNodes.length
    }

    function mx(xx, px) {
      let gx = px ? xx.left : xx.right;
      return {
        left: gx,
        right: gx,
        top: xx.top,
        bottom: xx.bottom
      }
    }

    function Ex(xx) {
      let px = xx.visualViewport;
      return px ? {
        left: 0,
        right: px.width,
        top: 0,
        bottom: px.height
      } : {
        left: 0,
        right: xx.innerWidth,
        top: 0,
        bottom: xx.innerHeight
      }
    }

    function jx(xx, px) {
      let gx = px.width / xx.offsetWidth,
        Zx = px.height / xx.offsetHeight;
      return (gx > .995 && gx < 1.005 || !isFinite(gx) || Math.abs(px.width - xx.offsetWidth) < 1) && (gx = 1), (Zx > .995 && Zx < 1.005 || !isFinite(Zx) || Math.abs(px.height - xx.offsetHeight) < 1) && (Zx = 1), {
        scaleX: gx,
        scaleY: Zx
      }
    }

    function Rx(xx) {
      let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
        gx = xx.ownerDocument,
        Zx = null,
        Px = null;
      for (let Ux = xx.parentNode; Ux && (Ux != gx.body && (px && !Zx || !Px));)
        if (1 == Ux.nodeType) !Px && Ux.scrollHeight > Ux.clientHeight && (Px = Ux), px && !Zx && Ux.scrollWidth > Ux.clientWidth && (Zx = Ux), Ux = Ux.assignedSlot || Ux.parentNode;
        else {
          if (11 != Ux.nodeType) break;
          Ux = Ux.host
        } return {
        x: Zx,
        y: Px
      }
    }
    Wx.prototype.startSide = Wx.prototype.endSide = -1;
    class Ax {
      constructor() {
        this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0
      }
      eq(xx) {
        return this.anchorNode == xx.anchorNode && this.anchorOffset == xx.anchorOffset && this.focusNode == xx.focusNode && this.focusOffset == xx.focusOffset
      }
      setRange(xx) {
        let {
          anchorNode: px,
          focusNode: gx
        } = xx;
        this.set(px, Math.min(xx.anchorOffset, px ? rx(px) : 0), gx, Math.min(xx.focusOffset, gx ? rx(gx) : 0))
      }
      set(xx, px, gx, Zx) {
        this.anchorNode = xx, this.anchorOffset = px, this.focusNode = gx, this.focusOffset = Zx
      }
    }
    let xp, pp = null;

    function gp(xx) {
      if (xx.setActive) return xx.setActive();
      if (pp) return xx.focus(pp);
      let px = [];
      for (let gx = xx; gx && (px.push(gx, gx.scrollTop, gx.scrollLeft), gx != gx.ownerDocument); gx = gx.parentNode);
      if (xx.focus(null == pp ? {
          get preventScroll() {
            return pp = {
              preventScroll: !0
            }, !0
          }
        } : void 0), !pp) {
        pp = !1;
        for (let xx = 0; xx < px.length;) {
          let gx = px[xx++],
            Zx = px[xx++],
            Px = px[xx++];
          gx.scrollTop != Zx && (gx.scrollTop = Zx), gx.scrollLeft != Px && (gx.scrollLeft = Px)
        }
      }
    }

    function Zp(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : px,
        Zx = xp || (xp = document.createRange());
      return Zx.setEnd(xx, gx), Zx.setStart(xx, px), Zx
    }

    function Pp(xx, px, gx, Zx) {
      let Px = {
        key: px,
        code: px,
        keyCode: gx,
        which: gx,
        cancelable: !0
      };
      Zx && ({
        altKey: Px.altKey,
        ctrlKey: Px.ctrlKey,
        shiftKey: Px.shiftKey,
        metaKey: Px.metaKey
      } = Zx);
      let Ux = new KeyboardEvent("keydown", Px);
      Ux.synthetic = !0, xx.dispatchEvent(Ux);
      let bx = new KeyboardEvent("keyup", Px);
      return bx.synthetic = !0, xx.dispatchEvent(bx), Ux.defaultPrevented || bx.defaultPrevented
    }

    function Up(xx) {
      return xx instanceof Window ? xx.pageYOffset > Math.max(0, xx.document.documentElement.scrollHeight - xx.innerHeight - 4) : xx.scrollTop > Math.max(1, xx.scrollHeight - xx.clientHeight - 4)
    }

    function bp(xx, px) {
      for (let gx = xx, Zx = px;;) {
        if (3 == gx.nodeType && Zx > 0) return {
          node: gx,
          offset: Zx
        };
        if (1 == gx.nodeType && Zx > 0) {
          if ("false" == gx.contentEditable) return null;
          gx = gx.childNodes[Zx - 1], Zx = rx(gx)
        } else {
          if (!gx.parentNode || ux(gx)) return null;
          Zx = Sx(gx), gx = gx.parentNode
        }
      }
    }

    function Fp(xx, px) {
      for (let gx = xx, Zx = px;;) {
        if (3 == gx.nodeType && Zx < gx.nodeValue.length) return {
          node: gx,
          offset: Zx
        };
        if (1 == gx.nodeType && Zx < gx.childNodes.length) {
          if ("false" == gx.contentEditable) return null;
          gx = gx.childNodes[Zx], Zx = 0
        } else {
          if (!gx.parentNode || ux(gx)) return null;
          Zx = Sx(gx) + 1, gx = gx.parentNode
        }
      }
    }
    nx.safari && nx.safari_version >= 26 && (pp = !1);
    class fp {
      constructor(xx, px) {
        let gx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.node = xx, this.offset = px, this.precise = gx
      }
      static before(xx, px) {
        return new fp(xx.parentNode, Sx(xx), px)
      }
      static after(xx, px) {
        return new fp(xx.parentNode, Sx(xx) + 1, px)
      }
    }
    var zp = function(xx) {
      return xx[xx.LTR = 0] = "LTR", xx[xx.RTL = 1] = "RTL", xx
    }(zp || (zp = {}));
    const kp = zp.LTR,
      sp = zp.RTL;

    function ap(xx) {
      let px = [];
      for (let gx = 0; gx < xx.length; gx++) px.push(1 << +xx[gx]);
      return px
    }
    const wp = ap("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"),
      Np = ap("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"),
      lp = Object.create(null),
      Ip = [];
    for (let Xb of ["()", "[]", "{}"]) {
      let xx = Xb.charCodeAt(0),
        px = Xb.charCodeAt(1);
      lp[xx] = px, lp[px] = -xx
    }

    function cp(xx) {
      return xx <= 247 ? wp[xx] : 1424 <= xx && xx <= 1524 ? 2 : 1536 <= xx && xx <= 1785 ? Np[xx - 1536] : 1774 <= xx && xx <= 2220 ? 4 : 8192 <= xx && xx <= 8204 ? 256 : 64336 <= xx && xx <= 65023 ? 4 : 1
    }
    const vp = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;
    class dp {
      get dir() {
        return this.level % 2 ? sp : kp
      }
      constructor(xx, px, gx) {
        this.from = xx, this.to = px, this.level = gx
      }
      side(xx, px) {
        return this.dir == px == xx ? this.to : this.from
      }
      forward(xx, px) {
        return xx == (this.dir == px)
      }
      static find(xx, px, gx, Zx) {
        let Px = -1;
        for (let Ux = 0; Ux < xx.length; Ux++) {
          let bx = xx[Ux];
          if (bx.from <= px && bx.to >= px) {
            if (bx.level == gx) return Ux;
            (Px < 0 || (0 != Zx ? Zx < 0 ? bx.from < px : bx.to > px : xx[Px].level > bx.level)) && (Px = Ux)
          }
        }
        if (Px < 0) throw new RangeError("Index out of range");
        return Px
      }
    }

    function Yp(xx, px) {
      if (xx.length != px.length) return !1;
      for (let gx = 0; gx < xx.length; gx++) {
        let Zx = xx[gx],
          Px = px[gx];
        if (Zx.from != Px.from || Zx.to != Px.to || Zx.direction != Px.direction || !Yp(Zx.inner, Px.inner)) return !1
      }
      return !0
    }
    const qp = [];

    function hp(xx, px, gx, Zx, Px, Ux, bx) {
      let Fx = Zx % 2 ? 2 : 1;
      if (Zx % 2 == Px % 2)
        for (let fx = px, zx = 0; fx < gx;) {
          let px = !0,
            kx = !1;
          if (zx == Ux.length || fx < Ux[zx].from) {
            let xx = qp[fx];
            xx != Fx && (px = !1, kx = 16 == xx)
          }
          let sx = px || 1 != Fx ? null : [],
            ax = px ? Zx : Zx + 1,
            wx = fx;
          xx: for (;;)
            if (zx < Ux.length && wx == Ux[zx].from) {
              if (kx) break xx;
              let Nx = Ux[zx];
              if (!px)
                for (let xx = Nx.to, px = zx + 1;;) {
                  if (xx == gx) break xx;
                  if (!(px < Ux.length && Ux[px].from == xx)) {
                    if (qp[xx] == Fx) break xx;
                    break
                  }
                  xx = Ux[px++].to
                }
              if (zx++, sx) sx.push(Nx);
              else {
                Nx.from > fx && bx.push(new dp(fx, Nx.from, ax)), np(xx, Nx.direction == kp != !(ax % 2) ? Zx + 1 : Zx, Px, Nx.inner, Nx.from, Nx.to, bx), fx = Nx.to
              }
              wx = Nx.to
            } else {
              if (wx == gx || (px ? qp[wx] != Fx : qp[wx] == Fx)) break;
              wx++
            } sx ? hp(xx, fx, wx, Zx + 1, Px, sx, bx) : fx < wx && bx.push(new dp(fx, wx, ax)), fx = wx
        } else
          for (let fx = gx, zx = Ux.length; fx > px;) {
            let gx = !0,
              kx = !1;
            if (!zx || fx > Ux[zx - 1].to) {
              let xx = qp[fx - 1];
              xx != Fx && (gx = !1, kx = 16 == xx)
            }
            let sx = gx || 1 != Fx ? null : [],
              ax = gx ? Zx : Zx + 1,
              wx = fx;
            xx: for (;;)
              if (zx && wx == Ux[zx - 1].to) {
                if (kx) break xx;
                let Nx = Ux[--zx];
                if (!gx)
                  for (let xx = Nx.from, gx = zx;;) {
                    if (xx == px) break xx;
                    if (!gx || Ux[gx - 1].to != xx) {
                      if (qp[xx - 1] == Fx) break xx;
                      break
                    }
                    xx = Ux[--gx].from
                  }
                if (sx) sx.push(Nx);
                else {
                  Nx.to < fx && bx.push(new dp(Nx.to, fx, ax)), np(xx, Nx.direction == kp != !(ax % 2) ? Zx + 1 : Zx, Px, Nx.inner, Nx.from, Nx.to, bx), fx = Nx.from
                }
                wx = Nx.from
              } else {
                if (wx == px || (gx ? qp[wx - 1] != Fx : qp[wx - 1] == Fx)) break;
                wx--
              } sx ? hp(xx, wx, fx, Zx + 1, Px, sx, bx) : wx < fx && bx.push(new dp(wx, fx, ax)), fx = wx
          }
    }

    function np(xx, px, gx, Zx, Px, Ux, bx) {
      let Fx = px % 2 ? 2 : 1;
      ! function(xx, px, gx, Zx, Px) {
        for (let Ux = 0; Ux <= Zx.length; Ux++) {
          let bx = Ux ? Zx[Ux - 1].to : px,
            Fx = Ux < Zx.length ? Zx[Ux].from : gx,
            fx = Ux ? 256 : Px;
          for (let px = bx, gx = fx, Zx = fx; px < Fx; px++) {
            let Px = cp(xx.charCodeAt(px));
            512 == Px ? Px = gx : 8 == Px && 4 == Zx && (Px = 16), qp[px] = 4 == Px ? 2 : Px, 7 & Px && (Zx = Px), gx = Px
          }
          for (let xx = bx, px = fx, Zx = fx; xx < Fx; xx++) {
            let Px = qp[xx];
            if (128 == Px) xx < Fx - 1 && px == qp[xx + 1] && 24 & px ? Px = qp[xx] = px : qp[xx] = 256;
            else if (64 == Px) {
              let Px = xx + 1;
              for (; Px < Fx && 64 == qp[Px];) Px++;
              let Ux = xx && 8 == px || Px < gx && 8 == qp[Px] ? 1 == Zx ? 1 : 8 : 256;
              for (let px = xx; px < Px; px++) qp[px] = Ux;
              xx = Px - 1
            } else 8 == Px && 1 == Zx && (qp[xx] = 1);
            px = Px, 7 & Px && (Zx = Px)
          }
        }
      }(xx, Px, Ux, Zx, Fx),
      function(xx, px, gx, Zx, Px) {
        let Ux = 1 == Px ? 2 : 1;
        for (let bx = 0, Fx = 0, fx = 0; bx <= Zx.length; bx++) {
          let zx = bx ? Zx[bx - 1].to : px,
            kx = bx < Zx.length ? Zx[bx].from : gx;
          for (let px, gx, Zx, bx = zx; bx < kx; bx++)
            if (gx = lp[px = xx.charCodeAt(bx)])
              if (gx < 0) {
                for (let xx = Fx - 3; xx >= 0; xx -= 3)
                  if (Ip[xx + 1] == -gx) {
                    let px = Ip[xx + 2],
                      gx = 2 & px ? Px : 4 & px ? 1 & px ? Ux : Px : 0;
                    gx && (qp[bx] = qp[Ip[xx]] = gx), Fx = xx;
                    break
                  }
              } else {
                if (189 == Ip.length) break;
                Ip[Fx++] = bx, Ip[Fx++] = px, Ip[Fx++] = fx
              }
          else if (2 == (Zx = qp[bx]) || 1 == Zx) {
            let xx = Zx == Px;
            fx = xx ? 0 : 1;
            for (let px = Fx - 3; px >= 0; px -= 3) {
              let gx = Ip[px + 2];
              if (2 & gx) break;
              if (xx) Ip[px + 2] |= 2;
              else {
                if (4 & gx) break;
                Ip[px + 2] |= 4
              }
            }
          }
        }
      }(xx, Px, Ux, Zx, Fx),
      function(xx, px, gx, Zx) {
        for (let Px = 0, Ux = Zx; Px <= gx.length; Px++) {
          let bx = Px ? gx[Px - 1].to : xx,
            Fx = Px < gx.length ? gx[Px].from : px;
          for (let fx = bx; fx < Fx;) {
            let bx = qp[fx];
            if (256 == bx) {
              let bx = fx + 1;
              for (;;)
                if (bx == Fx) {
                  if (Px == gx.length) break;
                  bx = gx[Px++].to, Fx = Px < gx.length ? gx[Px].from : px
                } else {
                  if (256 != qp[bx]) break;
                  bx++
                } let zx = 1 == Ux,
                kx = zx == (1 == (bx < px ? qp[bx] : Zx)) ? zx ? 1 : 2 : Zx;
              for (let px = bx, Zx = Px, Ux = Zx ? gx[Zx - 1].to : xx; px > fx;) px == Ux && (px = gx[--Zx].from, Ux = Zx ? gx[Zx - 1].to : xx), qp[--px] = kx;
              fx = bx
            } else Ux = bx, fx++
          }
        }
      }(Px, Ux, Zx, Fx), hp(xx, Px, Ux, px, gx, Zx, bx)
    }

    function op(xx, px, gx) {
      if (!xx) return [new dp(0, 0, px == sp ? 1 : 0)];
      if (px == kp && !gx.length && !vp.test(xx)) return Lp(xx.length);
      if (gx.length)
        for (; xx.length > qp.length;) qp[qp.length] = 256;
      let Zx = [],
        Px = px == kp ? 0 : 1;
      return np(xx, Px, Px, gx, 0, xx.length, Zx), Zx
    }

    function Lp(xx) {
      return [new dp(0, xx, 0)]
    }
    let Tp = "";

    function Cp(xx, px, gx, Px, Ux) {
      var bx;
      let Fx = Px.head - xx.from,
        fx = dp.find(px, Fx, null !== (bx = Px.bidiLevel) && void 0 !== bx ? bx : -1, Px.assoc),
        zx = px[fx],
        kx = zx.side(Ux, gx);
      if (Fx == kx) {
        let xx = fx += Ux ? 1 : -1;
        if (xx < 0 || xx >= px.length) return null;
        zx = px[fx = xx], Fx = zx.side(!Ux, gx), kx = zx.side(Ux, gx)
      }
      let sx = (0, Zx.Y)(xx.text, Fx, zx.forward(Ux, gx));
      (sx < zx.from || sx > zx.to) && (sx = kx), Tp = xx.text.slice(Math.min(Fx, sx), Math.max(Fx, sx));
      let ax = fx == (Ux ? px.length - 1 : 0) ? null : px[fx + (Ux ? 1 : -1)];
      return ax && sx == kx && ax.level + (Ux ? 0 : 1) < zx.level ? Zx.l.cursor(ax.side(!Ux, gx) + xx.from, ax.forward(Ux, gx) ? 1 : -1, ax.level) : Zx.l.cursor(sx + xx.from, zx.forward(Ux, gx) ? -1 : 1, zx.level)
    }

    function Hp(xx, px, gx) {
      for (let Zx = px; Zx < gx; Zx++) {
        let px = cp(xx.charCodeAt(Zx));
        if (1 == px) return kp;
        if (2 == px || 4 == px) return sp
      }
      return kp
    }
    const Bp = Zx.p.define(),
      ep = Zx.p.define(),
      Xp = Zx.p.define(),
      yp = Zx.p.define(),
      Dp = Zx.p.define(),
      Jp = Zx.p.define(),
      Qp = Zx.p.define(),
      Kp = Zx.p.define(),
      Wp = Zx.p.define(),
      tp = Zx.p.define({
        combine: xx => xx.some((xx => xx))
      }),
      Op = Zx.p.define({
        combine: xx => xx.some((xx => xx))
      }),
      Vp = Zx.p.define();
    class Mp {
      constructor(xx, px, gx, Zx, Px) {
        let Ux = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.range = xx, this.y = px, this.x = gx, this.yMargin = Zx, this.xMargin = Px, this.isSnapshot = Ux
      }
      map(xx) {
        return xx.empty ? this : new Mp(this.range.map(xx), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
      clip(xx) {
        return this.range.to <= xx.doc.length ? this : new Mp(Zx.l.cursor(xx.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
    }
    const Gp = Zx.D.define({
        map: (xx, px) => xx.map(px)
      }),
      Sp = Zx.D.define();

    function ip(xx, px, gx) {
      let Zx = xx.facet(yp);
      Zx.length ? Zx[0](px) : window.onerror && window.onerror(String(px), gx, void 0, void 0, px) || (gx ? console.error(gx + ":", px) : console.error(px))
    }
    const rp = Zx.p.define({
      combine: xx => !xx.length || xx[0]
    });
    let mp = 0;
    const Ep = Zx.p.define({
      combine: xx => xx.filter(((px, gx) => {
        for (let Zx = 0; Zx < gx; Zx++)
          if (xx[Zx].plugin == px.plugin) return !1;
        return !0
      }))
    });
    class jp {
      constructor(xx, px, gx, Zx, Px) {
        this.id = xx, this.create = px, this.domEventHandlers = gx, this.domEventObservers = Zx, this.baseExtensions = Px(this), this.extension = this.baseExtensions.concat(Ep.of({
          plugin: this,
          arg: void 0
        }))
      }
      of(xx) {
        return this.baseExtensions.concat(Ep.of({
          plugin: this,
          arg: xx
        }))
      }
      static define(xx, px) {
        const {
          eventHandlers: gx,
          eventObservers: Zx,
          provide: Px,
          UZ: Ux
        } = px || {};
        return new jp(mp++, xx, gx, Zx, (xx => {
          let px = [];
          return Ux && px.push(pg.of((px => {
            let gx = px.plugin(xx);
            return gx ? Ux(gx) : Xx.none
          }))), Px && px.push(Px(xx)), px
        }))
      }
      static fromClass(xx, px) {
        return jp.define(((px, gx) => new xx(px, gx)), px)
      }
    }
    class Rp {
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
            } catch (px) {
              if (ip(xx.state, px, "CodeMirror plugin crashed"), this.value.destroy) try {
                this.value.destroy()
              } catch (gx) {}
              this.deactivate()
            }
          }
        } else if (this.spec) try {
          this.value = this.spec.plugin.create(xx, this.spec.arg)
        } catch (px) {
          ip(xx.state, px, "CodeMirror plugin crashed"), this.deactivate()
        }
        return this
      }
      destroy(xx) {
        var px;
        if (null === (px = this.value) || void 0 === px ? void 0 : px.destroy) try {
          this.value.destroy()
        } catch (gx) {
          ip(xx.state, gx, "CodeMirror plugin crashed")
        }
      }
      deactivate() {
        this.spec = this.value = null
      }
    }
    const Ap = Zx.p.define(),
      xg = Zx.p.define(),
      pg = Zx.p.define(),
      gg = Zx.p.define(),
      Zg = Zx.p.define(),
      Pg = Zx.p.define(),
      Ug = Zx.p.define();

    function bg(xx, px) {
      let gx = xx.state.facet(Ug);
      if (!gx.length) return gx;
      let Px = gx.map((px => px instanceof Function ? px(xx) : px)),
        Ux = [];
      return Zx.y.spans(Px, px.from, px.to, {
        point() {},
        span(xx, gx, Zx, Px) {
          let bx = xx - px.from,
            Fx = gx - px.from,
            fx = Ux;
          for (let Ux = Zx.length - 1; Ux >= 0; Ux--, Px--) {
            let xx, gx = Zx[Ux].spec.bidiIsolate;
            if (null == gx && (gx = Hp(px.text, bx, Fx)), Px > 0 && fx.length && (xx = fx[fx.length - 1]).to == bx && xx.direction == gx) xx.to = Fx, fx = xx.inner;
            else {
              let xx = {
                from: bx,
                to: Fx,
                direction: gx,
                inner: []
              };
              fx.push(xx), fx = xx.inner
            }
          }
        }
      }), Ux
    }
    const Fg = Zx.p.define();

    function fg(xx) {
      let px = 0,
        gx = 0,
        Zx = 0,
        Px = 0;
      for (let Ux of xx.state.facet(Fg)) {
        let bx = Ux(xx);
        bx && (null != bx.left && (px = Math.max(px, bx.left)), null != bx.right && (gx = Math.max(gx, bx.right)), null != bx.top && (Zx = Math.max(Zx, bx.top)), null != bx.bottom && (Px = Math.max(Px, bx.bottom)))
      }
      return {
        left: px,
        right: gx,
        top: Zx,
        bottom: Px
      }
    }
    const zg = Zx.p.define();
    class kg {
      constructor(xx, px, gx, Zx) {
        this.fromA = xx, this.toA = px, this.fromB = gx, this.toB = Zx
      }
      join(xx) {
        return new kg(Math.min(this.fromA, xx.fromA), Math.max(this.toA, xx.toA), Math.min(this.fromB, xx.fromB), Math.max(this.toB, xx.toB))
      }
      addToSet(xx) {
        let px = xx.length,
          gx = this;
        for (; px > 0; px--) {
          let Zx = xx[px - 1];
          if (!(Zx.fromA > gx.toA)) {
            if (Zx.toA < gx.fromA) break;
            gx = gx.join(Zx), xx.splice(px - 1, 1)
          }
        }
        return xx.splice(px, 0, gx), xx
      }
      static extendWithRanges(xx, px) {
        if (0 == px.length) return xx;
        let gx = [];
        for (let Zx = 0, Px = 0, Ux = 0;;) {
          let bx = Zx < xx.length ? xx[Zx].fromB : 1e9,
            Fx = Px < px.length ? px[Px] : 1e9,
            fx = Math.min(bx, Fx);
          if (1e9 == fx) break;
          let zx = fx + Ux,
            kx = fx,
            sx = zx;
          for (;;)
            if (Px < px.length && px[Px] <= kx) {
              let gx = px[Px + 1];
              Px += 2, kx = Math.max(kx, gx);
              for (let px = Zx; px < xx.length && xx[px].fromB <= kx; px++) Ux = xx[px].toA - xx[px].toB;
              sx = Math.max(sx, gx + Ux)
            } else {
              if (!(Zx < xx.length && xx[Zx].fromB <= kx)) break;
              {
                let px = xx[Zx++];
                kx = Math.max(kx, px.toB), sx = Math.max(sx, px.toA), Ux = px.toA - px.toB
              }
            } gx.push(new kg(zx, sx, fx, kx))
        }
        return gx
      }
    }
    class sg {
      constructor(xx, px, gx) {
        this.view = xx, this.state = px, this.transactions = gx, this.flags = 0, this.startState = xx.state, this.changes = Zx.ChangeSet.empty(this.startState.doc.length);
        for (let Zx of gx) this.changes = this.changes.compose(Zx.changes);
        let Px = [];
        this.changes.iterChangedRanges(((xx, px, gx, Zx) => Px.push(new kg(xx, px, gx, Zx)))), this.changedRanges = Px
      }
      static create(xx, px, gx) {
        return new sg(xx, px, gx)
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
    const ag = [];
    class wg {
      constructor(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.dom = xx, this.length = px, this.flags = gx, this.parent = null, xx.cmTile = this
      }
      get breakAfter() {
        return 1 & this.flags
      }
      get children() {
        return ag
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
          xx && function(xx, px) {
            for (let gx = xx.attributes.length - 1; gx >= 0; gx--) {
              let Zx = xx.attributes[gx].name;
              null == px[Zx] && xx.removeAttribute(Zx)
            }
            for (let gx in px) {
              let Zx = px[gx];
              "style" == gx ? xx.style.cssText = Zx : xx.getAttribute(gx) != Zx && xx.setAttribute(gx, Zx)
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
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.posAtStart;
        for (let gx of this.children) {
          if (gx == xx) return px;
          px += gx.length + gx.breakAfter
        }
        throw new RangeError("Invalid child in posBefore")
      }
      posAfter(xx) {
        return this.posBefore(xx) + xx.length
      }
      covers(xx) {
        return !0
      }
      coordsIn(xx, px) {
        return null
      }
      domPosFor(xx, px) {
        let gx = Sx(this.dom),
          Zx = this.length ? xx > 0 : px > 0;
        return new fp(this.parent.dom, gx + (Zx ? 1 : 0), 0 == xx || xx == this.length)
      }
      markDirty(xx) {
        this.flags &= -3, xx && (this.flags |= 4), this.parent && 2 & this.parent.flags && this.parent.markDirty(!1)
      }
      get overrideDOMText() {
        return null
      }
      get root() {
        for (let xx = this; xx; xx = xx.parent)
          if (xx instanceof Ig) return xx;
        return null
      }
      static get(xx) {
        return xx.cmTile
      }
    }
    class Ng extends wg {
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
        let px, gx = this.dom,
          Zx = null,
          Px = (null === xx || void 0 === xx ? void 0 : xx.node) == gx ? xx : null,
          Ux = 0;
        for (let bx of this.children) {
          if (bx.sync(xx), Ux += bx.length + bx.breakAfter, px = Zx ? Zx.nextSibling : gx.firstChild, Px && px != bx.dom && (Px.written = !0), bx.dom.parentNode == gx)
            for (; px && px != bx.dom;) px = lg(px);
          else gx.insertBefore(bx.dom, px);
          Zx = bx.dom
        }
        for (px = Zx ? Zx.nextSibling : gx.firstChild, Px && px && (Px.written = !0); px;) px = lg(px);
        this.length = Ux
      }
    }

    function lg(xx) {
      let px = xx.nextSibling;
      return xx.parentNode.removeChild(xx), px
    }
    class Ig extends Ng {
      constructor(xx, px) {
        super(px), this.view = xx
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
          let px = wg.get(xx);
          if (px && this.owns(px)) return px;
          xx = xx.parentNode
        }
      }
      blockTiles(xx) {
        for (let px = [], gx = this, Zx = 0, Px = 0;;)
          if (Zx == gx.children.length) {
            if (!px.length) return;
            gx = gx.parent, gx.breakAfter && Px++, Zx = px.pop()
          } else {
            let Ux = gx.children[Zx++];
            if (Ux instanceof cg) px.push(Zx), gx = Ux, Zx = 0;
            else {
              let px = Px + Ux.length,
                gx = xx(Ux, Px);
              if (void 0 !== gx) return gx;
              Px = px + Ux.breakAfter
            }
          }
      }
      resolveBlock(xx, px) {
        let gx, Zx, Px = -1,
          Ux = -1;
        if (this.blockTiles(((bx, Fx) => {
            let fx = Fx + bx.length;
            if (xx >= Fx && xx <= fx) {
              if (bx.isWidget() && px >= -1 && px <= 1) {
                if (32 & bx.flags) return !0;
                16 & bx.flags && (gx = void 0)
              }(Fx < xx || xx == fx && (px < -1 ? bx.length : bx.covers(1))) && (!gx || !bx.isWidget() && gx.isWidget()) && (gx = bx, Px = xx - Fx), (fx > xx || xx == Fx && (px > 1 ? bx.length : bx.covers(-1))) && (!Zx || !bx.isWidget() && Zx.isWidget()) && (Zx = bx, Ux = xx - Fx)
            }
          })), !gx && !Zx) throw new Error("No tile at position " + xx);
        return gx && px < 0 || !Zx ? {
          tile: gx,
          offset: Px
        } : {
          tile: Zx,
          offset: Ux
        }
      }
    }
    class cg extends Ng {
      constructor(xx, px) {
        super(xx), this.wrapper = px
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
      static of (xx, px) {
        let gx = new cg(px || document.createElement(xx.tagName), xx);
        return px || (gx.flags |= 4), gx
      }
    }
    class vg extends Ng {
      constructor(xx, px) {
        super(xx), this.attrs = px
      }
      isLine() {
        return !0
      }
      static start(xx, px, gx) {
        let Zx = new vg(px || document.createElement("div"), xx);
        return px && gx || (Zx.flags |= 4), Zx
      }
      get domAttrs() {
        return this.attrs
      }
      resolveInline(xx, px, gx) {
        let Zx = null,
          Px = -1,
          Ux = null,
          bx = -1;
        ! function xx(Fx, fx) {
          for (let zx = 0, kx = 0; zx < Fx.children.length && kx <= fx; zx++) {
            let sx = Fx.children[zx],
              ax = kx + sx.length;
            ax >= fx && (sx.isComposite() ? xx(sx, fx - kx) : (!Ux || Ux.isHidden && (px > 0 || gx && dg(Ux, sx))) && (ax > fx || 32 & sx.flags) ? (Ux = sx, bx = fx - kx) : (kx < fx || 16 & sx.flags && !sx.isHidden) && (Zx = sx, Px = fx - kx)), kx = ax
          }
        }(this, xx);
        let Fx = (px < 0 ? Zx : Ux) || Zx || Ux;
        return Fx ? {
          tile: Fx,
          offset: Fx == Zx ? Px : bx
        } : null
      }
      coordsIn(xx, px) {
        let gx = this.resolveInline(xx, px, !0);
        return gx ? gx.tile.coordsIn(Math.max(0, gx.offset), px) : function(xx) {
          let px = xx.dom.lastChild;
          if (!px) return xx.dom.getBoundingClientRect();
          let gx = Mx(px);
          return gx[gx.length - 1] || null
        }(this)
      }
      domIn(xx, px) {
        let gx = this.resolveInline(xx, px);
        if (gx) {
          let {
            tile: xx,
            offset: Zx
          } = gx;
          if (this.dom.contains(xx.dom)) return xx.isText() ? new fp(xx.dom, Math.min(xx.dom.nodeValue.length, Zx)) : xx.domPosFor(Zx, 16 & xx.flags ? 1 : 32 & xx.flags ? -1 : px);
          let Px = gx.tile.parent,
            Ux = !1;
          for (let px of Px.children) {
            if (Ux) return new fp(px.dom, 0);
            px == gx.tile && (Ux = !0)
          }
        }
        return new fp(this.dom, 0)
      }
    }

    function dg(xx, px) {
      let gx = xx.coordsIn(0, 1),
        Zx = px.coordsIn(0, 1);
      return gx && Zx && Zx.top < gx.bottom
    }
    class Yg extends Ng {
      constructor(xx, px) {
        super(xx), this.mark = px
      }
      get domAttrs() {
        return this.mark.attrs
      }
      static of (xx, px) {
        let gx = new Yg(px || document.createElement(xx.tagName), xx);
        return px || (gx.flags |= 4), gx
      }
    }
    class qg extends wg {
      constructor(xx, px) {
        super(xx, px.length), this.text = px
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
      coordsIn(xx, px) {
        let gx = this.dom.nodeValue.length;
        xx > gx && (xx = gx);
        let Zx = xx,
          Px = xx,
          Ux = 0;
        0 == xx && px < 0 || xx == gx && px >= 0 ? nx.chrome || nx.gecko || (xx ? (Zx--, Ux = 1) : Px < gx && (Px++, Ux = -1)) : px < 0 ? Zx-- : Px < gx && Px++;
        let bx = Zp(this.dom, Zx, Px).getClientRects();
        if (!bx.length) return null;
        let Fx = bx[(Ux ? Ux < 0 : px >= 0) ? 0 : bx.length - 1];
        return nx.safari && !Ux && 0 == Fx.width && (Fx = Array.prototype.find.call(bx, (xx => xx.width)) || Fx), Ux ? mx(Fx, Ux < 0) : Fx || null
      }
      static of (xx, px) {
        let gx = new qg(px || document.createTextNode(xx), xx);
        return px || (gx.flags |= 2), gx
      }
    }
    class hg extends wg {
      constructor(xx, px, gx, Zx) {
        super(xx, px, Zx), this.widget = gx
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
      coordsIn(xx, px) {
        return this.coordsInWidget(xx, px, !1)
      }
      coordsInWidget(xx, px, gx) {
        let Zx = this.widget.coordsAt(this.dom, xx, px);
        if (Zx) return Zx;
        if (gx) return mx(this.dom.getBoundingClientRect(), this.length ? 0 == xx : px <= 0);
        {
          let px = this.dom.getClientRects(),
            gx = null;
          if (!px.length) return null;
          let Zx = !!(16 & this.flags) || !(32 & this.flags) && xx > 0;
          for (let Px = Zx ? px.length - 1 : 0; gx = px[Px], !(xx > 0 ? 0 == Px : Px == px.length - 1 || gx.top < gx.bottom); Px += Zx ? -1 : 1);
          return mx(gx, !Zx)
        }
      }
      get overrideDOMText() {
        if (!this.length) return Zx.I.empty;
        let {
          root: xx
        } = this;
        if (!xx) return Zx.I.empty;
        let px = this.posAtStart;
        return xx.view.state.doc.slice(px, px + this.length)
      }
      destroy() {
        super.destroy(), this.widget.destroy(this.dom)
      }
      static of (xx, px, gx, Zx, Px) {
        return Px || (Px = xx.toDOM(px), xx.editable || (Px.contentEditable = "false")), new hg(Px, gx, xx, Zx)
      }
    }
    class ng extends wg {
      constructor(xx) {
        let px = document.createElement("img");
        px.className = "cm-widgetBuffer", px.setAttribute("aria-hidden", "true"), super(px, 0, xx)
      }
      get isHidden() {
        return !0
      }
      get overrideDOMText() {
        return Zx.I.empty
      }
      coordsIn(xx) {
        return this.dom.getBoundingClientRect()
      }
    }
    class og {
      constructor(xx) {
        this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = xx
      }
      advance(xx, px, gx) {
        let {
          tile: Zx,
          index: Px,
          beforeBreak: Ux,
          parents: bx
        } = this;
        for (; xx || px > 0;)
          if (Zx.isComposite())
            if (Ux) {
              if (!xx) break;
              gx && gx.break(), xx--, Ux = !1
            } else if (Px == Zx.children.length) {
          if (!xx && !bx.length) break;
          gx && gx.leave(Zx), Ux = !!Zx.breakAfter, ({
            tile: Zx,
            index: Px
          } = bx.pop()), Px++
        } else {
          let Fx = Zx.children[Px],
            fx = Fx.breakAfter;
          !(px > 0 ? Fx.length <= xx : Fx.length < xx) || gx && !1 === gx.skip(Fx, 0, Fx.length) && Fx.isComposite ? (bx.push({
            tile: Zx,
            index: Px
          }), Zx = Fx, Px = 0, gx && Fx.isComposite() && gx.enter(Fx)) : (Ux = !!fx, Px++, xx -= Fx.length)
        } else if (Px == Zx.length) Ux = !!Zx.breakAfter, ({
          tile: Zx,
          index: Px
        } = bx.pop()), Px++;
        else {
          if (!xx) break;
          {
            let px = Math.min(xx, Zx.length - Px);
            gx && gx.skip(Zx, Px, Px + px), xx -= px, Px += px
          }
        }
        return this.tile = Zx, this.index = Px, this.beforeBreak = Ux, this
      }
      get root() {
        return this.parents.length ? this.parents[0].tile : this.tile
      }
    }
    class Lg {
      constructor(xx, px, gx, Zx) {
        this.from = xx, this.to = px, this.wrapper = gx, this.rank = Zx
      }
    }
    class Tg {
      constructor(xx, px, gx) {
        this.cache = xx, this.root = px, this.blockWrappers = gx, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0
      }
      addText(xx, px, gx, Zx) {
        var Px;
        this.flushBuffer();
        let Ux = this.ensureMarks(px, gx),
          bx = Ux.lastChild;
        if (bx && bx.isText() && !(8 & bx.flags) && bx.length + xx.length < 512) {
          this.cache.reused.set(bx, 2), (Ux.children[Ux.children.length - 1] = new qg(bx.dom, bx.text + xx)).parent = Ux
        } else Ux.append(Zx || qg.of(xx, null === (Px = this.cache.find(qg)) || void 0 === Px ? void 0 : Px.dom));
        this.pos += xx.length, this.afterWidget = null
      }
      addComposition(xx, px) {
        let gx = this.curLine;
        gx.dom != px.line.dom && (gx.setDOM(this.cache.reused.has(px.line) ? Dg(px.line.dom) : px.line.dom), this.cache.reused.set(px.line, 2));
        let Zx = gx;
        for (let bx = px.marks.length - 1; bx >= 0; bx--) {
          let xx = px.marks[bx],
            gx = Zx.lastChild;
          if (gx instanceof Yg && gx.mark.eq(xx.mark)) gx.dom != xx.dom && gx.setDOM(Dg(xx.dom)), Zx = gx;
          else {
            if (this.cache.reused.get(xx)) {
              let px = wg.get(xx.dom);
              px && px.setDOM(Dg(xx.dom))
            }
            let px = Yg.of(xx.mark, xx.dom);
            Zx.append(px), Zx = px
          }
          this.cache.reused.set(xx, 2)
        }
        let Px = wg.get(xx.text);
        Px && this.cache.reused.set(Px, 2);
        let Ux = new qg(xx.text, xx.text.nodeValue);
        Ux.flags |= 8, Zx.append(Ux)
      }
      addInlineWidget(xx, px, gx) {
        let Zx = this.afterWidget && 48 & xx.flags && (48 & this.afterWidget.flags) == (48 & xx.flags);
        Zx || this.flushBuffer();
        let Px = this.ensureMarks(px, gx);
        Zx || 16 & xx.flags || Px.append(this.getBuffer(1)), Px.append(xx), this.pos += xx.length, this.afterWidget = xx
      }
      addMark(xx, px, gx) {
        this.flushBuffer(), this.ensureMarks(px, gx).append(xx), this.pos += xx.length, this.afterWidget = null
      }
      addBlockWidget(xx) {
        this.getBlockPos().append(xx), this.pos += xx.length, this.lastBlock = xx, this.endLine()
      }
      continueWidget(xx) {
        (this.afterWidget || this.lastBlock).length += xx, this.pos += xx
      }
      addLineStart(xx, px) {
        var gx;
        xx || (xx = yg);
        let Zx = vg.start(xx, px || (null === (gx = this.cache.find(vg)) || void 0 === gx ? void 0 : gx.dom), !!px);
        this.getBlockPos().append(this.lastBlock = this.curLine = Zx)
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
      ensureMarks(xx, px) {
        var gx;
        let Zx = this.curLine;
        for (let Px = xx.length - 1; Px >= 0; Px--) {
          let Ux, bx = xx[Px];
          if (px > 0 && (Ux = Zx.lastChild) && Ux instanceof Yg && Ux.mark.eq(bx)) Zx = Ux, px--;
          else {
            let xx = Yg.of(bx, null === (gx = this.cache.find(Yg, (xx => xx.mark.eq(bx)))) || void 0 === gx ? void 0 : gx.dom);
            Zx.append(xx), Zx = xx, px = 0
          }
        }
        return Zx
      }
      endLine() {
        if (this.curLine) {
          this.flushBuffer();
          let xx = this.curLine.lastChild;
          xx && Xg(this.curLine, !1) && ("BR" == xx.dom.nodeName || !xx.isWidget() || nx.ios && Xg(this.curLine, !0)) || this.curLine.append(this.cache.findWidget(Qg, 0, 32) || new hg(Qg.toDOM(), 0, Qg, 32)), this.curLine = this.afterWidget = null
        }
      }
      updateBlockWrappers() {
        this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0);
        for (let xx = this.wrappers.length - 1; xx >= 0; xx--) this.wrappers[xx].to < this.pos && this.wrappers.splice(xx, 1);
        for (let xx = this.blockWrappers; xx.value && xx.from <= this.pos; xx.next())
          if (xx.to >= this.pos) {
            let px = new Lg(xx.from, xx.to, xx.value, xx.rank),
              gx = this.wrappers.length;
            for (; gx > 0 && (this.wrappers[gx - 1].rank - px.rank || this.wrappers[gx - 1].to - px.to) < 0;) gx--;
            this.wrappers.splice(gx, 0, px)
          } this.wrapperPos = this.pos
      }
      getBlockPos() {
        var xx;
        this.updateBlockWrappers();
        let px = this.root;
        for (let gx of this.wrappers) {
          let Zx = px.lastChild;
          if (gx.from < this.pos && Zx instanceof cg && Zx.wrapper.eq(gx.wrapper)) px = Zx;
          else {
            let Zx = cg.of(gx.wrapper, null === (xx = this.cache.find(cg, (xx => xx.wrapper.eq(gx.wrapper)))) || void 0 === xx ? void 0 : xx.dom);
            px.append(Zx), px = Zx
          }
        }
        return px
      }
      blockPosCovered() {
        let xx = this.lastBlock;
        return null != xx && !xx.breakAfter && (!xx.isWidget() || (160 & xx.flags) > 0)
      }
      getBuffer(xx) {
        let px = 2 | (xx < 0 ? 16 : 32),
          gx = this.cache.find(ng, void 0, 1);
        return gx && (gx.flags = px), gx || new ng(px)
      }
      flushBuffer() {
        !this.afterWidget || 32 & this.afterWidget.flags || (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null)
      }
    }
    class Cg {
      constructor(xx) {
        this.skipCount = 0, this.text = "", this.textOff = 0, this.cursor = xx.iter()
      }
      skip(xx) {
        this.textOff + xx <= this.text.length ? this.textOff += xx : (this.skipCount += xx - (this.text.length - this.textOff), this.text = "", this.textOff = 0)
      }
      next(xx) {
        if (this.textOff == this.text.length) {
          let {
            value: px,
            lineBreak: gx,
            done: Zx
          } = this.cursor.next(this.skipCount);
          if (this.skipCount = 0, Zx) throw new Error("Ran out of text content when drawing inline views");
          this.text = px;
          let Px = this.textOff = Math.min(xx, px.length);
          return gx ? null : px.slice(0, Px)
        }
        let px = Math.min(this.text.length, this.textOff + xx),
          gx = this.text.slice(this.textOff, px);
        return this.textOff = px, gx
      }
    }
    const Hg = [hg, vg, qg, Yg, ng, cg, Ig];
    for (let Xb = 0; Xb < Hg.length; Xb++) Hg[Xb].bucket = Xb;
    class Bg {
      constructor(xx) {
        this.view = xx, this.buckets = Hg.map((() => [])), this.index = Hg.map((() => 0)), this.reused = new Map
      }
      add(xx) {
        let px = xx.constructor.bucket,
          gx = this.buckets[px];
        gx.length < 6 ? gx.push(xx) : gx[this.index[px] = (this.index[px] + 1) % 6] = xx
      }
      find(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
          Zx = xx.bucket,
          Px = this.buckets[Zx],
          Ux = this.index[Zx];
        for (let bx = Px.length - 1; bx >= 0; bx--) {
          let xx = (bx + Ux) % Px.length,
            Fx = Px[xx];
          if ((!px || px(Fx)) && !this.reused.has(Fx)) return Px.splice(xx, 1), xx < Ux && this.index[Zx]--, this.reused.set(Fx, gx), Fx
        }
        return null
      }
      findWidget(xx, px, gx) {
        let Zx = this.buckets[0];
        if (Zx.length)
          for (let Px = 0, Ux = 0;; Px++) {
            if (Px == Zx.length) {
              if (Ux) return null;
              Ux = 1, Px = 0
            }
            let bx = Zx[Px];
            if (!this.reused.has(bx) && (0 == Ux ? bx.widget.compare(xx) : bx.widget.constructor == xx.constructor && xx.updateDOM(bx.dom, this.view, bx.widget))) return Zx.splice(Px, 1), Px < this.index[0] && this.index[0]--, bx.widget == xx && bx.length == px && (497 & bx.flags) == gx ? (this.reused.set(bx, 1), bx) : (this.reused.set(bx, 2), new hg(bx.dom, px, xx, -498 & bx.flags | gx))
          }
      }
      reuse(xx) {
        return this.reused.set(xx, 1), xx
      }
      maybeReuse(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        if (!this.reused.has(xx)) return this.reused.set(xx, px), xx.dom
      }
      clear() {
        for (let xx = 0; xx < this.buckets.length; xx++) this.buckets[xx].length = this.index[xx] = 0
      }
    }
    class eg {
      constructor(xx, px, gx, Px, Ux) {
        this.view = xx, this.UZ = Px, this.disallowBlockEffectsFor = Ux, this.openWidget = !1, this.openMarks = 0, this.cache = new Bg(xx), this.text = new Cg(xx.state.doc), this.builder = new Tg(this.cache, new Ig(xx, xx.contentDOM), Zx.y.iter(gx)), this.cache.reused.set(px, 2), this.old = new og(px), this.reuseWalker = {
          skip: (xx, px, gx) => {
            if (this.cache.add(xx), xx.isComposite()) return !1
          },
          enter: xx => this.cache.add(xx),
          leave: () => {},
          break: () => {}
        }
      }
      run(xx, px) {
        let gx = px && this.getCompositionContext(px.text);
        for (let Zx = 0, Px = 0, Ux = 0;;) {
          let bx = Ux < xx.length ? xx[Ux++] : null,
            Fx = bx ? bx.fromA : this.old.root.length;
          if (Fx > Zx) {
            let xx = Fx - Zx;
            this.preserve(xx, !Ux, !bx), Zx = Fx, Px += xx
          }
          if (!bx) break;
          px && bx.fromA <= px.range.fromA && bx.toA >= px.range.toA ? (this.forward(bx.fromA, px.range.fromA, px.range.fromA < px.range.toA ? 1 : -1), this.emit(Px, px.range.fromB), this.cache.clear(), this.builder.addComposition(px, gx), this.text.skip(px.range.toB - px.range.fromB), this.forward(px.range.fromA, bx.toA), this.emit(px.range.toB, bx.toB)) : (this.forward(bx.fromA, bx.toA), this.emit(Px, bx.toB)), Px = bx.toB, Zx = bx.toA
        }
        return this.builder.curLine && this.builder.endLine(), this.builder.root
      }
      preserve(xx, px, gx) {
        let Zx = function(xx) {
            let px = [];
            for (let gx = xx.parents.length; gx > 1; gx--) {
              let Zx = gx == xx.parents.length ? xx.tile : xx.parents[gx].tile;
              Zx instanceof Yg && px.push(Zx.mark)
            }
            return px
          }(this.old),
          Px = this.openMarks;
        this.old.advance(xx, gx ? 1 : -1, {
          skip: (xx, px, gx) => {
            if (xx.isWidget())
              if (this.openWidget) this.builder.continueWidget(gx - px);
              else {
                let Ux = gx > 0 || px < xx.length ? hg.of(xx.widget, this.view, gx - px, 496 & xx.flags, this.cache.maybeReuse(xx)) : this.cache.reuse(xx);
                256 & Ux.flags ? (Ux.flags &= -2, this.builder.addBlockWidget(Ux)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(Ux, Zx, Px), Px = Zx.length)
              }
            else if (xx.isText()) this.builder.ensureLine(null), px || gx != xx.length || this.cache.reused.has(xx) ? (this.cache.add(xx), this.builder.addText(xx.text.slice(px, gx), Zx, Px)) : this.builder.addText(xx.text, Zx, Px, this.cache.reuse(xx)), Px = Zx.length;
            else if (xx.isLine()) xx.flags &= -2, this.cache.reused.set(xx, 1), this.builder.addLine(xx);
            else if (xx instanceof ng) this.cache.add(xx);
            else {
              if (!(xx instanceof Yg)) return !1;
              this.builder.ensureLine(null), this.builder.addMark(xx, Zx, Px), this.cache.reused.set(xx, 1), Px = Zx.length
            }
            this.openWidget = !1
          },
          enter: xx => {
            xx.isLine() ? this.builder.addLineStart(xx.attrs, this.cache.maybeReuse(xx)) : (this.cache.add(xx), xx instanceof Yg && Zx.unshift(xx.mark)), this.openWidget = !1
          },
          leave: xx => {
            xx.isLine() ? Zx.length && (Zx.length = Px = 0) : xx instanceof Yg && (Zx.shift(), Px = Math.min(Px, Zx.length))
          },
          break: () => {
            this.builder.addBreak(), this.openWidget = !1
          }
        }), this.text.skip(xx)
      }
      emit(xx, px) {
        let gx = null,
          Px = this.builder,
          Ux = 0,
          bx = Zx.y.spans(this.UZ, xx, px, {
            point: (xx, px, Zx, bx, Fx, fx) => {
              if (Zx instanceof Jx) {
                if (this.disallowBlockEffectsFor[fx]) {
                  if (Zx.block) throw new RangeError("Block decorations may not be specified via plugins");
                  if (px > this.view.state.doc.lineAt(xx).to) throw new RangeError("Decorations that replace line breaks may not be specified via plugins")
                }
                if (Ux = bx.length, Fx > bx.length) Px.continueWidget(px - xx);
                else {
                  let Ux = Zx.widget || (Zx.block ? Jg.block : Jg.inline),
                    fx = function(xx) {
                      let px = xx.isReplace ? (xx.startSide < 0 ? 64 : 0) | (xx.endSide > 0 ? 128 : 0) : xx.startSide > 0 ? 32 : 16;
                      xx.block && (px |= 256);
                      return px
                    }(Zx),
                    zx = this.cache.findWidget(Ux, px - xx, fx) || hg.of(Ux, this.view, px - xx, fx);
                  Zx.block ? (Zx.startSide > 0 && Px.addLineStartIfNotCovered(gx), Px.addBlockWidget(zx)) : (Px.ensureLine(gx), Px.addInlineWidget(zx, bx, Fx))
                }
                gx = null
              } else gx = function(xx, px) {
                let gx = px.spec.attributes,
                  Zx = px.spec.class;
                if (!gx && !Zx) return xx;
                xx || (xx = {
                  class: "cm-line"
                });
                gx && ox(gx, xx);
                Zx && (xx.class += " " + Zx);
                return xx
              }(gx, Zx);
              px > xx && this.text.skip(px - xx)
            },
            span: (xx, px, Zx, Ux) => {
              for (let bx = xx; bx < px;) {
                let Fx = this.text.next(Math.min(512, px - bx));
                null == Fx ? (Px.addLineStartIfNotCovered(gx), Px.addBreak(), bx++) : (Px.ensureLine(gx), Px.addText(Fx, Zx, bx == xx ? Ux : Zx.length), bx += Fx.length), gx = null
              }
            }
          });
        Px.addLineStartIfNotCovered(gx), this.openWidget = bx > Ux, this.openMarks = bx
      }
      forward(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        px - xx <= 10 ? this.old.advance(px - xx, gx, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(px - xx - 10, -1), this.old.advance(5, gx, this.reuseWalker))
      }
      getCompositionContext(xx) {
        let px = [],
          gx = null;
        for (let Zx = xx.parentNode;; Zx = Zx.parentNode) {
          let xx = wg.get(Zx);
          if (Zx == this.view.contentDOM) break;
          xx instanceof Yg ? px.push(xx) : (null === xx || void 0 === xx ? void 0 : xx.isLine()) ? gx = xx : xx instanceof cg || ("DIV" != Zx.nodeName || gx || Zx == this.view.contentDOM ? gx || px.push(Yg.of(new yx({
            tagName: Zx.nodeName.toLowerCase(),
            attributes: Hx(Zx)
          }), Zx)) : gx = new vg(Zx, yg))
        }
        return {
          line: gx,
          marks: px
        }
      }
    }

    function Xg(xx, px) {
      let gx = xx => {
        for (let Zx of xx.children)
          if ((px ? Zx.isText() : Zx.length) || gx(Zx)) return !0;
        return !1
      };
      return gx(xx)
    }
    const yg = {
      class: "cm-line"
    };

    function Dg(xx) {
      let px = wg.get(xx);
      return px && px.setDOM(xx.cloneNode()), xx
    }
    class Jg extends Bx {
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
    Jg.inline = new Jg("span"), Jg.block = new Jg("div");
    const Qg = new class extends Bx {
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
    class Kg {
      constructor(xx) {
        this.view = xx, this.UZ = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = Xx.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidthTo = 0, this.impreciseAnchor = null, this.impreciseHead = null, this.forceSelection = !1, this.lastUpdate = Date.now(), this.updateDeco(), this.tile = new Ig(xx, xx.contentDOM), this.updateInner([new kg(0, 0, 0, xx.state.doc.length)], null)
      }
      update(xx) {
        var px;
        let gx = xx.changedRanges;
        this.minWidth > 0 && gx.length && (gx.every((xx => {
          let {
            fromA: px,
            toA: gx
          } = xx;
          return gx < this.minWidthFrom || px > this.minWidthTo
        })) ? (this.minWidthFrom = xx.changes.mapPos(this.minWidthFrom, 1), this.minWidthTo = xx.changes.mapPos(this.minWidthTo, 1)) : this.minWidth = this.minWidthFrom = this.minWidthTo = 0), this.updateEditContextFormatting(xx);
        let Px = -1;
        this.view.inputState.composing >= 0 && !this.view.observer.editContext && ((null === (px = this.domChanged) || void 0 === px ? void 0 : px.newSel) ? Px = this.domChanged.newSel.head : function(xx, px) {
          let gx = !1;
          px && xx.iterChangedRanges(((xx, Zx) => {
            xx < px.to && Zx > px.from && (gx = !0)
          }));
          return gx
        }(xx.changes, this.hasComposition) || xx.selectionSet || (Px = xx.state.selection.main.head));
        let Ux = Px > -1 ? function(xx, px, gx) {
          let Zx = tg(xx, gx);
          if (!Zx) return null;
          let {
            node: Px,
            from: Ux,
            to: bx
          } = Zx, Fx = Px.nodeValue;
          if (/[\n\r]/.test(Fx)) return null;
          if (xx.state.doc.sliceString(Zx.from, Zx.to) != Fx) return null;
          let fx = px.invertedDesc;
          return {
            range: new kg(fx.mapPos(Ux), fx.mapPos(bx), Ux, bx),
            text: Px
          }
        }(this.view, xx.changes, Px) : null;
        if (this.domChanged = null, this.hasComposition) {
          let {
            from: px,
            to: Zx
          } = this.hasComposition;
          gx = new kg(px, Zx, xx.changes.mapPos(px, -1), xx.changes.mapPos(Zx, 1)).addToSet(gx.slice())
        }
        this.hasComposition = Ux ? {
          from: Ux.range.fromB,
          to: Ux.range.toB
        } : null, (nx.ie || nx.chrome) && !Ux && xx && xx.state.doc.lines != xx.startState.doc.lines && (this.forceSelection = !0);
        let bx = this.UZ,
          Fx = this.blockWrappers;
        this.updateDeco();
        let fx = function(xx, px, gx) {
          let Px = new Og;
          return Zx.y.compare(xx, px, gx, Px), Px.changes
        }(bx, this.UZ, xx.changes);
        fx.length && (gx = kg.extendWithRanges(gx, fx));
        let zx = function(xx, px, gx) {
          let Px = new Vg;
          return Zx.y.compare(xx, px, gx, Px), Px.changes
        }(Fx, this.blockWrappers, xx.changes);
        return zx.length && (gx = kg.extendWithRanges(gx, zx)), Ux && !gx.some((xx => xx.fromA <= Ux.range.fromA && xx.toA >= Ux.range.toA)) && (gx = Ux.range.addToSet(gx.slice())), !(2 & this.tile.flags && 0 == gx.length) && (this.updateInner(gx, Ux), xx.transactions.length && (this.lastUpdate = Date.now()), !0)
      }
      updateInner(xx, px) {
        this.view.viewState.mustMeasureContent = !0;
        let {
          observer: gx
        } = this.view;
        gx.ignore((() => {
          if (px || xx.length) {
            let gx = this.tile,
              Zx = new eg(this.view, gx, this.blockWrappers, this.UZ, this.dynamicDecorationMap);
            px && wg.get(px.text) && Zx.cache.reused.set(wg.get(px.text), 2), this.tile = Zx.run(xx, px), Wg(gx, Zx.cache.reused)
          }
          this.tile.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + "px", this.tile.dom.style.flexBasis = this.minWidth ? this.minWidth + "px" : "";
          let Zx = nx.chrome || nx.ios ? {
            node: gx.selectionRange.focusNode,
            written: !1
          } : void 0;
          this.tile.sync(Zx), !Zx || !Zx.written && gx.selectionRange.focusNode == Zx.node && this.tile.dom.contains(Zx.node) || (this.forceSelection = !0), this.tile.dom.style.height = ""
        }));
        let Zx = [];
        if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length)
          for (let Px of this.tile.children) Px.isWidget() && Px.widget instanceof Mg && Zx.push(Px.dom);
        gx.updateGaps(Zx)
      }
      updateEditContextFormatting(xx) {
        this.editContextFormatting = this.editContextFormatting.map(xx.changes);
        for (let px of xx.transactions)
          for (let xx of px.effects) xx.is(Sp) && (this.editContextFormatting = xx.value)
      }
      updateSelection() {
        let xx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this.view.observer.selectionRange.focusNode || this.view.observer.readSelectionRange();
        let {
          dom: px
        } = this.tile, gx = this.view.root.activeElement, Zx = gx == px, Px = !Zx && !(this.view.state.facet(rp) || px.tabIndex > -1) && Vx(px, this.view.observer.selectionRange) && !(gx && px.contains(gx));
        if (!(Zx || xx || Px)) return;
        let Ux = this.forceSelection;
        this.forceSelection = !1;
        let bx, Fx, fx = this.view.state.selection.main;
        if (fx.empty ? Fx = bx = this.inlineDOMNearPos(fx.anchor, fx.assoc || 1) : (Fx = this.inlineDOMNearPos(fx.head, fx.head == fx.from ? 1 : -1), bx = this.inlineDOMNearPos(fx.anchor, fx.anchor == fx.from ? 1 : -1)), nx.gecko && fx.empty && !this.hasComposition && (1 == (zx = bx).node.nodeType && zx.node.firstChild && (0 == zx.offset || "false" == zx.node.childNodes[zx.offset - 1].contentEditable) && (zx.offset == zx.node.childNodes.length || "false" == zx.node.childNodes[zx.offset].contentEditable))) {
          let xx = document.createTextNode("");
          this.view.observer.ignore((() => bx.node.insertBefore(xx, bx.node.childNodes[bx.offset] || null))), bx = Fx = new fp(xx, 0), Ux = !0
        }
        var zx;
        let kx = this.view.observer.selectionRange;
        !Ux && kx.focusNode && (Gx(bx.node, bx.offset, kx.anchorNode, kx.anchorOffset) && Gx(Fx.node, Fx.offset, kx.focusNode, kx.focusOffset) || this.suppressWidgetCursorChange(kx, fx)) || (this.view.observer.ignore((() => {
          nx.android && nx.chrome && px.contains(kx.focusNode) && function(xx, px) {
            for (let gx = xx; gx && gx != px; gx = gx.assignedSlot || gx.parentNode)
              if (1 == gx.nodeType && "false" == gx.contentEditable) return !0;
            return !1
          }(kx.focusNode, px) && (px.blur(), px.focus({
            preventScroll: !0
          }));
          let xx = tx(this.view.root);
          if (xx)
            if (fx.empty) {
              if (nx.gecko) {
                let xx = (Zx = bx.node, Ux = bx.offset, 1 != Zx.nodeType ? 0 : (Ux && "false" == Zx.childNodes[Ux - 1].contentEditable ? 1 : 0) | (Ux < Zx.childNodes.length && "false" == Zx.childNodes[Ux].contentEditable ? 2 : 0));
                if (xx && 3 != xx) {
                  let px = (1 == xx ? bp : Fp)(bx.node, bx.offset);
                  px && (bx = new fp(px.node, px.offset))
                }
              }
              xx.collapse(bx.node, bx.offset), null != fx.bidiLevel && void 0 !== xx.caretBidiLevel && (xx.caretBidiLevel = fx.bidiLevel)
            } else if (xx.extend) {
            xx.collapse(bx.node, bx.offset);
            try {
              xx.extend(Fx.node, Fx.offset)
            } catch (zx) {}
          } else {
            let px = document.createRange();
            fx.anchor > fx.head && ([bx, Fx] = [Fx, bx]), px.setEnd(Fx.node, Fx.offset), px.setStart(bx.node, bx.offset), xx.removeAllRanges(), xx.addRange(px)
          } else;
          var Zx, Ux;
          Px && this.view.root.activeElement == px && (px.blur(), gx && gx.focus())
        })), this.view.observer.setSelectionRange(bx, Fx)), this.impreciseAnchor = bx.precise ? null : new fp(kx.anchorNode, kx.anchorOffset), this.impreciseHead = Fx.precise ? null : new fp(kx.focusNode, kx.focusOffset)
      }
      suppressWidgetCursorChange(xx, px) {
        return this.hasComposition && px.empty && Gx(xx.focusNode, xx.focusOffset, xx.anchorNode, xx.anchorOffset) && this.posFromDOM(xx.focusNode, xx.focusOffset) == px.head
      }
      enforceCursorAssoc() {
        if (this.hasComposition) return;
        let {
          view: xx
        } = this, px = xx.state.selection.main, gx = tx(xx.root), {
          anchorNode: Zx,
          anchorOffset: Px
        } = xx.observer.selectionRange;
        if (!gx || !px.empty || !px.assoc || !gx.modify) return;
        let Ux = this.lineAt(px.head, px.assoc);
        if (!Ux) return;
        let bx = Ux.posAtStart;
        if (px.head == bx || px.head == bx + Ux.length) return;
        let Fx = this.coordsAt(px.head, -1),
          fx = this.coordsAt(px.head, 1);
        if (!Fx || !fx || Fx.bottom > fx.top) return;
        let zx = this.domAtPos(px.head + px.assoc, px.assoc);
        gx.collapse(zx.node, zx.offset), gx.modify("move", px.assoc < 0 ? "forward" : "backward", "lineboundary"), xx.observer.readSelectionRange();
        let kx = xx.observer.selectionRange;
        xx.docView.posFromDOM(kx.anchorNode, kx.anchorOffset) != px.from && gx.collapse(Zx, Px)
      }
      posFromDOM(xx, px) {
        let gx = this.tile.nearest(xx);
        if (!gx) return 2 & this.tile.dom.compareDocumentPosition(xx) ? 0 : this.view.state.doc.length;
        let Zx = gx.posAtStart;
        if (!gx.isComposite()) return gx.isText() ? xx == gx.dom ? Zx + px : Zx + (px ? gx.length : 0) : Zx;
        {
          let Px;
          if (xx == gx.dom) Px = gx.dom.childNodes[px];
          else {
            let Zx = 0 == rx(xx) ? 0 : 0 == px ? -1 : 1;
            for (;;) {
              let px = xx.parentNode;
              if (px == gx.dom) break;
              0 == Zx && px.firstChild != px.lastChild && (Zx = xx == px.firstChild ? -1 : 1), xx = px
            }
            Px = Zx < 0 ? xx : xx.nextSibling
          }
          if (Px == gx.dom.firstChild) return Zx;
          for (; Px && !wg.get(Px);) Px = Px.nextSibling;
          if (!Px) return Zx + gx.length;
          for (let xx = 0, px = Zx;; xx++) {
            let Zx = gx.children[xx];
            if (Zx.dom == Px) return px;
            px += Zx.length + Zx.breakAfter
          }
        }
      }
      domAtPos(xx, px) {
        let {
          tile: gx,
          offset: Zx
        } = this.tile.resolveBlock(xx, px);
        return gx.isWidget() ? gx.domPosFor(xx, px) : gx.domIn(Zx, px)
      }
      inlineDOMNearPos(xx, px) {
        let gx, Zx, Px = -1,
          Ux = !1,
          bx = -1,
          Fx = !1;
        return this.tile.blockTiles(((px, fx) => {
          if (px.isWidget()) {
            if (32 & px.flags && fx >= xx) return !0;
            16 & px.flags && (Ux = !0)
          } else {
            let zx = fx + px.length;
            if (fx <= xx && (gx = px, Px = xx - fx, Ux = zx < xx), zx >= xx && !Zx && (Zx = px, bx = xx - fx, Fx = fx > xx), fx > xx && Zx) return !0
          }
        })), gx || Zx ? (Ux && Zx ? gx = null : Fx && gx && (Zx = null), gx && px < 0 || !Zx ? gx.domIn(Px, px) : Zx.domIn(bx, px)) : this.domAtPos(xx, px)
      }
      coordsAt(xx, px) {
        let {
          tile: gx,
          offset: Zx
        } = this.tile.resolveBlock(xx, px);
        return gx.isWidget() ? gx.widget instanceof Mg ? null : gx.coordsInWidget(Zx, px, !0) : gx.coordsIn(Zx, px)
      }
      lineAt(xx, px) {
        let {
          tile: gx
        } = this.tile.resolveBlock(xx, px);
        return gx.isLine() ? gx : null
      }
      coordsForChar(xx) {
        let {
          tile: px,
          offset: gx
        } = this.tile.resolveBlock(xx, 1);
        if (!px.isLine()) return null;
        return function xx(px, gx) {
          if (px.isComposite())
            for (let Zx of px.children) {
              if (Zx.length >= gx) {
                let px = xx(Zx, gx);
                if (px) return px
              }
              if ((gx -= Zx.length) < 0) break
            } else if (px.isText() && gx < px.length) {
              let xx = (0, Zx.Y)(px.text, gx);
              if (xx == gx) return null;
              let Px = Zp(px.dom, gx, xx).getClientRects();
              for (let px = 0; px < Px.length; px++) {
                let xx = Px[px];
                if (px == Px.length - 1 || xx.top < xx.bottom && xx.left < xx.right) return xx
              }
            } return null
        }(px, gx)
      }
      measureVisibleLineHeights(xx) {
        let px = [],
          {
            from: gx,
            to: Zx
          } = xx,
          Px = this.view.contentDOM.clientWidth,
          Ux = Px > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1,
          bx = -1,
          Fx = this.view.textDirection == zp.LTR,
          fx = 0,
          zx = (xx, kx, sx) => {
            for (let ax = 0; ax < xx.children.length && !(kx > Zx); ax++) {
              let Zx = xx.children[ax],
                wx = kx + Zx.length,
                Nx = Zx.dom.getBoundingClientRect(),
                {
                  height: lx
                } = Nx;
              if (sx && !ax && (fx += Nx.top - sx.top), Zx instanceof cg) wx > gx && zx(Zx, kx, Nx);
              else if (kx >= gx && (fx > 0 && px.push(-fx), px.push(lx + fx), fx = 0, Ux)) {
                let xx = Zx.dom.lastChild,
                  px = xx ? Mx(xx) : [];
                if (px.length) {
                  let xx = px[px.length - 1],
                    gx = Fx ? xx.right - Nx.left : Nx.right - xx.left;
                  gx > bx && (bx = gx, this.minWidth = Px, this.minWidthFrom = kx, this.minWidthTo = wx)
                }
              }
              sx && ax == xx.children.length - 1 && (fx += sx.bottom - Nx.bottom), kx = wx + Zx.breakAfter
            }
          };
        return zx(this.tile, 0, null), px
      }
      textDirectionAt(xx) {
        let {
          tile: px
        } = this.tile.resolveBlock(xx, 1);
        return "rtl" == getComputedStyle(px.dom).direction ? zp.RTL : zp.LTR
      }
      measureTextSize() {
        let xx = this.tile.blockTiles((xx => {
          if (xx.isLine() && xx.children.length && xx.length <= 20) {
            let px, gx = 0;
            for (let Zx of xx.children) {
              if (!Zx.isText() || /[^ -~]/.test(Zx.text)) return;
              let xx = Mx(Zx.dom);
              if (1 != xx.length) return;
              gx += xx[0].width, px = xx[0].height
            }
            if (gx) return {
              lineHeight: xx.dom.getBoundingClientRect().height,
              charWidth: gx / xx.length,
              textHeight: px
            }
          }
        }));
        if (xx) return xx;
        let px, gx, Zx, Px = document.createElement("div");
        return Px.className = "cm-line", Px.style.width = "99999px", Px.style.position = "absolute", Px.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore((() => {
          this.tile.dom.appendChild(Px);
          let xx = Mx(Px.firstChild)[0];
          px = Px.getBoundingClientRect().height, gx = xx && xx.width ? xx.width / 27 : 7, Zx = xx && xx.height ? xx.height : px, Px.remove()
        })), {
          lineHeight: px,
          charWidth: gx,
          textHeight: Zx
        }
      }
      computeBlockGapDeco() {
        let xx = [],
          px = this.view.viewState;
        for (let gx = 0, Zx = 0;; Zx++) {
          let Px = Zx == px.viewports.length ? null : px.viewports[Zx],
            Ux = Px ? Px.from - 1 : this.view.state.doc.length;
          if (Ux > gx) {
            let Zx = (px.lineBlockAt(Ux).bottom - px.lineBlockAt(gx).top) / this.view.scaleY;
            xx.push(Xx.replace({
              widget: new Mg(Zx),
              block: !0,
              inclusive: !0,
              isBlockGap: !0
            }).range(gx, Ux))
          }
          if (!Px) break;
          gx = Px.to + 1
        }
        return Xx.set(xx)
      }
      updateDeco() {
        let xx = 1,
          px = this.view.state.facet(pg).map((px => (this.dynamicDecorationMap[xx++] = "function" == typeof px) ? px(this.view) : px)),
          gx = !1,
          Px = this.view.state.facet(Zg).map(((xx, px) => {
            let Zx = "function" == typeof xx;
            return Zx && (gx = !0), Zx ? xx(this.view) : xx
          }));
        for (Px.length && (this.dynamicDecorationMap[xx++] = gx, px.push(Zx.y.join(Px))), this.UZ = [this.editContextFormatting, ...px, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; xx < this.UZ.length;) this.dynamicDecorationMap[xx++] = !1;
        this.blockWrappers = this.view.state.facet(gg).map((xx => "function" == typeof xx ? xx(this.view) : xx))
      }
      scrollIntoView(xx) {
        var px;
        if (xx.isSnapshot) {
          let px = this.view.viewState.lineBlockAt(xx.range.head);
          return this.view.scrollDOM.scrollTop = px.top - xx.yMargin, void(this.view.scrollDOM.scrollLeft = xx.xMargin)
        }
        for (let kx of this.view.state.facet(Vp)) try {
          if (kx(this.view, xx.range, xx)) return !0
        } catch (zx) {
          ip(this.view.state, zx, "scroll handler")
        }
        let gx, {
            range: Zx
          } = xx,
          Px = this.coordsAt(Zx.head, null !== (px = Zx.assoc) && void 0 !== px ? px : Zx.empty ? 0 : Zx.head > Zx.anchor ? -1 : 1);
        if (!Px) return;
        !Zx.empty && (gx = this.coordsAt(Zx.anchor, Zx.anchor > Zx.head ? -1 : 1)) && (Px = {
          left: Math.min(Px.left, gx.left),
          top: Math.min(Px.top, gx.top),
          right: Math.max(Px.right, gx.right),
          bottom: Math.max(Px.bottom, gx.bottom)
        });
        let Ux = fg(this.view),
          bx = {
            left: Px.left - Ux.left,
            top: Px.top - Ux.top,
            right: Px.right + Ux.right,
            bottom: Px.bottom + Ux.bottom
          },
          {
            offsetWidth: Fx,
            offsetHeight: fx
          } = this.view.scrollDOM;
        if (function(xx, px, gx, Zx, Px, Ux, bx, Fx) {
            let fx = xx.ownerDocument,
              zx = fx.defaultView || window;
            for (let kx = xx, sx = !1; kx && !sx;)
              if (1 == kx.nodeType) {
                let xx, ax = kx == fx.body,
                  wx = 1,
                  Nx = 1;
                if (ax) xx = Ex(zx);
                else {
                  if (/^(fixed|sticky)$/.test(getComputedStyle(kx).position) && (sx = !0), kx.scrollHeight <= kx.clientHeight && kx.scrollWidth <= kx.clientWidth) {
                    kx = kx.assignedSlot || kx.parentNode;
                    continue
                  }
                  let px = kx.getBoundingClientRect();
                  ({
                    scaleX: wx,
                    scaleY: Nx
                  } = jx(kx, px)), xx = {
                    left: px.left,
                    right: px.left + kx.clientWidth * wx,
                    top: px.top,
                    bottom: px.top + kx.clientHeight * Nx
                  }
                }
                let lx = 0,
                  Ix = 0;
                if ("nearest" == Px) px.top < xx.top + bx ? (Ix = px.top - (xx.top + bx), gx > 0 && px.bottom > xx.bottom + Ix && (Ix = px.bottom - xx.bottom + bx)) : px.bottom > xx.bottom - bx && (Ix = px.bottom - xx.bottom + bx, gx < 0 && px.top - Ix < xx.top && (Ix = px.top - (xx.top + bx)));
                else {
                  let Zx = px.bottom - px.top,
                    Ux = xx.bottom - xx.top;
                  Ix = ("center" == Px && Zx <= Ux ? px.top + Zx / 2 - Ux / 2 : "start" == Px || "center" == Px && gx < 0 ? px.top - bx : px.bottom - Ux + bx) - xx.top
                }
                if ("nearest" == Zx ? px.left < xx.left + Ux ? (lx = px.left - (xx.left + Ux), gx > 0 && px.right > xx.right + lx && (lx = px.right - xx.right + Ux)) : px.right > xx.right - Ux && (lx = px.right - xx.right + Ux, gx < 0 && px.left < xx.left + lx && (lx = px.left - (xx.left + Ux))) : lx = ("center" == Zx ? px.left + (px.right - px.left) / 2 - (xx.right - xx.left) / 2 : "start" == Zx == Fx ? px.left - Ux : px.right - (xx.right - xx.left) + Ux) - xx.left, lx || Ix)
                  if (ax) zx.scrollBy(lx, Ix);
                  else {
                    let xx = 0,
                      gx = 0;
                    if (Ix) {
                      let xx = kx.scrollTop;
                      kx.scrollTop += Ix / Nx, gx = (kx.scrollTop - xx) * Nx
                    }
                    if (lx) {
                      let px = kx.scrollLeft;
                      kx.scrollLeft += lx / wx, xx = (kx.scrollLeft - px) * wx
                    }
                    px = {
                      left: px.left - xx,
                      top: px.top - gx,
                      right: px.right - xx,
                      bottom: px.bottom - gx
                    }, xx && Math.abs(xx - lx) < 1 && (Zx = "nearest"), gx && Math.abs(gx - Ix) < 1 && (Px = "nearest")
                  } if (ax) break;
                (px.top < xx.top || px.bottom > xx.bottom || px.left < xx.left || px.right > xx.right) && (px = {
                  left: Math.max(px.left, xx.left),
                  right: Math.min(px.right, xx.right),
                  top: Math.max(px.top, xx.top),
                  bottom: Math.min(px.bottom, xx.bottom)
                }), kx = kx.assignedSlot || kx.parentNode
              } else {
                if (11 != kx.nodeType) break;
                kx = kx.host
              }
          }(this.view.scrollDOM, bx, Zx.head < Zx.anchor ? -1 : 1, xx.x, xx.y, Math.max(Math.min(xx.xMargin, Fx), -Fx), Math.max(Math.min(xx.yMargin, fx), -fx), this.view.textDirection == zp.LTR), window.visualViewport && window.innerHeight - window.visualViewport.height > 1 && (Px.top > window.pageYOffset + window.visualViewport.offsetTop + window.visualViewport.height || Px.bottom < window.pageYOffset + window.visualViewport.offsetTop)) {
          let xx = this.view.docView.lineAt(Zx.head, 1);
          xx && xx.dom.scrollIntoView({
            block: "nearest"
          })
        }
      }
      lineHasWidget(xx) {
        let px = xx => xx.isWidget() || xx.children.some(px);
        return px(this.tile.resolveBlock(xx, 1).tile)
      }
      destroy() {
        Wg(this.tile)
      }
    }

    function Wg(xx, px) {
      let gx = null === px || void 0 === px ? void 0 : px.get(xx);
      if (1 != gx) {
        null == gx && xx.destroy();
        for (let gx of xx.children) Wg(gx, px)
      }
    }

    function tg(xx, px) {
      let gx = xx.observer.selectionRange;
      if (!gx.focusNode) return null;
      let Zx = bp(gx.focusNode, gx.focusOffset),
        Px = Fp(gx.focusNode, gx.focusOffset),
        Ux = Zx || Px;
      if (Px && Zx && Px.node != Zx.node) {
        let px = wg.get(Px.node);
        if (!px || px.isText() && px.text != Px.node.nodeValue) Ux = Px;
        else if (xx.docView.lastCompositionAfterCursor) {
          let xx = wg.get(Zx.node);
          !xx || xx.isText() && xx.text != Zx.node.nodeValue || (Ux = Px)
        }
      }
      if (xx.docView.lastCompositionAfterCursor = Ux != Zx, !Ux) return null;
      let bx = px - Ux.offset;
      return {
        from: bx,
        to: bx + Ux.node.nodeValue.length,
        node: Ux.node
      }
    }
    let Og = class {
      constructor() {
        this.changes = []
      }
      compareRange(xx, px) {
        Kx(xx, px, this.changes)
      }
      comparePoint(xx, px) {
        Kx(xx, px, this.changes)
      }
      boundChange(xx) {
        Kx(xx, xx, this.changes)
      }
    };
    class Vg {
      constructor() {
        this.changes = []
      }
      compareRange(xx, px) {
        Kx(xx, px, this.changes)
      }
      comparePoint() {}
      boundChange(xx) {
        Kx(xx, xx, this.changes)
      }
    }
    class Mg extends Bx {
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

    function Gg(xx, px, gx) {
      let Zx = xx.lineBlockAt(px);
      if (Array.isArray(Zx.type)) {
        let xx;
        for (let Px of Zx.type) {
          if (Px.from > px) break;
          if (!(Px.to < px)) {
            if (Px.from < px && Px.to > px) return Px;
            xx && (Px.type != ex.Text || xx.type == Px.type && !(gx < 0 ? Px.from < px : Px.to > px)) || (xx = Px)
          }
        }
        return xx || Zx
      }
      return Zx
    }

    function Sg(xx, px, gx, Zx) {
      let Px = xx.state.doc.lineAt(px.head),
        Ux = xx.bidiSpans(Px),
        bx = xx.textDirectionAt(Px.from);
      for (let Fx = px, fx = null;;) {
        let px = Cp(Px, Ux, bx, Fx, gx),
          zx = Tp;
        if (!px) {
          if (Px.number == (gx ? xx.state.doc.lines : 1)) return Fx;
          zx = "\n", Px = xx.state.doc.line(Px.number + (gx ? 1 : -1)), Ux = xx.bidiSpans(Px), px = xx.visualLineSide(Px, !gx)
        }
        if (fx) {
          if (!fx(zx)) return Fx
        } else {
          if (!Zx) return px;
          fx = Zx(zx)
        }
        Fx = px
      }
    }

    function ug(xx, px, gx) {
      for (;;) {
        let Zx = 0;
        for (let Px of xx) Px.between(px - 1, px + 1, ((xx, Px, Ux) => {
          if (px > xx && px < Px) {
            let Ux = Zx || gx || (px - xx < Px - px ? -1 : 1);
            px = Ux < 0 ? xx : Px, Zx = Ux
          }
        }));
        if (!Zx) return px
      }
    }

    function ig(xx, px) {
      let gx = null;
      for (let Px = 0; Px < px.hI.length; Px++) {
        let Ux = px.hI[Px],
          bx = null;
        if (Ux.empty) {
          let px = ug(xx, Ux.from, 0);
          px != Ux.from && (bx = Zx.l.cursor(px, -1))
        } else {
          let px = ug(xx, Ux.from, -1),
            gx = ug(xx, Ux.to, 1);
          px == Ux.from && gx == Ux.to || (bx = Zx.l.range(Ux.from == Ux.anchor ? px : gx, Ux.from == Ux.head ? px : gx))
        }
        bx && (gx || (gx = px.hI.slice()), gx[Px] = bx)
      }
      return gx ? Zx.l.create(gx, px.mainIndex) : px
    }

    function rg(xx, px, gx) {
      let Px = ug(xx.state.facet(Pg).map((px => px(xx))), gx.from, px.head > gx.from ? -1 : 1);
      return Px == gx.from ? gx : Zx.l.cursor(Px, Px < gx.from ? 1 : -1)
    }
    class mg {
      constructor(xx, px) {
        this.pos = xx, this.assoc = px
      }
    }

    function Eg(xx, px, gx, Px) {
      let Ux, bx = xx.contentDOM.getBoundingClientRect(),
        Fx = bx.top + xx.viewState.paddingTop,
        {
          x: fx,
          y: zx
        } = px,
        kx = zx - Fx;
      for (;;) {
        if (kx < 0) return new mg(0, 1);
        if (kx > xx.viewState.docHeight) return new mg(xx.state.doc.length, -1);
        if (Ux = xx.elementAtHeight(kx), null == Px) break;
        if (Ux.type == ex.Text) {
          if (Px < 0 ? Ux.to < xx.viewport.from : Ux.from > xx.viewport.to) break;
          let px = xx.docView.coordsAt(Px < 0 ? Ux.from : Ux.to, Px > 0 ? -1 : 1);
          if (px && (Px < 0 ? px.top <= kx + Fx : px.bottom >= kx + Fx)) break
        }
        let px = xx.viewState.heightOracle.textHeight / 2;
        kx = Px > 0 ? Ux.bottom + px : Ux.top - px
      }
      if (xx.viewport.from >= Ux.to || xx.viewport.to <= Ux.from) {
        if (gx) return null;
        if (Ux.type == ex.Text) {
          let px = function(xx, px, gx, Px, Ux) {
            let bx = Math.round((Px - px.left) * xx.defaultCharacterWidth);
            if (xx.lineWrapping && gx.height > 1.5 * xx.defaultLineHeight) {
              let px = xx.viewState.heightOracle.textHeight;
              bx += Math.floor((Ux - gx.top - .5 * (xx.defaultLineHeight - px)) / px) * xx.viewState.heightOracle.lineLength
            }
            let Fx = xx.state.sliceDoc(gx.from, gx.to);
            return gx.from + (0, Zx._)(Fx, bx, xx.state.tabSize)
          }(xx, bx, Ux, fx, zx);
          return new mg(px, px == Ux.from ? 1 : -1)
        }
      }
      if (Ux.type != ex.Text) return kx < (Ux.top + Ux.bottom) / 2 ? new mg(Ux.from, 1) : new mg(Ux.to, -1);
      let sx = xx.docView.lineAt(Ux.from, 2);
      return sx && sx.length == Ux.length || (sx = xx.docView.lineAt(Ux.from, -2)), new jg(xx, fx, zx, xx.textDirectionAt(Ux.from)).scanTile(sx, Ux.from)
    }
    class jg {
      constructor(xx, px, gx, Zx) {
        this.view = xx, this.x = px, this.y = gx, this.baseDir = Zx, this.line = null, this.spans = null
      }
      bidiSpansAt(xx) {
        return (!this.line || this.line.from > xx || this.line.to < xx) && (this.line = this.view.state.doc.lineAt(xx), this.spans = this.view.bidiSpans(this.line)), this
      }
      baseDirAt(xx, px) {
        let {
          line: gx,
          spans: Zx
        } = this.bidiSpansAt(xx);
        return Zx[dp.find(Zx, xx - gx.from, -1, px)].level == this.baseDir
      }
      dirAt(xx, px) {
        let {
          line: gx,
          spans: Zx
        } = this.bidiSpansAt(xx);
        return Zx[dp.find(Zx, xx - gx.from, -1, px)].dir
      }
      bidiIn(xx, px) {
        let {
          spans: gx,
          line: Zx
        } = this.bidiSpansAt(xx);
        return gx.length > 1 || gx.length && (gx[0].level != this.baseDir || gx[0].to + Zx.from < px)
      }
      scan(xx, px) {
        let gx, Zx, Px, Ux = 0,
          bx = xx.length - 1,
          Fx = new Set,
          fx = this.bidiIn(xx[0], xx[bx]),
          zx = -1,
          kx = 1e9;
        xx: for (; Ux < bx;) {
          let sx = bx - Ux,
            ax = Ux + bx >> 1;
          px: if (Fx.has(ax)) {
            let xx = Ux + Math.floor(Math.random() * sx);
            for (let px = 0; px < sx; px++) {
              if (!Fx.has(xx)) {
                ax = xx;
                break px
              }
              xx++, xx == bx && (xx = Ux)
            }
            break xx
          } Fx.add(ax);
          let wx = px(ax);
          if (wx)
            for (let px = 0; px < wx.length; px++) {
              let Fx = wx[px],
                sx = 0;
              if (!(0 == Fx.width && wx.length > 1)) {
                if (Fx.bottom < this.y)(!gx || gx.bottom < Fx.bottom) && (gx = Fx), sx = 1;
                else if (Fx.top > this.y)(!Zx || Zx.top > Fx.top) && (Zx = Fx), sx = -1;
                else {
                  let xx = Fx.left > this.x ? this.x - Fx.left : Fx.right < this.x ? this.x - Fx.right : 0,
                    px = Math.abs(xx);
                  px < kx && (zx = ax, kx = px, Px = Fx), xx && (sx = xx < 0 == (this.baseDir == zp.LTR) ? -1 : 1)
                } - 1 != sx || fx && !this.baseDirAt(xx[ax], 1) ? 1 != sx || fx && !this.baseDirAt(xx[ax + 1], -1) || (Ux = ax + 1) : bx = ax
              }
            }
        }
        if (!Px) {
          let Px = gx && (!Zx || this.y - gx.bottom < Zx.top - this.y) ? gx : Zx;
          return this.y = (Px.top + Px.bottom) / 2, this.scan(xx, px)
        }
        if (kx) {
          if (gx && gx.bottom > Px.top) return this.y = gx.bottom - 1, this.scan(xx, px);
          if (Zx && Zx.top < Px.bottom) return this.y = Zx.top + 1, this.scan(xx, px)
        }
        let sx = (fx ? this.dirAt(xx[zx], 1) : this.baseDir) == zp.LTR;
        return {
          i: zx,
          after: this.x > (Px.left + Px.right) / 2 == sx
        }
      }
      scanText(xx, px) {
        let gx = [];
        for (let Ux = 0; Ux < xx.length; Ux = (0, Zx.Y)(xx.text, Ux)) gx.push(px + Ux);
        gx.push(px + xx.length);
        let Px = this.scan(gx, (Zx => {
          let Px = gx[Zx] - px,
            Ux = gx[Zx + 1] - px;
          return Zp(xx.dom, Px, Ux).getClientRects()
        }));
        return Px.after ? new mg(gx[Px.i + 1], -1) : new mg(gx[Px.i], 1)
      }
      scanTile(xx, px) {
        if (!xx.length) return new mg(px, 1);
        if (1 == xx.children.length) {
          let gx = xx.children[0];
          if (gx.isText()) return this.scanText(gx, px);
          if (gx.isComposite()) return this.scanTile(gx, px)
        }
        let gx = [px];
        for (let bx = 0, Fx = px; bx < xx.children.length; bx++) gx.push(Fx += xx.children[bx].length);
        let Zx = this.scan(gx, (px => {
            let gx = xx.children[px];
            return 48 & gx.flags ? null : (1 == gx.dom.nodeType ? gx.dom : Zp(gx.dom, 0, gx.length)).getClientRects()
          })),
          Px = xx.children[Zx.i],
          Ux = gx[Zx.i];
        return Px.isText() ? this.scanText(Px, Ux) : Px.isComposite() ? this.scanTile(Px, Ux) : Zx.after ? new mg(gx[Zx.i + 1], -1) : new mg(Ux, 1)
      }
    }
    const Rg = "\uffff";
    class Ag {
      constructor(xx, px) {
        this.points = xx, this.view = px, this.text = "", this.lineSeparator = px.state.facet(Zx.n.lineSeparator)
      }
      append(xx) {
        this.text += xx
      }
      lineBreak() {
        this.text += Rg
      }
      readRange(xx, px) {
        if (!xx) return this;
        let gx = xx.parentNode;
        for (let Zx = xx;;) {
          this.findPointBefore(gx, Zx);
          let xx = this.text.length;
          this.readNode(Zx);
          let Px = wg.get(Zx),
            Ux = Zx.nextSibling;
          if (Ux == px) {
            (null === Px || void 0 === Px ? void 0 : Px.breakAfter) && !Ux && gx != this.view.contentDOM && this.lineBreak();
            break
          }
          let bx = wg.get(Ux);
          (Px && bx ? Px.breakAfter : (Px ? Px.breakAfter : ux(Zx)) || ux(Ux) && ("BR" != Zx.nodeName || (null === Px || void 0 === Px ? void 0 : Px.isWidget())) && this.text.length > xx) && !pZ(Ux, px) && this.lineBreak(), Zx = Ux
        }
        return this.findPointBefore(gx, px), this
      }
      readTextNode(xx) {
        let px = xx.nodeValue;
        for (let gx of this.points) gx.node == xx && (gx.pos = this.text.length + Math.min(gx.offset, px.length));
        for (let gx = 0, Zx = this.lineSeparator ? null : /\r\n?|\n/g;;) {
          let Px, Ux = -1,
            bx = 1;
          if (this.lineSeparator ? (Ux = px.indexOf(this.lineSeparator, gx), bx = this.lineSeparator.length) : (Px = Zx.exec(px)) && (Ux = Px.index, bx = Px[0].length), this.append(px.slice(gx, Ux < 0 ? px.length : Ux)), Ux < 0) break;
          if (this.lineBreak(), bx > 1)
            for (let px of this.points) px.node == xx && px.pos > this.text.length && (px.pos -= bx - 1);
          gx = Ux + bx
        }
      }
      readNode(xx) {
        let px = wg.get(xx),
          gx = px && px.overrideDOMText;
        if (null != gx) {
          this.findPointInside(xx, gx.length);
          for (let xx = gx.iter(); !xx.next().done;) xx.lineBreak ? this.lineBreak() : this.append(xx.value)
        } else 3 == xx.nodeType ? this.readTextNode(xx) : "BR" == xx.nodeName ? xx.nextSibling && this.lineBreak() : 1 == xx.nodeType && this.readRange(xx.firstChild, null)
      }
      findPointBefore(xx, px) {
        for (let gx of this.points) gx.node == xx && xx.childNodes[gx.offset] == px && (gx.pos = this.text.length)
      }
      findPointInside(xx, px) {
        for (let gx of this.points)(3 == xx.nodeType ? gx.node == xx : xx.contains(gx.node)) && (gx.pos = this.text.length + (xZ(xx, gx.node, gx.offset) ? px : 0))
      }
    }

    function xZ(xx, px, gx) {
      for (;;) {
        if (!px || gx < rx(px)) return !1;
        if (px == xx) return !0;
        gx = Sx(px) + 1, px = px.parentNode
      }
    }

    function pZ(xx, px) {
      let gx;
      for (; xx != px && xx; xx = xx.nextSibling) {
        let px = wg.get(xx);
        if (!(null === px || void 0 === px ? void 0 : px.isWidget())) return !1;
        px && (gx || (gx = [])).push(px)
      }
      if (gx)
        for (let Zx of gx) {
          let xx = Zx.overrideDOMText;
          if (null === xx || void 0 === xx ? void 0 : xx.length) return !1
        }
      return !0
    }
    class gZ {
      constructor(xx, px) {
        this.node = xx, this.offset = px, this.pos = -1
      }
    }
    class ZZ {
      constructor(xx, px, gx, Px) {
        this.typeOver = Px, this.bounds = null, this.text = "", this.domChanged = px > -1;
        let {
          impreciseHead: Ux,
          impreciseAnchor: bx
        } = xx.docView, Fx = xx.state.selection;
        if (xx.state.readOnly && px > -1) this.newSel = null;
        else if (px > -1 && (this.bounds = PZ(xx.docView.tile, px, gx, 0))) {
          let px = Ux || bx ? [] : function(xx) {
              let px = [];
              if (xx.root.activeElement != xx.contentDOM) return px;
              let {
                anchorNode: gx,
                anchorOffset: Zx,
                focusNode: Px,
                focusOffset: Ux
              } = xx.observer.selectionRange;
              gx && (px.push(new gZ(gx, Zx)), Px == gx && Ux == Zx || px.push(new gZ(Px, Ux)));
              return px
            }(xx),
            gx = new Ag(px, xx);
          gx.readRange(this.bounds.startDOM, this.bounds.endDOM), this.text = gx.text, this.newSel = function(xx, px) {
            if (0 == xx.length) return null;
            let gx = xx[0].pos,
              Px = 2 == xx.length ? xx[1].pos : gx;
            return gx > -1 && Px > -1 ? Zx.l.single(gx + px, Px + px) : null
          }(px, this.bounds.from)
        } else {
          let px = xx.observer.selectionRange,
            gx = Ux && Ux.node == px.focusNode && Ux.offset == px.focusOffset || !Ox(xx.contentDOM, px.focusNode) ? Fx.main.head : xx.docView.posFromDOM(px.focusNode, px.focusOffset),
            Px = bx && bx.node == px.anchorNode && bx.offset == px.anchorOffset || !Ox(xx.contentDOM, px.anchorNode) ? Fx.main.anchor : xx.docView.posFromDOM(px.anchorNode, px.anchorOffset),
            fx = xx.viewport;
          if ((nx.ios || nx.chrome) && Fx.main.empty && gx != Px && (fx.from > 0 || fx.to < xx.state.doc.length)) {
            let px = Math.min(gx, Px),
              Zx = Math.max(gx, Px),
              Ux = fx.from - px,
              bx = fx.to - Zx;
            0 != Ux && 1 != Ux && 0 != px || 0 != bx && -1 != bx && Zx != xx.state.doc.length || (gx = 0, Px = xx.state.doc.length)
          }
          if (xx.inputState.composing > -1 && Fx.hI.length > 1) this.newSel = Fx.replaceRange(Zx.l.range(Px, gx));
          else if (xx.lineWrapping && Px == gx && (!Fx.main.empty || Fx.main.head != gx) && xx.inputState.lastTouchTime > Date.now() - 100) {
            let px = xx.coordsAtPos(gx, -1),
              Px = 0;
            px && (Px = xx.inputState.lastTouchY <= px.bottom ? -1 : 1), this.newSel = Zx.l.create([Zx.l.cursor(gx, Px)])
          } else this.newSel = Zx.l.single(Px, gx)
        }
      }
    }

    function PZ(xx, px, gx, Zx) {
      if (xx.isComposite()) {
        let Px = -1,
          Ux = -1,
          bx = -1,
          Fx = -1;
        for (let fx = 0, zx = Zx, kx = Zx; fx < xx.children.length; fx++) {
          let Zx = xx.children[fx],
            sx = zx + Zx.length;
          if (zx < px && sx > gx) return PZ(Zx, px, gx, zx);
          if (sx >= px && -1 == Px && (Px = fx, Ux = zx), zx > gx && Zx.dom.parentNode == xx.dom) {
            bx = fx, Fx = kx;
            break
          }
          kx = sx, zx = sx + Zx.breakAfter
        }
        return {
          from: Ux,
          to: Fx < 0 ? Zx + xx.length : Fx,
          startDOM: (Px ? xx.children[Px - 1].dom.nextSibling : null) || xx.dom.firstChild,
          endDOM: bx < xx.children.length && bx >= 0 ? xx.children[bx].dom : null
        }
      }
      return xx.isText() ? {
        from: Zx,
        to: Zx + xx.length,
        startDOM: xx.dom,
        endDOM: xx.dom.nextSibling
      } : null
    }

    function UZ(xx, px) {
      let gx, {
          newSel: Px
        } = px,
        {
          state: Ux
        } = xx,
        bx = Ux.selection.main,
        Fx = xx.inputState.lastKeyTime > Date.now() - 100 ? xx.inputState.lastKeyCode : -1;
      if (px.bounds) {
        let {
          from: xx,
          to: Px
        } = px.bounds, fx = bx.from, zx = null;
        (8 === Fx || nx.android && px.text.length < Px - xx) && (fx = bx.to, zx = "end");
        let kx, sx, ax = Ux.doc.sliceString(xx, Px, Rg);
        !bx.empty && bx.from >= xx && bx.to <= Px && (px.typeOver || ax != px.text) && ax.slice(0, bx.from - xx) == px.text.slice(0, bx.from - xx) && ax.slice(bx.to - xx) == px.text.slice(kx = px.text.length - (ax.length - (bx.to - xx))) ? gx = {
          from: bx.from,
          to: bx.to,
          insert: Zx.I.of(px.text.slice(bx.from - xx, kx).split(Rg))
        } : (sx = FZ(ax, px.text, fx - xx, zx)) && (nx.chrome && 13 == Fx && sx.toB == sx.from + 2 && px.text.slice(sx.from, sx.toB) == Rg + Rg && sx.toB--, gx = {
          from: xx + sx.from,
          to: xx + sx.toA,
          insert: Zx.I.of(px.text.slice(sx.from, sx.toB).split(Rg))
        })
      } else Px && (!xx.hasFocus && Ux.facet(rp) || fZ(Px, bx)) && (Px = null);
      if (!gx && !Px) return !1;
      if ((nx.mac || nx.android) && gx && gx.from == gx.to && gx.from == bx.head - 1 && /^\. ?$/.test(gx.insert.toString()) && "off" == xx.contentDOM.getAttribute("autocorrect") ? (Px && 2 == gx.insert.length && (Px = Zx.l.single(Px.main.anchor - 1, Px.main.head - 1)), gx = {
          from: gx.from,
          to: gx.to,
          insert: Zx.I.of([gx.insert.toString().replace(".", " ")])
        }) : Ux.doc.lineAt(bx.from).to < bx.to && xx.docView.lineHasWidget(bx.to) && xx.inputState.insertingTextAt > Date.now() - 50 ? gx = {
          from: bx.from,
          to: bx.to,
          insert: Ux.toText(xx.inputState.insertingText)
        } : nx.chrome && gx && gx.from == gx.to && gx.from == bx.head && "\n " == gx.insert.toString() && xx.lineWrapping && (Px && (Px = Zx.l.single(Px.main.anchor - 1, Px.main.head - 1)), gx = {
          from: bx.from,
          to: bx.to,
          insert: Zx.I.of([" "])
        }), gx) return bZ(xx, gx, Px, Fx);
      if (Px && !fZ(Px, bx)) {
        let px = !1,
          gx = "select";
        return xx.inputState.lastSelectionTime > Date.now() - 50 && ("select" == xx.inputState.lastSelectionOrigin && (px = !0), gx = xx.inputState.lastSelectionOrigin, "select.pointer" == gx && (Px = ig(Ux.facet(Pg).map((px => px(xx))), Px))), xx.dispatch({
          selection: Px,
          scrollIntoView: px,
          userEvent: gx
        }), !0
      }
      return !1
    }

    function bZ(xx, px, gx) {
      let Px = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1;
      if (nx.ios && xx.inputState.flushIOSKey(px)) return !0;
      let Ux = xx.state.selection.main;
      if (nx.android && (px.to == Ux.to && (px.from == Ux.from || px.from == Ux.from - 1 && " " == xx.state.sliceDoc(px.from, Ux.from)) && 1 == px.insert.length && 2 == px.insert.lines && Pp(xx.contentDOM, "Enter", 13) || (px.from == Ux.from - 1 && px.to == Ux.to && 0 == px.insert.length || 8 == Px && px.insert.length < px.to - px.from && px.to > Ux.head) && Pp(xx.contentDOM, "Backspace", 8) || px.from == Ux.from && px.to == Ux.to + 1 && 0 == px.insert.length && Pp(xx.contentDOM, "Delete", 46))) return !0;
      let bx, Fx = px.insert.toString();
      xx.inputState.composing >= 0 && xx.inputState.composing++;
      let fx = () => bx || (bx = function(xx, px, gx) {
        let Px, Ux = xx.state,
          bx = Ux.selection.main,
          Fx = -1;
        if (px.from == px.to && px.from < bx.from || px.from > bx.to) {
          let gx = px.from < bx.from ? -1 : 1,
            Zx = gx < 0 ? bx.from : bx.to,
            Px = ug(Ux.facet(Pg).map((px => px(xx))), Zx, gx);
          px.from == Px && (Fx = Px)
        }
        if (Fx > -1) Px = {
          changes: px,
          selection: Zx.l.cursor(px.from + px.insert.length, -1)
        };
        else if (px.from >= bx.from && px.to <= bx.to && px.to - px.from >= (bx.to - bx.from) / 3 && (!gx || gx.main.empty && gx.main.from == px.from + px.insert.length) && xx.inputState.composing < 0) {
          let gx = bx.from < px.from ? Ux.sliceDoc(bx.from, px.from) : "",
            Zx = bx.to > px.to ? Ux.sliceDoc(px.to, bx.to) : "";
          Px = Ux.replaceSelection(xx.state.toText(gx + px.insert.sliceString(0, void 0, xx.state.lineBreak) + Zx))
        } else {
          let Fx = Ux.changes(px),
            fx = gx && gx.main.to <= Fx.newLength ? gx.main : void 0;
          if (Ux.selection.hI.length > 1 && (xx.inputState.composing >= 0 || xx.inputState.compositionPendingChange) && px.to <= bx.to + 10 && px.to >= bx.to - 10) {
            let zx, kx = xx.state.sliceDoc(px.from, px.to),
              sx = gx && tg(xx, gx.main.head);
            if (sx) {
              let xx = px.insert.length - (px.to - px.from);
              zx = {
                from: sx.from,
                to: sx.to - xx
              }
            } else zx = xx.state.doc.lineAt(bx.head);
            let ax = bx.to - px.to;
            Px = Ux.changeByRange((gx => {
              if (gx.from == bx.from && gx.to == bx.to) return {
                changes: Fx,
                range: fx || gx.map(Fx)
              };
              let Px = gx.to - ax,
                sx = Px - kx.length;
              if (xx.state.sliceDoc(sx, Px) != kx || Px >= zx.from && sx <= zx.to) return {
                range: gx
              };
              let wx = Ux.changes({
                  from: sx,
                  to: Px,
                  insert: px.insert
                }),
                Nx = gx.to - bx.to;
              return {
                changes: wx,
                range: fx ? Zx.l.range(Math.max(0, fx.anchor + Nx), Math.max(0, fx.head + Nx)) : gx.map(wx)
              }
            }))
          } else Px = {
            changes: Fx,
            selection: fx && Ux.selection.replaceRange(fx)
          }
        }
        let fx = "input.type";
        (xx.composing || xx.inputState.compositionPendingChange && xx.inputState.compositionEndedAt > Date.now() - 50) && (xx.inputState.compositionPendingChange = !1, fx += ".compose", xx.inputState.compositionFirstChange && (fx += ".start", xx.inputState.compositionFirstChange = !1));
        return Ux.update(Px, {
          userEvent: fx,
          scrollIntoView: !0
        })
      }(xx, px, gx));
      return xx.state.facet(Jp).some((gx => gx(xx, px.from, px.to, Fx, fx))) || xx.dispatch(fx()), !0
    }

    function FZ(xx, px, gx, Zx) {
      let Px = Math.min(xx.length, px.length),
        Ux = 0;
      for (; Ux < Px && xx.charCodeAt(Ux) == px.charCodeAt(Ux);) Ux++;
      if (Ux == Px && xx.length == px.length) return null;
      let bx = xx.length,
        Fx = px.length;
      for (; bx > 0 && Fx > 0 && xx.charCodeAt(bx - 1) == px.charCodeAt(Fx - 1);) bx--, Fx--;
      if ("end" == Zx) {
        gx -= bx + Math.max(0, Ux - Math.min(bx, Fx)) - Ux
      }
      if (bx < Ux && xx.length < px.length) {
        Ux -= gx <= Ux && gx >= bx ? Ux - gx : 0, Fx = Ux + (Fx - bx), bx = Ux
      } else if (Fx < Ux) {
        Ux -= gx <= Ux && gx >= Fx ? Ux - gx : 0, bx = Ux + (bx - Fx), Fx = Ux
      }
      return {
        from: Ux,
        toA: bx,
        toB: Fx
      }
    }

    function fZ(xx, px) {
      return px.head == xx.main.head && px.anchor == xx.main.anchor
    }
    class zZ {
      setSelectionOrigin(xx) {
        this.lastSelectionOrigin = xx, this.lastSelectionTime = Date.now()
      }
      constructor(xx) {
        this.view = xx, this.lastKeyCode = 0, this.lastKeyTime = 0, this.lastTouchTime = 0, this.lastTouchX = 0, this.lastTouchY = 0, this.lastFocusTime = 0, this.lastScrollTop = 0, this.lastScrollLeft = 0, this.lastWheelEvent = 0, this.pendingIOSKey = void 0, this.tabFocusMode = -1, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastContextMenu = 0, this.scrollHandlers = [], this.handlers = Object.create(null), this.composing = -1, this.compositionFirstChange = null, this.compositionEndedAt = 0, this.compositionPendingKey = !1, this.compositionPendingChange = !1, this.insertingText = "", this.insertingTextAt = 0, this.mouseSelection = null, this.draggedContent = null, this.handleEvent = this.handleEvent.bind(this), this.notifiedFocused = xx.hasFocus, nx.safari && xx.contentDOM.addEventListener("input", (() => null)), nx.gecko && function(xx) {
          DZ.has(xx) || (DZ.add(xx), xx.addEventListener("copy", (() => {})), xx.addEventListener("cut", (() => {})))
        }(xx.contentDOM.ownerDocument)
      }
      handleEvent(xx) {
        (function(xx, px) {
          if (!px.bubbles) return !0;
          if (px.defaultPrevented) return !1;
          for (let gx, Zx = px.target; Zx != xx.contentDOM; Zx = Zx.parentNode)
            if (!Zx || 11 == Zx.nodeType || (gx = wg.get(Zx)) && gx.isWidget() && !gx.isHidden && gx.widget.ignoreEvent(px)) return !1;
          return !0
        })(this.view, xx) && !this.ignoreDuringComposition(xx) && ("keydown" == xx.type && this.keydown(xx) || (0 != this.view.updateState ? Promise.resolve().then((() => this.runHandlers(xx.type, xx))) : this.runHandlers(xx.type, xx)))
      }
      runHandlers(xx, px) {
        let gx = this.handlers[xx];
        if (gx) {
          for (let xx of gx.observers) xx(this.view, px);
          for (let xx of gx.handlers) {
            if (px.defaultPrevented) break;
            if (xx(this.view, px)) {
              px.preventDefault();
              break
            }
          }
        }
      }
      ensureHandlers(xx) {
        let px = sZ(xx),
          gx = this.handlers,
          Zx = this.view.contentDOM;
        for (let Px in px)
          if ("scroll" != Px) {
            let xx = !px[Px].handlers.length,
              Ux = gx[Px];
            Ux && xx != !Ux.handlers.length && (Zx.removeEventListener(Px, this.handleEvent), Ux = null), Ux || Zx.addEventListener(Px, this.handleEvent, {
              passive: xx
            })
          } for (let Px in gx) "scroll" == Px || px[Px] || Zx.removeEventListener(Px, this.handleEvent);
        this.handlers = px
      }
      keydown(xx) {
        if (this.lastKeyCode = xx.keyCode, this.lastKeyTime = Date.now(), 9 == xx.keyCode && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
        if (this.tabFocusMode > 0 && 27 != xx.keyCode && NZ.indexOf(xx.keyCode) < 0 && (this.tabFocusMode = -1), nx.android && nx.chrome && !xx.synthetic && (13 == xx.keyCode || 8 == xx.keyCode)) return this.view.observer.delayAndroidKey(xx.key, xx.keyCode), !0;
        let px;
        return !nx.ios || xx.synthetic || xx.altKey || xx.metaKey || xx.shiftKey || !((px = aZ.find((px => px.keyCode == xx.keyCode))) && !xx.ctrlKey || wZ.indexOf(xx.key) > -1 && xx.ctrlKey) ? (229 != xx.keyCode && this.view.observer.forceFlush(), !1) : (this.pendingIOSKey = px || xx, setTimeout((() => this.flushIOSKey()), 250), !0)
      }
      flushIOSKey(xx) {
        let px = this.pendingIOSKey;
        return !!px && (!("Enter" == px.key && xx && xx.from < xx.to && /^\S+$/.test(xx.insert.toString())) && (this.pendingIOSKey = void 0, Pp(this.view.contentDOM, px.key, px.keyCode, px instanceof KeyboardEvent ? px : void 0)))
      }
      ignoreDuringComposition(xx) {
        return !(!/^key/.test(xx.type) || xx.synthetic) && (this.composing > 0 || !!(nx.safari && !nx.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100) && (this.compositionPendingKey = !1, !0))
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

    function kZ(xx, px) {
      return (gx, Zx) => {
        try {
          return px.call(xx, Zx, gx)
        } catch (Px) {
          ip(gx.state, Px)
        }
      }
    }

    function sZ(xx) {
      let px = Object.create(null);

      function gx(xx) {
        return px[xx] || (px[xx] = {
          observers: [],
          handlers: []
        })
      }
      for (let Zx of xx) {
        let xx = Zx.spec,
          px = xx && xx.plugin.domEventHandlers,
          Px = xx && xx.plugin.domEventObservers;
        if (px)
          for (let Ux in px) {
            let xx = px[Ux];
            xx && gx(Ux).handlers.push(kZ(Zx.value, xx))
          }
        if (Px)
          for (let Ux in Px) {
            let xx = Px[Ux];
            xx && gx(Ux).observers.push(kZ(Zx.value, xx))
          }
      }
      for (let Zx in cZ) gx(Zx).handlers.push(cZ[Zx]);
      for (let Zx in vZ) gx(Zx).observers.push(vZ[Zx]);
      return px
    }
    const aZ = [{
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
      wZ = "dthko",
      NZ = [16, 17, 18, 20, 91, 92, 224, 225];

    function lZ(xx) {
      return .7 * Math.max(0, xx) + 8
    }
    class IZ {
      constructor(xx, px, gx, Px) {
        this.view = xx, this.startEvent = px, this.style = gx, this.mustSelect = Px, this.scrollSpeed = {
          x: 0,
          y: 0
        }, this.scrolling = -1, this.lastEvent = px, this.scrollParents = Rx(xx.contentDOM), this.atoms = xx.state.facet(Pg).map((px => px(xx)));
        let Ux = xx.contentDOM.ownerDocument;
        Ux.addEventListener("mousemove", this.move = this.move.bind(this)), Ux.addEventListener("mouseup", this.up = this.up.bind(this)), this.extend = px.shiftKey, this.multiple = xx.state.facet(Zx.n.allowMultipleSelections) && function(xx, px) {
          let gx = xx.state.facet(Bp);
          return gx.length ? gx[0](px) : nx.mac ? px.metaKey : px.ctrlKey
        }(xx, px), this.dragging = !(! function(xx, px) {
          let {
            main: gx
          } = xx.state.selection;
          if (gx.empty) return !1;
          let Zx = tx(xx.root);
          if (!Zx || 0 == Zx.rangeCount) return !0;
          let Px = Zx.getRangeAt(0).getClientRects();
          for (let Ux = 0; Ux < Px.length; Ux++) {
            let xx = Px[Ux];
            if (xx.left <= px.clientX && xx.right >= px.clientX && xx.top <= px.clientY && xx.bottom >= px.clientY) return !0
          }
          return !1
        }(xx, px) || 1 != CZ(px)) && null
      }
      start(xx) {
        !1 === this.dragging && this.select(xx)
      }
      move(xx) {
        if (0 == xx.buttons) return this.destroy();
        if (this.dragging || null == this.dragging && (px = this.startEvent, gx = xx, Math.max(Math.abs(px.clientX - gx.clientX), Math.abs(px.clientY - gx.clientY)) < 10)) return;
        var px, gx;
        this.select(this.lastEvent = xx);
        let Zx = 0,
          Px = 0,
          Ux = 0,
          bx = 0,
          Fx = this.view.win.innerWidth,
          fx = this.view.win.innerHeight;
        this.scrollParents.x && ({
          left: Ux,
          right: Fx
        } = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({
          top: bx,
          bottom: fx
        } = this.scrollParents.y.getBoundingClientRect());
        let zx = fg(this.view);
        xx.clientX - zx.left <= Ux + 6 ? Zx = -lZ(Ux - xx.clientX) : xx.clientX + zx.right >= Fx - 6 && (Zx = lZ(xx.clientX - Fx)), xx.clientY - zx.top <= bx + 6 ? Px = -lZ(bx - xx.clientY) : xx.clientY + zx.bottom >= fx - 6 && (Px = lZ(xx.clientY - fx)), this.setScrollSpeed(Zx, Px)
      }
      up(xx) {
        null == this.dragging && this.select(this.lastEvent), this.dragging || xx.preventDefault(), this.destroy()
      }
      destroy() {
        this.setScrollSpeed(0, 0);
        let xx = this.view.contentDOM.ownerDocument;
        xx.removeEventListener("mousemove", this.move), xx.removeEventListener("mouseup", this.up), this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null
      }
      setScrollSpeed(xx, px) {
        this.scrollSpeed = {
          x: xx,
          y: px
        }, xx || px ? this.scrolling < 0 && (this.scrolling = setInterval((() => this.scroll()), 50)) : this.scrolling > -1 && (clearInterval(this.scrolling), this.scrolling = -1)
      }
      scroll() {
        let {
          x: xx,
          y: px
        } = this.scrollSpeed;
        xx && this.scrollParents.x && (this.scrollParents.x.scrollLeft += xx, xx = 0), px && this.scrollParents.y && (this.scrollParents.y.scrollTop += px, px = 0), (xx || px) && this.view.win.scrollBy(xx, px), !1 === this.dragging && this.select(this.lastEvent)
      }
      select(xx) {
        let {
          view: px
        } = this, gx = ig(this.atoms, this.style.get(xx, this.extend, this.multiple));
        !this.mustSelect && gx.eq(px.state.selection, !1 === this.dragging) || this.view.dispatch({
          selection: gx,
          userEvent: "select.pointer"
        }), this.mustSelect = !1
      }
      update(xx) {
        xx.transactions.some((xx => xx.isUserEvent("input.type"))) ? this.destroy() : this.style.update(xx) && setTimeout((() => this.select(this.lastEvent)), 20)
      }
    }
    const cZ = Object.create(null),
      vZ = Object.create(null),
      dZ = nx.ie && nx.ie_version < 15 || nx.ios && nx.webkit_version < 604;

    function YZ(xx, px, gx) {
      for (let Zx of xx.facet(px)) gx = Zx(gx, xx);
      return gx
    }

    function qZ(xx, px) {
      px = YZ(xx.state, Kp, px);
      let gx, {
          state: Px
        } = xx,
        Ux = 1,
        bx = Px.toText(px),
        Fx = bx.lines == Px.selection.hI.length;
      if (null != BZ && Px.selection.hI.every((xx => xx.empty)) && BZ == bx.toString()) {
        let xx = -1;
        gx = Px.changeByRange((gx => {
          let fx = Px.doc.lineAt(gx.from);
          if (fx.from == xx) return {
            range: gx
          };
          xx = fx.from;
          let zx = Px.toText((Fx ? bx.line(Ux++).text : px) + Px.lineBreak);
          return {
            changes: {
              from: fx.from,
              insert: zx
            },
            range: Zx.l.cursor(gx.from + zx.length)
          }
        }))
      } else gx = Fx ? Px.changeByRange((xx => {
        let px = bx.line(Ux++);
        return {
          changes: {
            from: xx.from,
            to: xx.to,
            insert: px.text
          },
          range: Zx.l.cursor(xx.from + px.length)
        }
      })) : Px.replaceSelection(bx);
      xx.dispatch(gx, {
        userEvent: "input.paste",
        scrollIntoView: !0
      })
    }

    function hZ(xx, px, gx, Px) {
      if (1 == Px) return Zx.l.cursor(px, gx);
      if (2 == Px) return function(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          Px = xx.charCategorizer(px),
          Ux = xx.doc.lineAt(px),
          bx = px - Ux.from;
        if (0 == Ux.length) return Zx.l.cursor(px);
        0 == bx ? gx = 1 : bx == Ux.length && (gx = -1);
        let Fx = bx,
          fx = bx;
        gx < 0 ? Fx = (0, Zx.Y)(Ux.text, bx, !1) : fx = (0, Zx.Y)(Ux.text, bx);
        let zx = Px(Ux.text.slice(Fx, fx));
        for (; Fx > 0;) {
          let xx = (0, Zx.Y)(Ux.text, Fx, !1);
          if (Px(Ux.text.slice(xx, Fx)) != zx) break;
          Fx = xx
        }
        for (; fx < Ux.length;) {
          let xx = (0, Zx.Y)(Ux.text, fx);
          if (Px(Ux.text.slice(fx, xx)) != zx) break;
          fx = xx
        }
        return Zx.l.range(Fx + Ux.from, fx + Ux.from)
      }(xx.state, px, gx);
      {
        let Px = xx.docView.lineAt(px, gx),
          Ux = xx.state.doc.lineAt(Px ? Px.posAtEnd : px),
          bx = Px ? Px.posAtStart : Ux.from,
          Fx = Px ? Px.posAtEnd : Ux.to;
        return Fx < xx.state.doc.length && Fx == Ux.to && Fx++, Zx.l.range(bx, Fx)
      }
    }
    vZ.scroll = xx => {
      xx.inputState.lastScrollTop = xx.scrollDOM.scrollTop, xx.inputState.lastScrollLeft = xx.scrollDOM.scrollLeft
    }, vZ.wheel = vZ.mousewheel = xx => {
      xx.inputState.lastWheelEvent = Date.now()
    }, cZ.keydown = (xx, px) => (xx.inputState.setSelectionOrigin("select"), 27 == px.keyCode && 0 != xx.inputState.tabFocusMode && (xx.inputState.tabFocusMode = Date.now() + 2e3), !1), vZ.touchstart = (xx, px) => {
      let gx = xx.inputState,
        Zx = px.targetTouches[0];
      gx.lastTouchTime = Date.now(), Zx && (gx.lastTouchX = Zx.clientX, gx.lastTouchY = Zx.clientY), gx.setSelectionOrigin("select.pointer")
    }, vZ.touchmove = xx => {
      xx.inputState.setSelectionOrigin("select.pointer")
    }, cZ.mousedown = (xx, px) => {
      if (xx.observer.flush(), xx.inputState.lastTouchTime > Date.now() - 2e3) return !1;
      let gx = null;
      for (let Zx of xx.state.facet(Xp))
        if (gx = Zx(xx, px), gx) break;
      if (gx || 0 != px.button || (gx = function(xx, px) {
          let gx = xx.posAndSideAtCoords({
              x: px.clientX,
              y: px.clientY
            }, !1),
            Px = CZ(px),
            Ux = xx.state.selection;
          return {
            update(xx) {
              xx.docChanged && (gx.pos = xx.changes.mapPos(gx.pos), Ux = Ux.map(xx.changes))
            },
            get(px, bx, Fx) {
              let fx, zx = xx.posAndSideAtCoords({
                  x: px.clientX,
                  y: px.clientY
                }, !1),
                kx = hZ(xx, zx.pos, zx.assoc, Px);
              if (gx.pos != zx.pos && !bx) {
                let px = hZ(xx, gx.pos, gx.assoc, Px),
                  Ux = Math.min(px.from, kx.from),
                  bx = Math.max(px.to, kx.to);
                kx = Ux < kx.from ? Zx.l.range(Ux, bx, kx.assoc) : Zx.l.range(bx, Ux, kx.assoc)
              }
              return bx ? Ux.replaceRange(Ux.main.extend(kx.from, kx.to, kx.assoc)) : Fx && 1 == Px && Ux.hI.length > 1 && (fx = function(xx, px) {
                for (let gx = 0; gx < xx.hI.length; gx++) {
                  let {
                    from: Px,
                    to: Ux
                  } = xx.hI[gx];
                  if (Px <= px && Ux >= px) return Zx.l.create(xx.hI.slice(0, gx).concat(xx.hI.slice(gx + 1)), xx.mainIndex == gx ? 0 : xx.mainIndex - (xx.mainIndex > gx ? 1 : 0))
                }
                return null
              }(Ux, zx.pos)) ? fx : Fx ? Ux.addRange(kx) : Zx.l.create([kx])
            }
          }
        }(xx, px)), gx) {
        let Zx = !xx.hasFocus;
        xx.inputState.startMouseSelection(new IZ(xx, px, gx, Zx)), Zx && xx.observer.ignore((() => {
          gp(xx.contentDOM);
          let px = xx.root.activeElement;
          px && !px.contains(xx.contentDOM) && px.blur()
        }));
        let Px = xx.inputState.mouseSelection;
        if (Px) return Px.start(px), !1 === Px.dragging
      } else xx.inputState.setSelectionOrigin("select.pointer");
      return !1
    };
    const nZ = nx.ie && nx.ie_version <= 11;
    let oZ = null,
      LZ = 0,
      TZ = 0;

    function CZ(xx) {
      if (!nZ) return xx.detail;
      let px = oZ,
        gx = TZ;
      return oZ = xx, TZ = Date.now(), LZ = !px || gx > Date.now() - 400 && Math.abs(px.clientX - xx.clientX) < 2 && Math.abs(px.clientY - xx.clientY) < 2 ? (LZ + 1) % 3 : 1
    }

    function HZ(xx, px, gx, Zx) {
      if (!(gx = YZ(xx.state, Kp, gx))) return;
      let Px = xx.posAtCoords({
          x: px.clientX,
          y: px.clientY
        }, !1),
        {
          draggedContent: Ux
        } = xx.inputState,
        bx = Zx && Ux && function(xx, px) {
          let gx = xx.state.facet(ep);
          return gx.length ? gx[0](px) : nx.mac ? !px.altKey : !px.ctrlKey
        }(xx, px) ? {
          from: Ux.from,
          to: Ux.to
        } : null,
        Fx = {
          from: Px,
          insert: gx
        },
        fx = xx.state.changes(bx ? [bx, Fx] : Fx);
      xx.focus(), xx.dispatch({
        changes: fx,
        selection: {
          anchor: fx.mapPos(Px, -1),
          head: fx.mapPos(Px, 1)
        },
        userEvent: bx ? "move.drop" : "input.drop"
      }), xx.inputState.draggedContent = null
    }
    cZ.dragstart = (xx, px) => {
      let {
        selection: {
          main: gx
        }
      } = xx.state;
      if (px.target.draggable) {
        let Px = xx.docView.tile.nearest(px.target);
        if (Px && Px.isWidget()) {
          let xx = Px.posAtStart,
            px = xx + Px.length;
          (xx >= gx.to || px <= gx.from) && (gx = Zx.l.range(xx, px))
        }
      }
      let {
        inputState: Px
      } = xx;
      return Px.mouseSelection && (Px.mouseSelection.dragging = !0), Px.draggedContent = gx, px.dataTransfer && (px.dataTransfer.setData("Text", YZ(xx.state, Wp, xx.state.sliceDoc(gx.from, gx.to))), px.dataTransfer.effectAllowed = "copyMove"), !1
    }, cZ.dragend = xx => (xx.inputState.draggedContent = null, !1), cZ.drop = (xx, px) => {
      if (!px.dataTransfer) return !1;
      if (xx.state.readOnly) return !0;
      let gx = px.dataTransfer.files;
      if (gx && gx.length) {
        let Zx = Array(gx.length),
          Px = 0,
          Ux = () => {
            ++Px == gx.length && HZ(xx, px, Zx.filter((xx => null != xx)).join(xx.state.lineBreak), !1)
          };
        for (let xx = 0; xx < gx.length; xx++) {
          let px = new FileReader;
          px.onerror = Ux, px.onload = () => {
            /[\x00-\x08\x0e-\x1f]{2}/.test(px.result) || (Zx[xx] = px.result), Ux()
          }, px.readAsText(gx[xx])
        }
        return !0
      } {
        let gx = px.dataTransfer.getData("Text");
        if (gx) return HZ(xx, px, gx, !0), !0
      }
      return !1
    }, cZ.paste = (xx, px) => {
      if (xx.state.readOnly) return !0;
      xx.observer.flush();
      let gx = dZ ? null : px.clipboardData;
      return gx ? (qZ(xx, gx.getData("text/plain") || gx.getData("text/uri-list")), !0) : (function(xx) {
        let px = xx.dom.parentNode;
        if (!px) return;
        let gx = px.appendChild(document.createElement("textarea"));
        gx.style.cssText = "position: fixed; left: -10000px; top: 10px", gx.focus(), setTimeout((() => {
          xx.focus(), gx.remove(), qZ(xx, gx.value)
        }), 50)
      }(xx), !1)
    };
    let BZ = null;
    cZ.copy = cZ.cut = (xx, px) => {
      if (!Vx(xx.contentDOM, xx.observer.selectionRange)) return !1;
      let {
        text: gx,
        hI: Zx,
        linewise: Px
      } = function(xx) {
        let px = [],
          gx = [],
          Zx = !1;
        for (let Px of xx.selection.hI) Px.empty || (px.push(xx.sliceDoc(Px.from, Px.to)), gx.push(Px));
        if (!px.length) {
          let Px = -1;
          for (let {
              from: Zx
            }
            of xx.selection.hI) {
            let Ux = xx.doc.lineAt(Zx);
            Ux.number > Px && (px.push(Ux.text), gx.push({
              from: Ux.from,
              to: Math.min(xx.doc.length, Ux.to + 1)
            })), Px = Ux.number
          }
          Zx = !0
        }
        return {
          text: YZ(xx, Wp, px.join(xx.lineBreak)),
          hI: gx,
          linewise: Zx
        }
      }(xx.state);
      if (!gx && !Px) return !1;
      BZ = Px ? gx : null, "cut" != px.type || xx.state.readOnly || xx.dispatch({
        changes: Zx,
        scrollIntoView: !0,
        userEvent: "delete.cut"
      });
      let Ux = dZ ? null : px.clipboardData;
      return Ux ? (Ux.clearData(), Ux.setData("text/plain", gx), !0) : (function(xx, px) {
        let gx = xx.dom.parentNode;
        if (!gx) return;
        let Zx = gx.appendChild(document.createElement("textarea"));
        Zx.style.cssText = "position: fixed; left: -10000px; top: 10px", Zx.value = px, Zx.focus(), Zx.selectionEnd = px.length, Zx.selectionStart = 0, setTimeout((() => {
          Zx.remove(), xx.focus()
        }), 50)
      }(xx, gx), !1)
    };
    const eZ = Zx.e.define();

    function XZ(xx, px) {
      let gx = [];
      for (let Zx of xx.facet(Qp)) {
        let Px = Zx(xx, px);
        Px && gx.push(Px)
      }
      return gx.length ? xx.update({
        effects: gx,
        annotations: eZ.of(!0)
      }) : null
    }

    function yZ(xx) {
      setTimeout((() => {
        let px = xx.hasFocus;
        if (px != xx.inputState.notifiedFocused) {
          let gx = XZ(xx.state, px);
          gx ? xx.dispatch(gx) : xx.update([])
        }
      }), 10)
    }
    vZ.focus = xx => {
      xx.inputState.lastFocusTime = Date.now(), xx.scrollDOM.scrollTop || !xx.inputState.lastScrollTop && !xx.inputState.lastScrollLeft || (xx.scrollDOM.scrollTop = xx.inputState.lastScrollTop, xx.scrollDOM.scrollLeft = xx.inputState.lastScrollLeft), yZ(xx)
    }, vZ.blur = xx => {
      xx.observer.clearSelectionRange(), yZ(xx)
    }, vZ.compositionstart = vZ.compositionupdate = xx => {
      xx.observer.editContext || (null == xx.inputState.compositionFirstChange && (xx.inputState.compositionFirstChange = !0), xx.inputState.composing < 0 && (xx.inputState.composing = 0))
    }, vZ.compositionend = xx => {
      xx.observer.editContext || (xx.inputState.composing = -1, xx.inputState.compositionEndedAt = Date.now(), xx.inputState.compositionPendingKey = !0, xx.inputState.compositionPendingChange = xx.observer.pendingRecords().length > 0, xx.inputState.compositionFirstChange = null, nx.chrome && nx.android ? xx.observer.flushSoon() : xx.inputState.compositionPendingChange ? Promise.resolve().then((() => xx.observer.flush())) : setTimeout((() => {
        xx.inputState.composing < 0 && xx.docView.hasComposition && xx.update([])
      }), 50))
    }, vZ.contextmenu = xx => {
      xx.inputState.lastContextMenu = Date.now()
    }, cZ.beforeinput = (xx, px) => {
      var gx, Zx;
      if ("insertText" != px.inputType && "insertCompositionText" != px.inputType || (xx.inputState.insertingText = px.data, xx.inputState.insertingTextAt = Date.now()), "insertReplacementText" == px.inputType && xx.observer.editContext) {
        let Zx = null === (gx = px.dataTransfer) || void 0 === gx ? void 0 : gx.getData("text/plain"),
          Px = px.getTargetRanges();
        if (Zx && Px.length) {
          let px = Px[0],
            gx = xx.posAtDOM(px.startContainer, px.startOffset),
            Ux = xx.posAtDOM(px.endContainer, px.endOffset);
          return bZ(xx, {
            from: gx,
            to: Ux,
            insert: xx.state.toText(Zx)
          }, null), !0
        }
      }
      let Px;
      if (nx.chrome && nx.android && (Px = aZ.find((xx => xx.inputType == px.inputType))) && (xx.observer.delayAndroidKey(Px.key, Px.keyCode), "Backspace" == Px.key || "Delete" == Px.key)) {
        let px = (null === (Zx = window.visualViewport) || void 0 === Zx ? void 0 : Zx.height) || 0;
        setTimeout((() => {
          var gx;
          ((null === (gx = window.visualViewport) || void 0 === gx ? void 0 : gx.height) || 0) > px + 10 && xx.hasFocus && (xx.contentDOM.blur(), xx.focus())
        }), 100)
      }
      return nx.ios && "deleteContentForward" == px.inputType && xx.observer.flushSoon(), nx.safari && "insertText" == px.inputType && xx.inputState.composing >= 0 && setTimeout((() => vZ.compositionend(xx, px)), 20), !1
    };
    const DZ = new Set;
    const JZ = ["pre-wrap", "normal", "pre-line", "break-spaces"];
    let QZ = !1;

    function KZ() {
      QZ = !1
    }
    class WZ {
      constructor(xx) {
        this.lineWrapping = xx, this.doc = Zx.I.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
      }
      heightForGap(xx, px) {
        let gx = this.doc.lineAt(px).number - this.doc.lineAt(xx).number + 1;
        return this.lineWrapping && (gx += Math.max(0, Math.ceil((px - xx - gx * this.lineLength * .5) / this.lineLength))), this.lineHeight * gx
      }
      heightForLine(xx) {
        if (!this.lineWrapping) return this.lineHeight;
        return (1 + Math.max(0, Math.ceil((xx - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight
      }
      setDoc(xx) {
        return this.doc = xx, this
      }
      mustRefreshForWrapping(xx) {
        return JZ.indexOf(xx) > -1 != this.lineWrapping
      }
      mustRefreshForHeights(xx) {
        let px = !1;
        for (let gx = 0; gx < xx.length; gx++) {
          let Zx = xx[gx];
          Zx < 0 ? gx++ : this.heightSamples[Math.floor(10 * Zx)] || (px = !0, this.heightSamples[Math.floor(10 * Zx)] = !0)
        }
        return px
      }
      refresh(xx, px, gx, Zx, Px, Ux) {
        let bx = JZ.indexOf(xx) > -1,
          Fx = Math.abs(px - this.lineHeight) > .3 || this.lineWrapping != bx || Math.abs(gx - this.charWidth) > .1;
        if (this.lineWrapping = bx, this.lineHeight = px, this.charWidth = gx, this.textHeight = Zx, this.lineLength = Px, Fx) {
          this.heightSamples = {};
          for (let xx = 0; xx < Ux.length; xx++) {
            let px = Ux[xx];
            px < 0 ? xx++ : this.heightSamples[Math.floor(10 * px)] = !0
          }
        }
        return Fx
      }
    }
    class tZ {
      constructor(xx, px) {
        this.from = xx, this.heights = px, this.index = 0
      }
      get more() {
        return this.index < this.heights.length
      }
    }
    class OZ {
      constructor(xx, px, gx, Zx, Px) {
        this.from = xx, this.length = px, this.top = gx, this.height = Zx, this._content = Px
      }
      get type() {
        return "number" == typeof this._content ? ex.Text : Array.isArray(this._content) ? this._content : this._content.type
      }
      get to() {
        return this.from + this.length
      }
      get bottom() {
        return this.top + this.height
      }
      get widget() {
        return this._content instanceof Jx ? this._content.widget : null
      }
      get widgetLineBreaks() {
        return "number" == typeof this._content ? this._content : 0
      }
      join(xx) {
        let px = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(xx._content) ? xx._content : [xx]);
        return new OZ(this.from, this.length + xx.length, this.top, this.height + xx.height, px)
      }
    }
    var VZ = function(xx) {
      return xx[xx.ByPos = 0] = "ByPos", xx[xx.ByHeight = 1] = "ByHeight", xx[xx.ByPosNoHeight = 2] = "ByPosNoHeight", xx
    }(VZ || (VZ = {}));
    const MZ = .001;
    class GZ {
      constructor(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.length = xx, this.height = px, this.flags = gx
      }
      get outdated() {
        return (2 & this.flags) > 0
      }
      set outdated(xx) {
        this.flags = (xx ? 2 : 0) | -3 & this.flags
      }
      setHeight(xx) {
        this.height != xx && (Math.abs(this.height - xx) > MZ && (QZ = !0), this.height = xx)
      }
      replace(xx, px, gx) {
        return GZ.of(gx)
      }
      decomposeLeft(xx, px) {
        px.push(this)
      }
      decomposeRight(xx, px) {
        px.push(this)
      }
      applyChanges(xx, px, gx, Zx) {
        let Px = this,
          Ux = gx.doc;
        for (let bx = Zx.length - 1; bx >= 0; bx--) {
          let {
            fromA: Fx,
            toA: fx,
            fromB: zx,
            toB: kx
          } = Zx[bx], sx = Px.lineAt(Fx, VZ.ByPosNoHeight, gx.setDoc(px), 0, 0), ax = sx.to >= fx ? sx : Px.lineAt(fx, VZ.ByPosNoHeight, gx, 0, 0);
          for (kx += ax.to - fx, fx = ax.to; bx > 0 && sx.from <= Zx[bx - 1].toA;) Fx = Zx[bx - 1].fromA, zx = Zx[bx - 1].fromB, bx--, Fx < sx.from && (sx = Px.lineAt(Fx, VZ.ByPosNoHeight, gx, 0, 0));
          zx += sx.from - Fx, Fx = sx.from;
          let wx = RZ.build(gx.setDoc(Ux), xx, zx, kx);
          Px = SZ(Px, Px.replace(Fx, fx, wx))
        }
        return Px.updateHeight(gx, 0)
      }
      static empty() {
        return new rZ(0, 0, 0)
      }
      static of (xx) {
        if (1 == xx.length) return xx[0];
        let px = 0,
          gx = xx.length,
          Zx = 0,
          Px = 0;
        for (;;)
          if (px == gx)
            if (Zx > 2 * Px) {
              let Px = xx[px - 1];
              Px.break ? xx.splice(--px, 1, Px.left, null, Px.right) : xx.splice(--px, 1, Px.left, Px.right), gx += 1 + Px.break, Zx -= Px.size
            } else {
              if (!(Px > 2 * Zx)) break;
              {
                let px = xx[gx];
                px.break ? xx.splice(gx, 1, px.left, null, px.right) : xx.splice(gx, 1, px.left, px.right), gx += 2 + px.break, Px -= px.size
              }
            }
        else if (Zx < Px) {
          let gx = xx[px++];
          gx && (Zx += gx.size)
        } else {
          let px = xx[--gx];
          px && (Px += px.size)
        }
        let Ux = 0;
        return null == xx[px - 1] ? (Ux = 1, px--) : null == xx[px] && (Ux = 1, gx++), new EZ(GZ.of(xx.slice(0, px)), Ux, GZ.of(xx.slice(gx)))
      }
    }

    function SZ(xx, px) {
      return xx == px ? xx : (xx.constructor != px.constructor && (QZ = !0), px)
    }
    GZ.prototype.size = 1;
    const uZ = Xx.replace({});
    class iZ extends GZ {
      constructor(xx, px, gx) {
        super(xx, px), this.deco = gx, this.spaceAbove = 0
      }
      mainBlock(xx, px) {
        return new OZ(px, this.length, xx + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0)
      }
      blockAt(xx, px, gx, Zx) {
        return this.spaceAbove && xx < gx + this.spaceAbove ? new OZ(Zx, 0, gx, this.spaceAbove, uZ) : this.mainBlock(gx, Zx)
      }
      lineAt(xx, px, gx, Zx, Px) {
        let Ux = this.mainBlock(Zx, Px);
        return this.spaceAbove ? this.blockAt(0, gx, Zx, Px).join(Ux) : Ux
      }
      forEachLine(xx, px, gx, Zx, Px, Ux) {
        xx <= Px + this.length && px >= Px && Ux(this.lineAt(0, VZ.ByPos, gx, Zx, Px))
      }
      setMeasuredHeight(xx) {
        let px = xx.heights[xx.index++];
        px < 0 ? (this.spaceAbove = -px, px = xx.heights[xx.index++]) : this.spaceAbove = 0, this.setHeight(px)
      }
      updateHeight(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          gx = arguments.length > 3 ? arguments[3] : void 0;
        return gx && gx.from <= px && gx.more && this.setMeasuredHeight(gx), this.outdated = !1, this
      }
      toString() {
        return `block(${this.length})`
      }
    }
    class rZ extends iZ {
      constructor(xx, px, gx) {
        super(xx, px, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = gx
      }
      mainBlock(xx, px) {
        return new OZ(px, this.length, xx + this.spaceAbove, this.height - this.spaceAbove, this.breaks)
      }
      replace(xx, px, gx) {
        let Zx = gx[0];
        return 1 == gx.length && (Zx instanceof rZ || Zx instanceof mZ && 4 & Zx.flags) && Math.abs(this.length - Zx.length) < 10 ? (Zx instanceof mZ ? Zx = new rZ(Zx.length, this.height, this.spaceAbove) : Zx.height = this.height, this.outdated || (Zx.outdated = !1), Zx) : GZ.of(gx)
      }
      updateHeight(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Zx = arguments.length > 3 ? arguments[3] : void 0;
        return Zx && Zx.from <= px && Zx.more ? this.setMeasuredHeight(Zx) : (gx || this.outdated) && (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, xx.heightForLine(this.length - this.collapsed)) + this.breaks * xx.lineHeight)), this.outdated = !1, this
      }
      toString() {
        return `line(${this.length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`
      }
    }
    class mZ extends GZ {
      constructor(xx) {
        super(xx, 0)
      }
      heightMetrics(xx, px) {
        let gx, Zx = xx.doc.lineAt(px).number,
          Px = xx.doc.lineAt(px + this.length).number,
          Ux = Px - Zx + 1,
          bx = 0;
        if (xx.lineWrapping) {
          let px = Math.min(this.height, xx.lineHeight * Ux);
          gx = px / Ux, this.length > Ux + 1 && (bx = (this.height - px) / (this.length - Ux - 1))
        } else gx = this.height / Ux;
        return {
          firstLine: Zx,
          lastLine: Px,
          perLine: gx,
          perChar: bx
        }
      }
      blockAt(xx, px, gx, Zx) {
        let {
          firstLine: Px,
          lastLine: Ux,
          perLine: bx,
          perChar: Fx
        } = this.heightMetrics(px, Zx);
        if (px.lineWrapping) {
          let Px = Zx + (xx < px.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (xx - gx) / this.height)) * this.length)),
            Ux = px.doc.lineAt(Px),
            fx = bx + Ux.length * Fx,
            zx = Math.max(gx, xx - fx / 2);
          return new OZ(Ux.from, Ux.length, zx, fx, 0)
        } {
          let Zx = Math.max(0, Math.min(Ux - Px, Math.floor((xx - gx) / bx))),
            {
              from: Fx,
              length: fx
            } = px.doc.line(Px + Zx);
          return new OZ(Fx, fx, gx + bx * Zx, bx, 0)
        }
      }
      lineAt(xx, px, gx, Zx, Px) {
        if (px == VZ.ByHeight) return this.blockAt(xx, gx, Zx, Px);
        if (px == VZ.ByPosNoHeight) {
          let {
            from: px,
            to: Zx
          } = gx.doc.lineAt(xx);
          return new OZ(px, Zx - px, 0, 0, 0)
        }
        let {
          firstLine: Ux,
          perLine: bx,
          perChar: Fx
        } = this.heightMetrics(gx, Px), fx = gx.doc.lineAt(xx), zx = bx + fx.length * Fx, kx = fx.number - Ux, sx = Zx + bx * kx + Fx * (fx.from - Px - kx);
        return new OZ(fx.from, fx.length, Math.max(Zx, Math.min(sx, Zx + this.height - zx)), zx, 0)
      }
      forEachLine(xx, px, gx, Zx, Px, Ux) {
        xx = Math.max(xx, Px), px = Math.min(px, Px + this.length);
        let {
          firstLine: bx,
          perLine: Fx,
          perChar: fx
        } = this.heightMetrics(gx, Px);
        for (let zx = xx, kx = Zx; zx <= px;) {
          let px = gx.doc.lineAt(zx);
          if (zx == xx) {
            let gx = px.number - bx;
            kx += Fx * gx + fx * (xx - Px - gx)
          }
          let Zx = Fx + fx * px.length;
          Ux(new OZ(px.from, px.length, kx, Zx, 0)), kx += Zx, zx = px.to + 1
        }
      }
      replace(xx, px, gx) {
        let Zx = this.length - px;
        if (Zx > 0) {
          let xx = gx[gx.length - 1];
          xx instanceof mZ ? gx[gx.length - 1] = new mZ(xx.length + Zx) : gx.push(null, new mZ(Zx - 1))
        }
        if (xx > 0) {
          let px = gx[0];
          px instanceof mZ ? gx[0] = new mZ(xx + px.length) : gx.unshift(new mZ(xx - 1), null)
        }
        return GZ.of(gx)
      }
      decomposeLeft(xx, px) {
        px.push(new mZ(xx - 1), null)
      }
      decomposeRight(xx, px) {
        px.push(null, new mZ(this.length - xx - 1))
      }
      updateHeight(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Zx = arguments.length > 3 ? arguments[3] : void 0,
          Px = px + this.length;
        if (Zx && Zx.from <= px + this.length && Zx.more) {
          let gx = [],
            Ux = Math.max(px, Zx.from),
            bx = -1;
          for (Zx.from > px && gx.push(new mZ(Zx.from - px - 1).updateHeight(xx, px)); Ux <= Px && Zx.more;) {
            let px = xx.doc.lineAt(Ux).length;
            gx.length && gx.push(null);
            let Px = Zx.heights[Zx.index++],
              Fx = 0;
            Px < 0 && (Fx = -Px, Px = Zx.heights[Zx.index++]), -1 == bx ? bx = Px : Math.abs(Px - bx) >= MZ && (bx = -2);
            let fx = new rZ(px, Px, Fx);
            fx.outdated = !1, gx.push(fx), Ux += px + 1
          }
          Ux <= Px && gx.push(null, new mZ(Px - Ux).updateHeight(xx, Ux));
          let Fx = GZ.of(gx);
          return (bx < 0 || Math.abs(Fx.height - this.height) >= MZ || Math.abs(bx - this.heightMetrics(xx, px).perLine) >= MZ) && (QZ = !0), SZ(this, Fx)
        }
        return (gx || this.outdated) && (this.setHeight(xx.heightForGap(px, px + this.length)), this.outdated = !1), this
      }
      toString() {
        return `gap(${this.length})`
      }
    }
    class EZ extends GZ {
      constructor(xx, px, gx) {
        super(xx.length + px + gx.length, xx.height + gx.height, px | (xx.outdated || gx.outdated ? 2 : 0)), this.left = xx, this.right = gx, this.size = xx.size + gx.size
      }
      get break() {
        return 1 & this.flags
      }
      blockAt(xx, px, gx, Zx) {
        let Px = gx + this.left.height;
        return xx < Px ? this.left.blockAt(xx, px, gx, Zx) : this.right.blockAt(xx, px, Px, Zx + this.left.length + this.break)
      }
      lineAt(xx, px, gx, Zx, Px) {
        let Ux = Zx + this.left.height,
          bx = Px + this.left.length + this.break,
          Fx = px == VZ.ByHeight ? xx < Ux : xx < bx,
          fx = Fx ? this.left.lineAt(xx, px, gx, Zx, Px) : this.right.lineAt(xx, px, gx, Ux, bx);
        if (this.break || (Fx ? fx.to < bx : fx.from > bx)) return fx;
        let zx = px == VZ.ByPosNoHeight ? VZ.ByPosNoHeight : VZ.ByPos;
        return Fx ? fx.join(this.right.lineAt(bx, zx, gx, Ux, bx)) : this.left.lineAt(bx, zx, gx, Zx, Px).join(fx)
      }
      forEachLine(xx, px, gx, Zx, Px, Ux) {
        let bx = Zx + this.left.height,
          Fx = Px + this.left.length + this.break;
        if (this.break) xx < Fx && this.left.forEachLine(xx, px, gx, Zx, Px, Ux), px >= Fx && this.right.forEachLine(xx, px, gx, bx, Fx, Ux);
        else {
          let fx = this.lineAt(Fx, VZ.ByPos, gx, Zx, Px);
          xx < fx.from && this.left.forEachLine(xx, fx.from - 1, gx, Zx, Px, Ux), fx.to >= xx && fx.from <= px && Ux(fx), px > fx.to && this.right.forEachLine(fx.to + 1, px, gx, bx, Fx, Ux)
        }
      }
      replace(xx, px, gx) {
        let Zx = this.left.length + this.break;
        if (px < Zx) return this.balanced(this.left.replace(xx, px, gx), this.right);
        if (xx > this.left.length) return this.balanced(this.left, this.right.replace(xx - Zx, px - Zx, gx));
        let Px = [];
        xx > 0 && this.decomposeLeft(xx, Px);
        let Ux = Px.length;
        for (let bx of gx) Px.push(bx);
        if (xx > 0 && jZ(Px, Ux - 1), px < this.length) {
          let xx = Px.length;
          this.decomposeRight(px, Px), jZ(Px, xx)
        }
        return GZ.of(Px)
      }
      decomposeLeft(xx, px) {
        let gx = this.left.length;
        if (xx <= gx) return this.left.decomposeLeft(xx, px);
        px.push(this.left), this.break && (gx++, xx >= gx && px.push(null)), xx > gx && this.right.decomposeLeft(xx - gx, px)
      }
      decomposeRight(xx, px) {
        let gx = this.left.length,
          Zx = gx + this.break;
        if (xx >= Zx) return this.right.decomposeRight(xx - Zx, px);
        xx < gx && this.left.decomposeRight(xx, px), this.break && xx < Zx && px.push(null), px.push(this.right)
      }
      balanced(xx, px) {
        return xx.size > 2 * px.size || px.size > 2 * xx.size ? GZ.of(this.break ? [xx, null, px] : [xx, px]) : (this.left = SZ(this.left, xx), this.right = SZ(this.right, px), this.setHeight(xx.height + px.height), this.outdated = xx.outdated || px.outdated, this.size = xx.size + px.size, this.length = xx.length + this.break+px.length, this)
      }
      updateHeight(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Zx = arguments.length > 3 ? arguments[3] : void 0,
          {
            left: Px,
            right: Ux
          } = this,
          bx = px + Px.length + this.break,
          Fx = null;
        return Zx && Zx.from <= px + Px.length && Zx.more ? Fx = Px = Px.updateHeight(xx, px, gx, Zx) : Px.updateHeight(xx, px, gx), Zx && Zx.from <= bx + Ux.length && Zx.more ? Fx = Ux = Ux.updateHeight(xx, bx, gx, Zx) : Ux.updateHeight(xx, bx, gx), Fx ? this.balanced(Px, Ux) : (this.height = this.left.height + this.right.height, this.outdated = !1, this)
      }
      toString() {
        return this.left + (this.break ? " " : "-") + this.right
      }
    }

    function jZ(xx, px) {
      let gx, Zx;
      null == xx[px] && (gx = xx[px - 1]) instanceof mZ && (Zx = xx[px + 1]) instanceof mZ && xx.splice(px - 1, 3, new mZ(gx.length + 1 + Zx.length))
    }
    class RZ {
      constructor(xx, px) {
        this.pos = xx, this.oracle = px, this.nodes = [], this.lineStart = -1, this.lineEnd = -1, this.covering = null, this.writtenTo = xx
      }
      get isCovered() {
        return this.covering && this.nodes[this.nodes.length - 1] == this.covering
      }
      span(xx, px) {
        if (this.lineStart > -1) {
          let xx = Math.min(px, this.lineEnd),
            gx = this.nodes[this.nodes.length - 1];
          gx instanceof rZ ? gx.length += xx - this.pos : (xx > this.pos || !this.isCovered) && this.nodes.push(new rZ(xx - this.pos, -1, 0)), this.writtenTo = xx, px > xx && (this.nodes.push(null), this.writtenTo++, this.lineStart = -1)
        }
        this.pos = px
      }
      point(xx, px, gx) {
        if (xx < px || gx.heightRelevant) {
          let Zx = gx.widget ? gx.widget.estimatedHeight : 0,
            Px = gx.widget ? gx.widget.lineBreaks : 0;
          Zx < 0 && (Zx = this.oracle.lineHeight);
          let Ux = px - xx;
          gx.block ? this.kPx(new iZ(Ux, Zx, gx)) : (Ux || Px || Zx >= 5) && this.addLineDeco(Zx, Px, Ux)
        } else px > xx && this.span(xx, px);
        this.lineEnd > -1 && this.lineEnd < this.pos && (this.lineEnd = this.oracle.doc.lineAt(this.pos).to)
      }
      enterLine() {
        if (this.lineStart > -1) return;
        let {
          from: xx,
          to: px
        } = this.oracle.doc.lineAt(this.pos);
        this.lineStart = xx, this.lineEnd = px, this.writtenTo < xx && ((this.writtenTo < xx - 1 || null == this.nodes[this.nodes.length - 1]) && this.nodes.push(this.blankContent(this.writtenTo, xx - 1)), this.nodes.push(null)), this.pos > xx && this.nodes.push(new rZ(this.pos - xx, -1, 0)), this.writtenTo = this.pos
      }
      blankContent(xx, px) {
        let gx = new mZ(px - xx);
        return this.oracle.doc.lineAt(xx).to == px && (gx.flags |= 4), gx
      }
      ensureLine() {
        this.enterLine();
        let xx = this.nodes.length ? this.nodes[this.nodes.length - 1] : null;
        if (xx instanceof rZ) return xx;
        let px = new rZ(0, -1, 0);
        return this.nodes.push(px), px
      }
      kPx(xx) {
        this.enterLine();
        let px = xx.deco;
        px && px.startSide > 0 && !this.isCovered && this.ensureLine(), this.nodes.push(xx), this.writtenTo = this.pos = this.pos + xx.length, px && px.endSide > 0 && (this.covering = xx)
      }
      addLineDeco(xx, px, gx) {
        let Zx = this.ensureLine();
        Zx.length += gx, Zx.collapsed += gx, Zx.widgetHeight = Math.max(Zx.widgetHeight, xx), Zx.breaks += px, this.writtenTo = this.pos = this.pos + gx
      }
      finish(xx) {
        let px = 0 == this.nodes.length ? null : this.nodes[this.nodes.length - 1];
        !(this.lineStart > -1) || px instanceof rZ || this.isCovered ? (this.writtenTo < this.pos || null == px) && this.nodes.push(this.blankContent(this.writtenTo, this.pos)) : this.nodes.push(new rZ(0, -1, 0));
        let gx = xx;
        for (let Zx of this.nodes) Zx instanceof rZ && Zx.updateHeight(this.oracle, gx), gx += Zx ? Zx.length : 1;
        return this.nodes
      }
      static build(xx, px, gx, Px) {
        let Ux = new RZ(gx, xx);
        return Zx.y.spans(px, gx, Px, Ux, 0), Ux.finish(gx)
      }
    }
    class AZ {
      constructor() {
        this.changes = []
      }
      compareRange() {}
      comparePoint(xx, px, gx, Zx) {
        (xx < px || gx && gx.heightRelevant || Zx && Zx.heightRelevant) && Kx(xx, px, this.changes, 5)
      }
    }

    function xP(xx, px) {
      let gx = xx.getBoundingClientRect(),
        Zx = xx.ownerDocument,
        Px = Zx.defaultView || window,
        Ux = Math.max(0, gx.left),
        bx = Math.min(Px.innerWidth, gx.right),
        Fx = Math.max(0, gx.top),
        fx = Math.min(Px.innerHeight, gx.bottom);
      for (let zx = xx.parentNode; zx && zx != Zx.body;)
        if (1 == zx.nodeType) {
          let px = zx,
            gx = window.getComputedStyle(px);
          if ((px.scrollHeight > px.clientHeight || px.scrollWidth > px.clientWidth) && "visible" != gx.overflow) {
            let gx = px.getBoundingClientRect();
            Ux = Math.max(Ux, gx.left), bx = Math.min(bx, gx.right), Fx = Math.max(Fx, gx.top), fx = Math.min(zx == xx.parentNode ? Px.innerHeight : fx, gx.bottom)
          }
          zx = "absolute" == gx.position || "fixed" == gx.position ? px.offsetParent : px.parentNode
        } else {
          if (11 != zx.nodeType) break;
          zx = zx.host
        } return {
        left: Ux - gx.left,
        right: Math.max(Ux, bx) - gx.left,
        top: Fx - (gx.top + px),
        bottom: Math.max(Fx, fx) - (gx.top + px)
      }
    }

    function pP(xx, px) {
      let gx = xx.getBoundingClientRect();
      return {
        left: 0,
        right: gx.right - gx.left,
        top: px,
        bottom: gx.bottom - (gx.top + px)
      }
    }
    class gP {
      constructor(xx, px, gx, Zx) {
        this.from = xx, this.to = px, this.size = gx, this.displaySize = Zx
      }
      static same(xx, px) {
        if (xx.length != px.length) return !1;
        for (let gx = 0; gx < xx.length; gx++) {
          let Zx = xx[gx],
            Px = px[gx];
          if (Zx.from != Px.from || Zx.to != Px.to || Zx.size != Px.size) return !1
        }
        return !0
      }
      draw(xx, px) {
        return Xx.replace({
          widget: new ZP(this.displaySize * (px ? xx.scaleY : xx.scaleX), px)
        }).range(this.from, this.to)
      }
    }
    class ZP extends Bx {
      constructor(xx, px) {
        super(), this.size = xx, this.vertical = px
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
    class PP {
      constructor(xx, px) {
        this.view = xx, this.state = px, this.pixelViewport = {
          left: 0,
          right: window.innerWidth,
          top: 0,
          bottom: 0
        }, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos = 0, this.scrollAnchorHeight = -1, this.scaler = fP, this.scrollTarget = null, this.printing = !1, this.mustMeasureContent = !0, this.defaultTextDirection = zp.LTR, this.Ogx = [], this.mustEnforceCursorAssoc = !1;
        let gx = px.facet(xg).some((xx => "function" != typeof xx && "cm-lineWrapping" == xx.class));
        this.heightOracle = new WZ(gx), this.stateDeco = zP(px), this.heightMap = GZ.empty().applyChanges(this.stateDeco, Zx.I.empty, this.heightOracle.setDoc(px.doc), [new kg(0, 0, 0, px.doc.length)]);
        for (let Zx = 0; Zx < 2 && (this.viewport = this.getViewport(0, null), this.updateForViewport()); Zx++);
        this.updateViewportLines(), this.lineGaps = this.ensureLineGaps([]), this.lineGapDeco = Xx.set(this.lineGaps.map((xx => xx.draw(this, !1)))), this.scrollParent = xx.scrollDOM, this.computeVisibleRanges()
      }
      updateForViewport() {
        let xx = [this.viewport],
          {
            main: px
          } = this.state.selection;
        for (let gx = 0; gx <= 1; gx++) {
          let Zx = gx ? px.head : px.anchor;
          if (!xx.some((xx => {
              let {
                from: px,
                to: gx
              } = xx;
              return Zx >= px && Zx <= gx
            }))) {
            let {
              from: px,
              to: gx
            } = this.lineBlockAt(Zx);
            xx.push(new UP(px, gx))
          }
        }
        return this.viewports = xx.sort(((xx, px) => xx.from - px.from)), this.updateScaler()
      }
      updateScaler() {
        let xx = this.scaler;
        return this.scaler = this.heightMap.height <= 7e6 ? fP : new kP(this.heightOracle, this.heightMap, this.viewports), xx.eq(this.scaler) ? 0 : 2
      }
      updateViewportLines() {
        this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (xx => {
          this.viewportLines.push(sP(xx, this.scaler))
        }))
      }
      update(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.state = xx.state;
        let gx = this.stateDeco;
        this.stateDeco = zP(this.state);
        let Px = xx.changedRanges,
          Ux = kg.extendWithRanges(Px, function(xx, px, gx) {
            let Px = new AZ;
            return Zx.y.compare(xx, px, gx, Px, 0), Px.changes
          }(gx, this.stateDeco, xx ? xx.changes : Zx.ChangeSet.empty(this.state.doc.length))),
          bx = this.heightMap.height,
          Fx = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset);
        KZ(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, xx.startState.doc, this.heightOracle.setDoc(this.state.doc), Ux), (this.heightMap.height != bx || QZ) && (xx.flags |= 2), Fx ? (this.scrollAnchorPos = xx.changes.mapPos(Fx.from, -1), this.scrollAnchorHeight = Fx.top) : (this.scrollAnchorPos = -1, this.scrollAnchorHeight = bx);
        let fx = Ux.length ? this.mapViewport(this.viewport, xx.changes) : this.viewport;
        (px && (px.range.head < fx.from || px.range.head > fx.to) || !this.viewportIsAppropriate(fx)) && (fx = this.getViewport(0, px));
        let zx = fx.from != this.viewport.from || fx.to != this.viewport.to;
        this.viewport = fx, xx.flags |= this.updateForViewport(), (zx || !xx.changes.empty || 2 & xx.flags) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, xx.changes))), xx.flags |= this.computeVisibleRanges(xx.changes), px && (this.scrollTarget = px), !this.mustEnforceCursorAssoc && (xx.selectionSet || xx.focusChanged) && xx.view.lineWrapping && xx.state.selection.main.empty && xx.state.selection.main.assoc && !xx.state.facet(Op) && (this.mustEnforceCursorAssoc = !0)
      }
      measure() {
        let {
          view: xx
        } = this, px = xx.contentDOM, gx = window.getComputedStyle(px), Px = this.heightOracle, Ux = gx.whiteSpace;
        this.defaultTextDirection = "rtl" == gx.direction ? zp.RTL : zp.LTR;
        let bx = this.heightOracle.mustRefreshForWrapping(Ux) || "refresh" === this.mustMeasureContent,
          Fx = px.getBoundingClientRect(),
          fx = bx || this.mustMeasureContent || this.contentDOMHeight != Fx.height;
        this.contentDOMHeight = Fx.height, this.mustMeasureContent = !1;
        let zx = 0,
          kx = 0;
        if (Fx.width && Fx.height) {
          let {
            scaleX: xx,
            scaleY: gx
          } = jx(px, Fx);
          (xx > .005 && Math.abs(this.scaleX - xx) > .005 || gx > .005 && Math.abs(this.scaleY - gx) > .005) && (this.scaleX = xx, this.scaleY = gx, zx |= 16, bx = fx = !0)
        }
        let sx = (parseInt(gx.paddingTop) || 0) * this.scaleY,
          ax = (parseInt(gx.paddingBottom) || 0) * this.scaleY;
        this.paddingTop == sx && this.paddingBottom == ax || (this.paddingTop = sx, this.paddingBottom = ax, zx |= 18), this.editorWidth != xx.scrollDOM.clientWidth && (Px.lineWrapping && (fx = !0), this.editorWidth = xx.scrollDOM.clientWidth, zx |= 16);
        let wx = Rx(this.view.contentDOM, !1).y;
        wx != this.scrollParent && (this.scrollParent = wx, this.scrollAnchorHeight = -1, this.scrollOffset = 0);
        let Nx = this.getScrollOffset();
        this.scrollOffset != Nx && (this.scrollAnchorHeight = -1, this.scrollOffset = Nx), this.scrolledToBottom = Up(this.scrollParent || xx.win);
        let lx = (this.printing ? pP : xP)(px, this.paddingTop),
          Ix = lx.top - this.pixelViewport.top,
          cx = lx.bottom - this.pixelViewport.bottom;
        this.pixelViewport = lx;
        let vx = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left;
        if (vx != this.inView && (this.inView = vx, vx && (fx = !0)), !this.inView && !this.scrollTarget && ! function(xx) {
            let px = xx.getBoundingClientRect(),
              gx = xx.ownerDocument.defaultView || window;
            return px.left < gx.innerWidth && px.right > 0 && px.top < gx.innerHeight && px.bottom > 0
          }(xx.dom)) return 0;
        let dx = Fx.width;
        if (this.contentDOMWidth == dx && this.editorHeight == xx.scrollDOM.clientHeight || (this.contentDOMWidth = Fx.width, this.editorHeight = xx.scrollDOM.clientHeight, zx |= 16), fx) {
          let px = xx.docView.measureVisibleLineHeights(this.viewport);
          if (Px.mustRefreshForHeights(px) && (bx = !0), bx || Px.lineWrapping && Math.abs(dx - this.contentDOMWidth) > Px.charWidth) {
            let {
              lineHeight: gx,
              charWidth: Zx,
              textHeight: Fx
            } = xx.docView.measureTextSize();
            bx = gx > 0 && Px.refresh(Ux, gx, Zx, Fx, Math.max(5, dx / Zx), px), bx && (xx.docView.minWidth = 0, zx |= 16)
          }
          Ix > 0 && cx > 0 ? kx = Math.max(Ix, cx) : Ix < 0 && cx < 0 && (kx = Math.min(Ix, cx)), KZ();
          for (let gx of this.viewports) {
            let Ux = gx.from == this.viewport.from ? px : xx.docView.measureVisibleLineHeights(gx);
            this.heightMap = (bx ? GZ.empty().applyChanges(this.stateDeco, Zx.I.empty, this.heightOracle, [new kg(0, 0, 0, xx.state.doc.length)]) : this.heightMap).updateHeight(Px, 0, bx, new tZ(gx.from, Ux))
          }
          QZ && (zx |= 2)
        }
        let Yx = !this.viewportIsAppropriate(this.viewport, kx) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
        return Yx && (2 & zx && (zx |= this.updateScaler()), this.viewport = this.getViewport(kx, this.scrollTarget), zx |= this.updateForViewport()), (2 & zx || Yx) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(bx ? [] : this.lineGaps, xx)), zx |= this.computeVisibleRanges(), this.mustEnforceCursorAssoc && (this.mustEnforceCursorAssoc = !1, xx.docView.enforceCursorAssoc()), zx
      }
      get visibleTop() {
        return this.scaler.fromDOM(this.pixelViewport.top)
      }
      get visibleBottom() {
        return this.scaler.fromDOM(this.pixelViewport.bottom)
      }
      getViewport(xx, px) {
        let gx = .5 - Math.max(-.5, Math.min(.5, xx / 1e3 / 2)),
          Zx = this.heightMap,
          Px = this.heightOracle,
          {
            visibleTop: Ux,
            visibleBottom: bx
          } = this,
          Fx = new UP(Zx.lineAt(Ux - 1e3 * gx, VZ.ByHeight, Px, 0, 0).from, Zx.lineAt(bx + 1e3 * (1 - gx), VZ.ByHeight, Px, 0, 0).to);
        if (px) {
          let {
            head: xx
          } = px.range;
          if (xx < Fx.from || xx > Fx.to) {
            let gx, Ux = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top),
              bx = Zx.lineAt(xx, VZ.ByPos, Px, 0, 0);
            gx = "center" == px.y ? (bx.top + bx.bottom) / 2 - Ux / 2 : "start" == px.y || "nearest" == px.y && xx < Fx.from ? bx.top : bx.bottom - Ux, Fx = new UP(Zx.lineAt(gx - 500, VZ.ByHeight, Px, 0, 0).from, Zx.lineAt(gx + Ux + 500, VZ.ByHeight, Px, 0, 0).to)
          }
        }
        return Fx
      }
      mapViewport(xx, px) {
        let gx = px.mapPos(xx.from, -1),
          Zx = px.mapPos(xx.to, 1);
        return new UP(this.heightMap.lineAt(gx, VZ.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(Zx, VZ.ByPos, this.heightOracle, 0, 0).to)
      }
      viewportIsAppropriate(xx) {
        let {
          from: px,
          to: gx
        } = xx, Zx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!this.inView) return !0;
        let {
          top: Px
        } = this.heightMap.lineAt(px, VZ.ByPos, this.heightOracle, 0, 0), {
          bottom: Ux
        } = this.heightMap.lineAt(gx, VZ.ByPos, this.heightOracle, 0, 0), {
          visibleTop: bx,
          visibleBottom: Fx
        } = this;
        return (0 == px || Px <= bx - Math.max(10, Math.min(-Zx, 250))) && (gx == this.state.doc.length || Ux >= Fx + Math.max(10, Math.min(Zx, 250))) && Px > bx - 2e3 && Ux < Fx + 2e3
      }
      mapLineGaps(xx, px) {
        if (!xx.length || px.empty) return xx;
        let gx = [];
        for (let Zx of xx) px.touchesRange(Zx.from, Zx.to) || gx.push(new gP(px.mapPos(Zx.from), px.mapPos(Zx.to), Zx.size, Zx.displaySize));
        return gx
      }
      ensureLineGaps(xx, px) {
        let gx = this.heightOracle.lineWrapping,
          Px = gx ? 1e4 : 2e3,
          Ux = Px >> 1,
          bx = Px << 1;
        if (this.defaultTextDirection != zp.LTR && !gx) return [];
        let Fx = [],
          fx = (Px, bx, zx, kx) => {
            if (bx - Px < Ux) return;
            let sx = this.state.selection.main,
              ax = [sx.from];
            sx.empty || ax.push(sx.to);
            for (let xx of ax)
              if (xx > Px && xx < bx) return fx(Px, xx - 10, zx, kx), void fx(xx + 10, bx, zx, kx);
            let wx = function(xx, px) {
              for (let gx of xx)
                if (px(gx)) return gx;
              return
            }(xx, (xx => xx.from >= zx.from && xx.to <= zx.to && Math.abs(xx.from - Px) < Ux && Math.abs(xx.to - bx) < Ux && !ax.some((px => xx.from < px && xx.to > px))));
            if (!wx) {
              if (bx < zx.to && px && gx && px.Ogx.some((xx => xx.from <= bx && xx.to >= bx))) {
                let xx = px.moveToLineBoundary(Zx.l.cursor(bx), !1, !0).head;
                xx > Px && (bx = xx)
              }
              let xx = this.gapSize(zx, Px, bx, kx);
              wx = new gP(Px, bx, xx, gx || xx < 2e6 ? xx : 2e6)
            }
            Fx.push(wx)
          },
          zx = px => {
            if (px.length < bx || px.type != ex.Text) return;
            let Ux = function(xx, px, gx) {
              let Px = [],
                Ux = xx,
                bx = 0;
              Zx.y.spans(gx, xx, px, {
                span() {},
                point(xx, px) {
                  xx > Ux && (Px.push({
                    from: Ux,
                    to: xx
                  }), bx += xx - Ux), Ux = px
                }
              }, 20), Ux < px && (Px.push({
                from: Ux,
                to: px
              }), bx += px - Ux);
              return {
                total: bx,
                hI: Px
              }
            }(px.from, px.to, this.stateDeco);
            if (Ux.total < bx) return;
            let Fx, zx, kx = this.scrollTarget ? this.scrollTarget.range.head : null;
            if (gx) {
              let xx, gx, Zx = Px / this.heightOracle.lineLength * this.heightOracle.lineHeight;
              if (null != kx) {
                let Px = FP(Ux, kx),
                  bx = ((this.visibleBottom - this.visibleTop) / 2 + Zx) / px.height;
                xx = Px - bx, gx = Px + bx
              } else xx = (this.visibleTop - px.top - Zx) / px.height, gx = (this.visibleBottom - px.top + Zx) / px.height;
              Fx = bP(Ux, xx), zx = bP(Ux, gx)
            } else {
              let gx = Ux.total * this.heightOracle.charWidth,
                Zx = Px * this.heightOracle.charWidth,
                bx = 0;
              if (gx > 2e6)
                for (let Px of xx) Px.from >= px.from && Px.from < px.to && Px.size != Px.displaySize && Px.from * this.heightOracle.charWidth + bx < this.pixelViewport.left && (bx = Px.size - Px.displaySize);
              let fx, sx, ax = this.pixelViewport.left + bx,
                wx = this.pixelViewport.right + bx;
              if (null != kx) {
                let xx = FP(Ux, kx),
                  px = ((wx - ax) / 2 + Zx) / gx;
                fx = xx - px, sx = xx + px
              } else fx = (ax - Zx) / gx, sx = (wx + Zx) / gx;
              Fx = bP(Ux, fx), zx = bP(Ux, sx)
            }
            Fx > px.from && fx(px.from, Fx, px, Ux), zx < px.to && fx(zx, px.to, px, Ux)
          };
        for (let Zx of this.viewportLines) Array.isArray(Zx.type) ? Zx.type.forEach(zx) : zx(Zx);
        return Fx
      }
      gapSize(xx, px, gx, Zx) {
        let Px = FP(Zx, gx) - FP(Zx, px);
        return this.heightOracle.lineWrapping ? xx.height * Px : Zx.total * this.heightOracle.charWidth * Px
      }
      updateLineGaps(xx) {
        gP.same(xx, this.lineGaps) || (this.lineGaps = xx, this.lineGapDeco = Xx.set(xx.map((xx => xx.draw(this, this.heightOracle.lineWrapping)))))
      }
      computeVisibleRanges(xx) {
        let px = this.stateDeco;
        this.lineGaps.length && (px = px.concat(this.lineGapDeco));
        let gx = [];
        Zx.y.spans(px, this.viewport.from, this.viewport.to, {
          span(xx, px) {
            gx.push({
              from: xx,
              to: px
            })
          },
          point() {}
        }, 20);
        let Px = 0;
        if (gx.length != this.Ogx.length) Px = 12;
        else
          for (let Zx = 0; Zx < gx.length && !(8 & Px); Zx++) {
            let px = this.Ogx[Zx],
              Ux = gx[Zx];
            px.from == Ux.from && px.to == Ux.to || (Px |= 4, xx && xx.mapPos(px.from, -1) == Ux.from && xx.mapPos(px.to, 1) == Ux.to || (Px |= 8))
          }
        return this.Ogx = gx, Px
      }
      lineBlockAt(xx) {
        return xx >= this.viewport.from && xx <= this.viewport.to && this.viewportLines.find((px => px.from <= xx && px.to >= xx)) || sP(this.heightMap.lineAt(xx, VZ.ByPos, this.heightOracle, 0, 0), this.scaler)
      }
      lineBlockAtHeight(xx) {
        return xx >= this.viewportLines[0].top && xx <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((px => px.top <= xx && px.bottom >= xx)) || sP(this.heightMap.lineAt(this.scaler.fromDOM(xx), VZ.ByHeight, this.heightOracle, 0, 0), this.scaler)
      }
      getScrollOffset() {
        return (this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top) * this.scaleY
      }
      scrollAnchorAt(xx) {
        let px = this.lineBlockAtHeight(xx + 8);
        return px.from >= this.viewport.from || this.viewportLines[0].top - xx > 200 ? px : this.viewportLines[0]
      }
      elementAtHeight(xx) {
        return sP(this.heightMap.blockAt(this.scaler.fromDOM(xx), this.heightOracle, 0, 0), this.scaler)
      }
      get docHeight() {
        return this.scaler.toDOM(this.heightMap.height)
      }
      get contentHeight() {
        return this.docHeight + this.paddingTop + this.paddingBottom
      }
    }
    class UP {
      constructor(xx, px) {
        this.from = xx, this.to = px
      }
    }

    function bP(xx, px) {
      let {
        total: gx,
        hI: Zx
      } = xx;
      if (px <= 0) return Zx[0].from;
      if (px >= 1) return Zx[Zx.length - 1].to;
      let Px = Math.floor(gx * px);
      for (let Ux = 0;; Ux++) {
        let {
          from: xx,
          to: px
        } = Zx[Ux], gx = px - xx;
        if (Px <= gx) return xx + Px;
        Px -= gx
      }
    }

    function FP(xx, px) {
      let gx = 0;
      for (let {
          from: Zx,
          to: Px
        }
        of xx.hI) {
        if (px <= Px) {
          gx += px - Zx;
          break
        }
        gx += Px - Zx
      }
      return gx / xx.total
    }
    const fP = {
      toDOM: xx => xx,
      fromDOM: xx => xx,
      scale: 1,
      eq(xx) {
        return xx == this
      }
    };

    function zP(xx) {
      let px = xx.facet(pg).filter((xx => "function" != typeof xx)),
        gx = xx.facet(Zg).filter((xx => "function" != typeof xx));
      return gx.length && px.push(Zx.y.join(gx)), px
    }
    class kP {
      constructor(xx, px, gx) {
        let Zx = 0,
          Px = 0,
          Ux = 0;
        this.viewports = gx.map((gx => {
          let {
            from: Px,
            to: Ux
          } = gx, bx = px.lineAt(Px, VZ.ByPos, xx, 0, 0).top, Fx = px.lineAt(Ux, VZ.ByPos, xx, 0, 0).bottom;
          return Zx += Fx - bx, {
            from: Px,
            to: Ux,
            top: bx,
            bottom: Fx,
            domTop: 0,
            domBottom: 0
          }
        })), this.scale = (7e6 - Zx) / (px.height - Zx);
        for (let bx of this.viewports) bx.domTop = Ux + (bx.top - Px) * this.scale, Ux = bx.domBottom = bx.domTop + (bx.bottom - bx.top), Px = bx.bottom
      }
      toDOM(xx) {
        for (let px = 0, gx = 0, Zx = 0;; px++) {
          let Px = px < this.viewports.length ? this.viewports[px] : null;
          if (!Px || xx < Px.top) return Zx + (xx - gx) * this.scale;
          if (xx <= Px.bottom) return Px.domTop + (xx - Px.top);
          gx = Px.bottom, Zx = Px.domBottom
        }
      }
      fromDOM(xx) {
        for (let px = 0, gx = 0, Zx = 0;; px++) {
          let Px = px < this.viewports.length ? this.viewports[px] : null;
          if (!Px || xx < Px.domTop) return gx + (xx - Zx) / this.scale;
          if (xx <= Px.domBottom) return Px.top + (xx - Px.domTop);
          gx = Px.bottom, Zx = Px.domBottom
        }
      }
      eq(xx) {
        return xx instanceof kP && (this.scale == xx.scale && this.viewports.length == xx.viewports.length && this.viewports.every(((px, gx) => px.from == xx.viewports[gx].from && px.to == xx.viewports[gx].to)))
      }
    }

    function sP(xx, px) {
      if (1 == px.scale) return xx;
      let gx = px.toDOM(xx.top),
        Zx = px.toDOM(xx.bottom);
      return new OZ(xx.from, xx.length, gx, Zx - gx, Array.isArray(xx._content) ? xx._content.map((xx => sP(xx, px))) : xx._content)
    }
    const aP = Zx.p.define({
        combine: xx => xx.join(" ")
      }),
      wP = Zx.p.define({
        combine: xx => xx.indexOf(!0) > -1
      }),
      NP = Px.b.newName(),
      lP = Px.b.newName(),
      IP = Px.b.newName(),
      cP = {
        "&light": "." + lP,
        "&dark": "." + IP
      };

    function vP(xx, px, gx) {
      return new Px.b(px, {
        finish: px => /&/.test(px) ? px.replace(/&\w*/, (px => {
          if ("&" == px) return xx;
          if (!gx || !gx[px]) throw new RangeError(`Unsupported selector: ${px}`);
          return gx[px]
        })) : xx + " " + px
      })
    }
    const dP = vP("." + NP, {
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
      }, cP),
      YP = {
        childList: !0,
        characterData: !0,
        subtree: !0,
        attributes: !0,
        characterDataOldValue: !0
      },
      qP = nx.ie && nx.ie_version <= 11;
    class hP {
      constructor(xx) {
        this.view = xx, this.active = !1, this.editContext = null, this.selectionRange = new Ax, this.selectionChanged = !1, this.delayedFlush = -1, this.resizeTimeout = -1, this.queue = [], this.delayedAndroidKey = null, this.flushingAndroidKey = -1, this.lastChange = 0, this.scrollTargets = [], this.intersection = null, this.resizeScroll = null, this.intersecting = !1, this.gapIntersection = null, this.gaps = [], this.printQuery = null, this.parentCheck = -1, this.dom = xx.contentDOM, this.observer = new MutationObserver((px => {
          for (let xx of px) this.queue.push(xx);
          (nx.ie && nx.ie_version <= 11 || nx.ios && xx.composing) && px.some((xx => "childList" == xx.type && xx.removedNodes.length || "characterData" == xx.type && xx.oldValue.length > xx.target.nodeValue.length)) ? this.flushSoon() : this.flush()
        })), !window.EditContext || !nx.android || !1 === xx.constructor.EDIT_CONTEXT || nx.chrome && nx.chrome_version < 126 || (this.editContext = new LP(xx), xx.state.facet(rp) && (xx.contentDOM.editContext = this.editContext.editContext)), qP && (this.onCharData = xx => {
          this.queue.push({
            target: xx.target,
            type: "characterData",
            oldValue: xx.prevValue
          }), this.flushSoon()
        }), this.onSelectionChange = this.onSelectionChange.bind(this), this.wq = this.wq.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), "function" == typeof ResizeObserver && (this.resizeScroll = new ResizeObserver((() => {
          var xx;
          (null === (xx = this.view.docView) || void 0 === xx ? void 0 : xx.lastUpdate) < Date.now() - 75 && this.wq()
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
      wq() {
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
        if (this.gapIntersection && (xx.length != this.gaps.length || this.gaps.some(((px, gx) => px != xx[gx])))) {
          this.gapIntersection.disconnect();
          for (let px of xx) this.gapIntersection.observe(px);
          this.gaps = xx
        }
      }
      onSelectionChange(xx) {
        let px = this.selectionChanged;
        if (!this.readSelectionRange() || this.delayedAndroidKey) return;
        let {
          view: gx
        } = this, Zx = this.selectionRange;
        if (gx.state.facet(rp) ? gx.root.activeElement != this.dom : !Vx(this.dom, Zx)) return;
        let Px = Zx.anchorNode && gx.docView.tile.nearest(Zx.anchorNode);
        Px && Px.isWidget() && Px.widget.ignoreEvent(xx) ? px || (this.selectionChanged = !1) : (nx.ie && nx.ie_version <= 11 || nx.android && nx.chrome) && !gx.state.selection.main.empty && Zx.focusNode && Gx(Zx.focusNode, Zx.focusOffset, Zx.anchorNode, Zx.anchorOffset) ? this.flushSoon() : this.flush(!1)
      }
      readSelectionRange() {
        let {
          view: xx
        } = this, px = tx(xx.root);
        if (!px) return !1;
        let gx = nx.safari && 11 == xx.root.nodeType && xx.root.activeElement == this.dom && function(xx, px) {
          if (px.getComposedRanges) {
            let gx = px.getComposedRanges(xx.root)[0];
            if (gx) return oP(xx, gx)
          }
          let gx = null;

          function Zx(xx) {
            xx.preventDefault(), xx.stopImmediatePropagation(), gx = xx.getTargetRanges()[0]
          }
          return xx.contentDOM.addEventListener("beforeinput", Zx, !0), xx.dom.ownerDocument.execCommand("indent"), xx.contentDOM.removeEventListener("beforeinput", Zx, !0), gx ? oP(xx, gx) : null
        }(this.view, px) || px;
        if (!gx || this.selectionRange.eq(gx)) return !1;
        let Zx = Vx(this.dom, gx);
        return Zx && !this.selectionChanged && xx.inputState.lastFocusTime > Date.now() - 200 && xx.inputState.lastTouchTime < Date.now() - 300 && function(xx, px) {
          let gx = px.focusNode,
            Zx = px.focusOffset;
          if (!gx || px.anchorNode != gx || px.anchorOffset != Zx) return !1;
          for (Zx = Math.min(Zx, rx(gx));;)
            if (Zx) {
              if (1 != gx.nodeType) return !1;
              let xx = gx.childNodes[Zx - 1];
              "false" == xx.contentEditable ? Zx-- : (gx = xx, Zx = rx(gx))
            } else {
              if (gx == xx) return !0;
              Zx = Sx(gx), gx = gx.parentNode
            }
        }(this.dom, gx) ? (this.view.inputState.lastFocusTime = 0, xx.docView.updateSelection(), !1) : (this.selectionRange.setRange(gx), Zx && (this.selectionChanged = !0), !0)
      }
      setSelectionRange(xx, px) {
        this.selectionRange.set(xx.node, xx.offset, px.node, px.offset), this.selectionChanged = !1
      }
      clearSelectionRange() {
        this.selectionRange.set(null, 0, null, 0)
      }
      listenForScroll() {
        this.parentCheck = -1;
        let xx = 0,
          px = null;
        for (let gx = this.dom; gx;)
          if (1 == gx.nodeType) !px && xx < this.scrollTargets.length && this.scrollTargets[xx] == gx ? xx++ : px || (px = this.scrollTargets.slice(0, xx)), px && px.push(gx), gx = gx.assignedSlot || gx.parentNode;
          else {
            if (11 != gx.nodeType) break;
            gx = gx.host
          } if (xx < this.scrollTargets.length && !px && (px = this.scrollTargets.slice(0, xx)), px) {
          for (let xx of this.scrollTargets) xx.removeEventListener("scroll", this.onScroll);
          for (let xx of this.scrollTargets = px) xx.addEventListener("scroll", this.onScroll)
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
        this.active || (this.observer.observe(this.dom, YP), qP && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.active = !0)
      }
      stop() {
        this.active && (this.active = !1, this.observer.disconnect(), qP && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData))
      }
      clear() {
        this.processRecords(), this.queue.length = 0, this.selectionChanged = !1
      }
      delayAndroidKey(xx, px) {
        var gx;
        if (!this.delayedAndroidKey) {
          let xx = () => {
            let xx = this.delayedAndroidKey;
            if (xx) {
              this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = xx.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && xx.force && Pp(this.dom, xx.key, xx.keyCode)
            }
          };
          this.flushingAndroidKey = this.view.win.requestAnimationFrame(xx)
        }
        this.delayedAndroidKey && "Enter" != xx || (this.delayedAndroidKey = {
          key: xx,
          keyCode: px,
          force: this.lastChange < Date.now() - 50 || !!(null === (gx = this.delayedAndroidKey) || void 0 === gx ? void 0 : gx.force)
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
        let px = -1,
          gx = -1,
          Zx = !1;
        for (let Px of xx) {
          let xx = this.readMutation(Px);
          xx && (xx.typeOver && (Zx = !0), -1 == px ? ({
            from: px,
            to: gx
          } = xx) : (px = Math.min(xx.from, px), gx = Math.max(xx.to, gx)))
        }
        return {
          from: px,
          to: gx,
          typeOver: Zx
        }
      }
      readChange() {
        let {
          from: xx,
          to: px,
          typeOver: gx
        } = this.processRecords(), Zx = this.selectionChanged && Vx(this.dom, this.selectionRange);
        if (xx < 0 && !Zx) return null;
        xx > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
        let Px = new ZZ(this.view, xx, px, gx);
        return this.view.docView.domChanged = {
          newSel: Px.newSel ? Px.newSel.main : null
        }, Px
      }
      flush() {
        let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.delayedFlush >= 0 || this.delayedAndroidKey) return !1;
        xx && this.readSelectionRange();
        let px = this.readChange();
        if (!px) return this.view.requestMeasure(), !1;
        let gx = this.view.state,
          Zx = UZ(this.view, px);
        return this.view.state == gx && (px.domChanged || px.newSel && !fZ(this.view.state.selection, px.newSel.main)) && this.view.update([]), Zx
      }
      readMutation(xx) {
        let px = this.view.docView.tile.nearest(xx.target);
        if (!px || px.isWidget()) return null;
        if (px.markDirty("attributes" == xx.type), "childList" == xx.type) {
          let gx = nP(px, xx.previousSibling || xx.target.previousSibling, -1),
            Zx = nP(px, xx.nextSibling || xx.target.nextSibling, 1);
          return {
            from: gx ? px.posAfter(gx) : px.posAtStart,
            to: Zx ? px.posBefore(Zx) : px.posAtEnd,
            typeOver: !1
          }
        }
        return "characterData" == xx.type ? {
          from: px.posAtStart,
          to: px.posAtEnd,
          typeOver: xx.target.nodeValue == xx.oldValue
        } : null
      }
      setWindow(xx) {
        xx != this.win && (this.removeWindowListeners(this.win), this.win = xx, this.addWindowListeners(this.win))
      }
      addWindowListeners(xx) {
        xx.addEventListener("resize", this.wq), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : xx.addEventListener("beforeprint", this.onPrint), xx.addEventListener("scroll", this.onScroll), xx.document.addEventListener("selectionchange", this.onSelectionChange)
      }
      removeWindowListeners(xx) {
        xx.removeEventListener("scroll", this.onScroll), xx.removeEventListener("resize", this.wq), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : xx.removeEventListener("beforeprint", this.onPrint), xx.document.removeEventListener("selectionchange", this.onSelectionChange)
      }
      update(xx) {
        this.editContext && (this.editContext.update(xx), xx.startState.facet(rp) != xx.state.facet(rp) && (xx.view.contentDOM.editContext = xx.state.facet(rp) ? this.editContext.editContext : null))
      }
      destroy() {
        var xx, px, gx;
        this.stop(), null === (xx = this.intersection) || void 0 === xx || xx.disconnect(), null === (px = this.gapIntersection) || void 0 === px || px.disconnect(), null === (gx = this.resizeScroll) || void 0 === gx || gx.disconnect();
        for (let Zx of this.scrollTargets) Zx.removeEventListener("scroll", this.onScroll);
        this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null, this.editContext.destroy())
      }
    }

    function nP(xx, px, gx) {
      for (; px;) {
        let Zx = wg.get(px);
        if (Zx && Zx.parent == xx) return Zx;
        let Px = px.parentNode;
        px = Px != xx.dom ? Px : gx > 0 ? px.nextSibling : px.previousSibling
      }
      return null
    }

    function oP(xx, px) {
      let gx = px.startContainer,
        Zx = px.startOffset,
        Px = px.endContainer,
        Ux = px.endOffset,
        bx = xx.docView.domAtPos(xx.state.selection.main.anchor, 1);
      return Gx(bx.node, bx.offset, Px, Ux) && ([gx, Zx, Px, Ux] = [Px, Ux, gx, Zx]), {
        anchorNode: gx,
        anchorOffset: Zx,
        focusNode: Px,
        focusOffset: Ux
      }
    }
    class LP {
      constructor(xx) {
        this.from = 0, this.to = 0, this.pendingContextChange = null, this.handlers = Object.create(null), this.composing = null, this.resetRange(xx.state);
        let px = this.editContext = new window.EditContext({
          text: xx.state.doc.sliceString(this.from, this.to),
          selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, xx.state.selection.main.anchor))),
          selectionEnd: this.toContextPos(xx.state.selection.main.head)
        });
        this.handlers.textupdate = gx => {
          let Px = xx.state.selection.main,
            {
              anchor: Ux,
              head: bx
            } = Px,
            Fx = this.toEditorPos(gx.updateRangeStart),
            fx = this.toEditorPos(gx.updateRangeEnd);
          xx.inputState.composing >= 0 && !this.composing && (this.composing = {
            contextBase: gx.updateRangeStart,
            editorBase: Fx,
            drifted: !1
          });
          let zx = fx - Fx > gx.text.length;
          Fx == this.from && Ux < this.from ? Fx = Ux : fx == this.to && Ux > this.to && (fx = Ux);
          let kx = FZ(xx.state.sliceDoc(Fx, fx), gx.text, (zx ? Px.from : Px.to) - Fx, zx ? "end" : null);
          if (!kx) {
            let px = Zx.l.single(this.toEditorPos(gx.selectionStart), this.toEditorPos(gx.selectionEnd));
            return void(fZ(px, Px) || xx.dispatch({
              selection: px,
              userEvent: "select"
            }))
          }
          let sx = {
            from: kx.from + Fx,
            to: kx.toA + Fx,
            insert: Zx.I.of(gx.text.slice(kx.from, kx.toB).split("\n"))
          };
          if ((nx.mac || nx.android) && sx.from == bx - 1 && /^\. ?$/.test(gx.text) && "off" == xx.contentDOM.getAttribute("autocorrect") && (sx = {
              from: Fx,
              to: fx,
              insert: Zx.I.of([gx.text.replace(".", " ")])
            }), this.pendingContextChange = sx, !xx.state.readOnly) {
            let px = this.to - this.from + (sx.to - sx.from + sx.insert.length);
            bZ(xx, sx, Zx.l.single(this.toEditorPos(gx.selectionStart, px), this.toEditorPos(gx.selectionEnd, px)))
          }
          this.pendingContextChange && (this.revertPending(xx.state), this.setSelection(xx.state)), sx.from < sx.to && !sx.insert.length && xx.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(px.text.slice(Math.max(0, gx.updateRangeStart - 1), Math.min(px.text.length, gx.updateRangeStart + 1))) && this.handlers.compositionend(gx)
        }, this.handlers.characterboundsupdate = gx => {
          let Zx = [],
            Px = null;
          for (let px = this.toEditorPos(gx.rangeStart), Ux = this.toEditorPos(gx.rangeEnd); px < Ux; px++) {
            let gx = xx.coordsForChar(px);
            Px = gx && new DOMRect(gx.left, gx.top, gx.right - gx.left, gx.bottom - gx.top) || Px || new DOMRect, Zx.push(Px)
          }
          px.updateCharacterBounds(gx.rangeStart, Zx)
        }, this.handlers.textformatupdate = px => {
          let gx = [];
          for (let xx of px.getTextFormats()) {
            let px = xx.underlineStyle,
              Zx = xx.underlineThickness;
            if (!/none/i.test(px) && !/none/i.test(Zx)) {
              let Px = this.toEditorPos(xx.rangeStart),
                Ux = this.toEditorPos(xx.rangeEnd);
              if (Px < Ux) {
                let xx = `text-decoration: underline ${/^[a-z]/.test(px)?px+" ":"Dashed"==px?"dashed ":"Squiggle"==px?"wavy ":""}${/thin/i.test(Zx)?1:2}px`;
                gx.push(Xx.mark({
                  attributes: {
                    style: xx
                  }
                }).range(Px, Ux))
              }
            }
          }
          xx.dispatch({
            effects: Sp.of(Xx.set(gx))
          })
        }, this.handlers.compositionstart = () => {
          xx.inputState.composing < 0 && (xx.inputState.composing = 0, xx.inputState.compositionFirstChange = !0)
        }, this.handlers.compositionend = () => {
          if (xx.inputState.composing = -1, xx.inputState.compositionFirstChange = null, this.composing) {
            let {
              drifted: px
            } = this.composing;
            this.composing = null, px && this.reset(xx.state)
          }
        };
        for (let gx in this.handlers) px.addEventListener(gx, this.handlers[gx]);
        this.measureReq = {
          read: xx => {
            this.editContext.updateControlBounds(xx.contentDOM.getBoundingClientRect());
            let px = tx(xx.root);
            px && px.rangeCount && this.editContext.updateSelectionBounds(px.getRangeAt(0).getBoundingClientRect())
          }
        }
      }
      applyEdits(xx) {
        let px = 0,
          gx = !1,
          Zx = this.pendingContextChange;
        return xx.changes.iterChanges(((Px, Ux, bx, Fx, fx) => {
          if (gx) return;
          let zx = fx.length - (Ux - Px);
          if (Zx && Ux >= Zx.to) {
            if (Zx.from == Px && Zx.to == Ux && Zx.insert.eq(fx)) return Zx = this.pendingContextChange = null, px += zx, void(this.to += zx);
            Zx = null, this.revertPending(xx.state)
          }
          if (Px += px, (Ux += px) <= this.from) this.from += zx, this.to += zx;
          else if (Px < this.to) {
            if (Px < this.from || Ux > this.to || this.to - this.from + fx.length > 3e4) return void(gx = !0);
            this.editContext.updateText(this.toContextPos(Px), this.toContextPos(Ux), fx.toString()), this.to += zx
          }
          px += zx
        })), Zx && !gx && this.revertPending(xx.state), !gx
      }
      update(xx) {
        let px = this.pendingContextChange,
          gx = xx.startState.selection.main;
        this.composing && (this.composing.drifted || !xx.changes.touchesRange(gx.from, gx.to) && xx.transactions.some((xx => !xx.isUserEvent("input.type") && xx.changes.touchesRange(this.from, this.to)))) ? (this.composing.drifted = !0, this.composing.editorBase = xx.changes.mapPos(this.composing.editorBase)) : this.applyEdits(xx) && this.rangeIsValid(xx.state) ? (xx.docChanged || xx.selectionSet || px) && this.setSelection(xx.state) : (this.pendingContextChange = null, this.reset(xx.state)), (xx.geometryChanged || xx.docChanged || xx.selectionSet) && xx.view.requestMeasure(this.measureReq)
      }
      resetRange(xx) {
        let {
          head: px
        } = xx.selection.main;
        this.from = Math.max(0, px - 1e4), this.to = Math.min(xx.doc.length, px + 1e4)
      }
      reset(xx) {
        this.resetRange(xx), this.editContext.updateText(0, this.editContext.text.length, xx.doc.sliceString(this.from, this.to)), this.setSelection(xx)
      }
      revertPending(xx) {
        let px = this.pendingContextChange;
        this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(px.from), this.toContextPos(px.from + px.insert.length), xx.doc.sliceString(px.from, px.to))
      }
      setSelection(xx) {
        let {
          main: px
        } = xx.selection, gx = this.toContextPos(Math.max(this.from, Math.min(this.to, px.anchor))), Zx = this.toContextPos(px.head);
        this.editContext.selectionStart == gx && this.editContext.selectionEnd == Zx || this.editContext.updateSelection(gx, Zx)
      }
      rangeIsValid(xx) {
        let {
          head: px
        } = xx.selection.main;
        return !(this.from > 0 && px - this.from < 500 || this.to < xx.doc.length && this.to - px < 500 || this.to - this.from > 3e4)
      }
      toEditorPos(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.to - this.from;
        xx = Math.min(xx, px);
        let gx = this.composing;
        return gx && gx.drifted ? gx.editorBase + (xx - gx.contextBase) : xx + this.from
      }
      toContextPos(xx) {
        let px = this.composing;
        return px && px.drifted ? px.contextBase + (xx - px.editorBase) : xx - this.from
      }
      destroy() {
        for (let xx in this.handlers) this.editContext.removeEventListener(xx, this.handlers[xx])
      }
    }
    class TP {
      get state() {
        return this.viewState.state
      }
      get viewport() {
        return this.viewState.viewport
      }
      get Ogx() {
        return this.viewState.Ogx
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
        var px;
        this.plugins = [], this.pluginMap = new Map, this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.contentDOM = document.createElement("div"), this.scrollDOM = document.createElement("div"), this.scrollDOM.tabIndex = -1, this.scrollDOM.className = "cm-scroller", this.scrollDOM.appendChild(this.contentDOM), this.announceDOM = document.createElement("div"), this.announceDOM.className = "cm-announced", this.announceDOM.setAttribute("aria-live", "polite"), this.dom = document.createElement("div"), this.dom.appendChild(this.announceDOM), this.dom.appendChild(this.scrollDOM), xx.parent && xx.parent.appendChild(this.dom);
        let {
          dispatch: gx
        } = xx;
        this.dispatchTransactions = xx.dispatchTransactions || gx && (xx => xx.forEach((xx => gx(xx, this)))) || (xx => this.update(xx)), this.dispatch = this.dispatch.bind(this), this._root = xx.root || function(xx) {
          for (; xx;) {
            if (xx && (9 == xx.nodeType || 11 == xx.nodeType && xx.host)) return xx;
            xx = xx.assignedSlot || xx.parentNode
          }
          return null
        }(xx.parent) || document, this.viewState = new PP(this, xx.state || Zx.n.create(xx)), xx.scrollTo && xx.scrollTo.is(Gp) && (this.viewState.scrollTarget = xx.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(Ep).map((xx => new Rp(xx)));
        for (let Zx of this.plugins) Zx.update(this);
        this.observer = new hP(this), this.inputState = new zZ(this), this.inputState.ensureHandlers(this.plugins), this.docView = new Kg(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), (null === (px = document.fonts) || void 0 === px ? void 0 : px.ready) && document.fonts.ready.then((() => {
          this.viewState.mustMeasureContent = "refresh", this.requestMeasure()
        }))
      }
      dispatch() {
        for (var xx = arguments.length, px = new Array(xx), gx = 0; gx < xx; gx++) px[gx] = arguments[gx];
        let Px = 1 == px.length && px[0] instanceof Zx.L ? px : 1 == px.length && Array.isArray(px[0]) ? px[0] : [this.state.update(...px)];
        this.dispatchTransactions(Px, this)
      }
      update(xx) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.update are not allowed while an update is in progress");
        let px, gx = !1,
          Px = !1,
          Ux = this.state;
        for (let Zx of xx) {
          if (Zx.startState != Ux) throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
          Ux = Zx.state
        }
        if (this.destroyed) return void(this.viewState.state = Ux);
        let bx = this.hasFocus,
          Fx = 0,
          fx = null;
        xx.some((xx => xx.annotation(eZ))) ? (this.inputState.notifiedFocused = bx, Fx = 1) : bx != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = bx, fx = XZ(Ux, bx), fx || (Fx = 1));
        let zx = this.observer.delayedAndroidKey,
          kx = null;
        if (zx ? (this.observer.clearDelayedAndroidKey(), kx = this.observer.readChange(), (kx && !this.state.doc.eq(Ux.doc) || !this.state.selection.eq(Ux.selection)) && (kx = null)) : this.observer.clear(), Ux.facet(Zx.n.phrases) != this.state.facet(Zx.n.phrases)) return this.setState(Ux);
        px = sg.create(this, Ux, xx), px.flags |= Fx;
        let sx = this.viewState.scrollTarget;
        try {
          this.updateState = 2;
          for (let px of xx) {
            if (sx && (sx = sx.map(px.changes)), px.scrollIntoView) {
              let {
                main: xx
              } = px.state.selection, {
                x: gx,
                y: Px
              } = this.state.facet(TP.cursorScrollMargin);
              sx = new Mp(xx.empty ? xx : Zx.l.cursor(xx.head, xx.head > xx.anchor ? -1 : 1), "nearest", "nearest", Px, gx)
            }
            for (let xx of px.effects) xx.is(Gp) && (sx = xx.value.clip(this.state))
          }
          this.viewState.update(px, sx), this.bidiCache = BP.update(this.bidiCache, px.changes), px.empty || (this.updatePlugins(px), this.inputState.update(px)), gx = this.docView.update(px), this.state.facet(zg) != this.styleModules && this.mountStyles(), Px = this.updateAttrs(), this.showAnnouncements(xx), this.docView.updateSelection(gx, xx.some((xx => xx.isUserEvent("select.pointer"))))
        } finally {
          this.updateState = 0
        }
        if (px.startState.facet(aP) != px.state.facet(aP) && (this.viewState.mustMeasureContent = !0), (gx || Px || sx || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), gx && this.docViewUpdate(), !px.empty)
          for (let Zx of this.state.facet(Dp)) try {
            Zx(px)
          } catch (ax) {
            ip(this.state, ax, "update listener")
          }(fx || kx) && Promise.resolve().then((() => {
            fx && this.state == fx.startState && this.dispatch(fx), kx && !UZ(this, kx) && zx.force && Pp(this.contentDOM, zx.key, zx.keyCode)
          }))
      }
      setState(xx) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
        if (this.destroyed) return void(this.viewState.state = xx);
        this.updateState = 2;
        let px = this.hasFocus;
        try {
          for (let xx of this.plugins) xx.destroy(this);
          this.viewState = new PP(this, xx), this.plugins = xx.facet(Ep).map((xx => new Rp(xx))), this.pluginMap.clear();
          for (let xx of this.plugins) xx.update(this);
          this.docView.destroy(), this.docView = new Kg(this), this.inputState.ensureHandlers(this.plugins), this.mountStyles(), this.updateAttrs(), this.bidiCache = []
        } finally {
          this.updateState = 0
        }
        px && this.focus(), this.requestMeasure()
      }
      updatePlugins(xx) {
        let px = xx.startState.facet(Ep),
          gx = xx.state.facet(Ep);
        if (px != gx) {
          let Zx = [];
          for (let Px of gx) {
            let gx = px.indexOf(Px);
            if (gx < 0) Zx.push(new Rp(Px));
            else {
              let px = this.plugins[gx];
              px.mustUpdate = xx, Zx.push(px)
            }
          }
          for (let px of this.plugins) px.mustUpdate != xx && px.destroy(this);
          this.plugins = Zx, this.pluginMap.clear()
        } else
          for (let Zx of this.plugins) Zx.mustUpdate = xx;
        for (let Zx = 0; Zx < this.plugins.length; Zx++) this.plugins[Zx].update(this);
        px != gx && this.inputState.ensureHandlers(this.plugins)
      }
      docViewUpdate() {
        for (let px of this.plugins) {
          let gx = px.value;
          if (gx && gx.docViewUpdate) try {
            gx.docViewUpdate(this)
          } catch (xx) {
            ip(this.state, xx, "doc view update listener")
          }
        }
      }
      measure() {
        let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.destroyed) return;
        if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) return this.measureScheduled = -1, void this.requestMeasure();
        this.measureScheduled = 0, xx && this.observer.forceFlush();
        let px = null,
          gx = this.viewState.scrollParent,
          Zx = this.viewState.getScrollOffset(),
          {
            scrollAnchorPos: Px,
            scrollAnchorHeight: Ux
          } = this.viewState;
        Math.abs(Zx - this.viewState.scrollOffset) > 1 && (Ux = -1), this.viewState.scrollAnchorHeight = -1;
        try {
          for (let xx = 0;; xx++) {
            if (Ux < 0)
              if (Up(gx || this.win)) Px = -1, Ux = this.viewState.heightMap.height;
              else {
                let xx = this.viewState.scrollAnchorAt(Zx);
                Px = xx.from, Ux = xx.top
              } this.updateState = 1;
            let Fx = this.viewState.measure();
            if (!Fx && !this.measureRequests.length && null == this.viewState.scrollTarget) break;
            if (xx > 5) {
              console.warn(this.measureRequests.length ? "Measure loop restarted more than 5 times" : "Viewport failed to stabilize");
              break
            }
            let fx = [];
            4 & Fx || ([this.measureRequests, fx] = [fx, this.measureRequests]);
            let zx = fx.map((xx => {
                try {
                  return xx.read(this)
                } catch (px) {
                  return ip(this.state, px), HP
                }
              })),
              kx = sg.create(this, this.state, []),
              sx = !1;
            kx.flags |= Fx, px ? px.flags |= Fx : px = kx, this.updateState = 2, kx.empty || (this.updatePlugins(kx), this.inputState.update(kx), this.updateAttrs(), sx = this.docView.update(kx), sx && this.docViewUpdate());
            for (let xx = 0; xx < fx.length; xx++)
              if (zx[xx] != HP) try {
                let px = fx[xx];
                px.write && px.write(zx[xx], this)
              } catch (bx) {
                ip(this.state, bx)
              }
            if (sx && this.docView.updateSelection(!0), !kx.viewportChanged && 0 == this.measureRequests.length) {
              if (this.viewState.editorHeight) {
                if (this.viewState.scrollTarget) {
                  this.docView.scrollIntoView(this.viewState.scrollTarget), this.viewState.scrollTarget = null, Ux = -1;
                  continue
                } {
                  let xx = ((Px < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(Px).top) - Ux) / this.scaleY;
                  if ((xx > 1 || xx < -1) && (gx == this.scrollDOM || this.hasFocus || Math.max(this.inputState.lastWheelEvent, this.inputState.lastTouchTime) > Date.now() - 100)) {
                    Zx += xx, gx ? gx.scrollTop += xx : this.win.scrollBy(0, xx), Ux = -1;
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
        if (px && !px.empty)
          for (let Fx of this.state.facet(Dp)) Fx(px)
      }
      get themeClasses() {
        return NP + " " + (this.state.facet(wP) ? IP : lP) + " " + this.state.facet(aP)
      }
      updateAttrs() {
        let xx = eP(this, Ap, {
            class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
          }),
          px = {
            spellcheck: "false",
            autocorrect: "off",
            autocapitalize: "off",
            writingsuggestions: "false",
            translate: "no",
            contenteditable: this.state.facet(rp) ? "true" : "false",
            class: "cm-content",
            style: `${nx.tabSize}: ${this.state.tabSize}`,
            role: "textbox",
            "aria-multiline": "true"
          };
        this.state.readOnly && (px["aria-readonly"] = "true"), eP(this, xg, px);
        let gx = this.observer.ignore((() => {
          let gx = Cx(this.contentDOM, this.contentAttrs, px),
            Zx = Cx(this.dom, this.editorAttrs, xx);
          return gx || Zx
        }));
        return this.editorAttrs = xx, this.contentAttrs = px, gx
      }
      showAnnouncements(xx) {
        let px = !0;
        for (let gx of xx)
          for (let xx of gx.effects)
            if (xx.is(TP.announce)) {
              px && (this.announceDOM.textContent = ""), px = !1, this.announceDOM.appendChild(document.createElement("div")).textContent = xx.value
            }
      }
      mountStyles() {
        this.styleModules = this.state.facet(zg);
        let xx = this.state.facet(TP.cspNonce);
        Px.b.mount(this.root, this.styleModules.concat(dP).reverse(), xx ? {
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
            for (let px = 0; px < this.measureRequests.length; px++)
              if (this.measureRequests[px].key === xx.key) return void(this.measureRequests[px] = xx);
          this.measureRequests.push(xx)
        }
      }
      plugin(xx) {
        let px = this.pluginMap.get(xx);
        return (void 0 === px || px && px.plugin != xx) && this.pluginMap.set(xx, px = this.plugins.find((px => px.plugin == xx)) || null), px && px.update(this).value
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
      moveByChar(xx, px, gx) {
        return rg(this, xx, Sg(this, xx, px, gx))
      }
      moveByGroup(xx, px) {
        return rg(this, xx, Sg(this, xx, px, (px => function(xx, px, gx) {
          let Px = xx.state.charCategorizer(px),
            Ux = Px(gx);
          return xx => {
            let px = Px(xx);
            return Ux == Zx.i.Space && (Ux = px), Ux == px
          }
        }(this, xx.head, px))))
      }
      visualLineSide(xx, px) {
        let gx = this.bidiSpans(xx),
          Px = this.textDirectionAt(xx.from),
          Ux = gx[px ? gx.length - 1 : 0];
        return Zx.l.cursor(Ux.side(px, Px) + xx.from, Ux.forward(!px, Px) ? 1 : -1)
      }
      moveToLineBoundary(xx, px) {
        return function(xx, px, gx, Px) {
          let Ux = Gg(xx, px.head, px.assoc || -1),
            bx = Px && Ux.type == ex.Text && (xx.lineWrapping || Ux.widgetLineBreaks) ? xx.coordsAtPos(px.assoc < 0 && px.head > Ux.from ? px.head - 1 : px.head) : null;
          if (bx) {
            let px = xx.dom.getBoundingClientRect(),
              Px = xx.textDirectionAt(Ux.from),
              Fx = xx.posAtCoords({
                x: gx == (Px == zp.LTR) ? px.right - 1 : px.left + 1,
                y: (bx.top + bx.bottom) / 2
              });
            if (null != Fx) return Zx.l.cursor(Fx, gx ? -1 : 1)
          }
          return Zx.l.cursor(gx ? Ux.to : Ux.from, gx ? -1 : 1)
        }(this, xx, px, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2])
      }
      moveVertically(xx, px, gx) {
        return rg(this, xx, function(xx, px, gx, Px) {
          let Ux = px.head,
            bx = gx ? 1 : -1;
          if (Ux == (gx ? xx.state.doc.length : 0)) return Zx.l.cursor(Ux, px.assoc);
          let Fx, fx = px.goalColumn,
            zx = xx.contentDOM.getBoundingClientRect(),
            kx = xx.coordsAtPos(Ux, px.assoc || ((px.empty ? gx : px.head == px.from) ? 1 : -1)),
            sx = xx.documentTop;
          if (kx) null == fx && (fx = kx.left - zx.left), Fx = bx < 0 ? kx.top : kx.bottom;
          else {
            let px = xx.viewState.lineBlockAt(Ux);
            null == fx && (fx = Math.min(zx.right - zx.left, xx.defaultCharacterWidth * (Ux - px.from))), Fx = (bx < 0 ? px.top : px.bottom) + sx
          }
          let ax = zx.left + fx,
            wx = xx.viewState.heightOracle.textHeight >> 1,
            Nx = null !== Px && void 0 !== Px ? Px : wx;
          for (let lx = 0;; lx += wx) {
            let px = Fx + (Nx + lx) * bx,
              Px = Eg(xx, {
                x: ax,
                y: px
              }, !1, bx);
            if (gx ? px > zx.bottom : px < zx.top) return Zx.l.cursor(Px.pos, Px.assoc);
            let Ux = xx.coordsAtPos(Px.pos, Px.assoc),
              kx = Ux ? (Ux.top + Ux.bottom) / 2 : 0;
            if (!Ux || (gx ? kx > Fx : kx < Fx)) return Zx.l.cursor(Px.pos, Px.assoc, void 0, fx)
          }
        }(this, xx, px, gx))
      }
      domAtPos(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return this.docView.domAtPos(xx, px)
      }
      posAtDOM(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.docView.posFromDOM(xx, px)
      }
      posAtCoords(xx) {
        let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this.readMeasured();
        let gx = Eg(this, xx, px);
        return gx && gx.pos
      }
      posAndSideAtCoords(xx) {
        let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return this.readMeasured(), Eg(this, xx, px)
      }
      coordsAtPos(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.readMeasured();
        let gx = this.docView.coordsAt(xx, px);
        if (!gx || gx.left == gx.right) return gx;
        let Zx = this.state.doc.lineAt(xx),
          Px = this.bidiSpans(Zx);
        return mx(gx, Px[dp.find(Px, xx - Zx.from, -1, px)].dir == zp.LTR == px > 0)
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
        return !this.state.facet(tp) || xx < this.viewport.from || xx > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(xx))
      }
      get lineWrapping() {
        return this.viewState.heightOracle.lineWrapping
      }
      bidiSpans(xx) {
        if (xx.length > CP) return Lp(xx.length);
        let px, gx = this.textDirectionAt(xx.from);
        for (let Px of this.bidiCache)
          if (Px.from == xx.from && Px.dir == gx && (Px.fresh || Yp(Px.isolates, px = bg(this, xx)))) return Px.order;
        px || (px = bg(this, xx));
        let Zx = op(xx.text, gx, px);
        return this.bidiCache.push(new BP(xx.from, xx.to, gx, px, !0, Zx)), Zx
      }
      get hasFocus() {
        var xx;
        return (this.dom.ownerDocument.hasFocus() || nx.safari && (null === (xx = this.inputState) || void 0 === xx ? void 0 : xx.lastContextMenu) > Date.now() - 3e4) && this.root.activeElement == this.contentDOM
      }
      focus() {
        this.observer.ignore((() => {
          gp(this.contentDOM), this.docView.updateSelection()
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
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var gx, Px, Ux, bx;
        return Gp.of(new Mp("number" == typeof xx ? Zx.l.cursor(xx) : xx, null !== (gx = px.y) && void 0 !== gx ? gx : "nearest", null !== (Px = px.x) && void 0 !== Px ? Px : "nearest", null !== (Ux = px.yMargin) && void 0 !== Ux ? Ux : 5, null !== (bx = px.xMargin) && void 0 !== bx ? bx : 5))
      }
      scrollSnapshot() {
        let {
          scrollTop: xx,
          scrollLeft: px
        } = this.scrollDOM, gx = this.viewState.scrollAnchorAt(xx);
        return Gp.of(new Mp(Zx.l.cursor(gx.from), "start", "start", gx.top - xx, px, !0))
      }
      setTabFocusMode(xx) {
        null == xx ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : "boolean" == typeof xx ? this.inputState.tabFocusMode = xx ? 0 : -1 : 0 != this.inputState.tabFocusMode && (this.inputState.tabFocusMode = Date.now() + xx)
      }
      static domEventHandlers(xx) {
        return jp.define((() => ({})), {
          eventHandlers: xx
        })
      }
      static domEventObservers(xx) {
        return jp.define((() => ({})), {
          eventObservers: xx
        })
      }
      static theme(xx, px) {
        let gx = Px.b.newName(),
          Zx = [aP.of(gx), zg.of(vP(`.${gx}`, xx))];
        return px && px.dark && Zx.push(wP.of(!0)), Zx
      }
      static baseTheme(xx) {
        return Zx.v.lowest(zg.of(vP("." + NP, xx, cP)))
      }
      static findFromDOM(xx) {
        var px;
        let gx = xx.querySelector(".cm-content"),
          Zx = gx && wg.get(gx) || wg.get(xx);
        return (null === (px = null === Zx || void 0 === Zx ? void 0 : Zx.root) || void 0 === px ? void 0 : px.view) || null
      }
    }
    TP.styleModule = zg, TP.inputHandler = Jp, TP.clipboardInputFilter = Kp, TP.clipboardOutputFilter = Wp, TP.scrollHandler = Vp, TP.focusChangeEffect = Qp, TP.perLineTextDirection = tp, TP.exceptionSink = yp, TP.updateListener = Dp, TP.editable = rp, TP.mouseSelectionStyle = Xp, TP.dragMovesSelection = ep, TP.clickAddsSelectionRange = Bp, TP.UZ = pg, TP.blockWrappers = gg, TP.outerDecorations = Zg, TP.atomicRanges = Pg, TP.bidiIsolatedRanges = Ug, TP.cursorScrollMargin = Zx.p.define({
      combine: xx => {
        let px = 5,
          gx = 5;
        for (let Zx of xx) "number" == typeof Zx ? px = gx = Zx : ({
          x: px,
          y: gx
        } = Zx);
        return {
          x: px,
          y: gx
        }
      }
    }), TP.scrollMargins = Fg, TP.darkTheme = wP, TP.cspNonce = Zx.p.define({
      combine: xx => xx.length ? xx[0] : ""
    }), TP.contentAttributes = xg, TP.editorAttributes = Ap, TP.lineWrapping = TP.contentAttributes.of({
      class: "cm-lineWrapping"
    }), TP.announce = Zx.D.define();
    const CP = 4096,
      HP = {};
    class BP {
      constructor(xx, px, gx, Zx, Px, Ux) {
        this.from = xx, this.to = px, this.dir = gx, this.isolates = Zx, this.fresh = Px, this.order = Ux
      }
      static update(xx, px) {
        if (px.empty && !xx.some((xx => xx.fresh))) return xx;
        let gx = [],
          Zx = xx.length ? xx[xx.length - 1].dir : zp.LTR;
        for (let Px = Math.max(0, xx.length - 10); Px < xx.length; Px++) {
          let Ux = xx[Px];
          Ux.dir != Zx || px.touchesRange(Ux.from, Ux.to) || gx.push(new BP(px.mapPos(Ux.from, 1), px.mapPos(Ux.to, -1), Ux.dir, Ux.isolates, !1, Ux.order))
        }
        return gx
      }
    }

    function eP(xx, px, gx) {
      for (let Zx = xx.state.facet(px), Px = Zx.length - 1; Px >= 0; Px--) {
        let px = Zx[Px],
          Ux = "function" == typeof px ? px(xx) : px;
        Ux && ox(Ux, gx)
      }
      return gx
    }
    const XP = nx.mac ? "mac" : nx.windows ? "win" : nx.linux ? "linux" : "key";

    function yP(xx, px, gx) {
      return px.altKey && (xx = "Alt-" + xx), px.ctrlKey && (xx = "Ctrl-" + xx), px.metaKey && (xx = "Meta-" + xx), !1 !== gx && px.shiftKey && (xx = "Shift-" + xx), xx
    }
    const DP = Zx.v.default(TP.domEventHandlers({
        keydown: (xx, px) => MP(KP(px.state), xx, px, "editor")
      })),
      JP = Zx.p.define({
        enables: DP
      }),
      QP = new WeakMap;

    function KP(xx) {
      let px = xx.facet(JP),
        gx = QP.get(px);
      return gx || QP.set(px, gx = function(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XP,
          gx = Object.create(null),
          Zx = Object.create(null),
          Px = (xx, px) => {
            let gx = Zx[xx];
            if (null == gx) Zx[xx] = px;
            else if (gx != px) throw new Error("Key binding " + xx + " is used both as a regular binding and as a multi-stroke prefix")
          },
          Ux = (xx, Zx, Ux, bx, Fx) => {
            var fx, zx;
            let kx = gx[xx] || (gx[xx] = Object.create(null)),
              sx = Zx.split(/ (?!$)/).map((xx => function(xx, px) {
                const gx = xx.split(/-(?!$)/);
                let Zx, Px, Ux, bx, Fx = gx[gx.length - 1];
                "Space" == Fx && (Fx = " ");
                for (let fx = 0; fx < gx.length - 1; ++fx) {
                  const xx = gx[fx];
                  if (/^(cmd|meta|m)$/i.test(xx)) bx = !0;
                  else if (/^a(lt)?$/i.test(xx)) Zx = !0;
                  else if (/^(c|ctrl|control)$/i.test(xx)) Px = !0;
                  else if (/^s(hift)?$/i.test(xx)) Ux = !0;
                  else {
                    if (!/^mod$/i.test(xx)) throw new Error("Unrecognized modifier name: " + xx);
                    "mac" == px ? bx = !0 : Px = !0
                  }
                }
                return Zx && (Fx = "Alt-" + Fx), Px && (Fx = "Ctrl-" + Fx), bx && (Fx = "Meta-" + Fx), Ux && (Fx = "Shift-" + Fx), Fx
              }(xx, px)));
            for (let px = 1; px < sx.length; px++) {
              let gx = sx.slice(0, px).join(" ");
              Px(gx, !0), kx[gx] || (kx[gx] = {
                preventDefault: !0,
                stopPropagation: !1,
                run: [px => {
                  let Zx = tP = {
                    view: px,
                    prefix: gx,
                    scope: xx
                  };
                  return setTimeout((() => {
                    tP == Zx && (tP = null)
                  }), OP), !0
                }]
              })
            }
            let ax = sx.join(" ");
            Px(ax, !1);
            let wx = kx[ax] || (kx[ax] = {
              preventDefault: !1,
              stopPropagation: !1,
              run: (null === (zx = null === (fx = kx._any) || void 0 === fx ? void 0 : fx.run) || void 0 === zx ? void 0 : zx.slice()) || []
            });
            Ux && wx.run.push(Ux), bx && (wx.preventDefault = !0), Fx && (wx.stopPropagation = !0)
          };
        for (let bx of xx) {
          let xx = bx.scope ? bx.scope.split(" ") : ["editor"];
          if (bx.any)
            for (let px of xx) {
              let xx = gx[px] || (gx[px] = Object.create(null));
              xx._any || (xx._any = {
                preventDefault: !1,
                stopPropagation: !1,
                run: []
              });
              let {
                any: Zx
              } = bx;
              for (let px in xx) xx[px].run.push((xx => Zx(xx, VP)))
            }
          let Zx = bx[px] || bx.key;
          if (Zx)
            for (let px of xx) Ux(px, Zx, bx.run, bx.preventDefault, bx.stopPropagation), bx.shift && Ux(px, "Shift-" + Zx, bx.shift, bx.preventDefault, bx.stopPropagation)
        }
        return gx
      }(px.reduce(((xx, px) => xx.concat(px)), []))), gx
    }

    function WP(xx, px, gx) {
      return MP(KP(xx.state), px, xx, gx)
    }
    let tP = null;
    const OP = 4e3;
    let VP = null;

    function MP(xx, px, gx, Px) {
      VP = px;
      let zx = function(xx) {
          var px = !(Fx && xx.metaKey && xx.shiftKey && !xx.ctrlKey && !xx.altKey || fx && xx.shiftKey && xx.key && 1 == xx.key.length || "Unidentified" == xx.key) && xx.key || (xx.shiftKey ? bx : Ux)[xx.keyCode] || xx.key || "Unidentified";
          return "Esc" == px && (px = "Escape"), "Del" == px && (px = "Delete"), "Left" == px && (px = "ArrowLeft"), "Up" == px && (px = "ArrowUp"), "Right" == px && (px = "ArrowRight"), "Down" == px && (px = "ArrowDown"), px
        }(px),
        kx = (0, Zx.O)(zx, 0),
        sx = (0, Zx.Q)(kx) == zx.length && " " != zx,
        ax = "",
        wx = !1,
        Nx = !1,
        lx = !1;
      tP && tP.view == gx && tP.scope == Px && (ax = tP.prefix + " ", NZ.indexOf(px.keyCode) < 0 && (Nx = !0, tP = null));
      let Ix, cx, vx = new Set,
        dx = xx => {
          if (xx) {
            for (let px of xx.run)
              if (!vx.has(px) && (vx.add(px), px(gx))) return xx.stopPropagation && (lx = !0), !0;
            xx.preventDefault && (xx.stopPropagation && (lx = !0), Nx = !0)
          }
          return !1
        },
        Yx = xx[Px];
      return Yx && (dx(Yx[ax + yP(zx, px, !sx)]) ? wx = !0 : !sx || !(px.altKey || px.metaKey || px.ctrlKey) || nx.windows && px.ctrlKey && px.altKey || nx.mac && px.altKey && !px.ctrlKey && !px.metaKey || !(Ix = Ux[px.keyCode]) || Ix == zx ? sx && px.shiftKey && dx(Yx[ax + yP(zx, px, !0)]) && (wx = !0) : (dx(Yx[ax + yP(Ix, px, !0)]) || px.shiftKey && (cx = bx[px.keyCode]) != zx && cx != Ix && dx(Yx[ax + yP(cx, px, !1)])) && (wx = !0), !wx && dx(Yx._any) && (wx = !0)), Nx && (wx = !0), wx && lx && px.stopPropagation(), VP = null, wx
    }
    class GP {
      constructor(xx, px, gx, Zx, Px) {
        this.className = xx, this.left = px, this.top = gx, this.width = Zx, this.height = Px
      }
      draw() {
        let xx = document.createElement("div");
        return xx.className = this.className, this.adjust(xx), xx
      }
      update(xx, px) {
        return px.className == this.className && (this.adjust(xx), !0)
      }
      adjust(xx) {
        xx.style.left = this.left + "px", xx.style.top = this.top + "px", null != this.width && (xx.style.width = this.width + "px"), xx.style.height = this.height + "px"
      }
      eq(xx) {
        return this.left == xx.left && this.top == xx.top && this.width == xx.width && this.height == xx.height && this.className == xx.className
      }
      static forRange(xx, px, gx) {
        if (gx.empty) {
          let Zx = xx.coordsAtPos(gx.head, gx.assoc || 1);
          if (!Zx) return [];
          let Px = SP(xx);
          return [new GP(px, Zx.left - Px.left, Zx.top - Px.top, null, Zx.bottom - Zx.top)]
        }
        return function(xx, px, gx) {
          if (gx.to <= xx.viewport.from || gx.from >= xx.viewport.to) return [];
          let Zx = Math.max(gx.from, xx.viewport.from),
            Px = Math.min(gx.to, xx.viewport.to),
            Ux = xx.textDirection == zp.LTR,
            bx = xx.contentDOM,
            Fx = bx.getBoundingClientRect(),
            fx = SP(xx),
            zx = bx.querySelector(".cm-line"),
            kx = zx && window.getComputedStyle(zx),
            sx = Fx.left + (kx ? parseInt(kx.paddingLeft) + Math.min(0, parseInt(kx.textIndent)) : 0),
            ax = Fx.right - (kx ? parseInt(kx.paddingRight) : 0),
            wx = Gg(xx, Zx, 1),
            Nx = Gg(xx, Px, -1),
            lx = wx.type == ex.Text ? wx : null,
            Ix = Nx.type == ex.Text ? Nx : null;
          lx && (xx.lineWrapping || wx.widgetLineBreaks) && (lx = uP(xx, Zx, 1, lx));
          Ix && (xx.lineWrapping || Nx.widgetLineBreaks) && (Ix = uP(xx, Px, -1, Ix));
          if (lx && Ix && lx.from == Ix.from && lx.to == Ix.to) return vx(dx(gx.from, gx.to, lx));
          {
            let px = lx ? dx(gx.from, null, lx) : Yx(wx, !1),
              Zx = Ix ? dx(null, gx.to, Ix) : Yx(Nx, !0),
              Px = [];
            return (lx || wx).to < (Ix || Nx).from - (lx && Ix ? 1 : 0) || wx.widgetLineBreaks > 1 && px.bottom + xx.defaultLineHeight / 2 < Zx.top ? Px.push(cx(sx, px.bottom, ax, Zx.top)) : px.bottom < Zx.top && xx.elementAtHeight((px.bottom + Zx.top) / 2).type == ex.Text && (px.bottom = Zx.top = (px.bottom + Zx.top) / 2), vx(px).concat(Px).concat(vx(Zx))
          }

          function cx(xx, gx, Zx, Px) {
            return new GP(px, xx - fx.left, gx - fx.top, Math.max(0, Zx - xx), Px - gx)
          }

          function vx(xx) {
            let {
              top: px,
              bottom: gx,
              horizontal: Zx
            } = xx, Px = [];
            for (let Ux = 0; Ux < Zx.length; Ux += 2) Px.push(cx(Zx[Ux], px, Zx[Ux + 1], gx));
            return Px
          }

          function dx(px, gx, Zx) {
            let Px = 1e9,
              bx = -1e9,
              Fx = [];

            function fx(px, gx, fx, zx, kx) {
              let wx = xx.coordsAtPos(px, px == Zx.to ? -2 : 2),
                Nx = xx.coordsAtPos(fx, fx == Zx.from ? 2 : -2);
              wx && Nx && (Px = Math.min(wx.top, Nx.top, Px), bx = Math.max(wx.bottom, Nx.bottom, bx), kx == zp.LTR ? Fx.push(Ux && gx ? sx : wx.left, Ux && zx ? ax : Nx.right) : Fx.push(!Ux && zx ? sx : Nx.left, !Ux && gx ? ax : wx.right))
            }
            let zx = null !== px && void 0 !== px ? px : Zx.from,
              kx = null !== gx && void 0 !== gx ? gx : Zx.to;
            for (let Ux of xx.Ogx)
              if (Ux.to > zx && Ux.from < kx)
                for (let Zx = Math.max(Ux.from, zx), Px = Math.min(Ux.to, kx);;) {
                  let Ux = xx.state.doc.lineAt(Zx);
                  for (let bx of xx.bidiSpans(Ux)) {
                    let xx = bx.from + Ux.from,
                      Fx = bx.to + Ux.from;
                    if (xx >= Px) break;
                    Fx > Zx && fx(Math.max(xx, Zx), null == px && xx <= zx, Math.min(Fx, Px), null == gx && Fx >= kx, bx.dir)
                  }
                  if (Zx = Ux.to + 1, Zx >= Px) break
                }
            return 0 == Fx.length && fx(zx, null == px, kx, null == gx, xx.textDirection), {
              top: Px,
              bottom: bx,
              horizontal: Fx
            }
          }

          function Yx(xx, px) {
            let gx = Fx.top + (px ? xx.top : xx.bottom);
            return {
              top: gx,
              bottom: gx,
              horizontal: []
            }
          }
        }(xx, px, gx)
      }
    }

    function SP(xx) {
      let px = xx.scrollDOM.getBoundingClientRect();
      return {
        left: (xx.textDirection == zp.LTR ? px.left : px.right - xx.scrollDOM.clientWidth * xx.scaleX) - xx.scrollDOM.scrollLeft * xx.scaleX,
        top: px.top - xx.scrollDOM.scrollTop * xx.scaleY
      }
    }

    function uP(xx, px, gx, Zx) {
      let Px = xx.coordsAtPos(px, 2 * gx);
      if (!Px) return Zx;
      let Ux = xx.dom.getBoundingClientRect(),
        bx = (Px.top + Px.bottom) / 2,
        Fx = xx.posAtCoords({
          x: Ux.left + 1,
          y: bx
        }),
        fx = xx.posAtCoords({
          x: Ux.right - 1,
          y: bx
        });
      return null == Fx || null == fx ? Zx : {
        from: Math.max(Zx.from, Math.min(Fx, fx)),
        to: Math.min(Zx.to, Math.max(Fx, fx))
      }
    }
    class iP {
      constructor(xx, px) {
        this.view = xx, this.layer = px, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
          read: this.measure.bind(this),
          write: this.draw.bind(this)
        }, this.dom = xx.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), px.above && this.dom.classList.add("cm-layer-above"), px.class && this.dom.classList.add(px.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this.setOrder(xx.state), xx.requestMeasure(this.measureReq), px.mount && px.mount(this.dom, xx)
      }
      update(xx) {
        xx.startState.facet(rP) != xx.state.facet(rP) && this.setOrder(xx.state), (this.layer.update(xx, this.dom) || xx.geometryChanged) && (this.scale(), xx.view.requestMeasure(this.measureReq))
      }
      docViewUpdate(xx) {
        !1 !== this.layer.updateOnDocViewUpdate && xx.requestMeasure(this.measureReq)
      }
      setOrder(xx) {
        let px = 0,
          gx = xx.facet(rP);
        for (; px < gx.length && gx[px] != this.layer;) px++;
        this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - px)
      }
      measure() {
        return this.layer.markers(this.view)
      }
      scale() {
        let {
          scaleX: xx,
          scaleY: px
        } = this.view;
        xx == this.scaleX && px == this.scaleY || (this.scaleX = xx, this.scaleY = px, this.dom.style.transform = `scale(${1/xx}, ${1/px})`)
      }
      draw(xx) {
        if (xx.length != this.drawn.length || xx.some(((xx, px) => {
            return gx = xx, Zx = this.drawn[px], !(gx.constructor == Zx.constructor && gx.eq(Zx));
            var gx, Zx
          }))) {
          let px = this.dom.firstChild,
            gx = 0;
          for (let Zx of xx) Zx.update && px && Zx.constructor && this.drawn[gx].constructor && Zx.update(px, this.drawn[gx]) ? (px = px.nextSibling, gx++) : this.dom.insertBefore(Zx.draw(), px);
          for (; px;) {
            let xx = px.nextSibling;
            px.remove(), px = xx
          }
          this.drawn = xx, nx.webkit && (this.dom.style.display = this.dom.firstChild ? "" : "none")
        }
      }
      destroy() {
        this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove()
      }
    }
    const rP = Zx.p.define();

    function mP(xx) {
      return [jp.define((px => new iP(px, xx))), rP.of(xx)]
    }
    const EP = Zx.p.define({
      combine: xx => (0, Zx.U)(xx, {
        cursorBlinkRate: 1200,
        drawRangeCursor: !0,
        iosSelectionHandles: !0
      }, {
        cursorBlinkRate: (xx, px) => Math.min(xx, px),
        drawRangeCursor: (xx, px) => xx || px
      })
    });

    function jP() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [EP.of(xx), AP, pU, gU, Op.of(!0)]
    }

    function RP(xx) {
      return xx.startState.facet(EP) != xx.state.facet(EP)
    }
    const AP = mP({
      above: !0,
      markers(xx) {
        let {
          state: px
        } = xx, gx = px.facet(EP), Px = [];
        for (let Ux of px.selection.hI) {
          let bx = Ux == px.selection.main;
          if (Ux.empty || gx.drawRangeCursor && !(bx && nx.ios && gx.iosSelectionHandles)) {
            let px = bx ? "cm-cursor cm-cursor-primary" : "cm-cursor cm-cursor-secondary",
              gx = Ux.empty ? Ux : Zx.l.cursor(Ux.head, Ux.assoc);
            for (let Zx of GP.forRange(xx, px, gx)) Px.push(Zx)
          }
        }
        return Px
      },
      update(xx, px) {
        xx.transactions.some((xx => xx.selection)) && (px.style.animationName = "cm-blink" == px.style.animationName ? "cm-blink2" : "cm-blink");
        let gx = RP(xx);
        return gx && xU(xx.state, px), xx.docChanged || xx.selectionSet || gx
      },
      mount(xx, px) {
        xU(px.state, xx)
      },
      class: "cm-cursorLayer"
    });

    function xU(xx, px) {
      px.style.animationDuration = xx.facet(EP).cursorBlinkRate + "ms"
    }
    const pU = mP({
        above: !1,
        markers(xx) {
          let px = [],
            {
              main: gx,
              hI: Px
            } = xx.state.selection;
          for (let Zx of Px)
            if (!Zx.empty)
              for (let gx of GP.forRange(xx, "cm-selectionBackground", Zx)) px.push(gx);
          if (nx.ios && !gx.empty && xx.state.facet(EP).iosSelectionHandles) {
            for (let Px of GP.forRange(xx, "cm-selectionHandle cm-selectionHandle-start", Zx.l.cursor(gx.from, 1))) px.push(Px);
            for (let Px of GP.forRange(xx, "cm-selectionHandle cm-selectionHandle-end", Zx.l.cursor(gx.to, 1))) px.push(Px)
          }
          return px
        },
        update: (xx, px) => xx.docChanged || xx.selectionSet || xx.viewportChanged || RP(xx),
        class: "cm-selectionLayer"
      }),
      gU = Zx.v.highest(TP.theme({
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
      ZU = Zx.D.define({
        map: (xx, px) => null == xx ? null : px.mapPos(xx)
      }),
      PU = Zx.F.define({
        create: () => null,
        update: (xx, px) => (null != xx && (xx = px.changes.mapPos(xx)), px.effects.reduce(((xx, px) => px.is(ZU) ? px.value : xx), xx))
      }),
      UU = jp.fromClass(class {
        constructor(xx) {
          this.view = xx, this.cursor = null, this.measureReq = {
            read: this.readPos.bind(this),
            write: this.drawCursor.bind(this)
          }
        }
        update(xx) {
          var px;
          let gx = xx.state.field(PU);
          null == gx ? null != this.cursor && (null === (px = this.cursor) || void 0 === px || px.remove(), this.cursor = null) : (this.cursor || (this.cursor = this.view.scrollDOM.appendChild(document.createElement("div")), this.cursor.className = "cm-dropCursor"), (xx.startState.field(PU) != gx || xx.docChanged || xx.geometryChanged) && this.view.requestMeasure(this.measureReq))
        }
        readPos() {
          let {
            view: xx
          } = this, px = xx.state.field(PU), gx = null != px && xx.coordsAtPos(px);
          if (!gx) return null;
          let Zx = xx.scrollDOM.getBoundingClientRect();
          return {
            left: gx.left - Zx.left + xx.scrollDOM.scrollLeft * xx.scaleX,
            top: gx.top - Zx.top + xx.scrollDOM.scrollTop * xx.scaleY,
            height: gx.bottom - gx.top
          }
        }
        drawCursor(xx) {
          if (this.cursor) {
            let {
              scaleX: px,
              scaleY: gx
            } = this.view;
            xx ? (this.cursor.style.left = xx.left / px + "px", this.cursor.style.top = xx.top / gx + "px", this.cursor.style.height = xx.height / gx + "px") : this.cursor.style.left = "-100000px"
          }
        }
        destroy() {
          this.cursor && this.cursor.remove()
        }
        setDropPos(xx) {
          this.view.state.field(PU) != xx && this.view.dispatch({
            effects: ZU.of(xx)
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

    function bU() {
      return [PU, UU]
    }

    function FU(xx, px, gx, Zx, Px) {
      px.lastIndex = 0;
      for (let Ux, bx = xx.iterRange(gx, Zx), Fx = gx; !bx.next().done; Fx += bx.value.length)
        if (!bx.lineBreak)
          for (; Ux = px.exec(bx.value);) Px(Fx + Ux.index, Ux)
    }
    class fU {
      constructor(xx) {
        const {
          regexp: px,
          decoration: gx,
          decorate: Zx,
          boundary: Px,
          maxLength: Ux = 1e3
        } = xx;
        if (!px.global) throw new RangeError("The regular expression given to MatchDecorator should have its 'g' flag set");
        if (this.regexp = px, Zx) this.addMatch = (xx, px, gx, Px) => Zx(Px, gx, gx + xx[0].length, xx, px);
        else if ("function" == typeof gx) this.addMatch = (xx, px, Zx, Px) => {
          let Ux = gx(xx, px, Zx);
          Ux && Px(Zx, Zx + xx[0].length, Ux)
        };
        else {
          if (!gx) throw new RangeError("Either 'decorate' or 'decoration' should be provided to MatchDecorator");
          this.addMatch = (xx, px, Zx, Px) => Px(Zx, Zx + xx[0].length, gx)
        }
        this.boundary = Px, this.maxLength = Ux
      }
      createDeco(xx) {
        let px = new Zx.w,
          gx = px.add.bind(px);
        for (let {
            from: Zx,
            to: Px
          }
          of
          function(xx, px) {
            let gx = xx.Ogx;
            if (1 == gx.length && gx[0].from == xx.viewport.from && gx[0].to == xx.viewport.to) return gx;
            let Zx = [];
            for (let {
                from: Px,
                to: Ux
              }
              of gx) Px = Math.max(xx.state.doc.lineAt(Px).from, Px - px), Ux = Math.min(xx.state.doc.lineAt(Ux).to, Ux + px), Zx.length && Zx[Zx.length - 1].to >= Px ? Zx[Zx.length - 1].to = Ux : Zx.push({
              from: Px,
              to: Ux
            });
            return Zx
          }(xx, this.maxLength)) FU(xx.state.doc, this.regexp, Zx, Px, ((px, Zx) => this.addMatch(Zx, xx, px, gx)));
        return px.finish()
      }
      updateDeco(xx, px) {
        let gx = 1e9,
          Zx = -1;
        return xx.docChanged && xx.changes.iterChanges(((px, Px, Ux, bx) => {
          bx >= xx.view.viewport.from && Ux <= xx.view.viewport.to && (gx = Math.min(Ux, gx), Zx = Math.max(bx, Zx))
        })), xx.viewportMoved || Zx - gx > 1e3 ? this.createDeco(xx.view) : Zx > -1 ? this.updateRange(xx.view, px.map(xx.changes), gx, Zx) : px
      }
      updateRange(xx, px, gx, Zx) {
        for (let Px of xx.Ogx) {
          let Ux = Math.max(Px.from, gx),
            bx = Math.min(Px.to, Zx);
          if (bx >= Ux) {
            let gx = xx.state.doc.lineAt(Ux),
              Zx = gx.to < bx ? xx.state.doc.lineAt(bx) : gx,
              Fx = Math.max(Px.from, gx.from),
              fx = Math.min(Px.to, Zx.to);
            if (this.boundary) {
              for (; Ux > gx.from; Ux--)
                if (this.boundary.test(gx.text[Ux - 1 - gx.from])) {
                  Fx = Ux;
                  break
                } for (; bx < Zx.to; bx++)
                if (this.boundary.test(Zx.text[bx - Zx.from])) {
                  fx = bx;
                  break
                }
            }
            let zx, kx = [],
              sx = (xx, px, gx) => kx.push(gx.range(xx, px));
            if (gx == Zx)
              for (this.regexp.lastIndex = Fx - gx.from;
                (zx = this.regexp.exec(gx.text)) && zx.index < fx - gx.from;) this.addMatch(zx, xx, zx.index + gx.from, sx);
            else FU(xx.state.doc, this.regexp, Fx, fx, ((px, gx) => this.addMatch(gx, xx, px, sx)));
            px = px.update({
              filterFrom: Fx,
              filterTo: fx,
              filter: (xx, px) => xx < Fx || px > fx,
              add: kx
            })
          }
        }
        return px
      }
    }
    const zU = null != /x/.unicode ? "gu" : "g",
      kU = new RegExp("[\0-\b\n-\x1f\x7f-\x9f\xad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]", zU),
      sU = {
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
    let aU = null;
    const wU = Zx.p.define({
      combine(xx) {
        let px = (0, Zx.U)(xx, {
          render: null,
          specialChars: kU,
          addSpecialChars: null
        });
        return (px.replaceTabs = ! function() {
          var xx;
          if (null == aU && "undefined" != typeof document && document.body) {
            let px = document.body.style;
            aU = null != (null !== (xx = px.tabSize) && void 0 !== xx ? xx : px.MozTabSize)
          }
          return aU || !1
        }()) && (px.specialChars = new RegExp("\t|" + px.specialChars.source, zU)), px.addSpecialChars && (px.specialChars = new RegExp(px.specialChars.source + "|" + px.addSpecialChars.source, zU)), px
      }
    });

    function NU() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [wU.of(xx), lU || (lU = jp.fromClass(class {
        constructor(xx) {
          this.view = xx, this.UZ = Xx.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(xx.state.facet(wU)), this.UZ = this.decorator.createDeco(xx)
        }
        makeDecorator(xx) {
          return new fU({
            regexp: xx.specialChars,
            decoration: (px, gx, Px) => {
              let {
                doc: Ux
              } = gx.state, bx = (0, Zx.O)(px[0], 0);
              if (9 == bx) {
                let xx = Ux.lineAt(Px),
                  px = gx.state.tabSize,
                  bx = (0, Zx.X)(xx.text, px, Px - xx.from);
                return Xx.replace({
                  widget: new cU((px - bx % px) * this.view.defaultCharacterWidth / this.view.scaleX)
                })
              }
              return this.decorationCache[bx] || (this.decorationCache[bx] = Xx.replace({
                widget: new IU(xx, bx)
              }))
            },
            boundary: xx.replaceTabs ? void 0 : /[^]/
          })
        }
        update(xx) {
          let px = xx.state.facet(wU);
          xx.startState.facet(wU) != px ? (this.decorator = this.makeDecorator(px), this.UZ = this.decorator.createDeco(xx.view)) : this.UZ = this.decorator.updateDeco(xx, this.UZ)
        }
      }, {
        UZ: xx => xx.UZ
      }))]
    }
    let lU = null;
    class IU extends Bx {
      constructor(xx, px) {
        super(), this.options = xx, this.code = px
      }
      eq(xx) {
        return xx.code == this.code
      }
      toDOM(xx) {
        let px = function(xx) {
            return xx >= 32 ? "\u2022" : 10 == xx ? "\u2424" : String.fromCharCode(9216 + xx)
          }(this.code),
          gx = xx.state.phrase("Control character") + " " + (sU[this.code] || "0x" + this.code.toString(16)),
          Zx = this.options.render && this.options.render(this.code, gx, px);
        if (Zx) return Zx;
        let Px = document.createElement("span");
        return Px.textContent = px, Px.title = gx, Px.setAttribute("aria-label", gx), Px.className = "cm-specialChar", Px
      }
      ignoreEvent() {
        return !1
      }
    }
    class cU extends Bx {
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

    function vU() {
      return YU
    }
    const dU = Xx.line({
        class: "cm-activeLine"
      }),
      YU = jp.fromClass(class {
        constructor(xx) {
          this.UZ = this.getDeco(xx)
        }
        update(xx) {
          (xx.docChanged || xx.selectionSet) && (this.UZ = this.getDeco(xx.view))
        }
        getDeco(xx) {
          let px = -1,
            gx = [];
          for (let Zx of xx.state.selection.hI) {
            let Px = xx.lineBlockAt(Zx.head);
            Px.from > px && (gx.push(dU.range(Px.from)), px = Px.from)
          }
          return Xx.set(gx)
        }
      }, {
        UZ: xx => xx.UZ
      });
    class qU extends Bx {
      constructor(xx) {
        super(), this.content = xx
      }
      toDOM(xx) {
        let px = document.createElement("span");
        return px.className = "cm-placeholder", px.style.pointerEvents = "none", px.appendChild("string" == typeof this.content ? document.createTextNode(this.content) : "function" == typeof this.content ? this.content(xx) : this.content.cloneNode(!0)), px.setAttribute("aria-hidden", "true"), px
      }
      coordsAt(xx) {
        let px = xx.firstChild ? Mx(xx.firstChild) : [];
        if (!px.length) return null;
        let gx = window.getComputedStyle(xx.parentNode),
          Zx = mx(px[0], "rtl" != gx.direction),
          Px = parseInt(gx.lineHeight);
        return Zx.bottom - Zx.top > 1.5 * Px ? {
          left: Zx.left,
          right: Zx.right,
          top: Zx.top,
          bottom: Zx.top + Px
        } : Zx
      }
      ignoreEvent() {
        return !1
      }
    }

    function hU(xx) {
      let px = jp.fromClass(class {
        constructor(px) {
          this.view = px, this.placeholder = xx ? Xx.set([Xx.widget({
            widget: new qU(xx),
            side: 1
          }).range(0)]) : Xx.none
        }
        get UZ() {
          return this.view.state.doc.length ? Xx.none : this.placeholder
        }
      }, {
        UZ: xx => xx.UZ
      });
      return "string" == typeof xx ? [px, TP.contentAttributes.of({
        "aria-placeholder": xx
      })] : px
    }
    const nU = 2e3;

    function oU(xx, px) {
      let gx = xx.posAtCoords({
          x: px.clientX,
          y: px.clientY
        }, !1),
        Px = xx.state.doc.lineAt(gx),
        Ux = gx - Px.from,
        bx = Ux > nU ? -1 : Ux == Px.length ? function(xx, px) {
          let gx = xx.coordsAtPos(xx.viewport.from);
          return gx ? Math.round(Math.abs((gx.left - px) / xx.defaultCharacterWidth)) : -1
        }(xx, px.clientX) : (0, Zx.X)(Px.text, xx.state.tabSize, gx - Px.from);
      return {
        line: Px.number,
        col: bx,
        off: Ux
      }
    }

    function LU(xx, px) {
      let gx = oU(xx, px),
        Px = xx.state.selection;
      return gx ? {
        update(xx) {
          if (xx.docChanged) {
            let px = xx.changes.mapPos(xx.startState.doc.line(gx.line).from),
              Zx = xx.state.doc.lineAt(px);
            gx = {
              line: Zx.number,
              col: gx.col,
              off: Math.min(gx.off, Zx.length)
            }, Px = Px.map(xx.changes)
          }
        },
        get(px, Ux, bx) {
          let Fx = oU(xx, px);
          if (!Fx) return Px;
          let fx = function(xx, px, gx) {
            let Px = Math.min(px.line, gx.line),
              Ux = Math.max(px.line, gx.line),
              bx = [];
            if (px.off > nU || gx.off > nU || px.col < 0 || gx.col < 0) {
              let Fx = Math.min(px.off, gx.off),
                fx = Math.max(px.off, gx.off);
              for (let px = Px; px <= Ux; px++) {
                let gx = xx.doc.line(px);
                gx.length <= fx && bx.push(Zx.l.range(gx.from + Fx, gx.to + fx))
              }
            } else {
              let Fx = Math.min(px.col, gx.col),
                fx = Math.max(px.col, gx.col);
              for (let px = Px; px <= Ux; px++) {
                let gx = xx.doc.line(px),
                  Px = (0, Zx._)(gx.text, Fx, xx.tabSize, !0);
                if (Px < 0) bx.push(Zx.l.cursor(gx.to));
                else {
                  let px = (0, Zx._)(gx.text, fx, xx.tabSize);
                  bx.push(Zx.l.range(gx.from + Px, gx.from + px))
                }
              }
            }
            return bx
          }(xx.state, gx, Fx);
          return fx.length ? bx ? Zx.l.create(fx.concat(Px.hI)) : Zx.l.create(fx) : Px
        }
      } : null
    }

    function TU(xx) {
      let px = (null === xx || void 0 === xx ? void 0 : xx.eventFilter) || (xx => xx.altKey && 0 == xx.button);
      return TP.mouseSelectionStyle.of(((xx, gx) => px(gx) ? LU(xx, gx) : null))
    }
    const CU = {
        Alt: [18, xx => !!xx.altKey],
        Control: [17, xx => !!xx.ctrlKey],
        Shift: [16, xx => !!xx.shiftKey],
        Meta: [91, xx => !!xx.metaKey]
      },
      HU = {
        style: "cursor: crosshair"
      };

    function BU() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        [px, gx] = CU[xx.key || "Alt"],
        Zx = jp.fromClass(class {
          constructor(xx) {
            this.view = xx, this.isDown = !1
          }
          set(xx) {
            this.isDown != xx && (this.isDown = xx, this.view.update([]))
          }
        }, {
          eventObservers: {
            keydown(xx) {
              this.set(xx.keyCode == px || gx(xx))
            },
            keyup(xx) {
              xx.keyCode != px && gx(xx) || this.set(!1)
            },
            mousemove(xx) {
              this.set(gx(xx))
            }
          }
        });
      return [Zx, TP.contentAttributes.of((xx => {
        var px;
        return (null === (px = xx.plugin(Zx)) || void 0 === px ? void 0 : px.isDown) ? HU : null
      }))]
    }
    const eU = "-10000px";
    class XU {
      constructor(xx, px, gx, Zx) {
        this.facet = px, this.createTooltipView = gx, this.removeTooltipView = Zx, this.input = xx.state.facet(px), this.tooltips = this.input.filter((xx => xx));
        let Px = null;
        this.tooltipViews = this.tooltips.map((xx => Px = gx(xx, Px)))
      }
      update(xx, px) {
        var gx;
        let Zx = xx.state.facet(this.facet),
          Px = Zx.filter((xx => xx));
        if (Zx === this.input) {
          for (let px of this.tooltipViews) px.update && px.update(xx);
          return !1
        }
        let Ux = [],
          bx = px ? [] : null;
        for (let Fx = 0; Fx < Px.length; Fx++) {
          let gx = Px[Fx],
            Zx = -1;
          if (gx) {
            for (let xx = 0; xx < this.tooltips.length; xx++) {
              let px = this.tooltips[xx];
              px && px.create == gx.create && (Zx = xx)
            }
            if (Zx < 0) Ux[Fx] = this.createTooltipView(gx, Fx ? Ux[Fx - 1] : null), bx && (bx[Fx] = !!gx.above);
            else {
              let gx = Ux[Fx] = this.tooltipViews[Zx];
              bx && (bx[Fx] = px[Zx]), gx.update && gx.update(xx)
            }
          }
        }
        for (let Fx of this.tooltipViews) Ux.indexOf(Fx) < 0 && (this.removeTooltipView(Fx), null === (gx = Fx.destroy) || void 0 === gx || gx.call(Fx));
        return px && (bx.forEach(((xx, gx) => px[gx] = xx)), px.length = bx.length), this.input = Zx, this.tooltips = Px, this.tooltipViews = Ux, !0
      }
    }

    function yU(xx) {
      let px = xx.dom.ownerDocument.documentElement;
      return {
        top: 0,
        left: 0,
        bottom: px.clientHeight,
        right: px.clientWidth
      }
    }
    const DU = Zx.p.define({
        combine: xx => {
          var px, gx, Zx;
          return {
            position: nx.ios ? "absolute" : (null === (px = xx.find((xx => xx.position))) || void 0 === px ? void 0 : px.position) || "fixed",
            parent: (null === (gx = xx.find((xx => xx.parent))) || void 0 === gx ? void 0 : gx.parent) || null,
            tooltipSpace: (null === (Zx = xx.find((xx => xx.tooltipSpace))) || void 0 === Zx ? void 0 : Zx.tooltipSpace) || yU
          }
        }
      }),
      JU = new WeakMap,
      QU = jp.fromClass(class {
        constructor(xx) {
          this.view = xx, this.above = [], this.inView = !0, this.madeAbsolute = !1, this.lastTransaction = 0, this.measureTimeout = -1;
          let px = xx.state.facet(DU);
          this.position = px.position, this.parent = px.parent, this.classes = xx.themeClasses, this.createContainer(), this.measureReq = {
            read: this.readMeasure.bind(this),
            write: this.writeMeasure.bind(this),
            key: this
          }, this.resizeObserver = "function" == typeof ResizeObserver ? new ResizeObserver((() => this.measureSoon())) : null, this.manager = new XU(xx, OU, ((xx, px) => this.createTooltip(xx, px)), (xx => {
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
          let px = this.manager.update(xx, this.above);
          px && this.observeIntersection();
          let gx = px || xx.geometryChanged,
            Zx = xx.state.facet(DU);
          if (Zx.position != this.position && !this.madeAbsolute) {
            this.position = Zx.position;
            for (let xx of this.manager.tooltipViews) xx.dom.style.position = this.position;
            gx = !0
          }
          if (Zx.parent != this.parent) {
            this.parent && this.container.remove(), this.parent = Zx.parent, this.createContainer();
            for (let xx of this.manager.tooltipViews) this.container.appendChild(xx.dom);
            gx = !0
          } else this.parent && this.view.themeClasses != this.classes && (this.classes = this.container.className = this.view.themeClasses);
          gx && this.maybeMeasure()
        }
        createTooltip(xx, px) {
          let gx = xx.create(this.view),
            Zx = px ? px.dom : null;
          if (gx.dom.classList.add("cm-tooltip"), xx.arrow && !gx.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")) {
            let xx = document.createElement("div");
            xx.className = "cm-tooltip-arrow", gx.dom.appendChild(xx)
          }
          return gx.dom.style.position = this.position, gx.dom.style.top = eU, gx.dom.style.left = "0px", this.container.insertBefore(gx.dom, Zx), gx.mount && gx.mount(this.view), this.resizeObserver && this.resizeObserver.observe(gx.dom), gx
        }
        destroy() {
          var xx, px, gx;
          this.view.win.removeEventListener("resize", this.measureSoon);
          for (let Zx of this.manager.tooltipViews) Zx.dom.remove(), null === (xx = Zx.destroy) || void 0 === xx || xx.call(Zx);
          this.parent && this.container.remove(), null === (px = this.resizeObserver) || void 0 === px || px.disconnect(), null === (gx = this.intersectionObserver) || void 0 === gx || gx.disconnect(), clearTimeout(this.measureTimeout)
        }
        readMeasure() {
          let xx = 1,
            px = 1,
            gx = !1;
          if ("fixed" == this.position && this.manager.tooltipViews.length) {
            let {
              dom: xx
            } = this.manager.tooltipViews[0];
            if (nx.safari) {
              let px = xx.getBoundingClientRect();
              gx = Math.abs(px.top + 1e4) > 1 || Math.abs(px.left) > 1
            } else gx = !!xx.offsetParent && xx.offsetParent != this.container.ownerDocument.body
          }
          if (gx || "absolute" == this.position)
            if (this.parent) {
              let gx = this.parent.getBoundingClientRect();
              gx.width && gx.height && (xx = gx.width / this.parent.offsetWidth, px = gx.height / this.parent.offsetHeight)
            } else({
              scaleX: xx,
              scaleY: px
            } = this.view.viewState);
          let Zx = this.view.scrollDOM.getBoundingClientRect(),
            Px = fg(this.view);
          return {
            visible: {
              left: Zx.left + Px.left,
              top: Zx.top + Px.top,
              right: Zx.right - Px.right,
              bottom: Zx.bottom - Px.bottom
            },
            parent: this.parent ? this.container.getBoundingClientRect() : this.view.dom.getBoundingClientRect(),
            pos: this.manager.tooltips.map(((xx, px) => {
              let gx = this.manager.tooltipViews[px];
              return gx.getCoords ? gx.getCoords(xx.pos) : this.view.coordsAtPos(xx.pos)
            })),
            size: this.manager.tooltipViews.map((xx => {
              let {
                dom: px
              } = xx;
              return px.getBoundingClientRect()
            })),
            space: this.view.state.facet(DU).tooltipSpace(this.view),
            scaleX: xx,
            scaleY: px,
            makeAbsolute: gx
          }
        }
        writeMeasure(xx) {
          var px;
          if (xx.makeAbsolute) {
            this.madeAbsolute = !0, this.position = "absolute";
            for (let xx of this.manager.tooltipViews) xx.dom.style.position = "absolute"
          }
          let {
            visible: gx,
            space: Zx,
            scaleX: Px,
            scaleY: Ux
          } = xx, bx = [];
          for (let Fx = 0; Fx < this.manager.tooltips.length; Fx++) {
            let fx = this.manager.tooltips[Fx],
              zx = this.manager.tooltipViews[Fx],
              {
                dom: kx
              } = zx,
              sx = xx.pos[Fx],
              ax = xx.size[Fx];
            if (!sx || !1 !== fx.clip && (sx.bottom <= Math.max(gx.top, Zx.top) || sx.top >= Math.min(gx.bottom, Zx.bottom) || sx.right < Math.max(gx.left, Zx.left) - .1 || sx.left > Math.min(gx.right, Zx.right) + .1)) {
              kx.style.top = eU;
              continue
            }
            let wx = fx.arrow ? zx.dom.querySelector(".cm-tooltip-arrow") : null,
              Nx = wx ? 7 : 0,
              lx = ax.right - ax.left,
              Ix = null !== (px = JU.get(zx)) && void 0 !== px ? px : ax.bottom - ax.top,
              cx = zx.offset || tU,
              vx = this.view.textDirection == zp.LTR,
              dx = ax.width > Zx.right - Zx.left ? vx ? Zx.left : Zx.right - ax.width : vx ? Math.max(Zx.left, Math.min(sx.left - (wx ? 14 : 0) + cx.x, Zx.right - lx)) : Math.min(Math.max(Zx.left, sx.left - lx + (wx ? 14 : 0) - cx.x), Zx.right - lx),
              Yx = this.above[Fx];
            !fx.strictSide && (Yx ? sx.top - Ix - Nx - cx.y < Zx.top : sx.bottom + Ix + Nx + cx.y > Zx.bottom) && Yx == Zx.bottom - sx.bottom > sx.top - Zx.top && (Yx = this.above[Fx] = !Yx);
            let qx = (Yx ? sx.top - Zx.top : Zx.bottom - sx.bottom) - Nx;
            if (qx < Ix && !1 !== zx.resize) {
              if (qx < this.view.defaultLineHeight) {
                kx.style.top = eU;
                continue
              }
              JU.set(zx, Ix), kx.style.height = (Ix = qx) / Ux + "px"
            } else kx.style.height && (kx.style.height = "");
            let hx = Yx ? sx.top - Ix - Nx - cx.y : sx.bottom + Nx + cx.y,
              nx = dx + lx;
            if (!0 !== zx.overlap)
              for (let xx of bx) xx.left < nx && xx.right > dx && xx.top < hx + Ix && xx.bottom > hx && (hx = Yx ? xx.top - Ix - 2 - Nx : xx.bottom + Nx + 2);
            if ("absolute" == this.position ? (kx.style.top = (hx - xx.parent.top) / Ux + "px", KU(kx, (dx - xx.parent.left) / Px)) : (kx.style.top = hx / Ux + "px", KU(kx, dx / Px)), wx) {
              let xx = sx.left + (vx ? cx.x : -cx.x) - (dx + 14 - 7);
              wx.style.left = xx / Px + "px"
            }!0 !== zx.overlap && bx.push({
              left: dx,
              top: hx,
              right: nx,
              bottom: hx + Ix
            }), kx.classList.toggle("cm-tooltip-above", Yx), kx.classList.toggle("cm-tooltip-below", !Yx), zx.positioned && zx.positioned(xx.space)
          }
        }
        maybeMeasure() {
          if (this.manager.tooltips.length && (this.view.inView && this.view.requestMeasure(this.measureReq), this.inView != this.view.inView && (this.inView = this.view.inView, !this.inView)))
            for (let xx of this.manager.tooltipViews) xx.dom.style.top = eU
        }
      }, {
        eventObservers: {
          scroll() {
            this.maybeMeasure()
          }
        }
      });

    function KU(xx, px) {
      let gx = parseInt(xx.style.left, 10);
      (isNaN(gx) || Math.abs(px - gx) > 1) && (xx.style.left = px + "px")
    }
    const WU = TP.baseTheme({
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
      tU = {
        x: 0,
        y: 0
      },
      OU = Zx.p.define({
        enables: [QU, WU]
      }),
      VU = Zx.p.define({
        combine: xx => xx.reduce(((xx, px) => xx.concat(px)), [])
      });
    class MU {
      static create(xx) {
        return new MU(xx)
      }
      constructor(xx) {
        this.view = xx, this.mounted = !1, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new XU(xx, VU, ((xx, px) => this.createHostedView(xx, px)), (xx => xx.dom.remove()))
      }
      createHostedView(xx, px) {
        let gx = xx.create(this.view);
        return gx.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(gx.dom, px ? px.dom.nextSibling : this.dom.firstChild), this.mounted && gx.mount && gx.mount(this.view), gx
      }
      mount(xx) {
        for (let px of this.manager.tooltipViews) px.mount && px.mount(xx);
        this.mounted = !0
      }
      positioned(xx) {
        for (let px of this.manager.tooltipViews) px.positioned && px.positioned(xx)
      }
      update(xx) {
        this.manager.update(xx)
      }
      destroy() {
        var xx;
        for (let px of this.manager.tooltipViews) null === (xx = px.destroy) || void 0 === xx || xx.call(px)
      }
      passProp(xx) {
        let px;
        for (let gx of this.manager.tooltipViews) {
          let Zx = gx[xx];
          if (void 0 !== Zx)
            if (void 0 === px) px = Zx;
            else if (px !== Zx) return
        }
        return px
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
    const GU = OU.compute([VU], (xx => {
      let px = xx.facet(VU);
      return 0 === px.length ? null : {
        pos: Math.min(...px.map((xx => xx.pos))),
        end: Math.max(...px.map((xx => {
          var px;
          return null !== (px = xx.end) && void 0 !== px ? px : xx.pos
        }))),
        create: MU.create,
        above: px[0].above,
        arrow: px.some((xx => xx.arrow))
      }
    }));
    class SU {
      constructor(xx, px, gx, Zx, Px) {
        this.view = xx, this.source = px, this.field = gx, this.setHover = Zx, this.hoverTime = Px, this.hoverTimeout = -1, this.restartTimeout = -1, this.pending = null, this.lastMove = {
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
          lastMove: px
        } = this, gx = xx.docView.tile.nearest(px.target);
        if (!gx) return;
        let Zx, Px = 1;
        if (gx.isWidget()) Zx = gx.posAtStart;
        else {
          if (Zx = xx.posAtCoords(px), null == Zx) return;
          let gx = xx.coordsAtPos(Zx);
          if (!gx || px.y < gx.top || px.y > gx.bottom || px.x < gx.left - xx.defaultCharacterWidth || px.x > gx.right + xx.defaultCharacterWidth) return;
          let Ux = xx.bidiSpans(xx.state.doc.lineAt(Zx)).find((xx => xx.from <= Zx && xx.to >= Zx)),
            bx = Ux && Ux.dir == zp.RTL ? -1 : 1;
          Px = px.x < gx.left ? -bx : bx
        }
        let Ux = this.source(xx, Zx, Px);
        if (null === Ux || void 0 === Ux ? void 0 : Ux.then) {
          let px = this.pending = {
            pos: Zx
          };
          Ux.then((gx => {
            this.pending == px && (this.pending = null, !gx || Array.isArray(gx) && !gx.length || xx.dispatch({
              effects: this.setHover.of(Array.isArray(gx) ? gx : [gx])
            }))
          }), (px => ip(xx.state, px, "hover tooltip")))
        } else !Ux || Array.isArray(Ux) && !Ux.length || xx.dispatch({
          effects: this.setHover.of(Array.isArray(Ux) ? Ux : [Ux])
        })
      }
      get tooltip() {
        let xx = this.view.plugin(QU),
          px = xx ? xx.manager.tooltips.findIndex((xx => xx.create == MU.create)) : -1;
        return px > -1 ? xx.manager.tooltipViews[px] : null
      }
      mousemove(xx) {
        var px, gx;
        this.lastMove = {
          x: xx.clientX,
          y: xx.clientY,
          target: xx.target,
          time: Date.now()
        }, this.hoverTimeout < 0 && (this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime));
        let {
          active: Zx,
          tooltip: Px
        } = this;
        if (Zx.length && Px && ! function(xx, px) {
            let gx, {
              left: Zx,
              right: Px,
              top: Ux,
              bottom: bx
            } = xx.getBoundingClientRect();
            if (gx = xx.querySelector(".cm-tooltip-arrow")) {
              let xx = gx.getBoundingClientRect();
              Ux = Math.min(xx.top, Ux), bx = Math.max(xx.bottom, bx)
            }
            return px.clientX >= Zx - uU && px.clientX <= Px + uU && px.clientY >= Ux - uU && px.clientY <= bx + uU
          }(Px.dom, xx) || this.pending) {
          let {
            pos: Px
          } = Zx[0] || this.pending, Ux = null !== (gx = null === (px = Zx[0]) || void 0 === px ? void 0 : px.end) && void 0 !== gx ? gx : Px;
          (Px == Ux ? this.view.posAtCoords(this.lastMove) == Px : function(xx, px, gx, Zx, Px) {
            let Ux = xx.scrollDOM.getBoundingClientRect(),
              bx = xx.documentTop + xx.documentPadding.top + xx.contentHeight;
            if (Ux.left > Zx || Ux.right < Zx || Ux.top > Px || Math.min(Ux.bottom, bx) < Px) return !1;
            let Fx = xx.posAtCoords({
              x: Zx,
              y: Px
            }, !1);
            return Fx >= px && Fx <= gx
          }(this.view, Px, Ux, xx.clientX, xx.clientY)) || (this.view.dispatch({
            effects: this.setHover.of([])
          }), this.pending = null)
        }
      }
      mouseleave(xx) {
        clearTimeout(this.hoverTimeout), this.hoverTimeout = -1;
        let {
          active: px
        } = this;
        if (px.length) {
          let {
            tooltip: px
          } = this;
          px && px.dom.contains(xx.relatedTarget) ? this.watchTooltipLeave(px.dom) : this.view.dispatch({
            effects: this.setHover.of([])
          })
        }
      }
      watchTooltipLeave(xx) {
        let px = gx => {
          xx.removeEventListener("mouseleave", px), this.active.length && !this.view.dom.contains(gx.relatedTarget) && this.view.dispatch({
            effects: this.setHover.of([])
          })
        };
        xx.addEventListener("mouseleave", px)
      }
      destroy() {
        clearTimeout(this.hoverTimeout), clearTimeout(this.restartTimeout), this.view.dom.removeEventListener("mouseleave", this.mouseleave), this.view.dom.removeEventListener("mousemove", this.mousemove)
      }
    }
    const uU = 4;

    function iU(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        gx = Zx.D.define(),
        Px = Zx.F.define({
          create: () => [],
          update(xx, Px) {
            if (xx.length && (px.hideOnChange && (Px.docChanged || Px.selection) ? xx = [] : px.hideOn && (xx = xx.filter((xx => !px.hideOn(Px, xx)))), Px.docChanged)) {
              let px = [];
              for (let gx of xx) {
                let xx = Px.changes.mapPos(gx.pos, -1, Zx.r.TrackDel);
                if (null != xx) {
                  let Zx = Object.assign(Object.create(null), gx);
                  Zx.pos = xx, null != Zx.end && (Zx.end = Px.changes.mapPos(Zx.end)), px.push(Zx)
                }
              }
              xx = px
            }
            for (let px of Px.effects) px.is(gx) && (xx = px.value), px.is(mU) && (xx = []);
            return xx
          },
          provide: xx => VU.from(xx)
        });
      return {
        active: Px,
        extension: [Px, jp.define((Zx => new SU(Zx, xx, Px, gx, px.hoverTime || 300))), GU]
      }
    }

    function rU(xx, px) {
      let gx = xx.plugin(QU);
      if (!gx) return null;
      let Zx = gx.manager.tooltips.indexOf(px);
      return Zx < 0 ? null : gx.manager.tooltipViews[Zx]
    }
    const mU = Zx.D.define();
    const EU = Zx.p.define({
      combine(xx) {
        let px, gx;
        for (let Zx of xx) px = px || Zx.topContainer, gx = gx || Zx.bottomContainer;
        return {
          topContainer: px,
          bottomContainer: gx
        }
      }
    });

    function jU(xx, px) {
      let gx = xx.plugin(RU),
        Zx = gx ? gx.specs.indexOf(px) : -1;
      return Zx > -1 ? gx.panels[Zx] : null
    }
    const RU = jp.fromClass(class {
      constructor(xx) {
        this.input = xx.state.facet(pb), this.specs = this.input.filter((xx => xx)), this.panels = this.specs.map((px => px(xx)));
        let px = xx.state.facet(EU);
        this.top = new AU(xx, !0, px.topContainer), this.bottom = new AU(xx, !1, px.bottomContainer), this.top.sync(this.panels.filter((xx => xx.top))), this.bottom.sync(this.panels.filter((xx => !xx.top)));
        for (let gx of this.panels) gx.dom.classList.add("cm-panel"), gx.mount && gx.mount()
      }
      update(xx) {
        let px = xx.state.facet(EU);
        this.top.container != px.topContainer && (this.top.sync([]), this.top = new AU(xx.view, !0, px.topContainer)), this.bottom.container != px.bottomContainer && (this.bottom.sync([]), this.bottom = new AU(xx.view, !1, px.bottomContainer)), this.top.syncClasses(), this.bottom.syncClasses();
        let gx = xx.state.facet(pb);
        if (gx != this.input) {
          let px = gx.filter((xx => xx)),
            Zx = [],
            Px = [],
            Ux = [],
            bx = [];
          for (let gx of px) {
            let px, Fx = this.specs.indexOf(gx);
            Fx < 0 ? (px = gx(xx.view), bx.push(px)) : (px = this.panels[Fx], px.update && px.update(xx)), Zx.push(px), (px.top ? Px : Ux).push(px)
          }
          this.specs = px, this.panels = Zx, this.top.sync(Px), this.bottom.sync(Ux);
          for (let xx of bx) xx.dom.classList.add("cm-panel"), xx.mount && xx.mount()
        } else
          for (let Zx of this.panels) Zx.update && Zx.update(xx)
      }
      destroy() {
        this.top.sync([]), this.bottom.sync([])
      }
    }, {
      provide: xx => TP.scrollMargins.of((px => {
        let gx = px.plugin(xx);
        return gx && {
          top: gx.top.scrollMargin(),
          bottom: gx.bottom.scrollMargin()
        }
      }))
    });
    class AU {
      constructor(xx, px, gx) {
        this.view = xx, this.top = px, this.container = gx, this.dom = void 0, this.classes = "", this.panels = [], this.syncClasses()
      }
      sync(xx) {
        for (let px of this.panels) px.destroy && xx.indexOf(px) < 0 && px.destroy();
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
        for (let px of this.panels)
          if (px.dom.parentNode == this.dom) {
            for (; xx != px.dom;) xx = xb(xx);
            xx = xx.nextSibling
          } else this.dom.insertBefore(px.dom, xx);
        for (; xx;) xx = xb(xx)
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

    function xb(xx) {
      let px = xx.nextSibling;
      return xx.remove(), px
    }
    const pb = Zx.p.define({
      enables: RU
    });

    function gb(xx, px) {
      let gx, Px = new Promise((xx => gx = xx)),
        Ux = xx => function(xx, px, gx) {
          let Zx = px.content ? px.content(xx, (() => bx(null))) : null;
          if (!Zx) {
            if (Zx = (0, sx.e)("form"), px.input) {
              let xx = (0, sx.e)("input", px.input);
              /^(text|password|number|email|tel|url)$/.test(xx.type) && xx.classList.add("cm-textfield"), xx.name || (xx.name = "input"), Zx.appendChild((0, sx.e)("label", (px.label || "") + ": ", xx))
            } else Zx.appendChild(document.createTextNode(px.label || ""));
            Zx.appendChild(document.createTextNode(" ")), Zx.appendChild((0, sx.e)("button", {
              class: "cm-button",
              type: "submit"
            }, px.submitLabel || "OK"))
          }
          let Px = "FORM" == Zx.nodeName ? [Zx] : Zx.querySelectorAll("form");
          for (let Fx = 0; Fx < Px.length; Fx++) {
            let xx = Px[Fx];
            xx.addEventListener("keydown", (px => {
              27 == px.keyCode ? (px.preventDefault(), bx(null)) : 13 == px.keyCode && (px.preventDefault(), bx(xx))
            })), xx.addEventListener("submit", (px => {
              px.preventDefault(), bx(xx)
            }))
          }
          let Ux = (0, sx.e)("div", Zx, (0, sx.e)("button", {
            onclick: () => bx(null),
            "aria-label": xx.state.phrase("close"),
            class: "cm-dialog-close",
            type: "button"
          }, ["\xd7"]));
          px.class && (Ux.className = px.class);

          function bx(px) {
            Ux.contains(Ux.ownerDocument.activeElement) && xx.focus(), gx(px)
          }
          return Ux.classList.add("cm-dialog"), {
            dom: Ux,
            top: px.top,
            mount: () => {
              if (px.focus) {
                let xx;
                xx = "string" == typeof px.focus ? Zx.querySelector(px.focus) : Zx.querySelector("input") || Zx.querySelector("button"), xx && "select" in xx ? xx.select() : xx && "focus" in xx && xx.focus()
              }
            }
          }
        }(xx, px, gx);
      xx.state.field(Zb, !1) ? xx.dispatch({
        effects: Pb.of(Ux)
      }) : xx.dispatch({
        effects: Zx.D.appendConfig.of(Zb.init((() => [Ux])))
      });
      let bx = Ub.of(Ux);
      return {
        close: bx,
        result: Px.then((px => ((xx.win.queueMicrotask || (px => xx.win.setTimeout(px, 10)))((() => {
          xx.state.field(Zb).indexOf(Ux) > -1 && xx.dispatch({
            effects: bx
          })
        })), px)))
      }
    }
    const Zb = Zx.F.define({
        create: () => [],
        update(xx, px) {
          for (let gx of px.effects) gx.is(Pb) ? xx = [gx.value].concat(xx) : gx.is(Ub) && (xx = xx.filter((xx => xx != gx.value)));
          return xx
        },
        provide: xx => pb.computeN([xx], (px => px.field(xx)))
      }),
      Pb = Zx.D.define(),
      Ub = Zx.D.define();
    class bb extends Zx.A {
      compare(xx) {
        return this == xx || this.constructor == xx.constructor && this.eq(xx)
      }
      eq(xx) {
        return !1
      }
      destroy(xx) {}
    }
    bb.prototype.elementClass = "", bb.prototype.toDOM = void 0, bb.prototype.mapMode = Zx.r.TrackBefore, bb.prototype.startSide = bb.prototype.endSide = -1, bb.prototype.point = !0;
    const Fb = Zx.p.define(),
      fb = Zx.p.define(),
      zb = {
        class: "",
        renderEmptyElements: !1,
        elementStyle: "",
        markers: () => Zx.y.empty,
        lineMarker: () => null,
        widgetMarker: () => null,
        lineMarkerChange: null,
        initialSpacer: null,
        updateSpacer: null,
        domEventHandlers: {},
        side: "before"
      },
      kb = Zx.p.define();

    function sb(xx) {
      return [wb(), kb.of({
        ...zb,
        ...xx
      })]
    }
    const ab = Zx.p.define({
      combine: xx => xx.some((xx => xx))
    });

    function wb(xx) {
      let px = [Nb];
      return xx && !1 === xx.fixed && px.push(ab.of(!0)), px
    }
    const Nb = jp.fromClass(class {
      constructor(xx) {
        this.view = xx, this.domAfter = null, this.prevViewport = xx.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.gutters = xx.state.facet(kb).map((px => new vb(xx, px))), this.fixed = !xx.state.facet(ab);
        for (let px of this.gutters) "after" == px.config.side ? this.getDOMAfter().appendChild(px.dom) : this.dom.appendChild(px.dom);
        this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), xx.scrollDOM.insertBefore(this.dom, xx.contentDOM)
      }
      getDOMAfter() {
        return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domAfter.style.position = this.fixed ? "sticky" : "", this.view.scrollDOM.appendChild(this.domAfter)), this.domAfter
      }
      update(xx) {
        if (this.updateGutters(xx)) {
          let px = this.prevViewport,
            gx = xx.view.viewport,
            Zx = Math.min(px.to, gx.to) - Math.max(px.from, gx.from);
          this.syncGutters(Zx < .8 * (gx.to - gx.from))
        }
        if (xx.geometryChanged) {
          let xx = this.view.contentHeight / this.view.scaleY + "px";
          this.dom.style.minHeight = xx, this.domAfter && (this.domAfter.style.minHeight = xx)
        }
        this.view.state.facet(ab) != !this.fixed && (this.fixed = !this.fixed, this.dom.style.position = this.fixed ? "sticky" : "", this.domAfter && (this.domAfter.style.position = this.fixed ? "sticky" : "")), this.prevViewport = xx.view.viewport
      }
      syncGutters(xx) {
        let px = this.dom.nextSibling;
        xx && (this.dom.remove(), this.domAfter && this.domAfter.remove());
        let gx = Zx.y.iter(this.view.state.facet(Fb), this.view.viewport.from),
          Px = [],
          Ux = this.gutters.map((xx => new cb(xx, this.view.viewport, -this.view.documentPadding.top)));
        for (let Zx of this.view.viewportLineBlocks)
          if (Px.length && (Px = []), Array.isArray(Zx.type)) {
            let xx = !0;
            for (let px of Zx.type)
              if (px.type == ex.Text && xx) {
                Ib(gx, Px, px.from);
                for (let xx of Ux) xx.line(this.view, px, Px);
                xx = !1
              } else if (px.widget)
              for (let xx of Ux) xx.widget(this.view, px)
          } else if (Zx.type == ex.Text) {
          Ib(gx, Px, Zx.from);
          for (let xx of Ux) xx.line(this.view, Zx, Px)
        } else if (Zx.widget)
          for (let xx of Ux) xx.widget(this.view, Zx);
        for (let Zx of Ux) Zx.finish();
        xx && (this.view.scrollDOM.insertBefore(this.dom, px), this.domAfter && this.view.scrollDOM.appendChild(this.domAfter))
      }
      updateGutters(xx) {
        let px = xx.startState.facet(kb),
          gx = xx.state.facet(kb),
          Px = xx.docChanged || xx.heightChanged || xx.viewportChanged || !Zx.y.eq(xx.startState.facet(Fb), xx.state.facet(Fb), xx.view.viewport.from, xx.view.viewport.to);
        if (px == gx)
          for (let Zx of this.gutters) Zx.update(xx) && (Px = !0);
        else {
          Px = !0;
          let Zx = [];
          for (let Px of gx) {
            let gx = px.indexOf(Px);
            gx < 0 ? Zx.push(new vb(this.view, Px)) : (this.gutters[gx].update(xx), Zx.push(this.gutters[gx]))
          }
          for (let xx of this.gutters) xx.dom.remove(), Zx.indexOf(xx) < 0 && xx.destroy();
          for (let xx of Zx) "after" == xx.config.side ? this.getDOMAfter().appendChild(xx.dom) : this.dom.appendChild(xx.dom);
          this.gutters = Zx
        }
        return Px
      }
      destroy() {
        for (let xx of this.gutters) xx.destroy();
        this.dom.remove(), this.domAfter && this.domAfter.remove()
      }
    }, {
      provide: xx => TP.scrollMargins.of((px => {
        let gx = px.plugin(xx);
        if (!gx || 0 == gx.gutters.length || !gx.fixed) return null;
        let Zx = gx.dom.offsetWidth * px.scaleX,
          Px = gx.domAfter ? gx.domAfter.offsetWidth * px.scaleX : 0;
        return px.textDirection == zp.LTR ? {
          left: Zx,
          right: Px
        } : {
          right: Zx,
          left: Px
        }
      }))
    });

    function lb(xx) {
      return Array.isArray(xx) ? xx : [xx]
    }

    function Ib(xx, px, gx) {
      for (; xx.value && xx.from <= gx;) xx.from == gx && px.push(xx.value), xx.next()
    }
    class cb {
      constructor(xx, px, gx) {
        this.gutter = xx, this.height = gx, this.i = 0, this.cursor = Zx.y.iter(xx.markers, px.from)
      }
      addElement(xx, px, gx) {
        let {
          gutter: Zx
        } = this, Px = (px.top - this.height) / xx.scaleY, Ux = px.height / xx.scaleY;
        if (this.i == Zx.elements.length) {
          let px = new db(xx, Ux, Px, gx);
          Zx.elements.push(px), Zx.dom.appendChild(px.dom)
        } else Zx.elements[this.i].update(xx, Ux, Px, gx);
        this.height = px.bottom, this.i++
      }
      line(xx, px, gx) {
        let Zx = [];
        Ib(this.cursor, Zx, px.from), gx.length && (Zx = Zx.concat(gx));
        let Px = this.gutter.config.lineMarker(xx, px, Zx);
        Px && Zx.unshift(Px);
        let Ux = this.gutter;
        (0 != Zx.length || Ux.config.renderEmptyElements) && this.addElement(xx, px, Zx)
      }
      widget(xx, px) {
        let gx = this.gutter.config.widgetMarker(xx, px.widget, px),
          Zx = gx ? [gx] : null;
        for (let Px of xx.state.facet(fb)) {
          let gx = Px(xx, px.widget, px);
          gx && (Zx || (Zx = [])).push(gx)
        }
        Zx && this.addElement(xx, px, Zx)
      }
      finish() {
        let xx = this.gutter;
        for (; xx.elements.length > this.i;) {
          let px = xx.elements.pop();
          xx.dom.removeChild(px.dom), px.destroy()
        }
      }
    }
    class vb {
      constructor(xx, px) {
        this.view = xx, this.config = px, this.elements = [], this.spacer = null, this.dom = document.createElement("div"), this.dom.className = "cm-gutter" + (this.config.class ? " " + this.config.class : "");
        for (let gx in px.domEventHandlers) this.dom.addEventListener(gx, (Zx => {
          let Px, Ux = Zx.target;
          if (Ux != this.dom && this.dom.contains(Ux)) {
            for (; Ux.parentNode != this.dom;) Ux = Ux.parentNode;
            let xx = Ux.getBoundingClientRect();
            Px = (xx.top + xx.bottom) / 2
          } else Px = Zx.clientY;
          let bx = xx.lineBlockAtHeight(Px - xx.documentTop);
          px.domEventHandlers[gx](xx, bx, Zx) && Zx.preventDefault()
        }));
        this.markers = lb(px.markers(xx)), px.initialSpacer && (this.spacer = new db(xx, 0, 0, [px.initialSpacer(xx)]), this.dom.appendChild(this.spacer.dom), this.spacer.dom.style.cssText += "visibility: hidden; pointer-events: none")
      }
      update(xx) {
        let px = this.markers;
        if (this.markers = lb(this.config.markers(xx.view)), this.spacer && this.config.updateSpacer) {
          let px = this.config.updateSpacer(this.spacer.markers[0], xx);
          px != this.spacer.markers[0] && this.spacer.update(xx.view, 0, 0, [px])
        }
        let gx = xx.view.viewport;
        return !Zx.y.eq(this.markers, px, gx.from, gx.to) || !!this.config.lineMarkerChange && this.config.lineMarkerChange(xx)
      }
      destroy() {
        for (let xx of this.elements) xx.destroy()
      }
    }
    class db {
      constructor(xx, px, gx, Zx) {
        this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(xx, px, gx, Zx)
      }
      update(xx, px, gx, Zx) {
        this.height != px && (this.height = px, this.dom.style.height = px + "px"), this.above != gx && (this.dom.style.marginTop = (this.above = gx) ? gx + "px" : ""),
          function(xx, px) {
            if (xx.length != px.length) return !1;
            for (let gx = 0; gx < xx.length; gx++)
              if (!xx[gx].compare(px[gx])) return !1;
            return !0
          }(this.markers, Zx) || this.setMarkers(xx, Zx)
      }
      setMarkers(xx, px) {
        let gx = "cm-gutterElement",
          Zx = this.dom.firstChild;
        for (let Px = 0, Ux = 0;;) {
          let bx = Ux,
            Fx = Px < px.length ? px[Px++] : null,
            fx = !1;
          if (Fx) {
            let xx = Fx.elementClass;
            xx && (gx += " " + xx);
            for (let px = Ux; px < this.markers.length; px++)
              if (this.markers[px].compare(Fx)) {
                bx = px, fx = !0;
                break
              }
          } else bx = this.markers.length;
          for (; Ux < bx;) {
            let xx = this.markers[Ux++];
            if (xx.toDOM) {
              xx.destroy(Zx);
              let px = Zx.nextSibling;
              Zx.remove(), Zx = px
            }
          }
          if (!Fx) break;
          Fx.toDOM && (fx ? Zx = Zx.nextSibling : this.dom.insertBefore(Fx.toDOM(xx), Zx)), fx && Ux++
        }
        this.dom.className = gx, this.markers = px
      }
      destroy() {
        this.setMarkers(null, [])
      }
    }
    const Yb = Zx.p.define(),
      qb = Zx.p.define(),
      hb = Zx.p.define({
        combine: xx => (0, Zx.U)(xx, {
          formatNumber: String,
          domEventHandlers: {}
        }, {
          domEventHandlers(xx, px) {
            let gx = Object.assign({}, xx);
            for (let Zx in px) {
              let xx = gx[Zx],
                Px = px[Zx];
              gx[Zx] = xx ? (px, gx, Zx) => xx(px, gx, Zx) || Px(px, gx, Zx) : Px
            }
            return gx
          }
        })
      });
    class nb extends bb {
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

    function ob(xx, px) {
      return xx.state.facet(hb).formatNumber(px, xx.state)
    }
    const Lb = kb.compute([hb], (xx => ({
      class: "cm-lineNumbers",
      renderEmptyElements: !1,
      markers: xx => xx.state.facet(Yb),
      lineMarker: (xx, px, gx) => gx.some((xx => xx.toDOM)) ? null : new nb(ob(xx, xx.state.doc.lineAt(px.from).number)),
      widgetMarker: (xx, px, gx) => {
        for (let Zx of xx.state.facet(qb)) {
          let Px = Zx(xx, px, gx);
          if (Px) return Px
        }
        return null
      },
      lineMarkerChange: xx => xx.startState.facet(hb) != xx.state.facet(hb),
      initialSpacer: xx => new nb(ob(xx, Cb(xx.state.doc.lines))),
      updateSpacer(xx, px) {
        let gx = ob(px.view, Cb(px.view.state.doc.lines));
        return gx == xx.number ? xx : new nb(gx)
      },
      domEventHandlers: xx.facet(hb).domEventHandlers,
      side: "before"
    })));

    function Tb() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [hb.of(xx), wb(), Lb]
    }

    function Cb(xx) {
      let px = 9;
      for (; px < xx;) px = 10 * px + 9;
      return px
    }
    const Hb = new class extends bb {
        constructor() {
          super(...arguments), this.elementClass = "cm-activeLineGutter"
        }
      },
      Bb = Fb.compute(["selection"], (xx => {
        let px = [],
          gx = -1;
        for (let Zx of xx.selection.hI) {
          let Px = xx.doc.lineAt(Zx.head).from;
          Px > gx && (gx = Px, px.push(Hb.range(Px)))
        }
        return Zx.y.of(px)
      }));

    function eb() {
      return Bb
    }
  },
  56617: (xx, px, gx) => {
    gx.d(px, {
      d: () => Zx,
      h: () => wx,
      k: () => bx,
      n: () => kx,
      q: () => zx,
      s: () => yx,
      t: () => Jx,
      v: () => Dx,
      x: () => Nx
    });
    const Zx = 1024;
    let Px = 0;
    class Ux {
      constructor(xx, px) {
        this.from = xx, this.to = px
      }
    }
    class bx {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.id = Px++, this.perNode = !!xx.perNode, this.deserialize = xx.deserialize || (() => {
          throw new Error("This node type doesn't define a deserialize function")
        }), this.combine = xx.combine || null
      }
      add(xx) {
        if (this.perNode) throw new RangeError("Can't add per-node props to node types");
        return "function" != typeof xx && (xx = zx.match(xx)), px => {
          let gx = xx(px);
          return void 0 === gx ? null : [this, gx]
        }
      }
    }
    bx.closedBy = new bx({
      deserialize: xx => xx.split(" ")
    }), bx.openedBy = new bx({
      deserialize: xx => xx.split(" ")
    }), bx.group = new bx({
      deserialize: xx => xx.split(" ")
    }), bx.isolate = new bx({
      deserialize: xx => {
        if (xx && "rtl" != xx && "ltr" != xx && "auto" != xx) throw new RangeError("Invalid value for isolate: " + xx);
        return xx || "auto"
      }
    }), bx.contextHash = new bx({
      perNode: !0
    }), bx.lookAhead = new bx({
      perNode: !0
    }), bx.mounted = new bx({
      perNode: !0
    });
    class Fx {
      constructor(xx, px, gx) {
        let Zx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.tree = xx, this.overlay = px, this.parser = gx, this.bracketed = Zx
      }
      static get(xx) {
        return xx && xx.props && xx.props[bx.mounted.id]
      }
    }
    const fx = Object.create(null);
    class zx {
      constructor(xx, px, gx) {
        let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.name = xx, this.props = px, this.id = gx, this.flags = Zx
      }
      static define(xx) {
        let px = xx.props && xx.props.length ? Object.create(null) : fx,
          gx = (xx.top ? 1 : 0) | (xx.skipped ? 2 : 0) | (xx.error ? 4 : 0) | (null == xx.name ? 8 : 0),
          Zx = new zx(xx.name || "", px, xx.id, gx);
        if (xx.props)
          for (let Px of xx.props)
            if (Array.isArray(Px) || (Px = Px(Zx)), Px) {
              if (Px[0].perNode) throw new RangeError("Can't store a per-node prop on a node type");
              px[Px[0].id] = Px[1]
            } return Zx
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
          let px = this.prop(bx.group);
          return !!px && px.indexOf(xx) > -1
        }
        return this.id == xx
      }
      static match(xx) {
        let px = Object.create(null);
        for (let gx in xx)
          for (let Zx of gx.split(" ")) px[Zx] = xx[gx];
        return xx => {
          for (let gx = xx.prop(bx.group), Zx = -1; Zx < (gx ? gx.length : 0); Zx++) {
            let Px = px[Zx < 0 ? xx.name : gx[Zx]];
            if (Px) return Px
          }
        }
      }
    }
    zx.none = new zx("", Object.create(null), 0, 8);
    class kx {
      constructor(xx) {
        this.types = xx;
        for (let px = 0; px < xx.length; px++)
          if (xx[px].id != px) throw new RangeError("Node type ids should correspond to array positions when creating a node set")
      }
      extend() {
        let xx = [];
        for (var px = arguments.length, gx = new Array(px), Zx = 0; Zx < px; Zx++) gx[Zx] = arguments[Zx];
        for (let Px of this.types) {
          let px = null;
          for (let xx of gx) {
            let gx = xx(Px);
            if (gx) {
              px || (px = Object.assign({}, Px.props));
              let xx = gx[1],
                Zx = gx[0];
              Zx.combine && Zx.id in px && (xx = Zx.combine(px[Zx.id], xx)), px[Zx.id] = xx
            }
          }
          xx.push(px ? new zx(Px.name, px, Px.id, Px.flags) : Px)
        }
        return new kx(xx)
      }
    }
    const sx = new WeakMap,
      ax = new WeakMap;
    var wx;
    ! function(xx) {
      xx[xx.ExcludeBuffers = 1] = "ExcludeBuffers", xx[xx.IncludeAnonymous = 2] = "IncludeAnonymous", xx[xx.IgnoreMounts = 4] = "IgnoreMounts", xx[xx.IgnoreOverlays = 8] = "IgnoreOverlays", xx[xx.EnterBracketed = 16] = "EnterBracketed"
    }(wx || (wx = {}));
    class Nx {
      constructor(xx, px, gx, Zx, Px) {
        if (this.type = xx, this.children = px, this.positions = gx, this.length = Zx, this.props = null, Px && Px.length) {
          this.props = Object.create(null);
          for (let [xx, px] of Px) this.props["number" == typeof xx ? xx : xx.id] = px
        }
      }
      toString() {
        let xx = Fx.get(this);
        if (xx && !xx.overlay) return xx.tree.toString();
        let px = "";
        for (let gx of this.children) {
          let xx = gx.toString();
          xx && (px && (px += ","), px += xx)
        }
        return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (px.length ? "(" + px + ")" : "") : px
      }
      cursor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return new Cx(this.topNode, xx)
      }
      cursorAt(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          gx = sx.get(this) || this.topNode,
          Zx = new Cx(gx);
        return Zx.moveTo(xx, px), sx.set(this, Zx._tree), Zx
      }
      get topNode() {
        return new Yx(this, 0, 0, null)
      }
      resolve(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          gx = vx(sx.get(this) || this.topNode, xx, px, !1);
        return sx.set(this, gx), gx
      }
      resolveInner(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          gx = vx(ax.get(this) || this.topNode, xx, px, !0);
        return ax.set(this, gx), gx
      }
      resolveStack(xx) {
        return function(xx, px, gx) {
          let Zx = xx.resolveInner(px, gx),
            Px = null;
          for (let Ux = Zx instanceof Yx ? Zx : Zx.context.parent; Ux; Ux = Ux.parent)
            if (Ux.index < 0) {
              let xx = Ux.parent;
              (Px || (Px = [Zx])).push(xx.resolve(px, gx)), Ux = xx
            } else {
              let xx = Fx.get(Ux.tree);
              if (xx && xx.overlay && xx.overlay[0].from <= px && xx.overlay[xx.overlay.length - 1].to >= px) {
                let bx = new Yx(xx.tree, xx.overlay[0].from + Ux.from, -1, Ux);
                (Px || (Px = [Zx])).push(vx(bx, px, gx, !1))
              }
            } return Px ? Lx(Px) : Zx
        }(this, xx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0)
      }
      iterate(xx) {
        let {
          enter: px,
          leave: gx,
          from: Zx = 0,
          to: Px = this.length
        } = xx, Ux = xx.mode || 0, bx = (Ux & wx.IncludeAnonymous) > 0;
        for (let Fx = this.cursor(Ux | wx.IncludeAnonymous);;) {
          let xx = !1;
          if (Fx.from <= Px && Fx.to >= Zx && (!bx && Fx.type.isAnonymous || !1 !== px(Fx))) {
            if (Fx.firstChild()) continue;
            xx = !0
          }
          for (; xx && gx && (bx || !Fx.type.isAnonymous) && gx(Fx), !Fx.nextSibling();) {
            if (!Fx.parent()) return;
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
          for (let px in this.props) xx.push([+px, this.props[px]]);
        return xx
      }
      balance() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return this.children.length <= 8 ? this : Xx(zx.none, this.children, this.positions, 0, this.children.length, 0, this.length, ((xx, px, gx) => new Nx(this.type, xx, px, gx, this.propValues)), xx.makeTree || ((xx, px, gx) => new Nx(zx.none, xx, px, gx)))
      }
      static build(xx) {
        return function(xx) {
          var px;
          let {
            buffer: gx,
            nodeSet: Px,
            maxBufferLength: Ux = Zx,
            reused: Fx = [],
            minRepeatType: fx = Px.types.length
          } = xx, zx = Array.isArray(gx) ? new lx(gx, gx.length) : gx, kx = Px.types, sx = 0, ax = 0;

          function wx(xx, px, gx, Zx, bx, Nx) {
            let {
              id: lx,
              start: nx,
              end: ox,
              size: Lx
            } = zx, Tx = ax, Cx = sx;
            if (Lx < 0) {
              if (zx.next(), -1 == Lx) {
                let px = Fx[lx];
                return gx.push(px), void Zx.push(nx - xx)
              }
              if (-3 == Lx) return void(sx = lx);
              if (-4 == Lx) return void(ax = lx);
              throw new RangeError(`Unrecognized record size: ${Lx}`)
            }
            let Hx, Bx, ex = kx[lx],
              yx = nx - xx;
            if (ox - nx <= Ux && (Bx = qx(zx.pos - px, bx))) {
              let px = new Uint16Array(Bx.size - Bx.skip),
                gx = zx.pos - Bx.size,
                Zx = px.length;
              for (; zx.pos > gx;) Zx = hx(Bx.start, px, Zx);
              Hx = new Ix(px, ox - Bx.start, Px), yx = Bx.start - xx
            } else {
              let xx = zx.pos - Lx;
              zx.next();
              let px = [],
                gx = [],
                Zx = lx >= fx ? lx : -1,
                Px = 0,
                bx = ox;
              for (; zx.pos > xx;) Zx >= 0 && zx.id == Zx && zx.size >= 0 ? (zx.end <= bx - Ux && (dx(px, gx, nx, Px, zx.end, bx, Zx, Tx, Cx), Px = px.length, bx = zx.end), zx.next()) : Nx > 2500 ? cx(nx, xx, px, gx) : wx(nx, xx, px, gx, Zx, Nx + 1);
              if (Zx >= 0 && Px > 0 && Px < px.length && dx(px, gx, nx, Px, nx, bx, Zx, Tx, Cx), px.reverse(), gx.reverse(), Zx > -1 && Px > 0) {
                let xx = vx(ex, Cx);
                Hx = Xx(ex, px, gx, 0, px.length, 0, ox - nx, xx, xx)
              } else Hx = Yx(ex, px, gx, ox - nx, Tx - ox, Cx)
            }
            gx.push(Hx), Zx.push(yx)
          }

          function cx(xx, px, gx, Zx) {
            let bx = [],
              Fx = 0,
              fx = -1;
            for (; zx.pos > px;) {
              let {
                id: xx,
                start: px,
                end: gx,
                size: Zx
              } = zx;
              if (Zx > 4) zx.next();
              else {
                if (fx > -1 && px < fx) break;
                fx < 0 && (fx = gx - Ux), bx.push(xx, px, gx), Fx++, zx.next()
              }
            }
            if (Fx) {
              let px = new Uint16Array(4 * Fx),
                Ux = bx[bx.length - 2];
              for (let xx = bx.length - 3, gx = 0; xx >= 0; xx -= 3) px[gx++] = bx[xx], px[gx++] = bx[xx + 1] - Ux, px[gx++] = bx[xx + 2] - Ux, px[gx++] = gx;
              gx.push(new Ix(px, bx[2] - Ux, Px)), Zx.push(Ux - xx)
            }
          }

          function vx(xx, px) {
            return (gx, Zx, Px) => {
              let Ux, Fx, fx = 0,
                zx = gx.length - 1;
              if (zx >= 0 && (Ux = gx[zx]) instanceof Nx) {
                if (!zx && Ux.type == xx && Ux.length == Px) return Ux;
                (Fx = Ux.prop(bx.lookAhead)) && (fx = Zx[zx] + Ux.length + Fx)
              }
              return Yx(xx, gx, Zx, Px, fx, px)
            }
          }

          function dx(xx, px, gx, Zx, Ux, bx, Fx, fx, zx) {
            let kx = [],
              sx = [];
            for (; xx.length > Zx;) kx.push(xx.pop()), sx.push(px.pop() + gx - Ux);
            xx.push(Yx(Px.types[Fx], kx, sx, bx - Ux, fx - bx, zx)), px.push(Ux - gx)
          }

          function Yx(xx, px, gx, Zx, Px, Ux, Fx) {
            if (Ux) {
              let xx = [bx.contextHash, Ux];
              Fx = Fx ? [xx].concat(Fx) : [xx]
            }
            if (Px > 25) {
              let xx = [bx.lookAhead, Px];
              Fx = Fx ? [xx].concat(Fx) : [xx]
            }
            return new Nx(xx, px, gx, Zx, Fx)
          }

          function qx(xx, px) {
            let gx = zx.fork(),
              Zx = 0,
              Px = 0,
              bx = 0,
              Fx = gx.end - Ux,
              kx = {
                size: 0,
                start: 0,
                skip: 0
              };
            xx: for (let Ux = gx.pos - xx; gx.pos > Ux;) {
              let xx = gx.size;
              if (gx.id == px && xx >= 0) {
                kx.size = Zx, kx.start = Px, kx.skip = bx, bx += 4, Zx += 4, gx.next();
                continue
              }
              let zx = gx.pos - xx;
              if (xx < 0 || zx < Ux || gx.start < Fx) break;
              let sx = gx.id >= fx ? 4 : 0,
                ax = gx.start;
              for (gx.next(); gx.pos > zx;) {
                if (gx.size < 0) {
                  if (-3 != gx.size && -4 != gx.size) break xx;
                  sx += 4
                } else gx.id >= fx && (sx += 4);
                gx.next()
              }
              Px = ax, Zx += xx, bx += sx
            }
            return (px < 0 || Zx == xx) && (kx.size = Zx, kx.start = Px, kx.skip = bx), kx.size > 4 ? kx : void 0
          }

          function hx(xx, px, gx) {
            let {
              id: Zx,
              start: Px,
              end: Ux,
              size: bx
            } = zx;
            if (zx.next(), bx >= 0 && Zx < fx) {
              let Fx = gx;
              if (bx > 4) {
                let Zx = zx.pos - (bx - 4);
                for (; zx.pos > Zx;) gx = hx(xx, px, gx)
              }
              px[--gx] = Fx, px[--gx] = Ux - xx, px[--gx] = Px - xx, px[--gx] = Zx
            } else - 3 == bx ? sx = Zx : -4 == bx && (ax = Zx);
            return gx
          }
          let nx = [],
            ox = [];
          for (; zx.pos > 0;) wx(xx.start || 0, xx.bufferStart || 0, nx, ox, -1, 0);
          let Lx = null !== (px = xx.length) && void 0 !== px ? px : nx.length ? ox[0] + nx[0].length : 0;
          return new Nx(kx[xx.topID], nx.reverse(), ox.reverse(), Lx)
        }(xx)
      }
    }
    Nx.empty = new Nx(zx.none, [], [], 0);
    class lx {
      constructor(xx, px) {
        this.buffer = xx, this.index = px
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
        return new lx(this.buffer, this.index)
      }
    }
    class Ix {
      constructor(xx, px, gx) {
        this.buffer = xx, this.length = px, this.set = gx
      }
      get type() {
        return zx.none
      }
      toString() {
        let xx = [];
        for (let px = 0; px < this.buffer.length;) xx.push(this.childString(px)), px = this.buffer[px + 3];
        return xx.join(",")
      }
      childString(xx) {
        let px = this.buffer[xx],
          gx = this.buffer[xx + 3],
          Zx = this.set.types[px],
          Px = Zx.name;
        if (/\W/.test(Px) && !Zx.isError && (Px = JSON.stringify(Px)), gx == (xx += 4)) return Px;
        let Ux = [];
        for (; xx < gx;) Ux.push(this.childString(xx)), xx = this.buffer[xx + 3];
        return Px + "(" + Ux.join(",") + ")"
      }
      findChild(xx, px, gx, Zx, Px) {
        let {
          buffer: Ux
        } = this, bx = -1;
        for (let Fx = xx; Fx != px && !(cx(Px, Zx, Ux[Fx + 1], Ux[Fx + 2]) && (bx = Fx, gx > 0)); Fx = Ux[Fx + 3]);
        return bx
      }
      slice(xx, px, gx) {
        let Zx = this.buffer,
          Px = new Uint16Array(px - xx),
          Ux = 0;
        for (let bx = xx, Fx = 0; bx < px;) {
          Px[Fx++] = Zx[bx++], Px[Fx++] = Zx[bx++] - gx;
          let px = Px[Fx++] = Zx[bx++] - gx;
          Px[Fx++] = Zx[bx++] - xx, Ux = Math.max(Ux, px)
        }
        return new Ix(Px, Ux, this.set)
      }
    }

    function cx(xx, px, gx, Zx) {
      switch (xx) {
        case -2:
          return gx < px;
        case -1:
          return Zx >= px && gx < px;
        case 0:
          return gx < px && Zx > px;
        case 1:
          return gx <= px && Zx > px;
        case 2:
          return Zx > px;
        case 4:
          return !0
      }
    }

    function vx(xx, px, gx, Zx) {
      for (var Px; xx.from == xx.to || (gx < 1 ? xx.from >= px : xx.from > px) || (gx > -1 ? xx.to <= px : xx.to < px);) {
        let px = !Zx && xx instanceof Yx && xx.index < 0 ? null : xx.parent;
        if (!px) return xx;
        xx = px
      }
      let Ux = Zx ? 0 : wx.IgnoreOverlays;
      if (Zx)
        for (let bx = xx, Fx = bx.parent; Fx; bx = Fx, Fx = bx.parent) bx instanceof Yx && bx.index < 0 && (null === (Px = Fx.enter(px, gx, Ux)) || void 0 === Px ? void 0 : Px.from) != bx.from && (xx = Fx);
      for (;;) {
        let Zx = xx.enter(px, gx, Ux);
        if (!Zx) return xx;
        xx = Zx
      }
    }
    class dx {
      cursor() {
        return new Cx(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)
      }
      getChild(xx) {
        let px = qx(this, xx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null);
        return px.length ? px[0] : null
      }
      getChildren(xx) {
        return qx(this, xx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
      }
      resolve(xx) {
        return vx(this, xx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !1)
      }
      resolveInner(xx) {
        return vx(this, xx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !0)
      }
      matchContext(xx) {
        return hx(this.parent, xx)
      }
      enterUnfinishedNodesBefore(xx) {
        let px = this.childBefore(xx),
          gx = this;
        for (; px;) {
          let xx = px.lastChild;
          if (!xx || xx.to != px.to) break;
          xx.type.isError && xx.from == xx.to ? (gx = px, px = xx.prevSibling) : px = xx
        }
        return gx
      }
      get node() {
        return this
      }
      get next() {
        return this.parent
      }
    }
    class Yx extends dx {
      constructor(xx, px, gx, Zx) {
        super(), this._tree = xx, this.from = px, this.index = gx, this._parent = Zx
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
      nextChild(xx, px, gx, Zx) {
        let Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        for (let Ux = this;;) {
          for (let {
              children: bx,
              positions: fx
            } = Ux._tree, zx = px > 0 ? bx.length : -1; xx != zx; xx += px) {
            let zx, kx = bx[xx],
              sx = fx[xx] + Ux.from;
            if (Px & wx.EnterBracketed && kx instanceof Nx && (zx = Fx.get(kx)) && !zx.overlay && zx.bracketed && gx >= sx && gx <= sx + kx.length || cx(Zx, gx, sx, sx + kx.length))
              if (kx instanceof Ix) {
                if (Px & wx.ExcludeBuffers) continue;
                let bx = kx.findChild(0, kx.buffer.length, px, gx - sx, Zx);
                if (bx > -1) return new ox(new nx(Ux, kx, xx, sx), null, bx)
              } else if (Px & wx.IncludeAnonymous || !kx.type.isAnonymous || Hx(kx)) {
              let bx;
              if (!(Px & wx.IgnoreMounts) && (bx = Fx.get(kx)) && !bx.overlay) return new Yx(bx.tree, sx, xx, Ux);
              let fx = new Yx(kx, sx, xx, Ux);
              return Px & wx.IncludeAnonymous || !fx.type.isAnonymous ? fx : fx.nextChild(px < 0 ? kx.children.length - 1 : 0, px, gx, Zx, Px)
            }
          }
          if (Px & wx.IncludeAnonymous || !Ux.type.isAnonymous) return null;
          if (xx = Ux.index >= 0 ? Ux.index + px : px < 0 ? -1 : Ux._parent._tree.children.length, Ux = Ux._parent, !Ux) return null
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
      enter(xx, px) {
        let gx, Zx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (!(Zx & wx.IgnoreOverlays) && (gx = Fx.get(this._tree)) && gx.overlay) {
          let Px = xx - this.from,
            Ux = Zx & wx.EnterBracketed && gx.bracketed;
          for (let {
              from: xx,
              to: Zx
            }
            of gx.overlay)
            if ((px > 0 || Ux ? xx <= Px : xx < Px) && (px < 0 || Ux ? Zx >= Px : Zx > Px)) return new Yx(gx.tree, gx.overlay[0].from + this.from, -1, this)
        }
        return this.nextChild(0, 1, xx, px, Zx)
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

    function qx(xx, px, gx, Zx) {
      let Px = xx.cursor(),
        Ux = [];
      if (!Px.firstChild()) return Ux;
      if (null != gx)
        for (let bx = !1; !bx;)
          if (bx = Px.type.is(gx), !Px.nextSibling()) return Ux;
      for (;;) {
        if (null != Zx && Px.type.is(Zx)) return Ux;
        if (Px.type.is(px) && Ux.push(Px.node), !Px.nextSibling()) return null == Zx ? Ux : []
      }
    }

    function hx(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : px.length - 1;
      for (let Zx = xx; gx >= 0; Zx = Zx.parent) {
        if (!Zx) return !1;
        if (!Zx.type.isAnonymous) {
          if (px[gx] && px[gx] != Zx.name) return !1;
          gx--
        }
      }
      return !0
    }
    class nx {
      constructor(xx, px, gx, Zx) {
        this.parent = xx, this.buffer = px, this.index = gx, this.start = Zx
      }
    }
    class ox extends dx {
      get name() {
        return this.type.name
      }
      get from() {
        return this.context.start + this.context.buffer.buffer[this.index + 1]
      }
      get to() {
        return this.context.start + this.context.buffer.buffer[this.index + 2]
      }
      constructor(xx, px, gx) {
        super(), this.context = xx, this._parent = px, this.index = gx, this.type = xx.buffer.set.types[xx.buffer.buffer[gx]]
      }
      child(xx, px, gx) {
        let {
          buffer: Zx
        } = this.context, Px = Zx.findChild(this.index + 4, Zx.buffer[this.index + 3], xx, px - this.context.start, gx);
        return Px < 0 ? null : new ox(this.context, this, Px)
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
      enter(xx, px) {
        if ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0) & wx.ExcludeBuffers) return null;
        let {
          buffer: gx
        } = this.context, Zx = gx.findChild(this.index + 4, gx.buffer[this.index + 3], px > 0 ? 1 : -1, xx - this.context.start, px);
        return Zx < 0 ? null : new ox(this.context, this, Zx)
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
        } = this.context, px = xx.buffer[this.index + 3];
        return px < (this._parent ? xx.buffer[this._parent.index + 3] : xx.buffer.length) ? new ox(this.context, this._parent, px) : this.externalSibling(1)
      }
      get prevSibling() {
        let {
          buffer: xx
        } = this.context, px = this._parent ? this._parent.index + 4 : 0;
        return this.index == px ? this.externalSibling(-1) : new ox(this.context, this._parent, xx.findChild(px, this.index, -1, 0, 4))
      }
      get tree() {
        return null
      }
      toTree() {
        let xx = [],
          px = [],
          {
            buffer: gx
          } = this.context,
          Zx = this.index + 4,
          Px = gx.buffer[this.index + 3];
        if (Px > Zx) {
          let Ux = gx.buffer[this.index + 1];
          xx.push(gx.slice(Zx, Px, Ux)), px.push(0)
        }
        return new Nx(this.type, xx, px, this.to - this.from)
      }
      toString() {
        return this.context.buffer.childString(this.index)
      }
    }

    function Lx(xx) {
      if (!xx.length) return null;
      let px = 0,
        gx = xx[0];
      for (let Ux = 1; Ux < xx.length; Ux++) {
        let Zx = xx[Ux];
        (Zx.from > gx.from || Zx.to < gx.to) && (gx = Zx, px = Ux)
      }
      let Zx = gx instanceof Yx && gx.index < 0 ? null : gx.parent,
        Px = xx.slice();
      return Zx ? Px[px] = Zx : Px.splice(px, 1), new Tx(Px, gx)
    }
    class Tx {
      constructor(xx, px) {
        this.heads = xx, this.node = px
      }
      get next() {
        return Lx(this.heads)
      }
    }
    class Cx {
      get name() {
        return this.type.name
      }
      constructor(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = px & ~wx.EnterBracketed, xx instanceof Yx) this.yieldNode(xx);
        else {
          this._tree = xx.context.parent, this.buffer = xx.context;
          for (let px = xx._parent; px; px = px._parent) this.stack.unshift(px.index);
          this.bufferNode = xx, this.yieldBuf(xx.index)
        }
      }
      yieldNode(xx) {
        return !!xx && (this._tree = xx, this.type = xx.type, this.from = xx.from, this.to = xx.to, !0)
      }
      yieldBuf(xx, px) {
        this.index = xx;
        let {
          start: gx,
          buffer: Zx
        } = this.buffer;
        return this.type = px || Zx.set.types[Zx.buffer[xx]], this.from = gx + Zx.buffer[xx + 1], this.to = gx + Zx.buffer[xx + 2], !0
      }
      yield(xx) {
        return !!xx && (xx instanceof Yx ? (this.buffer = null, this.yieldNode(xx)) : (this.buffer = xx.context, this.yieldBuf(xx.index, xx.type)))
      }
      toString() {
        return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString()
      }
      enterChild(xx, px, gx) {
        if (!this.buffer) return this.yield(this._tree.nextChild(xx < 0 ? this._tree._tree.children.length - 1 : 0, xx, px, gx, this.mode));
        let {
          buffer: Zx
        } = this.buffer, Px = Zx.findChild(this.index + 4, Zx.buffer[this.index + 3], xx, px - this.buffer.start, gx);
        return !(Px < 0) && (this.stack.push(this.index), this.yieldBuf(Px))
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
      enter(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.mode;
        return this.buffer ? !(gx & wx.ExcludeBuffers) && this.enterChild(1, xx, px) : this.yield(this._tree.enter(xx, px, gx))
      }
      parent() {
        if (!this.buffer) return this.yieldNode(this.mode & wx.IncludeAnonymous ? this._tree._parent : this._tree.parent);
        if (this.stack.length) return this.yieldBuf(this.stack.pop());
        let xx = this.mode & wx.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
        return this.buffer = null, this.yieldNode(xx)
      }
      sibling(xx) {
        if (!this.buffer) return !!this._tree._parent && this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + xx, xx, 0, 4, this.mode));
        let {
          buffer: px
        } = this.buffer, gx = this.stack.length - 1;
        if (xx < 0) {
          let xx = gx < 0 ? 0 : this.stack[gx] + 4;
          if (this.index != xx) return this.yieldBuf(px.findChild(xx, this.index, -1, 0, 4))
        } else {
          let xx = px.buffer[this.index + 3];
          if (xx < (gx < 0 ? px.buffer.length : px.buffer[this.stack[gx] + 3])) return this.yieldBuf(xx)
        }
        return gx < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + xx, xx, 0, 4, this.mode))
      }
      nextSibling() {
        return this.sibling(1)
      }
      prevSibling() {
        return this.sibling(-1)
      }
      atLastNode(xx) {
        let px, gx, {
          buffer: Zx
        } = this;
        if (Zx) {
          if (xx > 0) {
            if (this.index < Zx.buffer.buffer.length) return !1
          } else
            for (let xx = 0; xx < this.index; xx++)
              if (Zx.buffer.buffer[xx + 3] < this.index) return !1;
          ({
            index: px,
            parent: gx
          } = Zx)
        } else({
          index: px,
          _parent: gx
        } = this._tree);
        for (; gx;
          ({
            index: px,
            _parent: gx
          } = gx))
          if (px > -1)
            for (let Zx = px + xx, Px = xx < 0 ? -1 : gx._tree.children.length; Zx != Px; Zx += xx) {
              let xx = gx._tree.children[Zx];
              if (this.mode & wx.IncludeAnonymous || xx instanceof Ix || !xx.type.isAnonymous || Hx(xx)) return !1
            }
        return !0
      }
      move(xx, px) {
        if (px && this.enterChild(xx, 0, 4)) return !0;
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
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        for (;
          (this.from == this.to || (px < 1 ? this.from >= xx : this.from > xx) || (px > -1 ? this.to <= xx : this.to < xx)) && this.parent(););
        for (; this.enterChild(1, xx, px););
        return this
      }
      get node() {
        if (!this.buffer) return this._tree;
        let xx = this.bufferNode,
          px = null,
          gx = 0;
        if (xx && xx.context == this.buffer) xx: for (let Zx = this.index, Px = this.stack.length; Px >= 0;) {
          for (let Ux = xx; Ux; Ux = Ux._parent)
            if (Ux.index == Zx) {
              if (Zx == this.index) return Ux;
              px = Ux, gx = Px + 1;
              break xx
            } Zx = this.stack[--Px]
        }
        for (let Zx = gx; Zx < this.stack.length; Zx++) px = new ox(this.buffer, px, this.stack[Zx]);
        return this.bufferNode = new ox(this.buffer, px, this.index)
      }
      get tree() {
        return this.buffer ? null : this._tree._tree
      }
      iterate(xx, px) {
        for (let gx = 0;;) {
          let Zx = !1;
          if (this.type.isAnonymous || !1 !== xx(this)) {
            if (this.firstChild()) {
              gx++;
              continue
            }
            this.type.isAnonymous || (Zx = !0)
          }
          for (;;) {
            if (Zx && px && px(this), Zx = this.type.isAnonymous, !gx) return;
            if (this.nextSibling()) break;
            this.parent(), gx--, Zx = !0
          }
        }
      }
      matchContext(xx) {
        if (!this.buffer) return hx(this.node.parent, xx);
        let {
          buffer: px
        } = this.buffer, {
          types: gx
        } = px.set;
        for (let Zx = xx.length - 1, Px = this.stack.length - 1; Zx >= 0; Px--) {
          if (Px < 0) return hx(this._tree, xx, Zx);
          let Ux = gx[px.buffer[this.stack[Px]]];
          if (!Ux.isAnonymous) {
            if (xx[Zx] && xx[Zx] != Ux.name) return !1;
            Zx--
          }
        }
        return !0
      }
    }

    function Hx(xx) {
      return xx.children.some((xx => xx instanceof Ix || !xx.type.isAnonymous || Hx(xx)))
    }
    const Bx = new WeakMap;

    function ex(xx, px) {
      if (!xx.isAnonymous || px instanceof Ix || px.type != xx) return 1;
      let gx = Bx.get(px);
      if (null == gx) {
        gx = 1;
        for (let Zx of px.children) {
          if (Zx.type != xx || !(Zx instanceof Nx)) {
            gx = 1;
            break
          }
          gx += ex(xx, Zx)
        }
        Bx.set(px, gx)
      }
      return gx
    }

    function Xx(xx, px, gx, Zx, Px, Ux, bx, Fx, fx) {
      let zx = 0;
      for (let wx = Zx; wx < Px; wx++) zx += ex(xx, px[wx]);
      let kx = Math.ceil(1.5 * zx / 8),
        sx = [],
        ax = [];
      return function px(gx, Zx, Px, bx, Fx) {
        for (let zx = Px; zx < bx;) {
          let Px = zx,
            wx = Zx[zx],
            Nx = ex(xx, gx[zx]);
          for (zx++; zx < bx; zx++) {
            let px = ex(xx, gx[zx]);
            if (Nx + px >= kx) break;
            Nx += px
          }
          if (zx == Px + 1) {
            if (Nx > kx) {
              let xx = gx[Px];
              px(xx.children, xx.positions, 0, xx.children.length, Zx[Px] + Fx);
              continue
            }
            sx.push(gx[Px])
          } else {
            let px = Zx[zx - 1] + gx[zx - 1].length - wx;
            sx.push(Xx(xx, gx, Zx, Px, zx, wx, px, null, fx))
          }
          ax.push(wx + Fx - Ux)
        }
      }(px, gx, Zx, Px, 0), (Fx || fx)(sx, ax, bx)
    }
    class yx {
      constructor() {
        this.map = new WeakMap
      }
      setBuffer(xx, px, gx) {
        let Zx = this.map.get(xx);
        Zx || this.map.set(xx, Zx = new Map), Zx.set(px, gx)
      }
      getBuffer(xx, px) {
        let gx = this.map.get(xx);
        return gx && gx.get(px)
      }
      set(xx, px) {
        xx instanceof ox ? this.setBuffer(xx.context.buffer, xx.index, px) : xx instanceof Yx && this.map.set(xx.tree, px)
      }
      get(xx) {
        return xx instanceof ox ? this.getBuffer(xx.context.buffer, xx.index) : xx instanceof Yx ? this.map.get(xx.tree) : void 0
      }
      cursorSet(xx, px) {
        xx.buffer ? this.setBuffer(xx.buffer.buffer, xx.index, px) : this.map.set(xx.tree, px)
      }
      cursorGet(xx) {
        return xx.buffer ? this.getBuffer(xx.buffer.buffer, xx.index) : this.map.get(xx.tree)
      }
    }
    class Dx {
      constructor(xx, px, gx, Zx) {
        let Px = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Ux = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.from = xx, this.to = px, this.tree = gx, this.offset = Zx, this.open = (Px ? 1 : 0) | (Ux ? 2 : 0)
      }
      get openStart() {
        return (1 & this.open) > 0
      }
      get openEnd() {
        return (2 & this.open) > 0
      }
      static addTree(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Zx = [new Dx(0, xx.length, xx, 0, !1, gx)];
        for (let Px of px) Px.to > xx.length && Zx.push(Px);
        return Zx
      }
      static applyChanges(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
        if (!px.length) return xx;
        let Zx = [],
          Px = 1,
          Ux = xx.length ? xx[0] : null;
        for (let bx = 0, Fx = 0, fx = 0;; bx++) {
          let zx = bx < px.length ? px[bx] : null,
            kx = zx ? zx.fromA : 1e9;
          if (kx - Fx >= gx)
            for (; Ux && Ux.from < kx;) {
              let px = Ux;
              if (Fx >= px.from || kx <= px.to || fx) {
                let xx = Math.max(px.from, Fx) - fx,
                  gx = Math.min(px.to, kx) - fx;
                px = xx >= gx ? null : new Dx(xx, gx, px.tree, px.offset + fx, bx > 0, !!zx)
              }
              if (px && Zx.push(px), Ux.to > kx) break;
              Ux = Px < xx.length ? xx[Px++] : null
            }
          if (!zx) break;
          Fx = zx.toA, fx = zx.toA - zx.toB
        }
        return Zx
      }
    }
    class Jx {
      startParse(xx, px, gx) {
        return "string" == typeof xx && (xx = new Qx(xx)), gx = gx ? gx.length ? gx.map((xx => new Ux(xx.from, xx.to))) : [new Ux(0, 0)] : [new Ux(0, xx.length)], this.createParse(xx, px || [], gx)
      }
      parse(xx, px, gx) {
        let Zx = this.startParse(xx, px, gx);
        for (;;) {
          let xx = Zx.advance();
          if (xx) return xx
        }
      }
    }
    class Qx {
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
      read(xx, px) {
        return this.string.slice(xx, px)
      }
    }
    new bx({
      perNode: !0
    })
  },
  56620: (xx, px, gx) => {
    gx.d(px, {
      c: () => ax,
      e: () => fx,
      h: () => sx,
      j: () => Bx
    });
    var Zx = gx(56617);
    let Px = 0;
    class Ux {
      constructor(xx, px, gx, Zx) {
        this.name = xx, this.set = px, this.base = gx, this.modified = Zx, this.id = Px++
      }
      toString() {
        let {
          name: xx
        } = this;
        for (let px of this.modified) px.name && (xx = `${px.name}(${xx})`);
        return xx
      }
      static define(xx, px) {
        let gx = "string" == typeof xx ? xx : "?";
        if (xx instanceof Ux && (px = xx), null === px || void 0 === px ? void 0 : px.base) throw new Error("Can not derive from a modified tag");
        let Zx = new Ux(gx, [], null, []);
        if (Zx.set.push(Zx), px)
          for (let Px of px.set) Zx.set.push(Px);
        return Zx
      }
      static defineModifier(xx) {
        let px = new Fx(xx);
        return xx => xx.modified.indexOf(px) > -1 ? xx : Fx.get(xx.base || xx, xx.modified.concat(px).sort(((xx, px) => xx.id - px.id)))
      }
    }
    let bx = 0;
    class Fx {
      constructor(xx) {
        this.name = xx, this.instances = [], this.id = bx++
      }
      static get(xx, px) {
        if (!px.length) return xx;
        let gx = px[0].instances.find((gx => {
          return gx.base == xx && (Zx = px, Px = gx.modified, Zx.length == Px.length && Zx.every(((xx, px) => xx == Px[px])));
          var Zx, Px
        }));
        if (gx) return gx;
        let Zx = [],
          Px = new Ux(xx.name, Zx, xx, px);
        for (let Ux of px) Ux.instances.push(Px);
        let bx = function(xx) {
          let px = [
            []
          ];
          for (let gx = 0; gx < xx.length; gx++)
            for (let Zx = 0, Px = px.length; Zx < Px; Zx++) px.push(px[Zx].concat(xx[gx]));
          return px.sort(((xx, px) => px.length - xx.length))
        }(px);
        for (let Ux of xx.set)
          if (!Ux.modified.length)
            for (let xx of bx) Zx.push(Fx.get(Ux, xx));
        return Px
      }
    }

    function fx(xx) {
      let px = Object.create(null);
      for (let gx in xx) {
        let Zx = xx[gx];
        Array.isArray(Zx) || (Zx = [Zx]);
        for (let xx of gx.split(" "))
          if (xx) {
            let gx = [],
              Px = 2,
              Ux = xx;
            for (let px = 0;;) {
              if ("..." == Ux && px > 0 && px + 3 == xx.length) {
                Px = 1;
                break
              }
              let Zx = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(Ux);
              if (!Zx) throw new RangeError("Invalid path: " + xx);
              if (gx.push("*" == Zx[0] ? "" : '"' == Zx[0][0] ? JSON.parse(Zx[0]) : Zx[0]), px += Zx[0].length, px == xx.length) break;
              let bx = xx[px++];
              if (px == xx.length && "!" == bx) {
                Px = 0;
                break
              }
              if ("/" != bx) throw new RangeError("Invalid path: " + xx);
              Ux = xx.slice(px)
            }
            let bx = gx.length - 1,
              Fx = gx[bx];
            if (!Fx) throw new RangeError("Invalid path: " + xx);
            let fx = new kx(Zx, Px, bx > 0 ? gx.slice(0, bx) : null);
            px[Fx] = fx.sort(px[Fx])
          }
      }
      return zx.add(px)
    }
    const zx = new Zx.k({
      combine(xx, px) {
        let gx, Zx, Px;
        for (; xx || px;) {
          if (!xx || px && xx.depth >= px.depth ? (Px = px, px = px.next) : (Px = xx, xx = xx.next), gx && gx.mode == Px.mode && !Px.context && !gx.context) continue;
          let Ux = new kx(Px.tags, Px.mode, Px.context);
          gx ? gx.next = Ux : Zx = Ux, gx = Ux
        }
        return Zx
      }
    });
    class kx {
      constructor(xx, px, gx, Zx) {
        this.tags = xx, this.mode = px, this.context = gx, this.next = Zx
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

    function sx(xx, px) {
      let gx = Object.create(null);
      for (let Ux of xx)
        if (Array.isArray(Ux.tag))
          for (let xx of Ux.tag) gx[xx.id] = Ux.class;
        else gx[Ux.tag.id] = Ux.class;
      let {
        scope: Zx,
        all: Px = null
      } = px || {};
      return {
        style: xx => {
          let px = Px;
          for (let Zx of xx)
            for (let xx of Zx.set) {
              let Zx = gx[xx.id];
              if (Zx) {
                px = px ? px + " " + Zx : Zx;
                break
              }
            }
          return px
        },
        scope: Zx
      }
    }

    function ax(xx, px, gx) {
      let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : xx.length,
        Ux = new wx(Zx, Array.isArray(px) ? px : [px], gx);
      Ux.highlightRange(xx.cursor(), Zx, Px, "", Ux.highlighters), Ux.flush(Px)
    }
    kx.empty = new kx([], 2, null);
    class wx {
      constructor(xx, px, gx) {
        this.at = xx, this.highlighters = px, this.span = gx, this.class = ""
      }
      startSpan(xx, px) {
        px != this.class && (this.flush(xx), xx > this.at && (this.at = xx), this.class = px)
      }
      flush(xx) {
        xx > this.at && this.class && this.span(this.at, xx, this.class)
      }
      highlightRange(xx, px, gx, Px, Ux) {
        let {
          type: bx,
          from: Fx,
          to: fx
        } = xx;
        if (Fx >= gx || fx <= px) return;
        bx.isTop && (Ux = this.highlighters.filter((xx => !xx.scope || xx.scope(bx))));
        let sx = Px,
          ax = function(xx) {
            let px = xx.type.prop(zx);
            for (; px && px.context && !xx.matchContext(px.context);) px = px.next;
            return px || null
          }(xx) || kx.empty,
          wx = function(xx, px) {
            let gx = null;
            for (let Zx of xx) {
              let xx = Zx.style(px);
              xx && (gx = gx ? gx + " " + xx : xx)
            }
            return gx
          }(Ux, ax.tags);
        if (wx && (sx && (sx += " "), sx += wx, 1 == ax.mode && (Px += (Px ? " " : "") + wx)), this.startSpan(Math.max(px, Fx), sx), ax.opaque) return;
        let Nx = xx.tree && xx.tree.prop(Zx.k.mounted);
        if (Nx && Nx.overlay) {
          let Zx = xx.node.enter(Nx.overlay[0].from + Fx, 1),
            bx = this.highlighters.filter((xx => !xx.scope || xx.scope(Nx.tree.type))),
            zx = xx.firstChild();
          for (let kx = 0, ax = Fx;; kx++) {
            let wx = kx < Nx.overlay.length ? Nx.overlay[kx] : null,
              lx = wx ? wx.from + Fx : fx,
              Ix = Math.max(px, ax),
              cx = Math.min(gx, lx);
            if (Ix < cx && zx)
              for (; xx.from < cx && (this.highlightRange(xx, Ix, cx, Px, Ux), this.startSpan(Math.min(cx, xx.to), sx), !(xx.to >= lx) && xx.nextSibling()););
            if (!wx || lx > gx) break;
            ax = wx.to + Fx, ax > px && (this.highlightRange(Zx.cursor(), Math.max(px, wx.from + Fx), Math.min(gx, ax), "", bx), this.startSpan(Math.min(gx, ax), sx))
          }
          zx && xx.parent()
        } else if (xx.firstChild()) {
          Nx && (Px = "");
          do {
            if (!(xx.to <= px)) {
              if (xx.from >= gx) break;
              this.highlightRange(xx, px, gx, Px, Ux), this.startSpan(Math.min(gx, xx.to), sx)
            }
          } while (xx.nextSibling());
          xx.parent()
        }
      }
    }
    const Nx = Ux.define,
      lx = Nx(),
      Ix = Nx(),
      cx = Nx(Ix),
      vx = Nx(Ix),
      dx = Nx(),
      Yx = Nx(dx),
      qx = Nx(dx),
      hx = Nx(),
      nx = Nx(hx),
      ox = Nx(),
      Lx = Nx(),
      Tx = Nx(),
      Cx = Nx(Tx),
      Hx = Nx(),
      Bx = {
        comment: lx,
        lineComment: Nx(lx),
        blockComment: Nx(lx),
        docComment: Nx(lx),
        name: Ix,
        variableName: Nx(Ix),
        typeName: cx,
        tagName: Nx(cx),
        propertyName: vx,
        attributeName: Nx(vx),
        className: Nx(Ix),
        labelName: Nx(Ix),
        namespace: Nx(Ix),
        macroName: Nx(Ix),
        literal: dx,
        string: Yx,
        docString: Nx(Yx),
        character: Nx(Yx),
        attributeValue: Nx(Yx),
        number: qx,
        integer: Nx(qx),
        float: Nx(qx),
        bool: Nx(dx),
        regexp: Nx(dx),
        escape: Nx(dx),
        color: Nx(dx),
        url: Nx(dx),
        keyword: ox,
        self: Nx(ox),
        null: Nx(ox),
        atom: Nx(ox),
        unit: Nx(ox),
        modifier: Nx(ox),
        operatorKeyword: Nx(ox),
        controlKeyword: Nx(ox),
        definitionKeyword: Nx(ox),
        moduleKeyword: Nx(ox),
        operator: Lx,
        derefOperator: Nx(Lx),
        arithmeticOperator: Nx(Lx),
        logicOperator: Nx(Lx),
        bitwiseOperator: Nx(Lx),
        compareOperator: Nx(Lx),
        updateOperator: Nx(Lx),
        definitionOperator: Nx(Lx),
        typeOperator: Nx(Lx),
        controlOperator: Nx(Lx),
        punctuation: Tx,
        separator: Nx(Tx),
        bracket: Cx,
        angleBracket: Nx(Cx),
        squareBracket: Nx(Cx),
        paren: Nx(Cx),
        brace: Nx(Cx),
        content: hx,
        heading: nx,
        heading1: Nx(nx),
        heading2: Nx(nx),
        heading3: Nx(nx),
        heading4: Nx(nx),
        heading5: Nx(nx),
        heading6: Nx(nx),
        contentSeparator: Nx(hx),
        list: Nx(hx),
        quote: Nx(hx),
        emphasis: Nx(hx),
        strong: Nx(hx),
        link: Nx(hx),
        monospace: Nx(hx),
        strikethrough: Nx(hx),
        inserted: Nx(),
        deleted: Nx(),
        changed: Nx(),
        invalid: Nx(),
        meta: Hx,
        documentMeta: Nx(Hx),
        annotation: Nx(Hx),
        processingInstruction: Nx(Hx),
        definition: Ux.defineModifier("definition"),
        constant: Ux.defineModifier("constant"),
        function: Ux.defineModifier("function"),
        standard: Ux.defineModifier("standard"),
        local: Ux.defineModifier("local"),
        special: Ux.defineModifier("special")
      };
    for (let ex in Bx) {
      let xx = Bx[ex];
      xx instanceof Ux && (xx.name = ex)
    }
    sx([{
      tag: Bx.link,
      class: "tok-link"
    }, {
      tag: Bx.heading,
      class: "tok-heading"
    }, {
      tag: Bx.emphasis,
      class: "tok-emphasis"
    }, {
      tag: Bx.strong,
      class: "tok-strong"
    }, {
      tag: Bx.keyword,
      class: "tok-keyword"
    }, {
      tag: Bx.atom,
      class: "tok-atom"
    }, {
      tag: Bx.bool,
      class: "tok-bool"
    }, {
      tag: Bx.url,
      class: "tok-url"
    }, {
      tag: Bx.labelName,
      class: "tok-labelName"
    }, {
      tag: Bx.inserted,
      class: "tok-inserted"
    }, {
      tag: Bx.deleted,
      class: "tok-deleted"
    }, {
      tag: Bx.literal,
      class: "tok-literal"
    }, {
      tag: Bx.string,
      class: "tok-string"
    }, {
      tag: Bx.number,
      class: "tok-number"
    }, {
      tag: [Bx.regexp, Bx.escape, Bx.special(Bx.string)],
      class: "tok-string2"
    }, {
      tag: Bx.variableName,
      class: "tok-variableName"
    }, {
      tag: Bx.local(Bx.variableName),
      class: "tok-variableName tok-local"
    }, {
      tag: Bx.definition(Bx.variableName),
      class: "tok-variableName tok-definition"
    }, {
      tag: Bx.special(Bx.variableName),
      class: "tok-variableName2"
    }, {
      tag: Bx.definition(Bx.propertyName),
      class: "tok-propertyName tok-definition"
    }, {
      tag: Bx.typeName,
      class: "tok-typeName"
    }, {
      tag: Bx.namespace,
      class: "tok-namespace"
    }, {
      tag: Bx.className,
      class: "tok-className"
    }, {
      tag: Bx.macroName,
      class: "tok-macroName"
    }, {
      tag: Bx.propertyName,
      class: "tok-propertyName"
    }, {
      tag: Bx.operator,
      class: "tok-operator"
    }, {
      tag: Bx.comment,
      class: "tok-comment"
    }, {
      tag: Bx.meta,
      class: "tok-meta"
    }, {
      tag: Bx.invalid,
      class: "tok-invalid"
    }, {
      tag: Bx.punctuation,
      class: "tok-punctuation"
    }])
  },
  56633: (xx, px, gx) => {
    gx.d(px, {
      b: () => Fx.j,
      e: () => bx.v,
      h: () => bx.D,
      i: () => bx.F,
      j: () => Fx.n,
      m: () => og,
      o: () => Fx.N,
      p: () => Fx.gb
    });
    var Zx = gx(1677),
      Px = gx(1675),
      Ux = gx(74),
      bx = gx(56585),
      Fx = gx(56594),
      fx = gx(56608),
      zx = gx(56617);

    function kx(xx, px) {
      return gx => {
        let {
          state: Zx,
          dispatch: Px
        } = gx;
        if (Zx.readOnly) return !1;
        let Ux = xx(px, Zx);
        return !!Ux && (Px(Zx.update(Ux)), !0)
      }
    }
    const sx = kx(cx, 0),
      ax = kx(Ix, 0),
      wx = kx(((xx, px) => Ix(xx, px, function(xx) {
        let px = [];
        for (let gx of xx.selection.hI) {
          let Zx = xx.doc.lineAt(gx.from),
            Px = gx.to <= Zx.to ? Zx : xx.doc.lineAt(gx.to);
          Px.from > Zx.from && Px.from == gx.to && (Px = gx.to == Zx.to + 1 ? Zx : xx.doc.lineAt(gx.to - 1));
          let Ux = px.length - 1;
          Ux >= 0 && px[Ux].to > Zx.from ? px[Ux].to = Px.to : px.push({
            from: Zx.from + /^\s*/.exec(Zx.text)[0].length,
            to: Px.to
          })
        }
        return px
      }(px))), 0);

    function Nx(xx, px) {
      let gx = xx.languageDataAt("commentTokens", px, 1);
      return gx.length ? gx[0] : {}
    }
    const lx = 50;

    function Ix(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : px.selection.hI,
        Zx = gx.map((xx => Nx(px, xx.from).block));
      if (!Zx.every((xx => xx))) return null;
      let Px = gx.map(((xx, gx) => function(xx, px, gx, Zx) {
        let Px, Ux, {
            open: bx,
            close: Fx
          } = px,
          fx = xx.sliceDoc(gx - lx, gx),
          zx = xx.sliceDoc(Zx, Zx + lx),
          kx = /\s*$/.exec(fx)[0].length,
          sx = /^\s*/.exec(zx)[0].length,
          ax = fx.length - kx;
        if (fx.slice(ax - bx.length, ax) == bx && zx.slice(sx, sx + Fx.length) == Fx) return {
          open: {
            pos: gx - kx,
            margin: kx && 1
          },
          close: {
            pos: Zx + sx,
            margin: sx && 1
          }
        };
        Zx - gx <= 2 * lx ? Px = Ux = xx.sliceDoc(gx, Zx) : (Px = xx.sliceDoc(gx, gx + lx), Ux = xx.sliceDoc(Zx - lx, Zx));
        let wx = /^\s*/.exec(Px)[0].length,
          Nx = /\s*$/.exec(Ux)[0].length,
          Ix = Ux.length - Nx - Fx.length;
        return Px.slice(wx, wx + bx.length) == bx && Ux.slice(Ix, Ix + Fx.length) == Fx ? {
          open: {
            pos: gx + wx + bx.length,
            margin: /\s/.test(Px.charAt(wx + bx.length)) ? 1 : 0
          },
          close: {
            pos: Zx - Nx - Fx.length,
            margin: /\s/.test(Ux.charAt(Ix - 1)) ? 1 : 0
          }
        } : null
      }(px, Zx[gx], xx.from, xx.to)));
      if (2 != xx && !Px.every((xx => xx))) return {
        changes: px.changes(gx.map(((xx, px) => Px[px] ? [] : [{
          from: xx.from,
          insert: Zx[px].open + " "
        }, {
          from: xx.to,
          insert: " " + Zx[px].close
        }])))
      };
      if (1 != xx && Px.some((xx => xx))) {
        let xx = [];
        for (let px, gx = 0; gx < Px.length; gx++)
          if (px = Px[gx]) {
            let Px = Zx[gx],
              {
                open: Ux,
                close: bx
              } = px;
            xx.push({
              from: Ux.pos - Px.open.length,
              to: Ux.pos + Ux.margin
            }, {
              from: bx.pos - bx.margin,
              to: bx.pos + Px.close.length
            })
          } return {
          changes: xx
        }
      }
      return null
    }

    function cx(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : px.selection.hI,
        Zx = [],
        Px = -1;
      xx: for (let {
          from: Ux,
          to: bx
        }
        of gx) {
        let xx, gx = Zx.length,
          Fx = 1e9;
        for (let fx = Ux; fx <= bx;) {
          let gx = px.doc.lineAt(fx);
          if (void 0 == xx && (xx = Nx(px, gx.from).line, !xx)) continue xx;
          if (gx.from > Px && (Ux == bx || bx > gx.from)) {
            Px = gx.from;
            let px = /^\s*/.exec(gx.text)[0].length,
              Ux = px == gx.length,
              bx = gx.text.slice(px, px + xx.length) == xx ? px : -1;
            px < gx.text.length && px < Fx && (Fx = px), Zx.push({
              line: gx,
              comment: bx,
              token: xx,
              indent: px,
              empty: Ux,
              single: !1
            })
          }
          fx = gx.to + 1
        }
        if (Fx < 1e9)
          for (let px = gx; px < Zx.length; px++) Zx[px].indent < Zx[px].line.text.length && (Zx[px].indent = Fx);
        Zx.length == gx + 1 && (Zx[gx].single = !0)
      }
      if (2 != xx && Zx.some((xx => xx.comment < 0 && (!xx.empty || xx.single)))) {
        let xx = [];
        for (let {
            line: px,
            token: Px,
            indent: Ux,
            empty: bx,
            single: Fx
          }
          of Zx) !Fx && bx || xx.push({
          from: px.from + Ux,
          insert: Px + " "
        });
        let gx = px.changes(xx);
        return {
          changes: gx,
          selection: px.selection.map(gx, 1)
        }
      }
      if (1 != xx && Zx.some((xx => xx.comment >= 0))) {
        let xx = [];
        for (let {
            line: px,
            comment: gx,
            token: Px
          }
          of Zx)
          if (gx >= 0) {
            let Zx = px.from + gx,
              Ux = Zx + Px.length;
            " " == px.text[Ux - px.from] && Ux++, xx.push({
              from: Zx,
              to: Ux
            })
          } return {
          changes: xx
        }
      }
      return null
    }
    const vx = bx.e.define(),
      dx = bx.e.define(),
      Yx = bx.p.define(),
      qx = bx.p.define({
        combine: xx => (0, bx.U)(xx, {
          minDepth: 100,
          newGroupDelay: 500,
          joinToEvent: (xx, px) => px
        }, {
          minDepth: Math.max,
          newGroupDelay: Math.min,
          joinToEvent: (xx, px) => (gx, Zx) => xx(gx, Zx) || px(gx, Zx)
        })
      }),
      hx = bx.F.define({
        create: () => tx.empty,
        update(xx, px) {
          let gx = px.state.facet(qx),
            Zx = px.annotation(vx);
          if (Zx) {
            let Px = Hx.fromTransaction(px, Zx.selection),
              Ux = Zx.side,
              bx = 0 == Ux ? xx.undone : xx.done;
            return bx = Px ? Bx(bx, bx.length, gx.minDepth, Px) : Dx(bx, px.startState.selection), new tx(0 == Ux ? Zx.rest : bx, 0 == Ux ? bx : Zx.rest)
          }
          let Px = px.annotation(dx);
          if ("full" != Px && "before" != Px || (xx = xx.isolate()), !1 === px.annotation(bx.L.addToHistory)) return px.changes.empty ? xx : xx.addMapping(px.changes.desc);
          let Ux = Hx.fromTransaction(px),
            Fx = px.annotation(bx.L.time),
            fx = px.annotation(bx.L.userEvent);
          return Ux ? xx = xx.addChanges(Ux, Fx, fx, gx, px) : px.selection && (xx = xx.addSelection(px.startState.selection, Fx, fx, gx.newGroupDelay)), "full" != Px && "after" != Px || (xx = xx.isolate()), xx
        },
        toJSON: xx => ({
          done: xx.done.map((xx => xx.toJSON())),
          undone: xx.undone.map((xx => xx.toJSON()))
        }),
        fromJSON: xx => new tx(xx.done.map(Hx.fromJSON), xx.undone.map(Hx.fromJSON))
      });

    function nx(xx, px) {
      return function(gx) {
        let {
          state: Zx,
          dispatch: Px
        } = gx;
        if (!px && Zx.readOnly) return !1;
        let Ux = Zx.field(hx, !1);
        if (!Ux) return !1;
        let bx = Ux.pop(xx, Zx, px);
        return !!bx && (Px(bx), !0)
      }
    }
    const ox = nx(0, !1),
      Lx = nx(1, !1),
      Tx = nx(0, !0),
      Cx = nx(1, !0);
    class Hx {
      constructor(xx, px, gx, Zx, Px) {
        this.changes = xx, this.effects = px, this.mapped = gx, this.startSelection = Zx, this.selectionsAfter = Px
      }
      setSelAfter(xx) {
        return new Hx(this.changes, this.effects, this.mapped, this.startSelection, xx)
      }
      toJSON() {
        var xx, px, gx;
        return {
          changes: null === (xx = this.changes) || void 0 === xx ? void 0 : xx.toJSON(),
          mapped: null === (px = this.mapped) || void 0 === px ? void 0 : px.toJSON(),
          startSelection: null === (gx = this.startSelection) || void 0 === gx ? void 0 : gx.toJSON(),
          selectionsAfter: this.selectionsAfter.map((xx => xx.toJSON()))
        }
      }
      static fromJSON(xx) {
        return new Hx(xx.changes && bx.ChangeSet.fromJSON(xx.changes), [], xx.mapped && bx.f.fromJSON(xx.mapped), xx.startSelection && bx.l.fromJSON(xx.startSelection), xx.selectionsAfter.map(bx.l.fromJSON))
      }
      static fromTransaction(xx, px) {
        let gx = Xx;
        for (let Zx of xx.startState.facet(Yx)) {
          let px = Zx(xx);
          px.length && (gx = gx.concat(px))
        }
        return !gx.length && xx.changes.empty ? null : new Hx(xx.changes.invert(xx.startState.doc), gx, void 0, px || xx.startState.selection, Xx)
      }
      static selection(xx) {
        return new Hx(void 0, Xx, void 0, void 0, xx)
      }
    }

    function Bx(xx, px, gx, Zx) {
      let Px = px + 1 > gx + 20 ? px - gx - 1 : 0,
        Ux = xx.slice(Px, px);
      return Ux.push(Zx), Ux
    }

    function ex(xx, px) {
      return xx.length ? px.length ? xx.concat(px) : xx : px
    }
    const Xx = [],
      yx = 200;

    function Dx(xx, px) {
      if (xx.length) {
        let gx = xx[xx.length - 1],
          Zx = gx.selectionsAfter.slice(Math.max(0, gx.selectionsAfter.length - yx));
        return Zx.length && Zx[Zx.length - 1].eq(px) ? xx : (Zx.push(px), Bx(xx, xx.length - 1, 1e9, gx.setSelAfter(Zx)))
      }
      return [Hx.selection([px])]
    }

    function Jx(xx) {
      let px = xx[xx.length - 1],
        gx = xx.slice();
      return gx[xx.length - 1] = px.setSelAfter(px.selectionsAfter.slice(0, px.selectionsAfter.length - 1)), gx
    }

    function Qx(xx, px) {
      if (!xx.length) return xx;
      let gx = xx.length,
        Zx = Xx;
      for (; gx;) {
        let Px = Kx(xx[gx - 1], px, Zx);
        if (Px.changes && !Px.changes.empty || Px.effects.length) {
          let px = xx.slice(0, gx);
          return px[gx - 1] = Px, px
        }
        px = Px.mapped, gx--, Zx = Px.selectionsAfter
      }
      return Zx.length ? [Hx.selection(Zx)] : Xx
    }

    function Kx(xx, px, gx) {
      let Zx = ex(xx.selectionsAfter.length ? xx.selectionsAfter.map((xx => xx.map(px))) : Xx, gx);
      if (!xx.changes) return Hx.selection(Zx);
      let Px = xx.changes.map(px),
        Ux = px.mapDesc(xx.changes, !0),
        Fx = xx.mapped ? xx.mapped.composeDesc(Ux) : Ux;
      return new Hx(Px, bx.D.mapEffects(xx.effects, px), Fx, xx.startSelection.map(Ux), Zx)
    }
    const Wx = /^(input\.type|delete)($|\.)/;
    class tx {
      constructor(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
        this.done = xx, this.undone = px, this.prevTime = gx, this.prevUserEvent = Zx
      }
      isolate() {
        return this.prevTime ? new tx(this.done, this.undone) : this
      }
      addChanges(xx, px, gx, Zx, Px) {
        let Ux = this.done,
          Fx = Ux[Ux.length - 1];
        return Ux = Fx && Fx.changes && !Fx.changes.empty && xx.changes && (!gx || Wx.test(gx)) && (!Fx.selectionsAfter.length && px - this.prevTime < Zx.newGroupDelay && Zx.joinToEvent(Px, function(xx, px) {
          let gx = [],
            Zx = !1;
          return xx.iterChangedRanges(((xx, px) => gx.push(xx, px))), px.iterChangedRanges(((xx, px, Px, Ux) => {
            for (let bx = 0; bx < gx.length;) {
              let xx = gx[bx++],
                px = gx[bx++];
              Ux >= xx && Px <= px && (Zx = !0)
            }
          })), Zx
        }(Fx.changes, xx.changes)) || "input.type.compose" == gx) ? Bx(Ux, Ux.length - 1, Zx.minDepth, new Hx(xx.changes.compose(Fx.changes), ex(bx.D.mapEffects(xx.effects, Fx.changes), Fx.effects), Fx.mapped, Fx.startSelection, Xx)) : Bx(Ux, Ux.length, Zx.minDepth, xx), new tx(Ux, Xx, px, gx)
      }
      addSelection(xx, px, gx, Zx) {
        let Px = this.done.length ? this.done[this.done.length - 1].selectionsAfter : Xx;
        return Px.length > 0 && px - this.prevTime < Zx && gx == this.prevUserEvent && gx && /^select($|\.)/.test(gx) && (Ux = Px[Px.length - 1], bx = xx, Ux.hI.length == bx.hI.length && 0 === Ux.hI.filter(((xx, px) => xx.empty != bx.hI[px].empty)).length) ? this : new tx(Dx(this.done, xx), this.undone, px, gx);
        var Ux, bx
      }
      addMapping(xx) {
        return new tx(Qx(this.done, xx), Qx(this.undone, xx), this.prevTime, this.prevUserEvent)
      }
      pop(xx, px, gx) {
        let Zx = 0 == xx ? this.done : this.undone;
        if (0 == Zx.length) return null;
        let Px = Zx[Zx.length - 1],
          Ux = Px.selectionsAfter[0] || (Px.startSelection ? Px.startSelection.map(Px.changes.invertedDesc, 1) : px.selection);
        if (gx && Px.selectionsAfter.length) return px.update({
          selection: Px.selectionsAfter[Px.selectionsAfter.length - 1],
          annotations: vx.of({
            side: xx,
            rest: Jx(Zx),
            selection: Ux
          }),
          userEvent: 0 == xx ? "select.undo" : "select.redo",
          scrollIntoView: !0
        });
        if (Px.changes) {
          let gx = 1 == Zx.length ? Xx : Zx.slice(0, Zx.length - 1);
          return Px.mapped && (gx = Qx(gx, Px.mapped)), px.update({
            changes: Px.changes,
            selection: Px.startSelection,
            effects: Px.effects,
            annotations: vx.of({
              side: xx,
              rest: gx,
              selection: Ux
            }),
            filter: !1,
            userEvent: 0 == xx ? "undo" : "redo",
            scrollIntoView: !0
          })
        }
        return null
      }
    }
    tx.empty = new tx(Xx, Xx);
    const Ox = [{
      key: "Mod-z",
      run: ox,
      preventDefault: !0
    }, {
      key: "Mod-y",
      mac: "Mod-Shift-z",
      run: Lx,
      preventDefault: !0
    }, {
      linux: "Ctrl-Shift-z",
      run: Lx,
      preventDefault: !0
    }, {
      key: "Mod-u",
      run: Tx,
      preventDefault: !0
    }, {
      key: "Alt-u",
      mac: "Mod-Shift-u",
      run: Cx,
      preventDefault: !0
    }];

    function Vx(xx, px) {
      return bx.l.create(xx.hI.map(px), xx.mainIndex)
    }

    function Mx(xx, px) {
      return xx.update({
        selection: px,
        scrollIntoView: !0,
        userEvent: "select"
      })
    }

    function Gx(xx, px) {
      let {
        state: gx,
        dispatch: Zx
      } = xx, Px = Vx(gx.selection, px);
      return !Px.eq(gx.selection, !0) && (Zx(Mx(gx, Px)), !0)
    }

    function Sx(xx, px) {
      return bx.l.cursor(px ? xx.to : xx.from)
    }

    function ux(xx, px) {
      return Gx(xx, (gx => gx.empty ? xx.moveByChar(gx, px) : Sx(gx, px)))
    }

    function ix(xx) {
      return xx.textDirectionAt(xx.state.selection.main.head) == Fx.f.LTR
    }
    const rx = xx => ux(xx, !ix(xx)),
      mx = xx => ux(xx, ix(xx));

    function Ex(xx, px) {
      return Gx(xx, (gx => gx.empty ? xx.moveByGroup(gx, px) : Sx(gx, px)))
    }
    "undefined" != typeof Intl && Intl.Segmenter;

    function jx(xx, px, gx) {
      if (px.type.prop(gx)) return !0;
      let Zx = px.to - px.from;
      return Zx && (Zx > 2 || /[^\s,.;:]/.test(xx.sliceDoc(px.from, px.to))) || px.firstChild
    }

    function Rx(xx, px, gx) {
      let Zx, Px, Ux = (0, fx.gb)(xx).resolveInner(px.head),
        Fx = gx ? zx.k.closedBy : zx.k.openedBy;
      for (let bx = px.head;;) {
        let px = gx ? Ux.childAfter(bx) : Ux.childBefore(bx);
        if (!px) break;
        jx(xx, px, Fx) ? Ux = px : bx = gx ? px.to : px.from
      }
      return Px = Ux.type.prop(Fx) && (Zx = gx ? (0, fx.ab)(xx, Ux.from, 1) : (0, fx.ab)(xx, Ux.to, -1)) && Zx.matched ? gx ? Zx.end.to : Zx.end.from : gx ? Ux.to : Ux.from, bx.l.cursor(Px, gx ? -1 : 1)
    }

    function Ax(xx, px) {
      return Gx(xx, (gx => {
        if (!gx.empty) return Sx(gx, px);
        let Zx = xx.moveVertically(gx, px);
        return Zx.head != gx.head ? Zx : xx.moveToLineBoundary(gx, px)
      }))
    }
    const xp = xx => Ax(xx, !1),
      pp = xx => Ax(xx, !0);

    function gp(xx) {
      let px, gx = xx.scrollDOM.clientHeight < xx.scrollDOM.scrollHeight - 2,
        Zx = 0,
        Px = 0;
      if (gx) {
        for (let px of xx.state.facet(Fx.j.scrollMargins)) {
          let gx = px(xx);
          (null === gx || void 0 === gx ? void 0 : gx.top) && (Zx = Math.max(null === gx || void 0 === gx ? void 0 : gx.top, Zx)), (null === gx || void 0 === gx ? void 0 : gx.bottom) && (Px = Math.max(null === gx || void 0 === gx ? void 0 : gx.bottom, Px))
        }
        px = xx.scrollDOM.clientHeight - Zx - Px
      } else px = (xx.dom.ownerDocument.defaultView || window).innerHeight;
      return {
        marginTop: Zx,
        marginBottom: Px,
        selfScroll: gx,
        height: Math.max(xx.defaultLineHeight, px - 5)
      }
    }

    function Zp(xx, px) {
      let gx, Zx = gp(xx),
        {
          state: Px
        } = xx,
        Ux = Vx(Px.selection, (gx => gx.empty ? xx.moveVertically(gx, px, Zx.height) : Sx(gx, px)));
      if (Ux.eq(Px.selection)) return !1;
      if (Zx.selfScroll) {
        let px = xx.coordsAtPos(Px.selection.main.head),
          bx = xx.scrollDOM.getBoundingClientRect(),
          fx = bx.top + Zx.marginTop,
          zx = bx.bottom - Zx.marginBottom;
        px && px.top > fx && px.bottom < zx && (gx = Fx.j.scrollIntoView(Ux.main.head, {
          y: "start",
          yMargin: px.top - fx
        }))
      }
      return xx.dispatch(Mx(Px, Ux), {
        effects: gx
      }), !0
    }
    const Pp = xx => Zp(xx, !1),
      Up = xx => Zp(xx, !0);

    function bp(xx, px, gx) {
      let Zx = xx.lineBlockAt(px.head),
        Px = xx.moveToLineBoundary(px, gx);
      if (Px.head == px.head && Px.head != (gx ? Zx.to : Zx.from) && (Px = xx.moveToLineBoundary(px, gx, !1)), !gx && Px.head == Zx.from && Zx.length) {
        let gx = /^\s*/.exec(xx.state.sliceDoc(Zx.from, Math.min(Zx.from + 100, Zx.to)))[0].length;
        gx && px.head != Zx.from + gx && (Px = bx.l.cursor(Zx.from + gx))
      }
      return Px
    }

    function Fp(xx, px, gx) {
      let Zx = !1,
        Px = Vx(xx.selection, (px => {
          let Px = (0, fx.ab)(xx, px.head, -1) || (0, fx.ab)(xx, px.head, 1) || px.head > 0 && (0, fx.ab)(xx, px.head - 1, 1) || px.head < xx.doc.length && (0, fx.ab)(xx, px.head + 1, -1);
          if (!Px || !Px.end) return px;
          Zx = !0;
          let Ux = Px.start.from == px.head ? Px.end.to : Px.end.from;
          return gx ? bx.l.range(px.anchor, Ux) : bx.l.cursor(Ux)
        }));
      return !!Zx && (px(Mx(xx, Px)), !0)
    }

    function fp(xx, px) {
      let gx = Vx(xx.state.selection, (xx => {
        let gx = px(xx);
        return bx.l.range(xx.anchor, gx.head, gx.goalColumn, gx.bidiLevel || void 0, gx.assoc)
      }));
      return !gx.eq(xx.state.selection) && (xx.dispatch(Mx(xx.state, gx)), !0)
    }

    function zp(xx, px) {
      return fp(xx, (gx => xx.moveByChar(gx, px)))
    }
    const kp = xx => zp(xx, !ix(xx)),
      sp = xx => zp(xx, ix(xx));

    function ap(xx, px) {
      return fp(xx, (gx => xx.moveByGroup(gx, px)))
    }

    function wp(xx, px) {
      return fp(xx, (gx => xx.moveVertically(gx, px)))
    }
    const Np = xx => wp(xx, !1),
      lp = xx => wp(xx, !0);

    function Ip(xx, px) {
      return fp(xx, (gx => xx.moveVertically(gx, px, gp(xx).height)))
    }
    const cp = xx => Ip(xx, !1),
      vp = xx => Ip(xx, !0),
      dp = xx => {
        let {
          state: px,
          dispatch: gx
        } = xx;
        return gx(Mx(px, {
          anchor: 0
        })), !0
      },
      Yp = xx => {
        let {
          state: px,
          dispatch: gx
        } = xx;
        return gx(Mx(px, {
          anchor: px.doc.length
        })), !0
      },
      qp = xx => {
        let {
          state: px,
          dispatch: gx
        } = xx;
        return gx(Mx(px, {
          anchor: px.selection.main.anchor,
          head: 0
        })), !0
      },
      hp = xx => {
        let {
          state: px,
          dispatch: gx
        } = xx;
        return gx(Mx(px, {
          anchor: px.selection.main.anchor,
          head: px.doc.length
        })), !0
      };

    function np(xx, px) {
      let {
        state: gx
      } = xx, Zx = gx.selection, Px = gx.selection.hI.slice();
      for (let Ux of gx.selection.hI) {
        let Zx = gx.doc.lineAt(Ux.head);
        if (px ? Zx.to < xx.state.doc.length : Zx.from > 0)
          for (let gx = Ux;;) {
            let Ux = xx.moveVertically(gx, px);
            if (Ux.head < Zx.from || Ux.head > Zx.to) {
              Px.some((xx => xx.head == Ux.head)) || Px.push(Ux);
              break
            }
            if (Ux.head == gx.head) break;
            gx = Ux
          }
      }
      return Px.length != Zx.hI.length && (xx.dispatch(Mx(gx, bx.l.create(Px, Px.length - 1))), !0)
    }

    function op(xx, px) {
      if (xx.state.readOnly) return !1;
      let gx = "delete.selection",
        {
          state: Zx
        } = xx,
        Px = Zx.changeByRange((Zx => {
          let {
            from: Px,
            to: Ux
          } = Zx;
          if (Px == Ux) {
            let bx = px(Zx);
            bx < Px ? (gx = "delete.backward", bx = Lp(xx, bx, !1)) : bx > Px && (gx = "delete.forward", bx = Lp(xx, bx, !0)), Px = Math.min(Px, bx), Ux = Math.max(Ux, bx)
          } else Px = Lp(xx, Px, !1), Ux = Lp(xx, Ux, !0);
          return Px == Ux ? {
            range: Zx
          } : {
            changes: {
              from: Px,
              to: Ux
            },
            range: bx.l.cursor(Px, Px < Zx.head ? -1 : 1)
          }
        }));
      return !Px.changes.empty && (xx.dispatch(Zx.update(Px, {
        scrollIntoView: !0,
        userEvent: gx,
        effects: "delete.selection" == gx ? Fx.j.announce.of(Zx.phrase("Selection deleted")) : void 0
      })), !0)
    }

    function Lp(xx, px, gx) {
      if (xx instanceof Fx.j)
        for (let Zx of xx.state.facet(Fx.j.atomicRanges).map((px => px(xx)))) Zx.between(px, px, ((xx, Zx) => {
          xx < px && Zx > px && (px = gx ? Zx : xx)
        }));
      return px
    }
    const Tp = (xx, px, gx) => op(xx, (Zx => {
        let Px, Ux, Fx = Zx.from,
          {
            state: zx
          } = xx,
          kx = zx.doc.lineAt(Fx);
        if (gx && !px && Fx > kx.from && Fx < kx.from + 200 && !/[^ \t]/.test(Px = kx.text.slice(0, Fx - kx.from))) {
          if ("\t" == Px[Px.length - 1]) return Fx - 1;
          let xx = (0, bx.X)(Px, zx.tabSize) % (0, fx.Q)(zx) || (0, fx.Q)(zx);
          for (let px = 0; px < xx && " " == Px[Px.length - 1 - px]; px++) Fx--;
          Ux = Fx
        } else Ux = (0, bx.Y)(kx.text, Fx - kx.from, px, px) + kx.from, Ux == Fx && kx.number != (px ? zx.doc.lines : 1) ? Ux += px ? 1 : -1 : !px && /[\ufe00-\ufe0f]/.test(kx.text.slice(Ux - kx.from, Fx - kx.from)) && (Ux = (0, bx.Y)(kx.text, Ux - kx.from, !1, !1) + kx.from);
        return Ux
      })),
      Cp = xx => Tp(xx, !1, !0),
      Hp = xx => Tp(xx, !0, !1),
      Bp = (xx, px) => op(xx, (gx => {
        let Zx = gx.head,
          {
            state: Px
          } = xx,
          Ux = Px.doc.lineAt(Zx),
          Fx = Px.charCategorizer(Zx);
        for (let xx = null;;) {
          if (Zx == (px ? Ux.to : Ux.from)) {
            Zx == gx.head && Ux.number != (px ? Px.doc.lines : 1) && (Zx += px ? 1 : -1);
            break
          }
          let fx = (0, bx.Y)(Ux.text, Zx - Ux.from, px) + Ux.from,
            zx = Ux.text.slice(Math.min(Zx, fx) - Ux.from, Math.max(Zx, fx) - Ux.from),
            kx = Fx(zx);
          if (null != xx && kx != xx) break;
          " " == zx && Zx == gx.head || (xx = kx), Zx = fx
        }
        return Zx
      })),
      ep = xx => Bp(xx, !1);

    function Xp(xx) {
      let px = [],
        gx = -1;
      for (let Zx of xx.selection.hI) {
        let Px = xx.doc.lineAt(Zx.from),
          Ux = xx.doc.lineAt(Zx.to);
        if (Zx.empty || Zx.to != Ux.from || (Ux = xx.doc.lineAt(Zx.to - 1)), gx >= Px.number) {
          let xx = px[px.length - 1];
          xx.to = Ux.to, xx.hI.push(Zx)
        } else px.push({
          from: Px.from,
          to: Ux.to,
          hI: [Zx]
        });
        gx = Ux.number + 1
      }
      return px
    }

    function yp(xx, px, gx) {
      if (xx.readOnly) return !1;
      let Zx = [],
        Px = [];
      for (let Ux of Xp(xx)) {
        if (gx ? Ux.to == xx.doc.length : 0 == Ux.from) continue;
        let px = xx.doc.lineAt(gx ? Ux.to + 1 : Ux.from - 1),
          Fx = px.length + 1;
        if (gx) {
          Zx.push({
            from: Ux.to,
            to: px.to
          }, {
            from: Ux.from,
            insert: px.text + xx.lineBreak
          });
          for (let px of Ux.hI) Px.push(bx.l.range(Math.min(xx.doc.length, px.anchor + Fx), Math.min(xx.doc.length, px.head + Fx)))
        } else {
          Zx.push({
            from: px.from,
            to: Ux.from
          }, {
            from: Ux.to,
            insert: xx.lineBreak + px.text
          });
          for (let xx of Ux.hI) Px.push(bx.l.range(xx.anchor - Fx, xx.head - Fx))
        }
      }
      return !!Zx.length && (px(xx.update({
        changes: Zx,
        scrollIntoView: !0,
        selection: bx.l.create(Px, xx.selection.mainIndex),
        userEvent: "move.line"
      })), !0)
    }

    function Dp(xx, px, gx) {
      if (xx.readOnly) return !1;
      let Zx = [];
      for (let Ux of Xp(xx)) gx ? Zx.push({
        from: Ux.from,
        insert: xx.doc.slice(Ux.from, Ux.to) + xx.lineBreak
      }) : Zx.push({
        from: Ux.to,
        insert: xx.lineBreak + xx.doc.slice(Ux.from, Ux.to)
      });
      let Px = xx.changes(Zx);
      return px(xx.update({
        changes: Px,
        selection: xx.selection.map(Px, gx ? 1 : -1),
        scrollIntoView: !0,
        userEvent: "input.copyline"
      })), !0
    }
    const Jp = Qp(!1);

    function Qp(xx) {
      return px => {
        let {
          state: gx,
          dispatch: Zx
        } = px;
        if (gx.readOnly) return !1;
        let Px = gx.changeByRange((px => {
          let {
            from: Zx,
            to: Px
          } = px, Ux = gx.doc.lineAt(Zx), Fx = !xx && Zx == Px && function(xx, px) {
            if (/\(\)|\[\]|\{\}/.test(xx.sliceDoc(px - 1, px + 1))) return {
              from: px,
              to: px
            };
            let gx, Zx = (0, fx.gb)(xx).resolveInner(px),
              Px = Zx.childBefore(px),
              Ux = Zx.childAfter(px);
            return Px && Ux && Px.to <= px && Ux.from >= px && (gx = Px.type.prop(zx.k.closedBy)) && gx.indexOf(Ux.name) > -1 && xx.doc.lineAt(Px.to).from == xx.doc.lineAt(Ux.from).from && !/\S/.test(xx.sliceDoc(Px.to, Ux.from)) ? {
              from: Px.to,
              to: Ux.from
            } : null
          }(gx, Zx);
          xx && (Zx = Px = (Px <= Ux.to ? Ux : gx.doc.lineAt(Px)).to);
          let kx = new fx.f(gx, {
              simulateBreak: Zx,
              simulateDoubleBreak: !!Fx
            }),
            sx = (0, fx.T)(kx, Zx);
          for (null == sx && (sx = (0, bx.X)(/^\s*/.exec(gx.doc.lineAt(Zx).text)[0], gx.tabSize)); Px < Ux.to && /\s/.test(Ux.text[Px - Ux.from]);) Px++;
          Fx ? ({
            from: Zx,
            to: Px
          } = Fx) : Zx > Ux.from && Zx < Ux.from + 100 && !/\S/.test(Ux.text.slice(0, Zx)) && (Zx = Ux.from);
          let ax = ["", (0, fx.W)(gx, sx)];
          return Fx && ax.push((0, fx.W)(gx, kx.lineIndent(Ux.from, -1))), {
            changes: {
              from: Zx,
              to: Px,
              insert: bx.I.of(ax)
            },
            range: bx.l.cursor(Zx + 1 + ax[1].length)
          }
        }));
        return Zx(gx.update(Px, {
          scrollIntoView: !0,
          userEvent: "input"
        })), !0
      }
    }

    function Kp(xx, px) {
      let gx = -1;
      return xx.changeByRange((Zx => {
        let Px = [];
        for (let bx = Zx.from; bx <= Zx.to;) {
          let Ux = xx.doc.lineAt(bx);
          Ux.number > gx && (Zx.empty || Zx.to > Ux.from) && (px(Ux, Px, Zx), gx = Ux.number), bx = Ux.to + 1
        }
        let Ux = xx.changes(Px);
        return {
          changes: Px,
          range: bx.l.range(Ux.mapPos(Zx.anchor, 1), Ux.mapPos(Zx.head, 1))
        }
      }))
    }
    const Wp = xx => {
        let {
          state: px,
          dispatch: gx
        } = xx;
        return !px.readOnly && (gx(px.update(Kp(px, ((xx, gx) => {
          gx.push({
            from: xx.from,
            insert: px.facet(fx.Z)
          })
        })), {
          userEvent: "input.indent"
        })), !0)
      },
      tp = xx => {
        let {
          state: px,
          dispatch: gx
        } = xx;
        return !px.readOnly && (gx(px.update(Kp(px, ((xx, gx) => {
          let Zx = /^\s*/.exec(xx.text)[0];
          if (!Zx) return;
          let Px = (0, bx.X)(Zx, px.tabSize),
            Ux = 0,
            Fx = (0, fx.W)(px, Math.max(0, Px - (0, fx.Q)(px)));
          for (; Ux < Zx.length && Ux < Fx.length && Zx.charCodeAt(Ux) == Fx.charCodeAt(Ux);) Ux++;
          gx.push({
            from: xx.from + Ux,
            to: xx.from + Zx.length,
            insert: Fx.slice(Ux)
          })
        })), {
          userEvent: "delete.dedent"
        })), !0)
      },
      Op = [{
        key: "Alt-ArrowLeft",
        mac: "Ctrl-ArrowLeft",
        run: xx => Gx(xx, (px => Rx(xx.state, px, !ix(xx)))),
        shift: xx => fp(xx, (px => Rx(xx.state, px, !ix(xx))))
      }, {
        key: "Alt-ArrowRight",
        mac: "Ctrl-ArrowRight",
        run: xx => Gx(xx, (px => Rx(xx.state, px, ix(xx)))),
        shift: xx => fp(xx, (px => Rx(xx.state, px, ix(xx))))
      }, {
        key: "Alt-ArrowUp",
        run: xx => {
          let {
            state: px,
            dispatch: gx
          } = xx;
          return yp(px, gx, !1)
        }
      }, {
        key: "Shift-Alt-ArrowUp",
        run: xx => {
          let {
            state: px,
            dispatch: gx
          } = xx;
          return Dp(px, gx, !1)
        }
      }, {
        key: "Alt-ArrowDown",
        run: xx => {
          let {
            state: px,
            dispatch: gx
          } = xx;
          return yp(px, gx, !0)
        }
      }, {
        key: "Shift-Alt-ArrowDown",
        run: xx => {
          let {
            state: px,
            dispatch: gx
          } = xx;
          return Dp(px, gx, !0)
        }
      }, {
        key: "Mod-Alt-ArrowUp",
        run: xx => np(xx, !1)
      }, {
        key: "Mod-Alt-ArrowDown",
        run: xx => np(xx, !0)
      }, {
        key: "Escape",
        run: xx => {
          let {
            state: px,
            dispatch: gx
          } = xx, Zx = px.selection, Px = null;
          return Zx.hI.length > 1 ? Px = bx.l.create([Zx.main]) : Zx.main.empty || (Px = bx.l.create([bx.l.cursor(Zx.main.head)])), !!Px && (gx(Mx(px, Px)), !0)
        }
      }, {
        key: "Mod-Enter",
        run: Qp(!0)
      }, {
        key: "Alt-l",
        mac: "Ctrl-l",
        run: xx => {
          let {
            state: px,
            dispatch: gx
          } = xx, Zx = Xp(px).map((xx => {
            let {
              from: gx,
              to: Zx
            } = xx;
            return bx.l.range(gx, Math.min(Zx + 1, px.doc.length))
          }));
          return gx(px.update({
            selection: bx.l.create(Zx),
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Mod-i",
        run: xx => {
          let {
            state: px,
            dispatch: gx
          } = xx, Zx = Vx(px.selection, (xx => {
            let gx = (0, fx.gb)(px),
              Zx = gx.resolveStack(xx.from, 1);
            if (xx.empty) {
              let px = gx.resolveStack(xx.from, -1);
              px.node.from >= Zx.node.from && px.node.to <= Zx.node.to && (Zx = px)
            }
            for (let px = Zx; px; px = px.next) {
              let {
                node: gx
              } = px;
              if ((gx.from < xx.from && gx.to >= xx.to || gx.to > xx.to && gx.from <= xx.from) && px.next) return bx.l.range(gx.to, gx.from)
            }
            return xx
          }));
          return !Zx.eq(px.selection) && (gx(Mx(px, Zx)), !0)
        },
        preventDefault: !0
      }, {
        key: "Mod-[",
        run: tp
      }, {
        key: "Mod-]",
        run: Wp
      }, {
        key: "Mod-Alt-\\",
        run: xx => {
          let {
            state: px,
            dispatch: gx
          } = xx;
          if (px.readOnly) return !1;
          let Zx = Object.create(null),
            Px = new fx.f(px, {
              overrideIndentation: xx => {
                let px = Zx[xx];
                return null == px ? -1 : px
              }
            }),
            Ux = Kp(px, ((xx, gx, Ux) => {
              let bx = (0, fx.T)(Px, xx.from);
              if (null == bx) return;
              /\S/.test(xx.text) || (bx = 0);
              let Fx = /^\s*/.exec(xx.text)[0],
                zx = (0, fx.W)(px, bx);
              (Fx != zx || Ux.from < xx.from + Fx.length) && (Zx[xx.from] = bx, gx.push({
                from: xx.from,
                to: xx.from + Fx.length,
                insert: zx
              }))
            }));
          return Ux.changes.empty || gx(px.update(Ux, {
            userEvent: "indent"
          })), !0
        }
      }, {
        key: "Shift-Mod-k",
        run: xx => {
          if (xx.state.readOnly) return !1;
          let {
            state: px
          } = xx, gx = px.changes(Xp(px).map((xx => {
            let {
              from: gx,
              to: Zx
            } = xx;
            return gx > 0 ? gx-- : Zx < px.doc.length && Zx++, {
              from: gx,
              to: Zx
            }
          }))), Zx = Vx(px.selection, (px => {
            let gx;
            if (xx.lineWrapping) {
              let Zx = xx.lineBlockAt(px.head),
                Px = xx.coordsAtPos(px.head, px.assoc || 1);
              Px && (gx = Zx.bottom + xx.documentTop - Px.bottom + xx.defaultLineHeight / 2)
            }
            return xx.moveVertically(px, !0, gx)
          })).map(gx);
          return xx.dispatch({
            changes: gx,
            selection: Zx,
            scrollIntoView: !0,
            userEvent: "delete.line"
          }), !0
        }
      }, {
        key: "Shift-Mod-\\",
        run: xx => {
          let {
            state: px,
            dispatch: gx
          } = xx;
          return Fp(px, gx, !1)
        }
      }, {
        key: "Mod-/",
        run: xx => {
          let {
            state: px
          } = xx, gx = px.doc.lineAt(px.selection.main.from), Zx = Nx(xx.state, gx.from);
          return Zx.line ? sx(xx) : !!Zx.block && wx(xx)
        }
      }, {
        key: "Alt-A",
        run: ax
      }, {
        key: "Ctrl-m",
        mac: "Shift-Alt-m",
        run: xx => (xx.setTabFocusMode(), !0)
      }].concat([{
        key: "ArrowLeft",
        run: rx,
        shift: kp,
        preventDefault: !0
      }, {
        key: "Mod-ArrowLeft",
        mac: "Alt-ArrowLeft",
        run: xx => Ex(xx, !ix(xx)),
        shift: xx => ap(xx, !ix(xx)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowLeft",
        run: xx => Gx(xx, (px => bp(xx, px, !ix(xx)))),
        shift: xx => fp(xx, (px => bp(xx, px, !ix(xx)))),
        preventDefault: !0
      }, {
        key: "ArrowRight",
        run: mx,
        shift: sp,
        preventDefault: !0
      }, {
        key: "Mod-ArrowRight",
        mac: "Alt-ArrowRight",
        run: xx => Ex(xx, ix(xx)),
        shift: xx => ap(xx, ix(xx)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowRight",
        run: xx => Gx(xx, (px => bp(xx, px, ix(xx)))),
        shift: xx => fp(xx, (px => bp(xx, px, ix(xx)))),
        preventDefault: !0
      }, {
        key: "ArrowUp",
        run: xp,
        shift: Np,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowUp",
        run: dp,
        shift: qp
      }, {
        mac: "Ctrl-ArrowUp",
        run: Pp,
        shift: cp
      }, {
        key: "ArrowDown",
        run: pp,
        shift: lp,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowDown",
        run: Yp,
        shift: hp
      }, {
        mac: "Ctrl-ArrowDown",
        run: Up,
        shift: vp
      }, {
        key: "PageUp",
        run: Pp,
        shift: cp
      }, {
        key: "PageDown",
        run: Up,
        shift: vp
      }, {
        key: "Home",
        run: xx => Gx(xx, (px => bp(xx, px, !1))),
        shift: xx => fp(xx, (px => bp(xx, px, !1))),
        preventDefault: !0
      }, {
        key: "Mod-Home",
        run: dp,
        shift: qp
      }, {
        key: "End",
        run: xx => Gx(xx, (px => bp(xx, px, !0))),
        shift: xx => fp(xx, (px => bp(xx, px, !0))),
        preventDefault: !0
      }, {
        key: "Mod-End",
        run: Yp,
        shift: hp
      }, {
        key: "Enter",
        run: Jp,
        shift: Jp
      }, {
        key: "Mod-a",
        run: xx => {
          let {
            state: px,
            dispatch: gx
          } = xx;
          return gx(px.update({
            selection: {
              anchor: 0,
              head: px.doc.length
            },
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Backspace",
        run: Cp,
        shift: Cp,
        preventDefault: !0
      }, {
        key: "Delete",
        run: Hp,
        preventDefault: !0
      }, {
        key: "Mod-Backspace",
        mac: "Alt-Backspace",
        run: ep,
        preventDefault: !0
      }, {
        key: "Mod-Delete",
        mac: "Alt-Delete",
        run: xx => Bp(xx, !0),
        preventDefault: !0
      }, {
        mac: "Mod-Backspace",
        run: xx => op(xx, (px => {
          let gx = xx.moveToLineBoundary(px, !1).head;
          return px.head > gx ? gx : Math.max(0, px.head - 1)
        })),
        preventDefault: !0
      }, {
        mac: "Mod-Delete",
        run: xx => op(xx, (px => {
          let gx = xx.moveToLineBoundary(px, !0).head;
          return px.head < gx ? gx : Math.min(xx.state.doc.length, px.head + 1)
        })),
        preventDefault: !0
      }].concat([{
        key: "Ctrl-b",
        run: rx,
        shift: kp,
        preventDefault: !0
      }, {
        key: "Ctrl-f",
        run: mx,
        shift: sp
      }, {
        key: "Ctrl-p",
        run: xp,
        shift: Np
      }, {
        key: "Ctrl-n",
        run: pp,
        shift: lp
      }, {
        key: "Ctrl-a",
        run: xx => Gx(xx, (px => bx.l.cursor(xx.lineBlockAt(px.head).from, 1))),
        shift: xx => fp(xx, (px => bx.l.cursor(xx.lineBlockAt(px.head).from)))
      }, {
        key: "Ctrl-e",
        run: xx => Gx(xx, (px => bx.l.cursor(xx.lineBlockAt(px.head).to, -1))),
        shift: xx => fp(xx, (px => bx.l.cursor(xx.lineBlockAt(px.head).to)))
      }, {
        key: "Ctrl-d",
        run: Hp
      }, {
        key: "Ctrl-h",
        run: Cp
      }, {
        key: "Ctrl-k",
        run: xx => op(xx, (px => {
          let gx = xx.lineBlockAt(px.head).to;
          return px.head < gx ? gx : Math.min(xx.state.doc.length, px.head + 1)
        }))
      }, {
        key: "Ctrl-Alt-h",
        run: ep
      }, {
        key: "Ctrl-o",
        run: xx => {
          let {
            state: px,
            dispatch: gx
          } = xx;
          if (px.readOnly) return !1;
          let Zx = px.changeByRange((xx => ({
            changes: {
              from: xx.from,
              to: xx.to,
              insert: bx.I.of(["", ""])
            },
            range: bx.l.cursor(xx.from)
          })));
          return gx(px.update(Zx, {
            scrollIntoView: !0,
            userEvent: "input"
          })), !0
        }
      }, {
        key: "Ctrl-t",
        run: xx => {
          let {
            state: px,
            dispatch: gx
          } = xx;
          if (px.readOnly) return !1;
          let Zx = px.changeByRange((xx => {
            if (!xx.empty || 0 == xx.from || xx.from == px.doc.length) return {
              range: xx
            };
            let gx = xx.from,
              Zx = px.doc.lineAt(gx),
              Px = gx == Zx.from ? gx - 1 : (0, bx.Y)(Zx.text, gx - Zx.from, !1) + Zx.from,
              Ux = gx == Zx.to ? gx + 1 : (0, bx.Y)(Zx.text, gx - Zx.from, !0) + Zx.from;
            return {
              changes: {
                from: Px,
                to: Ux,
                insert: px.doc.slice(gx, Ux).append(px.doc.slice(Px, gx))
              },
              range: bx.l.cursor(Ux)
            }
          }));
          return !Zx.changes.empty && (gx(px.update(Zx, {
            scrollIntoView: !0,
            userEvent: "move.character"
          })), !0)
        }
      }, {
        key: "Ctrl-v",
        run: Up
      }].map((xx => ({
        mac: xx.key,
        run: xx.run,
        shift: xx.shift
      }))))),
      Vp = {
        key: "Tab",
        run: Wp,
        shift: tp
      };
    var Mp = gx(56642),
      Gp = gx(56582),
      Sp = gx(56647),
      ip = function(xx) {
        void 0 === xx && (xx = {});
        var {
          crosshairCursor: px = !1
        } = xx, gx = [];
        !1 !== xx.closeBracketsKeymap && (gx = gx.concat(Gp.e)), !1 !== xx.defaultKeymap && (gx = gx.concat(Op)), !1 !== xx.searchKeymap && (gx = gx.concat(Mp.k)), !1 !== xx.historyKeymap && (gx = gx.concat(Ox)), !1 !== xx.foldKeymap && (gx = gx.concat(fx.J)), !1 !== xx.completionKeymap && (gx = gx.concat(Gp.k)), !1 !== xx.lintKeymap && (gx = gx.concat(Sp.d));
        var Zx = [];
        return !1 !== xx.lineNumbers && Zx.push((0, Fx.R)()), !1 !== xx.highlightActiveLineGutter && Zx.push((0, Fx.I)()), !1 !== xx.highlightSpecialChars && Zx.push((0, Fx.L)()), !1 !== xx.history && Zx.push(function() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return [hx, qx.of(xx), Fx.j.domEventHandlers({
            beforeinput(xx, px) {
              let gx = "historyUndo" == xx.inputType ? ox : "historyRedo" == xx.inputType ? Lx : null;
              return !!gx && (xx.preventDefault(), gx(px))
            }
          })]
        }()), !1 !== xx.foldGutter && Zx.push((0, fx.E)()), !1 !== xx.drawSelection && Zx.push((0, Fx.s)()), !1 !== xx.dropCursor && Zx.push((0, Fx.w)()), !1 !== xx.allowMultipleSelections && Zx.push(bx.n.allowMultipleSelections.of(!0)), !1 !== xx.indentOnInput && Zx.push((0, fx.V)()), !1 !== xx.syntaxHighlighting && Zx.push((0, fx.db)(fx.v, {
          fallback: !0
        })), !1 !== xx.bracketMatching && Zx.push((0, fx.n)()), !1 !== xx.closeBrackets && Zx.push((0, Gp.i)()), !1 !== xx.autocompletion && Zx.push((0, Gp.b)()), !1 !== xx.rectangularSelection && Zx.push((0, Fx.Y)()), !1 !== px && Zx.push((0, Fx.q)()), !1 !== xx.highlightActiveLine && Zx.push((0, Fx.J)()), !1 !== xx.highlightSelectionMatches && Zx.push((0, Mp.g)()), xx.tabSize && "number" === typeof xx.tabSize && Zx.push(fx.Z.of(" ".repeat(xx.tabSize))), Zx.concat([Fx.Q.of(gx.flat())]).filter(Boolean)
      },
      rp = gx(56620);
    const mp = "#e5c07b",
      Ep = "#e06c75",
      jp = "#56b6c2",
      Rp = "#ffffff",
      Ap = "#abb2bf",
      xg = "#7d8799",
      pg = "#61afef",
      gg = "#98c379",
      Zg = "#d19a66",
      Pg = "#c678dd",
      Ug = "#21252b",
      bg = "#2c313a",
      Fg = "#282c34",
      fg = "#353a42",
      zg = "#3E4451",
      kg = "#528bff",
      sg = Fx.j.theme({
        "&": {
          color: Ap,
          backgroundColor: Fg
        },
        ".cm-content": {
          caretColor: kg
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: kg
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: zg
        },
        ".cm-panels": {
          backgroundColor: Ug,
          color: Ap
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
          backgroundColor: Fg,
          color: xg,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: bg
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#ddd"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: fg
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: fg,
          borderBottomColor: fg
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: bg,
            color: Ap
          }
        }
      }, {
        dark: !0
      }),
      ag = fx.b.define([{
        tag: rp.j.keyword,
        color: Pg
      }, {
        tag: [rp.j.name, rp.j.deleted, rp.j.character, rp.j.propertyName, rp.j.macroName],
        color: Ep
      }, {
        tag: [rp.j.function(rp.j.variableName), rp.j.labelName],
        color: pg
      }, {
        tag: [rp.j.color, rp.j.constant(rp.j.name), rp.j.standard(rp.j.name)],
        color: Zg
      }, {
        tag: [rp.j.definition(rp.j.name), rp.j.separator],
        color: Ap
      }, {
        tag: [rp.j.typeName, rp.j.className, rp.j.number, rp.j.changed, rp.j.annotation, rp.j.modifier, rp.j.self, rp.j.namespace],
        color: mp
      }, {
        tag: [rp.j.operator, rp.j.operatorKeyword, rp.j.url, rp.j.escape, rp.j.regexp, rp.j.link, rp.j.special(rp.j.string)],
        color: jp
      }, {
        tag: [rp.j.meta, rp.j.comment],
        color: xg
      }, {
        tag: rp.j.strong,
        fontWeight: "bold"
      }, {
        tag: rp.j.emphasis,
        fontStyle: "italic"
      }, {
        tag: rp.j.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: rp.j.link,
        color: xg,
        textDecoration: "underline"
      }, {
        tag: rp.j.heading,
        fontWeight: "bold",
        color: Ep
      }, {
        tag: [rp.j.atom, rp.j.bool, rp.j.special(rp.j.variableName)],
        color: Zg
      }, {
        tag: [rp.j.processingInstruction, rp.j.string, rp.j.inserted],
        color: gg
      }, {
        tag: rp.j.invalid,
        color: Rp
      }]),
      wg = [sg, (0, fx.db)(ag)];
    var Ng = Fx.j.theme({
      "&": {
        backgroundColor: "#fff"
      }
    }, {
      dark: !1
    });
    class lg {
      constructor(xx, px) {
        this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = px, this.timeoutMS = px, this.callbacks.push(xx)
      }
      Hs() {
        if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
          this.isTimeExhausted = !0;
          var xx = this.callbacks.slice();
          this.callbacks.length = 0, xx.forEach((xx => {
            try {
              xx()
            } catch (px) {
              console.error("TimeoutLatch callback error:", px)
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
    class Ig {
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
            xx.Hs(), xx.isDone && this.remove(xx)
          }))
        }), 1))
      }
      stop() {
        null !== this.interval && (clearInterval(this.interval), this.interval = null)
      }
    }
    var cg = null,
      vg = bx.e.define(),
      dg = [];

    function Yg(xx) {
      var {
        value: px,
        selection: gx,
        onChange: Zx,
        onStatistics: Px,
        onCreateEditor: fx,
        onUpdate: zx,
        extensions: kx = dg,
        autoFocus: sx,
        theme: ax = "light",
        height: wx = null,
        minHeight: Nx = null,
        maxHeight: lx = null,
        width: Ix = null,
        minWidth: cx = null,
        maxWidth: vx = null,
        placeholder: dx = "",
        editable: Yx = !0,
        readOnly: qx = !1,
        indentWithTab: hx = !0,
        basicSetup: nx = !0,
        root: ox,
        initialState: Lx
      } = xx, [Tx, Cx] = (0, Ux.useState)(), [Hx, Bx] = (0, Ux.useState)(), [ex, Xx] = (0, Ux.useState)(), yx = (0, Ux.useState)((() => ({
        current: null
      })))[0], Dx = (0, Ux.useState)((() => ({
        current: null
      })))[0], Jx = Fx.j.theme({
        "&": {
          height: wx,
          minHeight: Nx,
          maxHeight: lx,
          width: Ix,
          minWidth: cx,
          maxWidth: vx
        },
        "& .cm-scroller": {
          height: "100% !important"
        }
      }), Qx = Fx.j.updateListener.of((xx => {
        if (xx.docChanged && "function" === typeof Zx && !xx.transactions.some((xx => xx.annotation(vg)))) {
          yx.current ? yx.current.reset() : (yx.current = new lg((() => {
            if (Dx.current) {
              var xx = Dx.current;
              Dx.current = null, xx()
            }
            yx.current = null
          }), 200), ("undefined" === typeof window ? new Ig : (cg || (cg = new Ig), cg)).add(yx.current));
          var px = xx.state.doc.toString();
          Zx(px, xx)
        }
        Px && Px((xx => ({
          line: xx.state.doc.lineAt(xx.state.selection.main.from),
          lineCount: xx.state.doc.lines,
          lineBreak: xx.state.lineBreak,
          length: xx.state.doc.length,
          readOnly: xx.state.readOnly,
          tabSize: xx.state.tabSize,
          selection: xx.state.selection,
          selectionAsSingle: xx.state.selection.asSingle().main,
          hI: xx.state.selection.hI,
          selectionCode: xx.state.sliceDoc(xx.state.selection.main.from, xx.state.selection.main.to),
          selections: xx.state.selection.hI.map((px => xx.state.sliceDoc(px.from, px.to))),
          selectedText: xx.state.selection.hI.some((xx => !xx.empty))
        }))(xx))
      })), Kx = function(xx) {
        void 0 === xx && (xx = {});
        var {
          indentWithTab: px = !0,
          editable: gx = !0,
          readOnly: Zx = !1,
          theme: Px = "light",
          placeholder: Ux = "",
          basicSetup: fx = !0
        } = xx, zx = [];
        switch (px && zx.unshift(Fx.Q.of([Vp])), fx && ("boolean" === typeof fx ? zx.unshift(ip()) : zx.unshift(ip(fx))), Ux && zx.unshift((0, Fx.U)(Ux)), Px) {
          case "light":
            zx.push(Ng);
            break;
          case "dark":
            zx.push(wg);
            break;
          case "none":
            break;
          default:
            zx.push(Px)
        }
        return !1 === gx && zx.push(Fx.j.editable.of(!1)), Zx && zx.push(bx.n.readOnly.of(!0)), [...zx]
      }({
        theme: ax,
        editable: Yx,
        readOnly: qx,
        placeholder: dx,
        indentWithTab: hx,
        basicSetup: nx
      }), Wx = [Qx, Jx, ...Kx];
      return zx && "function" === typeof zx && Wx.push(Fx.j.updateListener.of(zx)), Wx = Wx.concat(kx), (0, Ux.useLayoutEffect)((() => {
        if (Tx && !ex) {
          var xx = {
              doc: px,
              selection: gx,
              extensions: Wx
            },
            Zx = Lx ? bx.n.fromJSON(Lx.json, xx, Lx.fields) : bx.n.create(xx);
          if (Xx(Zx), !Hx) {
            var Px = new Fx.j({
              state: Zx,
              parent: Tx,
              root: ox
            });
            Bx(Px), fx && fx(Px, Zx)
          }
        }
        return () => {
          Hx && (Xx(void 0), Bx(void 0))
        }
      }), [Tx, ex]), (0, Ux.useEffect)((() => {
        xx.container && Cx(xx.container)
      }), [xx.container]), (0, Ux.useEffect)((() => () => {
        Hx && (Hx.destroy(), Bx(void 0)), yx.current && (yx.current.cancel(), yx.current = null)
      }), [Hx]), (0, Ux.useEffect)((() => {
        sx && Hx && Hx.focus()
      }), [sx, Hx]), (0, Ux.useEffect)((() => {
        Hx && Hx.dispatch({
          effects: bx.D.reconfigure.of(Wx)
        })
      }), [ax, kx, wx, Nx, lx, Ix, cx, vx, dx, Yx, qx, hx, nx, Zx, zx]), (0, Ux.useEffect)((() => {
        if (void 0 !== px) {
          var xx = Hx ? Hx.state.doc.toString() : "";
          if (Hx && px !== xx) {
            var gx = () => {
              Hx && px !== Hx.state.doc.toString() && Hx.dispatch({
                changes: {
                  from: 0,
                  to: Hx.state.doc.toString().length,
                  insert: px || ""
                },
                annotations: [vg.of(!0)]
              })
            };
            yx.current && !yx.current.isDone ? Dx.current = gx : gx()
          }
        }
      }), [px, Hx]), {
        state: ex,
        setState: Xx,
        view: Hx,
        setView: Bx,
        container: Tx,
        setContainer: Cx
      }
    }
    var qg = gx(1526),
      hg = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly", "root", "initialState"],
      ng = (0, Ux.forwardRef)(((xx, px) => {
        var {
          className: gx,
          value: bx = "",
          selection: Fx,
          extensions: fx = [],
          onChange: zx,
          onStatistics: kx,
          onCreateEditor: sx,
          onUpdate: ax,
          autoFocus: wx,
          theme: Nx = "light",
          height: lx,
          minHeight: Ix,
          maxHeight: cx,
          width: vx,
          minWidth: dx,
          maxWidth: Yx,
          basicSetup: qx,
          placeholder: hx,
          indentWithTab: nx,
          editable: ox,
          readOnly: Lx,
          root: Tx,
          initialState: Cx
        } = xx, Hx = (0, Px.e)(xx, hg), Bx = (0, Ux.useRef)(null), {
          state: ex,
          view: Xx,
          container: yx,
          setContainer: Dx
        } = Yg({
          root: Tx,
          value: bx,
          autoFocus: wx,
          theme: Nx,
          height: lx,
          minHeight: Ix,
          maxHeight: cx,
          width: vx,
          minWidth: dx,
          maxWidth: Yx,
          basicSetup: qx,
          placeholder: hx,
          indentWithTab: nx,
          editable: ox,
          readOnly: Lx,
          selection: Fx,
          onChange: zx,
          onStatistics: kx,
          onCreateEditor: sx,
          onUpdate: ax,
          extensions: fx,
          initialState: Cx
        });
        (0, Ux.useImperativeHandle)(px, (() => ({
          editor: Bx.current,
          state: ex,
          view: Xx
        })), [Bx, yx, ex, Xx]);
        var Jx = (0, Ux.useCallback)((xx => {
          Bx.current = xx, Dx(xx)
        }), [Dx]);
        if ("string" !== typeof bx) throw new Error("value must be typeof string but got " + typeof bx);
        var Qx = "string" === typeof Nx ? "cm-theme-" + Nx : "cm-theme";
        return (0, qg.jsx)("div", (0, Zx.c)({
          ref: Jx,
          className: Qx + (gx ? " " + gx : "")
        }, Hx))
      }));
    ng.displayName = "CodeMirror";
    const og = ng
  },
  56603: (xx, px, gx) => {
    function Zx() {
      var xx = arguments[0];
      "string" == typeof xx && (xx = document.createElement(xx));
      var px = 1,
        gx = arguments[1];
      if (gx && "object" == typeof gx && null == gx.nodeType && !Array.isArray(gx)) {
        for (var Zx in gx)
          if (Object.prototype.hasOwnProperty.call(gx, Zx)) {
            var Ux = gx[Zx];
            "string" == typeof Ux ? xx.setAttribute(Zx, Ux) : null != Ux && (xx[Zx] = Ux)
          } px++
      }
      for (; px < arguments.length; px++) Px(xx, arguments[px]);
      return xx
    }

    function Px(xx, px) {
      if ("string" == typeof px) xx.appendChild(document.createTextNode(px));
      else if (null == px);
      else if (null != px.nodeType) xx.appendChild(px);
      else {
        if (!Array.isArray(px)) throw new RangeError("Unsupported child node: " + px);
        for (var gx = 0; gx < px.length; gx++) Px(xx, px[gx])
      }
    }
    gx.d(px, {
      e: () => Zx
    })
  },
  56599: (xx, px, gx) => {
    gx.d(px, {
      b: () => bx
    });
    const Zx = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
      Px = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
      Ux = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
    class bx {
      constructor(xx, px) {
        this.rules = [];
        let {
          finish: gx
        } = px || {};

        function Zx(xx) {
          return /^@/.test(xx) ? [xx] : xx.split(/,\s*/)
        }

        function Px(xx, px, Ux, bx) {
          let Fx = [],
            fx = /^@(\w+)\b/.exec(xx[0]),
            zx = fx && "keyframes" == fx[1];
          if (fx && null == px) return Ux.push(xx[0] + ";");
          for (let gx in px) {
            let bx = px[gx];
            if (/&/.test(gx)) Px(gx.split(/,\s*/).map((px => xx.map((xx => px.replace(/&/, xx))))).reduce(((xx, px) => xx.concat(px))), bx, Ux);
            else if (bx && "object" == typeof bx) {
              if (!fx) throw new RangeError("The value of a property (" + gx + ") should be a primitive value.");
              Px(Zx(gx), bx, Fx, zx)
            } else null != bx && Fx.push(gx.replace(/_.*/, "").replace(/[A-Z]/g, (xx => "-" + xx.toLowerCase())) + ": " + bx + ";")
          }(Fx.length || zx) && Ux.push((!gx || fx || bx ? xx : xx.map(gx)).join(", ") + " {" + Fx.join(" ") + "}")
        }
        for (let Ux in xx) Px(Zx(Ux), xx[Ux], this.rules)
      }
      getRules() {
        return this.rules.join("\n")
      }
      static newName() {
        let xx = Ux[Zx] || 1;
        return Ux[Zx] = xx + 1, "\u037c" + xx.toString(36)
      }
      static mount(xx, px, gx) {
        let Zx = xx[Px],
          Ux = gx && gx.nonce;
        Zx ? Ux && Zx.setNonce(Ux) : Zx = new fx(xx, Ux), Zx.mount(Array.isArray(px) ? px : [px], xx)
      }
    }
    let Fx = new Map;
    class fx {
      constructor(xx, px) {
        let gx = xx.ownerDocument || xx,
          Zx = gx.defaultView;
        if (!xx.head && xx.adoptedStyleSheets && Zx.CSSStyleSheet) {
          let px = Fx.get(gx);
          if (px) return xx[Px] = px;
          this.sheet = new Zx.CSSStyleSheet, Fx.set(gx, this)
        } else this.styleTag = gx.createElement("style"), px && this.styleTag.setAttribute("nonce", px);
        this.modules = [], xx[Px] = this
      }
      mount(xx, px) {
        let gx = this.sheet,
          Zx = 0,
          Px = 0;
        for (let Ux = 0; Ux < xx.length; Ux++) {
          let px = xx[Ux],
            bx = this.modules.indexOf(px);
          if (bx < Px && bx > -1 && (this.modules.splice(bx, 1), Px--, bx = -1), -1 == bx) {
            if (this.modules.splice(Px++, 0, px), gx)
              for (let xx = 0; xx < px.rules.length; xx++) gx.insertRule(px.rules[xx], Zx++)
          } else {
            for (; Px < bx;) Zx += this.modules[Px++].rules.length;
            Zx += px.rules.length, Px++
          }
        }
        if (gx) px.adoptedStyleSheets.indexOf(this.sheet) < 0 && (px.adoptedStyleSheets = [this.sheet, ...px.adoptedStyleSheets]);
        else {
          let xx = "";
          for (let px = 0; px < this.modules.length; px++) xx += this.modules[px].getRules() + "\n";
          this.styleTag.textContent = xx;
          let gx = px.head || px;
          this.styleTag.parentNode != gx && gx.insertBefore(this.styleTag, gx.firstChild)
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