export const id = 628;
export const ids = [628];
export const modules = {
  54612: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => nL,
      e: () => lL,
      f: () => vL,
      g: () => kr,
      h: () => DL,
      j: () => Sr,
      l: () => yL
    });
    var pr = tr(54619),
      sr = tr(54622),
      Kr = tr(54641);
    class Cr {
      constructor(rr, Lr, tr, pr) {
        this.state = rr, this.pos = Lr, this.explicit = tr, this.view = pr, this.abortListeners = [], this.abortOnDocChange = !1
      }
      tokenBefore(rr) {
        let Lr = (0, Kr.lb)(this.state).resolveInner(this.pos, -1);
        for (; Lr && rr.indexOf(Lr.name) < 0;) Lr = Lr.parent;
        return Lr ? {
          from: Lr.from,
          to: this.pos,
          text: this.state.sliceDoc(Lr.from, this.pos),
          type: Lr.type
        } : null
      }
      matchBefore(rr) {
        let Lr = this.state.doc.lineAt(this.pos),
          tr = Math.max(Lr.from, this.pos - 250),
          pr = Lr.text.slice(tr - Lr.from, this.pos - Lr.from),
          sr = pr.search(yr(rr, !1));
        return sr < 0 ? null : {
          from: tr + sr,
          to: this.pos,
          text: pr.slice(sr)
        }
      }
      get aborted() {
        return null == this.abortListeners
      }
      addEventListener(rr, Lr, tr) {
        "abort" == rr && this.abortListeners && (this.abortListeners.push(Lr), tr && tr.onDocChange && (this.abortOnDocChange = !0))
      }
    }

    function br(rr) {
      let Lr = Object.keys(rr).join(""),
        tr = /\w/.test(Lr);
      return tr && (Lr = Lr.replace(/\w/g, "")), `[${tr?"\\w":""}${Lr.replace(/[^\w\s]/g,"\\$&")}]`
    }

    function kr(rr) {
      let Lr = rr.map((rr => "string" == typeof rr ? {
          label: rr
        } : rr)),
        [tr, pr] = Lr.every((rr => /^\w+$/.test(rr.label))) ? [/\w*$/, /\w+$/] : function(rr) {
          let Lr = Object.create(null),
            tr = Object.create(null);
          for (let {
              label: sr
            }
            of rr) {
            Lr[sr[0]] = !0;
            for (let rr = 1; rr < sr.length; rr++) tr[sr[rr]] = !0
          }
          let pr = br(Lr) + br(tr) + "*$";
          return [new RegExp("^" + pr), new RegExp(pr)]
        }(Lr);
      return rr => {
        let sr = rr.matchBefore(pr);
        return sr || rr.explicit ? {
          from: sr ? sr.from : rr.pos,
          options: Lr,
          validFor: tr
        } : null
      }
    }

    function Sr(rr, Lr) {
      return tr => {
        for (let Lr = (0, Kr.lb)(tr.state).resolveInner(tr.pos, -1); Lr; Lr = Lr.parent) {
          if (rr.indexOf(Lr.name) > -1) return null;
          if (Lr.type.isTop) break
        }
        return Lr(tr)
      }
    }
    class Rr {
      constructor(rr, Lr, tr, pr) {
        this.completion = rr, this.source = Lr, this.match = tr, this.score = pr
      }
    }

    function Nr(rr) {
      return rr.selection.main.from
    }

    function yr(rr, Lr) {
      var tr;
      let {
        source: pr
      } = rr, sr = Lr && "^" != pr[0], Kr = "$" != pr[pr.length - 1];
      return sr || Kr ? new RegExp(`${sr?"^":""}(?:${pr})${Kr?"$":""}`, null !== (tr = rr.flags) && void 0 !== tr ? tr : rr.ignoreCase ? "i" : "") : rr
    }
    const qr = pr.d.define();

    function Br(rr, Lr, tr, sr) {
      let {
        main: Kr
      } = rr.selection, Cr = tr - Kr.from, br = sr - Kr.from;
      return {
        ...rr.changeByRange((kr => {
          if (kr != Kr && tr != sr && rr.sliceDoc(kr.from + Cr, kr.from + br) != rr.sliceDoc(tr, sr)) return {
            range: kr
          };
          let Sr = rr.toText(Lr);
          return {
            changes: {
              from: kr.from + Cr,
              to: sr == Kr.from ? kr.to : kr.from + br,
              insert: Sr
            },
            range: pr.m.cursor(kr.from + Cr + Sr.length)
          }
        })),
        scrollIntoView: !0,
        userEvent: "input.complete"
      }
    }
    const ar = new WeakMap;

    function er(rr) {
      if (!Array.isArray(rr)) return rr;
      let Lr = ar.get(rr);
      return Lr || ar.set(rr, Lr = kr(rr)), Lr
    }
    const Zr = pr.F.define(),
      vr = pr.F.define();
    class wr {
      constructor(rr) {
        this.pattern = rr, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
        for (let Lr = 0; Lr < rr.length;) {
          let tr = (0, pr.P)(rr, Lr),
            sr = (0, pr.R)(tr);
          this.chars.push(tr);
          let Kr = rr.slice(Lr, Lr + sr),
            Cr = Kr.toUpperCase();
          this.folded.push((0, pr.P)(Cr == Kr ? Kr.toLowerCase() : Cr, 0)), Lr += sr
        }
        this.astral = rr.length != this.chars.length
      }
      ret(rr, Lr) {
        return this.score = rr, this.matched = Lr, this
      }
      match(rr) {
        if (0 == this.pattern.length) return this.ret(-100, []);
        if (rr.length < this.pattern.length) return null;
        let {
          chars: Lr,
          folded: tr,
          any: sr,
          precise: Kr,
          byWord: Cr
        } = this;
        if (1 == Lr.length) {
          let sr = (0, pr.P)(rr, 0),
            Kr = (0, pr.R)(sr),
            Cr = Kr == rr.length ? 0 : -100;
          if (sr == Lr[0]);
          else {
            if (sr != tr[0]) return null;
            Cr += -200
          }
          return this.ret(Cr, [0, Kr])
        }
        let br = rr.indexOf(this.pattern);
        if (0 == br) return this.ret(rr.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
        let kr = Lr.length,
          Sr = 0;
        if (br < 0) {
          for (let Kr = 0, Cr = Math.min(rr.length, 200); Kr < Cr && Sr < kr;) {
            let Cr = (0, pr.P)(rr, Kr);
            Cr != Lr[Sr] && Cr != tr[Sr] || (sr[Sr++] = Kr), Kr += (0, pr.R)(Cr)
          }
          if (Sr < kr) return null
        }
        let Rr = 0,
          Nr = 0,
          yr = !1,
          qr = 0,
          Br = -1,
          ar = -1,
          er = /[a-z]/.test(rr),
          Zr = !0;
        for (let vr = 0, wr = Math.min(rr.length, 200), xr = 0; vr < wr && Nr < kr;) {
          let sr = (0, pr.P)(rr, vr);
          br < 0 && (Rr < kr && sr == Lr[Rr] && (Kr[Rr++] = vr), qr < kr && (sr == Lr[qr] || sr == tr[qr] ? (0 == qr && (Br = vr), ar = vr + 1, qr++) : qr = 0));
          let Sr, wr = sr < 255 ? sr >= 48 && sr <= 57 || sr >= 97 && sr <= 122 ? 2 : sr >= 65 && sr <= 90 ? 1 : 0 : (Sr = (0, pr.bb)(sr)) != Sr.toLowerCase() ? 1 : Sr != Sr.toUpperCase() ? 2 : 0;
          (!vr || 1 == wr && er || 0 == xr && 0 != wr) && (Lr[Nr] == sr || tr[Nr] == sr && (yr = !0) ? Cr[Nr++] = vr : Cr.length && (Zr = !1)), xr = wr, vr += (0, pr.R)(sr)
        }
        return Nr == kr && 0 == Cr[0] && Zr ? this.result((yr ? -200 : 0) - 100, Cr, rr) : qr == kr && 0 == Br ? this.ret(-200 - rr.length + (ar == rr.length ? 0 : -100), [0, ar]) : br > -1 ? this.ret(-700 - rr.length, [br, br + this.pattern.length]) : qr == kr ? this.ret(-900 - rr.length, [Br, ar]) : Nr == kr ? this.result((yr ? -200 : 0) - 100 - 700 + (Zr ? 0 : -1100), Cr, rr) : 2 == Lr.length ? null : this.result((sr[0] ? -700 : 0) - 200 - 1100, sr, rr)
      }
      result(rr, Lr, tr) {
        let sr = [],
          Kr = 0;
        for (let Cr of Lr) {
          let rr = Cr + (this.astral ? (0, pr.R)((0, pr.P)(tr, Cr)) : 1);
          Kr && sr[Kr - 1] == Cr ? sr[Kr - 1] = rr : (sr[Kr++] = Cr, sr[Kr++] = rr)
        }
        return this.ret(rr - tr.length, sr)
      }
    }
    class xr {
      constructor(rr) {
        this.pattern = rr, this.matched = [], this.score = 0, this.folded = rr.toLowerCase()
      }
      match(rr) {
        if (rr.length < this.pattern.length) return null;
        let Lr = rr.slice(0, this.pattern.length),
          tr = Lr == this.pattern ? 0 : Lr.toLowerCase() == this.folded ? -200 : null;
        return null == tr ? null : (this.matched = [0, Lr.length], this.score = tr + (rr.length == this.pattern.length ? 0 : -100), this)
      }
    }
    const jr = pr.r.define({
      combine: rr => (0, pr.V)(rr, {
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
        positionInfo: cr,
        filterStrict: !1,
        compareCompletions: (rr, Lr) => (rr.sortText || rr.label).localeCompare(Lr.sortText || Lr.label),
        interactionDelay: 75,
        updateSyncTime: 100
      }, {
        defaultKeymap: (rr, Lr) => rr && Lr,
        closeOnBlur: (rr, Lr) => rr && Lr,
        icons: (rr, Lr) => rr && Lr,
        tooltipClass: (rr, Lr) => tr => gr(rr(tr), Lr(tr)),
        optionClass: (rr, Lr) => tr => gr(rr(tr), Lr(tr)),
        addToOptions: (rr, Lr) => rr.concat(Lr),
        filterStrict: (rr, Lr) => rr || Lr
      })
    });

    function gr(rr, Lr) {
      return rr ? Lr ? rr + " " + Lr : rr : Lr
    }

    function cr(rr, Lr, tr, pr, Kr, Cr) {
      let br, kr, Sr = rr.textDirection == sr.g.RTL,
        Rr = Sr,
        Nr = !1,
        yr = "top",
        qr = Lr.left - Kr.left,
        Br = Kr.right - Lr.right,
        ar = pr.right - pr.left,
        er = pr.bottom - pr.top;
      if (Rr && qr < Math.min(ar, Br) ? Rr = !1 : !Rr && Br < Math.min(ar, qr) && (Rr = !0), ar <= (Rr ? qr : Br)) br = Math.max(Kr.top, Math.min(tr.top, Kr.bottom - er)) - Lr.top, kr = Math.min(400, Rr ? qr : Br);
      else {
        Nr = !0, kr = Math.min(400, (Sr ? Lr.right : Kr.right - Lr.left) - 30);
        let rr = Kr.bottom - Lr.bottom;
        rr >= er || rr > Lr.top ? br = tr.bottom - Lr.top : (yr = "bottom", br = Lr.bottom - tr.top)
      }
      return {
        style: `${yr}: ${br/((Lr.bottom-Lr.top)/Cr.offsetHeight)}px; max-width: ${kr/((Lr.right-Lr.left)/Cr.offsetWidth)}px`,
        class: "cm-completionInfo-" + (Nr ? Sr ? "left-narrow" : "right-narrow" : Rr ? "left" : "right")
      }
    }
    const lr = pr.F.define();

    function fr(rr, Lr, tr) {
      if (rr <= tr) return {
        from: 0,
        to: rr
      };
      if (Lr < 0 && (Lr = 0), Lr <= rr >> 1) {
        let rr = Math.floor(Lr / tr);
        return {
          from: rr * tr,
          to: (rr + 1) * tr
        }
      }
      let pr = Math.floor((rr - Lr) / tr);
      return {
        from: rr - (pr + 1) * tr,
        to: rr - pr * tr
      }
    }
    class ur {
      constructor(rr, Lr, tr) {
        this.view = rr, this.stateField = Lr, this.applyCompletion = tr, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
          read: () => this.measureInfo(),
          write: rr => this.placeInfo(rr),
          key: this
        }, this.space = null, this.currentClass = "";
        let pr = rr.state.field(Lr),
          {
            options: sr,
            selected: Kr
          } = pr.open,
          Cr = rr.state.facet(jr);
        this.optionContent = function(rr) {
          let Lr = rr.addToOptions.slice();
          return rr.icons && Lr.push({
            render(rr) {
              let Lr = document.createElement("div");
              return Lr.classList.add("cm-completionIcon"), rr.type && Lr.classList.add(...rr.type.split(/\s+/g).map((rr => "cm-completionIcon-" + rr))), Lr.setAttribute("aria-hidden", "true"), Lr
            },
            position: 20
          }), Lr.push({
            render(rr, Lr, tr, pr) {
              let sr = document.createElement("span");
              sr.className = "cm-completionLabel";
              let Kr = rr.displayLabel || rr.label,
                Cr = 0;
              for (let br = 0; br < pr.length;) {
                let rr = pr[br++],
                  Lr = pr[br++];
                rr > Cr && sr.appendChild(document.createTextNode(Kr.slice(Cr, rr)));
                let tr = sr.appendChild(document.createElement("span"));
                tr.appendChild(document.createTextNode(Kr.slice(rr, Lr))), tr.className = "cm-completionMatchedText", Cr = Lr
              }
              return Cr < Kr.length && sr.appendChild(document.createTextNode(Kr.slice(Cr))), sr
            },
            position: 50
          }, {
            render(rr) {
              if (!rr.detail) return null;
              let Lr = document.createElement("span");
              return Lr.className = "cm-completionDetail", Lr.textContent = rr.detail, Lr
            },
            position: 80
          }), Lr.sort(((rr, Lr) => rr.position - Lr.position)).map((rr => rr.render))
        }(Cr), this.optionClass = Cr.optionClass, this.tooltipClass = Cr.tooltipClass, this.range = fr(sr.length, Kr, Cr.maxRenderedOptions), this.dom = document.createElement("div"), this.dom.className = "cm-tooltip-autocomplete", this.updateTooltipClass(rr.state), this.dom.addEventListener("mousedown", (tr => {
          let {
            options: pr
          } = rr.state.field(Lr).open;
          for (let Lr, sr = tr.target; sr && sr != this.dom; sr = sr.parentNode)
            if ("LI" == sr.nodeName && (Lr = /-(\d+)$/.exec(sr.id)) && +Lr[1] < pr.length) return this.applyCompletion(rr, pr[+Lr[1]]), void tr.preventDefault();
          if (tr.target == this.list) {
            let Lr = this.list.classList.contains("cm-completionListIncompleteTop") && tr.clientY < this.list.firstChild.getBoundingClientRect().top ? this.range.from - 1 : this.list.classList.contains("cm-completionListIncompleteBottom") && tr.clientY > this.list.lastChild.getBoundingClientRect().bottom ? this.range.to : null;
            null != Lr && (rr.dispatch({
              effects: lr.of(Lr)
            }), tr.preventDefault())
          }
        })), this.dom.addEventListener("focusout", (Lr => {
          let tr = rr.state.field(this.stateField, !1);
          tr && tr.tooltip && rr.state.facet(jr).closeOnBlur && Lr.relatedTarget != rr.contentDOM && rr.dispatch({
            effects: vr.of(null)
          })
        })), this.showOptions(sr, pr.id)
      }
      mount() {
        this.updateSel()
      }
      showOptions(rr, Lr) {
        this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(rr, Lr, this.range)), this.list.addEventListener("scroll", (() => {
          this.info && this.view.requestMeasure(this.placeInfoReq)
        }))
      }
      update(rr) {
        var Lr;
        let tr = rr.state.field(this.stateField),
          pr = rr.startState.field(this.stateField);
        if (this.updateTooltipClass(rr.state), tr != pr) {
          let {
            options: sr,
            selected: Kr,
            disabled: Cr
          } = tr.open;
          pr.open && pr.open.options == sr || (this.range = fr(sr.length, Kr, rr.state.facet(jr).maxRenderedOptions), this.showOptions(sr, tr.id)), this.updateSel(), Cr != (null === (Lr = pr.open) || void 0 === Lr ? void 0 : Lr.disabled) && this.dom.classList.toggle("cm-tooltip-autocomplete-disabled", !!Cr)
        }
      }
      updateTooltipClass(rr) {
        let Lr = this.tooltipClass(rr);
        if (Lr != this.currentClass) {
          for (let rr of this.currentClass.split(" ")) rr && this.dom.classList.remove(rr);
          for (let rr of Lr.split(" ")) rr && this.dom.classList.add(rr);
          this.currentClass = Lr
        }
      }
      positioned(rr) {
        this.space = rr, this.info && this.view.requestMeasure(this.placeInfoReq)
      }
      updateSel() {
        let rr = this.view.state.field(this.stateField),
          Lr = rr.open;
        (Lr.selected > -1 && Lr.selected < this.range.from || Lr.selected >= this.range.to) && (this.range = fr(Lr.options.length, Lr.selected, this.view.state.facet(jr).maxRenderedOptions), this.showOptions(Lr.options, rr.id));
        let tr = this.updateSelectedOption(Lr.selected);
        if (tr) {
          this.destroyInfo();
          let {
            completion: pr
          } = Lr.options[Lr.selected], {
            info: Kr
          } = pr;
          if (!Kr) return;
          let Cr = "string" === typeof Kr ? document.createTextNode(Kr) : Kr(pr);
          if (!Cr) return;
          "then" in Cr ? Cr.then((Lr => {
            Lr && this.view.state.field(this.stateField, !1) == rr && this.addInfoPane(Lr, pr)
          })).catch((rr => (0, sr.U)(this.view.state, rr, "completion info"))) : (this.addInfoPane(Cr, pr), tr.setAttribute("aria-describedby", this.info.id))
        }
      }
      addInfoPane(rr, Lr) {
        this.destroyInfo();
        let tr = this.info = document.createElement("div");
        if (tr.className = "cm-tooltip cm-completionInfo", tr.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != rr.nodeType) tr.appendChild(rr), this.infoDestroy = null;
        else {
          let {
            dom: Lr,
            destroy: pr
          } = rr;
          tr.appendChild(Lr), this.infoDestroy = pr || null
        }
        this.dom.appendChild(tr), this.view.requestMeasure(this.placeInfoReq)
      }
      updateSelectedOption(rr) {
        let Lr = null;
        for (let tr = this.list.firstChild, pr = this.range.from; tr; tr = tr.nextSibling, pr++) "LI" == tr.nodeName && tr.id ? pr == rr ? tr.hasAttribute("aria-selected") || (tr.setAttribute("aria-selected", "true"), Lr = tr) : tr.hasAttribute("aria-selected") && (tr.removeAttribute("aria-selected"), tr.removeAttribute("aria-describedby")) : pr--;
        return Lr && function(rr, Lr) {
          let tr = rr.getBoundingClientRect(),
            pr = Lr.getBoundingClientRect(),
            sr = tr.height / rr.offsetHeight;
          pr.top < tr.top ? rr.scrollTop -= (tr.top - pr.top) / sr : pr.bottom > tr.bottom && (rr.scrollTop += (pr.bottom - tr.bottom) / sr)
        }(this.list, Lr), Lr
      }
      measureInfo() {
        let rr = this.dom.querySelector("[aria-selected]");
        if (!rr || !this.info) return null;
        let Lr = this.dom.getBoundingClientRect(),
          tr = this.info.getBoundingClientRect(),
          pr = rr.getBoundingClientRect(),
          sr = this.space;
        if (!sr) {
          let rr = this.dom.ownerDocument.documentElement;
          sr = {
            left: 0,
            top: 0,
            right: rr.clientWidth,
            bottom: rr.clientHeight
          }
        }
        return pr.top > Math.min(sr.bottom, Lr.bottom) - 10 || pr.bottom < Math.max(sr.top, Lr.top) + 10 ? null : this.view.state.facet(jr).positionInfo(this.view, Lr, pr, tr, sr, this.dom)
      }
      placeInfo(rr) {
        this.info && (rr ? (rr.style && (this.info.style.cssText = rr.style), this.info.className = "cm-tooltip cm-completionInfo " + (rr.class || "")) : this.info.style.cssText = "top: -1e6px")
      }
      createListBox(rr, Lr, tr) {
        const pr = document.createElement("ul");
        pr.id = Lr, pr.setAttribute("role", "listbox"), pr.setAttribute("aria-expanded", "true"), pr.setAttribute("aria-label", this.view.state.phrase("Completions")), pr.addEventListener("mousedown", (rr => {
          rr.target == pr && rr.preventDefault()
        }));
        let sr = null;
        for (let Kr = tr.from; Kr < tr.to; Kr++) {
          let {
            completion: Cr,
            match: br
          } = rr[Kr], {
            section: kr
          } = Cr;
          if (kr) {
            let rr = "string" == typeof kr ? kr : kr.name;
            if (rr != sr && (Kr > tr.from || 0 == tr.from))
              if (sr = rr, "string" != typeof kr && kr.header) pr.appendChild(kr.header(kr));
              else {
                pr.appendChild(document.createElement("completion-section")).textContent = rr
              }
          }
          const Sr = pr.appendChild(document.createElement("li"));
          Sr.id = Lr + "-" + Kr, Sr.setAttribute("role", "option");
          let Rr = this.optionClass(Cr);
          Rr && (Sr.className = Rr);
          for (let rr of this.optionContent) {
            let Lr = rr(Cr, this.view.state, this.view, br);
            Lr && Sr.appendChild(Lr)
          }
        }
        return tr.from && pr.classList.add("cm-completionListIncompleteTop"), tr.to < rr.length && pr.classList.add("cm-completionListIncompleteBottom"), pr
      }
      destroyInfo() {
        this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
      }
      destroy() {
        this.destroyInfo()
      }
    }

    function Hr(rr, Lr) {
      return tr => new ur(tr, rr, Lr)
    }

    function Er(rr) {
      return 100 * (rr.boost || 0) + (rr.apply ? 10 : 0) + (rr.info ? 5 : 0) + (rr.type ? 1 : 0)
    }
    class Yr {
      constructor(rr, Lr, tr, pr, sr, Kr) {
        this.options = rr, this.attrs = Lr, this.tooltip = tr, this.timestamp = pr, this.selected = sr, this.disabled = Kr
      }
      setSelected(rr, Lr) {
        return rr == this.selected || rr >= this.options.length ? this : new Yr(this.options, Dr(Lr, rr), this.tooltip, this.timestamp, rr, this.disabled)
      }
      static build(rr, Lr, tr, pr, sr, Kr) {
        if (pr && !Kr && rr.some((rr => rr.isPending))) return pr.setDisabled();
        let Cr = function(rr, Lr) {
          let tr = [],
            pr = null,
            sr = null,
            Kr = rr => {
              tr.push(rr);
              let {
                section: Lr
              } = rr.completion;
              if (Lr) {
                pr || (pr = []);
                let rr = "string" == typeof Lr ? Lr : Lr.name;
                pr.some((Lr => Lr.name == rr)) || pr.push("string" == typeof Lr ? {
                  name: rr
                } : Lr)
              }
            },
            Cr = Lr.facet(jr);
          for (let Nr of rr)
            if (Nr.hasResult()) {
              let rr = Nr.result.getMatch;
              if (!1 === Nr.result.filter)
                for (let Lr of Nr.result.options) Kr(new Rr(Lr, Nr.source, rr ? rr(Lr) : [], 1e9 - tr.length));
              else {
                let tr, pr = Lr.sliceDoc(Nr.from, Nr.to),
                  br = Cr.filterStrict ? new xr(pr) : new wr(pr);
                for (let Lr of Nr.result.options)
                  if (tr = br.match(Lr.label)) {
                    let pr = Lr.displayLabel ? rr ? rr(Lr, tr.matched) : [] : tr.matched,
                      Cr = tr.score + (Lr.boost || 0);
                    if (Kr(new Rr(Lr, Nr.source, pr, Cr)), "object" == typeof Lr.section && "dynamic" === Lr.section.rank) {
                      let {
                        name: rr
                      } = Lr.section;
                      sr || (sr = Object.create(null)), sr[rr] = Math.max(Cr, sr[rr] || -1e9)
                    }
                  }
              }
            } if (pr) {
            let rr = Object.create(null),
              Lr = 0,
              Kr = (rr, Lr) => ("dynamic" === rr.rank && "dynamic" === Lr.rank ? sr[Lr.name] - sr[rr.name] : 0) || ("number" == typeof rr.rank ? rr.rank : 1e9) - ("number" == typeof Lr.rank ? Lr.rank : 1e9) || (rr.name < Lr.name ? -1 : 1);
            for (let tr of pr.sort(Kr)) Lr -= 1e5, rr[tr.name] = Lr;
            for (let pr of tr) {
              let {
                section: Lr
              } = pr.completion;
              Lr && (pr.score += rr["string" == typeof Lr ? Lr : Lr.name])
            }
          }
          let br = [],
            kr = null,
            Sr = Cr.compareCompletions;
          for (let Rr of tr.sort(((rr, Lr) => Lr.score - rr.score || Sr(rr.completion, Lr.completion)))) {
            let rr = Rr.completion;
            !kr || kr.label != rr.label || kr.detail != rr.detail || null != kr.type && null != rr.type && kr.type != rr.type || kr.apply != rr.apply || kr.boost != rr.boost ? br.push(Rr) : Er(Rr.completion) > Er(kr) && (br[br.length - 1] = Rr), kr = Rr.completion
          }
          return br
        }(rr, Lr);
        if (!Cr.length) return pr && rr.some((rr => rr.isPending)) ? pr.setDisabled() : null;
        let br = Lr.facet(jr).selectOnOpen ? 0 : -1;
        if (pr && pr.selected != br && -1 != pr.selected) {
          let rr = pr.options[pr.selected].completion;
          for (let Lr = 0; Lr < Cr.length; Lr++)
            if (Cr[Lr].completion == rr) {
              br = Lr;
              break
            }
        }
        return new Yr(Cr, Dr(tr, br), {
          pos: rr.reduce(((rr, Lr) => Lr.hasResult() ? Math.min(rr, Lr.from) : rr), 1e8),
          create: dr,
          above: sr.aboveCursor
        }, pr ? pr.timestamp : Date.now(), br, !1)
      }
      map(rr) {
        return new Yr(this.options, this.attrs, {
          ...this.tooltip,
          pos: rr.mapPos(this.tooltip.pos)
        }, this.timestamp, this.selected, this.disabled)
      }
      setDisabled() {
        return new Yr(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
      }
    }
    class Fr {
      constructor(rr, Lr, tr) {
        this.active = rr, this.id = Lr, this.open = tr
      }
      static start() {
        return new Fr(Tr, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
      }
      update(rr) {
        let {
          state: Lr
        } = rr, tr = Lr.facet(jr), pr = (tr.override || Lr.languageDataAt("autocomplete", Nr(Lr)).map(er)).map((Lr => (this.active.find((rr => rr.source == Lr)) || new Wr(Lr, this.active.some((rr => 0 != rr.state)) ? 1 : 0)).update(rr, tr)));
        pr.length == this.active.length && pr.every(((rr, Lr) => rr == this.active[Lr])) && (pr = this.active);
        let sr = this.open,
          Kr = rr.effects.some((rr => rr.is(or)));
        sr && rr.docChanged && (sr = sr.map(rr.changes)), rr.selection || pr.some((Lr => Lr.hasResult() && rr.changes.touchesRange(Lr.from, Lr.to))) || ! function(rr, Lr) {
          if (rr == Lr) return !0;
          for (let tr = 0, pr = 0;;) {
            for (; tr < rr.length && !rr[tr].hasResult();) tr++;
            for (; pr < Lr.length && !Lr[pr].hasResult();) pr++;
            let sr = tr == rr.length,
              Kr = pr == Lr.length;
            if (sr || Kr) return sr == Kr;
            if (rr[tr++].result != Lr[pr++].result) return !1
          }
        }(pr, this.active) || Kr ? sr = Yr.build(pr, Lr, this.id, sr, tr, Kr) : sr && sr.disabled && !pr.some((rr => rr.isPending)) && (sr = null), !sr && pr.every((rr => !rr.isPending)) && pr.some((rr => rr.hasResult())) && (pr = pr.map((rr => rr.hasResult() ? new Wr(rr.source, 0) : rr)));
        for (let Cr of rr.effects) Cr.is(lr) && (sr = sr && sr.setSelected(Cr.value, this.id));
        return pr == this.active && sr == this.open ? this : new Fr(pr, this.id, sr)
      }
      get tooltip() {
        return this.open ? this.open.tooltip : null
      }
      get attrs() {
        return this.open ? this.open.attrs : this.active.length ? ir : nr
      }
    }
    const ir = {
        "aria-autocomplete": "list"
      },
      nr = {};

    function Dr(rr, Lr) {
      let tr = {
        "aria-autocomplete": "list",
        "aria-haspopup": "listbox",
        "aria-controls": rr
      };
      return Lr > -1 && (tr["aria-activedescendant"] = rr + "-" + Lr), tr
    }
    const Tr = [];

    function Jr(rr, Lr) {
      if (rr.isUserEvent("input.complete")) {
        let tr = rr.annotation(qr);
        if (tr && Lr.activateOnCompletion(tr)) return 12
      }
      let tr = rr.isUserEvent("input.type");
      return tr && Lr.activateOnTyping ? 5 : tr ? 1 : rr.isUserEvent("delete.backward") ? 2 : rr.selection ? 8 : rr.docChanged ? 16 : 0
    }
    class Wr {
      constructor(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.source = rr, this.state = Lr, this.explicit = tr
      }
      hasResult() {
        return !1
      }
      get isPending() {
        return 1 == this.state
      }
      update(rr, Lr) {
        let tr = Jr(rr, Lr),
          pr = this;
        (8 & tr || 16 & tr && this.touches(rr)) && (pr = new Wr(pr.source, 0)), 4 & tr && 0 == pr.state && (pr = new Wr(this.source, 1)), pr = pr.updateFor(rr, tr);
        for (let sr of rr.effects)
          if (sr.is(Zr)) pr = new Wr(pr.source, 1, sr.value);
          else if (sr.is(vr)) pr = new Wr(pr.source, 0);
        else if (sr.is(or))
          for (let rr of sr.value) rr.source == pr.source && (pr = rr);
        return pr
      }
      updateFor(rr, Lr) {
        return this.map(rr.changes)
      }
      map(rr) {
        return this
      }
      touches(rr) {
        return rr.changes.touchesRange(Nr(rr.state))
      }
    }
    class Pr extends Wr {
      constructor(rr, Lr, tr, pr, sr, Kr) {
        super(rr, 3, Lr), this.limit = tr, this.result = pr, this.from = sr, this.to = Kr
      }
      hasResult() {
        return !0
      }
      updateFor(rr, Lr) {
        var tr;
        if (!(3 & Lr)) return this.map(rr.changes);
        let pr = this.result;
        pr.map && !rr.changes.empty && (pr = pr.map(pr, rr.changes));
        let sr = rr.changes.mapPos(this.from),
          Kr = rr.changes.mapPos(this.to, 1),
          br = Nr(rr.state);
        if (br > Kr || !pr || 2 & Lr && (Nr(rr.startState) == this.from || br < this.limit)) return new Wr(this.source, 4 & Lr ? 1 : 0);
        let kr = rr.changes.mapPos(this.limit);
        return function(rr, Lr, tr, pr) {
          if (!rr) return !1;
          let sr = Lr.sliceDoc(tr, pr);
          return "function" == typeof rr ? rr(sr, tr, pr, Lr) : yr(rr, !0).test(sr)
        }(pr.validFor, rr.state, sr, Kr) ? new Pr(this.source, this.explicit, kr, pr, sr, Kr) : pr.update && (pr = pr.update(pr, sr, Kr, new Cr(rr.state, br, !1))) ? new Pr(this.source, this.explicit, kr, pr, pr.from, null !== (tr = pr.to) && void 0 !== tr ? tr : Nr(rr.state)) : new Wr(this.source, 1, this.explicit)
      }
      map(rr) {
        if (rr.empty) return this;
        return (this.result.map ? this.result.map(this.result, rr) : this.result) ? new Pr(this.source, this.explicit, rr.mapPos(this.limit), this.result, rr.mapPos(this.from), rr.mapPos(this.to, 1)) : new Wr(this.source, 0)
      }
      touches(rr) {
        return rr.changes.touchesRange(this.from, this.to)
      }
    }
    const or = pr.F.define({
        map: (rr, Lr) => rr.map((rr => rr.map(Lr)))
      }),
      Or = pr.I.define({
        create: () => Fr.start(),
        update: (rr, Lr) => rr.update(Lr),
        provide: rr => [sr.gb.from(rr, (rr => rr.tooltip)), sr.j.contentAttributes.from(rr, (rr => rr.attrs))]
      });

    function Ar(rr, Lr) {
      const tr = Lr.completion.apply || Lr.completion.label;
      let pr = rr.state.field(Or).active.find((rr => rr.source == Lr.source));
      return pr instanceof Pr && ("string" == typeof tr ? rr.dispatch({
        ...Br(rr.state, tr, pr.from, pr.to),
        annotations: qr.of(Lr.completion)
      }) : tr(rr, Lr.completion, pr.from, pr.to), !0)
    }
    const dr = Hr(Or, Ar);

    function Ir(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
      return tr => {
        let pr = tr.state.field(Or, !1);
        if (!pr || !pr.open || pr.open.disabled || Date.now() - pr.open.timestamp < tr.state.facet(jr).interactionDelay) return !1;
        let Kr, Cr = 1;
        "page" == Lr && (Kr = (0, sr.z)(tr, pr.open.tooltip)) && (Cr = Math.max(2, Math.floor(Kr.dom.offsetHeight / Kr.dom.querySelector("li").offsetHeight) - 1));
        let {
          length: br
        } = pr.open.options, kr = pr.open.selected > -1 ? pr.open.selected + Cr * (rr ? 1 : -1) : rr ? 0 : br - 1;
        return kr < 0 ? kr = "page" == Lr ? 0 : br - 1 : kr >= br && (kr = "page" == Lr ? br - 1 : 0), tr.dispatch({
          effects: lr.of(kr)
        }), !0
      }
    }
    const Xr = rr => !!rr.state.field(Or, !1) && (rr.dispatch({
      effects: Zr.of(!0)
    }), !0);
    class Mr {
      constructor(rr, Lr) {
        this.active = rr, this.context = Lr, this.time = Date.now(), this.updates = [], this.done = void 0
      }
    }
    const hr = sr.n.fromClass(class {
        constructor(rr) {
          this.view = rr, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
          for (let Lr of rr.state.field(Or).active) Lr.isPending && this.startQuery(Lr)
        }
        update(rr) {
          let Lr = rr.state.field(Or),
            tr = rr.state.facet(jr);
          if (!rr.selectionSet && !rr.docChanged && rr.startState.field(Or) == Lr) return;
          let pr = rr.transactions.some((rr => {
            let Lr = Jr(rr, tr);
            return 8 & Lr || (rr.selection || rr.docChanged) && !(3 & Lr)
          }));
          for (let br = 0; br < this.running.length; br++) {
            let Lr = this.running[br];
            if (pr || Lr.context.abortOnDocChange && rr.docChanged || Lr.updates.length + rr.transactions.length > 50 && Date.now() - Lr.time > 1e3) {
              for (let rr of Lr.context.abortListeners) try {
                rr()
              } catch (Cr) {
                (0, sr.U)(this.view.state, Cr)
              }
              Lr.context.abortListeners = null, this.running.splice(br--, 1)
            } else Lr.updates.push(...rr.transactions)
          }
          this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), rr.transactions.some((rr => rr.effects.some((rr => rr.is(Zr))))) && (this.pendingStart = !0);
          let Kr = this.pendingStart ? 50 : tr.activateOnTypingDelay;
          if (this.debounceUpdate = Lr.active.some((rr => rr.isPending && !this.running.some((Lr => Lr.active.source == rr.source)))) ? setTimeout((() => this.startUpdate()), Kr) : -1, 0 != this.composing)
            for (let sr of rr.transactions) sr.isUserEvent("input.type") ? this.composing = 2 : 2 == this.composing && sr.selection && (this.composing = 3)
        }
        startUpdate() {
          this.debounceUpdate = -1, this.pendingStart = !1;
          let {
            state: rr
          } = this.view, Lr = rr.field(Or);
          for (let tr of Lr.active) tr.isPending && !this.running.some((rr => rr.active.source == tr.source)) && this.startQuery(tr);
          this.running.length && Lr.open && Lr.open.disabled && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(jr).updateSyncTime))
        }
        startQuery(rr) {
          let {
            state: Lr
          } = this.view, tr = Nr(Lr), pr = new Cr(Lr, tr, rr.explicit, this.view), Kr = new Mr(rr, pr);
          this.running.push(Kr), Promise.resolve(rr.source(pr)).then((rr => {
            Kr.context.aborted || (Kr.done = rr || null, this.scheduleAccept())
          }), (rr => {
            this.view.dispatch({
              effects: vr.of(null)
            }), (0, sr.U)(this.view.state, rr)
          }))
        }
        scheduleAccept() {
          this.running.every((rr => void 0 !== rr.done)) ? this.accept() : this.debounceAccept < 0 && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(jr).updateSyncTime))
        }
        accept() {
          var rr;
          this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
          let Lr = [],
            tr = this.view.state.facet(jr),
            pr = this.view.state.field(Or);
          for (let sr = 0; sr < this.running.length; sr++) {
            let Kr = this.running[sr];
            if (void 0 === Kr.done) continue;
            if (this.running.splice(sr--, 1), Kr.done) {
              let pr = Nr(Kr.updates.length ? Kr.updates[0].startState : this.view.state),
                sr = Math.min(pr, Kr.done.from + (Kr.active.explicit ? 0 : 1)),
                Cr = new Pr(Kr.active.source, Kr.active.explicit, sr, Kr.done, Kr.done.from, null !== (rr = Kr.done.to) && void 0 !== rr ? rr : pr);
              for (let rr of Kr.updates) Cr = Cr.update(rr, tr);
              if (Cr.hasResult()) {
                Lr.push(Cr);
                continue
              }
            }
            let Cr = pr.active.find((rr => rr.source == Kr.active.source));
            if (Cr && Cr.isPending)
              if (null == Kr.done) {
                let rr = new Wr(Kr.active.source, 0);
                for (let Lr of Kr.updates) rr = rr.update(Lr, tr);
                rr.isPending || Lr.push(rr)
              } else this.startQuery(Cr)
          }(Lr.length || pr.open && pr.open.disabled) && this.view.dispatch({
            effects: or.of(Lr)
          })
        }
      }, {
        eventHandlers: {
          blur(rr) {
            let Lr = this.view.state.field(Or, !1);
            if (Lr && Lr.tooltip && this.view.state.facet(jr).closeOnBlur) {
              let tr = Lr.open && (0, sr.z)(this.view, Lr.open.tooltip);
              tr && tr.dom.contains(rr.relatedTarget) || setTimeout((() => this.view.dispatch({
                effects: vr.of(null)
              })), 10)
            }
          },
          compositionstart() {
            this.composing = 1
          },
          compositionend() {
            3 == this.composing && setTimeout((() => this.view.dispatch({
              effects: Zr.of(!1)
            })), 20), this.composing = 0
          }
        }
      }),
      mr = "object" == typeof navigator && /Win/.test(navigator.platform),
      Gr = pr.u.highest(sr.j.domEventHandlers({
        keydown(rr, Lr) {
          let tr = Lr.state.field(Or, !1);
          if (!tr || !tr.open || tr.open.disabled || tr.open.selected < 0 || rr.key.length > 1 || rr.ctrlKey && (!mr || !rr.altKey) || rr.metaKey) return !1;
          let pr = tr.open.options[tr.open.selected],
            sr = tr.active.find((rr => rr.source == pr.source)),
            Kr = pr.completion.commitCharacters || sr.result.commitCharacters;
          return Kr && Kr.indexOf(rr.key) > -1 && Ar(Lr, pr), !1
        }
      })),
      Qr = sr.j.baseTheme({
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
    class Vr {
      constructor(rr, Lr, tr, pr) {
        this.field = rr, this.line = Lr, this.from = tr, this.to = pr
      }
    }
    class zr {
      constructor(rr, Lr, tr) {
        this.field = rr, this.from = Lr, this.to = tr
      }
      map(rr) {
        let Lr = rr.mapPos(this.from, -1, pr.s.TrackDel),
          tr = rr.mapPos(this.to, 1, pr.s.TrackDel);
        return null == Lr || null == tr ? null : new zr(this.field, Lr, tr)
      }
    }
    class Ur {
      constructor(rr, Lr) {
        this.lines = rr, this.fieldPositions = Lr
      }
      instantiate(rr, Lr) {
        let tr = [],
          pr = [Lr],
          sr = rr.doc.lineAt(Lr),
          Cr = /^\s*/.exec(sr.text)[0];
        for (let kr of this.lines) {
          if (tr.length) {
            let tr = Cr,
              sr = /^\t*/.exec(kr)[0].length;
            for (let Lr = 0; Lr < sr; Lr++) tr += rr.facet(Kr.ab);
            pr.push(Lr + tr.length - sr), kr = tr + kr.slice(sr)
          }
          tr.push(kr), Lr += kr.length + 1
        }
        let br = this.fieldPositions.map((rr => new zr(rr.field, pr[rr.line] + rr.from, pr[rr.line] + rr.to)));
        return {
          text: tr,
          Ye: br
        }
      }
      static parse(rr) {
        let Lr, tr = [],
          pr = [],
          sr = [];
        for (let Kr of rr.split(/\r\n?|\n/)) {
          for (; Lr = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(Kr);) {
            let rr = Lr[1] ? +Lr[1] : null,
              Cr = Lr[2] || Lr[3] || "",
              br = -1,
              kr = Cr.replace(/\\[{}]/g, (rr => rr[1]));
            for (let Lr = 0; Lr < tr.length; Lr++)(null != rr ? tr[Lr].seq == rr : kr && tr[Lr].name == kr) && (br = Lr);
            if (br < 0) {
              let Lr = 0;
              for (; Lr < tr.length && (null == rr || null != tr[Lr].seq && tr[Lr].seq < rr);) Lr++;
              tr.splice(Lr, 0, {
                seq: rr,
                name: kr
              }), br = Lr;
              for (let rr of sr) rr.field >= br && rr.field++
            }
            for (let tr of sr)
              if (tr.line == pr.length && tr.from > Lr.index) {
                let rr = Lr[2] ? 3 + (Lr[1] || "").length : 2;
                tr.from -= rr, tr.to -= rr
              } sr.push(new Vr(br, pr.length, Lr.index, Lr.index + kr.length)), Kr = Kr.slice(0, Lr.index) + Cr + Kr.slice(Lr.index + Lr[0].length)
          }
          Kr = Kr.replace(/\\([{}])/g, ((rr, Lr, tr) => {
            for (let Kr of sr) Kr.line == pr.length && Kr.from > tr && (Kr.from--, Kr.to--);
            return Lr
          })), pr.push(Kr)
        }
        return new Ur(pr, sr)
      }
    }
    let rL = sr.d.widget({
        widget: new class extends sr.p {
          toDOM() {
            let rr = document.createElement("span");
            return rr.className = "cm-snippetFieldPosition", rr
          }
          ignoreEvent() {
            return !1
          }
        }
      }),
      LL = sr.d.mark({
        class: "cm-snippetField"
      });
    class tL {
      constructor(rr, Lr) {
        this.Ye = rr, this.active = Lr, this.deco = sr.d.set(rr.map((rr => (rr.from == rr.to ? rL : LL).range(rr.from, rr.to))), !0)
      }
      map(rr) {
        let Lr = [];
        for (let tr of this.Ye) {
          let pr = tr.map(rr);
          if (!pr) return null;
          Lr.push(pr)
        }
        return new tL(Lr, this.active)
      }
      selectionInsideField(rr) {
        return rr.Ye.every((rr => this.Ye.some((Lr => Lr.field == this.active && Lr.from <= rr.from && Lr.to >= rr.to))))
      }
    }
    const pL = pr.F.define({
        map: (rr, Lr) => rr && rr.map(Lr)
      }),
      sL = pr.F.define(),
      KL = pr.I.define({
        create: () => null,
        update(rr, Lr) {
          for (let tr of Lr.effects) {
            if (tr.is(pL)) return tr.value;
            if (tr.is(sL) && rr) return new tL(rr.Ye, tr.value)
          }
          return rr && Lr.docChanged && (rr = rr.map(Lr.changes)), rr && Lr.selection && !rr.selectionInsideField(Lr.selection) && (rr = null), rr
        },
        provide: rr => sr.j.fL.from(rr, (rr => rr ? rr.deco : sr.d.none))
      });

    function CL(rr, Lr) {
      return pr.m.create(rr.filter((rr => rr.field == Lr)).map((rr => pr.m.range(rr.from, rr.to))))
    }

    function bL(rr) {
      let Lr = Ur.parse(rr);
      return (rr, tr, sr, Kr) => {
        let {
          text: Cr,
          Ye: br
        } = Lr.instantiate(rr.state, sr), {
          main: kr
        } = rr.state.selection, Sr = {
          changes: {
            from: sr,
            to: Kr == kr.from ? kr.to : Kr,
            insert: pr.K.of(Cr)
          },
          scrollIntoView: !0,
          annotations: tr ? [qr.of(tr), pr.L.userEvent.of("input.complete")] : void 0
        };
        if (br.length && (Sr.selection = CL(br, 0)), br.some((rr => rr.field > 0))) {
          let Lr = new tL(br, 0),
            tr = Sr.effects = [pL.of(Lr)];
          void 0 === rr.state.field(KL, !1) && tr.push(pr.F.appendConfig.of([KL, NL, qL, Qr]))
        }
        rr.dispatch(rr.state.update(Sr))
      }
    }

    function kL(rr) {
      return Lr => {
        let {
          state: tr,
          dispatch: pr
        } = Lr, sr = tr.field(KL, !1);
        if (!sr || rr < 0 && 0 == sr.active) return !1;
        let Kr = sr.active + rr,
          Cr = rr > 0 && !sr.Ye.some((Lr => Lr.field == Kr + rr));
        return pr(tr.update({
          selection: CL(sr.Ye, Kr),
          effects: pL.of(Cr ? null : new tL(sr.Ye, Kr)),
          scrollIntoView: !0
        })), !0
      }
    }
    const SL = [{
        key: "Tab",
        run: kL(1),
        shift: kL(-1)
      }, {
        key: "Escape",
        run: rr => {
          let {
            state: Lr,
            dispatch: tr
          } = rr;
          return !!Lr.field(KL, !1) && (tr(Lr.update({
            effects: pL.of(null)
          })), !0)
        }
      }],
      RL = pr.r.define({
        combine: rr => rr.length ? rr[0] : SL
      }),
      NL = pr.u.highest(sr.P.compute([RL], (rr => rr.facet(RL))));

    function yL(rr, Lr) {
      return {
        ...Lr,
        apply: bL(rr)
      }
    }
    const qL = sr.j.domEventHandlers({
      mousedown(rr, Lr) {
        let tr, pr = Lr.state.field(KL, !1);
        if (!pr || null == (tr = Lr.posAtCoords({
            x: rr.clientX,
            y: rr.clientY
          }))) return !1;
        let sr = pr.Ye.find((rr => rr.from <= tr && rr.to >= tr));
        return !(!sr || sr.field == pr.active) && (Lr.dispatch({
          selection: CL(pr.Ye, sr.field),
          effects: pL.of(pr.Ye.some((rr => rr.field > sr.field)) ? new tL(pr.Ye, sr.field) : null),
          scrollIntoView: !0
        }), !0)
      }
    });
    const BL = {
        brackets: ["(", "[", "{", "'", '"'],
        before: ")]}:;>",
        stringPrefixes: []
      },
      aL = pr.F.define({
        map(rr, Lr) {
          let tr = Lr.mapPos(rr, -1, pr.s.TrackAfter);
          return null == tr ? void 0 : tr
        }
      }),
      eL = new class extends pr.B {};
    eL.startSide = 1, eL.endSide = -1;
    const ZL = pr.I.define({
      create: () => pr.x.empty,
      update(rr, Lr) {
        if (rr = rr.map(Lr.changes), Lr.selection) {
          let tr = Lr.state.doc.lineAt(Lr.selection.main.head);
          rr = rr.update({
            filter: rr => rr >= tr.from && rr <= tr.to
          })
        }
        for (let tr of Lr.effects) tr.is(aL) && (rr = rr.update({
          add: [eL.range(tr.value, tr.value + 1)]
        }));
        return rr
      }
    });

    function vL() {
      return [cL, ZL]
    }
    const wL = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";

    function xL(rr) {
      for (let Lr = 0; Lr < 16; Lr += 2)
        if (wL.charCodeAt(Lr) == rr) return wL.charAt(Lr + 1);
      return (0, pr.bb)(rr < 128 ? rr : rr + 1)
    }

    function jL(rr, Lr) {
      return rr.languageDataAt("closeBrackets", Lr)[0] || BL
    }
    const gL = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      cL = sr.j.inputHandler.of(((rr, Lr, tr, sr) => {
        if ((gL ? rr.composing : rr.compositionStarted) || rr.state.readOnly) return !1;
        let Kr = rr.state.selection.main;
        if (sr.length > 2 || 2 == sr.length && 1 == (0, pr.R)((0, pr.P)(sr, 0)) || Lr != Kr.from || tr != Kr.to) return !1;
        let Cr = function(rr, Lr) {
          let tr = jL(rr, rr.selection.main.head),
            sr = tr.brackets || BL.brackets;
          for (let Kr of sr) {
            let Cr = xL((0, pr.P)(Kr, 0));
            if (Lr == Kr) return Cr == Kr ? YL(rr, Kr, sr.indexOf(Kr + Kr + Kr) > -1, tr) : HL(rr, Kr, Cr, tr.before || BL.before);
            if (Lr == Cr && fL(rr, rr.selection.main.from)) return EL(rr, Kr, Cr)
          }
          return null
        }(rr.state, sr);
        return !!Cr && (rr.dispatch(Cr), !0)
      })),
      lL = [{
        key: "Backspace",
        run: rr => {
          let {
            state: Lr,
            dispatch: tr
          } = rr;
          if (Lr.readOnly) return !1;
          let sr = jL(Lr, Lr.selection.main.head).brackets || BL.brackets,
            Kr = null,
            Cr = Lr.changeByRange((rr => {
              if (rr.empty) {
                let tr = function(rr, Lr) {
                  let tr = rr.sliceString(Lr - 2, Lr);
                  return (0, pr.R)((0, pr.P)(tr, 0)) == tr.length ? tr : tr.slice(1)
                }(Lr.doc, rr.head);
                for (let Kr of sr)
                  if (Kr == tr && uL(Lr.doc, rr.head) == xL((0, pr.P)(Kr, 0))) return {
                    changes: {
                      from: rr.head - Kr.length,
                      to: rr.head + Kr.length
                    },
                    range: pr.m.cursor(rr.head - Kr.length)
                  }
              }
              return {
                range: Kr = rr
              }
            }));
          return Kr || tr(Lr.update(Cr, {
            scrollIntoView: !0,
            userEvent: "delete.backward"
          })), !Kr
        }
      }];

    function fL(rr, Lr) {
      let tr = !1;
      return rr.field(ZL).between(0, rr.doc.length, (rr => {
        rr == Lr && (tr = !0)
      })), tr
    }

    function uL(rr, Lr) {
      let tr = rr.sliceString(Lr, Lr + 2);
      return tr.slice(0, (0, pr.R)((0, pr.P)(tr, 0)))
    }

    function HL(rr, Lr, tr, sr) {
      let Kr = null,
        Cr = rr.changeByRange((Cr => {
          if (!Cr.empty) return {
            changes: [{
              insert: Lr,
              from: Cr.from
            }, {
              insert: tr,
              from: Cr.to
            }],
            effects: aL.of(Cr.to + Lr.length),
            range: pr.m.range(Cr.anchor + Lr.length, Cr.head + Lr.length)
          };
          let br = uL(rr.doc, Cr.head);
          return !br || /\s/.test(br) || sr.indexOf(br) > -1 ? {
            changes: {
              insert: Lr + tr,
              from: Cr.head
            },
            effects: aL.of(Cr.head + Lr.length),
            range: pr.m.cursor(Cr.head + Lr.length)
          } : {
            range: Kr = Cr
          }
        }));
      return Kr ? null : rr.update(Cr, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function EL(rr, Lr, tr) {
      let sr = null,
        Kr = rr.changeByRange((Lr => Lr.empty && uL(rr.doc, Lr.head) == tr ? {
          changes: {
            from: Lr.head,
            to: Lr.head + tr.length,
            insert: tr
          },
          range: pr.m.cursor(Lr.head + tr.length)
        } : sr = {
          range: Lr
        }));
      return sr ? null : rr.update(Kr, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function YL(rr, Lr, tr, sr) {
      let Cr = sr.stringPrefixes || BL.stringPrefixes,
        br = null,
        kr = rr.changeByRange((sr => {
          if (!sr.empty) return {
            changes: [{
              insert: Lr,
              from: sr.from
            }, {
              insert: Lr,
              from: sr.to
            }],
            effects: aL.of(sr.to + Lr.length),
            range: pr.m.range(sr.anchor + Lr.length, sr.head + Lr.length)
          };
          let kr, Sr = sr.head,
            Rr = uL(rr.doc, Sr);
          if (Rr == Lr) {
            if (FL(rr, Sr)) return {
              changes: {
                insert: Lr + Lr,
                from: Sr
              },
              effects: aL.of(Sr + Lr.length),
              range: pr.m.cursor(Sr + Lr.length)
            };
            if (fL(rr, Sr)) {
              let sr = tr && rr.sliceDoc(Sr, Sr + 3 * Lr.length) == Lr + Lr + Lr ? Lr + Lr + Lr : Lr;
              return {
                changes: {
                  from: Sr,
                  to: Sr + sr.length,
                  insert: sr
                },
                range: pr.m.cursor(Sr + sr.length)
              }
            }
          } else {
            if (tr && rr.sliceDoc(Sr - 2 * Lr.length, Sr) == Lr + Lr && (kr = iL(rr, Sr - 2 * Lr.length, Cr)) > -1 && FL(rr, kr)) return {
              changes: {
                insert: Lr + Lr + Lr + Lr,
                from: Sr
              },
              effects: aL.of(Sr + Lr.length),
              range: pr.m.cursor(Sr + Lr.length)
            };
            if (rr.charCategorizer(Sr)(Rr) != pr.k.Word && iL(rr, Sr, Cr) > -1 && ! function(rr, Lr, tr, pr) {
                let sr = (0, Kr.lb)(rr).resolveInner(Lr, -1),
                  Cr = pr.reduce(((rr, Lr) => Math.max(rr, Lr.length)), 0);
                for (let Kr = 0; Kr < 5; Kr++) {
                  let Kr = rr.sliceDoc(sr.from, Math.min(sr.to, sr.from + tr.length + Cr)),
                    br = Kr.indexOf(tr);
                  if (!br || br > -1 && pr.indexOf(Kr.slice(0, br)) > -1) {
                    let Lr = sr.firstChild;
                    for (; Lr && Lr.from == sr.from && Lr.to - Lr.from > tr.length + br;) {
                      if (rr.sliceDoc(Lr.to - tr.length, Lr.to) == tr) return !1;
                      Lr = Lr.firstChild
                    }
                    return !0
                  }
                  let kr = sr.to == Lr && sr.parent;
                  if (!kr) break;
                  sr = kr
                }
                return !1
              }(rr, Sr, Lr, Cr)) return {
              changes: {
                insert: Lr + Lr,
                from: Sr
              },
              effects: aL.of(Sr + Lr.length),
              range: pr.m.cursor(Sr + Lr.length)
            }
          }
          return {
            range: br = sr
          }
        }));
      return br ? null : rr.update(kr, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function FL(rr, Lr) {
      let tr = (0, Kr.lb)(rr).resolveInner(Lr + 1);
      return tr.parent && tr.from == Lr
    }

    function iL(rr, Lr, tr) {
      let sr = rr.charCategorizer(Lr);
      if (sr(rr.sliceDoc(Lr - 1, Lr)) != pr.k.Word) return Lr;
      for (let Kr of tr) {
        let tr = Lr - Kr.length;
        if (rr.sliceDoc(tr, Lr) == Kr && sr(rr.sliceDoc(tr - 1, tr)) != pr.k.Word) return tr
      }
      return -1
    }

    function nL() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Gr, Or, jr.of(rr), hr, TL, Qr]
    }
    const DL = [{
        key: "Ctrl-Space",
        run: Xr
      }, {
        mac: "Alt-`",
        run: Xr
      }, {
        mac: "Alt-i",
        run: Xr
      }, {
        key: "Escape",
        run: rr => {
          let Lr = rr.state.field(Or, !1);
          return !(!Lr || !Lr.active.some((rr => 0 != rr.state))) && (rr.dispatch({
            effects: vr.of(null)
          }), !0)
        }
      }, {
        key: "ArrowDown",
        run: Ir(!0)
      }, {
        key: "ArrowUp",
        run: Ir(!1)
      }, {
        key: "PageDown",
        run: Ir(!0, "page")
      }, {
        key: "PageUp",
        run: Ir(!1, "page")
      }, {
        key: "Enter",
        run: rr => {
          let Lr = rr.state.field(Or, !1);
          return !(rr.state.readOnly || !Lr || !Lr.open || Lr.open.selected < 0 || Lr.open.disabled || Date.now() - Lr.open.timestamp < rr.state.facet(jr).interactionDelay) && Ar(rr, Lr.open.options[Lr.open.selected])
        }
      }],
      TL = pr.u.highest(sr.P.computeN([jr], (rr => rr.facet(jr).defaultKeymap ? [DL] : [])))
  },
  54757: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Sr,
      e: () => yr,
      g: () => Rr,
      i: () => Nr
    });
    var pr = tr(54619);
    class sr {
      constructor(rr, Lr, tr, pr) {
        this.origin = rr, this.changes = Lr, this.effects = tr, this.clientID = pr
      }
    }
    class Kr {
      constructor(rr, Lr) {
        this.version = rr, this.unconfirmed = Lr
      }
    }
    const Cr = pr.r.define({
        combine(rr) {
          let Lr = (0, pr.V)(rr, {
            startVersion: 0,
            clientID: null,
            sharedEffects: () => []
          }, {
            generatedID: rr => rr
          });
          return null == Lr.clientID && (Lr.clientID = rr.length && rr[0].generatedID || ""), Lr
        }
      }),
      br = pr.d.define(),
      kr = pr.I.define({
        create: rr => new Kr(rr.facet(Cr).startVersion, []),
        update(rr, Lr) {
          let tr = Lr.annotation(br);
          if (tr) return tr;
          let {
            sharedEffects: pr,
            clientID: kr
          } = Lr.startState.facet(Cr), Sr = pr(Lr);
          return Sr.length || !Lr.changes.empty ? new Kr(rr.version, rr.unconfirmed.concat(new sr(Lr, Lr.changes, Sr, kr))) : rr
        }
      });

    function Sr() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [kr, Cr.of(Object.assign({
        generatedID: Math.floor(1e9 * Math.random()).toString(36)
      }, rr))]
    }

    function Rr(rr, Lr) {
      let {
        version: tr,
        unconfirmed: Sr
      } = rr.field(kr), {
        clientID: Rr
      } = rr.facet(Cr);
      tr += Lr.length;
      let Nr = [],
        yr = null,
        qr = 0;
      for (let sr of Lr) {
        let rr = qr < Sr.length ? Sr[qr] : null;
        rr && rr.clientID == sr.clientID ? (yr && (yr = yr.map(rr.changes, !0)), Nr = pr.F.mapEffects(Nr, sr.changes), qr++) : (Nr = pr.F.mapEffects(Nr, sr.changes), sr.effects && (Nr = Nr.concat(sr.effects)), yr = yr ? yr.compose(sr.changes) : sr.changes)
      }
      if (qr && (Sr = Sr.slice(qr)), Sr.length && (yr && (Sr = Sr.map((rr => {
          let Lr = rr.changes.map(yr);
          return yr = yr.map(rr.changes, !0), new sr(rr.origin, Lr, pr.F.mapEffects(rr.effects, yr), Rr)
        }))), Nr.length)) {
        let rr = Sr.reduce(((rr, Lr) => rr.compose(Lr.changes)), pr.ChangeSet.empty(Sr[0].changes.length));
        Nr = pr.F.mapEffects(Nr, rr)
      }
      return yr ? rr.update({
        changes: yr,
        effects: Nr,
        annotations: [pr.L.addToHistory.of(!1), pr.L.remote.of(!0), br.of(new Kr(tr, Sr))],
        filter: !1
      }) : rr.update({
        annotations: [br.of(new Kr(tr, Sr))]
      })
    }

    function Nr(rr) {
      return rr.field(kr).unconfirmed
    }

    function yr(rr) {
      return rr.field(kr).version
    }
  },
  54658: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => aL
    });
    var pr = tr(54647);
    class sr {
      constructor(rr, Lr, tr, pr, sr, Kr, Cr, br, kr) {
        let Sr = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          Rr = arguments.length > 10 ? arguments[10] : void 0;
        this.p = rr, this.stack = Lr, this.state = tr, this.reducePos = pr, this.pos = sr, this.score = Kr, this.buffer = Cr, this.bufferBase = br, this.curContext = kr, this.lookAhead = Sr, this.parent = Rr
      }
      toString() {
        return `[${this.stack.filter(((rr,Lr)=>Lr%3==0)).concat(this.state)}]@${this.pos}${this.score?"!"+this.score:""}`
      }
      static start(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          pr = rr.parser.context;
        return new sr(rr, [], Lr, tr, tr, 0, [], 0, pr ? new Kr(pr, pr.start) : null, 0, null)
      }
      get context() {
        return this.curContext ? this.curContext.context : null
      }
      pushState(rr, Lr) {
        this.stack.push(this.state, Lr, this.bufferBase + this.buffer.length), this.state = rr
      }
      reduce(rr) {
        var Lr;
        let tr = rr >> 19,
          pr = 65535 & rr,
          {
            parser: sr
          } = this.p,
          Kr = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos),
          Cr = sr.dynamicPrecedence(pr);
        if (Cr && (this.score += Cr), 0 == tr) return this.pushState(sr.getGoto(this.state, pr, !0), this.reducePos), pr < sr.minRepeatTerm && this.storeNode(pr, this.reducePos, this.reducePos, Kr ? 8 : 4, !0), void this.reduceContext(pr, this.reducePos);
        let br = this.stack.length - 3 * (tr - 1) - (262144 & rr ? 6 : 0),
          kr = br ? this.stack[br - 2] : this.p.Ye[0].from,
          Sr = this.reducePos - kr;
        Sr >= 2e3 && !(null === (Lr = this.p.parser.nodeSet.types[pr]) || void 0 === Lr ? void 0 : Lr.isAnonymous) && (kr == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = Sr) : this.p.lastBigReductionSize < Sr && (this.p.bigReductionCount = 1, this.p.lastBigReductionStart = kr, this.p.lastBigReductionSize = Sr));
        let Rr = br ? this.stack[br - 1] : 0,
          Nr = this.bufferBase + this.buffer.length - Rr;
        if (pr < sr.minRepeatTerm || 131072 & rr) {
          let rr = sr.stateFlag(this.state, 1) ? this.pos : this.reducePos;
          this.storeNode(pr, kr, rr, Nr + 4, !0)
        }
        if (262144 & rr) this.state = this.stack[br];
        else {
          let rr = this.stack[br - 3];
          this.state = sr.getGoto(rr, pr, !0)
        }
        for (; this.stack.length > br;) this.stack.pop();
        this.reduceContext(pr, kr)
      }
      storeNode(rr, Lr, tr) {
        let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
          sr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (0 == rr && (!this.stack.length || this.stack[this.stack.length - 1] < this.buffer.length + this.bufferBase)) {
          let rr = this,
            pr = this.buffer.length;
          if (0 == pr && rr.parent && (pr = rr.bufferBase - rr.parent.bufferBase, rr = rr.parent), pr > 0 && 0 == rr.buffer[pr - 4] && rr.buffer[pr - 1] > -1) {
            if (Lr == tr) return;
            if (rr.buffer[pr - 2] >= Lr) return void(rr.buffer[pr - 2] = tr)
          }
        }
        if (sr && this.pos != tr) {
          let sr = this.buffer.length;
          if (sr > 0 && (0 != this.buffer[sr - 4] || this.buffer[sr - 1] < 0)) {
            let rr = !1;
            for (let Lr = sr; Lr > 0 && this.buffer[Lr - 2] > tr; Lr -= 4)
              if (this.buffer[Lr - 1] >= 0) {
                rr = !0;
                break
              } if (rr)
              for (; sr > 0 && this.buffer[sr - 2] > tr;) this.buffer[sr] = this.buffer[sr - 4], this.buffer[sr + 1] = this.buffer[sr - 3], this.buffer[sr + 2] = this.buffer[sr - 2], this.buffer[sr + 3] = this.buffer[sr - 1], sr -= 4, pr > 4 && (pr -= 4)
          }
          this.buffer[sr] = rr, this.buffer[sr + 1] = Lr, this.buffer[sr + 2] = tr, this.buffer[sr + 3] = pr
        } else this.buffer.push(rr, Lr, tr, pr)
      }
      shift(rr, Lr, tr, pr) {
        if (131072 & rr) this.pushState(65535 & rr, this.pos);
        else if (0 == (262144 & rr)) {
          let sr = rr,
            {
              parser: Kr
            } = this.p;
          this.pos = pr;
          let Cr = Kr.stateFlag(sr, 1);
          !Cr && (pr > tr || Lr <= Kr.maxNode) && (this.reducePos = pr), this.pushState(sr, Cr ? tr : Math.min(tr, this.reducePos)), this.shiftContext(Lr, tr), Lr <= Kr.maxNode && this.buffer.push(Lr, tr, pr, 4)
        } else this.pos = pr, this.shiftContext(Lr, tr), Lr <= this.p.parser.maxNode && this.buffer.push(Lr, tr, pr, 4)
      }
      apply(rr, Lr, tr, pr) {
        65536 & rr ? this.reduce(rr) : this.shift(rr, Lr, tr, pr)
      }
      useNode(rr, Lr) {
        let tr = this.p.reused.length - 1;
        (tr < 0 || this.p.reused[tr] != rr) && (this.p.reused.push(rr), tr++);
        let pr = this.pos;
        this.reducePos = this.pos = pr + rr.length, this.pushState(Lr, pr), this.buffer.push(tr, pr, this.reducePos, -1), this.curContext && this.updateContext(this.curContext.tracker.reuse(this.curContext.context, rr, this, this.p.stream.reset(this.pos - rr.length)))
      }
      split() {
        let rr = this,
          Lr = rr.buffer.length;
        for (; Lr > 0 && rr.buffer[Lr - 2] > rr.reducePos;) Lr -= 4;
        let tr = rr.buffer.slice(Lr),
          pr = rr.bufferBase + Lr;
        for (; rr && pr == rr.bufferBase;) rr = rr.parent;
        return new sr(this.p, this.stack.slice(), this.state, this.reducePos, this.pos, this.score, tr, pr, this.curContext, this.lookAhead, rr)
      }
      recoverByDelete(rr, Lr) {
        let tr = rr <= this.p.parser.maxNode;
        tr && this.storeNode(rr, this.pos, Lr, 4), this.storeNode(0, this.pos, Lr, tr ? 8 : 4), this.pos = this.reducePos = Lr, this.score -= 190
      }
      canShift(rr) {
        for (let Lr = new Cr(this);;) {
          let tr = this.p.parser.stateSlot(Lr.state, 4) || this.p.parser.hasAction(Lr.state, rr);
          if (0 == tr) return !1;
          if (0 == (65536 & tr)) return !0;
          Lr.reduce(tr)
        }
      }
      recoverByInsert(rr) {
        if (this.stack.length >= 300) return [];
        let Lr = this.p.parser.nextStates(this.state);
        if (Lr.length > 8 || this.stack.length >= 120) {
          let tr = [];
          for (let pr, sr = 0; sr < Lr.length; sr += 2)(pr = Lr[sr + 1]) != this.state && this.p.parser.hasAction(pr, rr) && tr.push(Lr[sr], pr);
          if (this.stack.length < 120)
            for (let rr = 0; tr.length < 8 && rr < Lr.length; rr += 2) {
              let pr = Lr[rr + 1];
              tr.some(((rr, Lr) => 1 & Lr && rr == pr)) || tr.push(Lr[rr], pr)
            }
          Lr = tr
        }
        let tr = [];
        for (let pr = 0; pr < Lr.length && tr.length < 4; pr += 2) {
          let rr = Lr[pr + 1];
          if (rr == this.state) continue;
          let sr = this.split();
          sr.pushState(rr, this.pos), sr.storeNode(0, sr.pos, sr.pos, 4, !0), sr.shiftContext(Lr[pr], this.pos), sr.reducePos = this.pos, sr.score -= 200, tr.push(sr)
        }
        return tr
      }
      forceReduce() {
        let {
          parser: rr
        } = this.p, Lr = rr.stateSlot(this.state, 5);
        if (0 == (65536 & Lr)) return !1;
        if (!rr.validAction(this.state, Lr)) {
          let tr = Lr >> 19,
            pr = 65535 & Lr,
            sr = this.stack.length - 3 * tr;
          if (sr < 0 || rr.getGoto(this.stack[sr], pr, !1) < 0) {
            let rr = this.findForcedReduction();
            if (null == rr) return !1;
            Lr = rr
          }
          this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100
        }
        return this.reducePos = this.pos, this.reduce(Lr), !0
      }
      findForcedReduction() {
        let {
          parser: rr
        } = this.p, Lr = [], tr = (pr, sr) => {
          if (!Lr.includes(pr)) return Lr.push(pr), rr.allActions(pr, (Lr => {
            if (393216 & Lr);
            else if (65536 & Lr) {
              let tr = (Lr >> 19) - sr;
              if (tr > 1) {
                let pr = 65535 & Lr,
                  sr = this.stack.length - 3 * tr;
                if (sr >= 0 && rr.getGoto(this.stack[sr], pr, !1) >= 0) return tr << 19 | 65536 | pr
              }
            } else {
              let rr = tr(Lr, sr + 1);
              if (null != rr) return rr
            }
          }))
        };
        return tr(this.state, 0)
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
        for (let Lr = 0; Lr < this.stack.length; Lr += 3)
          if (this.stack[Lr] != rr.stack[Lr]) return !1;
        return !0
      }
      get parser() {
        return this.p.parser
      }
      dialectEnabled(rr) {
        return this.p.parser.dialect.flags[rr]
      }
      shiftContext(rr, Lr) {
        this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, rr, this, this.p.stream.reset(Lr)))
      }
      reduceContext(rr, Lr) {
        this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, rr, this, this.p.stream.reset(Lr)))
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
          let Lr = new Kr(this.curContext.tracker, rr);
          Lr.hash != this.curContext.hash && this.emitContext(), this.curContext = Lr
        }
      }
      setLookAhead(rr) {
        return !(rr <= this.lookAhead) && (this.emitLookAhead(), this.lookAhead = rr, !0)
      }
      close() {
        this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead()
      }
    }
    class Kr {
      constructor(rr, Lr) {
        this.tracker = rr, this.context = Lr, this.hash = rr.strict ? rr.hash(Lr) : 0
      }
    }
    class Cr {
      constructor(rr) {
        this.start = rr, this.state = rr.state, this.stack = rr.stack, this.base = this.stack.length
      }
      reduce(rr) {
        let Lr = 65535 & rr,
          tr = rr >> 19;
        0 == tr ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= 3 * (tr - 1);
        let pr = this.start.p.parser.getGoto(this.stack[this.base - 3], Lr, !0);
        this.state = pr
      }
    }
    class br {
      constructor(rr, Lr, tr) {
        this.stack = rr, this.pos = Lr, this.index = tr, this.buffer = rr.buffer, 0 == this.index && this.maybeNext()
      }
      static create(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rr.bufferBase + rr.buffer.length;
        return new br(rr, Lr, Lr - rr.bufferBase)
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
        return new br(this.stack, this.pos, this.index)
      }
    }

    function kr(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uint16Array;
      if ("string" != typeof rr) return rr;
      let tr = null;
      for (let pr = 0, sr = 0; pr < rr.length;) {
        let Kr = 0;
        for (;;) {
          let Lr = rr.charCodeAt(pr++),
            tr = !1;
          if (126 == Lr) {
            Kr = 65535;
            break
          }
          Lr >= 92 && Lr--, Lr >= 34 && Lr--;
          let sr = Lr - 32;
          if (sr >= 46 && (sr -= 46, tr = !0), Kr += sr, tr) break;
          Kr *= 46
        }
        tr ? tr[sr++] = Kr : tr = new Lr(Kr)
      }
      return tr
    }
    class Sr {
      constructor() {
        this.start = -1, this.value = -1, this.end = -1, this.extended = -1, this.lookAhead = 0, this.mask = 0, this.context = 0
      }
    }
    const Rr = new Sr;
    class Nr {
      constructor(rr, Lr) {
        this.input = rr, this.Ye = Lr, this.chunk = "", this.chunkOff = 0, this.chunk2 = "", this.chunk2Pos = 0, this.next = -1, this.token = Rr, this.rangeIndex = 0, this.pos = this.chunkPos = Lr[0].from, this.range = Lr[0], this.end = Lr[Lr.length - 1].to, this.readNext()
      }
      resolveOffset(rr, Lr) {
        let tr = this.range,
          pr = this.rangeIndex,
          sr = this.pos + rr;
        for (; sr < tr.from;) {
          if (!pr) return null;
          let rr = this.Ye[--pr];
          sr -= tr.from - rr.to, tr = rr
        }
        for (; Lr < 0 ? sr > tr.to : sr >= tr.to;) {
          if (pr == this.Ye.length - 1) return null;
          let rr = this.Ye[++pr];
          sr += rr.from - tr.to, tr = rr
        }
        return sr
      }
      clipPos(rr) {
        if (rr >= this.range.from && rr < this.range.to) return rr;
        for (let Lr of this.Ye)
          if (Lr.to > rr) return Math.max(rr, Lr.from);
        return this.end
      }
      peek(rr) {
        let Lr, tr, pr = this.chunkOff + rr;
        if (pr >= 0 && pr < this.chunk.length) Lr = this.pos + rr, tr = this.chunk.charCodeAt(pr);
        else {
          let pr = this.resolveOffset(rr, 1);
          if (null == pr) return -1;
          if (Lr = pr, Lr >= this.chunk2Pos && Lr < this.chunk2Pos + this.chunk2.length) tr = this.chunk2.charCodeAt(Lr - this.chunk2Pos);
          else {
            let rr = this.rangeIndex,
              pr = this.range;
            for (; pr.to <= Lr;) pr = this.Ye[++rr];
            this.chunk2 = this.input.chunk(this.chunk2Pos = Lr), Lr + this.chunk2.length > pr.to && (this.chunk2 = this.chunk2.slice(0, pr.to - Lr)), tr = this.chunk2.charCodeAt(0)
          }
        }
        return Lr >= this.token.lookAhead && (this.token.lookAhead = Lr + 1), tr
      }
      acceptToken(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          tr = Lr ? this.resolveOffset(Lr, -1) : this.pos;
        if (null == tr || tr < this.token.start) throw new RangeError("Token end out of bounds");
        this.token.value = rr, this.token.end = tr
      }
      acceptTokenTo(rr, Lr) {
        this.token.value = rr, this.token.end = Lr
      }
      getChunk() {
        if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
          let {
            chunk: rr,
            chunkPos: Lr
          } = this;
          this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = rr, this.chunk2Pos = Lr, this.chunkOff = this.pos - this.chunkPos
        } else {
          this.chunk2 = this.chunk, this.chunk2Pos = this.chunkPos;
          let rr = this.input.chunk(this.pos),
            Lr = this.pos + rr.length;
          this.chunk = Lr > this.range.to ? rr.slice(0, this.range.to - this.pos) : rr, this.chunkPos = this.pos, this.chunkOff = 0
        }
      }
      readNext() {
        return this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? this.next = -1 : this.next = this.chunk.charCodeAt(this.chunkOff)
      }
      advance() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        for (this.chunkOff += rr; this.pos + rr >= this.range.to;) {
          if (this.rangeIndex == this.Ye.length - 1) return this.setDone();
          rr -= this.range.to - this.pos, this.range = this.Ye[++this.rangeIndex], this.pos = this.range.from
        }
        return this.pos += rr, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext()
      }
      setDone() {
        return this.pos = this.chunkPos = this.end, this.range = this.Ye[this.rangeIndex = this.Ye.length - 1], this.chunk = "", this.next = -1
      }
      reset(rr, Lr) {
        if (Lr ? (this.token = Lr, Lr.start = rr, Lr.lookAhead = rr + 1, Lr.value = Lr.extended = -1) : this.token = Rr, this.pos != rr) {
          if (this.pos = rr, rr == this.end) return this.setDone(), this;
          for (; rr < this.range.from;) this.range = this.Ye[--this.rangeIndex];
          for (; rr >= this.range.to;) this.range = this.Ye[++this.rangeIndex];
          rr >= this.chunkPos && rr < this.chunkPos + this.chunk.length ? this.chunkOff = rr - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext()
        }
        return this
      }
      read(rr, Lr) {
        if (rr >= this.chunkPos && Lr <= this.chunkPos + this.chunk.length) return this.chunk.slice(rr - this.chunkPos, Lr - this.chunkPos);
        if (rr >= this.chunk2Pos && Lr <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(rr - this.chunk2Pos, Lr - this.chunk2Pos);
        if (rr >= this.range.from && Lr <= this.range.to) return this.input.read(rr, Lr);
        let tr = "";
        for (let pr of this.Ye) {
          if (pr.from >= Lr) break;
          pr.to > rr && (tr += this.input.read(Math.max(pr.from, rr), Math.min(pr.to, Lr)))
        }
        return tr
      }
    }
    class yr {
      constructor(rr, Lr) {
        this.data = rr, this.id = Lr
      }
      token(rr, Lr) {
        let {
          parser: tr
        } = Lr.p;
        ar(this.data, rr, Lr, this.id, tr.data, tr.tokenPrecTable)
      }
    }
    yr.prototype.contextual = yr.prototype.fallback = yr.prototype.extend = !1;
    class qr {
      constructor(rr, Lr, tr) {
        this.precTable = Lr, this.elseToken = tr, this.data = "string" == typeof rr ? kr(rr) : rr
      }
      token(rr, Lr) {
        let tr = rr.pos,
          pr = 0;
        for (;;) {
          let tr = rr.next < 0,
            sr = rr.resolveOffset(1, 1);
          if (ar(this.data, rr, Lr, 0, this.data, this.precTable), rr.token.value > -1) break;
          if (null == this.elseToken) return;
          if (tr || pr++, null == sr) break;
          rr.reset(sr, rr.token)
        }
        pr && (rr.reset(tr, rr.token), rr.acceptToken(this.elseToken, pr))
      }
    }
    qr.prototype.contextual = yr.prototype.fallback = yr.prototype.extend = !1;
    class Br {
      constructor(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.token = rr, this.contextual = !!Lr.contextual, this.fallback = !!Lr.fallback, this.extend = !!Lr.extend
      }
    }

    function ar(rr, Lr, tr, pr, sr, Kr) {
      let Cr = 0,
        br = 1 << pr,
        {
          dialect: kr
        } = tr.p.parser;
      rr: for (; 0 != (br & rr[Cr]);) {
        let tr = rr[Cr + 1];
        for (let Nr = Cr + 3; Nr < tr; Nr += 2)
          if ((rr[Nr + 1] & br) > 0) {
            let tr = rr[Nr];
            if (kr.allows(tr) && (-1 == Lr.token.value || Lr.token.value == tr || Zr(tr, Lr.token.value, sr, Kr))) {
              Lr.acceptToken(tr);
              break
            }
          } let pr = Lr.next,
          Sr = 0,
          Rr = rr[Cr + 2];
        if (!(Lr.next < 0 && Rr > Sr && 65535 == rr[tr + 3 * Rr - 3])) {
          for (; Sr < Rr;) {
            let sr = Sr + Rr >> 1,
              Kr = tr + sr + (sr << 1),
              br = rr[Kr],
              kr = rr[Kr + 1] || 65536;
            if (pr < br) Rr = sr;
            else {
              if (!(pr >= kr)) {
                Cr = rr[Kr + 2], Lr.advance();
                continue rr
              }
              Sr = sr + 1
            }
          }
          break
        }
        Cr = rr[tr + 3 * Rr - 1]
      }
    }

    function er(rr, Lr, tr) {
      for (let pr, sr = Lr; 65535 != (pr = rr[sr]); sr++)
        if (pr == tr) return sr - Lr;
      return -1
    }

    function Zr(rr, Lr, tr, pr) {
      let sr = er(tr, pr, Lr);
      return sr < 0 || er(tr, pr, rr) < sr
    }
    const vr = "undefined" != typeof process && {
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
    let wr = null;

    function xr(rr, Lr, tr) {
      let sr = rr.cursor(pr.f.IncludeAnonymous);
      for (sr.moveTo(Lr);;)
        if (!(tr < 0 ? sr.childBefore(Lr) : sr.childAfter(Lr)))
          for (;;) {
            if ((tr < 0 ? sr.to < Lr : sr.from > Lr) && !sr.type.isError) return tr < 0 ? Math.max(0, Math.min(sr.to - 1, Lr - 25)) : Math.min(rr.length, Math.max(sr.from + 1, Lr + 25));
            if (tr < 0 ? sr.prevSibling() : sr.nextSibling()) break;
            if (!sr.parent()) return tr < 0 ? 0 : rr.length
          }
    }
    class jr {
      constructor(rr, Lr) {
        this.fragments = rr, this.nodeSet = Lr, this.i = 0, this.fragment = null, this.safeFrom = -1, this.safeTo = -1, this.trees = [], this.start = [], this.index = [], this.nextFragment()
      }
      nextFragment() {
        let rr = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
        if (rr) {
          for (this.safeFrom = rr.openStart ? xr(rr.tree, rr.from + rr.offset, 1) - rr.offset : rr.from, this.safeTo = rr.openEnd ? xr(rr.tree, rr.to + rr.offset, -1) - rr.offset : rr.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
          this.trees.push(rr.tree), this.start.push(-rr.offset), this.index.push(0), this.nextStart = this.safeFrom
        } else this.nextStart = 1e9
      }
      nodeAt(rr) {
        if (rr < this.nextStart) return null;
        for (; this.fragment && this.safeTo <= rr;) this.nextFragment();
        if (!this.fragment) return null;
        for (;;) {
          let Lr = this.trees.length - 1;
          if (Lr < 0) return this.nextFragment(), null;
          let tr = this.trees[Lr],
            sr = this.index[Lr];
          if (sr == tr.children.length) {
            this.trees.pop(), this.start.pop(), this.index.pop();
            continue
          }
          let Kr = tr.children[sr],
            Cr = this.start[Lr] + tr.positions[sr];
          if (Cr > rr) return this.nextStart = Cr, null;
          if (Kr instanceof pr.F) {
            if (Cr == rr) {
              if (Cr < this.safeFrom) return null;
              let rr = Cr + Kr.length;
              if (rr <= this.safeTo) {
                let Lr = Kr.prop(pr.i.lookAhead);
                if (!Lr || rr + Lr < this.fragment.to) return Kr
              }
            }
            this.index[Lr]++, Cr + Kr.length >= Math.max(this.safeFrom, rr) && (this.trees.push(Kr), this.start.push(Cr), this.index.push(0))
          } else this.index[Lr]++, this.nextStart = Cr + Kr.length
        }
      }
    }
    class gr {
      constructor(rr, Lr) {
        this.stream = Lr, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = rr.tokenizers.map((rr => new Sr))
      }
      getActions(rr) {
        let Lr = 0,
          tr = null,
          {
            parser: pr
          } = rr.p,
          {
            tokenizers: sr
          } = pr,
          Kr = pr.stateSlot(rr.state, 3),
          Cr = rr.curContext ? rr.curContext.hash : 0,
          br = 0;
        for (let kr = 0; kr < sr.length; kr++) {
          if (0 == (1 << kr & Kr)) continue;
          let pr = sr[kr],
            Sr = this.tokens[kr];
          if ((!tr || pr.fallback) && ((pr.contextual || Sr.start != rr.pos || Sr.mask != Kr || Sr.context != Cr) && (this.updateCachedToken(Sr, pr, rr), Sr.mask = Kr, Sr.context = Cr), Sr.lookAhead > Sr.end + 25 && (br = Math.max(Sr.lookAhead, br)), 0 != Sr.value)) {
            let sr = Lr;
            if (Sr.extended > -1 && (Lr = this.addActions(rr, Sr.extended, Sr.end, Lr)), Lr = this.addActions(rr, Sr.value, Sr.end, Lr), !pr.extend && (tr = Sr, Lr > sr)) break
          }
        }
        for (; this.actions.length > Lr;) this.actions.pop();
        return br && rr.setLookAhead(br), tr || rr.pos != this.stream.end || (tr = new Sr, tr.value = rr.p.parser.eofTerm, tr.start = tr.end = rr.pos, Lr = this.addActions(rr, tr.value, tr.end, Lr)), this.mainToken = tr, this.actions
      }
      getMainToken(rr) {
        if (this.mainToken) return this.mainToken;
        let Lr = new Sr,
          {
            pos: tr,
            p: pr
          } = rr;
        return Lr.start = tr, Lr.end = Math.min(tr + 1, pr.stream.end), Lr.value = tr == pr.stream.end ? pr.parser.eofTerm : 0, Lr
      }
      updateCachedToken(rr, Lr, tr) {
        let pr = this.stream.clipPos(tr.pos);
        if (Lr.token(this.stream.reset(pr, rr), tr), rr.value > -1) {
          let {
            parser: Lr
          } = tr.p;
          for (let pr = 0; pr < Lr.specialized.length; pr++)
            if (Lr.specialized[pr] == rr.value) {
              let sr = Lr.specializers[pr](this.stream.read(rr.start, rr.end), tr);
              if (sr >= 0 && tr.p.parser.dialect.allows(sr >> 1)) {
                0 == (1 & sr) ? rr.value = sr >> 1 : rr.extended = sr >> 1;
                break
              }
            }
        } else rr.value = 0, rr.end = this.stream.clipPos(pr + 1)
      }
      putAction(rr, Lr, tr, pr) {
        for (let sr = 0; sr < pr; sr += 3)
          if (this.actions[sr] == rr) return pr;
        return this.actions[pr++] = rr, this.actions[pr++] = Lr, this.actions[pr++] = tr, pr
      }
      addActions(rr, Lr, tr, pr) {
        let {
          state: sr
        } = rr, {
          parser: Kr
        } = rr.p, {
          data: Cr
        } = Kr;
        for (let br = 0; br < 2; br++)
          for (let rr = Kr.stateSlot(sr, br ? 2 : 1);; rr += 3) {
            if (65535 == Cr[rr]) {
              if (1 != Cr[rr + 1]) {
                0 == pr && 2 == Cr[rr + 1] && (pr = this.putAction(Er(Cr, rr + 2), Lr, tr, pr));
                break
              }
              rr = Er(Cr, rr + 2)
            }
            Cr[rr] == Lr && (pr = this.putAction(Er(Cr, rr + 1), Lr, tr, pr))
          }
        return pr
      }
    }
    class cr {
      constructor(rr, Lr, tr, pr) {
        this.parser = rr, this.input = Lr, this.Ye = pr, this.recovering = 0, this.nextStackID = 9812, this.minStackPos = 0, this.reused = [], this.stoppedAt = null, this.lastBigReductionStart = -1, this.lastBigReductionSize = 0, this.bigReductionCount = 0, this.stream = new Nr(Lr, pr), this.tokens = new gr(rr, this.stream), this.topTerm = rr.top[1];
        let {
          from: Kr
        } = pr[0];
        this.stacks = [sr.start(this, rr.top[0], Kr)], this.fragments = tr.length && this.stream.end - Kr > 4 * rr.bufferLength ? new jr(tr, rr.nodeSet) : null
      }
      get parsedPos() {
        return this.minStackPos
      }
      advance() {
        let rr, Lr, tr = this.stacks,
          pr = this.minStackPos,
          sr = this.stacks = [];
        if (this.bigReductionCount > 300 && 1 == tr.length) {
          let [rr] = tr;
          for (; rr.forceReduce() && rr.stack.length && rr.stack[rr.stack.length - 2] >= this.lastBigReductionStart;);
          this.bigReductionCount = this.lastBigReductionSize = 0
        }
        for (let Kr = 0; Kr < tr.length; Kr++) {
          let Cr = tr[Kr];
          for (;;) {
            if (this.tokens.mainToken = null, Cr.pos > pr) sr.push(Cr);
            else {
              if (this.advanceStack(Cr, sr, tr)) continue;
              {
                rr || (rr = [], Lr = []), rr.push(Cr);
                let tr = this.tokens.getMainToken(Cr);
                Lr.push(tr.value, tr.end)
              }
            }
            break
          }
        }
        if (!sr.length) {
          let Lr = rr && function(rr) {
            let Lr = null;
            for (let tr of rr) {
              let rr = tr.p.stoppedAt;
              (tr.pos == tr.p.stream.end || null != rr && tr.pos > rr) && tr.p.parser.stateFlag(tr.state, 2) && (!Lr || Lr.score < tr.score) && (Lr = tr)
            }
            return Lr
          }(rr);
          if (Lr) return vr && console.log("Finish with " + this.stackID(Lr)), this.stackToTree(Lr);
          if (this.parser.strict) throw vr && rr && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), new SyntaxError("No parse at " + pr);
          this.recovering || (this.recovering = 5)
        }
        if (this.recovering && rr) {
          let tr = null != this.stoppedAt && rr[0].pos > this.stoppedAt ? rr[0] : this.runRecovery(rr, Lr, sr);
          if (tr) return vr && console.log("Force-finish " + this.stackID(tr)), this.stackToTree(tr.forceAll())
        }
        if (this.recovering) {
          let rr = 1 == this.recovering ? 1 : 3 * this.recovering;
          if (sr.length > rr)
            for (sr.sort(((rr, Lr) => Lr.score - rr.score)); sr.length > rr;) sr.pop();
          sr.some((rr => rr.reducePos > pr)) && this.recovering--
        } else if (sr.length > 1) {
          rr: for (let rr = 0; rr < sr.length - 1; rr++) {
            let Lr = sr[rr];
            for (let tr = rr + 1; tr < sr.length; tr++) {
              let pr = sr[tr];
              if (Lr.sameState(pr) || Lr.buffer.length > 500 && pr.buffer.length > 500) {
                if (!((Lr.score - pr.score || Lr.buffer.length - pr.buffer.length) > 0)) {
                  sr.splice(rr--, 1);
                  continue rr
                }
                sr.splice(tr--, 1)
              }
            }
          }
          sr.length > 12 && (sr.sort(((rr, Lr) => Lr.score - rr.score)), sr.splice(12, sr.length - 12))
        }
        this.minStackPos = sr[0].pos;
        for (let Kr = 1; Kr < sr.length; Kr++) sr[Kr].pos < this.minStackPos && (this.minStackPos = sr[Kr].pos);
        return null
      }
      stopAt(rr) {
        if (null != this.stoppedAt && this.stoppedAt < rr) throw new RangeError("Can't move stoppedAt forward");
        this.stoppedAt = rr
      }
      advanceStack(rr, Lr, tr) {
        let sr = rr.pos,
          {
            parser: Kr
          } = this,
          Cr = vr ? this.stackID(rr) + " -> " : "";
        if (null != this.stoppedAt && sr > this.stoppedAt) return rr.forceReduce() ? rr : null;
        if (this.fragments) {
          let Lr = rr.curContext && rr.curContext.tracker.strict,
            tr = Lr ? rr.curContext.hash : 0;
          for (let br = this.fragments.nodeAt(sr); br;) {
            let sr = this.parser.nodeSet.types[br.type.id] == br.type ? Kr.getGoto(rr.state, br.type.id) : -1;
            if (sr > -1 && br.length && (!Lr || (br.prop(pr.i.contextHash) || 0) == tr)) return rr.useNode(br, sr), vr && console.log(Cr + this.stackID(rr) + ` (via reuse of ${Kr.getName(br.type.id)})`), !0;
            if (!(br instanceof pr.F) || 0 == br.children.length || br.positions[0] > 0) break;
            let kr = br.children[0];
            if (!(kr instanceof pr.F && 0 == br.positions[0])) break;
            br = kr
          }
        }
        let br = Kr.stateSlot(rr.state, 4);
        if (br > 0) return rr.reduce(br), vr && console.log(Cr + this.stackID(rr) + ` (via always-reduce ${Kr.getName(65535&br)})`), !0;
        if (rr.stack.length >= 8400)
          for (; rr.stack.length > 6e3 && rr.forceReduce(););
        let kr = this.tokens.getActions(rr);
        for (let pr = 0; pr < kr.length;) {
          let br = kr[pr++],
            Sr = kr[pr++],
            Rr = kr[pr++],
            Nr = pr == kr.length || !tr,
            yr = Nr ? rr : rr.split(),
            qr = this.tokens.mainToken;
          if (yr.apply(br, Sr, qr ? qr.start : yr.pos, Rr), vr && console.log(Cr + this.stackID(yr) + ` (via ${0==(65536&br)?"shift":`reduce of ${Kr.getName(65535&br)}`} for ${Kr.getName(Sr)} @ ${sr}${yr==rr?"":", split"})`), Nr) return !0;
          yr.pos > sr ? Lr.push(yr) : tr.push(yr)
        }
        return !1
      }
      advanceFully(rr, Lr) {
        let tr = rr.pos;
        for (;;) {
          if (!this.advanceStack(rr, null, null)) return !1;
          if (rr.pos > tr) return lr(rr, Lr), !0
        }
      }
      runRecovery(rr, Lr, tr) {
        let pr = null,
          sr = !1;
        for (let Kr = 0; Kr < rr.length; Kr++) {
          let Cr = rr[Kr],
            br = Lr[Kr << 1],
            kr = Lr[1 + (Kr << 1)],
            Sr = vr ? this.stackID(Cr) + " -> " : "";
          if (Cr.deadEnd) {
            if (sr) continue;
            if (sr = !0, Cr.restart(), vr && console.log(Sr + this.stackID(Cr) + " (restarted)"), this.advanceFully(Cr, tr)) continue
          }
          let Rr = Cr.split(),
            Nr = Sr;
          for (let rr = 0; rr < 10 && Rr.forceReduce(); rr++) {
            if (vr && console.log(Nr + this.stackID(Rr) + " (via force-reduce)"), this.advanceFully(Rr, tr)) break;
            vr && (Nr = this.stackID(Rr) + " -> ")
          }
          for (let rr of Cr.recoverByInsert(br)) vr && console.log(Sr + this.stackID(rr) + " (via recover-insert)"), this.advanceFully(rr, tr);
          this.stream.end > Cr.pos ? (kr == Cr.pos && (kr++, br = 0), Cr.recoverByDelete(br, kr), vr && console.log(Sr + this.stackID(Cr) + ` (via recover-delete ${this.parser.getName(br)})`), lr(Cr, tr)) : (!pr || pr.score < Rr.score) && (pr = Rr)
        }
        return pr
      }
      stackToTree(rr) {
        return rr.close(), pr.F.build({
          buffer: br.create(rr),
          nodeSet: this.parser.nodeSet,
          topID: this.topTerm,
          maxBufferLength: this.parser.bufferLength,
          reused: this.reused,
          start: this.Ye[0].from,
          length: rr.pos - this.Ye[0].from,
          minRepeatType: this.parser.minRepeatTerm
        })
      }
      stackID(rr) {
        let Lr = (wr || (wr = new WeakMap)).get(rr);
        return Lr || wr.set(rr, Lr = String.fromCodePoint(this.nextStackID++)), Lr + rr
      }
    }

    function lr(rr, Lr) {
      for (let tr = 0; tr < Lr.length; tr++) {
        let pr = Lr[tr];
        if (pr.pos == rr.pos && pr.sameState(rr)) return void(Lr[tr].score < rr.score && (Lr[tr] = rr))
      }
      Lr.push(rr)
    }
    class fr {
      constructor(rr, Lr, tr) {
        this.source = rr, this.flags = Lr, this.disabled = tr
      }
      allows(rr) {
        return !this.disabled || 0 == this.disabled[rr]
      }
    }
    const ur = rr => rr;
    class Hr extends pr.x {
      constructor(rr) {
        if (super(), this.wrappers = [], 14 != rr.version) throw new RangeError(`Parser version (${rr.version}) doesn't match runtime version (14)`);
        let Lr = rr.nodeNames.split(" ");
        this.minRepeatTerm = Lr.length;
        for (let pr = 0; pr < rr.repeatNodeCount; pr++) Lr.push("");
        let tr = Object.keys(rr.topRules).map((Lr => rr.topRules[Lr][1])),
          sr = [];
        for (let pr = 0; pr < Lr.length; pr++) sr.push([]);

        function Kr(rr, Lr, tr) {
          sr[rr].push([Lr, Lr.deserialize(String(tr))])
        }
        if (rr.nodeProps)
          for (let br of rr.nodeProps) {
            let rr = br[0];
            "string" == typeof rr && (rr = pr.i[rr]);
            for (let Lr = 1; Lr < br.length;) {
              let tr = br[Lr++];
              if (tr >= 0) Kr(tr, rr, br[Lr++]);
              else {
                let pr = br[Lr + -tr];
                for (let sr = -tr; sr > 0; sr--) Kr(br[Lr++], rr, pr);
                Lr++
              }
            }
          }
        this.nodeSet = new pr.m(Lr.map(((Lr, Kr) => pr.q.define({
          name: Kr >= this.minRepeatTerm ? void 0 : Lr,
          id: Kr,
          props: sr[Kr],
          top: tr.indexOf(Kr) > -1,
          error: 0 == Kr,
          skipped: rr.skippedNodes && rr.skippedNodes.indexOf(Kr) > -1
        })))), rr.propSources && (this.nodeSet = this.nodeSet.extend(...rr.propSources)), this.strict = !1, this.bufferLength = pr.d;
        let Cr = kr(rr.tokenData);
        this.context = rr.context, this.specializerSpecs = rr.specialized || [], this.specialized = new Uint16Array(this.specializerSpecs.length);
        for (let pr = 0; pr < this.specializerSpecs.length; pr++) this.specialized[pr] = this.specializerSpecs[pr].term;
        this.specializers = this.specializerSpecs.map(Yr), this.states = kr(rr.states, Uint32Array), this.data = kr(rr.stateData), this.goto = kr(rr.goto), this.maxTerm = rr.maxTerm, this.tokenizers = rr.tokenizers.map((rr => "number" == typeof rr ? new yr(Cr, rr) : rr)), this.topRules = rr.topRules, this.dialects = rr.dialects || {}, this.dynamicPrecedences = rr.dynamicPrecedences || null, this.tokenPrecTable = rr.tokenPrec, this.termNames = rr.termNames || null, this.maxNode = this.nodeSet.types.length - 1, this.dialect = this.parseDialect(), this.top = this.topRules[Object.keys(this.topRules)[0]]
      }
      createParse(rr, Lr, tr) {
        let pr = new cr(this, rr, Lr, tr);
        for (let sr of this.wrappers) pr = sr(pr, rr, Lr, tr);
        return pr
      }
      getGoto(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          pr = this.goto;
        if (Lr >= pr[0]) return -1;
        for (let sr = pr[Lr + 1];;) {
          let Lr = pr[sr++],
            Kr = 1 & Lr,
            Cr = pr[sr++];
          if (Kr && tr) return Cr;
          for (let tr = sr + (Lr >> 1); sr < tr; sr++)
            if (pr[sr] == rr) return Cr;
          if (Kr) return -1
        }
      }
      hasAction(rr, Lr) {
        let tr = this.data;
        for (let pr = 0; pr < 2; pr++)
          for (let sr, Kr = this.stateSlot(rr, pr ? 2 : 1);; Kr += 3) {
            if (65535 == (sr = tr[Kr])) {
              if (1 != tr[Kr + 1]) {
                if (2 == tr[Kr + 1]) return Er(tr, Kr + 2);
                break
              }
              sr = tr[Kr = Er(tr, Kr + 2)]
            }
            if (sr == Lr || 0 == sr) return Er(tr, Kr + 1)
          }
        return 0
      }
      stateSlot(rr, Lr) {
        return this.states[6 * rr + Lr]
      }
      stateFlag(rr, Lr) {
        return (this.stateSlot(rr, 0) & Lr) > 0
      }
      validAction(rr, Lr) {
        return !!this.allActions(rr, (rr => rr == Lr || null))
      }
      allActions(rr, Lr) {
        let tr = this.stateSlot(rr, 4),
          pr = tr ? Lr(tr) : void 0;
        for (let sr = this.stateSlot(rr, 1); null == pr; sr += 3) {
          if (65535 == this.data[sr]) {
            if (1 != this.data[sr + 1]) break;
            sr = Er(this.data, sr + 2)
          }
          pr = Lr(Er(this.data, sr + 1))
        }
        return pr
      }
      nextStates(rr) {
        let Lr = [];
        for (let tr = this.stateSlot(rr, 1);; tr += 3) {
          if (65535 == this.data[tr]) {
            if (1 != this.data[tr + 1]) break;
            tr = Er(this.data, tr + 2)
          }
          if (0 == (1 & this.data[tr + 2])) {
            let rr = this.data[tr + 1];
            Lr.some(((Lr, tr) => 1 & tr && Lr == rr)) || Lr.push(this.data[tr], rr)
          }
        }
        return Lr
      }
      configure(rr) {
        let Lr = Object.assign(Object.create(Hr.prototype), this);
        if (rr.props && (Lr.nodeSet = this.nodeSet.extend(...rr.props)), rr.top) {
          let tr = this.topRules[rr.top];
          if (!tr) throw new RangeError(`Invalid top rule name ${rr.top}`);
          Lr.top = tr
        }
        return rr.tokenizers && (Lr.tokenizers = this.tokenizers.map((Lr => {
          let tr = rr.tokenizers.find((rr => rr.from == Lr));
          return tr ? tr.to : Lr
        }))), rr.specializers && (Lr.specializers = this.specializers.slice(), Lr.specializerSpecs = this.specializerSpecs.map(((tr, pr) => {
          let sr = rr.specializers.find((rr => rr.from == tr.external));
          if (!sr) return tr;
          let Kr = Object.assign(Object.assign({}, tr), {
            external: sr.to
          });
          return Lr.specializers[pr] = Yr(Kr), Kr
        }))), rr.contextTracker && (Lr.context = rr.contextTracker), rr.dialect && (Lr.dialect = this.parseDialect(rr.dialect)), null != rr.strict && (Lr.strict = rr.strict), rr.wrap && (Lr.wrappers = Lr.wrappers.concat(rr.wrap)), null != rr.bufferLength && (Lr.bufferLength = rr.bufferLength), Lr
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
        let Lr = this.dynamicPrecedences;
        return null == Lr ? 0 : Lr[rr] || 0
      }
      parseDialect(rr) {
        let Lr = Object.keys(this.dialects),
          tr = Lr.map((() => !1));
        if (rr)
          for (let sr of rr.split(" ")) {
            let rr = Lr.indexOf(sr);
            rr >= 0 && (tr[rr] = !0)
          }
        let pr = null;
        for (let sr = 0; sr < Lr.length; sr++)
          if (!tr[sr])
            for (let rr, tr = this.dialects[Lr[sr]]; 65535 != (rr = this.data[tr++]);)(pr || (pr = new Uint8Array(this.maxTerm + 1)))[rr] = 1;
        return new fr(rr, tr, pr)
      }
      static deserialize(rr) {
        return new Hr(rr)
      }
    }

    function Er(rr, Lr) {
      return rr[Lr] | rr[Lr + 1] << 16
    }

    function Yr(rr) {
      if (rr.external) {
        let Lr = rr.extend ? 1 : 0;
        return (tr, pr) => rr.external(tr, pr) << 1 | Lr
      }
      return rr.get
    }
    var Fr = tr(54656);
    const ir = [9, 10, 11, 12, 13, 32, 133, 160, 5760, 8192, 8193, 8194, 8195, 8196, 8197, 8198, 8199, 8200, 8201, 8202, 8232, 8233, 8239, 8287, 12288],
      nr = new class {
        constructor(rr) {
          this.start = rr.start, this.shift = rr.shift || ur, this.reduce = rr.reduce || ur, this.reuse = rr.reuse || ur, this.hash = rr.hash || (() => 0), this.strict = !1 !== rr.strict
        }
      }({
        start: !1,
        shift: (rr, Lr) => 5 == Lr || 6 == Lr || 320 == Lr ? rr : 321 == Lr,
        strict: !1
      }),
      Dr = new Br(((rr, Lr) => {
        let {
          next: tr
        } = rr;
        (125 == tr || -1 == tr || Lr.context) && rr.acceptToken(318)
      }), {
        contextual: !0,
        fallback: !0
      }),
      Tr = new Br(((rr, Lr) => {
        let tr, {
          next: pr
        } = rr;
        ir.indexOf(pr) > -1 || (47 != pr || 47 != (tr = rr.peek(1)) && 42 != tr) && (125 == pr || 59 == pr || -1 == pr || Lr.context || rr.acceptToken(316))
      }), {
        contextual: !0
      }),
      Jr = new Br(((rr, Lr) => {
        91 != rr.next || Lr.context || rr.acceptToken(317)
      }), {
        contextual: !0
      }),
      Wr = new Br(((rr, Lr) => {
        let {
          next: tr
        } = rr;
        if (43 == tr || 45 == tr) {
          if (rr.advance(), tr == rr.next) {
            rr.advance();
            let tr = !Lr.context && Lr.canShift(1);
            rr.acceptToken(tr ? 1 : 2)
          }
        } else 63 == tr && 46 == rr.peek(1) && (rr.advance(), rr.advance(), (rr.next < 48 || rr.next > 57) && rr.acceptToken(3))
      }), {
        contextual: !0
      });

    function Pr(rr, Lr) {
      return rr >= 65 && rr <= 90 || rr >= 97 && rr <= 122 || 95 == rr || rr >= 192 || !Lr && rr >= 48 && rr <= 57
    }
    const or = new Br(((rr, Lr) => {
        if (60 != rr.next || !Lr.dialectEnabled(0)) return;
        if (rr.advance(), 47 == rr.next) return;
        let tr = 0;
        for (; ir.indexOf(rr.next) > -1;) rr.advance(), tr++;
        if (Pr(rr.next, !0)) {
          for (rr.advance(), tr++; Pr(rr.next, !1);) rr.advance(), tr++;
          for (; ir.indexOf(rr.next) > -1;) rr.advance(), tr++;
          if (44 == rr.next) return;
          for (let Lr = 0;; Lr++) {
            if (7 == Lr) {
              if (!Pr(rr.next, !0)) return;
              break
            }
            if (rr.next != "extends".charCodeAt(Lr)) break;
            rr.advance(), tr++
          }
        }
        rr.acceptToken(4, -tr)
      })),
      Or = (0, Fr.f)({
        "get set async static": Fr.k.modifier,
        "for while do if else switch try catch finally return throw break continue default case defer": Fr.k.controlKeyword,
        "in of await yield void typeof delete instanceof as satisfies": Fr.k.operatorKeyword,
        "let var const using function class extends": Fr.k.definitionKeyword,
        "import export from": Fr.k.moduleKeyword,
        "with debugger new": Fr.k.keyword,
        TemplateString: Fr.k.special(Fr.k.string),
        super: Fr.k.atom,
        BooleanLiteral: Fr.k.bool,
        this: Fr.k.self,
        null: Fr.k.null,
        Star: Fr.k.modifier,
        VariableName: Fr.k.variableName,
        "CallExpression/VariableName TaggedTemplateExpression/VariableName": Fr.k.function(Fr.k.variableName),
        VariableDefinition: Fr.k.definition(Fr.k.variableName),
        Label: Fr.k.labelName,
        PropertyName: Fr.k.propertyName,
        PrivatePropertyName: Fr.k.special(Fr.k.propertyName),
        "CallExpression/MemberExpression/PropertyName": Fr.k.function(Fr.k.propertyName),
        "FunctionDeclaration/VariableDefinition": Fr.k.function(Fr.k.definition(Fr.k.variableName)),
        "ClassDeclaration/VariableDefinition": Fr.k.definition(Fr.k.className),
        "NewExpression/VariableName": Fr.k.className,
        PropertyDefinition: Fr.k.definition(Fr.k.propertyName),
        PrivatePropertyDefinition: Fr.k.definition(Fr.k.special(Fr.k.propertyName)),
        UpdateOp: Fr.k.updateOperator,
        "LineComment Hashbang": Fr.k.lineComment,
        BlockComment: Fr.k.blockComment,
        Number: Fr.k.number,
        String: Fr.k.string,
        Escape: Fr.k.escape,
        ArithOp: Fr.k.arithmeticOperator,
        LogicOp: Fr.k.logicOperator,
        BitOp: Fr.k.bitwiseOperator,
        CompareOp: Fr.k.compareOperator,
        RegExp: Fr.k.regexp,
        Equals: Fr.k.definitionOperator,
        Arrow: Fr.k.function(Fr.k.punctuation),
        ": Spread": Fr.k.punctuation,
        "( )": Fr.k.paren,
        "[ ]": Fr.k.squareBracket,
        "{ }": Fr.k.brace,
        "InterpolationStart InterpolationEnd": Fr.k.special(Fr.k.brace),
        ".": Fr.k.derefOperator,
        ", ;": Fr.k.separator,
        "@": Fr.k.meta,
        TypeName: Fr.k.typeName,
        TypeDefinition: Fr.k.definition(Fr.k.typeName),
        "type enum interface implements namespace module declare": Fr.k.definitionKeyword,
        "abstract global Privacy readonly override": Fr.k.modifier,
        "is keyof unique infer asserts": Fr.k.operatorKeyword,
        JSXAttributeValue: Fr.k.attributeValue,
        JSXText: Fr.k.content,
        "JSXStartTag JSXStartCloseTag JSXSelfCloseEndTag JSXEndTag": Fr.k.angleBracket,
        "JSXIdentifier JSXNameSpacedName": Fr.k.tagName,
        "JSXAttribute/JSXIdentifier JSXAttribute/JSXNameSpacedName": Fr.k.attributeName,
        "JSXBuiltin/JSXIdentifier": Fr.k.standard(Fr.k.tagName)
      }),
      Ar = {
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
      dr = {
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
      Ir = {
        __proto__: null,
        "<": 193
      },
      Xr = Hr.deserialize({
        version: 14,
        states: "$F|Q%TQlOOO%[QlOOO'_QpOOP(lO`OOO*zQ!0MxO'#CiO+RO#tO'#CjO+aO&jO'#CjO+oO#@ItO'#DaO.QQlO'#DgO.bQlO'#DrO%[QlO'#DzO0fQlO'#ESOOQ!0Lf'#E['#E[O1PQ`O'#EXOOQO'#Ep'#EpOOQO'#Il'#IlO1XQ`O'#GsO1dQ`O'#EoO1iQ`O'#EoO3hQ!0MxO'#JrO6[Q!0MxO'#JsO6uQ`O'#F]O6zQ,UO'#FtOOQ!0Lf'#Ff'#FfO7VO7dO'#FfO9XQMhO'#F|O9`Q`O'#F{OOQ!0Lf'#Js'#JsOOQ!0Lb'#Jr'#JrO9eQ`O'#GwOOQ['#K_'#K_O9pQ`O'#IYO9uQ!0LrO'#IZOOQ['#J`'#J`OOQ['#I_'#I_Q`QlOOQ`QlOOO9}Q!L^O'#DvO:UQlO'#EOO:]QlO'#EQO9kQ`O'#GsO:dQMhO'#CoO:rQ`O'#EnO:}Q`O'#EyO;hQMhO'#FeO;xQ`O'#GsOOQO'#K`'#K`O;}Q`O'#K`O<]Q`O'#G{O<]Q`O'#G|O<]Q`O'#HOO9kQ`O'#HRO=SQ`O'#HUO>kQ`O'#CeO>{Q`O'#HcO?TQ`O'#HiO?TQ`O'#HkO`QlO'#HmO?TQ`O'#HoO?TQ`O'#HrO?YQ`O'#HxO?_Q!0LsO'#IOO%[QlO'#IQO?jQ!0LsO'#ISO?uQ!0LsO'#IUO9uQ!0LrO'#IWO@QQ!0MxO'#CiOASQpO'#DlQOQ`OOO%[QlO'#EQOAjQ`O'#ETO:dQMhO'#EnOAuQ`O'#EnOBQQ!bO'#FeOOQ['#Cg'#CgOOQ!0Lb'#Dq'#DqOOQ!0Lb'#Jv'#JvO%[QlO'#JvOOQO'#Jy'#JyOOQO'#Ih'#IhOCQQpO'#EgOOQ!0Lb'#Ef'#EfOOQ!0Lb'#J}'#J}OC|Q!0MSO'#EgODWQpO'#EWOOQO'#Jx'#JxODlQpO'#JyOEyQpO'#EWODWQpO'#EgPFWO&2DjO'#CbPOOO)CD})CD}OOOO'#I`'#I`OFcO#tO,59UOOQ!0Lh,59U,59UOOOO'#Ia'#IaOFqO&jO,59UOGPQ!L^O'#DcOOOO'#Ic'#IcOGWO#@ItO,59{OOQ!0Lf,59{,59{OGfQlO'#IdOGyQ`O'#JtOIxQ!fO'#JtO+}QlO'#JtOJPQ`O,5:ROJgQ`O'#EpOJtQ`O'#KTOKPQ`O'#KSOKPQ`O'#KSOKXQ`O,5;^OK^Q`O'#KROOQ!0Ln,5:^,5:^OKeQlO,5:^OMcQ!0MxO,5:fONSQ`O,5:nONmQ!0LrO'#KQONtQ`O'#KPO9eQ`O'#KPO! YQ`O'#KPO! bQ`O,5;]O! gQ`O'#KPO!#lQ!fO'#JsOOQ!0Lh'#Ci'#CiO%[QlO'#ESO!$[Q!fO,5:sOOQS'#Jz'#JzOOQO-E<j-E<jO9kQ`O,5=_O!$rQ`O,5=_O!$wQlO,5;ZO!&zQMhO'#EkO!(eQ`O,5;ZO!(jQlO'#DyO!(tQpO,5;dO!(|QpO,5;dO%[QlO,5;dOOQ['#FT'#FTOOQ['#FV'#FVO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eOOQ['#FZ'#FZO!)[QlO,5;tOOQ!0Lf,5;y,5;yOOQ!0Lf,5;z,5;zOOQ!0Lf,5;|,5;|O%[QlO'#IpO!+_Q!0LrO,5<iO%[QlO,5;eO!&zQMhO,5;eO!+|QMhO,5;eO!-nQMhO'#E^O%[QlO,5;wOOQ!0Lf,5;{,5;{O!-uQ,UO'#FjO!.rQ,UO'#KXO!.^Q,UO'#KXO!.yQ,UO'#KXOOQO'#KX'#KXO!/_Q,UO,5<SOOOW,5<`,5<`O!/pQlO'#FvOOOW'#Io'#IoO7VO7dO,5<QO!/wQ,UO'#FxOOQ!0Lf,5<Q,5<QO!0hQ$IUO'#CyOOQ!0Lh'#C}'#C}O!0{O#@ItO'#DRO!1iQMjO,5<eO!1pQ`O,5<hO!3YQ(CWO'#GXO!3jQ`O'#GYO!3oQ`O'#GYO!5_Q(CWO'#G^O!6dQpO'#GbOOQO'#Gn'#GnO!,TQMhO'#GmOOQO'#Gp'#GpO!,TQMhO'#GoO!7VQ$IUO'#JlOOQ!0Lh'#Jl'#JlO!7aQ`O'#JkO!7oQ`O'#JjO!7wQ`O'#CuOOQ!0Lh'#C{'#C{O!8YQ`O'#C}OOQ!0Lh'#DV'#DVOOQ!0Lh'#DX'#DXO!8_Q`O,5<eO1SQ`O'#DZO!,TQMhO'#GPO!,TQMhO'#GRO!8gQ`O'#GTO!8lQ`O'#GUO!3oQ`O'#G[O!,TQMhO'#GaO<]Q`O'#JkO!8qQ`O'#EqO!9`Q`O,5<gOOQ!0Lb'#Cr'#CrO!9hQ`O'#ErO!:bQpO'#EsOOQ!0Lb'#KR'#KRO!:iQ!0LrO'#KaO9uQ!0LrO,5=cO`QlO,5>tOOQ['#Jh'#JhOOQ[,5>u,5>uOOQ[-E<]-E<]O!<hQ!0MxO,5:bO!:]QpO,5:`O!?RQ!0MxO,5:jO%[QlO,5:jO!AiQ!0MxO,5:lOOQO,5@z,5@zO!BYQMhO,5=_O!BhQ!0LrO'#JiO9`Q`O'#JiO!ByQ!0LrO,59ZO!CUQpO,59ZO!C^QMhO,59ZO:dQMhO,59ZO!CiQ`O,5;ZO!CqQ`O'#HbO!DVQ`O'#KdO%[QlO,5;}O!:]QpO,5<PO!D_Q`O,5=zO!DdQ`O,5=zO!DiQ`O,5=zO!DwQ`O,5=zO9uQ!0LrO,5=zO<]Q`O,5=jOOQO'#Cy'#CyO!EOQpO,5=gO!EWQMhO,5=hO!EcQ`O,5=jO!EhQ!bO,5=mO!EpQ`O'#K`O?YQ`O'#HWO9kQ`O'#HYO!EuQ`O'#HYO:dQMhO'#H[O!EzQ`O'#H[OOQ[,5=p,5=pO!FPQ`O'#H]O!FbQ`O'#CoO!FgQ`O,59PO!FqQ`O,59PO!HvQlO,59POOQ[,59P,59PO!IWQ!0LrO,59PO%[QlO,59PO!KcQlO'#HeOOQ['#Hf'#HfOOQ['#Hg'#HgO`QlO,5=}O!KyQ`O,5=}O`QlO,5>TO`QlO,5>VO!LOQ`O,5>XO`QlO,5>ZO!LTQ`O,5>^O!LYQlO,5>dOOQ[,5>j,5>jO%[QlO,5>jO9uQ!0LrO,5>lOOQ[,5>n,5>nO#!dQ`O,5>nOOQ[,5>p,5>pO#!dQ`O,5>pOOQ[,5>r,5>rO##QQpO'#D_O%[QlO'#JvO##sQpO'#JvO##}QpO'#DmO#$`QpO'#DmO#&qQlO'#DmO#&xQ`O'#JuO#'QQ`O,5:WO#'VQ`O'#EtO#'eQ`O'#KUO#'mQ`O,5;_O#'rQpO'#DmO#(PQpO'#EVOOQ!0Lf,5:o,5:oO%[QlO,5:oO#(WQ`O,5:oO?YQ`O,5;YO!CUQpO,5;YO!C^QMhO,5;YO:dQMhO,5;YO#(`Q`O,5@bO#(eQ07dO,5:sOOQO-E<f-E<fO#)kQ!0MSO,5;RODWQpO,5:rO#)uQpO,5:rODWQpO,5;RO!ByQ!0LrO,5:rOOQ!0Lb'#Ej'#EjOOQO,5;R,5;RO%[QlO,5;RO#*SQ!0LrO,5;RO#*_Q!0LrO,5;RO!CUQpO,5:rOOQO,5;X,5;XO#*mQ!0LrO,5;RPOOO'#I^'#I^P#+RO&2DjO,58|POOO,58|,58|OOOO-E<^-E<^OOQ!0Lh1G.p1G.pOOOO-E<_-E<_OOOO,59},59}O#+^Q!bO,59}OOOO-E<a-E<aOOQ!0Lf1G/g1G/gO#+cQ!fO,5?OO+}QlO,5?OOOQO,5?U,5?UO#+mQlO'#IdOOQO-E<b-E<bO#+zQ`O,5@`O#,SQ!fO,5@`O#,ZQ`O,5@nOOQ!0Lf1G/m1G/mO%[QlO,5@oO#,cQ`O'#IjOOQO-E<h-E<hO#,ZQ`O,5@nOOQ!0Lb1G0x1G0xOOQ!0Ln1G/x1G/xOOQ!0Ln1G0Y1G0YO%[QlO,5@lO#,wQ!0LrO,5@lO#-YQ!0LrO,5@lO#-aQ`O,5@kO9eQ`O,5@kO#-iQ`O,5@kO#-wQ`O'#ImO#-aQ`O,5@kOOQ!0Lb1G0w1G0wO!(tQpO,5:uO!)PQpO,5:uOOQS,5:w,5:wO#.iQdO,5:wO#.qQMhO1G2yO9kQ`O1G2yOOQ!0Lf1G0u1G0uO#/PQ!0MxO1G0uO#0UQ!0MvO,5;VOOQ!0Lh'#GW'#GWO#0rQ!0MzO'#JlO!$wQlO1G0uO#2}Q!fO'#JwO%[QlO'#JwO#3XQ`O,5:eOOQ!0Lh'#D_'#D_OOQ!0Lf1G1O1G1OO%[QlO1G1OOOQ!0Lf1G1f1G1fO#3^Q`O1G1OO#5rQ!0MxO1G1PO#5yQ!0MxO1G1PO#8aQ!0MxO1G1PO#8hQ!0MxO1G1PO#;OQ!0MxO1G1PO#=fQ!0MxO1G1PO#=mQ!0MxO1G1PO#=tQ!0MxO1G1PO#@[Q!0MxO1G1PO#@cQ!0MxO1G1PO#BpQ?MtO'#CiO#DkQ?MtO1G1`O#DrQ?MtO'#JsO#EVQ!0MxO,5?[OOQ!0Lb-E<n-E<nO#GdQ!0MxO1G1PO#HaQ!0MzO1G1POOQ!0Lf1G1P1G1PO#IdQMjO'#J|O#InQ`O,5:xO#IsQ!0MxO1G1cO#JgQ,UO,5<WO#JoQ,UO,5<XO#JwQ,UO'#FoO#K`Q`O'#FnOOQO'#KY'#KYOOQO'#In'#InO#KeQ,UO1G1nOOQ!0Lf1G1n1G1nOOOW1G1y1G1yO#KvQ?MtO'#JrO#LQQ`O,5<bO!)[QlO,5<bOOOW-E<m-E<mOOQ!0Lf1G1l1G1lO#LVQpO'#KXOOQ!0Lf,5<d,5<dO#L_QpO,5<dO#LdQMhO'#DTOOOO'#Ib'#IbO#LkO#@ItO,59mOOQ!0Lh,59m,59mO%[QlO1G2PO!8lQ`O'#IrO#LvQ`O,5<zOOQ!0Lh,5<w,5<wO!,TQMhO'#IuO#MdQMjO,5=XO!,TQMhO'#IwO#NVQMjO,5=ZO!&zQMhO,5=]OOQO1G2S1G2SO#NaQ!dO'#CrO#NtQ(CWO'#ErO$ |QpO'#GbO$!dQ!dO,5<sO$!kQ`O'#K[O9eQ`O'#K[O$!yQ`O,5<uO$#aQ!dO'#C{O!,TQMhO,5<tO$#kQ`O'#GZO$$PQ`O,5<tO$$UQ!dO'#GWO$$cQ!dO'#K]O$$mQ`O'#K]O!&zQMhO'#K]O$$rQ`O,5<xO$$wQlO'#JvO$%RQpO'#GcO#$`QpO'#GcO$%dQ`O'#GgO!3oQ`O'#GkO$%iQ!0LrO'#ItO$%tQpO,5<|OOQ!0Lp,5<|,5<|O$%{QpO'#GcO$&YQpO'#GdO$&kQpO'#GdO$&pQMjO,5=XO$'QQMjO,5=ZOOQ!0Lh,5=^,5=^O!,TQMhO,5@VO!,TQMhO,5@VO$'bQ`O'#IyO$'vQ`O,5@UO$(OQ`O,59aOOQ!0Lh,59i,59iO$(TQ`O,5@VO$)TQ$IYO,59uOOQ!0Lh'#Jp'#JpO$)vQMjO,5<kO$*iQMjO,5<mO@zQ`O,5<oOOQ!0Lh,5<p,5<pO$*sQ`O,5<vO$*xQMjO,5<{O$+YQ`O'#KPO!$wQlO1G2RO$+_Q`O1G2RO9eQ`O'#KSO9eQ`O'#EtO%[QlO'#EtO9eQ`O'#I{O$+dQ!0LrO,5@{OOQ[1G2}1G2}OOQ[1G4`1G4`OOQ!0Lf1G/|1G/|OOQ!0Lf1G/z1G/zO$-fQ!0MxO1G0UOOQ[1G2y1G2yO!&zQMhO1G2yO%[QlO1G2yO#.tQ`O1G2yO$/jQMhO'#EkOOQ!0Lb,5@T,5@TO$/wQ!0LrO,5@TOOQ[1G.u1G.uO!ByQ!0LrO1G.uO!CUQpO1G.uO!C^QMhO1G.uO$0YQ`O1G0uO$0_Q`O'#CiO$0jQ`O'#KeO$0rQ`O,5=|O$0wQ`O'#KeO$0|Q`O'#KeO$1[Q`O'#JRO$1jQ`O,5AOO$1rQ!fO1G1iOOQ!0Lf1G1k1G1kO9kQ`O1G3fO@zQ`O1G3fO$1yQ`O1G3fO$2OQ`O1G3fO!DiQ`O1G3fO9uQ!0LrO1G3fOOQ[1G3f1G3fO!EcQ`O1G3UO!&zQMhO1G3RO$2TQ`O1G3ROOQ[1G3S1G3SO!&zQMhO1G3SO$2YQ`O1G3SO$2bQpO'#HQOOQ[1G3U1G3UO!6_QpO'#I}O!EhQ!bO1G3XOOQ[1G3X1G3XOOQ[,5=r,5=rO$2jQMhO,5=tO9kQ`O,5=tO$%dQ`O,5=vO9`Q`O,5=vO!CUQpO,5=vO!C^QMhO,5=vO:dQMhO,5=vO$2xQ`O'#KcO$3TQ`O,5=wOOQ[1G.k1G.kO$3YQ!0LrO1G.kO@zQ`O1G.kO$3eQ`O1G.kO9uQ!0LrO1G.kO$5mQ!fO,5AQO$5zQ`O,5AQO9eQ`O,5AQO$6VQlO,5>PO$6^Q`O,5>POOQ[1G3i1G3iO`QlO1G3iOOQ[1G3o1G3oOOQ[1G3q1G3qO?TQ`O1G3sO$6cQlO1G3uO$:gQlO'#HtOOQ[1G3x1G3xO$:tQ`O'#HzO?YQ`O'#H|OOQ[1G4O1G4OO$:|QlO1G4OO9uQ!0LrO1G4UOOQ[1G4W1G4WOOQ!0Lb'#G_'#G_O9uQ!0LrO1G4YO9uQ!0LrO1G4[O$?TQ`O,5@bO!)[QlO,5;`O9eQ`O,5;`O?YQ`O,5:XO!)[QlO,5:XO!CUQpO,5:XO$?YQ?MtO,5:XOOQO,5;`,5;`O$?dQpO'#IeO$?zQ`O,5@aOOQ!0Lf1G/r1G/rO$@SQpO'#IkO$@^Q`O,5@pOOQ!0Lb1G0y1G0yO#$`QpO,5:XOOQO'#Ig'#IgO$@fQpO,5:qOOQ!0Ln,5:q,5:qO#(ZQ`O1G0ZOOQ!0Lf1G0Z1G0ZO%[QlO1G0ZOOQ!0Lf1G0t1G0tO?YQ`O1G0tO!CUQpO1G0tO!C^QMhO1G0tOOQ!0Lb1G5|1G5|O!ByQ!0LrO1G0^OOQO1G0m1G0mO%[QlO1G0mO$@mQ!0LrO1G0mO$@xQ!0LrO1G0mO!CUQpO1G0^ODWQpO1G0^O$AWQ!0LrO1G0mOOQO1G0^1G0^O$AlQ!0MxO1G0mPOOO-E<[-E<[POOO1G.h1G.hOOOO1G/i1G/iO$AvQ!bO,5<iO$BOQ!fO1G4jOOQO1G4p1G4pO%[QlO,5?OO$BYQ`O1G5zO$BbQ`O1G6YO$BjQ!fO1G6ZO9eQ`O,5?UO$BtQ!0MxO1G6WO%[QlO1G6WO$CUQ!0LrO1G6WO$CgQ`O1G6VO$CgQ`O1G6VO9eQ`O1G6VO$CoQ`O,5?XO9eQ`O,5?XOOQO,5?X,5?XO$DTQ`O,5?XO$+YQ`O,5?XOOQO-E<k-E<kOOQS1G0a1G0aOOQS1G0c1G0cO#.lQ`O1G0cOOQ[7+(e7+(eO!&zQMhO7+(eO%[QlO7+(eO$DcQ`O7+(eO$DnQMhO7+(eO$D|Q!0MzO,5=XO$GXQ!0MzO,5=ZO$IdQ!0MzO,5=XO$KuQ!0MzO,5=ZO$NWQ!0MzO,59uO%!]Q!0MzO,5<kO%$hQ!0MzO,5<mO%&sQ!0MzO,5<{OOQ!0Lf7+&a7+&aO%)UQ!0MxO7+&aO%)xQlO'#IfO%*VQ`O,5@cO%*_Q!fO,5@cOOQ!0Lf1G0P1G0PO%*iQ`O7+&jOOQ!0Lf7+&j7+&jO%*nQ?MtO,5:fO%[QlO7+&zO%*xQ?MtO,5:bO%+VQ?MtO,5:jO%+aQ?MtO,5:lO%+kQMhO'#IiO%+uQ`O,5@hOOQ!0Lh1G0d1G0dOOQO1G1r1G1rOOQO1G1s1G1sO%+}Q!jO,5<ZO!)[QlO,5<YOOQO-E<l-E<lOOQ!0Lf7+'Y7+'YOOOW7+'e7+'eOOOW1G1|1G1|O%,YQ`O1G1|OOQ!0Lf1G2O1G2OOOOO,59o,59oO%,_Q!dO,59oOOOO-E<`-E<`OOQ!0Lh1G/X1G/XO%,fQ!0MxO7+'kOOQ!0Lh,5?^,5?^O%-YQMhO1G2fP%-aQ`O'#IrPOQ!0Lh-E<p-E<pO%-}QMjO,5?aOOQ!0Lh-E<s-E<sO%.pQMjO,5?cOOQ!0Lh-E<u-E<uO%.zQ!dO1G2wO%/RQ!dO'#CrO%/iQMhO'#KSO$$wQlO'#JvOOQ!0Lh1G2_1G2_O%/sQ`O'#IqO%0[Q`O,5@vO%0[Q`O,5@vO%0dQ`O,5@vO%0oQ`O,5@vOOQO1G2a1G2aO%0}QMjO1G2`O$+YQ`O'#K[O!,TQMhO1G2`O%1_Q(CWO'#IsO%1lQ`O,5@wO!&zQMhO,5@wO%1tQ!dO,5@wOOQ!0Lh1G2d1G2dO%4UQ!fO'#CiO%4`Q`O,5=POOQ!0Lb,5<},5<}O%4hQpO,5<}OOQ!0Lb,5=O,5=OOCwQ`O,5<}O%4sQpO,5<}OOQ!0Lb,5=R,5=RO$+YQ`O,5=VOOQO,5?`,5?`OOQO-E<r-E<rOOQ!0Lp1G2h1G2hO#$`QpO,5<}O$$wQlO,5=PO%5RQ`O,5=OO%5^QpO,5=OO!,TQMhO'#IuO%6WQMjO1G2sO!,TQMhO'#IwO%6yQMjO1G2uO%7TQMjO1G5qO%7_QMjO1G5qOOQO,5?e,5?eOOQO-E<w-E<wOOQO1G.{1G.{O!,TQMhO1G5qO!,TQMhO1G5qO!:]QpO,59wO%[QlO,59wOOQ!0Lh,5<j,5<jO%7lQ`O1G2ZO!,TQMhO1G2bO%7qQ!0MxO7+'mOOQ!0Lf7+'m7+'mO!$wQlO7+'mO%8eQ`O,5;`OOQ!0Lb,5?g,5?gOOQ!0Lb-E<y-E<yO%8jQ!dO'#K^O#(ZQ`O7+(eO4UQ!fO7+(eO$DfQ`O7+(eO%8tQ!0MvO'#CiO%9XQ!0MvO,5=SO%9lQ`O,5=SO%9tQ`O,5=SOOQ!0Lb1G5o1G5oOOQ[7+$a7+$aO!ByQ!0LrO7+$aO!CUQpO7+$aO!$wQlO7+&aO%9yQ`O'#JQO%:bQ`O,5APOOQO1G3h1G3hO9kQ`O,5APO%:bQ`O,5APO%:jQ`O,5APOOQO,5?m,5?mOOQO-E=P-E=POOQ!0Lf7+'T7+'TO%:oQ`O7+)QO9uQ!0LrO7+)QO9kQ`O7+)QO@zQ`O7+)QO%:tQ`O7+)QOOQ[7+)Q7+)QOOQ[7+(p7+(pO%:yQ!0MvO7+(mO!&zQMhO7+(mO!E^Q`O7+(nOOQ[7+(n7+(nO!&zQMhO7+(nO%;TQ`O'#KbO%;`Q`O,5=lOOQO,5?i,5?iOOQO-E<{-E<{OOQ[7+(s7+(sO%<rQpO'#HZOOQ[1G3`1G3`O!&zQMhO1G3`O%[QlO1G3`O%<yQ`O1G3`O%=UQMhO1G3`O9uQ!0LrO1G3bO$%dQ`O1G3bO9`Q`O1G3bO!CUQpO1G3bO!C^QMhO1G3bO%=dQ`O'#JPO%=xQ`O,5@}O%>QQpO,5@}OOQ!0Lb1G3c1G3cOOQ[7+$V7+$VO@zQ`O7+$VO9uQ!0LrO7+$VO%>]Q`O7+$VO%[QlO1G6lO%[QlO1G6mO%>bQ!0LrO1G6lO%>lQlO1G3kO%>sQ`O1G3kO%>xQlO1G3kOOQ[7+)T7+)TO9uQ!0LrO7+)_O`QlO7+)aOOQ['#Kh'#KhOOQ['#JS'#JSO%?PQlO,5>`OOQ[,5>`,5>`O%[QlO'#HuO%?^Q`O'#HwOOQ[,5>f,5>fO9eQ`O,5>fOOQ[,5>h,5>hOOQ[7+)j7+)jOOQ[7+)p7+)pOOQ[7+)t7+)tOOQ[7+)v7+)vO%?cQpO1G5|O%?}Q?MtO1G0zO%@XQ`O1G0zOOQO1G/s1G/sO%@dQ?MtO1G/sO?YQ`O1G/sO!)[QlO'#DmOOQO,5?P,5?POOQO-E<c-E<cOOQO,5?V,5?VOOQO-E<i-E<iO!CUQpO1G/sOOQO-E<e-E<eOOQ!0Ln1G0]1G0]OOQ!0Lf7+%u7+%uO#(ZQ`O7+%uOOQ!0Lf7+&`7+&`O?YQ`O7+&`O!CUQpO7+&`OOQO7+%x7+%xO$AlQ!0MxO7+&XOOQO7+&X7+&XO%[QlO7+&XO%@nQ!0LrO7+&XO!ByQ!0LrO7+%xO!CUQpO7+%xO%@yQ!0LrO7+&XO%AXQ!0MxO7++rO%[QlO7++rO%AiQ`O7++qO%AiQ`O7++qOOQO1G4s1G4sO9eQ`O1G4sO%AqQ`O1G4sOOQS7+%}7+%}O#(ZQ`O<<LPO4UQ!fO<<LPO%BPQ`O<<LPOOQ[<<LP<<LPO!&zQMhO<<LPO%[QlO<<LPO%BXQ`O<<LPO%BdQ!0MzO,5?aO%DoQ!0MzO,5?cO%FzQ!0MzO1G2`O%I]Q!0MzO1G2sO%KhQ!0MzO1G2uO%MsQ!fO,5?QO%[QlO,5?QOOQO-E<d-E<dO%M}Q`O1G5}OOQ!0Lf<<JU<<JUO%NVQ?MtO1G0uO&!^Q?MtO1G1PO&!eQ?MtO1G1PO&$fQ?MtO1G1PO&$mQ?MtO1G1PO&&nQ?MtO1G1PO&(oQ?MtO1G1PO&(vQ?MtO1G1PO&(}Q?MtO1G1PO&+OQ?MtO1G1PO&+VQ?MtO1G1PO&+^Q!0MxO<<JfO&-UQ?MtO1G1PO&.RQ?MvO1G1PO&/UQ?MvO'#JlO&1[Q?MtO1G1cO&1iQ?MtO1G0UO&1sQMjO,5?TOOQO-E<g-E<gO!)[QlO'#FqOOQO'#KZ'#KZOOQO1G1u1G1uO&1}Q`O1G1tO&2SQ?MtO,5?[OOOW7+'h7+'hOOOO1G/Z1G/ZO&2^Q!dO1G4xOOQ!0Lh7+(Q7+(QP!&zQMhO,5?^O!,TQMhO7+(cO&2eQ`O,5?]O9eQ`O,5?]O$+YQ`O,5?]OOQO-E<o-E<oO&2sQ`O1G6bO&2sQ`O1G6bO&2{Q`O1G6bO&3WQMjO7+'zO&3hQ!dO,5?_O&3rQ`O,5?_O!&zQMhO,5?_OOQO-E<q-E<qO&3wQ!dO1G6cO&4RQ`O1G6cO&4ZQ`O1G2kO!&zQMhO1G2kOOQ!0Lb1G2i1G2iOOQ!0Lb1G2j1G2jO%4hQpO1G2iO!CUQpO1G2iOCwQ`O1G2iOOQ!0Lb1G2q1G2qO&4`QpO1G2iO&4nQ`O1G2kO$+YQ`O1G2jOCwQ`O1G2jO$$wQlO1G2kO&4vQ`O1G2jO&5jQMjO,5?aOOQ!0Lh-E<t-E<tO&6]QMjO,5?cOOQ!0Lh-E<v-E<vO!,TQMhO7++]O&6gQMjO7++]O&6qQMjO7++]OOQ!0Lh1G/c1G/cO&7OQ`O1G/cOOQ!0Lh7+'u7+'uO&7TQMjO7+'|O&7eQ!0MxO<<KXOOQ!0Lf<<KX<<KXO&8XQ`O1G0zO!&zQMhO'#IzO&8^Q`O,5@xO&:`Q!fO<<LPO!&zQMhO1G2nO&:gQ!0LrO1G2nOOQ[<<G{<<G{O!ByQ!0LrO<<G{O&:xQ!0MxO<<I{OOQ!0Lf<<I{<<I{OOQO,5?l,5?lO&;lQ`O,5?lO&;qQ`O,5?lOOQO-E=O-E=OO&<PQ`O1G6kO&<PQ`O1G6kO9kQ`O1G6kO@zQ`O<<LlOOQ[<<Ll<<LlO&<XQ`O<<LlO9uQ!0LrO<<LlO9kQ`O<<LlOOQ[<<LX<<LXO%:yQ!0MvO<<LXOOQ[<<LY<<LYO!E^Q`O<<LYO&<^QpO'#I|O&<iQ`O,5@|O!)[QlO,5@|OOQ[1G3W1G3WOOQO'#JO'#JOO9uQ!0LrO'#JOO&<qQpO,5=uOOQ[,5=u,5=uO&<xQpO'#EgO&=PQpO'#GeO&=UQ`O7+(zO&=ZQ`O7+(zOOQ[7+(z7+(zO!&zQMhO7+(zO%[QlO7+(zO&=cQ`O7+(zOOQ[7+(|7+(|O9uQ!0LrO7+(|O$%dQ`O7+(|O9`Q`O7+(|O!CUQpO7+(|O&=nQ`O,5?kOOQO-E<}-E<}OOQO'#H^'#H^O&=yQ`O1G6iO9uQ!0LrO<<GqOOQ[<<Gq<<GqO@zQ`O<<GqO&>RQ`O7+,WO&>WQ`O7+,XO%[QlO7+,WO%[QlO7+,XOOQ[7+)V7+)VO&>]Q`O7+)VO&>bQlO7+)VO&>iQ`O7+)VOOQ[<<Ly<<LyOOQ[<<L{<<L{OOQ[-E=Q-E=QOOQ[1G3z1G3zO&>nQ`O,5>aOOQ[,5>c,5>cO&>sQ`O1G4QO9eQ`O7+&fO!)[QlO7+&fOOQO7+%_7+%_O&>xQ?MtO1G6ZO?YQ`O7+%_OOQ!0Lf<<Ia<<IaOOQ!0Lf<<Iz<<IzO?YQ`O<<IzOOQO<<Is<<IsO$AlQ!0MxO<<IsO%[QlO<<IsOOQO<<Id<<IdO!ByQ!0LrO<<IdO&?SQ!0LrO<<IsO&?_Q!0MxO<= ^O&?oQ`O<= ]OOQO7+*_7+*_O9eQ`O7+*_OOQ[ANAkANAkO&?wQ!fOANAkO!&zQMhOANAkO#(ZQ`OANAkO4UQ!fOANAkO&@OQ`OANAkO%[QlOANAkO&@WQ!0MzO7+'zO&BiQ!0MzO,5?aO&DtQ!0MzO,5?cO&GPQ!0MzO7+'|O&IbQ!fO1G4lO&IlQ?MtO7+&aO&KpQ?MvO,5=XO&MwQ?MvO,5=ZO&NXQ?MvO,5=XO&NiQ?MvO,5=ZO&NyQ?MvO,59uO'#PQ?MvO,5<kO'%SQ?MvO,5<mO''hQ?MvO,5<{O')^Q?MtO7+'kO')kQ?MtO7+'mO')xQ`O,5<]OOQO7+'`7+'`OOQ!0Lh7+*d7+*dO')}QMjO<<K}OOQO1G4w1G4wO'*UQ`O1G4wO'*aQ`O1G4wO'*oQ`O7++|O'*oQ`O7++|O!&zQMhO1G4yO'*wQ!dO1G4yO'+RQ`O7++}O'+ZQ`O7+(VO'+fQ!dO7+(VOOQ!0Lb7+(T7+(TOOQ!0Lb7+(U7+(UO!CUQpO7+(TOCwQ`O7+(TO'+pQ`O7+(VO!&zQMhO7+(VO$+YQ`O7+(UO'+uQ`O7+(VOCwQ`O7+(UO'+}QMjO<<NwO!,TQMhO<<NwOOQ!0Lh7+$}7+$}O',XQ!dO,5?fOOQO-E<x-E<xO',cQ!0MvO7+(YO!&zQMhO7+(YOOQ[AN=gAN=gO9kQ`O1G5WOOQO1G5W1G5WO',sQ`O1G5WO',xQ`O7+,VO',xQ`O7+,VO9uQ!0LrOANBWO@zQ`OANBWOOQ[ANBWANBWO'-QQ`OANBWOOQ[ANAsANAsOOQ[ANAtANAtO'-VQ`O,5?hOOQO-E<z-E<zO'-bQ?MtO1G6hOOQO,5?j,5?jOOQO-E<|-E<|OOQ[1G3a1G3aO'-lQ`O,5=POOQ[<<Lf<<LfO!&zQMhO<<LfO&=UQ`O<<LfO'-qQ`O<<LfO%[QlO<<LfOOQ[<<Lh<<LhO9uQ!0LrO<<LhO$%dQ`O<<LhO9`Q`O<<LhO'-yQpO1G5VO'.UQ`O7+,TOOQ[AN=]AN=]O9uQ!0LrOAN=]OOQ[<= r<= rOOQ[<= s<= sO'.^Q`O<= rO'.cQ`O<= sOOQ[<<Lq<<LqO'.hQ`O<<LqO'.mQlO<<LqOOQ[1G3{1G3{O?YQ`O7+)lO'.tQ`O<<JQO'/PQ?MtO<<JQOOQO<<Hy<<HyOOQ!0LfAN?fAN?fOOQOAN?_AN?_O$AlQ!0MxOAN?_OOQOAN?OAN?OO%[QlOAN?_OOQO<<My<<MyOOQ[G27VG27VO!&zQMhOG27VO#(ZQ`OG27VO'/ZQ!fOG27VO4UQ!fOG27VO'/bQ`OG27VO'/jQ?MtO<<JfO'/wQ?MvO1G2`O'1mQ?MvO,5?aO'3pQ?MvO,5?cO'5sQ?MvO1G2sO'7vQ?MvO1G2uO'9yQ?MtO<<KXO':WQ?MtO<<I{OOQO1G1w1G1wO!,TQMhOANAiOOQO7+*c7+*cO':eQ`O7+*cO':pQ`O<= hO':xQ!dO7+*eOOQ!0Lb<<Kq<<KqO$+YQ`O<<KqOCwQ`O<<KqO';SQ`O<<KqO!&zQMhO<<KqOOQ!0Lb<<Ko<<KoO!CUQpO<<KoO';_Q!dO<<KqOOQ!0Lb<<Kp<<KpO';iQ`O<<KqO!&zQMhO<<KqO$+YQ`O<<KpO';nQMjOANDcO';xQ!0MvO<<KtOOQO7+*r7+*rO9kQ`O7+*rO'<YQ`O<= qOOQ[G27rG27rO9uQ!0LrOG27rO@zQ`OG27rO!)[QlO1G5SO'<bQ`O7+,SO'<jQ`O1G2kO&=UQ`OANBQOOQ[ANBQANBQO!&zQMhOANBQO'<oQ`OANBQOOQ[ANBSANBSO9uQ!0LrOANBSO$%dQ`OANBSOOQO'#H_'#H_OOQO7+*q7+*qOOQ[G22wG22wOOQ[ANE^ANE^OOQ[ANE_ANE_OOQ[ANB]ANB]O'<wQ`OANB]OOQ[<<MW<<MWO!)[QlOAN?lOOQOG24yG24yO$AlQ!0MxOG24yO#(ZQ`OLD,qOOQ[LD,qLD,qO!&zQMhOLD,qO'<|Q!fOLD,qO'=TQ?MvO7+'zO'>yQ?MvO,5?aO'@|Q?MvO,5?cO'CPQ?MvO7+'|O'DuQMjOG27TOOQO<<M}<<M}OOQ!0LbANA]ANA]O$+YQ`OANA]OCwQ`OANA]O'EVQ!dOANA]OOQ!0LbANAZANAZO'E^Q`OANA]O!&zQMhOANA]O'EiQ!dOANA]OOQ!0LbANA[ANA[OOQO<<N^<<N^OOQ[LD-^LD-^O9uQ!0LrOLD-^O'EsQ?MtO7+*nOOQO'#Gf'#GfOOQ[G27lG27lO&=UQ`OG27lO!&zQMhOG27lOOQ[G27nG27nO9uQ!0LrOG27nOOQ[G27wG27wO'E}Q?MtOG25WOOQOLD*eLD*eOOQ[!$(!]!$(!]O#(ZQ`O!$(!]O!&zQMhO!$(!]O'FXQ!0MzOG27TOOQ!0LbG26wG26wO$+YQ`OG26wO'HjQ`OG26wOCwQ`OG26wO'HuQ!dOG26wO!&zQMhOG26wOOQ[!$(!x!$(!xOOQ[LD-WLD-WO&=UQ`OLD-WOOQ[LD-YLD-YOOQ[!)9Ew!)9EwO#(ZQ`O!)9EwOOQ!0LbLD,cLD,cO$+YQ`OLD,cOCwQ`OLD,cO'H|Q`OLD,cO'IXQ!dOLD,cOOQ[!$(!r!$(!rOOQ[!.K;c!.K;cO'I`Q?MvOG27TOOQ!0Lb!$( }!$( }O$+YQ`O!$( }OCwQ`O!$( }O'KUQ`O!$( }OOQ!0Lb!)9Ei!)9EiO$+YQ`O!)9EiOCwQ`O!)9EiOOQ!0Lb!.K;T!.K;TO$+YQ`O!.K;TOOQ!0Lb!4/0o!4/0oO!)[QlO'#DzO1PQ`O'#EXO'KaQ!fO'#JrO'KhQ!L^O'#DvO'KoQlO'#EOO'KvQ!fO'#CiO'N^Q!fO'#CiO!)[QlO'#EQO'NnQlO,5;ZO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO'#IpO(!qQ`O,5<iO!)[QlO,5;eO(!yQMhO,5;eO($dQMhO,5;eO!)[QlO,5;wO!&zQMhO'#GmO(!yQMhO'#GmO!&zQMhO'#GoO(!yQMhO'#GoO1SQ`O'#DZO1SQ`O'#DZO!&zQMhO'#GPO(!yQMhO'#GPO!&zQMhO'#GRO(!yQMhO'#GRO!&zQMhO'#GaO(!yQMhO'#GaO!)[QlO,5:jO($kQpO'#D_O($uQpO'#JvO!)[QlO,5@oO'NnQlO1G0uO(%PQ?MtO'#CiO!)[QlO1G2PO!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO(%ZQ!dO'#CrO!&zQMhO,5<tO(!yQMhO,5<tO'NnQlO1G2RO!)[QlO7+&zO!&zQMhO1G2`O(!yQMhO1G2`O!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO!&zQMhO1G2bO(!yQMhO1G2bO'NnQlO7+'mO'NnQlO7+&aO!&zQMhOANAiO(!yQMhOANAiO(%nQ`O'#EoO(%sQ`O'#EoO(%{Q`O'#F]O(&QQ`O'#EyO(&VQ`O'#KTO(&bQ`O'#KRO(&mQ`O,5;ZO(&rQMjO,5<eO(&yQ`O'#GYO('OQ`O'#GYO('TQ`O,5<eO(']Q`O,5<gO('eQ`O,5;ZO('mQ?MtO1G1`O('tQ`O,5<tO('yQ`O,5<tO((OQ`O,5<vO((TQ`O,5<vO((YQ`O1G2RO((_Q`O1G0uO((dQMjO<<K}O((kQMjO<<K}O((rQMhO'#F|O9`Q`O'#F{OAuQ`O'#EnO!)[QlO,5;tO!3oQ`O'#GYO!3oQ`O'#GYO!3oQ`O'#G[O!3oQ`O'#G[O!,TQMhO7+(cO!,TQMhO7+(cO%.zQ!dO1G2wO%.zQ!dO1G2wO!&zQMhO,5=]O!&zQMhO,5=]",
        stateData: "()x~O'|OS'}OSTOS(ORQ~OPYOQYOSfOY!VOaqOdzOeyOl!POpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!uwO!xxO!|]O$W|O$niO%h}O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO&W!WO&^!XO&`!YO&b!ZO&d![O&g!]O&m!^O&s!_O&u!`O&w!aO&y!bO&{!cO(TSO(VTO(YUO(aVO(o[O~OWtO~P`OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa!wOs!nO!S!oO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!xO#W!pO#X!pO#[!zO#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O(O!{O~OP]XR]X[]Xa]Xj]Xr]X!Q]X!S]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X'z]X(a]X(r]X(y]X(z]X~O!g%RX~P(qO_!}O(V#PO(W!}O(X#PO~O_#QO(X#PO(Y#PO(Z#QO~Ox#SO!U#TO(b#TO(c#VO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T<ZO(VTO(YUO(aVO(o[O~O![#ZO!]#WO!Y(hP!Y(vP~P+}O!^#cO~P`OPYOQYOSfOd!jOe!iOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(VTO(YUO(aVO(o[O~Op#mO![#iO!|]O#i#lO#j#iO(T<[O!k(sP~P.iO!l#oO(T#nO~O!x#sO!|]O%h#tO~O#k#uO~O!g#vO#k#uO~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!]$_O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa(fX'z(fX'w(fX!k(fX!Y(fX!_(fX%i(fX!g(fX~P1qO#S$dO#`$eO$Q$eOP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX!_(gX%i(gX~Oa(gX'z(gX'w(gX!Y(gX!k(gXv(gX!g(gX~P4UO#`$eO~O$]$hO$_$gO$f$mO~OSfO!_$nO$i$oO$k$qO~Oh%VOj%dOk%dOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T$sO(VTO(YUO(a$uO(y$}O(z%POg(^P~Ol%[O~P7eO!l%eO~O!S%hO!_%iO(T%gO~O!g%mO~Oa%nO'z%nO~O!Q%rO~P%[O(U!lO~P%[O%n%vO~P%[Oh%VO!l%eO(T%gO(U!lO~Oe%}O!l%eO(T%gO~Oj$RO~O!_&PO(T%gO(U!lO(VTO(YUO`)WP~O!Q&SO!l&RO%j&VO&T&WO~P;SO!x#sO~O%s&YO!S)SX!_)SX(T)SX~O(T&ZO~Ol!PO!u&`O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO~Od&eOe&dO!x&bO%h&cO%{&aO~P<bOd&hOeyOl!PO!_&gO!u&`O!xxO!|]O%h}O%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO~Ob&kO#`&nO%j&iO(U!lO~P=gO!l&oO!u&sO~O!l#oO~O!_XO~Oa%nO'x&{O'z%nO~Oa%nO'x'OO'z%nO~Oa%nO'x'QO'z%nO~O'w]X!Y]Xv]X!k]X&[]X!_]X%i]X!g]X~P(qO!b'_O!c'WO!d'WO(U!lO(VTO(YUO~Os'UO!S'TO!['XO(e'SO!^(iP!^(xP~P@nOn'bO!_'`O(T%gO~Oe'gO!l%eO(T%gO~O!Q&SO!l&RO~Os!nO!S!oO!|<VO#T!pO#U!pO#W!pO#X!pO(U!lO(VTO(YUO(e!mO(o!sO~O!b'mO!c'lO!d'lO#V!pO#['nO#]'nO~PBYOa%nOh%VO!g#vO!l%eO'z%nO(r'pO~O!p'tO#`'rO~PChOs!nO!S!oO(VTO(YUO(e!mO(o!sO~O!_XOs(mX!S(mX!b(mX!c(mX!d(mX!|(mX#T(mX#U(mX#V(mX#W(mX#X(mX#[(mX#](mX(U(mX(V(mX(Y(mX(e(mX(o(mX~O!c'lO!d'lO(U!lO~PDWO(P'xO(Q'xO(R'zO~O_!}O(V'|O(W!}O(X'|O~O_#QO(X'|O(Y'|O(Z#QO~Ov(OO~P%[Ox#SO!U#TO(b#TO(c(RO~O![(TO!Y'WX!Y'^X!]'WX!]'^X~P+}O!](VO!Y(hX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!](VO!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~O!Y(hX~PHRO!Y([O~O!Y(uX!](uX!g(uX!k(uX(r(uX~O#`(uX#k#dX!^(uX~PJUO#`(]O!Y(wX!](wX~O!](^O!Y(vX~O!Y(aO~O#`$eO~PJUO!^(bO~P`OR#zO!Q#yO!S#{O!l#xO(aVOP!na[!naj!nar!na!]!na!p!na#R!na#n!na#o!na#p!na#q!na#r!na#s!na#t!na#u!na#v!na#x!na#z!na#{!na(r!na(y!na(z!na~Oa!na'z!na'w!na!Y!na!k!nav!na!_!na%i!na!g!na~PKlO!k(cO~O!g#vO#`(dO(r'pO!](tXa(tX'z(tX~O!k(tX~PNXO!S%hO!_%iO!|]O#i(iO#j(hO(T%gO~O!](jO!k(sX~O!k(lO~O!S%hO!_%iO#j(hO(T%gO~OP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~O!g#vO!k(gX~P! uOR(nO!Q(mO!l#xO#S$dO!|!{a!S!{a~O!x!{a%h!{a!_!{a#i!{a#j!{a(T!{a~P!#vO!x(rO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~O#k(xO~O![(zO!k(kP~P%[O(e(|O(o[O~O!S)OO!l#xO(e(|O(o[O~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]$_Oa$qa'z$qa'w$qa!k$qa!Y$qa!_$qa%i$qa!g$qa~Ol)dO~P!&zOh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Og(pP~P!,TO!Q)iO!g)hO!_$^X$Z$^X$]$^X$_$^X$f$^X~O!g)hO!_({X$Z({X$]({X$_({X$f({X~O!Q)iO~P!.^O!Q)iO!_({X$Z({X$]({X$_({X$f({X~O!_)kO$Z)oO$])jO$_)jO$f)pO~O![)sO~P!)[O$]$hO$_$gO$f)wO~On$zX!Q$zX#S$zX'y$zX(y$zX(z$zX~OgmXg$zXnmX!]mX#`mX~P!0SOx)yO(b)zO(c)|O~On*VO!Q*OO'y*PO(y$}O(z%PO~Og)}O~P!1WOg*WO~Oh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S*YO!_*ZO!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op*`O![*^O(T*XO!k)OP~P!1uO#k*aO~O!l*bO~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T*dO(VTO(YUO(a$uO(y$}O(z%PO~O![*gO!Y)PP~P!3tOr*sOs!nO!S*iO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO(e!mO~O!^*pO~P!5iO#S$dOn(`X!Q(`X'y(`X(y(`X(z(`X!](`X#`(`X~Og(`X$O(`X~P!6kOn*xO#`*wOg(_X!](_X~O!]*yOg(^X~Oj%dOk%dOl%dO(T&ZOg(^P~Os*|O~Og)}O(T&ZO~O!l+SO~O(T(vO~Op+WO!S%hO![#iO!_%iO!|]O#i#lO#j#iO(T%gO!k(sP~O!g#vO#k+XO~O!S%hO![+ZO!](^O!_%iO(T%gO!Y(vP~Os'[O!S+]O![+[O(VTO(YUO(e(|O~O!^(xP~P!9|O!]+^Oa)TX'z)TX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa!ja!]!ja'z!ja'w!ja!Y!ja!k!jav!ja!_!ja%i!ja!g!ja~P!:tOR#zO!Q#yO!S#{O!l#xO(aVOP!ra[!raj!rar!ra!]!ra!p!ra#R!ra#n!ra#o!ra#p!ra#q!ra#r!ra#s!ra#t!ra#u!ra#v!ra#x!ra#z!ra#{!ra(r!ra(y!ra(z!ra~Oa!ra'z!ra'w!ra!Y!ra!k!rav!ra!_!ra%i!ra!g!ra~P!=[OR#zO!Q#yO!S#{O!l#xO(aVOP!ta[!taj!tar!ta!]!ta!p!ta#R!ta#n!ta#o!ta#p!ta#q!ta#r!ta#s!ta#t!ta#u!ta#v!ta#x!ta#z!ta#{!ta(r!ta(y!ta(z!ta~Oa!ta'z!ta'w!ta!Y!ta!k!tav!ta!_!ta%i!ta!g!ta~P!?rOh%VOn+gO!_'`O%i+fO~O!g+iOa(]X!_(]X'z(]X!](]X~Oa%nO!_XO'z%nO~Oh%VO!l%eO~Oh%VO!l%eO(T%gO~O!g#vO#k(xO~Ob+tO%j+uO(T+qO(VTO(YUO!^)XP~O!]+vO`)WX~O[+zO~O`+{O~O!_&PO(T%gO(U!lO`)WP~O%j,OO~P;SOh%VO#`,SO~Oh%VOn,VO!_$|O~O!_,XO~O!Q,ZO!_XO~O%n%vO~O!x,`O~Oe,eO~Ob,fO(T#nO(VTO(YUO!^)VP~Oe%}O~O%j!QO(T&ZO~P=gO[,kO`,jO~OPYOQYOSfOdzOeyOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!iuO!lZO!oYO!pYO!qYO!svO!xxO!|]O$niO%h}O(VTO(YUO(aVO(o[O~O!_!eO!u!gO$W!kO(T!dO~P!FyO`,jOa%nO'z%nO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa,pOl!OO!uwO%l!OO%m!OO%n!OO~P!IcO!l&oO~O&^,vO~O!_,xO~O&o,zO&q,{OP&laQ&laS&laY&laa&lad&lae&lal&lap&lar&las&lat&laz&la|&la!O&la!S&la!W&la!X&la!_&la!i&la!l&la!o&la!p&la!q&la!s&la!u&la!x&la!|&la$W&la$n&la%h&la%j&la%l&la%m&la%n&la%q&la%s&la%v&la%w&la%y&la&W&la&^&la&`&la&b&la&d&la&g&la&m&la&s&la&u&la&w&la&y&la&{&la'w&la(T&la(V&la(Y&la(a&la(o&la!^&la&e&lab&la&j&la~O(T-QO~Oh!eX!]!RX!^!RX!g!RX!g!eX!l!eX#`!RX~O!]!eX!^!eX~P#!iO!g-VO#`-UOh(jX!]#hX!^#hX!g(jX!l(jX~O!](jX!^(jX~P##[Oh%VO!g-XO!l%eO!]!aX!^!aX~Os!nO!S!oO(VTO(YUO(e!mO~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(VTO(YUO(aVO(o[O~O(T=QO~P#$qO!]-]O!^(iX~O!^-_O~O!g-VO#`-UO!]#hX!^#hX~O!]-`O!^(xX~O!^-bO~O!c-cO!d-cO(U!lO~P#$`O!^-fO~P'_On-iO!_'`O~O!Y-nO~Os!{a!b!{a!c!{a!d!{a#T!{a#U!{a#V!{a#W!{a#X!{a#[!{a#]!{a(U!{a(V!{a(Y!{a(e!{a(o!{a~P!#vO!p-sO#`-qO~PChO!c-uO!d-uO(U!lO~PDWOa%nO#`-qO'z%nO~Oa%nO!g#vO#`-qO'z%nO~Oa%nO!g#vO!p-sO#`-qO'z%nO(r'pO~O(P'xO(Q'xO(R-zO~Ov-{O~O!Y'Wa!]'Wa~P!:tO![.PO!Y'WX!]'WX~P%[O!](VO!Y(ha~O!Y(ha~PHRO!](^O!Y(va~O!S%hO![.TO!_%iO(T%gO!Y'^X!]'^X~O#`.VO!](ta!k(taa(ta'z(ta~O!g#vO~P#,wO!](jO!k(sa~O!S%hO!_%iO#j.ZO(T%gO~Op.`O!S%hO![.]O!_%iO!|]O#i._O#j.]O(T%gO!]'aX!k'aX~OR.dO!l#xO~Oh%VOn.gO!_'`O%i.fO~Oa#ci!]#ci'z#ci'w#ci!Y#ci!k#civ#ci!_#ci%i#ci!g#ci~P!:tOn>]O!Q*OO'y*PO(y$}O(z%PO~O#k#_aa#_a#`#_a'z#_a!]#_a!k#_a!_#_a!Y#_a~P#/sO#k(`XP(`XR(`X[(`Xa(`Xj(`Xr(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X'z(`X(a(`X(r(`X!k(`X!Y(`X'w(`Xv(`X!_(`X%i(`X!g(`X~P!6kO!].tO!k(kX~P!:tO!k.wO~O!Y.yO~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mia#mij#mir#mi!]#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#n#mi~P#3cO#n$OO~P#3cOP$[OR#zOr$aO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO[#mia#mij#mi!]#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#r#mi~P#6QO#r$QO~P#6QOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO(aVOa#mi!]#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#v#mi~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO(aVO(z#}Oa#mi!]#mi#z#mi#{#mi'z#mi(r#mi(y#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#x$UO~P#;VO#x#mi~P#;VO#v$SO~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO(aVO(y#|O(z#}Oa#mi!]#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#z#mi~P#={O#z$WO~P#={OP]XR]X[]Xj]Xr]X!Q]X!S]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X!]]X!^]X~O$O]X~P#@jOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO#z<gO#{<hO(aVO(r$YO(y#|O(z#}O~O$O.{O~P#BwO#S$dO#`<nO$Q<nO$O(gX!^(gX~P! uOa'da!]'da'z'da'w'da!k'da!Y'dav'da!_'da%i'da!g'da~P!:tO[#mia#mij#mir#mi!]#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO(y#mi(z#mi~P#EyOn>]O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P#EyO!]/POg(pX~P!1WOg/RO~Oa$Pi!]$Pi'z$Pi'w$Pi!Y$Pi!k$Piv$Pi!_$Pi%i$Pi!g$Pi~P!:tO$]/SO$_/SO~O$]/TO$_/TO~O!g)hO#`/UO!_$cX$Z$cX$]$cX$_$cX$f$cX~O![/VO~O!_)kO$Z/XO$])jO$_)jO$f/YO~O!]<iO!^(fX~P#BwO!^/ZO~O!g)hO$f({X~O$f/]O~Ov/^O~P!&zOx)yO(b)zO(c/aO~O!S/dO~O(y$}On%aa!Q%aa'y%aa(z%aa!]%aa#`%aa~Og%aa$O%aa~P#L{O(z%POn%ca!Q%ca'y%ca(y%ca!]%ca#`%ca~Og%ca$O%ca~P#MnO!]fX!gfX!kfX!k$zX(rfX~P!0SOp%WO![/mO!](^O(T/lO!Y(vP!Y)PP~P!1uOr*sO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO~Os<}O!S/nO![+[O!^*pO(e<|O!^(xP~P$ [O!k/oO~P#/sO!]/pO!g#vO(r'pO!k)OX~O!k/uO~OnoX!QoX'yoX(yoX(zoX~O!g#vO!koX~P$#OOp/wO!S%hO![*^O!_%iO(T%gO!k)OP~O#k/xO~O!Y$zX!]$zX!g%RX~P!0SO!]/yO!Y)PX~P#/sO!g/{O~O!Y/}O~OpkO(T0OO~P.iOh%VOr0TO!g#vO!l%eO(r'pO~O!g+iO~Oa%nO!]0XO'z%nO~O!^0ZO~P!5iO!c0[O!d0[O(U!lO~P#$`Os!nO!S0]O(VTO(YUO(e!mO~O#[0_O~Og%aa!]%aa#`%aa$O%aa~P!1WOg%ca!]%ca#`%ca$O%ca~P!1WOj%dOk%dOl%dO(T&ZOg'mX!]'mX~O!]*yOg(^a~Og0hO~On0jO#`0iOg(_a!](_a~OR0kO!Q0kO!S0lO#S$dOn}a'y}a(y}a(z}a!]}a#`}a~Og}a$O}a~P$(cO!Q*OO'y*POn$sa(y$sa(z$sa!]$sa#`$sa~Og$sa$O$sa~P$)_O!Q*OO'y*POn$ua(y$ua(z$ua!]$ua#`$ua~Og$ua$O$ua~P$*QO#k0oO~Og%Ta!]%Ta#`%Ta$O%Ta~P!1WO!g#vO~O#k0rO~O!]+^Oa)Ta'z)Ta~OR#zO!Q#yO!S#{O!l#xO(aVOP!ri[!rij!rir!ri!]!ri!p!ri#R!ri#n!ri#o!ri#p!ri#q!ri#r!ri#s!ri#t!ri#u!ri#v!ri#x!ri#z!ri#{!ri(r!ri(y!ri(z!ri~Oa!ri'z!ri'w!ri!Y!ri!k!riv!ri!_!ri%i!ri!g!ri~P$+oOh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op0{O%]0|O(T0zO~P$.VO!g+iOa(]a!_(]a'z(]a!](]a~O#k1SO~O[]X!]fX!^fX~O!]1TO!^)XX~O!^1VO~O[1WO~Ob1YO(T+qO(VTO(YUO~O!_&PO(T%gO`'uX!]'uX~O!]+vO`)Wa~O!k1]O~P!:tO[1`O~O`1aO~O#`1fO~On1iO!_$|O~O(e(|O!^)UP~Oh%VOn1rO!_1oO%i1qO~O[1|O!]1zO!^)VX~O!^1}O~O`2POa%nO'z%nO~O(T#nO(VTO(YUO~O#S$dO#`$eO$Q$eOP(gXR(gX[(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~Oj2SO&[2TOa(gX~P$3pOj2SO#`$eO&[2TO~Oa2VO~P%[Oa2XO~O&e2[OP&ciQ&ciS&ciY&cia&cid&cie&cil&cip&cir&cis&cit&ciz&ci|&ci!O&ci!S&ci!W&ci!X&ci!_&ci!i&ci!l&ci!o&ci!p&ci!q&ci!s&ci!u&ci!x&ci!|&ci$W&ci$n&ci%h&ci%j&ci%l&ci%m&ci%n&ci%q&ci%s&ci%v&ci%w&ci%y&ci&W&ci&^&ci&`&ci&b&ci&d&ci&g&ci&m&ci&s&ci&u&ci&w&ci&y&ci&{&ci'w&ci(T&ci(V&ci(Y&ci(a&ci(o&ci!^&cib&ci&j&ci~Ob2bO!^2`O&j2aO~P`O!_XO!l2dO~O&q,{OP&liQ&liS&liY&lia&lid&lie&lil&lip&lir&lis&lit&liz&li|&li!O&li!S&li!W&li!X&li!_&li!i&li!l&li!o&li!p&li!q&li!s&li!u&li!x&li!|&li$W&li$n&li%h&li%j&li%l&li%m&li%n&li%q&li%s&li%v&li%w&li%y&li&W&li&^&li&`&li&b&li&d&li&g&li&m&li&s&li&u&li&w&li&y&li&{&li'w&li(T&li(V&li(Y&li(a&li(o&li!^&li&e&lib&li&j&li~O!Y2jO~O!]!aa!^!aa~P#BwOs!nO!S!oO![2pO(e!mO!]'XX!^'XX~P@nO!]-]O!^(ia~O!]'_X!^'_X~P!9|O!]-`O!^(xa~O!^2wO~P'_Oa%nO#`3QO'z%nO~Oa%nO!g#vO#`3QO'z%nO~Oa%nO!g#vO!p3UO#`3QO'z%nO(r'pO~Oa%nO'z%nO~P!:tO!]$_Ov$qa~O!Y'Wi!]'Wi~P!:tO!](VO!Y(hi~O!](^O!Y(vi~O!Y(wi!](wi~P!:tO!](ti!k(tia(ti'z(ti~P!:tO#`3WO!](ti!k(tia(ti'z(ti~O!](jO!k(si~O!S%hO!_%iO!|]O#i3]O#j3[O(T%gO~O!S%hO!_%iO#j3[O(T%gO~On3dO!_'`O%i3cO~Oh%VOn3dO!_'`O%i3cO~O#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aav%aa!_%aa%i%aa!g%aa~P#L{O#k%caP%caR%ca[%caa%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%cav%ca!_%ca%i%ca!g%ca~P#MnO#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!]%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aa#`%aav%aa!_%aa%i%aa!g%aa~P#/sO#k%caP%caR%ca[%caa%caj%car%ca!S%ca!]%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%ca#`%cav%ca!_%ca%i%ca!g%ca~P#/sO#k}aP}a[}aa}aj}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a'z}a(a}a(r}a!k}a!Y}a'w}av}a!_}a%i}a!g}a~P$(cO#k$saP$saR$sa[$saa$saj$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa'z$sa(a$sa(r$sa!k$sa!Y$sa'w$sav$sa!_$sa%i$sa!g$sa~P$)_O#k$uaP$uaR$ua[$uaa$uaj$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua'z$ua(a$ua(r$ua!k$ua!Y$ua'w$uav$ua!_$ua%i$ua!g$ua~P$*QO#k%TaP%TaR%Ta[%Taa%Taj%Tar%Ta!S%Ta!]%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta'z%Ta(a%Ta(r%Ta!k%Ta!Y%Ta'w%Ta#`%Tav%Ta!_%Ta%i%Ta!g%Ta~P#/sOa#cq!]#cq'z#cq'w#cq!Y#cq!k#cqv#cq!_#cq%i#cq!g#cq~P!:tO![3lO!]'YX!k'YX~P%[O!].tO!k(ka~O!].tO!k(ka~P!:tO!Y3oO~O$O!na!^!na~PKlO$O!ja!]!ja!^!ja~P#BwO$O!ra!^!ra~P!=[O$O!ta!^!ta~P!?rOg']X!]']X~P!,TO!]/POg(pa~OSfO!_4TO$d4UO~O!^4YO~Ov4ZO~P#/sOa$mq!]$mq'z$mq'w$mq!Y$mq!k$mqv$mq!_$mq%i$mq!g$mq~P!:tO!Y4]O~P!&zO!S4^O~O!Q*OO'y*PO(z%POn'ia(y'ia!]'ia#`'ia~Og'ia$O'ia~P%-fO!Q*OO'y*POn'ka(y'ka(z'ka!]'ka#`'ka~Og'ka$O'ka~P%.XO(r$YO~P#/sO!YfX!Y$zX!]fX!]$zX!g%RX#`fX~P!0SOp%WO(T=WO~P!1uOp4bO!S%hO![4aO!_%iO(T%gO!]'eX!k'eX~O!]/pO!k)Oa~O!]/pO!g#vO!k)Oa~O!]/pO!g#vO(r'pO!k)Oa~Og$|i!]$|i#`$|i$O$|i~P!1WO![4jO!Y'gX!]'gX~P!3tO!]/yO!Y)Pa~O!]/yO!Y)Pa~P#/sOP]XR]X[]Xj]Xr]X!Q]X!S]X!Y]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~Oj%YX!g%YX~P%2OOj4oO!g#vO~Oh%VO!g#vO!l%eO~Oh%VOr4tO!l%eO(r'pO~Or4yO!g#vO(r'pO~Os!nO!S4zO(VTO(YUO(e!mO~O(y$}On%ai!Q%ai'y%ai(z%ai!]%ai#`%ai~Og%ai$O%ai~P%5oO(z%POn%ci!Q%ci'y%ci(y%ci!]%ci#`%ci~Og%ci$O%ci~P%6bOg(_i!](_i~P!1WO#`5QOg(_i!](_i~P!1WO!k5VO~Oa$oq!]$oq'z$oq'w$oq!Y$oq!k$oqv$oq!_$oq%i$oq!g$oq~P!:tO!Y5ZO~O!]5[O!_)QX~P#/sOa$zX!_$zX%^]X'z$zX!]$zX~P!0SO%^5_OaoX!_oX'zoX!]oX~P$#OOp5`O(T#nO~O%^5_O~Ob5fO%j5gO(T+qO(VTO(YUO!]'tX!^'tX~O!]1TO!^)Xa~O[5kO~O`5lO~O[5pO~Oa%nO'z%nO~P#/sO!]5uO#`5wO!^)UX~O!^5xO~Or6OOs!nO!S*iO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!pO#W!pO#X!pO#[5}O#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O!^5|O~P%;eOn6TO!_1oO%i6SO~Oh%VOn6TO!_1oO%i6SO~Ob6[O(T#nO(VTO(YUO!]'sX!^'sX~O!]1zO!^)Va~O(VTO(YUO(e6^O~O`6bO~Oj6eO&[6fO~PNXO!k6gO~P%[Oa6iO~Oa6iO~P%[Ob2bO!^6nO&j2aO~P`O!g6pO~O!g6rOh(ji!](ji!^(ji!g(ji!l(jir(ji(r(ji~O!]#hi!^#hi~P#BwO#`6sO!]#hi!^#hi~O!]!ai!^!ai~P#BwOa%nO#`6|O'z%nO~Oa%nO!g#vO#`6|O'z%nO~O!](tq!k(tqa(tq'z(tq~P!:tO!](jO!k(sq~O!S%hO!_%iO#j7TO(T%gO~O!_'`O%i7WO~On7[O!_'`O%i7WO~O#k'iaP'iaR'ia['iaa'iaj'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia'z'ia(a'ia(r'ia!k'ia!Y'ia'w'iav'ia!_'ia%i'ia!g'ia~P%-fO#k'kaP'kaR'ka['kaa'kaj'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka'z'ka(a'ka(r'ka!k'ka!Y'ka'w'kav'ka!_'ka%i'ka!g'ka~P%.XO#k$|iP$|iR$|i[$|ia$|ij$|ir$|i!S$|i!]$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i'z$|i(a$|i(r$|i!k$|i!Y$|i'w$|i#`$|iv$|i!_$|i%i$|i!g$|i~P#/sO#k%aiP%aiR%ai[%aia%aij%air%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai'z%ai(a%ai(r%ai!k%ai!Y%ai'w%aiv%ai!_%ai%i%ai!g%ai~P%5oO#k%ciP%ciR%ci[%cia%cij%cir%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci'z%ci(a%ci(r%ci!k%ci!Y%ci'w%civ%ci!_%ci%i%ci!g%ci~P%6bO!]'Ya!k'Ya~P!:tO!].tO!k(ki~O$O#ci!]#ci!^#ci~P#BwOP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mij#mir#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#n#mi~P%NdO#n<_O~P%NdOP$[OR#zOr<kO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO[#mij#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#r#mi~P&!lO#r<aO~P&!lOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO(aVO#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#v#mi~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO(aVO(z#}O#z#mi#{#mi$O#mi(r#mi(y#mi!]#mi!^#mi~O#x<eO~P&&uO#x#mi~P&&uO#v<cO~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO(aVO(y#|O(z#}O#{#mi$O#mi(r#mi!]#mi!^#mi~O#z#mi~P&)UO#z<gO~P&)UOa#|y!]#|y'z#|y'w#|y!Y#|y!k#|yv#|y!_#|y%i#|y!g#|y~P!:tO[#mij#mir#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi!]#mi!^#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO(y#mi(z#mi~P&,QOn>^O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P&,QO#S$dOP(`XR(`X[(`Xj(`Xn(`Xr(`X!Q(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X$O(`X'y(`X(a(`X(r(`X(y(`X(z(`X!](`X!^(`X~O$O$Pi!]$Pi!^$Pi~P#BwO$O!ri!^!ri~P$+oOg']a!]']a~P!1WO!^7nO~O!]'da!^'da~P#BwO!Y7oO~P#/sO!g#vO(r'pO!]'ea!k'ea~O!]/pO!k)Oi~O!]/pO!g#vO!k)Oi~Og$|q!]$|q#`$|q$O$|q~P!1WO!Y'ga!]'ga~P#/sO!g7vO~O!]/yO!Y)Pi~P#/sO!]/yO!Y)Pi~O!Y7yO~Oh%VOr8OO!l%eO(r'pO~Oj8QO!g#vO~Or8TO!g#vO(r'pO~O!Q*OO'y*PO(z%POn'ja(y'ja!]'ja#`'ja~Og'ja$O'ja~P&5RO!Q*OO'y*POn'la(y'la(z'la!]'la#`'la~Og'la$O'la~P&5tOg(_q!](_q~P!1WO#`8VOg(_q!](_q~P!1WO!Y8WO~Og%Oq!]%Oq#`%Oq$O%Oq~P!1WOa$oy!]$oy'z$oy'w$oy!Y$oy!k$oyv$oy!_$oy%i$oy!g$oy~P!:tO!g6rO~O!]5[O!_)Qa~O!_'`OP$TaR$Ta[$Taj$Tar$Ta!Q$Ta!S$Ta!]$Ta!l$Ta!p$Ta#R$Ta#n$Ta#o$Ta#p$Ta#q$Ta#r$Ta#s$Ta#t$Ta#u$Ta#v$Ta#x$Ta#z$Ta#{$Ta(a$Ta(r$Ta(y$Ta(z$Ta~O%i7WO~P&8fO%^8[Oa%[i!_%[i'z%[i!]%[i~Oa#cy!]#cy'z#cy'w#cy!Y#cy!k#cyv#cy!_#cy%i#cy!g#cy~P!:tO[8^O~Ob8`O(T+qO(VTO(YUO~O!]1TO!^)Xi~O`8dO~O(e(|O!]'pX!^'pX~O!]5uO!^)Ua~O!^8nO~P%;eO(o!sO~P$&YO#[8oO~O!_1oO~O!_1oO%i8qO~On8tO!_1oO%i8qO~O[8yO!]'sa!^'sa~O!]1zO!^)Vi~O!k8}O~O!k9OO~O!k9RO~O!k9RO~P%[Oa9TO~O!g9UO~O!k9VO~O!](wi!^(wi~P#BwOa%nO#`9_O'z%nO~O!](ty!k(tya(ty'z(ty~P!:tO!](jO!k(sy~O%i9bO~P&8fO!_'`O%i9bO~O#k$|qP$|qR$|q[$|qa$|qj$|qr$|q!S$|q!]$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q'z$|q(a$|q(r$|q!k$|q!Y$|q'w$|q#`$|qv$|q!_$|q%i$|q!g$|q~P#/sO#k'jaP'jaR'ja['jaa'jaj'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja'z'ja(a'ja(r'ja!k'ja!Y'ja'w'jav'ja!_'ja%i'ja!g'ja~P&5RO#k'laP'laR'la['laa'laj'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la'z'la(a'la(r'la!k'la!Y'la'w'lav'la!_'la%i'la!g'la~P&5tO#k%OqP%OqR%Oq[%Oqa%Oqj%Oqr%Oq!S%Oq!]%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq'z%Oq(a%Oq(r%Oq!k%Oq!Y%Oq'w%Oq#`%Oqv%Oq!_%Oq%i%Oq!g%Oq~P#/sO!]'Yi!k'Yi~P!:tO$O#cq!]#cq!^#cq~P#BwO(y$}OP%aaR%aa[%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa$O%aa(a%aa(r%aa!]%aa!^%aa~On%aa!Q%aa'y%aa(z%aa~P&IyO(z%POP%caR%ca[%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca$O%ca(a%ca(r%ca!]%ca!^%ca~On%ca!Q%ca'y%ca(y%ca~P&LQOn>^O!Q*OO'y*PO(z%PO~P&IyOn>^O!Q*OO'y*PO(y$}O~P&LQOR0kO!Q0kO!S0lO#S$dOP}a[}aj}an}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a$O}a'y}a(a}a(r}a(y}a(z}a!]}a!^}a~O!Q*OO'y*POP$saR$sa[$saj$san$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa$O$sa(a$sa(r$sa(y$sa(z$sa!]$sa!^$sa~O!Q*OO'y*POP$uaR$ua[$uaj$uan$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua$O$ua(a$ua(r$ua(y$ua(z$ua!]$ua!^$ua~On>^O!Q*OO'y*PO(y$}O(z%PO~OP%TaR%Ta[%Taj%Tar%Ta!S%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta$O%Ta(a%Ta(r%Ta!]%Ta!^%Ta~P''VO$O$mq!]$mq!^$mq~P#BwO$O$oq!]$oq!^$oq~P#BwO!^9oO~O$O9pO~P!1WO!g#vO!]'ei!k'ei~O!g#vO(r'pO!]'ei!k'ei~O!]/pO!k)Oq~O!Y'gi!]'gi~P#/sO!]/yO!Y)Pq~Or9wO!g#vO(r'pO~O[9yO!Y9xO~P#/sO!Y9xO~Oj:PO!g#vO~Og(_y!](_y~P!1WO!]'na!_'na~P#/sOa%[q!_%[q'z%[q!]%[q~P#/sO[:UO~O!]1TO!^)Xq~O`:YO~O#`:ZO!]'pa!^'pa~O!]5uO!^)Ui~P#BwO!S:]O~O!_1oO%i:`O~O(VTO(YUO(e:eO~O!]1zO!^)Vq~O!k:hO~O!k:iO~O!k:jO~O!k:jO~P%[O#`:mO!]#hy!^#hy~O!]#hy!^#hy~P#BwO%i:rO~P&8fO!_'`O%i:rO~O$O#|y!]#|y!^#|y~P#BwOP$|iR$|i[$|ij$|ir$|i!S$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i$O$|i(a$|i(r$|i!]$|i!^$|i~P''VO!Q*OO'y*PO(z%POP'iaR'ia['iaj'ian'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia$O'ia(a'ia(r'ia(y'ia!]'ia!^'ia~O!Q*OO'y*POP'kaR'ka['kaj'kan'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka$O'ka(a'ka(r'ka(y'ka(z'ka!]'ka!^'ka~O(y$}OP%aiR%ai[%aij%ain%air%ai!Q%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai$O%ai'y%ai(a%ai(r%ai(z%ai!]%ai!^%ai~O(z%POP%ciR%ci[%cij%cin%cir%ci!Q%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci$O%ci'y%ci(a%ci(r%ci(y%ci!]%ci!^%ci~O$O$oy!]$oy!^$oy~P#BwO$O#cy!]#cy!^#cy~P#BwO!g#vO!]'eq!k'eq~O!]/pO!k)Oy~O!Y'gq!]'gq~P#/sOr:|O!g#vO(r'pO~O[;QO!Y;PO~P#/sO!Y;PO~Og(_!R!](_!R~P!1WOa%[y!_%[y'z%[y!]%[y~P#/sO!]1TO!^)Xy~O!]5uO!^)Uq~O(T;XO~O!_1oO%i;[O~O!k;_O~O%i;dO~P&8fOP$|qR$|q[$|qj$|qr$|q!S$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q$O$|q(a$|q(r$|q!]$|q!^$|q~P''VO!Q*OO'y*PO(z%POP'jaR'ja['jaj'jan'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja$O'ja(a'ja(r'ja(y'ja!]'ja!^'ja~O!Q*OO'y*POP'laR'la['laj'lan'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la$O'la(a'la(r'la(y'la(z'la!]'la!^'la~OP%OqR%Oq[%Oqj%Oqr%Oq!S%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq$O%Oq(a%Oq(r%Oq!]%Oq!^%Oq~P''VOg%e!Z!]%e!Z#`%e!Z$O%e!Z~P!1WO!Y;hO~P#/sOr;iO!g#vO(r'pO~O[;kO!Y;hO~P#/sO!]'pq!^'pq~P#BwO!]#h!Z!^#h!Z~P#BwO#k%e!ZP%e!ZR%e!Z[%e!Za%e!Zj%e!Zr%e!Z!S%e!Z!]%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z'z%e!Z(a%e!Z(r%e!Z!k%e!Z!Y%e!Z'w%e!Z#`%e!Zv%e!Z!_%e!Z%i%e!Z!g%e!Z~P#/sOr;tO!g#vO(r'pO~O!Y;uO~P#/sOr;|O!g#vO(r'pO~O!Y;}O~P#/sOP%e!ZR%e!Z[%e!Zj%e!Zr%e!Z!S%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z$O%e!Z(a%e!Z(r%e!Z!]%e!Z!^%e!Z~P''VOr<QO!g#vO(r'pO~Ov(fX~P1qO!Q%rO~P!)[O(U!lO~P!)[O!YfX!]fX#`fX~P%2OOP]XR]X[]Xj]Xr]X!Q]X!S]X!]]X!]fX!l]X!p]X#R]X#S]X#`]X#`fX#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~O!gfX!k]X!kfX(rfX~P'LTOP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_XO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]<iO!^$qa~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<tO!S${O!_$|O!i>WO!l$xO#j<zO$W%`O$t<vO$v<xO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Ol)dO~P(!yOr!eX(r!eX~P#!iOr(jX(r(jX~P##[O!^]X!^fX~P'LTO!YfX!Y$zX!]fX!]$zX#`fX~P!0SO#k<^O~O!g#vO#k<^O~O#`<nO~Oj<bO~O#`=OO!](wX!^(wX~O#`<nO!](uX!^(uX~O#k=PO~Og=RO~P!1WO#k=XO~O#k=YO~Og=RO(T&ZO~O!g#vO#k=ZO~O!g#vO#k=PO~O$O=[O~P#BwO#k=]O~O#k=^O~O#k=cO~O#k=dO~O#k=eO~O#k=fO~O$O=gO~P!1WO$O=hO~P!1WOl=sO~P7eOk#S#T#U#W#X#[#i#j#u$n$t$v$y%]%^%h%i%j%q%s%v%w%y%{~(OT#o!X'|(U#ps#n#qr!Q'}$]'}(T$_(e~",
        goto: "$9Y)]PPPPPP)^PP)aP)rP+W/]PPPP6mPP7TPP=QPPP@tPA^PA^PPPA^PCfPA^PA^PA^PCjPCoPD^PIWPPPI[PPPPI[L_PPPLeMVPI[PI[PP! eI[PPPI[PI[P!#lI[P!'S!(X!(bP!)U!)Y!)U!,gPPPPPPP!-W!(XPP!-h!/YP!2iI[I[!2n!5z!:h!:h!>gPPP!>oI[PPPPPPPPP!BOP!C]PPI[!DnPI[PI[I[I[I[I[PI[!FQP!I[P!LbP!Lf!Lp!Lt!LtP!IXP!Lx!LxP#!OP#!SI[PI[#!Y#%_CjA^PA^PA^A^P#&lA^A^#)OA^#+vA^#.SA^A^#.r#1W#1W#1]#1f#1W#1qPP#1WPA^#2ZA^#6YA^A^6mPPP#:_PPP#:x#:xP#:xP#;`#:xPP#;fP#;]P#;]#;y#;]#<e#<k#<n)aP#<q)aP#<z#<z#<zP)aP)aP)aP)aPP)aP#=Q#=TP#=T)aP#=XP#=[P)aP)aP)aP)aP)aP)a)aPP#=b#=h#=s#=y#>P#>V#>]#>k#>q#>{#?R#?]#?c#?s#?y#@k#@}#AT#AZ#Ai#BO#Cs#DR#DY#Et#FS#Gt#HS#HY#H`#Hf#Hp#Hv#H|#IW#Ij#IpPPPPPPPPPPP#IvPPPPPPP#Jk#Mx$ b$ i$ qPPP$']P$'f$*_$0x$0{$1O$1}$2Q$2X$2aP$2g$2jP$3W$3[$4S$5b$5g$5}PP$6S$6Y$6^$6a$6e$6i$7e$7|$8e$8i$8l$8o$8y$8|$9Q$9UR!|RoqOXst!Z#d%m&r&t&u&w,s,x2[2_Y!vQ'`-e1o5{Q%tvQ%|yQ&T|Q&j!VS'W!e-]Q'f!iS'l!r!yU*k$|*Z*oQ+o%}S+|&V&WQ,d&dQ-c'_Q-m'gQ-u'mQ0[*qQ1b,OQ1y,eR<{<Y%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_S#q]<V!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU+P%]<s<tQ+t&PQ,f&gQ,m&oQ0x+gQ0}+iQ1Y+uQ2R,kQ3`.gQ5`0|Q5f1TQ6[1zQ7Y3dQ8`5gR9e7['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S!S!nQ!r!v!y!z$|'W'_'`'l'm'n*k*o*q*r-]-c-e-u0[0_1o5{5}%[$ti#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q&X|Q'U!eS'[%i-`Q+t&PQ,P&WQ,f&gQ0n+SQ1Y+uQ1_+{Q2Q,jQ2R,kQ5f1TQ5o1aQ6[1zQ6_1|Q6`2PQ8`5gQ8c5lQ8|6bQ:X8dQ:f8yQ;V:YR<}*ZrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R,h&k&z^OPXYstuvwz!Z!`!g!j!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'b'r(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>R>S[#]WZ#W#Z'X(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ%wxQ%{yW&Q|&V&W,OQ&_!TQ'c!hQ'e!iQ(q#sS+n%|%}Q+r&PQ,_&bQ,c&dS-l'f'gQ.i(rQ1R+oQ1X+uQ1Z+vQ1^+zQ1t,`S1x,d,eQ2|-mQ5e1TQ5i1WQ5n1`Q6Z1yQ8_5gQ8b5kQ8f5pQ:T8^R;T:U!U$zi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y!^%yy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{Q+h%wQ,T&[Q,W&]Q,b&dQ.h(qQ1s,_U1w,c,d,eQ3e.iQ6U1tS6Y1x1yQ8x6Z#f>T#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o>U<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hW%Ti%V*y>PS&[!Q&iQ&]!RQ&^!SU*}%[%d=sR,R&Y%]%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^T)z$u){V+P%]<s<tW'[!e%i*Z-`S(}#y#zQ+c%rQ+y&SS.b(m(nQ1j,XQ5T0kR8i5u'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S$i$^c#Y#e%q%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.|.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vT#TV#U'RkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ'Y!eR2q-]!W!nQ!e!r!v!y!z$|'W'_'`'l'm'n*Z*k*o*q*r-]-c-e-u0[0_1o5{5}R1l,ZnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&y!^Q'v!xS(s#u<^Q+l%zQ,]&_Q,^&aQ-j'dQ-w'oS.r(x=PS0q+X=ZQ1P+mQ1n,[Q2c,zQ2e,{Q2m-WQ2z-kQ2}-oS5Y0r=eQ5a1QS5d1S=fQ6t2oQ6x2{Q6}3SQ8]5bQ9Y6vQ9Z6yQ9^7OR:l9V$d$]c#Y#e%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vS(o#p'iQ)P#zS+b%q.|S.c(n(pR3^.d'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS#q]<VQ&t!XQ&u!YQ&w![Q&x!]R2Z,vQ'a!hQ+e%wQ-h'cS.e(q+hQ2x-gW3b.h.i0w0yQ6w2yW7U3_3a3e5^U9a7V7X7ZU:q9c9d9fS;b:p:sQ;p;cR;x;qU!wQ'`-eT5y1o5{!Q_OXZ`st!V!Z#d#h%e%m&i&k&r&t&u&w(j,s,x.[2[2_]!pQ!r'`-e1o5{T#q]<V%^{OPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S(}#y#zS.b(m(n!s=l$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU$fd)_,mS(p#p'iU*v%R(w4OU0m+O.n7gQ5^0xQ7V3`Q9d7YR:s9em!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}Q't!uS(f#g2US-s'k'wQ/s*]Q0R*jQ3U-vQ4f/tQ4r0TQ4s0UQ4x0^Q7r4`S7}4t4vS8R4y4{Q9r7sQ9v7yQ9{8OQ:Q8TS:{9w9xS;g:|;PS;s;h;iS;{;t;uS<P;|;}R<S<QQ#wbQ's!uS(e#g2US(g#m+WQ+Y%fQ+j%xQ+p&OU-r'k't'wQ.W(fU/r*]*`/wQ0S*jQ0V*lQ1O+kQ1u,aS3R-s-vQ3Z.`S4e/s/tQ4n0PS4q0R0^Q4u0WQ6W1vQ7P3US7q4`4bQ7u4fU7|4r4x4{Q8P4wQ8v6XS9q7r7sQ9u7yQ9}8RQ:O8SQ:c8wQ:y9rS:z9v9xQ;S:QQ;^:dS;f:{;PS;r;g;hS;z;s;uS<O;{;}Q<R<PQ<T<SQ=o=jQ={=tR=|=uV!wQ'`-e%^aOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S#wz!j!r=i$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=o>R%^bOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Q%fj!^%xy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{S&Oz!jQ+k%yQ,a&dW1v,b,c,d,eU6X1w1x1yS8w6Y6ZQ:d8x!r=j$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ=t>QR=u>R%QeOPXYstuvw!Z!`!g!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Y#bWZ#W#Z(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ,n&o!p=k$Z$n)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=n'XU']!e%i*ZR2s-`%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ,m&oQ0x+gQ3`.gQ7Y3dR9e7[!b$Tc#Y%q(S(Y(t(y)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!P<d)^)q-Z.|2k2n3p3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!f$Vc#Y%q(S(Y(t(y)W)X)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!T<f)^)q-Z.|2k2n3p3v3w3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!^$Zc#Y%q(S(Y(t(y)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<WQ4_/kz>S)^)q-Z.|2k2n3p4P4X6u7b7k7l8k9X9g9m9n;W;`=vQ>X>ZR>Y>['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS$oh$pR4U/U'XgOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$kf$qQ$ifS)j$l)nR)v$qT$jf$qT)l$l)n'XhOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$oh$pQ$rhR)u$p%^jOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_!s>Q$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S#glOPXZst!Z!`!o#S#d#o#{$n%m&k&n&o&r&t&u&w&{'T'b)O)s*i+]+g,p,s,x-i.g/V/n0]0l1r2S2T2V2X2[2_2a3d4T4z6T6e6f6i7[8t9T!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^Q+T%aQ/c*Oo4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!U$yi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>YQ*c$zU*l$|*Z*oQ+U%bQ0W*m#f=q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n=r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hQ=w>TQ=x>UQ=y>VR=z>W!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hnoOXst!Z#d%m&r&t&u&w,s,x2[2_S*f${*YQ-R'OQ-S'QR4i/y%[%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q,U&]Q1h,WQ5s1gR8h5tV*n$|*Z*oU*n$|*Z*oT5z1o5{S0P*i/nQ4w0]T8S4z:]Q+j%xQ0V*lQ1O+kQ1u,aQ6W1vQ8v6XQ:c8wR;^:d!U%Oi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Yx*R$v)e*S*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>OS0`*t0a#f<o#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<p<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!d=S(u)c*[*e.j.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[`=T3}7c7f7j9h:t:w;yS=_.l3iT=`7e9k!U%Qi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y|*T$v)e*U*t+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>OS0b*u0c#f<q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!h=U(u)c*[*e.k.l.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[d=V3}7d7e7j9h9i:t:u:w;yS=a.m3jT=b7f9lrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q&f!UR,p&ornOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R&f!UQ,Y&^R1d,RsnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q1p,_S6R1s1tU8p6P6Q6US:_8r8sS;Y:^:aQ;m;ZR;w;nQ&m!VR,i&iR6_1|R:f8yW&Q|&V&W,OR1Z+vQ&r!WR,s&sR,y&xT2],x2_R,}&yQ,|&yR2f,}Q'y!{R-y'ySsOtQ#dXT%ps#dQ#OTR'{#OQ#RUR'}#RQ){$uR/`){Q#UVR(Q#UQ#XWU(W#X(X.QQ(X#YR.Q(YQ-^'YR2r-^Q.u(yS3m.u3nR3n.vQ-e'`R2v-eY!rQ'`-e1o5{R'j!rQ/Q)eR4S/QU#_W%h*YU(_#_(`.RQ(`#`R.R(ZQ-a']R2t-at`OXst!V!Z#d%m&i&k&r&t&u&w,s,x2[2_S#hZ%eU#r`#h.[R.[(jQ(k#jQ.X(gW.a(k.X3X7RQ3X.YR7R3YQ)n$lR/W)nQ$phR)t$pQ$`cU)a$`-|<jQ-|<WR<j)qQ/q*]W4c/q4d7t9sU4d/r/s/tS7t4e4fR9s7u$e*Q$v(u)c)e*[*e*t*u+Q+R+V.l.m.o.p.q/_/g/i/k/v/|0d0e0v1e3f3g3h3}4R4[4g4h4l4|5O5R5S5W5r7]7^7_7`7e7f7h7i7j7p7w7z8U8X8Z9h9i9j9t9|:R:S:t:u:v:w:x:};R;e;j;v;y=p=}>O>Z>[Q/z*eU4k/z4m7xQ4m/|R7x4lS*o$|*ZR0Y*ox*S$v)e*t*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>O!d.j(u)c*[*e.l.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/h*S.j7ca7c3}7e7f7j9h:t:w;yQ0a*tQ3i.lU4}0a3i9kR9k7e|*U$v)e*t*u+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>O!h.k(u)c*[*e.l.m.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/j*U.k7de7d3}7e7f7j9h9i:t:u:w;yQ0c*uQ3j.mU5P0c3j9lR9l7fQ*z%UR0g*zQ5]0vR8Y5]Q+_%kR0u+_Q5v1jS8j5v:[R:[8kQ,[&_R1m,[Q5{1oR8m5{Q1{,fS6]1{8zR8z6_Q1U+rW5h1U5j8a:VQ5j1XQ8a5iR:V8bQ+w&QR1[+wQ2_,xR6m2_YrOXst#dQ&v!ZQ+a%mQ,r&rQ,t&tQ,u&uQ,w&wQ2Y,sS2],x2_R6l2[Q%opQ&z!_Q&}!aQ'P!bQ'R!cQ'q!uQ+`%lQ+l%zQ,Q&XQ,h&mQ-P&|W-p'k's't'wQ-w'oQ0X*nQ1P+mQ1c,PS2O,i,lQ2g-OQ2h-RQ2i-SQ2}-oW3P-r-s-v-xQ5a1QQ5m1_Q5q1eQ6V1uQ6a2QQ6k2ZU6z3O3R3UQ6}3SQ8]5bQ8e5oQ8g5rQ8l5zQ8u6WQ8{6`S9[6{7PQ9^7OQ:W8cQ:b8vQ:g8|Q:n9]Q;U:XQ;]:cQ;a:oQ;l;VR;o;^Q%zyQ'd!iQ'o!uU+m%{%|%}Q-W'VU-k'e'f'gS-o'k'uQ0Q*jS1Q+n+oQ2o-YS2{-l-mQ3S-tS4p0R0UQ5b1RQ6v2uQ6y2|Q7O3TU7{4r4s4vQ9z7}R;O9{S$wi>PR*{%VU%Ui%V>PR0f*yQ$viS(u#v+iS)c$b$cQ)e$dQ*[$xS*e${*YQ*t%OQ*u%QQ+Q%^Q+R%_Q+V%cQ.l<oQ.m<qQ.o<uQ.p<wQ.q<yQ/_)yQ/g*RQ/i*TQ/k*VQ/v*aS/|*g/mQ0d*wQ0e*xl0v+f,V.f1i1q3c6S7W8q9b:`:r;[;dQ1e,SQ3f=SQ3g=UQ3h=XS3}<l<mQ4R/PS4[/d4^Q4g/xQ4h/yQ4l/{Q4|0`Q5O0bQ5R0iQ5S0jQ5W0oQ5r1fQ7]=]Q7^=_Q7_=aQ7`=cQ7e<pQ7f<rQ7h<vQ7i<xQ7j<zQ7p4_Q7w4jQ7z4oQ8U5QQ8X5[Q8Z5_Q9h=YQ9i=TQ9j=VQ9t7vQ9|8QQ:R8VQ:S8[Q:t=^Q:u=`Q:v=bQ:w=dQ:x9pQ:}9yQ;R:PQ;e=gQ;j;QQ;v;kQ;y=hQ=p>PQ=}>XQ>O>YQ>Z>]R>[>^Q+O%]Q.n<sR7g<tnpOXst!Z#d%m&r&t&u&w,s,x2[2_Q!fPS#fZ#oQ&|!`W'h!o*i0]4zQ(P#SQ)Q#{Q)r$nS,l&k&nQ,q&oQ-O&{S-T'T/nQ-g'bQ.x)OQ/[)sQ0s+]Q0y+gQ2W,pQ2y-iQ3a.gQ4W/VQ5U0lQ6Q1rQ6c2SQ6d2TQ6h2VQ6j2XQ6o2aQ7Z3dQ7m4TQ8s6TQ9P6eQ9Q6fQ9S6iQ9f7[Q:a8tR:k9T#[cOPXZst!Z!`!o#d#o#{%m&k&n&o&r&t&u&w&{'T'b)O*i+]+g,p,s,x-i.g/n0]0l1r2S2T2V2X2[2_2a3d4z6T6e6f6i7[8t9TQ#YWQ#eYQ%quQ%svS%uw!gS(S#W(VQ(Y#ZQ(t#uQ(y#xQ)R$OQ)S$PQ)T$QQ)U$RQ)V$SQ)W$TQ)X$UQ)Y$VQ)Z$WQ)[$XQ)^$ZQ)`$_Q)b$aQ)g$eW)q$n)s/V4TQ+d%tQ+x&RS-Z'X2pQ-x'rS-}(T.PQ.S(]Q.U(dQ.s(xQ.v(zQ.z<UQ.|<XQ.}<YQ/O<]Q/b)}Q0p+XQ2k-UQ2n-XQ3O-qQ3V.VQ3k.tQ3p<^Q3q<_Q3r<`Q3s<aQ3t<bQ3u<cQ3v<dQ3w<eQ3x<fQ3y<gQ3z<hQ3{.{Q3|<kQ4P<nQ4Q<{Q4X<iQ5X0rQ5c1SQ6u=OQ6{3QQ7Q3WQ7a3lQ7b=PQ7k=RQ7l=ZQ8k5wQ9X6sQ9]6|Q9g=[Q9m=eQ9n=fQ:o9_Q;W:ZQ;`:mQ<W#SR=v>SR#[WR'Z!el!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}S'V!e-]U*j$|*Z*oS-Y'W'_S0U*k*qQ0^*rQ2u-cQ4v0[R4{0_R({#xQ!fQT-d'`-e]!qQ!r'`-e1o5{Q#p]R'i<VR)f$dY!uQ'`-e1o5{Q'k!rS'u!v!yS'w!z5}S-t'l'mQ-v'nR3T-uT#kZ%eS#jZ%eS%km,oU(g#h#i#lS.Y(h(iQ.^(jQ0t+^Q3Y.ZU3Z.[.]._S7S3[3]R9`7Td#^W#W#Z%h(T(^*Y+Z.T/mr#gZm#h#i#l%e(h(i(j+^.Z.[.]._3[3]7TS*]$x*bQ/t*^Q2U,oQ2l-VQ4`/pQ6q2dQ7s4aQ9W6rT=m'X+[V#aW%h*YU#`W%h*YS(U#W(^U(Z#Z+Z/mS-['X+[T.O(T.TV'^!e%i*ZQ$lfR)x$qT)m$l)nR4V/UT*_$x*bT*h${*YQ0w+fQ1g,VQ3_.fQ5t1iQ6P1qQ7X3cQ8r6SQ9c7WQ:^8qQ:p9bQ;Z:`Q;c:rQ;n;[R;q;dnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&l!VR,h&itmOXst!U!V!Z#d%m&i&r&t&u&w,s,x2[2_R,o&oT%lm,oR1k,XR,g&gQ&U|S+}&V&WR1^,OR+s&PT&p!W&sT&q!W&sT2^,x2_",
        nodeNames: "\u26a0 ArithOp ArithOp ?. JSXStartTag LineComment BlockComment Script Hashbang ExportDeclaration export Star as VariableName String Escape from ; default FunctionDeclaration async function VariableDefinition > < TypeParamList in out const TypeDefinition extends ThisType this LiteralType ArithOp Number BooleanLiteral TemplateType InterpolationEnd Interpolation InterpolationStart NullType null VoidType void TypeofType typeof MemberExpression . PropertyName [ TemplateString Escape Interpolation super RegExp ] ArrayExpression Spread , } { ObjectExpression Property async get set PropertyDefinition Block : NewTarget new NewExpression ) ( ArgList UnaryExpression delete LogicOp BitOp YieldExpression yield AwaitExpression await ParenthesizedExpression ClassExpression class ClassBody MethodDeclaration Decorator @ MemberExpression PrivatePropertyName CallExpression TypeArgList CompareOp < declare Privacy static abstract override PrivatePropertyDefinition PropertyDeclaration readonly accessor Optional TypeAnnotation Equals StaticBlock FunctionExpression ArrowFunction ParamList ParamList ArrayPattern ObjectPattern PatternProperty Privacy readonly Arrow MemberExpression BinaryExpression ArithOp ArithOp ArithOp ArithOp BitOp CompareOp instanceof satisfies CompareOp BitOp BitOp BitOp LogicOp LogicOp ConditionalExpression LogicOp LogicOp AssignmentExpression UpdateOp PostfixExpression CallExpression InstantiationExpression TaggedTemplateExpression DynamicImport import ImportMeta JSXElement JSXSelfCloseEndTag JSXSelfClosingTag JSXIdentifier JSXBuiltin JSXIdentifier JSXNamespacedName JSXMemberExpression JSXSpreadAttribute JSXAttribute JSXAttributeValue JSXEscape JSXEndTag JSXOpenTag JSXFragmentTag JSXText JSXEscape JSXStartCloseTag JSXCloseTag PrefixCast < ArrowFunction TypeParamList SequenceExpression InstantiationExpression KeyofType keyof UniqueType unique ImportType InferredType infer TypeName ParenthesizedType FunctionSignature ParamList NewSignature IndexedType TupleType Label ArrayType ReadonlyType ObjectType MethodType PropertyType IndexSignature PropertyDefinition CallSignature TypePredicate asserts is NewSignature new UnionType LogicOp IntersectionType LogicOp ConditionalType ParameterizedType ClassDeclaration abstract implements type VariableDeclaration let var using TypeAliasDeclaration InterfaceDeclaration interface EnumDeclaration enum EnumBody NamespaceDeclaration namespace module AmbientDeclaration declare GlobalDeclaration global ClassDeclaration ClassBody AmbientFunctionDeclaration ExportGroup VariableName VariableName ImportDeclaration defer ImportGroup ForStatement for ForSpec ForInSpec ForOfSpec of WhileStatement while WithStatement with DoStatement do IfStatement if else SwitchStatement switch SwitchBody CaseLabel case DefaultLabel TryStatement try CatchClause catch FinallyClause finally ReturnStatement return ThrowStatement throw BreakStatement break ContinueStatement continue DebuggerStatement debugger LabeledStatement ExpressionStatement SingleExpression SingleClassItem",
        maxTerm: 380,
        context: nr,
        nodeProps: [
          ["isolate", -8, 5, 6, 14, 37, 39, 51, 53, 55, ""],
          ["group", -26, 9, 17, 19, 68, 207, 211, 215, 216, 218, 221, 224, 234, 237, 243, 245, 247, 249, 252, 258, 264, 266, 268, 270, 272, 274, 275, "Statement", -34, 13, 14, 32, 35, 36, 42, 51, 54, 55, 57, 62, 70, 72, 76, 80, 82, 84, 85, 110, 111, 120, 121, 136, 139, 141, 142, 143, 144, 145, 147, 148, 167, 169, 171, "Expression", -23, 31, 33, 37, 41, 43, 45, 173, 175, 177, 178, 180, 181, 182, 184, 185, 186, 188, 189, 190, 201, 203, 205, 206, "Type", -3, 88, 103, 109, "ClassItem"],
          ["openedBy", 23, "<", 38, "InterpolationStart", 56, "[", 60, "{", 73, "(", 160, "JSXStartCloseTag"],
          ["closedBy", -2, 24, 168, ">", 40, "InterpolationEnd", 50, "]", 61, "}", 74, ")", 165, "JSXEndTag"]
        ],
        propSources: [Or],
        skippedNodes: [0, 5, 6, 278],
        repeatNodeCount: 37,
        tokenData: "$Fq07[R!bOX%ZXY+gYZ-yZ[+g[]%Z]^.c^p%Zpq+gqr/mrs3cst:_tuEruvJSvwLkwx! Yxy!'iyz!(sz{!)}{|!,q|}!.O}!O!,q!O!P!/Y!P!Q!9j!Q!R#:O!R![#<_![!]#I_!]!^#Jk!^!_#Ku!_!`$![!`!a$$v!a!b$*T!b!c$,r!c!}Er!}#O$-|#O#P$/W#P#Q$4o#Q#R$5y#R#SEr#S#T$7W#T#o$8b#o#p$<r#p#q$=h#q#r$>x#r#s$@U#s$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$I|Er$I|$I}$Dk$I}$JO$Dk$JO$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr(n%d_$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z&j&hT$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c&j&zP;=`<%l&c'|'U]$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!b(SU(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!b(iP;=`<%l'}'|(oP;=`<%l&}'[(y]$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(rp)wU(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)rp*^P;=`<%l)r'[*dP;=`<%l(r#S*nX(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g#S+^P;=`<%l*g(n+dP;=`<%l%Z07[+rq$i&j(Wp(Z!b'|0/lOX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p$f%Z$f$g+g$g#BY%Z#BY#BZ+g#BZ$IS%Z$IS$I_+g$I_$JT%Z$JT$JU+g$JU$KV%Z$KV$KW+g$KW&FU%Z&FU&FV+g&FV;'S%Z;'S;=`+a<%l?HT%Z?HT?HU+g?HUO%Z07[.ST(X#S$i&j'}0/lO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c07[.n_$i&j(Wp(Z!b'}0/lOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)3p/x`$i&j!p),Q(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW1V`#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`2X!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW2d_#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At3l_(V':f$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k(^4r_$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k&z5vX$i&jOr5qrs6cs!^5q!^!_6y!_#o5q#o#p6y#p;'S5q;'S;=`7h<%lO5q&z6jT$d`$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c`6|TOr6yrs7]s;'S6y;'S;=`7b<%lO6y`7bO$d``7eP;=`<%l6y&z7kP;=`<%l5q(^7w]$d`$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!r8uZ(Z!bOY8pYZ6yZr8prs9hsw8pwx6yx#O8p#O#P6y#P;'S8p;'S;=`:R<%lO8p!r9oU$d`(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!r:UP;=`<%l8p(^:[P;=`<%l4k%9[:hh$i&j(Wp(Z!bOY%ZYZ&cZq%Zqr<Srs&}st%ZtuCruw%Zwx(rx!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr(r<__WS$i&j(Wp(Z!bOY<SYZ&cZr<Srs=^sw<Swx@nx!^<S!^!_Bm!_#O<S#O#P>`#P#o<S#o#pBm#p;'S<S;'S;=`Cl<%lO<S(Q=g]WS$i&j(Z!bOY=^YZ&cZw=^wx>`x!^=^!^!_?q!_#O=^#O#P>`#P#o=^#o#p?q#p;'S=^;'S;=`@h<%lO=^&n>gXWS$i&jOY>`YZ&cZ!^>`!^!_?S!_#o>`#o#p?S#p;'S>`;'S;=`?k<%lO>`S?XSWSOY?SZ;'S?S;'S;=`?e<%lO?SS?hP;=`<%l?S&n?nP;=`<%l>`!f?xWWS(Z!bOY?qZw?qwx?Sx#O?q#O#P?S#P;'S?q;'S;=`@b<%lO?q!f@eP;=`<%l?q(Q@kP;=`<%l=^'`@w]WS$i&j(WpOY@nYZ&cZr@nrs>`s!^@n!^!_Ap!_#O@n#O#P>`#P#o@n#o#pAp#p;'S@n;'S;=`Bg<%lO@ntAwWWS(WpOYApZrAprs?Ss#OAp#O#P?S#P;'SAp;'S;=`Ba<%lOAptBdP;=`<%lAp'`BjP;=`<%l@n#WBvYWS(Wp(Z!bOYBmZrBmrs?qswBmwxApx#OBm#O#P?S#P;'SBm;'S;=`Cf<%lOBm#WCiP;=`<%lBm(rCoP;=`<%l<S%9[C}i$i&j(o%1l(Wp(Z!bOY%ZYZ&cZr%Zrs&}st%ZtuCruw%Zwx(rx!Q%Z!Q![Cr![!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr%9[EoP;=`<%lCr07[FRk$i&j(Wp(Z!b$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr+dHRk$i&j(Wp(Z!b$]#tOY%ZYZ&cZr%Zrs&}st%ZtuGvuw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Gv![!^%Z!^!_*g!_!c%Z!c!}Gv!}#O%Z#O#P&c#P#R%Z#R#SGv#S#T%Z#T#oGv#o#p*g#p$g%Z$g;'SGv;'S;=`Iv<%lOGv+dIyP;=`<%lGv07[JPP;=`<%lEr(KWJ_`$i&j(Wp(Z!b#p(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWKl_$i&j$Q(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,#xLva(z+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sv%ZvwM{wx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWNW`$i&j#z(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At! c_(Y';W$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b'l!!i_$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b&z!#mX$i&jOw!#hwx6cx!^!#h!^!_!$Y!_#o!#h#o#p!$Y#p;'S!#h;'S;=`!$r<%lO!#h`!$]TOw!$Ywx7]x;'S!$Y;'S;=`!$l<%lO!$Y`!$oP;=`<%l!$Y&z!$uP;=`<%l!#h'l!%R]$d`$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r!Q!&PZ(WpOY!%zYZ!$YZr!%zrs!$Ysw!%zwx!&rx#O!%z#O#P!$Y#P;'S!%z;'S;=`!']<%lO!%z!Q!&yU$d`(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)r!Q!'`P;=`<%l!%z'l!'fP;=`<%l!!b/5|!'t_!l/.^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#&U!)O_!k!Lf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z-!n!*[b$i&j(Wp(Z!b(U%&f#q(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rxz%Zz{!+d{!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW!+o`$i&j(Wp(Z!b#n(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;x!,|`$i&j(Wp(Z!br+4YOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,$U!.Z_!]+Jf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!/ec$i&j(Wp(Z!b!Q.2^OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!0p!P!Q%Z!Q![!3Y![!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!0ya$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!2O!P!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!2Z_![!L^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!3eg$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!3Y![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S!3Y#S#X%Z#X#Y!4|#Y#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!5Vg$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx{%Z{|!6n|}%Z}!O!6n!O!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!6wc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!8_c$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!9uf$i&j(Wp(Z!b#o(ChOY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcxz!;Zz{#-}{!P!;Z!P!Q#/d!Q!^!;Z!^!_#(i!_!`#7S!`!a#8i!a!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z?O!;fb$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z>^!<w`$i&j(Z!b!X7`OY!<nYZ&cZw!<nwx!=yx!P!<n!P!Q!Eq!Q!^!<n!^!_!Gr!_!}!<n!}#O!KS#O#P!Dy#P#o!<n#o#p!Gr#p;'S!<n;'S;=`!L]<%lO!<n<z!>Q^$i&j!X7`OY!=yYZ&cZ!P!=y!P!Q!>|!Q!^!=y!^!_!@c!_!}!=y!}#O!CW#O#P!Dy#P#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!?Td$i&j!X7`O!^&c!_#W&c#W#X!>|#X#Z&c#Z#[!>|#[#]&c#]#^!>|#^#a&c#a#b!>|#b#g&c#g#h!>|#h#i&c#i#j!>|#j#k!>|#k#m&c#m#n!>|#n#o&c#p;'S&c;'S;=`&w<%lO&c7`!@hX!X7`OY!@cZ!P!@c!P!Q!AT!Q!}!@c!}#O!Ar#O#P!Bq#P;'S!@c;'S;=`!CQ<%lO!@c7`!AYW!X7`#W#X!AT#Z#[!AT#]#^!AT#a#b!AT#g#h!AT#i#j!AT#j#k!AT#m#n!AT7`!AuVOY!ArZ#O!Ar#O#P!B[#P#Q!@c#Q;'S!Ar;'S;=`!Bk<%lO!Ar7`!B_SOY!ArZ;'S!Ar;'S;=`!Bk<%lO!Ar7`!BnP;=`<%l!Ar7`!BtSOY!@cZ;'S!@c;'S;=`!CQ<%lO!@c7`!CTP;=`<%l!@c<z!C][$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#O!CW#O#P!DR#P#Q!=y#Q#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DWX$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DvP;=`<%l!CW<z!EOX$i&jOY!=yYZ&cZ!^!=y!^!_!@c!_#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!EnP;=`<%l!=y>^!Ezl$i&j(Z!b!X7`OY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#W&}#W#X!Eq#X#Z&}#Z#[!Eq#[#]&}#]#^!Eq#^#a&}#a#b!Eq#b#g&}#g#h!Eq#h#i&}#i#j!Eq#j#k!Eq#k#m&}#m#n!Eq#n#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}8r!GyZ(Z!b!X7`OY!GrZw!Grwx!@cx!P!Gr!P!Q!Hl!Q!}!Gr!}#O!JU#O#P!Bq#P;'S!Gr;'S;=`!J|<%lO!Gr8r!Hse(Z!b!X7`OY'}Zw'}x#O'}#P#W'}#W#X!Hl#X#Z'}#Z#[!Hl#[#]'}#]#^!Hl#^#a'}#a#b!Hl#b#g'}#g#h!Hl#h#i'}#i#j!Hl#j#k!Hl#k#m'}#m#n!Hl#n;'S'};'S;=`(f<%lO'}8r!JZX(Z!bOY!JUZw!JUwx!Arx#O!JU#O#P!B[#P#Q!Gr#Q;'S!JU;'S;=`!Jv<%lO!JU8r!JyP;=`<%l!JU8r!KPP;=`<%l!Gr>^!KZ^$i&j(Z!bOY!KSYZ&cZw!KSwx!CWx!^!KS!^!_!JU!_#O!KS#O#P!DR#P#Q!<n#Q#o!KS#o#p!JU#p;'S!KS;'S;=`!LV<%lO!KS>^!LYP;=`<%l!KS>^!L`P;=`<%l!<n=l!Ll`$i&j(Wp!X7`OY!LcYZ&cZr!Lcrs!=ys!P!Lc!P!Q!Mn!Q!^!Lc!^!_# o!_!}!Lc!}#O#%P#O#P!Dy#P#o!Lc#o#p# o#p;'S!Lc;'S;=`#&Y<%lO!Lc=l!Mwl$i&j(Wp!X7`OY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#W(r#W#X!Mn#X#Z(r#Z#[!Mn#[#](r#]#^!Mn#^#a(r#a#b!Mn#b#g(r#g#h!Mn#h#i(r#i#j!Mn#j#k!Mn#k#m(r#m#n!Mn#n#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r8Q# vZ(Wp!X7`OY# oZr# ors!@cs!P# o!P!Q#!i!Q!}# o!}#O#$R#O#P!Bq#P;'S# o;'S;=`#$y<%lO# o8Q#!pe(Wp!X7`OY)rZr)rs#O)r#P#W)r#W#X#!i#X#Z)r#Z#[#!i#[#])r#]#^#!i#^#a)r#a#b#!i#b#g)r#g#h#!i#h#i)r#i#j#!i#j#k#!i#k#m)r#m#n#!i#n;'S)r;'S;=`*Z<%lO)r8Q#$WX(WpOY#$RZr#$Rrs!Ars#O#$R#O#P!B[#P#Q# o#Q;'S#$R;'S;=`#$s<%lO#$R8Q#$vP;=`<%l#$R8Q#$|P;=`<%l# o=l#%W^$i&j(WpOY#%PYZ&cZr#%Prs!CWs!^#%P!^!_#$R!_#O#%P#O#P!DR#P#Q!Lc#Q#o#%P#o#p#$R#p;'S#%P;'S;=`#&S<%lO#%P=l#&VP;=`<%l#%P=l#&]P;=`<%l!Lc?O#&kn$i&j(Wp(Z!b!X7`OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#W%Z#W#X#&`#X#Z%Z#Z#[#&`#[#]%Z#]#^#&`#^#a%Z#a#b#&`#b#g%Z#g#h#&`#h#i%Z#i#j#&`#j#k#&`#k#m%Z#m#n#&`#n#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z9d#(r](Wp(Z!b!X7`OY#(iZr#(irs!Grsw#(iwx# ox!P#(i!P!Q#)k!Q!}#(i!}#O#+`#O#P!Bq#P;'S#(i;'S;=`#,`<%lO#(i9d#)th(Wp(Z!b!X7`OY*gZr*grs'}sw*gwx)rx#O*g#P#W*g#W#X#)k#X#Z*g#Z#[#)k#[#]*g#]#^#)k#^#a*g#a#b#)k#b#g*g#g#h#)k#h#i*g#i#j#)k#j#k#)k#k#m*g#m#n#)k#n;'S*g;'S;=`+Z<%lO*g9d#+gZ(Wp(Z!bOY#+`Zr#+`rs!JUsw#+`wx#$Rx#O#+`#O#P!B[#P#Q#(i#Q;'S#+`;'S;=`#,Y<%lO#+`9d#,]P;=`<%l#+`9d#,cP;=`<%l#(i?O#,o`$i&j(Wp(Z!bOY#,fYZ&cZr#,frs!KSsw#,fwx#%Px!^#,f!^!_#+`!_#O#,f#O#P!DR#P#Q!;Z#Q#o#,f#o#p#+`#p;'S#,f;'S;=`#-q<%lO#,f?O#-tP;=`<%l#,f?O#-zP;=`<%l!;Z07[#.[b$i&j(Wp(Z!b(O0/l!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z07[#/o_$i&j(Wp(Z!bT0/lOY#/dYZ&cZr#/drs#0nsw#/dwx#4Ox!^#/d!^!_#5}!_#O#/d#O#P#1p#P#o#/d#o#p#5}#p;'S#/d;'S;=`#6|<%lO#/d06j#0w]$i&j(Z!bT0/lOY#0nYZ&cZw#0nwx#1px!^#0n!^!_#3R!_#O#0n#O#P#1p#P#o#0n#o#p#3R#p;'S#0n;'S;=`#3x<%lO#0n05W#1wX$i&jT0/lOY#1pYZ&cZ!^#1p!^!_#2d!_#o#1p#o#p#2d#p;'S#1p;'S;=`#2{<%lO#1p0/l#2iST0/lOY#2dZ;'S#2d;'S;=`#2u<%lO#2d0/l#2xP;=`<%l#2d05W#3OP;=`<%l#1p01O#3YW(Z!bT0/lOY#3RZw#3Rwx#2dx#O#3R#O#P#2d#P;'S#3R;'S;=`#3r<%lO#3R01O#3uP;=`<%l#3R06j#3{P;=`<%l#0n05x#4X]$i&j(WpT0/lOY#4OYZ&cZr#4Ors#1ps!^#4O!^!_#5Q!_#O#4O#O#P#1p#P#o#4O#o#p#5Q#p;'S#4O;'S;=`#5w<%lO#4O00^#5XW(WpT0/lOY#5QZr#5Qrs#2ds#O#5Q#O#P#2d#P;'S#5Q;'S;=`#5q<%lO#5Q00^#5tP;=`<%l#5Q05x#5zP;=`<%l#4O01p#6WY(Wp(Z!bT0/lOY#5}Zr#5}rs#3Rsw#5}wx#5Qx#O#5}#O#P#2d#P;'S#5};'S;=`#6v<%lO#5}01p#6yP;=`<%l#5}07[#7PP;=`<%l#/d)3h#7ab$i&j$Q(Ch(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;ZAt#8vb$Z#t$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z'Ad#:Zp$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#U%Z#U#V#?i#V#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#d#Bq#d#l%Z#l#m#Es#m#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#<jk$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#>j_$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#?rd$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#A]f$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Bzc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Dbe$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#E|g$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Gpi$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x#Il_!g$b$i&j$O)Lv(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)[#Jv_al$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f#LS^h#)`#R-<U(Wp(Z!b$n7`OY*gZr*grs'}sw*gwx)rx!P*g!P!Q#MO!Q!^*g!^!_#Mt!_!`$ f!`#O*g#P;'S*g;'S;=`+Z<%lO*g(n#MXX$k&j(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El#M}Z#r(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx!_*g!_!`#Np!`#O*g#P;'S*g;'S;=`+Z<%lO*g(El#NyX$Q(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El$ oX#s(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g*)x$!ga#`*!Y$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`!a$#l!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(K[$#w_#k(Cl$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x$%Vag!*r#s(Ch$f#|$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`$&[!`!a$'f!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$&g_#s(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$'qa#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`!a$(v!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$)R`#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(Kd$*`a(r(Ct$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!a%Z!a!b$+e!b#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$+p`$i&j#{(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z%#`$,}_!|$Ip$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f$.X_!S0,v$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(n$/]Z$i&jO!^$0O!^!_$0f!_#i$0O#i#j$0k#j#l$0O#l#m$2^#m#o$0O#o#p$0f#p;'S$0O;'S;=`$4i<%lO$0O(n$0VT_#S$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c#S$0kO_#S(n$0p[$i&jO!Q&c!Q![$1f![!^&c!_!c&c!c!i$1f!i#T&c#T#Z$1f#Z#o&c#o#p$3|#p;'S&c;'S;=`&w<%lO&c(n$1kZ$i&jO!Q&c!Q![$2^![!^&c!_!c&c!c!i$2^!i#T&c#T#Z$2^#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$2cZ$i&jO!Q&c!Q![$3U![!^&c!_!c&c!c!i$3U!i#T&c#T#Z$3U#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$3ZZ$i&jO!Q&c!Q![$0O![!^&c!_!c&c!c!i$0O!i#T&c#T#Z$0O#Z#o&c#p;'S&c;'S;=`&w<%lO&c#S$4PR!Q![$4Y!c!i$4Y#T#Z$4Y#S$4]S!Q![$4Y!c!i$4Y#T#Z$4Y#q#r$0f(n$4lP;=`<%l$0O#1[$4z_!Y#)l$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$6U`#x(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;p$7c_$i&j(Wp(Z!b(a+4QOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$8qk$i&j(Wp(Z!b(T,2j$_#t(e$I[OY%ZYZ&cZr%Zrs&}st%Ztu$8buw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$8b![!^%Z!^!_*g!_!c%Z!c!}$8b!}#O%Z#O#P&c#P#R%Z#R#S$8b#S#T%Z#T#o$8b#o#p*g#p$g%Z$g;'S$8b;'S;=`$<l<%lO$8b+d$:qk$i&j(Wp(Z!b$_#tOY%ZYZ&cZr%Zrs&}st%Ztu$:fuw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$:f![!^%Z!^!_*g!_!c%Z!c!}$:f!}#O%Z#O#P&c#P#R%Z#R#S$:f#S#T%Z#T#o$:f#o#p*g#p$g%Z$g;'S$:f;'S;=`$<f<%lO$:f+d$<iP;=`<%l$:f07[$<oP;=`<%l$8b#Jf$<{X!_#Hb(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g,#x$=sa(y+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p#q$+e#q;'S%Z;'S;=`+a<%lO%Z)>v$?V_!^(CdvBr$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z?O$@a_!q7`$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$Aq|$i&j(Wp(Z!b'|0/l$]#t(T,2j(e$I[OX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr07[$D|k$i&j(Wp(Z!b'}0/l$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr",
        tokenizers: [Tr, Jr, Wr, or, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, Dr, new qr("$S~RRtu[#O#Pg#S#T#|~_P#o#pb~gOx~~jVO#i!P#i#j!U#j#l!P#l#m!q#m;'S!P;'S;=`#v<%lO!P~!UO!U~~!XS!Q![!e!c!i!e#T#Z!e#o#p#Z~!hR!Q![!q!c!i!q#T#Z!q~!tR!Q![!}!c!i!}#T#Z!}~#QR!Q![!P!c!i!P#T#Z!P~#^R!Q![#g!c!i#g#T#Z#g~#jS!Q![#g!c!i#g#T#Z#g#q#r!P~#yP;=`<%l!P~$RO(c~~", 141, 340), new qr("j~RQYZXz{^~^O(Q~~aP!P!Qd~iO(R~~", 25, 323)],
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
          get: rr => Ar[rr] || -1
        }, {
          term: 343,
          get: rr => dr[rr] || -1
        }, {
          term: 95,
          get: rr => Ir[rr] || -1
        }],
        tokenPrec: 15201
      });
    var Mr = tr(54641),
      hr = tr(54619),
      mr = tr(54622),
      Gr = tr(54612);
    const Qr = [(0, Gr.l)("function ${name}(${params}) {\n\t${}\n}", {
        label: "function",
        detail: "definition",
        type: "keyword"
      }), (0, Gr.l)("for (let ${index} = 0; ${index} < ${bound}; ${index}++) {\n\t${}\n}", {
        label: "for",
        detail: "loop",
        type: "keyword"
      }), (0, Gr.l)("for (let ${name} of ${collection}) {\n\t${}\n}", {
        label: "for",
        detail: "of loop",
        type: "keyword"
      }), (0, Gr.l)("do {\n\t${}\n} while (${})", {
        label: "do",
        detail: "loop",
        type: "keyword"
      }), (0, Gr.l)("while (${}) {\n\t${}\n}", {
        label: "while",
        detail: "loop",
        type: "keyword"
      }), (0, Gr.l)("try {\n\t${}\n} catch (${error}) {\n\t${}\n}", {
        label: "try",
        detail: "/ catch block",
        type: "keyword"
      }), (0, Gr.l)("if (${}) {\n\t${}\n}", {
        label: "if",
        detail: "block",
        type: "keyword"
      }), (0, Gr.l)("if (${}) {\n\t${}\n} else {\n\t${}\n}", {
        label: "if",
        detail: "/ else block",
        type: "keyword"
      }), (0, Gr.l)("class ${name} {\n\tconstructor(${params}) {\n\t\t${}\n\t}\n}", {
        label: "class",
        detail: "definition",
        type: "keyword"
      }), (0, Gr.l)('import {${names}} from "${module}"\n${}', {
        label: "import",
        detail: "named",
        type: "keyword"
      }), (0, Gr.l)('import ${name} from "${module}"\n${}', {
        label: "import",
        detail: "default",
        type: "keyword"
      })],
      Vr = Qr.concat([(0, Gr.l)("interface ${name} {\n\t${}\n}", {
        label: "interface",
        detail: "definition",
        type: "keyword"
      }), (0, Gr.l)("type ${name} = ${type}", {
        label: "type",
        detail: "definition",
        type: "keyword"
      }), (0, Gr.l)("enum ${name} {\n\t${}\n}", {
        label: "enum",
        detail: "definition",
        type: "keyword"
      })]),
      zr = new pr.t,
      Ur = new Set(["Script", "Block", "FunctionExpression", "FunctionDeclaration", "ArrowFunction", "MethodDeclaration", "ForStatement"]);

    function rL(rr) {
      return (Lr, tr) => {
        let pr = Lr.node.getChild("VariableDefinition");
        return pr && tr(pr, rr), !0
      }
    }
    const LL = ["FunctionDeclaration"],
      tL = {
        FunctionDeclaration: rL("function"),
        ClassDeclaration: rL("class"),
        ClassExpression: () => !0,
        EnumDeclaration: rL("constant"),
        TypeAliasDeclaration: rL("type"),
        NamespaceDeclaration: rL("namespace"),
        VariableDefinition(rr, Lr) {
          rr.matchContext(LL) || Lr(rr, "variable")
        },
        TypeDefinition(rr, Lr) {
          Lr(rr, "type")
        },
        __proto__: null
      };

    function pL(rr, Lr) {
      let tr = zr.get(Lr);
      if (tr) return tr;
      let sr = [],
        Kr = !0;

      function Cr(Lr, tr) {
        let pr = rr.sliceString(Lr.from, Lr.to);
        sr.push({
          label: pr,
          type: tr
        })
      }
      return Lr.cursor(pr.f.IncludeAnonymous).iterate((Lr => {
        if (Kr) Kr = !1;
        else if (Lr.name) {
          let rr = tL[Lr.name];
          if (rr && rr(Lr, Cr) || Ur.has(Lr.name)) return !1
        } else if (Lr.to - Lr.from > 8192) {
          for (let tr of pL(rr, Lr.node)) sr.push(tr);
          return !1
        }
      })), zr.set(Lr, sr), sr
    }
    const sL = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,
      KL = ["TemplateString", "String", "RegExp", "LineComment", "BlockComment", "VariableDefinition", "TypeDefinition", "Label", "PropertyDefinition", "PropertyName", "PrivatePropertyDefinition", "PrivatePropertyName", "JSXText", "JSXAttributeValue", "JSXOpenTag", "JSXCloseTag", "JSXSelfClosingTag", ".", "?."];

    function CL(rr) {
      let Lr = (0, Mr.lb)(rr.state).resolveInner(rr.pos, -1);
      if (KL.indexOf(Lr.name) > -1) return null;
      let tr = "VariableName" == Lr.name || Lr.to - Lr.from < 20 && sL.test(rr.state.sliceDoc(Lr.from, Lr.to));
      if (!tr && !rr.explicit) return null;
      let pr = [];
      for (let sr = Lr; sr; sr = sr.parent) Ur.has(sr.name) && (pr = pr.concat(pL(rr.state.doc, sr)));
      return {
        options: pr,
        from: tr ? Lr.from : rr.pos,
        validFor: sL
      }
    }
    const bL = Mr.h.define({
        name: "javascript",
        parser: Xr.configure({
          props: [Mr.S.add({
            IfStatement: (0, Mr.p)({
              except: /^\s*({|else\b)/
            }),
            TryStatement: (0, Mr.p)({
              except: /^\s*({|catch\b|finally\b)/
            }),
            LabeledStatement: Mr.B,
            SwitchBody: rr => {
              let Lr = rr.textAfter,
                tr = /^\s*\}/.test(Lr),
                pr = /^\s*(case|default)\b/.test(Lr);
              return rr.baseIndent + (tr ? 0 : pr ? 1 : 2) * rr.unit
            },
            Block: (0, Mr.x)({
              closing: "}"
            }),
            ArrowFunction: rr => rr.baseIndent + rr.unit,
            "TemplateString BlockComment": () => null,
            "Statement Property": (0, Mr.p)({
              except: /^\s*{/
            }),
            JSXElement(rr) {
              let Lr = /^\s*<\//.test(rr.textAfter);
              return rr.lineIndent(rr.node.from) + (Lr ? 0 : rr.unit)
            },
            JSXEscape(rr) {
              let Lr = /\s*\}/.test(rr.textAfter);
              return rr.lineIndent(rr.node.from) + (Lr ? 0 : rr.unit)
            },
            "JSXOpenTag JSXSelfClosingTag": rr => rr.column(rr.node.from) + rr.unit
          }), Mr.J.add({
            "Block ClassBody SwitchBody EnumBody ObjectExpression ArrayExpression ObjectType": Mr.E,
            BlockComment: rr => ({
              from: rr.from + 2,
              to: rr.to - 2
            }),
            JSXElement(rr) {
              let Lr = rr.firstChild;
              if (!Lr || "JSXSelfClosingTag" == Lr.name) return null;
              let tr = rr.lastChild;
              return {
                from: Lr.to,
                to: tr.type.isError ? rr.to : tr.from
              }
            },
            "JSXSelfClosingTag JSXOpenTag"(rr) {
              var Lr;
              let tr = null === (Lr = rr.firstChild) || void 0 === Lr ? void 0 : Lr.nextSibling,
                pr = rr.lastChild;
              return !tr || tr.type.isError ? null : {
                from: tr.to,
                to: pr.type.isError ? rr.to : pr.from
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
      kL = {
        test: rr => /^JSX/.test(rr.name),
        facet: (0, Mr.u)({
          commentTokens: {
            block: {
              open: "{/*",
              close: "*/}"
            }
          }
        })
      },
      SL = bL.configure({
        dialect: "ts"
      }, "typescript"),
      RL = bL.configure({
        dialect: "jsx",
        props: [Mr.fb.add((rr => rr.isTop ? [kL] : void 0))]
      }),
      NL = bL.configure({
        dialect: "jsx ts",
        props: [Mr.fb.add((rr => rr.isTop ? [kL] : void 0))]
      }, "typescript");
    let yL = rr => ({
      label: rr,
      type: "keyword"
    });
    const qL = "break case const continue default delete export extends false finally in instanceof let new return static super switch this throw true typeof var yield".split(" ").map(yL),
      BL = qL.concat(["declare", "implements", "private", "protected", "public"].map(yL));

    function aL() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        Lr = rr.jsx ? rr.typescript ? NL : RL : rr.typescript ? SL : bL,
        tr = rr.typescript ? Vr.concat(BL) : Qr.concat(qL);
      return new Mr.l(Lr, [bL.data.of({
        autocomplete: (0, Gr.j)(KL, (0, Gr.g)(tr))
      }), bL.data.of({
        autocomplete: CL
      }), rr.jsx ? vL : []])
    }

    function eL(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rr.length;
      for (let pr = null === Lr || void 0 === Lr ? void 0 : Lr.firstChild; pr; pr = pr.nextSibling)
        if ("JSXIdentifier" == pr.name || "JSXBuiltin" == pr.name || "JSXNamespacedName" == pr.name || "JSXMemberExpression" == pr.name) return rr.sliceString(pr.from, Math.min(pr.to, tr));
      return ""
    }
    const ZL = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      vL = mr.j.inputHandler.of(((rr, Lr, tr, pr, sr) => {
        if ((ZL ? rr.composing : rr.compositionStarted) || rr.state.readOnly || Lr != tr || ">" != pr && "/" != pr || !bL.isActiveAt(rr.state, Lr, -1)) return !1;
        let Kr = sr(),
          {
            state: Cr
          } = Kr,
          br = Cr.changeByRange((rr => {
            var Lr;
            let tr, {
                head: sr
              } = rr,
              Kr = (0, Mr.lb)(Cr).resolveInner(sr - 1, -1);
            if ("JSXStartTag" == Kr.name && (Kr = Kr.parent), Cr.doc.sliceString(sr - 1, sr) != pr || "JSXAttributeValue" == Kr.name && Kr.to > sr);
            else {
              if (">" == pr && "JSXFragmentTag" == Kr.name) return {
                range: rr,
                changes: {
                  from: sr,
                  insert: "</>"
                }
              };
              if ("/" == pr && "JSXStartCloseTag" == Kr.name) {
                let rr = Kr.parent,
                  pr = rr.parent;
                if (pr && rr.from == sr - 2 && ((tr = eL(Cr.doc, pr.firstChild, sr)) || "JSXFragmentTag" == (null === (Lr = pr.firstChild) || void 0 === Lr ? void 0 : Lr.name))) {
                  let rr = `${tr}>`;
                  return {
                    range: hr.m.cursor(sr + rr.length, -1),
                    changes: {
                      from: sr,
                      insert: rr
                    }
                  }
                }
              } else if (">" == pr) {
                let Lr = function(rr) {
                  for (;;) {
                    if ("JSXOpenTag" == rr.name || "JSXSelfClosingTag" == rr.name || "JSXFragmentTag" == rr.name) return rr;
                    if ("JSXEscape" == rr.name || !rr.parent) return null;
                    rr = rr.parent
                  }
                }(Kr);
                if (Lr && "JSXOpenTag" == Lr.name && !/^\/?>|^<\//.test(Cr.doc.sliceString(sr, sr + 2)) && (tr = eL(Cr.doc, Lr, sr))) return {
                  range: rr,
                  changes: {
                    from: sr,
                    insert: `</${tr}>`
                  }
                }
              }
            }
            return {
              range: rr
            }
          }));
        return !br.changes.empty && (rr.dispatch([Kr, Cr.update(br, {
          userEvent: "input.complete",
          scrollIntoView: !0
        })]), !0)
      }))
  },
  54641: (rr, Lr, tr) => {
    tr.d(Lr, {
      B: () => Ir,
      C: () => vL,
      E: () => Qr,
      H: () => SL,
      J: () => Gr,
      L: () => Zr,
      O: () => Fr,
      P: () => nr,
      S: () => Tr,
      W: () => hr,
      Y: () => ir,
      ab: () => Yr,
      d: () => xL,
      db: () => dL,
      f: () => Dr,
      fb: () => Nr,
      h: () => Br,
      hb: () => lL,
      kb: () => er,
      l: () => Hr,
      lb: () => ar,
      o: () => PL,
      p: () => Xr,
      s: () => HL,
      u: () => Rr,
      x: () => Ar
    });
    var pr, sr = tr(54647),
      Kr = tr(54619),
      Cr = tr(54622),
      br = tr(54656),
      kr = tr(54629);
    const Sr = new sr.i;

    function Rr(rr) {
      return Kr.r.define({
        combine: rr ? Lr => Lr.concat(rr) : void 0
      })
    }
    const Nr = new sr.i;
    class yr {
      constructor(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this.data = rr, this.name = pr, Kr.n.prototype.hasOwnProperty("tree") || Object.defineProperty(Kr.n.prototype, "tree", {
          get() {
            return ar(this)
          }
        }), this.parser = Lr, this.extension = [ur.of(this), Kr.n.languageData.of(((rr, Lr, tr) => {
          let pr = qr(rr, Lr, tr),
            sr = pr.type.prop(Sr);
          if (!sr) return [];
          let Kr = rr.facet(sr),
            Cr = pr.type.prop(Nr);
          if (Cr) {
            let sr = pr.resolve(Lr - pr.from, tr);
            for (let Lr of Cr)
              if (Lr.test(sr, rr)) {
                let tr = rr.facet(Lr.facet);
                return "replace" == Lr.type ? tr : tr.concat(Kr)
              }
          }
          return Kr
        }))].concat(tr)
      }
      isActiveAt(rr, Lr) {
        return qr(rr, Lr, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1).type.prop(Sr) == this.data
      }
      findRegions(rr) {
        let Lr = rr.facet(ur);
        if ((null === Lr || void 0 === Lr ? void 0 : Lr.data) == this.data) return [{
          from: 0,
          to: rr.doc.length
        }];
        if (!Lr || !Lr.allowsNesting) return [];
        let tr = [],
          pr = (rr, Lr) => {
            if (rr.prop(Sr) == this.data) return void tr.push({
              from: Lr,
              to: Lr + rr.length
            });
            let Kr = rr.prop(sr.i.mounted);
            if (Kr) {
              if (Kr.tree.prop(Sr) == this.data) {
                if (Kr.overlay)
                  for (let rr of Kr.overlay) tr.push({
                    from: rr.from + Lr,
                    to: rr.to + Lr
                  });
                else tr.push({
                  from: Lr,
                  to: Lr + rr.length
                });
                return
              }
              if (Kr.overlay) {
                let rr = tr.length;
                if (pr(Kr.tree, Kr.overlay[0].from + Lr), tr.length > rr) return
              }
            }
            for (let tr = 0; tr < rr.children.length; tr++) {
              let Kr = rr.children[tr];
              Kr instanceof sr.F && pr(Kr, rr.positions[tr] + Lr)
            }
          };
        return pr(ar(rr), 0), tr
      }
      get allowsNesting() {
        return !0
      }
    }

    function qr(rr, Lr, tr) {
      let pr = rr.facet(ur),
        Kr = ar(rr).topNode;
      if (!pr || pr.allowsNesting)
        for (let Cr = Kr; Cr; Cr = Cr.enter(Lr, tr, sr.f.ExcludeBuffers | sr.f.EnterBracketed)) Cr.type.isTop && (Kr = Cr);
      return Kr
    }
    yr.setState = Kr.F.define();
    class Br extends yr {
      constructor(rr, Lr, tr) {
        super(rr, Lr, [], tr), this.parser = Lr
      }
      static define(rr) {
        let Lr = Rr(rr.languageData);
        return new Br(Lr, rr.parser.configure({
          props: [Sr.add((rr => rr.isTop ? Lr : void 0))]
        }), rr.name)
      }
      configure(rr, Lr) {
        return new Br(this.data, this.parser.configure(rr), Lr || this.name)
      }
      get allowsNesting() {
        return this.parser.hasWrappers()
      }
    }

    function ar(rr) {
      let Lr = rr.field(yr.state, !1);
      return Lr ? Lr.tree : sr.F.empty
    }

    function er(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rr.doc.length;
      var tr;
      return (null === (tr = rr.field(yr.state, !1)) || void 0 === tr ? void 0 : tr.context.isDone(Lr)) || !1
    }

    function Zr(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rr.viewport.to,
        tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        pr = function(rr, Lr) {
          let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
          var pr;
          let sr = null === (pr = rr.field(yr.state, !1)) || void 0 === pr ? void 0 : pr.context;
          if (!sr) return null;
          let Kr = sr.viewport;
          sr.updateViewport({
            from: 0,
            to: Lr
          });
          let Cr = sr.isDone(Lr) || sr.work(tr, Lr) ? sr.tree : null;
          return sr.updateViewport(Kr), Cr
        }(rr.state, Lr, tr);
      return pr != ar(rr.state) && rr.dispatch({}), !!pr
    }
    class vr {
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
      read(rr, Lr) {
        let tr = this.cursorPos - this.string.length;
        return rr < tr || Lr >= this.cursorPos ? this.doc.sliceString(rr, Lr) : this.string.slice(rr - tr, Lr - tr)
      }
    }
    let wr = null;
    class xr {
      constructor(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          pr = arguments.length > 3 ? arguments[3] : void 0,
          sr = arguments.length > 4 ? arguments[4] : void 0,
          Kr = arguments.length > 5 ? arguments[5] : void 0,
          Cr = arguments.length > 6 ? arguments[6] : void 0,
          br = arguments.length > 7 ? arguments[7] : void 0;
        this.parser = rr, this.state = Lr, this.fragments = tr, this.tree = pr, this.treeLen = sr, this.viewport = Kr, this.skipped = Cr, this.scheduleOn = br, this.parse = null, this.tempSkipped = []
      }
      static create(rr, Lr, tr) {
        return new xr(rr, Lr, [], sr.F.empty, 0, tr, [], null)
      }
      startParse() {
        return this.parser.startParse(new vr(this.state.doc), this.fragments)
      }
      work(rr, Lr) {
        return null != Lr && Lr >= this.state.doc.length && (Lr = void 0), this.tree != sr.F.empty && this.isDone(null !== Lr && void 0 !== Lr ? Lr : this.state.doc.length) ? (this.takeTree(), !0) : this.withContext((() => {
          var tr;
          if ("number" == typeof rr) {
            let Lr = Date.now() + rr;
            rr = () => Date.now() > Lr
          }
          for (this.parse || (this.parse = this.startParse()), null != Lr && (null == this.parse.stoppedAt || this.parse.stoppedAt > Lr) && Lr < this.state.doc.length && this.parse.stopAt(Lr);;) {
            let pr = this.parse.advance();
            if (pr) {
              if (this.fragments = this.withoutTempSkipped(sr.B.addTree(pr, this.fragments, null != this.parse.stoppedAt)), this.treeLen = null !== (tr = this.parse.stoppedAt) && void 0 !== tr ? tr : this.state.doc.length, this.tree = pr, this.parse = null, !(this.treeLen < (null !== Lr && void 0 !== Lr ? Lr : this.state.doc.length))) return !0;
              this.parse = this.startParse()
            }
            if (rr()) return !1
          }
        }))
      }
      takeTree() {
        let rr, Lr;
        this.parse && (rr = this.parse.parsedPos) >= this.treeLen && ((null == this.parse.stoppedAt || this.parse.stoppedAt > rr) && this.parse.stopAt(rr), this.withContext((() => {
          for (; !(Lr = this.parse.advance()););
        })), this.treeLen = rr, this.tree = Lr, this.fragments = this.withoutTempSkipped(sr.B.addTree(this.tree, this.fragments, !0)), this.parse = null)
      }
      withContext(rr) {
        let Lr = wr;
        wr = this;
        try {
          return rr()
        } finally {
          wr = Lr
        }
      }
      withoutTempSkipped(rr) {
        for (let Lr; Lr = this.tempSkipped.pop();) rr = jr(rr, Lr.from, Lr.to);
        return rr
      }
      changes(rr, Lr) {
        let {
          fragments: tr,
          tree: pr,
          treeLen: Kr,
          viewport: Cr,
          skipped: br
        } = this;
        if (this.takeTree(), !rr.empty) {
          let Lr = [];
          if (rr.iterChangedRanges(((rr, tr, pr, sr) => Lr.push({
              fromA: rr,
              toA: tr,
              fromB: pr,
              toB: sr
            }))), tr = sr.B.applyChanges(tr, Lr), pr = sr.F.empty, Kr = 0, Cr = {
              from: rr.mapPos(Cr.from, -1),
              to: rr.mapPos(Cr.to, 1)
            }, this.skipped.length) {
            br = [];
            for (let Lr of this.skipped) {
              let tr = rr.mapPos(Lr.from, 1),
                pr = rr.mapPos(Lr.to, -1);
              tr < pr && br.push({
                from: tr,
                to: pr
              })
            }
          }
        }
        return new xr(this.parser, Lr, tr, pr, Kr, Cr, br, this.scheduleOn)
      }
      updateViewport(rr) {
        if (this.viewport.from == rr.from && this.viewport.to == rr.to) return !1;
        this.viewport = rr;
        let Lr = this.skipped.length;
        for (let tr = 0; tr < this.skipped.length; tr++) {
          let {
            from: Lr,
            to: pr
          } = this.skipped[tr];
          Lr < rr.to && pr > rr.from && (this.fragments = jr(this.fragments, Lr, pr), this.skipped.splice(tr--, 1))
        }
        return !(this.skipped.length >= Lr) && (this.reset(), !0)
      }
      reset() {
        this.parse && (this.takeTree(), this.parse = null)
      }
      skipUntilInView(rr, Lr) {
        this.skipped.push({
          from: rr,
          to: Lr
        })
      }
      static getSkippingParser(rr) {
        return new class extends sr.x {
          createParse(Lr, tr, pr) {
            let Kr = pr[0].from,
              Cr = pr[pr.length - 1].to;
            return {
              parsedPos: Kr,
              advance() {
                let Lr = wr;
                if (Lr) {
                  for (let rr of pr) Lr.tempSkipped.push(rr);
                  rr && (Lr.scheduleOn = Lr.scheduleOn ? Promise.all([Lr.scheduleOn, rr]) : rr)
                }
                return this.parsedPos = Cr, new sr.F(sr.q.none, [], [], Cr - Kr)
              },
              stoppedAt: null,
              stopAt() {}
            }
          }
        }
      }
      isDone(rr) {
        rr = Math.min(rr, this.state.doc.length);
        let Lr = this.fragments;
        return this.treeLen >= rr && Lr.length && 0 == Lr[0].from && Lr[0].to >= rr
      }
      static get() {
        return wr
      }
    }

    function jr(rr, Lr, tr) {
      return sr.B.applyChanges(rr, [{
        fromA: Lr,
        toA: tr,
        fromB: Lr,
        toB: tr
      }])
    }
    class gr {
      constructor(rr) {
        this.context = rr, this.tree = rr.tree
      }
      apply(rr) {
        if (!rr.docChanged && this.tree == this.context.tree) return this;
        let Lr = this.context.changes(rr.changes, rr.state),
          tr = this.context.treeLen == rr.startState.doc.length ? void 0 : Math.max(rr.changes.mapPos(this.context.treeLen), Lr.viewport.to);
        return Lr.work(20, tr) || Lr.takeTree(), new gr(Lr)
      }
      static init(rr) {
        let Lr = Math.min(3e3, rr.doc.length),
          tr = xr.create(rr.facet(ur).parser, rr, {
            from: 0,
            to: Lr
          });
        return tr.work(20, Lr) || tr.takeTree(), new gr(tr)
      }
    }
    yr.state = Kr.I.define({
      create: gr.init,
      update(rr, Lr) {
        for (let tr of Lr.effects)
          if (tr.is(yr.setState)) return tr.value;
        return Lr.startState.facet(ur) != Lr.state.facet(ur) ? gr.init(Lr.state) : rr.apply(Lr)
      }
    });
    let cr = rr => {
      let Lr = setTimeout((() => rr()), 500);
      return () => clearTimeout(Lr)
    };
    "undefined" != typeof requestIdleCallback && (cr = rr => {
      let Lr = -1,
        tr = setTimeout((() => {
          Lr = requestIdleCallback(rr, {
            timeout: 400
          })
        }), 100);
      return () => Lr < 0 ? clearTimeout(tr) : cancelIdleCallback(Lr)
    });
    const lr = "undefined" != typeof navigator && (null === (pr = navigator.scheduling) || void 0 === pr ? void 0 : pr.isInputPending) ? () => navigator.scheduling.isInputPending() : null,
      fr = Cr.n.fromClass(class {
        constructor(rr) {
          this.view = rr, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork()
        }
        update(rr) {
          let Lr = this.view.state.field(yr.state).context;
          (Lr.updateViewport(rr.view.viewport) || this.view.viewport.to > Lr.treeLen) && this.scheduleWork(), (rr.docChanged || rr.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(Lr)
        }
        scheduleWork() {
          if (this.working) return;
          let {
            state: rr
          } = this.view, Lr = rr.field(yr.state);
          Lr.tree == Lr.context.tree && Lr.context.isDone(rr.doc.length) || (this.working = cr(this.work))
        }
        work(rr) {
          this.working = null;
          let Lr = Date.now();
          if (this.chunkEnd < Lr && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = Lr + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return;
          let {
            state: tr,
            viewport: {
              to: pr
            }
          } = this.view, sr = tr.field(yr.state);
          if (sr.tree == sr.context.tree && sr.context.isDone(pr + 1e5)) return;
          let Kr = Date.now() + Math.min(this.chunkBudget, 100, rr && !lr ? Math.max(25, rr.timeRemaining() - 5) : 1e9),
            Cr = sr.context.treeLen < pr && tr.doc.length > pr + 1e3,
            br = sr.context.work((() => lr && lr() || Date.now() > Kr), pr + (Cr ? 0 : 1e5));
          this.chunkBudget -= Date.now() - Lr, (br || this.chunkBudget <= 0) && (sr.context.takeTree(), this.view.dispatch({
            effects: yr.setState.of(new gr(sr.context))
          })), this.chunkBudget > 0 && (!br || Cr) && this.scheduleWork(), this.checkAsyncSchedule(sr.context)
        }
        checkAsyncSchedule(rr) {
          rr.scheduleOn && (this.workScheduled++, rr.scheduleOn.then((() => this.scheduleWork())).catch((rr => (0, Cr.U)(this.view.state, rr))).then((() => this.workScheduled--)), rr.scheduleOn = null)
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
      ur = Kr.r.define({
        combine: rr => rr.length ? rr[0] : null,
        enables: rr => [yr.state, fr, Cr.j.contentAttributes.compute([rr], (Lr => {
          let tr = Lr.facet(rr);
          return tr && tr.name ? {
            "data-language": tr.name
          } : {}
        }))]
      });
    class Hr {
      constructor(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        this.language = rr, this.support = Lr, this.extension = [rr, Lr]
      }
    }
    const Er = Kr.r.define(),
      Yr = Kr.r.define({
        combine: rr => {
          if (!rr.length) return "  ";
          let Lr = rr[0];
          if (!Lr || /\S/.test(Lr) || Array.from(Lr).some((rr => rr != Lr[0]))) throw new Error("Invalid indent unit: " + JSON.stringify(rr[0]));
          return Lr
        }
      });

    function Fr(rr) {
      let Lr = rr.facet(Yr);
      return 9 == Lr.charCodeAt(0) ? rr.tabSize * Lr.length : Lr.length
    }

    function ir(rr, Lr) {
      let tr = "",
        pr = rr.tabSize,
        sr = rr.facet(Yr)[0];
      if ("\t" == sr) {
        for (; Lr >= pr;) tr += "\t", Lr -= pr;
        sr = " "
      }
      for (let Kr = 0; Kr < Lr; Kr++) tr += sr;
      return tr
    }

    function nr(rr, Lr) {
      rr instanceof Kr.n && (rr = new Dr(rr));
      for (let pr of rr.state.facet(Er)) {
        let tr = pr(rr, Lr);
        if (void 0 !== tr) return tr
      }
      let tr = ar(rr.state);
      return tr.length >= Lr ? function(rr, Lr, tr) {
        let pr = Lr.resolveStack(tr),
          sr = Lr.resolveInner(tr, -1).resolve(tr, 0).enterUnfinishedNodesBefore(tr);
        if (sr != pr.node) {
          let rr = [];
          for (let Lr = sr; Lr && !(Lr.from < pr.node.from || Lr.to > pr.node.to || Lr.from == pr.node.from && Lr.type == pr.node.type); Lr = Lr.parent) rr.push(Lr);
          for (let Lr = rr.length - 1; Lr >= 0; Lr--) pr = {
            node: rr[Lr],
            next: pr
          }
        }
        return Jr(pr, rr, tr)
      }(rr, tr, Lr) : null
    }
    class Dr {
      constructor(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.state = rr, this.options = Lr, this.unit = Fr(rr)
      }
      lineAt(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          tr = this.state.doc.lineAt(rr),
          {
            simulateBreak: pr,
            simulateDoubleBreak: sr
          } = this.options;
        return null != pr && pr >= tr.from && pr <= tr.to ? sr && pr == rr ? {
          text: "",
          from: rr
        } : (Lr < 0 ? pr < rr : pr <= rr) ? {
          text: tr.text.slice(pr - tr.from),
          from: pr
        } : {
          text: tr.text.slice(0, pr - tr.from),
          from: tr.from
        } : tr
      }
      textAfterPos(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        if (this.options.simulateDoubleBreak && rr == this.options.simulateBreak) return "";
        let {
          text: tr,
          from: pr
        } = this.lineAt(rr, Lr);
        return tr.slice(rr - pr, Math.min(tr.length, rr + 100 - pr))
      }
      column(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: tr,
            from: pr
          } = this.lineAt(rr, Lr),
          sr = this.countColumn(tr, rr - pr),
          Kr = this.options.overrideIndentation ? this.options.overrideIndentation(pr) : -1;
        return Kr > -1 && (sr += Kr - this.countColumn(tr, tr.search(/\S|$/))), sr
      }
      countColumn(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rr.length;
        return (0, Kr.W)(rr, this.state.tabSize, Lr)
      }
      lineIndent(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: tr,
            from: pr
          } = this.lineAt(rr, Lr),
          sr = this.options.overrideIndentation;
        if (sr) {
          let rr = sr(pr);
          if (rr > -1) return rr
        }
        return this.countColumn(tr, tr.search(/\S|$/))
      }
      get simulatedBreak() {
        return this.options.simulateBreak || null
      }
    }
    const Tr = new sr.i;

    function Jr(rr, Lr, tr) {
      for (let pr = rr; pr; pr = pr.next) {
        let rr = Wr(pr.node);
        if (rr) return rr(or.create(Lr, tr, pr))
      }
      return 0
    }

    function Wr(rr) {
      let Lr = rr.type.prop(Tr);
      if (Lr) return Lr;
      let tr, pr = rr.firstChild;
      if (pr && (tr = pr.type.prop(sr.i.closedBy))) {
        let Lr = rr.lastChild,
          pr = Lr && tr.indexOf(Lr.name) > -1;
        return rr => dr(rr, !0, 1, void 0, pr && ! function(rr) {
          return rr.pos == rr.options.simulateBreak && rr.options.simulateDoubleBreak
        }(rr) ? Lr.from : void 0)
      }
      return null == rr.parent ? Pr : null
    }

    function Pr() {
      return 0
    }
    class or extends Dr {
      constructor(rr, Lr, tr) {
        super(rr.state, rr.options), this.base = rr, this.pos = Lr, this.context = tr
      }
      get node() {
        return this.context.node
      }
      static create(rr, Lr, tr) {
        return new or(rr, Lr, tr)
      }
      get textAfter() {
        return this.textAfterPos(this.pos)
      }
      get baseIndent() {
        return this.baseIndentFor(this.node)
      }
      baseIndentFor(rr) {
        let Lr = this.state.doc.lineAt(rr.from);
        for (;;) {
          let tr = rr.resolve(Lr.from);
          for (; tr.parent && tr.parent.from == tr.from;) tr = tr.parent;
          if (Or(tr, rr)) break;
          Lr = this.state.doc.lineAt(tr.from)
        }
        return this.lineIndent(Lr.from)
      }
      continue () {
        return Jr(this.context.next, this.base, this.pos)
      }
    }

    function Or(rr, Lr) {
      for (let tr = Lr; tr; tr = tr.parent)
        if (rr == tr) return !0;
      return !1
    }

    function Ar(rr) {
      let {
        closing: Lr,
        align: tr = !0,
        units: pr = 1
      } = rr;
      return rr => dr(rr, tr, pr, Lr)
    }

    function dr(rr, Lr, tr, pr, sr) {
      let Kr = rr.textAfter,
        Cr = Kr.match(/^\s*/)[0].length,
        br = pr && Kr.slice(Cr, Cr + pr.length) == pr || sr == rr.pos + Cr,
        kr = Lr ? function(rr) {
          let Lr = rr.node,
            tr = Lr.childAfter(Lr.from),
            pr = Lr.lastChild;
          if (!tr) return null;
          let sr = rr.options.simulateBreak,
            Kr = rr.state.doc.lineAt(tr.from),
            Cr = null == sr || sr <= Kr.from ? Kr.to : Math.min(Kr.to, sr);
          for (let br = tr.to;;) {
            let rr = Lr.childAfter(br);
            if (!rr || rr == pr) return null;
            if (!rr.type.isSkipped) {
              if (rr.from >= Cr) return null;
              let Lr = /^ */.exec(Kr.text.slice(tr.to - Kr.from))[0].length;
              return {
                from: tr.from,
                to: tr.to + Lr
              }
            }
            br = rr.to
          }
        }(rr) : null;
      return kr ? br ? rr.column(kr.from) : rr.column(kr.to) : rr.baseIndent + (br ? 0 : rr.unit * tr)
    }
    const Ir = rr => rr.baseIndent;

    function Xr() {
      let {
        except: rr,
        units: Lr = 1
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return tr => {
        let pr = rr && rr.test(tr.textAfter);
        return tr.baseIndent + (pr ? 0 : Lr * tr.unit)
      }
    }
    const Mr = 200;

    function hr() {
      return Kr.n.transactionFilter.of((rr => {
        if (!rr.docChanged || !rr.isUserEvent("input.type") && !rr.isUserEvent("input.complete")) return rr;
        let Lr = rr.startState.languageDataAt("indentOnInput", rr.startState.selection.main.head);
        if (!Lr.length) return rr;
        let tr = rr.newDoc,
          {
            head: pr
          } = rr.newSelection.main,
          sr = tr.lineAt(pr);
        if (pr > sr.from + Mr) return rr;
        let Kr = tr.sliceString(sr.from, pr);
        if (!Lr.some((rr => rr.test(Kr)))) return rr;
        let {
          state: Cr
        } = rr, br = -1, kr = [];
        for (let {
            head: Sr
          }
          of Cr.selection.Ye) {
          let rr = Cr.doc.lineAt(Sr);
          if (rr.from == br) continue;
          br = rr.from;
          let Lr = nr(Cr, rr.from);
          if (null == Lr) continue;
          let tr = /^\s*/.exec(rr.text)[0],
            pr = ir(Cr, Lr);
          tr != pr && kr.push({
            from: rr.from,
            to: rr.from + tr.length,
            insert: pr
          })
        }
        return kr.length ? [rr, {
          changes: kr,
          sequential: !0
        }] : rr
      }))
    }
    const mr = Kr.r.define(),
      Gr = new sr.i;

    function Qr(rr) {
      let Lr = rr.firstChild,
        tr = rr.lastChild;
      return Lr && Lr.to < tr.from ? {
        from: Lr.to,
        to: tr.type.isError ? rr.to : tr.from
      } : null
    }

    function Vr(rr) {
      let Lr = rr.lastChild;
      return Lr && Lr.to == rr.to && Lr.type.isError
    }

    function zr(rr, Lr, tr) {
      for (let pr of rr.facet(mr)) {
        let sr = pr(rr, Lr, tr);
        if (sr) return sr
      }
      return function(rr, Lr, tr) {
        let pr = ar(rr);
        if (pr.length < tr) return null;
        let sr = null;
        for (let Kr = pr.resolveStack(tr, 1); Kr; Kr = Kr.next) {
          let Cr = Kr.node;
          if (Cr.to <= tr || Cr.from > tr) continue;
          if (sr && Cr.from < Lr) break;
          let br = Cr.type.prop(Gr);
          if (br && (Cr.to < pr.length - 50 || pr.length == rr.doc.length || !Vr(Cr))) {
            let pr = br(Cr, rr);
            pr && pr.from <= tr && pr.from >= Lr && pr.to > tr && (sr = pr)
          }
        }
        return sr
      }(rr, Lr, tr)
    }

    function Ur(rr, Lr) {
      let tr = Lr.mapPos(rr.from, 1),
        pr = Lr.mapPos(rr.to, -1);
      return tr >= pr ? void 0 : {
        from: tr,
        to: pr
      }
    }
    const rL = Kr.F.define({
        map: Ur
      }),
      LL = Kr.F.define({
        map: Ur
      });

    function tL(rr) {
      let Lr = [];
      for (let {
          head: tr
        }
        of rr.state.selection.Ye) Lr.some((rr => rr.from <= tr && rr.to >= tr)) || Lr.push(rr.lineBlockAt(tr));
      return Lr
    }
    const pL = Kr.I.define({
      create: () => Cr.d.none,
      update(rr, Lr) {
        Lr.isUserEvent("delete") && Lr.changes.iterChangedRanges(((Lr, tr) => rr = sL(rr, Lr, tr))), rr = rr.map(Lr.changes);
        for (let tr of Lr.effects)
          if (tr.is(rL) && !CL(rr, tr.value.from, tr.value.to)) {
            let {
              preparePlaceholder: pr
            } = Lr.state.facet(NL), sr = pr ? Cr.d.replace({
              widget: new aL(pr(Lr.state, tr.value))
            }) : BL;
            rr = rr.update({
              add: [sr.range(tr.value.from, tr.value.to)]
            })
          } else tr.is(LL) && (rr = rr.update({
            filter: (rr, Lr) => tr.value.from != rr || tr.value.to != Lr,
            filterFrom: tr.value.from,
            filterTo: tr.value.to
          }));
        return Lr.selection && (rr = sL(rr, Lr.selection.main.head)), rr
      },
      provide: rr => Cr.j.fL.from(rr),
      toJSON(rr, Lr) {
        let tr = [];
        return rr.between(0, Lr.doc.length, ((rr, Lr) => {
          tr.push(rr, Lr)
        })), tr
      },
      fromJSON(rr) {
        if (!Array.isArray(rr) || rr.length % 2) throw new RangeError("Invalid JSON for fold state");
        let Lr = [];
        for (let tr = 0; tr < rr.length;) {
          let pr = rr[tr++],
            sr = rr[tr++];
          if ("number" != typeof pr || "number" != typeof sr) throw new RangeError("Invalid JSON for fold state");
          Lr.push(BL.range(pr, sr))
        }
        return Cr.d.set(Lr, !0)
      }
    });

    function sL(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Lr,
        pr = !1;
      return rr.between(Lr, tr, ((rr, sr) => {
        rr < tr && sr > Lr && (pr = !0)
      })), pr ? rr.update({
        filterFrom: Lr,
        filterTo: tr,
        filter: (rr, pr) => rr >= tr || pr <= Lr
      }) : rr
    }

    function KL(rr, Lr, tr) {
      var pr;
      let sr = null;
      return null === (pr = rr.field(pL, !1)) || void 0 === pr || pr.between(Lr, tr, ((rr, Lr) => {
        (!sr || sr.from > rr) && (sr = {
          from: rr,
          to: Lr
        })
      })), sr
    }

    function CL(rr, Lr, tr) {
      let pr = !1;
      return rr.between(Lr, Lr, ((rr, sr) => {
        rr == Lr && sr == tr && (pr = !0)
      })), pr
    }

    function bL(rr, Lr) {
      return rr.field(pL, !1) ? Lr : Lr.concat(Kr.F.appendConfig.of(yL()))
    }

    function kL(rr, Lr) {
      let tr = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
        pr = rr.state.doc.lineAt(Lr.from).number,
        sr = rr.state.doc.lineAt(Lr.to).number;
      return Cr.j.announce.of(`${rr.state.phrase(tr?"Folded lines":"Unfolded lines")} ${pr} ${rr.state.phrase("to")} ${sr}.`)
    }
    const SL = [{
        key: "Ctrl-Shift-[",
        mac: "Cmd-Alt-[",
        run: rr => {
          for (let Lr of tL(rr)) {
            let tr = zr(rr.state, Lr.from, Lr.to);
            if (tr) return rr.dispatch({
              effects: bL(rr.state, [rL.of(tr), kL(rr, tr)])
            }), !0
          }
          return !1
        }
      }, {
        key: "Ctrl-Shift-]",
        mac: "Cmd-Alt-]",
        run: rr => {
          if (!rr.state.field(pL, !1)) return !1;
          let Lr = [];
          for (let tr of tL(rr)) {
            let pr = KL(rr.state, tr.from, tr.to);
            pr && Lr.push(LL.of(pr), kL(rr, pr, !1))
          }
          return Lr.length && rr.dispatch({
            effects: Lr
          }), Lr.length > 0
        }
      }, {
        key: "Ctrl-Alt-[",
        run: rr => {
          let {
            state: Lr
          } = rr, tr = [];
          for (let pr = 0; pr < Lr.doc.length;) {
            let sr = rr.lineBlockAt(pr),
              Kr = zr(Lr, sr.from, sr.to);
            Kr && tr.push(rL.of(Kr)), pr = (Kr ? rr.lineBlockAt(Kr.to) : sr).to + 1
          }
          return tr.length && rr.dispatch({
            effects: bL(rr.state, tr)
          }), !!tr.length
        }
      }, {
        key: "Ctrl-Alt-]",
        run: rr => {
          let Lr = rr.state.field(pL, !1);
          if (!Lr || !Lr.size) return !1;
          let tr = [];
          return Lr.between(0, rr.state.doc.length, ((rr, Lr) => {
            tr.push(LL.of({
              from: rr,
              to: Lr
            }))
          })), rr.dispatch({
            effects: tr
          }), !0
        }
      }],
      RL = {
        placeholderDOM: null,
        preparePlaceholder: null,
        placeholderText: "\u2026"
      },
      NL = Kr.r.define({
        combine: rr => (0, Kr.V)(rr, RL)
      });

    function yL(rr) {
      let Lr = [pL, wL];
      return rr && Lr.push(NL.of(rr)), Lr
    }

    function qL(rr, Lr) {
      let {
        state: tr
      } = rr, pr = tr.facet(NL), sr = Lr => {
        let tr = rr.lineBlockAt(rr.posAtDOM(Lr.target)),
          pr = KL(rr.state, tr.from, tr.to);
        pr && rr.dispatch({
          effects: LL.of(pr)
        }), Lr.preventDefault()
      };
      if (pr.placeholderDOM) return pr.placeholderDOM(rr, sr, Lr);
      let Kr = document.createElement("span");
      return Kr.textContent = pr.placeholderText, Kr.setAttribute("aria-label", tr.phrase("folded code")), Kr.title = tr.phrase("unfold"), Kr.className = "cm-foldPlaceholder", Kr.onclick = sr, Kr
    }
    const BL = Cr.d.replace({
      widget: new class extends Cr.p {
        toDOM(rr) {
          return qL(rr, null)
        }
      }
    });
    class aL extends Cr.p {
      constructor(rr) {
        super(), this.value = rr
      }
      eq(rr) {
        return this.value == rr.value
      }
      toDOM(rr) {
        return qL(rr, this.value)
      }
    }
    const eL = {
      openText: "\u2304",
      closedText: "\u203a",
      markerDOM: null,
      domEventHandlers: {},
      foldingChanged: () => !1
    };
    class ZL extends Cr.l {
      constructor(rr, Lr) {
        super(), this.config = rr, this.open = Lr
      }
      eq(rr) {
        return this.config == rr.config && this.open == rr.open
      }
      toDOM(rr) {
        if (this.config.markerDOM) return this.config.markerDOM(this.open);
        let Lr = document.createElement("span");
        return Lr.textContent = this.open ? this.config.openText : this.config.closedText, Lr.title = rr.state.phrase(this.open ? "Fold line" : "Unfold line"), Lr
      }
    }

    function vL() {
      let rr = {
          ...eL,
          ...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
        },
        Lr = new ZL(rr, !0),
        tr = new ZL(rr, !1),
        pr = Cr.n.fromClass(class {
          constructor(rr) {
            this.from = rr.viewport.from, this.markers = this.buildMarkers(rr)
          }
          update(Lr) {
            (Lr.docChanged || Lr.viewportChanged || Lr.startState.facet(ur) != Lr.state.facet(ur) || Lr.startState.field(pL, !1) != Lr.state.field(pL, !1) || ar(Lr.startState) != ar(Lr.state) || rr.foldingChanged(Lr)) && (this.markers = this.buildMarkers(Lr.view))
          }
          buildMarkers(rr) {
            let pr = new Kr.w;
            for (let sr of rr.viewportLineBlocks) {
              let Kr = KL(rr.state, sr.from, sr.to) ? tr : zr(rr.state, sr.from, sr.to) ? Lr : null;
              Kr && pr.add(sr.from, sr.from, Kr)
            }
            return pr.finish()
          }
        }),
        {
          domEventHandlers: sr
        } = rr;
      return [pr, (0, Cr.B)({
        class: "cm-foldGutter",
        markers(rr) {
          var Lr;
          return (null === (Lr = rr.plugin(pr)) || void 0 === Lr ? void 0 : Lr.markers) || Kr.x.empty
        },
        initialSpacer: () => new ZL(rr, !1),
        domEventHandlers: {
          ...sr,
          click: (rr, Lr, tr) => {
            if (sr.click && sr.click(rr, Lr, tr)) return !0;
            let pr = KL(rr.state, Lr.from, Lr.to);
            if (pr) return rr.dispatch({
              effects: LL.of(pr)
            }), !0;
            let Kr = zr(rr.state, Lr.from, Lr.to);
            return !!Kr && (rr.dispatch({
              effects: rL.of(Kr)
            }), !0)
          }
        }
      }), yL()]
    }
    const wL = Cr.j.baseTheme({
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
    class xL {
      constructor(rr, Lr) {
        let tr;

        function pr(rr) {
          let Lr = kr.c.newName();
          return (tr || (tr = Object.create(null)))["." + Lr] = rr, Lr
        }
        this.specs = rr;
        const sr = "string" == typeof Lr.all ? Lr.all : Lr.all ? pr(Lr.all) : void 0,
          Kr = Lr.scope;
        this.scope = Kr instanceof yr ? rr => rr.prop(Sr) == Kr.data : Kr ? rr => rr == Kr : void 0, this.style = (0, br.g)(rr.map((rr => ({
          tag: rr.tag,
          class: rr.class || pr(Object.assign({}, rr, {
            tag: null
          }))
        }))), {
          all: sr
        }).style, this.module = tr ? new kr.c(tr) : null, this.themeType = Lr.themeType
      }
      static define(rr, Lr) {
        return new xL(rr, Lr || {})
      }
    }
    const jL = Kr.r.define(),
      gL = Kr.r.define({
        combine: rr => rr.length ? [rr[0]] : null
      });

    function cL(rr) {
      let Lr = rr.facet(jL);
      return Lr.length ? Lr : rr.facet(gL)
    }

    function lL(rr, Lr) {
      let tr, pr = [uL];
      return rr instanceof xL && (rr.module && pr.push(Cr.j.styleModule.of(rr.module)), tr = rr.themeType), (null === Lr || void 0 === Lr ? void 0 : Lr.fallback) ? pr.push(gL.of(rr)) : tr ? pr.push(jL.computeN([Cr.j.darkTheme], (Lr => Lr.facet(Cr.j.darkTheme) == ("dark" == tr) ? [rr] : []))) : pr.push(jL.of(rr)), pr
    }
    class fL {
      constructor(rr) {
        this.markCache = Object.create(null), this.tree = ar(rr.state), this.fL = this.buildDeco(rr, cL(rr.state)), this.decoratedTo = rr.viewport.to
      }
      update(rr) {
        let Lr = ar(rr.state),
          tr = cL(rr.state),
          pr = tr != cL(rr.startState),
          {
            viewport: sr
          } = rr.view,
          Kr = rr.changes.mapPos(this.decoratedTo, 1);
        Lr.length < sr.to && !pr && Lr.type == this.tree.type && Kr >= sr.to ? (this.fL = this.fL.map(rr.changes), this.decoratedTo = Kr) : (Lr != this.tree || rr.viewportChanged || pr) && (this.tree = Lr, this.fL = this.buildDeco(rr.view, tr), this.decoratedTo = sr.to)
      }
      buildDeco(rr, Lr) {
        if (!Lr || !this.tree.length) return Cr.d.none;
        let tr = new Kr.w;
        for (let {
            from: pr,
            to: sr
          }
          of rr.qtr)(0, br.d)(this.tree, Lr, ((rr, Lr, pr) => {
          tr.add(rr, Lr, this.markCache[pr] || (this.markCache[pr] = Cr.d.mark({
            class: pr
          })))
        }), pr, sr);
        return tr.finish()
      }
    }
    const uL = Kr.u.high(Cr.n.fromClass(fL, {
        fL: rr => rr.fL
      })),
      HL = xL.define([{
        tag: br.k.meta,
        color: "#404740"
      }, {
        tag: br.k.link,
        textDecoration: "underline"
      }, {
        tag: br.k.heading,
        textDecoration: "underline",
        fontWeight: "bold"
      }, {
        tag: br.k.emphasis,
        fontStyle: "italic"
      }, {
        tag: br.k.strong,
        fontWeight: "bold"
      }, {
        tag: br.k.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: br.k.keyword,
        color: "#708"
      }, {
        tag: [br.k.atom, br.k.bool, br.k.url, br.k.contentSeparator, br.k.labelName],
        color: "#219"
      }, {
        tag: [br.k.literal, br.k.inserted],
        color: "#164"
      }, {
        tag: [br.k.string, br.k.deleted],
        color: "#a11"
      }, {
        tag: [br.k.regexp, br.k.escape, br.k.special(br.k.string)],
        color: "#e40"
      }, {
        tag: br.k.definition(br.k.variableName),
        color: "#00f"
      }, {
        tag: br.k.local(br.k.variableName),
        color: "#30a"
      }, {
        tag: [br.k.typeName, br.k.namespace],
        color: "#085"
      }, {
        tag: br.k.className,
        color: "#167"
      }, {
        tag: [br.k.special(br.k.variableName), br.k.macroName],
        color: "#256"
      }, {
        tag: br.k.definition(br.k.propertyName),
        color: "#00c"
      }, {
        tag: br.k.comment,
        color: "#940"
      }, {
        tag: br.k.invalid,
        color: "#f00"
      }]),
      EL = Cr.j.baseTheme({
        "&.cm-focused .cm-matchingBracket": {
          backgroundColor: "#328c8252"
        },
        "&.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#bb555544"
        }
      }),
      YL = 1e4,
      FL = "()[]{}",
      iL = Kr.r.define({
        combine: rr => (0, Kr.V)(rr, {
          afterCursor: !0,
          brackets: FL,
          maxScanDistance: YL,
          renderMatch: TL
        })
      }),
      nL = Cr.d.mark({
        class: "cm-matchingBracket"
      }),
      DL = Cr.d.mark({
        class: "cm-nonmatchingBracket"
      });

    function TL(rr) {
      let Lr = [],
        tr = rr.matched ? nL : DL;
      return Lr.push(tr.range(rr.start.from, rr.start.to)), rr.end && Lr.push(tr.range(rr.end.from, rr.end.to)), Lr
    }

    function JL(rr) {
      let Lr = [],
        tr = rr.facet(iL);
      for (let pr of rr.selection.Ye) {
        if (!pr.empty) continue;
        let sr = dL(rr, pr.head, -1, tr) || pr.head > 0 && dL(rr, pr.head - 1, 1, tr) || tr.afterCursor && (dL(rr, pr.head, 1, tr) || pr.head < rr.doc.length && dL(rr, pr.head + 1, -1, tr));
        sr && (Lr = Lr.concat(tr.renderMatch(sr, rr)))
      }
      return Cr.d.set(Lr, !0)
    }
    const WL = [Cr.n.fromClass(class {
      constructor(rr) {
        this.paused = !1, this.fL = JL(rr.state)
      }
      update(rr) {
        (rr.docChanged || rr.selectionSet || this.paused) && (rr.view.composing ? (this.fL = this.fL.map(rr.changes), this.paused = !0) : (this.fL = JL(rr.state), this.paused = !1))
      }
    }, {
      fL: rr => rr.fL
    }), EL];

    function PL() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [iL.of(rr), WL]
    }
    const oL = new sr.i;

    function OL(rr, Lr, tr) {
      let pr = rr.prop(Lr < 0 ? sr.i.openedBy : sr.i.closedBy);
      if (pr) return pr;
      if (1 == rr.name.length) {
        let pr = tr.indexOf(rr.name);
        if (pr > -1 && pr % 2 == (Lr < 0 ? 1 : 0)) return [tr[pr + Lr]]
      }
      return null
    }

    function AL(rr) {
      let Lr = rr.type.prop(oL);
      return Lr ? Lr(rr.node) : rr
    }

    function dL(rr, Lr, tr) {
      let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        sr = pr.maxScanDistance || YL,
        Kr = pr.brackets || FL,
        Cr = ar(rr),
        br = Cr.resolveInner(Lr, tr);
      for (let kr = br; kr; kr = kr.parent) {
        let pr = OL(kr.type, tr, Kr);
        if (pr && kr.from < kr.to) {
          let sr = AL(kr);
          if (sr && (tr > 0 ? Lr >= sr.from && Lr < sr.to : Lr > sr.from && Lr <= sr.to)) return IL(rr, Lr, tr, kr, sr, pr, Kr)
        }
      }
      return function(rr, Lr, tr, pr, sr, Kr, Cr) {
        if (tr < 0 ? !Lr : Lr == rr.doc.length) return null;
        let br = tr < 0 ? rr.sliceDoc(Lr - 1, Lr) : rr.sliceDoc(Lr, Lr + 1),
          kr = Cr.indexOf(br);
        if (kr < 0 || kr % 2 == 0 != tr > 0) return null;
        let Sr = {
            from: tr < 0 ? Lr - 1 : Lr,
            to: tr > 0 ? Lr + 1 : Lr
          },
          Rr = rr.doc.iterRange(Lr, tr > 0 ? rr.doc.length : 0),
          Nr = 0;
        for (let yr = 0; !Rr.next().done && yr <= Kr;) {
          let rr = Rr.value;
          tr < 0 && (yr += rr.length);
          let Kr = Lr + yr * tr;
          for (let Lr = tr > 0 ? 0 : rr.length - 1, br = tr > 0 ? rr.length : -1; Lr != br; Lr += tr) {
            let br = Cr.indexOf(rr[Lr]);
            if (!(br < 0 || pr.resolveInner(Kr + Lr, 1).type != sr))
              if (br % 2 == 0 == tr > 0) Nr++;
              else {
                if (1 == Nr) return {
                  start: Sr,
                  end: {
                    from: Kr + Lr,
                    to: Kr + Lr + 1
                  },
                  matched: br >> 1 == kr >> 1
                };
                Nr--
              }
          }
          tr > 0 && (yr += rr.length)
        }
        return Rr.done ? {
          start: Sr,
          matched: !1
        } : null
      }(rr, Lr, tr, Cr, br.type, sr, Kr)
    }

    function IL(rr, Lr, tr, pr, sr, Kr, Cr) {
      let br = pr.parent,
        kr = {
          from: sr.from,
          to: sr.to
        },
        Sr = 0,
        Rr = null === br || void 0 === br ? void 0 : br.cursor();
      if (Rr && (tr < 0 ? Rr.childBefore(pr.from) : Rr.childAfter(pr.to)))
        do {
          if (tr < 0 ? Rr.to <= pr.from : Rr.from >= pr.to) {
            if (0 == Sr && Kr.indexOf(Rr.type.name) > -1 && Rr.from < Rr.to) {
              let rr = AL(Rr);
              return {
                start: kr,
                end: rr ? {
                  from: rr.from,
                  to: rr.to
                } : void 0,
                matched: !0
              }
            }
            if (OL(Rr.type, tr, Cr)) Sr++;
            else if (OL(Rr.type, -tr, Cr)) {
              if (0 == Sr) {
                let rr = AL(Rr);
                return {
                  start: kr,
                  end: rr && rr.from < rr.to ? {
                    from: rr.from,
                    to: rr.to
                  } : void 0,
                  matched: !1
                }
              }
              Sr--
            }
          }
        } while (tr < 0 ? Rr.prevSibling() : Rr.nextSibling());
      return {
        start: kr,
        matched: !1
      }
    }
    const XL = Object.create(null),
      ML = [sr.q.none],
      hL = [],
      mL = Object.create(null),
      GL = Object.create(null);
    for (let [zL, UL] of [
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
      ]) GL[zL] = VL(XL, UL);

    function QL(rr, Lr) {
      hL.indexOf(rr) > -1 || (hL.push(rr), console.warn(Lr))
    }

    function VL(rr, Lr) {
      let tr = [];
      for (let sr of Lr.split(" ")) {
        let Lr = [];
        for (let tr of sr.split(".")) {
          let pr = rr[tr] || br.k[tr];
          pr ? "function" == typeof pr ? Lr.length ? Lr = Lr.map(pr) : QL(tr, `Modifier ${tr} used at start of tag`) : Lr.length ? QL(tr, `Tag ${tr} used as modifier`) : Lr = Array.isArray(pr) ? pr : [pr] : QL(tr, `Unknown highlighting tag ${tr}`)
        }
        for (let rr of Lr) tr.push(rr)
      }
      if (!tr.length) return 0;
      let pr = Lr.replace(/ /g, "_"),
        Kr = pr + " " + tr.map((rr => rr.id)),
        Cr = mL[Kr];
      if (Cr) return Cr.id;
      let kr = mL[Kr] = sr.q.define({
        id: ML.length,
        name: pr,
        props: [(0, br.f)({
          [pr]: tr
        })]
      });
      return ML.push(kr), kr.id
    }
    Cr.g.RTL, Cr.g.LTR
  },
  54671: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => wr,
      h: () => cr
    });
    var pr = tr(54622),
      sr = tr(54619),
      Kr = tr(54632);
    class Cr {
      constructor(rr, Lr, tr) {
        this.from = rr, this.to = Lr, this.diagnostic = tr
      }
    }
    class br {
      constructor(rr, Lr, tr) {
        this.diagnostics = rr, this.panel = Lr, this.selected = tr
      }
      static init(rr, Lr, tr) {
        let Kr = tr.facet(jr).markerFilter;
        Kr && (rr = Kr(rr, tr));
        let Cr = rr.slice().sort(((rr, Lr) => rr.from - Lr.from || rr.to - Lr.to)),
          Sr = new sr.w,
          Rr = [],
          Nr = 0,
          yr = tr.doc.iter(),
          qr = 0,
          Br = tr.doc.length;
        for (let sr = 0;;) {
          let rr, Lr, tr = sr == Cr.length ? null : Cr[sr];
          if (!tr && !Rr.length) break;
          if (Rr.length) rr = Nr, Lr = Rr.reduce(((rr, Lr) => Math.min(rr, Lr.to)), tr && tr.from > rr ? tr.from : 1e8);
          else {
            if (rr = tr.from, rr > Br) break;
            Lr = tr.to, Rr.push(tr), sr++
          }
          for (; sr < Cr.length;) {
            let tr = Cr[sr];
            if (tr.from != rr || !(tr.to > tr.from || tr.to == rr)) {
              Lr = Math.min(tr.from, Lr);
              break
            }
            Rr.push(tr), sr++, Lr = Math.min(tr.to, Lr)
          }
          Lr = Math.min(Lr, Br);
          let Kr = !1;
          if (Rr.some((tr => tr.from == rr && (tr.to == Lr || Lr == Br))) && (Kr = rr == Lr, !Kr && Lr - rr < 10)) {
            let tr = rr - (qr + yr.value.length);
            tr > 0 && (yr.next(tr), qr = rr);
            for (let pr = rr;;) {
              if (pr >= Lr) {
                Kr = !0;
                break
              }
              if (!yr.lineBreak && qr + yr.value.length > pr) break;
              pr = qr + yr.value.length, qr += yr.value.length, yr.next()
            }
          }
          let br = Dr(Rr);
          if (Kr) Sr.add(rr, rr, pr.d.widget({
            widget: new ur(br),
            diagnostics: Rr.slice()
          }));
          else {
            let tr = Rr.reduce(((rr, Lr) => Lr.markClass ? rr + " " + Lr.markClass : rr), "");
            Sr.add(rr, Lr, pr.d.mark({
              class: "cm-lintRange cm-lintRange-" + br + tr,
              diagnostics: Rr.slice(),
              inclusiveEnd: Rr.some((rr => rr.to > Lr))
            }))
          }
          if (Nr = Lr, Nr == Br) break;
          for (let pr = 0; pr < Rr.length; pr++) Rr[pr].to <= Nr && Rr.splice(pr--, 1)
        }
        let ar = Sr.finish();
        return new br(ar, Lr, kr(ar))
      }
    }

    function kr(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        pr = null;
      return rr.between(tr, 1e9, ((rr, tr, sr) => {
        let {
          spec: Kr
        } = sr;
        if (!(Lr && Kr.diagnostics.indexOf(Lr) < 0))
          if (pr) {
            if (Kr.diagnostics.indexOf(pr.diagnostic) < 0) return !1;
            pr = new Cr(pr.from, tr, pr.diagnostic)
          } else pr = new Cr(rr, tr, Lr || Kr.diagnostics[0])
      })), pr
    }

    function Sr(rr, Lr) {
      let tr = Lr.pos,
        pr = Lr.end || tr,
        sr = rr.state.facet(jr).hideOn(rr, tr, pr);
      if (null != sr) return sr;
      let Kr = rr.startState.doc.lineAt(Lr.pos);
      return !(!rr.effects.some((rr => rr.is(Nr))) && !rr.changes.touchesRange(Kr.from, Math.max(Kr.to, pr)))
    }

    function Rr(rr, Lr) {
      return rr.field(Br, !1) ? Lr : Lr.concat(sr.F.appendConfig.of(Tr))
    }
    const Nr = sr.F.define(),
      yr = sr.F.define(),
      qr = sr.F.define(),
      Br = sr.I.define({
        create: () => new br(pr.d.none, null, null),
        update(rr, Lr) {
          if (Lr.docChanged && rr.diagnostics.size) {
            let tr = rr.diagnostics.map(Lr.changes),
              pr = null,
              sr = rr.panel;
            if (rr.selected) {
              let sr = Lr.changes.mapPos(rr.selected.from, 1);
              pr = kr(tr, rr.selected.diagnostic, sr) || kr(tr, null, sr)
            }!tr.size && sr && Lr.state.facet(jr).autoPanel && (sr = null), rr = new br(tr, sr, pr)
          }
          for (let tr of Lr.effects)
            if (tr.is(Nr)) {
              let pr = Lr.state.facet(jr).autoPanel ? tr.value.length ? Er.open : null : rr.panel;
              rr = br.init(tr.value, pr, Lr.state)
            } else tr.is(yr) ? rr = new br(rr.diagnostics, tr.value ? Er.open : null, rr.selected) : tr.is(qr) && (rr = new br(rr.diagnostics, rr.panel, tr.value));
          return rr
        },
        provide: rr => [pr.fb.from(rr, (rr => rr.panel)), pr.j.fL.from(rr, (rr => rr.diagnostics))]
      });
    const ar = pr.d.mark({
      class: "cm-lintRange cm-lintRange-active"
    });

    function er(rr, Lr, tr) {
      let pr, {
          diagnostics: sr
        } = rr.state.field(Br),
        Kr = -1,
        Cr = -1;
      sr.between(Lr - (tr < 0 ? 1 : 0), Lr + (tr > 0 ? 1 : 0), ((rr, sr, br) => {
        let {
          spec: kr
        } = br;
        if (Lr >= rr && Lr <= sr && (rr == sr || (Lr > rr || tr > 0) && (Lr < sr || tr < 0))) return pr = kr.diagnostics, Kr = rr, Cr = sr, !1
      }));
      let br = rr.state.facet(jr).tooltipFilter;
      return pr && br && (pr = br(pr, rr.state)), pr ? {
        pos: Kr,
        end: Cr,
        above: rr.state.doc.lineAt(Kr).to < Cr,
        create: () => ({
          dom: Zr(rr, pr)
        })
      } : null
    }

    function Zr(rr, Lr) {
      return (0, Kr.d)("ul", {
        class: "cm-tooltip-lint"
      }, Lr.map((Lr => fr(rr, Lr, !1))))
    }
    const vr = rr => {
        let Lr = rr.state.field(Br, !1);
        return !(!Lr || !Lr.panel) && (rr.dispatch({
          effects: yr.of(!1)
        }), !0)
      },
      wr = [{
        key: "Mod-Shift-m",
        run: rr => {
          let Lr = rr.state.field(Br, !1);
          Lr && Lr.panel || rr.dispatch({
            effects: Rr(rr.state, [yr.of(!0)])
          });
          let tr = (0, pr.y)(rr, Er.open);
          return tr && tr.dom.querySelector(".cm-panel-lint ul").focus(), !0
        },
        preventDefault: !0
      }, {
        key: "F8",
        run: rr => {
          let Lr = rr.state.field(Br, !1);
          if (!Lr) return !1;
          let tr = rr.state.selection.main,
            pr = kr(Lr.diagnostics, null, tr.to + 1);
          return !(!pr && (pr = kr(Lr.diagnostics, null, 0), !pr || pr.from == tr.from && pr.to == tr.to)) && (rr.dispatch({
            selection: {
              anchor: pr.from,
              head: pr.to
            },
            scrollIntoView: !0
          }), !0)
        }
      }],
      xr = pr.n.fromClass(class {
        constructor(rr) {
          this.view = rr, this.timeout = -1, this.set = !0;
          let {
            delay: Lr
          } = rr.state.facet(jr);
          this.lintTime = Date.now() + Lr, this.run = this.run.bind(this), this.timeout = setTimeout(this.run, Lr)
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
              sources: Lr
            } = rr.facet(jr);
            Lr.length && function(rr, Lr, tr) {
              let pr = [],
                sr = -1;
              for (let Kr of rr) Kr.then((tr => {
                pr.push(tr), clearTimeout(sr), pr.length == rr.length ? Lr(pr) : sr = setTimeout((() => Lr(pr)), 200)
              }), tr)
            }(Lr.map((rr => Promise.resolve(rr(this.view)))), (Lr => {
              this.view.state.doc == rr.doc && this.view.dispatch(function(rr, Lr) {
                return {
                  effects: Rr(rr, [Nr.of(Lr)])
                }
              }(this.view.state, Lr.reduce(((rr, Lr) => rr.concat(Lr)))))
            }), (rr => {
              (0, pr.U)(this.view.state, rr)
            }))
          }
        }
        update(rr) {
          let Lr = rr.state.facet(jr);
          (rr.docChanged || Lr != rr.startState.facet(jr) || Lr.needsRefresh && Lr.needsRefresh(rr)) && (this.lintTime = Date.now() + Lr.delay, this.set || (this.set = !0, this.timeout = setTimeout(this.run, Lr.delay)))
        }
        force() {
          this.set && (this.lintTime = Date.now(), this.run())
        }
        destroy() {
          clearTimeout(this.timeout)
        }
      });
    const jr = sr.r.define({
      combine: rr => ({
        sources: rr.map((rr => rr.source)).filter((rr => null != rr)),
        ...(0, sr.V)(rr.map((rr => rr.config)), {
          delay: 750,
          markerFilter: null,
          tooltipFilter: null,
          needsRefresh: null,
          hideOn: () => null
        }, {
          delay: Math.max,
          markerFilter: gr,
          tooltipFilter: gr,
          needsRefresh: (rr, Lr) => rr ? Lr ? tr => rr(tr) || Lr(tr) : rr : Lr,
          hideOn: (rr, Lr) => rr ? Lr ? (tr, pr, sr) => rr(tr, pr, sr) || Lr(tr, pr, sr) : rr : Lr,
          autoPanel: (rr, Lr) => rr || Lr
        })
      })
    });

    function gr(rr, Lr) {
      return rr ? Lr ? (tr, pr) => Lr(rr(tr, pr), pr) : rr : Lr
    }

    function cr(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return [jr.of({
        source: rr,
        config: Lr
      }), xr, Tr]
    }

    function lr(rr) {
      let Lr = [];
      if (rr) rr: for (let {
          name: tr
        }
        of rr) {
        for (let rr = 0; rr < tr.length; rr++) {
          let pr = tr[rr];
          if (/[a-zA-Z]/.test(pr) && !Lr.some((rr => rr.toLowerCase() == pr.toLowerCase()))) {
            Lr.push(pr);
            continue rr
          }
        }
        Lr.push("")
      }
      return Lr
    }

    function fr(rr, Lr, tr) {
      var pr;
      let sr = tr ? lr(Lr.actions) : [];
      return (0, Kr.d)("li", {
        class: "cm-diagnostic cm-diagnostic-" + Lr.severity
      }, (0, Kr.d)("span", {
        class: "cm-diagnosticText"
      }, Lr.renderMessage ? Lr.renderMessage(rr) : Lr.message), null === (pr = Lr.actions) || void 0 === pr ? void 0 : pr.map(((tr, pr) => {
        let Cr = !1,
          br = pr => {
            if (pr.preventDefault(), Cr) return;
            Cr = !0;
            let sr = kr(rr.state.field(Br).diagnostics, Lr);
            sr && tr.apply(rr, sr.from, sr.to)
          },
          {
            name: Sr
          } = tr,
          Rr = sr[pr] ? Sr.indexOf(sr[pr]) : -1,
          Nr = Rr < 0 ? Sr : [Sr.slice(0, Rr), (0, Kr.d)("u", Sr.slice(Rr, Rr + 1)), Sr.slice(Rr + 1)],
          yr = tr.markClass ? " " + tr.markClass : "";
        return (0, Kr.d)("button", {
          type: "button",
          class: "cm-diagnosticAction" + yr,
          onclick: br,
          onmousedown: br,
          "aria-label": ` Action: ${Sr}${Rr<0?"":` (access key "${sr[pr]})"`}.`
        }, Nr)
      })), Lr.source && (0, Kr.d)("div", {
        class: "cm-diagnosticSource"
      }, Lr.source))
    }
    class ur extends pr.p {
      constructor(rr) {
        super(), this.sev = rr
      }
      eq(rr) {
        return rr.sev == this.sev
      }
      toDOM() {
        return (0, Kr.d)("span", {
          class: "cm-lintPoint cm-lintPoint-" + this.sev
        })
      }
    }
    class Hr {
      constructor(rr, Lr) {
        this.diagnostic = Lr, this.id = "item_" + Math.floor(4294967295 * Math.random()).toString(16), this.dom = fr(rr, Lr, !0), this.dom.id = this.id, this.dom.setAttribute("role", "option")
      }
    }
    class Er {
      constructor(rr) {
        this.view = rr, this.items = [];
        this.list = (0, Kr.d)("ul", {
          tabIndex: 0,
          role: "listbox",
          "aria-label": this.view.state.phrase("Diagnostics"),
          onkeydown: Lr => {
            if (!(Lr.ctrlKey || Lr.altKey || Lr.metaKey)) {
              if (27 == Lr.keyCode) vr(this.view), this.view.focus();
              else if (38 == Lr.keyCode || 33 == Lr.keyCode) this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
              else if (40 == Lr.keyCode || 34 == Lr.keyCode) this.moveSelection((this.selectedIndex + 1) % this.items.length);
              else if (36 == Lr.keyCode) this.moveSelection(0);
              else if (35 == Lr.keyCode) this.moveSelection(this.items.length - 1);
              else if (13 == Lr.keyCode) this.view.focus();
              else {
                if (!(Lr.keyCode >= 65 && Lr.keyCode <= 90 && this.selectedIndex >= 0)) return;
                {
                  let {
                    diagnostic: tr
                  } = this.items[this.selectedIndex], pr = lr(tr.actions);
                  for (let sr = 0; sr < pr.length; sr++)
                    if (pr[sr].toUpperCase().charCodeAt(0) == Lr.keyCode) {
                      let Lr = kr(this.view.state.field(Br).diagnostics, tr);
                      Lr && tr.actions[sr].apply(rr, Lr.from, Lr.to)
                    }
                }
              }
              Lr.preventDefault()
            }
          },
          onclick: rr => {
            for (let Lr = 0; Lr < this.items.length; Lr++) this.items[Lr].dom.contains(rr.target) && this.moveSelection(Lr)
          }
        }), this.dom = (0, Kr.d)("div", {
          class: "cm-panel-lint"
        }, this.list, (0, Kr.d)("button", {
          type: "button",
          name: "close",
          "aria-label": this.view.state.phrase("close"),
          onclick: () => vr(this.view)
        }, "\xd7")), this.update()
      }
      get selectedIndex() {
        let rr = this.view.state.field(Br).selected;
        if (!rr) return -1;
        for (let Lr = 0; Lr < this.items.length; Lr++)
          if (this.items[Lr].diagnostic == rr.diagnostic) return Lr;
        return -1
      }
      update() {
        let {
          diagnostics: rr,
          selected: Lr
        } = this.view.state.field(Br), tr = 0, pr = !1, sr = null, Kr = new Set;
        for (rr.between(0, this.view.state.doc.length, ((rr, Cr, br) => {
            let {
              spec: kr
            } = br;
            for (let Sr of kr.diagnostics) {
              if (Kr.has(Sr)) continue;
              Kr.add(Sr);
              let rr, Cr = -1;
              for (let Lr = tr; Lr < this.items.length; Lr++)
                if (this.items[Lr].diagnostic == Sr) {
                  Cr = Lr;
                  break
                } Cr < 0 ? (rr = new Hr(this.view, Sr), this.items.splice(tr, 0, rr), pr = !0) : (rr = this.items[Cr], Cr > tr && (this.items.splice(tr, Cr - tr), pr = !0)), Lr && rr.diagnostic == Lr.diagnostic ? rr.dom.hasAttribute("aria-selected") || (rr.dom.setAttribute("aria-selected", "true"), sr = rr) : rr.dom.hasAttribute("aria-selected") && rr.dom.removeAttribute("aria-selected"), tr++
            }
          })); tr < this.items.length && !(1 == this.items.length && this.items[0].diagnostic.from < 0);) pr = !0, this.items.pop();
        0 == this.items.length && (this.items.push(new Hr(this.view, {
          from: -1,
          to: -1,
          severity: "info",
          message: this.view.state.phrase("No diagnostics")
        })), pr = !0), sr ? (this.list.setAttribute("aria-activedescendant", sr.id), this.view.requestMeasure({
          key: this,
          read: () => ({
            sel: sr.dom.getBoundingClientRect(),
            panel: this.list.getBoundingClientRect()
          }),
          write: rr => {
            let {
              sel: Lr,
              panel: tr
            } = rr, pr = tr.height / this.list.offsetHeight;
            Lr.top < tr.top ? this.list.scrollTop -= (tr.top - Lr.top) / pr : Lr.bottom > tr.bottom && (this.list.scrollTop += (Lr.bottom - tr.bottom) / pr)
          }
        })) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), pr && this.sync()
      }
      sync() {
        let rr = this.list.firstChild;

        function Lr() {
          let Lr = rr;
          rr = Lr.nextSibling, Lr.remove()
        }
        for (let tr of this.items)
          if (tr.dom.parentNode == this.list) {
            for (; rr != tr.dom;) Lr();
            rr = tr.dom.nextSibling
          } else this.list.insertBefore(tr.dom, rr);
        for (; rr;) Lr()
      }
      moveSelection(rr) {
        if (this.selectedIndex < 0) return;
        let Lr = kr(this.view.state.field(Br).diagnostics, this.items[rr].diagnostic);
        Lr && this.view.dispatch({
          selection: {
            anchor: Lr.from,
            head: Lr.to
          },
          scrollIntoView: !0,
          effects: qr.of(Lr)
        })
      }
      static open(rr) {
        return new Er(rr)
      }
    }

    function Yr(rr) {
      return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(rr)}</svg>')`
    }

    function Fr(rr) {
      return Yr(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${rr}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
    }
    const ir = pr.j.baseTheme({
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
        backgroundImage: Fr("#d11")
      },
      ".cm-lintRange-warning": {
        backgroundImage: Fr("orange")
      },
      ".cm-lintRange-info": {
        backgroundImage: Fr("#999")
      },
      ".cm-lintRange-hint": {
        backgroundImage: Fr("#66d")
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

    function nr(rr) {
      return "error" == rr ? 4 : "warning" == rr ? 3 : "info" == rr ? 2 : 1
    }

    function Dr(rr) {
      let Lr = "hint",
        tr = 1;
      for (let pr of rr) {
        let rr = nr(pr.severity);
        rr > tr && (tr = rr, Lr = pr.severity)
      }
      return Lr
    }
    pr.l;
    const Tr = [Br, pr.j.fL.compute([Br], (rr => {
      let {
        selected: Lr,
        panel: tr
      } = rr.field(Br);
      return Lr && tr && Lr.from != Lr.to ? pr.d.set([ar.range(Lr.from, Lr.to)]) : pr.d.none
    })), (0, pr.M)(er, {
      hideOn: Sr
    }), ir]
  },
  54668: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => zr,
      d: () => Zr,
      f: () => Ur
    });
    var pr = tr(54622),
      sr = tr(54619),
      Kr = tr(54632);
    const Cr = "function" == typeof String.prototype.normalize ? rr => rr.normalize("NFKD") : rr => rr;
    class br {
      constructor(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : rr.length,
          sr = arguments.length > 4 ? arguments[4] : void 0,
          Kr = arguments.length > 5 ? arguments[5] : void 0;
        this.test = Kr, this.value = {
          from: 0,
          to: 0
        }, this.done = !1, this.matches = [], this.buffer = "", this.bufferPos = 0, this.iter = rr.iterRange(tr, pr), this.bufferStart = tr, this.normalize = sr ? rr => sr(Cr(rr)) : Cr, this.query = this.normalize(Lr)
      }
      peek() {
        if (this.bufferPos == this.buffer.length) {
          if (this.bufferStart += this.buffer.length, this.iter.next(), this.iter.done) return -1;
          this.bufferPos = 0, this.buffer = this.iter.value
        }
        return (0, sr.P)(this.buffer, this.bufferPos)
      }
      next() {
        for (; this.matches.length;) this.matches.pop();
        return this.nextOverlapping()
      }
      nextOverlapping() {
        for (;;) {
          let rr = this.peek();
          if (rr < 0) return this.done = !0, this;
          let Lr = (0, sr.bb)(rr),
            tr = this.bufferStart + this.bufferPos;
          this.bufferPos += (0, sr.R)(rr);
          let pr = this.normalize(Lr);
          if (pr.length)
            for (let sr = 0, Kr = tr;; sr++) {
              let rr = pr.charCodeAt(sr),
                Cr = this.match(rr, Kr, this.bufferPos + this.bufferStart);
              if (sr == pr.length - 1) {
                if (Cr) return this.value = Cr, this;
                break
              }
              Kr == tr && sr < Lr.length && Lr.charCodeAt(sr) == rr && Kr++
            }
        }
      }
      match(rr, Lr, tr) {
        let pr = null;
        for (let sr = 0; sr < this.matches.length; sr += 2) {
          let Lr = this.matches[sr],
            Kr = !1;
          this.query.charCodeAt(Lr) == rr && (Lr == this.query.length - 1 ? pr = {
            from: this.matches[sr + 1],
            to: tr
          } : (this.matches[sr]++, Kr = !0)), Kr || (this.matches.splice(sr, 2), sr -= 2)
        }
        return this.query.charCodeAt(0) == rr && (1 == this.query.length ? pr = {
          from: Lr,
          to: tr
        } : this.matches.push(1, Lr)), pr && this.test && !this.test(pr.from, pr.to, this.buffer, this.bufferStart) && (pr = null), pr
      }
    }
    "undefined" != typeof Symbol && (br.prototype[Symbol.iterator] = function() {
      return this
    });
    const kr = {
        from: -1,
        to: -1,
        match: /.*/.exec("")
      },
      Sr = "gm" + (null == /x/.unicode ? "" : "u");
    class Rr {
      constructor(rr, Lr, tr) {
        let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : rr.length;
        if (this.text = rr, this.to = sr, this.curLine = "", this.done = !1, this.value = kr, /\\[sWDnr]|\n|\r|\[\^/.test(Lr)) return new qr(rr, Lr, tr, pr, sr);
        this.re = new RegExp(Lr, Sr + ((null === tr || void 0 === tr ? void 0 : tr.ignoreCase) ? "i" : "")), this.test = null === tr || void 0 === tr ? void 0 : tr.test, this.iter = rr.iter();
        let Kr = rr.lineAt(pr);
        this.curLineStart = Kr.from, this.matchPos = Br(rr, pr), this.getLine(this.curLineStart)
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
          let Lr = this.matchPos <= this.to && this.re.exec(this.curLine);
          if (Lr) {
            let tr = this.curLineStart + Lr.index,
              pr = tr + Lr[0].length;
            if (this.matchPos = Br(this.text, pr + (tr == pr ? 1 : 0)), tr == this.curLineStart + this.curLine.length && this.nextLine(), (tr < pr || tr > this.value.to) && (!this.test || this.test(tr, pr, Lr))) return this.value = {
              from: tr,
              to: pr,
              match: Lr
            }, this;
            rr = this.matchPos - this.curLineStart
          } else {
            if (!(this.curLineStart + this.curLine.length < this.to)) return this.done = !0, this;
            this.nextLine(), rr = 0
          }
        }
      }
    }
    const Nr = new WeakMap;
    class yr {
      constructor(rr, Lr) {
        this.from = rr, this.text = Lr
      }
      get to() {
        return this.from + this.text.length
      }
      static get(rr, Lr, tr) {
        let pr = Nr.get(rr);
        if (!pr || pr.from >= tr || pr.to <= Lr) {
          let pr = new yr(Lr, rr.sliceString(Lr, tr));
          return Nr.set(rr, pr), pr
        }
        if (pr.from == Lr && pr.to == tr) return pr;
        let {
          text: sr,
          from: Kr
        } = pr;
        return Kr > Lr && (sr = rr.sliceString(Lr, Kr) + sr, Kr = Lr), pr.to < tr && (sr += rr.sliceString(pr.to, tr)), Nr.set(rr, new yr(Kr, sr)), new yr(Lr, sr.slice(Lr - Kr, tr - Kr))
      }
    }
    class qr {
      constructor(rr, Lr, tr, pr, sr) {
        this.text = rr, this.to = sr, this.done = !1, this.value = kr, this.matchPos = Br(rr, pr), this.re = new RegExp(Lr, Sr + ((null === tr || void 0 === tr ? void 0 : tr.ignoreCase) ? "i" : "")), this.test = null === tr || void 0 === tr ? void 0 : tr.test, this.flat = yr.get(rr, pr, this.chunkEnd(pr + 5e3))
      }
      chunkEnd(rr) {
        return rr >= this.to ? this.to : this.text.lineAt(rr).to
      }
      next() {
        for (;;) {
          let rr = this.re.lastIndex = this.matchPos - this.flat.from,
            Lr = this.re.exec(this.flat.text);
          if (Lr && !Lr[0] && Lr.index == rr && (this.re.lastIndex = rr + 1, Lr = this.re.exec(this.flat.text)), Lr) {
            let rr = this.flat.from + Lr.index,
              tr = rr + Lr[0].length;
            if ((this.flat.to >= this.to || Lr.index + Lr[0].length <= this.flat.text.length - 10) && (!this.test || this.test(rr, tr, Lr))) return this.value = {
              from: rr,
              to: tr,
              match: Lr
            }, this.matchPos = Br(this.text, tr + (rr == tr ? 1 : 0)), this
          }
          if (this.flat.to == this.to) return this.done = !0, this;
          this.flat = yr.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + 2 * this.flat.text.length))
        }
      }
    }

    function Br(rr, Lr) {
      if (Lr >= rr.length) return Lr;
      let tr, pr = rr.lineAt(Lr);
      for (; Lr < pr.to && (tr = pr.text.charCodeAt(Lr - pr.from)) >= 56320 && tr < 57344;) Lr++;
      return Lr
    }
    "undefined" != typeof Symbol && (Rr.prototype[Symbol.iterator] = qr.prototype[Symbol.iterator] = function() {
      return this
    });
    const ar = {
        highlightWordAroundCursor: !1,
        minSelectionLength: 1,
        maxMatches: 100,
        wholeWords: !1
      },
      er = sr.r.define({
        combine: rr => (0, sr.V)(rr, ar, {
          highlightWordAroundCursor: (rr, Lr) => rr || Lr,
          minSelectionLength: Math.min,
          maxMatches: Math.min
        })
      });

    function Zr(rr) {
      let Lr = [gr, jr];
      return rr && Lr.push(er.of(rr)), Lr
    }
    const vr = pr.d.mark({
        class: "cm-selectionMatch"
      }),
      wr = pr.d.mark({
        class: "cm-selectionMatch cm-selectionMatch-main"
      });

    function xr(rr, Lr, tr, pr) {
      return (0 == tr || rr(Lr.sliceDoc(tr - 1, tr)) != sr.k.Word) && (pr == Lr.doc.length || rr(Lr.sliceDoc(pr, pr + 1)) != sr.k.Word)
    }
    const jr = pr.n.fromClass(class {
        constructor(rr) {
          this.fL = this.getDeco(rr)
        }
        update(rr) {
          (rr.selectionSet || rr.docChanged || rr.viewportChanged) && (this.fL = this.getDeco(rr.view))
        }
        getDeco(rr) {
          let Lr = rr.state.facet(er),
            {
              state: tr
            } = rr,
            Kr = tr.selection;
          if (Kr.Ye.length > 1) return pr.d.none;
          let Cr, kr = Kr.main,
            Sr = null;
          if (kr.empty) {
            if (!Lr.highlightWordAroundCursor) return pr.d.none;
            let rr = tr.wordAt(kr.head);
            if (!rr) return pr.d.none;
            Sr = tr.charCategorizer(kr.head), Cr = tr.sliceDoc(rr.from, rr.to)
          } else {
            let rr = kr.to - kr.from;
            if (rr < Lr.minSelectionLength || rr > 200) return pr.d.none;
            if (Lr.wholeWords) {
              if (Cr = tr.sliceDoc(kr.from, kr.to), Sr = tr.charCategorizer(kr.head), !xr(Sr, tr, kr.from, kr.to) || ! function(rr, Lr, tr, pr) {
                  return rr(Lr.sliceDoc(tr, tr + 1)) == sr.k.Word && rr(Lr.sliceDoc(pr - 1, pr)) == sr.k.Word
                }(Sr, tr, kr.from, kr.to)) return pr.d.none
            } else if (Cr = tr.sliceDoc(kr.from, kr.to), !Cr) return pr.d.none
          }
          let Rr = [];
          for (let sr of rr.qtr) {
            let rr = new br(tr.doc, Cr, sr.from, sr.to);
            for (; !rr.next().done;) {
              let {
                from: sr,
                to: Kr
              } = rr.value;
              if ((!Sr || xr(Sr, tr, sr, Kr)) && (kr.empty && sr <= kr.from && Kr >= kr.to ? Rr.push(wr.range(sr, Kr)) : (sr >= kr.to || Kr <= kr.from) && Rr.push(vr.range(sr, Kr)), Rr.length > Lr.maxMatches)) return pr.d.none
            }
          }
          return pr.d.set(Rr)
        }
      }, {
        fL: rr => rr.fL
      }),
      gr = pr.j.baseTheme({
        ".cm-selectionMatch": {
          backgroundColor: "#99ff7780"
        },
        ".cm-searchMatch .cm-selectionMatch": {
          backgroundColor: "transparent"
        }
      });
    const cr = sr.r.define({
      combine: rr => (0, sr.V)(rr, {
        top: !1,
        caseSensitive: !1,
        literal: !1,
        regexp: !1,
        wholeWord: !1,
        createPanel: rr => new rL(rr),
        scrollToMatch: rr => pr.j.scrollIntoView(rr)
      })
    });
    class lr {
      constructor(rr) {
        this.search = rr.search, this.caseSensitive = !!rr.caseSensitive, this.literal = !!rr.literal, this.regexp = !!rr.regexp, this.replace = rr.replace || "", this.valid = !!this.search && (!this.regexp || function(rr) {
          try {
            return new RegExp(rr, Sr), !0
          } catch (Lr) {
            return !1
          }
        }(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!rr.wholeWord, this.test = rr.test
      }
      unquote(rr) {
        return this.literal ? rr : rr.replace(/\\([nrt\\])/g, ((rr, Lr) => "n" == Lr ? "\n" : "r" == Lr ? "\r" : "t" == Lr ? "\t" : "\\"))
      }
      eq(rr) {
        return this.search == rr.search && this.replace == rr.replace && this.caseSensitive == rr.caseSensitive && this.regexp == rr.regexp && this.wholeWord == rr.wholeWord && this.test == rr.test
      }
      create() {
        return this.regexp ? new ir(this) : new Hr(this)
      }
      getCursor(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          tr = arguments.length > 2 ? arguments[2] : void 0,
          pr = rr.doc ? rr : sr.n.create({
            doc: rr
          });
        return null == tr && (tr = pr.doc.length), this.regexp ? Er(this, pr, Lr, tr) : ur(this, pr, Lr, tr)
      }
    }
    class fr {
      constructor(rr) {
        this.spec = rr
      }
    }

    function ur(rr, Lr, tr, pr) {
      let Kr;
      var Cr, kr;
      return rr.wholeWord && (Cr = Lr.doc, kr = Lr.charCategorizer(Lr.selection.main.head), Kr = (rr, Lr, tr, pr) => ((pr > rr || pr + tr.length < Lr) && (pr = Math.max(0, rr - 2), tr = Cr.sliceString(pr, Math.min(Cr.length, Lr + 2))), (kr(Yr(tr, rr - pr)) != sr.k.Word || kr(Fr(tr, rr - pr)) != sr.k.Word) && (kr(Fr(tr, Lr - pr)) != sr.k.Word || kr(Yr(tr, Lr - pr)) != sr.k.Word))), rr.test && (Kr = function(rr, Lr, tr) {
        return (pr, sr, Kr, Cr) => {
          if (tr && !tr(pr, sr, Kr, Cr)) return !1;
          let br = pr >= Cr && sr <= Cr + Kr.length ? Kr.slice(pr - Cr, sr - Cr) : Lr.doc.sliceString(pr, sr);
          return rr(br, Lr, pr, sr)
        }
      }(rr.test, Lr, Kr)), new br(Lr.doc, rr.unquoted, tr, pr, rr.caseSensitive ? void 0 : rr => rr.toLowerCase(), Kr)
    }
    class Hr extends fr {
      constructor(rr) {
        super(rr)
      }
      nextMatch(rr, Lr, tr) {
        let pr = ur(this.spec, rr, tr, rr.doc.length).nextOverlapping();
        if (pr.done) {
          let tr = Math.min(rr.doc.length, Lr + this.spec.unquoted.length);
          pr = ur(this.spec, rr, 0, tr).nextOverlapping()
        }
        return pr.done || pr.value.from == Lr && pr.value.to == tr ? null : pr.value
      }
      prevMatchInRange(rr, Lr, tr) {
        for (let pr = tr;;) {
          let tr = Math.max(Lr, pr - 1e4 - this.spec.unquoted.length),
            sr = ur(this.spec, rr, tr, pr),
            Kr = null;
          for (; !sr.nextOverlapping().done;) Kr = sr.value;
          if (Kr) return Kr;
          if (tr == Lr) return null;
          pr -= 1e4
        }
      }
      prevMatch(rr, Lr, tr) {
        let pr = this.prevMatchInRange(rr, 0, Lr);
        return pr || (pr = this.prevMatchInRange(rr, Math.max(0, tr - this.spec.unquoted.length), rr.doc.length)), !pr || pr.from == Lr && pr.to == tr ? null : pr
      }
      getReplacement(rr) {
        return this.spec.unquote(this.spec.replace)
      }
      matchAll(rr, Lr) {
        let tr = ur(this.spec, rr, 0, rr.doc.length),
          pr = [];
        for (; !tr.next().done;) {
          if (pr.length >= Lr) return null;
          pr.push(tr.value)
        }
        return pr
      }
      highlight(rr, Lr, tr, pr) {
        let sr = ur(this.spec, rr, Math.max(0, Lr - this.spec.unquoted.length), Math.min(tr + this.spec.unquoted.length, rr.doc.length));
        for (; !sr.next().done;) pr(sr.value.from, sr.value.to)
      }
    }

    function Er(rr, Lr, tr, pr) {
      let Kr;
      var Cr;
      return rr.wholeWord && (Cr = Lr.charCategorizer(Lr.selection.main.head), Kr = (rr, Lr, tr) => !tr[0].length || (Cr(Yr(tr.input, tr.index)) != sr.k.Word || Cr(Fr(tr.input, tr.index)) != sr.k.Word) && (Cr(Fr(tr.input, tr.index + tr[0].length)) != sr.k.Word || Cr(Yr(tr.input, tr.index + tr[0].length)) != sr.k.Word)), rr.test && (Kr = function(rr, Lr, tr) {
        return (pr, sr, Kr) => (!tr || tr(pr, sr, Kr)) && rr(Kr[0], Lr, pr, sr)
      }(rr.test, Lr, Kr)), new Rr(Lr.doc, rr.search, {
        ignoreCase: !rr.caseSensitive,
        test: Kr
      }, tr, pr)
    }

    function Yr(rr, Lr) {
      return rr.slice((0, sr.Z)(rr, Lr, !1), Lr)
    }

    function Fr(rr, Lr) {
      return rr.slice(Lr, (0, sr.Z)(rr, Lr))
    }
    class ir extends fr {
      nextMatch(rr, Lr, tr) {
        let pr = Er(this.spec, rr, tr, rr.doc.length).next();
        return pr.done && (pr = Er(this.spec, rr, 0, Lr).next()), pr.done ? null : pr.value
      }
      prevMatchInRange(rr, Lr, tr) {
        for (let pr = 1;; pr++) {
          let sr = Math.max(Lr, tr - 1e4 * pr),
            Kr = Er(this.spec, rr, sr, tr),
            Cr = null;
          for (; !Kr.next().done;) Cr = Kr.value;
          if (Cr && (sr == Lr || Cr.from > sr + 10)) return Cr;
          if (sr == Lr) return null
        }
      }
      prevMatch(rr, Lr, tr) {
        return this.prevMatchInRange(rr, 0, Lr) || this.prevMatchInRange(rr, tr, rr.doc.length)
      }
      getReplacement(rr) {
        return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g, ((Lr, tr) => {
          if ("&" == tr) return rr.match[0];
          if ("$" == tr) return "$";
          for (let pr = tr.length; pr > 0; pr--) {
            let Lr = +tr.slice(0, pr);
            if (Lr > 0 && Lr < rr.match.length) return rr.match[Lr] + tr.slice(pr)
          }
          return Lr
        }))
      }
      matchAll(rr, Lr) {
        let tr = Er(this.spec, rr, 0, rr.doc.length),
          pr = [];
        for (; !tr.next().done;) {
          if (pr.length >= Lr) return null;
          pr.push(tr.value)
        }
        return pr
      }
      highlight(rr, Lr, tr, pr) {
        let sr = Er(this.spec, rr, Math.max(0, Lr - 250), Math.min(tr + 250, rr.doc.length));
        for (; !sr.next().done;) pr(sr.value.from, sr.value.to)
      }
    }
    const nr = sr.F.define(),
      Dr = sr.F.define(),
      Tr = sr.I.define({
        create: rr => new Jr(mr(rr).create(), null),
        update(rr, Lr) {
          for (let tr of Lr.effects) tr.is(nr) ? rr = new Jr(tr.value.create(), rr.panel) : tr.is(Dr) && (rr = new Jr(rr.query, tr.value ? hr : null));
          return rr
        },
        provide: rr => pr.fb.from(rr, (rr => rr.panel))
      });
    class Jr {
      constructor(rr, Lr) {
        this.query = rr, this.panel = Lr
      }
    }
    const Wr = pr.d.mark({
        class: "cm-searchMatch"
      }),
      Pr = pr.d.mark({
        class: "cm-searchMatch cm-searchMatch-selected"
      }),
      or = pr.n.fromClass(class {
        constructor(rr) {
          this.view = rr, this.fL = this.highlight(rr.state.field(Tr))
        }
        update(rr) {
          let Lr = rr.state.field(Tr);
          (Lr != rr.startState.field(Tr) || rr.docChanged || rr.selectionSet || rr.viewportChanged) && (this.fL = this.highlight(Lr))
        }
        highlight(rr) {
          let {
            query: Lr,
            panel: tr
          } = rr;
          if (!tr || !Lr.spec.valid) return pr.d.none;
          let {
            view: Kr
          } = this, Cr = new sr.w;
          for (let pr = 0, sr = Kr.qtr, br = sr.length; pr < br; pr++) {
            let {
              from: rr,
              to: tr
            } = sr[pr];
            for (; pr < br - 1 && tr > sr[pr + 1].from - 500;) tr = sr[++pr].to;
            Lr.highlight(Kr.state, rr, tr, ((rr, Lr) => {
              let tr = Kr.state.selection.Ye.some((tr => tr.from == rr && tr.to == Lr));
              Cr.add(rr, Lr, tr ? Pr : Wr)
            }))
          }
          return Cr.finish()
        }
      }, {
        fL: rr => rr.fL
      });

    function Or(rr) {
      return Lr => {
        let tr = Lr.state.field(Tr, !1);
        return tr && tr.query.spec.valid ? rr(Lr, tr) : Vr(Lr)
      }
    }
    const Ar = Or(((rr, Lr) => {
        let {
          query: tr
        } = Lr, {
          to: pr
        } = rr.state.selection.main, Kr = tr.nextMatch(rr.state, pr, pr);
        if (!Kr) return !1;
        let Cr = sr.m.single(Kr.from, Kr.to),
          br = rr.state.facet(cr);
        return rr.dispatch({
          selection: Cr,
          effects: [sL(rr, Kr), br.scrollToMatch(Cr.main, rr)],
          userEvent: "select.search"
        }), Qr(rr), !0
      })),
      dr = Or(((rr, Lr) => {
        let {
          query: tr
        } = Lr, {
          state: pr
        } = rr, {
          from: Kr
        } = pr.selection.main, Cr = tr.prevMatch(pr, Kr, Kr);
        if (!Cr) return !1;
        let br = sr.m.single(Cr.from, Cr.to),
          kr = rr.state.facet(cr);
        return rr.dispatch({
          selection: br,
          effects: [sL(rr, Cr), kr.scrollToMatch(br.main, rr)],
          userEvent: "select.search"
        }), Qr(rr), !0
      })),
      Ir = Or(((rr, Lr) => {
        let {
          query: tr
        } = Lr, pr = tr.matchAll(rr.state, 1e3);
        return !(!pr || !pr.length) && (rr.dispatch({
          selection: sr.m.create(pr.map((rr => sr.m.range(rr.from, rr.to)))),
          userEvent: "select.search.matches"
        }), !0)
      })),
      Xr = Or(((rr, Lr) => {
        let {
          query: tr
        } = Lr, {
          state: Kr
        } = rr, {
          from: Cr,
          to: br
        } = Kr.selection.main;
        if (Kr.readOnly) return !1;
        let kr = tr.nextMatch(Kr, Cr, Cr);
        if (!kr) return !1;
        let Sr, Rr, Nr = kr,
          yr = [],
          qr = [];
        Nr.from == Cr && Nr.to == br && (Rr = Kr.toText(tr.getReplacement(Nr)), yr.push({
          from: Nr.from,
          to: Nr.to,
          insert: Rr
        }), Nr = tr.nextMatch(Kr, Nr.from, Nr.to), qr.push(pr.j.announce.of(Kr.phrase("replaced match on line $", Kr.doc.lineAt(Cr).number) + ".")));
        let Br = rr.state.changes(yr);
        return Nr && (Sr = sr.m.single(Nr.from, Nr.to).map(Br), qr.push(sL(rr, Nr)), qr.push(Kr.facet(cr).scrollToMatch(Sr.main, rr))), rr.dispatch({
          changes: Br,
          selection: Sr,
          effects: qr,
          userEvent: "input.replace"
        }), !0
      })),
      Mr = Or(((rr, Lr) => {
        let {
          query: tr
        } = Lr;
        if (rr.state.readOnly) return !1;
        let sr = tr.matchAll(rr.state, 1e9).map((rr => {
          let {
            from: Lr,
            to: pr
          } = rr;
          return {
            from: Lr,
            to: pr,
            insert: tr.getReplacement(rr)
          }
        }));
        if (!sr.length) return !1;
        let Kr = rr.state.phrase("replaced $ matches", sr.length) + ".";
        return rr.dispatch({
          changes: sr,
          effects: pr.j.announce.of(Kr),
          userEvent: "input.replace.all"
        }), !0
      }));

    function hr(rr) {
      return rr.state.facet(cr).createPanel(rr)
    }

    function mr(rr, Lr) {
      var tr, pr, sr, Kr, Cr;
      let br = rr.selection.main,
        kr = br.empty || br.to > br.from + 100 ? "" : rr.sliceDoc(br.from, br.to);
      if (Lr && !kr) return Lr;
      let Sr = rr.facet(cr);
      return new lr({
        search: (null !== (tr = null === Lr || void 0 === Lr ? void 0 : Lr.literal) && void 0 !== tr ? tr : Sr.literal) ? kr : kr.replace(/\n/g, "\\n"),
        caseSensitive: null !== (pr = null === Lr || void 0 === Lr ? void 0 : Lr.caseSensitive) && void 0 !== pr ? pr : Sr.caseSensitive,
        literal: null !== (sr = null === Lr || void 0 === Lr ? void 0 : Lr.literal) && void 0 !== sr ? sr : Sr.literal,
        regexp: null !== (Kr = null === Lr || void 0 === Lr ? void 0 : Lr.regexp) && void 0 !== Kr ? Kr : Sr.regexp,
        wholeWord: null !== (Cr = null === Lr || void 0 === Lr ? void 0 : Lr.wholeWord) && void 0 !== Cr ? Cr : Sr.wholeWord
      })
    }

    function Gr(rr) {
      let Lr = (0, pr.y)(rr, hr);
      return Lr && Lr.dom.querySelector("[main-field]")
    }

    function Qr(rr) {
      let Lr = Gr(rr);
      Lr && Lr == rr.root.activeElement && Lr.select()
    }
    const Vr = rr => {
        let Lr = rr.state.field(Tr, !1);
        if (Lr && Lr.panel) {
          let tr = Gr(rr);
          if (tr && tr != rr.root.activeElement) {
            let pr = mr(rr.state, Lr.query.spec);
            pr.valid && rr.dispatch({
              effects: nr.of(pr)
            }), tr.focus(), tr.select()
          }
        } else rr.dispatch({
          effects: [Dr.of(!0), Lr ? nr.of(mr(rr.state, Lr.query.spec)) : sr.F.appendConfig.of(CL)]
        });
        return !0
      },
      zr = rr => {
        let Lr = rr.state.field(Tr, !1);
        if (!Lr || !Lr.panel) return !1;
        let tr = (0, pr.y)(rr, hr);
        return tr && tr.dom.contains(rr.root.activeElement) && rr.focus(), rr.dispatch({
          effects: Dr.of(!1)
        }), !0
      },
      Ur = [{
        key: "Mod-f",
        run: Vr,
        scope: "editor search-panel"
      }, {
        key: "F3",
        run: Ar,
        shift: dr,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Mod-g",
        run: Ar,
        shift: dr,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Escape",
        run: zr,
        scope: "editor search-panel"
      }, {
        key: "Mod-Shift-l",
        run: rr => {
          let {
            state: Lr,
            dispatch: tr
          } = rr, pr = Lr.selection;
          if (pr.Ye.length > 1 || pr.main.empty) return !1;
          let {
            from: Kr,
            to: Cr
          } = pr.main, kr = [], Sr = 0;
          for (let Rr = new br(Lr.doc, Lr.sliceDoc(Kr, Cr)); !Rr.next().done;) {
            if (kr.length > 1e3) return !1;
            Rr.value.from == Kr && (Sr = kr.length), kr.push(sr.m.range(Rr.value.from, Rr.value.to))
          }
          return tr(Lr.update({
            selection: sr.m.create(kr, Sr),
            userEvent: "select.search.matches"
          })), !0
        }
      }, {
        key: "Mod-Alt-g",
        run: rr => {
          let {
            state: Lr
          } = rr, tr = String(Lr.doc.lineAt(rr.state.selection.main.head).number), {
            close: Kr,
            result: Cr
          } = (0, pr.bb)(rr, {
            label: Lr.phrase("Go to line"),
            input: {
              type: "text",
              name: "line",
              value: tr
            },
            focus: !0,
            submitLabel: Lr.phrase("go")
          });
          return Cr.then((tr => {
            let Cr = tr && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(tr.elements.line.value);
            if (!Cr) return void rr.dispatch({
              effects: Kr
            });
            let br = Lr.doc.lineAt(Lr.selection.main.head),
              [, kr, Sr, Rr, Nr] = Cr,
              yr = Rr ? +Rr.slice(1) : 0,
              qr = Sr ? +Sr : br.number;
            if (Sr && Nr) {
              let rr = qr / 100;
              kr && (rr = rr * ("-" == kr ? -1 : 1) + br.number / Lr.doc.lines), qr = Math.round(Lr.doc.lines * rr)
            } else Sr && kr && (qr = qr * ("-" == kr ? -1 : 1) + br.number);
            let Br = Lr.doc.line(Math.max(1, Math.min(Lr.doc.lines, qr))),
              ar = sr.m.cursor(Br.from + Math.max(0, Math.min(yr, Br.length)));
            rr.dispatch({
              effects: [Kr, pr.j.scrollIntoView(ar.from, {
                y: "center"
              })],
              selection: ar
            })
          })), !0
        }
      }, {
        key: "Mod-d",
        run: rr => {
          let {
            state: Lr,
            dispatch: tr
          } = rr, {
            Ye: Kr
          } = Lr.selection;
          if (Kr.some((rr => rr.from === rr.to))) return (rr => {
            let {
              state: Lr,
              dispatch: tr
            } = rr, {
              selection: pr
            } = Lr, Kr = sr.m.create(pr.Ye.map((rr => Lr.wordAt(rr.head) || sr.m.cursor(rr.head))), pr.mainIndex);
            return !Kr.eq(pr) && (tr(Lr.update({
              selection: Kr
            })), !0)
          })({
            state: Lr,
            dispatch: tr
          });
          let Cr = Lr.sliceDoc(Kr[0].from, Kr[0].to);
          if (Lr.selection.Ye.some((rr => Lr.sliceDoc(rr.from, rr.to) != Cr))) return !1;
          let kr = function(rr, Lr) {
            let {
              main: tr,
              Ye: pr
            } = rr.selection, sr = rr.wordAt(tr.head), Kr = sr && sr.from == tr.from && sr.to == tr.to;
            for (let Cr = !1, kr = new br(rr.doc, Lr, pr[pr.length - 1].to);;) {
              if (kr.next(), !kr.done) {
                if (Cr && pr.some((rr => rr.from == kr.value.from))) continue;
                if (Kr) {
                  let Lr = rr.wordAt(kr.value.from);
                  if (!Lr || Lr.from != kr.value.from || Lr.to != kr.value.to) continue
                }
                return kr.value
              }
              if (Cr) return null;
              kr = new br(rr.doc, Lr, 0, Math.max(0, pr[pr.length - 1].from - 1)), Cr = !0
            }
          }(Lr, Cr);
          return !!kr && (tr(Lr.update({
            selection: Lr.selection.addRange(sr.m.range(kr.from, kr.to), !1),
            effects: pr.j.scrollIntoView(kr.to)
          })), !0)
        },
        preventDefault: !0
      }];
    class rL {
      constructor(rr) {
        this.view = rr;
        let Lr = this.query = rr.state.field(Tr).query.spec;

        function tr(rr, Lr, tr) {
          return (0, Kr.d)("button", {
            class: "cm-button",
            name: rr,
            onclick: Lr,
            type: "button"
          }, tr)
        }
        this.commit = this.commit.bind(this), this.searchField = (0, Kr.d)("input", {
          value: Lr.search,
          placeholder: LL(rr, "Find"),
          "aria-label": LL(rr, "Find"),
          class: "cm-textfield",
          name: "search",
          form: "",
          "main-field": "true",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.replaceField = (0, Kr.d)("input", {
          value: Lr.replace,
          placeholder: LL(rr, "Replace"),
          "aria-label": LL(rr, "Replace"),
          class: "cm-textfield",
          name: "replace",
          form: "",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.caseField = (0, Kr.d)("input", {
          type: "checkbox",
          name: "case",
          form: "",
          checked: Lr.caseSensitive,
          onchange: this.commit
        }), this.reField = (0, Kr.d)("input", {
          type: "checkbox",
          name: "re",
          form: "",
          checked: Lr.regexp,
          onchange: this.commit
        }), this.wordField = (0, Kr.d)("input", {
          type: "checkbox",
          name: "word",
          form: "",
          checked: Lr.wholeWord,
          onchange: this.commit
        }), this.dom = (0, Kr.d)("div", {
          onkeydown: rr => this.keydown(rr),
          class: "cm-search"
        }, [this.searchField, tr("next", (() => Ar(rr)), [LL(rr, "next")]), tr("prev", (() => dr(rr)), [LL(rr, "previous")]), tr("select", (() => Ir(rr)), [LL(rr, "all")]), (0, Kr.d)("label", null, [this.caseField, LL(rr, "match case")]), (0, Kr.d)("label", null, [this.reField, LL(rr, "regexp")]), (0, Kr.d)("label", null, [this.wordField, LL(rr, "by word")]), ...rr.state.readOnly ? [] : [(0, Kr.d)("br"), this.replaceField, tr("replace", (() => Xr(rr)), [LL(rr, "replace")]), tr("replaceAll", (() => Mr(rr)), [LL(rr, "replace all")])], (0, Kr.d)("button", {
          name: "close",
          onclick: () => zr(rr),
          "aria-label": LL(rr, "close"),
          type: "button"
        }, ["\xd7"])])
      }
      commit() {
        let rr = new lr({
          search: this.searchField.value,
          caseSensitive: this.caseField.checked,
          regexp: this.reField.checked,
          wholeWord: this.wordField.checked,
          replace: this.replaceField.value
        });
        rr.eq(this.query) || (this.query = rr, this.view.dispatch({
          effects: nr.of(rr)
        }))
      }
      keydown(rr) {
        (0, pr.Z)(this.view, rr, "search-panel") ? rr.preventDefault(): 13 == rr.keyCode && rr.target == this.searchField ? (rr.preventDefault(), (rr.shiftKey ? dr : Ar)(this.view)) : 13 == rr.keyCode && rr.target == this.replaceField && (rr.preventDefault(), Xr(this.view))
      }
      update(rr) {
        for (let Lr of rr.transactions)
          for (let rr of Lr.effects) rr.is(nr) && !rr.value.eq(this.query) && this.setQuery(rr.value)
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
        return this.view.state.facet(cr).top
      }
    }

    function LL(rr, Lr) {
      return rr.state.phrase(Lr)
    }
    const tL = 30,
      pL = /[\s\.,:;?!]/;

    function sL(rr, Lr) {
      let {
        from: tr,
        to: sr
      } = Lr, Kr = rr.state.doc.lineAt(tr), Cr = rr.state.doc.lineAt(sr).to, br = Math.max(Kr.from, tr - tL), kr = Math.min(Cr, sr + tL), Sr = rr.state.sliceDoc(br, kr);
      if (br != Kr.from)
        for (let pr = 0; pr < tL; pr++)
          if (!pL.test(Sr[pr + 1]) && pL.test(Sr[pr])) {
            Sr = Sr.slice(pr);
            break
          } if (kr != Cr)
        for (let pr = Sr.length - 1; pr > Sr.length - tL; pr--)
          if (!pL.test(Sr[pr - 1]) && pL.test(Sr[pr])) {
            Sr = Sr.slice(0, pr);
            break
          } return pr.j.announce.of(`${rr.state.phrase("current match")}. ${Sr} ${rr.state.phrase("on line")} ${Kr.number}.`)
    }
    const KL = pr.j.baseTheme({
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
      CL = [Tr, sr.u.low(or), KL]
  },
  54622: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => ir,
      g: () => SL,
      j: () => Es,
      l: () => SC,
      n: () => QL,
      p: () => Yr,
      q: () => nK,
      t: () => rK,
      u: () => SK,
      y: () => rC,
      z: () => VK,
      B: () => BC,
      G: () => jK,
      C: () => DC,
      I: () => ZK,
      M: () => QK,
      P: () => Ps,
      T: () => YC,
      U: () => ML,
      V: () => fK,
      X: () => YK,
      Z: () => As,
      bb: () => KC,
      fb: () => sC,
      gb: () => IK
    });
    for (var pr = tr(54619), sr = tr(54629), Kr = {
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
      }, Cr = {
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
      }, br = "undefined" != typeof navigator && /Mac/.test(navigator.platform), kr = "undefined" != typeof navigator && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent), Sr = 0; Sr < 10; Sr++) Kr[48 + Sr] = Kr[96 + Sr] = String(Sr);
    for (Sr = 1; Sr <= 24; Sr++) Kr[Sr + 111] = "F" + Sr;
    for (Sr = 65; Sr <= 90; Sr++) Kr[Sr] = String.fromCharCode(Sr + 32), Cr[Sr] = String.fromCharCode(Sr);
    for (var Rr in Kr) Cr.hasOwnProperty(Rr) || (Cr[Rr] = Kr[Rr]);
    var Nr = tr(54632);
    let yr = "undefined" != typeof navigator ? navigator : {
        userAgent: "",
        vendor: "",
        platform: ""
      },
      qr = "undefined" != typeof document ? document : {
        documentElement: {
          style: {}
        }
      };
    const Br = /Edge\/(\d+)/.exec(yr.userAgent),
      ar = /MSIE \d/.test(yr.userAgent),
      er = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(yr.userAgent),
      Zr = !!(ar || er || Br),
      vr = !Zr && /gecko\/(\d+)/i.test(yr.userAgent),
      wr = !Zr && /Chrome\/(\d+)/.exec(yr.userAgent),
      xr = "webkitFontSmoothing" in qr.documentElement.style,
      jr = !Zr && /Apple Computer/.test(yr.vendor),
      gr = jr && (/Mobile\/\w+/.test(yr.userAgent) || yr.maxTouchPoints > 2);
    var cr = {
      mac: gr || /Mac/.test(yr.platform),
      windows: /Win/.test(yr.platform),
      linux: /Linux|X11/.test(yr.platform),
      ie: Zr,
      ie_version: ar ? qr.documentMode || 6 : er ? +er[1] : Br ? +Br[1] : 0,
      gecko: vr,
      gecko_version: vr ? +(/Firefox\/(\d+)/.exec(yr.userAgent) || [0, 0])[1] : 0,
      chrome: !!wr,
      chrome_version: wr ? +wr[1] : 0,
      ios: gr,
      android: /Android\b/.test(yr.userAgent),
      webkit: xr,
      webkit_version: xr ? +(/\bAppleWebKit\/(\d+)/.exec(yr.userAgent) || [0, 0])[1] : 0,
      safari: jr,
      safari_version: jr ? +(/\bVersion\/(\d+(\.\d+)?)/.exec(yr.userAgent) || [0, 0])[1] : 0,
      tabSize: null != qr.documentElement.style.tabSize ? "tab-size" : "-moz-tab-size"
    };

    function lr(rr, Lr) {
      for (let tr in rr) "class" == tr && Lr.class ? Lr.class += " " + rr.class : "style" == tr && Lr.style ? Lr.style += ";" + rr.style : Lr[tr] = rr[tr];
      return Lr
    }
    const fr = Object.create(null);

    function ur(rr, Lr, tr) {
      if (rr == Lr) return !0;
      rr || (rr = fr), Lr || (Lr = fr);
      let pr = Object.keys(rr),
        sr = Object.keys(Lr);
      if (pr.length - (tr && pr.indexOf(tr) > -1 ? 1 : 0) != sr.length - (tr && sr.indexOf(tr) > -1 ? 1 : 0)) return !1;
      for (let Kr of pr)
        if (Kr != tr && (-1 == sr.indexOf(Kr) || rr[Kr] !== Lr[Kr])) return !1;
      return !0
    }

    function Hr(rr, Lr, tr) {
      let pr = !1;
      if (Lr)
        for (let sr in Lr) tr && sr in tr || (pr = !0, "style" == sr ? rr.style.cssText = "" : rr.removeAttribute(sr));
      if (tr)
        for (let sr in tr) Lr && Lr[sr] == tr[sr] || (pr = !0, "style" == sr ? rr.style.cssText = tr[sr] : rr.setAttribute(sr, tr[sr]));
      return pr
    }

    function Er(rr) {
      let Lr = Object.create(null);
      for (let tr = 0; tr < rr.attributes.length; tr++) {
        let pr = rr.attributes[tr];
        Lr[pr.name] = pr.value
      }
      return Lr
    }
    class Yr {
      eq(rr) {
        return !1
      }
      updateDOM(rr, Lr, tr) {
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
      coordsAt(rr, Lr, tr) {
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
    var Fr = function(rr) {
      return rr[rr.Text = 0] = "Text", rr[rr.WidgetBefore = 1] = "WidgetBefore", rr[rr.WidgetAfter = 2] = "WidgetAfter", rr[rr.WidgetRange = 3] = "WidgetRange", rr
    }(Fr || (Fr = {}));
    class ir extends pr.B {
      constructor(rr, Lr, tr, pr) {
        super(), this.startSide = rr, this.endSide = Lr, this.widget = tr, this.spec = pr
      }
      get heightRelevant() {
        return !1
      }
      static mark(rr) {
        return new nr(rr)
      }
      static widget(rr) {
        let Lr = Math.max(-1e4, Math.min(1e4, rr.side || 0)),
          tr = !!rr.block;
        return Lr += tr && !rr.inlineOrder ? Lr > 0 ? 3e8 : -4e8 : Lr > 0 ? 1e8 : -1e8, new Tr(rr, Lr, Lr, tr, rr.widget || null, !1)
      }
      static replace(rr) {
        let Lr, tr, pr = !!rr.block;
        if (rr.isBlockGap) Lr = -5e8, tr = 4e8;
        else {
          let {
            start: sr,
            end: Kr
          } = Jr(rr, pr);
          Lr = (sr ? pr ? -3e8 : -1 : 5e8) - 1, tr = 1 + (Kr ? pr ? 2e8 : 1 : -6e8)
        }
        return new Tr(rr, Lr, tr, pr, rr.widget || null, !0)
      }
      static line(rr) {
        return new Dr(rr)
      }
      static set(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return pr.x.of(rr, Lr)
      }
      hasHeight() {
        return !!this.widget && this.widget.estimatedHeight > -1
      }
    }
    ir.none = pr.x.empty;
    class nr extends ir {
      constructor(rr) {
        let {
          start: Lr,
          end: tr
        } = Jr(rr);
        super(Lr ? -1 : 5e8, tr ? 1 : -6e8, null, rr), this.tagName = rr.tagName || "span", this.attrs = rr.class && rr.attributes ? lr(rr.attributes, {
          class: rr.class
        }) : rr.class ? {
          class: rr.class
        } : rr.attributes || fr
      }
      eq(rr) {
        return this == rr || rr instanceof nr && this.tagName == rr.tagName && ur(this.attrs, rr.attrs)
      }
      range(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rr;
        if (rr >= Lr) throw new RangeError("Mark decorations may not be empty");
        return super.range(rr, Lr)
      }
    }
    nr.prototype.point = !1;
    class Dr extends ir {
      constructor(rr) {
        super(-2e8, -2e8, null, rr)
      }
      eq(rr) {
        return rr instanceof Dr && this.spec.class == rr.spec.class && ur(this.spec.attributes, rr.spec.attributes)
      }
      range(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rr;
        if (Lr != rr) throw new RangeError("Line decoration ranges must be zero-length");
        return super.range(rr, Lr)
      }
    }
    Dr.prototype.mapMode = pr.s.TrackBefore, Dr.prototype.point = !0;
    class Tr extends ir {
      constructor(rr, Lr, tr, sr, Kr, Cr) {
        super(Lr, tr, Kr, rr), this.block = sr, this.isReplace = Cr, this.mapMode = sr ? Lr <= 0 ? pr.s.TrackBefore : pr.s.TrackAfter : pr.s.TrackDel
      }
      get type() {
        return this.startSide != this.endSide ? Fr.WidgetRange : this.startSide <= 0 ? Fr.WidgetBefore : Fr.WidgetAfter
      }
      get heightRelevant() {
        return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0)
      }
      eq(rr) {
        return rr instanceof Tr && (Lr = this.widget, tr = rr.widget, Lr == tr || !!(Lr && tr && Lr.compare(tr))) && this.block == rr.block && this.startSide == rr.startSide && this.endSide == rr.endSide;
        var Lr, tr
      }
      range(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rr;
        if (this.isReplace && (rr > Lr || rr == Lr && this.startSide > 0 && this.endSide <= 0)) throw new RangeError("Invalid range for replacement decoration");
        if (!this.isReplace && Lr != rr) throw new RangeError("Widget decorations can only have zero-length ranges");
        return super.range(rr, Lr)
      }
    }

    function Jr(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        {
          inclusiveStart: tr,
          inclusiveEnd: pr
        } = rr;
      return null == tr && (tr = rr.inclusive), null == pr && (pr = rr.inclusive), {
        start: null !== tr && void 0 !== tr ? tr : Lr,
        end: null !== pr && void 0 !== pr ? pr : Lr
      }
    }

    function Wr(rr, Lr, tr) {
      let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        sr = tr.length - 1;
      sr >= 0 && tr[sr] + pr >= rr ? tr[sr] = Math.max(tr[sr], Lr) : tr.push(rr, Lr)
    }
    Tr.prototype.point = !0;
    class Pr extends pr.B {
      constructor(rr, Lr) {
        super(), this.tagName = rr, this.attributes = Lr
      }
      eq(rr) {
        return rr == this || rr instanceof Pr && this.tagName == rr.tagName && ur(this.attributes, rr.attributes)
      }
      static create(rr) {
        return new Pr(rr.tagName, rr.attributes || fr)
      }
      static set(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return pr.x.of(rr, Lr)
      }
    }

    function or(rr) {
      let Lr;
      return Lr = 11 == rr.nodeType ? rr.getSelection ? rr : rr.ownerDocument : rr, Lr.getSelection()
    }

    function Or(rr, Lr) {
      return !!Lr && (rr == Lr || rr.contains(1 != Lr.nodeType ? Lr.parentNode : Lr))
    }

    function Ar(rr, Lr) {
      if (!Lr.anchorNode) return !1;
      try {
        return Or(rr, Lr.anchorNode)
      } catch (tr) {
        return !1
      }
    }

    function dr(rr) {
      return 3 == rr.nodeType ? pL(rr, 0, rr.nodeValue.length).getClientRects() : 1 == rr.nodeType ? rr.getClientRects() : []
    }

    function Ir(rr, Lr, tr, pr) {
      return !!tr && (hr(rr, Lr, tr, pr, -1) || hr(rr, Lr, tr, pr, 1))
    }

    function Xr(rr) {
      for (var Lr = 0;; Lr++)
        if (!(rr = rr.previousSibling)) return Lr
    }

    function Mr(rr) {
      return 1 == rr.nodeType && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(rr.nodeName)
    }

    function hr(rr, Lr, tr, pr, sr) {
      for (;;) {
        if (rr == tr && Lr == pr) return !0;
        if (Lr == (sr < 0 ? 0 : mr(rr))) {
          if ("DIV" == rr.nodeName) return !1;
          let tr = rr.parentNode;
          if (!tr || 1 != tr.nodeType) return !1;
          Lr = Xr(rr) + (sr < 0 ? 0 : 1), rr = tr
        } else {
          if (1 != rr.nodeType) return !1;
          if (1 == (rr = rr.childNodes[Lr + (sr < 0 ? -1 : 0)]).nodeType && "false" == rr.contentEditable) return !1;
          Lr = sr < 0 ? mr(rr) : 0
        }
      }
    }

    function mr(rr) {
      return 3 == rr.nodeType ? rr.nodeValue.length : rr.childNodes.length
    }

    function Gr(rr, Lr) {
      let tr = Lr ? rr.left : rr.right;
      return {
        left: tr,
        right: tr,
        top: rr.top,
        bottom: rr.bottom
      }
    }

    function Qr(rr) {
      let Lr = rr.visualViewport;
      return Lr ? {
        left: 0,
        right: Lr.width,
        top: 0,
        bottom: Lr.height
      } : {
        left: 0,
        right: rr.innerWidth,
        top: 0,
        bottom: rr.innerHeight
      }
    }

    function Vr(rr, Lr) {
      let tr = Lr.width / rr.offsetWidth,
        pr = Lr.height / rr.offsetHeight;
      return (tr > .995 && tr < 1.005 || !isFinite(tr) || Math.abs(Lr.width - rr.offsetWidth) < 1) && (tr = 1), (pr > .995 && pr < 1.005 || !isFinite(pr) || Math.abs(Lr.height - rr.offsetHeight) < 1) && (pr = 1), {
        scaleX: tr,
        scaleY: pr
      }
    }

    function zr(rr) {
      let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
        tr = rr.ownerDocument,
        pr = null,
        sr = null;
      for (let Kr = rr.parentNode; Kr && (Kr != tr.body && (Lr && !pr || !sr));)
        if (1 == Kr.nodeType) !sr && Kr.scrollHeight > Kr.clientHeight && (sr = Kr), Lr && !pr && Kr.scrollWidth > Kr.clientWidth && (pr = Kr), Kr = Kr.assignedSlot || Kr.parentNode;
        else {
          if (11 != Kr.nodeType) break;
          Kr = Kr.host
        } return {
        x: pr,
        y: sr
      }
    }
    Pr.prototype.startSide = Pr.prototype.endSide = -1;
    class Ur {
      constructor() {
        this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0
      }
      eq(rr) {
        return this.anchorNode == rr.anchorNode && this.anchorOffset == rr.anchorOffset && this.focusNode == rr.focusNode && this.focusOffset == rr.focusOffset
      }
      setRange(rr) {
        let {
          anchorNode: Lr,
          focusNode: tr
        } = rr;
        this.set(Lr, Math.min(rr.anchorOffset, Lr ? mr(Lr) : 0), tr, Math.min(rr.focusOffset, tr ? mr(tr) : 0))
      }
      set(rr, Lr, tr, pr) {
        this.anchorNode = rr, this.anchorOffset = Lr, this.focusNode = tr, this.focusOffset = pr
      }
    }
    let rL, LL = null;

    function tL(rr) {
      if (rr.setActive) return rr.setActive();
      if (LL) return rr.focus(LL);
      let Lr = [];
      for (let tr = rr; tr && (Lr.push(tr, tr.scrollTop, tr.scrollLeft), tr != tr.ownerDocument); tr = tr.parentNode);
      if (rr.focus(null == LL ? {
          get preventScroll() {
            return LL = {
              preventScroll: !0
            }, !0
          }
        } : void 0), !LL) {
        LL = !1;
        for (let rr = 0; rr < Lr.length;) {
          let tr = Lr[rr++],
            pr = Lr[rr++],
            sr = Lr[rr++];
          tr.scrollTop != pr && (tr.scrollTop = pr), tr.scrollLeft != sr && (tr.scrollLeft = sr)
        }
      }
    }

    function pL(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Lr,
        pr = rL || (rL = document.createRange());
      return pr.setEnd(rr, tr), pr.setStart(rr, Lr), pr
    }

    function sL(rr, Lr, tr, pr) {
      let sr = {
        key: Lr,
        code: Lr,
        keyCode: tr,
        which: tr,
        cancelable: !0
      };
      pr && ({
        altKey: sr.altKey,
        ctrlKey: sr.ctrlKey,
        shiftKey: sr.shiftKey,
        metaKey: sr.metaKey
      } = pr);
      let Kr = new KeyboardEvent("keydown", sr);
      Kr.synthetic = !0, rr.dispatchEvent(Kr);
      let Cr = new KeyboardEvent("keyup", sr);
      return Cr.synthetic = !0, rr.dispatchEvent(Cr), Kr.defaultPrevented || Cr.defaultPrevented
    }

    function KL(rr) {
      return rr instanceof Window ? rr.pageYOffset > Math.max(0, rr.document.documentElement.scrollHeight - rr.innerHeight - 4) : rr.scrollTop > Math.max(1, rr.scrollHeight - rr.clientHeight - 4)
    }

    function CL(rr, Lr) {
      for (let tr = rr, pr = Lr;;) {
        if (3 == tr.nodeType && pr > 0) return {
          node: tr,
          offset: pr
        };
        if (1 == tr.nodeType && pr > 0) {
          if ("false" == tr.contentEditable) return null;
          tr = tr.childNodes[pr - 1], pr = mr(tr)
        } else {
          if (!tr.parentNode || Mr(tr)) return null;
          pr = Xr(tr), tr = tr.parentNode
        }
      }
    }

    function bL(rr, Lr) {
      for (let tr = rr, pr = Lr;;) {
        if (3 == tr.nodeType && pr < tr.nodeValue.length) return {
          node: tr,
          offset: pr
        };
        if (1 == tr.nodeType && pr < tr.childNodes.length) {
          if ("false" == tr.contentEditable) return null;
          tr = tr.childNodes[pr], pr = 0
        } else {
          if (!tr.parentNode || Mr(tr)) return null;
          pr = Xr(tr) + 1, tr = tr.parentNode
        }
      }
    }
    cr.safari && cr.safari_version >= 26 && (LL = !1);
    class kL {
      constructor(rr, Lr) {
        let tr = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.node = rr, this.offset = Lr, this.precise = tr
      }
      static before(rr, Lr) {
        return new kL(rr.parentNode, Xr(rr), Lr)
      }
      static after(rr, Lr) {
        return new kL(rr.parentNode, Xr(rr) + 1, Lr)
      }
    }
    var SL = function(rr) {
      return rr[rr.LTR = 0] = "LTR", rr[rr.RTL = 1] = "RTL", rr
    }(SL || (SL = {}));
    const RL = SL.LTR,
      NL = SL.RTL;

    function yL(rr) {
      let Lr = [];
      for (let tr = 0; tr < rr.length; tr++) Lr.push(1 << +rr[tr]);
      return Lr
    }
    const qL = yL("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"),
      BL = yL("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"),
      aL = Object.create(null),
      eL = [];
    for (let TC of ["()", "[]", "{}"]) {
      let rr = TC.charCodeAt(0),
        Lr = TC.charCodeAt(1);
      aL[rr] = Lr, aL[Lr] = -rr
    }

    function ZL(rr) {
      return rr <= 247 ? qL[rr] : 1424 <= rr && rr <= 1524 ? 2 : 1536 <= rr && rr <= 1785 ? BL[rr - 1536] : 1774 <= rr && rr <= 2220 ? 4 : 8192 <= rr && rr <= 8204 ? 256 : 64336 <= rr && rr <= 65023 ? 4 : 1
    }
    const vL = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;
    class wL {
      get dir() {
        return this.level % 2 ? NL : RL
      }
      constructor(rr, Lr, tr) {
        this.from = rr, this.to = Lr, this.level = tr
      }
      side(rr, Lr) {
        return this.dir == Lr == rr ? this.to : this.from
      }
      forward(rr, Lr) {
        return rr == (this.dir == Lr)
      }
      static find(rr, Lr, tr, pr) {
        let sr = -1;
        for (let Kr = 0; Kr < rr.length; Kr++) {
          let Cr = rr[Kr];
          if (Cr.from <= Lr && Cr.to >= Lr) {
            if (Cr.level == tr) return Kr;
            (sr < 0 || (0 != pr ? pr < 0 ? Cr.from < Lr : Cr.to > Lr : rr[sr].level > Cr.level)) && (sr = Kr)
          }
        }
        if (sr < 0) throw new RangeError("Index out of range");
        return sr
      }
    }

    function xL(rr, Lr) {
      if (rr.length != Lr.length) return !1;
      for (let tr = 0; tr < rr.length; tr++) {
        let pr = rr[tr],
          sr = Lr[tr];
        if (pr.from != sr.from || pr.to != sr.to || pr.direction != sr.direction || !xL(pr.inner, sr.inner)) return !1
      }
      return !0
    }
    const jL = [];

    function gL(rr, Lr, tr, pr, sr, Kr, Cr) {
      let br = pr % 2 ? 2 : 1;
      if (pr % 2 == sr % 2)
        for (let kr = Lr, Sr = 0; kr < tr;) {
          let Lr = !0,
            Rr = !1;
          if (Sr == Kr.length || kr < Kr[Sr].from) {
            let rr = jL[kr];
            rr != br && (Lr = !1, Rr = 16 == rr)
          }
          let Nr = Lr || 1 != br ? null : [],
            yr = Lr ? pr : pr + 1,
            qr = kr;
          rr: for (;;)
            if (Sr < Kr.length && qr == Kr[Sr].from) {
              if (Rr) break rr;
              let Br = Kr[Sr];
              if (!Lr)
                for (let rr = Br.to, Lr = Sr + 1;;) {
                  if (rr == tr) break rr;
                  if (!(Lr < Kr.length && Kr[Lr].from == rr)) {
                    if (jL[rr] == br) break rr;
                    break
                  }
                  rr = Kr[Lr++].to
                }
              if (Sr++, Nr) Nr.push(Br);
              else {
                Br.from > kr && Cr.push(new wL(kr, Br.from, yr)), cL(rr, Br.direction == RL != !(yr % 2) ? pr + 1 : pr, sr, Br.inner, Br.from, Br.to, Cr), kr = Br.to
              }
              qr = Br.to
            } else {
              if (qr == tr || (Lr ? jL[qr] != br : jL[qr] == br)) break;
              qr++
            } Nr ? gL(rr, kr, qr, pr + 1, sr, Nr, Cr) : kr < qr && Cr.push(new wL(kr, qr, yr)), kr = qr
        } else
          for (let kr = tr, Sr = Kr.length; kr > Lr;) {
            let tr = !0,
              Rr = !1;
            if (!Sr || kr > Kr[Sr - 1].to) {
              let rr = jL[kr - 1];
              rr != br && (tr = !1, Rr = 16 == rr)
            }
            let Nr = tr || 1 != br ? null : [],
              yr = tr ? pr : pr + 1,
              qr = kr;
            rr: for (;;)
              if (Sr && qr == Kr[Sr - 1].to) {
                if (Rr) break rr;
                let Br = Kr[--Sr];
                if (!tr)
                  for (let rr = Br.from, tr = Sr;;) {
                    if (rr == Lr) break rr;
                    if (!tr || Kr[tr - 1].to != rr) {
                      if (jL[rr - 1] == br) break rr;
                      break
                    }
                    rr = Kr[--tr].from
                  }
                if (Nr) Nr.push(Br);
                else {
                  Br.to < kr && Cr.push(new wL(Br.to, kr, yr)), cL(rr, Br.direction == RL != !(yr % 2) ? pr + 1 : pr, sr, Br.inner, Br.from, Br.to, Cr), kr = Br.from
                }
                qr = Br.from
              } else {
                if (qr == Lr || (tr ? jL[qr - 1] != br : jL[qr - 1] == br)) break;
                qr--
              } Nr ? gL(rr, qr, kr, pr + 1, sr, Nr, Cr) : qr < kr && Cr.push(new wL(qr, kr, yr)), kr = qr
          }
    }

    function cL(rr, Lr, tr, pr, sr, Kr, Cr) {
      let br = Lr % 2 ? 2 : 1;
      ! function(rr, Lr, tr, pr, sr) {
        for (let Kr = 0; Kr <= pr.length; Kr++) {
          let Cr = Kr ? pr[Kr - 1].to : Lr,
            br = Kr < pr.length ? pr[Kr].from : tr,
            kr = Kr ? 256 : sr;
          for (let Lr = Cr, tr = kr, pr = kr; Lr < br; Lr++) {
            let sr = ZL(rr.charCodeAt(Lr));
            512 == sr ? sr = tr : 8 == sr && 4 == pr && (sr = 16), jL[Lr] = 4 == sr ? 2 : sr, 7 & sr && (pr = sr), tr = sr
          }
          for (let rr = Cr, Lr = kr, pr = kr; rr < br; rr++) {
            let sr = jL[rr];
            if (128 == sr) rr < br - 1 && Lr == jL[rr + 1] && 24 & Lr ? sr = jL[rr] = Lr : jL[rr] = 256;
            else if (64 == sr) {
              let sr = rr + 1;
              for (; sr < br && 64 == jL[sr];) sr++;
              let Kr = rr && 8 == Lr || sr < tr && 8 == jL[sr] ? 1 == pr ? 1 : 8 : 256;
              for (let Lr = rr; Lr < sr; Lr++) jL[Lr] = Kr;
              rr = sr - 1
            } else 8 == sr && 1 == pr && (jL[rr] = 1);
            Lr = sr, 7 & sr && (pr = sr)
          }
        }
      }(rr, sr, Kr, pr, br),
      function(rr, Lr, tr, pr, sr) {
        let Kr = 1 == sr ? 2 : 1;
        for (let Cr = 0, br = 0, kr = 0; Cr <= pr.length; Cr++) {
          let Sr = Cr ? pr[Cr - 1].to : Lr,
            Rr = Cr < pr.length ? pr[Cr].from : tr;
          for (let Lr, tr, pr, Cr = Sr; Cr < Rr; Cr++)
            if (tr = aL[Lr = rr.charCodeAt(Cr)])
              if (tr < 0) {
                for (let rr = br - 3; rr >= 0; rr -= 3)
                  if (eL[rr + 1] == -tr) {
                    let Lr = eL[rr + 2],
                      tr = 2 & Lr ? sr : 4 & Lr ? 1 & Lr ? Kr : sr : 0;
                    tr && (jL[Cr] = jL[eL[rr]] = tr), br = rr;
                    break
                  }
              } else {
                if (189 == eL.length) break;
                eL[br++] = Cr, eL[br++] = Lr, eL[br++] = kr
              }
          else if (2 == (pr = jL[Cr]) || 1 == pr) {
            let rr = pr == sr;
            kr = rr ? 0 : 1;
            for (let Lr = br - 3; Lr >= 0; Lr -= 3) {
              let tr = eL[Lr + 2];
              if (2 & tr) break;
              if (rr) eL[Lr + 2] |= 2;
              else {
                if (4 & tr) break;
                eL[Lr + 2] |= 4
              }
            }
          }
        }
      }(rr, sr, Kr, pr, br),
      function(rr, Lr, tr, pr) {
        for (let sr = 0, Kr = pr; sr <= tr.length; sr++) {
          let Cr = sr ? tr[sr - 1].to : rr,
            br = sr < tr.length ? tr[sr].from : Lr;
          for (let kr = Cr; kr < br;) {
            let Cr = jL[kr];
            if (256 == Cr) {
              let Cr = kr + 1;
              for (;;)
                if (Cr == br) {
                  if (sr == tr.length) break;
                  Cr = tr[sr++].to, br = sr < tr.length ? tr[sr].from : Lr
                } else {
                  if (256 != jL[Cr]) break;
                  Cr++
                } let Sr = 1 == Kr,
                Rr = Sr == (1 == (Cr < Lr ? jL[Cr] : pr)) ? Sr ? 1 : 2 : pr;
              for (let Lr = Cr, pr = sr, Kr = pr ? tr[pr - 1].to : rr; Lr > kr;) Lr == Kr && (Lr = tr[--pr].from, Kr = pr ? tr[pr - 1].to : rr), jL[--Lr] = Rr;
              kr = Cr
            } else Kr = Cr, kr++
          }
        }
      }(sr, Kr, pr, br), gL(rr, sr, Kr, Lr, tr, pr, Cr)
    }

    function lL(rr, Lr, tr) {
      if (!rr) return [new wL(0, 0, Lr == NL ? 1 : 0)];
      if (Lr == RL && !tr.length && !vL.test(rr)) return fL(rr.length);
      if (tr.length)
        for (; rr.length > jL.length;) jL[jL.length] = 256;
      let pr = [],
        sr = Lr == RL ? 0 : 1;
      return cL(rr, sr, sr, tr, 0, rr.length, pr), pr
    }

    function fL(rr) {
      return [new wL(0, rr, 0)]
    }
    let uL = "";

    function HL(rr, Lr, tr, sr, Kr) {
      var Cr;
      let br = sr.head - rr.from,
        kr = wL.find(Lr, br, null !== (Cr = sr.bidiLevel) && void 0 !== Cr ? Cr : -1, sr.assoc),
        Sr = Lr[kr],
        Rr = Sr.side(Kr, tr);
      if (br == Rr) {
        let rr = kr += Kr ? 1 : -1;
        if (rr < 0 || rr >= Lr.length) return null;
        Sr = Lr[kr = rr], br = Sr.side(!Kr, tr), Rr = Sr.side(Kr, tr)
      }
      let Nr = (0, pr.Z)(rr.text, br, Sr.forward(Kr, tr));
      (Nr < Sr.from || Nr > Sr.to) && (Nr = Rr), uL = rr.text.slice(Math.min(br, Nr), Math.max(br, Nr));
      let yr = kr == (Kr ? Lr.length - 1 : 0) ? null : Lr[kr + (Kr ? 1 : -1)];
      return yr && Nr == Rr && yr.level + (Kr ? 0 : 1) < Sr.level ? pr.m.cursor(yr.side(!Kr, tr) + rr.from, yr.forward(Kr, tr) ? 1 : -1, yr.level) : pr.m.cursor(Nr + rr.from, Sr.forward(Kr, tr) ? -1 : 1, Sr.level)
    }

    function EL(rr, Lr, tr) {
      for (let pr = Lr; pr < tr; pr++) {
        let Lr = ZL(rr.charCodeAt(pr));
        if (1 == Lr) return RL;
        if (2 == Lr || 4 == Lr) return NL
      }
      return RL
    }
    const YL = pr.r.define(),
      FL = pr.r.define(),
      iL = pr.r.define(),
      nL = pr.r.define(),
      DL = pr.r.define(),
      TL = pr.r.define(),
      JL = pr.r.define(),
      WL = pr.r.define(),
      PL = pr.r.define(),
      oL = pr.r.define({
        combine: rr => rr.some((rr => rr))
      }),
      OL = pr.r.define({
        combine: rr => rr.some((rr => rr))
      }),
      AL = pr.r.define();
    class dL {
      constructor(rr, Lr, tr, pr, sr) {
        let Kr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.range = rr, this.y = Lr, this.x = tr, this.yMargin = pr, this.xMargin = sr, this.isSnapshot = Kr
      }
      map(rr) {
        return rr.empty ? this : new dL(this.range.map(rr), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
      clip(rr) {
        return this.range.to <= rr.doc.length ? this : new dL(pr.m.cursor(rr.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
    }
    const IL = pr.F.define({
        map: (rr, Lr) => rr.map(Lr)
      }),
      XL = pr.F.define();

    function ML(rr, Lr, tr) {
      let pr = rr.facet(nL);
      pr.length ? pr[0](Lr) : window.onerror && window.onerror(String(Lr), tr, void 0, void 0, Lr) || (tr ? console.error(tr + ":", Lr) : console.error(Lr))
    }
    const hL = pr.r.define({
      combine: rr => !rr.length || rr[0]
    });
    let mL = 0;
    const GL = pr.r.define({
      combine: rr => rr.filter(((Lr, tr) => {
        for (let pr = 0; pr < tr; pr++)
          if (rr[pr].plugin == Lr.plugin) return !1;
        return !0
      }))
    });
    class QL {
      constructor(rr, Lr, tr, pr, sr) {
        this.id = rr, this.create = Lr, this.domEventHandlers = tr, this.domEventObservers = pr, this.baseExtensions = sr(this), this.extension = this.baseExtensions.concat(GL.of({
          plugin: this,
          arg: void 0
        }))
      }
      of(rr) {
        return this.baseExtensions.concat(GL.of({
          plugin: this,
          arg: rr
        }))
      }
      static define(rr, Lr) {
        const {
          eventHandlers: tr,
          eventObservers: pr,
          provide: sr,
          fL: Kr
        } = Lr || {};
        return new QL(mL++, rr, tr, pr, (rr => {
          let Lr = [];
          return Kr && Lr.push(rt.of((Lr => {
            let tr = Lr.plugin(rr);
            return tr ? Kr(tr) : ir.none
          }))), sr && Lr.push(sr(rr)), Lr
        }))
      }
      static fromClass(rr, Lr) {
        return QL.define(((Lr, tr) => new rr(Lr, tr)), Lr)
      }
    }
    class VL {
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
            } catch (Lr) {
              if (ML(rr.state, Lr, "CodeMirror plugin crashed"), this.value.destroy) try {
                this.value.destroy()
              } catch (tr) {}
              this.deactivate()
            }
          }
        } else if (this.spec) try {
          this.value = this.spec.plugin.create(rr, this.spec.arg)
        } catch (Lr) {
          ML(rr.state, Lr, "CodeMirror plugin crashed"), this.deactivate()
        }
        return this
      }
      destroy(rr) {
        var Lr;
        if (null === (Lr = this.value) || void 0 === Lr ? void 0 : Lr.destroy) try {
          this.value.destroy()
        } catch (tr) {
          ML(rr.state, tr, "CodeMirror plugin crashed")
        }
      }
      deactivate() {
        this.spec = this.value = null
      }
    }
    const zL = pr.r.define(),
      UL = pr.r.define(),
      rt = pr.r.define(),
      Lt = pr.r.define(),
      tt = pr.r.define(),
      pt = pr.r.define(),
      st = pr.r.define();

    function Kt(rr, Lr) {
      let tr = rr.state.facet(st);
      if (!tr.length) return tr;
      let sr = tr.map((Lr => Lr instanceof Function ? Lr(rr) : Lr)),
        Kr = [];
      return pr.x.spans(sr, Lr.from, Lr.to, {
        point() {},
        span(rr, tr, pr, sr) {
          let Cr = rr - Lr.from,
            br = tr - Lr.from,
            kr = Kr;
          for (let Kr = pr.length - 1; Kr >= 0; Kr--, sr--) {
            let rr, tr = pr[Kr].spec.bidiIsolate;
            if (null == tr && (tr = EL(Lr.text, Cr, br)), sr > 0 && kr.length && (rr = kr[kr.length - 1]).to == Cr && rr.direction == tr) rr.to = br, kr = rr.inner;
            else {
              let rr = {
                from: Cr,
                to: br,
                direction: tr,
                inner: []
              };
              kr.push(rr), kr = rr.inner
            }
          }
        }
      }), Kr
    }
    const Ct = pr.r.define();

    function bt(rr) {
      let Lr = 0,
        tr = 0,
        pr = 0,
        sr = 0;
      for (let Kr of rr.state.facet(Ct)) {
        let Cr = Kr(rr);
        Cr && (null != Cr.left && (Lr = Math.max(Lr, Cr.left)), null != Cr.right && (tr = Math.max(tr, Cr.right)), null != Cr.top && (pr = Math.max(pr, Cr.top)), null != Cr.bottom && (sr = Math.max(sr, Cr.bottom)))
      }
      return {
        left: Lr,
        right: tr,
        top: pr,
        bottom: sr
      }
    }
    const kt = pr.r.define();
    class St {
      constructor(rr, Lr, tr, pr) {
        this.fromA = rr, this.toA = Lr, this.fromB = tr, this.toB = pr
      }
      join(rr) {
        return new St(Math.min(this.fromA, rr.fromA), Math.max(this.toA, rr.toA), Math.min(this.fromB, rr.fromB), Math.max(this.toB, rr.toB))
      }
      addToSet(rr) {
        let Lr = rr.length,
          tr = this;
        for (; Lr > 0; Lr--) {
          let pr = rr[Lr - 1];
          if (!(pr.fromA > tr.toA)) {
            if (pr.toA < tr.fromA) break;
            tr = tr.join(pr), rr.splice(Lr - 1, 1)
          }
        }
        return rr.splice(Lr, 0, tr), rr
      }
      static extendWithRanges(rr, Lr) {
        if (0 == Lr.length) return rr;
        let tr = [];
        for (let pr = 0, sr = 0, Kr = 0;;) {
          let Cr = pr < rr.length ? rr[pr].fromB : 1e9,
            br = sr < Lr.length ? Lr[sr] : 1e9,
            kr = Math.min(Cr, br);
          if (1e9 == kr) break;
          let Sr = kr + Kr,
            Rr = kr,
            Nr = Sr;
          for (;;)
            if (sr < Lr.length && Lr[sr] <= Rr) {
              let tr = Lr[sr + 1];
              sr += 2, Rr = Math.max(Rr, tr);
              for (let Lr = pr; Lr < rr.length && rr[Lr].fromB <= Rr; Lr++) Kr = rr[Lr].toA - rr[Lr].toB;
              Nr = Math.max(Nr, tr + Kr)
            } else {
              if (!(pr < rr.length && rr[pr].fromB <= Rr)) break;
              {
                let Lr = rr[pr++];
                Rr = Math.max(Rr, Lr.toB), Nr = Math.max(Nr, Lr.toA), Kr = Lr.toA - Lr.toB
              }
            } tr.push(new St(Sr, Nr, kr, Rr))
        }
        return tr
      }
    }
    class Rt {
      constructor(rr, Lr, tr) {
        this.view = rr, this.state = Lr, this.transactions = tr, this.flags = 0, this.startState = rr.state, this.changes = pr.ChangeSet.empty(this.startState.doc.length);
        for (let pr of tr) this.changes = this.changes.compose(pr.changes);
        let sr = [];
        this.changes.iterChangedRanges(((rr, Lr, tr, pr) => sr.push(new St(rr, Lr, tr, pr)))), this.changedRanges = sr
      }
      static create(rr, Lr, tr) {
        return new Rt(rr, Lr, tr)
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
    const Nt = [];
    class yt {
      constructor(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.dom = rr, this.length = Lr, this.flags = tr, this.parent = null, rr.cmTile = this
      }
      get breakAfter() {
        return 1 & this.flags
      }
      get children() {
        return Nt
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
          rr && function(rr, Lr) {
            for (let tr = rr.attributes.length - 1; tr >= 0; tr--) {
              let pr = rr.attributes[tr].name;
              null == Lr[pr] && rr.removeAttribute(pr)
            }
            for (let tr in Lr) {
              let pr = Lr[tr];
              "style" == tr ? rr.style.cssText = pr : rr.getAttribute(tr) != pr && rr.setAttribute(tr, pr)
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
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.posAtStart;
        for (let tr of this.children) {
          if (tr == rr) return Lr;
          Lr += tr.length + tr.breakAfter
        }
        throw new RangeError("Invalid child in posBefore")
      }
      posAfter(rr) {
        return this.posBefore(rr) + rr.length
      }
      covers(rr) {
        return !0
      }
      coordsIn(rr, Lr) {
        return null
      }
      domPosFor(rr, Lr) {
        let tr = Xr(this.dom),
          pr = this.length ? rr > 0 : Lr > 0;
        return new kL(this.parent.dom, tr + (pr ? 1 : 0), 0 == rr || rr == this.length)
      }
      markDirty(rr) {
        this.flags &= -3, rr && (this.flags |= 4), this.parent && 2 & this.parent.flags && this.parent.markDirty(!1)
      }
      get overrideDOMText() {
        return null
      }
      get root() {
        for (let rr = this; rr; rr = rr.parent)
          if (rr instanceof et) return rr;
        return null
      }
      static get(rr) {
        return rr.cmTile
      }
    }
    class qt extends yt {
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
        let Lr, tr = this.dom,
          pr = null,
          sr = (null === rr || void 0 === rr ? void 0 : rr.node) == tr ? rr : null,
          Kr = 0;
        for (let Cr of this.children) {
          if (Cr.sync(rr), Kr += Cr.length + Cr.breakAfter, Lr = pr ? pr.nextSibling : tr.firstChild, sr && Lr != Cr.dom && (sr.written = !0), Cr.dom.parentNode == tr)
            for (; Lr && Lr != Cr.dom;) Lr = Bt(Lr);
          else tr.insertBefore(Cr.dom, Lr);
          pr = Cr.dom
        }
        for (Lr = pr ? pr.nextSibling : tr.firstChild, sr && Lr && (sr.written = !0); Lr;) Lr = Bt(Lr);
        this.length = Kr
      }
    }

    function Bt(rr) {
      let Lr = rr.nextSibling;
      return rr.parentNode.removeChild(rr), Lr
    }
    class et extends qt {
      constructor(rr, Lr) {
        super(Lr), this.view = rr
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
          let Lr = yt.get(rr);
          if (Lr && this.owns(Lr)) return Lr;
          rr = rr.parentNode
        }
      }
      blockTiles(rr) {
        for (let Lr = [], tr = this, pr = 0, sr = 0;;)
          if (pr == tr.children.length) {
            if (!Lr.length) return;
            tr = tr.parent, tr.breakAfter && sr++, pr = Lr.pop()
          } else {
            let Kr = tr.children[pr++];
            if (Kr instanceof Zt) Lr.push(pr), tr = Kr, pr = 0;
            else {
              let Lr = sr + Kr.length,
                tr = rr(Kr, sr);
              if (void 0 !== tr) return tr;
              sr = Lr + Kr.breakAfter
            }
          }
      }
      resolveBlock(rr, Lr) {
        let tr, pr, sr = -1,
          Kr = -1;
        if (this.blockTiles(((Cr, br) => {
            let kr = br + Cr.length;
            if (rr >= br && rr <= kr) {
              if (Cr.isWidget() && Lr >= -1 && Lr <= 1) {
                if (32 & Cr.flags) return !0;
                16 & Cr.flags && (tr = void 0)
              }(br < rr || rr == kr && (Lr < -1 ? Cr.length : Cr.covers(1))) && (!tr || !Cr.isWidget() && tr.isWidget()) && (tr = Cr, sr = rr - br), (kr > rr || rr == br && (Lr > 1 ? Cr.length : Cr.covers(-1))) && (!pr || !Cr.isWidget() && pr.isWidget()) && (pr = Cr, Kr = rr - br)
            }
          })), !tr && !pr) throw new Error("No tile at position " + rr);
        return tr && Lr < 0 || !pr ? {
          tile: tr,
          offset: sr
        } : {
          tile: pr,
          offset: Kr
        }
      }
    }
    class Zt extends qt {
      constructor(rr, Lr) {
        super(rr), this.wrapper = Lr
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
      static of (rr, Lr) {
        let tr = new Zt(Lr || document.createElement(rr.tagName), rr);
        return Lr || (tr.flags |= 4), tr
      }
    }
    class vt extends qt {
      constructor(rr, Lr) {
        super(rr), this.attrs = Lr
      }
      isLine() {
        return !0
      }
      static start(rr, Lr, tr) {
        let pr = new vt(Lr || document.createElement("div"), rr);
        return Lr && tr || (pr.flags |= 4), pr
      }
      get domAttrs() {
        return this.attrs
      }
      resolveInline(rr, Lr, tr) {
        let pr = null,
          sr = -1,
          Kr = null,
          Cr = -1;
        ! function rr(br, kr) {
          for (let Sr = 0, Rr = 0; Sr < br.children.length && Rr <= kr; Sr++) {
            let Nr = br.children[Sr],
              yr = Rr + Nr.length;
            yr >= kr && (Nr.isComposite() ? rr(Nr, kr - Rr) : (!Kr || Kr.isHidden && (Lr > 0 || tr && wt(Kr, Nr))) && (yr > kr || 32 & Nr.flags) ? (Kr = Nr, Cr = kr - Rr) : (Rr < kr || 16 & Nr.flags && !Nr.isHidden) && (pr = Nr, sr = kr - Rr)), Rr = yr
          }
        }(this, rr);
        let br = (Lr < 0 ? pr : Kr) || pr || Kr;
        return br ? {
          tile: br,
          offset: br == pr ? sr : Cr
        } : null
      }
      coordsIn(rr, Lr) {
        let tr = this.resolveInline(rr, Lr, !0);
        return tr ? tr.tile.coordsIn(Math.max(0, tr.offset), Lr) : function(rr) {
          let Lr = rr.dom.lastChild;
          if (!Lr) return rr.dom.getBoundingClientRect();
          let tr = dr(Lr);
          return tr[tr.length - 1] || null
        }(this)
      }
      domIn(rr, Lr) {
        let tr = this.resolveInline(rr, Lr);
        if (tr) {
          let {
            tile: rr,
            offset: pr
          } = tr;
          if (this.dom.contains(rr.dom)) return rr.isText() ? new kL(rr.dom, Math.min(rr.dom.nodeValue.length, pr)) : rr.domPosFor(pr, 16 & rr.flags ? 1 : 32 & rr.flags ? -1 : Lr);
          let sr = tr.tile.parent,
            Kr = !1;
          for (let Lr of sr.children) {
            if (Kr) return new kL(Lr.dom, 0);
            Lr == tr.tile && (Kr = !0)
          }
        }
        return new kL(this.dom, 0)
      }
    }

    function wt(rr, Lr) {
      let tr = rr.coordsIn(0, 1),
        pr = Lr.coordsIn(0, 1);
      return tr && pr && pr.top < tr.bottom
    }
    class xt extends qt {
      constructor(rr, Lr) {
        super(rr), this.mark = Lr
      }
      get domAttrs() {
        return this.mark.attrs
      }
      static of (rr, Lr) {
        let tr = new xt(Lr || document.createElement(rr.tagName), rr);
        return Lr || (tr.flags |= 4), tr
      }
    }
    class jt extends yt {
      constructor(rr, Lr) {
        super(rr, Lr.length), this.text = Lr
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
      coordsIn(rr, Lr) {
        let tr = this.dom.nodeValue.length;
        rr > tr && (rr = tr);
        let pr = rr,
          sr = rr,
          Kr = 0;
        0 == rr && Lr < 0 || rr == tr && Lr >= 0 ? cr.chrome || cr.gecko || (rr ? (pr--, Kr = 1) : sr < tr && (sr++, Kr = -1)) : Lr < 0 ? pr-- : sr < tr && sr++;
        let Cr = pL(this.dom, pr, sr).getClientRects();
        if (!Cr.length) return null;
        let br = Cr[(Kr ? Kr < 0 : Lr >= 0) ? 0 : Cr.length - 1];
        return cr.safari && !Kr && 0 == br.width && (br = Array.prototype.find.call(Cr, (rr => rr.width)) || br), Kr ? Gr(br, Kr < 0) : br || null
      }
      static of (rr, Lr) {
        let tr = new jt(Lr || document.createTextNode(rr), rr);
        return Lr || (tr.flags |= 2), tr
      }
    }
    class gt extends yt {
      constructor(rr, Lr, tr, pr) {
        super(rr, Lr, pr), this.widget = tr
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
      coordsIn(rr, Lr) {
        return this.coordsInWidget(rr, Lr, !1)
      }
      coordsInWidget(rr, Lr, tr) {
        let pr = this.widget.coordsAt(this.dom, rr, Lr);
        if (pr) return pr;
        if (tr) return Gr(this.dom.getBoundingClientRect(), this.length ? 0 == rr : Lr <= 0);
        {
          let Lr = this.dom.getClientRects(),
            tr = null;
          if (!Lr.length) return null;
          let pr = !!(16 & this.flags) || !(32 & this.flags) && rr > 0;
          for (let sr = pr ? Lr.length - 1 : 0; tr = Lr[sr], !(rr > 0 ? 0 == sr : sr == Lr.length - 1 || tr.top < tr.bottom); sr += pr ? -1 : 1);
          return Gr(tr, !pr)
        }
      }
      get overrideDOMText() {
        if (!this.length) return pr.K.empty;
        let {
          root: rr
        } = this;
        if (!rr) return pr.K.empty;
        let Lr = this.posAtStart;
        return rr.view.state.doc.slice(Lr, Lr + this.length)
      }
      destroy() {
        super.destroy(), this.widget.destroy(this.dom)
      }
      static of (rr, Lr, tr, pr, sr) {
        return sr || (sr = rr.toDOM(Lr), rr.editable || (sr.contentEditable = "false")), new gt(sr, tr, rr, pr)
      }
    }
    class ct extends yt {
      constructor(rr) {
        let Lr = document.createElement("img");
        Lr.className = "cm-widgetBuffer", Lr.setAttribute("aria-hidden", "true"), super(Lr, 0, rr)
      }
      get isHidden() {
        return !0
      }
      get overrideDOMText() {
        return pr.K.empty
      }
      coordsIn(rr) {
        return this.dom.getBoundingClientRect()
      }
    }
    class lt {
      constructor(rr) {
        this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = rr
      }
      advance(rr, Lr, tr) {
        let {
          tile: pr,
          index: sr,
          beforeBreak: Kr,
          parents: Cr
        } = this;
        for (; rr || Lr > 0;)
          if (pr.isComposite())
            if (Kr) {
              if (!rr) break;
              tr && tr.break(), rr--, Kr = !1
            } else if (sr == pr.children.length) {
          if (!rr && !Cr.length) break;
          tr && tr.leave(pr), Kr = !!pr.breakAfter, ({
            tile: pr,
            index: sr
          } = Cr.pop()), sr++
        } else {
          let br = pr.children[sr],
            kr = br.breakAfter;
          !(Lr > 0 ? br.length <= rr : br.length < rr) || tr && !1 === tr.skip(br, 0, br.length) && br.isComposite ? (Cr.push({
            tile: pr,
            index: sr
          }), pr = br, sr = 0, tr && br.isComposite() && tr.enter(br)) : (Kr = !!kr, sr++, rr -= br.length)
        } else if (sr == pr.length) Kr = !!pr.breakAfter, ({
          tile: pr,
          index: sr
        } = Cr.pop()), sr++;
        else {
          if (!rr) break;
          {
            let Lr = Math.min(rr, pr.length - sr);
            tr && tr.skip(pr, sr, sr + Lr), rr -= Lr, sr += Lr
          }
        }
        return this.tile = pr, this.index = sr, this.beforeBreak = Kr, this
      }
      get root() {
        return this.parents.length ? this.parents[0].tile : this.tile
      }
    }
    class ft {
      constructor(rr, Lr, tr, pr) {
        this.from = rr, this.to = Lr, this.wrapper = tr, this.rank = pr
      }
    }
    class ut {
      constructor(rr, Lr, tr) {
        this.cache = rr, this.root = Lr, this.blockWrappers = tr, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0
      }
      addText(rr, Lr, tr, pr) {
        var sr;
        this.flushBuffer();
        let Kr = this.ensureMarks(Lr, tr),
          Cr = Kr.lastChild;
        if (Cr && Cr.isText() && !(8 & Cr.flags) && Cr.length + rr.length < 512) {
          this.cache.reused.set(Cr, 2), (Kr.children[Kr.children.length - 1] = new jt(Cr.dom, Cr.text + rr)).parent = Kr
        } else Kr.append(pr || jt.of(rr, null === (sr = this.cache.find(jt)) || void 0 === sr ? void 0 : sr.dom));
        this.pos += rr.length, this.afterWidget = null
      }
      addComposition(rr, Lr) {
        let tr = this.curLine;
        tr.dom != Lr.line.dom && (tr.setDOM(this.cache.reused.has(Lr.line) ? Dt(Lr.line.dom) : Lr.line.dom), this.cache.reused.set(Lr.line, 2));
        let pr = tr;
        for (let Cr = Lr.marks.length - 1; Cr >= 0; Cr--) {
          let rr = Lr.marks[Cr],
            tr = pr.lastChild;
          if (tr instanceof xt && tr.mark.eq(rr.mark)) tr.dom != rr.dom && tr.setDOM(Dt(rr.dom)), pr = tr;
          else {
            if (this.cache.reused.get(rr)) {
              let Lr = yt.get(rr.dom);
              Lr && Lr.setDOM(Dt(rr.dom))
            }
            let Lr = xt.of(rr.mark, rr.dom);
            pr.append(Lr), pr = Lr
          }
          this.cache.reused.set(rr, 2)
        }
        let sr = yt.get(rr.text);
        sr && this.cache.reused.set(sr, 2);
        let Kr = new jt(rr.text, rr.text.nodeValue);
        Kr.flags |= 8, pr.append(Kr)
      }
      addInlineWidget(rr, Lr, tr) {
        let pr = this.afterWidget && 48 & rr.flags && (48 & this.afterWidget.flags) == (48 & rr.flags);
        pr || this.flushBuffer();
        let sr = this.ensureMarks(Lr, tr);
        pr || 16 & rr.flags || sr.append(this.getBuffer(1)), sr.append(rr), this.pos += rr.length, this.afterWidget = rr
      }
      addMark(rr, Lr, tr) {
        this.flushBuffer(), this.ensureMarks(Lr, tr).append(rr), this.pos += rr.length, this.afterWidget = null
      }
      addBlockWidget(rr) {
        this.getBlockPos().append(rr), this.pos += rr.length, this.lastBlock = rr, this.endLine()
      }
      continueWidget(rr) {
        (this.afterWidget || this.lastBlock).length += rr, this.pos += rr
      }
      addLineStart(rr, Lr) {
        var tr;
        rr || (rr = nt);
        let pr = vt.start(rr, Lr || (null === (tr = this.cache.find(vt)) || void 0 === tr ? void 0 : tr.dom), !!Lr);
        this.getBlockPos().append(this.lastBlock = this.curLine = pr)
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
      ensureMarks(rr, Lr) {
        var tr;
        let pr = this.curLine;
        for (let sr = rr.length - 1; sr >= 0; sr--) {
          let Kr, Cr = rr[sr];
          if (Lr > 0 && (Kr = pr.lastChild) && Kr instanceof xt && Kr.mark.eq(Cr)) pr = Kr, Lr--;
          else {
            let rr = xt.of(Cr, null === (tr = this.cache.find(xt, (rr => rr.mark.eq(Cr)))) || void 0 === tr ? void 0 : tr.dom);
            pr.append(rr), pr = rr, Lr = 0
          }
        }
        return pr
      }
      endLine() {
        if (this.curLine) {
          this.flushBuffer();
          let rr = this.curLine.lastChild;
          rr && it(this.curLine, !1) && ("BR" == rr.dom.nodeName || !rr.isWidget() || cr.ios && it(this.curLine, !0)) || this.curLine.append(this.cache.findWidget(Jt, 0, 32) || new gt(Jt.toDOM(), 0, Jt, 32)), this.curLine = this.afterWidget = null
        }
      }
      updateBlockWrappers() {
        this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0);
        for (let rr = this.wrappers.length - 1; rr >= 0; rr--) this.wrappers[rr].to < this.pos && this.wrappers.splice(rr, 1);
        for (let rr = this.blockWrappers; rr.value && rr.from <= this.pos; rr.next())
          if (rr.to >= this.pos) {
            let Lr = new ft(rr.from, rr.to, rr.value, rr.rank),
              tr = this.wrappers.length;
            for (; tr > 0 && (this.wrappers[tr - 1].rank - Lr.rank || this.wrappers[tr - 1].to - Lr.to) < 0;) tr--;
            this.wrappers.splice(tr, 0, Lr)
          } this.wrapperPos = this.pos
      }
      getBlockPos() {
        var rr;
        this.updateBlockWrappers();
        let Lr = this.root;
        for (let tr of this.wrappers) {
          let pr = Lr.lastChild;
          if (tr.from < this.pos && pr instanceof Zt && pr.wrapper.eq(tr.wrapper)) Lr = pr;
          else {
            let pr = Zt.of(tr.wrapper, null === (rr = this.cache.find(Zt, (rr => rr.wrapper.eq(tr.wrapper)))) || void 0 === rr ? void 0 : rr.dom);
            Lr.append(pr), Lr = pr
          }
        }
        return Lr
      }
      blockPosCovered() {
        let rr = this.lastBlock;
        return null != rr && !rr.breakAfter && (!rr.isWidget() || (160 & rr.flags) > 0)
      }
      getBuffer(rr) {
        let Lr = 2 | (rr < 0 ? 16 : 32),
          tr = this.cache.find(ct, void 0, 1);
        return tr && (tr.flags = Lr), tr || new ct(Lr)
      }
      flushBuffer() {
        !this.afterWidget || 32 & this.afterWidget.flags || (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null)
      }
    }
    class Ht {
      constructor(rr) {
        this.skipCount = 0, this.text = "", this.textOff = 0, this.cursor = rr.iter()
      }
      skip(rr) {
        this.textOff + rr <= this.text.length ? this.textOff += rr : (this.skipCount += rr - (this.text.length - this.textOff), this.text = "", this.textOff = 0)
      }
      next(rr) {
        if (this.textOff == this.text.length) {
          let {
            value: Lr,
            lineBreak: tr,
            done: pr
          } = this.cursor.next(this.skipCount);
          if (this.skipCount = 0, pr) throw new Error("Ran out of text content when drawing inline views");
          this.text = Lr;
          let sr = this.textOff = Math.min(rr, Lr.length);
          return tr ? null : Lr.slice(0, sr)
        }
        let Lr = Math.min(this.text.length, this.textOff + rr),
          tr = this.text.slice(this.textOff, Lr);
        return this.textOff = Lr, tr
      }
    }
    const Et = [gt, vt, jt, xt, ct, Zt, et];
    for (let TC = 0; TC < Et.length; TC++) Et[TC].bucket = TC;
    class Yt {
      constructor(rr) {
        this.view = rr, this.buckets = Et.map((() => [])), this.index = Et.map((() => 0)), this.reused = new Map
      }
      add(rr) {
        let Lr = rr.constructor.bucket,
          tr = this.buckets[Lr];
        tr.length < 6 ? tr.push(rr) : tr[this.index[Lr] = (this.index[Lr] + 1) % 6] = rr
      }
      find(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
          pr = rr.bucket,
          sr = this.buckets[pr],
          Kr = this.index[pr];
        for (let Cr = sr.length - 1; Cr >= 0; Cr--) {
          let rr = (Cr + Kr) % sr.length,
            br = sr[rr];
          if ((!Lr || Lr(br)) && !this.reused.has(br)) return sr.splice(rr, 1), rr < Kr && this.index[pr]--, this.reused.set(br, tr), br
        }
        return null
      }
      findWidget(rr, Lr, tr) {
        let pr = this.buckets[0];
        if (pr.length)
          for (let sr = 0, Kr = 0;; sr++) {
            if (sr == pr.length) {
              if (Kr) return null;
              Kr = 1, sr = 0
            }
            let Cr = pr[sr];
            if (!this.reused.has(Cr) && (0 == Kr ? Cr.widget.compare(rr) : Cr.widget.constructor == rr.constructor && rr.updateDOM(Cr.dom, this.view, Cr.widget))) return pr.splice(sr, 1), sr < this.index[0] && this.index[0]--, Cr.widget == rr && Cr.length == Lr && (497 & Cr.flags) == tr ? (this.reused.set(Cr, 1), Cr) : (this.reused.set(Cr, 2), new gt(Cr.dom, Lr, rr, -498 & Cr.flags | tr))
          }
      }
      reuse(rr) {
        return this.reused.set(rr, 1), rr
      }
      maybeReuse(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        if (!this.reused.has(rr)) return this.reused.set(rr, Lr), rr.dom
      }
      clear() {
        for (let rr = 0; rr < this.buckets.length; rr++) this.buckets[rr].length = this.index[rr] = 0
      }
    }
    class Ft {
      constructor(rr, Lr, tr, sr, Kr) {
        this.view = rr, this.fL = sr, this.disallowBlockEffectsFor = Kr, this.openWidget = !1, this.openMarks = 0, this.cache = new Yt(rr), this.text = new Ht(rr.state.doc), this.builder = new ut(this.cache, new et(rr, rr.contentDOM), pr.x.iter(tr)), this.cache.reused.set(Lr, 2), this.old = new lt(Lr), this.reuseWalker = {
          skip: (rr, Lr, tr) => {
            if (this.cache.add(rr), rr.isComposite()) return !1
          },
          enter: rr => this.cache.add(rr),
          leave: () => {},
          break: () => {}
        }
      }
      run(rr, Lr) {
        let tr = Lr && this.getCompositionContext(Lr.text);
        for (let pr = 0, sr = 0, Kr = 0;;) {
          let Cr = Kr < rr.length ? rr[Kr++] : null,
            br = Cr ? Cr.fromA : this.old.root.length;
          if (br > pr) {
            let rr = br - pr;
            this.preserve(rr, !Kr, !Cr), pr = br, sr += rr
          }
          if (!Cr) break;
          Lr && Cr.fromA <= Lr.range.fromA && Cr.toA >= Lr.range.toA ? (this.forward(Cr.fromA, Lr.range.fromA, Lr.range.fromA < Lr.range.toA ? 1 : -1), this.emit(sr, Lr.range.fromB), this.cache.clear(), this.builder.addComposition(Lr, tr), this.text.skip(Lr.range.toB - Lr.range.fromB), this.forward(Lr.range.fromA, Cr.toA), this.emit(Lr.range.toB, Cr.toB)) : (this.forward(Cr.fromA, Cr.toA), this.emit(sr, Cr.toB)), sr = Cr.toB, pr = Cr.toA
        }
        return this.builder.curLine && this.builder.endLine(), this.builder.root
      }
      preserve(rr, Lr, tr) {
        let pr = function(rr) {
            let Lr = [];
            for (let tr = rr.parents.length; tr > 1; tr--) {
              let pr = tr == rr.parents.length ? rr.tile : rr.parents[tr].tile;
              pr instanceof xt && Lr.push(pr.mark)
            }
            return Lr
          }(this.old),
          sr = this.openMarks;
        this.old.advance(rr, tr ? 1 : -1, {
          skip: (rr, Lr, tr) => {
            if (rr.isWidget())
              if (this.openWidget) this.builder.continueWidget(tr - Lr);
              else {
                let Kr = tr > 0 || Lr < rr.length ? gt.of(rr.widget, this.view, tr - Lr, 496 & rr.flags, this.cache.maybeReuse(rr)) : this.cache.reuse(rr);
                256 & Kr.flags ? (Kr.flags &= -2, this.builder.addBlockWidget(Kr)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(Kr, pr, sr), sr = pr.length)
              }
            else if (rr.isText()) this.builder.ensureLine(null), Lr || tr != rr.length || this.cache.reused.has(rr) ? (this.cache.add(rr), this.builder.addText(rr.text.slice(Lr, tr), pr, sr)) : this.builder.addText(rr.text, pr, sr, this.cache.reuse(rr)), sr = pr.length;
            else if (rr.isLine()) rr.flags &= -2, this.cache.reused.set(rr, 1), this.builder.addLine(rr);
            else if (rr instanceof ct) this.cache.add(rr);
            else {
              if (!(rr instanceof xt)) return !1;
              this.builder.ensureLine(null), this.builder.addMark(rr, pr, sr), this.cache.reused.set(rr, 1), sr = pr.length
            }
            this.openWidget = !1
          },
          enter: rr => {
            rr.isLine() ? this.builder.addLineStart(rr.attrs, this.cache.maybeReuse(rr)) : (this.cache.add(rr), rr instanceof xt && pr.unshift(rr.mark)), this.openWidget = !1
          },
          leave: rr => {
            rr.isLine() ? pr.length && (pr.length = sr = 0) : rr instanceof xt && (pr.shift(), sr = Math.min(sr, pr.length))
          },
          break: () => {
            this.builder.addBreak(), this.openWidget = !1
          }
        }), this.text.skip(rr)
      }
      emit(rr, Lr) {
        let tr = null,
          sr = this.builder,
          Kr = 0,
          Cr = pr.x.spans(this.fL, rr, Lr, {
            point: (rr, Lr, pr, Cr, br, kr) => {
              if (pr instanceof Tr) {
                if (this.disallowBlockEffectsFor[kr]) {
                  if (pr.block) throw new RangeError("Block decorations may not be specified via plugins");
                  if (Lr > this.view.state.doc.lineAt(rr).to) throw new RangeError("Decorations that replace line breaks may not be specified via plugins")
                }
                if (Kr = Cr.length, br > Cr.length) sr.continueWidget(Lr - rr);
                else {
                  let Kr = pr.widget || (pr.block ? Tt.block : Tt.inline),
                    kr = function(rr) {
                      let Lr = rr.isReplace ? (rr.startSide < 0 ? 64 : 0) | (rr.endSide > 0 ? 128 : 0) : rr.startSide > 0 ? 32 : 16;
                      rr.block && (Lr |= 256);
                      return Lr
                    }(pr),
                    Sr = this.cache.findWidget(Kr, Lr - rr, kr) || gt.of(Kr, this.view, Lr - rr, kr);
                  pr.block ? (pr.startSide > 0 && sr.addLineStartIfNotCovered(tr), sr.addBlockWidget(Sr)) : (sr.ensureLine(tr), sr.addInlineWidget(Sr, Cr, br))
                }
                tr = null
              } else tr = function(rr, Lr) {
                let tr = Lr.spec.attributes,
                  pr = Lr.spec.class;
                if (!tr && !pr) return rr;
                rr || (rr = {
                  class: "cm-line"
                });
                tr && lr(tr, rr);
                pr && (rr.class += " " + pr);
                return rr
              }(tr, pr);
              Lr > rr && this.text.skip(Lr - rr)
            },
            span: (rr, Lr, pr, Kr) => {
              for (let Cr = rr; Cr < Lr;) {
                let br = this.text.next(Math.min(512, Lr - Cr));
                null == br ? (sr.addLineStartIfNotCovered(tr), sr.addBreak(), Cr++) : (sr.ensureLine(tr), sr.addText(br, pr, Cr == rr ? Kr : pr.length), Cr += br.length), tr = null
              }
            }
          });
        sr.addLineStartIfNotCovered(tr), this.openWidget = Cr > Kr, this.openMarks = Cr
      }
      forward(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        Lr - rr <= 10 ? this.old.advance(Lr - rr, tr, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(Lr - rr - 10, -1), this.old.advance(5, tr, this.reuseWalker))
      }
      getCompositionContext(rr) {
        let Lr = [],
          tr = null;
        for (let pr = rr.parentNode;; pr = pr.parentNode) {
          let rr = yt.get(pr);
          if (pr == this.view.contentDOM) break;
          rr instanceof xt ? Lr.push(rr) : (null === rr || void 0 === rr ? void 0 : rr.isLine()) ? tr = rr : rr instanceof Zt || ("DIV" != pr.nodeName || tr || pr == this.view.contentDOM ? tr || Lr.push(xt.of(new nr({
            tagName: pr.nodeName.toLowerCase(),
            attributes: Er(pr)
          }), pr)) : tr = new vt(pr, nt))
        }
        return {
          line: tr,
          marks: Lr
        }
      }
    }

    function it(rr, Lr) {
      let tr = rr => {
        for (let pr of rr.children)
          if ((Lr ? pr.isText() : pr.length) || tr(pr)) return !0;
        return !1
      };
      return tr(rr)
    }
    const nt = {
      class: "cm-line"
    };

    function Dt(rr) {
      let Lr = yt.get(rr);
      return Lr && Lr.setDOM(rr.cloneNode()), rr
    }
    class Tt extends Yr {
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
    Tt.inline = new Tt("span"), Tt.block = new Tt("div");
    const Jt = new class extends Yr {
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
    class Wt {
      constructor(rr) {
        this.view = rr, this.fL = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = ir.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidthTo = 0, this.impreciseAnchor = null, this.impreciseHead = null, this.forceSelection = !1, this.lastUpdate = Date.now(), this.updateDeco(), this.tile = new et(rr, rr.contentDOM), this.updateInner([new St(0, 0, 0, rr.state.doc.length)], null)
      }
      update(rr) {
        var Lr;
        let tr = rr.changedRanges;
        this.minWidth > 0 && tr.length && (tr.every((rr => {
          let {
            fromA: Lr,
            toA: tr
          } = rr;
          return tr < this.minWidthFrom || Lr > this.minWidthTo
        })) ? (this.minWidthFrom = rr.changes.mapPos(this.minWidthFrom, 1), this.minWidthTo = rr.changes.mapPos(this.minWidthTo, 1)) : this.minWidth = this.minWidthFrom = this.minWidthTo = 0), this.updateEditContextFormatting(rr);
        let sr = -1;
        this.view.inputState.composing >= 0 && !this.view.observer.editContext && ((null === (Lr = this.domChanged) || void 0 === Lr ? void 0 : Lr.newSel) ? sr = this.domChanged.newSel.head : function(rr, Lr) {
          let tr = !1;
          Lr && rr.iterChangedRanges(((rr, pr) => {
            rr < Lr.to && pr > Lr.from && (tr = !0)
          }));
          return tr
        }(rr.changes, this.hasComposition) || rr.selectionSet || (sr = rr.state.selection.main.head));
        let Kr = sr > -1 ? function(rr, Lr, tr) {
          let pr = ot(rr, tr);
          if (!pr) return null;
          let {
            node: sr,
            from: Kr,
            to: Cr
          } = pr, br = sr.nodeValue;
          if (/[\n\r]/.test(br)) return null;
          if (rr.state.doc.sliceString(pr.from, pr.to) != br) return null;
          let kr = Lr.invertedDesc;
          return {
            range: new St(kr.mapPos(Kr), kr.mapPos(Cr), Kr, Cr),
            text: sr
          }
        }(this.view, rr.changes, sr) : null;
        if (this.domChanged = null, this.hasComposition) {
          let {
            from: Lr,
            to: pr
          } = this.hasComposition;
          tr = new St(Lr, pr, rr.changes.mapPos(Lr, -1), rr.changes.mapPos(pr, 1)).addToSet(tr.slice())
        }
        this.hasComposition = Kr ? {
          from: Kr.range.fromB,
          to: Kr.range.toB
        } : null, (cr.ie || cr.chrome) && !Kr && rr && rr.state.doc.lines != rr.startState.doc.lines && (this.forceSelection = !0);
        let Cr = this.fL,
          br = this.blockWrappers;
        this.updateDeco();
        let kr = function(rr, Lr, tr) {
          let sr = new Ot;
          return pr.x.compare(rr, Lr, tr, sr), sr.changes
        }(Cr, this.fL, rr.changes);
        kr.length && (tr = St.extendWithRanges(tr, kr));
        let Sr = function(rr, Lr, tr) {
          let sr = new At;
          return pr.x.compare(rr, Lr, tr, sr), sr.changes
        }(br, this.blockWrappers, rr.changes);
        return Sr.length && (tr = St.extendWithRanges(tr, Sr)), Kr && !tr.some((rr => rr.fromA <= Kr.range.fromA && rr.toA >= Kr.range.toA)) && (tr = Kr.range.addToSet(tr.slice())), !(2 & this.tile.flags && 0 == tr.length) && (this.updateInner(tr, Kr), rr.transactions.length && (this.lastUpdate = Date.now()), !0)
      }
      updateInner(rr, Lr) {
        this.view.viewState.mustMeasureContent = !0;
        let {
          observer: tr
        } = this.view;
        tr.ignore((() => {
          if (Lr || rr.length) {
            let tr = this.tile,
              pr = new Ft(this.view, tr, this.blockWrappers, this.fL, this.dynamicDecorationMap);
            Lr && yt.get(Lr.text) && pr.cache.reused.set(yt.get(Lr.text), 2), this.tile = pr.run(rr, Lr), Pt(tr, pr.cache.reused)
          }
          this.tile.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + "px", this.tile.dom.style.flexBasis = this.minWidth ? this.minWidth + "px" : "";
          let pr = cr.chrome || cr.ios ? {
            node: tr.selectionRange.focusNode,
            written: !1
          } : void 0;
          this.tile.sync(pr), !pr || !pr.written && tr.selectionRange.focusNode == pr.node && this.tile.dom.contains(pr.node) || (this.forceSelection = !0), this.tile.dom.style.height = ""
        }));
        let pr = [];
        if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length)
          for (let sr of this.tile.children) sr.isWidget() && sr.widget instanceof dt && pr.push(sr.dom);
        tr.updateGaps(pr)
      }
      updateEditContextFormatting(rr) {
        this.editContextFormatting = this.editContextFormatting.map(rr.changes);
        for (let Lr of rr.transactions)
          for (let rr of Lr.effects) rr.is(XL) && (this.editContextFormatting = rr.value)
      }
      updateSelection() {
        let rr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this.view.observer.selectionRange.focusNode || this.view.observer.readSelectionRange();
        let {
          dom: Lr
        } = this.tile, tr = this.view.root.activeElement, pr = tr == Lr, sr = !pr && !(this.view.state.facet(hL) || Lr.tabIndex > -1) && Ar(Lr, this.view.observer.selectionRange) && !(tr && Lr.contains(tr));
        if (!(pr || rr || sr)) return;
        let Kr = this.forceSelection;
        this.forceSelection = !1;
        let Cr, br, kr = this.view.state.selection.main;
        if (kr.empty ? br = Cr = this.inlineDOMNearPos(kr.anchor, kr.assoc || 1) : (br = this.inlineDOMNearPos(kr.head, kr.head == kr.from ? 1 : -1), Cr = this.inlineDOMNearPos(kr.anchor, kr.anchor == kr.from ? 1 : -1)), cr.gecko && kr.empty && !this.hasComposition && (1 == (Sr = Cr).node.nodeType && Sr.node.firstChild && (0 == Sr.offset || "false" == Sr.node.childNodes[Sr.offset - 1].contentEditable) && (Sr.offset == Sr.node.childNodes.length || "false" == Sr.node.childNodes[Sr.offset].contentEditable))) {
          let rr = document.createTextNode("");
          this.view.observer.ignore((() => Cr.node.insertBefore(rr, Cr.node.childNodes[Cr.offset] || null))), Cr = br = new kL(rr, 0), Kr = !0
        }
        var Sr;
        let Rr = this.view.observer.selectionRange;
        !Kr && Rr.focusNode && (Ir(Cr.node, Cr.offset, Rr.anchorNode, Rr.anchorOffset) && Ir(br.node, br.offset, Rr.focusNode, Rr.focusOffset) || this.suppressWidgetCursorChange(Rr, kr)) || (this.view.observer.ignore((() => {
          cr.android && cr.chrome && Lr.contains(Rr.focusNode) && function(rr, Lr) {
            for (let tr = rr; tr && tr != Lr; tr = tr.assignedSlot || tr.parentNode)
              if (1 == tr.nodeType && "false" == tr.contentEditable) return !0;
            return !1
          }(Rr.focusNode, Lr) && (Lr.blur(), Lr.focus({
            preventScroll: !0
          }));
          let rr = or(this.view.root);
          if (rr)
            if (kr.empty) {
              if (cr.gecko) {
                let rr = (pr = Cr.node, Kr = Cr.offset, 1 != pr.nodeType ? 0 : (Kr && "false" == pr.childNodes[Kr - 1].contentEditable ? 1 : 0) | (Kr < pr.childNodes.length && "false" == pr.childNodes[Kr].contentEditable ? 2 : 0));
                if (rr && 3 != rr) {
                  let Lr = (1 == rr ? CL : bL)(Cr.node, Cr.offset);
                  Lr && (Cr = new kL(Lr.node, Lr.offset))
                }
              }
              rr.collapse(Cr.node, Cr.offset), null != kr.bidiLevel && void 0 !== rr.caretBidiLevel && (rr.caretBidiLevel = kr.bidiLevel)
            } else if (rr.extend) {
            rr.collapse(Cr.node, Cr.offset);
            try {
              rr.extend(br.node, br.offset)
            } catch (Sr) {}
          } else {
            let Lr = document.createRange();
            kr.anchor > kr.head && ([Cr, br] = [br, Cr]), Lr.setEnd(br.node, br.offset), Lr.setStart(Cr.node, Cr.offset), rr.removeAllRanges(), rr.addRange(Lr)
          } else;
          var pr, Kr;
          sr && this.view.root.activeElement == Lr && (Lr.blur(), tr && tr.focus())
        })), this.view.observer.setSelectionRange(Cr, br)), this.impreciseAnchor = Cr.precise ? null : new kL(Rr.anchorNode, Rr.anchorOffset), this.impreciseHead = br.precise ? null : new kL(Rr.focusNode, Rr.focusOffset)
      }
      suppressWidgetCursorChange(rr, Lr) {
        return this.hasComposition && Lr.empty && Ir(rr.focusNode, rr.focusOffset, rr.anchorNode, rr.anchorOffset) && this.posFromDOM(rr.focusNode, rr.focusOffset) == Lr.head
      }
      enforceCursorAssoc() {
        if (this.hasComposition) return;
        let {
          view: rr
        } = this, Lr = rr.state.selection.main, tr = or(rr.root), {
          anchorNode: pr,
          anchorOffset: sr
        } = rr.observer.selectionRange;
        if (!tr || !Lr.empty || !Lr.assoc || !tr.modify) return;
        let Kr = this.lineAt(Lr.head, Lr.assoc);
        if (!Kr) return;
        let Cr = Kr.posAtStart;
        if (Lr.head == Cr || Lr.head == Cr + Kr.length) return;
        let br = this.coordsAt(Lr.head, -1),
          kr = this.coordsAt(Lr.head, 1);
        if (!br || !kr || br.bottom > kr.top) return;
        let Sr = this.domAtPos(Lr.head + Lr.assoc, Lr.assoc);
        tr.collapse(Sr.node, Sr.offset), tr.modify("move", Lr.assoc < 0 ? "forward" : "backward", "lineboundary"), rr.observer.readSelectionRange();
        let Rr = rr.observer.selectionRange;
        rr.docView.posFromDOM(Rr.anchorNode, Rr.anchorOffset) != Lr.from && tr.collapse(pr, sr)
      }
      posFromDOM(rr, Lr) {
        let tr = this.tile.nearest(rr);
        if (!tr) return 2 & this.tile.dom.compareDocumentPosition(rr) ? 0 : this.view.state.doc.length;
        let pr = tr.posAtStart;
        if (!tr.isComposite()) return tr.isText() ? rr == tr.dom ? pr + Lr : pr + (Lr ? tr.length : 0) : pr;
        {
          let sr;
          if (rr == tr.dom) sr = tr.dom.childNodes[Lr];
          else {
            let pr = 0 == mr(rr) ? 0 : 0 == Lr ? -1 : 1;
            for (;;) {
              let Lr = rr.parentNode;
              if (Lr == tr.dom) break;
              0 == pr && Lr.firstChild != Lr.lastChild && (pr = rr == Lr.firstChild ? -1 : 1), rr = Lr
            }
            sr = pr < 0 ? rr : rr.nextSibling
          }
          if (sr == tr.dom.firstChild) return pr;
          for (; sr && !yt.get(sr);) sr = sr.nextSibling;
          if (!sr) return pr + tr.length;
          for (let rr = 0, Lr = pr;; rr++) {
            let pr = tr.children[rr];
            if (pr.dom == sr) return Lr;
            Lr += pr.length + pr.breakAfter
          }
        }
      }
      domAtPos(rr, Lr) {
        let {
          tile: tr,
          offset: pr
        } = this.tile.resolveBlock(rr, Lr);
        return tr.isWidget() ? tr.domPosFor(rr, Lr) : tr.domIn(pr, Lr)
      }
      inlineDOMNearPos(rr, Lr) {
        let tr, pr, sr = -1,
          Kr = !1,
          Cr = -1,
          br = !1;
        return this.tile.blockTiles(((Lr, kr) => {
          if (Lr.isWidget()) {
            if (32 & Lr.flags && kr >= rr) return !0;
            16 & Lr.flags && (Kr = !0)
          } else {
            let Sr = kr + Lr.length;
            if (kr <= rr && (tr = Lr, sr = rr - kr, Kr = Sr < rr), Sr >= rr && !pr && (pr = Lr, Cr = rr - kr, br = kr > rr), kr > rr && pr) return !0
          }
        })), tr || pr ? (Kr && pr ? tr = null : br && tr && (pr = null), tr && Lr < 0 || !pr ? tr.domIn(sr, Lr) : pr.domIn(Cr, Lr)) : this.domAtPos(rr, Lr)
      }
      coordsAt(rr, Lr) {
        let {
          tile: tr,
          offset: pr
        } = this.tile.resolveBlock(rr, Lr);
        return tr.isWidget() ? tr.widget instanceof dt ? null : tr.coordsInWidget(pr, Lr, !0) : tr.coordsIn(pr, Lr)
      }
      lineAt(rr, Lr) {
        let {
          tile: tr
        } = this.tile.resolveBlock(rr, Lr);
        return tr.isLine() ? tr : null
      }
      coordsForChar(rr) {
        let {
          tile: Lr,
          offset: tr
        } = this.tile.resolveBlock(rr, 1);
        if (!Lr.isLine()) return null;
        return function rr(Lr, tr) {
          if (Lr.isComposite())
            for (let pr of Lr.children) {
              if (pr.length >= tr) {
                let Lr = rr(pr, tr);
                if (Lr) return Lr
              }
              if ((tr -= pr.length) < 0) break
            } else if (Lr.isText() && tr < Lr.length) {
              let rr = (0, pr.Z)(Lr.text, tr);
              if (rr == tr) return null;
              let sr = pL(Lr.dom, tr, rr).getClientRects();
              for (let Lr = 0; Lr < sr.length; Lr++) {
                let rr = sr[Lr];
                if (Lr == sr.length - 1 || rr.top < rr.bottom && rr.left < rr.right) return rr
              }
            } return null
        }(Lr, tr)
      }
      measureVisibleLineHeights(rr) {
        let Lr = [],
          {
            from: tr,
            to: pr
          } = rr,
          sr = this.view.contentDOM.clientWidth,
          Kr = sr > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1,
          Cr = -1,
          br = this.view.textDirection == SL.LTR,
          kr = 0,
          Sr = (rr, Rr, Nr) => {
            for (let yr = 0; yr < rr.children.length && !(Rr > pr); yr++) {
              let pr = rr.children[yr],
                qr = Rr + pr.length,
                Br = pr.dom.getBoundingClientRect(),
                {
                  height: ar
                } = Br;
              if (Nr && !yr && (kr += Br.top - Nr.top), pr instanceof Zt) qr > tr && Sr(pr, Rr, Br);
              else if (Rr >= tr && (kr > 0 && Lr.push(-kr), Lr.push(ar + kr), kr = 0, Kr)) {
                let rr = pr.dom.lastChild,
                  Lr = rr ? dr(rr) : [];
                if (Lr.length) {
                  let rr = Lr[Lr.length - 1],
                    tr = br ? rr.right - Br.left : Br.right - rr.left;
                  tr > Cr && (Cr = tr, this.minWidth = sr, this.minWidthFrom = Rr, this.minWidthTo = qr)
                }
              }
              Nr && yr == rr.children.length - 1 && (kr += Nr.bottom - Br.bottom), Rr = qr + pr.breakAfter
            }
          };
        return Sr(this.tile, 0, null), Lr
      }
      textDirectionAt(rr) {
        let {
          tile: Lr
        } = this.tile.resolveBlock(rr, 1);
        return "rtl" == getComputedStyle(Lr.dom).direction ? SL.RTL : SL.LTR
      }
      measureTextSize() {
        let rr = this.tile.blockTiles((rr => {
          if (rr.isLine() && rr.children.length && rr.length <= 20) {
            let Lr, tr = 0;
            for (let pr of rr.children) {
              if (!pr.isText() || /[^ -~]/.test(pr.text)) return;
              let rr = dr(pr.dom);
              if (1 != rr.length) return;
              tr += rr[0].width, Lr = rr[0].height
            }
            if (tr) return {
              lineHeight: rr.dom.getBoundingClientRect().height,
              charWidth: tr / rr.length,
              textHeight: Lr
            }
          }
        }));
        if (rr) return rr;
        let Lr, tr, pr, sr = document.createElement("div");
        return sr.className = "cm-line", sr.style.width = "99999px", sr.style.position = "absolute", sr.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore((() => {
          this.tile.dom.appendChild(sr);
          let rr = dr(sr.firstChild)[0];
          Lr = sr.getBoundingClientRect().height, tr = rr && rr.width ? rr.width / 27 : 7, pr = rr && rr.height ? rr.height : Lr, sr.remove()
        })), {
          lineHeight: Lr,
          charWidth: tr,
          textHeight: pr
        }
      }
      computeBlockGapDeco() {
        let rr = [],
          Lr = this.view.viewState;
        for (let tr = 0, pr = 0;; pr++) {
          let sr = pr == Lr.viewports.length ? null : Lr.viewports[pr],
            Kr = sr ? sr.from - 1 : this.view.state.doc.length;
          if (Kr > tr) {
            let pr = (Lr.lineBlockAt(Kr).bottom - Lr.lineBlockAt(tr).top) / this.view.scaleY;
            rr.push(ir.replace({
              widget: new dt(pr),
              block: !0,
              inclusive: !0,
              isBlockGap: !0
            }).range(tr, Kr))
          }
          if (!sr) break;
          tr = sr.to + 1
        }
        return ir.set(rr)
      }
      updateDeco() {
        let rr = 1,
          Lr = this.view.state.facet(rt).map((Lr => (this.dynamicDecorationMap[rr++] = "function" == typeof Lr) ? Lr(this.view) : Lr)),
          tr = !1,
          sr = this.view.state.facet(tt).map(((rr, Lr) => {
            let pr = "function" == typeof rr;
            return pr && (tr = !0), pr ? rr(this.view) : rr
          }));
        for (sr.length && (this.dynamicDecorationMap[rr++] = tr, Lr.push(pr.x.join(sr))), this.fL = [this.editContextFormatting, ...Lr, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; rr < this.fL.length;) this.dynamicDecorationMap[rr++] = !1;
        this.blockWrappers = this.view.state.facet(Lt).map((rr => "function" == typeof rr ? rr(this.view) : rr))
      }
      scrollIntoView(rr) {
        var Lr;
        if (rr.isSnapshot) {
          let Lr = this.view.viewState.lineBlockAt(rr.range.head);
          return this.view.scrollDOM.scrollTop = Lr.top - rr.yMargin, void(this.view.scrollDOM.scrollLeft = rr.xMargin)
        }
        for (let Rr of this.view.state.facet(AL)) try {
          if (Rr(this.view, rr.range, rr)) return !0
        } catch (Sr) {
          ML(this.view.state, Sr, "scroll handler")
        }
        let tr, {
            range: pr
          } = rr,
          sr = this.coordsAt(pr.head, null !== (Lr = pr.assoc) && void 0 !== Lr ? Lr : pr.empty ? 0 : pr.head > pr.anchor ? -1 : 1);
        if (!sr) return;
        !pr.empty && (tr = this.coordsAt(pr.anchor, pr.anchor > pr.head ? -1 : 1)) && (sr = {
          left: Math.min(sr.left, tr.left),
          top: Math.min(sr.top, tr.top),
          right: Math.max(sr.right, tr.right),
          bottom: Math.max(sr.bottom, tr.bottom)
        });
        let Kr = bt(this.view),
          Cr = {
            left: sr.left - Kr.left,
            top: sr.top - Kr.top,
            right: sr.right + Kr.right,
            bottom: sr.bottom + Kr.bottom
          },
          {
            offsetWidth: br,
            offsetHeight: kr
          } = this.view.scrollDOM;
        if (function(rr, Lr, tr, pr, sr, Kr, Cr, br) {
            let kr = rr.ownerDocument,
              Sr = kr.defaultView || window;
            for (let Rr = rr, Nr = !1; Rr && !Nr;)
              if (1 == Rr.nodeType) {
                let rr, yr = Rr == kr.body,
                  qr = 1,
                  Br = 1;
                if (yr) rr = Qr(Sr);
                else {
                  if (/^(fixed|sticky)$/.test(getComputedStyle(Rr).position) && (Nr = !0), Rr.scrollHeight <= Rr.clientHeight && Rr.scrollWidth <= Rr.clientWidth) {
                    Rr = Rr.assignedSlot || Rr.parentNode;
                    continue
                  }
                  let Lr = Rr.getBoundingClientRect();
                  ({
                    scaleX: qr,
                    scaleY: Br
                  } = Vr(Rr, Lr)), rr = {
                    left: Lr.left,
                    right: Lr.left + Rr.clientWidth * qr,
                    top: Lr.top,
                    bottom: Lr.top + Rr.clientHeight * Br
                  }
                }
                let ar = 0,
                  er = 0;
                if ("nearest" == sr) Lr.top < rr.top + Cr ? (er = Lr.top - (rr.top + Cr), tr > 0 && Lr.bottom > rr.bottom + er && (er = Lr.bottom - rr.bottom + Cr)) : Lr.bottom > rr.bottom - Cr && (er = Lr.bottom - rr.bottom + Cr, tr < 0 && Lr.top - er < rr.top && (er = Lr.top - (rr.top + Cr)));
                else {
                  let pr = Lr.bottom - Lr.top,
                    Kr = rr.bottom - rr.top;
                  er = ("center" == sr && pr <= Kr ? Lr.top + pr / 2 - Kr / 2 : "start" == sr || "center" == sr && tr < 0 ? Lr.top - Cr : Lr.bottom - Kr + Cr) - rr.top
                }
                if ("nearest" == pr ? Lr.left < rr.left + Kr ? (ar = Lr.left - (rr.left + Kr), tr > 0 && Lr.right > rr.right + ar && (ar = Lr.right - rr.right + Kr)) : Lr.right > rr.right - Kr && (ar = Lr.right - rr.right + Kr, tr < 0 && Lr.left < rr.left + ar && (ar = Lr.left - (rr.left + Kr))) : ar = ("center" == pr ? Lr.left + (Lr.right - Lr.left) / 2 - (rr.right - rr.left) / 2 : "start" == pr == br ? Lr.left - Kr : Lr.right - (rr.right - rr.left) + Kr) - rr.left, ar || er)
                  if (yr) Sr.scrollBy(ar, er);
                  else {
                    let rr = 0,
                      tr = 0;
                    if (er) {
                      let rr = Rr.scrollTop;
                      Rr.scrollTop += er / Br, tr = (Rr.scrollTop - rr) * Br
                    }
                    if (ar) {
                      let Lr = Rr.scrollLeft;
                      Rr.scrollLeft += ar / qr, rr = (Rr.scrollLeft - Lr) * qr
                    }
                    Lr = {
                      left: Lr.left - rr,
                      top: Lr.top - tr,
                      right: Lr.right - rr,
                      bottom: Lr.bottom - tr
                    }, rr && Math.abs(rr - ar) < 1 && (pr = "nearest"), tr && Math.abs(tr - er) < 1 && (sr = "nearest")
                  } if (yr) break;
                (Lr.top < rr.top || Lr.bottom > rr.bottom || Lr.left < rr.left || Lr.right > rr.right) && (Lr = {
                  left: Math.max(Lr.left, rr.left),
                  right: Math.min(Lr.right, rr.right),
                  top: Math.max(Lr.top, rr.top),
                  bottom: Math.min(Lr.bottom, rr.bottom)
                }), Rr = Rr.assignedSlot || Rr.parentNode
              } else {
                if (11 != Rr.nodeType) break;
                Rr = Rr.host
              }
          }(this.view.scrollDOM, Cr, pr.head < pr.anchor ? -1 : 1, rr.x, rr.y, Math.max(Math.min(rr.xMargin, br), -br), Math.max(Math.min(rr.yMargin, kr), -kr), this.view.textDirection == SL.LTR), window.visualViewport && window.innerHeight - window.visualViewport.height > 1 && (sr.top > window.pageYOffset + window.visualViewport.offsetTop + window.visualViewport.height || sr.bottom < window.pageYOffset + window.visualViewport.offsetTop)) {
          let rr = this.view.docView.lineAt(pr.head, 1);
          rr && rr.dom.scrollIntoView({
            block: "nearest"
          })
        }
      }
      lineHasWidget(rr) {
        let Lr = rr => rr.isWidget() || rr.children.some(Lr);
        return Lr(this.tile.resolveBlock(rr, 1).tile)
      }
      destroy() {
        Pt(this.tile)
      }
    }

    function Pt(rr, Lr) {
      let tr = null === Lr || void 0 === Lr ? void 0 : Lr.get(rr);
      if (1 != tr) {
        null == tr && rr.destroy();
        for (let tr of rr.children) Pt(tr, Lr)
      }
    }

    function ot(rr, Lr) {
      let tr = rr.observer.selectionRange;
      if (!tr.focusNode) return null;
      let pr = CL(tr.focusNode, tr.focusOffset),
        sr = bL(tr.focusNode, tr.focusOffset),
        Kr = pr || sr;
      if (sr && pr && sr.node != pr.node) {
        let Lr = yt.get(sr.node);
        if (!Lr || Lr.isText() && Lr.text != sr.node.nodeValue) Kr = sr;
        else if (rr.docView.lastCompositionAfterCursor) {
          let rr = yt.get(pr.node);
          !rr || rr.isText() && rr.text != pr.node.nodeValue || (Kr = sr)
        }
      }
      if (rr.docView.lastCompositionAfterCursor = Kr != pr, !Kr) return null;
      let Cr = Lr - Kr.offset;
      return {
        from: Cr,
        to: Cr + Kr.node.nodeValue.length,
        node: Kr.node
      }
    }
    let Ot = class {
      constructor() {
        this.changes = []
      }
      compareRange(rr, Lr) {
        Wr(rr, Lr, this.changes)
      }
      comparePoint(rr, Lr) {
        Wr(rr, Lr, this.changes)
      }
      boundChange(rr) {
        Wr(rr, rr, this.changes)
      }
    };
    class At {
      constructor() {
        this.changes = []
      }
      compareRange(rr, Lr) {
        Wr(rr, Lr, this.changes)
      }
      comparePoint() {}
      boundChange(rr) {
        Wr(rr, rr, this.changes)
      }
    }
    class dt extends Yr {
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

    function It(rr, Lr, tr) {
      let pr = rr.lineBlockAt(Lr);
      if (Array.isArray(pr.type)) {
        let rr;
        for (let sr of pr.type) {
          if (sr.from > Lr) break;
          if (!(sr.to < Lr)) {
            if (sr.from < Lr && sr.to > Lr) return sr;
            rr && (sr.type != Fr.Text || rr.type == sr.type && !(tr < 0 ? sr.from < Lr : sr.to > Lr)) || (rr = sr)
          }
        }
        return rr || pr
      }
      return pr
    }

    function Xt(rr, Lr, tr, pr) {
      let sr = rr.state.doc.lineAt(Lr.head),
        Kr = rr.bidiSpans(sr),
        Cr = rr.textDirectionAt(sr.from);
      for (let br = Lr, kr = null;;) {
        let Lr = HL(sr, Kr, Cr, br, tr),
          Sr = uL;
        if (!Lr) {
          if (sr.number == (tr ? rr.state.doc.lines : 1)) return br;
          Sr = "\n", sr = rr.state.doc.line(sr.number + (tr ? 1 : -1)), Kr = rr.bidiSpans(sr), Lr = rr.visualLineSide(sr, !tr)
        }
        if (kr) {
          if (!kr(Sr)) return br
        } else {
          if (!pr) return Lr;
          kr = pr(Sr)
        }
        br = Lr
      }
    }

    function Mt(rr, Lr, tr) {
      for (;;) {
        let pr = 0;
        for (let sr of rr) sr.between(Lr - 1, Lr + 1, ((rr, sr, Kr) => {
          if (Lr > rr && Lr < sr) {
            let Kr = pr || tr || (Lr - rr < sr - Lr ? -1 : 1);
            Lr = Kr < 0 ? rr : sr, pr = Kr
          }
        }));
        if (!pr) return Lr
      }
    }

    function ht(rr, Lr) {
      let tr = null;
      for (let sr = 0; sr < Lr.Ye.length; sr++) {
        let Kr = Lr.Ye[sr],
          Cr = null;
        if (Kr.empty) {
          let Lr = Mt(rr, Kr.from, 0);
          Lr != Kr.from && (Cr = pr.m.cursor(Lr, -1))
        } else {
          let Lr = Mt(rr, Kr.from, -1),
            tr = Mt(rr, Kr.to, 1);
          Lr == Kr.from && tr == Kr.to || (Cr = pr.m.range(Kr.from == Kr.anchor ? Lr : tr, Kr.from == Kr.head ? Lr : tr))
        }
        Cr && (tr || (tr = Lr.Ye.slice()), tr[sr] = Cr)
      }
      return tr ? pr.m.create(tr, Lr.mainIndex) : Lr
    }

    function mt(rr, Lr, tr) {
      let sr = Mt(rr.state.facet(pt).map((Lr => Lr(rr))), tr.from, Lr.head > tr.from ? -1 : 1);
      return sr == tr.from ? tr : pr.m.cursor(sr, sr < tr.from ? 1 : -1)
    }
    class Gt {
      constructor(rr, Lr) {
        this.pos = rr, this.assoc = Lr
      }
    }

    function Qt(rr, Lr, tr, sr) {
      let Kr, Cr = rr.contentDOM.getBoundingClientRect(),
        br = Cr.top + rr.viewState.paddingTop,
        {
          x: kr,
          y: Sr
        } = Lr,
        Rr = Sr - br;
      for (;;) {
        if (Rr < 0) return new Gt(0, 1);
        if (Rr > rr.viewState.docHeight) return new Gt(rr.state.doc.length, -1);
        if (Kr = rr.elementAtHeight(Rr), null == sr) break;
        if (Kr.type == Fr.Text) {
          if (sr < 0 ? Kr.to < rr.viewport.from : Kr.from > rr.viewport.to) break;
          let Lr = rr.docView.coordsAt(sr < 0 ? Kr.from : Kr.to, sr > 0 ? -1 : 1);
          if (Lr && (sr < 0 ? Lr.top <= Rr + br : Lr.bottom >= Rr + br)) break
        }
        let Lr = rr.viewState.heightOracle.textHeight / 2;
        Rr = sr > 0 ? Kr.bottom + Lr : Kr.top - Lr
      }
      if (rr.viewport.from >= Kr.to || rr.viewport.to <= Kr.from) {
        if (tr) return null;
        if (Kr.type == Fr.Text) {
          let Lr = function(rr, Lr, tr, sr, Kr) {
            let Cr = Math.round((sr - Lr.left) * rr.defaultCharacterWidth);
            if (rr.lineWrapping && tr.height > 1.5 * rr.defaultLineHeight) {
              let Lr = rr.viewState.heightOracle.textHeight;
              Cr += Math.floor((Kr - tr.top - .5 * (rr.defaultLineHeight - Lr)) / Lr) * rr.viewState.heightOracle.lineLength
            }
            let br = rr.state.sliceDoc(tr.from, tr.to);
            return tr.from + (0, pr.ab)(br, Cr, rr.state.tabSize)
          }(rr, Cr, Kr, kr, Sr);
          return new Gt(Lr, Lr == Kr.from ? 1 : -1)
        }
      }
      if (Kr.type != Fr.Text) return Rr < (Kr.top + Kr.bottom) / 2 ? new Gt(Kr.from, 1) : new Gt(Kr.to, -1);
      let Nr = rr.docView.lineAt(Kr.from, 2);
      return Nr && Nr.length == Kr.length || (Nr = rr.docView.lineAt(Kr.from, -2)), new Vt(rr, kr, Sr, rr.textDirectionAt(Kr.from)).scanTile(Nr, Kr.from)
    }
    class Vt {
      constructor(rr, Lr, tr, pr) {
        this.view = rr, this.x = Lr, this.y = tr, this.baseDir = pr, this.line = null, this.spans = null
      }
      bidiSpansAt(rr) {
        return (!this.line || this.line.from > rr || this.line.to < rr) && (this.line = this.view.state.doc.lineAt(rr), this.spans = this.view.bidiSpans(this.line)), this
      }
      baseDirAt(rr, Lr) {
        let {
          line: tr,
          spans: pr
        } = this.bidiSpansAt(rr);
        return pr[wL.find(pr, rr - tr.from, -1, Lr)].level == this.baseDir
      }
      dirAt(rr, Lr) {
        let {
          line: tr,
          spans: pr
        } = this.bidiSpansAt(rr);
        return pr[wL.find(pr, rr - tr.from, -1, Lr)].dir
      }
      bidiIn(rr, Lr) {
        let {
          spans: tr,
          line: pr
        } = this.bidiSpansAt(rr);
        return tr.length > 1 || tr.length && (tr[0].level != this.baseDir || tr[0].to + pr.from < Lr)
      }
      scan(rr, Lr) {
        let tr, pr, sr, Kr = 0,
          Cr = rr.length - 1,
          br = new Set,
          kr = this.bidiIn(rr[0], rr[Cr]),
          Sr = -1,
          Rr = 1e9;
        rr: for (; Kr < Cr;) {
          let Nr = Cr - Kr,
            yr = Kr + Cr >> 1;
          Lr: if (br.has(yr)) {
            let rr = Kr + Math.floor(Math.random() * Nr);
            for (let Lr = 0; Lr < Nr; Lr++) {
              if (!br.has(rr)) {
                yr = rr;
                break Lr
              }
              rr++, rr == Cr && (rr = Kr)
            }
            break rr
          } br.add(yr);
          let qr = Lr(yr);
          if (qr)
            for (let Lr = 0; Lr < qr.length; Lr++) {
              let br = qr[Lr],
                Nr = 0;
              if (!(0 == br.width && qr.length > 1)) {
                if (br.bottom < this.y)(!tr || tr.bottom < br.bottom) && (tr = br), Nr = 1;
                else if (br.top > this.y)(!pr || pr.top > br.top) && (pr = br), Nr = -1;
                else {
                  let rr = br.left > this.x ? this.x - br.left : br.right < this.x ? this.x - br.right : 0,
                    Lr = Math.abs(rr);
                  Lr < Rr && (Sr = yr, Rr = Lr, sr = br), rr && (Nr = rr < 0 == (this.baseDir == SL.LTR) ? -1 : 1)
                } - 1 != Nr || kr && !this.baseDirAt(rr[yr], 1) ? 1 != Nr || kr && !this.baseDirAt(rr[yr + 1], -1) || (Kr = yr + 1) : Cr = yr
              }
            }
        }
        if (!sr) {
          let sr = tr && (!pr || this.y - tr.bottom < pr.top - this.y) ? tr : pr;
          return this.y = (sr.top + sr.bottom) / 2, this.scan(rr, Lr)
        }
        if (Rr) {
          if (tr && tr.bottom > sr.top) return this.y = tr.bottom - 1, this.scan(rr, Lr);
          if (pr && pr.top < sr.bottom) return this.y = pr.top + 1, this.scan(rr, Lr)
        }
        let Nr = (kr ? this.dirAt(rr[Sr], 1) : this.baseDir) == SL.LTR;
        return {
          i: Sr,
          after: this.x > (sr.left + sr.right) / 2 == Nr
        }
      }
      scanText(rr, Lr) {
        let tr = [];
        for (let Kr = 0; Kr < rr.length; Kr = (0, pr.Z)(rr.text, Kr)) tr.push(Lr + Kr);
        tr.push(Lr + rr.length);
        let sr = this.scan(tr, (pr => {
          let sr = tr[pr] - Lr,
            Kr = tr[pr + 1] - Lr;
          return pL(rr.dom, sr, Kr).getClientRects()
        }));
        return sr.after ? new Gt(tr[sr.i + 1], -1) : new Gt(tr[sr.i], 1)
      }
      scanTile(rr, Lr) {
        if (!rr.length) return new Gt(Lr, 1);
        if (1 == rr.children.length) {
          let tr = rr.children[0];
          if (tr.isText()) return this.scanText(tr, Lr);
          if (tr.isComposite()) return this.scanTile(tr, Lr)
        }
        let tr = [Lr];
        for (let Cr = 0, br = Lr; Cr < rr.children.length; Cr++) tr.push(br += rr.children[Cr].length);
        let pr = this.scan(tr, (Lr => {
            let tr = rr.children[Lr];
            return 48 & tr.flags ? null : (1 == tr.dom.nodeType ? tr.dom : pL(tr.dom, 0, tr.length)).getClientRects()
          })),
          sr = rr.children[pr.i],
          Kr = tr[pr.i];
        return sr.isText() ? this.scanText(sr, Kr) : sr.isComposite() ? this.scanTile(sr, Kr) : pr.after ? new Gt(tr[pr.i + 1], -1) : new Gt(Kr, 1)
      }
    }
    const zt = "\uffff";
    class Ut {
      constructor(rr, Lr) {
        this.points = rr, this.view = Lr, this.text = "", this.lineSeparator = Lr.state.facet(pr.n.lineSeparator)
      }
      append(rr) {
        this.text += rr
      }
      lineBreak() {
        this.text += zt
      }
      readRange(rr, Lr) {
        if (!rr) return this;
        let tr = rr.parentNode;
        for (let pr = rr;;) {
          this.findPointBefore(tr, pr);
          let rr = this.text.length;
          this.readNode(pr);
          let sr = yt.get(pr),
            Kr = pr.nextSibling;
          if (Kr == Lr) {
            (null === sr || void 0 === sr ? void 0 : sr.breakAfter) && !Kr && tr != this.view.contentDOM && this.lineBreak();
            break
          }
          let Cr = yt.get(Kr);
          (sr && Cr ? sr.breakAfter : (sr ? sr.breakAfter : Mr(pr)) || Mr(Kr) && ("BR" != pr.nodeName || (null === sr || void 0 === sr ? void 0 : sr.isWidget())) && this.text.length > rr) && !Lp(Kr, Lr) && this.lineBreak(), pr = Kr
        }
        return this.findPointBefore(tr, Lr), this
      }
      readTextNode(rr) {
        let Lr = rr.nodeValue;
        for (let tr of this.points) tr.node == rr && (tr.pos = this.text.length + Math.min(tr.offset, Lr.length));
        for (let tr = 0, pr = this.lineSeparator ? null : /\r\n?|\n/g;;) {
          let sr, Kr = -1,
            Cr = 1;
          if (this.lineSeparator ? (Kr = Lr.indexOf(this.lineSeparator, tr), Cr = this.lineSeparator.length) : (sr = pr.exec(Lr)) && (Kr = sr.index, Cr = sr[0].length), this.append(Lr.slice(tr, Kr < 0 ? Lr.length : Kr)), Kr < 0) break;
          if (this.lineBreak(), Cr > 1)
            for (let Lr of this.points) Lr.node == rr && Lr.pos > this.text.length && (Lr.pos -= Cr - 1);
          tr = Kr + Cr
        }
      }
      readNode(rr) {
        let Lr = yt.get(rr),
          tr = Lr && Lr.overrideDOMText;
        if (null != tr) {
          this.findPointInside(rr, tr.length);
          for (let rr = tr.iter(); !rr.next().done;) rr.lineBreak ? this.lineBreak() : this.append(rr.value)
        } else 3 == rr.nodeType ? this.readTextNode(rr) : "BR" == rr.nodeName ? rr.nextSibling && this.lineBreak() : 1 == rr.nodeType && this.readRange(rr.firstChild, null)
      }
      findPointBefore(rr, Lr) {
        for (let tr of this.points) tr.node == rr && rr.childNodes[tr.offset] == Lr && (tr.pos = this.text.length)
      }
      findPointInside(rr, Lr) {
        for (let tr of this.points)(3 == rr.nodeType ? tr.node == rr : rr.contains(tr.node)) && (tr.pos = this.text.length + (rp(rr, tr.node, tr.offset) ? Lr : 0))
      }
    }

    function rp(rr, Lr, tr) {
      for (;;) {
        if (!Lr || tr < mr(Lr)) return !1;
        if (Lr == rr) return !0;
        tr = Xr(Lr) + 1, Lr = Lr.parentNode
      }
    }

    function Lp(rr, Lr) {
      let tr;
      for (; rr != Lr && rr; rr = rr.nextSibling) {
        let Lr = yt.get(rr);
        if (!(null === Lr || void 0 === Lr ? void 0 : Lr.isWidget())) return !1;
        Lr && (tr || (tr = [])).push(Lr)
      }
      if (tr)
        for (let pr of tr) {
          let rr = pr.overrideDOMText;
          if (null === rr || void 0 === rr ? void 0 : rr.length) return !1
        }
      return !0
    }
    class tp {
      constructor(rr, Lr) {
        this.node = rr, this.offset = Lr, this.pos = -1
      }
    }
    class pp {
      constructor(rr, Lr, tr, sr) {
        this.typeOver = sr, this.bounds = null, this.text = "", this.domChanged = Lr > -1;
        let {
          impreciseHead: Kr,
          impreciseAnchor: Cr
        } = rr.docView, br = rr.state.selection;
        if (rr.state.readOnly && Lr > -1) this.newSel = null;
        else if (Lr > -1 && (this.bounds = sp(rr.docView.tile, Lr, tr, 0))) {
          let Lr = Kr || Cr ? [] : function(rr) {
              let Lr = [];
              if (rr.root.activeElement != rr.contentDOM) return Lr;
              let {
                anchorNode: tr,
                anchorOffset: pr,
                focusNode: sr,
                focusOffset: Kr
              } = rr.observer.selectionRange;
              tr && (Lr.push(new tp(tr, pr)), sr == tr && Kr == pr || Lr.push(new tp(sr, Kr)));
              return Lr
            }(rr),
            tr = new Ut(Lr, rr);
          tr.readRange(this.bounds.startDOM, this.bounds.endDOM), this.text = tr.text, this.newSel = function(rr, Lr) {
            if (0 == rr.length) return null;
            let tr = rr[0].pos,
              sr = 2 == rr.length ? rr[1].pos : tr;
            return tr > -1 && sr > -1 ? pr.m.single(tr + Lr, sr + Lr) : null
          }(Lr, this.bounds.from)
        } else {
          let Lr = rr.observer.selectionRange,
            tr = Kr && Kr.node == Lr.focusNode && Kr.offset == Lr.focusOffset || !Or(rr.contentDOM, Lr.focusNode) ? br.main.head : rr.docView.posFromDOM(Lr.focusNode, Lr.focusOffset),
            sr = Cr && Cr.node == Lr.anchorNode && Cr.offset == Lr.anchorOffset || !Or(rr.contentDOM, Lr.anchorNode) ? br.main.anchor : rr.docView.posFromDOM(Lr.anchorNode, Lr.anchorOffset),
            kr = rr.viewport;
          if ((cr.ios || cr.chrome) && br.main.empty && tr != sr && (kr.from > 0 || kr.to < rr.state.doc.length)) {
            let Lr = Math.min(tr, sr),
              pr = Math.max(tr, sr),
              Kr = kr.from - Lr,
              Cr = kr.to - pr;
            0 != Kr && 1 != Kr && 0 != Lr || 0 != Cr && -1 != Cr && pr != rr.state.doc.length || (tr = 0, sr = rr.state.doc.length)
          }
          if (rr.inputState.composing > -1 && br.Ye.length > 1) this.newSel = br.replaceRange(pr.m.range(sr, tr));
          else if (rr.lineWrapping && sr == tr && (!br.main.empty || br.main.head != tr) && rr.inputState.lastTouchTime > Date.now() - 100) {
            let Lr = rr.coordsAtPos(tr, -1),
              sr = 0;
            Lr && (sr = rr.inputState.lastTouchY <= Lr.bottom ? -1 : 1), this.newSel = pr.m.create([pr.m.cursor(tr, sr)])
          } else this.newSel = pr.m.single(sr, tr)
        }
      }
    }

    function sp(rr, Lr, tr, pr) {
      if (rr.isComposite()) {
        let sr = -1,
          Kr = -1,
          Cr = -1,
          br = -1;
        for (let kr = 0, Sr = pr, Rr = pr; kr < rr.children.length; kr++) {
          let pr = rr.children[kr],
            Nr = Sr + pr.length;
          if (Sr < Lr && Nr > tr) return sp(pr, Lr, tr, Sr);
          if (Nr >= Lr && -1 == sr && (sr = kr, Kr = Sr), Sr > tr && pr.dom.parentNode == rr.dom) {
            Cr = kr, br = Rr;
            break
          }
          Rr = Nr, Sr = Nr + pr.breakAfter
        }
        return {
          from: Kr,
          to: br < 0 ? pr + rr.length : br,
          startDOM: (sr ? rr.children[sr - 1].dom.nextSibling : null) || rr.dom.firstChild,
          endDOM: Cr < rr.children.length && Cr >= 0 ? rr.children[Cr].dom : null
        }
      }
      return rr.isText() ? {
        from: pr,
        to: pr + rr.length,
        startDOM: rr.dom,
        endDOM: rr.dom.nextSibling
      } : null
    }

    function Kp(rr, Lr) {
      let tr, {
          newSel: sr
        } = Lr,
        {
          state: Kr
        } = rr,
        Cr = Kr.selection.main,
        br = rr.inputState.lastKeyTime > Date.now() - 100 ? rr.inputState.lastKeyCode : -1;
      if (Lr.bounds) {
        let {
          from: rr,
          to: sr
        } = Lr.bounds, kr = Cr.from, Sr = null;
        (8 === br || cr.android && Lr.text.length < sr - rr) && (kr = Cr.to, Sr = "end");
        let Rr, Nr, yr = Kr.doc.sliceString(rr, sr, zt);
        !Cr.empty && Cr.from >= rr && Cr.to <= sr && (Lr.typeOver || yr != Lr.text) && yr.slice(0, Cr.from - rr) == Lr.text.slice(0, Cr.from - rr) && yr.slice(Cr.to - rr) == Lr.text.slice(Rr = Lr.text.length - (yr.length - (Cr.to - rr))) ? tr = {
          from: Cr.from,
          to: Cr.to,
          insert: pr.K.of(Lr.text.slice(Cr.from - rr, Rr).split(zt))
        } : (Nr = bp(yr, Lr.text, kr - rr, Sr)) && (cr.chrome && 13 == br && Nr.toB == Nr.from + 2 && Lr.text.slice(Nr.from, Nr.toB) == zt + zt && Nr.toB--, tr = {
          from: rr + Nr.from,
          to: rr + Nr.toA,
          insert: pr.K.of(Lr.text.slice(Nr.from, Nr.toB).split(zt))
        })
      } else sr && (!rr.hasFocus && Kr.facet(hL) || kp(sr, Cr)) && (sr = null);
      if (!tr && !sr) return !1;
      if ((cr.mac || cr.android) && tr && tr.from == tr.to && tr.from == Cr.head - 1 && /^\. ?$/.test(tr.insert.toString()) && "off" == rr.contentDOM.getAttribute("autocorrect") ? (sr && 2 == tr.insert.length && (sr = pr.m.single(sr.main.anchor - 1, sr.main.head - 1)), tr = {
          from: tr.from,
          to: tr.to,
          insert: pr.K.of([tr.insert.toString().replace(".", " ")])
        }) : Kr.doc.lineAt(Cr.from).to < Cr.to && rr.docView.lineHasWidget(Cr.to) && rr.inputState.insertingTextAt > Date.now() - 50 ? tr = {
          from: Cr.from,
          to: Cr.to,
          insert: Kr.toText(rr.inputState.insertingText)
        } : cr.chrome && tr && tr.from == tr.to && tr.from == Cr.head && "\n " == tr.insert.toString() && rr.lineWrapping && (sr && (sr = pr.m.single(sr.main.anchor - 1, sr.main.head - 1)), tr = {
          from: Cr.from,
          to: Cr.to,
          insert: pr.K.of([" "])
        }), tr) return Cp(rr, tr, sr, br);
      if (sr && !kp(sr, Cr)) {
        let Lr = !1,
          tr = "select";
        return rr.inputState.lastSelectionTime > Date.now() - 50 && ("select" == rr.inputState.lastSelectionOrigin && (Lr = !0), tr = rr.inputState.lastSelectionOrigin, "select.pointer" == tr && (sr = ht(Kr.facet(pt).map((Lr => Lr(rr))), sr))), rr.dispatch({
          selection: sr,
          scrollIntoView: Lr,
          userEvent: tr
        }), !0
      }
      return !1
    }

    function Cp(rr, Lr, tr) {
      let sr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1;
      if (cr.ios && rr.inputState.flushIOSKey(Lr)) return !0;
      let Kr = rr.state.selection.main;
      if (cr.android && (Lr.to == Kr.to && (Lr.from == Kr.from || Lr.from == Kr.from - 1 && " " == rr.state.sliceDoc(Lr.from, Kr.from)) && 1 == Lr.insert.length && 2 == Lr.insert.lines && sL(rr.contentDOM, "Enter", 13) || (Lr.from == Kr.from - 1 && Lr.to == Kr.to && 0 == Lr.insert.length || 8 == sr && Lr.insert.length < Lr.to - Lr.from && Lr.to > Kr.head) && sL(rr.contentDOM, "Backspace", 8) || Lr.from == Kr.from && Lr.to == Kr.to + 1 && 0 == Lr.insert.length && sL(rr.contentDOM, "Delete", 46))) return !0;
      let Cr, br = Lr.insert.toString();
      rr.inputState.composing >= 0 && rr.inputState.composing++;
      let kr = () => Cr || (Cr = function(rr, Lr, tr) {
        let sr, Kr = rr.state,
          Cr = Kr.selection.main,
          br = -1;
        if (Lr.from == Lr.to && Lr.from < Cr.from || Lr.from > Cr.to) {
          let tr = Lr.from < Cr.from ? -1 : 1,
            pr = tr < 0 ? Cr.from : Cr.to,
            sr = Mt(Kr.facet(pt).map((Lr => Lr(rr))), pr, tr);
          Lr.from == sr && (br = sr)
        }
        if (br > -1) sr = {
          changes: Lr,
          selection: pr.m.cursor(Lr.from + Lr.insert.length, -1)
        };
        else if (Lr.from >= Cr.from && Lr.to <= Cr.to && Lr.to - Lr.from >= (Cr.to - Cr.from) / 3 && (!tr || tr.main.empty && tr.main.from == Lr.from + Lr.insert.length) && rr.inputState.composing < 0) {
          let tr = Cr.from < Lr.from ? Kr.sliceDoc(Cr.from, Lr.from) : "",
            pr = Cr.to > Lr.to ? Kr.sliceDoc(Lr.to, Cr.to) : "";
          sr = Kr.replaceSelection(rr.state.toText(tr + Lr.insert.sliceString(0, void 0, rr.state.lineBreak) + pr))
        } else {
          let br = Kr.changes(Lr),
            kr = tr && tr.main.to <= br.newLength ? tr.main : void 0;
          if (Kr.selection.Ye.length > 1 && (rr.inputState.composing >= 0 || rr.inputState.compositionPendingChange) && Lr.to <= Cr.to + 10 && Lr.to >= Cr.to - 10) {
            let Sr, Rr = rr.state.sliceDoc(Lr.from, Lr.to),
              Nr = tr && ot(rr, tr.main.head);
            if (Nr) {
              let rr = Lr.insert.length - (Lr.to - Lr.from);
              Sr = {
                from: Nr.from,
                to: Nr.to - rr
              }
            } else Sr = rr.state.doc.lineAt(Cr.head);
            let yr = Cr.to - Lr.to;
            sr = Kr.changeByRange((tr => {
              if (tr.from == Cr.from && tr.to == Cr.to) return {
                changes: br,
                range: kr || tr.map(br)
              };
              let sr = tr.to - yr,
                Nr = sr - Rr.length;
              if (rr.state.sliceDoc(Nr, sr) != Rr || sr >= Sr.from && Nr <= Sr.to) return {
                range: tr
              };
              let qr = Kr.changes({
                  from: Nr,
                  to: sr,
                  insert: Lr.insert
                }),
                Br = tr.to - Cr.to;
              return {
                changes: qr,
                range: kr ? pr.m.range(Math.max(0, kr.anchor + Br), Math.max(0, kr.head + Br)) : tr.map(qr)
              }
            }))
          } else sr = {
            changes: br,
            selection: kr && Kr.selection.replaceRange(kr)
          }
        }
        let kr = "input.type";
        (rr.composing || rr.inputState.compositionPendingChange && rr.inputState.compositionEndedAt > Date.now() - 50) && (rr.inputState.compositionPendingChange = !1, kr += ".compose", rr.inputState.compositionFirstChange && (kr += ".start", rr.inputState.compositionFirstChange = !1));
        return Kr.update(sr, {
          userEvent: kr,
          scrollIntoView: !0
        })
      }(rr, Lr, tr));
      return rr.state.facet(TL).some((tr => tr(rr, Lr.from, Lr.to, br, kr))) || rr.dispatch(kr()), !0
    }

    function bp(rr, Lr, tr, pr) {
      let sr = Math.min(rr.length, Lr.length),
        Kr = 0;
      for (; Kr < sr && rr.charCodeAt(Kr) == Lr.charCodeAt(Kr);) Kr++;
      if (Kr == sr && rr.length == Lr.length) return null;
      let Cr = rr.length,
        br = Lr.length;
      for (; Cr > 0 && br > 0 && rr.charCodeAt(Cr - 1) == Lr.charCodeAt(br - 1);) Cr--, br--;
      if ("end" == pr) {
        tr -= Cr + Math.max(0, Kr - Math.min(Cr, br)) - Kr
      }
      if (Cr < Kr && rr.length < Lr.length) {
        Kr -= tr <= Kr && tr >= Cr ? Kr - tr : 0, br = Kr + (br - Cr), Cr = Kr
      } else if (br < Kr) {
        Kr -= tr <= Kr && tr >= br ? Kr - tr : 0, Cr = Kr + (Cr - br), br = Kr
      }
      return {
        from: Kr,
        toA: Cr,
        toB: br
      }
    }

    function kp(rr, Lr) {
      return Lr.head == rr.main.head && Lr.anchor == rr.main.anchor
    }
    class Sp {
      setSelectionOrigin(rr) {
        this.lastSelectionOrigin = rr, this.lastSelectionTime = Date.now()
      }
      constructor(rr) {
        this.view = rr, this.lastKeyCode = 0, this.lastKeyTime = 0, this.lastTouchTime = 0, this.lastTouchX = 0, this.lastTouchY = 0, this.lastFocusTime = 0, this.lastScrollTop = 0, this.lastScrollLeft = 0, this.lastWheelEvent = 0, this.pendingIOSKey = void 0, this.tabFocusMode = -1, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastContextMenu = 0, this.scrollHandlers = [], this.handlers = Object.create(null), this.composing = -1, this.compositionFirstChange = null, this.compositionEndedAt = 0, this.compositionPendingKey = !1, this.compositionPendingChange = !1, this.insertingText = "", this.insertingTextAt = 0, this.mouseSelection = null, this.draggedContent = null, this.handleEvent = this.handleEvent.bind(this), this.notifiedFocused = rr.hasFocus, cr.safari && rr.contentDOM.addEventListener("input", (() => null)), cr.gecko && function(rr) {
          Tp.has(rr) || (Tp.add(rr), rr.addEventListener("copy", (() => {})), rr.addEventListener("cut", (() => {})))
        }(rr.contentDOM.ownerDocument)
      }
      handleEvent(rr) {
        (function(rr, Lr) {
          if (!Lr.bubbles) return !0;
          if (Lr.defaultPrevented) return !1;
          for (let tr, pr = Lr.target; pr != rr.contentDOM; pr = pr.parentNode)
            if (!pr || 11 == pr.nodeType || (tr = yt.get(pr)) && tr.isWidget() && !tr.isHidden && tr.widget.ignoreEvent(Lr)) return !1;
          return !0
        })(this.view, rr) && !this.ignoreDuringComposition(rr) && ("keydown" == rr.type && this.keydown(rr) || (0 != this.view.updateState ? Promise.resolve().then((() => this.runHandlers(rr.type, rr))) : this.runHandlers(rr.type, rr)))
      }
      runHandlers(rr, Lr) {
        let tr = this.handlers[rr];
        if (tr) {
          for (let rr of tr.observers) rr(this.view, Lr);
          for (let rr of tr.handlers) {
            if (Lr.defaultPrevented) break;
            if (rr(this.view, Lr)) {
              Lr.preventDefault();
              break
            }
          }
        }
      }
      ensureHandlers(rr) {
        let Lr = Np(rr),
          tr = this.handlers,
          pr = this.view.contentDOM;
        for (let sr in Lr)
          if ("scroll" != sr) {
            let rr = !Lr[sr].handlers.length,
              Kr = tr[sr];
            Kr && rr != !Kr.handlers.length && (pr.removeEventListener(sr, this.handleEvent), Kr = null), Kr || pr.addEventListener(sr, this.handleEvent, {
              passive: rr
            })
          } for (let sr in tr) "scroll" == sr || Lr[sr] || pr.removeEventListener(sr, this.handleEvent);
        this.handlers = Lr
      }
      keydown(rr) {
        if (this.lastKeyCode = rr.keyCode, this.lastKeyTime = Date.now(), 9 == rr.keyCode && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
        if (this.tabFocusMode > 0 && 27 != rr.keyCode && Bp.indexOf(rr.keyCode) < 0 && (this.tabFocusMode = -1), cr.android && cr.chrome && !rr.synthetic && (13 == rr.keyCode || 8 == rr.keyCode)) return this.view.observer.delayAndroidKey(rr.key, rr.keyCode), !0;
        let Lr;
        return !cr.ios || rr.synthetic || rr.altKey || rr.metaKey || rr.shiftKey || !((Lr = yp.find((Lr => Lr.keyCode == rr.keyCode))) && !rr.ctrlKey || qp.indexOf(rr.key) > -1 && rr.ctrlKey) ? (229 != rr.keyCode && this.view.observer.forceFlush(), !1) : (this.pendingIOSKey = Lr || rr, setTimeout((() => this.flushIOSKey()), 250), !0)
      }
      flushIOSKey(rr) {
        let Lr = this.pendingIOSKey;
        return !!Lr && (!("Enter" == Lr.key && rr && rr.from < rr.to && /^\S+$/.test(rr.insert.toString())) && (this.pendingIOSKey = void 0, sL(this.view.contentDOM, Lr.key, Lr.keyCode, Lr instanceof KeyboardEvent ? Lr : void 0)))
      }
      ignoreDuringComposition(rr) {
        return !(!/^key/.test(rr.type) || rr.synthetic) && (this.composing > 0 || !!(cr.safari && !cr.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100) && (this.compositionPendingKey = !1, !0))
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

    function Rp(rr, Lr) {
      return (tr, pr) => {
        try {
          return Lr.call(rr, pr, tr)
        } catch (sr) {
          ML(tr.state, sr)
        }
      }
    }

    function Np(rr) {
      let Lr = Object.create(null);

      function tr(rr) {
        return Lr[rr] || (Lr[rr] = {
          observers: [],
          handlers: []
        })
      }
      for (let pr of rr) {
        let rr = pr.spec,
          Lr = rr && rr.plugin.domEventHandlers,
          sr = rr && rr.plugin.domEventObservers;
        if (Lr)
          for (let Kr in Lr) {
            let rr = Lr[Kr];
            rr && tr(Kr).handlers.push(Rp(pr.value, rr))
          }
        if (sr)
          for (let Kr in sr) {
            let rr = sr[Kr];
            rr && tr(Kr).observers.push(Rp(pr.value, rr))
          }
      }
      for (let pr in Zp) tr(pr).handlers.push(Zp[pr]);
      for (let pr in vp) tr(pr).observers.push(vp[pr]);
      return Lr
    }
    const yp = [{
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
      qp = "dthko",
      Bp = [16, 17, 18, 20, 91, 92, 224, 225];

    function ap(rr) {
      return .7 * Math.max(0, rr) + 8
    }
    class ep {
      constructor(rr, Lr, tr, sr) {
        this.view = rr, this.startEvent = Lr, this.style = tr, this.mustSelect = sr, this.scrollSpeed = {
          x: 0,
          y: 0
        }, this.scrolling = -1, this.lastEvent = Lr, this.scrollParents = zr(rr.contentDOM), this.atoms = rr.state.facet(pt).map((Lr => Lr(rr)));
        let Kr = rr.contentDOM.ownerDocument;
        Kr.addEventListener("mousemove", this.move = this.move.bind(this)), Kr.addEventListener("mouseup", this.up = this.up.bind(this)), this.extend = Lr.shiftKey, this.multiple = rr.state.facet(pr.n.allowMultipleSelections) && function(rr, Lr) {
          let tr = rr.state.facet(YL);
          return tr.length ? tr[0](Lr) : cr.mac ? Lr.metaKey : Lr.ctrlKey
        }(rr, Lr), this.dragging = !(! function(rr, Lr) {
          let {
            main: tr
          } = rr.state.selection;
          if (tr.empty) return !1;
          let pr = or(rr.root);
          if (!pr || 0 == pr.rangeCount) return !0;
          let sr = pr.getRangeAt(0).getClientRects();
          for (let Kr = 0; Kr < sr.length; Kr++) {
            let rr = sr[Kr];
            if (rr.left <= Lr.clientX && rr.right >= Lr.clientX && rr.top <= Lr.clientY && rr.bottom >= Lr.clientY) return !0
          }
          return !1
        }(rr, Lr) || 1 != Ep(Lr)) && null
      }
      start(rr) {
        !1 === this.dragging && this.select(rr)
      }
      move(rr) {
        if (0 == rr.buttons) return this.destroy();
        if (this.dragging || null == this.dragging && (Lr = this.startEvent, tr = rr, Math.max(Math.abs(Lr.clientX - tr.clientX), Math.abs(Lr.clientY - tr.clientY)) < 10)) return;
        var Lr, tr;
        this.select(this.lastEvent = rr);
        let pr = 0,
          sr = 0,
          Kr = 0,
          Cr = 0,
          br = this.view.win.innerWidth,
          kr = this.view.win.innerHeight;
        this.scrollParents.x && ({
          left: Kr,
          right: br
        } = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({
          top: Cr,
          bottom: kr
        } = this.scrollParents.y.getBoundingClientRect());
        let Sr = bt(this.view);
        rr.clientX - Sr.left <= Kr + 6 ? pr = -ap(Kr - rr.clientX) : rr.clientX + Sr.right >= br - 6 && (pr = ap(rr.clientX - br)), rr.clientY - Sr.top <= Cr + 6 ? sr = -ap(Cr - rr.clientY) : rr.clientY + Sr.bottom >= kr - 6 && (sr = ap(rr.clientY - kr)), this.setScrollSpeed(pr, sr)
      }
      up(rr) {
        null == this.dragging && this.select(this.lastEvent), this.dragging || rr.preventDefault(), this.destroy()
      }
      destroy() {
        this.setScrollSpeed(0, 0);
        let rr = this.view.contentDOM.ownerDocument;
        rr.removeEventListener("mousemove", this.move), rr.removeEventListener("mouseup", this.up), this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null
      }
      setScrollSpeed(rr, Lr) {
        this.scrollSpeed = {
          x: rr,
          y: Lr
        }, rr || Lr ? this.scrolling < 0 && (this.scrolling = setInterval((() => this.scroll()), 50)) : this.scrolling > -1 && (clearInterval(this.scrolling), this.scrolling = -1)
      }
      scroll() {
        let {
          x: rr,
          y: Lr
        } = this.scrollSpeed;
        rr && this.scrollParents.x && (this.scrollParents.x.scrollLeft += rr, rr = 0), Lr && this.scrollParents.y && (this.scrollParents.y.scrollTop += Lr, Lr = 0), (rr || Lr) && this.view.win.scrollBy(rr, Lr), !1 === this.dragging && this.select(this.lastEvent)
      }
      select(rr) {
        let {
          view: Lr
        } = this, tr = ht(this.atoms, this.style.get(rr, this.extend, this.multiple));
        !this.mustSelect && tr.eq(Lr.state.selection, !1 === this.dragging) || this.view.dispatch({
          selection: tr,
          userEvent: "select.pointer"
        }), this.mustSelect = !1
      }
      update(rr) {
        rr.transactions.some((rr => rr.isUserEvent("input.type"))) ? this.destroy() : this.style.update(rr) && setTimeout((() => this.select(this.lastEvent)), 20)
      }
    }
    const Zp = Object.create(null),
      vp = Object.create(null),
      wp = cr.ie && cr.ie_version < 15 || cr.ios && cr.webkit_version < 604;

    function xp(rr, Lr, tr) {
      for (let pr of rr.facet(Lr)) tr = pr(tr, rr);
      return tr
    }

    function jp(rr, Lr) {
      Lr = xp(rr.state, WL, Lr);
      let tr, {
          state: sr
        } = rr,
        Kr = 1,
        Cr = sr.toText(Lr),
        br = Cr.lines == sr.selection.Ye.length;
      if (null != Fp && sr.selection.Ye.every((rr => rr.empty)) && Fp == Cr.toString()) {
        let rr = -1;
        tr = sr.changeByRange((tr => {
          let kr = sr.doc.lineAt(tr.from);
          if (kr.from == rr) return {
            range: tr
          };
          rr = kr.from;
          let Sr = sr.toText((br ? Cr.line(Kr++).text : Lr) + sr.lineBreak);
          return {
            changes: {
              from: kr.from,
              insert: Sr
            },
            range: pr.m.cursor(tr.from + Sr.length)
          }
        }))
      } else tr = br ? sr.changeByRange((rr => {
        let Lr = Cr.line(Kr++);
        return {
          changes: {
            from: rr.from,
            to: rr.to,
            insert: Lr.text
          },
          range: pr.m.cursor(rr.from + Lr.length)
        }
      })) : sr.replaceSelection(Cr);
      rr.dispatch(tr, {
        userEvent: "input.paste",
        scrollIntoView: !0
      })
    }

    function gp(rr, Lr, tr, sr) {
      if (1 == sr) return pr.m.cursor(Lr, tr);
      if (2 == sr) return function(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          sr = rr.charCategorizer(Lr),
          Kr = rr.doc.lineAt(Lr),
          Cr = Lr - Kr.from;
        if (0 == Kr.length) return pr.m.cursor(Lr);
        0 == Cr ? tr = 1 : Cr == Kr.length && (tr = -1);
        let br = Cr,
          kr = Cr;
        tr < 0 ? br = (0, pr.Z)(Kr.text, Cr, !1) : kr = (0, pr.Z)(Kr.text, Cr);
        let Sr = sr(Kr.text.slice(br, kr));
        for (; br > 0;) {
          let rr = (0, pr.Z)(Kr.text, br, !1);
          if (sr(Kr.text.slice(rr, br)) != Sr) break;
          br = rr
        }
        for (; kr < Kr.length;) {
          let rr = (0, pr.Z)(Kr.text, kr);
          if (sr(Kr.text.slice(kr, rr)) != Sr) break;
          kr = rr
        }
        return pr.m.range(br + Kr.from, kr + Kr.from)
      }(rr.state, Lr, tr);
      {
        let sr = rr.docView.lineAt(Lr, tr),
          Kr = rr.state.doc.lineAt(sr ? sr.posAtEnd : Lr),
          Cr = sr ? sr.posAtStart : Kr.from,
          br = sr ? sr.posAtEnd : Kr.to;
        return br < rr.state.doc.length && br == Kr.to && br++, pr.m.range(Cr, br)
      }
    }
    vp.scroll = rr => {
      rr.inputState.lastScrollTop = rr.scrollDOM.scrollTop, rr.inputState.lastScrollLeft = rr.scrollDOM.scrollLeft
    }, vp.wheel = vp.mousewheel = rr => {
      rr.inputState.lastWheelEvent = Date.now()
    }, Zp.keydown = (rr, Lr) => (rr.inputState.setSelectionOrigin("select"), 27 == Lr.keyCode && 0 != rr.inputState.tabFocusMode && (rr.inputState.tabFocusMode = Date.now() + 2e3), !1), vp.touchstart = (rr, Lr) => {
      let tr = rr.inputState,
        pr = Lr.targetTouches[0];
      tr.lastTouchTime = Date.now(), pr && (tr.lastTouchX = pr.clientX, tr.lastTouchY = pr.clientY), tr.setSelectionOrigin("select.pointer")
    }, vp.touchmove = rr => {
      rr.inputState.setSelectionOrigin("select.pointer")
    }, Zp.mousedown = (rr, Lr) => {
      if (rr.observer.flush(), rr.inputState.lastTouchTime > Date.now() - 2e3) return !1;
      let tr = null;
      for (let pr of rr.state.facet(iL))
        if (tr = pr(rr, Lr), tr) break;
      if (tr || 0 != Lr.button || (tr = function(rr, Lr) {
          let tr = rr.posAndSideAtCoords({
              x: Lr.clientX,
              y: Lr.clientY
            }, !1),
            sr = Ep(Lr),
            Kr = rr.state.selection;
          return {
            update(rr) {
              rr.docChanged && (tr.pos = rr.changes.mapPos(tr.pos), Kr = Kr.map(rr.changes))
            },
            get(Lr, Cr, br) {
              let kr, Sr = rr.posAndSideAtCoords({
                  x: Lr.clientX,
                  y: Lr.clientY
                }, !1),
                Rr = gp(rr, Sr.pos, Sr.assoc, sr);
              if (tr.pos != Sr.pos && !Cr) {
                let Lr = gp(rr, tr.pos, tr.assoc, sr),
                  Kr = Math.min(Lr.from, Rr.from),
                  Cr = Math.max(Lr.to, Rr.to);
                Rr = Kr < Rr.from ? pr.m.range(Kr, Cr, Rr.assoc) : pr.m.range(Cr, Kr, Rr.assoc)
              }
              return Cr ? Kr.replaceRange(Kr.main.extend(Rr.from, Rr.to, Rr.assoc)) : br && 1 == sr && Kr.Ye.length > 1 && (kr = function(rr, Lr) {
                for (let tr = 0; tr < rr.Ye.length; tr++) {
                  let {
                    from: sr,
                    to: Kr
                  } = rr.Ye[tr];
                  if (sr <= Lr && Kr >= Lr) return pr.m.create(rr.Ye.slice(0, tr).concat(rr.Ye.slice(tr + 1)), rr.mainIndex == tr ? 0 : rr.mainIndex - (rr.mainIndex > tr ? 1 : 0))
                }
                return null
              }(Kr, Sr.pos)) ? kr : br ? Kr.addRange(Rr) : pr.m.create([Rr])
            }
          }
        }(rr, Lr)), tr) {
        let pr = !rr.hasFocus;
        rr.inputState.startMouseSelection(new ep(rr, Lr, tr, pr)), pr && rr.observer.ignore((() => {
          tL(rr.contentDOM);
          let Lr = rr.root.activeElement;
          Lr && !Lr.contains(rr.contentDOM) && Lr.blur()
        }));
        let sr = rr.inputState.mouseSelection;
        if (sr) return sr.start(Lr), !1 === sr.dragging
      } else rr.inputState.setSelectionOrigin("select.pointer");
      return !1
    };
    const cp = cr.ie && cr.ie_version <= 11;
    let lp = null,
      fp = 0,
      Hp = 0;

    function Ep(rr) {
      if (!cp) return rr.detail;
      let Lr = lp,
        tr = Hp;
      return lp = rr, Hp = Date.now(), fp = !Lr || tr > Date.now() - 400 && Math.abs(Lr.clientX - rr.clientX) < 2 && Math.abs(Lr.clientY - rr.clientY) < 2 ? (fp + 1) % 3 : 1
    }

    function Yp(rr, Lr, tr, pr) {
      if (!(tr = xp(rr.state, WL, tr))) return;
      let sr = rr.posAtCoords({
          x: Lr.clientX,
          y: Lr.clientY
        }, !1),
        {
          draggedContent: Kr
        } = rr.inputState,
        Cr = pr && Kr && function(rr, Lr) {
          let tr = rr.state.facet(FL);
          return tr.length ? tr[0](Lr) : cr.mac ? !Lr.altKey : !Lr.ctrlKey
        }(rr, Lr) ? {
          from: Kr.from,
          to: Kr.to
        } : null,
        br = {
          from: sr,
          insert: tr
        },
        kr = rr.state.changes(Cr ? [Cr, br] : br);
      rr.focus(), rr.dispatch({
        changes: kr,
        selection: {
          anchor: kr.mapPos(sr, -1),
          head: kr.mapPos(sr, 1)
        },
        userEvent: Cr ? "move.drop" : "input.drop"
      }), rr.inputState.draggedContent = null
    }
    Zp.dragstart = (rr, Lr) => {
      let {
        selection: {
          main: tr
        }
      } = rr.state;
      if (Lr.target.draggable) {
        let sr = rr.docView.tile.nearest(Lr.target);
        if (sr && sr.isWidget()) {
          let rr = sr.posAtStart,
            Lr = rr + sr.length;
          (rr >= tr.to || Lr <= tr.from) && (tr = pr.m.range(rr, Lr))
        }
      }
      let {
        inputState: sr
      } = rr;
      return sr.mouseSelection && (sr.mouseSelection.dragging = !0), sr.draggedContent = tr, Lr.dataTransfer && (Lr.dataTransfer.setData("Text", xp(rr.state, PL, rr.state.sliceDoc(tr.from, tr.to))), Lr.dataTransfer.effectAllowed = "copyMove"), !1
    }, Zp.dragend = rr => (rr.inputState.draggedContent = null, !1), Zp.drop = (rr, Lr) => {
      if (!Lr.dataTransfer) return !1;
      if (rr.state.readOnly) return !0;
      let tr = Lr.dataTransfer.files;
      if (tr && tr.length) {
        let pr = Array(tr.length),
          sr = 0,
          Kr = () => {
            ++sr == tr.length && Yp(rr, Lr, pr.filter((rr => null != rr)).join(rr.state.lineBreak), !1)
          };
        for (let rr = 0; rr < tr.length; rr++) {
          let Lr = new FileReader;
          Lr.onerror = Kr, Lr.onload = () => {
            /[\x00-\x08\x0e-\x1f]{2}/.test(Lr.result) || (pr[rr] = Lr.result), Kr()
          }, Lr.readAsText(tr[rr])
        }
        return !0
      } {
        let tr = Lr.dataTransfer.getData("Text");
        if (tr) return Yp(rr, Lr, tr, !0), !0
      }
      return !1
    }, Zp.paste = (rr, Lr) => {
      if (rr.state.readOnly) return !0;
      rr.observer.flush();
      let tr = wp ? null : Lr.clipboardData;
      return tr ? (jp(rr, tr.getData("text/plain") || tr.getData("text/uri-list")), !0) : (function(rr) {
        let Lr = rr.dom.parentNode;
        if (!Lr) return;
        let tr = Lr.appendChild(document.createElement("textarea"));
        tr.style.cssText = "position: fixed; left: -10000px; top: 10px", tr.focus(), setTimeout((() => {
          rr.focus(), tr.remove(), jp(rr, tr.value)
        }), 50)
      }(rr), !1)
    };
    let Fp = null;
    Zp.copy = Zp.cut = (rr, Lr) => {
      if (!Ar(rr.contentDOM, rr.observer.selectionRange)) return !1;
      let {
        text: tr,
        Ye: pr,
        linewise: sr
      } = function(rr) {
        let Lr = [],
          tr = [],
          pr = !1;
        for (let sr of rr.selection.Ye) sr.empty || (Lr.push(rr.sliceDoc(sr.from, sr.to)), tr.push(sr));
        if (!Lr.length) {
          let sr = -1;
          for (let {
              from: pr
            }
            of rr.selection.Ye) {
            let Kr = rr.doc.lineAt(pr);
            Kr.number > sr && (Lr.push(Kr.text), tr.push({
              from: Kr.from,
              to: Math.min(rr.doc.length, Kr.to + 1)
            })), sr = Kr.number
          }
          pr = !0
        }
        return {
          text: xp(rr, PL, Lr.join(rr.lineBreak)),
          Ye: tr,
          linewise: pr
        }
      }(rr.state);
      if (!tr && !sr) return !1;
      Fp = sr ? tr : null, "cut" != Lr.type || rr.state.readOnly || rr.dispatch({
        changes: pr,
        scrollIntoView: !0,
        userEvent: "delete.cut"
      });
      let Kr = wp ? null : Lr.clipboardData;
      return Kr ? (Kr.clearData(), Kr.setData("text/plain", tr), !0) : (function(rr, Lr) {
        let tr = rr.dom.parentNode;
        if (!tr) return;
        let pr = tr.appendChild(document.createElement("textarea"));
        pr.style.cssText = "position: fixed; left: -10000px; top: 10px", pr.value = Lr, pr.focus(), pr.selectionEnd = Lr.length, pr.selectionStart = 0, setTimeout((() => {
          pr.remove(), rr.focus()
        }), 50)
      }(rr, tr), !1)
    };
    const ip = pr.d.define();

    function np(rr, Lr) {
      let tr = [];
      for (let pr of rr.facet(JL)) {
        let sr = pr(rr, Lr);
        sr && tr.push(sr)
      }
      return tr.length ? rr.update({
        effects: tr,
        annotations: ip.of(!0)
      }) : null
    }

    function Dp(rr) {
      setTimeout((() => {
        let Lr = rr.hasFocus;
        if (Lr != rr.inputState.notifiedFocused) {
          let tr = np(rr.state, Lr);
          tr ? rr.dispatch(tr) : rr.update([])
        }
      }), 10)
    }
    vp.focus = rr => {
      rr.inputState.lastFocusTime = Date.now(), rr.scrollDOM.scrollTop || !rr.inputState.lastScrollTop && !rr.inputState.lastScrollLeft || (rr.scrollDOM.scrollTop = rr.inputState.lastScrollTop, rr.scrollDOM.scrollLeft = rr.inputState.lastScrollLeft), Dp(rr)
    }, vp.blur = rr => {
      rr.observer.clearSelectionRange(), Dp(rr)
    }, vp.compositionstart = vp.compositionupdate = rr => {
      rr.observer.editContext || (null == rr.inputState.compositionFirstChange && (rr.inputState.compositionFirstChange = !0), rr.inputState.composing < 0 && (rr.inputState.composing = 0))
    }, vp.compositionend = rr => {
      rr.observer.editContext || (rr.inputState.composing = -1, rr.inputState.compositionEndedAt = Date.now(), rr.inputState.compositionPendingKey = !0, rr.inputState.compositionPendingChange = rr.observer.pendingRecords().length > 0, rr.inputState.compositionFirstChange = null, cr.chrome && cr.android ? rr.observer.flushSoon() : rr.inputState.compositionPendingChange ? Promise.resolve().then((() => rr.observer.flush())) : setTimeout((() => {
        rr.inputState.composing < 0 && rr.docView.hasComposition && rr.update([])
      }), 50))
    }, vp.contextmenu = rr => {
      rr.inputState.lastContextMenu = Date.now()
    }, Zp.beforeinput = (rr, Lr) => {
      var tr, pr;
      if ("insertText" != Lr.inputType && "insertCompositionText" != Lr.inputType || (rr.inputState.insertingText = Lr.data, rr.inputState.insertingTextAt = Date.now()), "insertReplacementText" == Lr.inputType && rr.observer.editContext) {
        let pr = null === (tr = Lr.dataTransfer) || void 0 === tr ? void 0 : tr.getData("text/plain"),
          sr = Lr.getTargetRanges();
        if (pr && sr.length) {
          let Lr = sr[0],
            tr = rr.posAtDOM(Lr.startContainer, Lr.startOffset),
            Kr = rr.posAtDOM(Lr.endContainer, Lr.endOffset);
          return Cp(rr, {
            from: tr,
            to: Kr,
            insert: rr.state.toText(pr)
          }, null), !0
        }
      }
      let sr;
      if (cr.chrome && cr.android && (sr = yp.find((rr => rr.inputType == Lr.inputType))) && (rr.observer.delayAndroidKey(sr.key, sr.keyCode), "Backspace" == sr.key || "Delete" == sr.key)) {
        let Lr = (null === (pr = window.visualViewport) || void 0 === pr ? void 0 : pr.height) || 0;
        setTimeout((() => {
          var tr;
          ((null === (tr = window.visualViewport) || void 0 === tr ? void 0 : tr.height) || 0) > Lr + 10 && rr.hasFocus && (rr.contentDOM.blur(), rr.focus())
        }), 100)
      }
      return cr.ios && "deleteContentForward" == Lr.inputType && rr.observer.flushSoon(), cr.safari && "insertText" == Lr.inputType && rr.inputState.composing >= 0 && setTimeout((() => vp.compositionend(rr, Lr)), 20), !1
    };
    const Tp = new Set;
    const Jp = ["pre-wrap", "normal", "pre-line", "break-spaces"];
    let Wp = !1;

    function Pp() {
      Wp = !1
    }
    class op {
      constructor(rr) {
        this.lineWrapping = rr, this.doc = pr.K.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
      }
      heightForGap(rr, Lr) {
        let tr = this.doc.lineAt(Lr).number - this.doc.lineAt(rr).number + 1;
        return this.lineWrapping && (tr += Math.max(0, Math.ceil((Lr - rr - tr * this.lineLength * .5) / this.lineLength))), this.lineHeight * tr
      }
      heightForLine(rr) {
        if (!this.lineWrapping) return this.lineHeight;
        return (1 + Math.max(0, Math.ceil((rr - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight
      }
      setDoc(rr) {
        return this.doc = rr, this
      }
      mustRefreshForWrapping(rr) {
        return Jp.indexOf(rr) > -1 != this.lineWrapping
      }
      mustRefreshForHeights(rr) {
        let Lr = !1;
        for (let tr = 0; tr < rr.length; tr++) {
          let pr = rr[tr];
          pr < 0 ? tr++ : this.heightSamples[Math.floor(10 * pr)] || (Lr = !0, this.heightSamples[Math.floor(10 * pr)] = !0)
        }
        return Lr
      }
      refresh(rr, Lr, tr, pr, sr, Kr) {
        let Cr = Jp.indexOf(rr) > -1,
          br = Math.abs(Lr - this.lineHeight) > .3 || this.lineWrapping != Cr || Math.abs(tr - this.charWidth) > .1;
        if (this.lineWrapping = Cr, this.lineHeight = Lr, this.charWidth = tr, this.textHeight = pr, this.lineLength = sr, br) {
          this.heightSamples = {};
          for (let rr = 0; rr < Kr.length; rr++) {
            let Lr = Kr[rr];
            Lr < 0 ? rr++ : this.heightSamples[Math.floor(10 * Lr)] = !0
          }
        }
        return br
      }
    }
    class Op {
      constructor(rr, Lr) {
        this.from = rr, this.heights = Lr, this.index = 0
      }
      get more() {
        return this.index < this.heights.length
      }
    }
    class Ap {
      constructor(rr, Lr, tr, pr, sr) {
        this.from = rr, this.length = Lr, this.top = tr, this.height = pr, this._content = sr
      }
      get type() {
        return "number" == typeof this._content ? Fr.Text : Array.isArray(this._content) ? this._content : this._content.type
      }
      get to() {
        return this.from + this.length
      }
      get bottom() {
        return this.top + this.height
      }
      get widget() {
        return this._content instanceof Tr ? this._content.widget : null
      }
      get widgetLineBreaks() {
        return "number" == typeof this._content ? this._content : 0
      }
      join(rr) {
        let Lr = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(rr._content) ? rr._content : [rr]);
        return new Ap(this.from, this.length + rr.length, this.top, this.height + rr.height, Lr)
      }
    }
    var dp = function(rr) {
      return rr[rr.ByPos = 0] = "ByPos", rr[rr.ByHeight = 1] = "ByHeight", rr[rr.ByPosNoHeight = 2] = "ByPosNoHeight", rr
    }(dp || (dp = {}));
    const Ip = .001;
    class Xp {
      constructor(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.length = rr, this.height = Lr, this.flags = tr
      }
      get outdated() {
        return (2 & this.flags) > 0
      }
      set outdated(rr) {
        this.flags = (rr ? 2 : 0) | -3 & this.flags
      }
      setHeight(rr) {
        this.height != rr && (Math.abs(this.height - rr) > Ip && (Wp = !0), this.height = rr)
      }
      replace(rr, Lr, tr) {
        return Xp.of(tr)
      }
      decomposeLeft(rr, Lr) {
        Lr.push(this)
      }
      decomposeRight(rr, Lr) {
        Lr.push(this)
      }
      applyChanges(rr, Lr, tr, pr) {
        let sr = this,
          Kr = tr.doc;
        for (let Cr = pr.length - 1; Cr >= 0; Cr--) {
          let {
            fromA: br,
            toA: kr,
            fromB: Sr,
            toB: Rr
          } = pr[Cr], Nr = sr.lineAt(br, dp.ByPosNoHeight, tr.setDoc(Lr), 0, 0), yr = Nr.to >= kr ? Nr : sr.lineAt(kr, dp.ByPosNoHeight, tr, 0, 0);
          for (Rr += yr.to - kr, kr = yr.to; Cr > 0 && Nr.from <= pr[Cr - 1].toA;) br = pr[Cr - 1].fromA, Sr = pr[Cr - 1].fromB, Cr--, br < Nr.from && (Nr = sr.lineAt(br, dp.ByPosNoHeight, tr, 0, 0));
          Sr += Nr.from - br, br = Nr.from;
          let qr = Up.build(tr.setDoc(Kr), rr, Sr, Rr);
          sr = Mp(sr, sr.replace(br, kr, qr))
        }
        return sr.updateHeight(tr, 0)
      }
      static empty() {
        return new Gp(0, 0, 0)
      }
      static of (rr) {
        if (1 == rr.length) return rr[0];
        let Lr = 0,
          tr = rr.length,
          pr = 0,
          sr = 0;
        for (;;)
          if (Lr == tr)
            if (pr > 2 * sr) {
              let sr = rr[Lr - 1];
              sr.break ? rr.splice(--Lr, 1, sr.left, null, sr.right) : rr.splice(--Lr, 1, sr.left, sr.right), tr += 1 + sr.break, pr -= sr.size
            } else {
              if (!(sr > 2 * pr)) break;
              {
                let Lr = rr[tr];
                Lr.break ? rr.splice(tr, 1, Lr.left, null, Lr.right) : rr.splice(tr, 1, Lr.left, Lr.right), tr += 2 + Lr.break, sr -= Lr.size
              }
            }
        else if (pr < sr) {
          let tr = rr[Lr++];
          tr && (pr += tr.size)
        } else {
          let Lr = rr[--tr];
          Lr && (sr += Lr.size)
        }
        let Kr = 0;
        return null == rr[Lr - 1] ? (Kr = 1, Lr--) : null == rr[Lr] && (Kr = 1, tr++), new Vp(Xp.of(rr.slice(0, Lr)), Kr, Xp.of(rr.slice(tr)))
      }
    }

    function Mp(rr, Lr) {
      return rr == Lr ? rr : (rr.constructor != Lr.constructor && (Wp = !0), Lr)
    }
    Xp.prototype.size = 1;
    const hp = ir.replace({});
    class mp extends Xp {
      constructor(rr, Lr, tr) {
        super(rr, Lr), this.deco = tr, this.spaceAbove = 0
      }
      mainBlock(rr, Lr) {
        return new Ap(Lr, this.length, rr + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0)
      }
      blockAt(rr, Lr, tr, pr) {
        return this.spaceAbove && rr < tr + this.spaceAbove ? new Ap(pr, 0, tr, this.spaceAbove, hp) : this.mainBlock(tr, pr)
      }
      lineAt(rr, Lr, tr, pr, sr) {
        let Kr = this.mainBlock(pr, sr);
        return this.spaceAbove ? this.blockAt(0, tr, pr, sr).join(Kr) : Kr
      }
      forEachLine(rr, Lr, tr, pr, sr, Kr) {
        rr <= sr + this.length && Lr >= sr && Kr(this.lineAt(0, dp.ByPos, tr, pr, sr))
      }
      setMeasuredHeight(rr) {
        let Lr = rr.heights[rr.index++];
        Lr < 0 ? (this.spaceAbove = -Lr, Lr = rr.heights[rr.index++]) : this.spaceAbove = 0, this.setHeight(Lr)
      }
      updateHeight(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          tr = arguments.length > 3 ? arguments[3] : void 0;
        return tr && tr.from <= Lr && tr.more && this.setMeasuredHeight(tr), this.outdated = !1, this
      }
      toString() {
        return `block(${this.length})`
      }
    }
    class Gp extends mp {
      constructor(rr, Lr, tr) {
        super(rr, Lr, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = tr
      }
      mainBlock(rr, Lr) {
        return new Ap(Lr, this.length, rr + this.spaceAbove, this.height - this.spaceAbove, this.breaks)
      }
      replace(rr, Lr, tr) {
        let pr = tr[0];
        return 1 == tr.length && (pr instanceof Gp || pr instanceof Qp && 4 & pr.flags) && Math.abs(this.length - pr.length) < 10 ? (pr instanceof Qp ? pr = new Gp(pr.length, this.height, this.spaceAbove) : pr.height = this.height, this.outdated || (pr.outdated = !1), pr) : Xp.of(tr)
      }
      updateHeight(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          pr = arguments.length > 3 ? arguments[3] : void 0;
        return pr && pr.from <= Lr && pr.more ? this.setMeasuredHeight(pr) : (tr || this.outdated) && (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, rr.heightForLine(this.length - this.collapsed)) + this.breaks * rr.lineHeight)), this.outdated = !1, this
      }
      toString() {
        return `line(${this.length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`
      }
    }
    class Qp extends Xp {
      constructor(rr) {
        super(rr, 0)
      }
      heightMetrics(rr, Lr) {
        let tr, pr = rr.doc.lineAt(Lr).number,
          sr = rr.doc.lineAt(Lr + this.length).number,
          Kr = sr - pr + 1,
          Cr = 0;
        if (rr.lineWrapping) {
          let Lr = Math.min(this.height, rr.lineHeight * Kr);
          tr = Lr / Kr, this.length > Kr + 1 && (Cr = (this.height - Lr) / (this.length - Kr - 1))
        } else tr = this.height / Kr;
        return {
          firstLine: pr,
          lastLine: sr,
          perLine: tr,
          perChar: Cr
        }
      }
      blockAt(rr, Lr, tr, pr) {
        let {
          firstLine: sr,
          lastLine: Kr,
          perLine: Cr,
          perChar: br
        } = this.heightMetrics(Lr, pr);
        if (Lr.lineWrapping) {
          let sr = pr + (rr < Lr.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (rr - tr) / this.height)) * this.length)),
            Kr = Lr.doc.lineAt(sr),
            kr = Cr + Kr.length * br,
            Sr = Math.max(tr, rr - kr / 2);
          return new Ap(Kr.from, Kr.length, Sr, kr, 0)
        } {
          let pr = Math.max(0, Math.min(Kr - sr, Math.floor((rr - tr) / Cr))),
            {
              from: br,
              length: kr
            } = Lr.doc.line(sr + pr);
          return new Ap(br, kr, tr + Cr * pr, Cr, 0)
        }
      }
      lineAt(rr, Lr, tr, pr, sr) {
        if (Lr == dp.ByHeight) return this.blockAt(rr, tr, pr, sr);
        if (Lr == dp.ByPosNoHeight) {
          let {
            from: Lr,
            to: pr
          } = tr.doc.lineAt(rr);
          return new Ap(Lr, pr - Lr, 0, 0, 0)
        }
        let {
          firstLine: Kr,
          perLine: Cr,
          perChar: br
        } = this.heightMetrics(tr, sr), kr = tr.doc.lineAt(rr), Sr = Cr + kr.length * br, Rr = kr.number - Kr, Nr = pr + Cr * Rr + br * (kr.from - sr - Rr);
        return new Ap(kr.from, kr.length, Math.max(pr, Math.min(Nr, pr + this.height - Sr)), Sr, 0)
      }
      forEachLine(rr, Lr, tr, pr, sr, Kr) {
        rr = Math.max(rr, sr), Lr = Math.min(Lr, sr + this.length);
        let {
          firstLine: Cr,
          perLine: br,
          perChar: kr
        } = this.heightMetrics(tr, sr);
        for (let Sr = rr, Rr = pr; Sr <= Lr;) {
          let Lr = tr.doc.lineAt(Sr);
          if (Sr == rr) {
            let tr = Lr.number - Cr;
            Rr += br * tr + kr * (rr - sr - tr)
          }
          let pr = br + kr * Lr.length;
          Kr(new Ap(Lr.from, Lr.length, Rr, pr, 0)), Rr += pr, Sr = Lr.to + 1
        }
      }
      replace(rr, Lr, tr) {
        let pr = this.length - Lr;
        if (pr > 0) {
          let rr = tr[tr.length - 1];
          rr instanceof Qp ? tr[tr.length - 1] = new Qp(rr.length + pr) : tr.push(null, new Qp(pr - 1))
        }
        if (rr > 0) {
          let Lr = tr[0];
          Lr instanceof Qp ? tr[0] = new Qp(rr + Lr.length) : tr.unshift(new Qp(rr - 1), null)
        }
        return Xp.of(tr)
      }
      decomposeLeft(rr, Lr) {
        Lr.push(new Qp(rr - 1), null)
      }
      decomposeRight(rr, Lr) {
        Lr.push(null, new Qp(this.length - rr - 1))
      }
      updateHeight(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          pr = arguments.length > 3 ? arguments[3] : void 0,
          sr = Lr + this.length;
        if (pr && pr.from <= Lr + this.length && pr.more) {
          let tr = [],
            Kr = Math.max(Lr, pr.from),
            Cr = -1;
          for (pr.from > Lr && tr.push(new Qp(pr.from - Lr - 1).updateHeight(rr, Lr)); Kr <= sr && pr.more;) {
            let Lr = rr.doc.lineAt(Kr).length;
            tr.length && tr.push(null);
            let sr = pr.heights[pr.index++],
              br = 0;
            sr < 0 && (br = -sr, sr = pr.heights[pr.index++]), -1 == Cr ? Cr = sr : Math.abs(sr - Cr) >= Ip && (Cr = -2);
            let kr = new Gp(Lr, sr, br);
            kr.outdated = !1, tr.push(kr), Kr += Lr + 1
          }
          Kr <= sr && tr.push(null, new Qp(sr - Kr).updateHeight(rr, Kr));
          let br = Xp.of(tr);
          return (Cr < 0 || Math.abs(br.height - this.height) >= Ip || Math.abs(Cr - this.heightMetrics(rr, Lr).perLine) >= Ip) && (Wp = !0), Mp(this, br)
        }
        return (tr || this.outdated) && (this.setHeight(rr.heightForGap(Lr, Lr + this.length)), this.outdated = !1), this
      }
      toString() {
        return `gap(${this.length})`
      }
    }
    class Vp extends Xp {
      constructor(rr, Lr, tr) {
        super(rr.length + Lr + tr.length, rr.height + tr.height, Lr | (rr.outdated || tr.outdated ? 2 : 0)), this.left = rr, this.right = tr, this.size = rr.size + tr.size
      }
      get break() {
        return 1 & this.flags
      }
      blockAt(rr, Lr, tr, pr) {
        let sr = tr + this.left.height;
        return rr < sr ? this.left.blockAt(rr, Lr, tr, pr) : this.right.blockAt(rr, Lr, sr, pr + this.left.length + this.break)
      }
      lineAt(rr, Lr, tr, pr, sr) {
        let Kr = pr + this.left.height,
          Cr = sr + this.left.length + this.break,
          br = Lr == dp.ByHeight ? rr < Kr : rr < Cr,
          kr = br ? this.left.lineAt(rr, Lr, tr, pr, sr) : this.right.lineAt(rr, Lr, tr, Kr, Cr);
        if (this.break || (br ? kr.to < Cr : kr.from > Cr)) return kr;
        let Sr = Lr == dp.ByPosNoHeight ? dp.ByPosNoHeight : dp.ByPos;
        return br ? kr.join(this.right.lineAt(Cr, Sr, tr, Kr, Cr)) : this.left.lineAt(Cr, Sr, tr, pr, sr).join(kr)
      }
      forEachLine(rr, Lr, tr, pr, sr, Kr) {
        let Cr = pr + this.left.height,
          br = sr + this.left.length + this.break;
        if (this.break) rr < br && this.left.forEachLine(rr, Lr, tr, pr, sr, Kr), Lr >= br && this.right.forEachLine(rr, Lr, tr, Cr, br, Kr);
        else {
          let kr = this.lineAt(br, dp.ByPos, tr, pr, sr);
          rr < kr.from && this.left.forEachLine(rr, kr.from - 1, tr, pr, sr, Kr), kr.to >= rr && kr.from <= Lr && Kr(kr), Lr > kr.to && this.right.forEachLine(kr.to + 1, Lr, tr, Cr, br, Kr)
        }
      }
      replace(rr, Lr, tr) {
        let pr = this.left.length + this.break;
        if (Lr < pr) return this.balanced(this.left.replace(rr, Lr, tr), this.right);
        if (rr > this.left.length) return this.balanced(this.left, this.right.replace(rr - pr, Lr - pr, tr));
        let sr = [];
        rr > 0 && this.decomposeLeft(rr, sr);
        let Kr = sr.length;
        for (let Cr of tr) sr.push(Cr);
        if (rr > 0 && zp(sr, Kr - 1), Lr < this.length) {
          let rr = sr.length;
          this.decomposeRight(Lr, sr), zp(sr, rr)
        }
        return Xp.of(sr)
      }
      decomposeLeft(rr, Lr) {
        let tr = this.left.length;
        if (rr <= tr) return this.left.decomposeLeft(rr, Lr);
        Lr.push(this.left), this.break && (tr++, rr >= tr && Lr.push(null)), rr > tr && this.right.decomposeLeft(rr - tr, Lr)
      }
      decomposeRight(rr, Lr) {
        let tr = this.left.length,
          pr = tr + this.break;
        if (rr >= pr) return this.right.decomposeRight(rr - pr, Lr);
        rr < tr && this.left.decomposeRight(rr, Lr), this.break && rr < pr && Lr.push(null), Lr.push(this.right)
      }
      balanced(rr, Lr) {
        return rr.size > 2 * Lr.size || Lr.size > 2 * rr.size ? Xp.of(this.break ? [rr, null, Lr] : [rr, Lr]) : (this.left = Mp(this.left, rr), this.right = Mp(this.right, Lr), this.setHeight(rr.height + Lr.height), this.outdated = rr.outdated || Lr.outdated, this.size = rr.size + Lr.size, this.length = rr.length + this.break+Lr.length, this)
      }
      updateHeight(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          pr = arguments.length > 3 ? arguments[3] : void 0,
          {
            left: sr,
            right: Kr
          } = this,
          Cr = Lr + sr.length + this.break,
          br = null;
        return pr && pr.from <= Lr + sr.length && pr.more ? br = sr = sr.updateHeight(rr, Lr, tr, pr) : sr.updateHeight(rr, Lr, tr), pr && pr.from <= Cr + Kr.length && pr.more ? br = Kr = Kr.updateHeight(rr, Cr, tr, pr) : Kr.updateHeight(rr, Cr, tr), br ? this.balanced(sr, Kr) : (this.height = this.left.height + this.right.height, this.outdated = !1, this)
      }
      toString() {
        return this.left + (this.break ? " " : "-") + this.right
      }
    }

    function zp(rr, Lr) {
      let tr, pr;
      null == rr[Lr] && (tr = rr[Lr - 1]) instanceof Qp && (pr = rr[Lr + 1]) instanceof Qp && rr.splice(Lr - 1, 3, new Qp(tr.length + 1 + pr.length))
    }
    class Up {
      constructor(rr, Lr) {
        this.pos = rr, this.oracle = Lr, this.nodes = [], this.lineStart = -1, this.lineEnd = -1, this.covering = null, this.writtenTo = rr
      }
      get isCovered() {
        return this.covering && this.nodes[this.nodes.length - 1] == this.covering
      }
      span(rr, Lr) {
        if (this.lineStart > -1) {
          let rr = Math.min(Lr, this.lineEnd),
            tr = this.nodes[this.nodes.length - 1];
          tr instanceof Gp ? tr.length += rr - this.pos : (rr > this.pos || !this.isCovered) && this.nodes.push(new Gp(rr - this.pos, -1, 0)), this.writtenTo = rr, Lr > rr && (this.nodes.push(null), this.writtenTo++, this.lineStart = -1)
        }
        this.pos = Lr
      }
      point(rr, Lr, tr) {
        if (rr < Lr || tr.heightRelevant) {
          let pr = tr.widget ? tr.widget.estimatedHeight : 0,
            sr = tr.widget ? tr.widget.lineBreaks : 0;
          pr < 0 && (pr = this.oracle.lineHeight);
          let Kr = Lr - rr;
          tr.block ? this.Xpr(new mp(Kr, pr, tr)) : (Kr || sr || pr >= 5) && this.addLineDeco(pr, sr, Kr)
        } else Lr > rr && this.span(rr, Lr);
        this.lineEnd > -1 && this.lineEnd < this.pos && (this.lineEnd = this.oracle.doc.lineAt(this.pos).to)
      }
      enterLine() {
        if (this.lineStart > -1) return;
        let {
          from: rr,
          to: Lr
        } = this.oracle.doc.lineAt(this.pos);
        this.lineStart = rr, this.lineEnd = Lr, this.writtenTo < rr && ((this.writtenTo < rr - 1 || null == this.nodes[this.nodes.length - 1]) && this.nodes.push(this.blankContent(this.writtenTo, rr - 1)), this.nodes.push(null)), this.pos > rr && this.nodes.push(new Gp(this.pos - rr, -1, 0)), this.writtenTo = this.pos
      }
      blankContent(rr, Lr) {
        let tr = new Qp(Lr - rr);
        return this.oracle.doc.lineAt(rr).to == Lr && (tr.flags |= 4), tr
      }
      ensureLine() {
        this.enterLine();
        let rr = this.nodes.length ? this.nodes[this.nodes.length - 1] : null;
        if (rr instanceof Gp) return rr;
        let Lr = new Gp(0, -1, 0);
        return this.nodes.push(Lr), Lr
      }
      Xpr(rr) {
        this.enterLine();
        let Lr = rr.deco;
        Lr && Lr.startSide > 0 && !this.isCovered && this.ensureLine(), this.nodes.push(rr), this.writtenTo = this.pos = this.pos + rr.length, Lr && Lr.endSide > 0 && (this.covering = rr)
      }
      addLineDeco(rr, Lr, tr) {
        let pr = this.ensureLine();
        pr.length += tr, pr.collapsed += tr, pr.widgetHeight = Math.max(pr.widgetHeight, rr), pr.breaks += Lr, this.writtenTo = this.pos = this.pos + tr
      }
      finish(rr) {
        let Lr = 0 == this.nodes.length ? null : this.nodes[this.nodes.length - 1];
        !(this.lineStart > -1) || Lr instanceof Gp || this.isCovered ? (this.writtenTo < this.pos || null == Lr) && this.nodes.push(this.blankContent(this.writtenTo, this.pos)) : this.nodes.push(new Gp(0, -1, 0));
        let tr = rr;
        for (let pr of this.nodes) pr instanceof Gp && pr.updateHeight(this.oracle, tr), tr += pr ? pr.length : 1;
        return this.nodes
      }
      static build(rr, Lr, tr, sr) {
        let Kr = new Up(tr, rr);
        return pr.x.spans(Lr, tr, sr, Kr, 0), Kr.finish(tr)
      }
    }
    class rs {
      constructor() {
        this.changes = []
      }
      compareRange() {}
      comparePoint(rr, Lr, tr, pr) {
        (rr < Lr || tr && tr.heightRelevant || pr && pr.heightRelevant) && Wr(rr, Lr, this.changes, 5)
      }
    }

    function Ls(rr, Lr) {
      let tr = rr.getBoundingClientRect(),
        pr = rr.ownerDocument,
        sr = pr.defaultView || window,
        Kr = Math.max(0, tr.left),
        Cr = Math.min(sr.innerWidth, tr.right),
        br = Math.max(0, tr.top),
        kr = Math.min(sr.innerHeight, tr.bottom);
      for (let Sr = rr.parentNode; Sr && Sr != pr.body;)
        if (1 == Sr.nodeType) {
          let Lr = Sr,
            tr = window.getComputedStyle(Lr);
          if ((Lr.scrollHeight > Lr.clientHeight || Lr.scrollWidth > Lr.clientWidth) && "visible" != tr.overflow) {
            let tr = Lr.getBoundingClientRect();
            Kr = Math.max(Kr, tr.left), Cr = Math.min(Cr, tr.right), br = Math.max(br, tr.top), kr = Math.min(Sr == rr.parentNode ? sr.innerHeight : kr, tr.bottom)
          }
          Sr = "absolute" == tr.position || "fixed" == tr.position ? Lr.offsetParent : Lr.parentNode
        } else {
          if (11 != Sr.nodeType) break;
          Sr = Sr.host
        } return {
        left: Kr - tr.left,
        right: Math.max(Kr, Cr) - tr.left,
        top: br - (tr.top + Lr),
        bottom: Math.max(br, kr) - (tr.top + Lr)
      }
    }

    function ts(rr, Lr) {
      let tr = rr.getBoundingClientRect();
      return {
        left: 0,
        right: tr.right - tr.left,
        top: Lr,
        bottom: tr.bottom - (tr.top + Lr)
      }
    }
    class ps {
      constructor(rr, Lr, tr, pr) {
        this.from = rr, this.to = Lr, this.size = tr, this.displaySize = pr
      }
      static same(rr, Lr) {
        if (rr.length != Lr.length) return !1;
        for (let tr = 0; tr < rr.length; tr++) {
          let pr = rr[tr],
            sr = Lr[tr];
          if (pr.from != sr.from || pr.to != sr.to || pr.size != sr.size) return !1
        }
        return !0
      }
      draw(rr, Lr) {
        return ir.replace({
          widget: new ss(this.displaySize * (Lr ? rr.scaleY : rr.scaleX), Lr)
        }).range(this.from, this.to)
      }
    }
    class ss extends Yr {
      constructor(rr, Lr) {
        super(), this.size = rr, this.vertical = Lr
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
    class Ks {
      constructor(rr, Lr) {
        this.view = rr, this.state = Lr, this.pixelViewport = {
          left: 0,
          right: window.innerWidth,
          top: 0,
          bottom: 0
        }, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos = 0, this.scrollAnchorHeight = -1, this.scaler = Ss, this.scrollTarget = null, this.printing = !1, this.mustMeasureContent = !0, this.defaultTextDirection = SL.LTR, this.qtr = [], this.mustEnforceCursorAssoc = !1;
        let tr = Lr.facet(UL).some((rr => "function" != typeof rr && "cm-lineWrapping" == rr.class));
        this.heightOracle = new op(tr), this.stateDeco = Rs(Lr), this.heightMap = Xp.empty().applyChanges(this.stateDeco, pr.K.empty, this.heightOracle.setDoc(Lr.doc), [new St(0, 0, 0, Lr.doc.length)]);
        for (let pr = 0; pr < 2 && (this.viewport = this.getViewport(0, null), this.updateForViewport()); pr++);
        this.updateViewportLines(), this.lineGaps = this.ensureLineGaps([]), this.lineGapDeco = ir.set(this.lineGaps.map((rr => rr.draw(this, !1)))), this.scrollParent = rr.scrollDOM, this.computeVisibleRanges()
      }
      updateForViewport() {
        let rr = [this.viewport],
          {
            main: Lr
          } = this.state.selection;
        for (let tr = 0; tr <= 1; tr++) {
          let pr = tr ? Lr.head : Lr.anchor;
          if (!rr.some((rr => {
              let {
                from: Lr,
                to: tr
              } = rr;
              return pr >= Lr && pr <= tr
            }))) {
            let {
              from: Lr,
              to: tr
            } = this.lineBlockAt(pr);
            rr.push(new Cs(Lr, tr))
          }
        }
        return this.viewports = rr.sort(((rr, Lr) => rr.from - Lr.from)), this.updateScaler()
      }
      updateScaler() {
        let rr = this.scaler;
        return this.scaler = this.heightMap.height <= 7e6 ? Ss : new Ns(this.heightOracle, this.heightMap, this.viewports), rr.eq(this.scaler) ? 0 : 2
      }
      updateViewportLines() {
        this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (rr => {
          this.viewportLines.push(ys(rr, this.scaler))
        }))
      }
      update(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.state = rr.state;
        let tr = this.stateDeco;
        this.stateDeco = Rs(this.state);
        let sr = rr.changedRanges,
          Kr = St.extendWithRanges(sr, function(rr, Lr, tr) {
            let sr = new rs;
            return pr.x.compare(rr, Lr, tr, sr, 0), sr.changes
          }(tr, this.stateDeco, rr ? rr.changes : pr.ChangeSet.empty(this.state.doc.length))),
          Cr = this.heightMap.height,
          br = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset);
        Pp(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, rr.startState.doc, this.heightOracle.setDoc(this.state.doc), Kr), (this.heightMap.height != Cr || Wp) && (rr.flags |= 2), br ? (this.scrollAnchorPos = rr.changes.mapPos(br.from, -1), this.scrollAnchorHeight = br.top) : (this.scrollAnchorPos = -1, this.scrollAnchorHeight = Cr);
        let kr = Kr.length ? this.mapViewport(this.viewport, rr.changes) : this.viewport;
        (Lr && (Lr.range.head < kr.from || Lr.range.head > kr.to) || !this.viewportIsAppropriate(kr)) && (kr = this.getViewport(0, Lr));
        let Sr = kr.from != this.viewport.from || kr.to != this.viewport.to;
        this.viewport = kr, rr.flags |= this.updateForViewport(), (Sr || !rr.changes.empty || 2 & rr.flags) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, rr.changes))), rr.flags |= this.computeVisibleRanges(rr.changes), Lr && (this.scrollTarget = Lr), !this.mustEnforceCursorAssoc && (rr.selectionSet || rr.focusChanged) && rr.view.lineWrapping && rr.state.selection.main.empty && rr.state.selection.main.assoc && !rr.state.facet(OL) && (this.mustEnforceCursorAssoc = !0)
      }
      measure() {
        let {
          view: rr
        } = this, Lr = rr.contentDOM, tr = window.getComputedStyle(Lr), sr = this.heightOracle, Kr = tr.whiteSpace;
        this.defaultTextDirection = "rtl" == tr.direction ? SL.RTL : SL.LTR;
        let Cr = this.heightOracle.mustRefreshForWrapping(Kr) || "refresh" === this.mustMeasureContent,
          br = Lr.getBoundingClientRect(),
          kr = Cr || this.mustMeasureContent || this.contentDOMHeight != br.height;
        this.contentDOMHeight = br.height, this.mustMeasureContent = !1;
        let Sr = 0,
          Rr = 0;
        if (br.width && br.height) {
          let {
            scaleX: rr,
            scaleY: tr
          } = Vr(Lr, br);
          (rr > .005 && Math.abs(this.scaleX - rr) > .005 || tr > .005 && Math.abs(this.scaleY - tr) > .005) && (this.scaleX = rr, this.scaleY = tr, Sr |= 16, Cr = kr = !0)
        }
        let Nr = (parseInt(tr.paddingTop) || 0) * this.scaleY,
          yr = (parseInt(tr.paddingBottom) || 0) * this.scaleY;
        this.paddingTop == Nr && this.paddingBottom == yr || (this.paddingTop = Nr, this.paddingBottom = yr, Sr |= 18), this.editorWidth != rr.scrollDOM.clientWidth && (sr.lineWrapping && (kr = !0), this.editorWidth = rr.scrollDOM.clientWidth, Sr |= 16);
        let qr = zr(this.view.contentDOM, !1).y;
        qr != this.scrollParent && (this.scrollParent = qr, this.scrollAnchorHeight = -1, this.scrollOffset = 0);
        let Br = this.getScrollOffset();
        this.scrollOffset != Br && (this.scrollAnchorHeight = -1, this.scrollOffset = Br), this.scrolledToBottom = KL(this.scrollParent || rr.win);
        let ar = (this.printing ? ts : Ls)(Lr, this.paddingTop),
          er = ar.top - this.pixelViewport.top,
          Zr = ar.bottom - this.pixelViewport.bottom;
        this.pixelViewport = ar;
        let vr = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left;
        if (vr != this.inView && (this.inView = vr, vr && (kr = !0)), !this.inView && !this.scrollTarget && ! function(rr) {
            let Lr = rr.getBoundingClientRect(),
              tr = rr.ownerDocument.defaultView || window;
            return Lr.left < tr.innerWidth && Lr.right > 0 && Lr.top < tr.innerHeight && Lr.bottom > 0
          }(rr.dom)) return 0;
        let wr = br.width;
        if (this.contentDOMWidth == wr && this.editorHeight == rr.scrollDOM.clientHeight || (this.contentDOMWidth = br.width, this.editorHeight = rr.scrollDOM.clientHeight, Sr |= 16), kr) {
          let Lr = rr.docView.measureVisibleLineHeights(this.viewport);
          if (sr.mustRefreshForHeights(Lr) && (Cr = !0), Cr || sr.lineWrapping && Math.abs(wr - this.contentDOMWidth) > sr.charWidth) {
            let {
              lineHeight: tr,
              charWidth: pr,
              textHeight: br
            } = rr.docView.measureTextSize();
            Cr = tr > 0 && sr.refresh(Kr, tr, pr, br, Math.max(5, wr / pr), Lr), Cr && (rr.docView.minWidth = 0, Sr |= 16)
          }
          er > 0 && Zr > 0 ? Rr = Math.max(er, Zr) : er < 0 && Zr < 0 && (Rr = Math.min(er, Zr)), Pp();
          for (let tr of this.viewports) {
            let Kr = tr.from == this.viewport.from ? Lr : rr.docView.measureVisibleLineHeights(tr);
            this.heightMap = (Cr ? Xp.empty().applyChanges(this.stateDeco, pr.K.empty, this.heightOracle, [new St(0, 0, 0, rr.state.doc.length)]) : this.heightMap).updateHeight(sr, 0, Cr, new Op(tr.from, Kr))
          }
          Wp && (Sr |= 2)
        }
        let xr = !this.viewportIsAppropriate(this.viewport, Rr) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
        return xr && (2 & Sr && (Sr |= this.updateScaler()), this.viewport = this.getViewport(Rr, this.scrollTarget), Sr |= this.updateForViewport()), (2 & Sr || xr) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(Cr ? [] : this.lineGaps, rr)), Sr |= this.computeVisibleRanges(), this.mustEnforceCursorAssoc && (this.mustEnforceCursorAssoc = !1, rr.docView.enforceCursorAssoc()), Sr
      }
      get visibleTop() {
        return this.scaler.fromDOM(this.pixelViewport.top)
      }
      get visibleBottom() {
        return this.scaler.fromDOM(this.pixelViewport.bottom)
      }
      getViewport(rr, Lr) {
        let tr = .5 - Math.max(-.5, Math.min(.5, rr / 1e3 / 2)),
          pr = this.heightMap,
          sr = this.heightOracle,
          {
            visibleTop: Kr,
            visibleBottom: Cr
          } = this,
          br = new Cs(pr.lineAt(Kr - 1e3 * tr, dp.ByHeight, sr, 0, 0).from, pr.lineAt(Cr + 1e3 * (1 - tr), dp.ByHeight, sr, 0, 0).to);
        if (Lr) {
          let {
            head: rr
          } = Lr.range;
          if (rr < br.from || rr > br.to) {
            let tr, Kr = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top),
              Cr = pr.lineAt(rr, dp.ByPos, sr, 0, 0);
            tr = "center" == Lr.y ? (Cr.top + Cr.bottom) / 2 - Kr / 2 : "start" == Lr.y || "nearest" == Lr.y && rr < br.from ? Cr.top : Cr.bottom - Kr, br = new Cs(pr.lineAt(tr - 500, dp.ByHeight, sr, 0, 0).from, pr.lineAt(tr + Kr + 500, dp.ByHeight, sr, 0, 0).to)
          }
        }
        return br
      }
      mapViewport(rr, Lr) {
        let tr = Lr.mapPos(rr.from, -1),
          pr = Lr.mapPos(rr.to, 1);
        return new Cs(this.heightMap.lineAt(tr, dp.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(pr, dp.ByPos, this.heightOracle, 0, 0).to)
      }
      viewportIsAppropriate(rr) {
        let {
          from: Lr,
          to: tr
        } = rr, pr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!this.inView) return !0;
        let {
          top: sr
        } = this.heightMap.lineAt(Lr, dp.ByPos, this.heightOracle, 0, 0), {
          bottom: Kr
        } = this.heightMap.lineAt(tr, dp.ByPos, this.heightOracle, 0, 0), {
          visibleTop: Cr,
          visibleBottom: br
        } = this;
        return (0 == Lr || sr <= Cr - Math.max(10, Math.min(-pr, 250))) && (tr == this.state.doc.length || Kr >= br + Math.max(10, Math.min(pr, 250))) && sr > Cr - 2e3 && Kr < br + 2e3
      }
      mapLineGaps(rr, Lr) {
        if (!rr.length || Lr.empty) return rr;
        let tr = [];
        for (let pr of rr) Lr.touchesRange(pr.from, pr.to) || tr.push(new ps(Lr.mapPos(pr.from), Lr.mapPos(pr.to), pr.size, pr.displaySize));
        return tr
      }
      ensureLineGaps(rr, Lr) {
        let tr = this.heightOracle.lineWrapping,
          sr = tr ? 1e4 : 2e3,
          Kr = sr >> 1,
          Cr = sr << 1;
        if (this.defaultTextDirection != SL.LTR && !tr) return [];
        let br = [],
          kr = (sr, Cr, Sr, Rr) => {
            if (Cr - sr < Kr) return;
            let Nr = this.state.selection.main,
              yr = [Nr.from];
            Nr.empty || yr.push(Nr.to);
            for (let rr of yr)
              if (rr > sr && rr < Cr) return kr(sr, rr - 10, Sr, Rr), void kr(rr + 10, Cr, Sr, Rr);
            let qr = function(rr, Lr) {
              for (let tr of rr)
                if (Lr(tr)) return tr;
              return
            }(rr, (rr => rr.from >= Sr.from && rr.to <= Sr.to && Math.abs(rr.from - sr) < Kr && Math.abs(rr.to - Cr) < Kr && !yr.some((Lr => rr.from < Lr && rr.to > Lr))));
            if (!qr) {
              if (Cr < Sr.to && Lr && tr && Lr.qtr.some((rr => rr.from <= Cr && rr.to >= Cr))) {
                let rr = Lr.moveToLineBoundary(pr.m.cursor(Cr), !1, !0).head;
                rr > sr && (Cr = rr)
              }
              let rr = this.gapSize(Sr, sr, Cr, Rr);
              qr = new ps(sr, Cr, rr, tr || rr < 2e6 ? rr : 2e6)
            }
            br.push(qr)
          },
          Sr = Lr => {
            if (Lr.length < Cr || Lr.type != Fr.Text) return;
            let Kr = function(rr, Lr, tr) {
              let sr = [],
                Kr = rr,
                Cr = 0;
              pr.x.spans(tr, rr, Lr, {
                span() {},
                point(rr, Lr) {
                  rr > Kr && (sr.push({
                    from: Kr,
                    to: rr
                  }), Cr += rr - Kr), Kr = Lr
                }
              }, 20), Kr < Lr && (sr.push({
                from: Kr,
                to: Lr
              }), Cr += Lr - Kr);
              return {
                total: Cr,
                Ye: sr
              }
            }(Lr.from, Lr.to, this.stateDeco);
            if (Kr.total < Cr) return;
            let br, Sr, Rr = this.scrollTarget ? this.scrollTarget.range.head : null;
            if (tr) {
              let rr, tr, pr = sr / this.heightOracle.lineLength * this.heightOracle.lineHeight;
              if (null != Rr) {
                let sr = ks(Kr, Rr),
                  Cr = ((this.visibleBottom - this.visibleTop) / 2 + pr) / Lr.height;
                rr = sr - Cr, tr = sr + Cr
              } else rr = (this.visibleTop - Lr.top - pr) / Lr.height, tr = (this.visibleBottom - Lr.top + pr) / Lr.height;
              br = bs(Kr, rr), Sr = bs(Kr, tr)
            } else {
              let tr = Kr.total * this.heightOracle.charWidth,
                pr = sr * this.heightOracle.charWidth,
                Cr = 0;
              if (tr > 2e6)
                for (let sr of rr) sr.from >= Lr.from && sr.from < Lr.to && sr.size != sr.displaySize && sr.from * this.heightOracle.charWidth + Cr < this.pixelViewport.left && (Cr = sr.size - sr.displaySize);
              let kr, Nr, yr = this.pixelViewport.left + Cr,
                qr = this.pixelViewport.right + Cr;
              if (null != Rr) {
                let rr = ks(Kr, Rr),
                  Lr = ((qr - yr) / 2 + pr) / tr;
                kr = rr - Lr, Nr = rr + Lr
              } else kr = (yr - pr) / tr, Nr = (qr + pr) / tr;
              br = bs(Kr, kr), Sr = bs(Kr, Nr)
            }
            br > Lr.from && kr(Lr.from, br, Lr, Kr), Sr < Lr.to && kr(Sr, Lr.to, Lr, Kr)
          };
        for (let pr of this.viewportLines) Array.isArray(pr.type) ? pr.type.forEach(Sr) : Sr(pr);
        return br
      }
      gapSize(rr, Lr, tr, pr) {
        let sr = ks(pr, tr) - ks(pr, Lr);
        return this.heightOracle.lineWrapping ? rr.height * sr : pr.total * this.heightOracle.charWidth * sr
      }
      updateLineGaps(rr) {
        ps.same(rr, this.lineGaps) || (this.lineGaps = rr, this.lineGapDeco = ir.set(rr.map((rr => rr.draw(this, this.heightOracle.lineWrapping)))))
      }
      computeVisibleRanges(rr) {
        let Lr = this.stateDeco;
        this.lineGaps.length && (Lr = Lr.concat(this.lineGapDeco));
        let tr = [];
        pr.x.spans(Lr, this.viewport.from, this.viewport.to, {
          span(rr, Lr) {
            tr.push({
              from: rr,
              to: Lr
            })
          },
          point() {}
        }, 20);
        let sr = 0;
        if (tr.length != this.qtr.length) sr = 12;
        else
          for (let pr = 0; pr < tr.length && !(8 & sr); pr++) {
            let Lr = this.qtr[pr],
              Kr = tr[pr];
            Lr.from == Kr.from && Lr.to == Kr.to || (sr |= 4, rr && rr.mapPos(Lr.from, -1) == Kr.from && rr.mapPos(Lr.to, 1) == Kr.to || (sr |= 8))
          }
        return this.qtr = tr, sr
      }
      lineBlockAt(rr) {
        return rr >= this.viewport.from && rr <= this.viewport.to && this.viewportLines.find((Lr => Lr.from <= rr && Lr.to >= rr)) || ys(this.heightMap.lineAt(rr, dp.ByPos, this.heightOracle, 0, 0), this.scaler)
      }
      lineBlockAtHeight(rr) {
        return rr >= this.viewportLines[0].top && rr <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((Lr => Lr.top <= rr && Lr.bottom >= rr)) || ys(this.heightMap.lineAt(this.scaler.fromDOM(rr), dp.ByHeight, this.heightOracle, 0, 0), this.scaler)
      }
      getScrollOffset() {
        return (this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top) * this.scaleY
      }
      scrollAnchorAt(rr) {
        let Lr = this.lineBlockAtHeight(rr + 8);
        return Lr.from >= this.viewport.from || this.viewportLines[0].top - rr > 200 ? Lr : this.viewportLines[0]
      }
      elementAtHeight(rr) {
        return ys(this.heightMap.blockAt(this.scaler.fromDOM(rr), this.heightOracle, 0, 0), this.scaler)
      }
      get docHeight() {
        return this.scaler.toDOM(this.heightMap.height)
      }
      get contentHeight() {
        return this.docHeight + this.paddingTop + this.paddingBottom
      }
    }
    class Cs {
      constructor(rr, Lr) {
        this.from = rr, this.to = Lr
      }
    }

    function bs(rr, Lr) {
      let {
        total: tr,
        Ye: pr
      } = rr;
      if (Lr <= 0) return pr[0].from;
      if (Lr >= 1) return pr[pr.length - 1].to;
      let sr = Math.floor(tr * Lr);
      for (let Kr = 0;; Kr++) {
        let {
          from: rr,
          to: Lr
        } = pr[Kr], tr = Lr - rr;
        if (sr <= tr) return rr + sr;
        sr -= tr
      }
    }

    function ks(rr, Lr) {
      let tr = 0;
      for (let {
          from: pr,
          to: sr
        }
        of rr.Ye) {
        if (Lr <= sr) {
          tr += Lr - pr;
          break
        }
        tr += sr - pr
      }
      return tr / rr.total
    }
    const Ss = {
      toDOM: rr => rr,
      fromDOM: rr => rr,
      scale: 1,
      eq(rr) {
        return rr == this
      }
    };

    function Rs(rr) {
      let Lr = rr.facet(rt).filter((rr => "function" != typeof rr)),
        tr = rr.facet(tt).filter((rr => "function" != typeof rr));
      return tr.length && Lr.push(pr.x.join(tr)), Lr
    }
    class Ns {
      constructor(rr, Lr, tr) {
        let pr = 0,
          sr = 0,
          Kr = 0;
        this.viewports = tr.map((tr => {
          let {
            from: sr,
            to: Kr
          } = tr, Cr = Lr.lineAt(sr, dp.ByPos, rr, 0, 0).top, br = Lr.lineAt(Kr, dp.ByPos, rr, 0, 0).bottom;
          return pr += br - Cr, {
            from: sr,
            to: Kr,
            top: Cr,
            bottom: br,
            domTop: 0,
            domBottom: 0
          }
        })), this.scale = (7e6 - pr) / (Lr.height - pr);
        for (let Cr of this.viewports) Cr.domTop = Kr + (Cr.top - sr) * this.scale, Kr = Cr.domBottom = Cr.domTop + (Cr.bottom - Cr.top), sr = Cr.bottom
      }
      toDOM(rr) {
        for (let Lr = 0, tr = 0, pr = 0;; Lr++) {
          let sr = Lr < this.viewports.length ? this.viewports[Lr] : null;
          if (!sr || rr < sr.top) return pr + (rr - tr) * this.scale;
          if (rr <= sr.bottom) return sr.domTop + (rr - sr.top);
          tr = sr.bottom, pr = sr.domBottom
        }
      }
      fromDOM(rr) {
        for (let Lr = 0, tr = 0, pr = 0;; Lr++) {
          let sr = Lr < this.viewports.length ? this.viewports[Lr] : null;
          if (!sr || rr < sr.domTop) return tr + (rr - pr) / this.scale;
          if (rr <= sr.domBottom) return sr.top + (rr - sr.domTop);
          tr = sr.bottom, pr = sr.domBottom
        }
      }
      eq(rr) {
        return rr instanceof Ns && (this.scale == rr.scale && this.viewports.length == rr.viewports.length && this.viewports.every(((Lr, tr) => Lr.from == rr.viewports[tr].from && Lr.to == rr.viewports[tr].to)))
      }
    }

    function ys(rr, Lr) {
      if (1 == Lr.scale) return rr;
      let tr = Lr.toDOM(rr.top),
        pr = Lr.toDOM(rr.bottom);
      return new Ap(rr.from, rr.length, tr, pr - tr, Array.isArray(rr._content) ? rr._content.map((rr => ys(rr, Lr))) : rr._content)
    }
    const qs = pr.r.define({
        combine: rr => rr.join(" ")
      }),
      Bs = pr.r.define({
        combine: rr => rr.indexOf(!0) > -1
      }),
      as = sr.c.newName(),
      es = sr.c.newName(),
      Zs = sr.c.newName(),
      vs = {
        "&light": "." + es,
        "&dark": "." + Zs
      };

    function ws(rr, Lr, tr) {
      return new sr.c(Lr, {
        finish: Lr => /&/.test(Lr) ? Lr.replace(/&\w*/, (Lr => {
          if ("&" == Lr) return rr;
          if (!tr || !tr[Lr]) throw new RangeError(`Unsupported selector: ${Lr}`);
          return tr[Lr]
        })) : rr + " " + Lr
      })
    }
    const xs = ws("." + as, {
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
      }, vs),
      gs = {
        childList: !0,
        characterData: !0,
        subtree: !0,
        attributes: !0,
        characterDataOldValue: !0
      },
      cs = cr.ie && cr.ie_version <= 11;
    class ls {
      constructor(rr) {
        this.view = rr, this.active = !1, this.editContext = null, this.selectionRange = new Ur, this.selectionChanged = !1, this.delayedFlush = -1, this.resizeTimeout = -1, this.queue = [], this.delayedAndroidKey = null, this.flushingAndroidKey = -1, this.lastChange = 0, this.scrollTargets = [], this.intersection = null, this.resizeScroll = null, this.intersecting = !1, this.gapIntersection = null, this.gaps = [], this.printQuery = null, this.parentCheck = -1, this.dom = rr.contentDOM, this.observer = new MutationObserver((Lr => {
          for (let rr of Lr) this.queue.push(rr);
          (cr.ie && cr.ie_version <= 11 || cr.ios && rr.composing) && Lr.some((rr => "childList" == rr.type && rr.removedNodes.length || "characterData" == rr.type && rr.oldValue.length > rr.target.nodeValue.length)) ? this.flushSoon() : this.flush()
        })), !window.EditContext || !cr.android || !1 === rr.constructor.EDIT_CONTEXT || cr.chrome && cr.chrome_version < 126 || (this.editContext = new Hs(rr), rr.state.facet(hL) && (rr.contentDOM.editContext = this.editContext.editContext)), cs && (this.onCharData = rr => {
          this.queue.push({
            target: rr.target,
            type: "characterData",
            oldValue: rr.prevValue
          }), this.flushSoon()
        }), this.onSelectionChange = this.onSelectionChange.bind(this), this.vx = this.vx.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), "function" == typeof ResizeObserver && (this.resizeScroll = new ResizeObserver((() => {
          var rr;
          (null === (rr = this.view.docView) || void 0 === rr ? void 0 : rr.lastUpdate) < Date.now() - 75 && this.vx()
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
      vx() {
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
        if (this.gapIntersection && (rr.length != this.gaps.length || this.gaps.some(((Lr, tr) => Lr != rr[tr])))) {
          this.gapIntersection.disconnect();
          for (let Lr of rr) this.gapIntersection.observe(Lr);
          this.gaps = rr
        }
      }
      onSelectionChange(rr) {
        let Lr = this.selectionChanged;
        if (!this.readSelectionRange() || this.delayedAndroidKey) return;
        let {
          view: tr
        } = this, pr = this.selectionRange;
        if (tr.state.facet(hL) ? tr.root.activeElement != this.dom : !Ar(this.dom, pr)) return;
        let sr = pr.anchorNode && tr.docView.tile.nearest(pr.anchorNode);
        sr && sr.isWidget() && sr.widget.ignoreEvent(rr) ? Lr || (this.selectionChanged = !1) : (cr.ie && cr.ie_version <= 11 || cr.android && cr.chrome) && !tr.state.selection.main.empty && pr.focusNode && Ir(pr.focusNode, pr.focusOffset, pr.anchorNode, pr.anchorOffset) ? this.flushSoon() : this.flush(!1)
      }
      readSelectionRange() {
        let {
          view: rr
        } = this, Lr = or(rr.root);
        if (!Lr) return !1;
        let tr = cr.safari && 11 == rr.root.nodeType && rr.root.activeElement == this.dom && function(rr, Lr) {
          if (Lr.getComposedRanges) {
            let tr = Lr.getComposedRanges(rr.root)[0];
            if (tr) return us(rr, tr)
          }
          let tr = null;

          function pr(rr) {
            rr.preventDefault(), rr.stopImmediatePropagation(), tr = rr.getTargetRanges()[0]
          }
          return rr.contentDOM.addEventListener("beforeinput", pr, !0), rr.dom.ownerDocument.execCommand("indent"), rr.contentDOM.removeEventListener("beforeinput", pr, !0), tr ? us(rr, tr) : null
        }(this.view, Lr) || Lr;
        if (!tr || this.selectionRange.eq(tr)) return !1;
        let pr = Ar(this.dom, tr);
        return pr && !this.selectionChanged && rr.inputState.lastFocusTime > Date.now() - 200 && rr.inputState.lastTouchTime < Date.now() - 300 && function(rr, Lr) {
          let tr = Lr.focusNode,
            pr = Lr.focusOffset;
          if (!tr || Lr.anchorNode != tr || Lr.anchorOffset != pr) return !1;
          for (pr = Math.min(pr, mr(tr));;)
            if (pr) {
              if (1 != tr.nodeType) return !1;
              let rr = tr.childNodes[pr - 1];
              "false" == rr.contentEditable ? pr-- : (tr = rr, pr = mr(tr))
            } else {
              if (tr == rr) return !0;
              pr = Xr(tr), tr = tr.parentNode
            }
        }(this.dom, tr) ? (this.view.inputState.lastFocusTime = 0, rr.docView.updateSelection(), !1) : (this.selectionRange.setRange(tr), pr && (this.selectionChanged = !0), !0)
      }
      setSelectionRange(rr, Lr) {
        this.selectionRange.set(rr.node, rr.offset, Lr.node, Lr.offset), this.selectionChanged = !1
      }
      clearSelectionRange() {
        this.selectionRange.set(null, 0, null, 0)
      }
      listenForScroll() {
        this.parentCheck = -1;
        let rr = 0,
          Lr = null;
        for (let tr = this.dom; tr;)
          if (1 == tr.nodeType) !Lr && rr < this.scrollTargets.length && this.scrollTargets[rr] == tr ? rr++ : Lr || (Lr = this.scrollTargets.slice(0, rr)), Lr && Lr.push(tr), tr = tr.assignedSlot || tr.parentNode;
          else {
            if (11 != tr.nodeType) break;
            tr = tr.host
          } if (rr < this.scrollTargets.length && !Lr && (Lr = this.scrollTargets.slice(0, rr)), Lr) {
          for (let rr of this.scrollTargets) rr.removeEventListener("scroll", this.onScroll);
          for (let rr of this.scrollTargets = Lr) rr.addEventListener("scroll", this.onScroll)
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
        this.active || (this.observer.observe(this.dom, gs), cs && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.active = !0)
      }
      stop() {
        this.active && (this.active = !1, this.observer.disconnect(), cs && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData))
      }
      clear() {
        this.processRecords(), this.queue.length = 0, this.selectionChanged = !1
      }
      delayAndroidKey(rr, Lr) {
        var tr;
        if (!this.delayedAndroidKey) {
          let rr = () => {
            let rr = this.delayedAndroidKey;
            if (rr) {
              this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = rr.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && rr.force && sL(this.dom, rr.key, rr.keyCode)
            }
          };
          this.flushingAndroidKey = this.view.win.requestAnimationFrame(rr)
        }
        this.delayedAndroidKey && "Enter" != rr || (this.delayedAndroidKey = {
          key: rr,
          keyCode: Lr,
          force: this.lastChange < Date.now() - 50 || !!(null === (tr = this.delayedAndroidKey) || void 0 === tr ? void 0 : tr.force)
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
        let Lr = -1,
          tr = -1,
          pr = !1;
        for (let sr of rr) {
          let rr = this.readMutation(sr);
          rr && (rr.typeOver && (pr = !0), -1 == Lr ? ({
            from: Lr,
            to: tr
          } = rr) : (Lr = Math.min(rr.from, Lr), tr = Math.max(rr.to, tr)))
        }
        return {
          from: Lr,
          to: tr,
          typeOver: pr
        }
      }
      readChange() {
        let {
          from: rr,
          to: Lr,
          typeOver: tr
        } = this.processRecords(), pr = this.selectionChanged && Ar(this.dom, this.selectionRange);
        if (rr < 0 && !pr) return null;
        rr > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
        let sr = new pp(this.view, rr, Lr, tr);
        return this.view.docView.domChanged = {
          newSel: sr.newSel ? sr.newSel.main : null
        }, sr
      }
      flush() {
        let rr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.delayedFlush >= 0 || this.delayedAndroidKey) return !1;
        rr && this.readSelectionRange();
        let Lr = this.readChange();
        if (!Lr) return this.view.requestMeasure(), !1;
        let tr = this.view.state,
          pr = Kp(this.view, Lr);
        return this.view.state == tr && (Lr.domChanged || Lr.newSel && !kp(this.view.state.selection, Lr.newSel.main)) && this.view.update([]), pr
      }
      readMutation(rr) {
        let Lr = this.view.docView.tile.nearest(rr.target);
        if (!Lr || Lr.isWidget()) return null;
        if (Lr.markDirty("attributes" == rr.type), "childList" == rr.type) {
          let tr = fs(Lr, rr.previousSibling || rr.target.previousSibling, -1),
            pr = fs(Lr, rr.nextSibling || rr.target.nextSibling, 1);
          return {
            from: tr ? Lr.posAfter(tr) : Lr.posAtStart,
            to: pr ? Lr.posBefore(pr) : Lr.posAtEnd,
            typeOver: !1
          }
        }
        return "characterData" == rr.type ? {
          from: Lr.posAtStart,
          to: Lr.posAtEnd,
          typeOver: rr.target.nodeValue == rr.oldValue
        } : null
      }
      setWindow(rr) {
        rr != this.win && (this.removeWindowListeners(this.win), this.win = rr, this.addWindowListeners(this.win))
      }
      addWindowListeners(rr) {
        rr.addEventListener("resize", this.vx), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : rr.addEventListener("beforeprint", this.onPrint), rr.addEventListener("scroll", this.onScroll), rr.document.addEventListener("selectionchange", this.onSelectionChange)
      }
      removeWindowListeners(rr) {
        rr.removeEventListener("scroll", this.onScroll), rr.removeEventListener("resize", this.vx), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : rr.removeEventListener("beforeprint", this.onPrint), rr.document.removeEventListener("selectionchange", this.onSelectionChange)
      }
      update(rr) {
        this.editContext && (this.editContext.update(rr), rr.startState.facet(hL) != rr.state.facet(hL) && (rr.view.contentDOM.editContext = rr.state.facet(hL) ? this.editContext.editContext : null))
      }
      destroy() {
        var rr, Lr, tr;
        this.stop(), null === (rr = this.intersection) || void 0 === rr || rr.disconnect(), null === (Lr = this.gapIntersection) || void 0 === Lr || Lr.disconnect(), null === (tr = this.resizeScroll) || void 0 === tr || tr.disconnect();
        for (let pr of this.scrollTargets) pr.removeEventListener("scroll", this.onScroll);
        this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null, this.editContext.destroy())
      }
    }

    function fs(rr, Lr, tr) {
      for (; Lr;) {
        let pr = yt.get(Lr);
        if (pr && pr.parent == rr) return pr;
        let sr = Lr.parentNode;
        Lr = sr != rr.dom ? sr : tr > 0 ? Lr.nextSibling : Lr.previousSibling
      }
      return null
    }

    function us(rr, Lr) {
      let tr = Lr.startContainer,
        pr = Lr.startOffset,
        sr = Lr.endContainer,
        Kr = Lr.endOffset,
        Cr = rr.docView.domAtPos(rr.state.selection.main.anchor, 1);
      return Ir(Cr.node, Cr.offset, sr, Kr) && ([tr, pr, sr, Kr] = [sr, Kr, tr, pr]), {
        anchorNode: tr,
        anchorOffset: pr,
        focusNode: sr,
        focusOffset: Kr
      }
    }
    class Hs {
      constructor(rr) {
        this.from = 0, this.to = 0, this.pendingContextChange = null, this.handlers = Object.create(null), this.composing = null, this.resetRange(rr.state);
        let Lr = this.editContext = new window.EditContext({
          text: rr.state.doc.sliceString(this.from, this.to),
          selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, rr.state.selection.main.anchor))),
          selectionEnd: this.toContextPos(rr.state.selection.main.head)
        });
        this.handlers.textupdate = tr => {
          let sr = rr.state.selection.main,
            {
              anchor: Kr,
              head: Cr
            } = sr,
            br = this.toEditorPos(tr.updateRangeStart),
            kr = this.toEditorPos(tr.updateRangeEnd);
          rr.inputState.composing >= 0 && !this.composing && (this.composing = {
            contextBase: tr.updateRangeStart,
            editorBase: br,
            drifted: !1
          });
          let Sr = kr - br > tr.text.length;
          br == this.from && Kr < this.from ? br = Kr : kr == this.to && Kr > this.to && (kr = Kr);
          let Rr = bp(rr.state.sliceDoc(br, kr), tr.text, (Sr ? sr.from : sr.to) - br, Sr ? "end" : null);
          if (!Rr) {
            let Lr = pr.m.single(this.toEditorPos(tr.selectionStart), this.toEditorPos(tr.selectionEnd));
            return void(kp(Lr, sr) || rr.dispatch({
              selection: Lr,
              userEvent: "select"
            }))
          }
          let Nr = {
            from: Rr.from + br,
            to: Rr.toA + br,
            insert: pr.K.of(tr.text.slice(Rr.from, Rr.toB).split("\n"))
          };
          if ((cr.mac || cr.android) && Nr.from == Cr - 1 && /^\. ?$/.test(tr.text) && "off" == rr.contentDOM.getAttribute("autocorrect") && (Nr = {
              from: br,
              to: kr,
              insert: pr.K.of([tr.text.replace(".", " ")])
            }), this.pendingContextChange = Nr, !rr.state.readOnly) {
            let Lr = this.to - this.from + (Nr.to - Nr.from + Nr.insert.length);
            Cp(rr, Nr, pr.m.single(this.toEditorPos(tr.selectionStart, Lr), this.toEditorPos(tr.selectionEnd, Lr)))
          }
          this.pendingContextChange && (this.revertPending(rr.state), this.setSelection(rr.state)), Nr.from < Nr.to && !Nr.insert.length && rr.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(Lr.text.slice(Math.max(0, tr.updateRangeStart - 1), Math.min(Lr.text.length, tr.updateRangeStart + 1))) && this.handlers.compositionend(tr)
        }, this.handlers.characterboundsupdate = tr => {
          let pr = [],
            sr = null;
          for (let Lr = this.toEditorPos(tr.rangeStart), Kr = this.toEditorPos(tr.rangeEnd); Lr < Kr; Lr++) {
            let tr = rr.coordsForChar(Lr);
            sr = tr && new DOMRect(tr.left, tr.top, tr.right - tr.left, tr.bottom - tr.top) || sr || new DOMRect, pr.push(sr)
          }
          Lr.updateCharacterBounds(tr.rangeStart, pr)
        }, this.handlers.textformatupdate = Lr => {
          let tr = [];
          for (let rr of Lr.getTextFormats()) {
            let Lr = rr.underlineStyle,
              pr = rr.underlineThickness;
            if (!/none/i.test(Lr) && !/none/i.test(pr)) {
              let sr = this.toEditorPos(rr.rangeStart),
                Kr = this.toEditorPos(rr.rangeEnd);
              if (sr < Kr) {
                let rr = `text-decoration: underline ${/^[a-z]/.test(Lr)?Lr+" ":"Dashed"==Lr?"dashed ":"Squiggle"==Lr?"wavy ":""}${/thin/i.test(pr)?1:2}px`;
                tr.push(ir.mark({
                  attributes: {
                    style: rr
                  }
                }).range(sr, Kr))
              }
            }
          }
          rr.dispatch({
            effects: XL.of(ir.set(tr))
          })
        }, this.handlers.compositionstart = () => {
          rr.inputState.composing < 0 && (rr.inputState.composing = 0, rr.inputState.compositionFirstChange = !0)
        }, this.handlers.compositionend = () => {
          if (rr.inputState.composing = -1, rr.inputState.compositionFirstChange = null, this.composing) {
            let {
              drifted: Lr
            } = this.composing;
            this.composing = null, Lr && this.reset(rr.state)
          }
        };
        for (let tr in this.handlers) Lr.addEventListener(tr, this.handlers[tr]);
        this.measureReq = {
          read: rr => {
            this.editContext.updateControlBounds(rr.contentDOM.getBoundingClientRect());
            let Lr = or(rr.root);
            Lr && Lr.rangeCount && this.editContext.updateSelectionBounds(Lr.getRangeAt(0).getBoundingClientRect())
          }
        }
      }
      applyEdits(rr) {
        let Lr = 0,
          tr = !1,
          pr = this.pendingContextChange;
        return rr.changes.iterChanges(((sr, Kr, Cr, br, kr) => {
          if (tr) return;
          let Sr = kr.length - (Kr - sr);
          if (pr && Kr >= pr.to) {
            if (pr.from == sr && pr.to == Kr && pr.insert.eq(kr)) return pr = this.pendingContextChange = null, Lr += Sr, void(this.to += Sr);
            pr = null, this.revertPending(rr.state)
          }
          if (sr += Lr, (Kr += Lr) <= this.from) this.from += Sr, this.to += Sr;
          else if (sr < this.to) {
            if (sr < this.from || Kr > this.to || this.to - this.from + kr.length > 3e4) return void(tr = !0);
            this.editContext.updateText(this.toContextPos(sr), this.toContextPos(Kr), kr.toString()), this.to += Sr
          }
          Lr += Sr
        })), pr && !tr && this.revertPending(rr.state), !tr
      }
      update(rr) {
        let Lr = this.pendingContextChange,
          tr = rr.startState.selection.main;
        this.composing && (this.composing.drifted || !rr.changes.touchesRange(tr.from, tr.to) && rr.transactions.some((rr => !rr.isUserEvent("input.type") && rr.changes.touchesRange(this.from, this.to)))) ? (this.composing.drifted = !0, this.composing.editorBase = rr.changes.mapPos(this.composing.editorBase)) : this.applyEdits(rr) && this.rangeIsValid(rr.state) ? (rr.docChanged || rr.selectionSet || Lr) && this.setSelection(rr.state) : (this.pendingContextChange = null, this.reset(rr.state)), (rr.geometryChanged || rr.docChanged || rr.selectionSet) && rr.view.requestMeasure(this.measureReq)
      }
      resetRange(rr) {
        let {
          head: Lr
        } = rr.selection.main;
        this.from = Math.max(0, Lr - 1e4), this.to = Math.min(rr.doc.length, Lr + 1e4)
      }
      reset(rr) {
        this.resetRange(rr), this.editContext.updateText(0, this.editContext.text.length, rr.doc.sliceString(this.from, this.to)), this.setSelection(rr)
      }
      revertPending(rr) {
        let Lr = this.pendingContextChange;
        this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(Lr.from), this.toContextPos(Lr.from + Lr.insert.length), rr.doc.sliceString(Lr.from, Lr.to))
      }
      setSelection(rr) {
        let {
          main: Lr
        } = rr.selection, tr = this.toContextPos(Math.max(this.from, Math.min(this.to, Lr.anchor))), pr = this.toContextPos(Lr.head);
        this.editContext.selectionStart == tr && this.editContext.selectionEnd == pr || this.editContext.updateSelection(tr, pr)
      }
      rangeIsValid(rr) {
        let {
          head: Lr
        } = rr.selection.main;
        return !(this.from > 0 && Lr - this.from < 500 || this.to < rr.doc.length && this.to - Lr < 500 || this.to - this.from > 3e4)
      }
      toEditorPos(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.to - this.from;
        rr = Math.min(rr, Lr);
        let tr = this.composing;
        return tr && tr.drifted ? tr.editorBase + (rr - tr.contextBase) : rr + this.from
      }
      toContextPos(rr) {
        let Lr = this.composing;
        return Lr && Lr.drifted ? Lr.contextBase + (rr - Lr.editorBase) : rr - this.from
      }
      destroy() {
        for (let rr in this.handlers) this.editContext.removeEventListener(rr, this.handlers[rr])
      }
    }
    class Es {
      get state() {
        return this.viewState.state
      }
      get viewport() {
        return this.viewState.viewport
      }
      get qtr() {
        return this.viewState.qtr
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
        var Lr;
        this.plugins = [], this.pluginMap = new Map, this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.contentDOM = document.createElement("div"), this.scrollDOM = document.createElement("div"), this.scrollDOM.tabIndex = -1, this.scrollDOM.className = "cm-scroller", this.scrollDOM.appendChild(this.contentDOM), this.announceDOM = document.createElement("div"), this.announceDOM.className = "cm-announced", this.announceDOM.setAttribute("aria-live", "polite"), this.dom = document.createElement("div"), this.dom.appendChild(this.announceDOM), this.dom.appendChild(this.scrollDOM), rr.parent && rr.parent.appendChild(this.dom);
        let {
          dispatch: tr
        } = rr;
        this.dispatchTransactions = rr.dispatchTransactions || tr && (rr => rr.forEach((rr => tr(rr, this)))) || (rr => this.update(rr)), this.dispatch = this.dispatch.bind(this), this._root = rr.root || function(rr) {
          for (; rr;) {
            if (rr && (9 == rr.nodeType || 11 == rr.nodeType && rr.host)) return rr;
            rr = rr.assignedSlot || rr.parentNode
          }
          return null
        }(rr.parent) || document, this.viewState = new Ks(this, rr.state || pr.n.create(rr)), rr.scrollTo && rr.scrollTo.is(IL) && (this.viewState.scrollTarget = rr.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(GL).map((rr => new VL(rr)));
        for (let pr of this.plugins) pr.update(this);
        this.observer = new ls(this), this.inputState = new Sp(this), this.inputState.ensureHandlers(this.plugins), this.docView = new Wt(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), (null === (Lr = document.fonts) || void 0 === Lr ? void 0 : Lr.ready) && document.fonts.ready.then((() => {
          this.viewState.mustMeasureContent = "refresh", this.requestMeasure()
        }))
      }
      dispatch() {
        for (var rr = arguments.length, Lr = new Array(rr), tr = 0; tr < rr; tr++) Lr[tr] = arguments[tr];
        let sr = 1 == Lr.length && Lr[0] instanceof pr.L ? Lr : 1 == Lr.length && Array.isArray(Lr[0]) ? Lr[0] : [this.state.update(...Lr)];
        this.dispatchTransactions(sr, this)
      }
      update(rr) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.update are not allowed while an update is in progress");
        let Lr, tr = !1,
          sr = !1,
          Kr = this.state;
        for (let pr of rr) {
          if (pr.startState != Kr) throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
          Kr = pr.state
        }
        if (this.destroyed) return void(this.viewState.state = Kr);
        let Cr = this.hasFocus,
          br = 0,
          kr = null;
        rr.some((rr => rr.annotation(ip))) ? (this.inputState.notifiedFocused = Cr, br = 1) : Cr != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = Cr, kr = np(Kr, Cr), kr || (br = 1));
        let Sr = this.observer.delayedAndroidKey,
          Rr = null;
        if (Sr ? (this.observer.clearDelayedAndroidKey(), Rr = this.observer.readChange(), (Rr && !this.state.doc.eq(Kr.doc) || !this.state.selection.eq(Kr.selection)) && (Rr = null)) : this.observer.clear(), Kr.facet(pr.n.phrases) != this.state.facet(pr.n.phrases)) return this.setState(Kr);
        Lr = Rt.create(this, Kr, rr), Lr.flags |= br;
        let Nr = this.viewState.scrollTarget;
        try {
          this.updateState = 2;
          for (let Lr of rr) {
            if (Nr && (Nr = Nr.map(Lr.changes)), Lr.scrollIntoView) {
              let {
                main: rr
              } = Lr.state.selection, {
                x: tr,
                y: sr
              } = this.state.facet(Es.cursorScrollMargin);
              Nr = new dL(rr.empty ? rr : pr.m.cursor(rr.head, rr.head > rr.anchor ? -1 : 1), "nearest", "nearest", sr, tr)
            }
            for (let rr of Lr.effects) rr.is(IL) && (Nr = rr.value.clip(this.state))
          }
          this.viewState.update(Lr, Nr), this.bidiCache = is.update(this.bidiCache, Lr.changes), Lr.empty || (this.updatePlugins(Lr), this.inputState.update(Lr)), tr = this.docView.update(Lr), this.state.facet(kt) != this.styleModules && this.mountStyles(), sr = this.updateAttrs(), this.showAnnouncements(rr), this.docView.updateSelection(tr, rr.some((rr => rr.isUserEvent("select.pointer"))))
        } finally {
          this.updateState = 0
        }
        if (Lr.startState.facet(qs) != Lr.state.facet(qs) && (this.viewState.mustMeasureContent = !0), (tr || sr || Nr || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), tr && this.docViewUpdate(), !Lr.empty)
          for (let pr of this.state.facet(DL)) try {
            pr(Lr)
          } catch (yr) {
            ML(this.state, yr, "update listener")
          }(kr || Rr) && Promise.resolve().then((() => {
            kr && this.state == kr.startState && this.dispatch(kr), Rr && !Kp(this, Rr) && Sr.force && sL(this.contentDOM, Sr.key, Sr.keyCode)
          }))
      }
      setState(rr) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
        if (this.destroyed) return void(this.viewState.state = rr);
        this.updateState = 2;
        let Lr = this.hasFocus;
        try {
          for (let rr of this.plugins) rr.destroy(this);
          this.viewState = new Ks(this, rr), this.plugins = rr.facet(GL).map((rr => new VL(rr))), this.pluginMap.clear();
          for (let rr of this.plugins) rr.update(this);
          this.docView.destroy(), this.docView = new Wt(this), this.inputState.ensureHandlers(this.plugins), this.mountStyles(), this.updateAttrs(), this.bidiCache = []
        } finally {
          this.updateState = 0
        }
        Lr && this.focus(), this.requestMeasure()
      }
      updatePlugins(rr) {
        let Lr = rr.startState.facet(GL),
          tr = rr.state.facet(GL);
        if (Lr != tr) {
          let pr = [];
          for (let sr of tr) {
            let tr = Lr.indexOf(sr);
            if (tr < 0) pr.push(new VL(sr));
            else {
              let Lr = this.plugins[tr];
              Lr.mustUpdate = rr, pr.push(Lr)
            }
          }
          for (let Lr of this.plugins) Lr.mustUpdate != rr && Lr.destroy(this);
          this.plugins = pr, this.pluginMap.clear()
        } else
          for (let pr of this.plugins) pr.mustUpdate = rr;
        for (let pr = 0; pr < this.plugins.length; pr++) this.plugins[pr].update(this);
        Lr != tr && this.inputState.ensureHandlers(this.plugins)
      }
      docViewUpdate() {
        for (let Lr of this.plugins) {
          let tr = Lr.value;
          if (tr && tr.docViewUpdate) try {
            tr.docViewUpdate(this)
          } catch (rr) {
            ML(this.state, rr, "doc view update listener")
          }
        }
      }
      measure() {
        let rr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.destroyed) return;
        if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) return this.measureScheduled = -1, void this.requestMeasure();
        this.measureScheduled = 0, rr && this.observer.forceFlush();
        let Lr = null,
          tr = this.viewState.scrollParent,
          pr = this.viewState.getScrollOffset(),
          {
            scrollAnchorPos: sr,
            scrollAnchorHeight: Kr
          } = this.viewState;
        Math.abs(pr - this.viewState.scrollOffset) > 1 && (Kr = -1), this.viewState.scrollAnchorHeight = -1;
        try {
          for (let rr = 0;; rr++) {
            if (Kr < 0)
              if (KL(tr || this.win)) sr = -1, Kr = this.viewState.heightMap.height;
              else {
                let rr = this.viewState.scrollAnchorAt(pr);
                sr = rr.from, Kr = rr.top
              } this.updateState = 1;
            let br = this.viewState.measure();
            if (!br && !this.measureRequests.length && null == this.viewState.scrollTarget) break;
            if (rr > 5) {
              console.warn(this.measureRequests.length ? "Measure loop restarted more than 5 times" : "Viewport failed to stabilize");
              break
            }
            let kr = [];
            4 & br || ([this.measureRequests, kr] = [kr, this.measureRequests]);
            let Sr = kr.map((rr => {
                try {
                  return rr.read(this)
                } catch (Lr) {
                  return ML(this.state, Lr), Fs
                }
              })),
              Rr = Rt.create(this, this.state, []),
              Nr = !1;
            Rr.flags |= br, Lr ? Lr.flags |= br : Lr = Rr, this.updateState = 2, Rr.empty || (this.updatePlugins(Rr), this.inputState.update(Rr), this.updateAttrs(), Nr = this.docView.update(Rr), Nr && this.docViewUpdate());
            for (let rr = 0; rr < kr.length; rr++)
              if (Sr[rr] != Fs) try {
                let Lr = kr[rr];
                Lr.write && Lr.write(Sr[rr], this)
              } catch (Cr) {
                ML(this.state, Cr)
              }
            if (Nr && this.docView.updateSelection(!0), !Rr.viewportChanged && 0 == this.measureRequests.length) {
              if (this.viewState.editorHeight) {
                if (this.viewState.scrollTarget) {
                  this.docView.scrollIntoView(this.viewState.scrollTarget), this.viewState.scrollTarget = null, Kr = -1;
                  continue
                } {
                  let rr = ((sr < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(sr).top) - Kr) / this.scaleY;
                  if ((rr > 1 || rr < -1) && (tr == this.scrollDOM || this.hasFocus || Math.max(this.inputState.lastWheelEvent, this.inputState.lastTouchTime) > Date.now() - 100)) {
                    pr += rr, tr ? tr.scrollTop += rr : this.win.scrollBy(0, rr), Kr = -1;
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
        if (Lr && !Lr.empty)
          for (let br of this.state.facet(DL)) br(Lr)
      }
      get themeClasses() {
        return as + " " + (this.state.facet(Bs) ? Zs : es) + " " + this.state.facet(qs)
      }
      updateAttrs() {
        let rr = ns(this, zL, {
            class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
          }),
          Lr = {
            spellcheck: "false",
            autocorrect: "off",
            autocapitalize: "off",
            writingsuggestions: "false",
            translate: "no",
            contenteditable: this.state.facet(hL) ? "true" : "false",
            class: "cm-content",
            style: `${cr.tabSize}: ${this.state.tabSize}`,
            role: "textbox",
            "aria-multiline": "true"
          };
        this.state.readOnly && (Lr["aria-readonly"] = "true"), ns(this, UL, Lr);
        let tr = this.observer.ignore((() => {
          let tr = Hr(this.contentDOM, this.contentAttrs, Lr),
            pr = Hr(this.dom, this.editorAttrs, rr);
          return tr || pr
        }));
        return this.editorAttrs = rr, this.contentAttrs = Lr, tr
      }
      showAnnouncements(rr) {
        let Lr = !0;
        for (let tr of rr)
          for (let rr of tr.effects)
            if (rr.is(Es.announce)) {
              Lr && (this.announceDOM.textContent = ""), Lr = !1, this.announceDOM.appendChild(document.createElement("div")).textContent = rr.value
            }
      }
      mountStyles() {
        this.styleModules = this.state.facet(kt);
        let rr = this.state.facet(Es.cspNonce);
        sr.c.mount(this.root, this.styleModules.concat(xs).reverse(), rr ? {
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
            for (let Lr = 0; Lr < this.measureRequests.length; Lr++)
              if (this.measureRequests[Lr].key === rr.key) return void(this.measureRequests[Lr] = rr);
          this.measureRequests.push(rr)
        }
      }
      plugin(rr) {
        let Lr = this.pluginMap.get(rr);
        return (void 0 === Lr || Lr && Lr.plugin != rr) && this.pluginMap.set(rr, Lr = this.plugins.find((Lr => Lr.plugin == rr)) || null), Lr && Lr.update(this).value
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
      moveByChar(rr, Lr, tr) {
        return mt(this, rr, Xt(this, rr, Lr, tr))
      }
      moveByGroup(rr, Lr) {
        return mt(this, rr, Xt(this, rr, Lr, (Lr => function(rr, Lr, tr) {
          let sr = rr.state.charCategorizer(Lr),
            Kr = sr(tr);
          return rr => {
            let Lr = sr(rr);
            return Kr == pr.k.Space && (Kr = Lr), Kr == Lr
          }
        }(this, rr.head, Lr))))
      }
      visualLineSide(rr, Lr) {
        let tr = this.bidiSpans(rr),
          sr = this.textDirectionAt(rr.from),
          Kr = tr[Lr ? tr.length - 1 : 0];
        return pr.m.cursor(Kr.side(Lr, sr) + rr.from, Kr.forward(!Lr, sr) ? 1 : -1)
      }
      moveToLineBoundary(rr, Lr) {
        return function(rr, Lr, tr, sr) {
          let Kr = It(rr, Lr.head, Lr.assoc || -1),
            Cr = sr && Kr.type == Fr.Text && (rr.lineWrapping || Kr.widgetLineBreaks) ? rr.coordsAtPos(Lr.assoc < 0 && Lr.head > Kr.from ? Lr.head - 1 : Lr.head) : null;
          if (Cr) {
            let Lr = rr.dom.getBoundingClientRect(),
              sr = rr.textDirectionAt(Kr.from),
              br = rr.posAtCoords({
                x: tr == (sr == SL.LTR) ? Lr.right - 1 : Lr.left + 1,
                y: (Cr.top + Cr.bottom) / 2
              });
            if (null != br) return pr.m.cursor(br, tr ? -1 : 1)
          }
          return pr.m.cursor(tr ? Kr.to : Kr.from, tr ? -1 : 1)
        }(this, rr, Lr, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2])
      }
      moveVertically(rr, Lr, tr) {
        return mt(this, rr, function(rr, Lr, tr, sr) {
          let Kr = Lr.head,
            Cr = tr ? 1 : -1;
          if (Kr == (tr ? rr.state.doc.length : 0)) return pr.m.cursor(Kr, Lr.assoc);
          let br, kr = Lr.goalColumn,
            Sr = rr.contentDOM.getBoundingClientRect(),
            Rr = rr.coordsAtPos(Kr, Lr.assoc || ((Lr.empty ? tr : Lr.head == Lr.from) ? 1 : -1)),
            Nr = rr.documentTop;
          if (Rr) null == kr && (kr = Rr.left - Sr.left), br = Cr < 0 ? Rr.top : Rr.bottom;
          else {
            let Lr = rr.viewState.lineBlockAt(Kr);
            null == kr && (kr = Math.min(Sr.right - Sr.left, rr.defaultCharacterWidth * (Kr - Lr.from))), br = (Cr < 0 ? Lr.top : Lr.bottom) + Nr
          }
          let yr = Sr.left + kr,
            qr = rr.viewState.heightOracle.textHeight >> 1,
            Br = null !== sr && void 0 !== sr ? sr : qr;
          for (let ar = 0;; ar += qr) {
            let Lr = br + (Br + ar) * Cr,
              sr = Qt(rr, {
                x: yr,
                y: Lr
              }, !1, Cr);
            if (tr ? Lr > Sr.bottom : Lr < Sr.top) return pr.m.cursor(sr.pos, sr.assoc);
            let Kr = rr.coordsAtPos(sr.pos, sr.assoc),
              Rr = Kr ? (Kr.top + Kr.bottom) / 2 : 0;
            if (!Kr || (tr ? Rr > br : Rr < br)) return pr.m.cursor(sr.pos, sr.assoc, void 0, kr)
          }
        }(this, rr, Lr, tr))
      }
      domAtPos(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return this.docView.domAtPos(rr, Lr)
      }
      posAtDOM(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.docView.posFromDOM(rr, Lr)
      }
      posAtCoords(rr) {
        let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this.readMeasured();
        let tr = Qt(this, rr, Lr);
        return tr && tr.pos
      }
      posAndSideAtCoords(rr) {
        let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return this.readMeasured(), Qt(this, rr, Lr)
      }
      coordsAtPos(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.readMeasured();
        let tr = this.docView.coordsAt(rr, Lr);
        if (!tr || tr.left == tr.right) return tr;
        let pr = this.state.doc.lineAt(rr),
          sr = this.bidiSpans(pr);
        return Gr(tr, sr[wL.find(sr, rr - pr.from, -1, Lr)].dir == SL.LTR == Lr > 0)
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
        return !this.state.facet(oL) || rr < this.viewport.from || rr > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(rr))
      }
      get lineWrapping() {
        return this.viewState.heightOracle.lineWrapping
      }
      bidiSpans(rr) {
        if (rr.length > Ys) return fL(rr.length);
        let Lr, tr = this.textDirectionAt(rr.from);
        for (let sr of this.bidiCache)
          if (sr.from == rr.from && sr.dir == tr && (sr.fresh || xL(sr.isolates, Lr = Kt(this, rr)))) return sr.order;
        Lr || (Lr = Kt(this, rr));
        let pr = lL(rr.text, tr, Lr);
        return this.bidiCache.push(new is(rr.from, rr.to, tr, Lr, !0, pr)), pr
      }
      get hasFocus() {
        var rr;
        return (this.dom.ownerDocument.hasFocus() || cr.safari && (null === (rr = this.inputState) || void 0 === rr ? void 0 : rr.lastContextMenu) > Date.now() - 3e4) && this.root.activeElement == this.contentDOM
      }
      focus() {
        this.observer.ignore((() => {
          tL(this.contentDOM), this.docView.updateSelection()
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
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var tr, sr, Kr, Cr;
        return IL.of(new dL("number" == typeof rr ? pr.m.cursor(rr) : rr, null !== (tr = Lr.y) && void 0 !== tr ? tr : "nearest", null !== (sr = Lr.x) && void 0 !== sr ? sr : "nearest", null !== (Kr = Lr.yMargin) && void 0 !== Kr ? Kr : 5, null !== (Cr = Lr.xMargin) && void 0 !== Cr ? Cr : 5))
      }
      scrollSnapshot() {
        let {
          scrollTop: rr,
          scrollLeft: Lr
        } = this.scrollDOM, tr = this.viewState.scrollAnchorAt(rr);
        return IL.of(new dL(pr.m.cursor(tr.from), "start", "start", tr.top - rr, Lr, !0))
      }
      setTabFocusMode(rr) {
        null == rr ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : "boolean" == typeof rr ? this.inputState.tabFocusMode = rr ? 0 : -1 : 0 != this.inputState.tabFocusMode && (this.inputState.tabFocusMode = Date.now() + rr)
      }
      static domEventHandlers(rr) {
        return QL.define((() => ({})), {
          eventHandlers: rr
        })
      }
      static domEventObservers(rr) {
        return QL.define((() => ({})), {
          eventObservers: rr
        })
      }
      static theme(rr, Lr) {
        let tr = sr.c.newName(),
          pr = [qs.of(tr), kt.of(ws(`.${tr}`, rr))];
        return Lr && Lr.dark && pr.push(Bs.of(!0)), pr
      }
      static baseTheme(rr) {
        return pr.u.lowest(kt.of(ws("." + as, rr, vs)))
      }
      static findFromDOM(rr) {
        var Lr;
        let tr = rr.querySelector(".cm-content"),
          pr = tr && yt.get(tr) || yt.get(rr);
        return (null === (Lr = null === pr || void 0 === pr ? void 0 : pr.root) || void 0 === Lr ? void 0 : Lr.view) || null
      }
    }
    Es.styleModule = kt, Es.inputHandler = TL, Es.clipboardInputFilter = WL, Es.clipboardOutputFilter = PL, Es.scrollHandler = AL, Es.focusChangeEffect = JL, Es.perLineTextDirection = oL, Es.exceptionSink = nL, Es.updateListener = DL, Es.editable = hL, Es.mouseSelectionStyle = iL, Es.dragMovesSelection = FL, Es.clickAddsSelectionRange = YL, Es.fL = rt, Es.blockWrappers = Lt, Es.outerDecorations = tt, Es.atomicRanges = pt, Es.bidiIsolatedRanges = st, Es.cursorScrollMargin = pr.r.define({
      combine: rr => {
        let Lr = 5,
          tr = 5;
        for (let pr of rr) "number" == typeof pr ? Lr = tr = pr : ({
          x: Lr,
          y: tr
        } = pr);
        return {
          x: Lr,
          y: tr
        }
      }
    }), Es.scrollMargins = Ct, Es.darkTheme = Bs, Es.cspNonce = pr.r.define({
      combine: rr => rr.length ? rr[0] : ""
    }), Es.contentAttributes = UL, Es.editorAttributes = zL, Es.lineWrapping = Es.contentAttributes.of({
      class: "cm-lineWrapping"
    }), Es.announce = pr.F.define();
    const Ys = 4096,
      Fs = {};
    class is {
      constructor(rr, Lr, tr, pr, sr, Kr) {
        this.from = rr, this.to = Lr, this.dir = tr, this.isolates = pr, this.fresh = sr, this.order = Kr
      }
      static update(rr, Lr) {
        if (Lr.empty && !rr.some((rr => rr.fresh))) return rr;
        let tr = [],
          pr = rr.length ? rr[rr.length - 1].dir : SL.LTR;
        for (let sr = Math.max(0, rr.length - 10); sr < rr.length; sr++) {
          let Kr = rr[sr];
          Kr.dir != pr || Lr.touchesRange(Kr.from, Kr.to) || tr.push(new is(Lr.mapPos(Kr.from, 1), Lr.mapPos(Kr.to, -1), Kr.dir, Kr.isolates, !1, Kr.order))
        }
        return tr
      }
    }

    function ns(rr, Lr, tr) {
      for (let pr = rr.state.facet(Lr), sr = pr.length - 1; sr >= 0; sr--) {
        let Lr = pr[sr],
          Kr = "function" == typeof Lr ? Lr(rr) : Lr;
        Kr && lr(Kr, tr)
      }
      return tr
    }
    const Ds = cr.mac ? "mac" : cr.windows ? "win" : cr.linux ? "linux" : "key";

    function Ts(rr, Lr, tr) {
      return Lr.altKey && (rr = "Alt-" + rr), Lr.ctrlKey && (rr = "Ctrl-" + rr), Lr.metaKey && (rr = "Meta-" + rr), !1 !== tr && Lr.shiftKey && (rr = "Shift-" + rr), rr
    }
    const Ws = pr.u.default(Es.domEventHandlers({
        keydown: (rr, Lr) => Ms(Os(Lr.state), rr, Lr, "editor")
      })),
      Ps = pr.r.define({
        enables: Ws
      }),
      os = new WeakMap;

    function Os(rr) {
      let Lr = rr.facet(Ps),
        tr = os.get(Lr);
      return tr || os.set(Lr, tr = function(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ds,
          tr = Object.create(null),
          pr = Object.create(null),
          sr = (rr, Lr) => {
            let tr = pr[rr];
            if (null == tr) pr[rr] = Lr;
            else if (tr != Lr) throw new Error("Key binding " + rr + " is used both as a regular binding and as a multi-stroke prefix")
          },
          Kr = (rr, pr, Kr, Cr, br) => {
            var kr, Sr;
            let Rr = tr[rr] || (tr[rr] = Object.create(null)),
              Nr = pr.split(/ (?!$)/).map((rr => function(rr, Lr) {
                const tr = rr.split(/-(?!$)/);
                let pr, sr, Kr, Cr, br = tr[tr.length - 1];
                "Space" == br && (br = " ");
                for (let kr = 0; kr < tr.length - 1; ++kr) {
                  const rr = tr[kr];
                  if (/^(cmd|meta|m)$/i.test(rr)) Cr = !0;
                  else if (/^a(lt)?$/i.test(rr)) pr = !0;
                  else if (/^(c|ctrl|control)$/i.test(rr)) sr = !0;
                  else if (/^s(hift)?$/i.test(rr)) Kr = !0;
                  else {
                    if (!/^mod$/i.test(rr)) throw new Error("Unrecognized modifier name: " + rr);
                    "mac" == Lr ? Cr = !0 : sr = !0
                  }
                }
                return pr && (br = "Alt-" + br), sr && (br = "Ctrl-" + br), Cr && (br = "Meta-" + br), Kr && (br = "Shift-" + br), br
              }(rr, Lr)));
            for (let Lr = 1; Lr < Nr.length; Lr++) {
              let tr = Nr.slice(0, Lr).join(" ");
              sr(tr, !0), Rr[tr] || (Rr[tr] = {
                preventDefault: !0,
                stopPropagation: !1,
                run: [Lr => {
                  let pr = ds = {
                    view: Lr,
                    prefix: tr,
                    scope: rr
                  };
                  return setTimeout((() => {
                    ds == pr && (ds = null)
                  }), Is), !0
                }]
              })
            }
            let yr = Nr.join(" ");
            sr(yr, !1);
            let qr = Rr[yr] || (Rr[yr] = {
              preventDefault: !1,
              stopPropagation: !1,
              run: (null === (Sr = null === (kr = Rr._any) || void 0 === kr ? void 0 : kr.run) || void 0 === Sr ? void 0 : Sr.slice()) || []
            });
            Kr && qr.run.push(Kr), Cr && (qr.preventDefault = !0), br && (qr.stopPropagation = !0)
          };
        for (let Cr of rr) {
          let rr = Cr.scope ? Cr.scope.split(" ") : ["editor"];
          if (Cr.any)
            for (let Lr of rr) {
              let rr = tr[Lr] || (tr[Lr] = Object.create(null));
              rr._any || (rr._any = {
                preventDefault: !1,
                stopPropagation: !1,
                run: []
              });
              let {
                any: pr
              } = Cr;
              for (let Lr in rr) rr[Lr].run.push((rr => pr(rr, Xs)))
            }
          let pr = Cr[Lr] || Cr.key;
          if (pr)
            for (let Lr of rr) Kr(Lr, pr, Cr.run, Cr.preventDefault, Cr.stopPropagation), Cr.shift && Kr(Lr, "Shift-" + pr, Cr.shift, Cr.preventDefault, Cr.stopPropagation)
        }
        return tr
      }(Lr.reduce(((rr, Lr) => rr.concat(Lr)), []))), tr
    }

    function As(rr, Lr, tr) {
      return Ms(Os(rr.state), Lr, rr, tr)
    }
    let ds = null;
    const Is = 4e3;
    let Xs = null;

    function Ms(rr, Lr, tr, sr) {
      Xs = Lr;
      let Sr = function(rr) {
          var Lr = !(br && rr.metaKey && rr.shiftKey && !rr.ctrlKey && !rr.altKey || kr && rr.shiftKey && rr.key && 1 == rr.key.length || "Unidentified" == rr.key) && rr.key || (rr.shiftKey ? Cr : Kr)[rr.keyCode] || rr.key || "Unidentified";
          return "Esc" == Lr && (Lr = "Escape"), "Del" == Lr && (Lr = "Delete"), "Left" == Lr && (Lr = "ArrowLeft"), "Up" == Lr && (Lr = "ArrowUp"), "Right" == Lr && (Lr = "ArrowRight"), "Down" == Lr && (Lr = "ArrowDown"), Lr
        }(Lr),
        Rr = (0, pr.P)(Sr, 0),
        Nr = (0, pr.R)(Rr) == Sr.length && " " != Sr,
        yr = "",
        qr = !1,
        Br = !1,
        ar = !1;
      ds && ds.view == tr && ds.scope == sr && (yr = ds.prefix + " ", Bp.indexOf(Lr.keyCode) < 0 && (Br = !0, ds = null));
      let er, Zr, vr = new Set,
        wr = rr => {
          if (rr) {
            for (let Lr of rr.run)
              if (!vr.has(Lr) && (vr.add(Lr), Lr(tr))) return rr.stopPropagation && (ar = !0), !0;
            rr.preventDefault && (rr.stopPropagation && (ar = !0), Br = !0)
          }
          return !1
        },
        xr = rr[sr];
      return xr && (wr(xr[yr + Ts(Sr, Lr, !Nr)]) ? qr = !0 : !Nr || !(Lr.altKey || Lr.metaKey || Lr.ctrlKey) || cr.windows && Lr.ctrlKey && Lr.altKey || cr.mac && Lr.altKey && !Lr.ctrlKey && !Lr.metaKey || !(er = Kr[Lr.keyCode]) || er == Sr ? Nr && Lr.shiftKey && wr(xr[yr + Ts(Sr, Lr, !0)]) && (qr = !0) : (wr(xr[yr + Ts(er, Lr, !0)]) || Lr.shiftKey && (Zr = Cr[Lr.keyCode]) != Sr && Zr != er && wr(xr[yr + Ts(Zr, Lr, !1)])) && (qr = !0), !qr && wr(xr._any) && (qr = !0)), Br && (qr = !0), qr && ar && Lr.stopPropagation(), Xs = null, qr
    }
    class hs {
      constructor(rr, Lr, tr, pr, sr) {
        this.className = rr, this.left = Lr, this.top = tr, this.width = pr, this.height = sr
      }
      draw() {
        let rr = document.createElement("div");
        return rr.className = this.className, this.adjust(rr), rr
      }
      update(rr, Lr) {
        return Lr.className == this.className && (this.adjust(rr), !0)
      }
      adjust(rr) {
        rr.style.left = this.left + "px", rr.style.top = this.top + "px", null != this.width && (rr.style.width = this.width + "px"), rr.style.height = this.height + "px"
      }
      eq(rr) {
        return this.left == rr.left && this.top == rr.top && this.width == rr.width && this.height == rr.height && this.className == rr.className
      }
      static forRange(rr, Lr, tr) {
        if (tr.empty) {
          let pr = rr.coordsAtPos(tr.head, tr.assoc || 1);
          if (!pr) return [];
          let sr = ms(rr);
          return [new hs(Lr, pr.left - sr.left, pr.top - sr.top, null, pr.bottom - pr.top)]
        }
        return function(rr, Lr, tr) {
          if (tr.to <= rr.viewport.from || tr.from >= rr.viewport.to) return [];
          let pr = Math.max(tr.from, rr.viewport.from),
            sr = Math.min(tr.to, rr.viewport.to),
            Kr = rr.textDirection == SL.LTR,
            Cr = rr.contentDOM,
            br = Cr.getBoundingClientRect(),
            kr = ms(rr),
            Sr = Cr.querySelector(".cm-line"),
            Rr = Sr && window.getComputedStyle(Sr),
            Nr = br.left + (Rr ? parseInt(Rr.paddingLeft) + Math.min(0, parseInt(Rr.textIndent)) : 0),
            yr = br.right - (Rr ? parseInt(Rr.paddingRight) : 0),
            qr = It(rr, pr, 1),
            Br = It(rr, sr, -1),
            ar = qr.type == Fr.Text ? qr : null,
            er = Br.type == Fr.Text ? Br : null;
          ar && (rr.lineWrapping || qr.widgetLineBreaks) && (ar = Gs(rr, pr, 1, ar));
          er && (rr.lineWrapping || Br.widgetLineBreaks) && (er = Gs(rr, sr, -1, er));
          if (ar && er && ar.from == er.from && ar.to == er.to) return vr(wr(tr.from, tr.to, ar));
          {
            let Lr = ar ? wr(tr.from, null, ar) : xr(qr, !1),
              pr = er ? wr(null, tr.to, er) : xr(Br, !0),
              sr = [];
            return (ar || qr).to < (er || Br).from - (ar && er ? 1 : 0) || qr.widgetLineBreaks > 1 && Lr.bottom + rr.defaultLineHeight / 2 < pr.top ? sr.push(Zr(Nr, Lr.bottom, yr, pr.top)) : Lr.bottom < pr.top && rr.elementAtHeight((Lr.bottom + pr.top) / 2).type == Fr.Text && (Lr.bottom = pr.top = (Lr.bottom + pr.top) / 2), vr(Lr).concat(sr).concat(vr(pr))
          }

          function Zr(rr, tr, pr, sr) {
            return new hs(Lr, rr - kr.left, tr - kr.top, Math.max(0, pr - rr), sr - tr)
          }

          function vr(rr) {
            let {
              top: Lr,
              bottom: tr,
              horizontal: pr
            } = rr, sr = [];
            for (let Kr = 0; Kr < pr.length; Kr += 2) sr.push(Zr(pr[Kr], Lr, pr[Kr + 1], tr));
            return sr
          }

          function wr(Lr, tr, pr) {
            let sr = 1e9,
              Cr = -1e9,
              br = [];

            function kr(Lr, tr, kr, Sr, Rr) {
              let qr = rr.coordsAtPos(Lr, Lr == pr.to ? -2 : 2),
                Br = rr.coordsAtPos(kr, kr == pr.from ? 2 : -2);
              qr && Br && (sr = Math.min(qr.top, Br.top, sr), Cr = Math.max(qr.bottom, Br.bottom, Cr), Rr == SL.LTR ? br.push(Kr && tr ? Nr : qr.left, Kr && Sr ? yr : Br.right) : br.push(!Kr && Sr ? Nr : Br.left, !Kr && tr ? yr : qr.right))
            }
            let Sr = null !== Lr && void 0 !== Lr ? Lr : pr.from,
              Rr = null !== tr && void 0 !== tr ? tr : pr.to;
            for (let Kr of rr.qtr)
              if (Kr.to > Sr && Kr.from < Rr)
                for (let pr = Math.max(Kr.from, Sr), sr = Math.min(Kr.to, Rr);;) {
                  let Kr = rr.state.doc.lineAt(pr);
                  for (let Cr of rr.bidiSpans(Kr)) {
                    let rr = Cr.from + Kr.from,
                      br = Cr.to + Kr.from;
                    if (rr >= sr) break;
                    br > pr && kr(Math.max(rr, pr), null == Lr && rr <= Sr, Math.min(br, sr), null == tr && br >= Rr, Cr.dir)
                  }
                  if (pr = Kr.to + 1, pr >= sr) break
                }
            return 0 == br.length && kr(Sr, null == Lr, Rr, null == tr, rr.textDirection), {
              top: sr,
              bottom: Cr,
              horizontal: br
            }
          }

          function xr(rr, Lr) {
            let tr = br.top + (Lr ? rr.top : rr.bottom);
            return {
              top: tr,
              bottom: tr,
              horizontal: []
            }
          }
        }(rr, Lr, tr)
      }
    }

    function ms(rr) {
      let Lr = rr.scrollDOM.getBoundingClientRect();
      return {
        left: (rr.textDirection == SL.LTR ? Lr.left : Lr.right - rr.scrollDOM.clientWidth * rr.scaleX) - rr.scrollDOM.scrollLeft * rr.scaleX,
        top: Lr.top - rr.scrollDOM.scrollTop * rr.scaleY
      }
    }

    function Gs(rr, Lr, tr, pr) {
      let sr = rr.coordsAtPos(Lr, 2 * tr);
      if (!sr) return pr;
      let Kr = rr.dom.getBoundingClientRect(),
        Cr = (sr.top + sr.bottom) / 2,
        br = rr.posAtCoords({
          x: Kr.left + 1,
          y: Cr
        }),
        kr = rr.posAtCoords({
          x: Kr.right - 1,
          y: Cr
        });
      return null == br || null == kr ? pr : {
        from: Math.max(pr.from, Math.min(br, kr)),
        to: Math.min(pr.to, Math.max(br, kr))
      }
    }
    class Qs {
      constructor(rr, Lr) {
        this.view = rr, this.layer = Lr, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
          read: this.measure.bind(this),
          write: this.draw.bind(this)
        }, this.dom = rr.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), Lr.above && this.dom.classList.add("cm-layer-above"), Lr.class && this.dom.classList.add(Lr.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this.setOrder(rr.state), rr.requestMeasure(this.measureReq), Lr.mount && Lr.mount(this.dom, rr)
      }
      update(rr) {
        rr.startState.facet(Vs) != rr.state.facet(Vs) && this.setOrder(rr.state), (this.layer.update(rr, this.dom) || rr.geometryChanged) && (this.scale(), rr.view.requestMeasure(this.measureReq))
      }
      docViewUpdate(rr) {
        !1 !== this.layer.updateOnDocViewUpdate && rr.requestMeasure(this.measureReq)
      }
      setOrder(rr) {
        let Lr = 0,
          tr = rr.facet(Vs);
        for (; Lr < tr.length && tr[Lr] != this.layer;) Lr++;
        this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - Lr)
      }
      measure() {
        return this.layer.markers(this.view)
      }
      scale() {
        let {
          scaleX: rr,
          scaleY: Lr
        } = this.view;
        rr == this.scaleX && Lr == this.scaleY || (this.scaleX = rr, this.scaleY = Lr, this.dom.style.transform = `scale(${1/rr}, ${1/Lr})`)
      }
      draw(rr) {
        if (rr.length != this.drawn.length || rr.some(((rr, Lr) => {
            return tr = rr, pr = this.drawn[Lr], !(tr.constructor == pr.constructor && tr.eq(pr));
            var tr, pr
          }))) {
          let Lr = this.dom.firstChild,
            tr = 0;
          for (let pr of rr) pr.update && Lr && pr.constructor && this.drawn[tr].constructor && pr.update(Lr, this.drawn[tr]) ? (Lr = Lr.nextSibling, tr++) : this.dom.insertBefore(pr.draw(), Lr);
          for (; Lr;) {
            let rr = Lr.nextSibling;
            Lr.remove(), Lr = rr
          }
          this.drawn = rr, cr.webkit && (this.dom.style.display = this.dom.firstChild ? "" : "none")
        }
      }
      destroy() {
        this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove()
      }
    }
    const Vs = pr.r.define();

    function zs(rr) {
      return [QL.define((Lr => new Qs(Lr, rr))), Vs.of(rr)]
    }
    const Us = pr.r.define({
      combine: rr => (0, pr.V)(rr, {
        cursorBlinkRate: 1200,
        drawRangeCursor: !0,
        iosSelectionHandles: !0
      }, {
        cursorBlinkRate: (rr, Lr) => Math.min(rr, Lr),
        drawRangeCursor: (rr, Lr) => rr || Lr
      })
    });

    function rK() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Us.of(rr), tK, sK, KK, OL.of(!0)]
    }

    function LK(rr) {
      return rr.startState.facet(Us) != rr.state.facet(Us)
    }
    const tK = zs({
      above: !0,
      markers(rr) {
        let {
          state: Lr
        } = rr, tr = Lr.facet(Us), sr = [];
        for (let Kr of Lr.selection.Ye) {
          let Cr = Kr == Lr.selection.main;
          if (Kr.empty || tr.drawRangeCursor && !(Cr && cr.ios && tr.iosSelectionHandles)) {
            let Lr = Cr ? "cm-cursor cm-cursor-primary" : "cm-cursor cm-cursor-secondary",
              tr = Kr.empty ? Kr : pr.m.cursor(Kr.head, Kr.assoc);
            for (let pr of hs.forRange(rr, Lr, tr)) sr.push(pr)
          }
        }
        return sr
      },
      update(rr, Lr) {
        rr.transactions.some((rr => rr.selection)) && (Lr.style.animationName = "cm-blink" == Lr.style.animationName ? "cm-blink2" : "cm-blink");
        let tr = LK(rr);
        return tr && pK(rr.state, Lr), rr.docChanged || rr.selectionSet || tr
      },
      mount(rr, Lr) {
        pK(Lr.state, rr)
      },
      class: "cm-cursorLayer"
    });

    function pK(rr, Lr) {
      Lr.style.animationDuration = rr.facet(Us).cursorBlinkRate + "ms"
    }
    const sK = zs({
        above: !1,
        markers(rr) {
          let Lr = [],
            {
              main: tr,
              Ye: sr
            } = rr.state.selection;
          for (let pr of sr)
            if (!pr.empty)
              for (let tr of hs.forRange(rr, "cm-selectionBackground", pr)) Lr.push(tr);
          if (cr.ios && !tr.empty && rr.state.facet(Us).iosSelectionHandles) {
            for (let sr of hs.forRange(rr, "cm-selectionHandle cm-selectionHandle-start", pr.m.cursor(tr.from, 1))) Lr.push(sr);
            for (let sr of hs.forRange(rr, "cm-selectionHandle cm-selectionHandle-end", pr.m.cursor(tr.to, 1))) Lr.push(sr)
          }
          return Lr
        },
        update: (rr, Lr) => rr.docChanged || rr.selectionSet || rr.viewportChanged || LK(rr),
        class: "cm-selectionLayer"
      }),
      KK = pr.u.highest(Es.theme({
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
      CK = pr.F.define({
        map: (rr, Lr) => null == rr ? null : Lr.mapPos(rr)
      }),
      bK = pr.I.define({
        create: () => null,
        update: (rr, Lr) => (null != rr && (rr = Lr.changes.mapPos(rr)), Lr.effects.reduce(((rr, Lr) => Lr.is(CK) ? Lr.value : rr), rr))
      }),
      kK = QL.fromClass(class {
        constructor(rr) {
          this.view = rr, this.cursor = null, this.measureReq = {
            read: this.readPos.bind(this),
            write: this.drawCursor.bind(this)
          }
        }
        update(rr) {
          var Lr;
          let tr = rr.state.field(bK);
          null == tr ? null != this.cursor && (null === (Lr = this.cursor) || void 0 === Lr || Lr.remove(), this.cursor = null) : (this.cursor || (this.cursor = this.view.scrollDOM.appendChild(document.createElement("div")), this.cursor.className = "cm-dropCursor"), (rr.startState.field(bK) != tr || rr.docChanged || rr.geometryChanged) && this.view.requestMeasure(this.measureReq))
        }
        readPos() {
          let {
            view: rr
          } = this, Lr = rr.state.field(bK), tr = null != Lr && rr.coordsAtPos(Lr);
          if (!tr) return null;
          let pr = rr.scrollDOM.getBoundingClientRect();
          return {
            left: tr.left - pr.left + rr.scrollDOM.scrollLeft * rr.scaleX,
            top: tr.top - pr.top + rr.scrollDOM.scrollTop * rr.scaleY,
            height: tr.bottom - tr.top
          }
        }
        drawCursor(rr) {
          if (this.cursor) {
            let {
              scaleX: Lr,
              scaleY: tr
            } = this.view;
            rr ? (this.cursor.style.left = rr.left / Lr + "px", this.cursor.style.top = rr.top / tr + "px", this.cursor.style.height = rr.height / tr + "px") : this.cursor.style.left = "-100000px"
          }
        }
        destroy() {
          this.cursor && this.cursor.remove()
        }
        setDropPos(rr) {
          this.view.state.field(bK) != rr && this.view.dispatch({
            effects: CK.of(rr)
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

    function SK() {
      return [bK, kK]
    }

    function RK(rr, Lr, tr, pr, sr) {
      Lr.lastIndex = 0;
      for (let Kr, Cr = rr.iterRange(tr, pr), br = tr; !Cr.next().done; br += Cr.value.length)
        if (!Cr.lineBreak)
          for (; Kr = Lr.exec(Cr.value);) sr(br + Kr.index, Kr)
    }
    class NK {
      constructor(rr) {
        const {
          regexp: Lr,
          decoration: tr,
          decorate: pr,
          boundary: sr,
          maxLength: Kr = 1e3
        } = rr;
        if (!Lr.global) throw new RangeError("The regular expression given to MatchDecorator should have its 'g' flag set");
        if (this.regexp = Lr, pr) this.addMatch = (rr, Lr, tr, sr) => pr(sr, tr, tr + rr[0].length, rr, Lr);
        else if ("function" == typeof tr) this.addMatch = (rr, Lr, pr, sr) => {
          let Kr = tr(rr, Lr, pr);
          Kr && sr(pr, pr + rr[0].length, Kr)
        };
        else {
          if (!tr) throw new RangeError("Either 'decorate' or 'decoration' should be provided to MatchDecorator");
          this.addMatch = (rr, Lr, pr, sr) => sr(pr, pr + rr[0].length, tr)
        }
        this.boundary = sr, this.maxLength = Kr
      }
      createDeco(rr) {
        let Lr = new pr.w,
          tr = Lr.add.bind(Lr);
        for (let {
            from: pr,
            to: sr
          }
          of
          function(rr, Lr) {
            let tr = rr.qtr;
            if (1 == tr.length && tr[0].from == rr.viewport.from && tr[0].to == rr.viewport.to) return tr;
            let pr = [];
            for (let {
                from: sr,
                to: Kr
              }
              of tr) sr = Math.max(rr.state.doc.lineAt(sr).from, sr - Lr), Kr = Math.min(rr.state.doc.lineAt(Kr).to, Kr + Lr), pr.length && pr[pr.length - 1].to >= sr ? pr[pr.length - 1].to = Kr : pr.push({
              from: sr,
              to: Kr
            });
            return pr
          }(rr, this.maxLength)) RK(rr.state.doc, this.regexp, pr, sr, ((Lr, pr) => this.addMatch(pr, rr, Lr, tr)));
        return Lr.finish()
      }
      updateDeco(rr, Lr) {
        let tr = 1e9,
          pr = -1;
        return rr.docChanged && rr.changes.iterChanges(((Lr, sr, Kr, Cr) => {
          Cr >= rr.view.viewport.from && Kr <= rr.view.viewport.to && (tr = Math.min(Kr, tr), pr = Math.max(Cr, pr))
        })), rr.viewportMoved || pr - tr > 1e3 ? this.createDeco(rr.view) : pr > -1 ? this.updateRange(rr.view, Lr.map(rr.changes), tr, pr) : Lr
      }
      updateRange(rr, Lr, tr, pr) {
        for (let sr of rr.qtr) {
          let Kr = Math.max(sr.from, tr),
            Cr = Math.min(sr.to, pr);
          if (Cr >= Kr) {
            let tr = rr.state.doc.lineAt(Kr),
              pr = tr.to < Cr ? rr.state.doc.lineAt(Cr) : tr,
              br = Math.max(sr.from, tr.from),
              kr = Math.min(sr.to, pr.to);
            if (this.boundary) {
              for (; Kr > tr.from; Kr--)
                if (this.boundary.test(tr.text[Kr - 1 - tr.from])) {
                  br = Kr;
                  break
                } for (; Cr < pr.to; Cr++)
                if (this.boundary.test(pr.text[Cr - pr.from])) {
                  kr = Cr;
                  break
                }
            }
            let Sr, Rr = [],
              Nr = (rr, Lr, tr) => Rr.push(tr.range(rr, Lr));
            if (tr == pr)
              for (this.regexp.lastIndex = br - tr.from;
                (Sr = this.regexp.exec(tr.text)) && Sr.index < kr - tr.from;) this.addMatch(Sr, rr, Sr.index + tr.from, Nr);
            else RK(rr.state.doc, this.regexp, br, kr, ((Lr, tr) => this.addMatch(tr, rr, Lr, Nr)));
            Lr = Lr.update({
              filterFrom: br,
              filterTo: kr,
              filter: (rr, Lr) => rr < br || Lr > kr,
              add: Rr
            })
          }
        }
        return Lr
      }
    }
    const yK = null != /x/.unicode ? "gu" : "g",
      qK = new RegExp("[\0-\b\n-\x1f\x7f-\x9f\xad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]", yK),
      BK = {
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
    let aK = null;
    const eK = pr.r.define({
      combine(rr) {
        let Lr = (0, pr.V)(rr, {
          render: null,
          specialChars: qK,
          addSpecialChars: null
        });
        return (Lr.replaceTabs = ! function() {
          var rr;
          if (null == aK && "undefined" != typeof document && document.body) {
            let Lr = document.body.style;
            aK = null != (null !== (rr = Lr.tabSize) && void 0 !== rr ? rr : Lr.MozTabSize)
          }
          return aK || !1
        }()) && (Lr.specialChars = new RegExp("\t|" + Lr.specialChars.source, yK)), Lr.addSpecialChars && (Lr.specialChars = new RegExp(Lr.specialChars.source + "|" + Lr.addSpecialChars.source, yK)), Lr
      }
    });

    function ZK() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [eK.of(rr), vK || (vK = QL.fromClass(class {
        constructor(rr) {
          this.view = rr, this.fL = ir.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(rr.state.facet(eK)), this.fL = this.decorator.createDeco(rr)
        }
        makeDecorator(rr) {
          return new NK({
            regexp: rr.specialChars,
            decoration: (Lr, tr, sr) => {
              let {
                doc: Kr
              } = tr.state, Cr = (0, pr.P)(Lr[0], 0);
              if (9 == Cr) {
                let rr = Kr.lineAt(sr),
                  Lr = tr.state.tabSize,
                  Cr = (0, pr.W)(rr.text, Lr, sr - rr.from);
                return ir.replace({
                  widget: new xK((Lr - Cr % Lr) * this.view.defaultCharacterWidth / this.view.scaleX)
                })
              }
              return this.decorationCache[Cr] || (this.decorationCache[Cr] = ir.replace({
                widget: new wK(rr, Cr)
              }))
            },
            boundary: rr.replaceTabs ? void 0 : /[^]/
          })
        }
        update(rr) {
          let Lr = rr.state.facet(eK);
          rr.startState.facet(eK) != Lr ? (this.decorator = this.makeDecorator(Lr), this.fL = this.decorator.createDeco(rr.view)) : this.fL = this.decorator.updateDeco(rr, this.fL)
        }
      }, {
        fL: rr => rr.fL
      }))]
    }
    let vK = null;
    class wK extends Yr {
      constructor(rr, Lr) {
        super(), this.options = rr, this.code = Lr
      }
      eq(rr) {
        return rr.code == this.code
      }
      toDOM(rr) {
        let Lr = function(rr) {
            return rr >= 32 ? "\u2022" : 10 == rr ? "\u2424" : String.fromCharCode(9216 + rr)
          }(this.code),
          tr = rr.state.phrase("Control character") + " " + (BK[this.code] || "0x" + this.code.toString(16)),
          pr = this.options.render && this.options.render(this.code, tr, Lr);
        if (pr) return pr;
        let sr = document.createElement("span");
        return sr.textContent = Lr, sr.title = tr, sr.setAttribute("aria-label", tr), sr.className = "cm-specialChar", sr
      }
      ignoreEvent() {
        return !1
      }
    }
    class xK extends Yr {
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

    function jK() {
      return cK
    }
    const gK = ir.line({
        class: "cm-activeLine"
      }),
      cK = QL.fromClass(class {
        constructor(rr) {
          this.fL = this.getDeco(rr)
        }
        update(rr) {
          (rr.docChanged || rr.selectionSet) && (this.fL = this.getDeco(rr.view))
        }
        getDeco(rr) {
          let Lr = -1,
            tr = [];
          for (let pr of rr.state.selection.Ye) {
            let sr = rr.lineBlockAt(pr.head);
            sr.from > Lr && (tr.push(gK.range(sr.from)), Lr = sr.from)
          }
          return ir.set(tr)
        }
      }, {
        fL: rr => rr.fL
      });
    class lK extends Yr {
      constructor(rr) {
        super(), this.content = rr
      }
      toDOM(rr) {
        let Lr = document.createElement("span");
        return Lr.className = "cm-placeholder", Lr.style.pointerEvents = "none", Lr.appendChild("string" == typeof this.content ? document.createTextNode(this.content) : "function" == typeof this.content ? this.content(rr) : this.content.cloneNode(!0)), Lr.setAttribute("aria-hidden", "true"), Lr
      }
      coordsAt(rr) {
        let Lr = rr.firstChild ? dr(rr.firstChild) : [];
        if (!Lr.length) return null;
        let tr = window.getComputedStyle(rr.parentNode),
          pr = Gr(Lr[0], "rtl" != tr.direction),
          sr = parseInt(tr.lineHeight);
        return pr.bottom - pr.top > 1.5 * sr ? {
          left: pr.left,
          right: pr.right,
          top: pr.top,
          bottom: pr.top + sr
        } : pr
      }
      ignoreEvent() {
        return !1
      }
    }

    function fK(rr) {
      let Lr = QL.fromClass(class {
        constructor(Lr) {
          this.view = Lr, this.placeholder = rr ? ir.set([ir.widget({
            widget: new lK(rr),
            side: 1
          }).range(0)]) : ir.none
        }
        get fL() {
          return this.view.state.doc.length ? ir.none : this.placeholder
        }
      }, {
        fL: rr => rr.fL
      });
      return "string" == typeof rr ? [Lr, Es.contentAttributes.of({
        "aria-placeholder": rr
      })] : Lr
    }
    const uK = 2e3;

    function HK(rr, Lr) {
      let tr = rr.posAtCoords({
          x: Lr.clientX,
          y: Lr.clientY
        }, !1),
        sr = rr.state.doc.lineAt(tr),
        Kr = tr - sr.from,
        Cr = Kr > uK ? -1 : Kr == sr.length ? function(rr, Lr) {
          let tr = rr.coordsAtPos(rr.viewport.from);
          return tr ? Math.round(Math.abs((tr.left - Lr) / rr.defaultCharacterWidth)) : -1
        }(rr, Lr.clientX) : (0, pr.W)(sr.text, rr.state.tabSize, tr - sr.from);
      return {
        line: sr.number,
        col: Cr,
        off: Kr
      }
    }

    function EK(rr, Lr) {
      let tr = HK(rr, Lr),
        sr = rr.state.selection;
      return tr ? {
        update(rr) {
          if (rr.docChanged) {
            let Lr = rr.changes.mapPos(rr.startState.doc.line(tr.line).from),
              pr = rr.state.doc.lineAt(Lr);
            tr = {
              line: pr.number,
              col: tr.col,
              off: Math.min(tr.off, pr.length)
            }, sr = sr.map(rr.changes)
          }
        },
        get(Lr, Kr, Cr) {
          let br = HK(rr, Lr);
          if (!br) return sr;
          let kr = function(rr, Lr, tr) {
            let sr = Math.min(Lr.line, tr.line),
              Kr = Math.max(Lr.line, tr.line),
              Cr = [];
            if (Lr.off > uK || tr.off > uK || Lr.col < 0 || tr.col < 0) {
              let br = Math.min(Lr.off, tr.off),
                kr = Math.max(Lr.off, tr.off);
              for (let Lr = sr; Lr <= Kr; Lr++) {
                let tr = rr.doc.line(Lr);
                tr.length <= kr && Cr.push(pr.m.range(tr.from + br, tr.to + kr))
              }
            } else {
              let br = Math.min(Lr.col, tr.col),
                kr = Math.max(Lr.col, tr.col);
              for (let Lr = sr; Lr <= Kr; Lr++) {
                let tr = rr.doc.line(Lr),
                  sr = (0, pr.ab)(tr.text, br, rr.tabSize, !0);
                if (sr < 0) Cr.push(pr.m.cursor(tr.to));
                else {
                  let Lr = (0, pr.ab)(tr.text, kr, rr.tabSize);
                  Cr.push(pr.m.range(tr.from + sr, tr.from + Lr))
                }
              }
            }
            return Cr
          }(rr.state, tr, br);
          return kr.length ? Cr ? pr.m.create(kr.concat(sr.Ye)) : pr.m.create(kr) : sr
        }
      } : null
    }

    function YK(rr) {
      let Lr = (null === rr || void 0 === rr ? void 0 : rr.eventFilter) || (rr => rr.altKey && 0 == rr.button);
      return Es.mouseSelectionStyle.of(((rr, tr) => Lr(tr) ? EK(rr, tr) : null))
    }
    const FK = {
        Alt: [18, rr => !!rr.altKey],
        Control: [17, rr => !!rr.ctrlKey],
        Shift: [16, rr => !!rr.shiftKey],
        Meta: [91, rr => !!rr.metaKey]
      },
      iK = {
        style: "cursor: crosshair"
      };

    function nK() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        [Lr, tr] = FK[rr.key || "Alt"],
        pr = QL.fromClass(class {
          constructor(rr) {
            this.view = rr, this.isDown = !1
          }
          set(rr) {
            this.isDown != rr && (this.isDown = rr, this.view.update([]))
          }
        }, {
          eventObservers: {
            keydown(rr) {
              this.set(rr.keyCode == Lr || tr(rr))
            },
            keyup(rr) {
              rr.keyCode != Lr && tr(rr) || this.set(!1)
            },
            mousemove(rr) {
              this.set(tr(rr))
            }
          }
        });
      return [pr, Es.contentAttributes.of((rr => {
        var Lr;
        return (null === (Lr = rr.plugin(pr)) || void 0 === Lr ? void 0 : Lr.isDown) ? iK : null
      }))]
    }
    const DK = "-10000px";
    class TK {
      constructor(rr, Lr, tr, pr) {
        this.facet = Lr, this.createTooltipView = tr, this.removeTooltipView = pr, this.input = rr.state.facet(Lr), this.tooltips = this.input.filter((rr => rr));
        let sr = null;
        this.tooltipViews = this.tooltips.map((rr => sr = tr(rr, sr)))
      }
      update(rr, Lr) {
        var tr;
        let pr = rr.state.facet(this.facet),
          sr = pr.filter((rr => rr));
        if (pr === this.input) {
          for (let Lr of this.tooltipViews) Lr.update && Lr.update(rr);
          return !1
        }
        let Kr = [],
          Cr = Lr ? [] : null;
        for (let br = 0; br < sr.length; br++) {
          let tr = sr[br],
            pr = -1;
          if (tr) {
            for (let rr = 0; rr < this.tooltips.length; rr++) {
              let Lr = this.tooltips[rr];
              Lr && Lr.create == tr.create && (pr = rr)
            }
            if (pr < 0) Kr[br] = this.createTooltipView(tr, br ? Kr[br - 1] : null), Cr && (Cr[br] = !!tr.above);
            else {
              let tr = Kr[br] = this.tooltipViews[pr];
              Cr && (Cr[br] = Lr[pr]), tr.update && tr.update(rr)
            }
          }
        }
        for (let br of this.tooltipViews) Kr.indexOf(br) < 0 && (this.removeTooltipView(br), null === (tr = br.destroy) || void 0 === tr || tr.call(br));
        return Lr && (Cr.forEach(((rr, tr) => Lr[tr] = rr)), Lr.length = Cr.length), this.input = pr, this.tooltips = sr, this.tooltipViews = Kr, !0
      }
    }

    function JK(rr) {
      let Lr = rr.dom.ownerDocument.documentElement;
      return {
        top: 0,
        left: 0,
        bottom: Lr.clientHeight,
        right: Lr.clientWidth
      }
    }
    const WK = pr.r.define({
        combine: rr => {
          var Lr, tr, pr;
          return {
            position: cr.ios ? "absolute" : (null === (Lr = rr.find((rr => rr.position))) || void 0 === Lr ? void 0 : Lr.position) || "fixed",
            parent: (null === (tr = rr.find((rr => rr.parent))) || void 0 === tr ? void 0 : tr.parent) || null,
            tooltipSpace: (null === (pr = rr.find((rr => rr.tooltipSpace))) || void 0 === pr ? void 0 : pr.tooltipSpace) || JK
          }
        }
      }),
      PK = new WeakMap,
      oK = QL.fromClass(class {
        constructor(rr) {
          this.view = rr, this.above = [], this.inView = !0, this.madeAbsolute = !1, this.lastTransaction = 0, this.measureTimeout = -1;
          let Lr = rr.state.facet(WK);
          this.position = Lr.position, this.parent = Lr.parent, this.classes = rr.themeClasses, this.createContainer(), this.measureReq = {
            read: this.readMeasure.bind(this),
            write: this.writeMeasure.bind(this),
            key: this
          }, this.resizeObserver = "function" == typeof ResizeObserver ? new ResizeObserver((() => this.measureSoon())) : null, this.manager = new TK(rr, IK, ((rr, Lr) => this.createTooltip(rr, Lr)), (rr => {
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
          let Lr = this.manager.update(rr, this.above);
          Lr && this.observeIntersection();
          let tr = Lr || rr.geometryChanged,
            pr = rr.state.facet(WK);
          if (pr.position != this.position && !this.madeAbsolute) {
            this.position = pr.position;
            for (let rr of this.manager.tooltipViews) rr.dom.style.position = this.position;
            tr = !0
          }
          if (pr.parent != this.parent) {
            this.parent && this.container.remove(), this.parent = pr.parent, this.createContainer();
            for (let rr of this.manager.tooltipViews) this.container.appendChild(rr.dom);
            tr = !0
          } else this.parent && this.view.themeClasses != this.classes && (this.classes = this.container.className = this.view.themeClasses);
          tr && this.maybeMeasure()
        }
        createTooltip(rr, Lr) {
          let tr = rr.create(this.view),
            pr = Lr ? Lr.dom : null;
          if (tr.dom.classList.add("cm-tooltip"), rr.arrow && !tr.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")) {
            let rr = document.createElement("div");
            rr.className = "cm-tooltip-arrow", tr.dom.appendChild(rr)
          }
          return tr.dom.style.position = this.position, tr.dom.style.top = DK, tr.dom.style.left = "0px", this.container.insertBefore(tr.dom, pr), tr.mount && tr.mount(this.view), this.resizeObserver && this.resizeObserver.observe(tr.dom), tr
        }
        destroy() {
          var rr, Lr, tr;
          this.view.win.removeEventListener("resize", this.measureSoon);
          for (let pr of this.manager.tooltipViews) pr.dom.remove(), null === (rr = pr.destroy) || void 0 === rr || rr.call(pr);
          this.parent && this.container.remove(), null === (Lr = this.resizeObserver) || void 0 === Lr || Lr.disconnect(), null === (tr = this.intersectionObserver) || void 0 === tr || tr.disconnect(), clearTimeout(this.measureTimeout)
        }
        readMeasure() {
          let rr = 1,
            Lr = 1,
            tr = !1;
          if ("fixed" == this.position && this.manager.tooltipViews.length) {
            let {
              dom: rr
            } = this.manager.tooltipViews[0];
            if (cr.safari) {
              let Lr = rr.getBoundingClientRect();
              tr = Math.abs(Lr.top + 1e4) > 1 || Math.abs(Lr.left) > 1
            } else tr = !!rr.offsetParent && rr.offsetParent != this.container.ownerDocument.body
          }
          if (tr || "absolute" == this.position)
            if (this.parent) {
              let tr = this.parent.getBoundingClientRect();
              tr.width && tr.height && (rr = tr.width / this.parent.offsetWidth, Lr = tr.height / this.parent.offsetHeight)
            } else({
              scaleX: rr,
              scaleY: Lr
            } = this.view.viewState);
          let pr = this.view.scrollDOM.getBoundingClientRect(),
            sr = bt(this.view);
          return {
            visible: {
              left: pr.left + sr.left,
              top: pr.top + sr.top,
              right: pr.right - sr.right,
              bottom: pr.bottom - sr.bottom
            },
            parent: this.parent ? this.container.getBoundingClientRect() : this.view.dom.getBoundingClientRect(),
            pos: this.manager.tooltips.map(((rr, Lr) => {
              let tr = this.manager.tooltipViews[Lr];
              return tr.getCoords ? tr.getCoords(rr.pos) : this.view.coordsAtPos(rr.pos)
            })),
            size: this.manager.tooltipViews.map((rr => {
              let {
                dom: Lr
              } = rr;
              return Lr.getBoundingClientRect()
            })),
            space: this.view.state.facet(WK).tooltipSpace(this.view),
            scaleX: rr,
            scaleY: Lr,
            makeAbsolute: tr
          }
        }
        writeMeasure(rr) {
          var Lr;
          if (rr.makeAbsolute) {
            this.madeAbsolute = !0, this.position = "absolute";
            for (let rr of this.manager.tooltipViews) rr.dom.style.position = "absolute"
          }
          let {
            visible: tr,
            space: pr,
            scaleX: sr,
            scaleY: Kr
          } = rr, Cr = [];
          for (let br = 0; br < this.manager.tooltips.length; br++) {
            let kr = this.manager.tooltips[br],
              Sr = this.manager.tooltipViews[br],
              {
                dom: Rr
              } = Sr,
              Nr = rr.pos[br],
              yr = rr.size[br];
            if (!Nr || !1 !== kr.clip && (Nr.bottom <= Math.max(tr.top, pr.top) || Nr.top >= Math.min(tr.bottom, pr.bottom) || Nr.right < Math.max(tr.left, pr.left) - .1 || Nr.left > Math.min(tr.right, pr.right) + .1)) {
              Rr.style.top = DK;
              continue
            }
            let qr = kr.arrow ? Sr.dom.querySelector(".cm-tooltip-arrow") : null,
              Br = qr ? 7 : 0,
              ar = yr.right - yr.left,
              er = null !== (Lr = PK.get(Sr)) && void 0 !== Lr ? Lr : yr.bottom - yr.top,
              Zr = Sr.offset || dK,
              vr = this.view.textDirection == SL.LTR,
              wr = yr.width > pr.right - pr.left ? vr ? pr.left : pr.right - yr.width : vr ? Math.max(pr.left, Math.min(Nr.left - (qr ? 14 : 0) + Zr.x, pr.right - ar)) : Math.min(Math.max(pr.left, Nr.left - ar + (qr ? 14 : 0) - Zr.x), pr.right - ar),
              xr = this.above[br];
            !kr.strictSide && (xr ? Nr.top - er - Br - Zr.y < pr.top : Nr.bottom + er + Br + Zr.y > pr.bottom) && xr == pr.bottom - Nr.bottom > Nr.top - pr.top && (xr = this.above[br] = !xr);
            let jr = (xr ? Nr.top - pr.top : pr.bottom - Nr.bottom) - Br;
            if (jr < er && !1 !== Sr.resize) {
              if (jr < this.view.defaultLineHeight) {
                Rr.style.top = DK;
                continue
              }
              PK.set(Sr, er), Rr.style.height = (er = jr) / Kr + "px"
            } else Rr.style.height && (Rr.style.height = "");
            let gr = xr ? Nr.top - er - Br - Zr.y : Nr.bottom + Br + Zr.y,
              cr = wr + ar;
            if (!0 !== Sr.overlap)
              for (let rr of Cr) rr.left < cr && rr.right > wr && rr.top < gr + er && rr.bottom > gr && (gr = xr ? rr.top - er - 2 - Br : rr.bottom + Br + 2);
            if ("absolute" == this.position ? (Rr.style.top = (gr - rr.parent.top) / Kr + "px", OK(Rr, (wr - rr.parent.left) / sr)) : (Rr.style.top = gr / Kr + "px", OK(Rr, wr / sr)), qr) {
              let rr = Nr.left + (vr ? Zr.x : -Zr.x) - (wr + 14 - 7);
              qr.style.left = rr / sr + "px"
            }!0 !== Sr.overlap && Cr.push({
              left: wr,
              top: gr,
              right: cr,
              bottom: gr + er
            }), Rr.classList.toggle("cm-tooltip-above", xr), Rr.classList.toggle("cm-tooltip-below", !xr), Sr.positioned && Sr.positioned(rr.space)
          }
        }
        maybeMeasure() {
          if (this.manager.tooltips.length && (this.view.inView && this.view.requestMeasure(this.measureReq), this.inView != this.view.inView && (this.inView = this.view.inView, !this.inView)))
            for (let rr of this.manager.tooltipViews) rr.dom.style.top = DK
        }
      }, {
        eventObservers: {
          scroll() {
            this.maybeMeasure()
          }
        }
      });

    function OK(rr, Lr) {
      let tr = parseInt(rr.style.left, 10);
      (isNaN(tr) || Math.abs(Lr - tr) > 1) && (rr.style.left = Lr + "px")
    }
    const AK = Es.baseTheme({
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
      dK = {
        x: 0,
        y: 0
      },
      IK = pr.r.define({
        enables: [oK, AK]
      }),
      XK = pr.r.define({
        combine: rr => rr.reduce(((rr, Lr) => rr.concat(Lr)), [])
      });
    class MK {
      static create(rr) {
        return new MK(rr)
      }
      constructor(rr) {
        this.view = rr, this.mounted = !1, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new TK(rr, XK, ((rr, Lr) => this.createHostedView(rr, Lr)), (rr => rr.dom.remove()))
      }
      createHostedView(rr, Lr) {
        let tr = rr.create(this.view);
        return tr.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(tr.dom, Lr ? Lr.dom.nextSibling : this.dom.firstChild), this.mounted && tr.mount && tr.mount(this.view), tr
      }
      mount(rr) {
        for (let Lr of this.manager.tooltipViews) Lr.mount && Lr.mount(rr);
        this.mounted = !0
      }
      positioned(rr) {
        for (let Lr of this.manager.tooltipViews) Lr.positioned && Lr.positioned(rr)
      }
      update(rr) {
        this.manager.update(rr)
      }
      destroy() {
        var rr;
        for (let Lr of this.manager.tooltipViews) null === (rr = Lr.destroy) || void 0 === rr || rr.call(Lr)
      }
      passProp(rr) {
        let Lr;
        for (let tr of this.manager.tooltipViews) {
          let pr = tr[rr];
          if (void 0 !== pr)
            if (void 0 === Lr) Lr = pr;
            else if (Lr !== pr) return
        }
        return Lr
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
    const hK = IK.compute([XK], (rr => {
      let Lr = rr.facet(XK);
      return 0 === Lr.length ? null : {
        pos: Math.min(...Lr.map((rr => rr.pos))),
        end: Math.max(...Lr.map((rr => {
          var Lr;
          return null !== (Lr = rr.end) && void 0 !== Lr ? Lr : rr.pos
        }))),
        create: MK.create,
        above: Lr[0].above,
        arrow: Lr.some((rr => rr.arrow))
      }
    }));
    class mK {
      constructor(rr, Lr, tr, pr, sr) {
        this.view = rr, this.source = Lr, this.field = tr, this.setHover = pr, this.hoverTime = sr, this.hoverTimeout = -1, this.restartTimeout = -1, this.pending = null, this.lastMove = {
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
          lastMove: Lr
        } = this, tr = rr.docView.tile.nearest(Lr.target);
        if (!tr) return;
        let pr, sr = 1;
        if (tr.isWidget()) pr = tr.posAtStart;
        else {
          if (pr = rr.posAtCoords(Lr), null == pr) return;
          let tr = rr.coordsAtPos(pr);
          if (!tr || Lr.y < tr.top || Lr.y > tr.bottom || Lr.x < tr.left - rr.defaultCharacterWidth || Lr.x > tr.right + rr.defaultCharacterWidth) return;
          let Kr = rr.bidiSpans(rr.state.doc.lineAt(pr)).find((rr => rr.from <= pr && rr.to >= pr)),
            Cr = Kr && Kr.dir == SL.RTL ? -1 : 1;
          sr = Lr.x < tr.left ? -Cr : Cr
        }
        let Kr = this.source(rr, pr, sr);
        if (null === Kr || void 0 === Kr ? void 0 : Kr.then) {
          let Lr = this.pending = {
            pos: pr
          };
          Kr.then((tr => {
            this.pending == Lr && (this.pending = null, !tr || Array.isArray(tr) && !tr.length || rr.dispatch({
              effects: this.setHover.of(Array.isArray(tr) ? tr : [tr])
            }))
          }), (Lr => ML(rr.state, Lr, "hover tooltip")))
        } else !Kr || Array.isArray(Kr) && !Kr.length || rr.dispatch({
          effects: this.setHover.of(Array.isArray(Kr) ? Kr : [Kr])
        })
      }
      get tooltip() {
        let rr = this.view.plugin(oK),
          Lr = rr ? rr.manager.tooltips.findIndex((rr => rr.create == MK.create)) : -1;
        return Lr > -1 ? rr.manager.tooltipViews[Lr] : null
      }
      mousemove(rr) {
        var Lr, tr;
        this.lastMove = {
          x: rr.clientX,
          y: rr.clientY,
          target: rr.target,
          time: Date.now()
        }, this.hoverTimeout < 0 && (this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime));
        let {
          active: pr,
          tooltip: sr
        } = this;
        if (pr.length && sr && ! function(rr, Lr) {
            let tr, {
              left: pr,
              right: sr,
              top: Kr,
              bottom: Cr
            } = rr.getBoundingClientRect();
            if (tr = rr.querySelector(".cm-tooltip-arrow")) {
              let rr = tr.getBoundingClientRect();
              Kr = Math.min(rr.top, Kr), Cr = Math.max(rr.bottom, Cr)
            }
            return Lr.clientX >= pr - GK && Lr.clientX <= sr + GK && Lr.clientY >= Kr - GK && Lr.clientY <= Cr + GK
          }(sr.dom, rr) || this.pending) {
          let {
            pos: sr
          } = pr[0] || this.pending, Kr = null !== (tr = null === (Lr = pr[0]) || void 0 === Lr ? void 0 : Lr.end) && void 0 !== tr ? tr : sr;
          (sr == Kr ? this.view.posAtCoords(this.lastMove) == sr : function(rr, Lr, tr, pr, sr) {
            let Kr = rr.scrollDOM.getBoundingClientRect(),
              Cr = rr.documentTop + rr.documentPadding.top + rr.contentHeight;
            if (Kr.left > pr || Kr.right < pr || Kr.top > sr || Math.min(Kr.bottom, Cr) < sr) return !1;
            let br = rr.posAtCoords({
              x: pr,
              y: sr
            }, !1);
            return br >= Lr && br <= tr
          }(this.view, sr, Kr, rr.clientX, rr.clientY)) || (this.view.dispatch({
            effects: this.setHover.of([])
          }), this.pending = null)
        }
      }
      mouseleave(rr) {
        clearTimeout(this.hoverTimeout), this.hoverTimeout = -1;
        let {
          active: Lr
        } = this;
        if (Lr.length) {
          let {
            tooltip: Lr
          } = this;
          Lr && Lr.dom.contains(rr.relatedTarget) ? this.watchTooltipLeave(Lr.dom) : this.view.dispatch({
            effects: this.setHover.of([])
          })
        }
      }
      watchTooltipLeave(rr) {
        let Lr = tr => {
          rr.removeEventListener("mouseleave", Lr), this.active.length && !this.view.dom.contains(tr.relatedTarget) && this.view.dispatch({
            effects: this.setHover.of([])
          })
        };
        rr.addEventListener("mouseleave", Lr)
      }
      destroy() {
        clearTimeout(this.hoverTimeout), clearTimeout(this.restartTimeout), this.view.dom.removeEventListener("mouseleave", this.mouseleave), this.view.dom.removeEventListener("mousemove", this.mousemove)
      }
    }
    const GK = 4;

    function QK(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        tr = pr.F.define(),
        sr = pr.I.define({
          create: () => [],
          update(rr, sr) {
            if (rr.length && (Lr.hideOnChange && (sr.docChanged || sr.selection) ? rr = [] : Lr.hideOn && (rr = rr.filter((rr => !Lr.hideOn(sr, rr)))), sr.docChanged)) {
              let Lr = [];
              for (let tr of rr) {
                let rr = sr.changes.mapPos(tr.pos, -1, pr.s.TrackDel);
                if (null != rr) {
                  let pr = Object.assign(Object.create(null), tr);
                  pr.pos = rr, null != pr.end && (pr.end = sr.changes.mapPos(pr.end)), Lr.push(pr)
                }
              }
              rr = Lr
            }
            for (let Lr of sr.effects) Lr.is(tr) && (rr = Lr.value), Lr.is(zK) && (rr = []);
            return rr
          },
          provide: rr => XK.from(rr)
        });
      return {
        active: sr,
        extension: [sr, QL.define((pr => new mK(pr, rr, sr, tr, Lr.hoverTime || 300))), hK]
      }
    }

    function VK(rr, Lr) {
      let tr = rr.plugin(oK);
      if (!tr) return null;
      let pr = tr.manager.tooltips.indexOf(Lr);
      return pr < 0 ? null : tr.manager.tooltipViews[pr]
    }
    const zK = pr.F.define();
    const UK = pr.r.define({
      combine(rr) {
        let Lr, tr;
        for (let pr of rr) Lr = Lr || pr.topContainer, tr = tr || pr.bottomContainer;
        return {
          topContainer: Lr,
          bottomContainer: tr
        }
      }
    });

    function rC(rr, Lr) {
      let tr = rr.plugin(LC),
        pr = tr ? tr.specs.indexOf(Lr) : -1;
      return pr > -1 ? tr.panels[pr] : null
    }
    const LC = QL.fromClass(class {
      constructor(rr) {
        this.input = rr.state.facet(sC), this.specs = this.input.filter((rr => rr)), this.panels = this.specs.map((Lr => Lr(rr)));
        let Lr = rr.state.facet(UK);
        this.top = new tC(rr, !0, Lr.topContainer), this.bottom = new tC(rr, !1, Lr.bottomContainer), this.top.sync(this.panels.filter((rr => rr.top))), this.bottom.sync(this.panels.filter((rr => !rr.top)));
        for (let tr of this.panels) tr.dom.classList.add("cm-panel"), tr.mount && tr.mount()
      }
      update(rr) {
        let Lr = rr.state.facet(UK);
        this.top.container != Lr.topContainer && (this.top.sync([]), this.top = new tC(rr.view, !0, Lr.topContainer)), this.bottom.container != Lr.bottomContainer && (this.bottom.sync([]), this.bottom = new tC(rr.view, !1, Lr.bottomContainer)), this.top.syncClasses(), this.bottom.syncClasses();
        let tr = rr.state.facet(sC);
        if (tr != this.input) {
          let Lr = tr.filter((rr => rr)),
            pr = [],
            sr = [],
            Kr = [],
            Cr = [];
          for (let tr of Lr) {
            let Lr, br = this.specs.indexOf(tr);
            br < 0 ? (Lr = tr(rr.view), Cr.push(Lr)) : (Lr = this.panels[br], Lr.update && Lr.update(rr)), pr.push(Lr), (Lr.top ? sr : Kr).push(Lr)
          }
          this.specs = Lr, this.panels = pr, this.top.sync(sr), this.bottom.sync(Kr);
          for (let rr of Cr) rr.dom.classList.add("cm-panel"), rr.mount && rr.mount()
        } else
          for (let pr of this.panels) pr.update && pr.update(rr)
      }
      destroy() {
        this.top.sync([]), this.bottom.sync([])
      }
    }, {
      provide: rr => Es.scrollMargins.of((Lr => {
        let tr = Lr.plugin(rr);
        return tr && {
          top: tr.top.scrollMargin(),
          bottom: tr.bottom.scrollMargin()
        }
      }))
    });
    class tC {
      constructor(rr, Lr, tr) {
        this.view = rr, this.top = Lr, this.container = tr, this.dom = void 0, this.classes = "", this.panels = [], this.syncClasses()
      }
      sync(rr) {
        for (let Lr of this.panels) Lr.destroy && rr.indexOf(Lr) < 0 && Lr.destroy();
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
        for (let Lr of this.panels)
          if (Lr.dom.parentNode == this.dom) {
            for (; rr != Lr.dom;) rr = pC(rr);
            rr = rr.nextSibling
          } else this.dom.insertBefore(Lr.dom, rr);
        for (; rr;) rr = pC(rr)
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

    function pC(rr) {
      let Lr = rr.nextSibling;
      return rr.remove(), Lr
    }
    const sC = pr.r.define({
      enables: LC
    });

    function KC(rr, Lr) {
      let tr, sr = new Promise((rr => tr = rr)),
        Kr = rr => function(rr, Lr, tr) {
          let pr = Lr.content ? Lr.content(rr, (() => Cr(null))) : null;
          if (!pr) {
            if (pr = (0, Nr.d)("form"), Lr.input) {
              let rr = (0, Nr.d)("input", Lr.input);
              /^(text|password|number|email|tel|url)$/.test(rr.type) && rr.classList.add("cm-textfield"), rr.name || (rr.name = "input"), pr.appendChild((0, Nr.d)("label", (Lr.label || "") + ": ", rr))
            } else pr.appendChild(document.createTextNode(Lr.label || ""));
            pr.appendChild(document.createTextNode(" ")), pr.appendChild((0, Nr.d)("button", {
              class: "cm-button",
              type: "submit"
            }, Lr.submitLabel || "OK"))
          }
          let sr = "FORM" == pr.nodeName ? [pr] : pr.querySelectorAll("form");
          for (let br = 0; br < sr.length; br++) {
            let rr = sr[br];
            rr.addEventListener("keydown", (Lr => {
              27 == Lr.keyCode ? (Lr.preventDefault(), Cr(null)) : 13 == Lr.keyCode && (Lr.preventDefault(), Cr(rr))
            })), rr.addEventListener("submit", (Lr => {
              Lr.preventDefault(), Cr(rr)
            }))
          }
          let Kr = (0, Nr.d)("div", pr, (0, Nr.d)("button", {
            onclick: () => Cr(null),
            "aria-label": rr.state.phrase("close"),
            class: "cm-dialog-close",
            type: "button"
          }, ["\xd7"]));
          Lr.class && (Kr.className = Lr.class);

          function Cr(Lr) {
            Kr.contains(Kr.ownerDocument.activeElement) && rr.focus(), tr(Lr)
          }
          return Kr.classList.add("cm-dialog"), {
            dom: Kr,
            top: Lr.top,
            mount: () => {
              if (Lr.focus) {
                let rr;
                rr = "string" == typeof Lr.focus ? pr.querySelector(Lr.focus) : pr.querySelector("input") || pr.querySelector("button"), rr && "select" in rr ? rr.select() : rr && "focus" in rr && rr.focus()
              }
            }
          }
        }(rr, Lr, tr);
      rr.state.field(CC, !1) ? rr.dispatch({
        effects: bC.of(Kr)
      }) : rr.dispatch({
        effects: pr.F.appendConfig.of(CC.init((() => [Kr])))
      });
      let Cr = kC.of(Kr);
      return {
        close: Cr,
        result: sr.then((Lr => ((rr.win.queueMicrotask || (Lr => rr.win.setTimeout(Lr, 10)))((() => {
          rr.state.field(CC).indexOf(Kr) > -1 && rr.dispatch({
            effects: Cr
          })
        })), Lr)))
      }
    }
    const CC = pr.I.define({
        create: () => [],
        update(rr, Lr) {
          for (let tr of Lr.effects) tr.is(bC) ? rr = [tr.value].concat(rr) : tr.is(kC) && (rr = rr.filter((rr => rr != tr.value)));
          return rr
        },
        provide: rr => sC.computeN([rr], (Lr => Lr.field(rr)))
      }),
      bC = pr.F.define(),
      kC = pr.F.define();
    class SC extends pr.B {
      compare(rr) {
        return this == rr || this.constructor == rr.constructor && this.eq(rr)
      }
      eq(rr) {
        return !1
      }
      destroy(rr) {}
    }
    SC.prototype.elementClass = "", SC.prototype.toDOM = void 0, SC.prototype.mapMode = pr.s.TrackBefore, SC.prototype.startSide = SC.prototype.endSide = -1, SC.prototype.point = !0;
    const RC = pr.r.define(),
      NC = pr.r.define(),
      yC = {
        class: "",
        renderEmptyElements: !1,
        elementStyle: "",
        markers: () => pr.x.empty,
        lineMarker: () => null,
        widgetMarker: () => null,
        lineMarkerChange: null,
        initialSpacer: null,
        updateSpacer: null,
        domEventHandlers: {},
        side: "before"
      },
      qC = pr.r.define();

    function BC(rr) {
      return [eC(), qC.of({
        ...yC,
        ...rr
      })]
    }
    const aC = pr.r.define({
      combine: rr => rr.some((rr => rr))
    });

    function eC(rr) {
      let Lr = [ZC];
      return rr && !1 === rr.fixed && Lr.push(aC.of(!0)), Lr
    }
    const ZC = QL.fromClass(class {
      constructor(rr) {
        this.view = rr, this.domAfter = null, this.prevViewport = rr.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.gutters = rr.state.facet(qC).map((Lr => new jC(rr, Lr))), this.fixed = !rr.state.facet(aC);
        for (let Lr of this.gutters) "after" == Lr.config.side ? this.getDOMAfter().appendChild(Lr.dom) : this.dom.appendChild(Lr.dom);
        this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), rr.scrollDOM.insertBefore(this.dom, rr.contentDOM)
      }
      getDOMAfter() {
        return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domAfter.style.position = this.fixed ? "sticky" : "", this.view.scrollDOM.appendChild(this.domAfter)), this.domAfter
      }
      update(rr) {
        if (this.updateGutters(rr)) {
          let Lr = this.prevViewport,
            tr = rr.view.viewport,
            pr = Math.min(Lr.to, tr.to) - Math.max(Lr.from, tr.from);
          this.syncGutters(pr < .8 * (tr.to - tr.from))
        }
        if (rr.geometryChanged) {
          let rr = this.view.contentHeight / this.view.scaleY + "px";
          this.dom.style.minHeight = rr, this.domAfter && (this.domAfter.style.minHeight = rr)
        }
        this.view.state.facet(aC) != !this.fixed && (this.fixed = !this.fixed, this.dom.style.position = this.fixed ? "sticky" : "", this.domAfter && (this.domAfter.style.position = this.fixed ? "sticky" : "")), this.prevViewport = rr.view.viewport
      }
      syncGutters(rr) {
        let Lr = this.dom.nextSibling;
        rr && (this.dom.remove(), this.domAfter && this.domAfter.remove());
        let tr = pr.x.iter(this.view.state.facet(RC), this.view.viewport.from),
          sr = [],
          Kr = this.gutters.map((rr => new xC(rr, this.view.viewport, -this.view.documentPadding.top)));
        for (let pr of this.view.viewportLineBlocks)
          if (sr.length && (sr = []), Array.isArray(pr.type)) {
            let rr = !0;
            for (let Lr of pr.type)
              if (Lr.type == Fr.Text && rr) {
                wC(tr, sr, Lr.from);
                for (let rr of Kr) rr.line(this.view, Lr, sr);
                rr = !1
              } else if (Lr.widget)
              for (let rr of Kr) rr.widget(this.view, Lr)
          } else if (pr.type == Fr.Text) {
          wC(tr, sr, pr.from);
          for (let rr of Kr) rr.line(this.view, pr, sr)
        } else if (pr.widget)
          for (let rr of Kr) rr.widget(this.view, pr);
        for (let pr of Kr) pr.finish();
        rr && (this.view.scrollDOM.insertBefore(this.dom, Lr), this.domAfter && this.view.scrollDOM.appendChild(this.domAfter))
      }
      updateGutters(rr) {
        let Lr = rr.startState.facet(qC),
          tr = rr.state.facet(qC),
          sr = rr.docChanged || rr.heightChanged || rr.viewportChanged || !pr.x.eq(rr.startState.facet(RC), rr.state.facet(RC), rr.view.viewport.from, rr.view.viewport.to);
        if (Lr == tr)
          for (let pr of this.gutters) pr.update(rr) && (sr = !0);
        else {
          sr = !0;
          let pr = [];
          for (let sr of tr) {
            let tr = Lr.indexOf(sr);
            tr < 0 ? pr.push(new jC(this.view, sr)) : (this.gutters[tr].update(rr), pr.push(this.gutters[tr]))
          }
          for (let rr of this.gutters) rr.dom.remove(), pr.indexOf(rr) < 0 && rr.destroy();
          for (let rr of pr) "after" == rr.config.side ? this.getDOMAfter().appendChild(rr.dom) : this.dom.appendChild(rr.dom);
          this.gutters = pr
        }
        return sr
      }
      destroy() {
        for (let rr of this.gutters) rr.destroy();
        this.dom.remove(), this.domAfter && this.domAfter.remove()
      }
    }, {
      provide: rr => Es.scrollMargins.of((Lr => {
        let tr = Lr.plugin(rr);
        if (!tr || 0 == tr.gutters.length || !tr.fixed) return null;
        let pr = tr.dom.offsetWidth * Lr.scaleX,
          sr = tr.domAfter ? tr.domAfter.offsetWidth * Lr.scaleX : 0;
        return Lr.textDirection == SL.LTR ? {
          left: pr,
          right: sr
        } : {
          right: pr,
          left: sr
        }
      }))
    });

    function vC(rr) {
      return Array.isArray(rr) ? rr : [rr]
    }

    function wC(rr, Lr, tr) {
      for (; rr.value && rr.from <= tr;) rr.from == tr && Lr.push(rr.value), rr.next()
    }
    class xC {
      constructor(rr, Lr, tr) {
        this.gutter = rr, this.height = tr, this.i = 0, this.cursor = pr.x.iter(rr.markers, Lr.from)
      }
      addElement(rr, Lr, tr) {
        let {
          gutter: pr
        } = this, sr = (Lr.top - this.height) / rr.scaleY, Kr = Lr.height / rr.scaleY;
        if (this.i == pr.elements.length) {
          let Lr = new gC(rr, Kr, sr, tr);
          pr.elements.push(Lr), pr.dom.appendChild(Lr.dom)
        } else pr.elements[this.i].update(rr, Kr, sr, tr);
        this.height = Lr.bottom, this.i++
      }
      line(rr, Lr, tr) {
        let pr = [];
        wC(this.cursor, pr, Lr.from), tr.length && (pr = pr.concat(tr));
        let sr = this.gutter.config.lineMarker(rr, Lr, pr);
        sr && pr.unshift(sr);
        let Kr = this.gutter;
        (0 != pr.length || Kr.config.renderEmptyElements) && this.addElement(rr, Lr, pr)
      }
      widget(rr, Lr) {
        let tr = this.gutter.config.widgetMarker(rr, Lr.widget, Lr),
          pr = tr ? [tr] : null;
        for (let sr of rr.state.facet(NC)) {
          let tr = sr(rr, Lr.widget, Lr);
          tr && (pr || (pr = [])).push(tr)
        }
        pr && this.addElement(rr, Lr, pr)
      }
      finish() {
        let rr = this.gutter;
        for (; rr.elements.length > this.i;) {
          let Lr = rr.elements.pop();
          rr.dom.removeChild(Lr.dom), Lr.destroy()
        }
      }
    }
    class jC {
      constructor(rr, Lr) {
        this.view = rr, this.config = Lr, this.elements = [], this.spacer = null, this.dom = document.createElement("div"), this.dom.className = "cm-gutter" + (this.config.class ? " " + this.config.class : "");
        for (let tr in Lr.domEventHandlers) this.dom.addEventListener(tr, (pr => {
          let sr, Kr = pr.target;
          if (Kr != this.dom && this.dom.contains(Kr)) {
            for (; Kr.parentNode != this.dom;) Kr = Kr.parentNode;
            let rr = Kr.getBoundingClientRect();
            sr = (rr.top + rr.bottom) / 2
          } else sr = pr.clientY;
          let Cr = rr.lineBlockAtHeight(sr - rr.documentTop);
          Lr.domEventHandlers[tr](rr, Cr, pr) && pr.preventDefault()
        }));
        this.markers = vC(Lr.markers(rr)), Lr.initialSpacer && (this.spacer = new gC(rr, 0, 0, [Lr.initialSpacer(rr)]), this.dom.appendChild(this.spacer.dom), this.spacer.dom.style.cssText += "visibility: hidden; pointer-events: none")
      }
      update(rr) {
        let Lr = this.markers;
        if (this.markers = vC(this.config.markers(rr.view)), this.spacer && this.config.updateSpacer) {
          let Lr = this.config.updateSpacer(this.spacer.markers[0], rr);
          Lr != this.spacer.markers[0] && this.spacer.update(rr.view, 0, 0, [Lr])
        }
        let tr = rr.view.viewport;
        return !pr.x.eq(this.markers, Lr, tr.from, tr.to) || !!this.config.lineMarkerChange && this.config.lineMarkerChange(rr)
      }
      destroy() {
        for (let rr of this.elements) rr.destroy()
      }
    }
    class gC {
      constructor(rr, Lr, tr, pr) {
        this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(rr, Lr, tr, pr)
      }
      update(rr, Lr, tr, pr) {
        this.height != Lr && (this.height = Lr, this.dom.style.height = Lr + "px"), this.above != tr && (this.dom.style.marginTop = (this.above = tr) ? tr + "px" : ""),
          function(rr, Lr) {
            if (rr.length != Lr.length) return !1;
            for (let tr = 0; tr < rr.length; tr++)
              if (!rr[tr].compare(Lr[tr])) return !1;
            return !0
          }(this.markers, pr) || this.setMarkers(rr, pr)
      }
      setMarkers(rr, Lr) {
        let tr = "cm-gutterElement",
          pr = this.dom.firstChild;
        for (let sr = 0, Kr = 0;;) {
          let Cr = Kr,
            br = sr < Lr.length ? Lr[sr++] : null,
            kr = !1;
          if (br) {
            let rr = br.elementClass;
            rr && (tr += " " + rr);
            for (let Lr = Kr; Lr < this.markers.length; Lr++)
              if (this.markers[Lr].compare(br)) {
                Cr = Lr, kr = !0;
                break
              }
          } else Cr = this.markers.length;
          for (; Kr < Cr;) {
            let rr = this.markers[Kr++];
            if (rr.toDOM) {
              rr.destroy(pr);
              let Lr = pr.nextSibling;
              pr.remove(), pr = Lr
            }
          }
          if (!br) break;
          br.toDOM && (kr ? pr = pr.nextSibling : this.dom.insertBefore(br.toDOM(rr), pr)), kr && Kr++
        }
        this.dom.className = tr, this.markers = Lr
      }
      destroy() {
        this.setMarkers(null, [])
      }
    }
    const cC = pr.r.define(),
      lC = pr.r.define(),
      fC = pr.r.define({
        combine: rr => (0, pr.V)(rr, {
          formatNumber: String,
          domEventHandlers: {}
        }, {
          domEventHandlers(rr, Lr) {
            let tr = Object.assign({}, rr);
            for (let pr in Lr) {
              let rr = tr[pr],
                sr = Lr[pr];
              tr[pr] = rr ? (Lr, tr, pr) => rr(Lr, tr, pr) || sr(Lr, tr, pr) : sr
            }
            return tr
          }
        })
      });
    class uC extends SC {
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

    function HC(rr, Lr) {
      return rr.state.facet(fC).formatNumber(Lr, rr.state)
    }
    const EC = qC.compute([fC], (rr => ({
      class: "cm-lineNumbers",
      renderEmptyElements: !1,
      markers: rr => rr.state.facet(cC),
      lineMarker: (rr, Lr, tr) => tr.some((rr => rr.toDOM)) ? null : new uC(HC(rr, rr.state.doc.lineAt(Lr.from).number)),
      widgetMarker: (rr, Lr, tr) => {
        for (let pr of rr.state.facet(lC)) {
          let sr = pr(rr, Lr, tr);
          if (sr) return sr
        }
        return null
      },
      lineMarkerChange: rr => rr.startState.facet(fC) != rr.state.facet(fC),
      initialSpacer: rr => new uC(HC(rr, FC(rr.state.doc.lines))),
      updateSpacer(rr, Lr) {
        let tr = HC(Lr.view, FC(Lr.view.state.doc.lines));
        return tr == rr.number ? rr : new uC(tr)
      },
      domEventHandlers: rr.facet(fC).domEventHandlers,
      side: "before"
    })));

    function YC() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [fC.of(rr), eC(), EC]
    }

    function FC(rr) {
      let Lr = 9;
      for (; Lr < rr;) Lr = 10 * Lr + 9;
      return Lr
    }
    const iC = new class extends SC {
        constructor() {
          super(...arguments), this.elementClass = "cm-activeLineGutter"
        }
      },
      nC = RC.compute(["selection"], (rr => {
        let Lr = [],
          tr = -1;
        for (let pr of rr.selection.Ye) {
          let sr = rr.doc.lineAt(pr.head).from;
          sr > tr && (tr = sr, Lr.push(iC.range(sr)))
        }
        return pr.x.of(Lr)
      }));

    function DC() {
      return nC
    }
  },
  54647: (rr, Lr, tr) => {
    tr.d(Lr, {
      B: () => Dr,
      F: () => Br,
      d: () => pr,
      f: () => qr,
      i: () => Cr,
      m: () => Rr,
      q: () => Sr,
      t: () => nr,
      x: () => Tr
    });
    const pr = 1024;
    let sr = 0;
    class Kr {
      constructor(rr, Lr) {
        this.from = rr, this.to = Lr
      }
    }
    class Cr {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.id = sr++, this.perNode = !!rr.perNode, this.deserialize = rr.deserialize || (() => {
          throw new Error("This node type doesn't define a deserialize function")
        }), this.combine = rr.combine || null
      }
      add(rr) {
        if (this.perNode) throw new RangeError("Can't add per-node props to node types");
        return "function" != typeof rr && (rr = Sr.match(rr)), Lr => {
          let tr = rr(Lr);
          return void 0 === tr ? null : [this, tr]
        }
      }
    }
    Cr.closedBy = new Cr({
      deserialize: rr => rr.split(" ")
    }), Cr.openedBy = new Cr({
      deserialize: rr => rr.split(" ")
    }), Cr.group = new Cr({
      deserialize: rr => rr.split(" ")
    }), Cr.isolate = new Cr({
      deserialize: rr => {
        if (rr && "rtl" != rr && "ltr" != rr && "auto" != rr) throw new RangeError("Invalid value for isolate: " + rr);
        return rr || "auto"
      }
    }), Cr.contextHash = new Cr({
      perNode: !0
    }), Cr.lookAhead = new Cr({
      perNode: !0
    }), Cr.mounted = new Cr({
      perNode: !0
    });
    class br {
      constructor(rr, Lr, tr) {
        let pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.tree = rr, this.overlay = Lr, this.parser = tr, this.bracketed = pr
      }
      static get(rr) {
        return rr && rr.props && rr.props[Cr.mounted.id]
      }
    }
    const kr = Object.create(null);
    class Sr {
      constructor(rr, Lr, tr) {
        let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.name = rr, this.props = Lr, this.id = tr, this.flags = pr
      }
      static define(rr) {
        let Lr = rr.props && rr.props.length ? Object.create(null) : kr,
          tr = (rr.top ? 1 : 0) | (rr.skipped ? 2 : 0) | (rr.error ? 4 : 0) | (null == rr.name ? 8 : 0),
          pr = new Sr(rr.name || "", Lr, rr.id, tr);
        if (rr.props)
          for (let sr of rr.props)
            if (Array.isArray(sr) || (sr = sr(pr)), sr) {
              if (sr[0].perNode) throw new RangeError("Can't store a per-node prop on a node type");
              Lr[sr[0].id] = sr[1]
            } return pr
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
          let Lr = this.prop(Cr.group);
          return !!Lr && Lr.indexOf(rr) > -1
        }
        return this.id == rr
      }
      static match(rr) {
        let Lr = Object.create(null);
        for (let tr in rr)
          for (let pr of tr.split(" ")) Lr[pr] = rr[tr];
        return rr => {
          for (let tr = rr.prop(Cr.group), pr = -1; pr < (tr ? tr.length : 0); pr++) {
            let sr = Lr[pr < 0 ? rr.name : tr[pr]];
            if (sr) return sr
          }
        }
      }
    }
    Sr.none = new Sr("", Object.create(null), 0, 8);
    class Rr {
      constructor(rr) {
        this.types = rr;
        for (let Lr = 0; Lr < rr.length; Lr++)
          if (rr[Lr].id != Lr) throw new RangeError("Node type ids should correspond to array positions when creating a node set")
      }
      extend() {
        let rr = [];
        for (var Lr = arguments.length, tr = new Array(Lr), pr = 0; pr < Lr; pr++) tr[pr] = arguments[pr];
        for (let sr of this.types) {
          let Lr = null;
          for (let rr of tr) {
            let tr = rr(sr);
            if (tr) {
              Lr || (Lr = Object.assign({}, sr.props));
              let rr = tr[1],
                pr = tr[0];
              pr.combine && pr.id in Lr && (rr = pr.combine(Lr[pr.id], rr)), Lr[pr.id] = rr
            }
          }
          rr.push(Lr ? new Sr(sr.name, Lr, sr.id, sr.flags) : sr)
        }
        return new Rr(rr)
      }
    }
    const Nr = new WeakMap,
      yr = new WeakMap;
    var qr;
    ! function(rr) {
      rr[rr.ExcludeBuffers = 1] = "ExcludeBuffers", rr[rr.IncludeAnonymous = 2] = "IncludeAnonymous", rr[rr.IgnoreMounts = 4] = "IgnoreMounts", rr[rr.IgnoreOverlays = 8] = "IgnoreOverlays", rr[rr.EnterBracketed = 16] = "EnterBracketed"
    }(qr || (qr = {}));
    class Br {
      constructor(rr, Lr, tr, pr, sr) {
        if (this.type = rr, this.children = Lr, this.positions = tr, this.length = pr, this.props = null, sr && sr.length) {
          this.props = Object.create(null);
          for (let [rr, Lr] of sr) this.props["number" == typeof rr ? rr : rr.id] = Lr
        }
      }
      toString() {
        let rr = br.get(this);
        if (rr && !rr.overlay) return rr.tree.toString();
        let Lr = "";
        for (let tr of this.children) {
          let rr = tr.toString();
          rr && (Lr && (Lr += ","), Lr += rr)
        }
        return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (Lr.length ? "(" + Lr + ")" : "") : Lr
      }
      cursor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return new Hr(this.topNode, rr)
      }
      cursorAt(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          tr = Nr.get(this) || this.topNode,
          pr = new Hr(tr);
        return pr.moveTo(rr, Lr), Nr.set(this, pr._tree), pr
      }
      get topNode() {
        return new xr(this, 0, 0, null)
      }
      resolve(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          tr = vr(Nr.get(this) || this.topNode, rr, Lr, !1);
        return Nr.set(this, tr), tr
      }
      resolveInner(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          tr = vr(yr.get(this) || this.topNode, rr, Lr, !0);
        return yr.set(this, tr), tr
      }
      resolveStack(rr) {
        return function(rr, Lr, tr) {
          let pr = rr.resolveInner(Lr, tr),
            sr = null;
          for (let Kr = pr instanceof xr ? pr : pr.context.parent; Kr; Kr = Kr.parent)
            if (Kr.index < 0) {
              let rr = Kr.parent;
              (sr || (sr = [pr])).push(rr.resolve(Lr, tr)), Kr = rr
            } else {
              let rr = br.get(Kr.tree);
              if (rr && rr.overlay && rr.overlay[0].from <= Lr && rr.overlay[rr.overlay.length - 1].to >= Lr) {
                let Cr = new xr(rr.tree, rr.overlay[0].from + Kr.from, -1, Kr);
                (sr || (sr = [pr])).push(vr(Cr, Lr, tr, !1))
              }
            } return sr ? fr(sr) : pr
        }(this, rr, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0)
      }
      iterate(rr) {
        let {
          enter: Lr,
          leave: tr,
          from: pr = 0,
          to: sr = this.length
        } = rr, Kr = rr.mode || 0, Cr = (Kr & qr.IncludeAnonymous) > 0;
        for (let br = this.cursor(Kr | qr.IncludeAnonymous);;) {
          let rr = !1;
          if (br.from <= sr && br.to >= pr && (!Cr && br.type.isAnonymous || !1 !== Lr(br))) {
            if (br.firstChild()) continue;
            rr = !0
          }
          for (; rr && tr && (Cr || !br.type.isAnonymous) && tr(br), !br.nextSibling();) {
            if (!br.parent()) return;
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
          for (let Lr in this.props) rr.push([+Lr, this.props[Lr]]);
        return rr
      }
      balance() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return this.children.length <= 8 ? this : ir(Sr.none, this.children, this.positions, 0, this.children.length, 0, this.length, ((rr, Lr, tr) => new Br(this.type, rr, Lr, tr, this.propValues)), rr.makeTree || ((rr, Lr, tr) => new Br(Sr.none, rr, Lr, tr)))
      }
      static build(rr) {
        return function(rr) {
          var Lr;
          let {
            buffer: tr,
            nodeSet: sr,
            maxBufferLength: Kr = pr,
            reused: br = [],
            minRepeatType: kr = sr.types.length
          } = rr, Sr = Array.isArray(tr) ? new ar(tr, tr.length) : tr, Rr = sr.types, Nr = 0, yr = 0;

          function qr(rr, Lr, tr, pr, Cr, Br) {
            let {
              id: ar,
              start: cr,
              end: lr,
              size: fr
            } = Sr, ur = yr, Hr = Nr;
            if (fr < 0) {
              if (Sr.next(), -1 == fr) {
                let Lr = br[ar];
                return tr.push(Lr), void pr.push(cr - rr)
              }
              if (-3 == fr) return void(Nr = ar);
              if (-4 == fr) return void(yr = ar);
              throw new RangeError(`Unrecognized record size: ${fr}`)
            }
            let Er, Yr, Fr = Rr[ar],
              nr = cr - rr;
            if (lr - cr <= Kr && (Yr = jr(Sr.pos - Lr, Cr))) {
              let Lr = new Uint16Array(Yr.size - Yr.skip),
                tr = Sr.pos - Yr.size,
                pr = Lr.length;
              for (; Sr.pos > tr;) pr = gr(Yr.start, Lr, pr);
              Er = new er(Lr, lr - Yr.start, sr), nr = Yr.start - rr
            } else {
              let rr = Sr.pos - fr;
              Sr.next();
              let Lr = [],
                tr = [],
                pr = ar >= kr ? ar : -1,
                sr = 0,
                Cr = lr;
              for (; Sr.pos > rr;) pr >= 0 && Sr.id == pr && Sr.size >= 0 ? (Sr.end <= Cr - Kr && (wr(Lr, tr, cr, sr, Sr.end, Cr, pr, ur, Hr), sr = Lr.length, Cr = Sr.end), Sr.next()) : Br > 2500 ? Zr(cr, rr, Lr, tr) : qr(cr, rr, Lr, tr, pr, Br + 1);
              if (pr >= 0 && sr > 0 && sr < Lr.length && wr(Lr, tr, cr, sr, cr, Cr, pr, ur, Hr), Lr.reverse(), tr.reverse(), pr > -1 && sr > 0) {
                let rr = vr(Fr, Hr);
                Er = ir(Fr, Lr, tr, 0, Lr.length, 0, lr - cr, rr, rr)
              } else Er = xr(Fr, Lr, tr, lr - cr, ur - lr, Hr)
            }
            tr.push(Er), pr.push(nr)
          }

          function Zr(rr, Lr, tr, pr) {
            let Cr = [],
              br = 0,
              kr = -1;
            for (; Sr.pos > Lr;) {
              let {
                id: rr,
                start: Lr,
                end: tr,
                size: pr
              } = Sr;
              if (pr > 4) Sr.next();
              else {
                if (kr > -1 && Lr < kr) break;
                kr < 0 && (kr = tr - Kr), Cr.push(rr, Lr, tr), br++, Sr.next()
              }
            }
            if (br) {
              let Lr = new Uint16Array(4 * br),
                Kr = Cr[Cr.length - 2];
              for (let rr = Cr.length - 3, tr = 0; rr >= 0; rr -= 3) Lr[tr++] = Cr[rr], Lr[tr++] = Cr[rr + 1] - Kr, Lr[tr++] = Cr[rr + 2] - Kr, Lr[tr++] = tr;
              tr.push(new er(Lr, Cr[2] - Kr, sr)), pr.push(Kr - rr)
            }
          }

          function vr(rr, Lr) {
            return (tr, pr, sr) => {
              let Kr, br, kr = 0,
                Sr = tr.length - 1;
              if (Sr >= 0 && (Kr = tr[Sr]) instanceof Br) {
                if (!Sr && Kr.type == rr && Kr.length == sr) return Kr;
                (br = Kr.prop(Cr.lookAhead)) && (kr = pr[Sr] + Kr.length + br)
              }
              return xr(rr, tr, pr, sr, kr, Lr)
            }
          }

          function wr(rr, Lr, tr, pr, Kr, Cr, br, kr, Sr) {
            let Rr = [],
              Nr = [];
            for (; rr.length > pr;) Rr.push(rr.pop()), Nr.push(Lr.pop() + tr - Kr);
            rr.push(xr(sr.types[br], Rr, Nr, Cr - Kr, kr - Cr, Sr)), Lr.push(Kr - tr)
          }

          function xr(rr, Lr, tr, pr, sr, Kr, br) {
            if (Kr) {
              let rr = [Cr.contextHash, Kr];
              br = br ? [rr].concat(br) : [rr]
            }
            if (sr > 25) {
              let rr = [Cr.lookAhead, sr];
              br = br ? [rr].concat(br) : [rr]
            }
            return new Br(rr, Lr, tr, pr, br)
          }

          function jr(rr, Lr) {
            let tr = Sr.fork(),
              pr = 0,
              sr = 0,
              Cr = 0,
              br = tr.end - Kr,
              Rr = {
                size: 0,
                start: 0,
                skip: 0
              };
            rr: for (let Kr = tr.pos - rr; tr.pos > Kr;) {
              let rr = tr.size;
              if (tr.id == Lr && rr >= 0) {
                Rr.size = pr, Rr.start = sr, Rr.skip = Cr, Cr += 4, pr += 4, tr.next();
                continue
              }
              let Sr = tr.pos - rr;
              if (rr < 0 || Sr < Kr || tr.start < br) break;
              let Nr = tr.id >= kr ? 4 : 0,
                yr = tr.start;
              for (tr.next(); tr.pos > Sr;) {
                if (tr.size < 0) {
                  if (-3 != tr.size && -4 != tr.size) break rr;
                  Nr += 4
                } else tr.id >= kr && (Nr += 4);
                tr.next()
              }
              sr = yr, pr += rr, Cr += Nr
            }
            return (Lr < 0 || pr == rr) && (Rr.size = pr, Rr.start = sr, Rr.skip = Cr), Rr.size > 4 ? Rr : void 0
          }

          function gr(rr, Lr, tr) {
            let {
              id: pr,
              start: sr,
              end: Kr,
              size: Cr
            } = Sr;
            if (Sr.next(), Cr >= 0 && pr < kr) {
              let br = tr;
              if (Cr > 4) {
                let pr = Sr.pos - (Cr - 4);
                for (; Sr.pos > pr;) tr = gr(rr, Lr, tr)
              }
              Lr[--tr] = br, Lr[--tr] = Kr - rr, Lr[--tr] = sr - rr, Lr[--tr] = pr
            } else - 3 == Cr ? Nr = pr : -4 == Cr && (yr = pr);
            return tr
          }
          let cr = [],
            lr = [];
          for (; Sr.pos > 0;) qr(rr.start || 0, rr.bufferStart || 0, cr, lr, -1, 0);
          let fr = null !== (Lr = rr.length) && void 0 !== Lr ? Lr : cr.length ? lr[0] + cr[0].length : 0;
          return new Br(Rr[rr.topID], cr.reverse(), lr.reverse(), fr)
        }(rr)
      }
    }
    Br.empty = new Br(Sr.none, [], [], 0);
    class ar {
      constructor(rr, Lr) {
        this.buffer = rr, this.index = Lr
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
        return new ar(this.buffer, this.index)
      }
    }
    class er {
      constructor(rr, Lr, tr) {
        this.buffer = rr, this.length = Lr, this.set = tr
      }
      get type() {
        return Sr.none
      }
      toString() {
        let rr = [];
        for (let Lr = 0; Lr < this.buffer.length;) rr.push(this.childString(Lr)), Lr = this.buffer[Lr + 3];
        return rr.join(",")
      }
      childString(rr) {
        let Lr = this.buffer[rr],
          tr = this.buffer[rr + 3],
          pr = this.set.types[Lr],
          sr = pr.name;
        if (/\W/.test(sr) && !pr.isError && (sr = JSON.stringify(sr)), tr == (rr += 4)) return sr;
        let Kr = [];
        for (; rr < tr;) Kr.push(this.childString(rr)), rr = this.buffer[rr + 3];
        return sr + "(" + Kr.join(",") + ")"
      }
      findChild(rr, Lr, tr, pr, sr) {
        let {
          buffer: Kr
        } = this, Cr = -1;
        for (let br = rr; br != Lr && !(Zr(sr, pr, Kr[br + 1], Kr[br + 2]) && (Cr = br, tr > 0)); br = Kr[br + 3]);
        return Cr
      }
      slice(rr, Lr, tr) {
        let pr = this.buffer,
          sr = new Uint16Array(Lr - rr),
          Kr = 0;
        for (let Cr = rr, br = 0; Cr < Lr;) {
          sr[br++] = pr[Cr++], sr[br++] = pr[Cr++] - tr;
          let Lr = sr[br++] = pr[Cr++] - tr;
          sr[br++] = pr[Cr++] - rr, Kr = Math.max(Kr, Lr)
        }
        return new er(sr, Kr, this.set)
      }
    }

    function Zr(rr, Lr, tr, pr) {
      switch (rr) {
        case -2:
          return tr < Lr;
        case -1:
          return pr >= Lr && tr < Lr;
        case 0:
          return tr < Lr && pr > Lr;
        case 1:
          return tr <= Lr && pr > Lr;
        case 2:
          return pr > Lr;
        case 4:
          return !0
      }
    }

    function vr(rr, Lr, tr, pr) {
      for (var sr; rr.from == rr.to || (tr < 1 ? rr.from >= Lr : rr.from > Lr) || (tr > -1 ? rr.to <= Lr : rr.to < Lr);) {
        let Lr = !pr && rr instanceof xr && rr.index < 0 ? null : rr.parent;
        if (!Lr) return rr;
        rr = Lr
      }
      let Kr = pr ? 0 : qr.IgnoreOverlays;
      if (pr)
        for (let Cr = rr, br = Cr.parent; br; Cr = br, br = Cr.parent) Cr instanceof xr && Cr.index < 0 && (null === (sr = br.enter(Lr, tr, Kr)) || void 0 === sr ? void 0 : sr.from) != Cr.from && (rr = br);
      for (;;) {
        let pr = rr.enter(Lr, tr, Kr);
        if (!pr) return rr;
        rr = pr
      }
    }
    class wr {
      cursor() {
        return new Hr(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)
      }
      getChild(rr) {
        let Lr = jr(this, rr, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null);
        return Lr.length ? Lr[0] : null
      }
      getChildren(rr) {
        return jr(this, rr, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
      }
      resolve(rr) {
        return vr(this, rr, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !1)
      }
      resolveInner(rr) {
        return vr(this, rr, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !0)
      }
      matchContext(rr) {
        return gr(this.parent, rr)
      }
      enterUnfinishedNodesBefore(rr) {
        let Lr = this.childBefore(rr),
          tr = this;
        for (; Lr;) {
          let rr = Lr.lastChild;
          if (!rr || rr.to != Lr.to) break;
          rr.type.isError && rr.from == rr.to ? (tr = Lr, Lr = rr.prevSibling) : Lr = rr
        }
        return tr
      }
      get node() {
        return this
      }
      get next() {
        return this.parent
      }
    }
    class xr extends wr {
      constructor(rr, Lr, tr, pr) {
        super(), this._tree = rr, this.from = Lr, this.index = tr, this._parent = pr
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
      nextChild(rr, Lr, tr, pr) {
        let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        for (let Kr = this;;) {
          for (let {
              children: Cr,
              positions: kr
            } = Kr._tree, Sr = Lr > 0 ? Cr.length : -1; rr != Sr; rr += Lr) {
            let Sr, Rr = Cr[rr],
              Nr = kr[rr] + Kr.from;
            if (sr & qr.EnterBracketed && Rr instanceof Br && (Sr = br.get(Rr)) && !Sr.overlay && Sr.bracketed && tr >= Nr && tr <= Nr + Rr.length || Zr(pr, tr, Nr, Nr + Rr.length))
              if (Rr instanceof er) {
                if (sr & qr.ExcludeBuffers) continue;
                let Cr = Rr.findChild(0, Rr.buffer.length, Lr, tr - Nr, pr);
                if (Cr > -1) return new lr(new cr(Kr, Rr, rr, Nr), null, Cr)
              } else if (sr & qr.IncludeAnonymous || !Rr.type.isAnonymous || Er(Rr)) {
              let Cr;
              if (!(sr & qr.IgnoreMounts) && (Cr = br.get(Rr)) && !Cr.overlay) return new xr(Cr.tree, Nr, rr, Kr);
              let kr = new xr(Rr, Nr, rr, Kr);
              return sr & qr.IncludeAnonymous || !kr.type.isAnonymous ? kr : kr.nextChild(Lr < 0 ? Rr.children.length - 1 : 0, Lr, tr, pr, sr)
            }
          }
          if (sr & qr.IncludeAnonymous || !Kr.type.isAnonymous) return null;
          if (rr = Kr.index >= 0 ? Kr.index + Lr : Lr < 0 ? -1 : Kr._parent._tree.children.length, Kr = Kr._parent, !Kr) return null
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
      enter(rr, Lr) {
        let tr, pr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (!(pr & qr.IgnoreOverlays) && (tr = br.get(this._tree)) && tr.overlay) {
          let sr = rr - this.from,
            Kr = pr & qr.EnterBracketed && tr.bracketed;
          for (let {
              from: rr,
              to: pr
            }
            of tr.overlay)
            if ((Lr > 0 || Kr ? rr <= sr : rr < sr) && (Lr < 0 || Kr ? pr >= sr : pr > sr)) return new xr(tr.tree, tr.overlay[0].from + this.from, -1, this)
        }
        return this.nextChild(0, 1, rr, Lr, pr)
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

    function jr(rr, Lr, tr, pr) {
      let sr = rr.cursor(),
        Kr = [];
      if (!sr.firstChild()) return Kr;
      if (null != tr)
        for (let Cr = !1; !Cr;)
          if (Cr = sr.type.is(tr), !sr.nextSibling()) return Kr;
      for (;;) {
        if (null != pr && sr.type.is(pr)) return Kr;
        if (sr.type.is(Lr) && Kr.push(sr.node), !sr.nextSibling()) return null == pr ? Kr : []
      }
    }

    function gr(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Lr.length - 1;
      for (let pr = rr; tr >= 0; pr = pr.parent) {
        if (!pr) return !1;
        if (!pr.type.isAnonymous) {
          if (Lr[tr] && Lr[tr] != pr.name) return !1;
          tr--
        }
      }
      return !0
    }
    class cr {
      constructor(rr, Lr, tr, pr) {
        this.parent = rr, this.buffer = Lr, this.index = tr, this.start = pr
      }
    }
    class lr extends wr {
      get name() {
        return this.type.name
      }
      get from() {
        return this.context.start + this.context.buffer.buffer[this.index + 1]
      }
      get to() {
        return this.context.start + this.context.buffer.buffer[this.index + 2]
      }
      constructor(rr, Lr, tr) {
        super(), this.context = rr, this._parent = Lr, this.index = tr, this.type = rr.buffer.set.types[rr.buffer.buffer[tr]]
      }
      child(rr, Lr, tr) {
        let {
          buffer: pr
        } = this.context, sr = pr.findChild(this.index + 4, pr.buffer[this.index + 3], rr, Lr - this.context.start, tr);
        return sr < 0 ? null : new lr(this.context, this, sr)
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
      enter(rr, Lr) {
        if ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0) & qr.ExcludeBuffers) return null;
        let {
          buffer: tr
        } = this.context, pr = tr.findChild(this.index + 4, tr.buffer[this.index + 3], Lr > 0 ? 1 : -1, rr - this.context.start, Lr);
        return pr < 0 ? null : new lr(this.context, this, pr)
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
        } = this.context, Lr = rr.buffer[this.index + 3];
        return Lr < (this._parent ? rr.buffer[this._parent.index + 3] : rr.buffer.length) ? new lr(this.context, this._parent, Lr) : this.externalSibling(1)
      }
      get prevSibling() {
        let {
          buffer: rr
        } = this.context, Lr = this._parent ? this._parent.index + 4 : 0;
        return this.index == Lr ? this.externalSibling(-1) : new lr(this.context, this._parent, rr.findChild(Lr, this.index, -1, 0, 4))
      }
      get tree() {
        return null
      }
      toTree() {
        let rr = [],
          Lr = [],
          {
            buffer: tr
          } = this.context,
          pr = this.index + 4,
          sr = tr.buffer[this.index + 3];
        if (sr > pr) {
          let Kr = tr.buffer[this.index + 1];
          rr.push(tr.slice(pr, sr, Kr)), Lr.push(0)
        }
        return new Br(this.type, rr, Lr, this.to - this.from)
      }
      toString() {
        return this.context.buffer.childString(this.index)
      }
    }

    function fr(rr) {
      if (!rr.length) return null;
      let Lr = 0,
        tr = rr[0];
      for (let Kr = 1; Kr < rr.length; Kr++) {
        let pr = rr[Kr];
        (pr.from > tr.from || pr.to < tr.to) && (tr = pr, Lr = Kr)
      }
      let pr = tr instanceof xr && tr.index < 0 ? null : tr.parent,
        sr = rr.slice();
      return pr ? sr[Lr] = pr : sr.splice(Lr, 1), new ur(sr, tr)
    }
    class ur {
      constructor(rr, Lr) {
        this.heads = rr, this.node = Lr
      }
      get next() {
        return fr(this.heads)
      }
    }
    class Hr {
      get name() {
        return this.type.name
      }
      constructor(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = Lr & ~qr.EnterBracketed, rr instanceof xr) this.yieldNode(rr);
        else {
          this._tree = rr.context.parent, this.buffer = rr.context;
          for (let Lr = rr._parent; Lr; Lr = Lr._parent) this.stack.unshift(Lr.index);
          this.bufferNode = rr, this.yieldBuf(rr.index)
        }
      }
      yieldNode(rr) {
        return !!rr && (this._tree = rr, this.type = rr.type, this.from = rr.from, this.to = rr.to, !0)
      }
      yieldBuf(rr, Lr) {
        this.index = rr;
        let {
          start: tr,
          buffer: pr
        } = this.buffer;
        return this.type = Lr || pr.set.types[pr.buffer[rr]], this.from = tr + pr.buffer[rr + 1], this.to = tr + pr.buffer[rr + 2], !0
      }
      yield(rr) {
        return !!rr && (rr instanceof xr ? (this.buffer = null, this.yieldNode(rr)) : (this.buffer = rr.context, this.yieldBuf(rr.index, rr.type)))
      }
      toString() {
        return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString()
      }
      enterChild(rr, Lr, tr) {
        if (!this.buffer) return this.yield(this._tree.nextChild(rr < 0 ? this._tree._tree.children.length - 1 : 0, rr, Lr, tr, this.mode));
        let {
          buffer: pr
        } = this.buffer, sr = pr.findChild(this.index + 4, pr.buffer[this.index + 3], rr, Lr - this.buffer.start, tr);
        return !(sr < 0) && (this.stack.push(this.index), this.yieldBuf(sr))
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
      enter(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.mode;
        return this.buffer ? !(tr & qr.ExcludeBuffers) && this.enterChild(1, rr, Lr) : this.yield(this._tree.enter(rr, Lr, tr))
      }
      parent() {
        if (!this.buffer) return this.yieldNode(this.mode & qr.IncludeAnonymous ? this._tree._parent : this._tree.parent);
        if (this.stack.length) return this.yieldBuf(this.stack.pop());
        let rr = this.mode & qr.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
        return this.buffer = null, this.yieldNode(rr)
      }
      sibling(rr) {
        if (!this.buffer) return !!this._tree._parent && this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + rr, rr, 0, 4, this.mode));
        let {
          buffer: Lr
        } = this.buffer, tr = this.stack.length - 1;
        if (rr < 0) {
          let rr = tr < 0 ? 0 : this.stack[tr] + 4;
          if (this.index != rr) return this.yieldBuf(Lr.findChild(rr, this.index, -1, 0, 4))
        } else {
          let rr = Lr.buffer[this.index + 3];
          if (rr < (tr < 0 ? Lr.buffer.length : Lr.buffer[this.stack[tr] + 3])) return this.yieldBuf(rr)
        }
        return tr < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + rr, rr, 0, 4, this.mode))
      }
      nextSibling() {
        return this.sibling(1)
      }
      prevSibling() {
        return this.sibling(-1)
      }
      atLastNode(rr) {
        let Lr, tr, {
          buffer: pr
        } = this;
        if (pr) {
          if (rr > 0) {
            if (this.index < pr.buffer.buffer.length) return !1
          } else
            for (let rr = 0; rr < this.index; rr++)
              if (pr.buffer.buffer[rr + 3] < this.index) return !1;
          ({
            index: Lr,
            parent: tr
          } = pr)
        } else({
          index: Lr,
          _parent: tr
        } = this._tree);
        for (; tr;
          ({
            index: Lr,
            _parent: tr
          } = tr))
          if (Lr > -1)
            for (let pr = Lr + rr, sr = rr < 0 ? -1 : tr._tree.children.length; pr != sr; pr += rr) {
              let rr = tr._tree.children[pr];
              if (this.mode & qr.IncludeAnonymous || rr instanceof er || !rr.type.isAnonymous || Er(rr)) return !1
            }
        return !0
      }
      move(rr, Lr) {
        if (Lr && this.enterChild(rr, 0, 4)) return !0;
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
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        for (;
          (this.from == this.to || (Lr < 1 ? this.from >= rr : this.from > rr) || (Lr > -1 ? this.to <= rr : this.to < rr)) && this.parent(););
        for (; this.enterChild(1, rr, Lr););
        return this
      }
      get node() {
        if (!this.buffer) return this._tree;
        let rr = this.bufferNode,
          Lr = null,
          tr = 0;
        if (rr && rr.context == this.buffer) rr: for (let pr = this.index, sr = this.stack.length; sr >= 0;) {
          for (let Kr = rr; Kr; Kr = Kr._parent)
            if (Kr.index == pr) {
              if (pr == this.index) return Kr;
              Lr = Kr, tr = sr + 1;
              break rr
            } pr = this.stack[--sr]
        }
        for (let pr = tr; pr < this.stack.length; pr++) Lr = new lr(this.buffer, Lr, this.stack[pr]);
        return this.bufferNode = new lr(this.buffer, Lr, this.index)
      }
      get tree() {
        return this.buffer ? null : this._tree._tree
      }
      iterate(rr, Lr) {
        for (let tr = 0;;) {
          let pr = !1;
          if (this.type.isAnonymous || !1 !== rr(this)) {
            if (this.firstChild()) {
              tr++;
              continue
            }
            this.type.isAnonymous || (pr = !0)
          }
          for (;;) {
            if (pr && Lr && Lr(this), pr = this.type.isAnonymous, !tr) return;
            if (this.nextSibling()) break;
            this.parent(), tr--, pr = !0
          }
        }
      }
      matchContext(rr) {
        if (!this.buffer) return gr(this.node.parent, rr);
        let {
          buffer: Lr
        } = this.buffer, {
          types: tr
        } = Lr.set;
        for (let pr = rr.length - 1, sr = this.stack.length - 1; pr >= 0; sr--) {
          if (sr < 0) return gr(this._tree, rr, pr);
          let Kr = tr[Lr.buffer[this.stack[sr]]];
          if (!Kr.isAnonymous) {
            if (rr[pr] && rr[pr] != Kr.name) return !1;
            pr--
          }
        }
        return !0
      }
    }

    function Er(rr) {
      return rr.children.some((rr => rr instanceof er || !rr.type.isAnonymous || Er(rr)))
    }
    const Yr = new WeakMap;

    function Fr(rr, Lr) {
      if (!rr.isAnonymous || Lr instanceof er || Lr.type != rr) return 1;
      let tr = Yr.get(Lr);
      if (null == tr) {
        tr = 1;
        for (let pr of Lr.children) {
          if (pr.type != rr || !(pr instanceof Br)) {
            tr = 1;
            break
          }
          tr += Fr(rr, pr)
        }
        Yr.set(Lr, tr)
      }
      return tr
    }

    function ir(rr, Lr, tr, pr, sr, Kr, Cr, br, kr) {
      let Sr = 0;
      for (let qr = pr; qr < sr; qr++) Sr += Fr(rr, Lr[qr]);
      let Rr = Math.ceil(1.5 * Sr / 8),
        Nr = [],
        yr = [];
      return function Lr(tr, pr, sr, Cr, br) {
        for (let Sr = sr; Sr < Cr;) {
          let sr = Sr,
            qr = pr[Sr],
            Br = Fr(rr, tr[Sr]);
          for (Sr++; Sr < Cr; Sr++) {
            let Lr = Fr(rr, tr[Sr]);
            if (Br + Lr >= Rr) break;
            Br += Lr
          }
          if (Sr == sr + 1) {
            if (Br > Rr) {
              let rr = tr[sr];
              Lr(rr.children, rr.positions, 0, rr.children.length, pr[sr] + br);
              continue
            }
            Nr.push(tr[sr])
          } else {
            let Lr = pr[Sr - 1] + tr[Sr - 1].length - qr;
            Nr.push(ir(rr, tr, pr, sr, Sr, qr, Lr, null, kr))
          }
          yr.push(qr + br - Kr)
        }
      }(Lr, tr, pr, sr, 0), (br || kr)(Nr, yr, Cr)
    }
    class nr {
      constructor() {
        this.map = new WeakMap
      }
      setBuffer(rr, Lr, tr) {
        let pr = this.map.get(rr);
        pr || this.map.set(rr, pr = new Map), pr.set(Lr, tr)
      }
      getBuffer(rr, Lr) {
        let tr = this.map.get(rr);
        return tr && tr.get(Lr)
      }
      set(rr, Lr) {
        rr instanceof lr ? this.setBuffer(rr.context.buffer, rr.index, Lr) : rr instanceof xr && this.map.set(rr.tree, Lr)
      }
      get(rr) {
        return rr instanceof lr ? this.getBuffer(rr.context.buffer, rr.index) : rr instanceof xr ? this.map.get(rr.tree) : void 0
      }
      cursorSet(rr, Lr) {
        rr.buffer ? this.setBuffer(rr.buffer.buffer, rr.index, Lr) : this.map.set(rr.tree, Lr)
      }
      cursorGet(rr) {
        return rr.buffer ? this.getBuffer(rr.buffer.buffer, rr.index) : this.map.get(rr.tree)
      }
    }
    class Dr {
      constructor(rr, Lr, tr, pr) {
        let sr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Kr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.from = rr, this.to = Lr, this.tree = tr, this.offset = pr, this.open = (sr ? 1 : 0) | (Kr ? 2 : 0)
      }
      get openStart() {
        return (1 & this.open) > 0
      }
      get openEnd() {
        return (2 & this.open) > 0
      }
      static addTree(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          pr = [new Dr(0, rr.length, rr, 0, !1, tr)];
        for (let sr of Lr) sr.to > rr.length && pr.push(sr);
        return pr
      }
      static applyChanges(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
        if (!Lr.length) return rr;
        let pr = [],
          sr = 1,
          Kr = rr.length ? rr[0] : null;
        for (let Cr = 0, br = 0, kr = 0;; Cr++) {
          let Sr = Cr < Lr.length ? Lr[Cr] : null,
            Rr = Sr ? Sr.fromA : 1e9;
          if (Rr - br >= tr)
            for (; Kr && Kr.from < Rr;) {
              let Lr = Kr;
              if (br >= Lr.from || Rr <= Lr.to || kr) {
                let rr = Math.max(Lr.from, br) - kr,
                  tr = Math.min(Lr.to, Rr) - kr;
                Lr = rr >= tr ? null : new Dr(rr, tr, Lr.tree, Lr.offset + kr, Cr > 0, !!Sr)
              }
              if (Lr && pr.push(Lr), Kr.to > Rr) break;
              Kr = sr < rr.length ? rr[sr++] : null
            }
          if (!Sr) break;
          br = Sr.toA, kr = Sr.toA - Sr.toB
        }
        return pr
      }
    }
    class Tr {
      startParse(rr, Lr, tr) {
        return "string" == typeof rr && (rr = new Jr(rr)), tr = tr ? tr.length ? tr.map((rr => new Kr(rr.from, rr.to))) : [new Kr(0, 0)] : [new Kr(0, rr.length)], this.createParse(rr, Lr || [], tr)
      }
      parse(rr, Lr, tr) {
        let pr = this.startParse(rr, Lr, tr);
        for (;;) {
          let rr = pr.advance();
          if (rr) return rr
        }
      }
    }
    class Jr {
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
      read(rr, Lr) {
        return this.string.slice(rr, Lr)
      }
    }
    new Cr({
      perNode: !0
    })
  },
  54656: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => yr,
      f: () => kr,
      g: () => Nr,
      k: () => Yr
    });
    var pr = tr(54647);
    let sr = 0;
    class Kr {
      constructor(rr, Lr, tr, pr) {
        this.name = rr, this.set = Lr, this.base = tr, this.modified = pr, this.id = sr++
      }
      toString() {
        let {
          name: rr
        } = this;
        for (let Lr of this.modified) Lr.name && (rr = `${Lr.name}(${rr})`);
        return rr
      }
      static define(rr, Lr) {
        let tr = "string" == typeof rr ? rr : "?";
        if (rr instanceof Kr && (Lr = rr), null === Lr || void 0 === Lr ? void 0 : Lr.base) throw new Error("Can not derive from a modified tag");
        let pr = new Kr(tr, [], null, []);
        if (pr.set.push(pr), Lr)
          for (let sr of Lr.set) pr.set.push(sr);
        return pr
      }
      static defineModifier(rr) {
        let Lr = new br(rr);
        return rr => rr.modified.indexOf(Lr) > -1 ? rr : br.get(rr.base || rr, rr.modified.concat(Lr).sort(((rr, Lr) => rr.id - Lr.id)))
      }
    }
    let Cr = 0;
    class br {
      constructor(rr) {
        this.name = rr, this.instances = [], this.id = Cr++
      }
      static get(rr, Lr) {
        if (!Lr.length) return rr;
        let tr = Lr[0].instances.find((tr => {
          return tr.base == rr && (pr = Lr, sr = tr.modified, pr.length == sr.length && pr.every(((rr, Lr) => rr == sr[Lr])));
          var pr, sr
        }));
        if (tr) return tr;
        let pr = [],
          sr = new Kr(rr.name, pr, rr, Lr);
        for (let Kr of Lr) Kr.instances.push(sr);
        let Cr = function(rr) {
          let Lr = [
            []
          ];
          for (let tr = 0; tr < rr.length; tr++)
            for (let pr = 0, sr = Lr.length; pr < sr; pr++) Lr.push(Lr[pr].concat(rr[tr]));
          return Lr.sort(((rr, Lr) => Lr.length - rr.length))
        }(Lr);
        for (let Kr of rr.set)
          if (!Kr.modified.length)
            for (let rr of Cr) pr.push(br.get(Kr, rr));
        return sr
      }
    }

    function kr(rr) {
      let Lr = Object.create(null);
      for (let tr in rr) {
        let pr = rr[tr];
        Array.isArray(pr) || (pr = [pr]);
        for (let rr of tr.split(" "))
          if (rr) {
            let tr = [],
              sr = 2,
              Kr = rr;
            for (let Lr = 0;;) {
              if ("..." == Kr && Lr > 0 && Lr + 3 == rr.length) {
                sr = 1;
                break
              }
              let pr = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(Kr);
              if (!pr) throw new RangeError("Invalid path: " + rr);
              if (tr.push("*" == pr[0] ? "" : '"' == pr[0][0] ? JSON.parse(pr[0]) : pr[0]), Lr += pr[0].length, Lr == rr.length) break;
              let Cr = rr[Lr++];
              if (Lr == rr.length && "!" == Cr) {
                sr = 0;
                break
              }
              if ("/" != Cr) throw new RangeError("Invalid path: " + rr);
              Kr = rr.slice(Lr)
            }
            let Cr = tr.length - 1,
              br = tr[Cr];
            if (!br) throw new RangeError("Invalid path: " + rr);
            let kr = new Rr(pr, sr, Cr > 0 ? tr.slice(0, Cr) : null);
            Lr[br] = kr.sort(Lr[br])
          }
      }
      return Sr.add(Lr)
    }
    const Sr = new pr.i({
      combine(rr, Lr) {
        let tr, pr, sr;
        for (; rr || Lr;) {
          if (!rr || Lr && rr.depth >= Lr.depth ? (sr = Lr, Lr = Lr.next) : (sr = rr, rr = rr.next), tr && tr.mode == sr.mode && !sr.context && !tr.context) continue;
          let Kr = new Rr(sr.tags, sr.mode, sr.context);
          tr ? tr.next = Kr : pr = Kr, tr = Kr
        }
        return pr
      }
    });
    class Rr {
      constructor(rr, Lr, tr, pr) {
        this.tags = rr, this.mode = Lr, this.context = tr, this.next = pr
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

    function Nr(rr, Lr) {
      let tr = Object.create(null);
      for (let Kr of rr)
        if (Array.isArray(Kr.tag))
          for (let rr of Kr.tag) tr[rr.id] = Kr.class;
        else tr[Kr.tag.id] = Kr.class;
      let {
        scope: pr,
        all: sr = null
      } = Lr || {};
      return {
        style: rr => {
          let Lr = sr;
          for (let pr of rr)
            for (let rr of pr.set) {
              let pr = tr[rr.id];
              if (pr) {
                Lr = Lr ? Lr + " " + pr : pr;
                break
              }
            }
          return Lr
        },
        scope: pr
      }
    }

    function yr(rr, Lr, tr) {
      let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : rr.length,
        Kr = new qr(pr, Array.isArray(Lr) ? Lr : [Lr], tr);
      Kr.highlightRange(rr.cursor(), pr, sr, "", Kr.highlighters), Kr.flush(sr)
    }
    Rr.empty = new Rr([], 2, null);
    class qr {
      constructor(rr, Lr, tr) {
        this.at = rr, this.highlighters = Lr, this.span = tr, this.class = ""
      }
      startSpan(rr, Lr) {
        Lr != this.class && (this.flush(rr), rr > this.at && (this.at = rr), this.class = Lr)
      }
      flush(rr) {
        rr > this.at && this.class && this.span(this.at, rr, this.class)
      }
      highlightRange(rr, Lr, tr, sr, Kr) {
        let {
          type: Cr,
          from: br,
          to: kr
        } = rr;
        if (br >= tr || kr <= Lr) return;
        Cr.isTop && (Kr = this.highlighters.filter((rr => !rr.scope || rr.scope(Cr))));
        let Nr = sr,
          yr = function(rr) {
            let Lr = rr.type.prop(Sr);
            for (; Lr && Lr.context && !rr.matchContext(Lr.context);) Lr = Lr.next;
            return Lr || null
          }(rr) || Rr.empty,
          qr = function(rr, Lr) {
            let tr = null;
            for (let pr of rr) {
              let rr = pr.style(Lr);
              rr && (tr = tr ? tr + " " + rr : rr)
            }
            return tr
          }(Kr, yr.tags);
        if (qr && (Nr && (Nr += " "), Nr += qr, 1 == yr.mode && (sr += (sr ? " " : "") + qr)), this.startSpan(Math.max(Lr, br), Nr), yr.opaque) return;
        let Br = rr.tree && rr.tree.prop(pr.i.mounted);
        if (Br && Br.overlay) {
          let pr = rr.node.enter(Br.overlay[0].from + br, 1),
            Cr = this.highlighters.filter((rr => !rr.scope || rr.scope(Br.tree.type))),
            Sr = rr.firstChild();
          for (let Rr = 0, yr = br;; Rr++) {
            let qr = Rr < Br.overlay.length ? Br.overlay[Rr] : null,
              ar = qr ? qr.from + br : kr,
              er = Math.max(Lr, yr),
              Zr = Math.min(tr, ar);
            if (er < Zr && Sr)
              for (; rr.from < Zr && (this.highlightRange(rr, er, Zr, sr, Kr), this.startSpan(Math.min(Zr, rr.to), Nr), !(rr.to >= ar) && rr.nextSibling()););
            if (!qr || ar > tr) break;
            yr = qr.to + br, yr > Lr && (this.highlightRange(pr.cursor(), Math.max(Lr, qr.from + br), Math.min(tr, yr), "", Cr), this.startSpan(Math.min(tr, yr), Nr))
          }
          Sr && rr.parent()
        } else if (rr.firstChild()) {
          Br && (sr = "");
          do {
            if (!(rr.to <= Lr)) {
              if (rr.from >= tr) break;
              this.highlightRange(rr, Lr, tr, sr, Kr), this.startSpan(Math.min(tr, rr.to), Nr)
            }
          } while (rr.nextSibling());
          rr.parent()
        }
      }
    }
    const Br = Kr.define,
      ar = Br(),
      er = Br(),
      Zr = Br(er),
      vr = Br(er),
      wr = Br(),
      xr = Br(wr),
      jr = Br(wr),
      gr = Br(),
      cr = Br(gr),
      lr = Br(),
      fr = Br(),
      ur = Br(),
      Hr = Br(ur),
      Er = Br(),
      Yr = {
        comment: ar,
        lineComment: Br(ar),
        blockComment: Br(ar),
        docComment: Br(ar),
        name: er,
        variableName: Br(er),
        typeName: Zr,
        tagName: Br(Zr),
        propertyName: vr,
        attributeName: Br(vr),
        className: Br(er),
        labelName: Br(er),
        namespace: Br(er),
        macroName: Br(er),
        literal: wr,
        string: xr,
        docString: Br(xr),
        character: Br(xr),
        attributeValue: Br(xr),
        number: jr,
        integer: Br(jr),
        float: Br(jr),
        bool: Br(wr),
        regexp: Br(wr),
        escape: Br(wr),
        color: Br(wr),
        url: Br(wr),
        keyword: lr,
        self: Br(lr),
        null: Br(lr),
        atom: Br(lr),
        unit: Br(lr),
        modifier: Br(lr),
        operatorKeyword: Br(lr),
        controlKeyword: Br(lr),
        definitionKeyword: Br(lr),
        moduleKeyword: Br(lr),
        operator: fr,
        derefOperator: Br(fr),
        arithmeticOperator: Br(fr),
        logicOperator: Br(fr),
        bitwiseOperator: Br(fr),
        compareOperator: Br(fr),
        updateOperator: Br(fr),
        definitionOperator: Br(fr),
        typeOperator: Br(fr),
        controlOperator: Br(fr),
        punctuation: ur,
        separator: Br(ur),
        bracket: Hr,
        angleBracket: Br(Hr),
        squareBracket: Br(Hr),
        paren: Br(Hr),
        brace: Br(Hr),
        content: gr,
        heading: cr,
        heading1: Br(cr),
        heading2: Br(cr),
        heading3: Br(cr),
        heading4: Br(cr),
        heading5: Br(cr),
        heading6: Br(cr),
        contentSeparator: Br(gr),
        list: Br(gr),
        quote: Br(gr),
        emphasis: Br(gr),
        strong: Br(gr),
        link: Br(gr),
        monospace: Br(gr),
        strikethrough: Br(gr),
        inserted: Br(),
        deleted: Br(),
        changed: Br(),
        invalid: Br(),
        meta: Er,
        documentMeta: Br(Er),
        annotation: Br(Er),
        processingInstruction: Br(Er),
        definition: Kr.defineModifier("definition"),
        constant: Kr.defineModifier("constant"),
        function: Kr.defineModifier("function"),
        standard: Kr.defineModifier("standard"),
        local: Kr.defineModifier("local"),
        special: Kr.defineModifier("special")
      };
    for (let Fr in Yr) {
      let rr = Yr[Fr];
      rr instanceof Kr && (rr.name = Fr)
    }
    Nr([{
      tag: Yr.link,
      class: "tok-link"
    }, {
      tag: Yr.heading,
      class: "tok-heading"
    }, {
      tag: Yr.emphasis,
      class: "tok-emphasis"
    }, {
      tag: Yr.strong,
      class: "tok-strong"
    }, {
      tag: Yr.keyword,
      class: "tok-keyword"
    }, {
      tag: Yr.atom,
      class: "tok-atom"
    }, {
      tag: Yr.bool,
      class: "tok-bool"
    }, {
      tag: Yr.url,
      class: "tok-url"
    }, {
      tag: Yr.labelName,
      class: "tok-labelName"
    }, {
      tag: Yr.inserted,
      class: "tok-inserted"
    }, {
      tag: Yr.deleted,
      class: "tok-deleted"
    }, {
      tag: Yr.literal,
      class: "tok-literal"
    }, {
      tag: Yr.string,
      class: "tok-string"
    }, {
      tag: Yr.number,
      class: "tok-number"
    }, {
      tag: [Yr.regexp, Yr.escape, Yr.special(Yr.string)],
      class: "tok-string2"
    }, {
      tag: Yr.variableName,
      class: "tok-variableName"
    }, {
      tag: Yr.local(Yr.variableName),
      class: "tok-variableName tok-local"
    }, {
      tag: Yr.definition(Yr.variableName),
      class: "tok-variableName tok-definition"
    }, {
      tag: Yr.special(Yr.variableName),
      class: "tok-variableName2"
    }, {
      tag: Yr.definition(Yr.propertyName),
      class: "tok-propertyName tok-definition"
    }, {
      tag: Yr.typeName,
      class: "tok-typeName"
    }, {
      tag: Yr.namespace,
      class: "tok-namespace"
    }, {
      tag: Yr.className,
      class: "tok-className"
    }, {
      tag: Yr.macroName,
      class: "tok-macroName"
    }, {
      tag: Yr.propertyName,
      class: "tok-propertyName"
    }, {
      tag: Yr.operator,
      class: "tok-operator"
    }, {
      tag: Yr.comment,
      class: "tok-comment"
    }, {
      tag: Yr.meta,
      class: "tok-meta"
    }, {
      tag: Yr.invalid,
      class: "tok-invalid"
    }, {
      tag: Yr.punctuation,
      class: "tok-punctuation"
    }])
  },
  54663: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => br.j,
      f: () => Cr.u,
      h: () => Cr.F,
      k: () => Cr.I,
      n: () => br.n,
      p: () => lt,
      s: () => br.M,
      v: () => br.gb
    });
    var pr = tr(1613),
      sr = tr(1606),
      Kr = tr(72),
      Cr = tr(54619),
      br = tr(54622),
      kr = tr(54641),
      Sr = tr(54647);

    function Rr(rr, Lr) {
      return tr => {
        let {
          state: pr,
          dispatch: sr
        } = tr;
        if (pr.readOnly) return !1;
        let Kr = rr(Lr, pr);
        return !!Kr && (sr(pr.update(Kr)), !0)
      }
    }
    const Nr = Rr(Zr, 0),
      yr = Rr(er, 0),
      qr = Rr(((rr, Lr) => er(rr, Lr, function(rr) {
        let Lr = [];
        for (let tr of rr.selection.Ye) {
          let pr = rr.doc.lineAt(tr.from),
            sr = tr.to <= pr.to ? pr : rr.doc.lineAt(tr.to);
          sr.from > pr.from && sr.from == tr.to && (sr = tr.to == pr.to + 1 ? pr : rr.doc.lineAt(tr.to - 1));
          let Kr = Lr.length - 1;
          Kr >= 0 && Lr[Kr].to > pr.from ? Lr[Kr].to = sr.to : Lr.push({
            from: pr.from + /^\s*/.exec(pr.text)[0].length,
            to: sr.to
          })
        }
        return Lr
      }(Lr))), 0);

    function Br(rr, Lr) {
      let tr = rr.languageDataAt("commentTokens", Lr, 1);
      return tr.length ? tr[0] : {}
    }
    const ar = 50;

    function er(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Lr.selection.Ye,
        pr = tr.map((rr => Br(Lr, rr.from).block));
      if (!pr.every((rr => rr))) return null;
      let sr = tr.map(((rr, tr) => function(rr, Lr, tr, pr) {
        let sr, Kr, {
            open: Cr,
            close: br
          } = Lr,
          kr = rr.sliceDoc(tr - ar, tr),
          Sr = rr.sliceDoc(pr, pr + ar),
          Rr = /\s*$/.exec(kr)[0].length,
          Nr = /^\s*/.exec(Sr)[0].length,
          yr = kr.length - Rr;
        if (kr.slice(yr - Cr.length, yr) == Cr && Sr.slice(Nr, Nr + br.length) == br) return {
          open: {
            pos: tr - Rr,
            margin: Rr && 1
          },
          close: {
            pos: pr + Nr,
            margin: Nr && 1
          }
        };
        pr - tr <= 2 * ar ? sr = Kr = rr.sliceDoc(tr, pr) : (sr = rr.sliceDoc(tr, tr + ar), Kr = rr.sliceDoc(pr - ar, pr));
        let qr = /^\s*/.exec(sr)[0].length,
          Br = /\s*$/.exec(Kr)[0].length,
          er = Kr.length - Br - br.length;
        return sr.slice(qr, qr + Cr.length) == Cr && Kr.slice(er, er + br.length) == br ? {
          open: {
            pos: tr + qr + Cr.length,
            margin: /\s/.test(sr.charAt(qr + Cr.length)) ? 1 : 0
          },
          close: {
            pos: pr - Br - br.length,
            margin: /\s/.test(Kr.charAt(er - 1)) ? 1 : 0
          }
        } : null
      }(Lr, pr[tr], rr.from, rr.to)));
      if (2 != rr && !sr.every((rr => rr))) return {
        changes: Lr.changes(tr.map(((rr, Lr) => sr[Lr] ? [] : [{
          from: rr.from,
          insert: pr[Lr].open + " "
        }, {
          from: rr.to,
          insert: " " + pr[Lr].close
        }])))
      };
      if (1 != rr && sr.some((rr => rr))) {
        let rr = [];
        for (let Lr, tr = 0; tr < sr.length; tr++)
          if (Lr = sr[tr]) {
            let sr = pr[tr],
              {
                open: Kr,
                close: Cr
              } = Lr;
            rr.push({
              from: Kr.pos - sr.open.length,
              to: Kr.pos + Kr.margin
            }, {
              from: Cr.pos - Cr.margin,
              to: Cr.pos + sr.close.length
            })
          } return {
          changes: rr
        }
      }
      return null
    }

    function Zr(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Lr.selection.Ye,
        pr = [],
        sr = -1;
      rr: for (let {
          from: Kr,
          to: Cr
        }
        of tr) {
        let rr, tr = pr.length,
          br = 1e9;
        for (let kr = Kr; kr <= Cr;) {
          let tr = Lr.doc.lineAt(kr);
          if (void 0 == rr && (rr = Br(Lr, tr.from).line, !rr)) continue rr;
          if (tr.from > sr && (Kr == Cr || Cr > tr.from)) {
            sr = tr.from;
            let Lr = /^\s*/.exec(tr.text)[0].length,
              Kr = Lr == tr.length,
              Cr = tr.text.slice(Lr, Lr + rr.length) == rr ? Lr : -1;
            Lr < tr.text.length && Lr < br && (br = Lr), pr.push({
              line: tr,
              comment: Cr,
              token: rr,
              indent: Lr,
              empty: Kr,
              single: !1
            })
          }
          kr = tr.to + 1
        }
        if (br < 1e9)
          for (let Lr = tr; Lr < pr.length; Lr++) pr[Lr].indent < pr[Lr].line.text.length && (pr[Lr].indent = br);
        pr.length == tr + 1 && (pr[tr].single = !0)
      }
      if (2 != rr && pr.some((rr => rr.comment < 0 && (!rr.empty || rr.single)))) {
        let rr = [];
        for (let {
            line: Lr,
            token: sr,
            indent: Kr,
            empty: Cr,
            single: br
          }
          of pr) !br && Cr || rr.push({
          from: Lr.from + Kr,
          insert: sr + " "
        });
        let tr = Lr.changes(rr);
        return {
          changes: tr,
          selection: Lr.selection.map(tr, 1)
        }
      }
      if (1 != rr && pr.some((rr => rr.comment >= 0))) {
        let rr = [];
        for (let {
            line: Lr,
            comment: tr,
            token: sr
          }
          of pr)
          if (tr >= 0) {
            let pr = Lr.from + tr,
              Kr = pr + sr.length;
            " " == Lr.text[Kr - Lr.from] && Kr++, rr.push({
              from: pr,
              to: Kr
            })
          } return {
          changes: rr
        }
      }
      return null
    }
    const vr = Cr.d.define(),
      wr = Cr.d.define(),
      xr = Cr.r.define(),
      jr = Cr.r.define({
        combine: rr => (0, Cr.V)(rr, {
          minDepth: 100,
          newGroupDelay: 500,
          joinToEvent: (rr, Lr) => Lr
        }, {
          minDepth: Math.max,
          newGroupDelay: Math.min,
          joinToEvent: (rr, Lr) => (tr, pr) => rr(tr, pr) || Lr(tr, pr)
        })
      }),
      gr = Cr.I.define({
        create: () => or.empty,
        update(rr, Lr) {
          let tr = Lr.state.facet(jr),
            pr = Lr.annotation(vr);
          if (pr) {
            let sr = Er.fromTransaction(Lr, pr.selection),
              Kr = pr.side,
              Cr = 0 == Kr ? rr.undone : rr.done;
            return Cr = sr ? Yr(Cr, Cr.length, tr.minDepth, sr) : Dr(Cr, Lr.startState.selection), new or(0 == Kr ? pr.rest : Cr, 0 == Kr ? Cr : pr.rest)
          }
          let sr = Lr.annotation(wr);
          if ("full" != sr && "before" != sr || (rr = rr.isolate()), !1 === Lr.annotation(Cr.L.addToHistory)) return Lr.changes.empty ? rr : rr.addMapping(Lr.changes.desc);
          let Kr = Er.fromTransaction(Lr),
            br = Lr.annotation(Cr.L.time),
            kr = Lr.annotation(Cr.L.userEvent);
          return Kr ? rr = rr.addChanges(Kr, br, kr, tr, Lr) : Lr.selection && (rr = rr.addSelection(Lr.startState.selection, br, kr, tr.newGroupDelay)), "full" != sr && "after" != sr || (rr = rr.isolate()), rr
        },
        toJSON: rr => ({
          done: rr.done.map((rr => rr.toJSON())),
          undone: rr.undone.map((rr => rr.toJSON()))
        }),
        fromJSON: rr => new or(rr.done.map(Er.fromJSON), rr.undone.map(Er.fromJSON))
      });

    function cr(rr, Lr) {
      return function(tr) {
        let {
          state: pr,
          dispatch: sr
        } = tr;
        if (!Lr && pr.readOnly) return !1;
        let Kr = pr.field(gr, !1);
        if (!Kr) return !1;
        let Cr = Kr.pop(rr, pr, Lr);
        return !!Cr && (sr(Cr), !0)
      }
    }
    const lr = cr(0, !1),
      fr = cr(1, !1),
      ur = cr(0, !0),
      Hr = cr(1, !0);
    class Er {
      constructor(rr, Lr, tr, pr, sr) {
        this.changes = rr, this.effects = Lr, this.mapped = tr, this.startSelection = pr, this.selectionsAfter = sr
      }
      setSelAfter(rr) {
        return new Er(this.changes, this.effects, this.mapped, this.startSelection, rr)
      }
      toJSON() {
        var rr, Lr, tr;
        return {
          changes: null === (rr = this.changes) || void 0 === rr ? void 0 : rr.toJSON(),
          mapped: null === (Lr = this.mapped) || void 0 === Lr ? void 0 : Lr.toJSON(),
          startSelection: null === (tr = this.startSelection) || void 0 === tr ? void 0 : tr.toJSON(),
          selectionsAfter: this.selectionsAfter.map((rr => rr.toJSON()))
        }
      }
      static fromJSON(rr) {
        return new Er(rr.changes && Cr.ChangeSet.fromJSON(rr.changes), [], rr.mapped && Cr.g.fromJSON(rr.mapped), rr.startSelection && Cr.m.fromJSON(rr.startSelection), rr.selectionsAfter.map(Cr.m.fromJSON))
      }
      static fromTransaction(rr, Lr) {
        let tr = ir;
        for (let pr of rr.startState.facet(xr)) {
          let Lr = pr(rr);
          Lr.length && (tr = tr.concat(Lr))
        }
        return !tr.length && rr.changes.empty ? null : new Er(rr.changes.invert(rr.startState.doc), tr, void 0, Lr || rr.startState.selection, ir)
      }
      static selection(rr) {
        return new Er(void 0, ir, void 0, void 0, rr)
      }
    }

    function Yr(rr, Lr, tr, pr) {
      let sr = Lr + 1 > tr + 20 ? Lr - tr - 1 : 0,
        Kr = rr.slice(sr, Lr);
      return Kr.push(pr), Kr
    }

    function Fr(rr, Lr) {
      return rr.length ? Lr.length ? rr.concat(Lr) : rr : Lr
    }
    const ir = [],
      nr = 200;

    function Dr(rr, Lr) {
      if (rr.length) {
        let tr = rr[rr.length - 1],
          pr = tr.selectionsAfter.slice(Math.max(0, tr.selectionsAfter.length - nr));
        return pr.length && pr[pr.length - 1].eq(Lr) ? rr : (pr.push(Lr), Yr(rr, rr.length - 1, 1e9, tr.setSelAfter(pr)))
      }
      return [Er.selection([Lr])]
    }

    function Tr(rr) {
      let Lr = rr[rr.length - 1],
        tr = rr.slice();
      return tr[rr.length - 1] = Lr.setSelAfter(Lr.selectionsAfter.slice(0, Lr.selectionsAfter.length - 1)), tr
    }

    function Jr(rr, Lr) {
      if (!rr.length) return rr;
      let tr = rr.length,
        pr = ir;
      for (; tr;) {
        let sr = Wr(rr[tr - 1], Lr, pr);
        if (sr.changes && !sr.changes.empty || sr.effects.length) {
          let Lr = rr.slice(0, tr);
          return Lr[tr - 1] = sr, Lr
        }
        Lr = sr.mapped, tr--, pr = sr.selectionsAfter
      }
      return pr.length ? [Er.selection(pr)] : ir
    }

    function Wr(rr, Lr, tr) {
      let pr = Fr(rr.selectionsAfter.length ? rr.selectionsAfter.map((rr => rr.map(Lr))) : ir, tr);
      if (!rr.changes) return Er.selection(pr);
      let sr = rr.changes.map(Lr),
        Kr = Lr.mapDesc(rr.changes, !0),
        br = rr.mapped ? rr.mapped.composeDesc(Kr) : Kr;
      return new Er(sr, Cr.F.mapEffects(rr.effects, Lr), br, rr.startSelection.map(Kr), pr)
    }
    const Pr = /^(input\.type|delete)($|\.)/;
    class or {
      constructor(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
        this.done = rr, this.undone = Lr, this.prevTime = tr, this.prevUserEvent = pr
      }
      isolate() {
        return this.prevTime ? new or(this.done, this.undone) : this
      }
      addChanges(rr, Lr, tr, pr, sr) {
        let Kr = this.done,
          br = Kr[Kr.length - 1];
        return Kr = br && br.changes && !br.changes.empty && rr.changes && (!tr || Pr.test(tr)) && (!br.selectionsAfter.length && Lr - this.prevTime < pr.newGroupDelay && pr.joinToEvent(sr, function(rr, Lr) {
          let tr = [],
            pr = !1;
          return rr.iterChangedRanges(((rr, Lr) => tr.push(rr, Lr))), Lr.iterChangedRanges(((rr, Lr, sr, Kr) => {
            for (let Cr = 0; Cr < tr.length;) {
              let rr = tr[Cr++],
                Lr = tr[Cr++];
              Kr >= rr && sr <= Lr && (pr = !0)
            }
          })), pr
        }(br.changes, rr.changes)) || "input.type.compose" == tr) ? Yr(Kr, Kr.length - 1, pr.minDepth, new Er(rr.changes.compose(br.changes), Fr(Cr.F.mapEffects(rr.effects, br.changes), br.effects), br.mapped, br.startSelection, ir)) : Yr(Kr, Kr.length, pr.minDepth, rr), new or(Kr, ir, Lr, tr)
      }
      addSelection(rr, Lr, tr, pr) {
        let sr = this.done.length ? this.done[this.done.length - 1].selectionsAfter : ir;
        return sr.length > 0 && Lr - this.prevTime < pr && tr == this.prevUserEvent && tr && /^select($|\.)/.test(tr) && (Kr = sr[sr.length - 1], Cr = rr, Kr.Ye.length == Cr.Ye.length && 0 === Kr.Ye.filter(((rr, Lr) => rr.empty != Cr.Ye[Lr].empty)).length) ? this : new or(Dr(this.done, rr), this.undone, Lr, tr);
        var Kr, Cr
      }
      addMapping(rr) {
        return new or(Jr(this.done, rr), Jr(this.undone, rr), this.prevTime, this.prevUserEvent)
      }
      pop(rr, Lr, tr) {
        let pr = 0 == rr ? this.done : this.undone;
        if (0 == pr.length) return null;
        let sr = pr[pr.length - 1],
          Kr = sr.selectionsAfter[0] || (sr.startSelection ? sr.startSelection.map(sr.changes.invertedDesc, 1) : Lr.selection);
        if (tr && sr.selectionsAfter.length) return Lr.update({
          selection: sr.selectionsAfter[sr.selectionsAfter.length - 1],
          annotations: vr.of({
            side: rr,
            rest: Tr(pr),
            selection: Kr
          }),
          userEvent: 0 == rr ? "select.undo" : "select.redo",
          scrollIntoView: !0
        });
        if (sr.changes) {
          let tr = 1 == pr.length ? ir : pr.slice(0, pr.length - 1);
          return sr.mapped && (tr = Jr(tr, sr.mapped)), Lr.update({
            changes: sr.changes,
            selection: sr.startSelection,
            effects: sr.effects,
            annotations: vr.of({
              side: rr,
              rest: tr,
              selection: Kr
            }),
            filter: !1,
            userEvent: 0 == rr ? "undo" : "redo",
            scrollIntoView: !0
          })
        }
        return null
      }
    }
    or.empty = new or(ir, ir);
    const Or = [{
      key: "Mod-z",
      run: lr,
      preventDefault: !0
    }, {
      key: "Mod-y",
      mac: "Mod-Shift-z",
      run: fr,
      preventDefault: !0
    }, {
      linux: "Ctrl-Shift-z",
      run: fr,
      preventDefault: !0
    }, {
      key: "Mod-u",
      run: ur,
      preventDefault: !0
    }, {
      key: "Alt-u",
      mac: "Mod-Shift-u",
      run: Hr,
      preventDefault: !0
    }];

    function Ar(rr, Lr) {
      return Cr.m.create(rr.Ye.map(Lr), rr.mainIndex)
    }

    function dr(rr, Lr) {
      return rr.update({
        selection: Lr,
        scrollIntoView: !0,
        userEvent: "select"
      })
    }

    function Ir(rr, Lr) {
      let {
        state: tr,
        dispatch: pr
      } = rr, sr = Ar(tr.selection, Lr);
      return !sr.eq(tr.selection, !0) && (pr(dr(tr, sr)), !0)
    }

    function Xr(rr, Lr) {
      return Cr.m.cursor(Lr ? rr.to : rr.from)
    }

    function Mr(rr, Lr) {
      return Ir(rr, (tr => tr.empty ? rr.moveByChar(tr, Lr) : Xr(tr, Lr)))
    }

    function hr(rr) {
      return rr.textDirectionAt(rr.state.selection.main.head) == br.g.LTR
    }
    const mr = rr => Mr(rr, !hr(rr)),
      Gr = rr => Mr(rr, hr(rr));

    function Qr(rr, Lr) {
      return Ir(rr, (tr => tr.empty ? rr.moveByGroup(tr, Lr) : Xr(tr, Lr)))
    }
    "undefined" != typeof Intl && Intl.Segmenter;

    function Vr(rr, Lr, tr) {
      if (Lr.type.prop(tr)) return !0;
      let pr = Lr.to - Lr.from;
      return pr && (pr > 2 || /[^\s,.;:]/.test(rr.sliceDoc(Lr.from, Lr.to))) || Lr.firstChild
    }

    function zr(rr, Lr, tr) {
      let pr, sr, Kr = (0, kr.lb)(rr).resolveInner(Lr.head),
        br = tr ? Sr.i.closedBy : Sr.i.openedBy;
      for (let Cr = Lr.head;;) {
        let Lr = tr ? Kr.childAfter(Cr) : Kr.childBefore(Cr);
        if (!Lr) break;
        Vr(rr, Lr, br) ? Kr = Lr : Cr = tr ? Lr.to : Lr.from
      }
      return sr = Kr.type.prop(br) && (pr = tr ? (0, kr.db)(rr, Kr.from, 1) : (0, kr.db)(rr, Kr.to, -1)) && pr.matched ? tr ? pr.end.to : pr.end.from : tr ? Kr.to : Kr.from, Cr.m.cursor(sr, tr ? -1 : 1)
    }

    function Ur(rr, Lr) {
      return Ir(rr, (tr => {
        if (!tr.empty) return Xr(tr, Lr);
        let pr = rr.moveVertically(tr, Lr);
        return pr.head != tr.head ? pr : rr.moveToLineBoundary(tr, Lr)
      }))
    }
    const rL = rr => Ur(rr, !1),
      LL = rr => Ur(rr, !0);

    function tL(rr) {
      let Lr, tr = rr.scrollDOM.clientHeight < rr.scrollDOM.scrollHeight - 2,
        pr = 0,
        sr = 0;
      if (tr) {
        for (let Lr of rr.state.facet(br.j.scrollMargins)) {
          let tr = Lr(rr);
          (null === tr || void 0 === tr ? void 0 : tr.top) && (pr = Math.max(null === tr || void 0 === tr ? void 0 : tr.top, pr)), (null === tr || void 0 === tr ? void 0 : tr.bottom) && (sr = Math.max(null === tr || void 0 === tr ? void 0 : tr.bottom, sr))
        }
        Lr = rr.scrollDOM.clientHeight - pr - sr
      } else Lr = (rr.dom.ownerDocument.defaultView || window).innerHeight;
      return {
        marginTop: pr,
        marginBottom: sr,
        selfScroll: tr,
        height: Math.max(rr.defaultLineHeight, Lr - 5)
      }
    }

    function pL(rr, Lr) {
      let tr, pr = tL(rr),
        {
          state: sr
        } = rr,
        Kr = Ar(sr.selection, (tr => tr.empty ? rr.moveVertically(tr, Lr, pr.height) : Xr(tr, Lr)));
      if (Kr.eq(sr.selection)) return !1;
      if (pr.selfScroll) {
        let Lr = rr.coordsAtPos(sr.selection.main.head),
          Cr = rr.scrollDOM.getBoundingClientRect(),
          kr = Cr.top + pr.marginTop,
          Sr = Cr.bottom - pr.marginBottom;
        Lr && Lr.top > kr && Lr.bottom < Sr && (tr = br.j.scrollIntoView(Kr.main.head, {
          y: "start",
          yMargin: Lr.top - kr
        }))
      }
      return rr.dispatch(dr(sr, Kr), {
        effects: tr
      }), !0
    }
    const sL = rr => pL(rr, !1),
      KL = rr => pL(rr, !0);

    function CL(rr, Lr, tr) {
      let pr = rr.lineBlockAt(Lr.head),
        sr = rr.moveToLineBoundary(Lr, tr);
      if (sr.head == Lr.head && sr.head != (tr ? pr.to : pr.from) && (sr = rr.moveToLineBoundary(Lr, tr, !1)), !tr && sr.head == pr.from && pr.length) {
        let tr = /^\s*/.exec(rr.state.sliceDoc(pr.from, Math.min(pr.from + 100, pr.to)))[0].length;
        tr && Lr.head != pr.from + tr && (sr = Cr.m.cursor(pr.from + tr))
      }
      return sr
    }

    function bL(rr, Lr, tr) {
      let pr = !1,
        sr = Ar(rr.selection, (Lr => {
          let sr = (0, kr.db)(rr, Lr.head, -1) || (0, kr.db)(rr, Lr.head, 1) || Lr.head > 0 && (0, kr.db)(rr, Lr.head - 1, 1) || Lr.head < rr.doc.length && (0, kr.db)(rr, Lr.head + 1, -1);
          if (!sr || !sr.end) return Lr;
          pr = !0;
          let Kr = sr.start.from == Lr.head ? sr.end.to : sr.end.from;
          return tr ? Cr.m.range(Lr.anchor, Kr) : Cr.m.cursor(Kr)
        }));
      return !!pr && (Lr(dr(rr, sr)), !0)
    }

    function kL(rr, Lr) {
      let tr = Ar(rr.state.selection, (rr => {
        let tr = Lr(rr);
        return Cr.m.range(rr.anchor, tr.head, tr.goalColumn, tr.bidiLevel || void 0, tr.assoc)
      }));
      return !tr.eq(rr.state.selection) && (rr.dispatch(dr(rr.state, tr)), !0)
    }

    function SL(rr, Lr) {
      return kL(rr, (tr => rr.moveByChar(tr, Lr)))
    }
    const RL = rr => SL(rr, !hr(rr)),
      NL = rr => SL(rr, hr(rr));

    function yL(rr, Lr) {
      return kL(rr, (tr => rr.moveByGroup(tr, Lr)))
    }

    function qL(rr, Lr) {
      return kL(rr, (tr => rr.moveVertically(tr, Lr)))
    }
    const BL = rr => qL(rr, !1),
      aL = rr => qL(rr, !0);

    function eL(rr, Lr) {
      return kL(rr, (tr => rr.moveVertically(tr, Lr, tL(rr).height)))
    }
    const ZL = rr => eL(rr, !1),
      vL = rr => eL(rr, !0),
      wL = rr => {
        let {
          state: Lr,
          dispatch: tr
        } = rr;
        return tr(dr(Lr, {
          anchor: 0
        })), !0
      },
      xL = rr => {
        let {
          state: Lr,
          dispatch: tr
        } = rr;
        return tr(dr(Lr, {
          anchor: Lr.doc.length
        })), !0
      },
      jL = rr => {
        let {
          state: Lr,
          dispatch: tr
        } = rr;
        return tr(dr(Lr, {
          anchor: Lr.selection.main.anchor,
          head: 0
        })), !0
      },
      gL = rr => {
        let {
          state: Lr,
          dispatch: tr
        } = rr;
        return tr(dr(Lr, {
          anchor: Lr.selection.main.anchor,
          head: Lr.doc.length
        })), !0
      };

    function cL(rr, Lr) {
      let {
        state: tr
      } = rr, pr = tr.selection, sr = tr.selection.Ye.slice();
      for (let Kr of tr.selection.Ye) {
        let pr = tr.doc.lineAt(Kr.head);
        if (Lr ? pr.to < rr.state.doc.length : pr.from > 0)
          for (let tr = Kr;;) {
            let Kr = rr.moveVertically(tr, Lr);
            if (Kr.head < pr.from || Kr.head > pr.to) {
              sr.some((rr => rr.head == Kr.head)) || sr.push(Kr);
              break
            }
            if (Kr.head == tr.head) break;
            tr = Kr
          }
      }
      return sr.length != pr.Ye.length && (rr.dispatch(dr(tr, Cr.m.create(sr, sr.length - 1))), !0)
    }

    function lL(rr, Lr) {
      if (rr.state.readOnly) return !1;
      let tr = "delete.selection",
        {
          state: pr
        } = rr,
        sr = pr.changeByRange((pr => {
          let {
            from: sr,
            to: Kr
          } = pr;
          if (sr == Kr) {
            let Cr = Lr(pr);
            Cr < sr ? (tr = "delete.backward", Cr = fL(rr, Cr, !1)) : Cr > sr && (tr = "delete.forward", Cr = fL(rr, Cr, !0)), sr = Math.min(sr, Cr), Kr = Math.max(Kr, Cr)
          } else sr = fL(rr, sr, !1), Kr = fL(rr, Kr, !0);
          return sr == Kr ? {
            range: pr
          } : {
            changes: {
              from: sr,
              to: Kr
            },
            range: Cr.m.cursor(sr, sr < pr.head ? -1 : 1)
          }
        }));
      return !sr.changes.empty && (rr.dispatch(pr.update(sr, {
        scrollIntoView: !0,
        userEvent: tr,
        effects: "delete.selection" == tr ? br.j.announce.of(pr.phrase("Selection deleted")) : void 0
      })), !0)
    }

    function fL(rr, Lr, tr) {
      if (rr instanceof br.j)
        for (let pr of rr.state.facet(br.j.atomicRanges).map((Lr => Lr(rr)))) pr.between(Lr, Lr, ((rr, pr) => {
          rr < Lr && pr > Lr && (Lr = tr ? pr : rr)
        }));
      return Lr
    }
    const uL = (rr, Lr, tr) => lL(rr, (pr => {
        let sr, Kr, br = pr.from,
          {
            state: Sr
          } = rr,
          Rr = Sr.doc.lineAt(br);
        if (tr && !Lr && br > Rr.from && br < Rr.from + 200 && !/[^ \t]/.test(sr = Rr.text.slice(0, br - Rr.from))) {
          if ("\t" == sr[sr.length - 1]) return br - 1;
          let rr = (0, Cr.W)(sr, Sr.tabSize) % (0, kr.O)(Sr) || (0, kr.O)(Sr);
          for (let Lr = 0; Lr < rr && " " == sr[sr.length - 1 - Lr]; Lr++) br--;
          Kr = br
        } else Kr = (0, Cr.Z)(Rr.text, br - Rr.from, Lr, Lr) + Rr.from, Kr == br && Rr.number != (Lr ? Sr.doc.lines : 1) ? Kr += Lr ? 1 : -1 : !Lr && /[\ufe00-\ufe0f]/.test(Rr.text.slice(Kr - Rr.from, br - Rr.from)) && (Kr = (0, Cr.Z)(Rr.text, Kr - Rr.from, !1, !1) + Rr.from);
        return Kr
      })),
      HL = rr => uL(rr, !1, !0),
      EL = rr => uL(rr, !0, !1),
      YL = (rr, Lr) => lL(rr, (tr => {
        let pr = tr.head,
          {
            state: sr
          } = rr,
          Kr = sr.doc.lineAt(pr),
          br = sr.charCategorizer(pr);
        for (let rr = null;;) {
          if (pr == (Lr ? Kr.to : Kr.from)) {
            pr == tr.head && Kr.number != (Lr ? sr.doc.lines : 1) && (pr += Lr ? 1 : -1);
            break
          }
          let kr = (0, Cr.Z)(Kr.text, pr - Kr.from, Lr) + Kr.from,
            Sr = Kr.text.slice(Math.min(pr, kr) - Kr.from, Math.max(pr, kr) - Kr.from),
            Rr = br(Sr);
          if (null != rr && Rr != rr) break;
          " " == Sr && pr == tr.head || (rr = Rr), pr = kr
        }
        return pr
      })),
      FL = rr => YL(rr, !1);

    function iL(rr) {
      let Lr = [],
        tr = -1;
      for (let pr of rr.selection.Ye) {
        let sr = rr.doc.lineAt(pr.from),
          Kr = rr.doc.lineAt(pr.to);
        if (pr.empty || pr.to != Kr.from || (Kr = rr.doc.lineAt(pr.to - 1)), tr >= sr.number) {
          let rr = Lr[Lr.length - 1];
          rr.to = Kr.to, rr.Ye.push(pr)
        } else Lr.push({
          from: sr.from,
          to: Kr.to,
          Ye: [pr]
        });
        tr = Kr.number + 1
      }
      return Lr
    }

    function nL(rr, Lr, tr) {
      if (rr.readOnly) return !1;
      let pr = [],
        sr = [];
      for (let Kr of iL(rr)) {
        if (tr ? Kr.to == rr.doc.length : 0 == Kr.from) continue;
        let Lr = rr.doc.lineAt(tr ? Kr.to + 1 : Kr.from - 1),
          br = Lr.length + 1;
        if (tr) {
          pr.push({
            from: Kr.to,
            to: Lr.to
          }, {
            from: Kr.from,
            insert: Lr.text + rr.lineBreak
          });
          for (let Lr of Kr.Ye) sr.push(Cr.m.range(Math.min(rr.doc.length, Lr.anchor + br), Math.min(rr.doc.length, Lr.head + br)))
        } else {
          pr.push({
            from: Lr.from,
            to: Kr.from
          }, {
            from: Kr.to,
            insert: rr.lineBreak + Lr.text
          });
          for (let rr of Kr.Ye) sr.push(Cr.m.range(rr.anchor - br, rr.head - br))
        }
      }
      return !!pr.length && (Lr(rr.update({
        changes: pr,
        scrollIntoView: !0,
        selection: Cr.m.create(sr, rr.selection.mainIndex),
        userEvent: "move.line"
      })), !0)
    }

    function DL(rr, Lr, tr) {
      if (rr.readOnly) return !1;
      let pr = [];
      for (let Kr of iL(rr)) tr ? pr.push({
        from: Kr.from,
        insert: rr.doc.slice(Kr.from, Kr.to) + rr.lineBreak
      }) : pr.push({
        from: Kr.to,
        insert: rr.lineBreak + rr.doc.slice(Kr.from, Kr.to)
      });
      let sr = rr.changes(pr);
      return Lr(rr.update({
        changes: sr,
        selection: rr.selection.map(sr, tr ? 1 : -1),
        scrollIntoView: !0,
        userEvent: "input.copyline"
      })), !0
    }
    const TL = JL(!1);

    function JL(rr) {
      return Lr => {
        let {
          state: tr,
          dispatch: pr
        } = Lr;
        if (tr.readOnly) return !1;
        let sr = tr.changeByRange((Lr => {
          let {
            from: pr,
            to: sr
          } = Lr, Kr = tr.doc.lineAt(pr), br = !rr && pr == sr && function(rr, Lr) {
            if (/\(\)|\[\]|\{\}/.test(rr.sliceDoc(Lr - 1, Lr + 1))) return {
              from: Lr,
              to: Lr
            };
            let tr, pr = (0, kr.lb)(rr).resolveInner(Lr),
              sr = pr.childBefore(Lr),
              Kr = pr.childAfter(Lr);
            return sr && Kr && sr.to <= Lr && Kr.from >= Lr && (tr = sr.type.prop(Sr.i.closedBy)) && tr.indexOf(Kr.name) > -1 && rr.doc.lineAt(sr.to).from == rr.doc.lineAt(Kr.from).from && !/\S/.test(rr.sliceDoc(sr.to, Kr.from)) ? {
              from: sr.to,
              to: Kr.from
            } : null
          }(tr, pr);
          rr && (pr = sr = (sr <= Kr.to ? Kr : tr.doc.lineAt(sr)).to);
          let Rr = new kr.f(tr, {
              simulateBreak: pr,
              simulateDoubleBreak: !!br
            }),
            Nr = (0, kr.P)(Rr, pr);
          for (null == Nr && (Nr = (0, Cr.W)(/^\s*/.exec(tr.doc.lineAt(pr).text)[0], tr.tabSize)); sr < Kr.to && /\s/.test(Kr.text[sr - Kr.from]);) sr++;
          br ? ({
            from: pr,
            to: sr
          } = br) : pr > Kr.from && pr < Kr.from + 100 && !/\S/.test(Kr.text.slice(0, pr)) && (pr = Kr.from);
          let yr = ["", (0, kr.Y)(tr, Nr)];
          return br && yr.push((0, kr.Y)(tr, Rr.lineIndent(Kr.from, -1))), {
            changes: {
              from: pr,
              to: sr,
              insert: Cr.K.of(yr)
            },
            range: Cr.m.cursor(pr + 1 + yr[1].length)
          }
        }));
        return pr(tr.update(sr, {
          scrollIntoView: !0,
          userEvent: "input"
        })), !0
      }
    }

    function WL(rr, Lr) {
      let tr = -1;
      return rr.changeByRange((pr => {
        let sr = [];
        for (let Cr = pr.from; Cr <= pr.to;) {
          let Kr = rr.doc.lineAt(Cr);
          Kr.number > tr && (pr.empty || pr.to > Kr.from) && (Lr(Kr, sr, pr), tr = Kr.number), Cr = Kr.to + 1
        }
        let Kr = rr.changes(sr);
        return {
          changes: sr,
          range: Cr.m.range(Kr.mapPos(pr.anchor, 1), Kr.mapPos(pr.head, 1))
        }
      }))
    }
    const PL = rr => {
        let {
          state: Lr,
          dispatch: tr
        } = rr;
        return !Lr.readOnly && (tr(Lr.update(WL(Lr, ((rr, tr) => {
          tr.push({
            from: rr.from,
            insert: Lr.facet(kr.ab)
          })
        })), {
          userEvent: "input.indent"
        })), !0)
      },
      oL = rr => {
        let {
          state: Lr,
          dispatch: tr
        } = rr;
        return !Lr.readOnly && (tr(Lr.update(WL(Lr, ((rr, tr) => {
          let pr = /^\s*/.exec(rr.text)[0];
          if (!pr) return;
          let sr = (0, Cr.W)(pr, Lr.tabSize),
            Kr = 0,
            br = (0, kr.Y)(Lr, Math.max(0, sr - (0, kr.O)(Lr)));
          for (; Kr < pr.length && Kr < br.length && pr.charCodeAt(Kr) == br.charCodeAt(Kr);) Kr++;
          tr.push({
            from: rr.from + Kr,
            to: rr.from + pr.length,
            insert: br.slice(Kr)
          })
        })), {
          userEvent: "delete.dedent"
        })), !0)
      },
      OL = [{
        key: "Alt-ArrowLeft",
        mac: "Ctrl-ArrowLeft",
        run: rr => Ir(rr, (Lr => zr(rr.state, Lr, !hr(rr)))),
        shift: rr => kL(rr, (Lr => zr(rr.state, Lr, !hr(rr))))
      }, {
        key: "Alt-ArrowRight",
        mac: "Ctrl-ArrowRight",
        run: rr => Ir(rr, (Lr => zr(rr.state, Lr, hr(rr)))),
        shift: rr => kL(rr, (Lr => zr(rr.state, Lr, hr(rr))))
      }, {
        key: "Alt-ArrowUp",
        run: rr => {
          let {
            state: Lr,
            dispatch: tr
          } = rr;
          return nL(Lr, tr, !1)
        }
      }, {
        key: "Shift-Alt-ArrowUp",
        run: rr => {
          let {
            state: Lr,
            dispatch: tr
          } = rr;
          return DL(Lr, tr, !1)
        }
      }, {
        key: "Alt-ArrowDown",
        run: rr => {
          let {
            state: Lr,
            dispatch: tr
          } = rr;
          return nL(Lr, tr, !0)
        }
      }, {
        key: "Shift-Alt-ArrowDown",
        run: rr => {
          let {
            state: Lr,
            dispatch: tr
          } = rr;
          return DL(Lr, tr, !0)
        }
      }, {
        key: "Mod-Alt-ArrowUp",
        run: rr => cL(rr, !1)
      }, {
        key: "Mod-Alt-ArrowDown",
        run: rr => cL(rr, !0)
      }, {
        key: "Escape",
        run: rr => {
          let {
            state: Lr,
            dispatch: tr
          } = rr, pr = Lr.selection, sr = null;
          return pr.Ye.length > 1 ? sr = Cr.m.create([pr.main]) : pr.main.empty || (sr = Cr.m.create([Cr.m.cursor(pr.main.head)])), !!sr && (tr(dr(Lr, sr)), !0)
        }
      }, {
        key: "Mod-Enter",
        run: JL(!0)
      }, {
        key: "Alt-l",
        mac: "Ctrl-l",
        run: rr => {
          let {
            state: Lr,
            dispatch: tr
          } = rr, pr = iL(Lr).map((rr => {
            let {
              from: tr,
              to: pr
            } = rr;
            return Cr.m.range(tr, Math.min(pr + 1, Lr.doc.length))
          }));
          return tr(Lr.update({
            selection: Cr.m.create(pr),
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Mod-i",
        run: rr => {
          let {
            state: Lr,
            dispatch: tr
          } = rr, pr = Ar(Lr.selection, (rr => {
            let tr = (0, kr.lb)(Lr),
              pr = tr.resolveStack(rr.from, 1);
            if (rr.empty) {
              let Lr = tr.resolveStack(rr.from, -1);
              Lr.node.from >= pr.node.from && Lr.node.to <= pr.node.to && (pr = Lr)
            }
            for (let Lr = pr; Lr; Lr = Lr.next) {
              let {
                node: tr
              } = Lr;
              if ((tr.from < rr.from && tr.to >= rr.to || tr.to > rr.to && tr.from <= rr.from) && Lr.next) return Cr.m.range(tr.to, tr.from)
            }
            return rr
          }));
          return !pr.eq(Lr.selection) && (tr(dr(Lr, pr)), !0)
        },
        preventDefault: !0
      }, {
        key: "Mod-[",
        run: oL
      }, {
        key: "Mod-]",
        run: PL
      }, {
        key: "Mod-Alt-\\",
        run: rr => {
          let {
            state: Lr,
            dispatch: tr
          } = rr;
          if (Lr.readOnly) return !1;
          let pr = Object.create(null),
            sr = new kr.f(Lr, {
              overrideIndentation: rr => {
                let Lr = pr[rr];
                return null == Lr ? -1 : Lr
              }
            }),
            Kr = WL(Lr, ((rr, tr, Kr) => {
              let Cr = (0, kr.P)(sr, rr.from);
              if (null == Cr) return;
              /\S/.test(rr.text) || (Cr = 0);
              let br = /^\s*/.exec(rr.text)[0],
                Sr = (0, kr.Y)(Lr, Cr);
              (br != Sr || Kr.from < rr.from + br.length) && (pr[rr.from] = Cr, tr.push({
                from: rr.from,
                to: rr.from + br.length,
                insert: Sr
              }))
            }));
          return Kr.changes.empty || tr(Lr.update(Kr, {
            userEvent: "indent"
          })), !0
        }
      }, {
        key: "Shift-Mod-k",
        run: rr => {
          if (rr.state.readOnly) return !1;
          let {
            state: Lr
          } = rr, tr = Lr.changes(iL(Lr).map((rr => {
            let {
              from: tr,
              to: pr
            } = rr;
            return tr > 0 ? tr-- : pr < Lr.doc.length && pr++, {
              from: tr,
              to: pr
            }
          }))), pr = Ar(Lr.selection, (Lr => {
            let tr;
            if (rr.lineWrapping) {
              let pr = rr.lineBlockAt(Lr.head),
                sr = rr.coordsAtPos(Lr.head, Lr.assoc || 1);
              sr && (tr = pr.bottom + rr.documentTop - sr.bottom + rr.defaultLineHeight / 2)
            }
            return rr.moveVertically(Lr, !0, tr)
          })).map(tr);
          return rr.dispatch({
            changes: tr,
            selection: pr,
            scrollIntoView: !0,
            userEvent: "delete.line"
          }), !0
        }
      }, {
        key: "Shift-Mod-\\",
        run: rr => {
          let {
            state: Lr,
            dispatch: tr
          } = rr;
          return bL(Lr, tr, !1)
        }
      }, {
        key: "Mod-/",
        run: rr => {
          let {
            state: Lr
          } = rr, tr = Lr.doc.lineAt(Lr.selection.main.from), pr = Br(rr.state, tr.from);
          return pr.line ? Nr(rr) : !!pr.block && qr(rr)
        }
      }, {
        key: "Alt-A",
        run: yr
      }, {
        key: "Ctrl-m",
        mac: "Shift-Alt-m",
        run: rr => (rr.setTabFocusMode(), !0)
      }].concat([{
        key: "ArrowLeft",
        run: mr,
        shift: RL,
        preventDefault: !0
      }, {
        key: "Mod-ArrowLeft",
        mac: "Alt-ArrowLeft",
        run: rr => Qr(rr, !hr(rr)),
        shift: rr => yL(rr, !hr(rr)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowLeft",
        run: rr => Ir(rr, (Lr => CL(rr, Lr, !hr(rr)))),
        shift: rr => kL(rr, (Lr => CL(rr, Lr, !hr(rr)))),
        preventDefault: !0
      }, {
        key: "ArrowRight",
        run: Gr,
        shift: NL,
        preventDefault: !0
      }, {
        key: "Mod-ArrowRight",
        mac: "Alt-ArrowRight",
        run: rr => Qr(rr, hr(rr)),
        shift: rr => yL(rr, hr(rr)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowRight",
        run: rr => Ir(rr, (Lr => CL(rr, Lr, hr(rr)))),
        shift: rr => kL(rr, (Lr => CL(rr, Lr, hr(rr)))),
        preventDefault: !0
      }, {
        key: "ArrowUp",
        run: rL,
        shift: BL,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowUp",
        run: wL,
        shift: jL
      }, {
        mac: "Ctrl-ArrowUp",
        run: sL,
        shift: ZL
      }, {
        key: "ArrowDown",
        run: LL,
        shift: aL,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowDown",
        run: xL,
        shift: gL
      }, {
        mac: "Ctrl-ArrowDown",
        run: KL,
        shift: vL
      }, {
        key: "PageUp",
        run: sL,
        shift: ZL
      }, {
        key: "PageDown",
        run: KL,
        shift: vL
      }, {
        key: "Home",
        run: rr => Ir(rr, (Lr => CL(rr, Lr, !1))),
        shift: rr => kL(rr, (Lr => CL(rr, Lr, !1))),
        preventDefault: !0
      }, {
        key: "Mod-Home",
        run: wL,
        shift: jL
      }, {
        key: "End",
        run: rr => Ir(rr, (Lr => CL(rr, Lr, !0))),
        shift: rr => kL(rr, (Lr => CL(rr, Lr, !0))),
        preventDefault: !0
      }, {
        key: "Mod-End",
        run: xL,
        shift: gL
      }, {
        key: "Enter",
        run: TL,
        shift: TL
      }, {
        key: "Mod-a",
        run: rr => {
          let {
            state: Lr,
            dispatch: tr
          } = rr;
          return tr(Lr.update({
            selection: {
              anchor: 0,
              head: Lr.doc.length
            },
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Backspace",
        run: HL,
        shift: HL,
        preventDefault: !0
      }, {
        key: "Delete",
        run: EL,
        preventDefault: !0
      }, {
        key: "Mod-Backspace",
        mac: "Alt-Backspace",
        run: FL,
        preventDefault: !0
      }, {
        key: "Mod-Delete",
        mac: "Alt-Delete",
        run: rr => YL(rr, !0),
        preventDefault: !0
      }, {
        mac: "Mod-Backspace",
        run: rr => lL(rr, (Lr => {
          let tr = rr.moveToLineBoundary(Lr, !1).head;
          return Lr.head > tr ? tr : Math.max(0, Lr.head - 1)
        })),
        preventDefault: !0
      }, {
        mac: "Mod-Delete",
        run: rr => lL(rr, (Lr => {
          let tr = rr.moveToLineBoundary(Lr, !0).head;
          return Lr.head < tr ? tr : Math.min(rr.state.doc.length, Lr.head + 1)
        })),
        preventDefault: !0
      }].concat([{
        key: "Ctrl-b",
        run: mr,
        shift: RL,
        preventDefault: !0
      }, {
        key: "Ctrl-f",
        run: Gr,
        shift: NL
      }, {
        key: "Ctrl-p",
        run: rL,
        shift: BL
      }, {
        key: "Ctrl-n",
        run: LL,
        shift: aL
      }, {
        key: "Ctrl-a",
        run: rr => Ir(rr, (Lr => Cr.m.cursor(rr.lineBlockAt(Lr.head).from, 1))),
        shift: rr => kL(rr, (Lr => Cr.m.cursor(rr.lineBlockAt(Lr.head).from)))
      }, {
        key: "Ctrl-e",
        run: rr => Ir(rr, (Lr => Cr.m.cursor(rr.lineBlockAt(Lr.head).to, -1))),
        shift: rr => kL(rr, (Lr => Cr.m.cursor(rr.lineBlockAt(Lr.head).to)))
      }, {
        key: "Ctrl-d",
        run: EL
      }, {
        key: "Ctrl-h",
        run: HL
      }, {
        key: "Ctrl-k",
        run: rr => lL(rr, (Lr => {
          let tr = rr.lineBlockAt(Lr.head).to;
          return Lr.head < tr ? tr : Math.min(rr.state.doc.length, Lr.head + 1)
        }))
      }, {
        key: "Ctrl-Alt-h",
        run: FL
      }, {
        key: "Ctrl-o",
        run: rr => {
          let {
            state: Lr,
            dispatch: tr
          } = rr;
          if (Lr.readOnly) return !1;
          let pr = Lr.changeByRange((rr => ({
            changes: {
              from: rr.from,
              to: rr.to,
              insert: Cr.K.of(["", ""])
            },
            range: Cr.m.cursor(rr.from)
          })));
          return tr(Lr.update(pr, {
            scrollIntoView: !0,
            userEvent: "input"
          })), !0
        }
      }, {
        key: "Ctrl-t",
        run: rr => {
          let {
            state: Lr,
            dispatch: tr
          } = rr;
          if (Lr.readOnly) return !1;
          let pr = Lr.changeByRange((rr => {
            if (!rr.empty || 0 == rr.from || rr.from == Lr.doc.length) return {
              range: rr
            };
            let tr = rr.from,
              pr = Lr.doc.lineAt(tr),
              sr = tr == pr.from ? tr - 1 : (0, Cr.Z)(pr.text, tr - pr.from, !1) + pr.from,
              Kr = tr == pr.to ? tr + 1 : (0, Cr.Z)(pr.text, tr - pr.from, !0) + pr.from;
            return {
              changes: {
                from: sr,
                to: Kr,
                insert: Lr.doc.slice(tr, Kr).append(Lr.doc.slice(sr, tr))
              },
              range: Cr.m.cursor(Kr)
            }
          }));
          return !pr.changes.empty && (tr(Lr.update(pr, {
            scrollIntoView: !0,
            userEvent: "move.character"
          })), !0)
        }
      }, {
        key: "Ctrl-v",
        run: KL
      }].map((rr => ({
        mac: rr.key,
        run: rr.run,
        shift: rr.shift
      }))))),
      AL = {
        key: "Tab",
        run: PL,
        shift: oL
      };
    var dL = tr(54668),
      IL = tr(54612),
      XL = tr(54671),
      ML = function(rr) {
        void 0 === rr && (rr = {});
        var {
          crosshairCursor: Lr = !1
        } = rr, tr = [];
        !1 !== rr.closeBracketsKeymap && (tr = tr.concat(IL.e)), !1 !== rr.defaultKeymap && (tr = tr.concat(OL)), !1 !== rr.searchKeymap && (tr = tr.concat(dL.f)), !1 !== rr.historyKeymap && (tr = tr.concat(Or)), !1 !== rr.foldKeymap && (tr = tr.concat(kr.H)), !1 !== rr.completionKeymap && (tr = tr.concat(IL.h)), !1 !== rr.lintKeymap && (tr = tr.concat(XL.e));
        var pr = [];
        return !1 !== rr.lineNumbers && pr.push((0, br.T)()), !1 !== rr.highlightActiveLineGutter && pr.push((0, br.C)()), !1 !== rr.highlightSpecialChars && pr.push((0, br.I)()), !1 !== rr.history && pr.push(function() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return [gr, jr.of(rr), br.j.domEventHandlers({
            beforeinput(rr, Lr) {
              let tr = "historyUndo" == rr.inputType ? lr : "historyRedo" == rr.inputType ? fr : null;
              return !!tr && (rr.preventDefault(), tr(Lr))
            }
          })]
        }()), !1 !== rr.foldGutter && pr.push((0, kr.C)()), !1 !== rr.drawSelection && pr.push((0, br.t)()), !1 !== rr.dropCursor && pr.push((0, br.u)()), !1 !== rr.allowMultipleSelections && pr.push(Cr.n.allowMultipleSelections.of(!0)), !1 !== rr.indentOnInput && pr.push((0, kr.W)()), !1 !== rr.syntaxHighlighting && pr.push((0, kr.hb)(kr.s, {
          fallback: !0
        })), !1 !== rr.bracketMatching && pr.push((0, kr.o)()), !1 !== rr.closeBrackets && pr.push((0, IL.f)()), !1 !== rr.autocompletion && pr.push((0, IL.d)()), !1 !== rr.rectangularSelection && pr.push((0, br.X)()), !1 !== Lr && pr.push((0, br.q)()), !1 !== rr.highlightActiveLine && pr.push((0, br.G)()), !1 !== rr.highlightSelectionMatches && pr.push((0, dL.d)()), rr.tabSize && "number" === typeof rr.tabSize && pr.push(kr.ab.of(" ".repeat(rr.tabSize))), pr.concat([br.P.of(tr.flat())]).filter(Boolean)
      },
      hL = tr(54656);
    const mL = "#e5c07b",
      GL = "#e06c75",
      QL = "#56b6c2",
      VL = "#ffffff",
      zL = "#abb2bf",
      UL = "#7d8799",
      rt = "#61afef",
      Lt = "#98c379",
      tt = "#d19a66",
      pt = "#c678dd",
      st = "#21252b",
      Kt = "#2c313a",
      Ct = "#282c34",
      bt = "#353a42",
      kt = "#3E4451",
      St = "#528bff",
      Rt = br.j.theme({
        "&": {
          color: zL,
          backgroundColor: Ct
        },
        ".cm-content": {
          caretColor: St
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: St
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: kt
        },
        ".cm-panels": {
          backgroundColor: st,
          color: zL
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
          backgroundColor: Ct,
          color: UL,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: Kt
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#ddd"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: bt
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: bt,
          borderBottomColor: bt
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: Kt,
            color: zL
          }
        }
      }, {
        dark: !0
      }),
      Nt = kr.d.define([{
        tag: hL.k.keyword,
        color: pt
      }, {
        tag: [hL.k.name, hL.k.deleted, hL.k.character, hL.k.propertyName, hL.k.macroName],
        color: GL
      }, {
        tag: [hL.k.function(hL.k.variableName), hL.k.labelName],
        color: rt
      }, {
        tag: [hL.k.color, hL.k.constant(hL.k.name), hL.k.standard(hL.k.name)],
        color: tt
      }, {
        tag: [hL.k.definition(hL.k.name), hL.k.separator],
        color: zL
      }, {
        tag: [hL.k.typeName, hL.k.className, hL.k.number, hL.k.changed, hL.k.annotation, hL.k.modifier, hL.k.self, hL.k.namespace],
        color: mL
      }, {
        tag: [hL.k.operator, hL.k.operatorKeyword, hL.k.url, hL.k.escape, hL.k.regexp, hL.k.link, hL.k.special(hL.k.string)],
        color: QL
      }, {
        tag: [hL.k.meta, hL.k.comment],
        color: UL
      }, {
        tag: hL.k.strong,
        fontWeight: "bold"
      }, {
        tag: hL.k.emphasis,
        fontStyle: "italic"
      }, {
        tag: hL.k.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: hL.k.link,
        color: UL,
        textDecoration: "underline"
      }, {
        tag: hL.k.heading,
        fontWeight: "bold",
        color: GL
      }, {
        tag: [hL.k.atom, hL.k.bool, hL.k.special(hL.k.variableName)],
        color: tt
      }, {
        tag: [hL.k.processingInstruction, hL.k.string, hL.k.inserted],
        color: Lt
      }, {
        tag: hL.k.invalid,
        color: VL
      }]),
      yt = [Rt, (0, kr.hb)(Nt)];
    var qt = br.j.theme({
      "&": {
        backgroundColor: "#fff"
      }
    }, {
      dark: !1
    });
    class Bt {
      constructor(rr, Lr) {
        this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = Lr, this.timeoutMS = Lr, this.callbacks.push(rr)
      }
      ON() {
        if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
          this.isTimeExhausted = !0;
          var rr = this.callbacks.slice();
          this.callbacks.length = 0, rr.forEach((rr => {
            try {
              rr()
            } catch (Lr) {
              console.error("TimeoutLatch callback error:", Lr)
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
    class et {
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
            rr.ON(), rr.isDone && this.remove(rr)
          }))
        }), 1))
      }
      stop() {
        null !== this.interval && (clearInterval(this.interval), this.interval = null)
      }
    }
    var Zt = null,
      vt = Cr.d.define(),
      wt = [];

    function xt(rr) {
      var {
        value: Lr,
        selection: tr,
        onChange: pr,
        onStatistics: sr,
        onCreateEditor: kr,
        onUpdate: Sr,
        extensions: Rr = wt,
        autoFocus: Nr,
        theme: yr = "light",
        height: qr = null,
        minHeight: Br = null,
        maxHeight: ar = null,
        width: er = null,
        minWidth: Zr = null,
        maxWidth: vr = null,
        placeholder: wr = "",
        editable: xr = !0,
        readOnly: jr = !1,
        indentWithTab: gr = !0,
        basicSetup: cr = !0,
        root: lr,
        initialState: fr
      } = rr, [ur, Hr] = (0, Kr.useState)(), [Er, Yr] = (0, Kr.useState)(), [Fr, ir] = (0, Kr.useState)(), nr = (0, Kr.useState)((() => ({
        current: null
      })))[0], Dr = (0, Kr.useState)((() => ({
        current: null
      })))[0], Tr = br.j.theme({
        "&": {
          height: qr,
          minHeight: Br,
          maxHeight: ar,
          width: er,
          minWidth: Zr,
          maxWidth: vr
        },
        "& .cm-scroller": {
          height: "100% !important"
        }
      }), Jr = br.j.updateListener.of((rr => {
        if (rr.docChanged && "function" === typeof pr && !rr.transactions.some((rr => rr.annotation(vt)))) {
          nr.current ? nr.current.reset() : (nr.current = new Bt((() => {
            if (Dr.current) {
              var rr = Dr.current;
              Dr.current = null, rr()
            }
            nr.current = null
          }), 200), ("undefined" === typeof window ? new et : (Zt || (Zt = new et), Zt)).add(nr.current));
          var Lr = rr.state.doc.toString();
          pr(Lr, rr)
        }
        sr && sr((rr => ({
          line: rr.state.doc.lineAt(rr.state.selection.main.from),
          lineCount: rr.state.doc.lines,
          lineBreak: rr.state.lineBreak,
          length: rr.state.doc.length,
          readOnly: rr.state.readOnly,
          tabSize: rr.state.tabSize,
          selection: rr.state.selection,
          selectionAsSingle: rr.state.selection.asSingle().main,
          Ye: rr.state.selection.Ye,
          selectionCode: rr.state.sliceDoc(rr.state.selection.main.from, rr.state.selection.main.to),
          selections: rr.state.selection.Ye.map((Lr => rr.state.sliceDoc(Lr.from, Lr.to))),
          selectedText: rr.state.selection.Ye.some((rr => !rr.empty))
        }))(rr))
      })), Wr = function(rr) {
        void 0 === rr && (rr = {});
        var {
          indentWithTab: Lr = !0,
          editable: tr = !0,
          readOnly: pr = !1,
          theme: sr = "light",
          placeholder: Kr = "",
          basicSetup: kr = !0
        } = rr, Sr = [];
        switch (Lr && Sr.unshift(br.P.of([AL])), kr && ("boolean" === typeof kr ? Sr.unshift(ML()) : Sr.unshift(ML(kr))), Kr && Sr.unshift((0, br.V)(Kr)), sr) {
          case "light":
            Sr.push(qt);
            break;
          case "dark":
            Sr.push(yt);
            break;
          case "none":
            break;
          default:
            Sr.push(sr)
        }
        return !1 === tr && Sr.push(br.j.editable.of(!1)), pr && Sr.push(Cr.n.readOnly.of(!0)), [...Sr]
      }({
        theme: yr,
        editable: xr,
        readOnly: jr,
        placeholder: wr,
        indentWithTab: gr,
        basicSetup: cr
      }), Pr = [Jr, Tr, ...Wr];
      return Sr && "function" === typeof Sr && Pr.push(br.j.updateListener.of(Sr)), Pr = Pr.concat(Rr), (0, Kr.useLayoutEffect)((() => {
        if (ur && !Fr) {
          var rr = {
              doc: Lr,
              selection: tr,
              extensions: Pr
            },
            pr = fr ? Cr.n.fromJSON(fr.json, rr, fr.fields) : Cr.n.create(rr);
          if (ir(pr), !Er) {
            var sr = new br.j({
              state: pr,
              parent: ur,
              root: lr
            });
            Yr(sr), kr && kr(sr, pr)
          }
        }
        return () => {
          Er && (ir(void 0), Yr(void 0))
        }
      }), [ur, Fr]), (0, Kr.useEffect)((() => {
        rr.container && Hr(rr.container)
      }), [rr.container]), (0, Kr.useEffect)((() => () => {
        Er && (Er.destroy(), Yr(void 0)), nr.current && (nr.current.cancel(), nr.current = null)
      }), [Er]), (0, Kr.useEffect)((() => {
        Nr && Er && Er.focus()
      }), [Nr, Er]), (0, Kr.useEffect)((() => {
        Er && Er.dispatch({
          effects: Cr.F.reconfigure.of(Pr)
        })
      }), [yr, Rr, qr, Br, ar, er, Zr, vr, wr, xr, jr, gr, cr, pr, Sr]), (0, Kr.useEffect)((() => {
        if (void 0 !== Lr) {
          var rr = Er ? Er.state.doc.toString() : "";
          if (Er && Lr !== rr) {
            var tr = () => {
              Er && Lr !== Er.state.doc.toString() && Er.dispatch({
                changes: {
                  from: 0,
                  to: Er.state.doc.toString().length,
                  insert: Lr || ""
                },
                annotations: [vt.of(!0)]
              })
            };
            nr.current && !nr.current.isDone ? Dr.current = tr : tr()
          }
        }
      }), [Lr, Er]), {
        state: Fr,
        setState: ir,
        view: Er,
        setView: Yr,
        container: ur,
        setContainer: Hr
      }
    }
    var jt = tr(1423),
      gt = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly", "root", "initialState"],
      ct = (0, Kr.forwardRef)(((rr, Lr) => {
        var {
          className: tr,
          value: Cr = "",
          selection: br,
          extensions: kr = [],
          onChange: Sr,
          onStatistics: Rr,
          onCreateEditor: Nr,
          onUpdate: yr,
          autoFocus: qr,
          theme: Br = "light",
          height: ar,
          minHeight: er,
          maxHeight: Zr,
          width: vr,
          minWidth: wr,
          maxWidth: xr,
          basicSetup: jr,
          placeholder: gr,
          indentWithTab: cr,
          editable: lr,
          readOnly: fr,
          root: ur,
          initialState: Hr
        } = rr, Er = (0, sr.b)(rr, gt), Yr = (0, Kr.useRef)(null), {
          state: Fr,
          view: ir,
          container: nr,
          setContainer: Dr
        } = xt({
          root: ur,
          value: Cr,
          autoFocus: qr,
          theme: Br,
          height: ar,
          minHeight: er,
          maxHeight: Zr,
          width: vr,
          minWidth: wr,
          maxWidth: xr,
          basicSetup: jr,
          placeholder: gr,
          indentWithTab: cr,
          editable: lr,
          readOnly: fr,
          selection: br,
          onChange: Sr,
          onStatistics: Rr,
          onCreateEditor: Nr,
          onUpdate: yr,
          extensions: kr,
          initialState: Hr
        });
        (0, Kr.useImperativeHandle)(Lr, (() => ({
          editor: Yr.current,
          state: Fr,
          view: ir
        })), [Yr, nr, Fr, ir]);
        var Tr = (0, Kr.useCallback)((rr => {
          Yr.current = rr, Dr(rr)
        }), [Dr]);
        if ("string" !== typeof Cr) throw new Error("value must be typeof string but got " + typeof Cr);
        var Jr = "string" === typeof Br ? "cm-theme-" + Br : "cm-theme";
        return (0, jt.jsx)("div", (0, pr.c)({
          ref: Tr,
          className: Jr + (tr ? " " + tr : "")
        }, Er))
      }));
    ct.displayName = "CodeMirror";
    const lt = ct
  },
  54632: (rr, Lr, tr) => {
    function pr() {
      var rr = arguments[0];
      "string" == typeof rr && (rr = document.createElement(rr));
      var Lr = 1,
        tr = arguments[1];
      if (tr && "object" == typeof tr && null == tr.nodeType && !Array.isArray(tr)) {
        for (var pr in tr)
          if (Object.prototype.hasOwnProperty.call(tr, pr)) {
            var Kr = tr[pr];
            "string" == typeof Kr ? rr.setAttribute(pr, Kr) : null != Kr && (rr[pr] = Kr)
          } Lr++
      }
      for (; Lr < arguments.length; Lr++) sr(rr, arguments[Lr]);
      return rr
    }

    function sr(rr, Lr) {
      if ("string" == typeof Lr) rr.appendChild(document.createTextNode(Lr));
      else if (null == Lr);
      else if (null != Lr.nodeType) rr.appendChild(Lr);
      else {
        if (!Array.isArray(Lr)) throw new RangeError("Unsupported child node: " + Lr);
        for (var tr = 0; tr < Lr.length; tr++) sr(rr, Lr[tr])
      }
    }
    tr.d(Lr, {
      d: () => pr
    })
  },
  54629: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Cr
    });
    const pr = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
      sr = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
      Kr = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
    class Cr {
      constructor(rr, Lr) {
        this.rules = [];
        let {
          finish: tr
        } = Lr || {};

        function pr(rr) {
          return /^@/.test(rr) ? [rr] : rr.split(/,\s*/)
        }

        function sr(rr, Lr, Kr, Cr) {
          let br = [],
            kr = /^@(\w+)\b/.exec(rr[0]),
            Sr = kr && "keyframes" == kr[1];
          if (kr && null == Lr) return Kr.push(rr[0] + ";");
          for (let tr in Lr) {
            let Cr = Lr[tr];
            if (/&/.test(tr)) sr(tr.split(/,\s*/).map((Lr => rr.map((rr => Lr.replace(/&/, rr))))).reduce(((rr, Lr) => rr.concat(Lr))), Cr, Kr);
            else if (Cr && "object" == typeof Cr) {
              if (!kr) throw new RangeError("The value of a property (" + tr + ") should be a primitive value.");
              sr(pr(tr), Cr, br, Sr)
            } else null != Cr && br.push(tr.replace(/_.*/, "").replace(/[A-Z]/g, (rr => "-" + rr.toLowerCase())) + ": " + Cr + ";")
          }(br.length || Sr) && Kr.push((!tr || kr || Cr ? rr : rr.map(tr)).join(", ") + " {" + br.join(" ") + "}")
        }
        for (let Kr in rr) sr(pr(Kr), rr[Kr], this.rules)
      }
      getRules() {
        return this.rules.join("\n")
      }
      static newName() {
        let rr = Kr[pr] || 1;
        return Kr[pr] = rr + 1, "\u037c" + rr.toString(36)
      }
      static mount(rr, Lr, tr) {
        let pr = rr[sr],
          Kr = tr && tr.nonce;
        pr ? Kr && pr.setNonce(Kr) : pr = new kr(rr, Kr), pr.mount(Array.isArray(Lr) ? Lr : [Lr], rr)
      }
    }
    let br = new Map;
    class kr {
      constructor(rr, Lr) {
        let tr = rr.ownerDocument || rr,
          pr = tr.defaultView;
        if (!rr.head && rr.adoptedStyleSheets && pr.CSSStyleSheet) {
          let Lr = br.get(tr);
          if (Lr) return rr[sr] = Lr;
          this.sheet = new pr.CSSStyleSheet, br.set(tr, this)
        } else this.styleTag = tr.createElement("style"), Lr && this.styleTag.setAttribute("nonce", Lr);
        this.modules = [], rr[sr] = this
      }
      mount(rr, Lr) {
        let tr = this.sheet,
          pr = 0,
          sr = 0;
        for (let Kr = 0; Kr < rr.length; Kr++) {
          let Lr = rr[Kr],
            Cr = this.modules.indexOf(Lr);
          if (Cr < sr && Cr > -1 && (this.modules.splice(Cr, 1), sr--, Cr = -1), -1 == Cr) {
            if (this.modules.splice(sr++, 0, Lr), tr)
              for (let rr = 0; rr < Lr.rules.length; rr++) tr.insertRule(Lr.rules[rr], pr++)
          } else {
            for (; sr < Cr;) pr += this.modules[sr++].rules.length;
            pr += Lr.rules.length, sr++
          }
        }
        if (tr) Lr.adoptedStyleSheets.indexOf(this.sheet) < 0 && (Lr.adoptedStyleSheets = [this.sheet, ...Lr.adoptedStyleSheets]);
        else {
          let rr = "";
          for (let Lr = 0; Lr < this.modules.length; Lr++) rr += this.modules[Lr].getRules() + "\n";
          this.styleTag.textContent = rr;
          let tr = Lr.head || Lr;
          this.styleTag.parentNode != tr && tr.insertBefore(this.styleTag, tr.firstChild)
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