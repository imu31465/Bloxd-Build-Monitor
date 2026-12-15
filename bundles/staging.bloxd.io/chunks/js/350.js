export const id = 350;
export const ids = [350];
export const modules = {
  54429: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => oy,
      e: () => Gy,
      f: () => Uy,
      g: () => BO,
      j: () => iy,
      m: () => HO,
      q: () => Vy
    });
    var kO = EO(54431),
      LO = EO(54439),
      zO = EO(54454);
    class nO {
      constructor(OO, yO, EO, kO) {
        this.state = OO, this.pos = yO, this.explicit = EO, this.view = kO, this.abortListeners = [], this.abortOnDocChange = !1
      }
      tokenBefore(OO) {
        let yO = (0, zO.ab)(this.state).resolveInner(this.pos, -1);
        for (; yO && OO.indexOf(yO.name) < 0;) yO = yO.parent;
        return yO ? {
          from: yO.from,
          to: this.pos,
          text: this.state.sliceDoc(yO.from, this.pos),
          type: yO.type
        } : null
      }
      matchBefore(OO) {
        let yO = this.state.doc.lineAt(this.pos),
          EO = Math.max(yO.from, this.pos - 250),
          kO = yO.text.slice(EO - yO.from, this.pos - yO.from),
          LO = kO.search(VO(OO, !1));
        return LO < 0 ? null : {
          from: EO + LO,
          to: this.pos,
          text: kO.slice(LO)
        }
      }
      get aborted() {
        return null == this.abortListeners
      }
      addEventListener(OO, yO, EO) {
        "abort" == OO && this.abortListeners && (this.abortListeners.push(yO), EO && EO.onDocChange && (this.abortOnDocChange = !0))
      }
    }

    function dO(OO) {
      let yO = Object.keys(OO).join(""),
        EO = /\w/.test(yO);
      return EO && (yO = yO.replace(/\w/g, "")), `[${EO?"\\w":""}${yO.replace(/[^\w\s]/g,"\\$&")}]`
    }

    function BO(OO) {
      let yO = OO.map((OO => "string" == typeof OO ? {
          label: OO
        } : OO)),
        [EO, kO] = yO.every((OO => /^\w+$/.test(OO.label))) ? [/\w*$/, /\w+$/] : function(OO) {
          let yO = Object.create(null),
            EO = Object.create(null);
          for (let {
              label: LO
            }
            of OO) {
            yO[LO[0]] = !0;
            for (let OO = 1; OO < LO.length; OO++) EO[LO[OO]] = !0
          }
          let kO = dO(yO) + dO(EO) + "*$";
          return [new RegExp("^" + kO), new RegExp(kO)]
        }(yO);
      return OO => {
        let LO = OO.matchBefore(kO);
        return LO || OO.explicit ? {
          from: LO ? LO.from : OO.pos,
          options: yO,
          validFor: EO
        } : null
      }
    }

    function HO(OO, yO) {
      return EO => {
        for (let yO = (0, zO.ab)(EO.state).resolveInner(EO.pos, -1); yO; yO = yO.parent) {
          if (OO.indexOf(yO.name) > -1) return null;
          if (yO.type.isTop) break
        }
        return yO(EO)
      }
    }
    class QO {
      constructor(OO, yO, EO, kO) {
        this.completion = OO, this.source = yO, this.match = EO, this.score = kO
      }
    }

    function hO(OO) {
      return OO.selection.main.from
    }

    function VO(OO, yO) {
      var EO;
      let {
        source: kO
      } = OO, LO = yO && "^" != kO[0], zO = "$" != kO[kO.length - 1];
      return LO || zO ? new RegExp(`${LO?"^":""}(?:${kO})${zO?"$":""}`, null !== (EO = OO.flags) && void 0 !== EO ? EO : OO.ignoreCase ? "i" : "") : OO
    }
    const tO = kO.d.define();

    function gO(OO, yO, EO, LO) {
      let {
        main: zO
      } = OO.selection, nO = EO - zO.from, dO = LO - zO.from;
      return {
        ...OO.changeByRange((BO => {
          if (BO != zO && EO != LO && OO.sliceDoc(BO.from + nO, BO.from + dO) != OO.sliceDoc(EO, LO)) return {
            range: BO
          };
          let HO = OO.toText(yO);
          return {
            changes: {
              from: BO.from + nO,
              to: LO == zO.from ? BO.to : BO.from + dO,
              insert: HO
            },
            range: kO.o.cursor(BO.from + nO + HO.length)
          }
        })),
        scrollIntoView: !0,
        userEvent: "input.complete"
      }
    }
    const wO = new WeakMap;

    function bO(OO) {
      if (!Array.isArray(OO)) return OO;
      let yO = wO.get(OO);
      return yO || wO.set(OO, yO = BO(OO)), yO
    }
    const DO = kO.K.define(),
      UO = kO.K.define();
    class RO {
      constructor(OO) {
        this.pattern = OO, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
        for (let yO = 0; yO < OO.length;) {
          let EO = (0, kO.Y)(OO, yO),
            LO = (0, kO._)(EO);
          this.chars.push(EO);
          let zO = OO.slice(yO, yO + LO),
            nO = zO.toUpperCase();
          this.folded.push((0, kO.Y)(nO == zO ? zO.toLowerCase() : nO, 0)), yO += LO
        }
        this.astral = OO.length != this.chars.length
      }
      ret(OO, yO) {
        return this.score = OO, this.matched = yO, this
      }
      match(OO) {
        if (0 == this.pattern.length) return this.ret(-100, []);
        if (OO.length < this.pattern.length) return null;
        let {
          chars: yO,
          folded: EO,
          any: LO,
          precise: zO,
          byWord: nO
        } = this;
        if (1 == yO.length) {
          let LO = (0, kO.Y)(OO, 0),
            zO = (0, kO._)(LO),
            nO = zO == OO.length ? 0 : -100;
          if (LO == yO[0]);
          else {
            if (LO != EO[0]) return null;
            nO += -200
          }
          return this.ret(nO, [0, zO])
        }
        let dO = OO.indexOf(this.pattern);
        if (0 == dO) return this.ret(OO.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
        let BO = yO.length,
          HO = 0;
        if (dO < 0) {
          for (let zO = 0, nO = Math.min(OO.length, 200); zO < nO && HO < BO;) {
            let nO = (0, kO.Y)(OO, zO);
            nO != yO[HO] && nO != EO[HO] || (LO[HO++] = zO), zO += (0, kO._)(nO)
          }
          if (HO < BO) return null
        }
        let QO = 0,
          hO = 0,
          VO = !1,
          tO = 0,
          gO = -1,
          wO = -1,
          bO = /[a-z]/.test(OO),
          DO = !0;
        for (let UO = 0, RO = Math.min(OO.length, 200), KO = 0; UO < RO && hO < BO;) {
          let LO = (0, kO.Y)(OO, UO);
          dO < 0 && (QO < BO && LO == yO[QO] && (zO[QO++] = UO), tO < BO && (LO == yO[tO] || LO == EO[tO] ? (0 == tO && (gO = UO), wO = UO + 1, tO++) : tO = 0));
          let HO, RO = LO < 255 ? LO >= 48 && LO <= 57 || LO >= 97 && LO <= 122 ? 2 : LO >= 65 && LO <= 90 ? 1 : 0 : (HO = (0, kO.hb)(LO)) != HO.toLowerCase() ? 1 : HO != HO.toUpperCase() ? 2 : 0;
          (!UO || 1 == RO && bO || 0 == KO && 0 != RO) && (yO[hO] == LO || EO[hO] == LO && (VO = !0) ? nO[hO++] = UO : nO.length && (DO = !1)), KO = RO, UO += (0, kO._)(LO)
        }
        return hO == BO && 0 == nO[0] && DO ? this.result((VO ? -200 : 0) - 100, nO, OO) : tO == BO && 0 == gO ? this.ret(-200 - OO.length + (wO == OO.length ? 0 : -100), [0, wO]) : dO > -1 ? this.ret(-700 - OO.length, [dO, dO + this.pattern.length]) : tO == BO ? this.ret(-900 - OO.length, [gO, wO]) : hO == BO ? this.result((VO ? -200 : 0) - 100 - 700 + (DO ? 0 : -1100), nO, OO) : 2 == yO.length ? null : this.result((LO[0] ? -700 : 0) - 200 - 1100, LO, OO)
      }
      result(OO, yO, EO) {
        let LO = [],
          zO = 0;
        for (let nO of yO) {
          let OO = nO + (this.astral ? (0, kO._)((0, kO.Y)(EO, nO)) : 1);
          zO && LO[zO - 1] == nO ? LO[zO - 1] = OO : (LO[zO++] = nO, LO[zO++] = OO)
        }
        return this.ret(OO - EO.length, LO)
      }
    }
    class KO {
      constructor(OO) {
        this.pattern = OO, this.matched = [], this.score = 0, this.folded = OO.toLowerCase()
      }
      match(OO) {
        if (OO.length < this.pattern.length) return null;
        let yO = OO.slice(0, this.pattern.length),
          EO = yO == this.pattern ? 0 : yO.toLowerCase() == this.folded ? -200 : null;
        return null == EO ? null : (this.matched = [0, yO.length], this.score = EO + (OO.length == this.pattern.length ? 0 : -100), this)
      }
    }
    const cO = kO.s.define({
      combine: OO => (0, kO.ab)(OO, {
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
        positionInfo: fO,
        filterStrict: !1,
        compareCompletions: (OO, yO) => (OO.sortText || OO.label).localeCompare(yO.sortText || yO.label),
        interactionDelay: 75,
        updateSyncTime: 100
      }, {
        defaultKeymap: (OO, yO) => OO && yO,
        closeOnBlur: (OO, yO) => OO && yO,
        icons: (OO, yO) => OO && yO,
        tooltipClass: (OO, yO) => EO => FO(OO(EO), yO(EO)),
        optionClass: (OO, yO) => EO => FO(OO(EO), yO(EO)),
        addToOptions: (OO, yO) => OO.concat(yO),
        filterStrict: (OO, yO) => OO || yO
      })
    });

    function FO(OO, yO) {
      return OO ? yO ? OO + " " + yO : OO : yO
    }

    function fO(OO, yO, EO, kO, zO, nO) {
      let dO, BO, HO = OO.textDirection == LO.e.RTL,
        QO = HO,
        hO = !1,
        VO = "top",
        tO = yO.left - zO.left,
        gO = zO.right - yO.right,
        wO = kO.right - kO.left,
        bO = kO.bottom - kO.top;
      if (QO && tO < Math.min(wO, gO) ? QO = !1 : !QO && gO < Math.min(wO, tO) && (QO = !0), wO <= (QO ? tO : gO)) dO = Math.max(zO.top, Math.min(EO.top, zO.bottom - bO)) - yO.top, BO = Math.min(400, QO ? tO : gO);
      else {
        hO = !0, BO = Math.min(400, (HO ? yO.right : zO.right - yO.left) - 30);
        let OO = zO.bottom - yO.bottom;
        OO >= bO || OO > yO.top ? dO = EO.bottom - yO.top : (VO = "bottom", dO = yO.bottom - EO.top)
      }
      return {
        style: `${VO}: ${dO/((yO.bottom-yO.top)/nO.offsetHeight)}px; max-width: ${BO/((yO.right-yO.left)/nO.offsetWidth)}px`,
        class: "cm-completionInfo-" + (hO ? HO ? "left-narrow" : "right-narrow" : QO ? "left" : "right")
      }
    }
    const GO = kO.K.define();

    function ZO(OO, yO, EO) {
      if (OO <= EO) return {
        from: 0,
        to: OO
      };
      if (yO < 0 && (yO = 0), yO <= OO >> 1) {
        let OO = Math.floor(yO / EO);
        return {
          from: OO * EO,
          to: (OO + 1) * EO
        }
      }
      let kO = Math.floor((OO - yO) / EO);
      return {
        from: OO - (kO + 1) * EO,
        to: OO - kO * EO
      }
    }
    class vO {
      constructor(OO, yO, EO) {
        this.view = OO, this.stateField = yO, this.applyCompletion = EO, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
          read: () => this.measureInfo(),
          write: OO => this.placeInfo(OO),
          key: this
        }, this.space = null, this.currentClass = "";
        let kO = OO.state.field(yO),
          {
            options: LO,
            selected: zO
          } = kO.open,
          nO = OO.state.facet(cO);
        this.optionContent = function(OO) {
          let yO = OO.addToOptions.slice();
          return OO.icons && yO.push({
            render(OO) {
              let yO = document.createElement("div");
              return yO.classList.add("cm-completionIcon"), OO.type && yO.classList.add(...OO.type.split(/\s+/g).map((OO => "cm-completionIcon-" + OO))), yO.setAttribute("aria-hidden", "true"), yO
            },
            position: 20
          }), yO.push({
            render(OO, yO, EO, kO) {
              let LO = document.createElement("span");
              LO.className = "cm-completionLabel";
              let zO = OO.displayLabel || OO.label,
                nO = 0;
              for (let dO = 0; dO < kO.length;) {
                let OO = kO[dO++],
                  yO = kO[dO++];
                OO > nO && LO.appendChild(document.createTextNode(zO.slice(nO, OO)));
                let EO = LO.appendChild(document.createElement("span"));
                EO.appendChild(document.createTextNode(zO.slice(OO, yO))), EO.className = "cm-completionMatchedText", nO = yO
              }
              return nO < zO.length && LO.appendChild(document.createTextNode(zO.slice(nO))), LO
            },
            position: 50
          }, {
            render(OO) {
              if (!OO.detail) return null;
              let yO = document.createElement("span");
              return yO.className = "cm-completionDetail", yO.textContent = OO.detail, yO
            },
            position: 80
          }), yO.sort(((OO, yO) => OO.position - yO.position)).map((OO => OO.render))
        }(nO), this.optionClass = nO.optionClass, this.tooltipClass = nO.tooltipClass, this.range = ZO(LO.length, zO, nO.maxRenderedOptions), this.dom = document.createElement("div"), this.dom.className = "cm-tooltip-autocomplete", this.updateTooltipClass(OO.state), this.dom.addEventListener("mousedown", (EO => {
          let {
            options: kO
          } = OO.state.field(yO).open;
          for (let yO, LO = EO.target; LO && LO != this.dom; LO = LO.parentNode)
            if ("LI" == LO.nodeName && (yO = /-(\d+)$/.exec(LO.id)) && +yO[1] < kO.length) return this.applyCompletion(OO, kO[+yO[1]]), void EO.preventDefault();
          if (EO.target == this.list) {
            let yO = this.list.classList.contains("cm-completionListIncompleteTop") && EO.clientY < this.list.firstChild.getBoundingClientRect().top ? this.range.from - 1 : this.list.classList.contains("cm-completionListIncompleteBottom") && EO.clientY > this.list.lastChild.getBoundingClientRect().bottom ? this.range.to : null;
            null != yO && (OO.dispatch({
              effects: GO.of(yO)
            }), EO.preventDefault())
          }
        })), this.dom.addEventListener("focusout", (yO => {
          let EO = OO.state.field(this.stateField, !1);
          EO && EO.tooltip && OO.state.facet(cO).closeOnBlur && yO.relatedTarget != OO.contentDOM && OO.dispatch({
            effects: UO.of(null)
          })
        })), this.showOptions(LO, kO.id)
      }
      mount() {
        this.updateSel()
      }
      showOptions(OO, yO) {
        this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(OO, yO, this.range)), this.list.addEventListener("scroll", (() => {
          this.info && this.view.requestMeasure(this.placeInfoReq)
        }))
      }
      update(OO) {
        var yO;
        let EO = OO.state.field(this.stateField),
          kO = OO.startState.field(this.stateField);
        if (this.updateTooltipClass(OO.state), EO != kO) {
          let {
            options: LO,
            selected: zO,
            disabled: nO
          } = EO.open;
          kO.open && kO.open.options == LO || (this.range = ZO(LO.length, zO, OO.state.facet(cO).maxRenderedOptions), this.showOptions(LO, EO.id)), this.updateSel(), nO != (null === (yO = kO.open) || void 0 === yO ? void 0 : yO.disabled) && this.dom.classList.toggle("cm-tooltip-autocomplete-disabled", !!nO)
        }
      }
      updateTooltipClass(OO) {
        let yO = this.tooltipClass(OO);
        if (yO != this.currentClass) {
          for (let OO of this.currentClass.split(" ")) OO && this.dom.classList.remove(OO);
          for (let OO of yO.split(" ")) OO && this.dom.classList.add(OO);
          this.currentClass = yO
        }
      }
      positioned(OO) {
        this.space = OO, this.info && this.view.requestMeasure(this.placeInfoReq)
      }
      updateSel() {
        let OO = this.view.state.field(this.stateField),
          yO = OO.open;
        (yO.selected > -1 && yO.selected < this.range.from || yO.selected >= this.range.to) && (this.range = ZO(yO.options.length, yO.selected, this.view.state.facet(cO).maxRenderedOptions), this.showOptions(yO.options, OO.id));
        let EO = this.updateSelectedOption(yO.selected);
        if (EO) {
          this.destroyInfo();
          let {
            completion: kO
          } = yO.options[yO.selected], {
            info: zO
          } = kO;
          if (!zO) return;
          let nO = "string" === typeof zO ? document.createTextNode(zO) : zO(kO);
          if (!nO) return;
          "then" in nO ? nO.then((yO => {
            yO && this.view.state.field(this.stateField, !1) == OO && this.addInfoPane(yO, kO)
          })).catch((OO => (0, LO.X)(this.view.state, OO, "completion info"))) : (this.addInfoPane(nO, kO), EO.setAttribute("aria-describedby", this.info.id))
        }
      }
      addInfoPane(OO, yO) {
        this.destroyInfo();
        let EO = this.info = document.createElement("div");
        if (EO.className = "cm-tooltip cm-completionInfo", EO.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != OO.nodeType) EO.appendChild(OO), this.infoDestroy = null;
        else {
          let {
            dom: yO,
            destroy: kO
          } = OO;
          EO.appendChild(yO), this.infoDestroy = kO || null
        }
        this.dom.appendChild(EO), this.view.requestMeasure(this.placeInfoReq)
      }
      updateSelectedOption(OO) {
        let yO = null;
        for (let EO = this.list.firstChild, kO = this.range.from; EO; EO = EO.nextSibling, kO++) "LI" == EO.nodeName && EO.id ? kO == OO ? EO.hasAttribute("aria-selected") || (EO.setAttribute("aria-selected", "true"), yO = EO) : EO.hasAttribute("aria-selected") && (EO.removeAttribute("aria-selected"), EO.removeAttribute("aria-describedby")) : kO--;
        return yO && function(OO, yO) {
          let EO = OO.getBoundingClientRect(),
            kO = yO.getBoundingClientRect(),
            LO = EO.height / OO.offsetHeight;
          kO.top < EO.top ? OO.scrollTop -= (EO.top - kO.top) / LO : kO.bottom > EO.bottom && (OO.scrollTop += (kO.bottom - EO.bottom) / LO)
        }(this.list, yO), yO
      }
      measureInfo() {
        let OO = this.dom.querySelector("[aria-selected]");
        if (!OO || !this.info) return null;
        let yO = this.dom.getBoundingClientRect(),
          EO = this.info.getBoundingClientRect(),
          kO = OO.getBoundingClientRect(),
          LO = this.space;
        if (!LO) {
          let OO = this.dom.ownerDocument.documentElement;
          LO = {
            left: 0,
            top: 0,
            right: OO.clientWidth,
            bottom: OO.clientHeight
          }
        }
        return kO.top > Math.min(LO.bottom, yO.bottom) - 10 || kO.bottom < Math.max(LO.top, yO.top) + 10 ? null : this.view.state.facet(cO).positionInfo(this.view, yO, kO, EO, LO, this.dom)
      }
      placeInfo(OO) {
        this.info && (OO ? (OO.style && (this.info.style.cssText = OO.style), this.info.className = "cm-tooltip cm-completionInfo " + (OO.class || "")) : this.info.style.cssText = "top: -1e6px")
      }
      createListBox(OO, yO, EO) {
        const kO = document.createElement("ul");
        kO.id = yO, kO.setAttribute("role", "listbox"), kO.setAttribute("aria-expanded", "true"), kO.setAttribute("aria-label", this.view.state.phrase("Completions")), kO.addEventListener("mousedown", (OO => {
          OO.target == kO && OO.preventDefault()
        }));
        let LO = null;
        for (let zO = EO.from; zO < EO.to; zO++) {
          let {
            completion: nO,
            match: dO
          } = OO[zO], {
            section: BO
          } = nO;
          if (BO) {
            let OO = "string" == typeof BO ? BO : BO.name;
            if (OO != LO && (zO > EO.from || 0 == EO.from))
              if (LO = OO, "string" != typeof BO && BO.header) kO.appendChild(BO.header(BO));
              else {
                kO.appendChild(document.createElement("completion-section")).textContent = OO
              }
          }
          const HO = kO.appendChild(document.createElement("li"));
          HO.id = yO + "-" + zO, HO.setAttribute("role", "option");
          let QO = this.optionClass(nO);
          QO && (HO.className = QO);
          for (let OO of this.optionContent) {
            let yO = OO(nO, this.view.state, this.view, dO);
            yO && HO.appendChild(yO)
          }
        }
        return EO.from && kO.classList.add("cm-completionListIncompleteTop"), EO.to < OO.length && kO.classList.add("cm-completionListIncompleteBottom"), kO
      }
      destroyInfo() {
        this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
      }
      destroy() {
        this.destroyInfo()
      }
    }

    function JO(OO, yO) {
      return EO => new vO(EO, OO, yO)
    }

    function pO(OO) {
      return 100 * (OO.boost || 0) + (OO.apply ? 10 : 0) + (OO.info ? 5 : 0) + (OO.type ? 1 : 0)
    }
    class mO {
      constructor(OO, yO, EO, kO, LO, zO) {
        this.options = OO, this.attrs = yO, this.tooltip = EO, this.timestamp = kO, this.selected = LO, this.disabled = zO
      }
      setSelected(OO, yO) {
        return OO == this.selected || OO >= this.options.length ? this : new mO(this.options, iO(yO, OO), this.tooltip, this.timestamp, OO, this.disabled)
      }
      static build(OO, yO, EO, kO, LO, zO) {
        if (kO && !zO && OO.some((OO => OO.isPending))) return kO.setDisabled();
        let nO = function(OO, yO) {
          let EO = [],
            kO = null,
            LO = null,
            zO = OO => {
              EO.push(OO);
              let {
                section: yO
              } = OO.completion;
              if (yO) {
                kO || (kO = []);
                let OO = "string" == typeof yO ? yO : yO.name;
                kO.some((yO => yO.name == OO)) || kO.push("string" == typeof yO ? {
                  name: OO
                } : yO)
              }
            },
            nO = yO.facet(cO);
          for (let hO of OO)
            if (hO.hasResult()) {
              let OO = hO.result.getMatch;
              if (!1 === hO.result.filter)
                for (let yO of hO.result.options) zO(new QO(yO, hO.source, OO ? OO(yO) : [], 1e9 - EO.length));
              else {
                let EO, kO = yO.sliceDoc(hO.from, hO.to),
                  dO = nO.filterStrict ? new KO(kO) : new RO(kO);
                for (let yO of hO.result.options)
                  if (EO = dO.match(yO.label)) {
                    let kO = yO.displayLabel ? OO ? OO(yO, EO.matched) : [] : EO.matched,
                      nO = EO.score + (yO.boost || 0);
                    if (zO(new QO(yO, hO.source, kO, nO)), "object" == typeof yO.section && "dynamic" === yO.section.rank) {
                      let {
                        name: OO
                      } = yO.section;
                      LO || (LO = Object.create(null)), LO[OO] = Math.max(nO, LO[OO] || -1e9)
                    }
                  }
              }
            } if (kO) {
            let OO = Object.create(null),
              yO = 0,
              zO = (OO, yO) => ("dynamic" === OO.rank && "dynamic" === yO.rank ? LO[yO.name] - LO[OO.name] : 0) || ("number" == typeof OO.rank ? OO.rank : 1e9) - ("number" == typeof yO.rank ? yO.rank : 1e9) || (OO.name < yO.name ? -1 : 1);
            for (let EO of kO.sort(zO)) yO -= 1e5, OO[EO.name] = yO;
            for (let kO of EO) {
              let {
                section: yO
              } = kO.completion;
              yO && (kO.score += OO["string" == typeof yO ? yO : yO.name])
            }
          }
          let dO = [],
            BO = null,
            HO = nO.compareCompletions;
          for (let QO of EO.sort(((OO, yO) => yO.score - OO.score || HO(OO.completion, yO.completion)))) {
            let OO = QO.completion;
            !BO || BO.label != OO.label || BO.detail != OO.detail || null != BO.type && null != OO.type && BO.type != OO.type || BO.apply != OO.apply || BO.boost != OO.boost ? dO.push(QO) : pO(QO.completion) > pO(BO) && (dO[dO.length - 1] = QO), BO = QO.completion
          }
          return dO
        }(OO, yO);
        if (!nO.length) return kO && OO.some((OO => OO.isPending)) ? kO.setDisabled() : null;
        let dO = yO.facet(cO).selectOnOpen ? 0 : -1;
        if (kO && kO.selected != dO && -1 != kO.selected) {
          let OO = kO.options[kO.selected].completion;
          for (let yO = 0; yO < nO.length; yO++)
            if (nO[yO].completion == OO) {
              dO = yO;
              break
            }
        }
        return new mO(nO, iO(EO, dO), {
          pos: OO.reduce(((OO, yO) => yO.hasResult() ? Math.min(OO, yO.from) : OO), 1e8),
          create: YO,
          above: LO.aboveCursor
        }, kO ? kO.timestamp : Date.now(), dO, !1)
      }
      map(OO) {
        return new mO(this.options, this.attrs, {
          ...this.tooltip,
          pos: OO.mapPos(this.tooltip.pos)
        }, this.timestamp, this.selected, this.disabled)
      }
      setDisabled() {
        return new mO(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
      }
    }
    class jO {
      constructor(OO, yO, EO) {
        this.active = OO, this.id = yO, this.open = EO
      }
      static start() {
        return new jO(lO, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
      }
      update(OO) {
        let {
          state: yO
        } = OO, EO = yO.facet(cO), kO = (EO.override || yO.languageDataAt("autocomplete", hO(yO)).map(bO)).map((yO => (this.active.find((OO => OO.source == yO)) || new uO(yO, this.active.some((OO => 0 != OO.state)) ? 1 : 0)).update(OO, EO)));
        kO.length == this.active.length && kO.every(((OO, yO) => OO == this.active[yO])) && (kO = this.active);
        let LO = this.open,
          zO = OO.effects.some((OO => OO.is(xO)));
        LO && OO.docChanged && (LO = LO.map(OO.changes)), OO.selection || kO.some((yO => yO.hasResult() && OO.changes.touchesRange(yO.from, yO.to))) || ! function(OO, yO) {
          if (OO == yO) return !0;
          for (let EO = 0, kO = 0;;) {
            for (; EO < OO.length && !OO[EO].hasResult();) EO++;
            for (; kO < yO.length && !yO[kO].hasResult();) kO++;
            let LO = EO == OO.length,
              zO = kO == yO.length;
            if (LO || zO) return LO == zO;
            if (OO[EO++].result != yO[kO++].result) return !1
          }
        }(kO, this.active) || zO ? LO = mO.build(kO, yO, this.id, LO, EO, zO) : LO && LO.disabled && !kO.some((OO => OO.isPending)) && (LO = null), !LO && kO.every((OO => !OO.isPending)) && kO.some((OO => OO.hasResult())) && (kO = kO.map((OO => OO.hasResult() ? new uO(OO.source, 0) : OO)));
        for (let nO of OO.effects) nO.is(GO) && (LO = LO && LO.setSelected(nO.value, this.id));
        return kO == this.active && LO == this.open ? this : new jO(kO, this.id, LO)
      }
      get tooltip() {
        return this.open ? this.open.tooltip : null
      }
      get attrs() {
        return this.open ? this.open.attrs : this.active.length ? sO : oO
      }
    }
    const sO = {
        "aria-autocomplete": "list"
      },
      oO = {};

    function iO(OO, yO) {
      let EO = {
        "aria-autocomplete": "list",
        "aria-haspopup": "listbox",
        "aria-controls": OO
      };
      return yO > -1 && (EO["aria-activedescendant"] = OO + "-" + yO), EO
    }
    const lO = [];

    function TO(OO, yO) {
      if (OO.isUserEvent("input.complete")) {
        let EO = OO.annotation(tO);
        if (EO && yO.activateOnCompletion(EO)) return 12
      }
      let EO = OO.isUserEvent("input.type");
      return EO && yO.activateOnTyping ? 5 : EO ? 1 : OO.isUserEvent("delete.backward") ? 2 : OO.selection ? 8 : OO.docChanged ? 16 : 0
    }
    class uO {
      constructor(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.source = OO, this.state = yO, this.explicit = EO
      }
      hasResult() {
        return !1
      }
      get isPending() {
        return 1 == this.state
      }
      update(OO, yO) {
        let EO = TO(OO, yO),
          kO = this;
        (8 & EO || 16 & EO && this.touches(OO)) && (kO = new uO(kO.source, 0)), 4 & EO && 0 == kO.state && (kO = new uO(this.source, 1)), kO = kO.updateFor(OO, EO);
        for (let LO of OO.effects)
          if (LO.is(DO)) kO = new uO(kO.source, 1, LO.value);
          else if (LO.is(UO)) kO = new uO(kO.source, 0);
        else if (LO.is(xO))
          for (let OO of LO.value) OO.source == kO.source && (kO = OO);
        return kO
      }
      updateFor(OO, yO) {
        return this.map(OO.changes)
      }
      map(OO) {
        return this
      }
      touches(OO) {
        return OO.changes.touchesRange(hO(OO.state))
      }
    }
    class qO extends uO {
      constructor(OO, yO, EO, kO, LO, zO) {
        super(OO, 3, yO), this.limit = EO, this.result = kO, this.from = LO, this.to = zO
      }
      hasResult() {
        return !0
      }
      updateFor(OO, yO) {
        var EO;
        if (!(3 & yO)) return this.map(OO.changes);
        let kO = this.result;
        kO.map && !OO.changes.empty && (kO = kO.map(kO, OO.changes));
        let LO = OO.changes.mapPos(this.from),
          zO = OO.changes.mapPos(this.to, 1),
          dO = hO(OO.state);
        if (dO > zO || !kO || 2 & yO && (hO(OO.startState) == this.from || dO < this.limit)) return new uO(this.source, 4 & yO ? 1 : 0);
        let BO = OO.changes.mapPos(this.limit);
        return function(OO, yO, EO, kO) {
          if (!OO) return !1;
          let LO = yO.sliceDoc(EO, kO);
          return "function" == typeof OO ? OO(LO, EO, kO, yO) : VO(OO, !0).test(LO)
        }(kO.validFor, OO.state, LO, zO) ? new qO(this.source, this.explicit, BO, kO, LO, zO) : kO.update && (kO = kO.update(kO, LO, zO, new nO(OO.state, dO, !1))) ? new qO(this.source, this.explicit, BO, kO, kO.from, null !== (EO = kO.to) && void 0 !== EO ? EO : hO(OO.state)) : new uO(this.source, 1, this.explicit)
      }
      map(OO) {
        if (OO.empty) return this;
        return (this.result.map ? this.result.map(this.result, OO) : this.result) ? new qO(this.source, this.explicit, OO.mapPos(this.limit), this.result, OO.mapPos(this.from), OO.mapPos(this.to, 1)) : new uO(this.source, 0)
      }
      touches(OO) {
        return OO.changes.touchesRange(this.from, this.to)
      }
    }
    const xO = kO.K.define({
        map: (OO, yO) => OO.map((OO => OO.map(yO)))
      }),
      NO = kO.M.define({
        create: () => jO.start(),
        update: (OO, yO) => OO.update(yO),
        provide: OO => [LO.lb.from(OO, (OO => OO.tooltip)), LO.i.contentAttributes.from(OO, (OO => OO.attrs))]
      });

    function IO(OO, yO) {
      const EO = yO.completion.apply || yO.completion.label;
      let kO = OO.state.field(NO).active.find((OO => OO.source == yO.source));
      return kO instanceof qO && ("string" == typeof EO ? OO.dispatch({
        ...gO(OO.state, EO, kO.from, kO.to),
        annotations: tO.of(yO.completion)
      }) : EO(OO, yO.completion, kO.from, kO.to), !0)
    }
    const YO = JO(NO, IO);

    function XO(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
      return EO => {
        let kO = EO.state.field(NO, !1);
        if (!kO || !kO.open || kO.open.disabled || Date.now() - kO.open.timestamp < EO.state.facet(cO).interactionDelay) return !1;
        let zO, nO = 1;
        "page" == yO && (zO = (0, LO.G)(EO, kO.open.tooltip)) && (nO = Math.max(2, Math.floor(zO.dom.offsetHeight / zO.dom.querySelector("li").offsetHeight) - 1));
        let {
          length: dO
        } = kO.open.options, BO = kO.open.selected > -1 ? kO.open.selected + nO * (OO ? 1 : -1) : OO ? 0 : dO - 1;
        return BO < 0 ? BO = "page" == yO ? 0 : dO - 1 : BO >= dO && (BO = "page" == yO ? dO - 1 : 0), EO.dispatch({
          effects: GO.of(BO)
        }), !0
      }
    }
    const aO = OO => !!OO.state.field(NO, !1) && (OO.dispatch({
      effects: DO.of(!0)
    }), !0);
    class CO {
      constructor(OO, yO) {
        this.active = OO, this.context = yO, this.time = Date.now(), this.updates = [], this.done = void 0
      }
    }
    const PO = LO.q.fromClass(class {
        constructor(OO) {
          this.view = OO, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
          for (let yO of OO.state.field(NO).active) yO.isPending && this.startQuery(yO)
        }
        update(OO) {
          let yO = OO.state.field(NO),
            EO = OO.state.facet(cO);
          if (!OO.selectionSet && !OO.docChanged && OO.startState.field(NO) == yO) return;
          let kO = OO.transactions.some((OO => {
            let yO = TO(OO, EO);
            return 8 & yO || (OO.selection || OO.docChanged) && !(3 & yO)
          }));
          for (let dO = 0; dO < this.running.length; dO++) {
            let yO = this.running[dO];
            if (kO || yO.context.abortOnDocChange && OO.docChanged || yO.updates.length + OO.transactions.length > 50 && Date.now() - yO.time > 1e3) {
              for (let OO of yO.context.abortListeners) try {
                OO()
              } catch (nO) {
                (0, LO.X)(this.view.state, nO)
              }
              yO.context.abortListeners = null, this.running.splice(dO--, 1)
            } else yO.updates.push(...OO.transactions)
          }
          this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), OO.transactions.some((OO => OO.effects.some((OO => OO.is(DO))))) && (this.pendingStart = !0);
          let zO = this.pendingStart ? 50 : EO.activateOnTypingDelay;
          if (this.debounceUpdate = yO.active.some((OO => OO.isPending && !this.running.some((yO => yO.active.source == OO.source)))) ? setTimeout((() => this.startUpdate()), zO) : -1, 0 != this.composing)
            for (let LO of OO.transactions) LO.isUserEvent("input.type") ? this.composing = 2 : 2 == this.composing && LO.selection && (this.composing = 3)
        }
        startUpdate() {
          this.debounceUpdate = -1, this.pendingStart = !1;
          let {
            state: OO
          } = this.view, yO = OO.field(NO);
          for (let EO of yO.active) EO.isPending && !this.running.some((OO => OO.active.source == EO.source)) && this.startQuery(EO);
          this.running.length && yO.open && yO.open.disabled && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(cO).updateSyncTime))
        }
        startQuery(OO) {
          let {
            state: yO
          } = this.view, EO = hO(yO), kO = new nO(yO, EO, OO.explicit, this.view), zO = new CO(OO, kO);
          this.running.push(zO), Promise.resolve(OO.source(kO)).then((OO => {
            zO.context.aborted || (zO.done = OO || null, this.scheduleAccept())
          }), (OO => {
            this.view.dispatch({
              effects: UO.of(null)
            }), (0, LO.X)(this.view.state, OO)
          }))
        }
        scheduleAccept() {
          this.running.every((OO => void 0 !== OO.done)) ? this.accept() : this.debounceAccept < 0 && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(cO).updateSyncTime))
        }
        accept() {
          var OO;
          this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
          let yO = [],
            EO = this.view.state.facet(cO),
            kO = this.view.state.field(NO);
          for (let LO = 0; LO < this.running.length; LO++) {
            let zO = this.running[LO];
            if (void 0 === zO.done) continue;
            if (this.running.splice(LO--, 1), zO.done) {
              let kO = hO(zO.updates.length ? zO.updates[0].startState : this.view.state),
                LO = Math.min(kO, zO.done.from + (zO.active.explicit ? 0 : 1)),
                nO = new qO(zO.active.source, zO.active.explicit, LO, zO.done, zO.done.from, null !== (OO = zO.done.to) && void 0 !== OO ? OO : kO);
              for (let OO of zO.updates) nO = nO.update(OO, EO);
              if (nO.hasResult()) {
                yO.push(nO);
                continue
              }
            }
            let nO = kO.active.find((OO => OO.source == zO.active.source));
            if (nO && nO.isPending)
              if (null == zO.done) {
                let OO = new uO(zO.active.source, 0);
                for (let yO of zO.updates) OO = OO.update(yO, EO);
                OO.isPending || yO.push(OO)
              } else this.startQuery(nO)
          }(yO.length || kO.open && kO.open.disabled) && this.view.dispatch({
            effects: xO.of(yO)
          })
        }
      }, {
        eventHandlers: {
          blur(OO) {
            let yO = this.view.state.field(NO, !1);
            if (yO && yO.tooltip && this.view.state.facet(cO).closeOnBlur) {
              let EO = yO.open && (0, LO.G)(this.view, yO.open.tooltip);
              EO && EO.dom.contains(OO.relatedTarget) || setTimeout((() => this.view.dispatch({
                effects: UO.of(null)
              })), 10)
            }
          },
          compositionstart() {
            this.composing = 1
          },
          compositionend() {
            3 == this.composing && setTimeout((() => this.view.dispatch({
              effects: DO.of(!1)
            })), 20), this.composing = 0
          }
        }
      }),
      rO = "object" == typeof navigator && /Win/.test(navigator.platform),
      WO = kO.x.highest(LO.i.domEventHandlers({
        keydown(OO, yO) {
          let EO = yO.state.field(NO, !1);
          if (!EO || !EO.open || EO.open.disabled || EO.open.selected < 0 || OO.key.length > 1 || OO.ctrlKey && (!rO || !OO.altKey) || OO.metaKey) return !1;
          let kO = EO.open.options[EO.open.selected],
            LO = EO.active.find((OO => OO.source == kO.source)),
            zO = kO.completion.commitCharacters || LO.result.commitCharacters;
          return zO && zO.indexOf(OO.key) > -1 && IO(yO, kO), !1
        }
      })),
      AO = LO.i.baseTheme({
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
    class eO {
      constructor(OO, yO, EO, kO) {
        this.field = OO, this.line = yO, this.from = EO, this.to = kO
      }
    }
    class SO {
      constructor(OO, yO, EO) {
        this.field = OO, this.from = yO, this.to = EO
      }
      map(OO) {
        let yO = OO.mapPos(this.from, -1, kO.u.TrackDel),
          EO = OO.mapPos(this.to, 1, kO.u.TrackDel);
        return null == yO || null == EO ? null : new SO(this.field, yO, EO)
      }
    }
    class MO {
      constructor(OO, yO) {
        this.lines = OO, this.fieldPositions = yO
      }
      instantiate(OO, yO) {
        let EO = [],
          kO = [yO],
          LO = OO.doc.lineAt(yO),
          nO = /^\s*/.exec(LO.text)[0];
        for (let BO of this.lines) {
          if (EO.length) {
            let EO = nO,
              LO = /^\t*/.exec(BO)[0].length;
            for (let yO = 0; yO < LO; yO++) EO += OO.facet(zO.T);
            kO.push(yO + EO.length - LO), BO = EO + BO.slice(LO)
          }
          EO.push(BO), yO += BO.length + 1
        }
        let dO = this.fieldPositions.map((OO => new SO(OO.field, kO[OO.line] + OO.from, kO[OO.line] + OO.to)));
        return {
          text: EO,
          zV: dO
        }
      }
      static parse(OO) {
        let yO, EO = [],
          kO = [],
          LO = [];
        for (let zO of OO.split(/\r\n?|\n/)) {
          for (; yO = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(zO);) {
            let OO = yO[1] ? +yO[1] : null,
              nO = yO[2] || yO[3] || "",
              dO = -1,
              BO = nO.replace(/\\[{}]/g, (OO => OO[1]));
            for (let yO = 0; yO < EO.length; yO++)(null != OO ? EO[yO].seq == OO : BO && EO[yO].name == BO) && (dO = yO);
            if (dO < 0) {
              let yO = 0;
              for (; yO < EO.length && (null == OO || null != EO[yO].seq && EO[yO].seq < OO);) yO++;
              EO.splice(yO, 0, {
                seq: OO,
                name: BO
              }), dO = yO;
              for (let OO of LO) OO.field >= dO && OO.field++
            }
            for (let EO of LO)
              if (EO.line == kO.length && EO.from > yO.index) {
                let OO = yO[2] ? 3 + (yO[1] || "").length : 2;
                EO.from -= OO, EO.to -= OO
              } LO.push(new eO(dO, kO.length, yO.index, yO.index + BO.length)), zO = zO.slice(0, yO.index) + nO + zO.slice(yO.index + yO[0].length)
          }
          zO = zO.replace(/\\([{}])/g, ((OO, yO, EO) => {
            for (let zO of LO) zO.line == kO.length && zO.from > EO && (zO.from--, zO.to--);
            return yO
          })), kO.push(zO)
        }
        return new MO(kO, LO)
      }
    }
    let Oy = LO.c.widget({
        widget: new class extends LO.r {
          toDOM() {
            let OO = document.createElement("span");
            return OO.className = "cm-snippetFieldPosition", OO
          }
          ignoreEvent() {
            return !1
          }
        }
      }),
      yy = LO.c.mark({
        class: "cm-snippetField"
      });
    class Ey {
      constructor(OO, yO) {
        this.zV = OO, this.active = yO, this.deco = LO.c.set(OO.map((OO => (OO.from == OO.to ? Oy : yy).range(OO.from, OO.to))), !0)
      }
      map(OO) {
        let yO = [];
        for (let EO of this.zV) {
          let kO = EO.map(OO);
          if (!kO) return null;
          yO.push(kO)
        }
        return new Ey(yO, this.active)
      }
      selectionInsideField(OO) {
        return OO.zV.every((OO => this.zV.some((yO => yO.field == this.active && yO.from <= OO.from && yO.to >= OO.to))))
      }
    }
    const ky = kO.K.define({
        map: (OO, yO) => OO && OO.map(yO)
      }),
      Ly = kO.K.define(),
      zy = kO.M.define({
        create: () => null,
        update(OO, yO) {
          for (let EO of yO.effects) {
            if (EO.is(ky)) return EO.value;
            if (EO.is(Ly) && OO) return new Ey(OO.zV, EO.value)
          }
          return OO && yO.docChanged && (OO = OO.map(yO.changes)), OO && yO.selection && !OO.selectionInsideField(yO.selection) && (OO = null), OO
        },
        provide: OO => LO.i.ik.from(OO, (OO => OO ? OO.deco : LO.c.none))
      });

    function ny(OO, yO) {
      return kO.o.create(OO.filter((OO => OO.field == yO)).map((OO => kO.o.range(OO.from, OO.to))))
    }

    function dy(OO) {
      let yO = MO.parse(OO);
      return (OO, EO, LO, zO) => {
        let {
          text: nO,
          zV: dO
        } = yO.instantiate(OO.state, LO), {
          main: BO
        } = OO.state.selection, HO = {
          changes: {
            from: LO,
            to: zO == BO.from ? BO.to : zO,
            insert: kO.Q.of(nO)
          },
          scrollIntoView: !0,
          annotations: EO ? [tO.of(EO), kO.U.userEvent.of("input.complete")] : void 0
        };
        if (dO.length && (HO.selection = ny(dO, 0)), dO.some((OO => OO.field > 0))) {
          let yO = new Ey(dO, 0),
            EO = HO.effects = [ky.of(yO)];
          void 0 === OO.state.field(zy, !1) && EO.push(kO.K.appendConfig.of([zy, hy, ty, AO]))
        }
        OO.dispatch(OO.state.update(HO))
      }
    }

    function By(OO) {
      return yO => {
        let {
          state: EO,
          dispatch: kO
        } = yO, LO = EO.field(zy, !1);
        if (!LO || OO < 0 && 0 == LO.active) return !1;
        let zO = LO.active + OO,
          nO = OO > 0 && !LO.zV.some((yO => yO.field == zO + OO));
        return kO(EO.update({
          selection: ny(LO.zV, zO),
          effects: ky.of(nO ? null : new Ey(LO.zV, zO)),
          scrollIntoView: !0
        })), !0
      }
    }
    const Hy = [{
        key: "Tab",
        run: By(1),
        shift: By(-1)
      }, {
        key: "Escape",
        run: OO => {
          let {
            state: yO,
            dispatch: EO
          } = OO;
          return !!yO.field(zy, !1) && (EO(yO.update({
            effects: ky.of(null)
          })), !0)
        }
      }],
      Qy = kO.s.define({
        combine: OO => OO.length ? OO[0] : Hy
      }),
      hy = kO.x.highest(LO.T.compute([Qy], (OO => OO.facet(Qy))));

    function Vy(OO, yO) {
      return {
        ...yO,
        apply: dy(OO)
      }
    }
    const ty = LO.i.domEventHandlers({
      mousedown(OO, yO) {
        let EO, kO = yO.state.field(zy, !1);
        if (!kO || null == (EO = yO.posAtCoords({
            x: OO.clientX,
            y: OO.clientY
          }))) return !1;
        let LO = kO.zV.find((OO => OO.from <= EO && OO.to >= EO));
        return !(!LO || LO.field == kO.active) && (yO.dispatch({
          selection: ny(kO.zV, LO.field),
          effects: ky.of(kO.zV.some((OO => OO.field > LO.field)) ? new Ey(kO.zV, LO.field) : null),
          scrollIntoView: !0
        }), !0)
      }
    });
    const gy = {
        brackets: ["(", "[", "{", "'", '"'],
        before: ")]}:;>",
        stringPrefixes: []
      },
      wy = kO.K.define({
        map(OO, yO) {
          let EO = yO.mapPos(OO, -1, kO.u.TrackAfter);
          return null == EO ? void 0 : EO
        }
      }),
      by = new class extends kO.G {};
    by.startSide = 1, by.endSide = -1;
    const Dy = kO.M.define({
      create: () => kO.D.empty,
      update(OO, yO) {
        if (OO = OO.map(yO.changes), yO.selection) {
          let EO = yO.state.doc.lineAt(yO.selection.main.head);
          OO = OO.update({
            filter: OO => OO >= EO.from && OO <= EO.to
          })
        }
        for (let EO of yO.effects) EO.is(wy) && (OO = OO.update({
          add: [by.range(EO.value, EO.value + 1)]
        }));
        return OO
      }
    });

    function Uy() {
      return [fy, Dy]
    }
    const Ry = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";

    function Ky(OO) {
      for (let yO = 0; yO < 16; yO += 2)
        if (Ry.charCodeAt(yO) == OO) return Ry.charAt(yO + 1);
      return (0, kO.hb)(OO < 128 ? OO : OO + 1)
    }

    function cy(OO, yO) {
      return OO.languageDataAt("closeBrackets", yO)[0] || gy
    }
    const Fy = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      fy = LO.i.inputHandler.of(((OO, yO, EO, LO) => {
        if ((Fy ? OO.composing : OO.compositionStarted) || OO.state.readOnly) return !1;
        let zO = OO.state.selection.main;
        if (LO.length > 2 || 2 == LO.length && 1 == (0, kO._)((0, kO.Y)(LO, 0)) || yO != zO.from || EO != zO.to) return !1;
        let nO = function(OO, yO) {
          let EO = cy(OO, OO.selection.main.head),
            LO = EO.brackets || gy.brackets;
          for (let zO of LO) {
            let nO = Ky((0, kO.Y)(zO, 0));
            if (yO == zO) return nO == zO ? my(OO, zO, LO.indexOf(zO + zO + zO) > -1, EO) : Jy(OO, zO, nO, EO.before || gy.before);
            if (yO == nO && Zy(OO, OO.selection.main.from)) return py(OO, zO, nO)
          }
          return null
        }(OO.state, LO);
        return !!nO && (OO.dispatch(nO), !0)
      })),
      Gy = [{
        key: "Backspace",
        run: OO => {
          let {
            state: yO,
            dispatch: EO
          } = OO;
          if (yO.readOnly) return !1;
          let LO = cy(yO, yO.selection.main.head).brackets || gy.brackets,
            zO = null,
            nO = yO.changeByRange((OO => {
              if (OO.empty) {
                let EO = function(OO, yO) {
                  let EO = OO.sliceString(yO - 2, yO);
                  return (0, kO._)((0, kO.Y)(EO, 0)) == EO.length ? EO : EO.slice(1)
                }(yO.doc, OO.head);
                for (let zO of LO)
                  if (zO == EO && vy(yO.doc, OO.head) == Ky((0, kO.Y)(zO, 0))) return {
                    changes: {
                      from: OO.head - zO.length,
                      to: OO.head + zO.length
                    },
                    range: kO.o.cursor(OO.head - zO.length)
                  }
              }
              return {
                range: zO = OO
              }
            }));
          return zO || EO(yO.update(nO, {
            scrollIntoView: !0,
            userEvent: "delete.backward"
          })), !zO
        }
      }];

    function Zy(OO, yO) {
      let EO = !1;
      return OO.field(Dy).between(0, OO.doc.length, (OO => {
        OO == yO && (EO = !0)
      })), EO
    }

    function vy(OO, yO) {
      let EO = OO.sliceString(yO, yO + 2);
      return EO.slice(0, (0, kO._)((0, kO.Y)(EO, 0)))
    }

    function Jy(OO, yO, EO, LO) {
      let zO = null,
        nO = OO.changeByRange((nO => {
          if (!nO.empty) return {
            changes: [{
              insert: yO,
              from: nO.from
            }, {
              insert: EO,
              from: nO.to
            }],
            effects: wy.of(nO.to + yO.length),
            range: kO.o.range(nO.anchor + yO.length, nO.head + yO.length)
          };
          let dO = vy(OO.doc, nO.head);
          return !dO || /\s/.test(dO) || LO.indexOf(dO) > -1 ? {
            changes: {
              insert: yO + EO,
              from: nO.head
            },
            effects: wy.of(nO.head + yO.length),
            range: kO.o.cursor(nO.head + yO.length)
          } : {
            range: zO = nO
          }
        }));
      return zO ? null : OO.update(nO, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function py(OO, yO, EO) {
      let LO = null,
        zO = OO.changeByRange((yO => yO.empty && vy(OO.doc, yO.head) == EO ? {
          changes: {
            from: yO.head,
            to: yO.head + EO.length,
            insert: EO
          },
          range: kO.o.cursor(yO.head + EO.length)
        } : LO = {
          range: yO
        }));
      return LO ? null : OO.update(zO, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function my(OO, yO, EO, LO) {
      let nO = LO.stringPrefixes || gy.stringPrefixes,
        dO = null,
        BO = OO.changeByRange((LO => {
          if (!LO.empty) return {
            changes: [{
              insert: yO,
              from: LO.from
            }, {
              insert: yO,
              from: LO.to
            }],
            effects: wy.of(LO.to + yO.length),
            range: kO.o.range(LO.anchor + yO.length, LO.head + yO.length)
          };
          let BO, HO = LO.head,
            QO = vy(OO.doc, HO);
          if (QO == yO) {
            if (jy(OO, HO)) return {
              changes: {
                insert: yO + yO,
                from: HO
              },
              effects: wy.of(HO + yO.length),
              range: kO.o.cursor(HO + yO.length)
            };
            if (Zy(OO, HO)) {
              let LO = EO && OO.sliceDoc(HO, HO + 3 * yO.length) == yO + yO + yO ? yO + yO + yO : yO;
              return {
                changes: {
                  from: HO,
                  to: HO + LO.length,
                  insert: LO
                },
                range: kO.o.cursor(HO + LO.length)
              }
            }
          } else {
            if (EO && OO.sliceDoc(HO - 2 * yO.length, HO) == yO + yO && (BO = sy(OO, HO - 2 * yO.length, nO)) > -1 && jy(OO, BO)) return {
              changes: {
                insert: yO + yO + yO + yO,
                from: HO
              },
              effects: wy.of(HO + yO.length),
              range: kO.o.cursor(HO + yO.length)
            };
            if (OO.charCategorizer(HO)(QO) != kO.k.Word && sy(OO, HO, nO) > -1 && ! function(OO, yO, EO, kO) {
                let LO = (0, zO.ab)(OO).resolveInner(yO, -1),
                  nO = kO.reduce(((OO, yO) => Math.max(OO, yO.length)), 0);
                for (let zO = 0; zO < 5; zO++) {
                  let zO = OO.sliceDoc(LO.from, Math.min(LO.to, LO.from + EO.length + nO)),
                    dO = zO.indexOf(EO);
                  if (!dO || dO > -1 && kO.indexOf(zO.slice(0, dO)) > -1) {
                    let yO = LO.firstChild;
                    for (; yO && yO.from == LO.from && yO.to - yO.from > EO.length + dO;) {
                      if (OO.sliceDoc(yO.to - EO.length, yO.to) == EO) return !1;
                      yO = yO.firstChild
                    }
                    return !0
                  }
                  let BO = LO.to == yO && LO.parent;
                  if (!BO) break;
                  LO = BO
                }
                return !1
              }(OO, HO, yO, nO)) return {
              changes: {
                insert: yO + yO,
                from: HO
              },
              effects: wy.of(HO + yO.length),
              range: kO.o.cursor(HO + yO.length)
            }
          }
          return {
            range: dO = LO
          }
        }));
      return dO ? null : OO.update(BO, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function jy(OO, yO) {
      let EO = (0, zO.ab)(OO).resolveInner(yO + 1);
      return EO.parent && EO.from == yO
    }

    function sy(OO, yO, EO) {
      let LO = OO.charCategorizer(yO);
      if (LO(OO.sliceDoc(yO - 1, yO)) != kO.k.Word) return yO;
      for (let zO of EO) {
        let EO = yO - zO.length;
        if (OO.sliceDoc(EO, yO) == zO && LO(OO.sliceDoc(EO - 1, EO)) != kO.k.Word) return EO
      }
      return -1
    }

    function oy() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [WO, NO, cO.of(OO), PO, ly, AO]
    }
    const iy = [{
        key: "Ctrl-Space",
        run: aO
      }, {
        mac: "Alt-`",
        run: aO
      }, {
        mac: "Alt-i",
        run: aO
      }, {
        key: "Escape",
        run: OO => {
          let yO = OO.state.field(NO, !1);
          return !(!yO || !yO.active.some((OO => 0 != OO.state))) && (OO.dispatch({
            effects: UO.of(null)
          }), !0)
        }
      }, {
        key: "ArrowDown",
        run: XO(!0)
      }, {
        key: "ArrowUp",
        run: XO(!1)
      }, {
        key: "PageDown",
        run: XO(!0, "page")
      }, {
        key: "PageUp",
        run: XO(!1, "page")
      }, {
        key: "Enter",
        run: OO => {
          let yO = OO.state.field(NO, !1);
          return !(OO.state.readOnly || !yO || !yO.open || yO.open.selected < 0 || yO.open.disabled || Date.now() - yO.open.timestamp < OO.state.facet(cO).interactionDelay) && IO(OO, yO.open.options[yO.open.selected])
        }
      }],
      ly = kO.x.highest(LO.T.computeN([cO], (OO => OO.facet(cO).defaultKeymap ? [iy] : [])))
  },
  54584: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => HO,
      c: () => VO,
      g: () => QO,
      k: () => hO
    });
    var kO = EO(54431);
    class LO {
      constructor(OO, yO, EO, kO) {
        this.origin = OO, this.changes = yO, this.effects = EO, this.clientID = kO
      }
    }
    class zO {
      constructor(OO, yO) {
        this.version = OO, this.unconfirmed = yO
      }
    }
    const nO = kO.s.define({
        combine(OO) {
          let yO = (0, kO.ab)(OO, {
            startVersion: 0,
            clientID: null,
            sharedEffects: () => []
          }, {
            generatedID: OO => OO
          });
          return null == yO.clientID && (yO.clientID = OO.length && OO[0].generatedID || ""), yO
        }
      }),
      dO = kO.d.define(),
      BO = kO.M.define({
        create: OO => new zO(OO.facet(nO).startVersion, []),
        update(OO, yO) {
          let EO = yO.annotation(dO);
          if (EO) return EO;
          let {
            sharedEffects: kO,
            clientID: BO
          } = yO.startState.facet(nO), HO = kO(yO);
          return HO.length || !yO.changes.empty ? new zO(OO.version, OO.unconfirmed.concat(new LO(yO, yO.changes, HO, BO))) : OO
        }
      });

    function HO() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [BO, nO.of(Object.assign({
        generatedID: Math.floor(1e9 * Math.random()).toString(36)
      }, OO))]
    }

    function QO(OO, yO) {
      let {
        version: EO,
        unconfirmed: HO
      } = OO.field(BO), {
        clientID: QO
      } = OO.facet(nO);
      EO += yO.length;
      let hO = [],
        VO = null,
        tO = 0;
      for (let LO of yO) {
        let OO = tO < HO.length ? HO[tO] : null;
        OO && OO.clientID == LO.clientID ? (VO && (VO = VO.map(OO.changes, !0)), hO = kO.K.mapEffects(hO, LO.changes), tO++) : (hO = kO.K.mapEffects(hO, LO.changes), LO.effects && (hO = hO.concat(LO.effects)), VO = VO ? VO.compose(LO.changes) : LO.changes)
      }
      if (tO && (HO = HO.slice(tO)), HO.length && (VO && (HO = HO.map((OO => {
          let yO = OO.changes.map(VO);
          return VO = VO.map(OO.changes, !0), new LO(OO.origin, yO, kO.K.mapEffects(OO.effects, VO), QO)
        }))), hO.length)) {
        let OO = HO.reduce(((OO, yO) => OO.compose(yO.changes)), kO.ChangeSet.empty(HO[0].changes.length));
        hO = kO.K.mapEffects(hO, OO)
      }
      return VO ? OO.update({
        changes: VO,
        effects: hO,
        annotations: [kO.U.addToHistory.of(!1), kO.U.remote.of(!0), dO.of(new zO(EO, HO))],
        filter: !1
      }) : OO.update({
        annotations: [dO.of(new zO(EO, HO))]
      })
    }

    function hO(OO) {
      return OO.field(BO).unconfirmed
    }

    function VO(OO) {
      return OO.field(BO).version
    }
  },
  54478: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => wy
    });
    var kO = EO(54462);
    class LO {
      constructor(OO, yO, EO, kO, LO, zO, nO, dO, BO) {
        let HO = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          QO = arguments.length > 10 ? arguments[10] : void 0;
        this.p = OO, this.stack = yO, this.state = EO, this.reducePos = kO, this.pos = LO, this.score = zO, this.buffer = nO, this.bufferBase = dO, this.curContext = BO, this.lookAhead = HO, this.parent = QO
      }
      toString() {
        return `[${this.stack.filter(((OO,yO)=>yO%3==0)).concat(this.state)}]@${this.pos}${this.score?"!"+this.score:""}`
      }
      static start(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          kO = OO.parser.context;
        return new LO(OO, [], yO, EO, EO, 0, [], 0, kO ? new zO(kO, kO.start) : null, 0, null)
      }
      get context() {
        return this.curContext ? this.curContext.context : null
      }
      pushState(OO, yO) {
        this.stack.push(this.state, yO, this.bufferBase + this.buffer.length), this.state = OO
      }
      reduce(OO) {
        var yO;
        let EO = OO >> 19,
          kO = 65535 & OO,
          {
            parser: LO
          } = this.p,
          zO = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos),
          nO = LO.dynamicPrecedence(kO);
        if (nO && (this.score += nO), 0 == EO) return this.pushState(LO.getGoto(this.state, kO, !0), this.reducePos), kO < LO.minRepeatTerm && this.storeNode(kO, this.reducePos, this.reducePos, zO ? 8 : 4, !0), void this.reduceContext(kO, this.reducePos);
        let dO = this.stack.length - 3 * (EO - 1) - (262144 & OO ? 6 : 0),
          BO = dO ? this.stack[dO - 2] : this.p.zV[0].from,
          HO = this.reducePos - BO;
        HO >= 2e3 && !(null === (yO = this.p.parser.nodeSet.types[kO]) || void 0 === yO ? void 0 : yO.isAnonymous) && (BO == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = HO) : this.p.lastBigReductionSize < HO && (this.p.bigReductionCount = 1, this.p.lastBigReductionStart = BO, this.p.lastBigReductionSize = HO));
        let QO = dO ? this.stack[dO - 1] : 0,
          hO = this.bufferBase + this.buffer.length - QO;
        if (kO < LO.minRepeatTerm || 131072 & OO) {
          let OO = LO.stateFlag(this.state, 1) ? this.pos : this.reducePos;
          this.storeNode(kO, BO, OO, hO + 4, !0)
        }
        if (262144 & OO) this.state = this.stack[dO];
        else {
          let OO = this.stack[dO - 3];
          this.state = LO.getGoto(OO, kO, !0)
        }
        for (; this.stack.length > dO;) this.stack.pop();
        this.reduceContext(kO, BO)
      }
      storeNode(OO, yO, EO) {
        let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
          LO = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (0 == OO && (!this.stack.length || this.stack[this.stack.length - 1] < this.buffer.length + this.bufferBase)) {
          let OO = this,
            kO = this.buffer.length;
          if (0 == kO && OO.parent && (kO = OO.bufferBase - OO.parent.bufferBase, OO = OO.parent), kO > 0 && 0 == OO.buffer[kO - 4] && OO.buffer[kO - 1] > -1) {
            if (yO == EO) return;
            if (OO.buffer[kO - 2] >= yO) return void(OO.buffer[kO - 2] = EO)
          }
        }
        if (LO && this.pos != EO) {
          let LO = this.buffer.length;
          if (LO > 0 && (0 != this.buffer[LO - 4] || this.buffer[LO - 1] < 0)) {
            let OO = !1;
            for (let yO = LO; yO > 0 && this.buffer[yO - 2] > EO; yO -= 4)
              if (this.buffer[yO - 1] >= 0) {
                OO = !0;
                break
              } if (OO)
              for (; LO > 0 && this.buffer[LO - 2] > EO;) this.buffer[LO] = this.buffer[LO - 4], this.buffer[LO + 1] = this.buffer[LO - 3], this.buffer[LO + 2] = this.buffer[LO - 2], this.buffer[LO + 3] = this.buffer[LO - 1], LO -= 4, kO > 4 && (kO -= 4)
          }
          this.buffer[LO] = OO, this.buffer[LO + 1] = yO, this.buffer[LO + 2] = EO, this.buffer[LO + 3] = kO
        } else this.buffer.push(OO, yO, EO, kO)
      }
      shift(OO, yO, EO, kO) {
        if (131072 & OO) this.pushState(65535 & OO, this.pos);
        else if (0 == (262144 & OO)) {
          let LO = OO,
            {
              parser: zO
            } = this.p;
          this.pos = kO;
          let nO = zO.stateFlag(LO, 1);
          !nO && (kO > EO || yO <= zO.maxNode) && (this.reducePos = kO), this.pushState(LO, nO ? EO : Math.min(EO, this.reducePos)), this.shiftContext(yO, EO), yO <= zO.maxNode && this.buffer.push(yO, EO, kO, 4)
        } else this.pos = kO, this.shiftContext(yO, EO), yO <= this.p.parser.maxNode && this.buffer.push(yO, EO, kO, 4)
      }
      apply(OO, yO, EO, kO) {
        65536 & OO ? this.reduce(OO) : this.shift(OO, yO, EO, kO)
      }
      useNode(OO, yO) {
        let EO = this.p.reused.length - 1;
        (EO < 0 || this.p.reused[EO] != OO) && (this.p.reused.push(OO), EO++);
        let kO = this.pos;
        this.reducePos = this.pos = kO + OO.length, this.pushState(yO, kO), this.buffer.push(EO, kO, this.reducePos, -1), this.curContext && this.updateContext(this.curContext.tracker.reuse(this.curContext.context, OO, this, this.p.stream.reset(this.pos - OO.length)))
      }
      split() {
        let OO = this,
          yO = OO.buffer.length;
        for (; yO > 0 && OO.buffer[yO - 2] > OO.reducePos;) yO -= 4;
        let EO = OO.buffer.slice(yO),
          kO = OO.bufferBase + yO;
        for (; OO && kO == OO.bufferBase;) OO = OO.parent;
        return new LO(this.p, this.stack.slice(), this.state, this.reducePos, this.pos, this.score, EO, kO, this.curContext, this.lookAhead, OO)
      }
      recoverByDelete(OO, yO) {
        let EO = OO <= this.p.parser.maxNode;
        EO && this.storeNode(OO, this.pos, yO, 4), this.storeNode(0, this.pos, yO, EO ? 8 : 4), this.pos = this.reducePos = yO, this.score -= 190
      }
      canShift(OO) {
        for (let yO = new nO(this);;) {
          let EO = this.p.parser.stateSlot(yO.state, 4) || this.p.parser.hasAction(yO.state, OO);
          if (0 == EO) return !1;
          if (0 == (65536 & EO)) return !0;
          yO.reduce(EO)
        }
      }
      recoverByInsert(OO) {
        if (this.stack.length >= 300) return [];
        let yO = this.p.parser.nextStates(this.state);
        if (yO.length > 8 || this.stack.length >= 120) {
          let EO = [];
          for (let kO, LO = 0; LO < yO.length; LO += 2)(kO = yO[LO + 1]) != this.state && this.p.parser.hasAction(kO, OO) && EO.push(yO[LO], kO);
          if (this.stack.length < 120)
            for (let OO = 0; EO.length < 8 && OO < yO.length; OO += 2) {
              let kO = yO[OO + 1];
              EO.some(((OO, yO) => 1 & yO && OO == kO)) || EO.push(yO[OO], kO)
            }
          yO = EO
        }
        let EO = [];
        for (let kO = 0; kO < yO.length && EO.length < 4; kO += 2) {
          let OO = yO[kO + 1];
          if (OO == this.state) continue;
          let LO = this.split();
          LO.pushState(OO, this.pos), LO.storeNode(0, LO.pos, LO.pos, 4, !0), LO.shiftContext(yO[kO], this.pos), LO.reducePos = this.pos, LO.score -= 200, EO.push(LO)
        }
        return EO
      }
      forceReduce() {
        let {
          parser: OO
        } = this.p, yO = OO.stateSlot(this.state, 5);
        if (0 == (65536 & yO)) return !1;
        if (!OO.validAction(this.state, yO)) {
          let EO = yO >> 19,
            kO = 65535 & yO,
            LO = this.stack.length - 3 * EO;
          if (LO < 0 || OO.getGoto(this.stack[LO], kO, !1) < 0) {
            let OO = this.findForcedReduction();
            if (null == OO) return !1;
            yO = OO
          }
          this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100
        }
        return this.reducePos = this.pos, this.reduce(yO), !0
      }
      findForcedReduction() {
        let {
          parser: OO
        } = this.p, yO = [], EO = (kO, LO) => {
          if (!yO.includes(kO)) return yO.push(kO), OO.allActions(kO, (yO => {
            if (393216 & yO);
            else if (65536 & yO) {
              let EO = (yO >> 19) - LO;
              if (EO > 1) {
                let kO = 65535 & yO,
                  LO = this.stack.length - 3 * EO;
                if (LO >= 0 && OO.getGoto(this.stack[LO], kO, !1) >= 0) return EO << 19 | 65536 | kO
              }
            } else {
              let OO = EO(yO, LO + 1);
              if (null != OO) return OO
            }
          }))
        };
        return EO(this.state, 0)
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
          parser: OO
        } = this.p;
        return 65535 == OO.data[OO.stateSlot(this.state, 1)] && !OO.stateSlot(this.state, 4)
      }
      restart() {
        this.storeNode(0, this.pos, this.pos, 4, !0), this.state = this.stack[0], this.stack.length = 0
      }
      sameState(OO) {
        if (this.state != OO.state || this.stack.length != OO.stack.length) return !1;
        for (let yO = 0; yO < this.stack.length; yO += 3)
          if (this.stack[yO] != OO.stack[yO]) return !1;
        return !0
      }
      get parser() {
        return this.p.parser
      }
      dialectEnabled(OO) {
        return this.p.parser.dialect.flags[OO]
      }
      shiftContext(OO, yO) {
        this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, OO, this, this.p.stream.reset(yO)))
      }
      reduceContext(OO, yO) {
        this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, OO, this, this.p.stream.reset(yO)))
      }
      emitContext() {
        let OO = this.buffer.length - 1;
        (OO < 0 || -3 != this.buffer[OO]) && this.buffer.push(this.curContext.hash, this.pos, this.pos, -3)
      }
      emitLookAhead() {
        let OO = this.buffer.length - 1;
        (OO < 0 || -4 != this.buffer[OO]) && this.buffer.push(this.lookAhead, this.pos, this.pos, -4)
      }
      updateContext(OO) {
        if (OO != this.curContext.context) {
          let yO = new zO(this.curContext.tracker, OO);
          yO.hash != this.curContext.hash && this.emitContext(), this.curContext = yO
        }
      }
      setLookAhead(OO) {
        return !(OO <= this.lookAhead) && (this.emitLookAhead(), this.lookAhead = OO, !0)
      }
      close() {
        this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead()
      }
    }
    class zO {
      constructor(OO, yO) {
        this.tracker = OO, this.context = yO, this.hash = OO.strict ? OO.hash(yO) : 0
      }
    }
    class nO {
      constructor(OO) {
        this.start = OO, this.state = OO.state, this.stack = OO.stack, this.base = this.stack.length
      }
      reduce(OO) {
        let yO = 65535 & OO,
          EO = OO >> 19;
        0 == EO ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= 3 * (EO - 1);
        let kO = this.start.p.parser.getGoto(this.stack[this.base - 3], yO, !0);
        this.state = kO
      }
    }
    class dO {
      constructor(OO, yO, EO) {
        this.stack = OO, this.pos = yO, this.index = EO, this.buffer = OO.buffer, 0 == this.index && this.maybeNext()
      }
      static create(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OO.bufferBase + OO.buffer.length;
        return new dO(OO, yO, yO - OO.bufferBase)
      }
      maybeNext() {
        let OO = this.stack.parent;
        null != OO && (this.index = this.stack.bufferBase - OO.bufferBase, this.stack = OO, this.buffer = OO.buffer)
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
        return new dO(this.stack, this.pos, this.index)
      }
    }

    function BO(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uint16Array;
      if ("string" != typeof OO) return OO;
      let EO = null;
      for (let kO = 0, LO = 0; kO < OO.length;) {
        let zO = 0;
        for (;;) {
          let yO = OO.charCodeAt(kO++),
            EO = !1;
          if (126 == yO) {
            zO = 65535;
            break
          }
          yO >= 92 && yO--, yO >= 34 && yO--;
          let LO = yO - 32;
          if (LO >= 46 && (LO -= 46, EO = !0), zO += LO, EO) break;
          zO *= 46
        }
        EO ? EO[LO++] = zO : EO = new yO(zO)
      }
      return EO
    }
    class HO {
      constructor() {
        this.start = -1, this.value = -1, this.end = -1, this.extended = -1, this.lookAhead = 0, this.mask = 0, this.context = 0
      }
    }
    const QO = new HO;
    class hO {
      constructor(OO, yO) {
        this.input = OO, this.zV = yO, this.chunk = "", this.chunkOff = 0, this.chunk2 = "", this.chunk2Pos = 0, this.next = -1, this.token = QO, this.rangeIndex = 0, this.pos = this.chunkPos = yO[0].from, this.range = yO[0], this.end = yO[yO.length - 1].to, this.readNext()
      }
      resolveOffset(OO, yO) {
        let EO = this.range,
          kO = this.rangeIndex,
          LO = this.pos + OO;
        for (; LO < EO.from;) {
          if (!kO) return null;
          let OO = this.zV[--kO];
          LO -= EO.from - OO.to, EO = OO
        }
        for (; yO < 0 ? LO > EO.to : LO >= EO.to;) {
          if (kO == this.zV.length - 1) return null;
          let OO = this.zV[++kO];
          LO += OO.from - EO.to, EO = OO
        }
        return LO
      }
      clipPos(OO) {
        if (OO >= this.range.from && OO < this.range.to) return OO;
        for (let yO of this.zV)
          if (yO.to > OO) return Math.max(OO, yO.from);
        return this.end
      }
      peek(OO) {
        let yO, EO, kO = this.chunkOff + OO;
        if (kO >= 0 && kO < this.chunk.length) yO = this.pos + OO, EO = this.chunk.charCodeAt(kO);
        else {
          let kO = this.resolveOffset(OO, 1);
          if (null == kO) return -1;
          if (yO = kO, yO >= this.chunk2Pos && yO < this.chunk2Pos + this.chunk2.length) EO = this.chunk2.charCodeAt(yO - this.chunk2Pos);
          else {
            let OO = this.rangeIndex,
              kO = this.range;
            for (; kO.to <= yO;) kO = this.zV[++OO];
            this.chunk2 = this.input.chunk(this.chunk2Pos = yO), yO + this.chunk2.length > kO.to && (this.chunk2 = this.chunk2.slice(0, kO.to - yO)), EO = this.chunk2.charCodeAt(0)
          }
        }
        return yO >= this.token.lookAhead && (this.token.lookAhead = yO + 1), EO
      }
      acceptToken(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          EO = yO ? this.resolveOffset(yO, -1) : this.pos;
        if (null == EO || EO < this.token.start) throw new RangeError("Token end out of bounds");
        this.token.value = OO, this.token.end = EO
      }
      acceptTokenTo(OO, yO) {
        this.token.value = OO, this.token.end = yO
      }
      getChunk() {
        if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
          let {
            chunk: OO,
            chunkPos: yO
          } = this;
          this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = OO, this.chunk2Pos = yO, this.chunkOff = this.pos - this.chunkPos
        } else {
          this.chunk2 = this.chunk, this.chunk2Pos = this.chunkPos;
          let OO = this.input.chunk(this.pos),
            yO = this.pos + OO.length;
          this.chunk = yO > this.range.to ? OO.slice(0, this.range.to - this.pos) : OO, this.chunkPos = this.pos, this.chunkOff = 0
        }
      }
      readNext() {
        return this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? this.next = -1 : this.next = this.chunk.charCodeAt(this.chunkOff)
      }
      advance() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        for (this.chunkOff += OO; this.pos + OO >= this.range.to;) {
          if (this.rangeIndex == this.zV.length - 1) return this.setDone();
          OO -= this.range.to - this.pos, this.range = this.zV[++this.rangeIndex], this.pos = this.range.from
        }
        return this.pos += OO, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext()
      }
      setDone() {
        return this.pos = this.chunkPos = this.end, this.range = this.zV[this.rangeIndex = this.zV.length - 1], this.chunk = "", this.next = -1
      }
      reset(OO, yO) {
        if (yO ? (this.token = yO, yO.start = OO, yO.lookAhead = OO + 1, yO.value = yO.extended = -1) : this.token = QO, this.pos != OO) {
          if (this.pos = OO, OO == this.end) return this.setDone(), this;
          for (; OO < this.range.from;) this.range = this.zV[--this.rangeIndex];
          for (; OO >= this.range.to;) this.range = this.zV[++this.rangeIndex];
          OO >= this.chunkPos && OO < this.chunkPos + this.chunk.length ? this.chunkOff = OO - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext()
        }
        return this
      }
      read(OO, yO) {
        if (OO >= this.chunkPos && yO <= this.chunkPos + this.chunk.length) return this.chunk.slice(OO - this.chunkPos, yO - this.chunkPos);
        if (OO >= this.chunk2Pos && yO <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(OO - this.chunk2Pos, yO - this.chunk2Pos);
        if (OO >= this.range.from && yO <= this.range.to) return this.input.read(OO, yO);
        let EO = "";
        for (let kO of this.zV) {
          if (kO.from >= yO) break;
          kO.to > OO && (EO += this.input.read(Math.max(kO.from, OO), Math.min(kO.to, yO)))
        }
        return EO
      }
    }
    class VO {
      constructor(OO, yO) {
        this.data = OO, this.id = yO
      }
      token(OO, yO) {
        let {
          parser: EO
        } = yO.p;
        wO(this.data, OO, yO, this.id, EO.data, EO.tokenPrecTable)
      }
    }
    VO.prototype.contextual = VO.prototype.fallback = VO.prototype.extend = !1;
    class tO {
      constructor(OO, yO, EO) {
        this.precTable = yO, this.elseToken = EO, this.data = "string" == typeof OO ? BO(OO) : OO
      }
      token(OO, yO) {
        let EO = OO.pos,
          kO = 0;
        for (;;) {
          let EO = OO.next < 0,
            LO = OO.resolveOffset(1, 1);
          if (wO(this.data, OO, yO, 0, this.data, this.precTable), OO.token.value > -1) break;
          if (null == this.elseToken) return;
          if (EO || kO++, null == LO) break;
          OO.reset(LO, OO.token)
        }
        kO && (OO.reset(EO, OO.token), OO.acceptToken(this.elseToken, kO))
      }
    }
    tO.prototype.contextual = VO.prototype.fallback = VO.prototype.extend = !1;
    class gO {
      constructor(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.token = OO, this.contextual = !!yO.contextual, this.fallback = !!yO.fallback, this.extend = !!yO.extend
      }
    }

    function wO(OO, yO, EO, kO, LO, zO) {
      let nO = 0,
        dO = 1 << kO,
        {
          dialect: BO
        } = EO.p.parser;
      OO: for (; 0 != (dO & OO[nO]);) {
        let EO = OO[nO + 1];
        for (let hO = nO + 3; hO < EO; hO += 2)
          if ((OO[hO + 1] & dO) > 0) {
            let EO = OO[hO];
            if (BO.allows(EO) && (-1 == yO.token.value || yO.token.value == EO || DO(EO, yO.token.value, LO, zO))) {
              yO.acceptToken(EO);
              break
            }
          } let kO = yO.next,
          HO = 0,
          QO = OO[nO + 2];
        if (!(yO.next < 0 && QO > HO && 65535 == OO[EO + 3 * QO - 3])) {
          for (; HO < QO;) {
            let LO = HO + QO >> 1,
              zO = EO + LO + (LO << 1),
              dO = OO[zO],
              BO = OO[zO + 1] || 65536;
            if (kO < dO) QO = LO;
            else {
              if (!(kO >= BO)) {
                nO = OO[zO + 2], yO.advance();
                continue OO
              }
              HO = LO + 1
            }
          }
          break
        }
        nO = OO[EO + 3 * QO - 1]
      }
    }

    function bO(OO, yO, EO) {
      for (let kO, LO = yO; 65535 != (kO = OO[LO]); LO++)
        if (kO == EO) return LO - yO;
      return -1
    }

    function DO(OO, yO, EO, kO) {
      let LO = bO(EO, kO, yO);
      return LO < 0 || bO(EO, kO, OO) < LO
    }
    const UO = "undefined" != typeof process && {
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
    let RO = null;

    function KO(OO, yO, EO) {
      let LO = OO.cursor(kO.e.IncludeAnonymous);
      for (LO.moveTo(yO);;)
        if (!(EO < 0 ? LO.childBefore(yO) : LO.childAfter(yO)))
          for (;;) {
            if ((EO < 0 ? LO.to < yO : LO.from > yO) && !LO.type.isError) return EO < 0 ? Math.max(0, Math.min(LO.to - 1, yO - 25)) : Math.min(OO.length, Math.max(LO.from + 1, yO + 25));
            if (EO < 0 ? LO.prevSibling() : LO.nextSibling()) break;
            if (!LO.parent()) return EO < 0 ? 0 : OO.length
          }
    }
    class cO {
      constructor(OO, yO) {
        this.fragments = OO, this.nodeSet = yO, this.i = 0, this.fragment = null, this.safeFrom = -1, this.safeTo = -1, this.trees = [], this.start = [], this.index = [], this.nextFragment()
      }
      nextFragment() {
        let OO = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
        if (OO) {
          for (this.safeFrom = OO.openStart ? KO(OO.tree, OO.from + OO.offset, 1) - OO.offset : OO.from, this.safeTo = OO.openEnd ? KO(OO.tree, OO.to + OO.offset, -1) - OO.offset : OO.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
          this.trees.push(OO.tree), this.start.push(-OO.offset), this.index.push(0), this.nextStart = this.safeFrom
        } else this.nextStart = 1e9
      }
      nodeAt(OO) {
        if (OO < this.nextStart) return null;
        for (; this.fragment && this.safeTo <= OO;) this.nextFragment();
        if (!this.fragment) return null;
        for (;;) {
          let yO = this.trees.length - 1;
          if (yO < 0) return this.nextFragment(), null;
          let EO = this.trees[yO],
            LO = this.index[yO];
          if (LO == EO.children.length) {
            this.trees.pop(), this.start.pop(), this.index.pop();
            continue
          }
          let zO = EO.children[LO],
            nO = this.start[yO] + EO.positions[LO];
          if (nO > OO) return this.nextStart = nO, null;
          if (zO instanceof kO.t) {
            if (nO == OO) {
              if (nO < this.safeFrom) return null;
              let OO = nO + zO.length;
              if (OO <= this.safeTo) {
                let yO = zO.prop(kO.g.lookAhead);
                if (!yO || OO + yO < this.fragment.to) return zO
              }
            }
            this.index[yO]++, nO + zO.length >= Math.max(this.safeFrom, OO) && (this.trees.push(zO), this.start.push(nO), this.index.push(0))
          } else this.index[yO]++, this.nextStart = nO + zO.length
        }
      }
    }
    class FO {
      constructor(OO, yO) {
        this.stream = yO, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = OO.tokenizers.map((OO => new HO))
      }
      getActions(OO) {
        let yO = 0,
          EO = null,
          {
            parser: kO
          } = OO.p,
          {
            tokenizers: LO
          } = kO,
          zO = kO.stateSlot(OO.state, 3),
          nO = OO.curContext ? OO.curContext.hash : 0,
          dO = 0;
        for (let BO = 0; BO < LO.length; BO++) {
          if (0 == (1 << BO & zO)) continue;
          let kO = LO[BO],
            HO = this.tokens[BO];
          if ((!EO || kO.fallback) && ((kO.contextual || HO.start != OO.pos || HO.mask != zO || HO.context != nO) && (this.updateCachedToken(HO, kO, OO), HO.mask = zO, HO.context = nO), HO.lookAhead > HO.end + 25 && (dO = Math.max(HO.lookAhead, dO)), 0 != HO.value)) {
            let LO = yO;
            if (HO.extended > -1 && (yO = this.addActions(OO, HO.extended, HO.end, yO)), yO = this.addActions(OO, HO.value, HO.end, yO), !kO.extend && (EO = HO, yO > LO)) break
          }
        }
        for (; this.actions.length > yO;) this.actions.pop();
        return dO && OO.setLookAhead(dO), EO || OO.pos != this.stream.end || (EO = new HO, EO.value = OO.p.parser.eofTerm, EO.start = EO.end = OO.pos, yO = this.addActions(OO, EO.value, EO.end, yO)), this.mainToken = EO, this.actions
      }
      getMainToken(OO) {
        if (this.mainToken) return this.mainToken;
        let yO = new HO,
          {
            pos: EO,
            p: kO
          } = OO;
        return yO.start = EO, yO.end = Math.min(EO + 1, kO.stream.end), yO.value = EO == kO.stream.end ? kO.parser.eofTerm : 0, yO
      }
      updateCachedToken(OO, yO, EO) {
        let kO = this.stream.clipPos(EO.pos);
        if (yO.token(this.stream.reset(kO, OO), EO), OO.value > -1) {
          let {
            parser: yO
          } = EO.p;
          for (let kO = 0; kO < yO.specialized.length; kO++)
            if (yO.specialized[kO] == OO.value) {
              let LO = yO.specializers[kO](this.stream.read(OO.start, OO.end), EO);
              if (LO >= 0 && EO.p.parser.dialect.allows(LO >> 1)) {
                0 == (1 & LO) ? OO.value = LO >> 1 : OO.extended = LO >> 1;
                break
              }
            }
        } else OO.value = 0, OO.end = this.stream.clipPos(kO + 1)
      }
      putAction(OO, yO, EO, kO) {
        for (let LO = 0; LO < kO; LO += 3)
          if (this.actions[LO] == OO) return kO;
        return this.actions[kO++] = OO, this.actions[kO++] = yO, this.actions[kO++] = EO, kO
      }
      addActions(OO, yO, EO, kO) {
        let {
          state: LO
        } = OO, {
          parser: zO
        } = OO.p, {
          data: nO
        } = zO;
        for (let dO = 0; dO < 2; dO++)
          for (let OO = zO.stateSlot(LO, dO ? 2 : 1);; OO += 3) {
            if (65535 == nO[OO]) {
              if (1 != nO[OO + 1]) {
                0 == kO && 2 == nO[OO + 1] && (kO = this.putAction(pO(nO, OO + 2), yO, EO, kO));
                break
              }
              OO = pO(nO, OO + 2)
            }
            nO[OO] == yO && (kO = this.putAction(pO(nO, OO + 1), yO, EO, kO))
          }
        return kO
      }
    }
    class fO {
      constructor(OO, yO, EO, kO) {
        this.parser = OO, this.input = yO, this.zV = kO, this.recovering = 0, this.nextStackID = 9812, this.minStackPos = 0, this.reused = [], this.stoppedAt = null, this.lastBigReductionStart = -1, this.lastBigReductionSize = 0, this.bigReductionCount = 0, this.stream = new hO(yO, kO), this.tokens = new FO(OO, this.stream), this.topTerm = OO.top[1];
        let {
          from: zO
        } = kO[0];
        this.stacks = [LO.start(this, OO.top[0], zO)], this.fragments = EO.length && this.stream.end - zO > 4 * OO.bufferLength ? new cO(EO, OO.nodeSet) : null
      }
      get parsedPos() {
        return this.minStackPos
      }
      advance() {
        let OO, yO, EO = this.stacks,
          kO = this.minStackPos,
          LO = this.stacks = [];
        if (this.bigReductionCount > 300 && 1 == EO.length) {
          let [OO] = EO;
          for (; OO.forceReduce() && OO.stack.length && OO.stack[OO.stack.length - 2] >= this.lastBigReductionStart;);
          this.bigReductionCount = this.lastBigReductionSize = 0
        }
        for (let zO = 0; zO < EO.length; zO++) {
          let nO = EO[zO];
          for (;;) {
            if (this.tokens.mainToken = null, nO.pos > kO) LO.push(nO);
            else {
              if (this.advanceStack(nO, LO, EO)) continue;
              {
                OO || (OO = [], yO = []), OO.push(nO);
                let EO = this.tokens.getMainToken(nO);
                yO.push(EO.value, EO.end)
              }
            }
            break
          }
        }
        if (!LO.length) {
          let yO = OO && function(OO) {
            let yO = null;
            for (let EO of OO) {
              let OO = EO.p.stoppedAt;
              (EO.pos == EO.p.stream.end || null != OO && EO.pos > OO) && EO.p.parser.stateFlag(EO.state, 2) && (!yO || yO.score < EO.score) && (yO = EO)
            }
            return yO
          }(OO);
          if (yO) return UO && console.log("Finish with " + this.stackID(yO)), this.stackToTree(yO);
          if (this.parser.strict) throw UO && OO && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), new SyntaxError("No parse at " + kO);
          this.recovering || (this.recovering = 5)
        }
        if (this.recovering && OO) {
          let EO = null != this.stoppedAt && OO[0].pos > this.stoppedAt ? OO[0] : this.runRecovery(OO, yO, LO);
          if (EO) return UO && console.log("Force-finish " + this.stackID(EO)), this.stackToTree(EO.forceAll())
        }
        if (this.recovering) {
          let OO = 1 == this.recovering ? 1 : 3 * this.recovering;
          if (LO.length > OO)
            for (LO.sort(((OO, yO) => yO.score - OO.score)); LO.length > OO;) LO.pop();
          LO.some((OO => OO.reducePos > kO)) && this.recovering--
        } else if (LO.length > 1) {
          OO: for (let OO = 0; OO < LO.length - 1; OO++) {
            let yO = LO[OO];
            for (let EO = OO + 1; EO < LO.length; EO++) {
              let kO = LO[EO];
              if (yO.sameState(kO) || yO.buffer.length > 500 && kO.buffer.length > 500) {
                if (!((yO.score - kO.score || yO.buffer.length - kO.buffer.length) > 0)) {
                  LO.splice(OO--, 1);
                  continue OO
                }
                LO.splice(EO--, 1)
              }
            }
          }
          LO.length > 12 && (LO.sort(((OO, yO) => yO.score - OO.score)), LO.splice(12, LO.length - 12))
        }
        this.minStackPos = LO[0].pos;
        for (let zO = 1; zO < LO.length; zO++) LO[zO].pos < this.minStackPos && (this.minStackPos = LO[zO].pos);
        return null
      }
      stopAt(OO) {
        if (null != this.stoppedAt && this.stoppedAt < OO) throw new RangeError("Can't move stoppedAt forward");
        this.stoppedAt = OO
      }
      advanceStack(OO, yO, EO) {
        let LO = OO.pos,
          {
            parser: zO
          } = this,
          nO = UO ? this.stackID(OO) + " -> " : "";
        if (null != this.stoppedAt && LO > this.stoppedAt) return OO.forceReduce() ? OO : null;
        if (this.fragments) {
          let yO = OO.curContext && OO.curContext.tracker.strict,
            EO = yO ? OO.curContext.hash : 0;
          for (let dO = this.fragments.nodeAt(LO); dO;) {
            let LO = this.parser.nodeSet.types[dO.type.id] == dO.type ? zO.getGoto(OO.state, dO.type.id) : -1;
            if (LO > -1 && dO.length && (!yO || (dO.prop(kO.g.contextHash) || 0) == EO)) return OO.useNode(dO, LO), UO && console.log(nO + this.stackID(OO) + ` (via reuse of ${zO.getName(dO.type.id)})`), !0;
            if (!(dO instanceof kO.t) || 0 == dO.children.length || dO.positions[0] > 0) break;
            let BO = dO.children[0];
            if (!(BO instanceof kO.t && 0 == dO.positions[0])) break;
            dO = BO
          }
        }
        let dO = zO.stateSlot(OO.state, 4);
        if (dO > 0) return OO.reduce(dO), UO && console.log(nO + this.stackID(OO) + ` (via always-reduce ${zO.getName(65535&dO)})`), !0;
        if (OO.stack.length >= 8400)
          for (; OO.stack.length > 6e3 && OO.forceReduce(););
        let BO = this.tokens.getActions(OO);
        for (let kO = 0; kO < BO.length;) {
          let dO = BO[kO++],
            HO = BO[kO++],
            QO = BO[kO++],
            hO = kO == BO.length || !EO,
            VO = hO ? OO : OO.split(),
            tO = this.tokens.mainToken;
          if (VO.apply(dO, HO, tO ? tO.start : VO.pos, QO), UO && console.log(nO + this.stackID(VO) + ` (via ${0==(65536&dO)?"shift":`reduce of ${zO.getName(65535&dO)}`} for ${zO.getName(HO)} @ ${LO}${VO==OO?"":", split"})`), hO) return !0;
          VO.pos > LO ? yO.push(VO) : EO.push(VO)
        }
        return !1
      }
      advanceFully(OO, yO) {
        let EO = OO.pos;
        for (;;) {
          if (!this.advanceStack(OO, null, null)) return !1;
          if (OO.pos > EO) return GO(OO, yO), !0
        }
      }
      runRecovery(OO, yO, EO) {
        let kO = null,
          LO = !1;
        for (let zO = 0; zO < OO.length; zO++) {
          let nO = OO[zO],
            dO = yO[zO << 1],
            BO = yO[1 + (zO << 1)],
            HO = UO ? this.stackID(nO) + " -> " : "";
          if (nO.deadEnd) {
            if (LO) continue;
            if (LO = !0, nO.restart(), UO && console.log(HO + this.stackID(nO) + " (restarted)"), this.advanceFully(nO, EO)) continue
          }
          let QO = nO.split(),
            hO = HO;
          for (let OO = 0; OO < 10 && QO.forceReduce(); OO++) {
            if (UO && console.log(hO + this.stackID(QO) + " (via force-reduce)"), this.advanceFully(QO, EO)) break;
            UO && (hO = this.stackID(QO) + " -> ")
          }
          for (let OO of nO.recoverByInsert(dO)) UO && console.log(HO + this.stackID(OO) + " (via recover-insert)"), this.advanceFully(OO, EO);
          this.stream.end > nO.pos ? (BO == nO.pos && (BO++, dO = 0), nO.recoverByDelete(dO, BO), UO && console.log(HO + this.stackID(nO) + ` (via recover-delete ${this.parser.getName(dO)})`), GO(nO, EO)) : (!kO || kO.score < QO.score) && (kO = QO)
        }
        return kO
      }
      stackToTree(OO) {
        return OO.close(), kO.t.build({
          buffer: dO.create(OO),
          nodeSet: this.parser.nodeSet,
          topID: this.topTerm,
          maxBufferLength: this.parser.bufferLength,
          reused: this.reused,
          start: this.zV[0].from,
          length: OO.pos - this.zV[0].from,
          minRepeatType: this.parser.minRepeatTerm
        })
      }
      stackID(OO) {
        let yO = (RO || (RO = new WeakMap)).get(OO);
        return yO || RO.set(OO, yO = String.fromCodePoint(this.nextStackID++)), yO + OO
      }
    }

    function GO(OO, yO) {
      for (let EO = 0; EO < yO.length; EO++) {
        let kO = yO[EO];
        if (kO.pos == OO.pos && kO.sameState(OO)) return void(yO[EO].score < OO.score && (yO[EO] = OO))
      }
      yO.push(OO)
    }
    class ZO {
      constructor(OO, yO, EO) {
        this.source = OO, this.flags = yO, this.disabled = EO
      }
      allows(OO) {
        return !this.disabled || 0 == this.disabled[OO]
      }
    }
    const vO = OO => OO;
    class JO extends kO.l {
      constructor(OO) {
        if (super(), this.wrappers = [], 14 != OO.version) throw new RangeError(`Parser version (${OO.version}) doesn't match runtime version (14)`);
        let yO = OO.nodeNames.split(" ");
        this.minRepeatTerm = yO.length;
        for (let kO = 0; kO < OO.repeatNodeCount; kO++) yO.push("");
        let EO = Object.keys(OO.topRules).map((yO => OO.topRules[yO][1])),
          LO = [];
        for (let kO = 0; kO < yO.length; kO++) LO.push([]);

        function zO(OO, yO, EO) {
          LO[OO].push([yO, yO.deserialize(String(EO))])
        }
        if (OO.nodeProps)
          for (let dO of OO.nodeProps) {
            let OO = dO[0];
            "string" == typeof OO && (OO = kO.g[OO]);
            for (let yO = 1; yO < dO.length;) {
              let EO = dO[yO++];
              if (EO >= 0) zO(EO, OO, dO[yO++]);
              else {
                let kO = dO[yO + -EO];
                for (let LO = -EO; LO > 0; LO--) zO(dO[yO++], OO, kO);
                yO++
              }
            }
          }
        this.nodeSet = new kO.h(yO.map(((yO, zO) => kO.i.define({
          name: zO >= this.minRepeatTerm ? void 0 : yO,
          id: zO,
          props: LO[zO],
          top: EO.indexOf(zO) > -1,
          error: 0 == zO,
          skipped: OO.skippedNodes && OO.skippedNodes.indexOf(zO) > -1
        })))), OO.propSources && (this.nodeSet = this.nodeSet.extend(...OO.propSources)), this.strict = !1, this.bufferLength = kO.b;
        let nO = BO(OO.tokenData);
        this.context = OO.context, this.specializerSpecs = OO.specialized || [], this.specialized = new Uint16Array(this.specializerSpecs.length);
        for (let kO = 0; kO < this.specializerSpecs.length; kO++) this.specialized[kO] = this.specializerSpecs[kO].term;
        this.specializers = this.specializerSpecs.map(mO), this.states = BO(OO.states, Uint32Array), this.data = BO(OO.stateData), this.goto = BO(OO.goto), this.maxTerm = OO.maxTerm, this.tokenizers = OO.tokenizers.map((OO => "number" == typeof OO ? new VO(nO, OO) : OO)), this.topRules = OO.topRules, this.dialects = OO.dialects || {}, this.dynamicPrecedences = OO.dynamicPrecedences || null, this.tokenPrecTable = OO.tokenPrec, this.termNames = OO.termNames || null, this.maxNode = this.nodeSet.types.length - 1, this.dialect = this.parseDialect(), this.top = this.topRules[Object.keys(this.topRules)[0]]
      }
      createParse(OO, yO, EO) {
        let kO = new fO(this, OO, yO, EO);
        for (let LO of this.wrappers) kO = LO(kO, OO, yO, EO);
        return kO
      }
      getGoto(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          kO = this.goto;
        if (yO >= kO[0]) return -1;
        for (let LO = kO[yO + 1];;) {
          let yO = kO[LO++],
            zO = 1 & yO,
            nO = kO[LO++];
          if (zO && EO) return nO;
          for (let EO = LO + (yO >> 1); LO < EO; LO++)
            if (kO[LO] == OO) return nO;
          if (zO) return -1
        }
      }
      hasAction(OO, yO) {
        let EO = this.data;
        for (let kO = 0; kO < 2; kO++)
          for (let LO, zO = this.stateSlot(OO, kO ? 2 : 1);; zO += 3) {
            if (65535 == (LO = EO[zO])) {
              if (1 != EO[zO + 1]) {
                if (2 == EO[zO + 1]) return pO(EO, zO + 2);
                break
              }
              LO = EO[zO = pO(EO, zO + 2)]
            }
            if (LO == yO || 0 == LO) return pO(EO, zO + 1)
          }
        return 0
      }
      stateSlot(OO, yO) {
        return this.states[6 * OO + yO]
      }
      stateFlag(OO, yO) {
        return (this.stateSlot(OO, 0) & yO) > 0
      }
      validAction(OO, yO) {
        return !!this.allActions(OO, (OO => OO == yO || null))
      }
      allActions(OO, yO) {
        let EO = this.stateSlot(OO, 4),
          kO = EO ? yO(EO) : void 0;
        for (let LO = this.stateSlot(OO, 1); null == kO; LO += 3) {
          if (65535 == this.data[LO]) {
            if (1 != this.data[LO + 1]) break;
            LO = pO(this.data, LO + 2)
          }
          kO = yO(pO(this.data, LO + 1))
        }
        return kO
      }
      nextStates(OO) {
        let yO = [];
        for (let EO = this.stateSlot(OO, 1);; EO += 3) {
          if (65535 == this.data[EO]) {
            if (1 != this.data[EO + 1]) break;
            EO = pO(this.data, EO + 2)
          }
          if (0 == (1 & this.data[EO + 2])) {
            let OO = this.data[EO + 1];
            yO.some(((yO, EO) => 1 & EO && yO == OO)) || yO.push(this.data[EO], OO)
          }
        }
        return yO
      }
      configure(OO) {
        let yO = Object.assign(Object.create(JO.prototype), this);
        if (OO.props && (yO.nodeSet = this.nodeSet.extend(...OO.props)), OO.top) {
          let EO = this.topRules[OO.top];
          if (!EO) throw new RangeError(`Invalid top rule name ${OO.top}`);
          yO.top = EO
        }
        return OO.tokenizers && (yO.tokenizers = this.tokenizers.map((yO => {
          let EO = OO.tokenizers.find((OO => OO.from == yO));
          return EO ? EO.to : yO
        }))), OO.specializers && (yO.specializers = this.specializers.slice(), yO.specializerSpecs = this.specializerSpecs.map(((EO, kO) => {
          let LO = OO.specializers.find((OO => OO.from == EO.external));
          if (!LO) return EO;
          let zO = Object.assign(Object.assign({}, EO), {
            external: LO.to
          });
          return yO.specializers[kO] = mO(zO), zO
        }))), OO.contextTracker && (yO.context = OO.contextTracker), OO.dialect && (yO.dialect = this.parseDialect(OO.dialect)), null != OO.strict && (yO.strict = OO.strict), OO.wrap && (yO.wrappers = yO.wrappers.concat(OO.wrap)), null != OO.bufferLength && (yO.bufferLength = OO.bufferLength), yO
      }
      hasWrappers() {
        return this.wrappers.length > 0
      }
      getName(OO) {
        return this.termNames ? this.termNames[OO] : String(OO <= this.maxNode && this.nodeSet.types[OO].name || OO)
      }
      get eofTerm() {
        return this.maxNode + 1
      }
      get topNode() {
        return this.nodeSet.types[this.top[1]]
      }
      dynamicPrecedence(OO) {
        let yO = this.dynamicPrecedences;
        return null == yO ? 0 : yO[OO] || 0
      }
      parseDialect(OO) {
        let yO = Object.keys(this.dialects),
          EO = yO.map((() => !1));
        if (OO)
          for (let LO of OO.split(" ")) {
            let OO = yO.indexOf(LO);
            OO >= 0 && (EO[OO] = !0)
          }
        let kO = null;
        for (let LO = 0; LO < yO.length; LO++)
          if (!EO[LO])
            for (let OO, EO = this.dialects[yO[LO]]; 65535 != (OO = this.data[EO++]);)(kO || (kO = new Uint8Array(this.maxTerm + 1)))[OO] = 1;
        return new ZO(OO, EO, kO)
      }
      static deserialize(OO) {
        return new JO(OO)
      }
    }

    function pO(OO, yO) {
      return OO[yO] | OO[yO + 1] << 16
    }

    function mO(OO) {
      if (OO.external) {
        let yO = OO.extend ? 1 : 0;
        return (EO, kO) => OO.external(EO, kO) << 1 | yO
      }
      return OO.get
    }
    var jO = EO(54469);
    const sO = [9, 10, 11, 12, 13, 32, 133, 160, 5760, 8192, 8193, 8194, 8195, 8196, 8197, 8198, 8199, 8200, 8201, 8202, 8232, 8233, 8239, 8287, 12288],
      oO = new class {
        constructor(OO) {
          this.start = OO.start, this.shift = OO.shift || vO, this.reduce = OO.reduce || vO, this.reuse = OO.reuse || vO, this.hash = OO.hash || (() => 0), this.strict = !1 !== OO.strict
        }
      }({
        start: !1,
        shift: (OO, yO) => 5 == yO || 6 == yO || 320 == yO ? OO : 321 == yO,
        strict: !1
      }),
      iO = new gO(((OO, yO) => {
        let {
          next: EO
        } = OO;
        (125 == EO || -1 == EO || yO.context) && OO.acceptToken(318)
      }), {
        contextual: !0,
        fallback: !0
      }),
      lO = new gO(((OO, yO) => {
        let EO, {
          next: kO
        } = OO;
        sO.indexOf(kO) > -1 || (47 != kO || 47 != (EO = OO.peek(1)) && 42 != EO) && (125 == kO || 59 == kO || -1 == kO || yO.context || OO.acceptToken(316))
      }), {
        contextual: !0
      }),
      TO = new gO(((OO, yO) => {
        91 != OO.next || yO.context || OO.acceptToken(317)
      }), {
        contextual: !0
      }),
      uO = new gO(((OO, yO) => {
        let {
          next: EO
        } = OO;
        if (43 == EO || 45 == EO) {
          if (OO.advance(), EO == OO.next) {
            OO.advance();
            let EO = !yO.context && yO.canShift(1);
            OO.acceptToken(EO ? 1 : 2)
          }
        } else 63 == EO && 46 == OO.peek(1) && (OO.advance(), OO.advance(), (OO.next < 48 || OO.next > 57) && OO.acceptToken(3))
      }), {
        contextual: !0
      });

    function qO(OO, yO) {
      return OO >= 65 && OO <= 90 || OO >= 97 && OO <= 122 || 95 == OO || OO >= 192 || !yO && OO >= 48 && OO <= 57
    }
    const xO = new gO(((OO, yO) => {
        if (60 != OO.next || !yO.dialectEnabled(0)) return;
        if (OO.advance(), 47 == OO.next) return;
        let EO = 0;
        for (; sO.indexOf(OO.next) > -1;) OO.advance(), EO++;
        if (qO(OO.next, !0)) {
          for (OO.advance(), EO++; qO(OO.next, !1);) OO.advance(), EO++;
          for (; sO.indexOf(OO.next) > -1;) OO.advance(), EO++;
          if (44 == OO.next) return;
          for (let yO = 0;; yO++) {
            if (7 == yO) {
              if (!qO(OO.next, !0)) return;
              break
            }
            if (OO.next != "extends".charCodeAt(yO)) break;
            OO.advance(), EO++
          }
        }
        OO.acceptToken(4, -EO)
      })),
      NO = (0, jO.h)({
        "get set async static": jO.o.modifier,
        "for while do if else switch try catch finally return throw break continue default case defer": jO.o.controlKeyword,
        "in of await yield void typeof delete instanceof as satisfies": jO.o.operatorKeyword,
        "let var const using function class extends": jO.o.definitionKeyword,
        "import export from": jO.o.moduleKeyword,
        "with debugger new": jO.o.keyword,
        TemplateString: jO.o.special(jO.o.string),
        super: jO.o.atom,
        BooleanLiteral: jO.o.bool,
        this: jO.o.self,
        null: jO.o.null,
        Star: jO.o.modifier,
        VariableName: jO.o.variableName,
        "CallExpression/VariableName TaggedTemplateExpression/VariableName": jO.o.function(jO.o.variableName),
        VariableDefinition: jO.o.definition(jO.o.variableName),
        Label: jO.o.labelName,
        PropertyName: jO.o.propertyName,
        PrivatePropertyName: jO.o.special(jO.o.propertyName),
        "CallExpression/MemberExpression/PropertyName": jO.o.function(jO.o.propertyName),
        "FunctionDeclaration/VariableDefinition": jO.o.function(jO.o.definition(jO.o.variableName)),
        "ClassDeclaration/VariableDefinition": jO.o.definition(jO.o.className),
        "NewExpression/VariableName": jO.o.className,
        PropertyDefinition: jO.o.definition(jO.o.propertyName),
        PrivatePropertyDefinition: jO.o.definition(jO.o.special(jO.o.propertyName)),
        UpdateOp: jO.o.updateOperator,
        "LineComment Hashbang": jO.o.lineComment,
        BlockComment: jO.o.blockComment,
        Number: jO.o.number,
        String: jO.o.string,
        Escape: jO.o.escape,
        ArithOp: jO.o.arithmeticOperator,
        LogicOp: jO.o.logicOperator,
        BitOp: jO.o.bitwiseOperator,
        CompareOp: jO.o.compareOperator,
        RegExp: jO.o.regexp,
        Equals: jO.o.definitionOperator,
        Arrow: jO.o.function(jO.o.punctuation),
        ": Spread": jO.o.punctuation,
        "( )": jO.o.paren,
        "[ ]": jO.o.squareBracket,
        "{ }": jO.o.brace,
        "InterpolationStart InterpolationEnd": jO.o.special(jO.o.brace),
        ".": jO.o.derefOperator,
        ", ;": jO.o.separator,
        "@": jO.o.meta,
        TypeName: jO.o.typeName,
        TypeDefinition: jO.o.definition(jO.o.typeName),
        "type enum interface implements namespace module declare": jO.o.definitionKeyword,
        "abstract global Privacy readonly override": jO.o.modifier,
        "is keyof unique infer asserts": jO.o.operatorKeyword,
        JSXAttributeValue: jO.o.attributeValue,
        JSXText: jO.o.content,
        "JSXStartTag JSXStartCloseTag JSXSelfCloseEndTag JSXEndTag": jO.o.angleBracket,
        "JSXIdentifier JSXNameSpacedName": jO.o.tagName,
        "JSXAttribute/JSXIdentifier JSXAttribute/JSXNameSpacedName": jO.o.attributeName,
        "JSXBuiltin/JSXIdentifier": jO.o.standard(jO.o.tagName)
      }),
      IO = {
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
      YO = {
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
      XO = {
        __proto__: null,
        "<": 193
      },
      aO = JO.deserialize({
        version: 14,
        states: "$F|Q%TQlOOO%[QlOOO'_QpOOP(lO`OOO*zQ!0MxO'#CiO+RO#tO'#CjO+aO&jO'#CjO+oO#@ItO'#DaO.QQlO'#DgO.bQlO'#DrO%[QlO'#DzO0fQlO'#ESOOQ!0Lf'#E['#E[O1PQ`O'#EXOOQO'#Ep'#EpOOQO'#Il'#IlO1XQ`O'#GsO1dQ`O'#EoO1iQ`O'#EoO3hQ!0MxO'#JrO6[Q!0MxO'#JsO6uQ`O'#F]O6zQ,UO'#FtOOQ!0Lf'#Ff'#FfO7VO7dO'#FfO9XQMhO'#F|O9`Q`O'#F{OOQ!0Lf'#Js'#JsOOQ!0Lb'#Jr'#JrO9eQ`O'#GwOOQ['#K_'#K_O9pQ`O'#IYO9uQ!0LrO'#IZOOQ['#J`'#J`OOQ['#I_'#I_Q`QlOOQ`QlOOO9}Q!L^O'#DvO:UQlO'#EOO:]QlO'#EQO9kQ`O'#GsO:dQMhO'#CoO:rQ`O'#EnO:}Q`O'#EyO;hQMhO'#FeO;xQ`O'#GsOOQO'#K`'#K`O;}Q`O'#K`O<]Q`O'#G{O<]Q`O'#G|O<]Q`O'#HOO9kQ`O'#HRO=SQ`O'#HUO>kQ`O'#CeO>{Q`O'#HcO?TQ`O'#HiO?TQ`O'#HkO`QlO'#HmO?TQ`O'#HoO?TQ`O'#HrO?YQ`O'#HxO?_Q!0LsO'#IOO%[QlO'#IQO?jQ!0LsO'#ISO?uQ!0LsO'#IUO9uQ!0LrO'#IWO@QQ!0MxO'#CiOASQpO'#DlQOQ`OOO%[QlO'#EQOAjQ`O'#ETO:dQMhO'#EnOAuQ`O'#EnOBQQ!bO'#FeOOQ['#Cg'#CgOOQ!0Lb'#Dq'#DqOOQ!0Lb'#Jv'#JvO%[QlO'#JvOOQO'#Jy'#JyOOQO'#Ih'#IhOCQQpO'#EgOOQ!0Lb'#Ef'#EfOOQ!0Lb'#J}'#J}OC|Q!0MSO'#EgODWQpO'#EWOOQO'#Jx'#JxODlQpO'#JyOEyQpO'#EWODWQpO'#EgPFWO&2DjO'#CbPOOO)CD})CD}OOOO'#I`'#I`OFcO#tO,59UOOQ!0Lh,59U,59UOOOO'#Ia'#IaOFqO&jO,59UOGPQ!L^O'#DcOOOO'#Ic'#IcOGWO#@ItO,59{OOQ!0Lf,59{,59{OGfQlO'#IdOGyQ`O'#JtOIxQ!fO'#JtO+}QlO'#JtOJPQ`O,5:ROJgQ`O'#EpOJtQ`O'#KTOKPQ`O'#KSOKPQ`O'#KSOKXQ`O,5;^OK^Q`O'#KROOQ!0Ln,5:^,5:^OKeQlO,5:^OMcQ!0MxO,5:fONSQ`O,5:nONmQ!0LrO'#KQONtQ`O'#KPO9eQ`O'#KPO! YQ`O'#KPO! bQ`O,5;]O! gQ`O'#KPO!#lQ!fO'#JsOOQ!0Lh'#Ci'#CiO%[QlO'#ESO!$[Q!fO,5:sOOQS'#Jz'#JzOOQO-E<j-E<jO9kQ`O,5=_O!$rQ`O,5=_O!$wQlO,5;ZO!&zQMhO'#EkO!(eQ`O,5;ZO!(jQlO'#DyO!(tQpO,5;dO!(|QpO,5;dO%[QlO,5;dOOQ['#FT'#FTOOQ['#FV'#FVO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eOOQ['#FZ'#FZO!)[QlO,5;tOOQ!0Lf,5;y,5;yOOQ!0Lf,5;z,5;zOOQ!0Lf,5;|,5;|O%[QlO'#IpO!+_Q!0LrO,5<iO%[QlO,5;eO!&zQMhO,5;eO!+|QMhO,5;eO!-nQMhO'#E^O%[QlO,5;wOOQ!0Lf,5;{,5;{O!-uQ,UO'#FjO!.rQ,UO'#KXO!.^Q,UO'#KXO!.yQ,UO'#KXOOQO'#KX'#KXO!/_Q,UO,5<SOOOW,5<`,5<`O!/pQlO'#FvOOOW'#Io'#IoO7VO7dO,5<QO!/wQ,UO'#FxOOQ!0Lf,5<Q,5<QO!0hQ$IUO'#CyOOQ!0Lh'#C}'#C}O!0{O#@ItO'#DRO!1iQMjO,5<eO!1pQ`O,5<hO!3YQ(CWO'#GXO!3jQ`O'#GYO!3oQ`O'#GYO!5_Q(CWO'#G^O!6dQpO'#GbOOQO'#Gn'#GnO!,TQMhO'#GmOOQO'#Gp'#GpO!,TQMhO'#GoO!7VQ$IUO'#JlOOQ!0Lh'#Jl'#JlO!7aQ`O'#JkO!7oQ`O'#JjO!7wQ`O'#CuOOQ!0Lh'#C{'#C{O!8YQ`O'#C}OOQ!0Lh'#DV'#DVOOQ!0Lh'#DX'#DXO!8_Q`O,5<eO1SQ`O'#DZO!,TQMhO'#GPO!,TQMhO'#GRO!8gQ`O'#GTO!8lQ`O'#GUO!3oQ`O'#G[O!,TQMhO'#GaO<]Q`O'#JkO!8qQ`O'#EqO!9`Q`O,5<gOOQ!0Lb'#Cr'#CrO!9hQ`O'#ErO!:bQpO'#EsOOQ!0Lb'#KR'#KRO!:iQ!0LrO'#KaO9uQ!0LrO,5=cO`QlO,5>tOOQ['#Jh'#JhOOQ[,5>u,5>uOOQ[-E<]-E<]O!<hQ!0MxO,5:bO!:]QpO,5:`O!?RQ!0MxO,5:jO%[QlO,5:jO!AiQ!0MxO,5:lOOQO,5@z,5@zO!BYQMhO,5=_O!BhQ!0LrO'#JiO9`Q`O'#JiO!ByQ!0LrO,59ZO!CUQpO,59ZO!C^QMhO,59ZO:dQMhO,59ZO!CiQ`O,5;ZO!CqQ`O'#HbO!DVQ`O'#KdO%[QlO,5;}O!:]QpO,5<PO!D_Q`O,5=zO!DdQ`O,5=zO!DiQ`O,5=zO!DwQ`O,5=zO9uQ!0LrO,5=zO<]Q`O,5=jOOQO'#Cy'#CyO!EOQpO,5=gO!EWQMhO,5=hO!EcQ`O,5=jO!EhQ!bO,5=mO!EpQ`O'#K`O?YQ`O'#HWO9kQ`O'#HYO!EuQ`O'#HYO:dQMhO'#H[O!EzQ`O'#H[OOQ[,5=p,5=pO!FPQ`O'#H]O!FbQ`O'#CoO!FgQ`O,59PO!FqQ`O,59PO!HvQlO,59POOQ[,59P,59PO!IWQ!0LrO,59PO%[QlO,59PO!KcQlO'#HeOOQ['#Hf'#HfOOQ['#Hg'#HgO`QlO,5=}O!KyQ`O,5=}O`QlO,5>TO`QlO,5>VO!LOQ`O,5>XO`QlO,5>ZO!LTQ`O,5>^O!LYQlO,5>dOOQ[,5>j,5>jO%[QlO,5>jO9uQ!0LrO,5>lOOQ[,5>n,5>nO#!dQ`O,5>nOOQ[,5>p,5>pO#!dQ`O,5>pOOQ[,5>r,5>rO##QQpO'#D_O%[QlO'#JvO##sQpO'#JvO##}QpO'#DmO#$`QpO'#DmO#&qQlO'#DmO#&xQ`O'#JuO#'QQ`O,5:WO#'VQ`O'#EtO#'eQ`O'#KUO#'mQ`O,5;_O#'rQpO'#DmO#(PQpO'#EVOOQ!0Lf,5:o,5:oO%[QlO,5:oO#(WQ`O,5:oO?YQ`O,5;YO!CUQpO,5;YO!C^QMhO,5;YO:dQMhO,5;YO#(`Q`O,5@bO#(eQ07dO,5:sOOQO-E<f-E<fO#)kQ!0MSO,5;RODWQpO,5:rO#)uQpO,5:rODWQpO,5;RO!ByQ!0LrO,5:rOOQ!0Lb'#Ej'#EjOOQO,5;R,5;RO%[QlO,5;RO#*SQ!0LrO,5;RO#*_Q!0LrO,5;RO!CUQpO,5:rOOQO,5;X,5;XO#*mQ!0LrO,5;RPOOO'#I^'#I^P#+RO&2DjO,58|POOO,58|,58|OOOO-E<^-E<^OOQ!0Lh1G.p1G.pOOOO-E<_-E<_OOOO,59},59}O#+^Q!bO,59}OOOO-E<a-E<aOOQ!0Lf1G/g1G/gO#+cQ!fO,5?OO+}QlO,5?OOOQO,5?U,5?UO#+mQlO'#IdOOQO-E<b-E<bO#+zQ`O,5@`O#,SQ!fO,5@`O#,ZQ`O,5@nOOQ!0Lf1G/m1G/mO%[QlO,5@oO#,cQ`O'#IjOOQO-E<h-E<hO#,ZQ`O,5@nOOQ!0Lb1G0x1G0xOOQ!0Ln1G/x1G/xOOQ!0Ln1G0Y1G0YO%[QlO,5@lO#,wQ!0LrO,5@lO#-YQ!0LrO,5@lO#-aQ`O,5@kO9eQ`O,5@kO#-iQ`O,5@kO#-wQ`O'#ImO#-aQ`O,5@kOOQ!0Lb1G0w1G0wO!(tQpO,5:uO!)PQpO,5:uOOQS,5:w,5:wO#.iQdO,5:wO#.qQMhO1G2yO9kQ`O1G2yOOQ!0Lf1G0u1G0uO#/PQ!0MxO1G0uO#0UQ!0MvO,5;VOOQ!0Lh'#GW'#GWO#0rQ!0MzO'#JlO!$wQlO1G0uO#2}Q!fO'#JwO%[QlO'#JwO#3XQ`O,5:eOOQ!0Lh'#D_'#D_OOQ!0Lf1G1O1G1OO%[QlO1G1OOOQ!0Lf1G1f1G1fO#3^Q`O1G1OO#5rQ!0MxO1G1PO#5yQ!0MxO1G1PO#8aQ!0MxO1G1PO#8hQ!0MxO1G1PO#;OQ!0MxO1G1PO#=fQ!0MxO1G1PO#=mQ!0MxO1G1PO#=tQ!0MxO1G1PO#@[Q!0MxO1G1PO#@cQ!0MxO1G1PO#BpQ?MtO'#CiO#DkQ?MtO1G1`O#DrQ?MtO'#JsO#EVQ!0MxO,5?[OOQ!0Lb-E<n-E<nO#GdQ!0MxO1G1PO#HaQ!0MzO1G1POOQ!0Lf1G1P1G1PO#IdQMjO'#J|O#InQ`O,5:xO#IsQ!0MxO1G1cO#JgQ,UO,5<WO#JoQ,UO,5<XO#JwQ,UO'#FoO#K`Q`O'#FnOOQO'#KY'#KYOOQO'#In'#InO#KeQ,UO1G1nOOQ!0Lf1G1n1G1nOOOW1G1y1G1yO#KvQ?MtO'#JrO#LQQ`O,5<bO!)[QlO,5<bOOOW-E<m-E<mOOQ!0Lf1G1l1G1lO#LVQpO'#KXOOQ!0Lf,5<d,5<dO#L_QpO,5<dO#LdQMhO'#DTOOOO'#Ib'#IbO#LkO#@ItO,59mOOQ!0Lh,59m,59mO%[QlO1G2PO!8lQ`O'#IrO#LvQ`O,5<zOOQ!0Lh,5<w,5<wO!,TQMhO'#IuO#MdQMjO,5=XO!,TQMhO'#IwO#NVQMjO,5=ZO!&zQMhO,5=]OOQO1G2S1G2SO#NaQ!dO'#CrO#NtQ(CWO'#ErO$ |QpO'#GbO$!dQ!dO,5<sO$!kQ`O'#K[O9eQ`O'#K[O$!yQ`O,5<uO$#aQ!dO'#C{O!,TQMhO,5<tO$#kQ`O'#GZO$$PQ`O,5<tO$$UQ!dO'#GWO$$cQ!dO'#K]O$$mQ`O'#K]O!&zQMhO'#K]O$$rQ`O,5<xO$$wQlO'#JvO$%RQpO'#GcO#$`QpO'#GcO$%dQ`O'#GgO!3oQ`O'#GkO$%iQ!0LrO'#ItO$%tQpO,5<|OOQ!0Lp,5<|,5<|O$%{QpO'#GcO$&YQpO'#GdO$&kQpO'#GdO$&pQMjO,5=XO$'QQMjO,5=ZOOQ!0Lh,5=^,5=^O!,TQMhO,5@VO!,TQMhO,5@VO$'bQ`O'#IyO$'vQ`O,5@UO$(OQ`O,59aOOQ!0Lh,59i,59iO$(TQ`O,5@VO$)TQ$IYO,59uOOQ!0Lh'#Jp'#JpO$)vQMjO,5<kO$*iQMjO,5<mO@zQ`O,5<oOOQ!0Lh,5<p,5<pO$*sQ`O,5<vO$*xQMjO,5<{O$+YQ`O'#KPO!$wQlO1G2RO$+_Q`O1G2RO9eQ`O'#KSO9eQ`O'#EtO%[QlO'#EtO9eQ`O'#I{O$+dQ!0LrO,5@{OOQ[1G2}1G2}OOQ[1G4`1G4`OOQ!0Lf1G/|1G/|OOQ!0Lf1G/z1G/zO$-fQ!0MxO1G0UOOQ[1G2y1G2yO!&zQMhO1G2yO%[QlO1G2yO#.tQ`O1G2yO$/jQMhO'#EkOOQ!0Lb,5@T,5@TO$/wQ!0LrO,5@TOOQ[1G.u1G.uO!ByQ!0LrO1G.uO!CUQpO1G.uO!C^QMhO1G.uO$0YQ`O1G0uO$0_Q`O'#CiO$0jQ`O'#KeO$0rQ`O,5=|O$0wQ`O'#KeO$0|Q`O'#KeO$1[Q`O'#JRO$1jQ`O,5AOO$1rQ!fO1G1iOOQ!0Lf1G1k1G1kO9kQ`O1G3fO@zQ`O1G3fO$1yQ`O1G3fO$2OQ`O1G3fO!DiQ`O1G3fO9uQ!0LrO1G3fOOQ[1G3f1G3fO!EcQ`O1G3UO!&zQMhO1G3RO$2TQ`O1G3ROOQ[1G3S1G3SO!&zQMhO1G3SO$2YQ`O1G3SO$2bQpO'#HQOOQ[1G3U1G3UO!6_QpO'#I}O!EhQ!bO1G3XOOQ[1G3X1G3XOOQ[,5=r,5=rO$2jQMhO,5=tO9kQ`O,5=tO$%dQ`O,5=vO9`Q`O,5=vO!CUQpO,5=vO!C^QMhO,5=vO:dQMhO,5=vO$2xQ`O'#KcO$3TQ`O,5=wOOQ[1G.k1G.kO$3YQ!0LrO1G.kO@zQ`O1G.kO$3eQ`O1G.kO9uQ!0LrO1G.kO$5mQ!fO,5AQO$5zQ`O,5AQO9eQ`O,5AQO$6VQlO,5>PO$6^Q`O,5>POOQ[1G3i1G3iO`QlO1G3iOOQ[1G3o1G3oOOQ[1G3q1G3qO?TQ`O1G3sO$6cQlO1G3uO$:gQlO'#HtOOQ[1G3x1G3xO$:tQ`O'#HzO?YQ`O'#H|OOQ[1G4O1G4OO$:|QlO1G4OO9uQ!0LrO1G4UOOQ[1G4W1G4WOOQ!0Lb'#G_'#G_O9uQ!0LrO1G4YO9uQ!0LrO1G4[O$?TQ`O,5@bO!)[QlO,5;`O9eQ`O,5;`O?YQ`O,5:XO!)[QlO,5:XO!CUQpO,5:XO$?YQ?MtO,5:XOOQO,5;`,5;`O$?dQpO'#IeO$?zQ`O,5@aOOQ!0Lf1G/r1G/rO$@SQpO'#IkO$@^Q`O,5@pOOQ!0Lb1G0y1G0yO#$`QpO,5:XOOQO'#Ig'#IgO$@fQpO,5:qOOQ!0Ln,5:q,5:qO#(ZQ`O1G0ZOOQ!0Lf1G0Z1G0ZO%[QlO1G0ZOOQ!0Lf1G0t1G0tO?YQ`O1G0tO!CUQpO1G0tO!C^QMhO1G0tOOQ!0Lb1G5|1G5|O!ByQ!0LrO1G0^OOQO1G0m1G0mO%[QlO1G0mO$@mQ!0LrO1G0mO$@xQ!0LrO1G0mO!CUQpO1G0^ODWQpO1G0^O$AWQ!0LrO1G0mOOQO1G0^1G0^O$AlQ!0MxO1G0mPOOO-E<[-E<[POOO1G.h1G.hOOOO1G/i1G/iO$AvQ!bO,5<iO$BOQ!fO1G4jOOQO1G4p1G4pO%[QlO,5?OO$BYQ`O1G5zO$BbQ`O1G6YO$BjQ!fO1G6ZO9eQ`O,5?UO$BtQ!0MxO1G6WO%[QlO1G6WO$CUQ!0LrO1G6WO$CgQ`O1G6VO$CgQ`O1G6VO9eQ`O1G6VO$CoQ`O,5?XO9eQ`O,5?XOOQO,5?X,5?XO$DTQ`O,5?XO$+YQ`O,5?XOOQO-E<k-E<kOOQS1G0a1G0aOOQS1G0c1G0cO#.lQ`O1G0cOOQ[7+(e7+(eO!&zQMhO7+(eO%[QlO7+(eO$DcQ`O7+(eO$DnQMhO7+(eO$D|Q!0MzO,5=XO$GXQ!0MzO,5=ZO$IdQ!0MzO,5=XO$KuQ!0MzO,5=ZO$NWQ!0MzO,59uO%!]Q!0MzO,5<kO%$hQ!0MzO,5<mO%&sQ!0MzO,5<{OOQ!0Lf7+&a7+&aO%)UQ!0MxO7+&aO%)xQlO'#IfO%*VQ`O,5@cO%*_Q!fO,5@cOOQ!0Lf1G0P1G0PO%*iQ`O7+&jOOQ!0Lf7+&j7+&jO%*nQ?MtO,5:fO%[QlO7+&zO%*xQ?MtO,5:bO%+VQ?MtO,5:jO%+aQ?MtO,5:lO%+kQMhO'#IiO%+uQ`O,5@hOOQ!0Lh1G0d1G0dOOQO1G1r1G1rOOQO1G1s1G1sO%+}Q!jO,5<ZO!)[QlO,5<YOOQO-E<l-E<lOOQ!0Lf7+'Y7+'YOOOW7+'e7+'eOOOW1G1|1G1|O%,YQ`O1G1|OOQ!0Lf1G2O1G2OOOOO,59o,59oO%,_Q!dO,59oOOOO-E<`-E<`OOQ!0Lh1G/X1G/XO%,fQ!0MxO7+'kOOQ!0Lh,5?^,5?^O%-YQMhO1G2fP%-aQ`O'#IrPOQ!0Lh-E<p-E<pO%-}QMjO,5?aOOQ!0Lh-E<s-E<sO%.pQMjO,5?cOOQ!0Lh-E<u-E<uO%.zQ!dO1G2wO%/RQ!dO'#CrO%/iQMhO'#KSO$$wQlO'#JvOOQ!0Lh1G2_1G2_O%/sQ`O'#IqO%0[Q`O,5@vO%0[Q`O,5@vO%0dQ`O,5@vO%0oQ`O,5@vOOQO1G2a1G2aO%0}QMjO1G2`O$+YQ`O'#K[O!,TQMhO1G2`O%1_Q(CWO'#IsO%1lQ`O,5@wO!&zQMhO,5@wO%1tQ!dO,5@wOOQ!0Lh1G2d1G2dO%4UQ!fO'#CiO%4`Q`O,5=POOQ!0Lb,5<},5<}O%4hQpO,5<}OOQ!0Lb,5=O,5=OOCwQ`O,5<}O%4sQpO,5<}OOQ!0Lb,5=R,5=RO$+YQ`O,5=VOOQO,5?`,5?`OOQO-E<r-E<rOOQ!0Lp1G2h1G2hO#$`QpO,5<}O$$wQlO,5=PO%5RQ`O,5=OO%5^QpO,5=OO!,TQMhO'#IuO%6WQMjO1G2sO!,TQMhO'#IwO%6yQMjO1G2uO%7TQMjO1G5qO%7_QMjO1G5qOOQO,5?e,5?eOOQO-E<w-E<wOOQO1G.{1G.{O!,TQMhO1G5qO!,TQMhO1G5qO!:]QpO,59wO%[QlO,59wOOQ!0Lh,5<j,5<jO%7lQ`O1G2ZO!,TQMhO1G2bO%7qQ!0MxO7+'mOOQ!0Lf7+'m7+'mO!$wQlO7+'mO%8eQ`O,5;`OOQ!0Lb,5?g,5?gOOQ!0Lb-E<y-E<yO%8jQ!dO'#K^O#(ZQ`O7+(eO4UQ!fO7+(eO$DfQ`O7+(eO%8tQ!0MvO'#CiO%9XQ!0MvO,5=SO%9lQ`O,5=SO%9tQ`O,5=SOOQ!0Lb1G5o1G5oOOQ[7+$a7+$aO!ByQ!0LrO7+$aO!CUQpO7+$aO!$wQlO7+&aO%9yQ`O'#JQO%:bQ`O,5APOOQO1G3h1G3hO9kQ`O,5APO%:bQ`O,5APO%:jQ`O,5APOOQO,5?m,5?mOOQO-E=P-E=POOQ!0Lf7+'T7+'TO%:oQ`O7+)QO9uQ!0LrO7+)QO9kQ`O7+)QO@zQ`O7+)QO%:tQ`O7+)QOOQ[7+)Q7+)QOOQ[7+(p7+(pO%:yQ!0MvO7+(mO!&zQMhO7+(mO!E^Q`O7+(nOOQ[7+(n7+(nO!&zQMhO7+(nO%;TQ`O'#KbO%;`Q`O,5=lOOQO,5?i,5?iOOQO-E<{-E<{OOQ[7+(s7+(sO%<rQpO'#HZOOQ[1G3`1G3`O!&zQMhO1G3`O%[QlO1G3`O%<yQ`O1G3`O%=UQMhO1G3`O9uQ!0LrO1G3bO$%dQ`O1G3bO9`Q`O1G3bO!CUQpO1G3bO!C^QMhO1G3bO%=dQ`O'#JPO%=xQ`O,5@}O%>QQpO,5@}OOQ!0Lb1G3c1G3cOOQ[7+$V7+$VO@zQ`O7+$VO9uQ!0LrO7+$VO%>]Q`O7+$VO%[QlO1G6lO%[QlO1G6mO%>bQ!0LrO1G6lO%>lQlO1G3kO%>sQ`O1G3kO%>xQlO1G3kOOQ[7+)T7+)TO9uQ!0LrO7+)_O`QlO7+)aOOQ['#Kh'#KhOOQ['#JS'#JSO%?PQlO,5>`OOQ[,5>`,5>`O%[QlO'#HuO%?^Q`O'#HwOOQ[,5>f,5>fO9eQ`O,5>fOOQ[,5>h,5>hOOQ[7+)j7+)jOOQ[7+)p7+)pOOQ[7+)t7+)tOOQ[7+)v7+)vO%?cQpO1G5|O%?}Q?MtO1G0zO%@XQ`O1G0zOOQO1G/s1G/sO%@dQ?MtO1G/sO?YQ`O1G/sO!)[QlO'#DmOOQO,5?P,5?POOQO-E<c-E<cOOQO,5?V,5?VOOQO-E<i-E<iO!CUQpO1G/sOOQO-E<e-E<eOOQ!0Ln1G0]1G0]OOQ!0Lf7+%u7+%uO#(ZQ`O7+%uOOQ!0Lf7+&`7+&`O?YQ`O7+&`O!CUQpO7+&`OOQO7+%x7+%xO$AlQ!0MxO7+&XOOQO7+&X7+&XO%[QlO7+&XO%@nQ!0LrO7+&XO!ByQ!0LrO7+%xO!CUQpO7+%xO%@yQ!0LrO7+&XO%AXQ!0MxO7++rO%[QlO7++rO%AiQ`O7++qO%AiQ`O7++qOOQO1G4s1G4sO9eQ`O1G4sO%AqQ`O1G4sOOQS7+%}7+%}O#(ZQ`O<<LPO4UQ!fO<<LPO%BPQ`O<<LPOOQ[<<LP<<LPO!&zQMhO<<LPO%[QlO<<LPO%BXQ`O<<LPO%BdQ!0MzO,5?aO%DoQ!0MzO,5?cO%FzQ!0MzO1G2`O%I]Q!0MzO1G2sO%KhQ!0MzO1G2uO%MsQ!fO,5?QO%[QlO,5?QOOQO-E<d-E<dO%M}Q`O1G5}OOQ!0Lf<<JU<<JUO%NVQ?MtO1G0uO&!^Q?MtO1G1PO&!eQ?MtO1G1PO&$fQ?MtO1G1PO&$mQ?MtO1G1PO&&nQ?MtO1G1PO&(oQ?MtO1G1PO&(vQ?MtO1G1PO&(}Q?MtO1G1PO&+OQ?MtO1G1PO&+VQ?MtO1G1PO&+^Q!0MxO<<JfO&-UQ?MtO1G1PO&.RQ?MvO1G1PO&/UQ?MvO'#JlO&1[Q?MtO1G1cO&1iQ?MtO1G0UO&1sQMjO,5?TOOQO-E<g-E<gO!)[QlO'#FqOOQO'#KZ'#KZOOQO1G1u1G1uO&1}Q`O1G1tO&2SQ?MtO,5?[OOOW7+'h7+'hOOOO1G/Z1G/ZO&2^Q!dO1G4xOOQ!0Lh7+(Q7+(QP!&zQMhO,5?^O!,TQMhO7+(cO&2eQ`O,5?]O9eQ`O,5?]O$+YQ`O,5?]OOQO-E<o-E<oO&2sQ`O1G6bO&2sQ`O1G6bO&2{Q`O1G6bO&3WQMjO7+'zO&3hQ!dO,5?_O&3rQ`O,5?_O!&zQMhO,5?_OOQO-E<q-E<qO&3wQ!dO1G6cO&4RQ`O1G6cO&4ZQ`O1G2kO!&zQMhO1G2kOOQ!0Lb1G2i1G2iOOQ!0Lb1G2j1G2jO%4hQpO1G2iO!CUQpO1G2iOCwQ`O1G2iOOQ!0Lb1G2q1G2qO&4`QpO1G2iO&4nQ`O1G2kO$+YQ`O1G2jOCwQ`O1G2jO$$wQlO1G2kO&4vQ`O1G2jO&5jQMjO,5?aOOQ!0Lh-E<t-E<tO&6]QMjO,5?cOOQ!0Lh-E<v-E<vO!,TQMhO7++]O&6gQMjO7++]O&6qQMjO7++]OOQ!0Lh1G/c1G/cO&7OQ`O1G/cOOQ!0Lh7+'u7+'uO&7TQMjO7+'|O&7eQ!0MxO<<KXOOQ!0Lf<<KX<<KXO&8XQ`O1G0zO!&zQMhO'#IzO&8^Q`O,5@xO&:`Q!fO<<LPO!&zQMhO1G2nO&:gQ!0LrO1G2nOOQ[<<G{<<G{O!ByQ!0LrO<<G{O&:xQ!0MxO<<I{OOQ!0Lf<<I{<<I{OOQO,5?l,5?lO&;lQ`O,5?lO&;qQ`O,5?lOOQO-E=O-E=OO&<PQ`O1G6kO&<PQ`O1G6kO9kQ`O1G6kO@zQ`O<<LlOOQ[<<Ll<<LlO&<XQ`O<<LlO9uQ!0LrO<<LlO9kQ`O<<LlOOQ[<<LX<<LXO%:yQ!0MvO<<LXOOQ[<<LY<<LYO!E^Q`O<<LYO&<^QpO'#I|O&<iQ`O,5@|O!)[QlO,5@|OOQ[1G3W1G3WOOQO'#JO'#JOO9uQ!0LrO'#JOO&<qQpO,5=uOOQ[,5=u,5=uO&<xQpO'#EgO&=PQpO'#GeO&=UQ`O7+(zO&=ZQ`O7+(zOOQ[7+(z7+(zO!&zQMhO7+(zO%[QlO7+(zO&=cQ`O7+(zOOQ[7+(|7+(|O9uQ!0LrO7+(|O$%dQ`O7+(|O9`Q`O7+(|O!CUQpO7+(|O&=nQ`O,5?kOOQO-E<}-E<}OOQO'#H^'#H^O&=yQ`O1G6iO9uQ!0LrO<<GqOOQ[<<Gq<<GqO@zQ`O<<GqO&>RQ`O7+,WO&>WQ`O7+,XO%[QlO7+,WO%[QlO7+,XOOQ[7+)V7+)VO&>]Q`O7+)VO&>bQlO7+)VO&>iQ`O7+)VOOQ[<<Ly<<LyOOQ[<<L{<<L{OOQ[-E=Q-E=QOOQ[1G3z1G3zO&>nQ`O,5>aOOQ[,5>c,5>cO&>sQ`O1G4QO9eQ`O7+&fO!)[QlO7+&fOOQO7+%_7+%_O&>xQ?MtO1G6ZO?YQ`O7+%_OOQ!0Lf<<Ia<<IaOOQ!0Lf<<Iz<<IzO?YQ`O<<IzOOQO<<Is<<IsO$AlQ!0MxO<<IsO%[QlO<<IsOOQO<<Id<<IdO!ByQ!0LrO<<IdO&?SQ!0LrO<<IsO&?_Q!0MxO<= ^O&?oQ`O<= ]OOQO7+*_7+*_O9eQ`O7+*_OOQ[ANAkANAkO&?wQ!fOANAkO!&zQMhOANAkO#(ZQ`OANAkO4UQ!fOANAkO&@OQ`OANAkO%[QlOANAkO&@WQ!0MzO7+'zO&BiQ!0MzO,5?aO&DtQ!0MzO,5?cO&GPQ!0MzO7+'|O&IbQ!fO1G4lO&IlQ?MtO7+&aO&KpQ?MvO,5=XO&MwQ?MvO,5=ZO&NXQ?MvO,5=XO&NiQ?MvO,5=ZO&NyQ?MvO,59uO'#PQ?MvO,5<kO'%SQ?MvO,5<mO''hQ?MvO,5<{O')^Q?MtO7+'kO')kQ?MtO7+'mO')xQ`O,5<]OOQO7+'`7+'`OOQ!0Lh7+*d7+*dO')}QMjO<<K}OOQO1G4w1G4wO'*UQ`O1G4wO'*aQ`O1G4wO'*oQ`O7++|O'*oQ`O7++|O!&zQMhO1G4yO'*wQ!dO1G4yO'+RQ`O7++}O'+ZQ`O7+(VO'+fQ!dO7+(VOOQ!0Lb7+(T7+(TOOQ!0Lb7+(U7+(UO!CUQpO7+(TOCwQ`O7+(TO'+pQ`O7+(VO!&zQMhO7+(VO$+YQ`O7+(UO'+uQ`O7+(VOCwQ`O7+(UO'+}QMjO<<NwO!,TQMhO<<NwOOQ!0Lh7+$}7+$}O',XQ!dO,5?fOOQO-E<x-E<xO',cQ!0MvO7+(YO!&zQMhO7+(YOOQ[AN=gAN=gO9kQ`O1G5WOOQO1G5W1G5WO',sQ`O1G5WO',xQ`O7+,VO',xQ`O7+,VO9uQ!0LrOANBWO@zQ`OANBWOOQ[ANBWANBWO'-QQ`OANBWOOQ[ANAsANAsOOQ[ANAtANAtO'-VQ`O,5?hOOQO-E<z-E<zO'-bQ?MtO1G6hOOQO,5?j,5?jOOQO-E<|-E<|OOQ[1G3a1G3aO'-lQ`O,5=POOQ[<<Lf<<LfO!&zQMhO<<LfO&=UQ`O<<LfO'-qQ`O<<LfO%[QlO<<LfOOQ[<<Lh<<LhO9uQ!0LrO<<LhO$%dQ`O<<LhO9`Q`O<<LhO'-yQpO1G5VO'.UQ`O7+,TOOQ[AN=]AN=]O9uQ!0LrOAN=]OOQ[<= r<= rOOQ[<= s<= sO'.^Q`O<= rO'.cQ`O<= sOOQ[<<Lq<<LqO'.hQ`O<<LqO'.mQlO<<LqOOQ[1G3{1G3{O?YQ`O7+)lO'.tQ`O<<JQO'/PQ?MtO<<JQOOQO<<Hy<<HyOOQ!0LfAN?fAN?fOOQOAN?_AN?_O$AlQ!0MxOAN?_OOQOAN?OAN?OO%[QlOAN?_OOQO<<My<<MyOOQ[G27VG27VO!&zQMhOG27VO#(ZQ`OG27VO'/ZQ!fOG27VO4UQ!fOG27VO'/bQ`OG27VO'/jQ?MtO<<JfO'/wQ?MvO1G2`O'1mQ?MvO,5?aO'3pQ?MvO,5?cO'5sQ?MvO1G2sO'7vQ?MvO1G2uO'9yQ?MtO<<KXO':WQ?MtO<<I{OOQO1G1w1G1wO!,TQMhOANAiOOQO7+*c7+*cO':eQ`O7+*cO':pQ`O<= hO':xQ!dO7+*eOOQ!0Lb<<Kq<<KqO$+YQ`O<<KqOCwQ`O<<KqO';SQ`O<<KqO!&zQMhO<<KqOOQ!0Lb<<Ko<<KoO!CUQpO<<KoO';_Q!dO<<KqOOQ!0Lb<<Kp<<KpO';iQ`O<<KqO!&zQMhO<<KqO$+YQ`O<<KpO';nQMjOANDcO';xQ!0MvO<<KtOOQO7+*r7+*rO9kQ`O7+*rO'<YQ`O<= qOOQ[G27rG27rO9uQ!0LrOG27rO@zQ`OG27rO!)[QlO1G5SO'<bQ`O7+,SO'<jQ`O1G2kO&=UQ`OANBQOOQ[ANBQANBQO!&zQMhOANBQO'<oQ`OANBQOOQ[ANBSANBSO9uQ!0LrOANBSO$%dQ`OANBSOOQO'#H_'#H_OOQO7+*q7+*qOOQ[G22wG22wOOQ[ANE^ANE^OOQ[ANE_ANE_OOQ[ANB]ANB]O'<wQ`OANB]OOQ[<<MW<<MWO!)[QlOAN?lOOQOG24yG24yO$AlQ!0MxOG24yO#(ZQ`OLD,qOOQ[LD,qLD,qO!&zQMhOLD,qO'<|Q!fOLD,qO'=TQ?MvO7+'zO'>yQ?MvO,5?aO'@|Q?MvO,5?cO'CPQ?MvO7+'|O'DuQMjOG27TOOQO<<M}<<M}OOQ!0LbANA]ANA]O$+YQ`OANA]OCwQ`OANA]O'EVQ!dOANA]OOQ!0LbANAZANAZO'E^Q`OANA]O!&zQMhOANA]O'EiQ!dOANA]OOQ!0LbANA[ANA[OOQO<<N^<<N^OOQ[LD-^LD-^O9uQ!0LrOLD-^O'EsQ?MtO7+*nOOQO'#Gf'#GfOOQ[G27lG27lO&=UQ`OG27lO!&zQMhOG27lOOQ[G27nG27nO9uQ!0LrOG27nOOQ[G27wG27wO'E}Q?MtOG25WOOQOLD*eLD*eOOQ[!$(!]!$(!]O#(ZQ`O!$(!]O!&zQMhO!$(!]O'FXQ!0MzOG27TOOQ!0LbG26wG26wO$+YQ`OG26wO'HjQ`OG26wOCwQ`OG26wO'HuQ!dOG26wO!&zQMhOG26wOOQ[!$(!x!$(!xOOQ[LD-WLD-WO&=UQ`OLD-WOOQ[LD-YLD-YOOQ[!)9Ew!)9EwO#(ZQ`O!)9EwOOQ!0LbLD,cLD,cO$+YQ`OLD,cOCwQ`OLD,cO'H|Q`OLD,cO'IXQ!dOLD,cOOQ[!$(!r!$(!rOOQ[!.K;c!.K;cO'I`Q?MvOG27TOOQ!0Lb!$( }!$( }O$+YQ`O!$( }OCwQ`O!$( }O'KUQ`O!$( }OOQ!0Lb!)9Ei!)9EiO$+YQ`O!)9EiOCwQ`O!)9EiOOQ!0Lb!.K;T!.K;TO$+YQ`O!.K;TOOQ!0Lb!4/0o!4/0oO!)[QlO'#DzO1PQ`O'#EXO'KaQ!fO'#JrO'KhQ!L^O'#DvO'KoQlO'#EOO'KvQ!fO'#CiO'N^Q!fO'#CiO!)[QlO'#EQO'NnQlO,5;ZO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO'#IpO(!qQ`O,5<iO!)[QlO,5;eO(!yQMhO,5;eO($dQMhO,5;eO!)[QlO,5;wO!&zQMhO'#GmO(!yQMhO'#GmO!&zQMhO'#GoO(!yQMhO'#GoO1SQ`O'#DZO1SQ`O'#DZO!&zQMhO'#GPO(!yQMhO'#GPO!&zQMhO'#GRO(!yQMhO'#GRO!&zQMhO'#GaO(!yQMhO'#GaO!)[QlO,5:jO($kQpO'#D_O($uQpO'#JvO!)[QlO,5@oO'NnQlO1G0uO(%PQ?MtO'#CiO!)[QlO1G2PO!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO(%ZQ!dO'#CrO!&zQMhO,5<tO(!yQMhO,5<tO'NnQlO1G2RO!)[QlO7+&zO!&zQMhO1G2`O(!yQMhO1G2`O!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO!&zQMhO1G2bO(!yQMhO1G2bO'NnQlO7+'mO'NnQlO7+&aO!&zQMhOANAiO(!yQMhOANAiO(%nQ`O'#EoO(%sQ`O'#EoO(%{Q`O'#F]O(&QQ`O'#EyO(&VQ`O'#KTO(&bQ`O'#KRO(&mQ`O,5;ZO(&rQMjO,5<eO(&yQ`O'#GYO('OQ`O'#GYO('TQ`O,5<eO(']Q`O,5<gO('eQ`O,5;ZO('mQ?MtO1G1`O('tQ`O,5<tO('yQ`O,5<tO((OQ`O,5<vO((TQ`O,5<vO((YQ`O1G2RO((_Q`O1G0uO((dQMjO<<K}O((kQMjO<<K}O((rQMhO'#F|O9`Q`O'#F{OAuQ`O'#EnO!)[QlO,5;tO!3oQ`O'#GYO!3oQ`O'#GYO!3oQ`O'#G[O!3oQ`O'#G[O!,TQMhO7+(cO!,TQMhO7+(cO%.zQ!dO1G2wO%.zQ!dO1G2wO!&zQMhO,5=]O!&zQMhO,5=]",
        stateData: "()x~O'|OS'}OSTOS(ORQ~OPYOQYOSfOY!VOaqOdzOeyOl!POpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!uwO!xxO!|]O$W|O$niO%h}O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO&W!WO&^!XO&`!YO&b!ZO&d![O&g!]O&m!^O&s!_O&u!`O&w!aO&y!bO&{!cO(TSO(VTO(YUO(aVO(o[O~OWtO~P`OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa!wOs!nO!S!oO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!xO#W!pO#X!pO#[!zO#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O(O!{O~OP]XR]X[]Xa]Xj]Xr]X!Q]X!S]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X'z]X(a]X(r]X(y]X(z]X~O!g%RX~P(qO_!}O(V#PO(W!}O(X#PO~O_#QO(X#PO(Y#PO(Z#QO~Ox#SO!U#TO(b#TO(c#VO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T<ZO(VTO(YUO(aVO(o[O~O![#ZO!]#WO!Y(hP!Y(vP~P+}O!^#cO~P`OPYOQYOSfOd!jOe!iOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(VTO(YUO(aVO(o[O~Op#mO![#iO!|]O#i#lO#j#iO(T<[O!k(sP~P.iO!l#oO(T#nO~O!x#sO!|]O%h#tO~O#k#uO~O!g#vO#k#uO~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!]$_O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa(fX'z(fX'w(fX!k(fX!Y(fX!_(fX%i(fX!g(fX~P1qO#S$dO#`$eO$Q$eOP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX!_(gX%i(gX~Oa(gX'z(gX'w(gX!Y(gX!k(gXv(gX!g(gX~P4UO#`$eO~O$]$hO$_$gO$f$mO~OSfO!_$nO$i$oO$k$qO~Oh%VOj%dOk%dOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T$sO(VTO(YUO(a$uO(y$}O(z%POg(^P~Ol%[O~P7eO!l%eO~O!S%hO!_%iO(T%gO~O!g%mO~Oa%nO'z%nO~O!Q%rO~P%[O(U!lO~P%[O%n%vO~P%[Oh%VO!l%eO(T%gO(U!lO~Oe%}O!l%eO(T%gO~Oj$RO~O!_&PO(T%gO(U!lO(VTO(YUO`)WP~O!Q&SO!l&RO%j&VO&T&WO~P;SO!x#sO~O%s&YO!S)SX!_)SX(T)SX~O(T&ZO~Ol!PO!u&`O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO~Od&eOe&dO!x&bO%h&cO%{&aO~P<bOd&hOeyOl!PO!_&gO!u&`O!xxO!|]O%h}O%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO~Ob&kO#`&nO%j&iO(U!lO~P=gO!l&oO!u&sO~O!l#oO~O!_XO~Oa%nO'x&{O'z%nO~Oa%nO'x'OO'z%nO~Oa%nO'x'QO'z%nO~O'w]X!Y]Xv]X!k]X&[]X!_]X%i]X!g]X~P(qO!b'_O!c'WO!d'WO(U!lO(VTO(YUO~Os'UO!S'TO!['XO(e'SO!^(iP!^(xP~P@nOn'bO!_'`O(T%gO~Oe'gO!l%eO(T%gO~O!Q&SO!l&RO~Os!nO!S!oO!|<VO#T!pO#U!pO#W!pO#X!pO(U!lO(VTO(YUO(e!mO(o!sO~O!b'mO!c'lO!d'lO#V!pO#['nO#]'nO~PBYOa%nOh%VO!g#vO!l%eO'z%nO(r'pO~O!p'tO#`'rO~PChOs!nO!S!oO(VTO(YUO(e!mO(o!sO~O!_XOs(mX!S(mX!b(mX!c(mX!d(mX!|(mX#T(mX#U(mX#V(mX#W(mX#X(mX#[(mX#](mX(U(mX(V(mX(Y(mX(e(mX(o(mX~O!c'lO!d'lO(U!lO~PDWO(P'xO(Q'xO(R'zO~O_!}O(V'|O(W!}O(X'|O~O_#QO(X'|O(Y'|O(Z#QO~Ov(OO~P%[Ox#SO!U#TO(b#TO(c(RO~O![(TO!Y'WX!Y'^X!]'WX!]'^X~P+}O!](VO!Y(hX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!](VO!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~O!Y(hX~PHRO!Y([O~O!Y(uX!](uX!g(uX!k(uX(r(uX~O#`(uX#k#dX!^(uX~PJUO#`(]O!Y(wX!](wX~O!](^O!Y(vX~O!Y(aO~O#`$eO~PJUO!^(bO~P`OR#zO!Q#yO!S#{O!l#xO(aVOP!na[!naj!nar!na!]!na!p!na#R!na#n!na#o!na#p!na#q!na#r!na#s!na#t!na#u!na#v!na#x!na#z!na#{!na(r!na(y!na(z!na~Oa!na'z!na'w!na!Y!na!k!nav!na!_!na%i!na!g!na~PKlO!k(cO~O!g#vO#`(dO(r'pO!](tXa(tX'z(tX~O!k(tX~PNXO!S%hO!_%iO!|]O#i(iO#j(hO(T%gO~O!](jO!k(sX~O!k(lO~O!S%hO!_%iO#j(hO(T%gO~OP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~O!g#vO!k(gX~P! uOR(nO!Q(mO!l#xO#S$dO!|!{a!S!{a~O!x!{a%h!{a!_!{a#i!{a#j!{a(T!{a~P!#vO!x(rO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~O#k(xO~O![(zO!k(kP~P%[O(e(|O(o[O~O!S)OO!l#xO(e(|O(o[O~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]$_Oa$qa'z$qa'w$qa!k$qa!Y$qa!_$qa%i$qa!g$qa~Ol)dO~P!&zOh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Og(pP~P!,TO!Q)iO!g)hO!_$^X$Z$^X$]$^X$_$^X$f$^X~O!g)hO!_({X$Z({X$]({X$_({X$f({X~O!Q)iO~P!.^O!Q)iO!_({X$Z({X$]({X$_({X$f({X~O!_)kO$Z)oO$])jO$_)jO$f)pO~O![)sO~P!)[O$]$hO$_$gO$f)wO~On$zX!Q$zX#S$zX'y$zX(y$zX(z$zX~OgmXg$zXnmX!]mX#`mX~P!0SOx)yO(b)zO(c)|O~On*VO!Q*OO'y*PO(y$}O(z%PO~Og)}O~P!1WOg*WO~Oh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S*YO!_*ZO!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op*`O![*^O(T*XO!k)OP~P!1uO#k*aO~O!l*bO~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T*dO(VTO(YUO(a$uO(y$}O(z%PO~O![*gO!Y)PP~P!3tOr*sOs!nO!S*iO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO(e!mO~O!^*pO~P!5iO#S$dOn(`X!Q(`X'y(`X(y(`X(z(`X!](`X#`(`X~Og(`X$O(`X~P!6kOn*xO#`*wOg(_X!](_X~O!]*yOg(^X~Oj%dOk%dOl%dO(T&ZOg(^P~Os*|O~Og)}O(T&ZO~O!l+SO~O(T(vO~Op+WO!S%hO![#iO!_%iO!|]O#i#lO#j#iO(T%gO!k(sP~O!g#vO#k+XO~O!S%hO![+ZO!](^O!_%iO(T%gO!Y(vP~Os'[O!S+]O![+[O(VTO(YUO(e(|O~O!^(xP~P!9|O!]+^Oa)TX'z)TX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa!ja!]!ja'z!ja'w!ja!Y!ja!k!jav!ja!_!ja%i!ja!g!ja~P!:tOR#zO!Q#yO!S#{O!l#xO(aVOP!ra[!raj!rar!ra!]!ra!p!ra#R!ra#n!ra#o!ra#p!ra#q!ra#r!ra#s!ra#t!ra#u!ra#v!ra#x!ra#z!ra#{!ra(r!ra(y!ra(z!ra~Oa!ra'z!ra'w!ra!Y!ra!k!rav!ra!_!ra%i!ra!g!ra~P!=[OR#zO!Q#yO!S#{O!l#xO(aVOP!ta[!taj!tar!ta!]!ta!p!ta#R!ta#n!ta#o!ta#p!ta#q!ta#r!ta#s!ta#t!ta#u!ta#v!ta#x!ta#z!ta#{!ta(r!ta(y!ta(z!ta~Oa!ta'z!ta'w!ta!Y!ta!k!tav!ta!_!ta%i!ta!g!ta~P!?rOh%VOn+gO!_'`O%i+fO~O!g+iOa(]X!_(]X'z(]X!](]X~Oa%nO!_XO'z%nO~Oh%VO!l%eO~Oh%VO!l%eO(T%gO~O!g#vO#k(xO~Ob+tO%j+uO(T+qO(VTO(YUO!^)XP~O!]+vO`)WX~O[+zO~O`+{O~O!_&PO(T%gO(U!lO`)WP~O%j,OO~P;SOh%VO#`,SO~Oh%VOn,VO!_$|O~O!_,XO~O!Q,ZO!_XO~O%n%vO~O!x,`O~Oe,eO~Ob,fO(T#nO(VTO(YUO!^)VP~Oe%}O~O%j!QO(T&ZO~P=gO[,kO`,jO~OPYOQYOSfOdzOeyOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!iuO!lZO!oYO!pYO!qYO!svO!xxO!|]O$niO%h}O(VTO(YUO(aVO(o[O~O!_!eO!u!gO$W!kO(T!dO~P!FyO`,jOa%nO'z%nO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa,pOl!OO!uwO%l!OO%m!OO%n!OO~P!IcO!l&oO~O&^,vO~O!_,xO~O&o,zO&q,{OP&laQ&laS&laY&laa&lad&lae&lal&lap&lar&las&lat&laz&la|&la!O&la!S&la!W&la!X&la!_&la!i&la!l&la!o&la!p&la!q&la!s&la!u&la!x&la!|&la$W&la$n&la%h&la%j&la%l&la%m&la%n&la%q&la%s&la%v&la%w&la%y&la&W&la&^&la&`&la&b&la&d&la&g&la&m&la&s&la&u&la&w&la&y&la&{&la'w&la(T&la(V&la(Y&la(a&la(o&la!^&la&e&lab&la&j&la~O(T-QO~Oh!eX!]!RX!^!RX!g!RX!g!eX!l!eX#`!RX~O!]!eX!^!eX~P#!iO!g-VO#`-UOh(jX!]#hX!^#hX!g(jX!l(jX~O!](jX!^(jX~P##[Oh%VO!g-XO!l%eO!]!aX!^!aX~Os!nO!S!oO(VTO(YUO(e!mO~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(VTO(YUO(aVO(o[O~O(T=QO~P#$qO!]-]O!^(iX~O!^-_O~O!g-VO#`-UO!]#hX!^#hX~O!]-`O!^(xX~O!^-bO~O!c-cO!d-cO(U!lO~P#$`O!^-fO~P'_On-iO!_'`O~O!Y-nO~Os!{a!b!{a!c!{a!d!{a#T!{a#U!{a#V!{a#W!{a#X!{a#[!{a#]!{a(U!{a(V!{a(Y!{a(e!{a(o!{a~P!#vO!p-sO#`-qO~PChO!c-uO!d-uO(U!lO~PDWOa%nO#`-qO'z%nO~Oa%nO!g#vO#`-qO'z%nO~Oa%nO!g#vO!p-sO#`-qO'z%nO(r'pO~O(P'xO(Q'xO(R-zO~Ov-{O~O!Y'Wa!]'Wa~P!:tO![.PO!Y'WX!]'WX~P%[O!](VO!Y(ha~O!Y(ha~PHRO!](^O!Y(va~O!S%hO![.TO!_%iO(T%gO!Y'^X!]'^X~O#`.VO!](ta!k(taa(ta'z(ta~O!g#vO~P#,wO!](jO!k(sa~O!S%hO!_%iO#j.ZO(T%gO~Op.`O!S%hO![.]O!_%iO!|]O#i._O#j.]O(T%gO!]'aX!k'aX~OR.dO!l#xO~Oh%VOn.gO!_'`O%i.fO~Oa#ci!]#ci'z#ci'w#ci!Y#ci!k#civ#ci!_#ci%i#ci!g#ci~P!:tOn>]O!Q*OO'y*PO(y$}O(z%PO~O#k#_aa#_a#`#_a'z#_a!]#_a!k#_a!_#_a!Y#_a~P#/sO#k(`XP(`XR(`X[(`Xa(`Xj(`Xr(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X'z(`X(a(`X(r(`X!k(`X!Y(`X'w(`Xv(`X!_(`X%i(`X!g(`X~P!6kO!].tO!k(kX~P!:tO!k.wO~O!Y.yO~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mia#mij#mir#mi!]#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#n#mi~P#3cO#n$OO~P#3cOP$[OR#zOr$aO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO[#mia#mij#mi!]#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#r#mi~P#6QO#r$QO~P#6QOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO(aVOa#mi!]#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#v#mi~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO(aVO(z#}Oa#mi!]#mi#z#mi#{#mi'z#mi(r#mi(y#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#x$UO~P#;VO#x#mi~P#;VO#v$SO~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO(aVO(y#|O(z#}Oa#mi!]#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#z#mi~P#={O#z$WO~P#={OP]XR]X[]Xj]Xr]X!Q]X!S]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X!]]X!^]X~O$O]X~P#@jOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO#z<gO#{<hO(aVO(r$YO(y#|O(z#}O~O$O.{O~P#BwO#S$dO#`<nO$Q<nO$O(gX!^(gX~P! uOa'da!]'da'z'da'w'da!k'da!Y'dav'da!_'da%i'da!g'da~P!:tO[#mia#mij#mir#mi!]#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO(y#mi(z#mi~P#EyOn>]O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P#EyO!]/POg(pX~P!1WOg/RO~Oa$Pi!]$Pi'z$Pi'w$Pi!Y$Pi!k$Piv$Pi!_$Pi%i$Pi!g$Pi~P!:tO$]/SO$_/SO~O$]/TO$_/TO~O!g)hO#`/UO!_$cX$Z$cX$]$cX$_$cX$f$cX~O![/VO~O!_)kO$Z/XO$])jO$_)jO$f/YO~O!]<iO!^(fX~P#BwO!^/ZO~O!g)hO$f({X~O$f/]O~Ov/^O~P!&zOx)yO(b)zO(c/aO~O!S/dO~O(y$}On%aa!Q%aa'y%aa(z%aa!]%aa#`%aa~Og%aa$O%aa~P#L{O(z%POn%ca!Q%ca'y%ca(y%ca!]%ca#`%ca~Og%ca$O%ca~P#MnO!]fX!gfX!kfX!k$zX(rfX~P!0SOp%WO![/mO!](^O(T/lO!Y(vP!Y)PP~P!1uOr*sO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO~Os<}O!S/nO![+[O!^*pO(e<|O!^(xP~P$ [O!k/oO~P#/sO!]/pO!g#vO(r'pO!k)OX~O!k/uO~OnoX!QoX'yoX(yoX(zoX~O!g#vO!koX~P$#OOp/wO!S%hO![*^O!_%iO(T%gO!k)OP~O#k/xO~O!Y$zX!]$zX!g%RX~P!0SO!]/yO!Y)PX~P#/sO!g/{O~O!Y/}O~OpkO(T0OO~P.iOh%VOr0TO!g#vO!l%eO(r'pO~O!g+iO~Oa%nO!]0XO'z%nO~O!^0ZO~P!5iO!c0[O!d0[O(U!lO~P#$`Os!nO!S0]O(VTO(YUO(e!mO~O#[0_O~Og%aa!]%aa#`%aa$O%aa~P!1WOg%ca!]%ca#`%ca$O%ca~P!1WOj%dOk%dOl%dO(T&ZOg'mX!]'mX~O!]*yOg(^a~Og0hO~On0jO#`0iOg(_a!](_a~OR0kO!Q0kO!S0lO#S$dOn}a'y}a(y}a(z}a!]}a#`}a~Og}a$O}a~P$(cO!Q*OO'y*POn$sa(y$sa(z$sa!]$sa#`$sa~Og$sa$O$sa~P$)_O!Q*OO'y*POn$ua(y$ua(z$ua!]$ua#`$ua~Og$ua$O$ua~P$*QO#k0oO~Og%Ta!]%Ta#`%Ta$O%Ta~P!1WO!g#vO~O#k0rO~O!]+^Oa)Ta'z)Ta~OR#zO!Q#yO!S#{O!l#xO(aVOP!ri[!rij!rir!ri!]!ri!p!ri#R!ri#n!ri#o!ri#p!ri#q!ri#r!ri#s!ri#t!ri#u!ri#v!ri#x!ri#z!ri#{!ri(r!ri(y!ri(z!ri~Oa!ri'z!ri'w!ri!Y!ri!k!riv!ri!_!ri%i!ri!g!ri~P$+oOh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op0{O%]0|O(T0zO~P$.VO!g+iOa(]a!_(]a'z(]a!](]a~O#k1SO~O[]X!]fX!^fX~O!]1TO!^)XX~O!^1VO~O[1WO~Ob1YO(T+qO(VTO(YUO~O!_&PO(T%gO`'uX!]'uX~O!]+vO`)Wa~O!k1]O~P!:tO[1`O~O`1aO~O#`1fO~On1iO!_$|O~O(e(|O!^)UP~Oh%VOn1rO!_1oO%i1qO~O[1|O!]1zO!^)VX~O!^1}O~O`2POa%nO'z%nO~O(T#nO(VTO(YUO~O#S$dO#`$eO$Q$eOP(gXR(gX[(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~Oj2SO&[2TOa(gX~P$3pOj2SO#`$eO&[2TO~Oa2VO~P%[Oa2XO~O&e2[OP&ciQ&ciS&ciY&cia&cid&cie&cil&cip&cir&cis&cit&ciz&ci|&ci!O&ci!S&ci!W&ci!X&ci!_&ci!i&ci!l&ci!o&ci!p&ci!q&ci!s&ci!u&ci!x&ci!|&ci$W&ci$n&ci%h&ci%j&ci%l&ci%m&ci%n&ci%q&ci%s&ci%v&ci%w&ci%y&ci&W&ci&^&ci&`&ci&b&ci&d&ci&g&ci&m&ci&s&ci&u&ci&w&ci&y&ci&{&ci'w&ci(T&ci(V&ci(Y&ci(a&ci(o&ci!^&cib&ci&j&ci~Ob2bO!^2`O&j2aO~P`O!_XO!l2dO~O&q,{OP&liQ&liS&liY&lia&lid&lie&lil&lip&lir&lis&lit&liz&li|&li!O&li!S&li!W&li!X&li!_&li!i&li!l&li!o&li!p&li!q&li!s&li!u&li!x&li!|&li$W&li$n&li%h&li%j&li%l&li%m&li%n&li%q&li%s&li%v&li%w&li%y&li&W&li&^&li&`&li&b&li&d&li&g&li&m&li&s&li&u&li&w&li&y&li&{&li'w&li(T&li(V&li(Y&li(a&li(o&li!^&li&e&lib&li&j&li~O!Y2jO~O!]!aa!^!aa~P#BwOs!nO!S!oO![2pO(e!mO!]'XX!^'XX~P@nO!]-]O!^(ia~O!]'_X!^'_X~P!9|O!]-`O!^(xa~O!^2wO~P'_Oa%nO#`3QO'z%nO~Oa%nO!g#vO#`3QO'z%nO~Oa%nO!g#vO!p3UO#`3QO'z%nO(r'pO~Oa%nO'z%nO~P!:tO!]$_Ov$qa~O!Y'Wi!]'Wi~P!:tO!](VO!Y(hi~O!](^O!Y(vi~O!Y(wi!](wi~P!:tO!](ti!k(tia(ti'z(ti~P!:tO#`3WO!](ti!k(tia(ti'z(ti~O!](jO!k(si~O!S%hO!_%iO!|]O#i3]O#j3[O(T%gO~O!S%hO!_%iO#j3[O(T%gO~On3dO!_'`O%i3cO~Oh%VOn3dO!_'`O%i3cO~O#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aav%aa!_%aa%i%aa!g%aa~P#L{O#k%caP%caR%ca[%caa%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%cav%ca!_%ca%i%ca!g%ca~P#MnO#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!]%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aa#`%aav%aa!_%aa%i%aa!g%aa~P#/sO#k%caP%caR%ca[%caa%caj%car%ca!S%ca!]%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%ca#`%cav%ca!_%ca%i%ca!g%ca~P#/sO#k}aP}a[}aa}aj}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a'z}a(a}a(r}a!k}a!Y}a'w}av}a!_}a%i}a!g}a~P$(cO#k$saP$saR$sa[$saa$saj$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa'z$sa(a$sa(r$sa!k$sa!Y$sa'w$sav$sa!_$sa%i$sa!g$sa~P$)_O#k$uaP$uaR$ua[$uaa$uaj$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua'z$ua(a$ua(r$ua!k$ua!Y$ua'w$uav$ua!_$ua%i$ua!g$ua~P$*QO#k%TaP%TaR%Ta[%Taa%Taj%Tar%Ta!S%Ta!]%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta'z%Ta(a%Ta(r%Ta!k%Ta!Y%Ta'w%Ta#`%Tav%Ta!_%Ta%i%Ta!g%Ta~P#/sOa#cq!]#cq'z#cq'w#cq!Y#cq!k#cqv#cq!_#cq%i#cq!g#cq~P!:tO![3lO!]'YX!k'YX~P%[O!].tO!k(ka~O!].tO!k(ka~P!:tO!Y3oO~O$O!na!^!na~PKlO$O!ja!]!ja!^!ja~P#BwO$O!ra!^!ra~P!=[O$O!ta!^!ta~P!?rOg']X!]']X~P!,TO!]/POg(pa~OSfO!_4TO$d4UO~O!^4YO~Ov4ZO~P#/sOa$mq!]$mq'z$mq'w$mq!Y$mq!k$mqv$mq!_$mq%i$mq!g$mq~P!:tO!Y4]O~P!&zO!S4^O~O!Q*OO'y*PO(z%POn'ia(y'ia!]'ia#`'ia~Og'ia$O'ia~P%-fO!Q*OO'y*POn'ka(y'ka(z'ka!]'ka#`'ka~Og'ka$O'ka~P%.XO(r$YO~P#/sO!YfX!Y$zX!]fX!]$zX!g%RX#`fX~P!0SOp%WO(T=WO~P!1uOp4bO!S%hO![4aO!_%iO(T%gO!]'eX!k'eX~O!]/pO!k)Oa~O!]/pO!g#vO!k)Oa~O!]/pO!g#vO(r'pO!k)Oa~Og$|i!]$|i#`$|i$O$|i~P!1WO![4jO!Y'gX!]'gX~P!3tO!]/yO!Y)Pa~O!]/yO!Y)Pa~P#/sOP]XR]X[]Xj]Xr]X!Q]X!S]X!Y]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~Oj%YX!g%YX~P%2OOj4oO!g#vO~Oh%VO!g#vO!l%eO~Oh%VOr4tO!l%eO(r'pO~Or4yO!g#vO(r'pO~Os!nO!S4zO(VTO(YUO(e!mO~O(y$}On%ai!Q%ai'y%ai(z%ai!]%ai#`%ai~Og%ai$O%ai~P%5oO(z%POn%ci!Q%ci'y%ci(y%ci!]%ci#`%ci~Og%ci$O%ci~P%6bOg(_i!](_i~P!1WO#`5QOg(_i!](_i~P!1WO!k5VO~Oa$oq!]$oq'z$oq'w$oq!Y$oq!k$oqv$oq!_$oq%i$oq!g$oq~P!:tO!Y5ZO~O!]5[O!_)QX~P#/sOa$zX!_$zX%^]X'z$zX!]$zX~P!0SO%^5_OaoX!_oX'zoX!]oX~P$#OOp5`O(T#nO~O%^5_O~Ob5fO%j5gO(T+qO(VTO(YUO!]'tX!^'tX~O!]1TO!^)Xa~O[5kO~O`5lO~O[5pO~Oa%nO'z%nO~P#/sO!]5uO#`5wO!^)UX~O!^5xO~Or6OOs!nO!S*iO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!pO#W!pO#X!pO#[5}O#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O!^5|O~P%;eOn6TO!_1oO%i6SO~Oh%VOn6TO!_1oO%i6SO~Ob6[O(T#nO(VTO(YUO!]'sX!^'sX~O!]1zO!^)Va~O(VTO(YUO(e6^O~O`6bO~Oj6eO&[6fO~PNXO!k6gO~P%[Oa6iO~Oa6iO~P%[Ob2bO!^6nO&j2aO~P`O!g6pO~O!g6rOh(ji!](ji!^(ji!g(ji!l(jir(ji(r(ji~O!]#hi!^#hi~P#BwO#`6sO!]#hi!^#hi~O!]!ai!^!ai~P#BwOa%nO#`6|O'z%nO~Oa%nO!g#vO#`6|O'z%nO~O!](tq!k(tqa(tq'z(tq~P!:tO!](jO!k(sq~O!S%hO!_%iO#j7TO(T%gO~O!_'`O%i7WO~On7[O!_'`O%i7WO~O#k'iaP'iaR'ia['iaa'iaj'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia'z'ia(a'ia(r'ia!k'ia!Y'ia'w'iav'ia!_'ia%i'ia!g'ia~P%-fO#k'kaP'kaR'ka['kaa'kaj'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka'z'ka(a'ka(r'ka!k'ka!Y'ka'w'kav'ka!_'ka%i'ka!g'ka~P%.XO#k$|iP$|iR$|i[$|ia$|ij$|ir$|i!S$|i!]$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i'z$|i(a$|i(r$|i!k$|i!Y$|i'w$|i#`$|iv$|i!_$|i%i$|i!g$|i~P#/sO#k%aiP%aiR%ai[%aia%aij%air%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai'z%ai(a%ai(r%ai!k%ai!Y%ai'w%aiv%ai!_%ai%i%ai!g%ai~P%5oO#k%ciP%ciR%ci[%cia%cij%cir%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci'z%ci(a%ci(r%ci!k%ci!Y%ci'w%civ%ci!_%ci%i%ci!g%ci~P%6bO!]'Ya!k'Ya~P!:tO!].tO!k(ki~O$O#ci!]#ci!^#ci~P#BwOP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mij#mir#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#n#mi~P%NdO#n<_O~P%NdOP$[OR#zOr<kO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO[#mij#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#r#mi~P&!lO#r<aO~P&!lOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO(aVO#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#v#mi~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO(aVO(z#}O#z#mi#{#mi$O#mi(r#mi(y#mi!]#mi!^#mi~O#x<eO~P&&uO#x#mi~P&&uO#v<cO~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO(aVO(y#|O(z#}O#{#mi$O#mi(r#mi!]#mi!^#mi~O#z#mi~P&)UO#z<gO~P&)UOa#|y!]#|y'z#|y'w#|y!Y#|y!k#|yv#|y!_#|y%i#|y!g#|y~P!:tO[#mij#mir#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi!]#mi!^#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO(y#mi(z#mi~P&,QOn>^O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P&,QO#S$dOP(`XR(`X[(`Xj(`Xn(`Xr(`X!Q(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X$O(`X'y(`X(a(`X(r(`X(y(`X(z(`X!](`X!^(`X~O$O$Pi!]$Pi!^$Pi~P#BwO$O!ri!^!ri~P$+oOg']a!]']a~P!1WO!^7nO~O!]'da!^'da~P#BwO!Y7oO~P#/sO!g#vO(r'pO!]'ea!k'ea~O!]/pO!k)Oi~O!]/pO!g#vO!k)Oi~Og$|q!]$|q#`$|q$O$|q~P!1WO!Y'ga!]'ga~P#/sO!g7vO~O!]/yO!Y)Pi~P#/sO!]/yO!Y)Pi~O!Y7yO~Oh%VOr8OO!l%eO(r'pO~Oj8QO!g#vO~Or8TO!g#vO(r'pO~O!Q*OO'y*PO(z%POn'ja(y'ja!]'ja#`'ja~Og'ja$O'ja~P&5RO!Q*OO'y*POn'la(y'la(z'la!]'la#`'la~Og'la$O'la~P&5tOg(_q!](_q~P!1WO#`8VOg(_q!](_q~P!1WO!Y8WO~Og%Oq!]%Oq#`%Oq$O%Oq~P!1WOa$oy!]$oy'z$oy'w$oy!Y$oy!k$oyv$oy!_$oy%i$oy!g$oy~P!:tO!g6rO~O!]5[O!_)Qa~O!_'`OP$TaR$Ta[$Taj$Tar$Ta!Q$Ta!S$Ta!]$Ta!l$Ta!p$Ta#R$Ta#n$Ta#o$Ta#p$Ta#q$Ta#r$Ta#s$Ta#t$Ta#u$Ta#v$Ta#x$Ta#z$Ta#{$Ta(a$Ta(r$Ta(y$Ta(z$Ta~O%i7WO~P&8fO%^8[Oa%[i!_%[i'z%[i!]%[i~Oa#cy!]#cy'z#cy'w#cy!Y#cy!k#cyv#cy!_#cy%i#cy!g#cy~P!:tO[8^O~Ob8`O(T+qO(VTO(YUO~O!]1TO!^)Xi~O`8dO~O(e(|O!]'pX!^'pX~O!]5uO!^)Ua~O!^8nO~P%;eO(o!sO~P$&YO#[8oO~O!_1oO~O!_1oO%i8qO~On8tO!_1oO%i8qO~O[8yO!]'sa!^'sa~O!]1zO!^)Vi~O!k8}O~O!k9OO~O!k9RO~O!k9RO~P%[Oa9TO~O!g9UO~O!k9VO~O!](wi!^(wi~P#BwOa%nO#`9_O'z%nO~O!](ty!k(tya(ty'z(ty~P!:tO!](jO!k(sy~O%i9bO~P&8fO!_'`O%i9bO~O#k$|qP$|qR$|q[$|qa$|qj$|qr$|q!S$|q!]$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q'z$|q(a$|q(r$|q!k$|q!Y$|q'w$|q#`$|qv$|q!_$|q%i$|q!g$|q~P#/sO#k'jaP'jaR'ja['jaa'jaj'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja'z'ja(a'ja(r'ja!k'ja!Y'ja'w'jav'ja!_'ja%i'ja!g'ja~P&5RO#k'laP'laR'la['laa'laj'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la'z'la(a'la(r'la!k'la!Y'la'w'lav'la!_'la%i'la!g'la~P&5tO#k%OqP%OqR%Oq[%Oqa%Oqj%Oqr%Oq!S%Oq!]%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq'z%Oq(a%Oq(r%Oq!k%Oq!Y%Oq'w%Oq#`%Oqv%Oq!_%Oq%i%Oq!g%Oq~P#/sO!]'Yi!k'Yi~P!:tO$O#cq!]#cq!^#cq~P#BwO(y$}OP%aaR%aa[%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa$O%aa(a%aa(r%aa!]%aa!^%aa~On%aa!Q%aa'y%aa(z%aa~P&IyO(z%POP%caR%ca[%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca$O%ca(a%ca(r%ca!]%ca!^%ca~On%ca!Q%ca'y%ca(y%ca~P&LQOn>^O!Q*OO'y*PO(z%PO~P&IyOn>^O!Q*OO'y*PO(y$}O~P&LQOR0kO!Q0kO!S0lO#S$dOP}a[}aj}an}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a$O}a'y}a(a}a(r}a(y}a(z}a!]}a!^}a~O!Q*OO'y*POP$saR$sa[$saj$san$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa$O$sa(a$sa(r$sa(y$sa(z$sa!]$sa!^$sa~O!Q*OO'y*POP$uaR$ua[$uaj$uan$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua$O$ua(a$ua(r$ua(y$ua(z$ua!]$ua!^$ua~On>^O!Q*OO'y*PO(y$}O(z%PO~OP%TaR%Ta[%Taj%Tar%Ta!S%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta$O%Ta(a%Ta(r%Ta!]%Ta!^%Ta~P''VO$O$mq!]$mq!^$mq~P#BwO$O$oq!]$oq!^$oq~P#BwO!^9oO~O$O9pO~P!1WO!g#vO!]'ei!k'ei~O!g#vO(r'pO!]'ei!k'ei~O!]/pO!k)Oq~O!Y'gi!]'gi~P#/sO!]/yO!Y)Pq~Or9wO!g#vO(r'pO~O[9yO!Y9xO~P#/sO!Y9xO~Oj:PO!g#vO~Og(_y!](_y~P!1WO!]'na!_'na~P#/sOa%[q!_%[q'z%[q!]%[q~P#/sO[:UO~O!]1TO!^)Xq~O`:YO~O#`:ZO!]'pa!^'pa~O!]5uO!^)Ui~P#BwO!S:]O~O!_1oO%i:`O~O(VTO(YUO(e:eO~O!]1zO!^)Vq~O!k:hO~O!k:iO~O!k:jO~O!k:jO~P%[O#`:mO!]#hy!^#hy~O!]#hy!^#hy~P#BwO%i:rO~P&8fO!_'`O%i:rO~O$O#|y!]#|y!^#|y~P#BwOP$|iR$|i[$|ij$|ir$|i!S$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i$O$|i(a$|i(r$|i!]$|i!^$|i~P''VO!Q*OO'y*PO(z%POP'iaR'ia['iaj'ian'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia$O'ia(a'ia(r'ia(y'ia!]'ia!^'ia~O!Q*OO'y*POP'kaR'ka['kaj'kan'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka$O'ka(a'ka(r'ka(y'ka(z'ka!]'ka!^'ka~O(y$}OP%aiR%ai[%aij%ain%air%ai!Q%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai$O%ai'y%ai(a%ai(r%ai(z%ai!]%ai!^%ai~O(z%POP%ciR%ci[%cij%cin%cir%ci!Q%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci$O%ci'y%ci(a%ci(r%ci(y%ci!]%ci!^%ci~O$O$oy!]$oy!^$oy~P#BwO$O#cy!]#cy!^#cy~P#BwO!g#vO!]'eq!k'eq~O!]/pO!k)Oy~O!Y'gq!]'gq~P#/sOr:|O!g#vO(r'pO~O[;QO!Y;PO~P#/sO!Y;PO~Og(_!R!](_!R~P!1WOa%[y!_%[y'z%[y!]%[y~P#/sO!]1TO!^)Xy~O!]5uO!^)Uq~O(T;XO~O!_1oO%i;[O~O!k;_O~O%i;dO~P&8fOP$|qR$|q[$|qj$|qr$|q!S$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q$O$|q(a$|q(r$|q!]$|q!^$|q~P''VO!Q*OO'y*PO(z%POP'jaR'ja['jaj'jan'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja$O'ja(a'ja(r'ja(y'ja!]'ja!^'ja~O!Q*OO'y*POP'laR'la['laj'lan'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la$O'la(a'la(r'la(y'la(z'la!]'la!^'la~OP%OqR%Oq[%Oqj%Oqr%Oq!S%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq$O%Oq(a%Oq(r%Oq!]%Oq!^%Oq~P''VOg%e!Z!]%e!Z#`%e!Z$O%e!Z~P!1WO!Y;hO~P#/sOr;iO!g#vO(r'pO~O[;kO!Y;hO~P#/sO!]'pq!^'pq~P#BwO!]#h!Z!^#h!Z~P#BwO#k%e!ZP%e!ZR%e!Z[%e!Za%e!Zj%e!Zr%e!Z!S%e!Z!]%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z'z%e!Z(a%e!Z(r%e!Z!k%e!Z!Y%e!Z'w%e!Z#`%e!Zv%e!Z!_%e!Z%i%e!Z!g%e!Z~P#/sOr;tO!g#vO(r'pO~O!Y;uO~P#/sOr;|O!g#vO(r'pO~O!Y;}O~P#/sOP%e!ZR%e!Z[%e!Zj%e!Zr%e!Z!S%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z$O%e!Z(a%e!Z(r%e!Z!]%e!Z!^%e!Z~P''VOr<QO!g#vO(r'pO~Ov(fX~P1qO!Q%rO~P!)[O(U!lO~P!)[O!YfX!]fX#`fX~P%2OOP]XR]X[]Xj]Xr]X!Q]X!S]X!]]X!]fX!l]X!p]X#R]X#S]X#`]X#`fX#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~O!gfX!k]X!kfX(rfX~P'LTOP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_XO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]<iO!^$qa~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<tO!S${O!_$|O!i>WO!l$xO#j<zO$W%`O$t<vO$v<xO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Ol)dO~P(!yOr!eX(r!eX~P#!iOr(jX(r(jX~P##[O!^]X!^fX~P'LTO!YfX!Y$zX!]fX!]$zX#`fX~P!0SO#k<^O~O!g#vO#k<^O~O#`<nO~Oj<bO~O#`=OO!](wX!^(wX~O#`<nO!](uX!^(uX~O#k=PO~Og=RO~P!1WO#k=XO~O#k=YO~Og=RO(T&ZO~O!g#vO#k=ZO~O!g#vO#k=PO~O$O=[O~P#BwO#k=]O~O#k=^O~O#k=cO~O#k=dO~O#k=eO~O#k=fO~O$O=gO~P!1WO$O=hO~P!1WOl=sO~P7eOk#S#T#U#W#X#[#i#j#u$n$t$v$y%]%^%h%i%j%q%s%v%w%y%{~(OT#o!X'|(U#ps#n#qr!Q'}$]'}(T$_(e~",
        goto: "$9Y)]PPPPPP)^PP)aP)rP+W/]PPPP6mPP7TPP=QPPP@tPA^PA^PPPA^PCfPA^PA^PA^PCjPCoPD^PIWPPPI[PPPPI[L_PPPLeMVPI[PI[PP! eI[PPPI[PI[P!#lI[P!'S!(X!(bP!)U!)Y!)U!,gPPPPPPP!-W!(XPP!-h!/YP!2iI[I[!2n!5z!:h!:h!>gPPP!>oI[PPPPPPPPP!BOP!C]PPI[!DnPI[PI[I[I[I[I[PI[!FQP!I[P!LbP!Lf!Lp!Lt!LtP!IXP!Lx!LxP#!OP#!SI[PI[#!Y#%_CjA^PA^PA^A^P#&lA^A^#)OA^#+vA^#.SA^A^#.r#1W#1W#1]#1f#1W#1qPP#1WPA^#2ZA^#6YA^A^6mPPP#:_PPP#:x#:xP#:xP#;`#:xPP#;fP#;]P#;]#;y#;]#<e#<k#<n)aP#<q)aP#<z#<z#<zP)aP)aP)aP)aPP)aP#=Q#=TP#=T)aP#=XP#=[P)aP)aP)aP)aP)aP)a)aPP#=b#=h#=s#=y#>P#>V#>]#>k#>q#>{#?R#?]#?c#?s#?y#@k#@}#AT#AZ#Ai#BO#Cs#DR#DY#Et#FS#Gt#HS#HY#H`#Hf#Hp#Hv#H|#IW#Ij#IpPPPPPPPPPPP#IvPPPPPPP#Jk#Mx$ b$ i$ qPPP$']P$'f$*_$0x$0{$1O$1}$2Q$2X$2aP$2g$2jP$3W$3[$4S$5b$5g$5}PP$6S$6Y$6^$6a$6e$6i$7e$7|$8e$8i$8l$8o$8y$8|$9Q$9UR!|RoqOXst!Z#d%m&r&t&u&w,s,x2[2_Y!vQ'`-e1o5{Q%tvQ%|yQ&T|Q&j!VS'W!e-]Q'f!iS'l!r!yU*k$|*Z*oQ+o%}S+|&V&WQ,d&dQ-c'_Q-m'gQ-u'mQ0[*qQ1b,OQ1y,eR<{<Y%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_S#q]<V!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU+P%]<s<tQ+t&PQ,f&gQ,m&oQ0x+gQ0}+iQ1Y+uQ2R,kQ3`.gQ5`0|Q5f1TQ6[1zQ7Y3dQ8`5gR9e7['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S!S!nQ!r!v!y!z$|'W'_'`'l'm'n*k*o*q*r-]-c-e-u0[0_1o5{5}%[$ti#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q&X|Q'U!eS'[%i-`Q+t&PQ,P&WQ,f&gQ0n+SQ1Y+uQ1_+{Q2Q,jQ2R,kQ5f1TQ5o1aQ6[1zQ6_1|Q6`2PQ8`5gQ8c5lQ8|6bQ:X8dQ:f8yQ;V:YR<}*ZrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R,h&k&z^OPXYstuvwz!Z!`!g!j!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'b'r(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>R>S[#]WZ#W#Z'X(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ%wxQ%{yW&Q|&V&W,OQ&_!TQ'c!hQ'e!iQ(q#sS+n%|%}Q+r&PQ,_&bQ,c&dS-l'f'gQ.i(rQ1R+oQ1X+uQ1Z+vQ1^+zQ1t,`S1x,d,eQ2|-mQ5e1TQ5i1WQ5n1`Q6Z1yQ8_5gQ8b5kQ8f5pQ:T8^R;T:U!U$zi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y!^%yy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{Q+h%wQ,T&[Q,W&]Q,b&dQ.h(qQ1s,_U1w,c,d,eQ3e.iQ6U1tS6Y1x1yQ8x6Z#f>T#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o>U<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hW%Ti%V*y>PS&[!Q&iQ&]!RQ&^!SU*}%[%d=sR,R&Y%]%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^T)z$u){V+P%]<s<tW'[!e%i*Z-`S(}#y#zQ+c%rQ+y&SS.b(m(nQ1j,XQ5T0kR8i5u'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S$i$^c#Y#e%q%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.|.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vT#TV#U'RkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ'Y!eR2q-]!W!nQ!e!r!v!y!z$|'W'_'`'l'm'n*Z*k*o*q*r-]-c-e-u0[0_1o5{5}R1l,ZnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&y!^Q'v!xS(s#u<^Q+l%zQ,]&_Q,^&aQ-j'dQ-w'oS.r(x=PS0q+X=ZQ1P+mQ1n,[Q2c,zQ2e,{Q2m-WQ2z-kQ2}-oS5Y0r=eQ5a1QS5d1S=fQ6t2oQ6x2{Q6}3SQ8]5bQ9Y6vQ9Z6yQ9^7OR:l9V$d$]c#Y#e%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vS(o#p'iQ)P#zS+b%q.|S.c(n(pR3^.d'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS#q]<VQ&t!XQ&u!YQ&w![Q&x!]R2Z,vQ'a!hQ+e%wQ-h'cS.e(q+hQ2x-gW3b.h.i0w0yQ6w2yW7U3_3a3e5^U9a7V7X7ZU:q9c9d9fS;b:p:sQ;p;cR;x;qU!wQ'`-eT5y1o5{!Q_OXZ`st!V!Z#d#h%e%m&i&k&r&t&u&w(j,s,x.[2[2_]!pQ!r'`-e1o5{T#q]<V%^{OPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S(}#y#zS.b(m(n!s=l$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU$fd)_,mS(p#p'iU*v%R(w4OU0m+O.n7gQ5^0xQ7V3`Q9d7YR:s9em!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}Q't!uS(f#g2US-s'k'wQ/s*]Q0R*jQ3U-vQ4f/tQ4r0TQ4s0UQ4x0^Q7r4`S7}4t4vS8R4y4{Q9r7sQ9v7yQ9{8OQ:Q8TS:{9w9xS;g:|;PS;s;h;iS;{;t;uS<P;|;}R<S<QQ#wbQ's!uS(e#g2US(g#m+WQ+Y%fQ+j%xQ+p&OU-r'k't'wQ.W(fU/r*]*`/wQ0S*jQ0V*lQ1O+kQ1u,aS3R-s-vQ3Z.`S4e/s/tQ4n0PS4q0R0^Q4u0WQ6W1vQ7P3US7q4`4bQ7u4fU7|4r4x4{Q8P4wQ8v6XS9q7r7sQ9u7yQ9}8RQ:O8SQ:c8wQ:y9rS:z9v9xQ;S:QQ;^:dS;f:{;PS;r;g;hS;z;s;uS<O;{;}Q<R<PQ<T<SQ=o=jQ={=tR=|=uV!wQ'`-e%^aOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S#wz!j!r=i$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=o>R%^bOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Q%fj!^%xy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{S&Oz!jQ+k%yQ,a&dW1v,b,c,d,eU6X1w1x1yS8w6Y6ZQ:d8x!r=j$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ=t>QR=u>R%QeOPXYstuvw!Z!`!g!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Y#bWZ#W#Z(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ,n&o!p=k$Z$n)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=n'XU']!e%i*ZR2s-`%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ,m&oQ0x+gQ3`.gQ7Y3dR9e7[!b$Tc#Y%q(S(Y(t(y)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!P<d)^)q-Z.|2k2n3p3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!f$Vc#Y%q(S(Y(t(y)W)X)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!T<f)^)q-Z.|2k2n3p3v3w3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!^$Zc#Y%q(S(Y(t(y)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<WQ4_/kz>S)^)q-Z.|2k2n3p4P4X6u7b7k7l8k9X9g9m9n;W;`=vQ>X>ZR>Y>['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS$oh$pR4U/U'XgOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$kf$qQ$ifS)j$l)nR)v$qT$jf$qT)l$l)n'XhOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$oh$pQ$rhR)u$p%^jOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_!s>Q$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S#glOPXZst!Z!`!o#S#d#o#{$n%m&k&n&o&r&t&u&w&{'T'b)O)s*i+]+g,p,s,x-i.g/V/n0]0l1r2S2T2V2X2[2_2a3d4T4z6T6e6f6i7[8t9T!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^Q+T%aQ/c*Oo4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!U$yi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>YQ*c$zU*l$|*Z*oQ+U%bQ0W*m#f=q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n=r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hQ=w>TQ=x>UQ=y>VR=z>W!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hnoOXst!Z#d%m&r&t&u&w,s,x2[2_S*f${*YQ-R'OQ-S'QR4i/y%[%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q,U&]Q1h,WQ5s1gR8h5tV*n$|*Z*oU*n$|*Z*oT5z1o5{S0P*i/nQ4w0]T8S4z:]Q+j%xQ0V*lQ1O+kQ1u,aQ6W1vQ8v6XQ:c8wR;^:d!U%Oi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Yx*R$v)e*S*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>OS0`*t0a#f<o#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<p<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!d=S(u)c*[*e.j.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[`=T3}7c7f7j9h:t:w;yS=_.l3iT=`7e9k!U%Qi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y|*T$v)e*U*t+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>OS0b*u0c#f<q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!h=U(u)c*[*e.k.l.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[d=V3}7d7e7j9h9i:t:u:w;yS=a.m3jT=b7f9lrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q&f!UR,p&ornOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R&f!UQ,Y&^R1d,RsnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q1p,_S6R1s1tU8p6P6Q6US:_8r8sS;Y:^:aQ;m;ZR;w;nQ&m!VR,i&iR6_1|R:f8yW&Q|&V&W,OR1Z+vQ&r!WR,s&sR,y&xT2],x2_R,}&yQ,|&yR2f,}Q'y!{R-y'ySsOtQ#dXT%ps#dQ#OTR'{#OQ#RUR'}#RQ){$uR/`){Q#UVR(Q#UQ#XWU(W#X(X.QQ(X#YR.Q(YQ-^'YR2r-^Q.u(yS3m.u3nR3n.vQ-e'`R2v-eY!rQ'`-e1o5{R'j!rQ/Q)eR4S/QU#_W%h*YU(_#_(`.RQ(`#`R.R(ZQ-a']R2t-at`OXst!V!Z#d%m&i&k&r&t&u&w,s,x2[2_S#hZ%eU#r`#h.[R.[(jQ(k#jQ.X(gW.a(k.X3X7RQ3X.YR7R3YQ)n$lR/W)nQ$phR)t$pQ$`cU)a$`-|<jQ-|<WR<j)qQ/q*]W4c/q4d7t9sU4d/r/s/tS7t4e4fR9s7u$e*Q$v(u)c)e*[*e*t*u+Q+R+V.l.m.o.p.q/_/g/i/k/v/|0d0e0v1e3f3g3h3}4R4[4g4h4l4|5O5R5S5W5r7]7^7_7`7e7f7h7i7j7p7w7z8U8X8Z9h9i9j9t9|:R:S:t:u:v:w:x:};R;e;j;v;y=p=}>O>Z>[Q/z*eU4k/z4m7xQ4m/|R7x4lS*o$|*ZR0Y*ox*S$v)e*t*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>O!d.j(u)c*[*e.l.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/h*S.j7ca7c3}7e7f7j9h:t:w;yQ0a*tQ3i.lU4}0a3i9kR9k7e|*U$v)e*t*u+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>O!h.k(u)c*[*e.l.m.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/j*U.k7de7d3}7e7f7j9h9i:t:u:w;yQ0c*uQ3j.mU5P0c3j9lR9l7fQ*z%UR0g*zQ5]0vR8Y5]Q+_%kR0u+_Q5v1jS8j5v:[R:[8kQ,[&_R1m,[Q5{1oR8m5{Q1{,fS6]1{8zR8z6_Q1U+rW5h1U5j8a:VQ5j1XQ8a5iR:V8bQ+w&QR1[+wQ2_,xR6m2_YrOXst#dQ&v!ZQ+a%mQ,r&rQ,t&tQ,u&uQ,w&wQ2Y,sS2],x2_R6l2[Q%opQ&z!_Q&}!aQ'P!bQ'R!cQ'q!uQ+`%lQ+l%zQ,Q&XQ,h&mQ-P&|W-p'k's't'wQ-w'oQ0X*nQ1P+mQ1c,PS2O,i,lQ2g-OQ2h-RQ2i-SQ2}-oW3P-r-s-v-xQ5a1QQ5m1_Q5q1eQ6V1uQ6a2QQ6k2ZU6z3O3R3UQ6}3SQ8]5bQ8e5oQ8g5rQ8l5zQ8u6WQ8{6`S9[6{7PQ9^7OQ:W8cQ:b8vQ:g8|Q:n9]Q;U:XQ;]:cQ;a:oQ;l;VR;o;^Q%zyQ'd!iQ'o!uU+m%{%|%}Q-W'VU-k'e'f'gS-o'k'uQ0Q*jS1Q+n+oQ2o-YS2{-l-mQ3S-tS4p0R0UQ5b1RQ6v2uQ6y2|Q7O3TU7{4r4s4vQ9z7}R;O9{S$wi>PR*{%VU%Ui%V>PR0f*yQ$viS(u#v+iS)c$b$cQ)e$dQ*[$xS*e${*YQ*t%OQ*u%QQ+Q%^Q+R%_Q+V%cQ.l<oQ.m<qQ.o<uQ.p<wQ.q<yQ/_)yQ/g*RQ/i*TQ/k*VQ/v*aS/|*g/mQ0d*wQ0e*xl0v+f,V.f1i1q3c6S7W8q9b:`:r;[;dQ1e,SQ3f=SQ3g=UQ3h=XS3}<l<mQ4R/PS4[/d4^Q4g/xQ4h/yQ4l/{Q4|0`Q5O0bQ5R0iQ5S0jQ5W0oQ5r1fQ7]=]Q7^=_Q7_=aQ7`=cQ7e<pQ7f<rQ7h<vQ7i<xQ7j<zQ7p4_Q7w4jQ7z4oQ8U5QQ8X5[Q8Z5_Q9h=YQ9i=TQ9j=VQ9t7vQ9|8QQ:R8VQ:S8[Q:t=^Q:u=`Q:v=bQ:w=dQ:x9pQ:}9yQ;R:PQ;e=gQ;j;QQ;v;kQ;y=hQ=p>PQ=}>XQ>O>YQ>Z>]R>[>^Q+O%]Q.n<sR7g<tnpOXst!Z#d%m&r&t&u&w,s,x2[2_Q!fPS#fZ#oQ&|!`W'h!o*i0]4zQ(P#SQ)Q#{Q)r$nS,l&k&nQ,q&oQ-O&{S-T'T/nQ-g'bQ.x)OQ/[)sQ0s+]Q0y+gQ2W,pQ2y-iQ3a.gQ4W/VQ5U0lQ6Q1rQ6c2SQ6d2TQ6h2VQ6j2XQ6o2aQ7Z3dQ7m4TQ8s6TQ9P6eQ9Q6fQ9S6iQ9f7[Q:a8tR:k9T#[cOPXZst!Z!`!o#d#o#{%m&k&n&o&r&t&u&w&{'T'b)O*i+]+g,p,s,x-i.g/n0]0l1r2S2T2V2X2[2_2a3d4z6T6e6f6i7[8t9TQ#YWQ#eYQ%quQ%svS%uw!gS(S#W(VQ(Y#ZQ(t#uQ(y#xQ)R$OQ)S$PQ)T$QQ)U$RQ)V$SQ)W$TQ)X$UQ)Y$VQ)Z$WQ)[$XQ)^$ZQ)`$_Q)b$aQ)g$eW)q$n)s/V4TQ+d%tQ+x&RS-Z'X2pQ-x'rS-}(T.PQ.S(]Q.U(dQ.s(xQ.v(zQ.z<UQ.|<XQ.}<YQ/O<]Q/b)}Q0p+XQ2k-UQ2n-XQ3O-qQ3V.VQ3k.tQ3p<^Q3q<_Q3r<`Q3s<aQ3t<bQ3u<cQ3v<dQ3w<eQ3x<fQ3y<gQ3z<hQ3{.{Q3|<kQ4P<nQ4Q<{Q4X<iQ5X0rQ5c1SQ6u=OQ6{3QQ7Q3WQ7a3lQ7b=PQ7k=RQ7l=ZQ8k5wQ9X6sQ9]6|Q9g=[Q9m=eQ9n=fQ:o9_Q;W:ZQ;`:mQ<W#SR=v>SR#[WR'Z!el!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}S'V!e-]U*j$|*Z*oS-Y'W'_S0U*k*qQ0^*rQ2u-cQ4v0[R4{0_R({#xQ!fQT-d'`-e]!qQ!r'`-e1o5{Q#p]R'i<VR)f$dY!uQ'`-e1o5{Q'k!rS'u!v!yS'w!z5}S-t'l'mQ-v'nR3T-uT#kZ%eS#jZ%eS%km,oU(g#h#i#lS.Y(h(iQ.^(jQ0t+^Q3Y.ZU3Z.[.]._S7S3[3]R9`7Td#^W#W#Z%h(T(^*Y+Z.T/mr#gZm#h#i#l%e(h(i(j+^.Z.[.]._3[3]7TS*]$x*bQ/t*^Q2U,oQ2l-VQ4`/pQ6q2dQ7s4aQ9W6rT=m'X+[V#aW%h*YU#`W%h*YS(U#W(^U(Z#Z+Z/mS-['X+[T.O(T.TV'^!e%i*ZQ$lfR)x$qT)m$l)nR4V/UT*_$x*bT*h${*YQ0w+fQ1g,VQ3_.fQ5t1iQ6P1qQ7X3cQ8r6SQ9c7WQ:^8qQ:p9bQ;Z:`Q;c:rQ;n;[R;q;dnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&l!VR,h&itmOXst!U!V!Z#d%m&i&r&t&u&w,s,x2[2_R,o&oT%lm,oR1k,XR,g&gQ&U|S+}&V&WR1^,OR+s&PT&p!W&sT&q!W&sT2^,x2_",
        nodeNames: "\u26a0 ArithOp ArithOp ?. JSXStartTag LineComment BlockComment Script Hashbang ExportDeclaration export Star as VariableName String Escape from ; default FunctionDeclaration async function VariableDefinition > < TypeParamList in out const TypeDefinition extends ThisType this LiteralType ArithOp Number BooleanLiteral TemplateType InterpolationEnd Interpolation InterpolationStart NullType null VoidType void TypeofType typeof MemberExpression . PropertyName [ TemplateString Escape Interpolation super RegExp ] ArrayExpression Spread , } { ObjectExpression Property async get set PropertyDefinition Block : NewTarget new NewExpression ) ( ArgList UnaryExpression delete LogicOp BitOp YieldExpression yield AwaitExpression await ParenthesizedExpression ClassExpression class ClassBody MethodDeclaration Decorator @ MemberExpression PrivatePropertyName CallExpression TypeArgList CompareOp < declare Privacy static abstract override PrivatePropertyDefinition PropertyDeclaration readonly accessor Optional TypeAnnotation Equals StaticBlock FunctionExpression ArrowFunction ParamList ParamList ArrayPattern ObjectPattern PatternProperty Privacy readonly Arrow MemberExpression BinaryExpression ArithOp ArithOp ArithOp ArithOp BitOp CompareOp instanceof satisfies CompareOp BitOp BitOp BitOp LogicOp LogicOp ConditionalExpression LogicOp LogicOp AssignmentExpression UpdateOp PostfixExpression CallExpression InstantiationExpression TaggedTemplateExpression DynamicImport import ImportMeta JSXElement JSXSelfCloseEndTag JSXSelfClosingTag JSXIdentifier JSXBuiltin JSXIdentifier JSXNamespacedName JSXMemberExpression JSXSpreadAttribute JSXAttribute JSXAttributeValue JSXEscape JSXEndTag JSXOpenTag JSXFragmentTag JSXText JSXEscape JSXStartCloseTag JSXCloseTag PrefixCast < ArrowFunction TypeParamList SequenceExpression InstantiationExpression KeyofType keyof UniqueType unique ImportType InferredType infer TypeName ParenthesizedType FunctionSignature ParamList NewSignature IndexedType TupleType Label ArrayType ReadonlyType ObjectType MethodType PropertyType IndexSignature PropertyDefinition CallSignature TypePredicate asserts is NewSignature new UnionType LogicOp IntersectionType LogicOp ConditionalType ParameterizedType ClassDeclaration abstract implements type VariableDeclaration let var using TypeAliasDeclaration InterfaceDeclaration interface EnumDeclaration enum EnumBody NamespaceDeclaration namespace module AmbientDeclaration declare GlobalDeclaration global ClassDeclaration ClassBody AmbientFunctionDeclaration ExportGroup VariableName VariableName ImportDeclaration defer ImportGroup ForStatement for ForSpec ForInSpec ForOfSpec of WhileStatement while WithStatement with DoStatement do IfStatement if else SwitchStatement switch SwitchBody CaseLabel case DefaultLabel TryStatement try CatchClause catch FinallyClause finally ReturnStatement return ThrowStatement throw BreakStatement break ContinueStatement continue DebuggerStatement debugger LabeledStatement ExpressionStatement SingleExpression SingleClassItem",
        maxTerm: 380,
        context: oO,
        nodeProps: [
          ["isolate", -8, 5, 6, 14, 37, 39, 51, 53, 55, ""],
          ["group", -26, 9, 17, 19, 68, 207, 211, 215, 216, 218, 221, 224, 234, 237, 243, 245, 247, 249, 252, 258, 264, 266, 268, 270, 272, 274, 275, "Statement", -34, 13, 14, 32, 35, 36, 42, 51, 54, 55, 57, 62, 70, 72, 76, 80, 82, 84, 85, 110, 111, 120, 121, 136, 139, 141, 142, 143, 144, 145, 147, 148, 167, 169, 171, "Expression", -23, 31, 33, 37, 41, 43, 45, 173, 175, 177, 178, 180, 181, 182, 184, 185, 186, 188, 189, 190, 201, 203, 205, 206, "Type", -3, 88, 103, 109, "ClassItem"],
          ["openedBy", 23, "<", 38, "InterpolationStart", 56, "[", 60, "{", 73, "(", 160, "JSXStartCloseTag"],
          ["closedBy", -2, 24, 168, ">", 40, "InterpolationEnd", 50, "]", 61, "}", 74, ")", 165, "JSXEndTag"]
        ],
        propSources: [NO],
        skippedNodes: [0, 5, 6, 278],
        repeatNodeCount: 37,
        tokenData: "$Fq07[R!bOX%ZXY+gYZ-yZ[+g[]%Z]^.c^p%Zpq+gqr/mrs3cst:_tuEruvJSvwLkwx! Yxy!'iyz!(sz{!)}{|!,q|}!.O}!O!,q!O!P!/Y!P!Q!9j!Q!R#:O!R![#<_![!]#I_!]!^#Jk!^!_#Ku!_!`$![!`!a$$v!a!b$*T!b!c$,r!c!}Er!}#O$-|#O#P$/W#P#Q$4o#Q#R$5y#R#SEr#S#T$7W#T#o$8b#o#p$<r#p#q$=h#q#r$>x#r#s$@U#s$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$I|Er$I|$I}$Dk$I}$JO$Dk$JO$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr(n%d_$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z&j&hT$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c&j&zP;=`<%l&c'|'U]$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!b(SU(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!b(iP;=`<%l'}'|(oP;=`<%l&}'[(y]$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(rp)wU(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)rp*^P;=`<%l)r'[*dP;=`<%l(r#S*nX(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g#S+^P;=`<%l*g(n+dP;=`<%l%Z07[+rq$i&j(Wp(Z!b'|0/lOX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p$f%Z$f$g+g$g#BY%Z#BY#BZ+g#BZ$IS%Z$IS$I_+g$I_$JT%Z$JT$JU+g$JU$KV%Z$KV$KW+g$KW&FU%Z&FU&FV+g&FV;'S%Z;'S;=`+a<%l?HT%Z?HT?HU+g?HUO%Z07[.ST(X#S$i&j'}0/lO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c07[.n_$i&j(Wp(Z!b'}0/lOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)3p/x`$i&j!p),Q(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW1V`#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`2X!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW2d_#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At3l_(V':f$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k(^4r_$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k&z5vX$i&jOr5qrs6cs!^5q!^!_6y!_#o5q#o#p6y#p;'S5q;'S;=`7h<%lO5q&z6jT$d`$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c`6|TOr6yrs7]s;'S6y;'S;=`7b<%lO6y`7bO$d``7eP;=`<%l6y&z7kP;=`<%l5q(^7w]$d`$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!r8uZ(Z!bOY8pYZ6yZr8prs9hsw8pwx6yx#O8p#O#P6y#P;'S8p;'S;=`:R<%lO8p!r9oU$d`(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!r:UP;=`<%l8p(^:[P;=`<%l4k%9[:hh$i&j(Wp(Z!bOY%ZYZ&cZq%Zqr<Srs&}st%ZtuCruw%Zwx(rx!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr(r<__WS$i&j(Wp(Z!bOY<SYZ&cZr<Srs=^sw<Swx@nx!^<S!^!_Bm!_#O<S#O#P>`#P#o<S#o#pBm#p;'S<S;'S;=`Cl<%lO<S(Q=g]WS$i&j(Z!bOY=^YZ&cZw=^wx>`x!^=^!^!_?q!_#O=^#O#P>`#P#o=^#o#p?q#p;'S=^;'S;=`@h<%lO=^&n>gXWS$i&jOY>`YZ&cZ!^>`!^!_?S!_#o>`#o#p?S#p;'S>`;'S;=`?k<%lO>`S?XSWSOY?SZ;'S?S;'S;=`?e<%lO?SS?hP;=`<%l?S&n?nP;=`<%l>`!f?xWWS(Z!bOY?qZw?qwx?Sx#O?q#O#P?S#P;'S?q;'S;=`@b<%lO?q!f@eP;=`<%l?q(Q@kP;=`<%l=^'`@w]WS$i&j(WpOY@nYZ&cZr@nrs>`s!^@n!^!_Ap!_#O@n#O#P>`#P#o@n#o#pAp#p;'S@n;'S;=`Bg<%lO@ntAwWWS(WpOYApZrAprs?Ss#OAp#O#P?S#P;'SAp;'S;=`Ba<%lOAptBdP;=`<%lAp'`BjP;=`<%l@n#WBvYWS(Wp(Z!bOYBmZrBmrs?qswBmwxApx#OBm#O#P?S#P;'SBm;'S;=`Cf<%lOBm#WCiP;=`<%lBm(rCoP;=`<%l<S%9[C}i$i&j(o%1l(Wp(Z!bOY%ZYZ&cZr%Zrs&}st%ZtuCruw%Zwx(rx!Q%Z!Q![Cr![!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr%9[EoP;=`<%lCr07[FRk$i&j(Wp(Z!b$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr+dHRk$i&j(Wp(Z!b$]#tOY%ZYZ&cZr%Zrs&}st%ZtuGvuw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Gv![!^%Z!^!_*g!_!c%Z!c!}Gv!}#O%Z#O#P&c#P#R%Z#R#SGv#S#T%Z#T#oGv#o#p*g#p$g%Z$g;'SGv;'S;=`Iv<%lOGv+dIyP;=`<%lGv07[JPP;=`<%lEr(KWJ_`$i&j(Wp(Z!b#p(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWKl_$i&j$Q(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,#xLva(z+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sv%ZvwM{wx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWNW`$i&j#z(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At! c_(Y';W$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b'l!!i_$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b&z!#mX$i&jOw!#hwx6cx!^!#h!^!_!$Y!_#o!#h#o#p!$Y#p;'S!#h;'S;=`!$r<%lO!#h`!$]TOw!$Ywx7]x;'S!$Y;'S;=`!$l<%lO!$Y`!$oP;=`<%l!$Y&z!$uP;=`<%l!#h'l!%R]$d`$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r!Q!&PZ(WpOY!%zYZ!$YZr!%zrs!$Ysw!%zwx!&rx#O!%z#O#P!$Y#P;'S!%z;'S;=`!']<%lO!%z!Q!&yU$d`(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)r!Q!'`P;=`<%l!%z'l!'fP;=`<%l!!b/5|!'t_!l/.^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#&U!)O_!k!Lf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z-!n!*[b$i&j(Wp(Z!b(U%&f#q(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rxz%Zz{!+d{!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW!+o`$i&j(Wp(Z!b#n(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;x!,|`$i&j(Wp(Z!br+4YOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,$U!.Z_!]+Jf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!/ec$i&j(Wp(Z!b!Q.2^OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!0p!P!Q%Z!Q![!3Y![!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!0ya$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!2O!P!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!2Z_![!L^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!3eg$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!3Y![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S!3Y#S#X%Z#X#Y!4|#Y#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!5Vg$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx{%Z{|!6n|}%Z}!O!6n!O!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!6wc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!8_c$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!9uf$i&j(Wp(Z!b#o(ChOY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcxz!;Zz{#-}{!P!;Z!P!Q#/d!Q!^!;Z!^!_#(i!_!`#7S!`!a#8i!a!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z?O!;fb$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z>^!<w`$i&j(Z!b!X7`OY!<nYZ&cZw!<nwx!=yx!P!<n!P!Q!Eq!Q!^!<n!^!_!Gr!_!}!<n!}#O!KS#O#P!Dy#P#o!<n#o#p!Gr#p;'S!<n;'S;=`!L]<%lO!<n<z!>Q^$i&j!X7`OY!=yYZ&cZ!P!=y!P!Q!>|!Q!^!=y!^!_!@c!_!}!=y!}#O!CW#O#P!Dy#P#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!?Td$i&j!X7`O!^&c!_#W&c#W#X!>|#X#Z&c#Z#[!>|#[#]&c#]#^!>|#^#a&c#a#b!>|#b#g&c#g#h!>|#h#i&c#i#j!>|#j#k!>|#k#m&c#m#n!>|#n#o&c#p;'S&c;'S;=`&w<%lO&c7`!@hX!X7`OY!@cZ!P!@c!P!Q!AT!Q!}!@c!}#O!Ar#O#P!Bq#P;'S!@c;'S;=`!CQ<%lO!@c7`!AYW!X7`#W#X!AT#Z#[!AT#]#^!AT#a#b!AT#g#h!AT#i#j!AT#j#k!AT#m#n!AT7`!AuVOY!ArZ#O!Ar#O#P!B[#P#Q!@c#Q;'S!Ar;'S;=`!Bk<%lO!Ar7`!B_SOY!ArZ;'S!Ar;'S;=`!Bk<%lO!Ar7`!BnP;=`<%l!Ar7`!BtSOY!@cZ;'S!@c;'S;=`!CQ<%lO!@c7`!CTP;=`<%l!@c<z!C][$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#O!CW#O#P!DR#P#Q!=y#Q#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DWX$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DvP;=`<%l!CW<z!EOX$i&jOY!=yYZ&cZ!^!=y!^!_!@c!_#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!EnP;=`<%l!=y>^!Ezl$i&j(Z!b!X7`OY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#W&}#W#X!Eq#X#Z&}#Z#[!Eq#[#]&}#]#^!Eq#^#a&}#a#b!Eq#b#g&}#g#h!Eq#h#i&}#i#j!Eq#j#k!Eq#k#m&}#m#n!Eq#n#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}8r!GyZ(Z!b!X7`OY!GrZw!Grwx!@cx!P!Gr!P!Q!Hl!Q!}!Gr!}#O!JU#O#P!Bq#P;'S!Gr;'S;=`!J|<%lO!Gr8r!Hse(Z!b!X7`OY'}Zw'}x#O'}#P#W'}#W#X!Hl#X#Z'}#Z#[!Hl#[#]'}#]#^!Hl#^#a'}#a#b!Hl#b#g'}#g#h!Hl#h#i'}#i#j!Hl#j#k!Hl#k#m'}#m#n!Hl#n;'S'};'S;=`(f<%lO'}8r!JZX(Z!bOY!JUZw!JUwx!Arx#O!JU#O#P!B[#P#Q!Gr#Q;'S!JU;'S;=`!Jv<%lO!JU8r!JyP;=`<%l!JU8r!KPP;=`<%l!Gr>^!KZ^$i&j(Z!bOY!KSYZ&cZw!KSwx!CWx!^!KS!^!_!JU!_#O!KS#O#P!DR#P#Q!<n#Q#o!KS#o#p!JU#p;'S!KS;'S;=`!LV<%lO!KS>^!LYP;=`<%l!KS>^!L`P;=`<%l!<n=l!Ll`$i&j(Wp!X7`OY!LcYZ&cZr!Lcrs!=ys!P!Lc!P!Q!Mn!Q!^!Lc!^!_# o!_!}!Lc!}#O#%P#O#P!Dy#P#o!Lc#o#p# o#p;'S!Lc;'S;=`#&Y<%lO!Lc=l!Mwl$i&j(Wp!X7`OY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#W(r#W#X!Mn#X#Z(r#Z#[!Mn#[#](r#]#^!Mn#^#a(r#a#b!Mn#b#g(r#g#h!Mn#h#i(r#i#j!Mn#j#k!Mn#k#m(r#m#n!Mn#n#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r8Q# vZ(Wp!X7`OY# oZr# ors!@cs!P# o!P!Q#!i!Q!}# o!}#O#$R#O#P!Bq#P;'S# o;'S;=`#$y<%lO# o8Q#!pe(Wp!X7`OY)rZr)rs#O)r#P#W)r#W#X#!i#X#Z)r#Z#[#!i#[#])r#]#^#!i#^#a)r#a#b#!i#b#g)r#g#h#!i#h#i)r#i#j#!i#j#k#!i#k#m)r#m#n#!i#n;'S)r;'S;=`*Z<%lO)r8Q#$WX(WpOY#$RZr#$Rrs!Ars#O#$R#O#P!B[#P#Q# o#Q;'S#$R;'S;=`#$s<%lO#$R8Q#$vP;=`<%l#$R8Q#$|P;=`<%l# o=l#%W^$i&j(WpOY#%PYZ&cZr#%Prs!CWs!^#%P!^!_#$R!_#O#%P#O#P!DR#P#Q!Lc#Q#o#%P#o#p#$R#p;'S#%P;'S;=`#&S<%lO#%P=l#&VP;=`<%l#%P=l#&]P;=`<%l!Lc?O#&kn$i&j(Wp(Z!b!X7`OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#W%Z#W#X#&`#X#Z%Z#Z#[#&`#[#]%Z#]#^#&`#^#a%Z#a#b#&`#b#g%Z#g#h#&`#h#i%Z#i#j#&`#j#k#&`#k#m%Z#m#n#&`#n#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z9d#(r](Wp(Z!b!X7`OY#(iZr#(irs!Grsw#(iwx# ox!P#(i!P!Q#)k!Q!}#(i!}#O#+`#O#P!Bq#P;'S#(i;'S;=`#,`<%lO#(i9d#)th(Wp(Z!b!X7`OY*gZr*grs'}sw*gwx)rx#O*g#P#W*g#W#X#)k#X#Z*g#Z#[#)k#[#]*g#]#^#)k#^#a*g#a#b#)k#b#g*g#g#h#)k#h#i*g#i#j#)k#j#k#)k#k#m*g#m#n#)k#n;'S*g;'S;=`+Z<%lO*g9d#+gZ(Wp(Z!bOY#+`Zr#+`rs!JUsw#+`wx#$Rx#O#+`#O#P!B[#P#Q#(i#Q;'S#+`;'S;=`#,Y<%lO#+`9d#,]P;=`<%l#+`9d#,cP;=`<%l#(i?O#,o`$i&j(Wp(Z!bOY#,fYZ&cZr#,frs!KSsw#,fwx#%Px!^#,f!^!_#+`!_#O#,f#O#P!DR#P#Q!;Z#Q#o#,f#o#p#+`#p;'S#,f;'S;=`#-q<%lO#,f?O#-tP;=`<%l#,f?O#-zP;=`<%l!;Z07[#.[b$i&j(Wp(Z!b(O0/l!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z07[#/o_$i&j(Wp(Z!bT0/lOY#/dYZ&cZr#/drs#0nsw#/dwx#4Ox!^#/d!^!_#5}!_#O#/d#O#P#1p#P#o#/d#o#p#5}#p;'S#/d;'S;=`#6|<%lO#/d06j#0w]$i&j(Z!bT0/lOY#0nYZ&cZw#0nwx#1px!^#0n!^!_#3R!_#O#0n#O#P#1p#P#o#0n#o#p#3R#p;'S#0n;'S;=`#3x<%lO#0n05W#1wX$i&jT0/lOY#1pYZ&cZ!^#1p!^!_#2d!_#o#1p#o#p#2d#p;'S#1p;'S;=`#2{<%lO#1p0/l#2iST0/lOY#2dZ;'S#2d;'S;=`#2u<%lO#2d0/l#2xP;=`<%l#2d05W#3OP;=`<%l#1p01O#3YW(Z!bT0/lOY#3RZw#3Rwx#2dx#O#3R#O#P#2d#P;'S#3R;'S;=`#3r<%lO#3R01O#3uP;=`<%l#3R06j#3{P;=`<%l#0n05x#4X]$i&j(WpT0/lOY#4OYZ&cZr#4Ors#1ps!^#4O!^!_#5Q!_#O#4O#O#P#1p#P#o#4O#o#p#5Q#p;'S#4O;'S;=`#5w<%lO#4O00^#5XW(WpT0/lOY#5QZr#5Qrs#2ds#O#5Q#O#P#2d#P;'S#5Q;'S;=`#5q<%lO#5Q00^#5tP;=`<%l#5Q05x#5zP;=`<%l#4O01p#6WY(Wp(Z!bT0/lOY#5}Zr#5}rs#3Rsw#5}wx#5Qx#O#5}#O#P#2d#P;'S#5};'S;=`#6v<%lO#5}01p#6yP;=`<%l#5}07[#7PP;=`<%l#/d)3h#7ab$i&j$Q(Ch(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;ZAt#8vb$Z#t$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z'Ad#:Zp$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#U%Z#U#V#?i#V#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#d#Bq#d#l%Z#l#m#Es#m#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#<jk$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#>j_$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#?rd$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#A]f$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Bzc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Dbe$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#E|g$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Gpi$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x#Il_!g$b$i&j$O)Lv(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)[#Jv_al$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f#LS^h#)`#R-<U(Wp(Z!b$n7`OY*gZr*grs'}sw*gwx)rx!P*g!P!Q#MO!Q!^*g!^!_#Mt!_!`$ f!`#O*g#P;'S*g;'S;=`+Z<%lO*g(n#MXX$k&j(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El#M}Z#r(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx!_*g!_!`#Np!`#O*g#P;'S*g;'S;=`+Z<%lO*g(El#NyX$Q(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El$ oX#s(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g*)x$!ga#`*!Y$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`!a$#l!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(K[$#w_#k(Cl$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x$%Vag!*r#s(Ch$f#|$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`$&[!`!a$'f!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$&g_#s(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$'qa#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`!a$(v!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$)R`#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(Kd$*`a(r(Ct$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!a%Z!a!b$+e!b#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$+p`$i&j#{(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z%#`$,}_!|$Ip$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f$.X_!S0,v$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(n$/]Z$i&jO!^$0O!^!_$0f!_#i$0O#i#j$0k#j#l$0O#l#m$2^#m#o$0O#o#p$0f#p;'S$0O;'S;=`$4i<%lO$0O(n$0VT_#S$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c#S$0kO_#S(n$0p[$i&jO!Q&c!Q![$1f![!^&c!_!c&c!c!i$1f!i#T&c#T#Z$1f#Z#o&c#o#p$3|#p;'S&c;'S;=`&w<%lO&c(n$1kZ$i&jO!Q&c!Q![$2^![!^&c!_!c&c!c!i$2^!i#T&c#T#Z$2^#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$2cZ$i&jO!Q&c!Q![$3U![!^&c!_!c&c!c!i$3U!i#T&c#T#Z$3U#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$3ZZ$i&jO!Q&c!Q![$0O![!^&c!_!c&c!c!i$0O!i#T&c#T#Z$0O#Z#o&c#p;'S&c;'S;=`&w<%lO&c#S$4PR!Q![$4Y!c!i$4Y#T#Z$4Y#S$4]S!Q![$4Y!c!i$4Y#T#Z$4Y#q#r$0f(n$4lP;=`<%l$0O#1[$4z_!Y#)l$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$6U`#x(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;p$7c_$i&j(Wp(Z!b(a+4QOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$8qk$i&j(Wp(Z!b(T,2j$_#t(e$I[OY%ZYZ&cZr%Zrs&}st%Ztu$8buw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$8b![!^%Z!^!_*g!_!c%Z!c!}$8b!}#O%Z#O#P&c#P#R%Z#R#S$8b#S#T%Z#T#o$8b#o#p*g#p$g%Z$g;'S$8b;'S;=`$<l<%lO$8b+d$:qk$i&j(Wp(Z!b$_#tOY%ZYZ&cZr%Zrs&}st%Ztu$:fuw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$:f![!^%Z!^!_*g!_!c%Z!c!}$:f!}#O%Z#O#P&c#P#R%Z#R#S$:f#S#T%Z#T#o$:f#o#p*g#p$g%Z$g;'S$:f;'S;=`$<f<%lO$:f+d$<iP;=`<%l$:f07[$<oP;=`<%l$8b#Jf$<{X!_#Hb(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g,#x$=sa(y+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p#q$+e#q;'S%Z;'S;=`+a<%lO%Z)>v$?V_!^(CdvBr$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z?O$@a_!q7`$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$Aq|$i&j(Wp(Z!b'|0/l$]#t(T,2j(e$I[OX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr07[$D|k$i&j(Wp(Z!b'}0/l$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr",
        tokenizers: [lO, TO, uO, xO, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, iO, new tO("$S~RRtu[#O#Pg#S#T#|~_P#o#pb~gOx~~jVO#i!P#i#j!U#j#l!P#l#m!q#m;'S!P;'S;=`#v<%lO!P~!UO!U~~!XS!Q![!e!c!i!e#T#Z!e#o#p#Z~!hR!Q![!q!c!i!q#T#Z!q~!tR!Q![!}!c!i!}#T#Z!}~#QR!Q![!P!c!i!P#T#Z!P~#^R!Q![#g!c!i#g#T#Z#g~#jS!Q![#g!c!i#g#T#Z#g#q#r!P~#yP;=`<%l!P~$RO(c~~", 141, 340), new tO("j~RQYZXz{^~^O(Q~~aP!P!Qd~iO(R~~", 25, 323)],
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
          get: OO => IO[OO] || -1
        }, {
          term: 343,
          get: OO => YO[OO] || -1
        }, {
          term: 95,
          get: OO => XO[OO] || -1
        }],
        tokenPrec: 15201
      });
    var CO = EO(54454),
      PO = EO(54431),
      rO = EO(54439),
      WO = EO(54429);
    const AO = [(0, WO.q)("function ${name}(${params}) {\n\t${}\n}", {
        label: "function",
        detail: "definition",
        type: "keyword"
      }), (0, WO.q)("for (let ${index} = 0; ${index} < ${bound}; ${index}++) {\n\t${}\n}", {
        label: "for",
        detail: "loop",
        type: "keyword"
      }), (0, WO.q)("for (let ${name} of ${collection}) {\n\t${}\n}", {
        label: "for",
        detail: "of loop",
        type: "keyword"
      }), (0, WO.q)("do {\n\t${}\n} while (${})", {
        label: "do",
        detail: "loop",
        type: "keyword"
      }), (0, WO.q)("while (${}) {\n\t${}\n}", {
        label: "while",
        detail: "loop",
        type: "keyword"
      }), (0, WO.q)("try {\n\t${}\n} catch (${error}) {\n\t${}\n}", {
        label: "try",
        detail: "/ catch block",
        type: "keyword"
      }), (0, WO.q)("if (${}) {\n\t${}\n}", {
        label: "if",
        detail: "block",
        type: "keyword"
      }), (0, WO.q)("if (${}) {\n\t${}\n} else {\n\t${}\n}", {
        label: "if",
        detail: "/ else block",
        type: "keyword"
      }), (0, WO.q)("class ${name} {\n\tconstructor(${params}) {\n\t\t${}\n\t}\n}", {
        label: "class",
        detail: "definition",
        type: "keyword"
      }), (0, WO.q)('import {${names}} from "${module}"\n${}', {
        label: "import",
        detail: "named",
        type: "keyword"
      }), (0, WO.q)('import ${name} from "${module}"\n${}', {
        label: "import",
        detail: "default",
        type: "keyword"
      })],
      eO = AO.concat([(0, WO.q)("interface ${name} {\n\t${}\n}", {
        label: "interface",
        detail: "definition",
        type: "keyword"
      }), (0, WO.q)("type ${name} = ${type}", {
        label: "type",
        detail: "definition",
        type: "keyword"
      }), (0, WO.q)("enum ${name} {\n\t${}\n}", {
        label: "enum",
        detail: "definition",
        type: "keyword"
      })]),
      SO = new kO.k,
      MO = new Set(["Script", "Block", "FunctionExpression", "FunctionDeclaration", "ArrowFunction", "MethodDeclaration", "ForStatement"]);

    function Oy(OO) {
      return (yO, EO) => {
        let kO = yO.node.getChild("VariableDefinition");
        return kO && EO(kO, OO), !0
      }
    }
    const yy = ["FunctionDeclaration"],
      Ey = {
        FunctionDeclaration: Oy("function"),
        ClassDeclaration: Oy("class"),
        ClassExpression: () => !0,
        EnumDeclaration: Oy("constant"),
        TypeAliasDeclaration: Oy("type"),
        NamespaceDeclaration: Oy("namespace"),
        VariableDefinition(OO, yO) {
          OO.matchContext(yy) || yO(OO, "variable")
        },
        TypeDefinition(OO, yO) {
          yO(OO, "type")
        },
        __proto__: null
      };

    function ky(OO, yO) {
      let EO = SO.get(yO);
      if (EO) return EO;
      let LO = [],
        zO = !0;

      function nO(yO, EO) {
        let kO = OO.sliceString(yO.from, yO.to);
        LO.push({
          label: kO,
          type: EO
        })
      }
      return yO.cursor(kO.e.IncludeAnonymous).iterate((yO => {
        if (zO) zO = !1;
        else if (yO.name) {
          let OO = Ey[yO.name];
          if (OO && OO(yO, nO) || MO.has(yO.name)) return !1
        } else if (yO.to - yO.from > 8192) {
          for (let EO of ky(OO, yO.node)) LO.push(EO);
          return !1
        }
      })), SO.set(yO, LO), LO
    }
    const Ly = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,
      zy = ["TemplateString", "String", "RegExp", "LineComment", "BlockComment", "VariableDefinition", "TypeDefinition", "Label", "PropertyDefinition", "PropertyName", "PrivatePropertyDefinition", "PrivatePropertyName", "JSXText", "JSXAttributeValue", "JSXOpenTag", "JSXCloseTag", "JSXSelfClosingTag", ".", "?."];

    function ny(OO) {
      let yO = (0, CO.ab)(OO.state).resolveInner(OO.pos, -1);
      if (zy.indexOf(yO.name) > -1) return null;
      let EO = "VariableName" == yO.name || yO.to - yO.from < 20 && Ly.test(OO.state.sliceDoc(yO.from, yO.to));
      if (!EO && !OO.explicit) return null;
      let kO = [];
      for (let LO = yO; LO; LO = LO.parent) MO.has(LO.name) && (kO = kO.concat(ky(OO.state.doc, LO)));
      return {
        options: kO,
        from: EO ? yO.from : OO.pos,
        validFor: Ly
      }
    }
    const dy = CO.g.define({
        name: "javascript",
        parser: aO.configure({
          props: [CO.O.add({
            IfStatement: (0, CO.p)({
              except: /^\s*({|else\b)/
            }),
            TryStatement: (0, CO.p)({
              except: /^\s*({|catch\b|finally\b)/
            }),
            LabeledStatement: CO.w,
            SwitchBody: OO => {
              let yO = OO.textAfter,
                EO = /^\s*\}/.test(yO),
                kO = /^\s*(case|default)\b/.test(yO);
              return OO.baseIndent + (EO ? 0 : kO ? 1 : 2) * OO.unit
            },
            Block: (0, CO.u)({
              closing: "}"
            }),
            ArrowFunction: OO => OO.baseIndent + OO.unit,
            "TemplateString BlockComment": () => null,
            "Statement Property": (0, CO.p)({
              except: /^\s*{/
            }),
            JSXElement(OO) {
              let yO = /^\s*<\//.test(OO.textAfter);
              return OO.lineIndent(OO.node.from) + (yO ? 0 : OO.unit)
            },
            JSXEscape(OO) {
              let yO = /\s*\}/.test(OO.textAfter);
              return OO.lineIndent(OO.node.from) + (yO ? 0 : OO.unit)
            },
            "JSXOpenTag JSXSelfClosingTag": OO => OO.column(OO.node.from) + OO.unit
          }), CO.G.add({
            "Block ClassBody SwitchBody EnumBody ObjectExpression ArrayExpression ObjectType": CO.z,
            BlockComment: OO => ({
              from: OO.from + 2,
              to: OO.to - 2
            }),
            JSXElement(OO) {
              let yO = OO.firstChild;
              if (!yO || "JSXSelfClosingTag" == yO.name) return null;
              let EO = OO.lastChild;
              return {
                from: yO.to,
                to: EO.type.isError ? OO.to : EO.from
              }
            },
            "JSXSelfClosingTag JSXOpenTag"(OO) {
              var yO;
              let EO = null === (yO = OO.firstChild) || void 0 === yO ? void 0 : yO.nextSibling,
                kO = OO.lastChild;
              return !EO || EO.type.isError ? null : {
                from: EO.to,
                to: kO.type.isError ? OO.to : kO.from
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
      By = {
        test: OO => /^JSX/.test(OO.name),
        facet: (0, CO.t)({
          commentTokens: {
            block: {
              open: "{/*",
              close: "*/}"
            }
          }
        })
      },
      Hy = dy.configure({
        dialect: "ts"
      }, "typescript"),
      Qy = dy.configure({
        dialect: "jsx",
        props: [CO.Y.add((OO => OO.isTop ? [By] : void 0))]
      }),
      hy = dy.configure({
        dialect: "jsx ts",
        props: [CO.Y.add((OO => OO.isTop ? [By] : void 0))]
      }, "typescript");
    let Vy = OO => ({
      label: OO,
      type: "keyword"
    });
    const ty = "break case const continue default delete export extends false finally in instanceof let new return static super switch this throw true typeof var yield".split(" ").map(Vy),
      gy = ty.concat(["declare", "implements", "private", "protected", "public"].map(Vy));

    function wy() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        yO = OO.jsx ? OO.typescript ? hy : Qy : OO.typescript ? Hy : dy,
        EO = OO.typescript ? eO.concat(gy) : AO.concat(ty);
      return new CO.k(yO, [dy.data.of({
        autocomplete: (0, WO.m)(zy, (0, WO.g)(EO))
      }), dy.data.of({
        autocomplete: ny
      }), OO.jsx ? Uy : []])
    }

    function by(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : OO.length;
      for (let kO = null === yO || void 0 === yO ? void 0 : yO.firstChild; kO; kO = kO.nextSibling)
        if ("JSXIdentifier" == kO.name || "JSXBuiltin" == kO.name || "JSXNamespacedName" == kO.name || "JSXMemberExpression" == kO.name) return OO.sliceString(kO.from, Math.min(kO.to, EO));
      return ""
    }
    const Dy = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      Uy = rO.i.inputHandler.of(((OO, yO, EO, kO, LO) => {
        if ((Dy ? OO.composing : OO.compositionStarted) || OO.state.readOnly || yO != EO || ">" != kO && "/" != kO || !dy.isActiveAt(OO.state, yO, -1)) return !1;
        let zO = LO(),
          {
            state: nO
          } = zO,
          dO = nO.changeByRange((OO => {
            var yO;
            let EO, {
                head: LO
              } = OO,
              zO = (0, CO.ab)(nO).resolveInner(LO - 1, -1);
            if ("JSXStartTag" == zO.name && (zO = zO.parent), nO.doc.sliceString(LO - 1, LO) != kO || "JSXAttributeValue" == zO.name && zO.to > LO);
            else {
              if (">" == kO && "JSXFragmentTag" == zO.name) return {
                range: OO,
                changes: {
                  from: LO,
                  insert: "</>"
                }
              };
              if ("/" == kO && "JSXStartCloseTag" == zO.name) {
                let OO = zO.parent,
                  kO = OO.parent;
                if (kO && OO.from == LO - 2 && ((EO = by(nO.doc, kO.firstChild, LO)) || "JSXFragmentTag" == (null === (yO = kO.firstChild) || void 0 === yO ? void 0 : yO.name))) {
                  let OO = `${EO}>`;
                  return {
                    range: PO.o.cursor(LO + OO.length, -1),
                    changes: {
                      from: LO,
                      insert: OO
                    }
                  }
                }
              } else if (">" == kO) {
                let yO = function(OO) {
                  for (;;) {
                    if ("JSXOpenTag" == OO.name || "JSXSelfClosingTag" == OO.name || "JSXFragmentTag" == OO.name) return OO;
                    if ("JSXEscape" == OO.name || !OO.parent) return null;
                    OO = OO.parent
                  }
                }(zO);
                if (yO && "JSXOpenTag" == yO.name && !/^\/?>|^<\//.test(nO.doc.sliceString(LO, LO + 2)) && (EO = by(nO.doc, yO, LO))) return {
                  range: OO,
                  changes: {
                    from: LO,
                    insert: `</${EO}>`
                  }
                }
              }
            }
            return {
              range: OO
            }
          }));
        return !dO.changes.empty && (OO.dispatch([zO, nO.update(dO, {
          userEvent: "input.complete",
          scrollIntoView: !0
        })]), !0)
      }))
  },
  54454: (OO, yO, EO) => {
    EO.d(yO, {
      $: () => bO,
      D: () => Hy,
      G: () => WO,
      I: () => DO,
      J: () => jO,
      L: () => oO,
      O: () => lO,
      P: () => PO,
      S: () => sO,
      T: () => mO,
      X: () => Yy,
      Y: () => hO,
      Z: () => Gy,
      ab: () => wO,
      e: () => Ky,
      f: () => iO,
      g: () => gO,
      k: () => JO,
      l: () => qy,
      p: () => aO,
      s: () => Jy,
      t: () => QO,
      u: () => IO,
      w: () => XO,
      x: () => Uy,
      z: () => AO
    });
    var kO, LO = EO(54462),
      zO = EO(54431),
      nO = EO(54439),
      dO = EO(54469),
      BO = EO(54446);
    const HO = new LO.g;

    function QO(OO) {
      return zO.s.define({
        combine: OO ? yO => yO.concat(OO) : void 0
      })
    }
    const hO = new LO.g;
    class VO {
      constructor(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this.data = OO, this.name = kO, zO.q.prototype.hasOwnProperty("tree") || Object.defineProperty(zO.q.prototype, "tree", {
          get() {
            return wO(this)
          }
        }), this.parser = yO, this.extension = [vO.of(this), zO.q.languageData.of(((OO, yO, EO) => {
          let kO = tO(OO, yO, EO),
            LO = kO.type.prop(HO);
          if (!LO) return [];
          let zO = OO.facet(LO),
            nO = kO.type.prop(hO);
          if (nO) {
            let LO = kO.resolve(yO - kO.from, EO);
            for (let yO of nO)
              if (yO.test(LO, OO)) {
                let EO = OO.facet(yO.facet);
                return "replace" == yO.type ? EO : EO.concat(zO)
              }
          }
          return zO
        }))].concat(EO)
      }
      isActiveAt(OO, yO) {
        return tO(OO, yO, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1).type.prop(HO) == this.data
      }
      findRegions(OO) {
        let yO = OO.facet(vO);
        if ((null === yO || void 0 === yO ? void 0 : yO.data) == this.data) return [{
          from: 0,
          to: OO.doc.length
        }];
        if (!yO || !yO.allowsNesting) return [];
        let EO = [],
          kO = (OO, yO) => {
            if (OO.prop(HO) == this.data) return void EO.push({
              from: yO,
              to: yO + OO.length
            });
            let zO = OO.prop(LO.g.mounted);
            if (zO) {
              if (zO.tree.prop(HO) == this.data) {
                if (zO.overlay)
                  for (let OO of zO.overlay) EO.push({
                    from: OO.from + yO,
                    to: OO.to + yO
                  });
                else EO.push({
                  from: yO,
                  to: yO + OO.length
                });
                return
              }
              if (zO.overlay) {
                let OO = EO.length;
                if (kO(zO.tree, zO.overlay[0].from + yO), EO.length > OO) return
              }
            }
            for (let EO = 0; EO < OO.children.length; EO++) {
              let zO = OO.children[EO];
              zO instanceof LO.t && kO(zO, OO.positions[EO] + yO)
            }
          };
        return kO(wO(OO), 0), EO
      }
      get allowsNesting() {
        return !0
      }
    }

    function tO(OO, yO, EO) {
      let kO = OO.facet(vO),
        zO = wO(OO).topNode;
      if (!kO || kO.allowsNesting)
        for (let nO = zO; nO; nO = nO.enter(yO, EO, LO.e.ExcludeBuffers | LO.e.EnterBracketed)) nO.type.isTop && (zO = nO);
      return zO
    }
    VO.setState = zO.K.define();
    class gO extends VO {
      constructor(OO, yO, EO) {
        super(OO, yO, [], EO), this.parser = yO
      }
      static define(OO) {
        let yO = QO(OO.languageData);
        return new gO(yO, OO.parser.configure({
          props: [HO.add((OO => OO.isTop ? yO : void 0))]
        }), OO.name)
      }
      configure(OO, yO) {
        return new gO(this.data, this.parser.configure(OO), yO || this.name)
      }
      get allowsNesting() {
        return this.parser.hasWrappers()
      }
    }

    function wO(OO) {
      let yO = OO.field(VO.state, !1);
      return yO ? yO.tree : LO.t.empty
    }

    function bO(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OO.doc.length;
      var EO;
      return (null === (EO = OO.field(VO.state, !1)) || void 0 === EO ? void 0 : EO.context.isDone(yO)) || !1
    }

    function DO(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OO.viewport.to,
        EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        kO = function(OO, yO) {
          let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
          var kO;
          let LO = null === (kO = OO.field(VO.state, !1)) || void 0 === kO ? void 0 : kO.context;
          if (!LO) return null;
          let zO = LO.viewport;
          LO.updateViewport({
            from: 0,
            to: yO
          });
          let nO = LO.isDone(yO) || LO.work(EO, yO) ? LO.tree : null;
          return LO.updateViewport(zO), nO
        }(OO.state, yO, EO);
      return kO != wO(OO.state) && OO.dispatch({}), !!kO
    }
    class UO {
      constructor(OO) {
        this.doc = OO, this.cursorPos = 0, this.string = "", this.cursor = OO.iter()
      }
      get length() {
        return this.doc.length
      }
      syncTo(OO) {
        return this.string = this.cursor.next(OO - this.cursorPos).value, this.cursorPos = OO + this.string.length, this.cursorPos - this.string.length
      }
      chunk(OO) {
        return this.syncTo(OO), this.string
      }
      get lineChunks() {
        return !0
      }
      read(OO, yO) {
        let EO = this.cursorPos - this.string.length;
        return OO < EO || yO >= this.cursorPos ? this.doc.sliceString(OO, yO) : this.string.slice(OO - EO, yO - EO)
      }
    }
    let RO = null;
    class KO {
      constructor(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          kO = arguments.length > 3 ? arguments[3] : void 0,
          LO = arguments.length > 4 ? arguments[4] : void 0,
          zO = arguments.length > 5 ? arguments[5] : void 0,
          nO = arguments.length > 6 ? arguments[6] : void 0,
          dO = arguments.length > 7 ? arguments[7] : void 0;
        this.parser = OO, this.state = yO, this.fragments = EO, this.tree = kO, this.treeLen = LO, this.viewport = zO, this.skipped = nO, this.scheduleOn = dO, this.parse = null, this.tempSkipped = []
      }
      static create(OO, yO, EO) {
        return new KO(OO, yO, [], LO.t.empty, 0, EO, [], null)
      }
      startParse() {
        return this.parser.startParse(new UO(this.state.doc), this.fragments)
      }
      work(OO, yO) {
        return null != yO && yO >= this.state.doc.length && (yO = void 0), this.tree != LO.t.empty && this.isDone(null !== yO && void 0 !== yO ? yO : this.state.doc.length) ? (this.takeTree(), !0) : this.withContext((() => {
          var EO;
          if ("number" == typeof OO) {
            let yO = Date.now() + OO;
            OO = () => Date.now() > yO
          }
          for (this.parse || (this.parse = this.startParse()), null != yO && (null == this.parse.stoppedAt || this.parse.stoppedAt > yO) && yO < this.state.doc.length && this.parse.stopAt(yO);;) {
            let kO = this.parse.advance();
            if (kO) {
              if (this.fragments = this.withoutTempSkipped(LO.p.addTree(kO, this.fragments, null != this.parse.stoppedAt)), this.treeLen = null !== (EO = this.parse.stoppedAt) && void 0 !== EO ? EO : this.state.doc.length, this.tree = kO, this.parse = null, !(this.treeLen < (null !== yO && void 0 !== yO ? yO : this.state.doc.length))) return !0;
              this.parse = this.startParse()
            }
            if (OO()) return !1
          }
        }))
      }
      takeTree() {
        let OO, yO;
        this.parse && (OO = this.parse.parsedPos) >= this.treeLen && ((null == this.parse.stoppedAt || this.parse.stoppedAt > OO) && this.parse.stopAt(OO), this.withContext((() => {
          for (; !(yO = this.parse.advance()););
        })), this.treeLen = OO, this.tree = yO, this.fragments = this.withoutTempSkipped(LO.p.addTree(this.tree, this.fragments, !0)), this.parse = null)
      }
      withContext(OO) {
        let yO = RO;
        RO = this;
        try {
          return OO()
        } finally {
          RO = yO
        }
      }
      withoutTempSkipped(OO) {
        for (let yO; yO = this.tempSkipped.pop();) OO = cO(OO, yO.from, yO.to);
        return OO
      }
      changes(OO, yO) {
        let {
          fragments: EO,
          tree: kO,
          treeLen: zO,
          viewport: nO,
          skipped: dO
        } = this;
        if (this.takeTree(), !OO.empty) {
          let yO = [];
          if (OO.iterChangedRanges(((OO, EO, kO, LO) => yO.push({
              fromA: OO,
              toA: EO,
              fromB: kO,
              toB: LO
            }))), EO = LO.p.applyChanges(EO, yO), kO = LO.t.empty, zO = 0, nO = {
              from: OO.mapPos(nO.from, -1),
              to: OO.mapPos(nO.to, 1)
            }, this.skipped.length) {
            dO = [];
            for (let yO of this.skipped) {
              let EO = OO.mapPos(yO.from, 1),
                kO = OO.mapPos(yO.to, -1);
              EO < kO && dO.push({
                from: EO,
                to: kO
              })
            }
          }
        }
        return new KO(this.parser, yO, EO, kO, zO, nO, dO, this.scheduleOn)
      }
      updateViewport(OO) {
        if (this.viewport.from == OO.from && this.viewport.to == OO.to) return !1;
        this.viewport = OO;
        let yO = this.skipped.length;
        for (let EO = 0; EO < this.skipped.length; EO++) {
          let {
            from: yO,
            to: kO
          } = this.skipped[EO];
          yO < OO.to && kO > OO.from && (this.fragments = cO(this.fragments, yO, kO), this.skipped.splice(EO--, 1))
        }
        return !(this.skipped.length >= yO) && (this.reset(), !0)
      }
      reset() {
        this.parse && (this.takeTree(), this.parse = null)
      }
      skipUntilInView(OO, yO) {
        this.skipped.push({
          from: OO,
          to: yO
        })
      }
      static getSkippingParser(OO) {
        return new class extends LO.l {
          createParse(yO, EO, kO) {
            let zO = kO[0].from,
              nO = kO[kO.length - 1].to;
            return {
              parsedPos: zO,
              advance() {
                let yO = RO;
                if (yO) {
                  for (let OO of kO) yO.tempSkipped.push(OO);
                  OO && (yO.scheduleOn = yO.scheduleOn ? Promise.all([yO.scheduleOn, OO]) : OO)
                }
                return this.parsedPos = nO, new LO.t(LO.i.none, [], [], nO - zO)
              },
              stoppedAt: null,
              stopAt() {}
            }
          }
        }
      }
      isDone(OO) {
        OO = Math.min(OO, this.state.doc.length);
        let yO = this.fragments;
        return this.treeLen >= OO && yO.length && 0 == yO[0].from && yO[0].to >= OO
      }
      static get() {
        return RO
      }
    }

    function cO(OO, yO, EO) {
      return LO.p.applyChanges(OO, [{
        fromA: yO,
        toA: EO,
        fromB: yO,
        toB: EO
      }])
    }
    class FO {
      constructor(OO) {
        this.context = OO, this.tree = OO.tree
      }
      apply(OO) {
        if (!OO.docChanged && this.tree == this.context.tree) return this;
        let yO = this.context.changes(OO.changes, OO.state),
          EO = this.context.treeLen == OO.startState.doc.length ? void 0 : Math.max(OO.changes.mapPos(this.context.treeLen), yO.viewport.to);
        return yO.work(20, EO) || yO.takeTree(), new FO(yO)
      }
      static init(OO) {
        let yO = Math.min(3e3, OO.doc.length),
          EO = KO.create(OO.facet(vO).parser, OO, {
            from: 0,
            to: yO
          });
        return EO.work(20, yO) || EO.takeTree(), new FO(EO)
      }
    }
    VO.state = zO.M.define({
      create: FO.init,
      update(OO, yO) {
        for (let EO of yO.effects)
          if (EO.is(VO.setState)) return EO.value;
        return yO.startState.facet(vO) != yO.state.facet(vO) ? FO.init(yO.state) : OO.apply(yO)
      }
    });
    let fO = OO => {
      let yO = setTimeout((() => OO()), 500);
      return () => clearTimeout(yO)
    };
    "undefined" != typeof requestIdleCallback && (fO = OO => {
      let yO = -1,
        EO = setTimeout((() => {
          yO = requestIdleCallback(OO, {
            timeout: 400
          })
        }), 100);
      return () => yO < 0 ? clearTimeout(EO) : cancelIdleCallback(yO)
    });
    const GO = "undefined" != typeof navigator && (null === (kO = navigator.scheduling) || void 0 === kO ? void 0 : kO.isInputPending) ? () => navigator.scheduling.isInputPending() : null,
      ZO = nO.q.fromClass(class {
        constructor(OO) {
          this.view = OO, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork()
        }
        update(OO) {
          let yO = this.view.state.field(VO.state).context;
          (yO.updateViewport(OO.view.viewport) || this.view.viewport.to > yO.treeLen) && this.scheduleWork(), (OO.docChanged || OO.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(yO)
        }
        scheduleWork() {
          if (this.working) return;
          let {
            state: OO
          } = this.view, yO = OO.field(VO.state);
          yO.tree == yO.context.tree && yO.context.isDone(OO.doc.length) || (this.working = fO(this.work))
        }
        work(OO) {
          this.working = null;
          let yO = Date.now();
          if (this.chunkEnd < yO && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = yO + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return;
          let {
            state: EO,
            viewport: {
              to: kO
            }
          } = this.view, LO = EO.field(VO.state);
          if (LO.tree == LO.context.tree && LO.context.isDone(kO + 1e5)) return;
          let zO = Date.now() + Math.min(this.chunkBudget, 100, OO && !GO ? Math.max(25, OO.timeRemaining() - 5) : 1e9),
            nO = LO.context.treeLen < kO && EO.doc.length > kO + 1e3,
            dO = LO.context.work((() => GO && GO() || Date.now() > zO), kO + (nO ? 0 : 1e5));
          this.chunkBudget -= Date.now() - yO, (dO || this.chunkBudget <= 0) && (LO.context.takeTree(), this.view.dispatch({
            effects: VO.setState.of(new FO(LO.context))
          })), this.chunkBudget > 0 && (!dO || nO) && this.scheduleWork(), this.checkAsyncSchedule(LO.context)
        }
        checkAsyncSchedule(OO) {
          OO.scheduleOn && (this.workScheduled++, OO.scheduleOn.then((() => this.scheduleWork())).catch((OO => (0, nO.X)(this.view.state, OO))).then((() => this.workScheduled--)), OO.scheduleOn = null)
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
      vO = zO.s.define({
        combine: OO => OO.length ? OO[0] : null,
        enables: OO => [VO.state, ZO, nO.i.contentAttributes.compute([OO], (yO => {
          let EO = yO.facet(OO);
          return EO && EO.name ? {
            "data-language": EO.name
          } : {}
        }))]
      });
    class JO {
      constructor(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        this.language = OO, this.support = yO, this.extension = [OO, yO]
      }
    }
    const pO = zO.s.define(),
      mO = zO.s.define({
        combine: OO => {
          if (!OO.length) return "  ";
          let yO = OO[0];
          if (!yO || /\S/.test(yO) || Array.from(yO).some((OO => OO != yO[0]))) throw new Error("Invalid indent unit: " + JSON.stringify(OO[0]));
          return yO
        }
      });

    function jO(OO) {
      let yO = OO.facet(mO);
      return 9 == yO.charCodeAt(0) ? OO.tabSize * yO.length : yO.length
    }

    function sO(OO, yO) {
      let EO = "",
        kO = OO.tabSize,
        LO = OO.facet(mO)[0];
      if ("\t" == LO) {
        for (; yO >= kO;) EO += "\t", yO -= kO;
        LO = " "
      }
      for (let zO = 0; zO < yO; zO++) EO += LO;
      return EO
    }

    function oO(OO, yO) {
      OO instanceof zO.q && (OO = new iO(OO));
      for (let kO of OO.state.facet(pO)) {
        let EO = kO(OO, yO);
        if (void 0 !== EO) return EO
      }
      let EO = wO(OO.state);
      return EO.length >= yO ? function(OO, yO, EO) {
        let kO = yO.resolveStack(EO),
          LO = yO.resolveInner(EO, -1).resolve(EO, 0).enterUnfinishedNodesBefore(EO);
        if (LO != kO.node) {
          let OO = [];
          for (let yO = LO; yO && !(yO.from < kO.node.from || yO.to > kO.node.to || yO.from == kO.node.from && yO.type == kO.node.type); yO = yO.parent) OO.push(yO);
          for (let yO = OO.length - 1; yO >= 0; yO--) kO = {
            node: OO[yO],
            next: kO
          }
        }
        return TO(kO, OO, EO)
      }(OO, EO, yO) : null
    }
    class iO {
      constructor(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.state = OO, this.options = yO, this.unit = jO(OO)
      }
      lineAt(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          EO = this.state.doc.lineAt(OO),
          {
            simulateBreak: kO,
            simulateDoubleBreak: LO
          } = this.options;
        return null != kO && kO >= EO.from && kO <= EO.to ? LO && kO == OO ? {
          text: "",
          from: OO
        } : (yO < 0 ? kO < OO : kO <= OO) ? {
          text: EO.text.slice(kO - EO.from),
          from: kO
        } : {
          text: EO.text.slice(0, kO - EO.from),
          from: EO.from
        } : EO
      }
      textAfterPos(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        if (this.options.simulateDoubleBreak && OO == this.options.simulateBreak) return "";
        let {
          text: EO,
          from: kO
        } = this.lineAt(OO, yO);
        return EO.slice(OO - kO, Math.min(EO.length, OO + 100 - kO))
      }
      column(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: EO,
            from: kO
          } = this.lineAt(OO, yO),
          LO = this.countColumn(EO, OO - kO),
          zO = this.options.overrideIndentation ? this.options.overrideIndentation(kO) : -1;
        return zO > -1 && (LO += zO - this.countColumn(EO, EO.search(/\S|$/))), LO
      }
      countColumn(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OO.length;
        return (0, zO.bb)(OO, this.state.tabSize, yO)
      }
      lineIndent(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: EO,
            from: kO
          } = this.lineAt(OO, yO),
          LO = this.options.overrideIndentation;
        if (LO) {
          let OO = LO(kO);
          if (OO > -1) return OO
        }
        return this.countColumn(EO, EO.search(/\S|$/))
      }
      get simulatedBreak() {
        return this.options.simulateBreak || null
      }
    }
    const lO = new LO.g;

    function TO(OO, yO, EO) {
      for (let kO = OO; kO; kO = kO.next) {
        let OO = uO(kO.node);
        if (OO) return OO(xO.create(yO, EO, kO))
      }
      return 0
    }

    function uO(OO) {
      let yO = OO.type.prop(lO);
      if (yO) return yO;
      let EO, kO = OO.firstChild;
      if (kO && (EO = kO.type.prop(LO.g.closedBy))) {
        let yO = OO.lastChild,
          kO = yO && EO.indexOf(yO.name) > -1;
        return OO => YO(OO, !0, 1, void 0, kO && ! function(OO) {
          return OO.pos == OO.options.simulateBreak && OO.options.simulateDoubleBreak
        }(OO) ? yO.from : void 0)
      }
      return null == OO.parent ? qO : null
    }

    function qO() {
      return 0
    }
    class xO extends iO {
      constructor(OO, yO, EO) {
        super(OO.state, OO.options), this.base = OO, this.pos = yO, this.context = EO
      }
      get node() {
        return this.context.node
      }
      static create(OO, yO, EO) {
        return new xO(OO, yO, EO)
      }
      get textAfter() {
        return this.textAfterPos(this.pos)
      }
      get baseIndent() {
        return this.baseIndentFor(this.node)
      }
      baseIndentFor(OO) {
        let yO = this.state.doc.lineAt(OO.from);
        for (;;) {
          let EO = OO.resolve(yO.from);
          for (; EO.parent && EO.parent.from == EO.from;) EO = EO.parent;
          if (NO(EO, OO)) break;
          yO = this.state.doc.lineAt(EO.from)
        }
        return this.lineIndent(yO.from)
      }
      continue () {
        return TO(this.context.next, this.base, this.pos)
      }
    }

    function NO(OO, yO) {
      for (let EO = yO; EO; EO = EO.parent)
        if (OO == EO) return !0;
      return !1
    }

    function IO(OO) {
      let {
        closing: yO,
        align: EO = !0,
        units: kO = 1
      } = OO;
      return OO => YO(OO, EO, kO, yO)
    }

    function YO(OO, yO, EO, kO, LO) {
      let zO = OO.textAfter,
        nO = zO.match(/^\s*/)[0].length,
        dO = kO && zO.slice(nO, nO + kO.length) == kO || LO == OO.pos + nO,
        BO = yO ? function(OO) {
          let yO = OO.node,
            EO = yO.childAfter(yO.from),
            kO = yO.lastChild;
          if (!EO) return null;
          let LO = OO.options.simulateBreak,
            zO = OO.state.doc.lineAt(EO.from),
            nO = null == LO || LO <= zO.from ? zO.to : Math.min(zO.to, LO);
          for (let dO = EO.to;;) {
            let OO = yO.childAfter(dO);
            if (!OO || OO == kO) return null;
            if (!OO.type.isSkipped) {
              if (OO.from >= nO) return null;
              let yO = /^ */.exec(zO.text.slice(EO.to - zO.from))[0].length;
              return {
                from: EO.from,
                to: EO.to + yO
              }
            }
            dO = OO.to
          }
        }(OO) : null;
      return BO ? dO ? OO.column(BO.from) : OO.column(BO.to) : OO.baseIndent + (dO ? 0 : OO.unit * EO)
    }
    const XO = OO => OO.baseIndent;

    function aO() {
      let {
        except: OO,
        units: yO = 1
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return EO => {
        let kO = OO && OO.test(EO.textAfter);
        return EO.baseIndent + (kO ? 0 : yO * EO.unit)
      }
    }
    const CO = 200;

    function PO() {
      return zO.q.transactionFilter.of((OO => {
        if (!OO.docChanged || !OO.isUserEvent("input.type") && !OO.isUserEvent("input.complete")) return OO;
        let yO = OO.startState.languageDataAt("indentOnInput", OO.startState.selection.main.head);
        if (!yO.length) return OO;
        let EO = OO.newDoc,
          {
            head: kO
          } = OO.newSelection.main,
          LO = EO.lineAt(kO);
        if (kO > LO.from + CO) return OO;
        let zO = EO.sliceString(LO.from, kO);
        if (!yO.some((OO => OO.test(zO)))) return OO;
        let {
          state: nO
        } = OO, dO = -1, BO = [];
        for (let {
            head: HO
          }
          of nO.selection.zV) {
          let OO = nO.doc.lineAt(HO);
          if (OO.from == dO) continue;
          dO = OO.from;
          let yO = oO(nO, OO.from);
          if (null == yO) continue;
          let EO = /^\s*/.exec(OO.text)[0],
            kO = sO(nO, yO);
          EO != kO && BO.push({
            from: OO.from,
            to: OO.from + EO.length,
            insert: kO
          })
        }
        return BO.length ? [OO, {
          changes: BO,
          sequential: !0
        }] : OO
      }))
    }
    const rO = zO.s.define(),
      WO = new LO.g;

    function AO(OO) {
      let yO = OO.firstChild,
        EO = OO.lastChild;
      return yO && yO.to < EO.from ? {
        from: yO.to,
        to: EO.type.isError ? OO.to : EO.from
      } : null
    }

    function eO(OO) {
      let yO = OO.lastChild;
      return yO && yO.to == OO.to && yO.type.isError
    }

    function SO(OO, yO, EO) {
      for (let kO of OO.facet(rO)) {
        let LO = kO(OO, yO, EO);
        if (LO) return LO
      }
      return function(OO, yO, EO) {
        let kO = wO(OO);
        if (kO.length < EO) return null;
        let LO = null;
        for (let zO = kO.resolveStack(EO, 1); zO; zO = zO.next) {
          let nO = zO.node;
          if (nO.to <= EO || nO.from > EO) continue;
          if (LO && nO.from < yO) break;
          let dO = nO.type.prop(WO);
          if (dO && (nO.to < kO.length - 50 || kO.length == OO.doc.length || !eO(nO))) {
            let kO = dO(nO, OO);
            kO && kO.from <= EO && kO.from >= yO && kO.to > EO && (LO = kO)
          }
        }
        return LO
      }(OO, yO, EO)
    }

    function MO(OO, yO) {
      let EO = yO.mapPos(OO.from, 1),
        kO = yO.mapPos(OO.to, -1);
      return EO >= kO ? void 0 : {
        from: EO,
        to: kO
      }
    }
    const Oy = zO.K.define({
        map: MO
      }),
      yy = zO.K.define({
        map: MO
      });

    function Ey(OO) {
      let yO = [];
      for (let {
          head: EO
        }
        of OO.state.selection.zV) yO.some((OO => OO.from <= EO && OO.to >= EO)) || yO.push(OO.lineBlockAt(EO));
      return yO
    }
    const ky = zO.M.define({
      create: () => nO.c.none,
      update(OO, yO) {
        yO.isUserEvent("delete") && yO.changes.iterChangedRanges(((yO, EO) => OO = Ly(OO, yO, EO))), OO = OO.map(yO.changes);
        for (let EO of yO.effects)
          if (EO.is(Oy) && !ny(OO, EO.value.from, EO.value.to)) {
            let {
              preparePlaceholder: kO
            } = yO.state.facet(hy), LO = kO ? nO.c.replace({
              widget: new wy(kO(yO.state, EO.value))
            }) : gy;
            OO = OO.update({
              add: [LO.range(EO.value.from, EO.value.to)]
            })
          } else EO.is(yy) && (OO = OO.update({
            filter: (OO, yO) => EO.value.from != OO || EO.value.to != yO,
            filterFrom: EO.value.from,
            filterTo: EO.value.to
          }));
        return yO.selection && (OO = Ly(OO, yO.selection.main.head)), OO
      },
      provide: OO => nO.i.ik.from(OO),
      toJSON(OO, yO) {
        let EO = [];
        return OO.between(0, yO.doc.length, ((OO, yO) => {
          EO.push(OO, yO)
        })), EO
      },
      fromJSON(OO) {
        if (!Array.isArray(OO) || OO.length % 2) throw new RangeError("Invalid JSON for fold state");
        let yO = [];
        for (let EO = 0; EO < OO.length;) {
          let kO = OO[EO++],
            LO = OO[EO++];
          if ("number" != typeof kO || "number" != typeof LO) throw new RangeError("Invalid JSON for fold state");
          yO.push(gy.range(kO, LO))
        }
        return nO.c.set(yO, !0)
      }
    });

    function Ly(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : yO,
        kO = !1;
      return OO.between(yO, EO, ((OO, LO) => {
        OO < EO && LO > yO && (kO = !0)
      })), kO ? OO.update({
        filterFrom: yO,
        filterTo: EO,
        filter: (OO, kO) => OO >= EO || kO <= yO
      }) : OO
    }

    function zy(OO, yO, EO) {
      var kO;
      let LO = null;
      return null === (kO = OO.field(ky, !1)) || void 0 === kO || kO.between(yO, EO, ((OO, yO) => {
        (!LO || LO.from > OO) && (LO = {
          from: OO,
          to: yO
        })
      })), LO
    }

    function ny(OO, yO, EO) {
      let kO = !1;
      return OO.between(yO, yO, ((OO, LO) => {
        OO == yO && LO == EO && (kO = !0)
      })), kO
    }

    function dy(OO, yO) {
      return OO.field(ky, !1) ? yO : yO.concat(zO.K.appendConfig.of(Vy()))
    }

    function By(OO, yO) {
      let EO = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
        kO = OO.state.doc.lineAt(yO.from).number,
        LO = OO.state.doc.lineAt(yO.to).number;
      return nO.i.announce.of(`${OO.state.phrase(EO?"Folded lines":"Unfolded lines")} ${kO} ${OO.state.phrase("to")} ${LO}.`)
    }
    const Hy = [{
        key: "Ctrl-Shift-[",
        mac: "Cmd-Alt-[",
        run: OO => {
          for (let yO of Ey(OO)) {
            let EO = SO(OO.state, yO.from, yO.to);
            if (EO) return OO.dispatch({
              effects: dy(OO.state, [Oy.of(EO), By(OO, EO)])
            }), !0
          }
          return !1
        }
      }, {
        key: "Ctrl-Shift-]",
        mac: "Cmd-Alt-]",
        run: OO => {
          if (!OO.state.field(ky, !1)) return !1;
          let yO = [];
          for (let EO of Ey(OO)) {
            let kO = zy(OO.state, EO.from, EO.to);
            kO && yO.push(yy.of(kO), By(OO, kO, !1))
          }
          return yO.length && OO.dispatch({
            effects: yO
          }), yO.length > 0
        }
      }, {
        key: "Ctrl-Alt-[",
        run: OO => {
          let {
            state: yO
          } = OO, EO = [];
          for (let kO = 0; kO < yO.doc.length;) {
            let LO = OO.lineBlockAt(kO),
              zO = SO(yO, LO.from, LO.to);
            zO && EO.push(Oy.of(zO)), kO = (zO ? OO.lineBlockAt(zO.to) : LO).to + 1
          }
          return EO.length && OO.dispatch({
            effects: dy(OO.state, EO)
          }), !!EO.length
        }
      }, {
        key: "Ctrl-Alt-]",
        run: OO => {
          let yO = OO.state.field(ky, !1);
          if (!yO || !yO.size) return !1;
          let EO = [];
          return yO.between(0, OO.state.doc.length, ((OO, yO) => {
            EO.push(yy.of({
              from: OO,
              to: yO
            }))
          })), OO.dispatch({
            effects: EO
          }), !0
        }
      }],
      Qy = {
        placeholderDOM: null,
        preparePlaceholder: null,
        placeholderText: "\u2026"
      },
      hy = zO.s.define({
        combine: OO => (0, zO.ab)(OO, Qy)
      });

    function Vy(OO) {
      let yO = [ky, Ry];
      return OO && yO.push(hy.of(OO)), yO
    }

    function ty(OO, yO) {
      let {
        state: EO
      } = OO, kO = EO.facet(hy), LO = yO => {
        let EO = OO.lineBlockAt(OO.posAtDOM(yO.target)),
          kO = zy(OO.state, EO.from, EO.to);
        kO && OO.dispatch({
          effects: yy.of(kO)
        }), yO.preventDefault()
      };
      if (kO.placeholderDOM) return kO.placeholderDOM(OO, LO, yO);
      let zO = document.createElement("span");
      return zO.textContent = kO.placeholderText, zO.setAttribute("aria-label", EO.phrase("folded code")), zO.title = EO.phrase("unfold"), zO.className = "cm-foldPlaceholder", zO.onclick = LO, zO
    }
    const gy = nO.c.replace({
      widget: new class extends nO.r {
        toDOM(OO) {
          return ty(OO, null)
        }
      }
    });
    class wy extends nO.r {
      constructor(OO) {
        super(), this.value = OO
      }
      eq(OO) {
        return this.value == OO.value
      }
      toDOM(OO) {
        return ty(OO, this.value)
      }
    }
    const by = {
      openText: "\u2304",
      closedText: "\u203a",
      markerDOM: null,
      domEventHandlers: {},
      foldingChanged: () => !1
    };
    class Dy extends nO.m {
      constructor(OO, yO) {
        super(), this.config = OO, this.open = yO
      }
      eq(OO) {
        return this.config == OO.config && this.open == OO.open
      }
      toDOM(OO) {
        if (this.config.markerDOM) return this.config.markerDOM(this.open);
        let yO = document.createElement("span");
        return yO.textContent = this.open ? this.config.openText : this.config.closedText, yO.title = OO.state.phrase(this.open ? "Fold line" : "Unfold line"), yO
      }
    }

    function Uy() {
      let OO = {
          ...by,
          ...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
        },
        yO = new Dy(OO, !0),
        EO = new Dy(OO, !1),
        kO = nO.q.fromClass(class {
          constructor(OO) {
            this.from = OO.viewport.from, this.markers = this.buildMarkers(OO)
          }
          update(yO) {
            (yO.docChanged || yO.viewportChanged || yO.startState.facet(vO) != yO.state.facet(vO) || yO.startState.field(ky, !1) != yO.state.field(ky, !1) || wO(yO.startState) != wO(yO.state) || OO.foldingChanged(yO)) && (this.markers = this.buildMarkers(yO.view))
          }
          buildMarkers(OO) {
            let kO = new zO.z;
            for (let LO of OO.viewportLineBlocks) {
              let zO = zy(OO.state, LO.from, LO.to) ? EO : SO(OO.state, LO.from, LO.to) ? yO : null;
              zO && kO.add(LO.from, LO.from, zO)
            }
            return kO.finish()
          }
        }),
        {
          domEventHandlers: LO
        } = OO;
      return [kO, (0, nO.H)({
        class: "cm-foldGutter",
        markers(OO) {
          var yO;
          return (null === (yO = OO.plugin(kO)) || void 0 === yO ? void 0 : yO.markers) || zO.D.empty
        },
        initialSpacer: () => new Dy(OO, !1),
        domEventHandlers: {
          ...LO,
          click: (OO, yO, EO) => {
            if (LO.click && LO.click(OO, yO, EO)) return !0;
            let kO = zy(OO.state, yO.from, yO.to);
            if (kO) return OO.dispatch({
              effects: yy.of(kO)
            }), !0;
            let zO = SO(OO.state, yO.from, yO.to);
            return !!zO && (OO.dispatch({
              effects: Oy.of(zO)
            }), !0)
          }
        }
      }), Vy()]
    }
    const Ry = nO.i.baseTheme({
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
    class Ky {
      constructor(OO, yO) {
        let EO;

        function kO(OO) {
          let yO = BO.e.newName();
          return (EO || (EO = Object.create(null)))["." + yO] = OO, yO
        }
        this.specs = OO;
        const LO = "string" == typeof yO.all ? yO.all : yO.all ? kO(yO.all) : void 0,
          zO = yO.scope;
        this.scope = zO instanceof VO ? OO => OO.prop(HO) == zO.data : zO ? OO => OO == zO : void 0, this.style = (0, dO.k)(OO.map((OO => ({
          tag: OO.tag,
          class: OO.class || kO(Object.assign({}, OO, {
            tag: null
          }))
        }))), {
          all: LO
        }).style, this.module = EO ? new BO.e(EO) : null, this.themeType = yO.themeType
      }
      static define(OO, yO) {
        return new Ky(OO, yO || {})
      }
    }
    const cy = zO.s.define(),
      Fy = zO.s.define({
        combine: OO => OO.length ? [OO[0]] : null
      });

    function fy(OO) {
      let yO = OO.facet(cy);
      return yO.length ? yO : OO.facet(Fy)
    }

    function Gy(OO, yO) {
      let EO, kO = [vy];
      return OO instanceof Ky && (OO.module && kO.push(nO.i.styleModule.of(OO.module)), EO = OO.themeType), (null === yO || void 0 === yO ? void 0 : yO.fallback) ? kO.push(Fy.of(OO)) : EO ? kO.push(cy.computeN([nO.i.darkTheme], (yO => yO.facet(nO.i.darkTheme) == ("dark" == EO) ? [OO] : []))) : kO.push(cy.of(OO)), kO
    }
    class Zy {
      constructor(OO) {
        this.markCache = Object.create(null), this.tree = wO(OO.state), this.ik = this.buildDeco(OO, fy(OO.state)), this.decoratedTo = OO.viewport.to
      }
      update(OO) {
        let yO = wO(OO.state),
          EO = fy(OO.state),
          kO = EO != fy(OO.startState),
          {
            viewport: LO
          } = OO.view,
          zO = OO.changes.mapPos(this.decoratedTo, 1);
        yO.length < LO.to && !kO && yO.type == this.tree.type && zO >= LO.to ? (this.ik = this.ik.map(OO.changes), this.decoratedTo = zO) : (yO != this.tree || OO.viewportChanged || kO) && (this.tree = yO, this.ik = this.buildDeco(OO.view, EO), this.decoratedTo = LO.to)
      }
      buildDeco(OO, yO) {
        if (!yO || !this.tree.length) return nO.c.none;
        let EO = new zO.z;
        for (let {
            from: kO,
            to: LO
          }
          of OO.xLO)(0, dO.e)(this.tree, yO, ((OO, yO, kO) => {
          EO.add(OO, yO, this.markCache[kO] || (this.markCache[kO] = nO.c.mark({
            class: kO
          })))
        }), kO, LO);
        return EO.finish()
      }
    }
    const vy = zO.x.high(nO.q.fromClass(Zy, {
        ik: OO => OO.ik
      })),
      Jy = Ky.define([{
        tag: dO.o.meta,
        color: "#404740"
      }, {
        tag: dO.o.link,
        textDecoration: "underline"
      }, {
        tag: dO.o.heading,
        textDecoration: "underline",
        fontWeight: "bold"
      }, {
        tag: dO.o.emphasis,
        fontStyle: "italic"
      }, {
        tag: dO.o.strong,
        fontWeight: "bold"
      }, {
        tag: dO.o.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: dO.o.keyword,
        color: "#708"
      }, {
        tag: [dO.o.atom, dO.o.bool, dO.o.url, dO.o.contentSeparator, dO.o.labelName],
        color: "#219"
      }, {
        tag: [dO.o.literal, dO.o.inserted],
        color: "#164"
      }, {
        tag: [dO.o.string, dO.o.deleted],
        color: "#a11"
      }, {
        tag: [dO.o.regexp, dO.o.escape, dO.o.special(dO.o.string)],
        color: "#e40"
      }, {
        tag: dO.o.definition(dO.o.variableName),
        color: "#00f"
      }, {
        tag: dO.o.local(dO.o.variableName),
        color: "#30a"
      }, {
        tag: [dO.o.typeName, dO.o.namespace],
        color: "#085"
      }, {
        tag: dO.o.className,
        color: "#167"
      }, {
        tag: [dO.o.special(dO.o.variableName), dO.o.macroName],
        color: "#256"
      }, {
        tag: dO.o.definition(dO.o.propertyName),
        color: "#00c"
      }, {
        tag: dO.o.comment,
        color: "#940"
      }, {
        tag: dO.o.invalid,
        color: "#f00"
      }]),
      py = nO.i.baseTheme({
        "&.cm-focused .cm-matchingBracket": {
          backgroundColor: "#328c8252"
        },
        "&.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#bb555544"
        }
      }),
      my = 1e4,
      jy = "()[]{}",
      sy = zO.s.define({
        combine: OO => (0, zO.ab)(OO, {
          afterCursor: !0,
          brackets: jy,
          maxScanDistance: my,
          renderMatch: ly
        })
      }),
      oy = nO.c.mark({
        class: "cm-matchingBracket"
      }),
      iy = nO.c.mark({
        class: "cm-nonmatchingBracket"
      });

    function ly(OO) {
      let yO = [],
        EO = OO.matched ? oy : iy;
      return yO.push(EO.range(OO.start.from, OO.start.to)), OO.end && yO.push(EO.range(OO.end.from, OO.end.to)), yO
    }

    function Ty(OO) {
      let yO = [],
        EO = OO.facet(sy);
      for (let kO of OO.selection.zV) {
        if (!kO.empty) continue;
        let LO = Yy(OO, kO.head, -1, EO) || kO.head > 0 && Yy(OO, kO.head - 1, 1, EO) || EO.afterCursor && (Yy(OO, kO.head, 1, EO) || kO.head < OO.doc.length && Yy(OO, kO.head + 1, -1, EO));
        LO && (yO = yO.concat(EO.renderMatch(LO, OO)))
      }
      return nO.c.set(yO, !0)
    }
    const uy = [nO.q.fromClass(class {
      constructor(OO) {
        this.paused = !1, this.ik = Ty(OO.state)
      }
      update(OO) {
        (OO.docChanged || OO.selectionSet || this.paused) && (OO.view.composing ? (this.ik = this.ik.map(OO.changes), this.paused = !0) : (this.ik = Ty(OO.state), this.paused = !1))
      }
    }, {
      ik: OO => OO.ik
    }), py];

    function qy() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [sy.of(OO), uy]
    }
    const xy = new LO.g;

    function Ny(OO, yO, EO) {
      let kO = OO.prop(yO < 0 ? LO.g.openedBy : LO.g.closedBy);
      if (kO) return kO;
      if (1 == OO.name.length) {
        let kO = EO.indexOf(OO.name);
        if (kO > -1 && kO % 2 == (yO < 0 ? 1 : 0)) return [EO[kO + yO]]
      }
      return null
    }

    function Iy(OO) {
      let yO = OO.type.prop(xy);
      return yO ? yO(OO.node) : OO
    }

    function Yy(OO, yO, EO) {
      let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        LO = kO.maxScanDistance || my,
        zO = kO.brackets || jy,
        nO = wO(OO),
        dO = nO.resolveInner(yO, EO);
      for (let BO = dO; BO; BO = BO.parent) {
        let kO = Ny(BO.type, EO, zO);
        if (kO && BO.from < BO.to) {
          let LO = Iy(BO);
          if (LO && (EO > 0 ? yO >= LO.from && yO < LO.to : yO > LO.from && yO <= LO.to)) return Xy(OO, yO, EO, BO, LO, kO, zO)
        }
      }
      return function(OO, yO, EO, kO, LO, zO, nO) {
        if (EO < 0 ? !yO : yO == OO.doc.length) return null;
        let dO = EO < 0 ? OO.sliceDoc(yO - 1, yO) : OO.sliceDoc(yO, yO + 1),
          BO = nO.indexOf(dO);
        if (BO < 0 || BO % 2 == 0 != EO > 0) return null;
        let HO = {
            from: EO < 0 ? yO - 1 : yO,
            to: EO > 0 ? yO + 1 : yO
          },
          QO = OO.doc.iterRange(yO, EO > 0 ? OO.doc.length : 0),
          hO = 0;
        for (let VO = 0; !QO.next().done && VO <= zO;) {
          let OO = QO.value;
          EO < 0 && (VO += OO.length);
          let zO = yO + VO * EO;
          for (let yO = EO > 0 ? 0 : OO.length - 1, dO = EO > 0 ? OO.length : -1; yO != dO; yO += EO) {
            let dO = nO.indexOf(OO[yO]);
            if (!(dO < 0 || kO.resolveInner(zO + yO, 1).type != LO))
              if (dO % 2 == 0 == EO > 0) hO++;
              else {
                if (1 == hO) return {
                  start: HO,
                  end: {
                    from: zO + yO,
                    to: zO + yO + 1
                  },
                  matched: dO >> 1 == BO >> 1
                };
                hO--
              }
          }
          EO > 0 && (VO += OO.length)
        }
        return QO.done ? {
          start: HO,
          matched: !1
        } : null
      }(OO, yO, EO, nO, dO.type, LO, zO)
    }

    function Xy(OO, yO, EO, kO, LO, zO, nO) {
      let dO = kO.parent,
        BO = {
          from: LO.from,
          to: LO.to
        },
        HO = 0,
        QO = null === dO || void 0 === dO ? void 0 : dO.cursor();
      if (QO && (EO < 0 ? QO.childBefore(kO.from) : QO.childAfter(kO.to)))
        do {
          if (EO < 0 ? QO.to <= kO.from : QO.from >= kO.to) {
            if (0 == HO && zO.indexOf(QO.type.name) > -1 && QO.from < QO.to) {
              let OO = Iy(QO);
              return {
                start: BO,
                end: OO ? {
                  from: OO.from,
                  to: OO.to
                } : void 0,
                matched: !0
              }
            }
            if (Ny(QO.type, EO, nO)) HO++;
            else if (Ny(QO.type, -EO, nO)) {
              if (0 == HO) {
                let OO = Iy(QO);
                return {
                  start: BO,
                  end: OO && OO.from < OO.to ? {
                    from: OO.from,
                    to: OO.to
                  } : void 0,
                  matched: !1
                }
              }
              HO--
            }
          }
        } while (EO < 0 ? QO.prevSibling() : QO.nextSibling());
      return {
        start: BO,
        matched: !1
      }
    }
    const ay = Object.create(null),
      Cy = [LO.i.none],
      Py = [],
      ry = Object.create(null),
      Wy = Object.create(null);
    for (let [Sy, My] of [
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
      ]) Wy[Sy] = ey(ay, My);

    function Ay(OO, yO) {
      Py.indexOf(OO) > -1 || (Py.push(OO), console.warn(yO))
    }

    function ey(OO, yO) {
      let EO = [];
      for (let LO of yO.split(" ")) {
        let yO = [];
        for (let EO of LO.split(".")) {
          let kO = OO[EO] || dO.o[EO];
          kO ? "function" == typeof kO ? yO.length ? yO = yO.map(kO) : Ay(EO, `Modifier ${EO} used at start of tag`) : yO.length ? Ay(EO, `Tag ${EO} used as modifier`) : yO = Array.isArray(kO) ? kO : [kO] : Ay(EO, `Unknown highlighting tag ${EO}`)
        }
        for (let OO of yO) EO.push(OO)
      }
      if (!EO.length) return 0;
      let kO = yO.replace(/ /g, "_"),
        zO = kO + " " + EO.map((OO => OO.id)),
        nO = ry[zO];
      if (nO) return nO.id;
      let BO = ry[zO] = LO.i.define({
        id: Cy.length,
        name: kO,
        props: [(0, dO.h)({
          [kO]: EO
        })]
      });
      return Cy.push(BO), BO.id
    }
    nO.e.RTL, nO.e.LTR
  },
  54493: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => RO,
      d: () => fO
    });
    var kO = EO(54439),
      LO = EO(54431),
      zO = EO(54450);
    class nO {
      constructor(OO, yO, EO) {
        this.from = OO, this.to = yO, this.diagnostic = EO
      }
    }
    class dO {
      constructor(OO, yO, EO) {
        this.diagnostics = OO, this.panel = yO, this.selected = EO
      }
      static init(OO, yO, EO) {
        let zO = EO.facet(cO).markerFilter;
        zO && (OO = zO(OO, EO));
        let nO = OO.slice().sort(((OO, yO) => OO.from - yO.from || OO.to - yO.to)),
          HO = new LO.z,
          QO = [],
          hO = 0,
          VO = EO.doc.iter(),
          tO = 0,
          gO = EO.doc.length;
        for (let LO = 0;;) {
          let OO, yO, EO = LO == nO.length ? null : nO[LO];
          if (!EO && !QO.length) break;
          if (QO.length) OO = hO, yO = QO.reduce(((OO, yO) => Math.min(OO, yO.to)), EO && EO.from > OO ? EO.from : 1e8);
          else {
            if (OO = EO.from, OO > gO) break;
            yO = EO.to, QO.push(EO), LO++
          }
          for (; LO < nO.length;) {
            let EO = nO[LO];
            if (EO.from != OO || !(EO.to > EO.from || EO.to == OO)) {
              yO = Math.min(EO.from, yO);
              break
            }
            QO.push(EO), LO++, yO = Math.min(EO.to, yO)
          }
          yO = Math.min(yO, gO);
          let zO = !1;
          if (QO.some((EO => EO.from == OO && (EO.to == yO || yO == gO))) && (zO = OO == yO, !zO && yO - OO < 10)) {
            let EO = OO - (tO + VO.value.length);
            EO > 0 && (VO.next(EO), tO = OO);
            for (let kO = OO;;) {
              if (kO >= yO) {
                zO = !0;
                break
              }
              if (!VO.lineBreak && tO + VO.value.length > kO) break;
              kO = tO + VO.value.length, tO += VO.value.length, VO.next()
            }
          }
          let dO = iO(QO);
          if (zO) HO.add(OO, OO, kO.c.widget({
            widget: new vO(dO),
            diagnostics: QO.slice()
          }));
          else {
            let EO = QO.reduce(((OO, yO) => yO.markClass ? OO + " " + yO.markClass : OO), "");
            HO.add(OO, yO, kO.c.mark({
              class: "cm-lintRange cm-lintRange-" + dO + EO,
              diagnostics: QO.slice(),
              inclusiveEnd: QO.some((OO => OO.to > yO))
            }))
          }
          if (hO = yO, hO == gO) break;
          for (let kO = 0; kO < QO.length; kO++) QO[kO].to <= hO && QO.splice(kO--, 1)
        }
        let wO = HO.finish();
        return new dO(wO, yO, BO(wO))
      }
    }

    function BO(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        kO = null;
      return OO.between(EO, 1e9, ((OO, EO, LO) => {
        let {
          spec: zO
        } = LO;
        if (!(yO && zO.diagnostics.indexOf(yO) < 0))
          if (kO) {
            if (zO.diagnostics.indexOf(kO.diagnostic) < 0) return !1;
            kO = new nO(kO.from, EO, kO.diagnostic)
          } else kO = new nO(OO, EO, yO || zO.diagnostics[0])
      })), kO
    }

    function HO(OO, yO) {
      let EO = yO.pos,
        kO = yO.end || EO,
        LO = OO.state.facet(cO).hideOn(OO, EO, kO);
      if (null != LO) return LO;
      let zO = OO.startState.doc.lineAt(yO.pos);
      return !(!OO.effects.some((OO => OO.is(hO))) && !OO.changes.touchesRange(zO.from, Math.max(zO.to, kO)))
    }

    function QO(OO, yO) {
      return OO.field(gO, !1) ? yO : yO.concat(LO.K.appendConfig.of(lO))
    }
    const hO = LO.K.define(),
      VO = LO.K.define(),
      tO = LO.K.define(),
      gO = LO.M.define({
        create: () => new dO(kO.c.none, null, null),
        update(OO, yO) {
          if (yO.docChanged && OO.diagnostics.size) {
            let EO = OO.diagnostics.map(yO.changes),
              kO = null,
              LO = OO.panel;
            if (OO.selected) {
              let LO = yO.changes.mapPos(OO.selected.from, 1);
              kO = BO(EO, OO.selected.diagnostic, LO) || BO(EO, null, LO)
            }!EO.size && LO && yO.state.facet(cO).autoPanel && (LO = null), OO = new dO(EO, LO, kO)
          }
          for (let EO of yO.effects)
            if (EO.is(hO)) {
              let kO = yO.state.facet(cO).autoPanel ? EO.value.length ? pO.open : null : OO.panel;
              OO = dO.init(EO.value, kO, yO.state)
            } else EO.is(VO) ? OO = new dO(OO.diagnostics, EO.value ? pO.open : null, OO.selected) : EO.is(tO) && (OO = new dO(OO.diagnostics, OO.panel, EO.value));
          return OO
        },
        provide: OO => [kO.jb.from(OO, (OO => OO.panel)), kO.i.ik.from(OO, (OO => OO.diagnostics))]
      });
    const wO = kO.c.mark({
      class: "cm-lintRange cm-lintRange-active"
    });

    function bO(OO, yO, EO) {
      let kO, {
          diagnostics: LO
        } = OO.state.field(gO),
        zO = -1,
        nO = -1;
      LO.between(yO - (EO < 0 ? 1 : 0), yO + (EO > 0 ? 1 : 0), ((OO, LO, dO) => {
        let {
          spec: BO
        } = dO;
        if (yO >= OO && yO <= LO && (OO == LO || (yO > OO || EO > 0) && (yO < LO || EO < 0))) return kO = BO.diagnostics, zO = OO, nO = LO, !1
      }));
      let dO = OO.state.facet(cO).tooltipFilter;
      return kO && dO && (kO = dO(kO, OO.state)), kO ? {
        pos: zO,
        end: nO,
        above: OO.state.doc.lineAt(zO).to < nO,
        create: () => ({
          dom: DO(OO, kO)
        })
      } : null
    }

    function DO(OO, yO) {
      return (0, zO.c)("ul", {
        class: "cm-tooltip-lint"
      }, yO.map((yO => ZO(OO, yO, !1))))
    }
    const UO = OO => {
        let yO = OO.state.field(gO, !1);
        return !(!yO || !yO.panel) && (OO.dispatch({
          effects: VO.of(!1)
        }), !0)
      },
      RO = [{
        key: "Mod-Shift-m",
        run: OO => {
          let yO = OO.state.field(gO, !1);
          yO && yO.panel || OO.dispatch({
            effects: QO(OO.state, [VO.of(!0)])
          });
          let EO = (0, kO.D)(OO, pO.open);
          return EO && EO.dom.querySelector(".cm-panel-lint ul").focus(), !0
        },
        preventDefault: !0
      }, {
        key: "F8",
        run: OO => {
          let yO = OO.state.field(gO, !1);
          if (!yO) return !1;
          let EO = OO.state.selection.main,
            kO = BO(yO.diagnostics, null, EO.to + 1);
          return !(!kO && (kO = BO(yO.diagnostics, null, 0), !kO || kO.from == EO.from && kO.to == EO.to)) && (OO.dispatch({
            selection: {
              anchor: kO.from,
              head: kO.to
            },
            scrollIntoView: !0
          }), !0)
        }
      }],
      KO = kO.q.fromClass(class {
        constructor(OO) {
          this.view = OO, this.timeout = -1, this.set = !0;
          let {
            delay: yO
          } = OO.state.facet(cO);
          this.lintTime = Date.now() + yO, this.run = this.run.bind(this), this.timeout = setTimeout(this.run, yO)
        }
        run() {
          clearTimeout(this.timeout);
          let OO = Date.now();
          if (OO < this.lintTime - 10) this.timeout = setTimeout(this.run, this.lintTime - OO);
          else {
            this.set = !1;
            let {
              state: OO
            } = this.view, {
              sources: yO
            } = OO.facet(cO);
            yO.length && function(OO, yO, EO) {
              let kO = [],
                LO = -1;
              for (let zO of OO) zO.then((EO => {
                kO.push(EO), clearTimeout(LO), kO.length == OO.length ? yO(kO) : LO = setTimeout((() => yO(kO)), 200)
              }), EO)
            }(yO.map((OO => Promise.resolve(OO(this.view)))), (yO => {
              this.view.state.doc == OO.doc && this.view.dispatch(function(OO, yO) {
                return {
                  effects: QO(OO, [hO.of(yO)])
                }
              }(this.view.state, yO.reduce(((OO, yO) => OO.concat(yO)))))
            }), (OO => {
              (0, kO.X)(this.view.state, OO)
            }))
          }
        }
        update(OO) {
          let yO = OO.state.facet(cO);
          (OO.docChanged || yO != OO.startState.facet(cO) || yO.needsRefresh && yO.needsRefresh(OO)) && (this.lintTime = Date.now() + yO.delay, this.set || (this.set = !0, this.timeout = setTimeout(this.run, yO.delay)))
        }
        force() {
          this.set && (this.lintTime = Date.now(), this.run())
        }
        destroy() {
          clearTimeout(this.timeout)
        }
      });
    const cO = LO.s.define({
      combine: OO => ({
        sources: OO.map((OO => OO.source)).filter((OO => null != OO)),
        ...(0, LO.ab)(OO.map((OO => OO.config)), {
          delay: 750,
          markerFilter: null,
          tooltipFilter: null,
          needsRefresh: null,
          hideOn: () => null
        }, {
          delay: Math.max,
          markerFilter: FO,
          tooltipFilter: FO,
          needsRefresh: (OO, yO) => OO ? yO ? EO => OO(EO) || yO(EO) : OO : yO,
          hideOn: (OO, yO) => OO ? yO ? (EO, kO, LO) => OO(EO, kO, LO) || yO(EO, kO, LO) : OO : yO,
          autoPanel: (OO, yO) => OO || yO
        })
      })
    });

    function FO(OO, yO) {
      return OO ? yO ? (EO, kO) => yO(OO(EO, kO), kO) : OO : yO
    }

    function fO(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return [cO.of({
        source: OO,
        config: yO
      }), KO, lO]
    }

    function GO(OO) {
      let yO = [];
      if (OO) OO: for (let {
          name: EO
        }
        of OO) {
        for (let OO = 0; OO < EO.length; OO++) {
          let kO = EO[OO];
          if (/[a-zA-Z]/.test(kO) && !yO.some((OO => OO.toLowerCase() == kO.toLowerCase()))) {
            yO.push(kO);
            continue OO
          }
        }
        yO.push("")
      }
      return yO
    }

    function ZO(OO, yO, EO) {
      var kO;
      let LO = EO ? GO(yO.actions) : [];
      return (0, zO.c)("li", {
        class: "cm-diagnostic cm-diagnostic-" + yO.severity
      }, (0, zO.c)("span", {
        class: "cm-diagnosticText"
      }, yO.renderMessage ? yO.renderMessage(OO) : yO.message), null === (kO = yO.actions) || void 0 === kO ? void 0 : kO.map(((EO, kO) => {
        let nO = !1,
          dO = kO => {
            if (kO.preventDefault(), nO) return;
            nO = !0;
            let LO = BO(OO.state.field(gO).diagnostics, yO);
            LO && EO.apply(OO, LO.from, LO.to)
          },
          {
            name: HO
          } = EO,
          QO = LO[kO] ? HO.indexOf(LO[kO]) : -1,
          hO = QO < 0 ? HO : [HO.slice(0, QO), (0, zO.c)("u", HO.slice(QO, QO + 1)), HO.slice(QO + 1)],
          VO = EO.markClass ? " " + EO.markClass : "";
        return (0, zO.c)("button", {
          type: "button",
          class: "cm-diagnosticAction" + VO,
          onclick: dO,
          onmousedown: dO,
          "aria-label": ` Action: ${HO}${QO<0?"":` (access key "${LO[kO]})"`}.`
        }, hO)
      })), yO.source && (0, zO.c)("div", {
        class: "cm-diagnosticSource"
      }, yO.source))
    }
    class vO extends kO.r {
      constructor(OO) {
        super(), this.sev = OO
      }
      eq(OO) {
        return OO.sev == this.sev
      }
      toDOM() {
        return (0, zO.c)("span", {
          class: "cm-lintPoint cm-lintPoint-" + this.sev
        })
      }
    }
    class JO {
      constructor(OO, yO) {
        this.diagnostic = yO, this.id = "item_" + Math.floor(4294967295 * Math.random()).toString(16), this.dom = ZO(OO, yO, !0), this.dom.id = this.id, this.dom.setAttribute("role", "option")
      }
    }
    class pO {
      constructor(OO) {
        this.view = OO, this.items = [];
        this.list = (0, zO.c)("ul", {
          tabIndex: 0,
          role: "listbox",
          "aria-label": this.view.state.phrase("Diagnostics"),
          onkeydown: yO => {
            if (!(yO.ctrlKey || yO.altKey || yO.metaKey)) {
              if (27 == yO.keyCode) UO(this.view), this.view.focus();
              else if (38 == yO.keyCode || 33 == yO.keyCode) this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
              else if (40 == yO.keyCode || 34 == yO.keyCode) this.moveSelection((this.selectedIndex + 1) % this.items.length);
              else if (36 == yO.keyCode) this.moveSelection(0);
              else if (35 == yO.keyCode) this.moveSelection(this.items.length - 1);
              else if (13 == yO.keyCode) this.view.focus();
              else {
                if (!(yO.keyCode >= 65 && yO.keyCode <= 90 && this.selectedIndex >= 0)) return;
                {
                  let {
                    diagnostic: EO
                  } = this.items[this.selectedIndex], kO = GO(EO.actions);
                  for (let LO = 0; LO < kO.length; LO++)
                    if (kO[LO].toUpperCase().charCodeAt(0) == yO.keyCode) {
                      let yO = BO(this.view.state.field(gO).diagnostics, EO);
                      yO && EO.actions[LO].apply(OO, yO.from, yO.to)
                    }
                }
              }
              yO.preventDefault()
            }
          },
          onclick: OO => {
            for (let yO = 0; yO < this.items.length; yO++) this.items[yO].dom.contains(OO.target) && this.moveSelection(yO)
          }
        }), this.dom = (0, zO.c)("div", {
          class: "cm-panel-lint"
        }, this.list, (0, zO.c)("button", {
          type: "button",
          name: "close",
          "aria-label": this.view.state.phrase("close"),
          onclick: () => UO(this.view)
        }, "\xd7")), this.update()
      }
      get selectedIndex() {
        let OO = this.view.state.field(gO).selected;
        if (!OO) return -1;
        for (let yO = 0; yO < this.items.length; yO++)
          if (this.items[yO].diagnostic == OO.diagnostic) return yO;
        return -1
      }
      update() {
        let {
          diagnostics: OO,
          selected: yO
        } = this.view.state.field(gO), EO = 0, kO = !1, LO = null, zO = new Set;
        for (OO.between(0, this.view.state.doc.length, ((OO, nO, dO) => {
            let {
              spec: BO
            } = dO;
            for (let HO of BO.diagnostics) {
              if (zO.has(HO)) continue;
              zO.add(HO);
              let OO, nO = -1;
              for (let yO = EO; yO < this.items.length; yO++)
                if (this.items[yO].diagnostic == HO) {
                  nO = yO;
                  break
                } nO < 0 ? (OO = new JO(this.view, HO), this.items.splice(EO, 0, OO), kO = !0) : (OO = this.items[nO], nO > EO && (this.items.splice(EO, nO - EO), kO = !0)), yO && OO.diagnostic == yO.diagnostic ? OO.dom.hasAttribute("aria-selected") || (OO.dom.setAttribute("aria-selected", "true"), LO = OO) : OO.dom.hasAttribute("aria-selected") && OO.dom.removeAttribute("aria-selected"), EO++
            }
          })); EO < this.items.length && !(1 == this.items.length && this.items[0].diagnostic.from < 0);) kO = !0, this.items.pop();
        0 == this.items.length && (this.items.push(new JO(this.view, {
          from: -1,
          to: -1,
          severity: "info",
          message: this.view.state.phrase("No diagnostics")
        })), kO = !0), LO ? (this.list.setAttribute("aria-activedescendant", LO.id), this.view.requestMeasure({
          key: this,
          read: () => ({
            sel: LO.dom.getBoundingClientRect(),
            panel: this.list.getBoundingClientRect()
          }),
          write: OO => {
            let {
              sel: yO,
              panel: EO
            } = OO, kO = EO.height / this.list.offsetHeight;
            yO.top < EO.top ? this.list.scrollTop -= (EO.top - yO.top) / kO : yO.bottom > EO.bottom && (this.list.scrollTop += (yO.bottom - EO.bottom) / kO)
          }
        })) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), kO && this.sync()
      }
      sync() {
        let OO = this.list.firstChild;

        function yO() {
          let yO = OO;
          OO = yO.nextSibling, yO.remove()
        }
        for (let EO of this.items)
          if (EO.dom.parentNode == this.list) {
            for (; OO != EO.dom;) yO();
            OO = EO.dom.nextSibling
          } else this.list.insertBefore(EO.dom, OO);
        for (; OO;) yO()
      }
      moveSelection(OO) {
        if (this.selectedIndex < 0) return;
        let yO = BO(this.view.state.field(gO).diagnostics, this.items[OO].diagnostic);
        yO && this.view.dispatch({
          selection: {
            anchor: yO.from,
            head: yO.to
          },
          scrollIntoView: !0,
          effects: tO.of(yO)
        })
      }
      static open(OO) {
        return new pO(OO)
      }
    }

    function mO(OO) {
      return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(OO)}</svg>')`
    }

    function jO(OO) {
      return mO(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${OO}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
    }
    const sO = kO.i.baseTheme({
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
        backgroundImage: jO("#d11")
      },
      ".cm-lintRange-warning": {
        backgroundImage: jO("orange")
      },
      ".cm-lintRange-info": {
        backgroundImage: jO("#999")
      },
      ".cm-lintRange-hint": {
        backgroundImage: jO("#66d")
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

    function oO(OO) {
      return "error" == OO ? 4 : "warning" == OO ? 3 : "info" == OO ? 2 : 1
    }

    function iO(OO) {
      let yO = "hint",
        EO = 1;
      for (let kO of OO) {
        let OO = oO(kO.severity);
        OO > EO && (EO = OO, yO = kO.severity)
      }
      return yO
    }
    kO.m;
    const lO = [gO, kO.i.ik.compute([gO], (OO => {
      let {
        selected: yO,
        panel: EO
      } = OO.field(gO);
      return yO && EO && yO.from != yO.to ? kO.c.set([wO.range(yO.from, yO.to)]) : kO.c.none
    })), (0, kO.S)(bO, {
      hideOn: HO
    }), sO]
  },
  54488: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => SO,
      f: () => DO,
      h: () => MO
    });
    var kO = EO(54439),
      LO = EO(54431),
      zO = EO(54450);
    const nO = "function" == typeof String.prototype.normalize ? OO => OO.normalize("NFKD") : OO => OO;
    class dO {
      constructor(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : OO.length,
          LO = arguments.length > 4 ? arguments[4] : void 0,
          zO = arguments.length > 5 ? arguments[5] : void 0;
        this.test = zO, this.value = {
          from: 0,
          to: 0
        }, this.done = !1, this.matches = [], this.buffer = "", this.bufferPos = 0, this.iter = OO.iterRange(EO, kO), this.bufferStart = EO, this.normalize = LO ? OO => LO(nO(OO)) : nO, this.query = this.normalize(yO)
      }
      peek() {
        if (this.bufferPos == this.buffer.length) {
          if (this.bufferStart += this.buffer.length, this.iter.next(), this.iter.done) return -1;
          this.bufferPos = 0, this.buffer = this.iter.value
        }
        return (0, LO.Y)(this.buffer, this.bufferPos)
      }
      next() {
        for (; this.matches.length;) this.matches.pop();
        return this.nextOverlapping()
      }
      nextOverlapping() {
        for (;;) {
          let OO = this.peek();
          if (OO < 0) return this.done = !0, this;
          let yO = (0, LO.hb)(OO),
            EO = this.bufferStart + this.bufferPos;
          this.bufferPos += (0, LO._)(OO);
          let kO = this.normalize(yO);
          if (kO.length)
            for (let LO = 0, zO = EO;; LO++) {
              let OO = kO.charCodeAt(LO),
                nO = this.match(OO, zO, this.bufferPos + this.bufferStart);
              if (LO == kO.length - 1) {
                if (nO) return this.value = nO, this;
                break
              }
              zO == EO && LO < yO.length && yO.charCodeAt(LO) == OO && zO++
            }
        }
      }
      match(OO, yO, EO) {
        let kO = null;
        for (let LO = 0; LO < this.matches.length; LO += 2) {
          let yO = this.matches[LO],
            zO = !1;
          this.query.charCodeAt(yO) == OO && (yO == this.query.length - 1 ? kO = {
            from: this.matches[LO + 1],
            to: EO
          } : (this.matches[LO]++, zO = !0)), zO || (this.matches.splice(LO, 2), LO -= 2)
        }
        return this.query.charCodeAt(0) == OO && (1 == this.query.length ? kO = {
          from: yO,
          to: EO
        } : this.matches.push(1, yO)), kO && this.test && !this.test(kO.from, kO.to, this.buffer, this.bufferStart) && (kO = null), kO
      }
    }
    "undefined" != typeof Symbol && (dO.prototype[Symbol.iterator] = function() {
      return this
    });
    const BO = {
        from: -1,
        to: -1,
        match: /.*/.exec("")
      },
      HO = "gm" + (null == /x/.unicode ? "" : "u");
    class QO {
      constructor(OO, yO, EO) {
        let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          LO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : OO.length;
        if (this.text = OO, this.to = LO, this.curLine = "", this.done = !1, this.value = BO, /\\[sWDnr]|\n|\r|\[\^/.test(yO)) return new tO(OO, yO, EO, kO, LO);
        this.re = new RegExp(yO, HO + ((null === EO || void 0 === EO ? void 0 : EO.ignoreCase) ? "i" : "")), this.test = null === EO || void 0 === EO ? void 0 : EO.test, this.iter = OO.iter();
        let zO = OO.lineAt(kO);
        this.curLineStart = zO.from, this.matchPos = gO(OO, kO), this.getLine(this.curLineStart)
      }
      getLine(OO) {
        this.iter.next(OO), this.iter.lineBreak ? this.curLine = "" : (this.curLine = this.iter.value, this.curLineStart + this.curLine.length > this.to && (this.curLine = this.curLine.slice(0, this.to - this.curLineStart)), this.iter.next())
      }
      nextLine() {
        this.curLineStart = this.curLineStart + this.curLine.length + 1, this.curLineStart > this.to ? this.curLine = "" : this.getLine(0)
      }
      next() {
        for (let OO = this.matchPos - this.curLineStart;;) {
          this.re.lastIndex = OO;
          let yO = this.matchPos <= this.to && this.re.exec(this.curLine);
          if (yO) {
            let EO = this.curLineStart + yO.index,
              kO = EO + yO[0].length;
            if (this.matchPos = gO(this.text, kO + (EO == kO ? 1 : 0)), EO == this.curLineStart + this.curLine.length && this.nextLine(), (EO < kO || EO > this.value.to) && (!this.test || this.test(EO, kO, yO))) return this.value = {
              from: EO,
              to: kO,
              match: yO
            }, this;
            OO = this.matchPos - this.curLineStart
          } else {
            if (!(this.curLineStart + this.curLine.length < this.to)) return this.done = !0, this;
            this.nextLine(), OO = 0
          }
        }
      }
    }
    const hO = new WeakMap;
    class VO {
      constructor(OO, yO) {
        this.from = OO, this.text = yO
      }
      get to() {
        return this.from + this.text.length
      }
      static get(OO, yO, EO) {
        let kO = hO.get(OO);
        if (!kO || kO.from >= EO || kO.to <= yO) {
          let kO = new VO(yO, OO.sliceString(yO, EO));
          return hO.set(OO, kO), kO
        }
        if (kO.from == yO && kO.to == EO) return kO;
        let {
          text: LO,
          from: zO
        } = kO;
        return zO > yO && (LO = OO.sliceString(yO, zO) + LO, zO = yO), kO.to < EO && (LO += OO.sliceString(kO.to, EO)), hO.set(OO, new VO(zO, LO)), new VO(yO, LO.slice(yO - zO, EO - zO))
      }
    }
    class tO {
      constructor(OO, yO, EO, kO, LO) {
        this.text = OO, this.to = LO, this.done = !1, this.value = BO, this.matchPos = gO(OO, kO), this.re = new RegExp(yO, HO + ((null === EO || void 0 === EO ? void 0 : EO.ignoreCase) ? "i" : "")), this.test = null === EO || void 0 === EO ? void 0 : EO.test, this.flat = VO.get(OO, kO, this.chunkEnd(kO + 5e3))
      }
      chunkEnd(OO) {
        return OO >= this.to ? this.to : this.text.lineAt(OO).to
      }
      next() {
        for (;;) {
          let OO = this.re.lastIndex = this.matchPos - this.flat.from,
            yO = this.re.exec(this.flat.text);
          if (yO && !yO[0] && yO.index == OO && (this.re.lastIndex = OO + 1, yO = this.re.exec(this.flat.text)), yO) {
            let OO = this.flat.from + yO.index,
              EO = OO + yO[0].length;
            if ((this.flat.to >= this.to || yO.index + yO[0].length <= this.flat.text.length - 10) && (!this.test || this.test(OO, EO, yO))) return this.value = {
              from: OO,
              to: EO,
              match: yO
            }, this.matchPos = gO(this.text, EO + (OO == EO ? 1 : 0)), this
          }
          if (this.flat.to == this.to) return this.done = !0, this;
          this.flat = VO.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + 2 * this.flat.text.length))
        }
      }
    }

    function gO(OO, yO) {
      if (yO >= OO.length) return yO;
      let EO, kO = OO.lineAt(yO);
      for (; yO < kO.to && (EO = kO.text.charCodeAt(yO - kO.from)) >= 56320 && EO < 57344;) yO++;
      return yO
    }
    "undefined" != typeof Symbol && (QO.prototype[Symbol.iterator] = tO.prototype[Symbol.iterator] = function() {
      return this
    });
    const wO = {
        highlightWordAroundCursor: !1,
        minSelectionLength: 1,
        maxMatches: 100,
        wholeWords: !1
      },
      bO = LO.s.define({
        combine: OO => (0, LO.ab)(OO, wO, {
          highlightWordAroundCursor: (OO, yO) => OO || yO,
          minSelectionLength: Math.min,
          maxMatches: Math.min
        })
      });

    function DO(OO) {
      let yO = [FO, cO];
      return OO && yO.push(bO.of(OO)), yO
    }
    const UO = kO.c.mark({
        class: "cm-selectionMatch"
      }),
      RO = kO.c.mark({
        class: "cm-selectionMatch cm-selectionMatch-main"
      });

    function KO(OO, yO, EO, kO) {
      return (0 == EO || OO(yO.sliceDoc(EO - 1, EO)) != LO.k.Word) && (kO == yO.doc.length || OO(yO.sliceDoc(kO, kO + 1)) != LO.k.Word)
    }
    const cO = kO.q.fromClass(class {
        constructor(OO) {
          this.ik = this.getDeco(OO)
        }
        update(OO) {
          (OO.selectionSet || OO.docChanged || OO.viewportChanged) && (this.ik = this.getDeco(OO.view))
        }
        getDeco(OO) {
          let yO = OO.state.facet(bO),
            {
              state: EO
            } = OO,
            zO = EO.selection;
          if (zO.zV.length > 1) return kO.c.none;
          let nO, BO = zO.main,
            HO = null;
          if (BO.empty) {
            if (!yO.highlightWordAroundCursor) return kO.c.none;
            let OO = EO.wordAt(BO.head);
            if (!OO) return kO.c.none;
            HO = EO.charCategorizer(BO.head), nO = EO.sliceDoc(OO.from, OO.to)
          } else {
            let OO = BO.to - BO.from;
            if (OO < yO.minSelectionLength || OO > 200) return kO.c.none;
            if (yO.wholeWords) {
              if (nO = EO.sliceDoc(BO.from, BO.to), HO = EO.charCategorizer(BO.head), !KO(HO, EO, BO.from, BO.to) || ! function(OO, yO, EO, kO) {
                  return OO(yO.sliceDoc(EO, EO + 1)) == LO.k.Word && OO(yO.sliceDoc(kO - 1, kO)) == LO.k.Word
                }(HO, EO, BO.from, BO.to)) return kO.c.none
            } else if (nO = EO.sliceDoc(BO.from, BO.to), !nO) return kO.c.none
          }
          let QO = [];
          for (let LO of OO.xLO) {
            let OO = new dO(EO.doc, nO, LO.from, LO.to);
            for (; !OO.next().done;) {
              let {
                from: LO,
                to: zO
              } = OO.value;
              if ((!HO || KO(HO, EO, LO, zO)) && (BO.empty && LO <= BO.from && zO >= BO.to ? QO.push(RO.range(LO, zO)) : (LO >= BO.to || zO <= BO.from) && QO.push(UO.range(LO, zO)), QO.length > yO.maxMatches)) return kO.c.none
            }
          }
          return kO.c.set(QO)
        }
      }, {
        ik: OO => OO.ik
      }),
      FO = kO.i.baseTheme({
        ".cm-selectionMatch": {
          backgroundColor: "#99ff7780"
        },
        ".cm-searchMatch .cm-selectionMatch": {
          backgroundColor: "transparent"
        }
      });
    const fO = LO.s.define({
      combine: OO => (0, LO.ab)(OO, {
        top: !1,
        caseSensitive: !1,
        literal: !1,
        regexp: !1,
        wholeWord: !1,
        createPanel: OO => new Oy(OO),
        scrollToMatch: OO => kO.i.scrollIntoView(OO)
      })
    });
    class GO {
      constructor(OO) {
        this.search = OO.search, this.caseSensitive = !!OO.caseSensitive, this.literal = !!OO.literal, this.regexp = !!OO.regexp, this.replace = OO.replace || "", this.valid = !!this.search && (!this.regexp || function(OO) {
          try {
            return new RegExp(OO, HO), !0
          } catch (yO) {
            return !1
          }
        }(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!OO.wholeWord, this.test = OO.test
      }
      unquote(OO) {
        return this.literal ? OO : OO.replace(/\\([nrt\\])/g, ((OO, yO) => "n" == yO ? "\n" : "r" == yO ? "\r" : "t" == yO ? "\t" : "\\"))
      }
      eq(OO) {
        return this.search == OO.search && this.replace == OO.replace && this.caseSensitive == OO.caseSensitive && this.regexp == OO.regexp && this.wholeWord == OO.wholeWord && this.test == OO.test
      }
      create() {
        return this.regexp ? new sO(this) : new JO(this)
      }
      getCursor(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          EO = arguments.length > 2 ? arguments[2] : void 0,
          kO = OO.doc ? OO : LO.q.create({
            doc: OO
          });
        return null == EO && (EO = kO.doc.length), this.regexp ? pO(this, kO, yO, EO) : vO(this, kO, yO, EO)
      }
    }
    class ZO {
      constructor(OO) {
        this.spec = OO
      }
    }

    function vO(OO, yO, EO, kO) {
      let zO;
      var nO, BO;
      return OO.wholeWord && (nO = yO.doc, BO = yO.charCategorizer(yO.selection.main.head), zO = (OO, yO, EO, kO) => ((kO > OO || kO + EO.length < yO) && (kO = Math.max(0, OO - 2), EO = nO.sliceString(kO, Math.min(nO.length, yO + 2))), (BO(mO(EO, OO - kO)) != LO.k.Word || BO(jO(EO, OO - kO)) != LO.k.Word) && (BO(jO(EO, yO - kO)) != LO.k.Word || BO(mO(EO, yO - kO)) != LO.k.Word))), OO.test && (zO = function(OO, yO, EO) {
        return (kO, LO, zO, nO) => {
          if (EO && !EO(kO, LO, zO, nO)) return !1;
          let dO = kO >= nO && LO <= nO + zO.length ? zO.slice(kO - nO, LO - nO) : yO.doc.sliceString(kO, LO);
          return OO(dO, yO, kO, LO)
        }
      }(OO.test, yO, zO)), new dO(yO.doc, OO.unquoted, EO, kO, OO.caseSensitive ? void 0 : OO => OO.toLowerCase(), zO)
    }
    class JO extends ZO {
      constructor(OO) {
        super(OO)
      }
      nextMatch(OO, yO, EO) {
        let kO = vO(this.spec, OO, EO, OO.doc.length).nextOverlapping();
        if (kO.done) {
          let EO = Math.min(OO.doc.length, yO + this.spec.unquoted.length);
          kO = vO(this.spec, OO, 0, EO).nextOverlapping()
        }
        return kO.done || kO.value.from == yO && kO.value.to == EO ? null : kO.value
      }
      prevMatchInRange(OO, yO, EO) {
        for (let kO = EO;;) {
          let EO = Math.max(yO, kO - 1e4 - this.spec.unquoted.length),
            LO = vO(this.spec, OO, EO, kO),
            zO = null;
          for (; !LO.nextOverlapping().done;) zO = LO.value;
          if (zO) return zO;
          if (EO == yO) return null;
          kO -= 1e4
        }
      }
      prevMatch(OO, yO, EO) {
        let kO = this.prevMatchInRange(OO, 0, yO);
        return kO || (kO = this.prevMatchInRange(OO, Math.max(0, EO - this.spec.unquoted.length), OO.doc.length)), !kO || kO.from == yO && kO.to == EO ? null : kO
      }
      getReplacement(OO) {
        return this.spec.unquote(this.spec.replace)
      }
      matchAll(OO, yO) {
        let EO = vO(this.spec, OO, 0, OO.doc.length),
          kO = [];
        for (; !EO.next().done;) {
          if (kO.length >= yO) return null;
          kO.push(EO.value)
        }
        return kO
      }
      highlight(OO, yO, EO, kO) {
        let LO = vO(this.spec, OO, Math.max(0, yO - this.spec.unquoted.length), Math.min(EO + this.spec.unquoted.length, OO.doc.length));
        for (; !LO.next().done;) kO(LO.value.from, LO.value.to)
      }
    }

    function pO(OO, yO, EO, kO) {
      let zO;
      var nO;
      return OO.wholeWord && (nO = yO.charCategorizer(yO.selection.main.head), zO = (OO, yO, EO) => !EO[0].length || (nO(mO(EO.input, EO.index)) != LO.k.Word || nO(jO(EO.input, EO.index)) != LO.k.Word) && (nO(jO(EO.input, EO.index + EO[0].length)) != LO.k.Word || nO(mO(EO.input, EO.index + EO[0].length)) != LO.k.Word)), OO.test && (zO = function(OO, yO, EO) {
        return (kO, LO, zO) => (!EO || EO(kO, LO, zO)) && OO(zO[0], yO, kO, LO)
      }(OO.test, yO, zO)), new QO(yO.doc, OO.search, {
        ignoreCase: !OO.caseSensitive,
        test: zO
      }, EO, kO)
    }

    function mO(OO, yO) {
      return OO.slice((0, LO.db)(OO, yO, !1), yO)
    }

    function jO(OO, yO) {
      return OO.slice(yO, (0, LO.db)(OO, yO))
    }
    class sO extends ZO {
      nextMatch(OO, yO, EO) {
        let kO = pO(this.spec, OO, EO, OO.doc.length).next();
        return kO.done && (kO = pO(this.spec, OO, 0, yO).next()), kO.done ? null : kO.value
      }
      prevMatchInRange(OO, yO, EO) {
        for (let kO = 1;; kO++) {
          let LO = Math.max(yO, EO - 1e4 * kO),
            zO = pO(this.spec, OO, LO, EO),
            nO = null;
          for (; !zO.next().done;) nO = zO.value;
          if (nO && (LO == yO || nO.from > LO + 10)) return nO;
          if (LO == yO) return null
        }
      }
      prevMatch(OO, yO, EO) {
        return this.prevMatchInRange(OO, 0, yO) || this.prevMatchInRange(OO, EO, OO.doc.length)
      }
      getReplacement(OO) {
        return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g, ((yO, EO) => {
          if ("&" == EO) return OO.match[0];
          if ("$" == EO) return "$";
          for (let kO = EO.length; kO > 0; kO--) {
            let yO = +EO.slice(0, kO);
            if (yO > 0 && yO < OO.match.length) return OO.match[yO] + EO.slice(kO)
          }
          return yO
        }))
      }
      matchAll(OO, yO) {
        let EO = pO(this.spec, OO, 0, OO.doc.length),
          kO = [];
        for (; !EO.next().done;) {
          if (kO.length >= yO) return null;
          kO.push(EO.value)
        }
        return kO
      }
      highlight(OO, yO, EO, kO) {
        let LO = pO(this.spec, OO, Math.max(0, yO - 250), Math.min(EO + 250, OO.doc.length));
        for (; !LO.next().done;) kO(LO.value.from, LO.value.to)
      }
    }
    const oO = LO.K.define(),
      iO = LO.K.define(),
      lO = LO.M.define({
        create: OO => new TO(rO(OO).create(), null),
        update(OO, yO) {
          for (let EO of yO.effects) EO.is(oO) ? OO = new TO(EO.value.create(), OO.panel) : EO.is(iO) && (OO = new TO(OO.query, EO.value ? PO : null));
          return OO
        },
        provide: OO => kO.jb.from(OO, (OO => OO.panel))
      });
    class TO {
      constructor(OO, yO) {
        this.query = OO, this.panel = yO
      }
    }
    const uO = kO.c.mark({
        class: "cm-searchMatch"
      }),
      qO = kO.c.mark({
        class: "cm-searchMatch cm-searchMatch-selected"
      }),
      xO = kO.q.fromClass(class {
        constructor(OO) {
          this.view = OO, this.ik = this.highlight(OO.state.field(lO))
        }
        update(OO) {
          let yO = OO.state.field(lO);
          (yO != OO.startState.field(lO) || OO.docChanged || OO.selectionSet || OO.viewportChanged) && (this.ik = this.highlight(yO))
        }
        highlight(OO) {
          let {
            query: yO,
            panel: EO
          } = OO;
          if (!EO || !yO.spec.valid) return kO.c.none;
          let {
            view: zO
          } = this, nO = new LO.z;
          for (let kO = 0, LO = zO.xLO, dO = LO.length; kO < dO; kO++) {
            let {
              from: OO,
              to: EO
            } = LO[kO];
            for (; kO < dO - 1 && EO > LO[kO + 1].from - 500;) EO = LO[++kO].to;
            yO.highlight(zO.state, OO, EO, ((OO, yO) => {
              let EO = zO.state.selection.zV.some((EO => EO.from == OO && EO.to == yO));
              nO.add(OO, yO, EO ? qO : uO)
            }))
          }
          return nO.finish()
        }
      }, {
        ik: OO => OO.ik
      });

    function NO(OO) {
      return yO => {
        let EO = yO.state.field(lO, !1);
        return EO && EO.query.spec.valid ? OO(yO, EO) : eO(yO)
      }
    }
    const IO = NO(((OO, yO) => {
        let {
          query: EO
        } = yO, {
          to: kO
        } = OO.state.selection.main, zO = EO.nextMatch(OO.state, kO, kO);
        if (!zO) return !1;
        let nO = LO.o.single(zO.from, zO.to),
          dO = OO.state.facet(fO);
        return OO.dispatch({
          selection: nO,
          effects: [Ly(OO, zO), dO.scrollToMatch(nO.main, OO)],
          userEvent: "select.search"
        }), AO(OO), !0
      })),
      YO = NO(((OO, yO) => {
        let {
          query: EO
        } = yO, {
          state: kO
        } = OO, {
          from: zO
        } = kO.selection.main, nO = EO.prevMatch(kO, zO, zO);
        if (!nO) return !1;
        let dO = LO.o.single(nO.from, nO.to),
          BO = OO.state.facet(fO);
        return OO.dispatch({
          selection: dO,
          effects: [Ly(OO, nO), BO.scrollToMatch(dO.main, OO)],
          userEvent: "select.search"
        }), AO(OO), !0
      })),
      XO = NO(((OO, yO) => {
        let {
          query: EO
        } = yO, kO = EO.matchAll(OO.state, 1e3);
        return !(!kO || !kO.length) && (OO.dispatch({
          selection: LO.o.create(kO.map((OO => LO.o.range(OO.from, OO.to)))),
          userEvent: "select.search.matches"
        }), !0)
      })),
      aO = NO(((OO, yO) => {
        let {
          query: EO
        } = yO, {
          state: zO
        } = OO, {
          from: nO,
          to: dO
        } = zO.selection.main;
        if (zO.readOnly) return !1;
        let BO = EO.nextMatch(zO, nO, nO);
        if (!BO) return !1;
        let HO, QO, hO = BO,
          VO = [],
          tO = [];
        hO.from == nO && hO.to == dO && (QO = zO.toText(EO.getReplacement(hO)), VO.push({
          from: hO.from,
          to: hO.to,
          insert: QO
        }), hO = EO.nextMatch(zO, hO.from, hO.to), tO.push(kO.i.announce.of(zO.phrase("replaced match on line $", zO.doc.lineAt(nO).number) + ".")));
        let gO = OO.state.changes(VO);
        return hO && (HO = LO.o.single(hO.from, hO.to).map(gO), tO.push(Ly(OO, hO)), tO.push(zO.facet(fO).scrollToMatch(HO.main, OO))), OO.dispatch({
          changes: gO,
          selection: HO,
          effects: tO,
          userEvent: "input.replace"
        }), !0
      })),
      CO = NO(((OO, yO) => {
        let {
          query: EO
        } = yO;
        if (OO.state.readOnly) return !1;
        let LO = EO.matchAll(OO.state, 1e9).map((OO => {
          let {
            from: yO,
            to: kO
          } = OO;
          return {
            from: yO,
            to: kO,
            insert: EO.getReplacement(OO)
          }
        }));
        if (!LO.length) return !1;
        let zO = OO.state.phrase("replaced $ matches", LO.length) + ".";
        return OO.dispatch({
          changes: LO,
          effects: kO.i.announce.of(zO),
          userEvent: "input.replace.all"
        }), !0
      }));

    function PO(OO) {
      return OO.state.facet(fO).createPanel(OO)
    }

    function rO(OO, yO) {
      var EO, kO, LO, zO, nO;
      let dO = OO.selection.main,
        BO = dO.empty || dO.to > dO.from + 100 ? "" : OO.sliceDoc(dO.from, dO.to);
      if (yO && !BO) return yO;
      let HO = OO.facet(fO);
      return new GO({
        search: (null !== (EO = null === yO || void 0 === yO ? void 0 : yO.literal) && void 0 !== EO ? EO : HO.literal) ? BO : BO.replace(/\n/g, "\\n"),
        caseSensitive: null !== (kO = null === yO || void 0 === yO ? void 0 : yO.caseSensitive) && void 0 !== kO ? kO : HO.caseSensitive,
        literal: null !== (LO = null === yO || void 0 === yO ? void 0 : yO.literal) && void 0 !== LO ? LO : HO.literal,
        regexp: null !== (zO = null === yO || void 0 === yO ? void 0 : yO.regexp) && void 0 !== zO ? zO : HO.regexp,
        wholeWord: null !== (nO = null === yO || void 0 === yO ? void 0 : yO.wholeWord) && void 0 !== nO ? nO : HO.wholeWord
      })
    }

    function WO(OO) {
      let yO = (0, kO.D)(OO, PO);
      return yO && yO.dom.querySelector("[main-field]")
    }

    function AO(OO) {
      let yO = WO(OO);
      yO && yO == OO.root.activeElement && yO.select()
    }
    const eO = OO => {
        let yO = OO.state.field(lO, !1);
        if (yO && yO.panel) {
          let EO = WO(OO);
          if (EO && EO != OO.root.activeElement) {
            let kO = rO(OO.state, yO.query.spec);
            kO.valid && OO.dispatch({
              effects: oO.of(kO)
            }), EO.focus(), EO.select()
          }
        } else OO.dispatch({
          effects: [iO.of(!0), yO ? oO.of(rO(OO.state, yO.query.spec)) : LO.K.appendConfig.of(ny)]
        });
        return !0
      },
      SO = OO => {
        let yO = OO.state.field(lO, !1);
        if (!yO || !yO.panel) return !1;
        let EO = (0, kO.D)(OO, PO);
        return EO && EO.dom.contains(OO.root.activeElement) && OO.focus(), OO.dispatch({
          effects: iO.of(!1)
        }), !0
      },
      MO = [{
        key: "Mod-f",
        run: eO,
        scope: "editor search-panel"
      }, {
        key: "F3",
        run: IO,
        shift: YO,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Mod-g",
        run: IO,
        shift: YO,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Escape",
        run: SO,
        scope: "editor search-panel"
      }, {
        key: "Mod-Shift-l",
        run: OO => {
          let {
            state: yO,
            dispatch: EO
          } = OO, kO = yO.selection;
          if (kO.zV.length > 1 || kO.main.empty) return !1;
          let {
            from: zO,
            to: nO
          } = kO.main, BO = [], HO = 0;
          for (let QO = new dO(yO.doc, yO.sliceDoc(zO, nO)); !QO.next().done;) {
            if (BO.length > 1e3) return !1;
            QO.value.from == zO && (HO = BO.length), BO.push(LO.o.range(QO.value.from, QO.value.to))
          }
          return EO(yO.update({
            selection: LO.o.create(BO, HO),
            userEvent: "select.search.matches"
          })), !0
        }
      }, {
        key: "Mod-Alt-g",
        run: OO => {
          let {
            state: yO
          } = OO, EO = String(yO.doc.lineAt(OO.state.selection.main.head).number), {
            close: zO,
            result: nO
          } = (0, kO.gb)(OO, {
            label: yO.phrase("Go to line"),
            input: {
              type: "text",
              name: "line",
              value: EO
            },
            focus: !0,
            submitLabel: yO.phrase("go")
          });
          return nO.then((EO => {
            let nO = EO && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(EO.elements.line.value);
            if (!nO) return void OO.dispatch({
              effects: zO
            });
            let dO = yO.doc.lineAt(yO.selection.main.head),
              [, BO, HO, QO, hO] = nO,
              VO = QO ? +QO.slice(1) : 0,
              tO = HO ? +HO : dO.number;
            if (HO && hO) {
              let OO = tO / 100;
              BO && (OO = OO * ("-" == BO ? -1 : 1) + dO.number / yO.doc.lines), tO = Math.round(yO.doc.lines * OO)
            } else HO && BO && (tO = tO * ("-" == BO ? -1 : 1) + dO.number);
            let gO = yO.doc.line(Math.max(1, Math.min(yO.doc.lines, tO))),
              wO = LO.o.cursor(gO.from + Math.max(0, Math.min(VO, gO.length)));
            OO.dispatch({
              effects: [zO, kO.i.scrollIntoView(wO.from, {
                y: "center"
              })],
              selection: wO
            })
          })), !0
        }
      }, {
        key: "Mod-d",
        run: OO => {
          let {
            state: yO,
            dispatch: EO
          } = OO, {
            zV: zO
          } = yO.selection;
          if (zO.some((OO => OO.from === OO.to))) return (OO => {
            let {
              state: yO,
              dispatch: EO
            } = OO, {
              selection: kO
            } = yO, zO = LO.o.create(kO.zV.map((OO => yO.wordAt(OO.head) || LO.o.cursor(OO.head))), kO.mainIndex);
            return !zO.eq(kO) && (EO(yO.update({
              selection: zO
            })), !0)
          })({
            state: yO,
            dispatch: EO
          });
          let nO = yO.sliceDoc(zO[0].from, zO[0].to);
          if (yO.selection.zV.some((OO => yO.sliceDoc(OO.from, OO.to) != nO))) return !1;
          let BO = function(OO, yO) {
            let {
              main: EO,
              zV: kO
            } = OO.selection, LO = OO.wordAt(EO.head), zO = LO && LO.from == EO.from && LO.to == EO.to;
            for (let nO = !1, BO = new dO(OO.doc, yO, kO[kO.length - 1].to);;) {
              if (BO.next(), !BO.done) {
                if (nO && kO.some((OO => OO.from == BO.value.from))) continue;
                if (zO) {
                  let yO = OO.wordAt(BO.value.from);
                  if (!yO || yO.from != BO.value.from || yO.to != BO.value.to) continue
                }
                return BO.value
              }
              if (nO) return null;
              BO = new dO(OO.doc, yO, 0, Math.max(0, kO[kO.length - 1].from - 1)), nO = !0
            }
          }(yO, nO);
          return !!BO && (EO(yO.update({
            selection: yO.selection.addRange(LO.o.range(BO.from, BO.to), !1),
            effects: kO.i.scrollIntoView(BO.to)
          })), !0)
        },
        preventDefault: !0
      }];
    class Oy {
      constructor(OO) {
        this.view = OO;
        let yO = this.query = OO.state.field(lO).query.spec;

        function EO(OO, yO, EO) {
          return (0, zO.c)("button", {
            class: "cm-button",
            name: OO,
            onclick: yO,
            type: "button"
          }, EO)
        }
        this.commit = this.commit.bind(this), this.searchField = (0, zO.c)("input", {
          value: yO.search,
          placeholder: yy(OO, "Find"),
          "aria-label": yy(OO, "Find"),
          class: "cm-textfield",
          name: "search",
          form: "",
          "main-field": "true",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.replaceField = (0, zO.c)("input", {
          value: yO.replace,
          placeholder: yy(OO, "Replace"),
          "aria-label": yy(OO, "Replace"),
          class: "cm-textfield",
          name: "replace",
          form: "",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.caseField = (0, zO.c)("input", {
          type: "checkbox",
          name: "case",
          form: "",
          checked: yO.caseSensitive,
          onchange: this.commit
        }), this.reField = (0, zO.c)("input", {
          type: "checkbox",
          name: "re",
          form: "",
          checked: yO.regexp,
          onchange: this.commit
        }), this.wordField = (0, zO.c)("input", {
          type: "checkbox",
          name: "word",
          form: "",
          checked: yO.wholeWord,
          onchange: this.commit
        }), this.dom = (0, zO.c)("div", {
          onkeydown: OO => this.keydown(OO),
          class: "cm-search"
        }, [this.searchField, EO("next", (() => IO(OO)), [yy(OO, "next")]), EO("prev", (() => YO(OO)), [yy(OO, "previous")]), EO("select", (() => XO(OO)), [yy(OO, "all")]), (0, zO.c)("label", null, [this.caseField, yy(OO, "match case")]), (0, zO.c)("label", null, [this.reField, yy(OO, "regexp")]), (0, zO.c)("label", null, [this.wordField, yy(OO, "by word")]), ...OO.state.readOnly ? [] : [(0, zO.c)("br"), this.replaceField, EO("replace", (() => aO(OO)), [yy(OO, "replace")]), EO("replaceAll", (() => CO(OO)), [yy(OO, "replace all")])], (0, zO.c)("button", {
          name: "close",
          onclick: () => SO(OO),
          "aria-label": yy(OO, "close"),
          type: "button"
        }, ["\xd7"])])
      }
      commit() {
        let OO = new GO({
          search: this.searchField.value,
          caseSensitive: this.caseField.checked,
          regexp: this.reField.checked,
          wholeWord: this.wordField.checked,
          replace: this.replaceField.value
        });
        OO.eq(this.query) || (this.query = OO, this.view.dispatch({
          effects: oO.of(OO)
        }))
      }
      keydown(OO) {
        (0, kO.db)(this.view, OO, "search-panel") ? OO.preventDefault(): 13 == OO.keyCode && OO.target == this.searchField ? (OO.preventDefault(), (OO.shiftKey ? YO : IO)(this.view)) : 13 == OO.keyCode && OO.target == this.replaceField && (OO.preventDefault(), aO(this.view))
      }
      update(OO) {
        for (let yO of OO.transactions)
          for (let OO of yO.effects) OO.is(oO) && !OO.value.eq(this.query) && this.setQuery(OO.value)
      }
      setQuery(OO) {
        this.query = OO, this.searchField.value = OO.search, this.replaceField.value = OO.replace, this.caseField.checked = OO.caseSensitive, this.reField.checked = OO.regexp, this.wordField.checked = OO.wholeWord
      }
      mount() {
        this.searchField.select()
      }
      get pos() {
        return 80
      }
      get top() {
        return this.view.state.facet(fO).top
      }
    }

    function yy(OO, yO) {
      return OO.state.phrase(yO)
    }
    const Ey = 30,
      ky = /[\s\.,:;?!]/;

    function Ly(OO, yO) {
      let {
        from: EO,
        to: LO
      } = yO, zO = OO.state.doc.lineAt(EO), nO = OO.state.doc.lineAt(LO).to, dO = Math.max(zO.from, EO - Ey), BO = Math.min(nO, LO + Ey), HO = OO.state.sliceDoc(dO, BO);
      if (dO != zO.from)
        for (let kO = 0; kO < Ey; kO++)
          if (!ky.test(HO[kO + 1]) && ky.test(HO[kO])) {
            HO = HO.slice(kO);
            break
          } if (BO != nO)
        for (let kO = HO.length - 1; kO > HO.length - Ey; kO--)
          if (!ky.test(HO[kO - 1]) && ky.test(HO[kO])) {
            HO = HO.slice(0, kO);
            break
          } return kO.i.announce.of(`${OO.state.phrase("current match")}. ${HO} ${OO.state.phrase("on line")} ${zO.number}.`)
    }
    const zy = kO.i.baseTheme({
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
      ny = [lO, LO.x.low(xO), zy]
  },
  54439: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => sO,
      e: () => Hy,
      i: () => vL,
      m: () => nn,
      q: () => Ay,
      r: () => mO,
      v: () => mz,
      z: () => eL,
      C: () => nz,
      D: () => ez,
      G: () => rz,
      H: () => hn,
      P: () => Uz,
      L: () => jn,
      R: () => gz,
      S: () => Pz,
      T: () => lL,
      W: () => vn,
      X: () => Cy,
      Y: () => Fz,
      ab: () => vz,
      db: () => qL,
      gb: () => En,
      jb: () => yn,
      lb: () => Nz
    });
    for (var kO = EO(54431), LO = EO(54446), zO = {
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
      }, nO = {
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
      }, dO = "undefined" != typeof navigator && /Mac/.test(navigator.platform), BO = "undefined" != typeof navigator && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent), HO = 0; HO < 10; HO++) zO[48 + HO] = zO[96 + HO] = String(HO);
    for (HO = 1; HO <= 24; HO++) zO[HO + 111] = "F" + HO;
    for (HO = 65; HO <= 90; HO++) zO[HO] = String.fromCharCode(HO + 32), nO[HO] = String.fromCharCode(HO);
    for (var QO in zO) nO.hasOwnProperty(QO) || (nO[QO] = zO[QO]);
    var hO = EO(54450);
    let VO = "undefined" != typeof navigator ? navigator : {
        userAgent: "",
        vendor: "",
        platform: ""
      },
      tO = "undefined" != typeof document ? document : {
        documentElement: {
          style: {}
        }
      };
    const gO = /Edge\/(\d+)/.exec(VO.userAgent),
      wO = /MSIE \d/.test(VO.userAgent),
      bO = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(VO.userAgent),
      DO = !!(wO || bO || gO),
      UO = !DO && /gecko\/(\d+)/i.test(VO.userAgent),
      RO = !DO && /Chrome\/(\d+)/.exec(VO.userAgent),
      KO = "webkitFontSmoothing" in tO.documentElement.style,
      cO = !DO && /Apple Computer/.test(VO.vendor),
      FO = cO && (/Mobile\/\w+/.test(VO.userAgent) || VO.maxTouchPoints > 2);
    var fO = {
      mac: FO || /Mac/.test(VO.platform),
      windows: /Win/.test(VO.platform),
      linux: /Linux|X11/.test(VO.platform),
      ie: DO,
      ie_version: wO ? tO.documentMode || 6 : bO ? +bO[1] : gO ? +gO[1] : 0,
      gecko: UO,
      gecko_version: UO ? +(/Firefox\/(\d+)/.exec(VO.userAgent) || [0, 0])[1] : 0,
      chrome: !!RO,
      chrome_version: RO ? +RO[1] : 0,
      ios: FO,
      android: /Android\b/.test(VO.userAgent),
      webkit: KO,
      webkit_version: KO ? +(/\bAppleWebKit\/(\d+)/.exec(VO.userAgent) || [0, 0])[1] : 0,
      safari: cO,
      safari_version: cO ? +(/\bVersion\/(\d+(\.\d+)?)/.exec(VO.userAgent) || [0, 0])[1] : 0,
      tabSize: null != tO.documentElement.style.tabSize ? "tab-size" : "-moz-tab-size"
    };

    function GO(OO, yO) {
      for (let EO in OO) "class" == EO && yO.class ? yO.class += " " + OO.class : "style" == EO && yO.style ? yO.style += ";" + OO.style : yO[EO] = OO[EO];
      return yO
    }
    const ZO = Object.create(null);

    function vO(OO, yO, EO) {
      if (OO == yO) return !0;
      OO || (OO = ZO), yO || (yO = ZO);
      let kO = Object.keys(OO),
        LO = Object.keys(yO);
      if (kO.length - (EO && kO.indexOf(EO) > -1 ? 1 : 0) != LO.length - (EO && LO.indexOf(EO) > -1 ? 1 : 0)) return !1;
      for (let zO of kO)
        if (zO != EO && (-1 == LO.indexOf(zO) || OO[zO] !== yO[zO])) return !1;
      return !0
    }

    function JO(OO, yO, EO) {
      let kO = !1;
      if (yO)
        for (let LO in yO) EO && LO in EO || (kO = !0, "style" == LO ? OO.style.cssText = "" : OO.removeAttribute(LO));
      if (EO)
        for (let LO in EO) yO && yO[LO] == EO[LO] || (kO = !0, "style" == LO ? OO.style.cssText = EO[LO] : OO.setAttribute(LO, EO[LO]));
      return kO
    }

    function pO(OO) {
      let yO = Object.create(null);
      for (let EO = 0; EO < OO.attributes.length; EO++) {
        let kO = OO.attributes[EO];
        yO[kO.name] = kO.value
      }
      return yO
    }
    class mO {
      eq(OO) {
        return !1
      }
      updateDOM(OO, yO, EO) {
        return !1
      }
      compare(OO) {
        return this == OO || this.constructor == OO.constructor && this.eq(OO)
      }
      get estimatedHeight() {
        return -1
      }
      get lineBreaks() {
        return 0
      }
      ignoreEvent(OO) {
        return !0
      }
      coordsAt(OO, yO, EO) {
        return null
      }
      get isHidden() {
        return !1
      }
      get editable() {
        return !1
      }
      destroy(OO) {}
    }
    var jO = function(OO) {
      return OO[OO.Text = 0] = "Text", OO[OO.WidgetBefore = 1] = "WidgetBefore", OO[OO.WidgetAfter = 2] = "WidgetAfter", OO[OO.WidgetRange = 3] = "WidgetRange", OO
    }(jO || (jO = {}));
    class sO extends kO.G {
      constructor(OO, yO, EO, kO) {
        super(), this.startSide = OO, this.endSide = yO, this.widget = EO, this.spec = kO
      }
      get heightRelevant() {
        return !1
      }
      static mark(OO) {
        return new oO(OO)
      }
      static widget(OO) {
        let yO = Math.max(-1e4, Math.min(1e4, OO.side || 0)),
          EO = !!OO.block;
        return yO += EO && !OO.inlineOrder ? yO > 0 ? 3e8 : -4e8 : yO > 0 ? 1e8 : -1e8, new lO(OO, yO, yO, EO, OO.widget || null, !1)
      }
      static replace(OO) {
        let yO, EO, kO = !!OO.block;
        if (OO.isBlockGap) yO = -5e8, EO = 4e8;
        else {
          let {
            start: LO,
            end: zO
          } = TO(OO, kO);
          yO = (LO ? kO ? -3e8 : -1 : 5e8) - 1, EO = 1 + (zO ? kO ? 2e8 : 1 : -6e8)
        }
        return new lO(OO, yO, EO, kO, OO.widget || null, !0)
      }
      static line(OO) {
        return new iO(OO)
      }
      static set(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return kO.D.of(OO, yO)
      }
      hasHeight() {
        return !!this.widget && this.widget.estimatedHeight > -1
      }
    }
    sO.none = kO.D.empty;
    class oO extends sO {
      constructor(OO) {
        let {
          start: yO,
          end: EO
        } = TO(OO);
        super(yO ? -1 : 5e8, EO ? 1 : -6e8, null, OO), this.tagName = OO.tagName || "span", this.attrs = OO.class && OO.attributes ? GO(OO.attributes, {
          class: OO.class
        }) : OO.class ? {
          class: OO.class
        } : OO.attributes || ZO
      }
      eq(OO) {
        return this == OO || OO instanceof oO && this.tagName == OO.tagName && vO(this.attrs, OO.attrs)
      }
      range(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OO;
        if (OO >= yO) throw new RangeError("Mark decorations may not be empty");
        return super.range(OO, yO)
      }
    }
    oO.prototype.point = !1;
    class iO extends sO {
      constructor(OO) {
        super(-2e8, -2e8, null, OO)
      }
      eq(OO) {
        return OO instanceof iO && this.spec.class == OO.spec.class && vO(this.spec.attributes, OO.spec.attributes)
      }
      range(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OO;
        if (yO != OO) throw new RangeError("Line decoration ranges must be zero-length");
        return super.range(OO, yO)
      }
    }
    iO.prototype.mapMode = kO.u.TrackBefore, iO.prototype.point = !0;
    class lO extends sO {
      constructor(OO, yO, EO, LO, zO, nO) {
        super(yO, EO, zO, OO), this.block = LO, this.isReplace = nO, this.mapMode = LO ? yO <= 0 ? kO.u.TrackBefore : kO.u.TrackAfter : kO.u.TrackDel
      }
      get type() {
        return this.startSide != this.endSide ? jO.WidgetRange : this.startSide <= 0 ? jO.WidgetBefore : jO.WidgetAfter
      }
      get heightRelevant() {
        return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0)
      }
      eq(OO) {
        return OO instanceof lO && (yO = this.widget, EO = OO.widget, yO == EO || !!(yO && EO && yO.compare(EO))) && this.block == OO.block && this.startSide == OO.startSide && this.endSide == OO.endSide;
        var yO, EO
      }
      range(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OO;
        if (this.isReplace && (OO > yO || OO == yO && this.startSide > 0 && this.endSide <= 0)) throw new RangeError("Invalid range for replacement decoration");
        if (!this.isReplace && yO != OO) throw new RangeError("Widget decorations can only have zero-length ranges");
        return super.range(OO, yO)
      }
    }

    function TO(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        {
          inclusiveStart: EO,
          inclusiveEnd: kO
        } = OO;
      return null == EO && (EO = OO.inclusive), null == kO && (kO = OO.inclusive), {
        start: null !== EO && void 0 !== EO ? EO : yO,
        end: null !== kO && void 0 !== kO ? kO : yO
      }
    }

    function uO(OO, yO, EO) {
      let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        LO = EO.length - 1;
      LO >= 0 && EO[LO] + kO >= OO ? EO[LO] = Math.max(EO[LO], yO) : EO.push(OO, yO)
    }
    lO.prototype.point = !0;
    class qO extends kO.G {
      constructor(OO, yO) {
        super(), this.tagName = OO, this.attributes = yO
      }
      eq(OO) {
        return OO == this || OO instanceof qO && this.tagName == OO.tagName && vO(this.attributes, OO.attributes)
      }
      static create(OO) {
        return new qO(OO.tagName, OO.attributes || ZO)
      }
      static set(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return kO.D.of(OO, yO)
      }
    }

    function xO(OO) {
      let yO;
      return yO = 11 == OO.nodeType ? OO.getSelection ? OO : OO.ownerDocument : OO, yO.getSelection()
    }

    function NO(OO, yO) {
      return !!yO && (OO == yO || OO.contains(1 != yO.nodeType ? yO.parentNode : yO))
    }

    function IO(OO, yO) {
      if (!yO.anchorNode) return !1;
      try {
        return NO(OO, yO.anchorNode)
      } catch (EO) {
        return !1
      }
    }

    function YO(OO) {
      return 3 == OO.nodeType ? ky(OO, 0, OO.nodeValue.length).getClientRects() : 1 == OO.nodeType ? OO.getClientRects() : []
    }

    function XO(OO, yO, EO, kO) {
      return !!EO && (PO(OO, yO, EO, kO, -1) || PO(OO, yO, EO, kO, 1))
    }

    function aO(OO) {
      for (var yO = 0;; yO++)
        if (!(OO = OO.previousSibling)) return yO
    }

    function CO(OO) {
      return 1 == OO.nodeType && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(OO.nodeName)
    }

    function PO(OO, yO, EO, kO, LO) {
      for (;;) {
        if (OO == EO && yO == kO) return !0;
        if (yO == (LO < 0 ? 0 : rO(OO))) {
          if ("DIV" == OO.nodeName) return !1;
          let EO = OO.parentNode;
          if (!EO || 1 != EO.nodeType) return !1;
          yO = aO(OO) + (LO < 0 ? 0 : 1), OO = EO
        } else {
          if (1 != OO.nodeType) return !1;
          if (1 == (OO = OO.childNodes[yO + (LO < 0 ? -1 : 0)]).nodeType && "false" == OO.contentEditable) return !1;
          yO = LO < 0 ? rO(OO) : 0
        }
      }
    }

    function rO(OO) {
      return 3 == OO.nodeType ? OO.nodeValue.length : OO.childNodes.length
    }

    function WO(OO, yO) {
      let EO = yO ? OO.left : OO.right;
      return {
        left: EO,
        right: EO,
        top: OO.top,
        bottom: OO.bottom
      }
    }

    function AO(OO) {
      let yO = OO.visualViewport;
      return yO ? {
        left: 0,
        right: yO.width,
        top: 0,
        bottom: yO.height
      } : {
        left: 0,
        right: OO.innerWidth,
        top: 0,
        bottom: OO.innerHeight
      }
    }

    function eO(OO, yO) {
      let EO = yO.width / OO.offsetWidth,
        kO = yO.height / OO.offsetHeight;
      return (EO > .995 && EO < 1.005 || !isFinite(EO) || Math.abs(yO.width - OO.offsetWidth) < 1) && (EO = 1), (kO > .995 && kO < 1.005 || !isFinite(kO) || Math.abs(yO.height - OO.offsetHeight) < 1) && (kO = 1), {
        scaleX: EO,
        scaleY: kO
      }
    }

    function SO(OO) {
      let yO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
        EO = OO.ownerDocument,
        kO = null,
        LO = null;
      for (let zO = OO.parentNode; zO && (zO != EO.body && (yO && !kO || !LO));)
        if (1 == zO.nodeType) !LO && zO.scrollHeight > zO.clientHeight && (LO = zO), yO && !kO && zO.scrollWidth > zO.clientWidth && (kO = zO), zO = zO.assignedSlot || zO.parentNode;
        else {
          if (11 != zO.nodeType) break;
          zO = zO.host
        } return {
        x: kO,
        y: LO
      }
    }
    qO.prototype.startSide = qO.prototype.endSide = -1;
    class MO {
      constructor() {
        this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0
      }
      eq(OO) {
        return this.anchorNode == OO.anchorNode && this.anchorOffset == OO.anchorOffset && this.focusNode == OO.focusNode && this.focusOffset == OO.focusOffset
      }
      setRange(OO) {
        let {
          anchorNode: yO,
          focusNode: EO
        } = OO;
        this.set(yO, Math.min(OO.anchorOffset, yO ? rO(yO) : 0), EO, Math.min(OO.focusOffset, EO ? rO(EO) : 0))
      }
      set(OO, yO, EO, kO) {
        this.anchorNode = OO, this.anchorOffset = yO, this.focusNode = EO, this.focusOffset = kO
      }
    }
    let Oy, yy = null;

    function Ey(OO) {
      if (OO.setActive) return OO.setActive();
      if (yy) return OO.focus(yy);
      let yO = [];
      for (let EO = OO; EO && (yO.push(EO, EO.scrollTop, EO.scrollLeft), EO != EO.ownerDocument); EO = EO.parentNode);
      if (OO.focus(null == yy ? {
          get preventScroll() {
            return yy = {
              preventScroll: !0
            }, !0
          }
        } : void 0), !yy) {
        yy = !1;
        for (let OO = 0; OO < yO.length;) {
          let EO = yO[OO++],
            kO = yO[OO++],
            LO = yO[OO++];
          EO.scrollTop != kO && (EO.scrollTop = kO), EO.scrollLeft != LO && (EO.scrollLeft = LO)
        }
      }
    }

    function ky(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : yO,
        kO = Oy || (Oy = document.createRange());
      return kO.setEnd(OO, EO), kO.setStart(OO, yO), kO
    }

    function Ly(OO, yO, EO, kO) {
      let LO = {
        key: yO,
        code: yO,
        keyCode: EO,
        which: EO,
        cancelable: !0
      };
      kO && ({
        altKey: LO.altKey,
        ctrlKey: LO.ctrlKey,
        shiftKey: LO.shiftKey,
        metaKey: LO.metaKey
      } = kO);
      let zO = new KeyboardEvent("keydown", LO);
      zO.synthetic = !0, OO.dispatchEvent(zO);
      let nO = new KeyboardEvent("keyup", LO);
      return nO.synthetic = !0, OO.dispatchEvent(nO), zO.defaultPrevented || nO.defaultPrevented
    }

    function zy(OO) {
      return OO instanceof Window ? OO.pageYOffset > Math.max(0, OO.document.documentElement.scrollHeight - OO.innerHeight - 4) : OO.scrollTop > Math.max(1, OO.scrollHeight - OO.clientHeight - 4)
    }

    function ny(OO, yO) {
      for (let EO = OO, kO = yO;;) {
        if (3 == EO.nodeType && kO > 0) return {
          node: EO,
          offset: kO
        };
        if (1 == EO.nodeType && kO > 0) {
          if ("false" == EO.contentEditable) return null;
          EO = EO.childNodes[kO - 1], kO = rO(EO)
        } else {
          if (!EO.parentNode || CO(EO)) return null;
          kO = aO(EO), EO = EO.parentNode
        }
      }
    }

    function dy(OO, yO) {
      for (let EO = OO, kO = yO;;) {
        if (3 == EO.nodeType && kO < EO.nodeValue.length) return {
          node: EO,
          offset: kO
        };
        if (1 == EO.nodeType && kO < EO.childNodes.length) {
          if ("false" == EO.contentEditable) return null;
          EO = EO.childNodes[kO], kO = 0
        } else {
          if (!EO.parentNode || CO(EO)) return null;
          kO = aO(EO) + 1, EO = EO.parentNode
        }
      }
    }
    fO.safari && fO.safari_version >= 26 && (yy = !1);
    class By {
      constructor(OO, yO) {
        let EO = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.node = OO, this.offset = yO, this.precise = EO
      }
      static before(OO, yO) {
        return new By(OO.parentNode, aO(OO), yO)
      }
      static after(OO, yO) {
        return new By(OO.parentNode, aO(OO) + 1, yO)
      }
    }
    var Hy = function(OO) {
      return OO[OO.LTR = 0] = "LTR", OO[OO.RTL = 1] = "RTL", OO
    }(Hy || (Hy = {}));
    const Qy = Hy.LTR,
      hy = Hy.RTL;

    function Vy(OO) {
      let yO = [];
      for (let EO = 0; EO < OO.length; EO++) yO.push(1 << +OO[EO]);
      return yO
    }
    const ty = Vy("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"),
      gy = Vy("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"),
      wy = Object.create(null),
      by = [];
    for (let sn of ["()", "[]", "{}"]) {
      let OO = sn.charCodeAt(0),
        yO = sn.charCodeAt(1);
      wy[OO] = yO, wy[yO] = -OO
    }

    function Dy(OO) {
      return OO <= 247 ? ty[OO] : 1424 <= OO && OO <= 1524 ? 2 : 1536 <= OO && OO <= 1785 ? gy[OO - 1536] : 1774 <= OO && OO <= 2220 ? 4 : 8192 <= OO && OO <= 8204 ? 256 : 64336 <= OO && OO <= 65023 ? 4 : 1
    }
    const Uy = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;
    class Ry {
      get dir() {
        return this.level % 2 ? hy : Qy
      }
      constructor(OO, yO, EO) {
        this.from = OO, this.to = yO, this.level = EO
      }
      side(OO, yO) {
        return this.dir == yO == OO ? this.to : this.from
      }
      forward(OO, yO) {
        return OO == (this.dir == yO)
      }
      static find(OO, yO, EO, kO) {
        let LO = -1;
        for (let zO = 0; zO < OO.length; zO++) {
          let nO = OO[zO];
          if (nO.from <= yO && nO.to >= yO) {
            if (nO.level == EO) return zO;
            (LO < 0 || (0 != kO ? kO < 0 ? nO.from < yO : nO.to > yO : OO[LO].level > nO.level)) && (LO = zO)
          }
        }
        if (LO < 0) throw new RangeError("Index out of range");
        return LO
      }
    }

    function Ky(OO, yO) {
      if (OO.length != yO.length) return !1;
      for (let EO = 0; EO < OO.length; EO++) {
        let kO = OO[EO],
          LO = yO[EO];
        if (kO.from != LO.from || kO.to != LO.to || kO.direction != LO.direction || !Ky(kO.inner, LO.inner)) return !1
      }
      return !0
    }
    const cy = [];

    function Fy(OO, yO, EO, kO, LO, zO, nO) {
      let dO = kO % 2 ? 2 : 1;
      if (kO % 2 == LO % 2)
        for (let BO = yO, HO = 0; BO < EO;) {
          let yO = !0,
            QO = !1;
          if (HO == zO.length || BO < zO[HO].from) {
            let OO = cy[BO];
            OO != dO && (yO = !1, QO = 16 == OO)
          }
          let hO = yO || 1 != dO ? null : [],
            VO = yO ? kO : kO + 1,
            tO = BO;
          OO: for (;;)
            if (HO < zO.length && tO == zO[HO].from) {
              if (QO) break OO;
              let gO = zO[HO];
              if (!yO)
                for (let OO = gO.to, yO = HO + 1;;) {
                  if (OO == EO) break OO;
                  if (!(yO < zO.length && zO[yO].from == OO)) {
                    if (cy[OO] == dO) break OO;
                    break
                  }
                  OO = zO[yO++].to
                }
              if (HO++, hO) hO.push(gO);
              else {
                gO.from > BO && nO.push(new Ry(BO, gO.from, VO)), fy(OO, gO.direction == Qy != !(VO % 2) ? kO + 1 : kO, LO, gO.inner, gO.from, gO.to, nO), BO = gO.to
              }
              tO = gO.to
            } else {
              if (tO == EO || (yO ? cy[tO] != dO : cy[tO] == dO)) break;
              tO++
            } hO ? Fy(OO, BO, tO, kO + 1, LO, hO, nO) : BO < tO && nO.push(new Ry(BO, tO, VO)), BO = tO
        } else
          for (let BO = EO, HO = zO.length; BO > yO;) {
            let EO = !0,
              QO = !1;
            if (!HO || BO > zO[HO - 1].to) {
              let OO = cy[BO - 1];
              OO != dO && (EO = !1, QO = 16 == OO)
            }
            let hO = EO || 1 != dO ? null : [],
              VO = EO ? kO : kO + 1,
              tO = BO;
            OO: for (;;)
              if (HO && tO == zO[HO - 1].to) {
                if (QO) break OO;
                let gO = zO[--HO];
                if (!EO)
                  for (let OO = gO.from, EO = HO;;) {
                    if (OO == yO) break OO;
                    if (!EO || zO[EO - 1].to != OO) {
                      if (cy[OO - 1] == dO) break OO;
                      break
                    }
                    OO = zO[--EO].from
                  }
                if (hO) hO.push(gO);
                else {
                  gO.to < BO && nO.push(new Ry(gO.to, BO, VO)), fy(OO, gO.direction == Qy != !(VO % 2) ? kO + 1 : kO, LO, gO.inner, gO.from, gO.to, nO), BO = gO.from
                }
                tO = gO.from
              } else {
                if (tO == yO || (EO ? cy[tO - 1] != dO : cy[tO - 1] == dO)) break;
                tO--
              } hO ? Fy(OO, tO, BO, kO + 1, LO, hO, nO) : tO < BO && nO.push(new Ry(tO, BO, VO)), BO = tO
          }
    }

    function fy(OO, yO, EO, kO, LO, zO, nO) {
      let dO = yO % 2 ? 2 : 1;
      ! function(OO, yO, EO, kO, LO) {
        for (let zO = 0; zO <= kO.length; zO++) {
          let nO = zO ? kO[zO - 1].to : yO,
            dO = zO < kO.length ? kO[zO].from : EO,
            BO = zO ? 256 : LO;
          for (let yO = nO, EO = BO, kO = BO; yO < dO; yO++) {
            let LO = Dy(OO.charCodeAt(yO));
            512 == LO ? LO = EO : 8 == LO && 4 == kO && (LO = 16), cy[yO] = 4 == LO ? 2 : LO, 7 & LO && (kO = LO), EO = LO
          }
          for (let OO = nO, yO = BO, kO = BO; OO < dO; OO++) {
            let LO = cy[OO];
            if (128 == LO) OO < dO - 1 && yO == cy[OO + 1] && 24 & yO ? LO = cy[OO] = yO : cy[OO] = 256;
            else if (64 == LO) {
              let LO = OO + 1;
              for (; LO < dO && 64 == cy[LO];) LO++;
              let zO = OO && 8 == yO || LO < EO && 8 == cy[LO] ? 1 == kO ? 1 : 8 : 256;
              for (let yO = OO; yO < LO; yO++) cy[yO] = zO;
              OO = LO - 1
            } else 8 == LO && 1 == kO && (cy[OO] = 1);
            yO = LO, 7 & LO && (kO = LO)
          }
        }
      }(OO, LO, zO, kO, dO),
      function(OO, yO, EO, kO, LO) {
        let zO = 1 == LO ? 2 : 1;
        for (let nO = 0, dO = 0, BO = 0; nO <= kO.length; nO++) {
          let HO = nO ? kO[nO - 1].to : yO,
            QO = nO < kO.length ? kO[nO].from : EO;
          for (let yO, EO, kO, nO = HO; nO < QO; nO++)
            if (EO = wy[yO = OO.charCodeAt(nO)])
              if (EO < 0) {
                for (let OO = dO - 3; OO >= 0; OO -= 3)
                  if (by[OO + 1] == -EO) {
                    let yO = by[OO + 2],
                      EO = 2 & yO ? LO : 4 & yO ? 1 & yO ? zO : LO : 0;
                    EO && (cy[nO] = cy[by[OO]] = EO), dO = OO;
                    break
                  }
              } else {
                if (189 == by.length) break;
                by[dO++] = nO, by[dO++] = yO, by[dO++] = BO
              }
          else if (2 == (kO = cy[nO]) || 1 == kO) {
            let OO = kO == LO;
            BO = OO ? 0 : 1;
            for (let yO = dO - 3; yO >= 0; yO -= 3) {
              let EO = by[yO + 2];
              if (2 & EO) break;
              if (OO) by[yO + 2] |= 2;
              else {
                if (4 & EO) break;
                by[yO + 2] |= 4
              }
            }
          }
        }
      }(OO, LO, zO, kO, dO),
      function(OO, yO, EO, kO) {
        for (let LO = 0, zO = kO; LO <= EO.length; LO++) {
          let nO = LO ? EO[LO - 1].to : OO,
            dO = LO < EO.length ? EO[LO].from : yO;
          for (let BO = nO; BO < dO;) {
            let nO = cy[BO];
            if (256 == nO) {
              let nO = BO + 1;
              for (;;)
                if (nO == dO) {
                  if (LO == EO.length) break;
                  nO = EO[LO++].to, dO = LO < EO.length ? EO[LO].from : yO
                } else {
                  if (256 != cy[nO]) break;
                  nO++
                } let HO = 1 == zO,
                QO = HO == (1 == (nO < yO ? cy[nO] : kO)) ? HO ? 1 : 2 : kO;
              for (let yO = nO, kO = LO, zO = kO ? EO[kO - 1].to : OO; yO > BO;) yO == zO && (yO = EO[--kO].from, zO = kO ? EO[kO - 1].to : OO), cy[--yO] = QO;
              BO = nO
            } else zO = nO, BO++
          }
        }
      }(LO, zO, kO, dO), Fy(OO, LO, zO, yO, EO, kO, nO)
    }

    function Gy(OO, yO, EO) {
      if (!OO) return [new Ry(0, 0, yO == hy ? 1 : 0)];
      if (yO == Qy && !EO.length && !Uy.test(OO)) return Zy(OO.length);
      if (EO.length)
        for (; OO.length > cy.length;) cy[cy.length] = 256;
      let kO = [],
        LO = yO == Qy ? 0 : 1;
      return fy(OO, LO, LO, EO, 0, OO.length, kO), kO
    }

    function Zy(OO) {
      return [new Ry(0, OO, 0)]
    }
    let vy = "";

    function Jy(OO, yO, EO, LO, zO) {
      var nO;
      let dO = LO.head - OO.from,
        BO = Ry.find(yO, dO, null !== (nO = LO.bidiLevel) && void 0 !== nO ? nO : -1, LO.assoc),
        HO = yO[BO],
        QO = HO.side(zO, EO);
      if (dO == QO) {
        let OO = BO += zO ? 1 : -1;
        if (OO < 0 || OO >= yO.length) return null;
        HO = yO[BO = OO], dO = HO.side(!zO, EO), QO = HO.side(zO, EO)
      }
      let hO = (0, kO.db)(OO.text, dO, HO.forward(zO, EO));
      (hO < HO.from || hO > HO.to) && (hO = QO), vy = OO.text.slice(Math.min(dO, hO), Math.max(dO, hO));
      let VO = BO == (zO ? yO.length - 1 : 0) ? null : yO[BO + (zO ? 1 : -1)];
      return VO && hO == QO && VO.level + (zO ? 0 : 1) < HO.level ? kO.o.cursor(VO.side(!zO, EO) + OO.from, VO.forward(zO, EO) ? 1 : -1, VO.level) : kO.o.cursor(hO + OO.from, HO.forward(zO, EO) ? -1 : 1, HO.level)
    }

    function py(OO, yO, EO) {
      for (let kO = yO; kO < EO; kO++) {
        let yO = Dy(OO.charCodeAt(kO));
        if (1 == yO) return Qy;
        if (2 == yO || 4 == yO) return hy
      }
      return Qy
    }
    const my = kO.s.define(),
      jy = kO.s.define(),
      sy = kO.s.define(),
      oy = kO.s.define(),
      iy = kO.s.define(),
      ly = kO.s.define(),
      Ty = kO.s.define(),
      uy = kO.s.define(),
      qy = kO.s.define(),
      xy = kO.s.define({
        combine: OO => OO.some((OO => OO))
      }),
      Ny = kO.s.define({
        combine: OO => OO.some((OO => OO))
      }),
      Iy = kO.s.define();
    class Yy {
      constructor(OO, yO, EO, kO, LO) {
        let zO = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.range = OO, this.y = yO, this.x = EO, this.yMargin = kO, this.xMargin = LO, this.isSnapshot = zO
      }
      map(OO) {
        return OO.empty ? this : new Yy(this.range.map(OO), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
      clip(OO) {
        return this.range.to <= OO.doc.length ? this : new Yy(kO.o.cursor(OO.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
    }
    const Xy = kO.K.define({
        map: (OO, yO) => OO.map(yO)
      }),
      ay = kO.K.define();

    function Cy(OO, yO, EO) {
      let kO = OO.facet(oy);
      kO.length ? kO[0](yO) : window.onerror && window.onerror(String(yO), EO, void 0, void 0, yO) || (EO ? console.error(EO + ":", yO) : console.error(yO))
    }
    const Py = kO.s.define({
      combine: OO => !OO.length || OO[0]
    });
    let ry = 0;
    const Wy = kO.s.define({
      combine: OO => OO.filter(((yO, EO) => {
        for (let kO = 0; kO < EO; kO++)
          if (OO[kO].plugin == yO.plugin) return !1;
        return !0
      }))
    });
    class Ay {
      constructor(OO, yO, EO, kO, LO) {
        this.id = OO, this.create = yO, this.domEventHandlers = EO, this.domEventObservers = kO, this.baseExtensions = LO(this), this.extension = this.baseExtensions.concat(Wy.of({
          plugin: this,
          arg: void 0
        }))
      }
      of(OO) {
        return this.baseExtensions.concat(Wy.of({
          plugin: this,
          arg: OO
        }))
      }
      static define(OO, yO) {
        const {
          eventHandlers: EO,
          eventObservers: kO,
          provide: LO,
          ik: zO
        } = yO || {};
        return new Ay(ry++, OO, EO, kO, (OO => {
          let yO = [];
          return zO && yO.push(OE.of((yO => {
            let EO = yO.plugin(OO);
            return EO ? zO(EO) : sO.none
          }))), LO && yO.push(LO(OO)), yO
        }))
      }
      static fromClass(OO, yO) {
        return Ay.define(((yO, EO) => new OO(yO, EO)), yO)
      }
    }
    class ey {
      constructor(OO) {
        this.spec = OO, this.mustUpdate = null, this.value = null
      }
      get plugin() {
        return this.spec && this.spec.plugin
      }
      update(OO) {
        if (this.value) {
          if (this.mustUpdate) {
            let OO = this.mustUpdate;
            if (this.mustUpdate = null, this.value.update) try {
              this.value.update(OO)
            } catch (yO) {
              if (Cy(OO.state, yO, "CodeMirror plugin crashed"), this.value.destroy) try {
                this.value.destroy()
              } catch (EO) {}
              this.deactivate()
            }
          }
        } else if (this.spec) try {
          this.value = this.spec.plugin.create(OO, this.spec.arg)
        } catch (yO) {
          Cy(OO.state, yO, "CodeMirror plugin crashed"), this.deactivate()
        }
        return this
      }
      destroy(OO) {
        var yO;
        if (null === (yO = this.value) || void 0 === yO ? void 0 : yO.destroy) try {
          this.value.destroy()
        } catch (EO) {
          Cy(OO.state, EO, "CodeMirror plugin crashed")
        }
      }
      deactivate() {
        this.spec = this.value = null
      }
    }
    const Sy = kO.s.define(),
      My = kO.s.define(),
      OE = kO.s.define(),
      yE = kO.s.define(),
      EE = kO.s.define(),
      kE = kO.s.define(),
      LE = kO.s.define();

    function zE(OO, yO) {
      let EO = OO.state.facet(LE);
      if (!EO.length) return EO;
      let LO = EO.map((yO => yO instanceof Function ? yO(OO) : yO)),
        zO = [];
      return kO.D.spans(LO, yO.from, yO.to, {
        point() {},
        span(OO, EO, kO, LO) {
          let nO = OO - yO.from,
            dO = EO - yO.from,
            BO = zO;
          for (let zO = kO.length - 1; zO >= 0; zO--, LO--) {
            let OO, EO = kO[zO].spec.bidiIsolate;
            if (null == EO && (EO = py(yO.text, nO, dO)), LO > 0 && BO.length && (OO = BO[BO.length - 1]).to == nO && OO.direction == EO) OO.to = dO, BO = OO.inner;
            else {
              let OO = {
                from: nO,
                to: dO,
                direction: EO,
                inner: []
              };
              BO.push(OO), BO = OO.inner
            }
          }
        }
      }), zO
    }
    const nE = kO.s.define();

    function dE(OO) {
      let yO = 0,
        EO = 0,
        kO = 0,
        LO = 0;
      for (let zO of OO.state.facet(nE)) {
        let nO = zO(OO);
        nO && (null != nO.left && (yO = Math.max(yO, nO.left)), null != nO.right && (EO = Math.max(EO, nO.right)), null != nO.top && (kO = Math.max(kO, nO.top)), null != nO.bottom && (LO = Math.max(LO, nO.bottom)))
      }
      return {
        left: yO,
        right: EO,
        top: kO,
        bottom: LO
      }
    }
    const BE = kO.s.define();
    class HE {
      constructor(OO, yO, EO, kO) {
        this.fromA = OO, this.toA = yO, this.fromB = EO, this.toB = kO
      }
      join(OO) {
        return new HE(Math.min(this.fromA, OO.fromA), Math.max(this.toA, OO.toA), Math.min(this.fromB, OO.fromB), Math.max(this.toB, OO.toB))
      }
      addToSet(OO) {
        let yO = OO.length,
          EO = this;
        for (; yO > 0; yO--) {
          let kO = OO[yO - 1];
          if (!(kO.fromA > EO.toA)) {
            if (kO.toA < EO.fromA) break;
            EO = EO.join(kO), OO.splice(yO - 1, 1)
          }
        }
        return OO.splice(yO, 0, EO), OO
      }
      static extendWithRanges(OO, yO) {
        if (0 == yO.length) return OO;
        let EO = [];
        for (let kO = 0, LO = 0, zO = 0;;) {
          let nO = kO < OO.length ? OO[kO].fromB : 1e9,
            dO = LO < yO.length ? yO[LO] : 1e9,
            BO = Math.min(nO, dO);
          if (1e9 == BO) break;
          let HO = BO + zO,
            QO = BO,
            hO = HO;
          for (;;)
            if (LO < yO.length && yO[LO] <= QO) {
              let EO = yO[LO + 1];
              LO += 2, QO = Math.max(QO, EO);
              for (let yO = kO; yO < OO.length && OO[yO].fromB <= QO; yO++) zO = OO[yO].toA - OO[yO].toB;
              hO = Math.max(hO, EO + zO)
            } else {
              if (!(kO < OO.length && OO[kO].fromB <= QO)) break;
              {
                let yO = OO[kO++];
                QO = Math.max(QO, yO.toB), hO = Math.max(hO, yO.toA), zO = yO.toA - yO.toB
              }
            } EO.push(new HE(HO, hO, BO, QO))
        }
        return EO
      }
    }
    class QE {
      constructor(OO, yO, EO) {
        this.view = OO, this.state = yO, this.transactions = EO, this.flags = 0, this.startState = OO.state, this.changes = kO.ChangeSet.empty(this.startState.doc.length);
        for (let kO of EO) this.changes = this.changes.compose(kO.changes);
        let LO = [];
        this.changes.iterChangedRanges(((OO, yO, EO, kO) => LO.push(new HE(OO, yO, EO, kO)))), this.changedRanges = LO
      }
      static create(OO, yO, EO) {
        return new QE(OO, yO, EO)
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
        return this.transactions.some((OO => OO.selection))
      }
      get empty() {
        return 0 == this.flags && 0 == this.transactions.length
      }
    }
    const hE = [];
    class VE {
      constructor(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.dom = OO, this.length = yO, this.flags = EO, this.parent = null, OO.cmTile = this
      }
      get breakAfter() {
        return 1 & this.flags
      }
      get children() {
        return hE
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
      sync(OO) {
        if (this.flags |= 2, 4 & this.flags) {
          this.flags &= -5;
          let OO = this.domAttrs;
          OO && function(OO, yO) {
            for (let EO = OO.attributes.length - 1; EO >= 0; EO--) {
              let kO = OO.attributes[EO].name;
              null == yO[kO] && OO.removeAttribute(kO)
            }
            for (let EO in yO) {
              let kO = yO[EO];
              "style" == EO ? OO.style.cssText = kO : OO.getAttribute(EO) != kO && OO.setAttribute(EO, kO)
            }
          }(this.dom, OO)
        }
      }
      toString() {
        return this.constructor.name + (this.children.length ? `(${this.children})` : "") + (this.breakAfter ? "#" : "")
      }
      destroy() {
        this.parent = null
      }
      setDOM(OO) {
        this.dom = OO, OO.cmTile = this
      }
      get posAtStart() {
        return this.parent ? this.parent.posBefore(this) : 0
      }
      get posAtEnd() {
        return this.posAtStart + this.length
      }
      posBefore(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.posAtStart;
        for (let EO of this.children) {
          if (EO == OO) return yO;
          yO += EO.length + EO.breakAfter
        }
        throw new RangeError("Invalid child in posBefore")
      }
      posAfter(OO) {
        return this.posBefore(OO) + OO.length
      }
      covers(OO) {
        return !0
      }
      coordsIn(OO, yO) {
        return null
      }
      domPosFor(OO, yO) {
        let EO = aO(this.dom),
          kO = this.length ? OO > 0 : yO > 0;
        return new By(this.parent.dom, EO + (kO ? 1 : 0), 0 == OO || OO == this.length)
      }
      markDirty(OO) {
        this.flags &= -3, OO && (this.flags |= 4), this.parent && 2 & this.parent.flags && this.parent.markDirty(!1)
      }
      get overrideDOMText() {
        return null
      }
      get root() {
        for (let OO = this; OO; OO = OO.parent)
          if (OO instanceof wE) return OO;
        return null
      }
      static get(OO) {
        return OO.cmTile
      }
    }
    class tE extends VE {
      constructor(OO) {
        super(OO, 0), this._children = []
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
      append(OO) {
        this.children.push(OO), OO.parent = this
      }
      sync(OO) {
        if (2 & this.flags) return;
        super.sync(OO);
        let yO, EO = this.dom,
          kO = null,
          LO = (null === OO || void 0 === OO ? void 0 : OO.node) == EO ? OO : null,
          zO = 0;
        for (let nO of this.children) {
          if (nO.sync(OO), zO += nO.length + nO.breakAfter, yO = kO ? kO.nextSibling : EO.firstChild, LO && yO != nO.dom && (LO.written = !0), nO.dom.parentNode == EO)
            for (; yO && yO != nO.dom;) yO = gE(yO);
          else EO.insertBefore(nO.dom, yO);
          kO = nO.dom
        }
        for (yO = kO ? kO.nextSibling : EO.firstChild, LO && yO && (LO.written = !0); yO;) yO = gE(yO);
        this.length = zO
      }
    }

    function gE(OO) {
      let yO = OO.nextSibling;
      return OO.parentNode.removeChild(OO), yO
    }
    class wE extends tE {
      constructor(OO, yO) {
        super(yO), this.view = OO
      }
      owns(OO) {
        for (; OO; OO = OO.parent)
          if (OO == this) return !0;
        return !1
      }
      isBlock() {
        return !0
      }
      nearest(OO) {
        for (;;) {
          if (!OO) return null;
          let yO = VE.get(OO);
          if (yO && this.owns(yO)) return yO;
          OO = OO.parentNode
        }
      }
      blockTiles(OO) {
        for (let yO = [], EO = this, kO = 0, LO = 0;;)
          if (kO == EO.children.length) {
            if (!yO.length) return;
            EO = EO.parent, EO.breakAfter && LO++, kO = yO.pop()
          } else {
            let zO = EO.children[kO++];
            if (zO instanceof bE) yO.push(kO), EO = zO, kO = 0;
            else {
              let yO = LO + zO.length,
                EO = OO(zO, LO);
              if (void 0 !== EO) return EO;
              LO = yO + zO.breakAfter
            }
          }
      }
      resolveBlock(OO, yO) {
        let EO, kO, LO = -1,
          zO = -1;
        if (this.blockTiles(((nO, dO) => {
            let BO = dO + nO.length;
            if (OO >= dO && OO <= BO) {
              if (nO.isWidget() && yO >= -1 && yO <= 1) {
                if (32 & nO.flags) return !0;
                16 & nO.flags && (EO = void 0)
              }(dO < OO || OO == BO && (yO < -1 ? nO.length : nO.covers(1))) && (!EO || !nO.isWidget() && EO.isWidget()) && (EO = nO, LO = OO - dO), (BO > OO || OO == dO && (yO > 1 ? nO.length : nO.covers(-1))) && (!kO || !nO.isWidget() && kO.isWidget()) && (kO = nO, zO = OO - dO)
            }
          })), !EO && !kO) throw new Error("No tile at position " + OO);
        return EO && yO < 0 || !kO ? {
          tile: EO,
          offset: LO
        } : {
          tile: kO,
          offset: zO
        }
      }
    }
    class bE extends tE {
      constructor(OO, yO) {
        super(OO), this.wrapper = yO
      }
      isBlock() {
        return !0
      }
      covers(OO) {
        return !!this.children.length && (OO < 0 ? this.children[0].covers(-1) : this.lastChild.covers(1))
      }
      get domAttrs() {
        return this.wrapper.attributes
      }
      static of (OO, yO) {
        let EO = new bE(yO || document.createElement(OO.tagName), OO);
        return yO || (EO.flags |= 4), EO
      }
    }
    class DE extends tE {
      constructor(OO, yO) {
        super(OO), this.attrs = yO
      }
      isLine() {
        return !0
      }
      static start(OO, yO, EO) {
        let kO = new DE(yO || document.createElement("div"), OO);
        return yO && EO || (kO.flags |= 4), kO
      }
      get domAttrs() {
        return this.attrs
      }
      resolveInline(OO, yO, EO) {
        let kO = null,
          LO = -1,
          zO = null,
          nO = -1;
        ! function OO(dO, BO) {
          for (let HO = 0, QO = 0; HO < dO.children.length && QO <= BO; HO++) {
            let hO = dO.children[HO],
              VO = QO + hO.length;
            VO >= BO && (hO.isComposite() ? OO(hO, BO - QO) : (!zO || zO.isHidden && (yO > 0 || EO && UE(zO, hO))) && (VO > BO || 32 & hO.flags) ? (zO = hO, nO = BO - QO) : (QO < BO || 16 & hO.flags && !hO.isHidden) && (kO = hO, LO = BO - QO)), QO = VO
          }
        }(this, OO);
        let dO = (yO < 0 ? kO : zO) || kO || zO;
        return dO ? {
          tile: dO,
          offset: dO == kO ? LO : nO
        } : null
      }
      coordsIn(OO, yO) {
        let EO = this.resolveInline(OO, yO, !0);
        return EO ? EO.tile.coordsIn(Math.max(0, EO.offset), yO) : function(OO) {
          let yO = OO.dom.lastChild;
          if (!yO) return OO.dom.getBoundingClientRect();
          let EO = YO(yO);
          return EO[EO.length - 1] || null
        }(this)
      }
      domIn(OO, yO) {
        let EO = this.resolveInline(OO, yO);
        if (EO) {
          let {
            tile: OO,
            offset: kO
          } = EO;
          if (this.dom.contains(OO.dom)) return OO.isText() ? new By(OO.dom, Math.min(OO.dom.nodeValue.length, kO)) : OO.domPosFor(kO, 16 & OO.flags ? 1 : 32 & OO.flags ? -1 : yO);
          let LO = EO.tile.parent,
            zO = !1;
          for (let yO of LO.children) {
            if (zO) return new By(yO.dom, 0);
            yO == EO.tile && (zO = !0)
          }
        }
        return new By(this.dom, 0)
      }
    }

    function UE(OO, yO) {
      let EO = OO.coordsIn(0, 1),
        kO = yO.coordsIn(0, 1);
      return EO && kO && kO.top < EO.bottom
    }
    class RE extends tE {
      constructor(OO, yO) {
        super(OO), this.mark = yO
      }
      get domAttrs() {
        return this.mark.attrs
      }
      static of (OO, yO) {
        let EO = new RE(yO || document.createElement(OO.tagName), OO);
        return yO || (EO.flags |= 4), EO
      }
    }
    class KE extends VE {
      constructor(OO, yO) {
        super(OO, yO.length), this.text = yO
      }
      sync(OO) {
        2 & this.flags || (super.sync(OO), this.dom.nodeValue != this.text && (OO && OO.node == this.dom && (OO.written = !0), this.dom.nodeValue = this.text))
      }
      isText() {
        return !0
      }
      toString() {
        return JSON.stringify(this.text)
      }
      coordsIn(OO, yO) {
        let EO = this.dom.nodeValue.length;
        OO > EO && (OO = EO);
        let kO = OO,
          LO = OO,
          zO = 0;
        0 == OO && yO < 0 || OO == EO && yO >= 0 ? fO.chrome || fO.gecko || (OO ? (kO--, zO = 1) : LO < EO && (LO++, zO = -1)) : yO < 0 ? kO-- : LO < EO && LO++;
        let nO = ky(this.dom, kO, LO).getClientRects();
        if (!nO.length) return null;
        let dO = nO[(zO ? zO < 0 : yO >= 0) ? 0 : nO.length - 1];
        return fO.safari && !zO && 0 == dO.width && (dO = Array.prototype.find.call(nO, (OO => OO.width)) || dO), zO ? WO(dO, zO < 0) : dO || null
      }
      static of (OO, yO) {
        let EO = new KE(yO || document.createTextNode(OO), OO);
        return yO || (EO.flags |= 2), EO
      }
    }
    class cE extends VE {
      constructor(OO, yO, EO, kO) {
        super(OO, yO, kO), this.widget = EO
      }
      isWidget() {
        return !0
      }
      get isHidden() {
        return this.widget.isHidden
      }
      covers(OO) {
        return !(48 & this.flags) && (this.flags & (OO < 0 ? 64 : 128)) > 0
      }
      coordsIn(OO, yO) {
        return this.coordsInWidget(OO, yO, !1)
      }
      coordsInWidget(OO, yO, EO) {
        let kO = this.widget.coordsAt(this.dom, OO, yO);
        if (kO) return kO;
        if (EO) return WO(this.dom.getBoundingClientRect(), this.length ? 0 == OO : yO <= 0);
        {
          let yO = this.dom.getClientRects(),
            EO = null;
          if (!yO.length) return null;
          let kO = !!(16 & this.flags) || !(32 & this.flags) && OO > 0;
          for (let LO = kO ? yO.length - 1 : 0; EO = yO[LO], !(OO > 0 ? 0 == LO : LO == yO.length - 1 || EO.top < EO.bottom); LO += kO ? -1 : 1);
          return WO(EO, !kO)
        }
      }
      get overrideDOMText() {
        if (!this.length) return kO.Q.empty;
        let {
          root: OO
        } = this;
        if (!OO) return kO.Q.empty;
        let yO = this.posAtStart;
        return OO.view.state.doc.slice(yO, yO + this.length)
      }
      destroy() {
        super.destroy(), this.widget.destroy(this.dom)
      }
      static of (OO, yO, EO, kO, LO) {
        return LO || (LO = OO.toDOM(yO), OO.editable || (LO.contentEditable = "false")), new cE(LO, EO, OO, kO)
      }
    }
    class FE extends VE {
      constructor(OO) {
        let yO = document.createElement("img");
        yO.className = "cm-widgetBuffer", yO.setAttribute("aria-hidden", "true"), super(yO, 0, OO)
      }
      get isHidden() {
        return !0
      }
      get overrideDOMText() {
        return kO.Q.empty
      }
      coordsIn(OO) {
        return this.dom.getBoundingClientRect()
      }
    }
    class fE {
      constructor(OO) {
        this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = OO
      }
      advance(OO, yO, EO) {
        let {
          tile: kO,
          index: LO,
          beforeBreak: zO,
          parents: nO
        } = this;
        for (; OO || yO > 0;)
          if (kO.isComposite())
            if (zO) {
              if (!OO) break;
              EO && EO.break(), OO--, zO = !1
            } else if (LO == kO.children.length) {
          if (!OO && !nO.length) break;
          EO && EO.leave(kO), zO = !!kO.breakAfter, ({
            tile: kO,
            index: LO
          } = nO.pop()), LO++
        } else {
          let dO = kO.children[LO],
            BO = dO.breakAfter;
          !(yO > 0 ? dO.length <= OO : dO.length < OO) || EO && !1 === EO.skip(dO, 0, dO.length) && dO.isComposite ? (nO.push({
            tile: kO,
            index: LO
          }), kO = dO, LO = 0, EO && dO.isComposite() && EO.enter(dO)) : (zO = !!BO, LO++, OO -= dO.length)
        } else if (LO == kO.length) zO = !!kO.breakAfter, ({
          tile: kO,
          index: LO
        } = nO.pop()), LO++;
        else {
          if (!OO) break;
          {
            let yO = Math.min(OO, kO.length - LO);
            EO && EO.skip(kO, LO, LO + yO), OO -= yO, LO += yO
          }
        }
        return this.tile = kO, this.index = LO, this.beforeBreak = zO, this
      }
      get root() {
        return this.parents.length ? this.parents[0].tile : this.tile
      }
    }
    class GE {
      constructor(OO, yO, EO, kO) {
        this.from = OO, this.to = yO, this.wrapper = EO, this.rank = kO
      }
    }
    class ZE {
      constructor(OO, yO, EO) {
        this.cache = OO, this.root = yO, this.blockWrappers = EO, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0
      }
      addText(OO, yO, EO, kO) {
        var LO;
        this.flushBuffer();
        let zO = this.ensureMarks(yO, EO),
          nO = zO.lastChild;
        if (nO && nO.isText() && !(8 & nO.flags) && nO.length + OO.length < 512) {
          this.cache.reused.set(nO, 2), (zO.children[zO.children.length - 1] = new KE(nO.dom, nO.text + OO)).parent = zO
        } else zO.append(kO || KE.of(OO, null === (LO = this.cache.find(KE)) || void 0 === LO ? void 0 : LO.dom));
        this.pos += OO.length, this.afterWidget = null
      }
      addComposition(OO, yO) {
        let EO = this.curLine;
        EO.dom != yO.line.dom && (EO.setDOM(this.cache.reused.has(yO.line) ? oE(yO.line.dom) : yO.line.dom), this.cache.reused.set(yO.line, 2));
        let kO = EO;
        for (let nO = yO.marks.length - 1; nO >= 0; nO--) {
          let OO = yO.marks[nO],
            EO = kO.lastChild;
          if (EO instanceof RE && EO.mark.eq(OO.mark)) EO.dom != OO.dom && EO.setDOM(oE(OO.dom)), kO = EO;
          else {
            if (this.cache.reused.get(OO)) {
              let yO = VE.get(OO.dom);
              yO && yO.setDOM(oE(OO.dom))
            }
            let yO = RE.of(OO.mark, OO.dom);
            kO.append(yO), kO = yO
          }
          this.cache.reused.set(OO, 2)
        }
        let LO = VE.get(OO.text);
        LO && this.cache.reused.set(LO, 2);
        let zO = new KE(OO.text, OO.text.nodeValue);
        zO.flags |= 8, kO.append(zO)
      }
      addInlineWidget(OO, yO, EO) {
        let kO = this.afterWidget && 48 & OO.flags && (48 & this.afterWidget.flags) == (48 & OO.flags);
        kO || this.flushBuffer();
        let LO = this.ensureMarks(yO, EO);
        kO || 16 & OO.flags || LO.append(this.getBuffer(1)), LO.append(OO), this.pos += OO.length, this.afterWidget = OO
      }
      addMark(OO, yO, EO) {
        this.flushBuffer(), this.ensureMarks(yO, EO).append(OO), this.pos += OO.length, this.afterWidget = null
      }
      addBlockWidget(OO) {
        this.getBlockPos().append(OO), this.pos += OO.length, this.lastBlock = OO, this.endLine()
      }
      continueWidget(OO) {
        (this.afterWidget || this.lastBlock).length += OO, this.pos += OO
      }
      addLineStart(OO, yO) {
        var EO;
        OO || (OO = sE);
        let kO = DE.start(OO, yO || (null === (EO = this.cache.find(DE)) || void 0 === EO ? void 0 : EO.dom), !!yO);
        this.getBlockPos().append(this.lastBlock = this.curLine = kO)
      }
      addLine(OO) {
        this.getBlockPos().append(OO), this.pos += OO.length, this.lastBlock = OO, this.endLine()
      }
      addBreak() {
        this.lastBlock.flags |= 1, this.endLine(), this.pos++
      }
      addLineStartIfNotCovered(OO) {
        this.blockPosCovered() || this.addLineStart(OO)
      }
      ensureLine(OO) {
        this.curLine || this.addLineStart(OO)
      }
      ensureMarks(OO, yO) {
        var EO;
        let kO = this.curLine;
        for (let LO = OO.length - 1; LO >= 0; LO--) {
          let zO, nO = OO[LO];
          if (yO > 0 && (zO = kO.lastChild) && zO instanceof RE && zO.mark.eq(nO)) kO = zO, yO--;
          else {
            let OO = RE.of(nO, null === (EO = this.cache.find(RE, (OO => OO.mark.eq(nO)))) || void 0 === EO ? void 0 : EO.dom);
            kO.append(OO), kO = OO, yO = 0
          }
        }
        return kO
      }
      endLine() {
        if (this.curLine) {
          this.flushBuffer();
          let OO = this.curLine.lastChild;
          OO && jE(this.curLine, !1) && ("BR" == OO.dom.nodeName || !OO.isWidget() || fO.ios && jE(this.curLine, !0)) || this.curLine.append(this.cache.findWidget(lE, 0, 32) || new cE(lE.toDOM(), 0, lE, 32)), this.curLine = this.afterWidget = null
        }
      }
      updateBlockWrappers() {
        this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0);
        for (let OO = this.wrappers.length - 1; OO >= 0; OO--) this.wrappers[OO].to < this.pos && this.wrappers.splice(OO, 1);
        for (let OO = this.blockWrappers; OO.value && OO.from <= this.pos; OO.next())
          if (OO.to >= this.pos) {
            let yO = new GE(OO.from, OO.to, OO.value, OO.rank),
              EO = this.wrappers.length;
            for (; EO > 0 && (this.wrappers[EO - 1].rank - yO.rank || this.wrappers[EO - 1].to - yO.to) < 0;) EO--;
            this.wrappers.splice(EO, 0, yO)
          } this.wrapperPos = this.pos
      }
      getBlockPos() {
        var OO;
        this.updateBlockWrappers();
        let yO = this.root;
        for (let EO of this.wrappers) {
          let kO = yO.lastChild;
          if (EO.from < this.pos && kO instanceof bE && kO.wrapper.eq(EO.wrapper)) yO = kO;
          else {
            let kO = bE.of(EO.wrapper, null === (OO = this.cache.find(bE, (OO => OO.wrapper.eq(EO.wrapper)))) || void 0 === OO ? void 0 : OO.dom);
            yO.append(kO), yO = kO
          }
        }
        return yO
      }
      blockPosCovered() {
        let OO = this.lastBlock;
        return null != OO && !OO.breakAfter && (!OO.isWidget() || (160 & OO.flags) > 0)
      }
      getBuffer(OO) {
        let yO = 2 | (OO < 0 ? 16 : 32),
          EO = this.cache.find(FE, void 0, 1);
        return EO && (EO.flags = yO), EO || new FE(yO)
      }
      flushBuffer() {
        !this.afterWidget || 32 & this.afterWidget.flags || (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null)
      }
    }
    class vE {
      constructor(OO) {
        this.skipCount = 0, this.text = "", this.textOff = 0, this.cursor = OO.iter()
      }
      skip(OO) {
        this.textOff + OO <= this.text.length ? this.textOff += OO : (this.skipCount += OO - (this.text.length - this.textOff), this.text = "", this.textOff = 0)
      }
      next(OO) {
        if (this.textOff == this.text.length) {
          let {
            value: yO,
            lineBreak: EO,
            done: kO
          } = this.cursor.next(this.skipCount);
          if (this.skipCount = 0, kO) throw new Error("Ran out of text content when drawing inline views");
          this.text = yO;
          let LO = this.textOff = Math.min(OO, yO.length);
          return EO ? null : yO.slice(0, LO)
        }
        let yO = Math.min(this.text.length, this.textOff + OO),
          EO = this.text.slice(this.textOff, yO);
        return this.textOff = yO, EO
      }
    }
    const JE = [cE, DE, KE, RE, FE, bE, wE];
    for (let sn = 0; sn < JE.length; sn++) JE[sn].bucket = sn;
    class pE {
      constructor(OO) {
        this.view = OO, this.buckets = JE.map((() => [])), this.index = JE.map((() => 0)), this.reused = new Map
      }
      add(OO) {
        let yO = OO.constructor.bucket,
          EO = this.buckets[yO];
        EO.length < 6 ? EO.push(OO) : EO[this.index[yO] = (this.index[yO] + 1) % 6] = OO
      }
      find(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
          kO = OO.bucket,
          LO = this.buckets[kO],
          zO = this.index[kO];
        for (let nO = LO.length - 1; nO >= 0; nO--) {
          let OO = (nO + zO) % LO.length,
            dO = LO[OO];
          if ((!yO || yO(dO)) && !this.reused.has(dO)) return LO.splice(OO, 1), OO < zO && this.index[kO]--, this.reused.set(dO, EO), dO
        }
        return null
      }
      findWidget(OO, yO, EO) {
        let kO = this.buckets[0];
        if (kO.length)
          for (let LO = 0, zO = 0;; LO++) {
            if (LO == kO.length) {
              if (zO) return null;
              zO = 1, LO = 0
            }
            let nO = kO[LO];
            if (!this.reused.has(nO) && (0 == zO ? nO.widget.compare(OO) : nO.widget.constructor == OO.constructor && OO.updateDOM(nO.dom, this.view, nO.widget))) return kO.splice(LO, 1), LO < this.index[0] && this.index[0]--, nO.widget == OO && nO.length == yO && (497 & nO.flags) == EO ? (this.reused.set(nO, 1), nO) : (this.reused.set(nO, 2), new cE(nO.dom, yO, OO, -498 & nO.flags | EO))
          }
      }
      reuse(OO) {
        return this.reused.set(OO, 1), OO
      }
      maybeReuse(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        if (!this.reused.has(OO)) return this.reused.set(OO, yO), OO.dom
      }
      clear() {
        for (let OO = 0; OO < this.buckets.length; OO++) this.buckets[OO].length = this.index[OO] = 0
      }
    }
    class mE {
      constructor(OO, yO, EO, LO, zO) {
        this.view = OO, this.ik = LO, this.disallowBlockEffectsFor = zO, this.openWidget = !1, this.openMarks = 0, this.cache = new pE(OO), this.text = new vE(OO.state.doc), this.builder = new ZE(this.cache, new wE(OO, OO.contentDOM), kO.D.iter(EO)), this.cache.reused.set(yO, 2), this.old = new fE(yO), this.reuseWalker = {
          skip: (OO, yO, EO) => {
            if (this.cache.add(OO), OO.isComposite()) return !1
          },
          enter: OO => this.cache.add(OO),
          leave: () => {},
          break: () => {}
        }
      }
      run(OO, yO) {
        let EO = yO && this.getCompositionContext(yO.text);
        for (let kO = 0, LO = 0, zO = 0;;) {
          let nO = zO < OO.length ? OO[zO++] : null,
            dO = nO ? nO.fromA : this.old.root.length;
          if (dO > kO) {
            let OO = dO - kO;
            this.preserve(OO, !zO, !nO), kO = dO, LO += OO
          }
          if (!nO) break;
          yO && nO.fromA <= yO.range.fromA && nO.toA >= yO.range.toA ? (this.forward(nO.fromA, yO.range.fromA, yO.range.fromA < yO.range.toA ? 1 : -1), this.emit(LO, yO.range.fromB), this.cache.clear(), this.builder.addComposition(yO, EO), this.text.skip(yO.range.toB - yO.range.fromB), this.forward(yO.range.fromA, nO.toA), this.emit(yO.range.toB, nO.toB)) : (this.forward(nO.fromA, nO.toA), this.emit(LO, nO.toB)), LO = nO.toB, kO = nO.toA
        }
        return this.builder.curLine && this.builder.endLine(), this.builder.root
      }
      preserve(OO, yO, EO) {
        let kO = function(OO) {
            let yO = [];
            for (let EO = OO.parents.length; EO > 1; EO--) {
              let kO = EO == OO.parents.length ? OO.tile : OO.parents[EO].tile;
              kO instanceof RE && yO.push(kO.mark)
            }
            return yO
          }(this.old),
          LO = this.openMarks;
        this.old.advance(OO, EO ? 1 : -1, {
          skip: (OO, yO, EO) => {
            if (OO.isWidget())
              if (this.openWidget) this.builder.continueWidget(EO - yO);
              else {
                let zO = EO > 0 || yO < OO.length ? cE.of(OO.widget, this.view, EO - yO, 496 & OO.flags, this.cache.maybeReuse(OO)) : this.cache.reuse(OO);
                256 & zO.flags ? (zO.flags &= -2, this.builder.addBlockWidget(zO)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(zO, kO, LO), LO = kO.length)
              }
            else if (OO.isText()) this.builder.ensureLine(null), yO || EO != OO.length || this.cache.reused.has(OO) ? (this.cache.add(OO), this.builder.addText(OO.text.slice(yO, EO), kO, LO)) : this.builder.addText(OO.text, kO, LO, this.cache.reuse(OO)), LO = kO.length;
            else if (OO.isLine()) OO.flags &= -2, this.cache.reused.set(OO, 1), this.builder.addLine(OO);
            else if (OO instanceof FE) this.cache.add(OO);
            else {
              if (!(OO instanceof RE)) return !1;
              this.builder.ensureLine(null), this.builder.addMark(OO, kO, LO), this.cache.reused.set(OO, 1), LO = kO.length
            }
            this.openWidget = !1
          },
          enter: OO => {
            OO.isLine() ? this.builder.addLineStart(OO.attrs, this.cache.maybeReuse(OO)) : (this.cache.add(OO), OO instanceof RE && kO.unshift(OO.mark)), this.openWidget = !1
          },
          leave: OO => {
            OO.isLine() ? kO.length && (kO.length = LO = 0) : OO instanceof RE && (kO.shift(), LO = Math.min(LO, kO.length))
          },
          break: () => {
            this.builder.addBreak(), this.openWidget = !1
          }
        }), this.text.skip(OO)
      }
      emit(OO, yO) {
        let EO = null,
          LO = this.builder,
          zO = 0,
          nO = kO.D.spans(this.ik, OO, yO, {
            point: (OO, yO, kO, nO, dO, BO) => {
              if (kO instanceof lO) {
                if (this.disallowBlockEffectsFor[BO]) {
                  if (kO.block) throw new RangeError("Block decorations may not be specified via plugins");
                  if (yO > this.view.state.doc.lineAt(OO).to) throw new RangeError("Decorations that replace line breaks may not be specified via plugins")
                }
                if (zO = nO.length, dO > nO.length) LO.continueWidget(yO - OO);
                else {
                  let zO = kO.widget || (kO.block ? iE.block : iE.inline),
                    BO = function(OO) {
                      let yO = OO.isReplace ? (OO.startSide < 0 ? 64 : 0) | (OO.endSide > 0 ? 128 : 0) : OO.startSide > 0 ? 32 : 16;
                      OO.block && (yO |= 256);
                      return yO
                    }(kO),
                    HO = this.cache.findWidget(zO, yO - OO, BO) || cE.of(zO, this.view, yO - OO, BO);
                  kO.block ? (kO.startSide > 0 && LO.addLineStartIfNotCovered(EO), LO.addBlockWidget(HO)) : (LO.ensureLine(EO), LO.addInlineWidget(HO, nO, dO))
                }
                EO = null
              } else EO = function(OO, yO) {
                let EO = yO.spec.attributes,
                  kO = yO.spec.class;
                if (!EO && !kO) return OO;
                OO || (OO = {
                  class: "cm-line"
                });
                EO && GO(EO, OO);
                kO && (OO.class += " " + kO);
                return OO
              }(EO, kO);
              yO > OO && this.text.skip(yO - OO)
            },
            span: (OO, yO, kO, zO) => {
              for (let nO = OO; nO < yO;) {
                let dO = this.text.next(Math.min(512, yO - nO));
                null == dO ? (LO.addLineStartIfNotCovered(EO), LO.addBreak(), nO++) : (LO.ensureLine(EO), LO.addText(dO, kO, nO == OO ? zO : kO.length), nO += dO.length), EO = null
              }
            }
          });
        LO.addLineStartIfNotCovered(EO), this.openWidget = nO > zO, this.openMarks = nO
      }
      forward(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        yO - OO <= 10 ? this.old.advance(yO - OO, EO, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(yO - OO - 10, -1), this.old.advance(5, EO, this.reuseWalker))
      }
      getCompositionContext(OO) {
        let yO = [],
          EO = null;
        for (let kO = OO.parentNode;; kO = kO.parentNode) {
          let OO = VE.get(kO);
          if (kO == this.view.contentDOM) break;
          OO instanceof RE ? yO.push(OO) : (null === OO || void 0 === OO ? void 0 : OO.isLine()) ? EO = OO : OO instanceof bE || ("DIV" != kO.nodeName || EO || kO == this.view.contentDOM ? EO || yO.push(RE.of(new oO({
            tagName: kO.nodeName.toLowerCase(),
            attributes: pO(kO)
          }), kO)) : EO = new DE(kO, sE))
        }
        return {
          line: EO,
          marks: yO
        }
      }
    }

    function jE(OO, yO) {
      let EO = OO => {
        for (let kO of OO.children)
          if ((yO ? kO.isText() : kO.length) || EO(kO)) return !0;
        return !1
      };
      return EO(OO)
    }
    const sE = {
      class: "cm-line"
    };

    function oE(OO) {
      let yO = VE.get(OO);
      return yO && yO.setDOM(OO.cloneNode()), OO
    }
    class iE extends mO {
      constructor(OO) {
        super(), this.tag = OO
      }
      eq(OO) {
        return OO.tag == this.tag
      }
      toDOM() {
        return document.createElement(this.tag)
      }
      updateDOM(OO) {
        return OO.nodeName.toLowerCase() == this.tag
      }
      get isHidden() {
        return !0
      }
    }
    iE.inline = new iE("span"), iE.block = new iE("div");
    const lE = new class extends mO {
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
    class TE {
      constructor(OO) {
        this.view = OO, this.ik = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = sO.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidthTo = 0, this.impreciseAnchor = null, this.impreciseHead = null, this.forceSelection = !1, this.lastUpdate = Date.now(), this.updateDeco(), this.tile = new wE(OO, OO.contentDOM), this.updateInner([new HE(0, 0, 0, OO.state.doc.length)], null)
      }
      update(OO) {
        var yO;
        let EO = OO.changedRanges;
        this.minWidth > 0 && EO.length && (EO.every((OO => {
          let {
            fromA: yO,
            toA: EO
          } = OO;
          return EO < this.minWidthFrom || yO > this.minWidthTo
        })) ? (this.minWidthFrom = OO.changes.mapPos(this.minWidthFrom, 1), this.minWidthTo = OO.changes.mapPos(this.minWidthTo, 1)) : this.minWidth = this.minWidthFrom = this.minWidthTo = 0), this.updateEditContextFormatting(OO);
        let LO = -1;
        this.view.inputState.composing >= 0 && !this.view.observer.editContext && ((null === (yO = this.domChanged) || void 0 === yO ? void 0 : yO.newSel) ? LO = this.domChanged.newSel.head : function(OO, yO) {
          let EO = !1;
          yO && OO.iterChangedRanges(((OO, kO) => {
            OO < yO.to && kO > yO.from && (EO = !0)
          }));
          return EO
        }(OO.changes, this.hasComposition) || OO.selectionSet || (LO = OO.state.selection.main.head));
        let zO = LO > -1 ? function(OO, yO, EO) {
          let kO = qE(OO, EO);
          if (!kO) return null;
          let {
            node: LO,
            from: zO,
            to: nO
          } = kO, dO = LO.nodeValue;
          if (/[\n\r]/.test(dO)) return null;
          if (OO.state.doc.sliceString(kO.from, kO.to) != dO) return null;
          let BO = yO.invertedDesc;
          return {
            range: new HE(BO.mapPos(zO), BO.mapPos(nO), zO, nO),
            text: LO
          }
        }(this.view, OO.changes, LO) : null;
        if (this.domChanged = null, this.hasComposition) {
          let {
            from: yO,
            to: kO
          } = this.hasComposition;
          EO = new HE(yO, kO, OO.changes.mapPos(yO, -1), OO.changes.mapPos(kO, 1)).addToSet(EO.slice())
        }
        this.hasComposition = zO ? {
          from: zO.range.fromB,
          to: zO.range.toB
        } : null, (fO.ie || fO.chrome) && !zO && OO && OO.state.doc.lines != OO.startState.doc.lines && (this.forceSelection = !0);
        let nO = this.ik,
          dO = this.blockWrappers;
        this.updateDeco();
        let BO = function(OO, yO, EO) {
          let LO = new xE;
          return kO.D.compare(OO, yO, EO, LO), LO.changes
        }(nO, this.ik, OO.changes);
        BO.length && (EO = HE.extendWithRanges(EO, BO));
        let HO = function(OO, yO, EO) {
          let LO = new NE;
          return kO.D.compare(OO, yO, EO, LO), LO.changes
        }(dO, this.blockWrappers, OO.changes);
        return HO.length && (EO = HE.extendWithRanges(EO, HO)), zO && !EO.some((OO => OO.fromA <= zO.range.fromA && OO.toA >= zO.range.toA)) && (EO = zO.range.addToSet(EO.slice())), !(2 & this.tile.flags && 0 == EO.length) && (this.updateInner(EO, zO), OO.transactions.length && (this.lastUpdate = Date.now()), !0)
      }
      updateInner(OO, yO) {
        this.view.viewState.mustMeasureContent = !0;
        let {
          observer: EO
        } = this.view;
        EO.ignore((() => {
          if (yO || OO.length) {
            let EO = this.tile,
              kO = new mE(this.view, EO, this.blockWrappers, this.ik, this.dynamicDecorationMap);
            yO && VE.get(yO.text) && kO.cache.reused.set(VE.get(yO.text), 2), this.tile = kO.run(OO, yO), uE(EO, kO.cache.reused)
          }
          this.tile.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + "px", this.tile.dom.style.flexBasis = this.minWidth ? this.minWidth + "px" : "";
          let kO = fO.chrome || fO.ios ? {
            node: EO.selectionRange.focusNode,
            written: !1
          } : void 0;
          this.tile.sync(kO), !kO || !kO.written && EO.selectionRange.focusNode == kO.node && this.tile.dom.contains(kO.node) || (this.forceSelection = !0), this.tile.dom.style.height = ""
        }));
        let kO = [];
        if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length)
          for (let LO of this.tile.children) LO.isWidget() && LO.widget instanceof IE && kO.push(LO.dom);
        EO.updateGaps(kO)
      }
      updateEditContextFormatting(OO) {
        this.editContextFormatting = this.editContextFormatting.map(OO.changes);
        for (let yO of OO.transactions)
          for (let OO of yO.effects) OO.is(ay) && (this.editContextFormatting = OO.value)
      }
      updateSelection() {
        let OO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this.view.observer.selectionRange.focusNode || this.view.observer.readSelectionRange();
        let {
          dom: yO
        } = this.tile, EO = this.view.root.activeElement, kO = EO == yO, LO = !kO && !(this.view.state.facet(Py) || yO.tabIndex > -1) && IO(yO, this.view.observer.selectionRange) && !(EO && yO.contains(EO));
        if (!(kO || OO || LO)) return;
        let zO = this.forceSelection;
        this.forceSelection = !1;
        let nO, dO, BO = this.view.state.selection.main;
        if (BO.empty ? dO = nO = this.inlineDOMNearPos(BO.anchor, BO.assoc || 1) : (dO = this.inlineDOMNearPos(BO.head, BO.head == BO.from ? 1 : -1), nO = this.inlineDOMNearPos(BO.anchor, BO.anchor == BO.from ? 1 : -1)), fO.gecko && BO.empty && !this.hasComposition && (1 == (HO = nO).node.nodeType && HO.node.firstChild && (0 == HO.offset || "false" == HO.node.childNodes[HO.offset - 1].contentEditable) && (HO.offset == HO.node.childNodes.length || "false" == HO.node.childNodes[HO.offset].contentEditable))) {
          let OO = document.createTextNode("");
          this.view.observer.ignore((() => nO.node.insertBefore(OO, nO.node.childNodes[nO.offset] || null))), nO = dO = new By(OO, 0), zO = !0
        }
        var HO;
        let QO = this.view.observer.selectionRange;
        !zO && QO.focusNode && (XO(nO.node, nO.offset, QO.anchorNode, QO.anchorOffset) && XO(dO.node, dO.offset, QO.focusNode, QO.focusOffset) || this.suppressWidgetCursorChange(QO, BO)) || (this.view.observer.ignore((() => {
          fO.android && fO.chrome && yO.contains(QO.focusNode) && function(OO, yO) {
            for (let EO = OO; EO && EO != yO; EO = EO.assignedSlot || EO.parentNode)
              if (1 == EO.nodeType && "false" == EO.contentEditable) return !0;
            return !1
          }(QO.focusNode, yO) && (yO.blur(), yO.focus({
            preventScroll: !0
          }));
          let OO = xO(this.view.root);
          if (OO)
            if (BO.empty) {
              if (fO.gecko) {
                let OO = (kO = nO.node, zO = nO.offset, 1 != kO.nodeType ? 0 : (zO && "false" == kO.childNodes[zO - 1].contentEditable ? 1 : 0) | (zO < kO.childNodes.length && "false" == kO.childNodes[zO].contentEditable ? 2 : 0));
                if (OO && 3 != OO) {
                  let yO = (1 == OO ? ny : dy)(nO.node, nO.offset);
                  yO && (nO = new By(yO.node, yO.offset))
                }
              }
              OO.collapse(nO.node, nO.offset), null != BO.bidiLevel && void 0 !== OO.caretBidiLevel && (OO.caretBidiLevel = BO.bidiLevel)
            } else if (OO.extend) {
            OO.collapse(nO.node, nO.offset);
            try {
              OO.extend(dO.node, dO.offset)
            } catch (HO) {}
          } else {
            let yO = document.createRange();
            BO.anchor > BO.head && ([nO, dO] = [dO, nO]), yO.setEnd(dO.node, dO.offset), yO.setStart(nO.node, nO.offset), OO.removeAllRanges(), OO.addRange(yO)
          } else;
          var kO, zO;
          LO && this.view.root.activeElement == yO && (yO.blur(), EO && EO.focus())
        })), this.view.observer.setSelectionRange(nO, dO)), this.impreciseAnchor = nO.precise ? null : new By(QO.anchorNode, QO.anchorOffset), this.impreciseHead = dO.precise ? null : new By(QO.focusNode, QO.focusOffset)
      }
      suppressWidgetCursorChange(OO, yO) {
        return this.hasComposition && yO.empty && XO(OO.focusNode, OO.focusOffset, OO.anchorNode, OO.anchorOffset) && this.posFromDOM(OO.focusNode, OO.focusOffset) == yO.head
      }
      enforceCursorAssoc() {
        if (this.hasComposition) return;
        let {
          view: OO
        } = this, yO = OO.state.selection.main, EO = xO(OO.root), {
          anchorNode: kO,
          anchorOffset: LO
        } = OO.observer.selectionRange;
        if (!EO || !yO.empty || !yO.assoc || !EO.modify) return;
        let zO = this.lineAt(yO.head, yO.assoc);
        if (!zO) return;
        let nO = zO.posAtStart;
        if (yO.head == nO || yO.head == nO + zO.length) return;
        let dO = this.coordsAt(yO.head, -1),
          BO = this.coordsAt(yO.head, 1);
        if (!dO || !BO || dO.bottom > BO.top) return;
        let HO = this.domAtPos(yO.head + yO.assoc, yO.assoc);
        EO.collapse(HO.node, HO.offset), EO.modify("move", yO.assoc < 0 ? "forward" : "backward", "lineboundary"), OO.observer.readSelectionRange();
        let QO = OO.observer.selectionRange;
        OO.docView.posFromDOM(QO.anchorNode, QO.anchorOffset) != yO.from && EO.collapse(kO, LO)
      }
      posFromDOM(OO, yO) {
        let EO = this.tile.nearest(OO);
        if (!EO) return 2 & this.tile.dom.compareDocumentPosition(OO) ? 0 : this.view.state.doc.length;
        let kO = EO.posAtStart;
        if (!EO.isComposite()) return EO.isText() ? OO == EO.dom ? kO + yO : kO + (yO ? EO.length : 0) : kO;
        {
          let LO;
          if (OO == EO.dom) LO = EO.dom.childNodes[yO];
          else {
            let kO = 0 == rO(OO) ? 0 : 0 == yO ? -1 : 1;
            for (;;) {
              let yO = OO.parentNode;
              if (yO == EO.dom) break;
              0 == kO && yO.firstChild != yO.lastChild && (kO = OO == yO.firstChild ? -1 : 1), OO = yO
            }
            LO = kO < 0 ? OO : OO.nextSibling
          }
          if (LO == EO.dom.firstChild) return kO;
          for (; LO && !VE.get(LO);) LO = LO.nextSibling;
          if (!LO) return kO + EO.length;
          for (let OO = 0, yO = kO;; OO++) {
            let kO = EO.children[OO];
            if (kO.dom == LO) return yO;
            yO += kO.length + kO.breakAfter
          }
        }
      }
      domAtPos(OO, yO) {
        let {
          tile: EO,
          offset: kO
        } = this.tile.resolveBlock(OO, yO);
        return EO.isWidget() ? EO.domPosFor(OO, yO) : EO.domIn(kO, yO)
      }
      inlineDOMNearPos(OO, yO) {
        let EO, kO, LO = -1,
          zO = !1,
          nO = -1,
          dO = !1;
        return this.tile.blockTiles(((yO, BO) => {
          if (yO.isWidget()) {
            if (32 & yO.flags && BO >= OO) return !0;
            16 & yO.flags && (zO = !0)
          } else {
            let HO = BO + yO.length;
            if (BO <= OO && (EO = yO, LO = OO - BO, zO = HO < OO), HO >= OO && !kO && (kO = yO, nO = OO - BO, dO = BO > OO), BO > OO && kO) return !0
          }
        })), EO || kO ? (zO && kO ? EO = null : dO && EO && (kO = null), EO && yO < 0 || !kO ? EO.domIn(LO, yO) : kO.domIn(nO, yO)) : this.domAtPos(OO, yO)
      }
      coordsAt(OO, yO) {
        let {
          tile: EO,
          offset: kO
        } = this.tile.resolveBlock(OO, yO);
        return EO.isWidget() ? EO.widget instanceof IE ? null : EO.coordsInWidget(kO, yO, !0) : EO.coordsIn(kO, yO)
      }
      lineAt(OO, yO) {
        let {
          tile: EO
        } = this.tile.resolveBlock(OO, yO);
        return EO.isLine() ? EO : null
      }
      coordsForChar(OO) {
        let {
          tile: yO,
          offset: EO
        } = this.tile.resolveBlock(OO, 1);
        if (!yO.isLine()) return null;
        return function OO(yO, EO) {
          if (yO.isComposite())
            for (let kO of yO.children) {
              if (kO.length >= EO) {
                let yO = OO(kO, EO);
                if (yO) return yO
              }
              if ((EO -= kO.length) < 0) break
            } else if (yO.isText() && EO < yO.length) {
              let OO = (0, kO.db)(yO.text, EO);
              if (OO == EO) return null;
              let LO = ky(yO.dom, EO, OO).getClientRects();
              for (let yO = 0; yO < LO.length; yO++) {
                let OO = LO[yO];
                if (yO == LO.length - 1 || OO.top < OO.bottom && OO.left < OO.right) return OO
              }
            } return null
        }(yO, EO)
      }
      measureVisibleLineHeights(OO) {
        let yO = [],
          {
            from: EO,
            to: kO
          } = OO,
          LO = this.view.contentDOM.clientWidth,
          zO = LO > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1,
          nO = -1,
          dO = this.view.textDirection == Hy.LTR,
          BO = 0,
          HO = (OO, QO, hO) => {
            for (let VO = 0; VO < OO.children.length && !(QO > kO); VO++) {
              let kO = OO.children[VO],
                tO = QO + kO.length,
                gO = kO.dom.getBoundingClientRect(),
                {
                  height: wO
                } = gO;
              if (hO && !VO && (BO += gO.top - hO.top), kO instanceof bE) tO > EO && HO(kO, QO, gO);
              else if (QO >= EO && (BO > 0 && yO.push(-BO), yO.push(wO + BO), BO = 0, zO)) {
                let OO = kO.dom.lastChild,
                  yO = OO ? YO(OO) : [];
                if (yO.length) {
                  let OO = yO[yO.length - 1],
                    EO = dO ? OO.right - gO.left : gO.right - OO.left;
                  EO > nO && (nO = EO, this.minWidth = LO, this.minWidthFrom = QO, this.minWidthTo = tO)
                }
              }
              hO && VO == OO.children.length - 1 && (BO += hO.bottom - gO.bottom), QO = tO + kO.breakAfter
            }
          };
        return HO(this.tile, 0, null), yO
      }
      textDirectionAt(OO) {
        let {
          tile: yO
        } = this.tile.resolveBlock(OO, 1);
        return "rtl" == getComputedStyle(yO.dom).direction ? Hy.RTL : Hy.LTR
      }
      measureTextSize() {
        let OO = this.tile.blockTiles((OO => {
          if (OO.isLine() && OO.children.length && OO.length <= 20) {
            let yO, EO = 0;
            for (let kO of OO.children) {
              if (!kO.isText() || /[^ -~]/.test(kO.text)) return;
              let OO = YO(kO.dom);
              if (1 != OO.length) return;
              EO += OO[0].width, yO = OO[0].height
            }
            if (EO) return {
              lineHeight: OO.dom.getBoundingClientRect().height,
              charWidth: EO / OO.length,
              textHeight: yO
            }
          }
        }));
        if (OO) return OO;
        let yO, EO, kO, LO = document.createElement("div");
        return LO.className = "cm-line", LO.style.width = "99999px", LO.style.position = "absolute", LO.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore((() => {
          this.tile.dom.appendChild(LO);
          let OO = YO(LO.firstChild)[0];
          yO = LO.getBoundingClientRect().height, EO = OO && OO.width ? OO.width / 27 : 7, kO = OO && OO.height ? OO.height : yO, LO.remove()
        })), {
          lineHeight: yO,
          charWidth: EO,
          textHeight: kO
        }
      }
      computeBlockGapDeco() {
        let OO = [],
          yO = this.view.viewState;
        for (let EO = 0, kO = 0;; kO++) {
          let LO = kO == yO.viewports.length ? null : yO.viewports[kO],
            zO = LO ? LO.from - 1 : this.view.state.doc.length;
          if (zO > EO) {
            let kO = (yO.lineBlockAt(zO).bottom - yO.lineBlockAt(EO).top) / this.view.scaleY;
            OO.push(sO.replace({
              widget: new IE(kO),
              block: !0,
              inclusive: !0,
              isBlockGap: !0
            }).range(EO, zO))
          }
          if (!LO) break;
          EO = LO.to + 1
        }
        return sO.set(OO)
      }
      updateDeco() {
        let OO = 1,
          yO = this.view.state.facet(OE).map((yO => (this.dynamicDecorationMap[OO++] = "function" == typeof yO) ? yO(this.view) : yO)),
          EO = !1,
          LO = this.view.state.facet(EE).map(((OO, yO) => {
            let kO = "function" == typeof OO;
            return kO && (EO = !0), kO ? OO(this.view) : OO
          }));
        for (LO.length && (this.dynamicDecorationMap[OO++] = EO, yO.push(kO.D.join(LO))), this.ik = [this.editContextFormatting, ...yO, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; OO < this.ik.length;) this.dynamicDecorationMap[OO++] = !1;
        this.blockWrappers = this.view.state.facet(yE).map((OO => "function" == typeof OO ? OO(this.view) : OO))
      }
      scrollIntoView(OO) {
        var yO;
        if (OO.isSnapshot) {
          let yO = this.view.viewState.lineBlockAt(OO.range.head);
          return this.view.scrollDOM.scrollTop = yO.top - OO.yMargin, void(this.view.scrollDOM.scrollLeft = OO.xMargin)
        }
        for (let QO of this.view.state.facet(Iy)) try {
          if (QO(this.view, OO.range, OO)) return !0
        } catch (HO) {
          Cy(this.view.state, HO, "scroll handler")
        }
        let EO, {
            range: kO
          } = OO,
          LO = this.coordsAt(kO.head, null !== (yO = kO.assoc) && void 0 !== yO ? yO : kO.empty ? 0 : kO.head > kO.anchor ? -1 : 1);
        if (!LO) return;
        !kO.empty && (EO = this.coordsAt(kO.anchor, kO.anchor > kO.head ? -1 : 1)) && (LO = {
          left: Math.min(LO.left, EO.left),
          top: Math.min(LO.top, EO.top),
          right: Math.max(LO.right, EO.right),
          bottom: Math.max(LO.bottom, EO.bottom)
        });
        let zO = dE(this.view),
          nO = {
            left: LO.left - zO.left,
            top: LO.top - zO.top,
            right: LO.right + zO.right,
            bottom: LO.bottom + zO.bottom
          },
          {
            offsetWidth: dO,
            offsetHeight: BO
          } = this.view.scrollDOM;
        if (function(OO, yO, EO, kO, LO, zO, nO, dO) {
            let BO = OO.ownerDocument,
              HO = BO.defaultView || window;
            for (let QO = OO, hO = !1; QO && !hO;)
              if (1 == QO.nodeType) {
                let OO, VO = QO == BO.body,
                  tO = 1,
                  gO = 1;
                if (VO) OO = AO(HO);
                else {
                  if (/^(fixed|sticky)$/.test(getComputedStyle(QO).position) && (hO = !0), QO.scrollHeight <= QO.clientHeight && QO.scrollWidth <= QO.clientWidth) {
                    QO = QO.assignedSlot || QO.parentNode;
                    continue
                  }
                  let yO = QO.getBoundingClientRect();
                  ({
                    scaleX: tO,
                    scaleY: gO
                  } = eO(QO, yO)), OO = {
                    left: yO.left,
                    right: yO.left + QO.clientWidth * tO,
                    top: yO.top,
                    bottom: yO.top + QO.clientHeight * gO
                  }
                }
                let wO = 0,
                  bO = 0;
                if ("nearest" == LO) yO.top < OO.top + nO ? (bO = yO.top - (OO.top + nO), EO > 0 && yO.bottom > OO.bottom + bO && (bO = yO.bottom - OO.bottom + nO)) : yO.bottom > OO.bottom - nO && (bO = yO.bottom - OO.bottom + nO, EO < 0 && yO.top - bO < OO.top && (bO = yO.top - (OO.top + nO)));
                else {
                  let kO = yO.bottom - yO.top,
                    zO = OO.bottom - OO.top;
                  bO = ("center" == LO && kO <= zO ? yO.top + kO / 2 - zO / 2 : "start" == LO || "center" == LO && EO < 0 ? yO.top - nO : yO.bottom - zO + nO) - OO.top
                }
                if ("nearest" == kO ? yO.left < OO.left + zO ? (wO = yO.left - (OO.left + zO), EO > 0 && yO.right > OO.right + wO && (wO = yO.right - OO.right + zO)) : yO.right > OO.right - zO && (wO = yO.right - OO.right + zO, EO < 0 && yO.left < OO.left + wO && (wO = yO.left - (OO.left + zO))) : wO = ("center" == kO ? yO.left + (yO.right - yO.left) / 2 - (OO.right - OO.left) / 2 : "start" == kO == dO ? yO.left - zO : yO.right - (OO.right - OO.left) + zO) - OO.left, wO || bO)
                  if (VO) HO.scrollBy(wO, bO);
                  else {
                    let OO = 0,
                      EO = 0;
                    if (bO) {
                      let OO = QO.scrollTop;
                      QO.scrollTop += bO / gO, EO = (QO.scrollTop - OO) * gO
                    }
                    if (wO) {
                      let yO = QO.scrollLeft;
                      QO.scrollLeft += wO / tO, OO = (QO.scrollLeft - yO) * tO
                    }
                    yO = {
                      left: yO.left - OO,
                      top: yO.top - EO,
                      right: yO.right - OO,
                      bottom: yO.bottom - EO
                    }, OO && Math.abs(OO - wO) < 1 && (kO = "nearest"), EO && Math.abs(EO - bO) < 1 && (LO = "nearest")
                  } if (VO) break;
                (yO.top < OO.top || yO.bottom > OO.bottom || yO.left < OO.left || yO.right > OO.right) && (yO = {
                  left: Math.max(yO.left, OO.left),
                  right: Math.min(yO.right, OO.right),
                  top: Math.max(yO.top, OO.top),
                  bottom: Math.min(yO.bottom, OO.bottom)
                }), QO = QO.assignedSlot || QO.parentNode
              } else {
                if (11 != QO.nodeType) break;
                QO = QO.host
              }
          }(this.view.scrollDOM, nO, kO.head < kO.anchor ? -1 : 1, OO.x, OO.y, Math.max(Math.min(OO.xMargin, dO), -dO), Math.max(Math.min(OO.yMargin, BO), -BO), this.view.textDirection == Hy.LTR), window.visualViewport && window.innerHeight - window.visualViewport.height > 1 && (LO.top > window.pageYOffset + window.visualViewport.offsetTop + window.visualViewport.height || LO.bottom < window.pageYOffset + window.visualViewport.offsetTop)) {
          let OO = this.view.docView.lineAt(kO.head, 1);
          OO && OO.dom.scrollIntoView({
            block: "nearest"
          })
        }
      }
      lineHasWidget(OO) {
        let yO = OO => OO.isWidget() || OO.children.some(yO);
        return yO(this.tile.resolveBlock(OO, 1).tile)
      }
      destroy() {
        uE(this.tile)
      }
    }

    function uE(OO, yO) {
      let EO = null === yO || void 0 === yO ? void 0 : yO.get(OO);
      if (1 != EO) {
        null == EO && OO.destroy();
        for (let EO of OO.children) uE(EO, yO)
      }
    }

    function qE(OO, yO) {
      let EO = OO.observer.selectionRange;
      if (!EO.focusNode) return null;
      let kO = ny(EO.focusNode, EO.focusOffset),
        LO = dy(EO.focusNode, EO.focusOffset),
        zO = kO || LO;
      if (LO && kO && LO.node != kO.node) {
        let yO = VE.get(LO.node);
        if (!yO || yO.isText() && yO.text != LO.node.nodeValue) zO = LO;
        else if (OO.docView.lastCompositionAfterCursor) {
          let OO = VE.get(kO.node);
          !OO || OO.isText() && OO.text != kO.node.nodeValue || (zO = LO)
        }
      }
      if (OO.docView.lastCompositionAfterCursor = zO != kO, !zO) return null;
      let nO = yO - zO.offset;
      return {
        from: nO,
        to: nO + zO.node.nodeValue.length,
        node: zO.node
      }
    }
    let xE = class {
      constructor() {
        this.changes = []
      }
      compareRange(OO, yO) {
        uO(OO, yO, this.changes)
      }
      comparePoint(OO, yO) {
        uO(OO, yO, this.changes)
      }
      boundChange(OO) {
        uO(OO, OO, this.changes)
      }
    };
    class NE {
      constructor() {
        this.changes = []
      }
      compareRange(OO, yO) {
        uO(OO, yO, this.changes)
      }
      comparePoint() {}
      boundChange(OO) {
        uO(OO, OO, this.changes)
      }
    }
    class IE extends mO {
      constructor(OO) {
        super(), this.height = OO
      }
      toDOM() {
        let OO = document.createElement("div");
        return OO.className = "cm-gap", this.updateDOM(OO), OO
      }
      eq(OO) {
        return OO.height == this.height
      }
      updateDOM(OO) {
        return OO.style.height = this.height + "px", !0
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

    function YE(OO, yO, EO) {
      let kO = OO.lineBlockAt(yO);
      if (Array.isArray(kO.type)) {
        let OO;
        for (let LO of kO.type) {
          if (LO.from > yO) break;
          if (!(LO.to < yO)) {
            if (LO.from < yO && LO.to > yO) return LO;
            OO && (LO.type != jO.Text || OO.type == LO.type && !(EO < 0 ? LO.from < yO : LO.to > yO)) || (OO = LO)
          }
        }
        return OO || kO
      }
      return kO
    }

    function XE(OO, yO, EO, kO) {
      let LO = OO.state.doc.lineAt(yO.head),
        zO = OO.bidiSpans(LO),
        nO = OO.textDirectionAt(LO.from);
      for (let dO = yO, BO = null;;) {
        let yO = Jy(LO, zO, nO, dO, EO),
          HO = vy;
        if (!yO) {
          if (LO.number == (EO ? OO.state.doc.lines : 1)) return dO;
          HO = "\n", LO = OO.state.doc.line(LO.number + (EO ? 1 : -1)), zO = OO.bidiSpans(LO), yO = OO.visualLineSide(LO, !EO)
        }
        if (BO) {
          if (!BO(HO)) return dO
        } else {
          if (!kO) return yO;
          BO = kO(HO)
        }
        dO = yO
      }
    }

    function aE(OO, yO, EO) {
      for (;;) {
        let kO = 0;
        for (let LO of OO) LO.between(yO - 1, yO + 1, ((OO, LO, zO) => {
          if (yO > OO && yO < LO) {
            let zO = kO || EO || (yO - OO < LO - yO ? -1 : 1);
            yO = zO < 0 ? OO : LO, kO = zO
          }
        }));
        if (!kO) return yO
      }
    }

    function CE(OO, yO) {
      let EO = null;
      for (let LO = 0; LO < yO.zV.length; LO++) {
        let zO = yO.zV[LO],
          nO = null;
        if (zO.empty) {
          let yO = aE(OO, zO.from, 0);
          yO != zO.from && (nO = kO.o.cursor(yO, -1))
        } else {
          let yO = aE(OO, zO.from, -1),
            EO = aE(OO, zO.to, 1);
          yO == zO.from && EO == zO.to || (nO = kO.o.range(zO.from == zO.anchor ? yO : EO, zO.from == zO.head ? yO : EO))
        }
        nO && (EO || (EO = yO.zV.slice()), EO[LO] = nO)
      }
      return EO ? kO.o.create(EO, yO.mainIndex) : yO
    }

    function PE(OO, yO, EO) {
      let LO = aE(OO.state.facet(kE).map((yO => yO(OO))), EO.from, yO.head > EO.from ? -1 : 1);
      return LO == EO.from ? EO : kO.o.cursor(LO, LO < EO.from ? 1 : -1)
    }
    class rE {
      constructor(OO, yO) {
        this.pos = OO, this.assoc = yO
      }
    }

    function WE(OO, yO, EO, LO) {
      let zO, nO = OO.contentDOM.getBoundingClientRect(),
        dO = nO.top + OO.viewState.paddingTop,
        {
          x: BO,
          y: HO
        } = yO,
        QO = HO - dO;
      for (;;) {
        if (QO < 0) return new rE(0, 1);
        if (QO > OO.viewState.docHeight) return new rE(OO.state.doc.length, -1);
        if (zO = OO.elementAtHeight(QO), null == LO) break;
        if (zO.type == jO.Text) {
          if (LO < 0 ? zO.to < OO.viewport.from : zO.from > OO.viewport.to) break;
          let yO = OO.docView.coordsAt(LO < 0 ? zO.from : zO.to, LO > 0 ? -1 : 1);
          if (yO && (LO < 0 ? yO.top <= QO + dO : yO.bottom >= QO + dO)) break
        }
        let yO = OO.viewState.heightOracle.textHeight / 2;
        QO = LO > 0 ? zO.bottom + yO : zO.top - yO
      }
      if (OO.viewport.from >= zO.to || OO.viewport.to <= zO.from) {
        if (EO) return null;
        if (zO.type == jO.Text) {
          let yO = function(OO, yO, EO, LO, zO) {
            let nO = Math.round((LO - yO.left) * OO.defaultCharacterWidth);
            if (OO.lineWrapping && EO.height > 1.5 * OO.defaultLineHeight) {
              let yO = OO.viewState.heightOracle.textHeight;
              nO += Math.floor((zO - EO.top - .5 * (OO.defaultLineHeight - yO)) / yO) * OO.viewState.heightOracle.lineLength
            }
            let dO = OO.state.sliceDoc(EO.from, EO.to);
            return EO.from + (0, kO.gb)(dO, nO, OO.state.tabSize)
          }(OO, nO, zO, BO, HO);
          return new rE(yO, yO == zO.from ? 1 : -1)
        }
      }
      if (zO.type != jO.Text) return QO < (zO.top + zO.bottom) / 2 ? new rE(zO.from, 1) : new rE(zO.to, -1);
      let hO = OO.docView.lineAt(zO.from, 2);
      return hO && hO.length == zO.length || (hO = OO.docView.lineAt(zO.from, -2)), new AE(OO, BO, HO, OO.textDirectionAt(zO.from)).scanTile(hO, zO.from)
    }
    class AE {
      constructor(OO, yO, EO, kO) {
        this.view = OO, this.x = yO, this.y = EO, this.baseDir = kO, this.line = null, this.spans = null
      }
      bidiSpansAt(OO) {
        return (!this.line || this.line.from > OO || this.line.to < OO) && (this.line = this.view.state.doc.lineAt(OO), this.spans = this.view.bidiSpans(this.line)), this
      }
      baseDirAt(OO, yO) {
        let {
          line: EO,
          spans: kO
        } = this.bidiSpansAt(OO);
        return kO[Ry.find(kO, OO - EO.from, -1, yO)].level == this.baseDir
      }
      dirAt(OO, yO) {
        let {
          line: EO,
          spans: kO
        } = this.bidiSpansAt(OO);
        return kO[Ry.find(kO, OO - EO.from, -1, yO)].dir
      }
      bidiIn(OO, yO) {
        let {
          spans: EO,
          line: kO
        } = this.bidiSpansAt(OO);
        return EO.length > 1 || EO.length && (EO[0].level != this.baseDir || EO[0].to + kO.from < yO)
      }
      scan(OO, yO) {
        let EO, kO, LO, zO = 0,
          nO = OO.length - 1,
          dO = new Set,
          BO = this.bidiIn(OO[0], OO[nO]),
          HO = -1,
          QO = 1e9;
        OO: for (; zO < nO;) {
          let hO = nO - zO,
            VO = zO + nO >> 1;
          yO: if (dO.has(VO)) {
            let OO = zO + Math.floor(Math.random() * hO);
            for (let yO = 0; yO < hO; yO++) {
              if (!dO.has(OO)) {
                VO = OO;
                break yO
              }
              OO++, OO == nO && (OO = zO)
            }
            break OO
          } dO.add(VO);
          let tO = yO(VO);
          if (tO)
            for (let yO = 0; yO < tO.length; yO++) {
              let dO = tO[yO],
                hO = 0;
              if (!(0 == dO.width && tO.length > 1)) {
                if (dO.bottom < this.y)(!EO || EO.bottom < dO.bottom) && (EO = dO), hO = 1;
                else if (dO.top > this.y)(!kO || kO.top > dO.top) && (kO = dO), hO = -1;
                else {
                  let OO = dO.left > this.x ? this.x - dO.left : dO.right < this.x ? this.x - dO.right : 0,
                    yO = Math.abs(OO);
                  yO < QO && (HO = VO, QO = yO, LO = dO), OO && (hO = OO < 0 == (this.baseDir == Hy.LTR) ? -1 : 1)
                } - 1 != hO || BO && !this.baseDirAt(OO[VO], 1) ? 1 != hO || BO && !this.baseDirAt(OO[VO + 1], -1) || (zO = VO + 1) : nO = VO
              }
            }
        }
        if (!LO) {
          let LO = EO && (!kO || this.y - EO.bottom < kO.top - this.y) ? EO : kO;
          return this.y = (LO.top + LO.bottom) / 2, this.scan(OO, yO)
        }
        if (QO) {
          if (EO && EO.bottom > LO.top) return this.y = EO.bottom - 1, this.scan(OO, yO);
          if (kO && kO.top < LO.bottom) return this.y = kO.top + 1, this.scan(OO, yO)
        }
        let hO = (BO ? this.dirAt(OO[HO], 1) : this.baseDir) == Hy.LTR;
        return {
          i: HO,
          after: this.x > (LO.left + LO.right) / 2 == hO
        }
      }
      scanText(OO, yO) {
        let EO = [];
        for (let zO = 0; zO < OO.length; zO = (0, kO.db)(OO.text, zO)) EO.push(yO + zO);
        EO.push(yO + OO.length);
        let LO = this.scan(EO, (kO => {
          let LO = EO[kO] - yO,
            zO = EO[kO + 1] - yO;
          return ky(OO.dom, LO, zO).getClientRects()
        }));
        return LO.after ? new rE(EO[LO.i + 1], -1) : new rE(EO[LO.i], 1)
      }
      scanTile(OO, yO) {
        if (!OO.length) return new rE(yO, 1);
        if (1 == OO.children.length) {
          let EO = OO.children[0];
          if (EO.isText()) return this.scanText(EO, yO);
          if (EO.isComposite()) return this.scanTile(EO, yO)
        }
        let EO = [yO];
        for (let nO = 0, dO = yO; nO < OO.children.length; nO++) EO.push(dO += OO.children[nO].length);
        let kO = this.scan(EO, (yO => {
            let EO = OO.children[yO];
            return 48 & EO.flags ? null : (1 == EO.dom.nodeType ? EO.dom : ky(EO.dom, 0, EO.length)).getClientRects()
          })),
          LO = OO.children[kO.i],
          zO = EO[kO.i];
        return LO.isText() ? this.scanText(LO, zO) : LO.isComposite() ? this.scanTile(LO, zO) : kO.after ? new rE(EO[kO.i + 1], -1) : new rE(zO, 1)
      }
    }
    const eE = "\uffff";
    class SE {
      constructor(OO, yO) {
        this.points = OO, this.view = yO, this.text = "", this.lineSeparator = yO.state.facet(kO.q.lineSeparator)
      }
      append(OO) {
        this.text += OO
      }
      lineBreak() {
        this.text += eE
      }
      readRange(OO, yO) {
        if (!OO) return this;
        let EO = OO.parentNode;
        for (let kO = OO;;) {
          this.findPointBefore(EO, kO);
          let OO = this.text.length;
          this.readNode(kO);
          let LO = VE.get(kO),
            zO = kO.nextSibling;
          if (zO == yO) {
            (null === LO || void 0 === LO ? void 0 : LO.breakAfter) && !zO && EO != this.view.contentDOM && this.lineBreak();
            break
          }
          let nO = VE.get(zO);
          (LO && nO ? LO.breakAfter : (LO ? LO.breakAfter : CO(kO)) || CO(zO) && ("BR" != kO.nodeName || (null === LO || void 0 === LO ? void 0 : LO.isWidget())) && this.text.length > OO) && !Ok(zO, yO) && this.lineBreak(), kO = zO
        }
        return this.findPointBefore(EO, yO), this
      }
      readTextNode(OO) {
        let yO = OO.nodeValue;
        for (let EO of this.points) EO.node == OO && (EO.pos = this.text.length + Math.min(EO.offset, yO.length));
        for (let EO = 0, kO = this.lineSeparator ? null : /\r\n?|\n/g;;) {
          let LO, zO = -1,
            nO = 1;
          if (this.lineSeparator ? (zO = yO.indexOf(this.lineSeparator, EO), nO = this.lineSeparator.length) : (LO = kO.exec(yO)) && (zO = LO.index, nO = LO[0].length), this.append(yO.slice(EO, zO < 0 ? yO.length : zO)), zO < 0) break;
          if (this.lineBreak(), nO > 1)
            for (let yO of this.points) yO.node == OO && yO.pos > this.text.length && (yO.pos -= nO - 1);
          EO = zO + nO
        }
      }
      readNode(OO) {
        let yO = VE.get(OO),
          EO = yO && yO.overrideDOMText;
        if (null != EO) {
          this.findPointInside(OO, EO.length);
          for (let OO = EO.iter(); !OO.next().done;) OO.lineBreak ? this.lineBreak() : this.append(OO.value)
        } else 3 == OO.nodeType ? this.readTextNode(OO) : "BR" == OO.nodeName ? OO.nextSibling && this.lineBreak() : 1 == OO.nodeType && this.readRange(OO.firstChild, null)
      }
      findPointBefore(OO, yO) {
        for (let EO of this.points) EO.node == OO && OO.childNodes[EO.offset] == yO && (EO.pos = this.text.length)
      }
      findPointInside(OO, yO) {
        for (let EO of this.points)(3 == OO.nodeType ? EO.node == OO : OO.contains(EO.node)) && (EO.pos = this.text.length + (ME(OO, EO.node, EO.offset) ? yO : 0))
      }
    }

    function ME(OO, yO, EO) {
      for (;;) {
        if (!yO || EO < rO(yO)) return !1;
        if (yO == OO) return !0;
        EO = aO(yO) + 1, yO = yO.parentNode
      }
    }

    function Ok(OO, yO) {
      let EO;
      for (; OO != yO && OO; OO = OO.nextSibling) {
        let yO = VE.get(OO);
        if (!(null === yO || void 0 === yO ? void 0 : yO.isWidget())) return !1;
        yO && (EO || (EO = [])).push(yO)
      }
      if (EO)
        for (let kO of EO) {
          let OO = kO.overrideDOMText;
          if (null === OO || void 0 === OO ? void 0 : OO.length) return !1
        }
      return !0
    }
    class yk {
      constructor(OO, yO) {
        this.node = OO, this.offset = yO, this.pos = -1
      }
    }
    class Ek {
      constructor(OO, yO, EO, LO) {
        this.typeOver = LO, this.bounds = null, this.text = "", this.domChanged = yO > -1;
        let {
          impreciseHead: zO,
          impreciseAnchor: nO
        } = OO.docView, dO = OO.state.selection;
        if (OO.state.readOnly && yO > -1) this.newSel = null;
        else if (yO > -1 && (this.bounds = kk(OO.docView.tile, yO, EO, 0))) {
          let yO = zO || nO ? [] : function(OO) {
              let yO = [];
              if (OO.root.activeElement != OO.contentDOM) return yO;
              let {
                anchorNode: EO,
                anchorOffset: kO,
                focusNode: LO,
                focusOffset: zO
              } = OO.observer.selectionRange;
              EO && (yO.push(new yk(EO, kO)), LO == EO && zO == kO || yO.push(new yk(LO, zO)));
              return yO
            }(OO),
            EO = new SE(yO, OO);
          EO.readRange(this.bounds.startDOM, this.bounds.endDOM), this.text = EO.text, this.newSel = function(OO, yO) {
            if (0 == OO.length) return null;
            let EO = OO[0].pos,
              LO = 2 == OO.length ? OO[1].pos : EO;
            return EO > -1 && LO > -1 ? kO.o.single(EO + yO, LO + yO) : null
          }(yO, this.bounds.from)
        } else {
          let yO = OO.observer.selectionRange,
            EO = zO && zO.node == yO.focusNode && zO.offset == yO.focusOffset || !NO(OO.contentDOM, yO.focusNode) ? dO.main.head : OO.docView.posFromDOM(yO.focusNode, yO.focusOffset),
            LO = nO && nO.node == yO.anchorNode && nO.offset == yO.anchorOffset || !NO(OO.contentDOM, yO.anchorNode) ? dO.main.anchor : OO.docView.posFromDOM(yO.anchorNode, yO.anchorOffset),
            BO = OO.viewport;
          if ((fO.ios || fO.chrome) && dO.main.empty && EO != LO && (BO.from > 0 || BO.to < OO.state.doc.length)) {
            let yO = Math.min(EO, LO),
              kO = Math.max(EO, LO),
              zO = BO.from - yO,
              nO = BO.to - kO;
            0 != zO && 1 != zO && 0 != yO || 0 != nO && -1 != nO && kO != OO.state.doc.length || (EO = 0, LO = OO.state.doc.length)
          }
          if (OO.inputState.composing > -1 && dO.zV.length > 1) this.newSel = dO.replaceRange(kO.o.range(LO, EO));
          else if (OO.lineWrapping && LO == EO && (!dO.main.empty || dO.main.head != EO) && OO.inputState.lastTouchTime > Date.now() - 100) {
            let yO = OO.coordsAtPos(EO, -1),
              LO = 0;
            yO && (LO = OO.inputState.lastTouchY <= yO.bottom ? -1 : 1), this.newSel = kO.o.create([kO.o.cursor(EO, LO)])
          } else this.newSel = kO.o.single(LO, EO)
        }
      }
    }

    function kk(OO, yO, EO, kO) {
      if (OO.isComposite()) {
        let LO = -1,
          zO = -1,
          nO = -1,
          dO = -1;
        for (let BO = 0, HO = kO, QO = kO; BO < OO.children.length; BO++) {
          let kO = OO.children[BO],
            hO = HO + kO.length;
          if (HO < yO && hO > EO) return kk(kO, yO, EO, HO);
          if (hO >= yO && -1 == LO && (LO = BO, zO = HO), HO > EO && kO.dom.parentNode == OO.dom) {
            nO = BO, dO = QO;
            break
          }
          QO = hO, HO = hO + kO.breakAfter
        }
        return {
          from: zO,
          to: dO < 0 ? kO + OO.length : dO,
          startDOM: (LO ? OO.children[LO - 1].dom.nextSibling : null) || OO.dom.firstChild,
          endDOM: nO < OO.children.length && nO >= 0 ? OO.children[nO].dom : null
        }
      }
      return OO.isText() ? {
        from: kO,
        to: kO + OO.length,
        startDOM: OO.dom,
        endDOM: OO.dom.nextSibling
      } : null
    }

    function Lk(OO, yO) {
      let EO, {
          newSel: LO
        } = yO,
        {
          state: zO
        } = OO,
        nO = zO.selection.main,
        dO = OO.inputState.lastKeyTime > Date.now() - 100 ? OO.inputState.lastKeyCode : -1;
      if (yO.bounds) {
        let {
          from: OO,
          to: LO
        } = yO.bounds, BO = nO.from, HO = null;
        (8 === dO || fO.android && yO.text.length < LO - OO) && (BO = nO.to, HO = "end");
        let QO, hO, VO = zO.doc.sliceString(OO, LO, eE);
        !nO.empty && nO.from >= OO && nO.to <= LO && (yO.typeOver || VO != yO.text) && VO.slice(0, nO.from - OO) == yO.text.slice(0, nO.from - OO) && VO.slice(nO.to - OO) == yO.text.slice(QO = yO.text.length - (VO.length - (nO.to - OO))) ? EO = {
          from: nO.from,
          to: nO.to,
          insert: kO.Q.of(yO.text.slice(nO.from - OO, QO).split(eE))
        } : (hO = nk(VO, yO.text, BO - OO, HO)) && (fO.chrome && 13 == dO && hO.toB == hO.from + 2 && yO.text.slice(hO.from, hO.toB) == eE + eE && hO.toB--, EO = {
          from: OO + hO.from,
          to: OO + hO.toA,
          insert: kO.Q.of(yO.text.slice(hO.from, hO.toB).split(eE))
        })
      } else LO && (!OO.hasFocus && zO.facet(Py) || dk(LO, nO)) && (LO = null);
      if (!EO && !LO) return !1;
      if ((fO.mac || fO.android) && EO && EO.from == EO.to && EO.from == nO.head - 1 && /^\. ?$/.test(EO.insert.toString()) && "off" == OO.contentDOM.getAttribute("autocorrect") ? (LO && 2 == EO.insert.length && (LO = kO.o.single(LO.main.anchor - 1, LO.main.head - 1)), EO = {
          from: EO.from,
          to: EO.to,
          insert: kO.Q.of([EO.insert.toString().replace(".", " ")])
        }) : zO.doc.lineAt(nO.from).to < nO.to && OO.docView.lineHasWidget(nO.to) && OO.inputState.insertingTextAt > Date.now() - 50 ? EO = {
          from: nO.from,
          to: nO.to,
          insert: zO.toText(OO.inputState.insertingText)
        } : fO.chrome && EO && EO.from == EO.to && EO.from == nO.head && "\n " == EO.insert.toString() && OO.lineWrapping && (LO && (LO = kO.o.single(LO.main.anchor - 1, LO.main.head - 1)), EO = {
          from: nO.from,
          to: nO.to,
          insert: kO.Q.of([" "])
        }), EO) return zk(OO, EO, LO, dO);
      if (LO && !dk(LO, nO)) {
        let yO = !1,
          EO = "select";
        return OO.inputState.lastSelectionTime > Date.now() - 50 && ("select" == OO.inputState.lastSelectionOrigin && (yO = !0), EO = OO.inputState.lastSelectionOrigin, "select.pointer" == EO && (LO = CE(zO.facet(kE).map((yO => yO(OO))), LO))), OO.dispatch({
          selection: LO,
          scrollIntoView: yO,
          userEvent: EO
        }), !0
      }
      return !1
    }

    function zk(OO, yO, EO) {
      let LO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1;
      if (fO.ios && OO.inputState.flushIOSKey(yO)) return !0;
      let zO = OO.state.selection.main;
      if (fO.android && (yO.to == zO.to && (yO.from == zO.from || yO.from == zO.from - 1 && " " == OO.state.sliceDoc(yO.from, zO.from)) && 1 == yO.insert.length && 2 == yO.insert.lines && Ly(OO.contentDOM, "Enter", 13) || (yO.from == zO.from - 1 && yO.to == zO.to && 0 == yO.insert.length || 8 == LO && yO.insert.length < yO.to - yO.from && yO.to > zO.head) && Ly(OO.contentDOM, "Backspace", 8) || yO.from == zO.from && yO.to == zO.to + 1 && 0 == yO.insert.length && Ly(OO.contentDOM, "Delete", 46))) return !0;
      let nO, dO = yO.insert.toString();
      OO.inputState.composing >= 0 && OO.inputState.composing++;
      let BO = () => nO || (nO = function(OO, yO, EO) {
        let LO, zO = OO.state,
          nO = zO.selection.main,
          dO = -1;
        if (yO.from == yO.to && yO.from < nO.from || yO.from > nO.to) {
          let EO = yO.from < nO.from ? -1 : 1,
            kO = EO < 0 ? nO.from : nO.to,
            LO = aE(zO.facet(kE).map((yO => yO(OO))), kO, EO);
          yO.from == LO && (dO = LO)
        }
        if (dO > -1) LO = {
          changes: yO,
          selection: kO.o.cursor(yO.from + yO.insert.length, -1)
        };
        else if (yO.from >= nO.from && yO.to <= nO.to && yO.to - yO.from >= (nO.to - nO.from) / 3 && (!EO || EO.main.empty && EO.main.from == yO.from + yO.insert.length) && OO.inputState.composing < 0) {
          let EO = nO.from < yO.from ? zO.sliceDoc(nO.from, yO.from) : "",
            kO = nO.to > yO.to ? zO.sliceDoc(yO.to, nO.to) : "";
          LO = zO.replaceSelection(OO.state.toText(EO + yO.insert.sliceString(0, void 0, OO.state.lineBreak) + kO))
        } else {
          let dO = zO.changes(yO),
            BO = EO && EO.main.to <= dO.newLength ? EO.main : void 0;
          if (zO.selection.zV.length > 1 && (OO.inputState.composing >= 0 || OO.inputState.compositionPendingChange) && yO.to <= nO.to + 10 && yO.to >= nO.to - 10) {
            let HO, QO = OO.state.sliceDoc(yO.from, yO.to),
              hO = EO && qE(OO, EO.main.head);
            if (hO) {
              let OO = yO.insert.length - (yO.to - yO.from);
              HO = {
                from: hO.from,
                to: hO.to - OO
              }
            } else HO = OO.state.doc.lineAt(nO.head);
            let VO = nO.to - yO.to;
            LO = zO.changeByRange((EO => {
              if (EO.from == nO.from && EO.to == nO.to) return {
                changes: dO,
                range: BO || EO.map(dO)
              };
              let LO = EO.to - VO,
                hO = LO - QO.length;
              if (OO.state.sliceDoc(hO, LO) != QO || LO >= HO.from && hO <= HO.to) return {
                range: EO
              };
              let tO = zO.changes({
                  from: hO,
                  to: LO,
                  insert: yO.insert
                }),
                gO = EO.to - nO.to;
              return {
                changes: tO,
                range: BO ? kO.o.range(Math.max(0, BO.anchor + gO), Math.max(0, BO.head + gO)) : EO.map(tO)
              }
            }))
          } else LO = {
            changes: dO,
            selection: BO && zO.selection.replaceRange(BO)
          }
        }
        let BO = "input.type";
        (OO.composing || OO.inputState.compositionPendingChange && OO.inputState.compositionEndedAt > Date.now() - 50) && (OO.inputState.compositionPendingChange = !1, BO += ".compose", OO.inputState.compositionFirstChange && (BO += ".start", OO.inputState.compositionFirstChange = !1));
        return zO.update(LO, {
          userEvent: BO,
          scrollIntoView: !0
        })
      }(OO, yO, EO));
      return OO.state.facet(ly).some((EO => EO(OO, yO.from, yO.to, dO, BO))) || OO.dispatch(BO()), !0
    }

    function nk(OO, yO, EO, kO) {
      let LO = Math.min(OO.length, yO.length),
        zO = 0;
      for (; zO < LO && OO.charCodeAt(zO) == yO.charCodeAt(zO);) zO++;
      if (zO == LO && OO.length == yO.length) return null;
      let nO = OO.length,
        dO = yO.length;
      for (; nO > 0 && dO > 0 && OO.charCodeAt(nO - 1) == yO.charCodeAt(dO - 1);) nO--, dO--;
      if ("end" == kO) {
        EO -= nO + Math.max(0, zO - Math.min(nO, dO)) - zO
      }
      if (nO < zO && OO.length < yO.length) {
        zO -= EO <= zO && EO >= nO ? zO - EO : 0, dO = zO + (dO - nO), nO = zO
      } else if (dO < zO) {
        zO -= EO <= zO && EO >= dO ? zO - EO : 0, nO = zO + (nO - dO), dO = zO
      }
      return {
        from: zO,
        toA: nO,
        toB: dO
      }
    }

    function dk(OO, yO) {
      return yO.head == OO.main.head && yO.anchor == OO.main.anchor
    }
    class Bk {
      setSelectionOrigin(OO) {
        this.lastSelectionOrigin = OO, this.lastSelectionTime = Date.now()
      }
      constructor(OO) {
        this.view = OO, this.lastKeyCode = 0, this.lastKeyTime = 0, this.lastTouchTime = 0, this.lastTouchX = 0, this.lastTouchY = 0, this.lastFocusTime = 0, this.lastScrollTop = 0, this.lastScrollLeft = 0, this.lastWheelEvent = 0, this.pendingIOSKey = void 0, this.tabFocusMode = -1, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastContextMenu = 0, this.scrollHandlers = [], this.handlers = Object.create(null), this.composing = -1, this.compositionFirstChange = null, this.compositionEndedAt = 0, this.compositionPendingKey = !1, this.compositionPendingChange = !1, this.insertingText = "", this.insertingTextAt = 0, this.mouseSelection = null, this.draggedContent = null, this.handleEvent = this.handleEvent.bind(this), this.notifiedFocused = OO.hasFocus, fO.safari && OO.contentDOM.addEventListener("input", (() => null)), fO.gecko && function(OO) {
          ik.has(OO) || (ik.add(OO), OO.addEventListener("copy", (() => {})), OO.addEventListener("cut", (() => {})))
        }(OO.contentDOM.ownerDocument)
      }
      handleEvent(OO) {
        (function(OO, yO) {
          if (!yO.bubbles) return !0;
          if (yO.defaultPrevented) return !1;
          for (let EO, kO = yO.target; kO != OO.contentDOM; kO = kO.parentNode)
            if (!kO || 11 == kO.nodeType || (EO = VE.get(kO)) && EO.isWidget() && !EO.isHidden && EO.widget.ignoreEvent(yO)) return !1;
          return !0
        })(this.view, OO) && !this.ignoreDuringComposition(OO) && ("keydown" == OO.type && this.keydown(OO) || (0 != this.view.updateState ? Promise.resolve().then((() => this.runHandlers(OO.type, OO))) : this.runHandlers(OO.type, OO)))
      }
      runHandlers(OO, yO) {
        let EO = this.handlers[OO];
        if (EO) {
          for (let OO of EO.observers) OO(this.view, yO);
          for (let OO of EO.handlers) {
            if (yO.defaultPrevented) break;
            if (OO(this.view, yO)) {
              yO.preventDefault();
              break
            }
          }
        }
      }
      ensureHandlers(OO) {
        let yO = Qk(OO),
          EO = this.handlers,
          kO = this.view.contentDOM;
        for (let LO in yO)
          if ("scroll" != LO) {
            let OO = !yO[LO].handlers.length,
              zO = EO[LO];
            zO && OO != !zO.handlers.length && (kO.removeEventListener(LO, this.handleEvent), zO = null), zO || kO.addEventListener(LO, this.handleEvent, {
              passive: OO
            })
          } for (let LO in EO) "scroll" == LO || yO[LO] || kO.removeEventListener(LO, this.handleEvent);
        this.handlers = yO
      }
      keydown(OO) {
        if (this.lastKeyCode = OO.keyCode, this.lastKeyTime = Date.now(), 9 == OO.keyCode && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
        if (this.tabFocusMode > 0 && 27 != OO.keyCode && tk.indexOf(OO.keyCode) < 0 && (this.tabFocusMode = -1), fO.android && fO.chrome && !OO.synthetic && (13 == OO.keyCode || 8 == OO.keyCode)) return this.view.observer.delayAndroidKey(OO.key, OO.keyCode), !0;
        let yO;
        return !fO.ios || OO.synthetic || OO.altKey || OO.metaKey || OO.shiftKey || !((yO = hk.find((yO => yO.keyCode == OO.keyCode))) && !OO.ctrlKey || Vk.indexOf(OO.key) > -1 && OO.ctrlKey) ? (229 != OO.keyCode && this.view.observer.forceFlush(), !1) : (this.pendingIOSKey = yO || OO, setTimeout((() => this.flushIOSKey()), 250), !0)
      }
      flushIOSKey(OO) {
        let yO = this.pendingIOSKey;
        return !!yO && (!("Enter" == yO.key && OO && OO.from < OO.to && /^\S+$/.test(OO.insert.toString())) && (this.pendingIOSKey = void 0, Ly(this.view.contentDOM, yO.key, yO.keyCode, yO instanceof KeyboardEvent ? yO : void 0)))
      }
      ignoreDuringComposition(OO) {
        return !(!/^key/.test(OO.type) || OO.synthetic) && (this.composing > 0 || !!(fO.safari && !fO.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100) && (this.compositionPendingKey = !1, !0))
      }
      startMouseSelection(OO) {
        this.mouseSelection && this.mouseSelection.destroy(), this.mouseSelection = OO
      }
      update(OO) {
        this.view.observer.update(OO), this.mouseSelection && this.mouseSelection.update(OO), this.draggedContent && OO.docChanged && (this.draggedContent = this.draggedContent.map(OO.changes)), OO.transactions.length && (this.lastKeyCode = this.lastSelectionTime = 0)
      }
      destroy() {
        this.mouseSelection && this.mouseSelection.destroy()
      }
    }

    function Hk(OO, yO) {
      return (EO, kO) => {
        try {
          return yO.call(OO, kO, EO)
        } catch (LO) {
          Cy(EO.state, LO)
        }
      }
    }

    function Qk(OO) {
      let yO = Object.create(null);

      function EO(OO) {
        return yO[OO] || (yO[OO] = {
          observers: [],
          handlers: []
        })
      }
      for (let kO of OO) {
        let OO = kO.spec,
          yO = OO && OO.plugin.domEventHandlers,
          LO = OO && OO.plugin.domEventObservers;
        if (yO)
          for (let zO in yO) {
            let OO = yO[zO];
            OO && EO(zO).handlers.push(Hk(kO.value, OO))
          }
        if (LO)
          for (let zO in LO) {
            let OO = LO[zO];
            OO && EO(zO).observers.push(Hk(kO.value, OO))
          }
      }
      for (let kO in bk) EO(kO).handlers.push(bk[kO]);
      for (let kO in Dk) EO(kO).observers.push(Dk[kO]);
      return yO
    }
    const hk = [{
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
      Vk = "dthko",
      tk = [16, 17, 18, 20, 91, 92, 224, 225];

    function gk(OO) {
      return .7 * Math.max(0, OO) + 8
    }
    class wk {
      constructor(OO, yO, EO, LO) {
        this.view = OO, this.startEvent = yO, this.style = EO, this.mustSelect = LO, this.scrollSpeed = {
          x: 0,
          y: 0
        }, this.scrolling = -1, this.lastEvent = yO, this.scrollParents = SO(OO.contentDOM), this.atoms = OO.state.facet(kE).map((yO => yO(OO)));
        let zO = OO.contentDOM.ownerDocument;
        zO.addEventListener("mousemove", this.move = this.move.bind(this)), zO.addEventListener("mouseup", this.up = this.up.bind(this)), this.extend = yO.shiftKey, this.multiple = OO.state.facet(kO.q.allowMultipleSelections) && function(OO, yO) {
          let EO = OO.state.facet(my);
          return EO.length ? EO[0](yO) : fO.mac ? yO.metaKey : yO.ctrlKey
        }(OO, yO), this.dragging = !(! function(OO, yO) {
          let {
            main: EO
          } = OO.state.selection;
          if (EO.empty) return !1;
          let kO = xO(OO.root);
          if (!kO || 0 == kO.rangeCount) return !0;
          let LO = kO.getRangeAt(0).getClientRects();
          for (let zO = 0; zO < LO.length; zO++) {
            let OO = LO[zO];
            if (OO.left <= yO.clientX && OO.right >= yO.clientX && OO.top <= yO.clientY && OO.bottom >= yO.clientY) return !0
          }
          return !1
        }(OO, yO) || 1 != vk(yO)) && null
      }
      start(OO) {
        !1 === this.dragging && this.select(OO)
      }
      move(OO) {
        if (0 == OO.buttons) return this.destroy();
        if (this.dragging || null == this.dragging && (yO = this.startEvent, EO = OO, Math.max(Math.abs(yO.clientX - EO.clientX), Math.abs(yO.clientY - EO.clientY)) < 10)) return;
        var yO, EO;
        this.select(this.lastEvent = OO);
        let kO = 0,
          LO = 0,
          zO = 0,
          nO = 0,
          dO = this.view.win.innerWidth,
          BO = this.view.win.innerHeight;
        this.scrollParents.x && ({
          left: zO,
          right: dO
        } = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({
          top: nO,
          bottom: BO
        } = this.scrollParents.y.getBoundingClientRect());
        let HO = dE(this.view);
        OO.clientX - HO.left <= zO + 6 ? kO = -gk(zO - OO.clientX) : OO.clientX + HO.right >= dO - 6 && (kO = gk(OO.clientX - dO)), OO.clientY - HO.top <= nO + 6 ? LO = -gk(nO - OO.clientY) : OO.clientY + HO.bottom >= BO - 6 && (LO = gk(OO.clientY - BO)), this.setScrollSpeed(kO, LO)
      }
      up(OO) {
        null == this.dragging && this.select(this.lastEvent), this.dragging || OO.preventDefault(), this.destroy()
      }
      destroy() {
        this.setScrollSpeed(0, 0);
        let OO = this.view.contentDOM.ownerDocument;
        OO.removeEventListener("mousemove", this.move), OO.removeEventListener("mouseup", this.up), this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null
      }
      setScrollSpeed(OO, yO) {
        this.scrollSpeed = {
          x: OO,
          y: yO
        }, OO || yO ? this.scrolling < 0 && (this.scrolling = setInterval((() => this.scroll()), 50)) : this.scrolling > -1 && (clearInterval(this.scrolling), this.scrolling = -1)
      }
      scroll() {
        let {
          x: OO,
          y: yO
        } = this.scrollSpeed;
        OO && this.scrollParents.x && (this.scrollParents.x.scrollLeft += OO, OO = 0), yO && this.scrollParents.y && (this.scrollParents.y.scrollTop += yO, yO = 0), (OO || yO) && this.view.win.scrollBy(OO, yO), !1 === this.dragging && this.select(this.lastEvent)
      }
      select(OO) {
        let {
          view: yO
        } = this, EO = CE(this.atoms, this.style.get(OO, this.extend, this.multiple));
        !this.mustSelect && EO.eq(yO.state.selection, !1 === this.dragging) || this.view.dispatch({
          selection: EO,
          userEvent: "select.pointer"
        }), this.mustSelect = !1
      }
      update(OO) {
        OO.transactions.some((OO => OO.isUserEvent("input.type"))) ? this.destroy() : this.style.update(OO) && setTimeout((() => this.select(this.lastEvent)), 20)
      }
    }
    const bk = Object.create(null),
      Dk = Object.create(null),
      Uk = fO.ie && fO.ie_version < 15 || fO.ios && fO.webkit_version < 604;

    function Rk(OO, yO, EO) {
      for (let kO of OO.facet(yO)) EO = kO(EO, OO);
      return EO
    }

    function Kk(OO, yO) {
      yO = Rk(OO.state, uy, yO);
      let EO, {
          state: LO
        } = OO,
        zO = 1,
        nO = LO.toText(yO),
        dO = nO.lines == LO.selection.zV.length;
      if (null != pk && LO.selection.zV.every((OO => OO.empty)) && pk == nO.toString()) {
        let OO = -1;
        EO = LO.changeByRange((EO => {
          let BO = LO.doc.lineAt(EO.from);
          if (BO.from == OO) return {
            range: EO
          };
          OO = BO.from;
          let HO = LO.toText((dO ? nO.line(zO++).text : yO) + LO.lineBreak);
          return {
            changes: {
              from: BO.from,
              insert: HO
            },
            range: kO.o.cursor(EO.from + HO.length)
          }
        }))
      } else EO = dO ? LO.changeByRange((OO => {
        let yO = nO.line(zO++);
        return {
          changes: {
            from: OO.from,
            to: OO.to,
            insert: yO.text
          },
          range: kO.o.cursor(OO.from + yO.length)
        }
      })) : LO.replaceSelection(nO);
      OO.dispatch(EO, {
        userEvent: "input.paste",
        scrollIntoView: !0
      })
    }

    function ck(OO, yO, EO, LO) {
      if (1 == LO) return kO.o.cursor(yO, EO);
      if (2 == LO) return function(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          LO = OO.charCategorizer(yO),
          zO = OO.doc.lineAt(yO),
          nO = yO - zO.from;
        if (0 == zO.length) return kO.o.cursor(yO);
        0 == nO ? EO = 1 : nO == zO.length && (EO = -1);
        let dO = nO,
          BO = nO;
        EO < 0 ? dO = (0, kO.db)(zO.text, nO, !1) : BO = (0, kO.db)(zO.text, nO);
        let HO = LO(zO.text.slice(dO, BO));
        for (; dO > 0;) {
          let OO = (0, kO.db)(zO.text, dO, !1);
          if (LO(zO.text.slice(OO, dO)) != HO) break;
          dO = OO
        }
        for (; BO < zO.length;) {
          let OO = (0, kO.db)(zO.text, BO);
          if (LO(zO.text.slice(BO, OO)) != HO) break;
          BO = OO
        }
        return kO.o.range(dO + zO.from, BO + zO.from)
      }(OO.state, yO, EO);
      {
        let LO = OO.docView.lineAt(yO, EO),
          zO = OO.state.doc.lineAt(LO ? LO.posAtEnd : yO),
          nO = LO ? LO.posAtStart : zO.from,
          dO = LO ? LO.posAtEnd : zO.to;
        return dO < OO.state.doc.length && dO == zO.to && dO++, kO.o.range(nO, dO)
      }
    }
    Dk.scroll = OO => {
      OO.inputState.lastScrollTop = OO.scrollDOM.scrollTop, OO.inputState.lastScrollLeft = OO.scrollDOM.scrollLeft
    }, Dk.wheel = Dk.mousewheel = OO => {
      OO.inputState.lastWheelEvent = Date.now()
    }, bk.keydown = (OO, yO) => (OO.inputState.setSelectionOrigin("select"), 27 == yO.keyCode && 0 != OO.inputState.tabFocusMode && (OO.inputState.tabFocusMode = Date.now() + 2e3), !1), Dk.touchstart = (OO, yO) => {
      let EO = OO.inputState,
        kO = yO.targetTouches[0];
      EO.lastTouchTime = Date.now(), kO && (EO.lastTouchX = kO.clientX, EO.lastTouchY = kO.clientY), EO.setSelectionOrigin("select.pointer")
    }, Dk.touchmove = OO => {
      OO.inputState.setSelectionOrigin("select.pointer")
    }, bk.mousedown = (OO, yO) => {
      if (OO.observer.flush(), OO.inputState.lastTouchTime > Date.now() - 2e3) return !1;
      let EO = null;
      for (let kO of OO.state.facet(sy))
        if (EO = kO(OO, yO), EO) break;
      if (EO || 0 != yO.button || (EO = function(OO, yO) {
          let EO = OO.posAndSideAtCoords({
              x: yO.clientX,
              y: yO.clientY
            }, !1),
            LO = vk(yO),
            zO = OO.state.selection;
          return {
            update(OO) {
              OO.docChanged && (EO.pos = OO.changes.mapPos(EO.pos), zO = zO.map(OO.changes))
            },
            get(yO, nO, dO) {
              let BO, HO = OO.posAndSideAtCoords({
                  x: yO.clientX,
                  y: yO.clientY
                }, !1),
                QO = ck(OO, HO.pos, HO.assoc, LO);
              if (EO.pos != HO.pos && !nO) {
                let yO = ck(OO, EO.pos, EO.assoc, LO),
                  zO = Math.min(yO.from, QO.from),
                  nO = Math.max(yO.to, QO.to);
                QO = zO < QO.from ? kO.o.range(zO, nO, QO.assoc) : kO.o.range(nO, zO, QO.assoc)
              }
              return nO ? zO.replaceRange(zO.main.extend(QO.from, QO.to, QO.assoc)) : dO && 1 == LO && zO.zV.length > 1 && (BO = function(OO, yO) {
                for (let EO = 0; EO < OO.zV.length; EO++) {
                  let {
                    from: LO,
                    to: zO
                  } = OO.zV[EO];
                  if (LO <= yO && zO >= yO) return kO.o.create(OO.zV.slice(0, EO).concat(OO.zV.slice(EO + 1)), OO.mainIndex == EO ? 0 : OO.mainIndex - (OO.mainIndex > EO ? 1 : 0))
                }
                return null
              }(zO, HO.pos)) ? BO : dO ? zO.addRange(QO) : kO.o.create([QO])
            }
          }
        }(OO, yO)), EO) {
        let kO = !OO.hasFocus;
        OO.inputState.startMouseSelection(new wk(OO, yO, EO, kO)), kO && OO.observer.ignore((() => {
          Ey(OO.contentDOM);
          let yO = OO.root.activeElement;
          yO && !yO.contains(OO.contentDOM) && yO.blur()
        }));
        let LO = OO.inputState.mouseSelection;
        if (LO) return LO.start(yO), !1 === LO.dragging
      } else OO.inputState.setSelectionOrigin("select.pointer");
      return !1
    };
    const Fk = fO.ie && fO.ie_version <= 11;
    let fk = null,
      Gk = 0,
      Zk = 0;

    function vk(OO) {
      if (!Fk) return OO.detail;
      let yO = fk,
        EO = Zk;
      return fk = OO, Zk = Date.now(), Gk = !yO || EO > Date.now() - 400 && Math.abs(yO.clientX - OO.clientX) < 2 && Math.abs(yO.clientY - OO.clientY) < 2 ? (Gk + 1) % 3 : 1
    }

    function Jk(OO, yO, EO, kO) {
      if (!(EO = Rk(OO.state, uy, EO))) return;
      let LO = OO.posAtCoords({
          x: yO.clientX,
          y: yO.clientY
        }, !1),
        {
          draggedContent: zO
        } = OO.inputState,
        nO = kO && zO && function(OO, yO) {
          let EO = OO.state.facet(jy);
          return EO.length ? EO[0](yO) : fO.mac ? !yO.altKey : !yO.ctrlKey
        }(OO, yO) ? {
          from: zO.from,
          to: zO.to
        } : null,
        dO = {
          from: LO,
          insert: EO
        },
        BO = OO.state.changes(nO ? [nO, dO] : dO);
      OO.focus(), OO.dispatch({
        changes: BO,
        selection: {
          anchor: BO.mapPos(LO, -1),
          head: BO.mapPos(LO, 1)
        },
        userEvent: nO ? "move.drop" : "input.drop"
      }), OO.inputState.draggedContent = null
    }
    bk.dragstart = (OO, yO) => {
      let {
        selection: {
          main: EO
        }
      } = OO.state;
      if (yO.target.draggable) {
        let LO = OO.docView.tile.nearest(yO.target);
        if (LO && LO.isWidget()) {
          let OO = LO.posAtStart,
            yO = OO + LO.length;
          (OO >= EO.to || yO <= EO.from) && (EO = kO.o.range(OO, yO))
        }
      }
      let {
        inputState: LO
      } = OO;
      return LO.mouseSelection && (LO.mouseSelection.dragging = !0), LO.draggedContent = EO, yO.dataTransfer && (yO.dataTransfer.setData("Text", Rk(OO.state, qy, OO.state.sliceDoc(EO.from, EO.to))), yO.dataTransfer.effectAllowed = "copyMove"), !1
    }, bk.dragend = OO => (OO.inputState.draggedContent = null, !1), bk.drop = (OO, yO) => {
      if (!yO.dataTransfer) return !1;
      if (OO.state.readOnly) return !0;
      let EO = yO.dataTransfer.files;
      if (EO && EO.length) {
        let kO = Array(EO.length),
          LO = 0,
          zO = () => {
            ++LO == EO.length && Jk(OO, yO, kO.filter((OO => null != OO)).join(OO.state.lineBreak), !1)
          };
        for (let OO = 0; OO < EO.length; OO++) {
          let yO = new FileReader;
          yO.onerror = zO, yO.onload = () => {
            /[\x00-\x08\x0e-\x1f]{2}/.test(yO.result) || (kO[OO] = yO.result), zO()
          }, yO.readAsText(EO[OO])
        }
        return !0
      } {
        let EO = yO.dataTransfer.getData("Text");
        if (EO) return Jk(OO, yO, EO, !0), !0
      }
      return !1
    }, bk.paste = (OO, yO) => {
      if (OO.state.readOnly) return !0;
      OO.observer.flush();
      let EO = Uk ? null : yO.clipboardData;
      return EO ? (Kk(OO, EO.getData("text/plain") || EO.getData("text/uri-list")), !0) : (function(OO) {
        let yO = OO.dom.parentNode;
        if (!yO) return;
        let EO = yO.appendChild(document.createElement("textarea"));
        EO.style.cssText = "position: fixed; left: -10000px; top: 10px", EO.focus(), setTimeout((() => {
          OO.focus(), EO.remove(), Kk(OO, EO.value)
        }), 50)
      }(OO), !1)
    };
    let pk = null;
    bk.copy = bk.cut = (OO, yO) => {
      if (!IO(OO.contentDOM, OO.observer.selectionRange)) return !1;
      let {
        text: EO,
        zV: kO,
        linewise: LO
      } = function(OO) {
        let yO = [],
          EO = [],
          kO = !1;
        for (let LO of OO.selection.zV) LO.empty || (yO.push(OO.sliceDoc(LO.from, LO.to)), EO.push(LO));
        if (!yO.length) {
          let LO = -1;
          for (let {
              from: kO
            }
            of OO.selection.zV) {
            let zO = OO.doc.lineAt(kO);
            zO.number > LO && (yO.push(zO.text), EO.push({
              from: zO.from,
              to: Math.min(OO.doc.length, zO.to + 1)
            })), LO = zO.number
          }
          kO = !0
        }
        return {
          text: Rk(OO, qy, yO.join(OO.lineBreak)),
          zV: EO,
          linewise: kO
        }
      }(OO.state);
      if (!EO && !LO) return !1;
      pk = LO ? EO : null, "cut" != yO.type || OO.state.readOnly || OO.dispatch({
        changes: kO,
        scrollIntoView: !0,
        userEvent: "delete.cut"
      });
      let zO = Uk ? null : yO.clipboardData;
      return zO ? (zO.clearData(), zO.setData("text/plain", EO), !0) : (function(OO, yO) {
        let EO = OO.dom.parentNode;
        if (!EO) return;
        let kO = EO.appendChild(document.createElement("textarea"));
        kO.style.cssText = "position: fixed; left: -10000px; top: 10px", kO.value = yO, kO.focus(), kO.selectionEnd = yO.length, kO.selectionStart = 0, setTimeout((() => {
          kO.remove(), OO.focus()
        }), 50)
      }(OO, EO), !1)
    };
    const mk = kO.d.define();

    function jk(OO, yO) {
      let EO = [];
      for (let kO of OO.facet(Ty)) {
        let LO = kO(OO, yO);
        LO && EO.push(LO)
      }
      return EO.length ? OO.update({
        effects: EO,
        annotations: mk.of(!0)
      }) : null
    }

    function sk(OO) {
      setTimeout((() => {
        let yO = OO.hasFocus;
        if (yO != OO.inputState.notifiedFocused) {
          let EO = jk(OO.state, yO);
          EO ? OO.dispatch(EO) : OO.update([])
        }
      }), 10)
    }
    Dk.focus = OO => {
      OO.inputState.lastFocusTime = Date.now(), OO.scrollDOM.scrollTop || !OO.inputState.lastScrollTop && !OO.inputState.lastScrollLeft || (OO.scrollDOM.scrollTop = OO.inputState.lastScrollTop, OO.scrollDOM.scrollLeft = OO.inputState.lastScrollLeft), sk(OO)
    }, Dk.blur = OO => {
      OO.observer.clearSelectionRange(), sk(OO)
    }, Dk.compositionstart = Dk.compositionupdate = OO => {
      OO.observer.editContext || (null == OO.inputState.compositionFirstChange && (OO.inputState.compositionFirstChange = !0), OO.inputState.composing < 0 && (OO.inputState.composing = 0))
    }, Dk.compositionend = OO => {
      OO.observer.editContext || (OO.inputState.composing = -1, OO.inputState.compositionEndedAt = Date.now(), OO.inputState.compositionPendingKey = !0, OO.inputState.compositionPendingChange = OO.observer.pendingRecords().length > 0, OO.inputState.compositionFirstChange = null, fO.chrome && fO.android ? OO.observer.flushSoon() : OO.inputState.compositionPendingChange ? Promise.resolve().then((() => OO.observer.flush())) : setTimeout((() => {
        OO.inputState.composing < 0 && OO.docView.hasComposition && OO.update([])
      }), 50))
    }, Dk.contextmenu = OO => {
      OO.inputState.lastContextMenu = Date.now()
    }, bk.beforeinput = (OO, yO) => {
      var EO, kO;
      if ("insertText" != yO.inputType && "insertCompositionText" != yO.inputType || (OO.inputState.insertingText = yO.data, OO.inputState.insertingTextAt = Date.now()), "insertReplacementText" == yO.inputType && OO.observer.editContext) {
        let kO = null === (EO = yO.dataTransfer) || void 0 === EO ? void 0 : EO.getData("text/plain"),
          LO = yO.getTargetRanges();
        if (kO && LO.length) {
          let yO = LO[0],
            EO = OO.posAtDOM(yO.startContainer, yO.startOffset),
            zO = OO.posAtDOM(yO.endContainer, yO.endOffset);
          return zk(OO, {
            from: EO,
            to: zO,
            insert: OO.state.toText(kO)
          }, null), !0
        }
      }
      let LO;
      if (fO.chrome && fO.android && (LO = hk.find((OO => OO.inputType == yO.inputType))) && (OO.observer.delayAndroidKey(LO.key, LO.keyCode), "Backspace" == LO.key || "Delete" == LO.key)) {
        let yO = (null === (kO = window.visualViewport) || void 0 === kO ? void 0 : kO.height) || 0;
        setTimeout((() => {
          var EO;
          ((null === (EO = window.visualViewport) || void 0 === EO ? void 0 : EO.height) || 0) > yO + 10 && OO.hasFocus && (OO.contentDOM.blur(), OO.focus())
        }), 100)
      }
      return fO.ios && "deleteContentForward" == yO.inputType && OO.observer.flushSoon(), fO.safari && "insertText" == yO.inputType && OO.inputState.composing >= 0 && setTimeout((() => Dk.compositionend(OO, yO)), 20), !1
    };
    const ik = new Set;
    const lk = ["pre-wrap", "normal", "pre-line", "break-spaces"];
    let Tk = !1;

    function uk() {
      Tk = !1
    }
    class qk {
      constructor(OO) {
        this.lineWrapping = OO, this.doc = kO.Q.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
      }
      heightForGap(OO, yO) {
        let EO = this.doc.lineAt(yO).number - this.doc.lineAt(OO).number + 1;
        return this.lineWrapping && (EO += Math.max(0, Math.ceil((yO - OO - EO * this.lineLength * .5) / this.lineLength))), this.lineHeight * EO
      }
      heightForLine(OO) {
        if (!this.lineWrapping) return this.lineHeight;
        return (1 + Math.max(0, Math.ceil((OO - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight
      }
      setDoc(OO) {
        return this.doc = OO, this
      }
      mustRefreshForWrapping(OO) {
        return lk.indexOf(OO) > -1 != this.lineWrapping
      }
      mustRefreshForHeights(OO) {
        let yO = !1;
        for (let EO = 0; EO < OO.length; EO++) {
          let kO = OO[EO];
          kO < 0 ? EO++ : this.heightSamples[Math.floor(10 * kO)] || (yO = !0, this.heightSamples[Math.floor(10 * kO)] = !0)
        }
        return yO
      }
      refresh(OO, yO, EO, kO, LO, zO) {
        let nO = lk.indexOf(OO) > -1,
          dO = Math.abs(yO - this.lineHeight) > .3 || this.lineWrapping != nO || Math.abs(EO - this.charWidth) > .1;
        if (this.lineWrapping = nO, this.lineHeight = yO, this.charWidth = EO, this.textHeight = kO, this.lineLength = LO, dO) {
          this.heightSamples = {};
          for (let OO = 0; OO < zO.length; OO++) {
            let yO = zO[OO];
            yO < 0 ? OO++ : this.heightSamples[Math.floor(10 * yO)] = !0
          }
        }
        return dO
      }
    }
    class xk {
      constructor(OO, yO) {
        this.from = OO, this.heights = yO, this.index = 0
      }
      get more() {
        return this.index < this.heights.length
      }
    }
    class Nk {
      constructor(OO, yO, EO, kO, LO) {
        this.from = OO, this.length = yO, this.top = EO, this.height = kO, this._content = LO
      }
      get type() {
        return "number" == typeof this._content ? jO.Text : Array.isArray(this._content) ? this._content : this._content.type
      }
      get to() {
        return this.from + this.length
      }
      get bottom() {
        return this.top + this.height
      }
      get widget() {
        return this._content instanceof lO ? this._content.widget : null
      }
      get widgetLineBreaks() {
        return "number" == typeof this._content ? this._content : 0
      }
      join(OO) {
        let yO = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(OO._content) ? OO._content : [OO]);
        return new Nk(this.from, this.length + OO.length, this.top, this.height + OO.height, yO)
      }
    }
    var Ik = function(OO) {
      return OO[OO.ByPos = 0] = "ByPos", OO[OO.ByHeight = 1] = "ByHeight", OO[OO.ByPosNoHeight = 2] = "ByPosNoHeight", OO
    }(Ik || (Ik = {}));
    const Yk = .001;
    class Xk {
      constructor(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.length = OO, this.height = yO, this.flags = EO
      }
      get outdated() {
        return (2 & this.flags) > 0
      }
      set outdated(OO) {
        this.flags = (OO ? 2 : 0) | -3 & this.flags
      }
      setHeight(OO) {
        this.height != OO && (Math.abs(this.height - OO) > Yk && (Tk = !0), this.height = OO)
      }
      replace(OO, yO, EO) {
        return Xk.of(EO)
      }
      decomposeLeft(OO, yO) {
        yO.push(this)
      }
      decomposeRight(OO, yO) {
        yO.push(this)
      }
      applyChanges(OO, yO, EO, kO) {
        let LO = this,
          zO = EO.doc;
        for (let nO = kO.length - 1; nO >= 0; nO--) {
          let {
            fromA: dO,
            toA: BO,
            fromB: HO,
            toB: QO
          } = kO[nO], hO = LO.lineAt(dO, Ik.ByPosNoHeight, EO.setDoc(yO), 0, 0), VO = hO.to >= BO ? hO : LO.lineAt(BO, Ik.ByPosNoHeight, EO, 0, 0);
          for (QO += VO.to - BO, BO = VO.to; nO > 0 && hO.from <= kO[nO - 1].toA;) dO = kO[nO - 1].fromA, HO = kO[nO - 1].fromB, nO--, dO < hO.from && (hO = LO.lineAt(dO, Ik.ByPosNoHeight, EO, 0, 0));
          HO += hO.from - dO, dO = hO.from;
          let tO = Sk.build(EO.setDoc(zO), OO, HO, QO);
          LO = ak(LO, LO.replace(dO, BO, tO))
        }
        return LO.updateHeight(EO, 0)
      }
      static empty() {
        return new rk(0, 0, 0)
      }
      static of (OO) {
        if (1 == OO.length) return OO[0];
        let yO = 0,
          EO = OO.length,
          kO = 0,
          LO = 0;
        for (;;)
          if (yO == EO)
            if (kO > 2 * LO) {
              let LO = OO[yO - 1];
              LO.break ? OO.splice(--yO, 1, LO.left, null, LO.right) : OO.splice(--yO, 1, LO.left, LO.right), EO += 1 + LO.break, kO -= LO.size
            } else {
              if (!(LO > 2 * kO)) break;
              {
                let yO = OO[EO];
                yO.break ? OO.splice(EO, 1, yO.left, null, yO.right) : OO.splice(EO, 1, yO.left, yO.right), EO += 2 + yO.break, LO -= yO.size
              }
            }
        else if (kO < LO) {
          let EO = OO[yO++];
          EO && (kO += EO.size)
        } else {
          let yO = OO[--EO];
          yO && (LO += yO.size)
        }
        let zO = 0;
        return null == OO[yO - 1] ? (zO = 1, yO--) : null == OO[yO] && (zO = 1, EO++), new Ak(Xk.of(OO.slice(0, yO)), zO, Xk.of(OO.slice(EO)))
      }
    }

    function ak(OO, yO) {
      return OO == yO ? OO : (OO.constructor != yO.constructor && (Tk = !0), yO)
    }
    Xk.prototype.size = 1;
    const Ck = sO.replace({});
    class Pk extends Xk {
      constructor(OO, yO, EO) {
        super(OO, yO), this.deco = EO, this.spaceAbove = 0
      }
      mainBlock(OO, yO) {
        return new Nk(yO, this.length, OO + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0)
      }
      blockAt(OO, yO, EO, kO) {
        return this.spaceAbove && OO < EO + this.spaceAbove ? new Nk(kO, 0, EO, this.spaceAbove, Ck) : this.mainBlock(EO, kO)
      }
      lineAt(OO, yO, EO, kO, LO) {
        let zO = this.mainBlock(kO, LO);
        return this.spaceAbove ? this.blockAt(0, EO, kO, LO).join(zO) : zO
      }
      forEachLine(OO, yO, EO, kO, LO, zO) {
        OO <= LO + this.length && yO >= LO && zO(this.lineAt(0, Ik.ByPos, EO, kO, LO))
      }
      setMeasuredHeight(OO) {
        let yO = OO.heights[OO.index++];
        yO < 0 ? (this.spaceAbove = -yO, yO = OO.heights[OO.index++]) : this.spaceAbove = 0, this.setHeight(yO)
      }
      updateHeight(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          EO = arguments.length > 3 ? arguments[3] : void 0;
        return EO && EO.from <= yO && EO.more && this.setMeasuredHeight(EO), this.outdated = !1, this
      }
      toString() {
        return `block(${this.length})`
      }
    }
    class rk extends Pk {
      constructor(OO, yO, EO) {
        super(OO, yO, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = EO
      }
      mainBlock(OO, yO) {
        return new Nk(yO, this.length, OO + this.spaceAbove, this.height - this.spaceAbove, this.breaks)
      }
      replace(OO, yO, EO) {
        let kO = EO[0];
        return 1 == EO.length && (kO instanceof rk || kO instanceof Wk && 4 & kO.flags) && Math.abs(this.length - kO.length) < 10 ? (kO instanceof Wk ? kO = new rk(kO.length, this.height, this.spaceAbove) : kO.height = this.height, this.outdated || (kO.outdated = !1), kO) : Xk.of(EO)
      }
      updateHeight(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          EO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          kO = arguments.length > 3 ? arguments[3] : void 0;
        return kO && kO.from <= yO && kO.more ? this.setMeasuredHeight(kO) : (EO || this.outdated) && (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, OO.heightForLine(this.length - this.collapsed)) + this.breaks * OO.lineHeight)), this.outdated = !1, this
      }
      toString() {
        return `line(${this.length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`
      }
    }
    class Wk extends Xk {
      constructor(OO) {
        super(OO, 0)
      }
      heightMetrics(OO, yO) {
        let EO, kO = OO.doc.lineAt(yO).number,
          LO = OO.doc.lineAt(yO + this.length).number,
          zO = LO - kO + 1,
          nO = 0;
        if (OO.lineWrapping) {
          let yO = Math.min(this.height, OO.lineHeight * zO);
          EO = yO / zO, this.length > zO + 1 && (nO = (this.height - yO) / (this.length - zO - 1))
        } else EO = this.height / zO;
        return {
          firstLine: kO,
          lastLine: LO,
          perLine: EO,
          perChar: nO
        }
      }
      blockAt(OO, yO, EO, kO) {
        let {
          firstLine: LO,
          lastLine: zO,
          perLine: nO,
          perChar: dO
        } = this.heightMetrics(yO, kO);
        if (yO.lineWrapping) {
          let LO = kO + (OO < yO.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (OO - EO) / this.height)) * this.length)),
            zO = yO.doc.lineAt(LO),
            BO = nO + zO.length * dO,
            HO = Math.max(EO, OO - BO / 2);
          return new Nk(zO.from, zO.length, HO, BO, 0)
        } {
          let kO = Math.max(0, Math.min(zO - LO, Math.floor((OO - EO) / nO))),
            {
              from: dO,
              length: BO
            } = yO.doc.line(LO + kO);
          return new Nk(dO, BO, EO + nO * kO, nO, 0)
        }
      }
      lineAt(OO, yO, EO, kO, LO) {
        if (yO == Ik.ByHeight) return this.blockAt(OO, EO, kO, LO);
        if (yO == Ik.ByPosNoHeight) {
          let {
            from: yO,
            to: kO
          } = EO.doc.lineAt(OO);
          return new Nk(yO, kO - yO, 0, 0, 0)
        }
        let {
          firstLine: zO,
          perLine: nO,
          perChar: dO
        } = this.heightMetrics(EO, LO), BO = EO.doc.lineAt(OO), HO = nO + BO.length * dO, QO = BO.number - zO, hO = kO + nO * QO + dO * (BO.from - LO - QO);
        return new Nk(BO.from, BO.length, Math.max(kO, Math.min(hO, kO + this.height - HO)), HO, 0)
      }
      forEachLine(OO, yO, EO, kO, LO, zO) {
        OO = Math.max(OO, LO), yO = Math.min(yO, LO + this.length);
        let {
          firstLine: nO,
          perLine: dO,
          perChar: BO
        } = this.heightMetrics(EO, LO);
        for (let HO = OO, QO = kO; HO <= yO;) {
          let yO = EO.doc.lineAt(HO);
          if (HO == OO) {
            let EO = yO.number - nO;
            QO += dO * EO + BO * (OO - LO - EO)
          }
          let kO = dO + BO * yO.length;
          zO(new Nk(yO.from, yO.length, QO, kO, 0)), QO += kO, HO = yO.to + 1
        }
      }
      replace(OO, yO, EO) {
        let kO = this.length - yO;
        if (kO > 0) {
          let OO = EO[EO.length - 1];
          OO instanceof Wk ? EO[EO.length - 1] = new Wk(OO.length + kO) : EO.push(null, new Wk(kO - 1))
        }
        if (OO > 0) {
          let yO = EO[0];
          yO instanceof Wk ? EO[0] = new Wk(OO + yO.length) : EO.unshift(new Wk(OO - 1), null)
        }
        return Xk.of(EO)
      }
      decomposeLeft(OO, yO) {
        yO.push(new Wk(OO - 1), null)
      }
      decomposeRight(OO, yO) {
        yO.push(null, new Wk(this.length - OO - 1))
      }
      updateHeight(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          EO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          kO = arguments.length > 3 ? arguments[3] : void 0,
          LO = yO + this.length;
        if (kO && kO.from <= yO + this.length && kO.more) {
          let EO = [],
            zO = Math.max(yO, kO.from),
            nO = -1;
          for (kO.from > yO && EO.push(new Wk(kO.from - yO - 1).updateHeight(OO, yO)); zO <= LO && kO.more;) {
            let yO = OO.doc.lineAt(zO).length;
            EO.length && EO.push(null);
            let LO = kO.heights[kO.index++],
              dO = 0;
            LO < 0 && (dO = -LO, LO = kO.heights[kO.index++]), -1 == nO ? nO = LO : Math.abs(LO - nO) >= Yk && (nO = -2);
            let BO = new rk(yO, LO, dO);
            BO.outdated = !1, EO.push(BO), zO += yO + 1
          }
          zO <= LO && EO.push(null, new Wk(LO - zO).updateHeight(OO, zO));
          let dO = Xk.of(EO);
          return (nO < 0 || Math.abs(dO.height - this.height) >= Yk || Math.abs(nO - this.heightMetrics(OO, yO).perLine) >= Yk) && (Tk = !0), ak(this, dO)
        }
        return (EO || this.outdated) && (this.setHeight(OO.heightForGap(yO, yO + this.length)), this.outdated = !1), this
      }
      toString() {
        return `gap(${this.length})`
      }
    }
    class Ak extends Xk {
      constructor(OO, yO, EO) {
        super(OO.length + yO + EO.length, OO.height + EO.height, yO | (OO.outdated || EO.outdated ? 2 : 0)), this.left = OO, this.right = EO, this.size = OO.size + EO.size
      }
      get break() {
        return 1 & this.flags
      }
      blockAt(OO, yO, EO, kO) {
        let LO = EO + this.left.height;
        return OO < LO ? this.left.blockAt(OO, yO, EO, kO) : this.right.blockAt(OO, yO, LO, kO + this.left.length + this.break)
      }
      lineAt(OO, yO, EO, kO, LO) {
        let zO = kO + this.left.height,
          nO = LO + this.left.length + this.break,
          dO = yO == Ik.ByHeight ? OO < zO : OO < nO,
          BO = dO ? this.left.lineAt(OO, yO, EO, kO, LO) : this.right.lineAt(OO, yO, EO, zO, nO);
        if (this.break || (dO ? BO.to < nO : BO.from > nO)) return BO;
        let HO = yO == Ik.ByPosNoHeight ? Ik.ByPosNoHeight : Ik.ByPos;
        return dO ? BO.join(this.right.lineAt(nO, HO, EO, zO, nO)) : this.left.lineAt(nO, HO, EO, kO, LO).join(BO)
      }
      forEachLine(OO, yO, EO, kO, LO, zO) {
        let nO = kO + this.left.height,
          dO = LO + this.left.length + this.break;
        if (this.break) OO < dO && this.left.forEachLine(OO, yO, EO, kO, LO, zO), yO >= dO && this.right.forEachLine(OO, yO, EO, nO, dO, zO);
        else {
          let BO = this.lineAt(dO, Ik.ByPos, EO, kO, LO);
          OO < BO.from && this.left.forEachLine(OO, BO.from - 1, EO, kO, LO, zO), BO.to >= OO && BO.from <= yO && zO(BO), yO > BO.to && this.right.forEachLine(BO.to + 1, yO, EO, nO, dO, zO)
        }
      }
      replace(OO, yO, EO) {
        let kO = this.left.length + this.break;
        if (yO < kO) return this.balanced(this.left.replace(OO, yO, EO), this.right);
        if (OO > this.left.length) return this.balanced(this.left, this.right.replace(OO - kO, yO - kO, EO));
        let LO = [];
        OO > 0 && this.decomposeLeft(OO, LO);
        let zO = LO.length;
        for (let nO of EO) LO.push(nO);
        if (OO > 0 && ek(LO, zO - 1), yO < this.length) {
          let OO = LO.length;
          this.decomposeRight(yO, LO), ek(LO, OO)
        }
        return Xk.of(LO)
      }
      decomposeLeft(OO, yO) {
        let EO = this.left.length;
        if (OO <= EO) return this.left.decomposeLeft(OO, yO);
        yO.push(this.left), this.break && (EO++, OO >= EO && yO.push(null)), OO > EO && this.right.decomposeLeft(OO - EO, yO)
      }
      decomposeRight(OO, yO) {
        let EO = this.left.length,
          kO = EO + this.break;
        if (OO >= kO) return this.right.decomposeRight(OO - kO, yO);
        OO < EO && this.left.decomposeRight(OO, yO), this.break && OO < kO && yO.push(null), yO.push(this.right)
      }
      balanced(OO, yO) {
        return OO.size > 2 * yO.size || yO.size > 2 * OO.size ? Xk.of(this.break ? [OO, null, yO] : [OO, yO]) : (this.left = ak(this.left, OO), this.right = ak(this.right, yO), this.setHeight(OO.height + yO.height), this.outdated = OO.outdated || yO.outdated, this.size = OO.size + yO.size, this.length = OO.length + this.break+yO.length, this)
      }
      updateHeight(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          EO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          kO = arguments.length > 3 ? arguments[3] : void 0,
          {
            left: LO,
            right: zO
          } = this,
          nO = yO + LO.length + this.break,
          dO = null;
        return kO && kO.from <= yO + LO.length && kO.more ? dO = LO = LO.updateHeight(OO, yO, EO, kO) : LO.updateHeight(OO, yO, EO), kO && kO.from <= nO + zO.length && kO.more ? dO = zO = zO.updateHeight(OO, nO, EO, kO) : zO.updateHeight(OO, nO, EO), dO ? this.balanced(LO, zO) : (this.height = this.left.height + this.right.height, this.outdated = !1, this)
      }
      toString() {
        return this.left + (this.break ? " " : "-") + this.right
      }
    }

    function ek(OO, yO) {
      let EO, kO;
      null == OO[yO] && (EO = OO[yO - 1]) instanceof Wk && (kO = OO[yO + 1]) instanceof Wk && OO.splice(yO - 1, 3, new Wk(EO.length + 1 + kO.length))
    }
    class Sk {
      constructor(OO, yO) {
        this.pos = OO, this.oracle = yO, this.nodes = [], this.lineStart = -1, this.lineEnd = -1, this.covering = null, this.writtenTo = OO
      }
      get isCovered() {
        return this.covering && this.nodes[this.nodes.length - 1] == this.covering
      }
      span(OO, yO) {
        if (this.lineStart > -1) {
          let OO = Math.min(yO, this.lineEnd),
            EO = this.nodes[this.nodes.length - 1];
          EO instanceof rk ? EO.length += OO - this.pos : (OO > this.pos || !this.isCovered) && this.nodes.push(new rk(OO - this.pos, -1, 0)), this.writtenTo = OO, yO > OO && (this.nodes.push(null), this.writtenTo++, this.lineStart = -1)
        }
        this.pos = yO
      }
      point(OO, yO, EO) {
        if (OO < yO || EO.heightRelevant) {
          let kO = EO.widget ? EO.widget.estimatedHeight : 0,
            LO = EO.widget ? EO.widget.lineBreaks : 0;
          kO < 0 && (kO = this.oracle.lineHeight);
          let zO = yO - OO;
          EO.block ? this.NLO(new Pk(zO, kO, EO)) : (zO || LO || kO >= 5) && this.addLineDeco(kO, LO, zO)
        } else yO > OO && this.span(OO, yO);
        this.lineEnd > -1 && this.lineEnd < this.pos && (this.lineEnd = this.oracle.doc.lineAt(this.pos).to)
      }
      enterLine() {
        if (this.lineStart > -1) return;
        let {
          from: OO,
          to: yO
        } = this.oracle.doc.lineAt(this.pos);
        this.lineStart = OO, this.lineEnd = yO, this.writtenTo < OO && ((this.writtenTo < OO - 1 || null == this.nodes[this.nodes.length - 1]) && this.nodes.push(this.blankContent(this.writtenTo, OO - 1)), this.nodes.push(null)), this.pos > OO && this.nodes.push(new rk(this.pos - OO, -1, 0)), this.writtenTo = this.pos
      }
      blankContent(OO, yO) {
        let EO = new Wk(yO - OO);
        return this.oracle.doc.lineAt(OO).to == yO && (EO.flags |= 4), EO
      }
      ensureLine() {
        this.enterLine();
        let OO = this.nodes.length ? this.nodes[this.nodes.length - 1] : null;
        if (OO instanceof rk) return OO;
        let yO = new rk(0, -1, 0);
        return this.nodes.push(yO), yO
      }
      NLO(OO) {
        this.enterLine();
        let yO = OO.deco;
        yO && yO.startSide > 0 && !this.isCovered && this.ensureLine(), this.nodes.push(OO), this.writtenTo = this.pos = this.pos + OO.length, yO && yO.endSide > 0 && (this.covering = OO)
      }
      addLineDeco(OO, yO, EO) {
        let kO = this.ensureLine();
        kO.length += EO, kO.collapsed += EO, kO.widgetHeight = Math.max(kO.widgetHeight, OO), kO.breaks += yO, this.writtenTo = this.pos = this.pos + EO
      }
      finish(OO) {
        let yO = 0 == this.nodes.length ? null : this.nodes[this.nodes.length - 1];
        !(this.lineStart > -1) || yO instanceof rk || this.isCovered ? (this.writtenTo < this.pos || null == yO) && this.nodes.push(this.blankContent(this.writtenTo, this.pos)) : this.nodes.push(new rk(0, -1, 0));
        let EO = OO;
        for (let kO of this.nodes) kO instanceof rk && kO.updateHeight(this.oracle, EO), EO += kO ? kO.length : 1;
        return this.nodes
      }
      static build(OO, yO, EO, LO) {
        let zO = new Sk(EO, OO);
        return kO.D.spans(yO, EO, LO, zO, 0), zO.finish(EO)
      }
    }
    class Mk {
      constructor() {
        this.changes = []
      }
      compareRange() {}
      comparePoint(OO, yO, EO, kO) {
        (OO < yO || EO && EO.heightRelevant || kO && kO.heightRelevant) && uO(OO, yO, this.changes, 5)
      }
    }

    function OL(OO, yO) {
      let EO = OO.getBoundingClientRect(),
        kO = OO.ownerDocument,
        LO = kO.defaultView || window,
        zO = Math.max(0, EO.left),
        nO = Math.min(LO.innerWidth, EO.right),
        dO = Math.max(0, EO.top),
        BO = Math.min(LO.innerHeight, EO.bottom);
      for (let HO = OO.parentNode; HO && HO != kO.body;)
        if (1 == HO.nodeType) {
          let yO = HO,
            EO = window.getComputedStyle(yO);
          if ((yO.scrollHeight > yO.clientHeight || yO.scrollWidth > yO.clientWidth) && "visible" != EO.overflow) {
            let EO = yO.getBoundingClientRect();
            zO = Math.max(zO, EO.left), nO = Math.min(nO, EO.right), dO = Math.max(dO, EO.top), BO = Math.min(HO == OO.parentNode ? LO.innerHeight : BO, EO.bottom)
          }
          HO = "absolute" == EO.position || "fixed" == EO.position ? yO.offsetParent : yO.parentNode
        } else {
          if (11 != HO.nodeType) break;
          HO = HO.host
        } return {
        left: zO - EO.left,
        right: Math.max(zO, nO) - EO.left,
        top: dO - (EO.top + yO),
        bottom: Math.max(dO, BO) - (EO.top + yO)
      }
    }

    function yL(OO, yO) {
      let EO = OO.getBoundingClientRect();
      return {
        left: 0,
        right: EO.right - EO.left,
        top: yO,
        bottom: EO.bottom - (EO.top + yO)
      }
    }
    class EL {
      constructor(OO, yO, EO, kO) {
        this.from = OO, this.to = yO, this.size = EO, this.displaySize = kO
      }
      static same(OO, yO) {
        if (OO.length != yO.length) return !1;
        for (let EO = 0; EO < OO.length; EO++) {
          let kO = OO[EO],
            LO = yO[EO];
          if (kO.from != LO.from || kO.to != LO.to || kO.size != LO.size) return !1
        }
        return !0
      }
      draw(OO, yO) {
        return sO.replace({
          widget: new kL(this.displaySize * (yO ? OO.scaleY : OO.scaleX), yO)
        }).range(this.from, this.to)
      }
    }
    class kL extends mO {
      constructor(OO, yO) {
        super(), this.size = OO, this.vertical = yO
      }
      eq(OO) {
        return OO.size == this.size && OO.vertical == this.vertical
      }
      toDOM() {
        let OO = document.createElement("div");
        return this.vertical ? OO.style.height = this.size + "px" : (OO.style.width = this.size + "px", OO.style.height = "2px", OO.style.display = "inline-block"), OO
      }
      get estimatedHeight() {
        return this.vertical ? this.size : -1
      }
    }
    class LL {
      constructor(OO, yO) {
        this.view = OO, this.state = yO, this.pixelViewport = {
          left: 0,
          right: window.innerWidth,
          top: 0,
          bottom: 0
        }, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos = 0, this.scrollAnchorHeight = -1, this.scaler = BL, this.scrollTarget = null, this.printing = !1, this.mustMeasureContent = !0, this.defaultTextDirection = Hy.LTR, this.xLO = [], this.mustEnforceCursorAssoc = !1;
        let EO = yO.facet(My).some((OO => "function" != typeof OO && "cm-lineWrapping" == OO.class));
        this.heightOracle = new qk(EO), this.stateDeco = HL(yO), this.heightMap = Xk.empty().applyChanges(this.stateDeco, kO.Q.empty, this.heightOracle.setDoc(yO.doc), [new HE(0, 0, 0, yO.doc.length)]);
        for (let kO = 0; kO < 2 && (this.viewport = this.getViewport(0, null), this.updateForViewport()); kO++);
        this.updateViewportLines(), this.lineGaps = this.ensureLineGaps([]), this.lineGapDeco = sO.set(this.lineGaps.map((OO => OO.draw(this, !1)))), this.scrollParent = OO.scrollDOM, this.computeVisibleRanges()
      }
      updateForViewport() {
        let OO = [this.viewport],
          {
            main: yO
          } = this.state.selection;
        for (let EO = 0; EO <= 1; EO++) {
          let kO = EO ? yO.head : yO.anchor;
          if (!OO.some((OO => {
              let {
                from: yO,
                to: EO
              } = OO;
              return kO >= yO && kO <= EO
            }))) {
            let {
              from: yO,
              to: EO
            } = this.lineBlockAt(kO);
            OO.push(new zL(yO, EO))
          }
        }
        return this.viewports = OO.sort(((OO, yO) => OO.from - yO.from)), this.updateScaler()
      }
      updateScaler() {
        let OO = this.scaler;
        return this.scaler = this.heightMap.height <= 7e6 ? BL : new QL(this.heightOracle, this.heightMap, this.viewports), OO.eq(this.scaler) ? 0 : 2
      }
      updateViewportLines() {
        this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (OO => {
          this.viewportLines.push(hL(OO, this.scaler))
        }))
      }
      update(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.state = OO.state;
        let EO = this.stateDeco;
        this.stateDeco = HL(this.state);
        let LO = OO.changedRanges,
          zO = HE.extendWithRanges(LO, function(OO, yO, EO) {
            let LO = new Mk;
            return kO.D.compare(OO, yO, EO, LO, 0), LO.changes
          }(EO, this.stateDeco, OO ? OO.changes : kO.ChangeSet.empty(this.state.doc.length))),
          nO = this.heightMap.height,
          dO = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset);
        uk(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, OO.startState.doc, this.heightOracle.setDoc(this.state.doc), zO), (this.heightMap.height != nO || Tk) && (OO.flags |= 2), dO ? (this.scrollAnchorPos = OO.changes.mapPos(dO.from, -1), this.scrollAnchorHeight = dO.top) : (this.scrollAnchorPos = -1, this.scrollAnchorHeight = nO);
        let BO = zO.length ? this.mapViewport(this.viewport, OO.changes) : this.viewport;
        (yO && (yO.range.head < BO.from || yO.range.head > BO.to) || !this.viewportIsAppropriate(BO)) && (BO = this.getViewport(0, yO));
        let HO = BO.from != this.viewport.from || BO.to != this.viewport.to;
        this.viewport = BO, OO.flags |= this.updateForViewport(), (HO || !OO.changes.empty || 2 & OO.flags) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, OO.changes))), OO.flags |= this.computeVisibleRanges(OO.changes), yO && (this.scrollTarget = yO), !this.mustEnforceCursorAssoc && (OO.selectionSet || OO.focusChanged) && OO.view.lineWrapping && OO.state.selection.main.empty && OO.state.selection.main.assoc && !OO.state.facet(Ny) && (this.mustEnforceCursorAssoc = !0)
      }
      measure() {
        let {
          view: OO
        } = this, yO = OO.contentDOM, EO = window.getComputedStyle(yO), LO = this.heightOracle, zO = EO.whiteSpace;
        this.defaultTextDirection = "rtl" == EO.direction ? Hy.RTL : Hy.LTR;
        let nO = this.heightOracle.mustRefreshForWrapping(zO) || "refresh" === this.mustMeasureContent,
          dO = yO.getBoundingClientRect(),
          BO = nO || this.mustMeasureContent || this.contentDOMHeight != dO.height;
        this.contentDOMHeight = dO.height, this.mustMeasureContent = !1;
        let HO = 0,
          QO = 0;
        if (dO.width && dO.height) {
          let {
            scaleX: OO,
            scaleY: EO
          } = eO(yO, dO);
          (OO > .005 && Math.abs(this.scaleX - OO) > .005 || EO > .005 && Math.abs(this.scaleY - EO) > .005) && (this.scaleX = OO, this.scaleY = EO, HO |= 16, nO = BO = !0)
        }
        let hO = (parseInt(EO.paddingTop) || 0) * this.scaleY,
          VO = (parseInt(EO.paddingBottom) || 0) * this.scaleY;
        this.paddingTop == hO && this.paddingBottom == VO || (this.paddingTop = hO, this.paddingBottom = VO, HO |= 18), this.editorWidth != OO.scrollDOM.clientWidth && (LO.lineWrapping && (BO = !0), this.editorWidth = OO.scrollDOM.clientWidth, HO |= 16);
        let tO = SO(this.view.contentDOM, !1).y;
        tO != this.scrollParent && (this.scrollParent = tO, this.scrollAnchorHeight = -1, this.scrollOffset = 0);
        let gO = this.getScrollOffset();
        this.scrollOffset != gO && (this.scrollAnchorHeight = -1, this.scrollOffset = gO), this.scrolledToBottom = zy(this.scrollParent || OO.win);
        let wO = (this.printing ? yL : OL)(yO, this.paddingTop),
          bO = wO.top - this.pixelViewport.top,
          DO = wO.bottom - this.pixelViewport.bottom;
        this.pixelViewport = wO;
        let UO = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left;
        if (UO != this.inView && (this.inView = UO, UO && (BO = !0)), !this.inView && !this.scrollTarget && ! function(OO) {
            let yO = OO.getBoundingClientRect(),
              EO = OO.ownerDocument.defaultView || window;
            return yO.left < EO.innerWidth && yO.right > 0 && yO.top < EO.innerHeight && yO.bottom > 0
          }(OO.dom)) return 0;
        let RO = dO.width;
        if (this.contentDOMWidth == RO && this.editorHeight == OO.scrollDOM.clientHeight || (this.contentDOMWidth = dO.width, this.editorHeight = OO.scrollDOM.clientHeight, HO |= 16), BO) {
          let yO = OO.docView.measureVisibleLineHeights(this.viewport);
          if (LO.mustRefreshForHeights(yO) && (nO = !0), nO || LO.lineWrapping && Math.abs(RO - this.contentDOMWidth) > LO.charWidth) {
            let {
              lineHeight: EO,
              charWidth: kO,
              textHeight: dO
            } = OO.docView.measureTextSize();
            nO = EO > 0 && LO.refresh(zO, EO, kO, dO, Math.max(5, RO / kO), yO), nO && (OO.docView.minWidth = 0, HO |= 16)
          }
          bO > 0 && DO > 0 ? QO = Math.max(bO, DO) : bO < 0 && DO < 0 && (QO = Math.min(bO, DO)), uk();
          for (let EO of this.viewports) {
            let zO = EO.from == this.viewport.from ? yO : OO.docView.measureVisibleLineHeights(EO);
            this.heightMap = (nO ? Xk.empty().applyChanges(this.stateDeco, kO.Q.empty, this.heightOracle, [new HE(0, 0, 0, OO.state.doc.length)]) : this.heightMap).updateHeight(LO, 0, nO, new xk(EO.from, zO))
          }
          Tk && (HO |= 2)
        }
        let KO = !this.viewportIsAppropriate(this.viewport, QO) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
        return KO && (2 & HO && (HO |= this.updateScaler()), this.viewport = this.getViewport(QO, this.scrollTarget), HO |= this.updateForViewport()), (2 & HO || KO) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(nO ? [] : this.lineGaps, OO)), HO |= this.computeVisibleRanges(), this.mustEnforceCursorAssoc && (this.mustEnforceCursorAssoc = !1, OO.docView.enforceCursorAssoc()), HO
      }
      get visibleTop() {
        return this.scaler.fromDOM(this.pixelViewport.top)
      }
      get visibleBottom() {
        return this.scaler.fromDOM(this.pixelViewport.bottom)
      }
      getViewport(OO, yO) {
        let EO = .5 - Math.max(-.5, Math.min(.5, OO / 1e3 / 2)),
          kO = this.heightMap,
          LO = this.heightOracle,
          {
            visibleTop: zO,
            visibleBottom: nO
          } = this,
          dO = new zL(kO.lineAt(zO - 1e3 * EO, Ik.ByHeight, LO, 0, 0).from, kO.lineAt(nO + 1e3 * (1 - EO), Ik.ByHeight, LO, 0, 0).to);
        if (yO) {
          let {
            head: OO
          } = yO.range;
          if (OO < dO.from || OO > dO.to) {
            let EO, zO = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top),
              nO = kO.lineAt(OO, Ik.ByPos, LO, 0, 0);
            EO = "center" == yO.y ? (nO.top + nO.bottom) / 2 - zO / 2 : "start" == yO.y || "nearest" == yO.y && OO < dO.from ? nO.top : nO.bottom - zO, dO = new zL(kO.lineAt(EO - 500, Ik.ByHeight, LO, 0, 0).from, kO.lineAt(EO + zO + 500, Ik.ByHeight, LO, 0, 0).to)
          }
        }
        return dO
      }
      mapViewport(OO, yO) {
        let EO = yO.mapPos(OO.from, -1),
          kO = yO.mapPos(OO.to, 1);
        return new zL(this.heightMap.lineAt(EO, Ik.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(kO, Ik.ByPos, this.heightOracle, 0, 0).to)
      }
      viewportIsAppropriate(OO) {
        let {
          from: yO,
          to: EO
        } = OO, kO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!this.inView) return !0;
        let {
          top: LO
        } = this.heightMap.lineAt(yO, Ik.ByPos, this.heightOracle, 0, 0), {
          bottom: zO
        } = this.heightMap.lineAt(EO, Ik.ByPos, this.heightOracle, 0, 0), {
          visibleTop: nO,
          visibleBottom: dO
        } = this;
        return (0 == yO || LO <= nO - Math.max(10, Math.min(-kO, 250))) && (EO == this.state.doc.length || zO >= dO + Math.max(10, Math.min(kO, 250))) && LO > nO - 2e3 && zO < dO + 2e3
      }
      mapLineGaps(OO, yO) {
        if (!OO.length || yO.empty) return OO;
        let EO = [];
        for (let kO of OO) yO.touchesRange(kO.from, kO.to) || EO.push(new EL(yO.mapPos(kO.from), yO.mapPos(kO.to), kO.size, kO.displaySize));
        return EO
      }
      ensureLineGaps(OO, yO) {
        let EO = this.heightOracle.lineWrapping,
          LO = EO ? 1e4 : 2e3,
          zO = LO >> 1,
          nO = LO << 1;
        if (this.defaultTextDirection != Hy.LTR && !EO) return [];
        let dO = [],
          BO = (LO, nO, HO, QO) => {
            if (nO - LO < zO) return;
            let hO = this.state.selection.main,
              VO = [hO.from];
            hO.empty || VO.push(hO.to);
            for (let OO of VO)
              if (OO > LO && OO < nO) return BO(LO, OO - 10, HO, QO), void BO(OO + 10, nO, HO, QO);
            let tO = function(OO, yO) {
              for (let EO of OO)
                if (yO(EO)) return EO;
              return
            }(OO, (OO => OO.from >= HO.from && OO.to <= HO.to && Math.abs(OO.from - LO) < zO && Math.abs(OO.to - nO) < zO && !VO.some((yO => OO.from < yO && OO.to > yO))));
            if (!tO) {
              if (nO < HO.to && yO && EO && yO.xLO.some((OO => OO.from <= nO && OO.to >= nO))) {
                let OO = yO.moveToLineBoundary(kO.o.cursor(nO), !1, !0).head;
                OO > LO && (nO = OO)
              }
              let OO = this.gapSize(HO, LO, nO, QO);
              tO = new EL(LO, nO, OO, EO || OO < 2e6 ? OO : 2e6)
            }
            dO.push(tO)
          },
          HO = yO => {
            if (yO.length < nO || yO.type != jO.Text) return;
            let zO = function(OO, yO, EO) {
              let LO = [],
                zO = OO,
                nO = 0;
              kO.D.spans(EO, OO, yO, {
                span() {},
                point(OO, yO) {
                  OO > zO && (LO.push({
                    from: zO,
                    to: OO
                  }), nO += OO - zO), zO = yO
                }
              }, 20), zO < yO && (LO.push({
                from: zO,
                to: yO
              }), nO += yO - zO);
              return {
                total: nO,
                zV: LO
              }
            }(yO.from, yO.to, this.stateDeco);
            if (zO.total < nO) return;
            let dO, HO, QO = this.scrollTarget ? this.scrollTarget.range.head : null;
            if (EO) {
              let OO, EO, kO = LO / this.heightOracle.lineLength * this.heightOracle.lineHeight;
              if (null != QO) {
                let LO = dL(zO, QO),
                  nO = ((this.visibleBottom - this.visibleTop) / 2 + kO) / yO.height;
                OO = LO - nO, EO = LO + nO
              } else OO = (this.visibleTop - yO.top - kO) / yO.height, EO = (this.visibleBottom - yO.top + kO) / yO.height;
              dO = nL(zO, OO), HO = nL(zO, EO)
            } else {
              let EO = zO.total * this.heightOracle.charWidth,
                kO = LO * this.heightOracle.charWidth,
                nO = 0;
              if (EO > 2e6)
                for (let LO of OO) LO.from >= yO.from && LO.from < yO.to && LO.size != LO.displaySize && LO.from * this.heightOracle.charWidth + nO < this.pixelViewport.left && (nO = LO.size - LO.displaySize);
              let BO, hO, VO = this.pixelViewport.left + nO,
                tO = this.pixelViewport.right + nO;
              if (null != QO) {
                let OO = dL(zO, QO),
                  yO = ((tO - VO) / 2 + kO) / EO;
                BO = OO - yO, hO = OO + yO
              } else BO = (VO - kO) / EO, hO = (tO + kO) / EO;
              dO = nL(zO, BO), HO = nL(zO, hO)
            }
            dO > yO.from && BO(yO.from, dO, yO, zO), HO < yO.to && BO(HO, yO.to, yO, zO)
          };
        for (let kO of this.viewportLines) Array.isArray(kO.type) ? kO.type.forEach(HO) : HO(kO);
        return dO
      }
      gapSize(OO, yO, EO, kO) {
        let LO = dL(kO, EO) - dL(kO, yO);
        return this.heightOracle.lineWrapping ? OO.height * LO : kO.total * this.heightOracle.charWidth * LO
      }
      updateLineGaps(OO) {
        EL.same(OO, this.lineGaps) || (this.lineGaps = OO, this.lineGapDeco = sO.set(OO.map((OO => OO.draw(this, this.heightOracle.lineWrapping)))))
      }
      computeVisibleRanges(OO) {
        let yO = this.stateDeco;
        this.lineGaps.length && (yO = yO.concat(this.lineGapDeco));
        let EO = [];
        kO.D.spans(yO, this.viewport.from, this.viewport.to, {
          span(OO, yO) {
            EO.push({
              from: OO,
              to: yO
            })
          },
          point() {}
        }, 20);
        let LO = 0;
        if (EO.length != this.xLO.length) LO = 12;
        else
          for (let kO = 0; kO < EO.length && !(8 & LO); kO++) {
            let yO = this.xLO[kO],
              zO = EO[kO];
            yO.from == zO.from && yO.to == zO.to || (LO |= 4, OO && OO.mapPos(yO.from, -1) == zO.from && OO.mapPos(yO.to, 1) == zO.to || (LO |= 8))
          }
        return this.xLO = EO, LO
      }
      lineBlockAt(OO) {
        return OO >= this.viewport.from && OO <= this.viewport.to && this.viewportLines.find((yO => yO.from <= OO && yO.to >= OO)) || hL(this.heightMap.lineAt(OO, Ik.ByPos, this.heightOracle, 0, 0), this.scaler)
      }
      lineBlockAtHeight(OO) {
        return OO >= this.viewportLines[0].top && OO <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((yO => yO.top <= OO && yO.bottom >= OO)) || hL(this.heightMap.lineAt(this.scaler.fromDOM(OO), Ik.ByHeight, this.heightOracle, 0, 0), this.scaler)
      }
      getScrollOffset() {
        return (this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top) * this.scaleY
      }
      scrollAnchorAt(OO) {
        let yO = this.lineBlockAtHeight(OO + 8);
        return yO.from >= this.viewport.from || this.viewportLines[0].top - OO > 200 ? yO : this.viewportLines[0]
      }
      elementAtHeight(OO) {
        return hL(this.heightMap.blockAt(this.scaler.fromDOM(OO), this.heightOracle, 0, 0), this.scaler)
      }
      get docHeight() {
        return this.scaler.toDOM(this.heightMap.height)
      }
      get contentHeight() {
        return this.docHeight + this.paddingTop + this.paddingBottom
      }
    }
    class zL {
      constructor(OO, yO) {
        this.from = OO, this.to = yO
      }
    }

    function nL(OO, yO) {
      let {
        total: EO,
        zV: kO
      } = OO;
      if (yO <= 0) return kO[0].from;
      if (yO >= 1) return kO[kO.length - 1].to;
      let LO = Math.floor(EO * yO);
      for (let zO = 0;; zO++) {
        let {
          from: OO,
          to: yO
        } = kO[zO], EO = yO - OO;
        if (LO <= EO) return OO + LO;
        LO -= EO
      }
    }

    function dL(OO, yO) {
      let EO = 0;
      for (let {
          from: kO,
          to: LO
        }
        of OO.zV) {
        if (yO <= LO) {
          EO += yO - kO;
          break
        }
        EO += LO - kO
      }
      return EO / OO.total
    }
    const BL = {
      toDOM: OO => OO,
      fromDOM: OO => OO,
      scale: 1,
      eq(OO) {
        return OO == this
      }
    };

    function HL(OO) {
      let yO = OO.facet(OE).filter((OO => "function" != typeof OO)),
        EO = OO.facet(EE).filter((OO => "function" != typeof OO));
      return EO.length && yO.push(kO.D.join(EO)), yO
    }
    class QL {
      constructor(OO, yO, EO) {
        let kO = 0,
          LO = 0,
          zO = 0;
        this.viewports = EO.map((EO => {
          let {
            from: LO,
            to: zO
          } = EO, nO = yO.lineAt(LO, Ik.ByPos, OO, 0, 0).top, dO = yO.lineAt(zO, Ik.ByPos, OO, 0, 0).bottom;
          return kO += dO - nO, {
            from: LO,
            to: zO,
            top: nO,
            bottom: dO,
            domTop: 0,
            domBottom: 0
          }
        })), this.scale = (7e6 - kO) / (yO.height - kO);
        for (let nO of this.viewports) nO.domTop = zO + (nO.top - LO) * this.scale, zO = nO.domBottom = nO.domTop + (nO.bottom - nO.top), LO = nO.bottom
      }
      toDOM(OO) {
        for (let yO = 0, EO = 0, kO = 0;; yO++) {
          let LO = yO < this.viewports.length ? this.viewports[yO] : null;
          if (!LO || OO < LO.top) return kO + (OO - EO) * this.scale;
          if (OO <= LO.bottom) return LO.domTop + (OO - LO.top);
          EO = LO.bottom, kO = LO.domBottom
        }
      }
      fromDOM(OO) {
        for (let yO = 0, EO = 0, kO = 0;; yO++) {
          let LO = yO < this.viewports.length ? this.viewports[yO] : null;
          if (!LO || OO < LO.domTop) return EO + (OO - kO) / this.scale;
          if (OO <= LO.domBottom) return LO.top + (OO - LO.domTop);
          EO = LO.bottom, kO = LO.domBottom
        }
      }
      eq(OO) {
        return OO instanceof QL && (this.scale == OO.scale && this.viewports.length == OO.viewports.length && this.viewports.every(((yO, EO) => yO.from == OO.viewports[EO].from && yO.to == OO.viewports[EO].to)))
      }
    }

    function hL(OO, yO) {
      if (1 == yO.scale) return OO;
      let EO = yO.toDOM(OO.top),
        kO = yO.toDOM(OO.bottom);
      return new Nk(OO.from, OO.length, EO, kO - EO, Array.isArray(OO._content) ? OO._content.map((OO => hL(OO, yO))) : OO._content)
    }
    const VL = kO.s.define({
        combine: OO => OO.join(" ")
      }),
      tL = kO.s.define({
        combine: OO => OO.indexOf(!0) > -1
      }),
      gL = LO.e.newName(),
      wL = LO.e.newName(),
      bL = LO.e.newName(),
      DL = {
        "&light": "." + wL,
        "&dark": "." + bL
      };

    function UL(OO, yO, EO) {
      return new LO.e(yO, {
        finish: yO => /&/.test(yO) ? yO.replace(/&\w*/, (yO => {
          if ("&" == yO) return OO;
          if (!EO || !EO[yO]) throw new RangeError(`Unsupported selector: ${yO}`);
          return EO[yO]
        })) : OO + " " + yO
      })
    }
    const RL = UL("." + gL, {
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
      }, DL),
      KL = {
        childList: !0,
        characterData: !0,
        subtree: !0,
        attributes: !0,
        characterDataOldValue: !0
      },
      cL = fO.ie && fO.ie_version <= 11;
    class FL {
      constructor(OO) {
        this.view = OO, this.active = !1, this.editContext = null, this.selectionRange = new MO, this.selectionChanged = !1, this.delayedFlush = -1, this.resizeTimeout = -1, this.queue = [], this.delayedAndroidKey = null, this.flushingAndroidKey = -1, this.lastChange = 0, this.scrollTargets = [], this.intersection = null, this.resizeScroll = null, this.intersecting = !1, this.gapIntersection = null, this.gaps = [], this.printQuery = null, this.parentCheck = -1, this.dom = OO.contentDOM, this.observer = new MutationObserver((yO => {
          for (let OO of yO) this.queue.push(OO);
          (fO.ie && fO.ie_version <= 11 || fO.ios && OO.composing) && yO.some((OO => "childList" == OO.type && OO.removedNodes.length || "characterData" == OO.type && OO.oldValue.length > OO.target.nodeValue.length)) ? this.flushSoon() : this.flush()
        })), !window.EditContext || !fO.android || !1 === OO.constructor.EDIT_CONTEXT || fO.chrome && fO.chrome_version < 126 || (this.editContext = new ZL(OO), OO.state.facet(Py) && (OO.contentDOM.editContext = this.editContext.editContext)), cL && (this.onCharData = OO => {
          this.queue.push({
            target: OO.target,
            type: "characterData",
            oldValue: OO.prevValue
          }), this.flushSoon()
        }), this.onSelectionChange = this.onSelectionChange.bind(this), this.kR = this.kR.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), "function" == typeof ResizeObserver && (this.resizeScroll = new ResizeObserver((() => {
          var OO;
          (null === (OO = this.view.docView) || void 0 === OO ? void 0 : OO.lastUpdate) < Date.now() - 75 && this.kR()
        })), this.resizeScroll.observe(OO.scrollDOM)), this.addWindowListeners(this.win = OO.win), this.start(), "function" == typeof IntersectionObserver && (this.intersection = new IntersectionObserver((OO => {
          this.parentCheck < 0 && (this.parentCheck = setTimeout(this.listenForScroll.bind(this), 1e3)), OO.length > 0 && OO[OO.length - 1].intersectionRatio > 0 != this.intersecting && (this.intersecting = !this.intersecting, this.intersecting != this.view.inView && this.onScrollChanged(document.createEvent("Event")))
        }), {
          threshold: [0, .001]
        }), this.intersection.observe(this.dom), this.gapIntersection = new IntersectionObserver((OO => {
          OO.length > 0 && OO[OO.length - 1].intersectionRatio > 0 && this.onScrollChanged(document.createEvent("Event"))
        }), {})), this.listenForScroll(), this.readSelectionRange()
      }
      onScrollChanged(OO) {
        this.view.inputState.runHandlers("scroll", OO), this.intersecting && this.view.measure()
      }
      onScroll(OO) {
        this.intersecting && this.flush(!1), this.editContext && this.view.requestMeasure(this.editContext.measureReq), this.onScrollChanged(OO)
      }
      kR() {
        this.resizeTimeout < 0 && (this.resizeTimeout = setTimeout((() => {
          this.resizeTimeout = -1, this.view.requestMeasure()
        }), 50))
      }
      onPrint(OO) {
        ("change" != OO.type && OO.type || OO.matches) && (this.view.viewState.printing = !0, this.view.measure(), setTimeout((() => {
          this.view.viewState.printing = !1, this.view.requestMeasure()
        }), 500))
      }
      updateGaps(OO) {
        if (this.gapIntersection && (OO.length != this.gaps.length || this.gaps.some(((yO, EO) => yO != OO[EO])))) {
          this.gapIntersection.disconnect();
          for (let yO of OO) this.gapIntersection.observe(yO);
          this.gaps = OO
        }
      }
      onSelectionChange(OO) {
        let yO = this.selectionChanged;
        if (!this.readSelectionRange() || this.delayedAndroidKey) return;
        let {
          view: EO
        } = this, kO = this.selectionRange;
        if (EO.state.facet(Py) ? EO.root.activeElement != this.dom : !IO(this.dom, kO)) return;
        let LO = kO.anchorNode && EO.docView.tile.nearest(kO.anchorNode);
        LO && LO.isWidget() && LO.widget.ignoreEvent(OO) ? yO || (this.selectionChanged = !1) : (fO.ie && fO.ie_version <= 11 || fO.android && fO.chrome) && !EO.state.selection.main.empty && kO.focusNode && XO(kO.focusNode, kO.focusOffset, kO.anchorNode, kO.anchorOffset) ? this.flushSoon() : this.flush(!1)
      }
      readSelectionRange() {
        let {
          view: OO
        } = this, yO = xO(OO.root);
        if (!yO) return !1;
        let EO = fO.safari && 11 == OO.root.nodeType && OO.root.activeElement == this.dom && function(OO, yO) {
          if (yO.getComposedRanges) {
            let EO = yO.getComposedRanges(OO.root)[0];
            if (EO) return GL(OO, EO)
          }
          let EO = null;

          function kO(OO) {
            OO.preventDefault(), OO.stopImmediatePropagation(), EO = OO.getTargetRanges()[0]
          }
          return OO.contentDOM.addEventListener("beforeinput", kO, !0), OO.dom.ownerDocument.execCommand("indent"), OO.contentDOM.removeEventListener("beforeinput", kO, !0), EO ? GL(OO, EO) : null
        }(this.view, yO) || yO;
        if (!EO || this.selectionRange.eq(EO)) return !1;
        let kO = IO(this.dom, EO);
        return kO && !this.selectionChanged && OO.inputState.lastFocusTime > Date.now() - 200 && OO.inputState.lastTouchTime < Date.now() - 300 && function(OO, yO) {
          let EO = yO.focusNode,
            kO = yO.focusOffset;
          if (!EO || yO.anchorNode != EO || yO.anchorOffset != kO) return !1;
          for (kO = Math.min(kO, rO(EO));;)
            if (kO) {
              if (1 != EO.nodeType) return !1;
              let OO = EO.childNodes[kO - 1];
              "false" == OO.contentEditable ? kO-- : (EO = OO, kO = rO(EO))
            } else {
              if (EO == OO) return !0;
              kO = aO(EO), EO = EO.parentNode
            }
        }(this.dom, EO) ? (this.view.inputState.lastFocusTime = 0, OO.docView.updateSelection(), !1) : (this.selectionRange.setRange(EO), kO && (this.selectionChanged = !0), !0)
      }
      setSelectionRange(OO, yO) {
        this.selectionRange.set(OO.node, OO.offset, yO.node, yO.offset), this.selectionChanged = !1
      }
      clearSelectionRange() {
        this.selectionRange.set(null, 0, null, 0)
      }
      listenForScroll() {
        this.parentCheck = -1;
        let OO = 0,
          yO = null;
        for (let EO = this.dom; EO;)
          if (1 == EO.nodeType) !yO && OO < this.scrollTargets.length && this.scrollTargets[OO] == EO ? OO++ : yO || (yO = this.scrollTargets.slice(0, OO)), yO && yO.push(EO), EO = EO.assignedSlot || EO.parentNode;
          else {
            if (11 != EO.nodeType) break;
            EO = EO.host
          } if (OO < this.scrollTargets.length && !yO && (yO = this.scrollTargets.slice(0, OO)), yO) {
          for (let OO of this.scrollTargets) OO.removeEventListener("scroll", this.onScroll);
          for (let OO of this.scrollTargets = yO) OO.addEventListener("scroll", this.onScroll)
        }
      }
      ignore(OO) {
        if (!this.active) return OO();
        try {
          return this.stop(), OO()
        } finally {
          this.start(), this.clear()
        }
      }
      start() {
        this.active || (this.observer.observe(this.dom, KL), cL && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.active = !0)
      }
      stop() {
        this.active && (this.active = !1, this.observer.disconnect(), cL && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData))
      }
      clear() {
        this.processRecords(), this.queue.length = 0, this.selectionChanged = !1
      }
      delayAndroidKey(OO, yO) {
        var EO;
        if (!this.delayedAndroidKey) {
          let OO = () => {
            let OO = this.delayedAndroidKey;
            if (OO) {
              this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = OO.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && OO.force && Ly(this.dom, OO.key, OO.keyCode)
            }
          };
          this.flushingAndroidKey = this.view.win.requestAnimationFrame(OO)
        }
        this.delayedAndroidKey && "Enter" != OO || (this.delayedAndroidKey = {
          key: OO,
          keyCode: yO,
          force: this.lastChange < Date.now() - 50 || !!(null === (EO = this.delayedAndroidKey) || void 0 === EO ? void 0 : EO.force)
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
        for (let OO of this.observer.takeRecords()) this.queue.push(OO);
        return this.queue
      }
      processRecords() {
        let OO = this.pendingRecords();
        OO.length && (this.queue = []);
        let yO = -1,
          EO = -1,
          kO = !1;
        for (let LO of OO) {
          let OO = this.readMutation(LO);
          OO && (OO.typeOver && (kO = !0), -1 == yO ? ({
            from: yO,
            to: EO
          } = OO) : (yO = Math.min(OO.from, yO), EO = Math.max(OO.to, EO)))
        }
        return {
          from: yO,
          to: EO,
          typeOver: kO
        }
      }
      readChange() {
        let {
          from: OO,
          to: yO,
          typeOver: EO
        } = this.processRecords(), kO = this.selectionChanged && IO(this.dom, this.selectionRange);
        if (OO < 0 && !kO) return null;
        OO > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
        let LO = new Ek(this.view, OO, yO, EO);
        return this.view.docView.domChanged = {
          newSel: LO.newSel ? LO.newSel.main : null
        }, LO
      }
      flush() {
        let OO = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.delayedFlush >= 0 || this.delayedAndroidKey) return !1;
        OO && this.readSelectionRange();
        let yO = this.readChange();
        if (!yO) return this.view.requestMeasure(), !1;
        let EO = this.view.state,
          kO = Lk(this.view, yO);
        return this.view.state == EO && (yO.domChanged || yO.newSel && !dk(this.view.state.selection, yO.newSel.main)) && this.view.update([]), kO
      }
      readMutation(OO) {
        let yO = this.view.docView.tile.nearest(OO.target);
        if (!yO || yO.isWidget()) return null;
        if (yO.markDirty("attributes" == OO.type), "childList" == OO.type) {
          let EO = fL(yO, OO.previousSibling || OO.target.previousSibling, -1),
            kO = fL(yO, OO.nextSibling || OO.target.nextSibling, 1);
          return {
            from: EO ? yO.posAfter(EO) : yO.posAtStart,
            to: kO ? yO.posBefore(kO) : yO.posAtEnd,
            typeOver: !1
          }
        }
        return "characterData" == OO.type ? {
          from: yO.posAtStart,
          to: yO.posAtEnd,
          typeOver: OO.target.nodeValue == OO.oldValue
        } : null
      }
      setWindow(OO) {
        OO != this.win && (this.removeWindowListeners(this.win), this.win = OO, this.addWindowListeners(this.win))
      }
      addWindowListeners(OO) {
        OO.addEventListener("resize", this.kR), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : OO.addEventListener("beforeprint", this.onPrint), OO.addEventListener("scroll", this.onScroll), OO.document.addEventListener("selectionchange", this.onSelectionChange)
      }
      removeWindowListeners(OO) {
        OO.removeEventListener("scroll", this.onScroll), OO.removeEventListener("resize", this.kR), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : OO.removeEventListener("beforeprint", this.onPrint), OO.document.removeEventListener("selectionchange", this.onSelectionChange)
      }
      update(OO) {
        this.editContext && (this.editContext.update(OO), OO.startState.facet(Py) != OO.state.facet(Py) && (OO.view.contentDOM.editContext = OO.state.facet(Py) ? this.editContext.editContext : null))
      }
      destroy() {
        var OO, yO, EO;
        this.stop(), null === (OO = this.intersection) || void 0 === OO || OO.disconnect(), null === (yO = this.gapIntersection) || void 0 === yO || yO.disconnect(), null === (EO = this.resizeScroll) || void 0 === EO || EO.disconnect();
        for (let kO of this.scrollTargets) kO.removeEventListener("scroll", this.onScroll);
        this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null, this.editContext.destroy())
      }
    }

    function fL(OO, yO, EO) {
      for (; yO;) {
        let kO = VE.get(yO);
        if (kO && kO.parent == OO) return kO;
        let LO = yO.parentNode;
        yO = LO != OO.dom ? LO : EO > 0 ? yO.nextSibling : yO.previousSibling
      }
      return null
    }

    function GL(OO, yO) {
      let EO = yO.startContainer,
        kO = yO.startOffset,
        LO = yO.endContainer,
        zO = yO.endOffset,
        nO = OO.docView.domAtPos(OO.state.selection.main.anchor, 1);
      return XO(nO.node, nO.offset, LO, zO) && ([EO, kO, LO, zO] = [LO, zO, EO, kO]), {
        anchorNode: EO,
        anchorOffset: kO,
        focusNode: LO,
        focusOffset: zO
      }
    }
    class ZL {
      constructor(OO) {
        this.from = 0, this.to = 0, this.pendingContextChange = null, this.handlers = Object.create(null), this.composing = null, this.resetRange(OO.state);
        let yO = this.editContext = new window.EditContext({
          text: OO.state.doc.sliceString(this.from, this.to),
          selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, OO.state.selection.main.anchor))),
          selectionEnd: this.toContextPos(OO.state.selection.main.head)
        });
        this.handlers.textupdate = EO => {
          let LO = OO.state.selection.main,
            {
              anchor: zO,
              head: nO
            } = LO,
            dO = this.toEditorPos(EO.updateRangeStart),
            BO = this.toEditorPos(EO.updateRangeEnd);
          OO.inputState.composing >= 0 && !this.composing && (this.composing = {
            contextBase: EO.updateRangeStart,
            editorBase: dO,
            drifted: !1
          });
          let HO = BO - dO > EO.text.length;
          dO == this.from && zO < this.from ? dO = zO : BO == this.to && zO > this.to && (BO = zO);
          let QO = nk(OO.state.sliceDoc(dO, BO), EO.text, (HO ? LO.from : LO.to) - dO, HO ? "end" : null);
          if (!QO) {
            let yO = kO.o.single(this.toEditorPos(EO.selectionStart), this.toEditorPos(EO.selectionEnd));
            return void(dk(yO, LO) || OO.dispatch({
              selection: yO,
              userEvent: "select"
            }))
          }
          let hO = {
            from: QO.from + dO,
            to: QO.toA + dO,
            insert: kO.Q.of(EO.text.slice(QO.from, QO.toB).split("\n"))
          };
          if ((fO.mac || fO.android) && hO.from == nO - 1 && /^\. ?$/.test(EO.text) && "off" == OO.contentDOM.getAttribute("autocorrect") && (hO = {
              from: dO,
              to: BO,
              insert: kO.Q.of([EO.text.replace(".", " ")])
            }), this.pendingContextChange = hO, !OO.state.readOnly) {
            let yO = this.to - this.from + (hO.to - hO.from + hO.insert.length);
            zk(OO, hO, kO.o.single(this.toEditorPos(EO.selectionStart, yO), this.toEditorPos(EO.selectionEnd, yO)))
          }
          this.pendingContextChange && (this.revertPending(OO.state), this.setSelection(OO.state)), hO.from < hO.to && !hO.insert.length && OO.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(yO.text.slice(Math.max(0, EO.updateRangeStart - 1), Math.min(yO.text.length, EO.updateRangeStart + 1))) && this.handlers.compositionend(EO)
        }, this.handlers.characterboundsupdate = EO => {
          let kO = [],
            LO = null;
          for (let yO = this.toEditorPos(EO.rangeStart), zO = this.toEditorPos(EO.rangeEnd); yO < zO; yO++) {
            let EO = OO.coordsForChar(yO);
            LO = EO && new DOMRect(EO.left, EO.top, EO.right - EO.left, EO.bottom - EO.top) || LO || new DOMRect, kO.push(LO)
          }
          yO.updateCharacterBounds(EO.rangeStart, kO)
        }, this.handlers.textformatupdate = yO => {
          let EO = [];
          for (let OO of yO.getTextFormats()) {
            let yO = OO.underlineStyle,
              kO = OO.underlineThickness;
            if (!/none/i.test(yO) && !/none/i.test(kO)) {
              let LO = this.toEditorPos(OO.rangeStart),
                zO = this.toEditorPos(OO.rangeEnd);
              if (LO < zO) {
                let OO = `text-decoration: underline ${/^[a-z]/.test(yO)?yO+" ":"Dashed"==yO?"dashed ":"Squiggle"==yO?"wavy ":""}${/thin/i.test(kO)?1:2}px`;
                EO.push(sO.mark({
                  attributes: {
                    style: OO
                  }
                }).range(LO, zO))
              }
            }
          }
          OO.dispatch({
            effects: ay.of(sO.set(EO))
          })
        }, this.handlers.compositionstart = () => {
          OO.inputState.composing < 0 && (OO.inputState.composing = 0, OO.inputState.compositionFirstChange = !0)
        }, this.handlers.compositionend = () => {
          if (OO.inputState.composing = -1, OO.inputState.compositionFirstChange = null, this.composing) {
            let {
              drifted: yO
            } = this.composing;
            this.composing = null, yO && this.reset(OO.state)
          }
        };
        for (let EO in this.handlers) yO.addEventListener(EO, this.handlers[EO]);
        this.measureReq = {
          read: OO => {
            this.editContext.updateControlBounds(OO.contentDOM.getBoundingClientRect());
            let yO = xO(OO.root);
            yO && yO.rangeCount && this.editContext.updateSelectionBounds(yO.getRangeAt(0).getBoundingClientRect())
          }
        }
      }
      applyEdits(OO) {
        let yO = 0,
          EO = !1,
          kO = this.pendingContextChange;
        return OO.changes.iterChanges(((LO, zO, nO, dO, BO) => {
          if (EO) return;
          let HO = BO.length - (zO - LO);
          if (kO && zO >= kO.to) {
            if (kO.from == LO && kO.to == zO && kO.insert.eq(BO)) return kO = this.pendingContextChange = null, yO += HO, void(this.to += HO);
            kO = null, this.revertPending(OO.state)
          }
          if (LO += yO, (zO += yO) <= this.from) this.from += HO, this.to += HO;
          else if (LO < this.to) {
            if (LO < this.from || zO > this.to || this.to - this.from + BO.length > 3e4) return void(EO = !0);
            this.editContext.updateText(this.toContextPos(LO), this.toContextPos(zO), BO.toString()), this.to += HO
          }
          yO += HO
        })), kO && !EO && this.revertPending(OO.state), !EO
      }
      update(OO) {
        let yO = this.pendingContextChange,
          EO = OO.startState.selection.main;
        this.composing && (this.composing.drifted || !OO.changes.touchesRange(EO.from, EO.to) && OO.transactions.some((OO => !OO.isUserEvent("input.type") && OO.changes.touchesRange(this.from, this.to)))) ? (this.composing.drifted = !0, this.composing.editorBase = OO.changes.mapPos(this.composing.editorBase)) : this.applyEdits(OO) && this.rangeIsValid(OO.state) ? (OO.docChanged || OO.selectionSet || yO) && this.setSelection(OO.state) : (this.pendingContextChange = null, this.reset(OO.state)), (OO.geometryChanged || OO.docChanged || OO.selectionSet) && OO.view.requestMeasure(this.measureReq)
      }
      resetRange(OO) {
        let {
          head: yO
        } = OO.selection.main;
        this.from = Math.max(0, yO - 1e4), this.to = Math.min(OO.doc.length, yO + 1e4)
      }
      reset(OO) {
        this.resetRange(OO), this.editContext.updateText(0, this.editContext.text.length, OO.doc.sliceString(this.from, this.to)), this.setSelection(OO)
      }
      revertPending(OO) {
        let yO = this.pendingContextChange;
        this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(yO.from), this.toContextPos(yO.from + yO.insert.length), OO.doc.sliceString(yO.from, yO.to))
      }
      setSelection(OO) {
        let {
          main: yO
        } = OO.selection, EO = this.toContextPos(Math.max(this.from, Math.min(this.to, yO.anchor))), kO = this.toContextPos(yO.head);
        this.editContext.selectionStart == EO && this.editContext.selectionEnd == kO || this.editContext.updateSelection(EO, kO)
      }
      rangeIsValid(OO) {
        let {
          head: yO
        } = OO.selection.main;
        return !(this.from > 0 && yO - this.from < 500 || this.to < OO.doc.length && this.to - yO < 500 || this.to - this.from > 3e4)
      }
      toEditorPos(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.to - this.from;
        OO = Math.min(OO, yO);
        let EO = this.composing;
        return EO && EO.drifted ? EO.editorBase + (OO - EO.contextBase) : OO + this.from
      }
      toContextPos(OO) {
        let yO = this.composing;
        return yO && yO.drifted ? yO.contextBase + (OO - yO.editorBase) : OO - this.from
      }
      destroy() {
        for (let OO in this.handlers) this.editContext.removeEventListener(OO, this.handlers[OO])
      }
    }
    class vL {
      get state() {
        return this.viewState.state
      }
      get viewport() {
        return this.viewState.viewport
      }
      get xLO() {
        return this.viewState.xLO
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
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var yO;
        this.plugins = [], this.pluginMap = new Map, this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.contentDOM = document.createElement("div"), this.scrollDOM = document.createElement("div"), this.scrollDOM.tabIndex = -1, this.scrollDOM.className = "cm-scroller", this.scrollDOM.appendChild(this.contentDOM), this.announceDOM = document.createElement("div"), this.announceDOM.className = "cm-announced", this.announceDOM.setAttribute("aria-live", "polite"), this.dom = document.createElement("div"), this.dom.appendChild(this.announceDOM), this.dom.appendChild(this.scrollDOM), OO.parent && OO.parent.appendChild(this.dom);
        let {
          dispatch: EO
        } = OO;
        this.dispatchTransactions = OO.dispatchTransactions || EO && (OO => OO.forEach((OO => EO(OO, this)))) || (OO => this.update(OO)), this.dispatch = this.dispatch.bind(this), this._root = OO.root || function(OO) {
          for (; OO;) {
            if (OO && (9 == OO.nodeType || 11 == OO.nodeType && OO.host)) return OO;
            OO = OO.assignedSlot || OO.parentNode
          }
          return null
        }(OO.parent) || document, this.viewState = new LL(this, OO.state || kO.q.create(OO)), OO.scrollTo && OO.scrollTo.is(Xy) && (this.viewState.scrollTarget = OO.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(Wy).map((OO => new ey(OO)));
        for (let kO of this.plugins) kO.update(this);
        this.observer = new FL(this), this.inputState = new Bk(this), this.inputState.ensureHandlers(this.plugins), this.docView = new TE(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), (null === (yO = document.fonts) || void 0 === yO ? void 0 : yO.ready) && document.fonts.ready.then((() => {
          this.viewState.mustMeasureContent = "refresh", this.requestMeasure()
        }))
      }
      dispatch() {
        for (var OO = arguments.length, yO = new Array(OO), EO = 0; EO < OO; EO++) yO[EO] = arguments[EO];
        let LO = 1 == yO.length && yO[0] instanceof kO.U ? yO : 1 == yO.length && Array.isArray(yO[0]) ? yO[0] : [this.state.update(...yO)];
        this.dispatchTransactions(LO, this)
      }
      update(OO) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.update are not allowed while an update is in progress");
        let yO, EO = !1,
          LO = !1,
          zO = this.state;
        for (let kO of OO) {
          if (kO.startState != zO) throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
          zO = kO.state
        }
        if (this.destroyed) return void(this.viewState.state = zO);
        let nO = this.hasFocus,
          dO = 0,
          BO = null;
        OO.some((OO => OO.annotation(mk))) ? (this.inputState.notifiedFocused = nO, dO = 1) : nO != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = nO, BO = jk(zO, nO), BO || (dO = 1));
        let HO = this.observer.delayedAndroidKey,
          QO = null;
        if (HO ? (this.observer.clearDelayedAndroidKey(), QO = this.observer.readChange(), (QO && !this.state.doc.eq(zO.doc) || !this.state.selection.eq(zO.selection)) && (QO = null)) : this.observer.clear(), zO.facet(kO.q.phrases) != this.state.facet(kO.q.phrases)) return this.setState(zO);
        yO = QE.create(this, zO, OO), yO.flags |= dO;
        let hO = this.viewState.scrollTarget;
        try {
          this.updateState = 2;
          for (let yO of OO) {
            if (hO && (hO = hO.map(yO.changes)), yO.scrollIntoView) {
              let {
                main: OO
              } = yO.state.selection, {
                x: EO,
                y: LO
              } = this.state.facet(vL.cursorScrollMargin);
              hO = new Yy(OO.empty ? OO : kO.o.cursor(OO.head, OO.head > OO.anchor ? -1 : 1), "nearest", "nearest", LO, EO)
            }
            for (let OO of yO.effects) OO.is(Xy) && (hO = OO.value.clip(this.state))
          }
          this.viewState.update(yO, hO), this.bidiCache = mL.update(this.bidiCache, yO.changes), yO.empty || (this.updatePlugins(yO), this.inputState.update(yO)), EO = this.docView.update(yO), this.state.facet(BE) != this.styleModules && this.mountStyles(), LO = this.updateAttrs(), this.showAnnouncements(OO), this.docView.updateSelection(EO, OO.some((OO => OO.isUserEvent("select.pointer"))))
        } finally {
          this.updateState = 0
        }
        if (yO.startState.facet(VL) != yO.state.facet(VL) && (this.viewState.mustMeasureContent = !0), (EO || LO || hO || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), EO && this.docViewUpdate(), !yO.empty)
          for (let kO of this.state.facet(iy)) try {
            kO(yO)
          } catch (VO) {
            Cy(this.state, VO, "update listener")
          }(BO || QO) && Promise.resolve().then((() => {
            BO && this.state == BO.startState && this.dispatch(BO), QO && !Lk(this, QO) && HO.force && Ly(this.contentDOM, HO.key, HO.keyCode)
          }))
      }
      setState(OO) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
        if (this.destroyed) return void(this.viewState.state = OO);
        this.updateState = 2;
        let yO = this.hasFocus;
        try {
          for (let OO of this.plugins) OO.destroy(this);
          this.viewState = new LL(this, OO), this.plugins = OO.facet(Wy).map((OO => new ey(OO))), this.pluginMap.clear();
          for (let OO of this.plugins) OO.update(this);
          this.docView.destroy(), this.docView = new TE(this), this.inputState.ensureHandlers(this.plugins), this.mountStyles(), this.updateAttrs(), this.bidiCache = []
        } finally {
          this.updateState = 0
        }
        yO && this.focus(), this.requestMeasure()
      }
      updatePlugins(OO) {
        let yO = OO.startState.facet(Wy),
          EO = OO.state.facet(Wy);
        if (yO != EO) {
          let kO = [];
          for (let LO of EO) {
            let EO = yO.indexOf(LO);
            if (EO < 0) kO.push(new ey(LO));
            else {
              let yO = this.plugins[EO];
              yO.mustUpdate = OO, kO.push(yO)
            }
          }
          for (let yO of this.plugins) yO.mustUpdate != OO && yO.destroy(this);
          this.plugins = kO, this.pluginMap.clear()
        } else
          for (let kO of this.plugins) kO.mustUpdate = OO;
        for (let kO = 0; kO < this.plugins.length; kO++) this.plugins[kO].update(this);
        yO != EO && this.inputState.ensureHandlers(this.plugins)
      }
      docViewUpdate() {
        for (let yO of this.plugins) {
          let EO = yO.value;
          if (EO && EO.docViewUpdate) try {
            EO.docViewUpdate(this)
          } catch (OO) {
            Cy(this.state, OO, "doc view update listener")
          }
        }
      }
      measure() {
        let OO = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.destroyed) return;
        if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) return this.measureScheduled = -1, void this.requestMeasure();
        this.measureScheduled = 0, OO && this.observer.forceFlush();
        let yO = null,
          EO = this.viewState.scrollParent,
          kO = this.viewState.getScrollOffset(),
          {
            scrollAnchorPos: LO,
            scrollAnchorHeight: zO
          } = this.viewState;
        Math.abs(kO - this.viewState.scrollOffset) > 1 && (zO = -1), this.viewState.scrollAnchorHeight = -1;
        try {
          for (let OO = 0;; OO++) {
            if (zO < 0)
              if (zy(EO || this.win)) LO = -1, zO = this.viewState.heightMap.height;
              else {
                let OO = this.viewState.scrollAnchorAt(kO);
                LO = OO.from, zO = OO.top
              } this.updateState = 1;
            let dO = this.viewState.measure();
            if (!dO && !this.measureRequests.length && null == this.viewState.scrollTarget) break;
            if (OO > 5) {
              console.warn(this.measureRequests.length ? "Measure loop restarted more than 5 times" : "Viewport failed to stabilize");
              break
            }
            let BO = [];
            4 & dO || ([this.measureRequests, BO] = [BO, this.measureRequests]);
            let HO = BO.map((OO => {
                try {
                  return OO.read(this)
                } catch (yO) {
                  return Cy(this.state, yO), pL
                }
              })),
              QO = QE.create(this, this.state, []),
              hO = !1;
            QO.flags |= dO, yO ? yO.flags |= dO : yO = QO, this.updateState = 2, QO.empty || (this.updatePlugins(QO), this.inputState.update(QO), this.updateAttrs(), hO = this.docView.update(QO), hO && this.docViewUpdate());
            for (let OO = 0; OO < BO.length; OO++)
              if (HO[OO] != pL) try {
                let yO = BO[OO];
                yO.write && yO.write(HO[OO], this)
              } catch (nO) {
                Cy(this.state, nO)
              }
            if (hO && this.docView.updateSelection(!0), !QO.viewportChanged && 0 == this.measureRequests.length) {
              if (this.viewState.editorHeight) {
                if (this.viewState.scrollTarget) {
                  this.docView.scrollIntoView(this.viewState.scrollTarget), this.viewState.scrollTarget = null, zO = -1;
                  continue
                } {
                  let OO = ((LO < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(LO).top) - zO) / this.scaleY;
                  if ((OO > 1 || OO < -1) && (EO == this.scrollDOM || this.hasFocus || Math.max(this.inputState.lastWheelEvent, this.inputState.lastTouchTime) > Date.now() - 100)) {
                    kO += OO, EO ? EO.scrollTop += OO : this.win.scrollBy(0, OO), zO = -1;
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
        if (yO && !yO.empty)
          for (let dO of this.state.facet(iy)) dO(yO)
      }
      get themeClasses() {
        return gL + " " + (this.state.facet(tL) ? bL : wL) + " " + this.state.facet(VL)
      }
      updateAttrs() {
        let OO = jL(this, Sy, {
            class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
          }),
          yO = {
            spellcheck: "false",
            autocorrect: "off",
            autocapitalize: "off",
            writingsuggestions: "false",
            translate: "no",
            contenteditable: this.state.facet(Py) ? "true" : "false",
            class: "cm-content",
            style: `${fO.tabSize}: ${this.state.tabSize}`,
            role: "textbox",
            "aria-multiline": "true"
          };
        this.state.readOnly && (yO["aria-readonly"] = "true"), jL(this, My, yO);
        let EO = this.observer.ignore((() => {
          let EO = JO(this.contentDOM, this.contentAttrs, yO),
            kO = JO(this.dom, this.editorAttrs, OO);
          return EO || kO
        }));
        return this.editorAttrs = OO, this.contentAttrs = yO, EO
      }
      showAnnouncements(OO) {
        let yO = !0;
        for (let EO of OO)
          for (let OO of EO.effects)
            if (OO.is(vL.announce)) {
              yO && (this.announceDOM.textContent = ""), yO = !1, this.announceDOM.appendChild(document.createElement("div")).textContent = OO.value
            }
      }
      mountStyles() {
        this.styleModules = this.state.facet(BE);
        let OO = this.state.facet(vL.cspNonce);
        LO.e.mount(this.root, this.styleModules.concat(RL).reverse(), OO ? {
          nonce: OO
        } : void 0)
      }
      readMeasured() {
        if (2 == this.updateState) throw new Error("Reading the editor layout isn't allowed during an update");
        0 == this.updateState && this.measureScheduled > -1 && this.measure(!1)
      }
      requestMeasure(OO) {
        if (this.measureScheduled < 0 && (this.measureScheduled = this.win.requestAnimationFrame((() => this.measure()))), OO) {
          if (this.measureRequests.indexOf(OO) > -1) return;
          if (null != OO.key)
            for (let yO = 0; yO < this.measureRequests.length; yO++)
              if (this.measureRequests[yO].key === OO.key) return void(this.measureRequests[yO] = OO);
          this.measureRequests.push(OO)
        }
      }
      plugin(OO) {
        let yO = this.pluginMap.get(OO);
        return (void 0 === yO || yO && yO.plugin != OO) && this.pluginMap.set(OO, yO = this.plugins.find((yO => yO.plugin == OO)) || null), yO && yO.update(this).value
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
      elementAtHeight(OO) {
        return this.readMeasured(), this.viewState.elementAtHeight(OO)
      }
      lineBlockAtHeight(OO) {
        return this.readMeasured(), this.viewState.lineBlockAtHeight(OO)
      }
      get viewportLineBlocks() {
        return this.viewState.viewportLines
      }
      lineBlockAt(OO) {
        return this.viewState.lineBlockAt(OO)
      }
      get contentHeight() {
        return this.viewState.contentHeight
      }
      moveByChar(OO, yO, EO) {
        return PE(this, OO, XE(this, OO, yO, EO))
      }
      moveByGroup(OO, yO) {
        return PE(this, OO, XE(this, OO, yO, (yO => function(OO, yO, EO) {
          let LO = OO.state.charCategorizer(yO),
            zO = LO(EO);
          return OO => {
            let yO = LO(OO);
            return zO == kO.k.Space && (zO = yO), zO == yO
          }
        }(this, OO.head, yO))))
      }
      visualLineSide(OO, yO) {
        let EO = this.bidiSpans(OO),
          LO = this.textDirectionAt(OO.from),
          zO = EO[yO ? EO.length - 1 : 0];
        return kO.o.cursor(zO.side(yO, LO) + OO.from, zO.forward(!yO, LO) ? 1 : -1)
      }
      moveToLineBoundary(OO, yO) {
        return function(OO, yO, EO, LO) {
          let zO = YE(OO, yO.head, yO.assoc || -1),
            nO = LO && zO.type == jO.Text && (OO.lineWrapping || zO.widgetLineBreaks) ? OO.coordsAtPos(yO.assoc < 0 && yO.head > zO.from ? yO.head - 1 : yO.head) : null;
          if (nO) {
            let yO = OO.dom.getBoundingClientRect(),
              LO = OO.textDirectionAt(zO.from),
              dO = OO.posAtCoords({
                x: EO == (LO == Hy.LTR) ? yO.right - 1 : yO.left + 1,
                y: (nO.top + nO.bottom) / 2
              });
            if (null != dO) return kO.o.cursor(dO, EO ? -1 : 1)
          }
          return kO.o.cursor(EO ? zO.to : zO.from, EO ? -1 : 1)
        }(this, OO, yO, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2])
      }
      moveVertically(OO, yO, EO) {
        return PE(this, OO, function(OO, yO, EO, LO) {
          let zO = yO.head,
            nO = EO ? 1 : -1;
          if (zO == (EO ? OO.state.doc.length : 0)) return kO.o.cursor(zO, yO.assoc);
          let dO, BO = yO.goalColumn,
            HO = OO.contentDOM.getBoundingClientRect(),
            QO = OO.coordsAtPos(zO, yO.assoc || ((yO.empty ? EO : yO.head == yO.from) ? 1 : -1)),
            hO = OO.documentTop;
          if (QO) null == BO && (BO = QO.left - HO.left), dO = nO < 0 ? QO.top : QO.bottom;
          else {
            let yO = OO.viewState.lineBlockAt(zO);
            null == BO && (BO = Math.min(HO.right - HO.left, OO.defaultCharacterWidth * (zO - yO.from))), dO = (nO < 0 ? yO.top : yO.bottom) + hO
          }
          let VO = HO.left + BO,
            tO = OO.viewState.heightOracle.textHeight >> 1,
            gO = null !== LO && void 0 !== LO ? LO : tO;
          for (let wO = 0;; wO += tO) {
            let yO = dO + (gO + wO) * nO,
              LO = WE(OO, {
                x: VO,
                y: yO
              }, !1, nO);
            if (EO ? yO > HO.bottom : yO < HO.top) return kO.o.cursor(LO.pos, LO.assoc);
            let zO = OO.coordsAtPos(LO.pos, LO.assoc),
              QO = zO ? (zO.top + zO.bottom) / 2 : 0;
            if (!zO || (EO ? QO > dO : QO < dO)) return kO.o.cursor(LO.pos, LO.assoc, void 0, BO)
          }
        }(this, OO, yO, EO))
      }
      domAtPos(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return this.docView.domAtPos(OO, yO)
      }
      posAtDOM(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.docView.posFromDOM(OO, yO)
      }
      posAtCoords(OO) {
        let yO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this.readMeasured();
        let EO = WE(this, OO, yO);
        return EO && EO.pos
      }
      posAndSideAtCoords(OO) {
        let yO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return this.readMeasured(), WE(this, OO, yO)
      }
      coordsAtPos(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.readMeasured();
        let EO = this.docView.coordsAt(OO, yO);
        if (!EO || EO.left == EO.right) return EO;
        let kO = this.state.doc.lineAt(OO),
          LO = this.bidiSpans(kO);
        return WO(EO, LO[Ry.find(LO, OO - kO.from, -1, yO)].dir == Hy.LTR == yO > 0)
      }
      coordsForChar(OO) {
        return this.readMeasured(), this.docView.coordsForChar(OO)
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
      textDirectionAt(OO) {
        return !this.state.facet(xy) || OO < this.viewport.from || OO > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(OO))
      }
      get lineWrapping() {
        return this.viewState.heightOracle.lineWrapping
      }
      bidiSpans(OO) {
        if (OO.length > JL) return Zy(OO.length);
        let yO, EO = this.textDirectionAt(OO.from);
        for (let LO of this.bidiCache)
          if (LO.from == OO.from && LO.dir == EO && (LO.fresh || Ky(LO.isolates, yO = zE(this, OO)))) return LO.order;
        yO || (yO = zE(this, OO));
        let kO = Gy(OO.text, EO, yO);
        return this.bidiCache.push(new mL(OO.from, OO.to, EO, yO, !0, kO)), kO
      }
      get hasFocus() {
        var OO;
        return (this.dom.ownerDocument.hasFocus() || fO.safari && (null === (OO = this.inputState) || void 0 === OO ? void 0 : OO.lastContextMenu) > Date.now() - 3e4) && this.root.activeElement == this.contentDOM
      }
      focus() {
        this.observer.ignore((() => {
          Ey(this.contentDOM), this.docView.updateSelection()
        }))
      }
      setRoot(OO) {
        this._root != OO && (this._root = OO, this.observer.setWindow((9 == OO.nodeType ? OO : OO.ownerDocument).defaultView || window), this.mountStyles())
      }
      destroy() {
        this.root.activeElement == this.contentDOM && this.contentDOM.blur();
        for (let OO of this.plugins) OO.destroy(this);
        this.plugins = [], this.inputState.destroy(), this.docView.destroy(), this.dom.remove(), this.observer.destroy(), this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.destroyed = !0
      }
      static scrollIntoView(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var EO, LO, zO, nO;
        return Xy.of(new Yy("number" == typeof OO ? kO.o.cursor(OO) : OO, null !== (EO = yO.y) && void 0 !== EO ? EO : "nearest", null !== (LO = yO.x) && void 0 !== LO ? LO : "nearest", null !== (zO = yO.yMargin) && void 0 !== zO ? zO : 5, null !== (nO = yO.xMargin) && void 0 !== nO ? nO : 5))
      }
      scrollSnapshot() {
        let {
          scrollTop: OO,
          scrollLeft: yO
        } = this.scrollDOM, EO = this.viewState.scrollAnchorAt(OO);
        return Xy.of(new Yy(kO.o.cursor(EO.from), "start", "start", EO.top - OO, yO, !0))
      }
      setTabFocusMode(OO) {
        null == OO ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : "boolean" == typeof OO ? this.inputState.tabFocusMode = OO ? 0 : -1 : 0 != this.inputState.tabFocusMode && (this.inputState.tabFocusMode = Date.now() + OO)
      }
      static domEventHandlers(OO) {
        return Ay.define((() => ({})), {
          eventHandlers: OO
        })
      }
      static domEventObservers(OO) {
        return Ay.define((() => ({})), {
          eventObservers: OO
        })
      }
      static theme(OO, yO) {
        let EO = LO.e.newName(),
          kO = [VL.of(EO), BE.of(UL(`.${EO}`, OO))];
        return yO && yO.dark && kO.push(tL.of(!0)), kO
      }
      static baseTheme(OO) {
        return kO.x.lowest(BE.of(UL("." + gL, OO, DL)))
      }
      static findFromDOM(OO) {
        var yO;
        let EO = OO.querySelector(".cm-content"),
          kO = EO && VE.get(EO) || VE.get(OO);
        return (null === (yO = null === kO || void 0 === kO ? void 0 : kO.root) || void 0 === yO ? void 0 : yO.view) || null
      }
    }
    vL.styleModule = BE, vL.inputHandler = ly, vL.clipboardInputFilter = uy, vL.clipboardOutputFilter = qy, vL.scrollHandler = Iy, vL.focusChangeEffect = Ty, vL.perLineTextDirection = xy, vL.exceptionSink = oy, vL.updateListener = iy, vL.editable = Py, vL.mouseSelectionStyle = sy, vL.dragMovesSelection = jy, vL.clickAddsSelectionRange = my, vL.ik = OE, vL.blockWrappers = yE, vL.outerDecorations = EE, vL.atomicRanges = kE, vL.bidiIsolatedRanges = LE, vL.cursorScrollMargin = kO.s.define({
      combine: OO => {
        let yO = 5,
          EO = 5;
        for (let kO of OO) "number" == typeof kO ? yO = EO = kO : ({
          x: yO,
          y: EO
        } = kO);
        return {
          x: yO,
          y: EO
        }
      }
    }), vL.scrollMargins = nE, vL.darkTheme = tL, vL.cspNonce = kO.s.define({
      combine: OO => OO.length ? OO[0] : ""
    }), vL.contentAttributes = My, vL.editorAttributes = Sy, vL.lineWrapping = vL.contentAttributes.of({
      class: "cm-lineWrapping"
    }), vL.announce = kO.K.define();
    const JL = 4096,
      pL = {};
    class mL {
      constructor(OO, yO, EO, kO, LO, zO) {
        this.from = OO, this.to = yO, this.dir = EO, this.isolates = kO, this.fresh = LO, this.order = zO
      }
      static update(OO, yO) {
        if (yO.empty && !OO.some((OO => OO.fresh))) return OO;
        let EO = [],
          kO = OO.length ? OO[OO.length - 1].dir : Hy.LTR;
        for (let LO = Math.max(0, OO.length - 10); LO < OO.length; LO++) {
          let zO = OO[LO];
          zO.dir != kO || yO.touchesRange(zO.from, zO.to) || EO.push(new mL(yO.mapPos(zO.from, 1), yO.mapPos(zO.to, -1), zO.dir, zO.isolates, !1, zO.order))
        }
        return EO
      }
    }

    function jL(OO, yO, EO) {
      for (let kO = OO.state.facet(yO), LO = kO.length - 1; LO >= 0; LO--) {
        let yO = kO[LO],
          zO = "function" == typeof yO ? yO(OO) : yO;
        zO && GO(zO, EO)
      }
      return EO
    }
    const sL = fO.mac ? "mac" : fO.windows ? "win" : fO.linux ? "linux" : "key";

    function oL(OO, yO, EO) {
      return yO.altKey && (OO = "Alt-" + OO), yO.ctrlKey && (OO = "Ctrl-" + OO), yO.metaKey && (OO = "Meta-" + OO), !1 !== EO && yO.shiftKey && (OO = "Shift-" + OO), OO
    }
    const iL = kO.x.default(vL.domEventHandlers({
        keydown: (OO, yO) => YL(uL(yO.state), OO, yO, "editor")
      })),
      lL = kO.s.define({
        enables: iL
      }),
      TL = new WeakMap;

    function uL(OO) {
      let yO = OO.facet(lL),
        EO = TL.get(yO);
      return EO || TL.set(yO, EO = function(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sL,
          EO = Object.create(null),
          kO = Object.create(null),
          LO = (OO, yO) => {
            let EO = kO[OO];
            if (null == EO) kO[OO] = yO;
            else if (EO != yO) throw new Error("Key binding " + OO + " is used both as a regular binding and as a multi-stroke prefix")
          },
          zO = (OO, kO, zO, nO, dO) => {
            var BO, HO;
            let QO = EO[OO] || (EO[OO] = Object.create(null)),
              hO = kO.split(/ (?!$)/).map((OO => function(OO, yO) {
                const EO = OO.split(/-(?!$)/);
                let kO, LO, zO, nO, dO = EO[EO.length - 1];
                "Space" == dO && (dO = " ");
                for (let BO = 0; BO < EO.length - 1; ++BO) {
                  const OO = EO[BO];
                  if (/^(cmd|meta|m)$/i.test(OO)) nO = !0;
                  else if (/^a(lt)?$/i.test(OO)) kO = !0;
                  else if (/^(c|ctrl|control)$/i.test(OO)) LO = !0;
                  else if (/^s(hift)?$/i.test(OO)) zO = !0;
                  else {
                    if (!/^mod$/i.test(OO)) throw new Error("Unrecognized modifier name: " + OO);
                    "mac" == yO ? nO = !0 : LO = !0
                  }
                }
                return kO && (dO = "Alt-" + dO), LO && (dO = "Ctrl-" + dO), nO && (dO = "Meta-" + dO), zO && (dO = "Shift-" + dO), dO
              }(OO, yO)));
            for (let yO = 1; yO < hO.length; yO++) {
              let EO = hO.slice(0, yO).join(" ");
              LO(EO, !0), QO[EO] || (QO[EO] = {
                preventDefault: !0,
                stopPropagation: !1,
                run: [yO => {
                  let kO = xL = {
                    view: yO,
                    prefix: EO,
                    scope: OO
                  };
                  return setTimeout((() => {
                    xL == kO && (xL = null)
                  }), NL), !0
                }]
              })
            }
            let VO = hO.join(" ");
            LO(VO, !1);
            let tO = QO[VO] || (QO[VO] = {
              preventDefault: !1,
              stopPropagation: !1,
              run: (null === (HO = null === (BO = QO._any) || void 0 === BO ? void 0 : BO.run) || void 0 === HO ? void 0 : HO.slice()) || []
            });
            zO && tO.run.push(zO), nO && (tO.preventDefault = !0), dO && (tO.stopPropagation = !0)
          };
        for (let nO of OO) {
          let OO = nO.scope ? nO.scope.split(" ") : ["editor"];
          if (nO.any)
            for (let yO of OO) {
              let OO = EO[yO] || (EO[yO] = Object.create(null));
              OO._any || (OO._any = {
                preventDefault: !1,
                stopPropagation: !1,
                run: []
              });
              let {
                any: kO
              } = nO;
              for (let yO in OO) OO[yO].run.push((OO => kO(OO, IL)))
            }
          let kO = nO[yO] || nO.key;
          if (kO)
            for (let yO of OO) zO(yO, kO, nO.run, nO.preventDefault, nO.stopPropagation), nO.shift && zO(yO, "Shift-" + kO, nO.shift, nO.preventDefault, nO.stopPropagation)
        }
        return EO
      }(yO.reduce(((OO, yO) => OO.concat(yO)), []))), EO
    }

    function qL(OO, yO, EO) {
      return YL(uL(OO.state), yO, OO, EO)
    }
    let xL = null;
    const NL = 4e3;
    let IL = null;

    function YL(OO, yO, EO, LO) {
      IL = yO;
      let HO = function(OO) {
          var yO = !(dO && OO.metaKey && OO.shiftKey && !OO.ctrlKey && !OO.altKey || BO && OO.shiftKey && OO.key && 1 == OO.key.length || "Unidentified" == OO.key) && OO.key || (OO.shiftKey ? nO : zO)[OO.keyCode] || OO.key || "Unidentified";
          return "Esc" == yO && (yO = "Escape"), "Del" == yO && (yO = "Delete"), "Left" == yO && (yO = "ArrowLeft"), "Up" == yO && (yO = "ArrowUp"), "Right" == yO && (yO = "ArrowRight"), "Down" == yO && (yO = "ArrowDown"), yO
        }(yO),
        QO = (0, kO.Y)(HO, 0),
        hO = (0, kO._)(QO) == HO.length && " " != HO,
        VO = "",
        tO = !1,
        gO = !1,
        wO = !1;
      xL && xL.view == EO && xL.scope == LO && (VO = xL.prefix + " ", tk.indexOf(yO.keyCode) < 0 && (gO = !0, xL = null));
      let bO, DO, UO = new Set,
        RO = OO => {
          if (OO) {
            for (let yO of OO.run)
              if (!UO.has(yO) && (UO.add(yO), yO(EO))) return OO.stopPropagation && (wO = !0), !0;
            OO.preventDefault && (OO.stopPropagation && (wO = !0), gO = !0)
          }
          return !1
        },
        KO = OO[LO];
      return KO && (RO(KO[VO + oL(HO, yO, !hO)]) ? tO = !0 : !hO || !(yO.altKey || yO.metaKey || yO.ctrlKey) || fO.windows && yO.ctrlKey && yO.altKey || fO.mac && yO.altKey && !yO.ctrlKey && !yO.metaKey || !(bO = zO[yO.keyCode]) || bO == HO ? hO && yO.shiftKey && RO(KO[VO + oL(HO, yO, !0)]) && (tO = !0) : (RO(KO[VO + oL(bO, yO, !0)]) || yO.shiftKey && (DO = nO[yO.keyCode]) != HO && DO != bO && RO(KO[VO + oL(DO, yO, !1)])) && (tO = !0), !tO && RO(KO._any) && (tO = !0)), gO && (tO = !0), tO && wO && yO.stopPropagation(), IL = null, tO
    }
    class XL {
      constructor(OO, yO, EO, kO, LO) {
        this.className = OO, this.left = yO, this.top = EO, this.width = kO, this.height = LO
      }
      draw() {
        let OO = document.createElement("div");
        return OO.className = this.className, this.adjust(OO), OO
      }
      update(OO, yO) {
        return yO.className == this.className && (this.adjust(OO), !0)
      }
      adjust(OO) {
        OO.style.left = this.left + "px", OO.style.top = this.top + "px", null != this.width && (OO.style.width = this.width + "px"), OO.style.height = this.height + "px"
      }
      eq(OO) {
        return this.left == OO.left && this.top == OO.top && this.width == OO.width && this.height == OO.height && this.className == OO.className
      }
      static forRange(OO, yO, EO) {
        if (EO.empty) {
          let kO = OO.coordsAtPos(EO.head, EO.assoc || 1);
          if (!kO) return [];
          let LO = aL(OO);
          return [new XL(yO, kO.left - LO.left, kO.top - LO.top, null, kO.bottom - kO.top)]
        }
        return function(OO, yO, EO) {
          if (EO.to <= OO.viewport.from || EO.from >= OO.viewport.to) return [];
          let kO = Math.max(EO.from, OO.viewport.from),
            LO = Math.min(EO.to, OO.viewport.to),
            zO = OO.textDirection == Hy.LTR,
            nO = OO.contentDOM,
            dO = nO.getBoundingClientRect(),
            BO = aL(OO),
            HO = nO.querySelector(".cm-line"),
            QO = HO && window.getComputedStyle(HO),
            hO = dO.left + (QO ? parseInt(QO.paddingLeft) + Math.min(0, parseInt(QO.textIndent)) : 0),
            VO = dO.right - (QO ? parseInt(QO.paddingRight) : 0),
            tO = YE(OO, kO, 1),
            gO = YE(OO, LO, -1),
            wO = tO.type == jO.Text ? tO : null,
            bO = gO.type == jO.Text ? gO : null;
          wO && (OO.lineWrapping || tO.widgetLineBreaks) && (wO = CL(OO, kO, 1, wO));
          bO && (OO.lineWrapping || gO.widgetLineBreaks) && (bO = CL(OO, LO, -1, bO));
          if (wO && bO && wO.from == bO.from && wO.to == bO.to) return UO(RO(EO.from, EO.to, wO));
          {
            let yO = wO ? RO(EO.from, null, wO) : KO(tO, !1),
              kO = bO ? RO(null, EO.to, bO) : KO(gO, !0),
              LO = [];
            return (wO || tO).to < (bO || gO).from - (wO && bO ? 1 : 0) || tO.widgetLineBreaks > 1 && yO.bottom + OO.defaultLineHeight / 2 < kO.top ? LO.push(DO(hO, yO.bottom, VO, kO.top)) : yO.bottom < kO.top && OO.elementAtHeight((yO.bottom + kO.top) / 2).type == jO.Text && (yO.bottom = kO.top = (yO.bottom + kO.top) / 2), UO(yO).concat(LO).concat(UO(kO))
          }

          function DO(OO, EO, kO, LO) {
            return new XL(yO, OO - BO.left, EO - BO.top, Math.max(0, kO - OO), LO - EO)
          }

          function UO(OO) {
            let {
              top: yO,
              bottom: EO,
              horizontal: kO
            } = OO, LO = [];
            for (let zO = 0; zO < kO.length; zO += 2) LO.push(DO(kO[zO], yO, kO[zO + 1], EO));
            return LO
          }

          function RO(yO, EO, kO) {
            let LO = 1e9,
              nO = -1e9,
              dO = [];

            function BO(yO, EO, BO, HO, QO) {
              let tO = OO.coordsAtPos(yO, yO == kO.to ? -2 : 2),
                gO = OO.coordsAtPos(BO, BO == kO.from ? 2 : -2);
              tO && gO && (LO = Math.min(tO.top, gO.top, LO), nO = Math.max(tO.bottom, gO.bottom, nO), QO == Hy.LTR ? dO.push(zO && EO ? hO : tO.left, zO && HO ? VO : gO.right) : dO.push(!zO && HO ? hO : gO.left, !zO && EO ? VO : tO.right))
            }
            let HO = null !== yO && void 0 !== yO ? yO : kO.from,
              QO = null !== EO && void 0 !== EO ? EO : kO.to;
            for (let zO of OO.xLO)
              if (zO.to > HO && zO.from < QO)
                for (let kO = Math.max(zO.from, HO), LO = Math.min(zO.to, QO);;) {
                  let zO = OO.state.doc.lineAt(kO);
                  for (let nO of OO.bidiSpans(zO)) {
                    let OO = nO.from + zO.from,
                      dO = nO.to + zO.from;
                    if (OO >= LO) break;
                    dO > kO && BO(Math.max(OO, kO), null == yO && OO <= HO, Math.min(dO, LO), null == EO && dO >= QO, nO.dir)
                  }
                  if (kO = zO.to + 1, kO >= LO) break
                }
            return 0 == dO.length && BO(HO, null == yO, QO, null == EO, OO.textDirection), {
              top: LO,
              bottom: nO,
              horizontal: dO
            }
          }

          function KO(OO, yO) {
            let EO = dO.top + (yO ? OO.top : OO.bottom);
            return {
              top: EO,
              bottom: EO,
              horizontal: []
            }
          }
        }(OO, yO, EO)
      }
    }

    function aL(OO) {
      let yO = OO.scrollDOM.getBoundingClientRect();
      return {
        left: (OO.textDirection == Hy.LTR ? yO.left : yO.right - OO.scrollDOM.clientWidth * OO.scaleX) - OO.scrollDOM.scrollLeft * OO.scaleX,
        top: yO.top - OO.scrollDOM.scrollTop * OO.scaleY
      }
    }

    function CL(OO, yO, EO, kO) {
      let LO = OO.coordsAtPos(yO, 2 * EO);
      if (!LO) return kO;
      let zO = OO.dom.getBoundingClientRect(),
        nO = (LO.top + LO.bottom) / 2,
        dO = OO.posAtCoords({
          x: zO.left + 1,
          y: nO
        }),
        BO = OO.posAtCoords({
          x: zO.right - 1,
          y: nO
        });
      return null == dO || null == BO ? kO : {
        from: Math.max(kO.from, Math.min(dO, BO)),
        to: Math.min(kO.to, Math.max(dO, BO))
      }
    }
    class PL {
      constructor(OO, yO) {
        this.view = OO, this.layer = yO, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
          read: this.measure.bind(this),
          write: this.draw.bind(this)
        }, this.dom = OO.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), yO.above && this.dom.classList.add("cm-layer-above"), yO.class && this.dom.classList.add(yO.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this.setOrder(OO.state), OO.requestMeasure(this.measureReq), yO.mount && yO.mount(this.dom, OO)
      }
      update(OO) {
        OO.startState.facet(rL) != OO.state.facet(rL) && this.setOrder(OO.state), (this.layer.update(OO, this.dom) || OO.geometryChanged) && (this.scale(), OO.view.requestMeasure(this.measureReq))
      }
      docViewUpdate(OO) {
        !1 !== this.layer.updateOnDocViewUpdate && OO.requestMeasure(this.measureReq)
      }
      setOrder(OO) {
        let yO = 0,
          EO = OO.facet(rL);
        for (; yO < EO.length && EO[yO] != this.layer;) yO++;
        this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - yO)
      }
      measure() {
        return this.layer.markers(this.view)
      }
      scale() {
        let {
          scaleX: OO,
          scaleY: yO
        } = this.view;
        OO == this.scaleX && yO == this.scaleY || (this.scaleX = OO, this.scaleY = yO, this.dom.style.transform = `scale(${1/OO}, ${1/yO})`)
      }
      draw(OO) {
        if (OO.length != this.drawn.length || OO.some(((OO, yO) => {
            return EO = OO, kO = this.drawn[yO], !(EO.constructor == kO.constructor && EO.eq(kO));
            var EO, kO
          }))) {
          let yO = this.dom.firstChild,
            EO = 0;
          for (let kO of OO) kO.update && yO && kO.constructor && this.drawn[EO].constructor && kO.update(yO, this.drawn[EO]) ? (yO = yO.nextSibling, EO++) : this.dom.insertBefore(kO.draw(), yO);
          for (; yO;) {
            let OO = yO.nextSibling;
            yO.remove(), yO = OO
          }
          this.drawn = OO, fO.webkit && (this.dom.style.display = this.dom.firstChild ? "" : "none")
        }
      }
      destroy() {
        this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove()
      }
    }
    const rL = kO.s.define();

    function WL(OO) {
      return [Ay.define((yO => new PL(yO, OO))), rL.of(OO)]
    }
    const AL = kO.s.define({
      combine: OO => (0, kO.ab)(OO, {
        cursorBlinkRate: 1200,
        drawRangeCursor: !0,
        iosSelectionHandles: !0
      }, {
        cursorBlinkRate: (OO, yO) => Math.min(OO, yO),
        drawRangeCursor: (OO, yO) => OO || yO
      })
    });

    function eL() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [AL.of(OO), ML, yz, Ez, Ny.of(!0)]
    }

    function SL(OO) {
      return OO.startState.facet(AL) != OO.state.facet(AL)
    }
    const ML = WL({
      above: !0,
      markers(OO) {
        let {
          state: yO
        } = OO, EO = yO.facet(AL), LO = [];
        for (let zO of yO.selection.zV) {
          let nO = zO == yO.selection.main;
          if (zO.empty || EO.drawRangeCursor && !(nO && fO.ios && EO.iosSelectionHandles)) {
            let yO = nO ? "cm-cursor cm-cursor-primary" : "cm-cursor cm-cursor-secondary",
              EO = zO.empty ? zO : kO.o.cursor(zO.head, zO.assoc);
            for (let kO of XL.forRange(OO, yO, EO)) LO.push(kO)
          }
        }
        return LO
      },
      update(OO, yO) {
        OO.transactions.some((OO => OO.selection)) && (yO.style.animationName = "cm-blink" == yO.style.animationName ? "cm-blink2" : "cm-blink");
        let EO = SL(OO);
        return EO && Oz(OO.state, yO), OO.docChanged || OO.selectionSet || EO
      },
      mount(OO, yO) {
        Oz(yO.state, OO)
      },
      class: "cm-cursorLayer"
    });

    function Oz(OO, yO) {
      yO.style.animationDuration = OO.facet(AL).cursorBlinkRate + "ms"
    }
    const yz = WL({
        above: !1,
        markers(OO) {
          let yO = [],
            {
              main: EO,
              zV: LO
            } = OO.state.selection;
          for (let kO of LO)
            if (!kO.empty)
              for (let EO of XL.forRange(OO, "cm-selectionBackground", kO)) yO.push(EO);
          if (fO.ios && !EO.empty && OO.state.facet(AL).iosSelectionHandles) {
            for (let LO of XL.forRange(OO, "cm-selectionHandle cm-selectionHandle-start", kO.o.cursor(EO.from, 1))) yO.push(LO);
            for (let LO of XL.forRange(OO, "cm-selectionHandle cm-selectionHandle-end", kO.o.cursor(EO.to, 1))) yO.push(LO)
          }
          return yO
        },
        update: (OO, yO) => OO.docChanged || OO.selectionSet || OO.viewportChanged || SL(OO),
        class: "cm-selectionLayer"
      }),
      Ez = kO.x.highest(vL.theme({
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
      kz = kO.K.define({
        map: (OO, yO) => null == OO ? null : yO.mapPos(OO)
      }),
      Lz = kO.M.define({
        create: () => null,
        update: (OO, yO) => (null != OO && (OO = yO.changes.mapPos(OO)), yO.effects.reduce(((OO, yO) => yO.is(kz) ? yO.value : OO), OO))
      }),
      zz = Ay.fromClass(class {
        constructor(OO) {
          this.view = OO, this.cursor = null, this.measureReq = {
            read: this.readPos.bind(this),
            write: this.drawCursor.bind(this)
          }
        }
        update(OO) {
          var yO;
          let EO = OO.state.field(Lz);
          null == EO ? null != this.cursor && (null === (yO = this.cursor) || void 0 === yO || yO.remove(), this.cursor = null) : (this.cursor || (this.cursor = this.view.scrollDOM.appendChild(document.createElement("div")), this.cursor.className = "cm-dropCursor"), (OO.startState.field(Lz) != EO || OO.docChanged || OO.geometryChanged) && this.view.requestMeasure(this.measureReq))
        }
        readPos() {
          let {
            view: OO
          } = this, yO = OO.state.field(Lz), EO = null != yO && OO.coordsAtPos(yO);
          if (!EO) return null;
          let kO = OO.scrollDOM.getBoundingClientRect();
          return {
            left: EO.left - kO.left + OO.scrollDOM.scrollLeft * OO.scaleX,
            top: EO.top - kO.top + OO.scrollDOM.scrollTop * OO.scaleY,
            height: EO.bottom - EO.top
          }
        }
        drawCursor(OO) {
          if (this.cursor) {
            let {
              scaleX: yO,
              scaleY: EO
            } = this.view;
            OO ? (this.cursor.style.left = OO.left / yO + "px", this.cursor.style.top = OO.top / EO + "px", this.cursor.style.height = OO.height / EO + "px") : this.cursor.style.left = "-100000px"
          }
        }
        destroy() {
          this.cursor && this.cursor.remove()
        }
        setDropPos(OO) {
          this.view.state.field(Lz) != OO && this.view.dispatch({
            effects: kz.of(OO)
          })
        }
      }, {
        eventObservers: {
          dragover(OO) {
            this.setDropPos(this.view.posAtCoords({
              x: OO.clientX,
              y: OO.clientY
            }))
          },
          dragleave(OO) {
            OO.target != this.view.contentDOM && this.view.contentDOM.contains(OO.relatedTarget) || this.setDropPos(null)
          },
          dragend() {
            this.setDropPos(null)
          },
          drop() {
            this.setDropPos(null)
          }
        }
      });

    function nz() {
      return [Lz, zz]
    }

    function dz(OO, yO, EO, kO, LO) {
      yO.lastIndex = 0;
      for (let zO, nO = OO.iterRange(EO, kO), dO = EO; !nO.next().done; dO += nO.value.length)
        if (!nO.lineBreak)
          for (; zO = yO.exec(nO.value);) LO(dO + zO.index, zO)
    }
    class Bz {
      constructor(OO) {
        const {
          regexp: yO,
          decoration: EO,
          decorate: kO,
          boundary: LO,
          maxLength: zO = 1e3
        } = OO;
        if (!yO.global) throw new RangeError("The regular expression given to MatchDecorator should have its 'g' flag set");
        if (this.regexp = yO, kO) this.addMatch = (OO, yO, EO, LO) => kO(LO, EO, EO + OO[0].length, OO, yO);
        else if ("function" == typeof EO) this.addMatch = (OO, yO, kO, LO) => {
          let zO = EO(OO, yO, kO);
          zO && LO(kO, kO + OO[0].length, zO)
        };
        else {
          if (!EO) throw new RangeError("Either 'decorate' or 'decoration' should be provided to MatchDecorator");
          this.addMatch = (OO, yO, kO, LO) => LO(kO, kO + OO[0].length, EO)
        }
        this.boundary = LO, this.maxLength = zO
      }
      createDeco(OO) {
        let yO = new kO.z,
          EO = yO.add.bind(yO);
        for (let {
            from: kO,
            to: LO
          }
          of
          function(OO, yO) {
            let EO = OO.xLO;
            if (1 == EO.length && EO[0].from == OO.viewport.from && EO[0].to == OO.viewport.to) return EO;
            let kO = [];
            for (let {
                from: LO,
                to: zO
              }
              of EO) LO = Math.max(OO.state.doc.lineAt(LO).from, LO - yO), zO = Math.min(OO.state.doc.lineAt(zO).to, zO + yO), kO.length && kO[kO.length - 1].to >= LO ? kO[kO.length - 1].to = zO : kO.push({
              from: LO,
              to: zO
            });
            return kO
          }(OO, this.maxLength)) dz(OO.state.doc, this.regexp, kO, LO, ((yO, kO) => this.addMatch(kO, OO, yO, EO)));
        return yO.finish()
      }
      updateDeco(OO, yO) {
        let EO = 1e9,
          kO = -1;
        return OO.docChanged && OO.changes.iterChanges(((yO, LO, zO, nO) => {
          nO >= OO.view.viewport.from && zO <= OO.view.viewport.to && (EO = Math.min(zO, EO), kO = Math.max(nO, kO))
        })), OO.viewportMoved || kO - EO > 1e3 ? this.createDeco(OO.view) : kO > -1 ? this.updateRange(OO.view, yO.map(OO.changes), EO, kO) : yO
      }
      updateRange(OO, yO, EO, kO) {
        for (let LO of OO.xLO) {
          let zO = Math.max(LO.from, EO),
            nO = Math.min(LO.to, kO);
          if (nO >= zO) {
            let EO = OO.state.doc.lineAt(zO),
              kO = EO.to < nO ? OO.state.doc.lineAt(nO) : EO,
              dO = Math.max(LO.from, EO.from),
              BO = Math.min(LO.to, kO.to);
            if (this.boundary) {
              for (; zO > EO.from; zO--)
                if (this.boundary.test(EO.text[zO - 1 - EO.from])) {
                  dO = zO;
                  break
                } for (; nO < kO.to; nO++)
                if (this.boundary.test(kO.text[nO - kO.from])) {
                  BO = nO;
                  break
                }
            }
            let HO, QO = [],
              hO = (OO, yO, EO) => QO.push(EO.range(OO, yO));
            if (EO == kO)
              for (this.regexp.lastIndex = dO - EO.from;
                (HO = this.regexp.exec(EO.text)) && HO.index < BO - EO.from;) this.addMatch(HO, OO, HO.index + EO.from, hO);
            else dz(OO.state.doc, this.regexp, dO, BO, ((yO, EO) => this.addMatch(EO, OO, yO, hO)));
            yO = yO.update({
              filterFrom: dO,
              filterTo: BO,
              filter: (OO, yO) => OO < dO || yO > BO,
              add: QO
            })
          }
        }
        return yO
      }
    }
    const Hz = null != /x/.unicode ? "gu" : "g",
      Qz = new RegExp("[\0-\b\n-\x1f\x7f-\x9f\xad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]", Hz),
      hz = {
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
    let Vz = null;
    const tz = kO.s.define({
      combine(OO) {
        let yO = (0, kO.ab)(OO, {
          render: null,
          specialChars: Qz,
          addSpecialChars: null
        });
        return (yO.replaceTabs = ! function() {
          var OO;
          if (null == Vz && "undefined" != typeof document && document.body) {
            let yO = document.body.style;
            Vz = null != (null !== (OO = yO.tabSize) && void 0 !== OO ? OO : yO.MozTabSize)
          }
          return Vz || !1
        }()) && (yO.specialChars = new RegExp("\t|" + yO.specialChars.source, Hz)), yO.addSpecialChars && (yO.specialChars = new RegExp(yO.specialChars.source + "|" + yO.addSpecialChars.source, Hz)), yO
      }
    });

    function gz() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [tz.of(OO), wz || (wz = Ay.fromClass(class {
        constructor(OO) {
          this.view = OO, this.ik = sO.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(OO.state.facet(tz)), this.ik = this.decorator.createDeco(OO)
        }
        makeDecorator(OO) {
          return new Bz({
            regexp: OO.specialChars,
            decoration: (yO, EO, LO) => {
              let {
                doc: zO
              } = EO.state, nO = (0, kO.Y)(yO[0], 0);
              if (9 == nO) {
                let OO = zO.lineAt(LO),
                  yO = EO.state.tabSize,
                  nO = (0, kO.bb)(OO.text, yO, LO - OO.from);
                return sO.replace({
                  widget: new Dz((yO - nO % yO) * this.view.defaultCharacterWidth / this.view.scaleX)
                })
              }
              return this.decorationCache[nO] || (this.decorationCache[nO] = sO.replace({
                widget: new bz(OO, nO)
              }))
            },
            boundary: OO.replaceTabs ? void 0 : /[^]/
          })
        }
        update(OO) {
          let yO = OO.state.facet(tz);
          OO.startState.facet(tz) != yO ? (this.decorator = this.makeDecorator(yO), this.ik = this.decorator.createDeco(OO.view)) : this.ik = this.decorator.updateDeco(OO, this.ik)
        }
      }, {
        ik: OO => OO.ik
      }))]
    }
    let wz = null;
    class bz extends mO {
      constructor(OO, yO) {
        super(), this.options = OO, this.code = yO
      }
      eq(OO) {
        return OO.code == this.code
      }
      toDOM(OO) {
        let yO = function(OO) {
            return OO >= 32 ? "\u2022" : 10 == OO ? "\u2424" : String.fromCharCode(9216 + OO)
          }(this.code),
          EO = OO.state.phrase("Control character") + " " + (hz[this.code] || "0x" + this.code.toString(16)),
          kO = this.options.render && this.options.render(this.code, EO, yO);
        if (kO) return kO;
        let LO = document.createElement("span");
        return LO.textContent = yO, LO.title = EO, LO.setAttribute("aria-label", EO), LO.className = "cm-specialChar", LO
      }
      ignoreEvent() {
        return !1
      }
    }
    class Dz extends mO {
      constructor(OO) {
        super(), this.width = OO
      }
      eq(OO) {
        return OO.width == this.width
      }
      toDOM() {
        let OO = document.createElement("span");
        return OO.textContent = "\t", OO.className = "cm-tab", OO.style.width = this.width + "px", OO
      }
      ignoreEvent() {
        return !1
      }
    }

    function Uz() {
      return Kz
    }
    const Rz = sO.line({
        class: "cm-activeLine"
      }),
      Kz = Ay.fromClass(class {
        constructor(OO) {
          this.ik = this.getDeco(OO)
        }
        update(OO) {
          (OO.docChanged || OO.selectionSet) && (this.ik = this.getDeco(OO.view))
        }
        getDeco(OO) {
          let yO = -1,
            EO = [];
          for (let kO of OO.state.selection.zV) {
            let LO = OO.lineBlockAt(kO.head);
            LO.from > yO && (EO.push(Rz.range(LO.from)), yO = LO.from)
          }
          return sO.set(EO)
        }
      }, {
        ik: OO => OO.ik
      });
    class cz extends mO {
      constructor(OO) {
        super(), this.content = OO
      }
      toDOM(OO) {
        let yO = document.createElement("span");
        return yO.className = "cm-placeholder", yO.style.pointerEvents = "none", yO.appendChild("string" == typeof this.content ? document.createTextNode(this.content) : "function" == typeof this.content ? this.content(OO) : this.content.cloneNode(!0)), yO.setAttribute("aria-hidden", "true"), yO
      }
      coordsAt(OO) {
        let yO = OO.firstChild ? YO(OO.firstChild) : [];
        if (!yO.length) return null;
        let EO = window.getComputedStyle(OO.parentNode),
          kO = WO(yO[0], "rtl" != EO.direction),
          LO = parseInt(EO.lineHeight);
        return kO.bottom - kO.top > 1.5 * LO ? {
          left: kO.left,
          right: kO.right,
          top: kO.top,
          bottom: kO.top + LO
        } : kO
      }
      ignoreEvent() {
        return !1
      }
    }

    function Fz(OO) {
      let yO = Ay.fromClass(class {
        constructor(yO) {
          this.view = yO, this.placeholder = OO ? sO.set([sO.widget({
            widget: new cz(OO),
            side: 1
          }).range(0)]) : sO.none
        }
        get ik() {
          return this.view.state.doc.length ? sO.none : this.placeholder
        }
      }, {
        ik: OO => OO.ik
      });
      return "string" == typeof OO ? [yO, vL.contentAttributes.of({
        "aria-placeholder": OO
      })] : yO
    }
    const fz = 2e3;

    function Gz(OO, yO) {
      let EO = OO.posAtCoords({
          x: yO.clientX,
          y: yO.clientY
        }, !1),
        LO = OO.state.doc.lineAt(EO),
        zO = EO - LO.from,
        nO = zO > fz ? -1 : zO == LO.length ? function(OO, yO) {
          let EO = OO.coordsAtPos(OO.viewport.from);
          return EO ? Math.round(Math.abs((EO.left - yO) / OO.defaultCharacterWidth)) : -1
        }(OO, yO.clientX) : (0, kO.bb)(LO.text, OO.state.tabSize, EO - LO.from);
      return {
        line: LO.number,
        col: nO,
        off: zO
      }
    }

    function Zz(OO, yO) {
      let EO = Gz(OO, yO),
        LO = OO.state.selection;
      return EO ? {
        update(OO) {
          if (OO.docChanged) {
            let yO = OO.changes.mapPos(OO.startState.doc.line(EO.line).from),
              kO = OO.state.doc.lineAt(yO);
            EO = {
              line: kO.number,
              col: EO.col,
              off: Math.min(EO.off, kO.length)
            }, LO = LO.map(OO.changes)
          }
        },
        get(yO, zO, nO) {
          let dO = Gz(OO, yO);
          if (!dO) return LO;
          let BO = function(OO, yO, EO) {
            let LO = Math.min(yO.line, EO.line),
              zO = Math.max(yO.line, EO.line),
              nO = [];
            if (yO.off > fz || EO.off > fz || yO.col < 0 || EO.col < 0) {
              let dO = Math.min(yO.off, EO.off),
                BO = Math.max(yO.off, EO.off);
              for (let yO = LO; yO <= zO; yO++) {
                let EO = OO.doc.line(yO);
                EO.length <= BO && nO.push(kO.o.range(EO.from + dO, EO.to + BO))
              }
            } else {
              let dO = Math.min(yO.col, EO.col),
                BO = Math.max(yO.col, EO.col);
              for (let yO = LO; yO <= zO; yO++) {
                let EO = OO.doc.line(yO),
                  LO = (0, kO.gb)(EO.text, dO, OO.tabSize, !0);
                if (LO < 0) nO.push(kO.o.cursor(EO.to));
                else {
                  let yO = (0, kO.gb)(EO.text, BO, OO.tabSize);
                  nO.push(kO.o.range(EO.from + LO, EO.from + yO))
                }
              }
            }
            return nO
          }(OO.state, EO, dO);
          return BO.length ? nO ? kO.o.create(BO.concat(LO.zV)) : kO.o.create(BO) : LO
        }
      } : null
    }

    function vz(OO) {
      let yO = (null === OO || void 0 === OO ? void 0 : OO.eventFilter) || (OO => OO.altKey && 0 == OO.button);
      return vL.mouseSelectionStyle.of(((OO, EO) => yO(EO) ? Zz(OO, EO) : null))
    }
    const Jz = {
        Alt: [18, OO => !!OO.altKey],
        Control: [17, OO => !!OO.ctrlKey],
        Shift: [16, OO => !!OO.shiftKey],
        Meta: [91, OO => !!OO.metaKey]
      },
      pz = {
        style: "cursor: crosshair"
      };

    function mz() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        [yO, EO] = Jz[OO.key || "Alt"],
        kO = Ay.fromClass(class {
          constructor(OO) {
            this.view = OO, this.isDown = !1
          }
          set(OO) {
            this.isDown != OO && (this.isDown = OO, this.view.update([]))
          }
        }, {
          eventObservers: {
            keydown(OO) {
              this.set(OO.keyCode == yO || EO(OO))
            },
            keyup(OO) {
              OO.keyCode != yO && EO(OO) || this.set(!1)
            },
            mousemove(OO) {
              this.set(EO(OO))
            }
          }
        });
      return [kO, vL.contentAttributes.of((OO => {
        var yO;
        return (null === (yO = OO.plugin(kO)) || void 0 === yO ? void 0 : yO.isDown) ? pz : null
      }))]
    }
    const jz = "-10000px";
    class sz {
      constructor(OO, yO, EO, kO) {
        this.facet = yO, this.createTooltipView = EO, this.removeTooltipView = kO, this.input = OO.state.facet(yO), this.tooltips = this.input.filter((OO => OO));
        let LO = null;
        this.tooltipViews = this.tooltips.map((OO => LO = EO(OO, LO)))
      }
      update(OO, yO) {
        var EO;
        let kO = OO.state.facet(this.facet),
          LO = kO.filter((OO => OO));
        if (kO === this.input) {
          for (let yO of this.tooltipViews) yO.update && yO.update(OO);
          return !1
        }
        let zO = [],
          nO = yO ? [] : null;
        for (let dO = 0; dO < LO.length; dO++) {
          let EO = LO[dO],
            kO = -1;
          if (EO) {
            for (let OO = 0; OO < this.tooltips.length; OO++) {
              let yO = this.tooltips[OO];
              yO && yO.create == EO.create && (kO = OO)
            }
            if (kO < 0) zO[dO] = this.createTooltipView(EO, dO ? zO[dO - 1] : null), nO && (nO[dO] = !!EO.above);
            else {
              let EO = zO[dO] = this.tooltipViews[kO];
              nO && (nO[dO] = yO[kO]), EO.update && EO.update(OO)
            }
          }
        }
        for (let dO of this.tooltipViews) zO.indexOf(dO) < 0 && (this.removeTooltipView(dO), null === (EO = dO.destroy) || void 0 === EO || EO.call(dO));
        return yO && (nO.forEach(((OO, EO) => yO[EO] = OO)), yO.length = nO.length), this.input = kO, this.tooltips = LO, this.tooltipViews = zO, !0
      }
    }

    function oz(OO) {
      let yO = OO.dom.ownerDocument.documentElement;
      return {
        top: 0,
        left: 0,
        bottom: yO.clientHeight,
        right: yO.clientWidth
      }
    }
    const iz = kO.s.define({
        combine: OO => {
          var yO, EO, kO;
          return {
            position: fO.ios ? "absolute" : (null === (yO = OO.find((OO => OO.position))) || void 0 === yO ? void 0 : yO.position) || "fixed",
            parent: (null === (EO = OO.find((OO => OO.parent))) || void 0 === EO ? void 0 : EO.parent) || null,
            tooltipSpace: (null === (kO = OO.find((OO => OO.tooltipSpace))) || void 0 === kO ? void 0 : kO.tooltipSpace) || oz
          }
        }
      }),
      lz = new WeakMap,
      Tz = Ay.fromClass(class {
        constructor(OO) {
          this.view = OO, this.above = [], this.inView = !0, this.madeAbsolute = !1, this.lastTransaction = 0, this.measureTimeout = -1;
          let yO = OO.state.facet(iz);
          this.position = yO.position, this.parent = yO.parent, this.classes = OO.themeClasses, this.createContainer(), this.measureReq = {
            read: this.readMeasure.bind(this),
            write: this.writeMeasure.bind(this),
            key: this
          }, this.resizeObserver = "function" == typeof ResizeObserver ? new ResizeObserver((() => this.measureSoon())) : null, this.manager = new sz(OO, Nz, ((OO, yO) => this.createTooltip(OO, yO)), (OO => {
            this.resizeObserver && this.resizeObserver.unobserve(OO.dom), OO.dom.remove()
          })), this.above = this.manager.tooltips.map((OO => !!OO.above)), this.intersectionObserver = "function" == typeof IntersectionObserver ? new IntersectionObserver((OO => {
            Date.now() > this.lastTransaction - 50 && OO.length > 0 && OO[OO.length - 1].intersectionRatio < 1 && this.measureSoon()
          }), {
            threshold: [1]
          }) : null, this.observeIntersection(), OO.win.addEventListener("resize", this.measureSoon = this.measureSoon.bind(this)), this.maybeMeasure()
        }
        createContainer() {
          this.parent ? (this.container = document.createElement("div"), this.container.style.position = "relative", this.container.className = this.view.themeClasses, this.parent.appendChild(this.container)) : this.container = this.view.dom
        }
        observeIntersection() {
          if (this.intersectionObserver) {
            this.intersectionObserver.disconnect();
            for (let OO of this.manager.tooltipViews) this.intersectionObserver.observe(OO.dom)
          }
        }
        measureSoon() {
          this.measureTimeout < 0 && (this.measureTimeout = setTimeout((() => {
            this.measureTimeout = -1, this.maybeMeasure()
          }), 50))
        }
        update(OO) {
          OO.transactions.length && (this.lastTransaction = Date.now());
          let yO = this.manager.update(OO, this.above);
          yO && this.observeIntersection();
          let EO = yO || OO.geometryChanged,
            kO = OO.state.facet(iz);
          if (kO.position != this.position && !this.madeAbsolute) {
            this.position = kO.position;
            for (let OO of this.manager.tooltipViews) OO.dom.style.position = this.position;
            EO = !0
          }
          if (kO.parent != this.parent) {
            this.parent && this.container.remove(), this.parent = kO.parent, this.createContainer();
            for (let OO of this.manager.tooltipViews) this.container.appendChild(OO.dom);
            EO = !0
          } else this.parent && this.view.themeClasses != this.classes && (this.classes = this.container.className = this.view.themeClasses);
          EO && this.maybeMeasure()
        }
        createTooltip(OO, yO) {
          let EO = OO.create(this.view),
            kO = yO ? yO.dom : null;
          if (EO.dom.classList.add("cm-tooltip"), OO.arrow && !EO.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")) {
            let OO = document.createElement("div");
            OO.className = "cm-tooltip-arrow", EO.dom.appendChild(OO)
          }
          return EO.dom.style.position = this.position, EO.dom.style.top = jz, EO.dom.style.left = "0px", this.container.insertBefore(EO.dom, kO), EO.mount && EO.mount(this.view), this.resizeObserver && this.resizeObserver.observe(EO.dom), EO
        }
        destroy() {
          var OO, yO, EO;
          this.view.win.removeEventListener("resize", this.measureSoon);
          for (let kO of this.manager.tooltipViews) kO.dom.remove(), null === (OO = kO.destroy) || void 0 === OO || OO.call(kO);
          this.parent && this.container.remove(), null === (yO = this.resizeObserver) || void 0 === yO || yO.disconnect(), null === (EO = this.intersectionObserver) || void 0 === EO || EO.disconnect(), clearTimeout(this.measureTimeout)
        }
        readMeasure() {
          let OO = 1,
            yO = 1,
            EO = !1;
          if ("fixed" == this.position && this.manager.tooltipViews.length) {
            let {
              dom: OO
            } = this.manager.tooltipViews[0];
            if (fO.safari) {
              let yO = OO.getBoundingClientRect();
              EO = Math.abs(yO.top + 1e4) > 1 || Math.abs(yO.left) > 1
            } else EO = !!OO.offsetParent && OO.offsetParent != this.container.ownerDocument.body
          }
          if (EO || "absolute" == this.position)
            if (this.parent) {
              let EO = this.parent.getBoundingClientRect();
              EO.width && EO.height && (OO = EO.width / this.parent.offsetWidth, yO = EO.height / this.parent.offsetHeight)
            } else({
              scaleX: OO,
              scaleY: yO
            } = this.view.viewState);
          let kO = this.view.scrollDOM.getBoundingClientRect(),
            LO = dE(this.view);
          return {
            visible: {
              left: kO.left + LO.left,
              top: kO.top + LO.top,
              right: kO.right - LO.right,
              bottom: kO.bottom - LO.bottom
            },
            parent: this.parent ? this.container.getBoundingClientRect() : this.view.dom.getBoundingClientRect(),
            pos: this.manager.tooltips.map(((OO, yO) => {
              let EO = this.manager.tooltipViews[yO];
              return EO.getCoords ? EO.getCoords(OO.pos) : this.view.coordsAtPos(OO.pos)
            })),
            size: this.manager.tooltipViews.map((OO => {
              let {
                dom: yO
              } = OO;
              return yO.getBoundingClientRect()
            })),
            space: this.view.state.facet(iz).tooltipSpace(this.view),
            scaleX: OO,
            scaleY: yO,
            makeAbsolute: EO
          }
        }
        writeMeasure(OO) {
          var yO;
          if (OO.makeAbsolute) {
            this.madeAbsolute = !0, this.position = "absolute";
            for (let OO of this.manager.tooltipViews) OO.dom.style.position = "absolute"
          }
          let {
            visible: EO,
            space: kO,
            scaleX: LO,
            scaleY: zO
          } = OO, nO = [];
          for (let dO = 0; dO < this.manager.tooltips.length; dO++) {
            let BO = this.manager.tooltips[dO],
              HO = this.manager.tooltipViews[dO],
              {
                dom: QO
              } = HO,
              hO = OO.pos[dO],
              VO = OO.size[dO];
            if (!hO || !1 !== BO.clip && (hO.bottom <= Math.max(EO.top, kO.top) || hO.top >= Math.min(EO.bottom, kO.bottom) || hO.right < Math.max(EO.left, kO.left) - .1 || hO.left > Math.min(EO.right, kO.right) + .1)) {
              QO.style.top = jz;
              continue
            }
            let tO = BO.arrow ? HO.dom.querySelector(".cm-tooltip-arrow") : null,
              gO = tO ? 7 : 0,
              wO = VO.right - VO.left,
              bO = null !== (yO = lz.get(HO)) && void 0 !== yO ? yO : VO.bottom - VO.top,
              DO = HO.offset || xz,
              UO = this.view.textDirection == Hy.LTR,
              RO = VO.width > kO.right - kO.left ? UO ? kO.left : kO.right - VO.width : UO ? Math.max(kO.left, Math.min(hO.left - (tO ? 14 : 0) + DO.x, kO.right - wO)) : Math.min(Math.max(kO.left, hO.left - wO + (tO ? 14 : 0) - DO.x), kO.right - wO),
              KO = this.above[dO];
            !BO.strictSide && (KO ? hO.top - bO - gO - DO.y < kO.top : hO.bottom + bO + gO + DO.y > kO.bottom) && KO == kO.bottom - hO.bottom > hO.top - kO.top && (KO = this.above[dO] = !KO);
            let cO = (KO ? hO.top - kO.top : kO.bottom - hO.bottom) - gO;
            if (cO < bO && !1 !== HO.resize) {
              if (cO < this.view.defaultLineHeight) {
                QO.style.top = jz;
                continue
              }
              lz.set(HO, bO), QO.style.height = (bO = cO) / zO + "px"
            } else QO.style.height && (QO.style.height = "");
            let FO = KO ? hO.top - bO - gO - DO.y : hO.bottom + gO + DO.y,
              fO = RO + wO;
            if (!0 !== HO.overlap)
              for (let OO of nO) OO.left < fO && OO.right > RO && OO.top < FO + bO && OO.bottom > FO && (FO = KO ? OO.top - bO - 2 - gO : OO.bottom + gO + 2);
            if ("absolute" == this.position ? (QO.style.top = (FO - OO.parent.top) / zO + "px", uz(QO, (RO - OO.parent.left) / LO)) : (QO.style.top = FO / zO + "px", uz(QO, RO / LO)), tO) {
              let OO = hO.left + (UO ? DO.x : -DO.x) - (RO + 14 - 7);
              tO.style.left = OO / LO + "px"
            }!0 !== HO.overlap && nO.push({
              left: RO,
              top: FO,
              right: fO,
              bottom: FO + bO
            }), QO.classList.toggle("cm-tooltip-above", KO), QO.classList.toggle("cm-tooltip-below", !KO), HO.positioned && HO.positioned(OO.space)
          }
        }
        maybeMeasure() {
          if (this.manager.tooltips.length && (this.view.inView && this.view.requestMeasure(this.measureReq), this.inView != this.view.inView && (this.inView = this.view.inView, !this.inView)))
            for (let OO of this.manager.tooltipViews) OO.dom.style.top = jz
        }
      }, {
        eventObservers: {
          scroll() {
            this.maybeMeasure()
          }
        }
      });

    function uz(OO, yO) {
      let EO = parseInt(OO.style.left, 10);
      (isNaN(EO) || Math.abs(yO - EO) > 1) && (OO.style.left = yO + "px")
    }
    const qz = vL.baseTheme({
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
      xz = {
        x: 0,
        y: 0
      },
      Nz = kO.s.define({
        enables: [Tz, qz]
      }),
      Iz = kO.s.define({
        combine: OO => OO.reduce(((OO, yO) => OO.concat(yO)), [])
      });
    class Yz {
      static create(OO) {
        return new Yz(OO)
      }
      constructor(OO) {
        this.view = OO, this.mounted = !1, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new sz(OO, Iz, ((OO, yO) => this.createHostedView(OO, yO)), (OO => OO.dom.remove()))
      }
      createHostedView(OO, yO) {
        let EO = OO.create(this.view);
        return EO.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(EO.dom, yO ? yO.dom.nextSibling : this.dom.firstChild), this.mounted && EO.mount && EO.mount(this.view), EO
      }
      mount(OO) {
        for (let yO of this.manager.tooltipViews) yO.mount && yO.mount(OO);
        this.mounted = !0
      }
      positioned(OO) {
        for (let yO of this.manager.tooltipViews) yO.positioned && yO.positioned(OO)
      }
      update(OO) {
        this.manager.update(OO)
      }
      destroy() {
        var OO;
        for (let yO of this.manager.tooltipViews) null === (OO = yO.destroy) || void 0 === OO || OO.call(yO)
      }
      passProp(OO) {
        let yO;
        for (let EO of this.manager.tooltipViews) {
          let kO = EO[OO];
          if (void 0 !== kO)
            if (void 0 === yO) yO = kO;
            else if (yO !== kO) return
        }
        return yO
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
    const Xz = Nz.compute([Iz], (OO => {
      let yO = OO.facet(Iz);
      return 0 === yO.length ? null : {
        pos: Math.min(...yO.map((OO => OO.pos))),
        end: Math.max(...yO.map((OO => {
          var yO;
          return null !== (yO = OO.end) && void 0 !== yO ? yO : OO.pos
        }))),
        create: Yz.create,
        above: yO[0].above,
        arrow: yO.some((OO => OO.arrow))
      }
    }));
    class az {
      constructor(OO, yO, EO, kO, LO) {
        this.view = OO, this.source = yO, this.field = EO, this.setHover = kO, this.hoverTime = LO, this.hoverTimeout = -1, this.restartTimeout = -1, this.pending = null, this.lastMove = {
          x: 0,
          y: 0,
          target: OO.dom,
          time: 0
        }, this.checkHover = this.checkHover.bind(this), OO.dom.addEventListener("mouseleave", this.mouseleave = this.mouseleave.bind(this)), OO.dom.addEventListener("mousemove", this.mousemove = this.mousemove.bind(this))
      }
      update() {
        this.pending && (this.pending = null, clearTimeout(this.restartTimeout), this.restartTimeout = setTimeout((() => this.startHover()), 20))
      }
      get active() {
        return this.view.state.field(this.field)
      }
      checkHover() {
        if (this.hoverTimeout = -1, this.active.length) return;
        let OO = Date.now() - this.lastMove.time;
        OO < this.hoverTime ? this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime - OO) : this.startHover()
      }
      startHover() {
        clearTimeout(this.restartTimeout);
        let {
          view: OO,
          lastMove: yO
        } = this, EO = OO.docView.tile.nearest(yO.target);
        if (!EO) return;
        let kO, LO = 1;
        if (EO.isWidget()) kO = EO.posAtStart;
        else {
          if (kO = OO.posAtCoords(yO), null == kO) return;
          let EO = OO.coordsAtPos(kO);
          if (!EO || yO.y < EO.top || yO.y > EO.bottom || yO.x < EO.left - OO.defaultCharacterWidth || yO.x > EO.right + OO.defaultCharacterWidth) return;
          let zO = OO.bidiSpans(OO.state.doc.lineAt(kO)).find((OO => OO.from <= kO && OO.to >= kO)),
            nO = zO && zO.dir == Hy.RTL ? -1 : 1;
          LO = yO.x < EO.left ? -nO : nO
        }
        let zO = this.source(OO, kO, LO);
        if (null === zO || void 0 === zO ? void 0 : zO.then) {
          let yO = this.pending = {
            pos: kO
          };
          zO.then((EO => {
            this.pending == yO && (this.pending = null, !EO || Array.isArray(EO) && !EO.length || OO.dispatch({
              effects: this.setHover.of(Array.isArray(EO) ? EO : [EO])
            }))
          }), (yO => Cy(OO.state, yO, "hover tooltip")))
        } else !zO || Array.isArray(zO) && !zO.length || OO.dispatch({
          effects: this.setHover.of(Array.isArray(zO) ? zO : [zO])
        })
      }
      get tooltip() {
        let OO = this.view.plugin(Tz),
          yO = OO ? OO.manager.tooltips.findIndex((OO => OO.create == Yz.create)) : -1;
        return yO > -1 ? OO.manager.tooltipViews[yO] : null
      }
      mousemove(OO) {
        var yO, EO;
        this.lastMove = {
          x: OO.clientX,
          y: OO.clientY,
          target: OO.target,
          time: Date.now()
        }, this.hoverTimeout < 0 && (this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime));
        let {
          active: kO,
          tooltip: LO
        } = this;
        if (kO.length && LO && ! function(OO, yO) {
            let EO, {
              left: kO,
              right: LO,
              top: zO,
              bottom: nO
            } = OO.getBoundingClientRect();
            if (EO = OO.querySelector(".cm-tooltip-arrow")) {
              let OO = EO.getBoundingClientRect();
              zO = Math.min(OO.top, zO), nO = Math.max(OO.bottom, nO)
            }
            return yO.clientX >= kO - Cz && yO.clientX <= LO + Cz && yO.clientY >= zO - Cz && yO.clientY <= nO + Cz
          }(LO.dom, OO) || this.pending) {
          let {
            pos: LO
          } = kO[0] || this.pending, zO = null !== (EO = null === (yO = kO[0]) || void 0 === yO ? void 0 : yO.end) && void 0 !== EO ? EO : LO;
          (LO == zO ? this.view.posAtCoords(this.lastMove) == LO : function(OO, yO, EO, kO, LO) {
            let zO = OO.scrollDOM.getBoundingClientRect(),
              nO = OO.documentTop + OO.documentPadding.top + OO.contentHeight;
            if (zO.left > kO || zO.right < kO || zO.top > LO || Math.min(zO.bottom, nO) < LO) return !1;
            let dO = OO.posAtCoords({
              x: kO,
              y: LO
            }, !1);
            return dO >= yO && dO <= EO
          }(this.view, LO, zO, OO.clientX, OO.clientY)) || (this.view.dispatch({
            effects: this.setHover.of([])
          }), this.pending = null)
        }
      }
      mouseleave(OO) {
        clearTimeout(this.hoverTimeout), this.hoverTimeout = -1;
        let {
          active: yO
        } = this;
        if (yO.length) {
          let {
            tooltip: yO
          } = this;
          yO && yO.dom.contains(OO.relatedTarget) ? this.watchTooltipLeave(yO.dom) : this.view.dispatch({
            effects: this.setHover.of([])
          })
        }
      }
      watchTooltipLeave(OO) {
        let yO = EO => {
          OO.removeEventListener("mouseleave", yO), this.active.length && !this.view.dom.contains(EO.relatedTarget) && this.view.dispatch({
            effects: this.setHover.of([])
          })
        };
        OO.addEventListener("mouseleave", yO)
      }
      destroy() {
        clearTimeout(this.hoverTimeout), clearTimeout(this.restartTimeout), this.view.dom.removeEventListener("mouseleave", this.mouseleave), this.view.dom.removeEventListener("mousemove", this.mousemove)
      }
    }
    const Cz = 4;

    function Pz(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        EO = kO.K.define(),
        LO = kO.M.define({
          create: () => [],
          update(OO, LO) {
            if (OO.length && (yO.hideOnChange && (LO.docChanged || LO.selection) ? OO = [] : yO.hideOn && (OO = OO.filter((OO => !yO.hideOn(LO, OO)))), LO.docChanged)) {
              let yO = [];
              for (let EO of OO) {
                let OO = LO.changes.mapPos(EO.pos, -1, kO.u.TrackDel);
                if (null != OO) {
                  let kO = Object.assign(Object.create(null), EO);
                  kO.pos = OO, null != kO.end && (kO.end = LO.changes.mapPos(kO.end)), yO.push(kO)
                }
              }
              OO = yO
            }
            for (let yO of LO.effects) yO.is(EO) && (OO = yO.value), yO.is(Wz) && (OO = []);
            return OO
          },
          provide: OO => Iz.from(OO)
        });
      return {
        active: LO,
        extension: [LO, Ay.define((kO => new az(kO, OO, LO, EO, yO.hoverTime || 300))), Xz]
      }
    }

    function rz(OO, yO) {
      let EO = OO.plugin(Tz);
      if (!EO) return null;
      let kO = EO.manager.tooltips.indexOf(yO);
      return kO < 0 ? null : EO.manager.tooltipViews[kO]
    }
    const Wz = kO.K.define();
    const Az = kO.s.define({
      combine(OO) {
        let yO, EO;
        for (let kO of OO) yO = yO || kO.topContainer, EO = EO || kO.bottomContainer;
        return {
          topContainer: yO,
          bottomContainer: EO
        }
      }
    });

    function ez(OO, yO) {
      let EO = OO.plugin(Sz),
        kO = EO ? EO.specs.indexOf(yO) : -1;
      return kO > -1 ? EO.panels[kO] : null
    }
    const Sz = Ay.fromClass(class {
      constructor(OO) {
        this.input = OO.state.facet(yn), this.specs = this.input.filter((OO => OO)), this.panels = this.specs.map((yO => yO(OO)));
        let yO = OO.state.facet(Az);
        this.top = new Mz(OO, !0, yO.topContainer), this.bottom = new Mz(OO, !1, yO.bottomContainer), this.top.sync(this.panels.filter((OO => OO.top))), this.bottom.sync(this.panels.filter((OO => !OO.top)));
        for (let EO of this.panels) EO.dom.classList.add("cm-panel"), EO.mount && EO.mount()
      }
      update(OO) {
        let yO = OO.state.facet(Az);
        this.top.container != yO.topContainer && (this.top.sync([]), this.top = new Mz(OO.view, !0, yO.topContainer)), this.bottom.container != yO.bottomContainer && (this.bottom.sync([]), this.bottom = new Mz(OO.view, !1, yO.bottomContainer)), this.top.syncClasses(), this.bottom.syncClasses();
        let EO = OO.state.facet(yn);
        if (EO != this.input) {
          let yO = EO.filter((OO => OO)),
            kO = [],
            LO = [],
            zO = [],
            nO = [];
          for (let EO of yO) {
            let yO, dO = this.specs.indexOf(EO);
            dO < 0 ? (yO = EO(OO.view), nO.push(yO)) : (yO = this.panels[dO], yO.update && yO.update(OO)), kO.push(yO), (yO.top ? LO : zO).push(yO)
          }
          this.specs = yO, this.panels = kO, this.top.sync(LO), this.bottom.sync(zO);
          for (let OO of nO) OO.dom.classList.add("cm-panel"), OO.mount && OO.mount()
        } else
          for (let kO of this.panels) kO.update && kO.update(OO)
      }
      destroy() {
        this.top.sync([]), this.bottom.sync([])
      }
    }, {
      provide: OO => vL.scrollMargins.of((yO => {
        let EO = yO.plugin(OO);
        return EO && {
          top: EO.top.scrollMargin(),
          bottom: EO.bottom.scrollMargin()
        }
      }))
    });
    class Mz {
      constructor(OO, yO, EO) {
        this.view = OO, this.top = yO, this.container = EO, this.dom = void 0, this.classes = "", this.panels = [], this.syncClasses()
      }
      sync(OO) {
        for (let yO of this.panels) yO.destroy && OO.indexOf(yO) < 0 && yO.destroy();
        this.panels = OO, this.syncDOM()
      }
      syncDOM() {
        if (0 == this.panels.length) return void(this.dom && (this.dom.remove(), this.dom = void 0));
        if (!this.dom) {
          this.dom = document.createElement("div"), this.dom.className = this.top ? "cm-panels cm-panels-top" : "cm-panels cm-panels-bottom", this.dom.style[this.top ? "top" : "bottom"] = "0";
          let OO = this.container || this.view.dom;
          OO.insertBefore(this.dom, this.top ? OO.firstChild : null)
        }
        let OO = this.dom.firstChild;
        for (let yO of this.panels)
          if (yO.dom.parentNode == this.dom) {
            for (; OO != yO.dom;) OO = On(OO);
            OO = OO.nextSibling
          } else this.dom.insertBefore(yO.dom, OO);
        for (; OO;) OO = On(OO)
      }
      scrollMargin() {
        return !this.dom || this.container ? 0 : Math.max(0, this.top ? this.dom.getBoundingClientRect().bottom - Math.max(0, this.view.scrollDOM.getBoundingClientRect().top) : Math.min(innerHeight, this.view.scrollDOM.getBoundingClientRect().bottom) - this.dom.getBoundingClientRect().top)
      }
      syncClasses() {
        if (this.container && this.classes != this.view.themeClasses) {
          for (let OO of this.classes.split(" ")) OO && this.container.classList.remove(OO);
          for (let OO of (this.classes = this.view.themeClasses).split(" ")) OO && this.container.classList.add(OO)
        }
      }
    }

    function On(OO) {
      let yO = OO.nextSibling;
      return OO.remove(), yO
    }
    const yn = kO.s.define({
      enables: Sz
    });

    function En(OO, yO) {
      let EO, LO = new Promise((OO => EO = OO)),
        zO = OO => function(OO, yO, EO) {
          let kO = yO.content ? yO.content(OO, (() => nO(null))) : null;
          if (!kO) {
            if (kO = (0, hO.c)("form"), yO.input) {
              let OO = (0, hO.c)("input", yO.input);
              /^(text|password|number|email|tel|url)$/.test(OO.type) && OO.classList.add("cm-textfield"), OO.name || (OO.name = "input"), kO.appendChild((0, hO.c)("label", (yO.label || "") + ": ", OO))
            } else kO.appendChild(document.createTextNode(yO.label || ""));
            kO.appendChild(document.createTextNode(" ")), kO.appendChild((0, hO.c)("button", {
              class: "cm-button",
              type: "submit"
            }, yO.submitLabel || "OK"))
          }
          let LO = "FORM" == kO.nodeName ? [kO] : kO.querySelectorAll("form");
          for (let dO = 0; dO < LO.length; dO++) {
            let OO = LO[dO];
            OO.addEventListener("keydown", (yO => {
              27 == yO.keyCode ? (yO.preventDefault(), nO(null)) : 13 == yO.keyCode && (yO.preventDefault(), nO(OO))
            })), OO.addEventListener("submit", (yO => {
              yO.preventDefault(), nO(OO)
            }))
          }
          let zO = (0, hO.c)("div", kO, (0, hO.c)("button", {
            onclick: () => nO(null),
            "aria-label": OO.state.phrase("close"),
            class: "cm-dialog-close",
            type: "button"
          }, ["\xd7"]));
          yO.class && (zO.className = yO.class);

          function nO(yO) {
            zO.contains(zO.ownerDocument.activeElement) && OO.focus(), EO(yO)
          }
          return zO.classList.add("cm-dialog"), {
            dom: zO,
            top: yO.top,
            mount: () => {
              if (yO.focus) {
                let OO;
                OO = "string" == typeof yO.focus ? kO.querySelector(yO.focus) : kO.querySelector("input") || kO.querySelector("button"), OO && "select" in OO ? OO.select() : OO && "focus" in OO && OO.focus()
              }
            }
          }
        }(OO, yO, EO);
      OO.state.field(kn, !1) ? OO.dispatch({
        effects: Ln.of(zO)
      }) : OO.dispatch({
        effects: kO.K.appendConfig.of(kn.init((() => [zO])))
      });
      let nO = zn.of(zO);
      return {
        close: nO,
        result: LO.then((yO => ((OO.win.queueMicrotask || (yO => OO.win.setTimeout(yO, 10)))((() => {
          OO.state.field(kn).indexOf(zO) > -1 && OO.dispatch({
            effects: nO
          })
        })), yO)))
      }
    }
    const kn = kO.M.define({
        create: () => [],
        update(OO, yO) {
          for (let EO of yO.effects) EO.is(Ln) ? OO = [EO.value].concat(OO) : EO.is(zn) && (OO = OO.filter((OO => OO != EO.value)));
          return OO
        },
        provide: OO => yn.computeN([OO], (yO => yO.field(OO)))
      }),
      Ln = kO.K.define(),
      zn = kO.K.define();
    class nn extends kO.G {
      compare(OO) {
        return this == OO || this.constructor == OO.constructor && this.eq(OO)
      }
      eq(OO) {
        return !1
      }
      destroy(OO) {}
    }
    nn.prototype.elementClass = "", nn.prototype.toDOM = void 0, nn.prototype.mapMode = kO.u.TrackBefore, nn.prototype.startSide = nn.prototype.endSide = -1, nn.prototype.point = !0;
    const dn = kO.s.define(),
      Bn = kO.s.define(),
      Hn = {
        class: "",
        renderEmptyElements: !1,
        elementStyle: "",
        markers: () => kO.D.empty,
        lineMarker: () => null,
        widgetMarker: () => null,
        lineMarkerChange: null,
        initialSpacer: null,
        updateSpacer: null,
        domEventHandlers: {},
        side: "before"
      },
      Qn = kO.s.define();

    function hn(OO) {
      return [tn(), Qn.of({
        ...Hn,
        ...OO
      })]
    }
    const Vn = kO.s.define({
      combine: OO => OO.some((OO => OO))
    });

    function tn(OO) {
      let yO = [gn];
      return OO && !1 === OO.fixed && yO.push(Vn.of(!0)), yO
    }
    const gn = Ay.fromClass(class {
      constructor(OO) {
        this.view = OO, this.domAfter = null, this.prevViewport = OO.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.gutters = OO.state.facet(Qn).map((yO => new Un(OO, yO))), this.fixed = !OO.state.facet(Vn);
        for (let yO of this.gutters) "after" == yO.config.side ? this.getDOMAfter().appendChild(yO.dom) : this.dom.appendChild(yO.dom);
        this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), OO.scrollDOM.insertBefore(this.dom, OO.contentDOM)
      }
      getDOMAfter() {
        return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domAfter.style.position = this.fixed ? "sticky" : "", this.view.scrollDOM.appendChild(this.domAfter)), this.domAfter
      }
      update(OO) {
        if (this.updateGutters(OO)) {
          let yO = this.prevViewport,
            EO = OO.view.viewport,
            kO = Math.min(yO.to, EO.to) - Math.max(yO.from, EO.from);
          this.syncGutters(kO < .8 * (EO.to - EO.from))
        }
        if (OO.geometryChanged) {
          let OO = this.view.contentHeight / this.view.scaleY + "px";
          this.dom.style.minHeight = OO, this.domAfter && (this.domAfter.style.minHeight = OO)
        }
        this.view.state.facet(Vn) != !this.fixed && (this.fixed = !this.fixed, this.dom.style.position = this.fixed ? "sticky" : "", this.domAfter && (this.domAfter.style.position = this.fixed ? "sticky" : "")), this.prevViewport = OO.view.viewport
      }
      syncGutters(OO) {
        let yO = this.dom.nextSibling;
        OO && (this.dom.remove(), this.domAfter && this.domAfter.remove());
        let EO = kO.D.iter(this.view.state.facet(dn), this.view.viewport.from),
          LO = [],
          zO = this.gutters.map((OO => new Dn(OO, this.view.viewport, -this.view.documentPadding.top)));
        for (let kO of this.view.viewportLineBlocks)
          if (LO.length && (LO = []), Array.isArray(kO.type)) {
            let OO = !0;
            for (let yO of kO.type)
              if (yO.type == jO.Text && OO) {
                bn(EO, LO, yO.from);
                for (let OO of zO) OO.line(this.view, yO, LO);
                OO = !1
              } else if (yO.widget)
              for (let OO of zO) OO.widget(this.view, yO)
          } else if (kO.type == jO.Text) {
          bn(EO, LO, kO.from);
          for (let OO of zO) OO.line(this.view, kO, LO)
        } else if (kO.widget)
          for (let OO of zO) OO.widget(this.view, kO);
        for (let kO of zO) kO.finish();
        OO && (this.view.scrollDOM.insertBefore(this.dom, yO), this.domAfter && this.view.scrollDOM.appendChild(this.domAfter))
      }
      updateGutters(OO) {
        let yO = OO.startState.facet(Qn),
          EO = OO.state.facet(Qn),
          LO = OO.docChanged || OO.heightChanged || OO.viewportChanged || !kO.D.eq(OO.startState.facet(dn), OO.state.facet(dn), OO.view.viewport.from, OO.view.viewport.to);
        if (yO == EO)
          for (let kO of this.gutters) kO.update(OO) && (LO = !0);
        else {
          LO = !0;
          let kO = [];
          for (let LO of EO) {
            let EO = yO.indexOf(LO);
            EO < 0 ? kO.push(new Un(this.view, LO)) : (this.gutters[EO].update(OO), kO.push(this.gutters[EO]))
          }
          for (let OO of this.gutters) OO.dom.remove(), kO.indexOf(OO) < 0 && OO.destroy();
          for (let OO of kO) "after" == OO.config.side ? this.getDOMAfter().appendChild(OO.dom) : this.dom.appendChild(OO.dom);
          this.gutters = kO
        }
        return LO
      }
      destroy() {
        for (let OO of this.gutters) OO.destroy();
        this.dom.remove(), this.domAfter && this.domAfter.remove()
      }
    }, {
      provide: OO => vL.scrollMargins.of((yO => {
        let EO = yO.plugin(OO);
        if (!EO || 0 == EO.gutters.length || !EO.fixed) return null;
        let kO = EO.dom.offsetWidth * yO.scaleX,
          LO = EO.domAfter ? EO.domAfter.offsetWidth * yO.scaleX : 0;
        return yO.textDirection == Hy.LTR ? {
          left: kO,
          right: LO
        } : {
          right: kO,
          left: LO
        }
      }))
    });

    function wn(OO) {
      return Array.isArray(OO) ? OO : [OO]
    }

    function bn(OO, yO, EO) {
      for (; OO.value && OO.from <= EO;) OO.from == EO && yO.push(OO.value), OO.next()
    }
    class Dn {
      constructor(OO, yO, EO) {
        this.gutter = OO, this.height = EO, this.i = 0, this.cursor = kO.D.iter(OO.markers, yO.from)
      }
      addElement(OO, yO, EO) {
        let {
          gutter: kO
        } = this, LO = (yO.top - this.height) / OO.scaleY, zO = yO.height / OO.scaleY;
        if (this.i == kO.elements.length) {
          let yO = new Rn(OO, zO, LO, EO);
          kO.elements.push(yO), kO.dom.appendChild(yO.dom)
        } else kO.elements[this.i].update(OO, zO, LO, EO);
        this.height = yO.bottom, this.i++
      }
      line(OO, yO, EO) {
        let kO = [];
        bn(this.cursor, kO, yO.from), EO.length && (kO = kO.concat(EO));
        let LO = this.gutter.config.lineMarker(OO, yO, kO);
        LO && kO.unshift(LO);
        let zO = this.gutter;
        (0 != kO.length || zO.config.renderEmptyElements) && this.addElement(OO, yO, kO)
      }
      widget(OO, yO) {
        let EO = this.gutter.config.widgetMarker(OO, yO.widget, yO),
          kO = EO ? [EO] : null;
        for (let LO of OO.state.facet(Bn)) {
          let EO = LO(OO, yO.widget, yO);
          EO && (kO || (kO = [])).push(EO)
        }
        kO && this.addElement(OO, yO, kO)
      }
      finish() {
        let OO = this.gutter;
        for (; OO.elements.length > this.i;) {
          let yO = OO.elements.pop();
          OO.dom.removeChild(yO.dom), yO.destroy()
        }
      }
    }
    class Un {
      constructor(OO, yO) {
        this.view = OO, this.config = yO, this.elements = [], this.spacer = null, this.dom = document.createElement("div"), this.dom.className = "cm-gutter" + (this.config.class ? " " + this.config.class : "");
        for (let EO in yO.domEventHandlers) this.dom.addEventListener(EO, (kO => {
          let LO, zO = kO.target;
          if (zO != this.dom && this.dom.contains(zO)) {
            for (; zO.parentNode != this.dom;) zO = zO.parentNode;
            let OO = zO.getBoundingClientRect();
            LO = (OO.top + OO.bottom) / 2
          } else LO = kO.clientY;
          let nO = OO.lineBlockAtHeight(LO - OO.documentTop);
          yO.domEventHandlers[EO](OO, nO, kO) && kO.preventDefault()
        }));
        this.markers = wn(yO.markers(OO)), yO.initialSpacer && (this.spacer = new Rn(OO, 0, 0, [yO.initialSpacer(OO)]), this.dom.appendChild(this.spacer.dom), this.spacer.dom.style.cssText += "visibility: hidden; pointer-events: none")
      }
      update(OO) {
        let yO = this.markers;
        if (this.markers = wn(this.config.markers(OO.view)), this.spacer && this.config.updateSpacer) {
          let yO = this.config.updateSpacer(this.spacer.markers[0], OO);
          yO != this.spacer.markers[0] && this.spacer.update(OO.view, 0, 0, [yO])
        }
        let EO = OO.view.viewport;
        return !kO.D.eq(this.markers, yO, EO.from, EO.to) || !!this.config.lineMarkerChange && this.config.lineMarkerChange(OO)
      }
      destroy() {
        for (let OO of this.elements) OO.destroy()
      }
    }
    class Rn {
      constructor(OO, yO, EO, kO) {
        this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(OO, yO, EO, kO)
      }
      update(OO, yO, EO, kO) {
        this.height != yO && (this.height = yO, this.dom.style.height = yO + "px"), this.above != EO && (this.dom.style.marginTop = (this.above = EO) ? EO + "px" : ""),
          function(OO, yO) {
            if (OO.length != yO.length) return !1;
            for (let EO = 0; EO < OO.length; EO++)
              if (!OO[EO].compare(yO[EO])) return !1;
            return !0
          }(this.markers, kO) || this.setMarkers(OO, kO)
      }
      setMarkers(OO, yO) {
        let EO = "cm-gutterElement",
          kO = this.dom.firstChild;
        for (let LO = 0, zO = 0;;) {
          let nO = zO,
            dO = LO < yO.length ? yO[LO++] : null,
            BO = !1;
          if (dO) {
            let OO = dO.elementClass;
            OO && (EO += " " + OO);
            for (let yO = zO; yO < this.markers.length; yO++)
              if (this.markers[yO].compare(dO)) {
                nO = yO, BO = !0;
                break
              }
          } else nO = this.markers.length;
          for (; zO < nO;) {
            let OO = this.markers[zO++];
            if (OO.toDOM) {
              OO.destroy(kO);
              let yO = kO.nextSibling;
              kO.remove(), kO = yO
            }
          }
          if (!dO) break;
          dO.toDOM && (BO ? kO = kO.nextSibling : this.dom.insertBefore(dO.toDOM(OO), kO)), BO && zO++
        }
        this.dom.className = EO, this.markers = yO
      }
      destroy() {
        this.setMarkers(null, [])
      }
    }
    const Kn = kO.s.define(),
      cn = kO.s.define(),
      Fn = kO.s.define({
        combine: OO => (0, kO.ab)(OO, {
          formatNumber: String,
          domEventHandlers: {}
        }, {
          domEventHandlers(OO, yO) {
            let EO = Object.assign({}, OO);
            for (let kO in yO) {
              let OO = EO[kO],
                LO = yO[kO];
              EO[kO] = OO ? (yO, EO, kO) => OO(yO, EO, kO) || LO(yO, EO, kO) : LO
            }
            return EO
          }
        })
      });
    class fn extends nn {
      constructor(OO) {
        super(), this.number = OO
      }
      eq(OO) {
        return this.number == OO.number
      }
      toDOM() {
        return document.createTextNode(this.number)
      }
    }

    function Gn(OO, yO) {
      return OO.state.facet(Fn).formatNumber(yO, OO.state)
    }
    const Zn = Qn.compute([Fn], (OO => ({
      class: "cm-lineNumbers",
      renderEmptyElements: !1,
      markers: OO => OO.state.facet(Kn),
      lineMarker: (OO, yO, EO) => EO.some((OO => OO.toDOM)) ? null : new fn(Gn(OO, OO.state.doc.lineAt(yO.from).number)),
      widgetMarker: (OO, yO, EO) => {
        for (let kO of OO.state.facet(cn)) {
          let LO = kO(OO, yO, EO);
          if (LO) return LO
        }
        return null
      },
      lineMarkerChange: OO => OO.startState.facet(Fn) != OO.state.facet(Fn),
      initialSpacer: OO => new fn(Gn(OO, Jn(OO.state.doc.lines))),
      updateSpacer(OO, yO) {
        let EO = Gn(yO.view, Jn(yO.view.state.doc.lines));
        return EO == OO.number ? OO : new fn(EO)
      },
      domEventHandlers: OO.facet(Fn).domEventHandlers,
      side: "before"
    })));

    function vn() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Fn.of(OO), tn(), Zn]
    }

    function Jn(OO) {
      let yO = 9;
      for (; yO < OO;) yO = 10 * yO + 9;
      return yO
    }
    const pn = new class extends nn {
        constructor() {
          super(...arguments), this.elementClass = "cm-activeLineGutter"
        }
      },
      mn = dn.compute(["selection"], (OO => {
        let yO = [],
          EO = -1;
        for (let kO of OO.selection.zV) {
          let LO = OO.doc.lineAt(kO.head).from;
          LO > EO && (EO = LO, yO.push(pn.range(LO)))
        }
        return kO.D.of(yO)
      }));

    function jn() {
      return mn
    }
  },
  54462: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => kO,
      e: () => tO,
      g: () => nO,
      h: () => QO,
      i: () => HO,
      k: () => oO,
      l: () => lO,
      p: () => iO,
      t: () => gO
    });
    const kO = 1024;
    let LO = 0;
    class zO {
      constructor(OO, yO) {
        this.from = OO, this.to = yO
      }
    }
    class nO {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.id = LO++, this.perNode = !!OO.perNode, this.deserialize = OO.deserialize || (() => {
          throw new Error("This node type doesn't define a deserialize function")
        }), this.combine = OO.combine || null
      }
      add(OO) {
        if (this.perNode) throw new RangeError("Can't add per-node props to node types");
        return "function" != typeof OO && (OO = HO.match(OO)), yO => {
          let EO = OO(yO);
          return void 0 === EO ? null : [this, EO]
        }
      }
    }
    nO.closedBy = new nO({
      deserialize: OO => OO.split(" ")
    }), nO.openedBy = new nO({
      deserialize: OO => OO.split(" ")
    }), nO.group = new nO({
      deserialize: OO => OO.split(" ")
    }), nO.isolate = new nO({
      deserialize: OO => {
        if (OO && "rtl" != OO && "ltr" != OO && "auto" != OO) throw new RangeError("Invalid value for isolate: " + OO);
        return OO || "auto"
      }
    }), nO.contextHash = new nO({
      perNode: !0
    }), nO.lookAhead = new nO({
      perNode: !0
    }), nO.mounted = new nO({
      perNode: !0
    });
    class dO {
      constructor(OO, yO, EO) {
        let kO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.tree = OO, this.overlay = yO, this.parser = EO, this.bracketed = kO
      }
      static get(OO) {
        return OO && OO.props && OO.props[nO.mounted.id]
      }
    }
    const BO = Object.create(null);
    class HO {
      constructor(OO, yO, EO) {
        let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.name = OO, this.props = yO, this.id = EO, this.flags = kO
      }
      static define(OO) {
        let yO = OO.props && OO.props.length ? Object.create(null) : BO,
          EO = (OO.top ? 1 : 0) | (OO.skipped ? 2 : 0) | (OO.error ? 4 : 0) | (null == OO.name ? 8 : 0),
          kO = new HO(OO.name || "", yO, OO.id, EO);
        if (OO.props)
          for (let LO of OO.props)
            if (Array.isArray(LO) || (LO = LO(kO)), LO) {
              if (LO[0].perNode) throw new RangeError("Can't store a per-node prop on a node type");
              yO[LO[0].id] = LO[1]
            } return kO
      }
      prop(OO) {
        return this.props[OO.id]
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
      is(OO) {
        if ("string" == typeof OO) {
          if (this.name == OO) return !0;
          let yO = this.prop(nO.group);
          return !!yO && yO.indexOf(OO) > -1
        }
        return this.id == OO
      }
      static match(OO) {
        let yO = Object.create(null);
        for (let EO in OO)
          for (let kO of EO.split(" ")) yO[kO] = OO[EO];
        return OO => {
          for (let EO = OO.prop(nO.group), kO = -1; kO < (EO ? EO.length : 0); kO++) {
            let LO = yO[kO < 0 ? OO.name : EO[kO]];
            if (LO) return LO
          }
        }
      }
    }
    HO.none = new HO("", Object.create(null), 0, 8);
    class QO {
      constructor(OO) {
        this.types = OO;
        for (let yO = 0; yO < OO.length; yO++)
          if (OO[yO].id != yO) throw new RangeError("Node type ids should correspond to array positions when creating a node set")
      }
      extend() {
        let OO = [];
        for (var yO = arguments.length, EO = new Array(yO), kO = 0; kO < yO; kO++) EO[kO] = arguments[kO];
        for (let LO of this.types) {
          let yO = null;
          for (let OO of EO) {
            let EO = OO(LO);
            if (EO) {
              yO || (yO = Object.assign({}, LO.props));
              let OO = EO[1],
                kO = EO[0];
              kO.combine && kO.id in yO && (OO = kO.combine(yO[kO.id], OO)), yO[kO.id] = OO
            }
          }
          OO.push(yO ? new HO(LO.name, yO, LO.id, LO.flags) : LO)
        }
        return new QO(OO)
      }
    }
    const hO = new WeakMap,
      VO = new WeakMap;
    var tO;
    ! function(OO) {
      OO[OO.ExcludeBuffers = 1] = "ExcludeBuffers", OO[OO.IncludeAnonymous = 2] = "IncludeAnonymous", OO[OO.IgnoreMounts = 4] = "IgnoreMounts", OO[OO.IgnoreOverlays = 8] = "IgnoreOverlays", OO[OO.EnterBracketed = 16] = "EnterBracketed"
    }(tO || (tO = {}));
    class gO {
      constructor(OO, yO, EO, kO, LO) {
        if (this.type = OO, this.children = yO, this.positions = EO, this.length = kO, this.props = null, LO && LO.length) {
          this.props = Object.create(null);
          for (let [OO, yO] of LO) this.props["number" == typeof OO ? OO : OO.id] = yO
        }
      }
      toString() {
        let OO = dO.get(this);
        if (OO && !OO.overlay) return OO.tree.toString();
        let yO = "";
        for (let EO of this.children) {
          let OO = EO.toString();
          OO && (yO && (yO += ","), yO += OO)
        }
        return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (yO.length ? "(" + yO + ")" : "") : yO
      }
      cursor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return new JO(this.topNode, OO)
      }
      cursorAt(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          EO = hO.get(this) || this.topNode,
          kO = new JO(EO);
        return kO.moveTo(OO, yO), hO.set(this, kO._tree), kO
      }
      get topNode() {
        return new KO(this, 0, 0, null)
      }
      resolve(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          EO = UO(hO.get(this) || this.topNode, OO, yO, !1);
        return hO.set(this, EO), EO
      }
      resolveInner(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          EO = UO(VO.get(this) || this.topNode, OO, yO, !0);
        return VO.set(this, EO), EO
      }
      resolveStack(OO) {
        return function(OO, yO, EO) {
          let kO = OO.resolveInner(yO, EO),
            LO = null;
          for (let zO = kO instanceof KO ? kO : kO.context.parent; zO; zO = zO.parent)
            if (zO.index < 0) {
              let OO = zO.parent;
              (LO || (LO = [kO])).push(OO.resolve(yO, EO)), zO = OO
            } else {
              let OO = dO.get(zO.tree);
              if (OO && OO.overlay && OO.overlay[0].from <= yO && OO.overlay[OO.overlay.length - 1].to >= yO) {
                let nO = new KO(OO.tree, OO.overlay[0].from + zO.from, -1, zO);
                (LO || (LO = [kO])).push(UO(nO, yO, EO, !1))
              }
            } return LO ? ZO(LO) : kO
        }(this, OO, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0)
      }
      iterate(OO) {
        let {
          enter: yO,
          leave: EO,
          from: kO = 0,
          to: LO = this.length
        } = OO, zO = OO.mode || 0, nO = (zO & tO.IncludeAnonymous) > 0;
        for (let dO = this.cursor(zO | tO.IncludeAnonymous);;) {
          let OO = !1;
          if (dO.from <= LO && dO.to >= kO && (!nO && dO.type.isAnonymous || !1 !== yO(dO))) {
            if (dO.firstChild()) continue;
            OO = !0
          }
          for (; OO && EO && (nO || !dO.type.isAnonymous) && EO(dO), !dO.nextSibling();) {
            if (!dO.parent()) return;
            OO = !0
          }
        }
      }
      prop(OO) {
        return OO.perNode ? this.props ? this.props[OO.id] : void 0 : this.type.prop(OO)
      }
      get propValues() {
        let OO = [];
        if (this.props)
          for (let yO in this.props) OO.push([+yO, this.props[yO]]);
        return OO
      }
      balance() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return this.children.length <= 8 ? this : sO(HO.none, this.children, this.positions, 0, this.children.length, 0, this.length, ((OO, yO, EO) => new gO(this.type, OO, yO, EO, this.propValues)), OO.makeTree || ((OO, yO, EO) => new gO(HO.none, OO, yO, EO)))
      }
      static build(OO) {
        return function(OO) {
          var yO;
          let {
            buffer: EO,
            nodeSet: LO,
            maxBufferLength: zO = kO,
            reused: dO = [],
            minRepeatType: BO = LO.types.length
          } = OO, HO = Array.isArray(EO) ? new wO(EO, EO.length) : EO, QO = LO.types, hO = 0, VO = 0;

          function tO(OO, yO, EO, kO, nO, gO) {
            let {
              id: wO,
              start: fO,
              end: GO,
              size: ZO
            } = HO, vO = VO, JO = hO;
            if (ZO < 0) {
              if (HO.next(), -1 == ZO) {
                let yO = dO[wO];
                return EO.push(yO), void kO.push(fO - OO)
              }
              if (-3 == ZO) return void(hO = wO);
              if (-4 == ZO) return void(VO = wO);
              throw new RangeError(`Unrecognized record size: ${ZO}`)
            }
            let pO, mO, jO = QO[wO],
              oO = fO - OO;
            if (GO - fO <= zO && (mO = cO(HO.pos - yO, nO))) {
              let yO = new Uint16Array(mO.size - mO.skip),
                EO = HO.pos - mO.size,
                kO = yO.length;
              for (; HO.pos > EO;) kO = FO(mO.start, yO, kO);
              pO = new bO(yO, GO - mO.start, LO), oO = mO.start - OO
            } else {
              let OO = HO.pos - ZO;
              HO.next();
              let yO = [],
                EO = [],
                kO = wO >= BO ? wO : -1,
                LO = 0,
                nO = GO;
              for (; HO.pos > OO;) kO >= 0 && HO.id == kO && HO.size >= 0 ? (HO.end <= nO - zO && (RO(yO, EO, fO, LO, HO.end, nO, kO, vO, JO), LO = yO.length, nO = HO.end), HO.next()) : gO > 2500 ? DO(fO, OO, yO, EO) : tO(fO, OO, yO, EO, kO, gO + 1);
              if (kO >= 0 && LO > 0 && LO < yO.length && RO(yO, EO, fO, LO, fO, nO, kO, vO, JO), yO.reverse(), EO.reverse(), kO > -1 && LO > 0) {
                let OO = UO(jO, JO);
                pO = sO(jO, yO, EO, 0, yO.length, 0, GO - fO, OO, OO)
              } else pO = KO(jO, yO, EO, GO - fO, vO - GO, JO)
            }
            EO.push(pO), kO.push(oO)
          }

          function DO(OO, yO, EO, kO) {
            let nO = [],
              dO = 0,
              BO = -1;
            for (; HO.pos > yO;) {
              let {
                id: OO,
                start: yO,
                end: EO,
                size: kO
              } = HO;
              if (kO > 4) HO.next();
              else {
                if (BO > -1 && yO < BO) break;
                BO < 0 && (BO = EO - zO), nO.push(OO, yO, EO), dO++, HO.next()
              }
            }
            if (dO) {
              let yO = new Uint16Array(4 * dO),
                zO = nO[nO.length - 2];
              for (let OO = nO.length - 3, EO = 0; OO >= 0; OO -= 3) yO[EO++] = nO[OO], yO[EO++] = nO[OO + 1] - zO, yO[EO++] = nO[OO + 2] - zO, yO[EO++] = EO;
              EO.push(new bO(yO, nO[2] - zO, LO)), kO.push(zO - OO)
            }
          }

          function UO(OO, yO) {
            return (EO, kO, LO) => {
              let zO, dO, BO = 0,
                HO = EO.length - 1;
              if (HO >= 0 && (zO = EO[HO]) instanceof gO) {
                if (!HO && zO.type == OO && zO.length == LO) return zO;
                (dO = zO.prop(nO.lookAhead)) && (BO = kO[HO] + zO.length + dO)
              }
              return KO(OO, EO, kO, LO, BO, yO)
            }
          }

          function RO(OO, yO, EO, kO, zO, nO, dO, BO, HO) {
            let QO = [],
              hO = [];
            for (; OO.length > kO;) QO.push(OO.pop()), hO.push(yO.pop() + EO - zO);
            OO.push(KO(LO.types[dO], QO, hO, nO - zO, BO - nO, HO)), yO.push(zO - EO)
          }

          function KO(OO, yO, EO, kO, LO, zO, dO) {
            if (zO) {
              let OO = [nO.contextHash, zO];
              dO = dO ? [OO].concat(dO) : [OO]
            }
            if (LO > 25) {
              let OO = [nO.lookAhead, LO];
              dO = dO ? [OO].concat(dO) : [OO]
            }
            return new gO(OO, yO, EO, kO, dO)
          }

          function cO(OO, yO) {
            let EO = HO.fork(),
              kO = 0,
              LO = 0,
              nO = 0,
              dO = EO.end - zO,
              QO = {
                size: 0,
                start: 0,
                skip: 0
              };
            OO: for (let zO = EO.pos - OO; EO.pos > zO;) {
              let OO = EO.size;
              if (EO.id == yO && OO >= 0) {
                QO.size = kO, QO.start = LO, QO.skip = nO, nO += 4, kO += 4, EO.next();
                continue
              }
              let HO = EO.pos - OO;
              if (OO < 0 || HO < zO || EO.start < dO) break;
              let hO = EO.id >= BO ? 4 : 0,
                VO = EO.start;
              for (EO.next(); EO.pos > HO;) {
                if (EO.size < 0) {
                  if (-3 != EO.size && -4 != EO.size) break OO;
                  hO += 4
                } else EO.id >= BO && (hO += 4);
                EO.next()
              }
              LO = VO, kO += OO, nO += hO
            }
            return (yO < 0 || kO == OO) && (QO.size = kO, QO.start = LO, QO.skip = nO), QO.size > 4 ? QO : void 0
          }

          function FO(OO, yO, EO) {
            let {
              id: kO,
              start: LO,
              end: zO,
              size: nO
            } = HO;
            if (HO.next(), nO >= 0 && kO < BO) {
              let dO = EO;
              if (nO > 4) {
                let kO = HO.pos - (nO - 4);
                for (; HO.pos > kO;) EO = FO(OO, yO, EO)
              }
              yO[--EO] = dO, yO[--EO] = zO - OO, yO[--EO] = LO - OO, yO[--EO] = kO
            } else - 3 == nO ? hO = kO : -4 == nO && (VO = kO);
            return EO
          }
          let fO = [],
            GO = [];
          for (; HO.pos > 0;) tO(OO.start || 0, OO.bufferStart || 0, fO, GO, -1, 0);
          let ZO = null !== (yO = OO.length) && void 0 !== yO ? yO : fO.length ? GO[0] + fO[0].length : 0;
          return new gO(QO[OO.topID], fO.reverse(), GO.reverse(), ZO)
        }(OO)
      }
    }
    gO.empty = new gO(HO.none, [], [], 0);
    class wO {
      constructor(OO, yO) {
        this.buffer = OO, this.index = yO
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
        return new wO(this.buffer, this.index)
      }
    }
    class bO {
      constructor(OO, yO, EO) {
        this.buffer = OO, this.length = yO, this.set = EO
      }
      get type() {
        return HO.none
      }
      toString() {
        let OO = [];
        for (let yO = 0; yO < this.buffer.length;) OO.push(this.childString(yO)), yO = this.buffer[yO + 3];
        return OO.join(",")
      }
      childString(OO) {
        let yO = this.buffer[OO],
          EO = this.buffer[OO + 3],
          kO = this.set.types[yO],
          LO = kO.name;
        if (/\W/.test(LO) && !kO.isError && (LO = JSON.stringify(LO)), EO == (OO += 4)) return LO;
        let zO = [];
        for (; OO < EO;) zO.push(this.childString(OO)), OO = this.buffer[OO + 3];
        return LO + "(" + zO.join(",") + ")"
      }
      findChild(OO, yO, EO, kO, LO) {
        let {
          buffer: zO
        } = this, nO = -1;
        for (let dO = OO; dO != yO && !(DO(LO, kO, zO[dO + 1], zO[dO + 2]) && (nO = dO, EO > 0)); dO = zO[dO + 3]);
        return nO
      }
      slice(OO, yO, EO) {
        let kO = this.buffer,
          LO = new Uint16Array(yO - OO),
          zO = 0;
        for (let nO = OO, dO = 0; nO < yO;) {
          LO[dO++] = kO[nO++], LO[dO++] = kO[nO++] - EO;
          let yO = LO[dO++] = kO[nO++] - EO;
          LO[dO++] = kO[nO++] - OO, zO = Math.max(zO, yO)
        }
        return new bO(LO, zO, this.set)
      }
    }

    function DO(OO, yO, EO, kO) {
      switch (OO) {
        case -2:
          return EO < yO;
        case -1:
          return kO >= yO && EO < yO;
        case 0:
          return EO < yO && kO > yO;
        case 1:
          return EO <= yO && kO > yO;
        case 2:
          return kO > yO;
        case 4:
          return !0
      }
    }

    function UO(OO, yO, EO, kO) {
      for (var LO; OO.from == OO.to || (EO < 1 ? OO.from >= yO : OO.from > yO) || (EO > -1 ? OO.to <= yO : OO.to < yO);) {
        let yO = !kO && OO instanceof KO && OO.index < 0 ? null : OO.parent;
        if (!yO) return OO;
        OO = yO
      }
      let zO = kO ? 0 : tO.IgnoreOverlays;
      if (kO)
        for (let nO = OO, dO = nO.parent; dO; nO = dO, dO = nO.parent) nO instanceof KO && nO.index < 0 && (null === (LO = dO.enter(yO, EO, zO)) || void 0 === LO ? void 0 : LO.from) != nO.from && (OO = dO);
      for (;;) {
        let kO = OO.enter(yO, EO, zO);
        if (!kO) return OO;
        OO = kO
      }
    }
    class RO {
      cursor() {
        return new JO(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)
      }
      getChild(OO) {
        let yO = cO(this, OO, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null);
        return yO.length ? yO[0] : null
      }
      getChildren(OO) {
        return cO(this, OO, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
      }
      resolve(OO) {
        return UO(this, OO, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !1)
      }
      resolveInner(OO) {
        return UO(this, OO, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !0)
      }
      matchContext(OO) {
        return FO(this.parent, OO)
      }
      enterUnfinishedNodesBefore(OO) {
        let yO = this.childBefore(OO),
          EO = this;
        for (; yO;) {
          let OO = yO.lastChild;
          if (!OO || OO.to != yO.to) break;
          OO.type.isError && OO.from == OO.to ? (EO = yO, yO = OO.prevSibling) : yO = OO
        }
        return EO
      }
      get node() {
        return this
      }
      get next() {
        return this.parent
      }
    }
    class KO extends RO {
      constructor(OO, yO, EO, kO) {
        super(), this._tree = OO, this.from = yO, this.index = EO, this._parent = kO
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
      nextChild(OO, yO, EO, kO) {
        let LO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        for (let zO = this;;) {
          for (let {
              children: nO,
              positions: BO
            } = zO._tree, HO = yO > 0 ? nO.length : -1; OO != HO; OO += yO) {
            let HO, QO = nO[OO],
              hO = BO[OO] + zO.from;
            if (LO & tO.EnterBracketed && QO instanceof gO && (HO = dO.get(QO)) && !HO.overlay && HO.bracketed && EO >= hO && EO <= hO + QO.length || DO(kO, EO, hO, hO + QO.length))
              if (QO instanceof bO) {
                if (LO & tO.ExcludeBuffers) continue;
                let nO = QO.findChild(0, QO.buffer.length, yO, EO - hO, kO);
                if (nO > -1) return new GO(new fO(zO, QO, OO, hO), null, nO)
              } else if (LO & tO.IncludeAnonymous || !QO.type.isAnonymous || pO(QO)) {
              let nO;
              if (!(LO & tO.IgnoreMounts) && (nO = dO.get(QO)) && !nO.overlay) return new KO(nO.tree, hO, OO, zO);
              let BO = new KO(QO, hO, OO, zO);
              return LO & tO.IncludeAnonymous || !BO.type.isAnonymous ? BO : BO.nextChild(yO < 0 ? QO.children.length - 1 : 0, yO, EO, kO, LO)
            }
          }
          if (LO & tO.IncludeAnonymous || !zO.type.isAnonymous) return null;
          if (OO = zO.index >= 0 ? zO.index + yO : yO < 0 ? -1 : zO._parent._tree.children.length, zO = zO._parent, !zO) return null
        }
      }
      get firstChild() {
        return this.nextChild(0, 1, 0, 4)
      }
      get lastChild() {
        return this.nextChild(this._tree.children.length - 1, -1, 0, 4)
      }
      childAfter(OO) {
        return this.nextChild(0, 1, OO, 2)
      }
      childBefore(OO) {
        return this.nextChild(this._tree.children.length - 1, -1, OO, -2)
      }
      prop(OO) {
        return this._tree.prop(OO)
      }
      enter(OO, yO) {
        let EO, kO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (!(kO & tO.IgnoreOverlays) && (EO = dO.get(this._tree)) && EO.overlay) {
          let LO = OO - this.from,
            zO = kO & tO.EnterBracketed && EO.bracketed;
          for (let {
              from: OO,
              to: kO
            }
            of EO.overlay)
            if ((yO > 0 || zO ? OO <= LO : OO < LO) && (yO < 0 || zO ? kO >= LO : kO > LO)) return new KO(EO.tree, EO.overlay[0].from + this.from, -1, this)
        }
        return this.nextChild(0, 1, OO, yO, kO)
      }
      nextSignificantParent() {
        let OO = this;
        for (; OO.type.isAnonymous && OO._parent;) OO = OO._parent;
        return OO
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

    function cO(OO, yO, EO, kO) {
      let LO = OO.cursor(),
        zO = [];
      if (!LO.firstChild()) return zO;
      if (null != EO)
        for (let nO = !1; !nO;)
          if (nO = LO.type.is(EO), !LO.nextSibling()) return zO;
      for (;;) {
        if (null != kO && LO.type.is(kO)) return zO;
        if (LO.type.is(yO) && zO.push(LO.node), !LO.nextSibling()) return null == kO ? zO : []
      }
    }

    function FO(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : yO.length - 1;
      for (let kO = OO; EO >= 0; kO = kO.parent) {
        if (!kO) return !1;
        if (!kO.type.isAnonymous) {
          if (yO[EO] && yO[EO] != kO.name) return !1;
          EO--
        }
      }
      return !0
    }
    class fO {
      constructor(OO, yO, EO, kO) {
        this.parent = OO, this.buffer = yO, this.index = EO, this.start = kO
      }
    }
    class GO extends RO {
      get name() {
        return this.type.name
      }
      get from() {
        return this.context.start + this.context.buffer.buffer[this.index + 1]
      }
      get to() {
        return this.context.start + this.context.buffer.buffer[this.index + 2]
      }
      constructor(OO, yO, EO) {
        super(), this.context = OO, this._parent = yO, this.index = EO, this.type = OO.buffer.set.types[OO.buffer.buffer[EO]]
      }
      child(OO, yO, EO) {
        let {
          buffer: kO
        } = this.context, LO = kO.findChild(this.index + 4, kO.buffer[this.index + 3], OO, yO - this.context.start, EO);
        return LO < 0 ? null : new GO(this.context, this, LO)
      }
      get firstChild() {
        return this.child(1, 0, 4)
      }
      get lastChild() {
        return this.child(-1, 0, 4)
      }
      childAfter(OO) {
        return this.child(1, OO, 2)
      }
      childBefore(OO) {
        return this.child(-1, OO, -2)
      }
      prop(OO) {
        return this.type.prop(OO)
      }
      enter(OO, yO) {
        if ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0) & tO.ExcludeBuffers) return null;
        let {
          buffer: EO
        } = this.context, kO = EO.findChild(this.index + 4, EO.buffer[this.index + 3], yO > 0 ? 1 : -1, OO - this.context.start, yO);
        return kO < 0 ? null : new GO(this.context, this, kO)
      }
      get parent() {
        return this._parent || this.context.parent.nextSignificantParent()
      }
      externalSibling(OO) {
        return this._parent ? null : this.context.parent.nextChild(this.context.index + OO, OO, 0, 4)
      }
      get nextSibling() {
        let {
          buffer: OO
        } = this.context, yO = OO.buffer[this.index + 3];
        return yO < (this._parent ? OO.buffer[this._parent.index + 3] : OO.buffer.length) ? new GO(this.context, this._parent, yO) : this.externalSibling(1)
      }
      get prevSibling() {
        let {
          buffer: OO
        } = this.context, yO = this._parent ? this._parent.index + 4 : 0;
        return this.index == yO ? this.externalSibling(-1) : new GO(this.context, this._parent, OO.findChild(yO, this.index, -1, 0, 4))
      }
      get tree() {
        return null
      }
      toTree() {
        let OO = [],
          yO = [],
          {
            buffer: EO
          } = this.context,
          kO = this.index + 4,
          LO = EO.buffer[this.index + 3];
        if (LO > kO) {
          let zO = EO.buffer[this.index + 1];
          OO.push(EO.slice(kO, LO, zO)), yO.push(0)
        }
        return new gO(this.type, OO, yO, this.to - this.from)
      }
      toString() {
        return this.context.buffer.childString(this.index)
      }
    }

    function ZO(OO) {
      if (!OO.length) return null;
      let yO = 0,
        EO = OO[0];
      for (let zO = 1; zO < OO.length; zO++) {
        let kO = OO[zO];
        (kO.from > EO.from || kO.to < EO.to) && (EO = kO, yO = zO)
      }
      let kO = EO instanceof KO && EO.index < 0 ? null : EO.parent,
        LO = OO.slice();
      return kO ? LO[yO] = kO : LO.splice(yO, 1), new vO(LO, EO)
    }
    class vO {
      constructor(OO, yO) {
        this.heads = OO, this.node = yO
      }
      get next() {
        return ZO(this.heads)
      }
    }
    class JO {
      get name() {
        return this.type.name
      }
      constructor(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = yO & ~tO.EnterBracketed, OO instanceof KO) this.yieldNode(OO);
        else {
          this._tree = OO.context.parent, this.buffer = OO.context;
          for (let yO = OO._parent; yO; yO = yO._parent) this.stack.unshift(yO.index);
          this.bufferNode = OO, this.yieldBuf(OO.index)
        }
      }
      yieldNode(OO) {
        return !!OO && (this._tree = OO, this.type = OO.type, this.from = OO.from, this.to = OO.to, !0)
      }
      yieldBuf(OO, yO) {
        this.index = OO;
        let {
          start: EO,
          buffer: kO
        } = this.buffer;
        return this.type = yO || kO.set.types[kO.buffer[OO]], this.from = EO + kO.buffer[OO + 1], this.to = EO + kO.buffer[OO + 2], !0
      }
      yield(OO) {
        return !!OO && (OO instanceof KO ? (this.buffer = null, this.yieldNode(OO)) : (this.buffer = OO.context, this.yieldBuf(OO.index, OO.type)))
      }
      toString() {
        return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString()
      }
      enterChild(OO, yO, EO) {
        if (!this.buffer) return this.yield(this._tree.nextChild(OO < 0 ? this._tree._tree.children.length - 1 : 0, OO, yO, EO, this.mode));
        let {
          buffer: kO
        } = this.buffer, LO = kO.findChild(this.index + 4, kO.buffer[this.index + 3], OO, yO - this.buffer.start, EO);
        return !(LO < 0) && (this.stack.push(this.index), this.yieldBuf(LO))
      }
      firstChild() {
        return this.enterChild(1, 0, 4)
      }
      lastChild() {
        return this.enterChild(-1, 0, 4)
      }
      childAfter(OO) {
        return this.enterChild(1, OO, 2)
      }
      childBefore(OO) {
        return this.enterChild(-1, OO, -2)
      }
      enter(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.mode;
        return this.buffer ? !(EO & tO.ExcludeBuffers) && this.enterChild(1, OO, yO) : this.yield(this._tree.enter(OO, yO, EO))
      }
      parent() {
        if (!this.buffer) return this.yieldNode(this.mode & tO.IncludeAnonymous ? this._tree._parent : this._tree.parent);
        if (this.stack.length) return this.yieldBuf(this.stack.pop());
        let OO = this.mode & tO.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
        return this.buffer = null, this.yieldNode(OO)
      }
      sibling(OO) {
        if (!this.buffer) return !!this._tree._parent && this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + OO, OO, 0, 4, this.mode));
        let {
          buffer: yO
        } = this.buffer, EO = this.stack.length - 1;
        if (OO < 0) {
          let OO = EO < 0 ? 0 : this.stack[EO] + 4;
          if (this.index != OO) return this.yieldBuf(yO.findChild(OO, this.index, -1, 0, 4))
        } else {
          let OO = yO.buffer[this.index + 3];
          if (OO < (EO < 0 ? yO.buffer.length : yO.buffer[this.stack[EO] + 3])) return this.yieldBuf(OO)
        }
        return EO < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + OO, OO, 0, 4, this.mode))
      }
      nextSibling() {
        return this.sibling(1)
      }
      prevSibling() {
        return this.sibling(-1)
      }
      atLastNode(OO) {
        let yO, EO, {
          buffer: kO
        } = this;
        if (kO) {
          if (OO > 0) {
            if (this.index < kO.buffer.buffer.length) return !1
          } else
            for (let OO = 0; OO < this.index; OO++)
              if (kO.buffer.buffer[OO + 3] < this.index) return !1;
          ({
            index: yO,
            parent: EO
          } = kO)
        } else({
          index: yO,
          _parent: EO
        } = this._tree);
        for (; EO;
          ({
            index: yO,
            _parent: EO
          } = EO))
          if (yO > -1)
            for (let kO = yO + OO, LO = OO < 0 ? -1 : EO._tree.children.length; kO != LO; kO += OO) {
              let OO = EO._tree.children[kO];
              if (this.mode & tO.IncludeAnonymous || OO instanceof bO || !OO.type.isAnonymous || pO(OO)) return !1
            }
        return !0
      }
      move(OO, yO) {
        if (yO && this.enterChild(OO, 0, 4)) return !0;
        for (;;) {
          if (this.sibling(OO)) return !0;
          if (this.atLastNode(OO) || !this.parent()) return !1
        }
      }
      next() {
        let OO = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(1, OO)
      }
      prev() {
        let OO = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(-1, OO)
      }
      moveTo(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        for (;
          (this.from == this.to || (yO < 1 ? this.from >= OO : this.from > OO) || (yO > -1 ? this.to <= OO : this.to < OO)) && this.parent(););
        for (; this.enterChild(1, OO, yO););
        return this
      }
      get node() {
        if (!this.buffer) return this._tree;
        let OO = this.bufferNode,
          yO = null,
          EO = 0;
        if (OO && OO.context == this.buffer) OO: for (let kO = this.index, LO = this.stack.length; LO >= 0;) {
          for (let zO = OO; zO; zO = zO._parent)
            if (zO.index == kO) {
              if (kO == this.index) return zO;
              yO = zO, EO = LO + 1;
              break OO
            } kO = this.stack[--LO]
        }
        for (let kO = EO; kO < this.stack.length; kO++) yO = new GO(this.buffer, yO, this.stack[kO]);
        return this.bufferNode = new GO(this.buffer, yO, this.index)
      }
      get tree() {
        return this.buffer ? null : this._tree._tree
      }
      iterate(OO, yO) {
        for (let EO = 0;;) {
          let kO = !1;
          if (this.type.isAnonymous || !1 !== OO(this)) {
            if (this.firstChild()) {
              EO++;
              continue
            }
            this.type.isAnonymous || (kO = !0)
          }
          for (;;) {
            if (kO && yO && yO(this), kO = this.type.isAnonymous, !EO) return;
            if (this.nextSibling()) break;
            this.parent(), EO--, kO = !0
          }
        }
      }
      matchContext(OO) {
        if (!this.buffer) return FO(this.node.parent, OO);
        let {
          buffer: yO
        } = this.buffer, {
          types: EO
        } = yO.set;
        for (let kO = OO.length - 1, LO = this.stack.length - 1; kO >= 0; LO--) {
          if (LO < 0) return FO(this._tree, OO, kO);
          let zO = EO[yO.buffer[this.stack[LO]]];
          if (!zO.isAnonymous) {
            if (OO[kO] && OO[kO] != zO.name) return !1;
            kO--
          }
        }
        return !0
      }
    }

    function pO(OO) {
      return OO.children.some((OO => OO instanceof bO || !OO.type.isAnonymous || pO(OO)))
    }
    const mO = new WeakMap;

    function jO(OO, yO) {
      if (!OO.isAnonymous || yO instanceof bO || yO.type != OO) return 1;
      let EO = mO.get(yO);
      if (null == EO) {
        EO = 1;
        for (let kO of yO.children) {
          if (kO.type != OO || !(kO instanceof gO)) {
            EO = 1;
            break
          }
          EO += jO(OO, kO)
        }
        mO.set(yO, EO)
      }
      return EO
    }

    function sO(OO, yO, EO, kO, LO, zO, nO, dO, BO) {
      let HO = 0;
      for (let tO = kO; tO < LO; tO++) HO += jO(OO, yO[tO]);
      let QO = Math.ceil(1.5 * HO / 8),
        hO = [],
        VO = [];
      return function yO(EO, kO, LO, nO, dO) {
        for (let HO = LO; HO < nO;) {
          let LO = HO,
            tO = kO[HO],
            gO = jO(OO, EO[HO]);
          for (HO++; HO < nO; HO++) {
            let yO = jO(OO, EO[HO]);
            if (gO + yO >= QO) break;
            gO += yO
          }
          if (HO == LO + 1) {
            if (gO > QO) {
              let OO = EO[LO];
              yO(OO.children, OO.positions, 0, OO.children.length, kO[LO] + dO);
              continue
            }
            hO.push(EO[LO])
          } else {
            let yO = kO[HO - 1] + EO[HO - 1].length - tO;
            hO.push(sO(OO, EO, kO, LO, HO, tO, yO, null, BO))
          }
          VO.push(tO + dO - zO)
        }
      }(yO, EO, kO, LO, 0), (dO || BO)(hO, VO, nO)
    }
    class oO {
      constructor() {
        this.map = new WeakMap
      }
      setBuffer(OO, yO, EO) {
        let kO = this.map.get(OO);
        kO || this.map.set(OO, kO = new Map), kO.set(yO, EO)
      }
      getBuffer(OO, yO) {
        let EO = this.map.get(OO);
        return EO && EO.get(yO)
      }
      set(OO, yO) {
        OO instanceof GO ? this.setBuffer(OO.context.buffer, OO.index, yO) : OO instanceof KO && this.map.set(OO.tree, yO)
      }
      get(OO) {
        return OO instanceof GO ? this.getBuffer(OO.context.buffer, OO.index) : OO instanceof KO ? this.map.get(OO.tree) : void 0
      }
      cursorSet(OO, yO) {
        OO.buffer ? this.setBuffer(OO.buffer.buffer, OO.index, yO) : this.map.set(OO.tree, yO)
      }
      cursorGet(OO) {
        return OO.buffer ? this.getBuffer(OO.buffer.buffer, OO.index) : this.map.get(OO.tree)
      }
    }
    class iO {
      constructor(OO, yO, EO, kO) {
        let LO = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          zO = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.from = OO, this.to = yO, this.tree = EO, this.offset = kO, this.open = (LO ? 1 : 0) | (zO ? 2 : 0)
      }
      get openStart() {
        return (1 & this.open) > 0
      }
      get openEnd() {
        return (2 & this.open) > 0
      }
      static addTree(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          EO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          kO = [new iO(0, OO.length, OO, 0, !1, EO)];
        for (let LO of yO) LO.to > OO.length && kO.push(LO);
        return kO
      }
      static applyChanges(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
        if (!yO.length) return OO;
        let kO = [],
          LO = 1,
          zO = OO.length ? OO[0] : null;
        for (let nO = 0, dO = 0, BO = 0;; nO++) {
          let HO = nO < yO.length ? yO[nO] : null,
            QO = HO ? HO.fromA : 1e9;
          if (QO - dO >= EO)
            for (; zO && zO.from < QO;) {
              let yO = zO;
              if (dO >= yO.from || QO <= yO.to || BO) {
                let OO = Math.max(yO.from, dO) - BO,
                  EO = Math.min(yO.to, QO) - BO;
                yO = OO >= EO ? null : new iO(OO, EO, yO.tree, yO.offset + BO, nO > 0, !!HO)
              }
              if (yO && kO.push(yO), zO.to > QO) break;
              zO = LO < OO.length ? OO[LO++] : null
            }
          if (!HO) break;
          dO = HO.toA, BO = HO.toA - HO.toB
        }
        return kO
      }
    }
    class lO {
      startParse(OO, yO, EO) {
        return "string" == typeof OO && (OO = new TO(OO)), EO = EO ? EO.length ? EO.map((OO => new zO(OO.from, OO.to))) : [new zO(0, 0)] : [new zO(0, OO.length)], this.createParse(OO, yO || [], EO)
      }
      parse(OO, yO, EO) {
        let kO = this.startParse(OO, yO, EO);
        for (;;) {
          let OO = kO.advance();
          if (OO) return OO
        }
      }
    }
    class TO {
      constructor(OO) {
        this.string = OO
      }
      get length() {
        return this.string.length
      }
      chunk(OO) {
        return this.string.slice(OO)
      }
      get lineChunks() {
        return !1
      }
      read(OO, yO) {
        return this.string.slice(OO, yO)
      }
    }
    new nO({
      perNode: !0
    })
  },
  54469: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => VO,
      h: () => BO,
      k: () => hO,
      o: () => mO
    });
    var kO = EO(54462);
    let LO = 0;
    class zO {
      constructor(OO, yO, EO, kO) {
        this.name = OO, this.set = yO, this.base = EO, this.modified = kO, this.id = LO++
      }
      toString() {
        let {
          name: OO
        } = this;
        for (let yO of this.modified) yO.name && (OO = `${yO.name}(${OO})`);
        return OO
      }
      static define(OO, yO) {
        let EO = "string" == typeof OO ? OO : "?";
        if (OO instanceof zO && (yO = OO), null === yO || void 0 === yO ? void 0 : yO.base) throw new Error("Can not derive from a modified tag");
        let kO = new zO(EO, [], null, []);
        if (kO.set.push(kO), yO)
          for (let LO of yO.set) kO.set.push(LO);
        return kO
      }
      static defineModifier(OO) {
        let yO = new dO(OO);
        return OO => OO.modified.indexOf(yO) > -1 ? OO : dO.get(OO.base || OO, OO.modified.concat(yO).sort(((OO, yO) => OO.id - yO.id)))
      }
    }
    let nO = 0;
    class dO {
      constructor(OO) {
        this.name = OO, this.instances = [], this.id = nO++
      }
      static get(OO, yO) {
        if (!yO.length) return OO;
        let EO = yO[0].instances.find((EO => {
          return EO.base == OO && (kO = yO, LO = EO.modified, kO.length == LO.length && kO.every(((OO, yO) => OO == LO[yO])));
          var kO, LO
        }));
        if (EO) return EO;
        let kO = [],
          LO = new zO(OO.name, kO, OO, yO);
        for (let zO of yO) zO.instances.push(LO);
        let nO = function(OO) {
          let yO = [
            []
          ];
          for (let EO = 0; EO < OO.length; EO++)
            for (let kO = 0, LO = yO.length; kO < LO; kO++) yO.push(yO[kO].concat(OO[EO]));
          return yO.sort(((OO, yO) => yO.length - OO.length))
        }(yO);
        for (let zO of OO.set)
          if (!zO.modified.length)
            for (let OO of nO) kO.push(dO.get(zO, OO));
        return LO
      }
    }

    function BO(OO) {
      let yO = Object.create(null);
      for (let EO in OO) {
        let kO = OO[EO];
        Array.isArray(kO) || (kO = [kO]);
        for (let OO of EO.split(" "))
          if (OO) {
            let EO = [],
              LO = 2,
              zO = OO;
            for (let yO = 0;;) {
              if ("..." == zO && yO > 0 && yO + 3 == OO.length) {
                LO = 1;
                break
              }
              let kO = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(zO);
              if (!kO) throw new RangeError("Invalid path: " + OO);
              if (EO.push("*" == kO[0] ? "" : '"' == kO[0][0] ? JSON.parse(kO[0]) : kO[0]), yO += kO[0].length, yO == OO.length) break;
              let nO = OO[yO++];
              if (yO == OO.length && "!" == nO) {
                LO = 0;
                break
              }
              if ("/" != nO) throw new RangeError("Invalid path: " + OO);
              zO = OO.slice(yO)
            }
            let nO = EO.length - 1,
              dO = EO[nO];
            if (!dO) throw new RangeError("Invalid path: " + OO);
            let BO = new QO(kO, LO, nO > 0 ? EO.slice(0, nO) : null);
            yO[dO] = BO.sort(yO[dO])
          }
      }
      return HO.add(yO)
    }
    const HO = new kO.g({
      combine(OO, yO) {
        let EO, kO, LO;
        for (; OO || yO;) {
          if (!OO || yO && OO.depth >= yO.depth ? (LO = yO, yO = yO.next) : (LO = OO, OO = OO.next), EO && EO.mode == LO.mode && !LO.context && !EO.context) continue;
          let zO = new QO(LO.tags, LO.mode, LO.context);
          EO ? EO.next = zO : kO = zO, EO = zO
        }
        return kO
      }
    });
    class QO {
      constructor(OO, yO, EO, kO) {
        this.tags = OO, this.mode = yO, this.context = EO, this.next = kO
      }
      get opaque() {
        return 0 == this.mode
      }
      get inherit() {
        return 1 == this.mode
      }
      sort(OO) {
        return !OO || OO.depth < this.depth ? (this.next = OO, this) : (OO.next = this.sort(OO.next), OO)
      }
      get depth() {
        return this.context ? this.context.length : 0
      }
    }

    function hO(OO, yO) {
      let EO = Object.create(null);
      for (let zO of OO)
        if (Array.isArray(zO.tag))
          for (let OO of zO.tag) EO[OO.id] = zO.class;
        else EO[zO.tag.id] = zO.class;
      let {
        scope: kO,
        all: LO = null
      } = yO || {};
      return {
        style: OO => {
          let yO = LO;
          for (let kO of OO)
            for (let OO of kO.set) {
              let kO = EO[OO.id];
              if (kO) {
                yO = yO ? yO + " " + kO : kO;
                break
              }
            }
          return yO
        },
        scope: kO
      }
    }

    function VO(OO, yO, EO) {
      let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        LO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : OO.length,
        zO = new tO(kO, Array.isArray(yO) ? yO : [yO], EO);
      zO.highlightRange(OO.cursor(), kO, LO, "", zO.highlighters), zO.flush(LO)
    }
    QO.empty = new QO([], 2, null);
    class tO {
      constructor(OO, yO, EO) {
        this.at = OO, this.highlighters = yO, this.span = EO, this.class = ""
      }
      startSpan(OO, yO) {
        yO != this.class && (this.flush(OO), OO > this.at && (this.at = OO), this.class = yO)
      }
      flush(OO) {
        OO > this.at && this.class && this.span(this.at, OO, this.class)
      }
      highlightRange(OO, yO, EO, LO, zO) {
        let {
          type: nO,
          from: dO,
          to: BO
        } = OO;
        if (dO >= EO || BO <= yO) return;
        nO.isTop && (zO = this.highlighters.filter((OO => !OO.scope || OO.scope(nO))));
        let hO = LO,
          VO = function(OO) {
            let yO = OO.type.prop(HO);
            for (; yO && yO.context && !OO.matchContext(yO.context);) yO = yO.next;
            return yO || null
          }(OO) || QO.empty,
          tO = function(OO, yO) {
            let EO = null;
            for (let kO of OO) {
              let OO = kO.style(yO);
              OO && (EO = EO ? EO + " " + OO : OO)
            }
            return EO
          }(zO, VO.tags);
        if (tO && (hO && (hO += " "), hO += tO, 1 == VO.mode && (LO += (LO ? " " : "") + tO)), this.startSpan(Math.max(yO, dO), hO), VO.opaque) return;
        let gO = OO.tree && OO.tree.prop(kO.g.mounted);
        if (gO && gO.overlay) {
          let kO = OO.node.enter(gO.overlay[0].from + dO, 1),
            nO = this.highlighters.filter((OO => !OO.scope || OO.scope(gO.tree.type))),
            HO = OO.firstChild();
          for (let QO = 0, VO = dO;; QO++) {
            let tO = QO < gO.overlay.length ? gO.overlay[QO] : null,
              wO = tO ? tO.from + dO : BO,
              bO = Math.max(yO, VO),
              DO = Math.min(EO, wO);
            if (bO < DO && HO)
              for (; OO.from < DO && (this.highlightRange(OO, bO, DO, LO, zO), this.startSpan(Math.min(DO, OO.to), hO), !(OO.to >= wO) && OO.nextSibling()););
            if (!tO || wO > EO) break;
            VO = tO.to + dO, VO > yO && (this.highlightRange(kO.cursor(), Math.max(yO, tO.from + dO), Math.min(EO, VO), "", nO), this.startSpan(Math.min(EO, VO), hO))
          }
          HO && OO.parent()
        } else if (OO.firstChild()) {
          gO && (LO = "");
          do {
            if (!(OO.to <= yO)) {
              if (OO.from >= EO) break;
              this.highlightRange(OO, yO, EO, LO, zO), this.startSpan(Math.min(EO, OO.to), hO)
            }
          } while (OO.nextSibling());
          OO.parent()
        }
      }
    }
    const gO = zO.define,
      wO = gO(),
      bO = gO(),
      DO = gO(bO),
      UO = gO(bO),
      RO = gO(),
      KO = gO(RO),
      cO = gO(RO),
      FO = gO(),
      fO = gO(FO),
      GO = gO(),
      ZO = gO(),
      vO = gO(),
      JO = gO(vO),
      pO = gO(),
      mO = {
        comment: wO,
        lineComment: gO(wO),
        blockComment: gO(wO),
        docComment: gO(wO),
        name: bO,
        variableName: gO(bO),
        typeName: DO,
        tagName: gO(DO),
        propertyName: UO,
        attributeName: gO(UO),
        className: gO(bO),
        labelName: gO(bO),
        namespace: gO(bO),
        macroName: gO(bO),
        literal: RO,
        string: KO,
        docString: gO(KO),
        character: gO(KO),
        attributeValue: gO(KO),
        number: cO,
        integer: gO(cO),
        float: gO(cO),
        bool: gO(RO),
        regexp: gO(RO),
        escape: gO(RO),
        color: gO(RO),
        url: gO(RO),
        keyword: GO,
        self: gO(GO),
        null: gO(GO),
        atom: gO(GO),
        unit: gO(GO),
        modifier: gO(GO),
        operatorKeyword: gO(GO),
        controlKeyword: gO(GO),
        definitionKeyword: gO(GO),
        moduleKeyword: gO(GO),
        operator: ZO,
        derefOperator: gO(ZO),
        arithmeticOperator: gO(ZO),
        logicOperator: gO(ZO),
        bitwiseOperator: gO(ZO),
        compareOperator: gO(ZO),
        updateOperator: gO(ZO),
        definitionOperator: gO(ZO),
        typeOperator: gO(ZO),
        controlOperator: gO(ZO),
        punctuation: vO,
        separator: gO(vO),
        bracket: JO,
        angleBracket: gO(JO),
        squareBracket: gO(JO),
        paren: gO(JO),
        brace: gO(JO),
        content: FO,
        heading: fO,
        heading1: gO(fO),
        heading2: gO(fO),
        heading3: gO(fO),
        heading4: gO(fO),
        heading5: gO(fO),
        heading6: gO(fO),
        contentSeparator: gO(FO),
        list: gO(FO),
        quote: gO(FO),
        emphasis: gO(FO),
        strong: gO(FO),
        link: gO(FO),
        monospace: gO(FO),
        strikethrough: gO(FO),
        inserted: gO(),
        deleted: gO(),
        changed: gO(),
        invalid: gO(),
        meta: pO,
        documentMeta: gO(pO),
        annotation: gO(pO),
        processingInstruction: gO(pO),
        definition: zO.defineModifier("definition"),
        constant: zO.defineModifier("constant"),
        function: zO.defineModifier("function"),
        standard: zO.defineModifier("standard"),
        local: zO.defineModifier("local"),
        special: zO.defineModifier("special")
      };
    for (let jO in mO) {
      let OO = mO[jO];
      OO instanceof zO && (OO.name = jO)
    }
    hO([{
      tag: mO.link,
      class: "tok-link"
    }, {
      tag: mO.heading,
      class: "tok-heading"
    }, {
      tag: mO.emphasis,
      class: "tok-emphasis"
    }, {
      tag: mO.strong,
      class: "tok-strong"
    }, {
      tag: mO.keyword,
      class: "tok-keyword"
    }, {
      tag: mO.atom,
      class: "tok-atom"
    }, {
      tag: mO.bool,
      class: "tok-bool"
    }, {
      tag: mO.url,
      class: "tok-url"
    }, {
      tag: mO.labelName,
      class: "tok-labelName"
    }, {
      tag: mO.inserted,
      class: "tok-inserted"
    }, {
      tag: mO.deleted,
      class: "tok-deleted"
    }, {
      tag: mO.literal,
      class: "tok-literal"
    }, {
      tag: mO.string,
      class: "tok-string"
    }, {
      tag: mO.number,
      class: "tok-number"
    }, {
      tag: [mO.regexp, mO.escape, mO.special(mO.string)],
      class: "tok-string2"
    }, {
      tag: mO.variableName,
      class: "tok-variableName"
    }, {
      tag: mO.local(mO.variableName),
      class: "tok-variableName tok-local"
    }, {
      tag: mO.definition(mO.variableName),
      class: "tok-variableName tok-definition"
    }, {
      tag: mO.special(mO.variableName),
      class: "tok-variableName2"
    }, {
      tag: mO.definition(mO.propertyName),
      class: "tok-propertyName tok-definition"
    }, {
      tag: mO.typeName,
      class: "tok-typeName"
    }, {
      tag: mO.namespace,
      class: "tok-namespace"
    }, {
      tag: mO.className,
      class: "tok-className"
    }, {
      tag: mO.macroName,
      class: "tok-macroName"
    }, {
      tag: mO.propertyName,
      class: "tok-propertyName"
    }, {
      tag: mO.operator,
      class: "tok-operator"
    }, {
      tag: mO.comment,
      class: "tok-comment"
    }, {
      tag: mO.meta,
      class: "tok-meta"
    }, {
      tag: mO.invalid,
      class: "tok-invalid"
    }, {
      tag: mO.punctuation,
      class: "tok-punctuation"
    }])
  },
  54480: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => dO.i,
      f: () => nO.x,
      j: () => nO.K,
      n: () => nO.M,
      r: () => dO.q,
      s: () => fE,
      t: () => dO.S,
      w: () => dO.lb
    });
    var kO = EO(1659),
      LO = EO(1653),
      zO = EO(58),
      nO = EO(54431),
      dO = EO(54439),
      BO = EO(54454),
      HO = EO(54462);

    function QO(OO, yO) {
      return EO => {
        let {
          state: kO,
          dispatch: LO
        } = EO;
        if (kO.readOnly) return !1;
        let zO = OO(yO, kO);
        return !!zO && (LO(kO.update(zO)), !0)
      }
    }
    const hO = QO(DO, 0),
      VO = QO(bO, 0),
      tO = QO(((OO, yO) => bO(OO, yO, function(OO) {
        let yO = [];
        for (let EO of OO.selection.zV) {
          let kO = OO.doc.lineAt(EO.from),
            LO = EO.to <= kO.to ? kO : OO.doc.lineAt(EO.to);
          LO.from > kO.from && LO.from == EO.to && (LO = EO.to == kO.to + 1 ? kO : OO.doc.lineAt(EO.to - 1));
          let zO = yO.length - 1;
          zO >= 0 && yO[zO].to > kO.from ? yO[zO].to = LO.to : yO.push({
            from: kO.from + /^\s*/.exec(kO.text)[0].length,
            to: LO.to
          })
        }
        return yO
      }(yO))), 0);

    function gO(OO, yO) {
      let EO = OO.languageDataAt("commentTokens", yO, 1);
      return EO.length ? EO[0] : {}
    }
    const wO = 50;

    function bO(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : yO.selection.zV,
        kO = EO.map((OO => gO(yO, OO.from).block));
      if (!kO.every((OO => OO))) return null;
      let LO = EO.map(((OO, EO) => function(OO, yO, EO, kO) {
        let LO, zO, {
            open: nO,
            close: dO
          } = yO,
          BO = OO.sliceDoc(EO - wO, EO),
          HO = OO.sliceDoc(kO, kO + wO),
          QO = /\s*$/.exec(BO)[0].length,
          hO = /^\s*/.exec(HO)[0].length,
          VO = BO.length - QO;
        if (BO.slice(VO - nO.length, VO) == nO && HO.slice(hO, hO + dO.length) == dO) return {
          open: {
            pos: EO - QO,
            margin: QO && 1
          },
          close: {
            pos: kO + hO,
            margin: hO && 1
          }
        };
        kO - EO <= 2 * wO ? LO = zO = OO.sliceDoc(EO, kO) : (LO = OO.sliceDoc(EO, EO + wO), zO = OO.sliceDoc(kO - wO, kO));
        let tO = /^\s*/.exec(LO)[0].length,
          gO = /\s*$/.exec(zO)[0].length,
          bO = zO.length - gO - dO.length;
        return LO.slice(tO, tO + nO.length) == nO && zO.slice(bO, bO + dO.length) == dO ? {
          open: {
            pos: EO + tO + nO.length,
            margin: /\s/.test(LO.charAt(tO + nO.length)) ? 1 : 0
          },
          close: {
            pos: kO - gO - dO.length,
            margin: /\s/.test(zO.charAt(bO - 1)) ? 1 : 0
          }
        } : null
      }(yO, kO[EO], OO.from, OO.to)));
      if (2 != OO && !LO.every((OO => OO))) return {
        changes: yO.changes(EO.map(((OO, yO) => LO[yO] ? [] : [{
          from: OO.from,
          insert: kO[yO].open + " "
        }, {
          from: OO.to,
          insert: " " + kO[yO].close
        }])))
      };
      if (1 != OO && LO.some((OO => OO))) {
        let OO = [];
        for (let yO, EO = 0; EO < LO.length; EO++)
          if (yO = LO[EO]) {
            let LO = kO[EO],
              {
                open: zO,
                close: nO
              } = yO;
            OO.push({
              from: zO.pos - LO.open.length,
              to: zO.pos + zO.margin
            }, {
              from: nO.pos - nO.margin,
              to: nO.pos + LO.close.length
            })
          } return {
          changes: OO
        }
      }
      return null
    }

    function DO(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : yO.selection.zV,
        kO = [],
        LO = -1;
      OO: for (let {
          from: zO,
          to: nO
        }
        of EO) {
        let OO, EO = kO.length,
          dO = 1e9;
        for (let BO = zO; BO <= nO;) {
          let EO = yO.doc.lineAt(BO);
          if (void 0 == OO && (OO = gO(yO, EO.from).line, !OO)) continue OO;
          if (EO.from > LO && (zO == nO || nO > EO.from)) {
            LO = EO.from;
            let yO = /^\s*/.exec(EO.text)[0].length,
              zO = yO == EO.length,
              nO = EO.text.slice(yO, yO + OO.length) == OO ? yO : -1;
            yO < EO.text.length && yO < dO && (dO = yO), kO.push({
              line: EO,
              comment: nO,
              token: OO,
              indent: yO,
              empty: zO,
              single: !1
            })
          }
          BO = EO.to + 1
        }
        if (dO < 1e9)
          for (let yO = EO; yO < kO.length; yO++) kO[yO].indent < kO[yO].line.text.length && (kO[yO].indent = dO);
        kO.length == EO + 1 && (kO[EO].single = !0)
      }
      if (2 != OO && kO.some((OO => OO.comment < 0 && (!OO.empty || OO.single)))) {
        let OO = [];
        for (let {
            line: yO,
            token: LO,
            indent: zO,
            empty: nO,
            single: dO
          }
          of kO) !dO && nO || OO.push({
          from: yO.from + zO,
          insert: LO + " "
        });
        let EO = yO.changes(OO);
        return {
          changes: EO,
          selection: yO.selection.map(EO, 1)
        }
      }
      if (1 != OO && kO.some((OO => OO.comment >= 0))) {
        let OO = [];
        for (let {
            line: yO,
            comment: EO,
            token: LO
          }
          of kO)
          if (EO >= 0) {
            let kO = yO.from + EO,
              zO = kO + LO.length;
            " " == yO.text[zO - yO.from] && zO++, OO.push({
              from: kO,
              to: zO
            })
          } return {
          changes: OO
        }
      }
      return null
    }
    const UO = nO.d.define(),
      RO = nO.d.define(),
      KO = nO.s.define(),
      cO = nO.s.define({
        combine: OO => (0, nO.ab)(OO, {
          minDepth: 100,
          newGroupDelay: 500,
          joinToEvent: (OO, yO) => yO
        }, {
          minDepth: Math.max,
          newGroupDelay: Math.min,
          joinToEvent: (OO, yO) => (EO, kO) => OO(EO, kO) || yO(EO, kO)
        })
      }),
      FO = nO.M.define({
        create: () => xO.empty,
        update(OO, yO) {
          let EO = yO.state.facet(cO),
            kO = yO.annotation(UO);
          if (kO) {
            let LO = pO.fromTransaction(yO, kO.selection),
              zO = kO.side,
              nO = 0 == zO ? OO.undone : OO.done;
            return nO = LO ? mO(nO, nO.length, EO.minDepth, LO) : iO(nO, yO.startState.selection), new xO(0 == zO ? kO.rest : nO, 0 == zO ? nO : kO.rest)
          }
          let LO = yO.annotation(RO);
          if ("full" != LO && "before" != LO || (OO = OO.isolate()), !1 === yO.annotation(nO.U.addToHistory)) return yO.changes.empty ? OO : OO.addMapping(yO.changes.desc);
          let zO = pO.fromTransaction(yO),
            dO = yO.annotation(nO.U.time),
            BO = yO.annotation(nO.U.userEvent);
          return zO ? OO = OO.addChanges(zO, dO, BO, EO, yO) : yO.selection && (OO = OO.addSelection(yO.startState.selection, dO, BO, EO.newGroupDelay)), "full" != LO && "after" != LO || (OO = OO.isolate()), OO
        },
        toJSON: OO => ({
          done: OO.done.map((OO => OO.toJSON())),
          undone: OO.undone.map((OO => OO.toJSON()))
        }),
        fromJSON: OO => new xO(OO.done.map(pO.fromJSON), OO.undone.map(pO.fromJSON))
      });

    function fO(OO, yO) {
      return function(EO) {
        let {
          state: kO,
          dispatch: LO
        } = EO;
        if (!yO && kO.readOnly) return !1;
        let zO = kO.field(FO, !1);
        if (!zO) return !1;
        let nO = zO.pop(OO, kO, yO);
        return !!nO && (LO(nO), !0)
      }
    }
    const GO = fO(0, !1),
      ZO = fO(1, !1),
      vO = fO(0, !0),
      JO = fO(1, !0);
    class pO {
      constructor(OO, yO, EO, kO, LO) {
        this.changes = OO, this.effects = yO, this.mapped = EO, this.startSelection = kO, this.selectionsAfter = LO
      }
      setSelAfter(OO) {
        return new pO(this.changes, this.effects, this.mapped, this.startSelection, OO)
      }
      toJSON() {
        var OO, yO, EO;
        return {
          changes: null === (OO = this.changes) || void 0 === OO ? void 0 : OO.toJSON(),
          mapped: null === (yO = this.mapped) || void 0 === yO ? void 0 : yO.toJSON(),
          startSelection: null === (EO = this.startSelection) || void 0 === EO ? void 0 : EO.toJSON(),
          selectionsAfter: this.selectionsAfter.map((OO => OO.toJSON()))
        }
      }
      static fromJSON(OO) {
        return new pO(OO.changes && nO.ChangeSet.fromJSON(OO.changes), [], OO.mapped && nO.g.fromJSON(OO.mapped), OO.startSelection && nO.o.fromJSON(OO.startSelection), OO.selectionsAfter.map(nO.o.fromJSON))
      }
      static fromTransaction(OO, yO) {
        let EO = sO;
        for (let kO of OO.startState.facet(KO)) {
          let yO = kO(OO);
          yO.length && (EO = EO.concat(yO))
        }
        return !EO.length && OO.changes.empty ? null : new pO(OO.changes.invert(OO.startState.doc), EO, void 0, yO || OO.startState.selection, sO)
      }
      static selection(OO) {
        return new pO(void 0, sO, void 0, void 0, OO)
      }
    }

    function mO(OO, yO, EO, kO) {
      let LO = yO + 1 > EO + 20 ? yO - EO - 1 : 0,
        zO = OO.slice(LO, yO);
      return zO.push(kO), zO
    }

    function jO(OO, yO) {
      return OO.length ? yO.length ? OO.concat(yO) : OO : yO
    }
    const sO = [],
      oO = 200;

    function iO(OO, yO) {
      if (OO.length) {
        let EO = OO[OO.length - 1],
          kO = EO.selectionsAfter.slice(Math.max(0, EO.selectionsAfter.length - oO));
        return kO.length && kO[kO.length - 1].eq(yO) ? OO : (kO.push(yO), mO(OO, OO.length - 1, 1e9, EO.setSelAfter(kO)))
      }
      return [pO.selection([yO])]
    }

    function lO(OO) {
      let yO = OO[OO.length - 1],
        EO = OO.slice();
      return EO[OO.length - 1] = yO.setSelAfter(yO.selectionsAfter.slice(0, yO.selectionsAfter.length - 1)), EO
    }

    function TO(OO, yO) {
      if (!OO.length) return OO;
      let EO = OO.length,
        kO = sO;
      for (; EO;) {
        let LO = uO(OO[EO - 1], yO, kO);
        if (LO.changes && !LO.changes.empty || LO.effects.length) {
          let yO = OO.slice(0, EO);
          return yO[EO - 1] = LO, yO
        }
        yO = LO.mapped, EO--, kO = LO.selectionsAfter
      }
      return kO.length ? [pO.selection(kO)] : sO
    }

    function uO(OO, yO, EO) {
      let kO = jO(OO.selectionsAfter.length ? OO.selectionsAfter.map((OO => OO.map(yO))) : sO, EO);
      if (!OO.changes) return pO.selection(kO);
      let LO = OO.changes.map(yO),
        zO = yO.mapDesc(OO.changes, !0),
        dO = OO.mapped ? OO.mapped.composeDesc(zO) : zO;
      return new pO(LO, nO.K.mapEffects(OO.effects, yO), dO, OO.startSelection.map(zO), kO)
    }
    const qO = /^(input\.type|delete)($|\.)/;
    class xO {
      constructor(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
        this.done = OO, this.undone = yO, this.prevTime = EO, this.prevUserEvent = kO
      }
      isolate() {
        return this.prevTime ? new xO(this.done, this.undone) : this
      }
      addChanges(OO, yO, EO, kO, LO) {
        let zO = this.done,
          dO = zO[zO.length - 1];
        return zO = dO && dO.changes && !dO.changes.empty && OO.changes && (!EO || qO.test(EO)) && (!dO.selectionsAfter.length && yO - this.prevTime < kO.newGroupDelay && kO.joinToEvent(LO, function(OO, yO) {
          let EO = [],
            kO = !1;
          return OO.iterChangedRanges(((OO, yO) => EO.push(OO, yO))), yO.iterChangedRanges(((OO, yO, LO, zO) => {
            for (let nO = 0; nO < EO.length;) {
              let OO = EO[nO++],
                yO = EO[nO++];
              zO >= OO && LO <= yO && (kO = !0)
            }
          })), kO
        }(dO.changes, OO.changes)) || "input.type.compose" == EO) ? mO(zO, zO.length - 1, kO.minDepth, new pO(OO.changes.compose(dO.changes), jO(nO.K.mapEffects(OO.effects, dO.changes), dO.effects), dO.mapped, dO.startSelection, sO)) : mO(zO, zO.length, kO.minDepth, OO), new xO(zO, sO, yO, EO)
      }
      addSelection(OO, yO, EO, kO) {
        let LO = this.done.length ? this.done[this.done.length - 1].selectionsAfter : sO;
        return LO.length > 0 && yO - this.prevTime < kO && EO == this.prevUserEvent && EO && /^select($|\.)/.test(EO) && (zO = LO[LO.length - 1], nO = OO, zO.zV.length == nO.zV.length && 0 === zO.zV.filter(((OO, yO) => OO.empty != nO.zV[yO].empty)).length) ? this : new xO(iO(this.done, OO), this.undone, yO, EO);
        var zO, nO
      }
      addMapping(OO) {
        return new xO(TO(this.done, OO), TO(this.undone, OO), this.prevTime, this.prevUserEvent)
      }
      pop(OO, yO, EO) {
        let kO = 0 == OO ? this.done : this.undone;
        if (0 == kO.length) return null;
        let LO = kO[kO.length - 1],
          zO = LO.selectionsAfter[0] || (LO.startSelection ? LO.startSelection.map(LO.changes.invertedDesc, 1) : yO.selection);
        if (EO && LO.selectionsAfter.length) return yO.update({
          selection: LO.selectionsAfter[LO.selectionsAfter.length - 1],
          annotations: UO.of({
            side: OO,
            rest: lO(kO),
            selection: zO
          }),
          userEvent: 0 == OO ? "select.undo" : "select.redo",
          scrollIntoView: !0
        });
        if (LO.changes) {
          let EO = 1 == kO.length ? sO : kO.slice(0, kO.length - 1);
          return LO.mapped && (EO = TO(EO, LO.mapped)), yO.update({
            changes: LO.changes,
            selection: LO.startSelection,
            effects: LO.effects,
            annotations: UO.of({
              side: OO,
              rest: EO,
              selection: zO
            }),
            filter: !1,
            userEvent: 0 == OO ? "undo" : "redo",
            scrollIntoView: !0
          })
        }
        return null
      }
    }
    xO.empty = new xO(sO, sO);
    const NO = [{
      key: "Mod-z",
      run: GO,
      preventDefault: !0
    }, {
      key: "Mod-y",
      mac: "Mod-Shift-z",
      run: ZO,
      preventDefault: !0
    }, {
      linux: "Ctrl-Shift-z",
      run: ZO,
      preventDefault: !0
    }, {
      key: "Mod-u",
      run: vO,
      preventDefault: !0
    }, {
      key: "Alt-u",
      mac: "Mod-Shift-u",
      run: JO,
      preventDefault: !0
    }];

    function IO(OO, yO) {
      return nO.o.create(OO.zV.map(yO), OO.mainIndex)
    }

    function YO(OO, yO) {
      return OO.update({
        selection: yO,
        scrollIntoView: !0,
        userEvent: "select"
      })
    }

    function XO(OO, yO) {
      let {
        state: EO,
        dispatch: kO
      } = OO, LO = IO(EO.selection, yO);
      return !LO.eq(EO.selection, !0) && (kO(YO(EO, LO)), !0)
    }

    function aO(OO, yO) {
      return nO.o.cursor(yO ? OO.to : OO.from)
    }

    function CO(OO, yO) {
      return XO(OO, (EO => EO.empty ? OO.moveByChar(EO, yO) : aO(EO, yO)))
    }

    function PO(OO) {
      return OO.textDirectionAt(OO.state.selection.main.head) == dO.e.LTR
    }
    const rO = OO => CO(OO, !PO(OO)),
      WO = OO => CO(OO, PO(OO));

    function AO(OO, yO) {
      return XO(OO, (EO => EO.empty ? OO.moveByGroup(EO, yO) : aO(EO, yO)))
    }
    "undefined" != typeof Intl && Intl.Segmenter;

    function eO(OO, yO, EO) {
      if (yO.type.prop(EO)) return !0;
      let kO = yO.to - yO.from;
      return kO && (kO > 2 || /[^\s,.;:]/.test(OO.sliceDoc(yO.from, yO.to))) || yO.firstChild
    }

    function SO(OO, yO, EO) {
      let kO, LO, zO = (0, BO.ab)(OO).resolveInner(yO.head),
        dO = EO ? HO.g.closedBy : HO.g.openedBy;
      for (let nO = yO.head;;) {
        let yO = EO ? zO.childAfter(nO) : zO.childBefore(nO);
        if (!yO) break;
        eO(OO, yO, dO) ? zO = yO : nO = EO ? yO.to : yO.from
      }
      return LO = zO.type.prop(dO) && (kO = EO ? (0, BO.X)(OO, zO.from, 1) : (0, BO.X)(OO, zO.to, -1)) && kO.matched ? EO ? kO.end.to : kO.end.from : EO ? zO.to : zO.from, nO.o.cursor(LO, EO ? -1 : 1)
    }

    function MO(OO, yO) {
      return XO(OO, (EO => {
        if (!EO.empty) return aO(EO, yO);
        let kO = OO.moveVertically(EO, yO);
        return kO.head != EO.head ? kO : OO.moveToLineBoundary(EO, yO)
      }))
    }
    const Oy = OO => MO(OO, !1),
      yy = OO => MO(OO, !0);

    function Ey(OO) {
      let yO, EO = OO.scrollDOM.clientHeight < OO.scrollDOM.scrollHeight - 2,
        kO = 0,
        LO = 0;
      if (EO) {
        for (let yO of OO.state.facet(dO.i.scrollMargins)) {
          let EO = yO(OO);
          (null === EO || void 0 === EO ? void 0 : EO.top) && (kO = Math.max(null === EO || void 0 === EO ? void 0 : EO.top, kO)), (null === EO || void 0 === EO ? void 0 : EO.bottom) && (LO = Math.max(null === EO || void 0 === EO ? void 0 : EO.bottom, LO))
        }
        yO = OO.scrollDOM.clientHeight - kO - LO
      } else yO = (OO.dom.ownerDocument.defaultView || window).innerHeight;
      return {
        marginTop: kO,
        marginBottom: LO,
        selfScroll: EO,
        height: Math.max(OO.defaultLineHeight, yO - 5)
      }
    }

    function ky(OO, yO) {
      let EO, kO = Ey(OO),
        {
          state: LO
        } = OO,
        zO = IO(LO.selection, (EO => EO.empty ? OO.moveVertically(EO, yO, kO.height) : aO(EO, yO)));
      if (zO.eq(LO.selection)) return !1;
      if (kO.selfScroll) {
        let yO = OO.coordsAtPos(LO.selection.main.head),
          nO = OO.scrollDOM.getBoundingClientRect(),
          BO = nO.top + kO.marginTop,
          HO = nO.bottom - kO.marginBottom;
        yO && yO.top > BO && yO.bottom < HO && (EO = dO.i.scrollIntoView(zO.main.head, {
          y: "start",
          yMargin: yO.top - BO
        }))
      }
      return OO.dispatch(YO(LO, zO), {
        effects: EO
      }), !0
    }
    const Ly = OO => ky(OO, !1),
      zy = OO => ky(OO, !0);

    function ny(OO, yO, EO) {
      let kO = OO.lineBlockAt(yO.head),
        LO = OO.moveToLineBoundary(yO, EO);
      if (LO.head == yO.head && LO.head != (EO ? kO.to : kO.from) && (LO = OO.moveToLineBoundary(yO, EO, !1)), !EO && LO.head == kO.from && kO.length) {
        let EO = /^\s*/.exec(OO.state.sliceDoc(kO.from, Math.min(kO.from + 100, kO.to)))[0].length;
        EO && yO.head != kO.from + EO && (LO = nO.o.cursor(kO.from + EO))
      }
      return LO
    }

    function dy(OO, yO, EO) {
      let kO = !1,
        LO = IO(OO.selection, (yO => {
          let LO = (0, BO.X)(OO, yO.head, -1) || (0, BO.X)(OO, yO.head, 1) || yO.head > 0 && (0, BO.X)(OO, yO.head - 1, 1) || yO.head < OO.doc.length && (0, BO.X)(OO, yO.head + 1, -1);
          if (!LO || !LO.end) return yO;
          kO = !0;
          let zO = LO.start.from == yO.head ? LO.end.to : LO.end.from;
          return EO ? nO.o.range(yO.anchor, zO) : nO.o.cursor(zO)
        }));
      return !!kO && (yO(YO(OO, LO)), !0)
    }

    function By(OO, yO) {
      let EO = IO(OO.state.selection, (OO => {
        let EO = yO(OO);
        return nO.o.range(OO.anchor, EO.head, EO.goalColumn, EO.bidiLevel || void 0, EO.assoc)
      }));
      return !EO.eq(OO.state.selection) && (OO.dispatch(YO(OO.state, EO)), !0)
    }

    function Hy(OO, yO) {
      return By(OO, (EO => OO.moveByChar(EO, yO)))
    }
    const Qy = OO => Hy(OO, !PO(OO)),
      hy = OO => Hy(OO, PO(OO));

    function Vy(OO, yO) {
      return By(OO, (EO => OO.moveByGroup(EO, yO)))
    }

    function ty(OO, yO) {
      return By(OO, (EO => OO.moveVertically(EO, yO)))
    }
    const gy = OO => ty(OO, !1),
      wy = OO => ty(OO, !0);

    function by(OO, yO) {
      return By(OO, (EO => OO.moveVertically(EO, yO, Ey(OO).height)))
    }
    const Dy = OO => by(OO, !1),
      Uy = OO => by(OO, !0),
      Ry = OO => {
        let {
          state: yO,
          dispatch: EO
        } = OO;
        return EO(YO(yO, {
          anchor: 0
        })), !0
      },
      Ky = OO => {
        let {
          state: yO,
          dispatch: EO
        } = OO;
        return EO(YO(yO, {
          anchor: yO.doc.length
        })), !0
      },
      cy = OO => {
        let {
          state: yO,
          dispatch: EO
        } = OO;
        return EO(YO(yO, {
          anchor: yO.selection.main.anchor,
          head: 0
        })), !0
      },
      Fy = OO => {
        let {
          state: yO,
          dispatch: EO
        } = OO;
        return EO(YO(yO, {
          anchor: yO.selection.main.anchor,
          head: yO.doc.length
        })), !0
      };

    function fy(OO, yO) {
      let {
        state: EO
      } = OO, kO = EO.selection, LO = EO.selection.zV.slice();
      for (let zO of EO.selection.zV) {
        let kO = EO.doc.lineAt(zO.head);
        if (yO ? kO.to < OO.state.doc.length : kO.from > 0)
          for (let EO = zO;;) {
            let zO = OO.moveVertically(EO, yO);
            if (zO.head < kO.from || zO.head > kO.to) {
              LO.some((OO => OO.head == zO.head)) || LO.push(zO);
              break
            }
            if (zO.head == EO.head) break;
            EO = zO
          }
      }
      return LO.length != kO.zV.length && (OO.dispatch(YO(EO, nO.o.create(LO, LO.length - 1))), !0)
    }

    function Gy(OO, yO) {
      if (OO.state.readOnly) return !1;
      let EO = "delete.selection",
        {
          state: kO
        } = OO,
        LO = kO.changeByRange((kO => {
          let {
            from: LO,
            to: zO
          } = kO;
          if (LO == zO) {
            let nO = yO(kO);
            nO < LO ? (EO = "delete.backward", nO = Zy(OO, nO, !1)) : nO > LO && (EO = "delete.forward", nO = Zy(OO, nO, !0)), LO = Math.min(LO, nO), zO = Math.max(zO, nO)
          } else LO = Zy(OO, LO, !1), zO = Zy(OO, zO, !0);
          return LO == zO ? {
            range: kO
          } : {
            changes: {
              from: LO,
              to: zO
            },
            range: nO.o.cursor(LO, LO < kO.head ? -1 : 1)
          }
        }));
      return !LO.changes.empty && (OO.dispatch(kO.update(LO, {
        scrollIntoView: !0,
        userEvent: EO,
        effects: "delete.selection" == EO ? dO.i.announce.of(kO.phrase("Selection deleted")) : void 0
      })), !0)
    }

    function Zy(OO, yO, EO) {
      if (OO instanceof dO.i)
        for (let kO of OO.state.facet(dO.i.atomicRanges).map((yO => yO(OO)))) kO.between(yO, yO, ((OO, kO) => {
          OO < yO && kO > yO && (yO = EO ? kO : OO)
        }));
      return yO
    }
    const vy = (OO, yO, EO) => Gy(OO, (kO => {
        let LO, zO, dO = kO.from,
          {
            state: HO
          } = OO,
          QO = HO.doc.lineAt(dO);
        if (EO && !yO && dO > QO.from && dO < QO.from + 200 && !/[^ \t]/.test(LO = QO.text.slice(0, dO - QO.from))) {
          if ("\t" == LO[LO.length - 1]) return dO - 1;
          let OO = (0, nO.bb)(LO, HO.tabSize) % (0, BO.J)(HO) || (0, BO.J)(HO);
          for (let yO = 0; yO < OO && " " == LO[LO.length - 1 - yO]; yO++) dO--;
          zO = dO
        } else zO = (0, nO.db)(QO.text, dO - QO.from, yO, yO) + QO.from, zO == dO && QO.number != (yO ? HO.doc.lines : 1) ? zO += yO ? 1 : -1 : !yO && /[\ufe00-\ufe0f]/.test(QO.text.slice(zO - QO.from, dO - QO.from)) && (zO = (0, nO.db)(QO.text, zO - QO.from, !1, !1) + QO.from);
        return zO
      })),
      Jy = OO => vy(OO, !1, !0),
      py = OO => vy(OO, !0, !1),
      my = (OO, yO) => Gy(OO, (EO => {
        let kO = EO.head,
          {
            state: LO
          } = OO,
          zO = LO.doc.lineAt(kO),
          dO = LO.charCategorizer(kO);
        for (let OO = null;;) {
          if (kO == (yO ? zO.to : zO.from)) {
            kO == EO.head && zO.number != (yO ? LO.doc.lines : 1) && (kO += yO ? 1 : -1);
            break
          }
          let BO = (0, nO.db)(zO.text, kO - zO.from, yO) + zO.from,
            HO = zO.text.slice(Math.min(kO, BO) - zO.from, Math.max(kO, BO) - zO.from),
            QO = dO(HO);
          if (null != OO && QO != OO) break;
          " " == HO && kO == EO.head || (OO = QO), kO = BO
        }
        return kO
      })),
      jy = OO => my(OO, !1);

    function sy(OO) {
      let yO = [],
        EO = -1;
      for (let kO of OO.selection.zV) {
        let LO = OO.doc.lineAt(kO.from),
          zO = OO.doc.lineAt(kO.to);
        if (kO.empty || kO.to != zO.from || (zO = OO.doc.lineAt(kO.to - 1)), EO >= LO.number) {
          let OO = yO[yO.length - 1];
          OO.to = zO.to, OO.zV.push(kO)
        } else yO.push({
          from: LO.from,
          to: zO.to,
          zV: [kO]
        });
        EO = zO.number + 1
      }
      return yO
    }

    function oy(OO, yO, EO) {
      if (OO.readOnly) return !1;
      let kO = [],
        LO = [];
      for (let zO of sy(OO)) {
        if (EO ? zO.to == OO.doc.length : 0 == zO.from) continue;
        let yO = OO.doc.lineAt(EO ? zO.to + 1 : zO.from - 1),
          dO = yO.length + 1;
        if (EO) {
          kO.push({
            from: zO.to,
            to: yO.to
          }, {
            from: zO.from,
            insert: yO.text + OO.lineBreak
          });
          for (let yO of zO.zV) LO.push(nO.o.range(Math.min(OO.doc.length, yO.anchor + dO), Math.min(OO.doc.length, yO.head + dO)))
        } else {
          kO.push({
            from: yO.from,
            to: zO.from
          }, {
            from: zO.to,
            insert: OO.lineBreak + yO.text
          });
          for (let OO of zO.zV) LO.push(nO.o.range(OO.anchor - dO, OO.head - dO))
        }
      }
      return !!kO.length && (yO(OO.update({
        changes: kO,
        scrollIntoView: !0,
        selection: nO.o.create(LO, OO.selection.mainIndex),
        userEvent: "move.line"
      })), !0)
    }

    function iy(OO, yO, EO) {
      if (OO.readOnly) return !1;
      let kO = [];
      for (let zO of sy(OO)) EO ? kO.push({
        from: zO.from,
        insert: OO.doc.slice(zO.from, zO.to) + OO.lineBreak
      }) : kO.push({
        from: zO.to,
        insert: OO.lineBreak + OO.doc.slice(zO.from, zO.to)
      });
      let LO = OO.changes(kO);
      return yO(OO.update({
        changes: LO,
        selection: OO.selection.map(LO, EO ? 1 : -1),
        scrollIntoView: !0,
        userEvent: "input.copyline"
      })), !0
    }
    const ly = Ty(!1);

    function Ty(OO) {
      return yO => {
        let {
          state: EO,
          dispatch: kO
        } = yO;
        if (EO.readOnly) return !1;
        let LO = EO.changeByRange((yO => {
          let {
            from: kO,
            to: LO
          } = yO, zO = EO.doc.lineAt(kO), dO = !OO && kO == LO && function(OO, yO) {
            if (/\(\)|\[\]|\{\}/.test(OO.sliceDoc(yO - 1, yO + 1))) return {
              from: yO,
              to: yO
            };
            let EO, kO = (0, BO.ab)(OO).resolveInner(yO),
              LO = kO.childBefore(yO),
              zO = kO.childAfter(yO);
            return LO && zO && LO.to <= yO && zO.from >= yO && (EO = LO.type.prop(HO.g.closedBy)) && EO.indexOf(zO.name) > -1 && OO.doc.lineAt(LO.to).from == OO.doc.lineAt(zO.from).from && !/\S/.test(OO.sliceDoc(LO.to, zO.from)) ? {
              from: LO.to,
              to: zO.from
            } : null
          }(EO, kO);
          OO && (kO = LO = (LO <= zO.to ? zO : EO.doc.lineAt(LO)).to);
          let QO = new BO.f(EO, {
              simulateBreak: kO,
              simulateDoubleBreak: !!dO
            }),
            hO = (0, BO.L)(QO, kO);
          for (null == hO && (hO = (0, nO.bb)(/^\s*/.exec(EO.doc.lineAt(kO).text)[0], EO.tabSize)); LO < zO.to && /\s/.test(zO.text[LO - zO.from]);) LO++;
          dO ? ({
            from: kO,
            to: LO
          } = dO) : kO > zO.from && kO < zO.from + 100 && !/\S/.test(zO.text.slice(0, kO)) && (kO = zO.from);
          let VO = ["", (0, BO.S)(EO, hO)];
          return dO && VO.push((0, BO.S)(EO, QO.lineIndent(zO.from, -1))), {
            changes: {
              from: kO,
              to: LO,
              insert: nO.Q.of(VO)
            },
            range: nO.o.cursor(kO + 1 + VO[1].length)
          }
        }));
        return kO(EO.update(LO, {
          scrollIntoView: !0,
          userEvent: "input"
        })), !0
      }
    }

    function uy(OO, yO) {
      let EO = -1;
      return OO.changeByRange((kO => {
        let LO = [];
        for (let nO = kO.from; nO <= kO.to;) {
          let zO = OO.doc.lineAt(nO);
          zO.number > EO && (kO.empty || kO.to > zO.from) && (yO(zO, LO, kO), EO = zO.number), nO = zO.to + 1
        }
        let zO = OO.changes(LO);
        return {
          changes: LO,
          range: nO.o.range(zO.mapPos(kO.anchor, 1), zO.mapPos(kO.head, 1))
        }
      }))
    }
    const qy = OO => {
        let {
          state: yO,
          dispatch: EO
        } = OO;
        return !yO.readOnly && (EO(yO.update(uy(yO, ((OO, EO) => {
          EO.push({
            from: OO.from,
            insert: yO.facet(BO.T)
          })
        })), {
          userEvent: "input.indent"
        })), !0)
      },
      xy = OO => {
        let {
          state: yO,
          dispatch: EO
        } = OO;
        return !yO.readOnly && (EO(yO.update(uy(yO, ((OO, EO) => {
          let kO = /^\s*/.exec(OO.text)[0];
          if (!kO) return;
          let LO = (0, nO.bb)(kO, yO.tabSize),
            zO = 0,
            dO = (0, BO.S)(yO, Math.max(0, LO - (0, BO.J)(yO)));
          for (; zO < kO.length && zO < dO.length && kO.charCodeAt(zO) == dO.charCodeAt(zO);) zO++;
          EO.push({
            from: OO.from + zO,
            to: OO.from + kO.length,
            insert: dO.slice(zO)
          })
        })), {
          userEvent: "delete.dedent"
        })), !0)
      },
      Ny = [{
        key: "Alt-ArrowLeft",
        mac: "Ctrl-ArrowLeft",
        run: OO => XO(OO, (yO => SO(OO.state, yO, !PO(OO)))),
        shift: OO => By(OO, (yO => SO(OO.state, yO, !PO(OO))))
      }, {
        key: "Alt-ArrowRight",
        mac: "Ctrl-ArrowRight",
        run: OO => XO(OO, (yO => SO(OO.state, yO, PO(OO)))),
        shift: OO => By(OO, (yO => SO(OO.state, yO, PO(OO))))
      }, {
        key: "Alt-ArrowUp",
        run: OO => {
          let {
            state: yO,
            dispatch: EO
          } = OO;
          return oy(yO, EO, !1)
        }
      }, {
        key: "Shift-Alt-ArrowUp",
        run: OO => {
          let {
            state: yO,
            dispatch: EO
          } = OO;
          return iy(yO, EO, !1)
        }
      }, {
        key: "Alt-ArrowDown",
        run: OO => {
          let {
            state: yO,
            dispatch: EO
          } = OO;
          return oy(yO, EO, !0)
        }
      }, {
        key: "Shift-Alt-ArrowDown",
        run: OO => {
          let {
            state: yO,
            dispatch: EO
          } = OO;
          return iy(yO, EO, !0)
        }
      }, {
        key: "Mod-Alt-ArrowUp",
        run: OO => fy(OO, !1)
      }, {
        key: "Mod-Alt-ArrowDown",
        run: OO => fy(OO, !0)
      }, {
        key: "Escape",
        run: OO => {
          let {
            state: yO,
            dispatch: EO
          } = OO, kO = yO.selection, LO = null;
          return kO.zV.length > 1 ? LO = nO.o.create([kO.main]) : kO.main.empty || (LO = nO.o.create([nO.o.cursor(kO.main.head)])), !!LO && (EO(YO(yO, LO)), !0)
        }
      }, {
        key: "Mod-Enter",
        run: Ty(!0)
      }, {
        key: "Alt-l",
        mac: "Ctrl-l",
        run: OO => {
          let {
            state: yO,
            dispatch: EO
          } = OO, kO = sy(yO).map((OO => {
            let {
              from: EO,
              to: kO
            } = OO;
            return nO.o.range(EO, Math.min(kO + 1, yO.doc.length))
          }));
          return EO(yO.update({
            selection: nO.o.create(kO),
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Mod-i",
        run: OO => {
          let {
            state: yO,
            dispatch: EO
          } = OO, kO = IO(yO.selection, (OO => {
            let EO = (0, BO.ab)(yO),
              kO = EO.resolveStack(OO.from, 1);
            if (OO.empty) {
              let yO = EO.resolveStack(OO.from, -1);
              yO.node.from >= kO.node.from && yO.node.to <= kO.node.to && (kO = yO)
            }
            for (let yO = kO; yO; yO = yO.next) {
              let {
                node: EO
              } = yO;
              if ((EO.from < OO.from && EO.to >= OO.to || EO.to > OO.to && EO.from <= OO.from) && yO.next) return nO.o.range(EO.to, EO.from)
            }
            return OO
          }));
          return !kO.eq(yO.selection) && (EO(YO(yO, kO)), !0)
        },
        preventDefault: !0
      }, {
        key: "Mod-[",
        run: xy
      }, {
        key: "Mod-]",
        run: qy
      }, {
        key: "Mod-Alt-\\",
        run: OO => {
          let {
            state: yO,
            dispatch: EO
          } = OO;
          if (yO.readOnly) return !1;
          let kO = Object.create(null),
            LO = new BO.f(yO, {
              overrideIndentation: OO => {
                let yO = kO[OO];
                return null == yO ? -1 : yO
              }
            }),
            zO = uy(yO, ((OO, EO, zO) => {
              let nO = (0, BO.L)(LO, OO.from);
              if (null == nO) return;
              /\S/.test(OO.text) || (nO = 0);
              let dO = /^\s*/.exec(OO.text)[0],
                HO = (0, BO.S)(yO, nO);
              (dO != HO || zO.from < OO.from + dO.length) && (kO[OO.from] = nO, EO.push({
                from: OO.from,
                to: OO.from + dO.length,
                insert: HO
              }))
            }));
          return zO.changes.empty || EO(yO.update(zO, {
            userEvent: "indent"
          })), !0
        }
      }, {
        key: "Shift-Mod-k",
        run: OO => {
          if (OO.state.readOnly) return !1;
          let {
            state: yO
          } = OO, EO = yO.changes(sy(yO).map((OO => {
            let {
              from: EO,
              to: kO
            } = OO;
            return EO > 0 ? EO-- : kO < yO.doc.length && kO++, {
              from: EO,
              to: kO
            }
          }))), kO = IO(yO.selection, (yO => {
            let EO;
            if (OO.lineWrapping) {
              let kO = OO.lineBlockAt(yO.head),
                LO = OO.coordsAtPos(yO.head, yO.assoc || 1);
              LO && (EO = kO.bottom + OO.documentTop - LO.bottom + OO.defaultLineHeight / 2)
            }
            return OO.moveVertically(yO, !0, EO)
          })).map(EO);
          return OO.dispatch({
            changes: EO,
            selection: kO,
            scrollIntoView: !0,
            userEvent: "delete.line"
          }), !0
        }
      }, {
        key: "Shift-Mod-\\",
        run: OO => {
          let {
            state: yO,
            dispatch: EO
          } = OO;
          return dy(yO, EO, !1)
        }
      }, {
        key: "Mod-/",
        run: OO => {
          let {
            state: yO
          } = OO, EO = yO.doc.lineAt(yO.selection.main.from), kO = gO(OO.state, EO.from);
          return kO.line ? hO(OO) : !!kO.block && tO(OO)
        }
      }, {
        key: "Alt-A",
        run: VO
      }, {
        key: "Ctrl-m",
        mac: "Shift-Alt-m",
        run: OO => (OO.setTabFocusMode(), !0)
      }].concat([{
        key: "ArrowLeft",
        run: rO,
        shift: Qy,
        preventDefault: !0
      }, {
        key: "Mod-ArrowLeft",
        mac: "Alt-ArrowLeft",
        run: OO => AO(OO, !PO(OO)),
        shift: OO => Vy(OO, !PO(OO)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowLeft",
        run: OO => XO(OO, (yO => ny(OO, yO, !PO(OO)))),
        shift: OO => By(OO, (yO => ny(OO, yO, !PO(OO)))),
        preventDefault: !0
      }, {
        key: "ArrowRight",
        run: WO,
        shift: hy,
        preventDefault: !0
      }, {
        key: "Mod-ArrowRight",
        mac: "Alt-ArrowRight",
        run: OO => AO(OO, PO(OO)),
        shift: OO => Vy(OO, PO(OO)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowRight",
        run: OO => XO(OO, (yO => ny(OO, yO, PO(OO)))),
        shift: OO => By(OO, (yO => ny(OO, yO, PO(OO)))),
        preventDefault: !0
      }, {
        key: "ArrowUp",
        run: Oy,
        shift: gy,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowUp",
        run: Ry,
        shift: cy
      }, {
        mac: "Ctrl-ArrowUp",
        run: Ly,
        shift: Dy
      }, {
        key: "ArrowDown",
        run: yy,
        shift: wy,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowDown",
        run: Ky,
        shift: Fy
      }, {
        mac: "Ctrl-ArrowDown",
        run: zy,
        shift: Uy
      }, {
        key: "PageUp",
        run: Ly,
        shift: Dy
      }, {
        key: "PageDown",
        run: zy,
        shift: Uy
      }, {
        key: "Home",
        run: OO => XO(OO, (yO => ny(OO, yO, !1))),
        shift: OO => By(OO, (yO => ny(OO, yO, !1))),
        preventDefault: !0
      }, {
        key: "Mod-Home",
        run: Ry,
        shift: cy
      }, {
        key: "End",
        run: OO => XO(OO, (yO => ny(OO, yO, !0))),
        shift: OO => By(OO, (yO => ny(OO, yO, !0))),
        preventDefault: !0
      }, {
        key: "Mod-End",
        run: Ky,
        shift: Fy
      }, {
        key: "Enter",
        run: ly,
        shift: ly
      }, {
        key: "Mod-a",
        run: OO => {
          let {
            state: yO,
            dispatch: EO
          } = OO;
          return EO(yO.update({
            selection: {
              anchor: 0,
              head: yO.doc.length
            },
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Backspace",
        run: Jy,
        shift: Jy,
        preventDefault: !0
      }, {
        key: "Delete",
        run: py,
        preventDefault: !0
      }, {
        key: "Mod-Backspace",
        mac: "Alt-Backspace",
        run: jy,
        preventDefault: !0
      }, {
        key: "Mod-Delete",
        mac: "Alt-Delete",
        run: OO => my(OO, !0),
        preventDefault: !0
      }, {
        mac: "Mod-Backspace",
        run: OO => Gy(OO, (yO => {
          let EO = OO.moveToLineBoundary(yO, !1).head;
          return yO.head > EO ? EO : Math.max(0, yO.head - 1)
        })),
        preventDefault: !0
      }, {
        mac: "Mod-Delete",
        run: OO => Gy(OO, (yO => {
          let EO = OO.moveToLineBoundary(yO, !0).head;
          return yO.head < EO ? EO : Math.min(OO.state.doc.length, yO.head + 1)
        })),
        preventDefault: !0
      }].concat([{
        key: "Ctrl-b",
        run: rO,
        shift: Qy,
        preventDefault: !0
      }, {
        key: "Ctrl-f",
        run: WO,
        shift: hy
      }, {
        key: "Ctrl-p",
        run: Oy,
        shift: gy
      }, {
        key: "Ctrl-n",
        run: yy,
        shift: wy
      }, {
        key: "Ctrl-a",
        run: OO => XO(OO, (yO => nO.o.cursor(OO.lineBlockAt(yO.head).from, 1))),
        shift: OO => By(OO, (yO => nO.o.cursor(OO.lineBlockAt(yO.head).from)))
      }, {
        key: "Ctrl-e",
        run: OO => XO(OO, (yO => nO.o.cursor(OO.lineBlockAt(yO.head).to, -1))),
        shift: OO => By(OO, (yO => nO.o.cursor(OO.lineBlockAt(yO.head).to)))
      }, {
        key: "Ctrl-d",
        run: py
      }, {
        key: "Ctrl-h",
        run: Jy
      }, {
        key: "Ctrl-k",
        run: OO => Gy(OO, (yO => {
          let EO = OO.lineBlockAt(yO.head).to;
          return yO.head < EO ? EO : Math.min(OO.state.doc.length, yO.head + 1)
        }))
      }, {
        key: "Ctrl-Alt-h",
        run: jy
      }, {
        key: "Ctrl-o",
        run: OO => {
          let {
            state: yO,
            dispatch: EO
          } = OO;
          if (yO.readOnly) return !1;
          let kO = yO.changeByRange((OO => ({
            changes: {
              from: OO.from,
              to: OO.to,
              insert: nO.Q.of(["", ""])
            },
            range: nO.o.cursor(OO.from)
          })));
          return EO(yO.update(kO, {
            scrollIntoView: !0,
            userEvent: "input"
          })), !0
        }
      }, {
        key: "Ctrl-t",
        run: OO => {
          let {
            state: yO,
            dispatch: EO
          } = OO;
          if (yO.readOnly) return !1;
          let kO = yO.changeByRange((OO => {
            if (!OO.empty || 0 == OO.from || OO.from == yO.doc.length) return {
              range: OO
            };
            let EO = OO.from,
              kO = yO.doc.lineAt(EO),
              LO = EO == kO.from ? EO - 1 : (0, nO.db)(kO.text, EO - kO.from, !1) + kO.from,
              zO = EO == kO.to ? EO + 1 : (0, nO.db)(kO.text, EO - kO.from, !0) + kO.from;
            return {
              changes: {
                from: LO,
                to: zO,
                insert: yO.doc.slice(EO, zO).append(yO.doc.slice(LO, EO))
              },
              range: nO.o.cursor(zO)
            }
          }));
          return !kO.changes.empty && (EO(yO.update(kO, {
            scrollIntoView: !0,
            userEvent: "move.character"
          })), !0)
        }
      }, {
        key: "Ctrl-v",
        run: zy
      }].map((OO => ({
        mac: OO.key,
        run: OO.run,
        shift: OO.shift
      }))))),
      Iy = {
        key: "Tab",
        run: qy,
        shift: xy
      };
    var Yy = EO(54488),
      Xy = EO(54429),
      ay = EO(54493),
      Cy = function(OO) {
        void 0 === OO && (OO = {});
        var {
          crosshairCursor: yO = !1
        } = OO, EO = [];
        !1 !== OO.closeBracketsKeymap && (EO = EO.concat(Xy.e)), !1 !== OO.defaultKeymap && (EO = EO.concat(Ny)), !1 !== OO.searchKeymap && (EO = EO.concat(Yy.h)), !1 !== OO.historyKeymap && (EO = EO.concat(NO)), !1 !== OO.foldKeymap && (EO = EO.concat(BO.D)), !1 !== OO.completionKeymap && (EO = EO.concat(Xy.j)), !1 !== OO.lintKeymap && (EO = EO.concat(ay.b));
        var kO = [];
        return !1 !== OO.lineNumbers && kO.push((0, dO.W)()), !1 !== OO.highlightActiveLineGutter && kO.push((0, dO.L)()), !1 !== OO.highlightSpecialChars && kO.push((0, dO.R)()), !1 !== OO.history && kO.push(function() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return [FO, cO.of(OO), dO.i.domEventHandlers({
            beforeinput(OO, yO) {
              let EO = "historyUndo" == OO.inputType ? GO : "historyRedo" == OO.inputType ? ZO : null;
              return !!EO && (OO.preventDefault(), EO(yO))
            }
          })]
        }()), !1 !== OO.foldGutter && kO.push((0, BO.x)()), !1 !== OO.drawSelection && kO.push((0, dO.z)()), !1 !== OO.dropCursor && kO.push((0, dO.C)()), !1 !== OO.allowMultipleSelections && kO.push(nO.q.allowMultipleSelections.of(!0)), !1 !== OO.indentOnInput && kO.push((0, BO.P)()), !1 !== OO.syntaxHighlighting && kO.push((0, BO.Z)(BO.s, {
          fallback: !0
        })), !1 !== OO.bracketMatching && kO.push((0, BO.l)()), !1 !== OO.closeBrackets && kO.push((0, Xy.f)()), !1 !== OO.autocompletion && kO.push((0, Xy.c)()), !1 !== OO.rectangularSelection && kO.push((0, dO.ab)()), !1 !== yO && kO.push((0, dO.v)()), !1 !== OO.highlightActiveLine && kO.push((0, dO.P)()), !1 !== OO.highlightSelectionMatches && kO.push((0, Yy.f)()), OO.tabSize && "number" === typeof OO.tabSize && kO.push(BO.T.of(" ".repeat(OO.tabSize))), kO.concat([dO.T.of(EO.flat())]).filter(Boolean)
      },
      Py = EO(54469);
    const ry = "#e5c07b",
      Wy = "#e06c75",
      Ay = "#56b6c2",
      ey = "#ffffff",
      Sy = "#abb2bf",
      My = "#7d8799",
      OE = "#61afef",
      yE = "#98c379",
      EE = "#d19a66",
      kE = "#c678dd",
      LE = "#21252b",
      zE = "#2c313a",
      nE = "#282c34",
      dE = "#353a42",
      BE = "#3E4451",
      HE = "#528bff",
      QE = dO.i.theme({
        "&": {
          color: Sy,
          backgroundColor: nE
        },
        ".cm-content": {
          caretColor: HE
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: HE
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: BE
        },
        ".cm-panels": {
          backgroundColor: LE,
          color: Sy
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
          backgroundColor: nE,
          color: My,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: zE
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#ddd"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: dE
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: dE,
          borderBottomColor: dE
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: zE,
            color: Sy
          }
        }
      }, {
        dark: !0
      }),
      hE = BO.e.define([{
        tag: Py.o.keyword,
        color: kE
      }, {
        tag: [Py.o.name, Py.o.deleted, Py.o.character, Py.o.propertyName, Py.o.macroName],
        color: Wy
      }, {
        tag: [Py.o.function(Py.o.variableName), Py.o.labelName],
        color: OE
      }, {
        tag: [Py.o.color, Py.o.constant(Py.o.name), Py.o.standard(Py.o.name)],
        color: EE
      }, {
        tag: [Py.o.definition(Py.o.name), Py.o.separator],
        color: Sy
      }, {
        tag: [Py.o.typeName, Py.o.className, Py.o.number, Py.o.changed, Py.o.annotation, Py.o.modifier, Py.o.self, Py.o.namespace],
        color: ry
      }, {
        tag: [Py.o.operator, Py.o.operatorKeyword, Py.o.url, Py.o.escape, Py.o.regexp, Py.o.link, Py.o.special(Py.o.string)],
        color: Ay
      }, {
        tag: [Py.o.meta, Py.o.comment],
        color: My
      }, {
        tag: Py.o.strong,
        fontWeight: "bold"
      }, {
        tag: Py.o.emphasis,
        fontStyle: "italic"
      }, {
        tag: Py.o.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: Py.o.link,
        color: My,
        textDecoration: "underline"
      }, {
        tag: Py.o.heading,
        fontWeight: "bold",
        color: Wy
      }, {
        tag: [Py.o.atom, Py.o.bool, Py.o.special(Py.o.variableName)],
        color: EE
      }, {
        tag: [Py.o.processingInstruction, Py.o.string, Py.o.inserted],
        color: yE
      }, {
        tag: Py.o.invalid,
        color: ey
      }]),
      VE = [QE, (0, BO.Z)(hE)];
    var tE = dO.i.theme({
      "&": {
        backgroundColor: "#fff"
      }
    }, {
      dark: !1
    });
    class gE {
      constructor(OO, yO) {
        this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = yO, this.timeoutMS = yO, this.callbacks.push(OO)
      }
      xh() {
        if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
          this.isTimeExhausted = !0;
          var OO = this.callbacks.slice();
          this.callbacks.length = 0, OO.forEach((OO => {
            try {
              OO()
            } catch (yO) {
              console.error("TimeoutLatch callback error:", yO)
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
    class wE {
      constructor() {
        this.interval = null, this.latches = new Set
      }
      add(OO) {
        this.latches.add(OO), this.start()
      }
      remove(OO) {
        this.latches.delete(OO), 0 === this.latches.size && this.stop()
      }
      start() {
        null === this.interval && (this.interval = setInterval((() => {
          this.latches.forEach((OO => {
            OO.xh(), OO.isDone && this.remove(OO)
          }))
        }), 1))
      }
      stop() {
        null !== this.interval && (clearInterval(this.interval), this.interval = null)
      }
    }
    var bE = null,
      DE = nO.d.define(),
      UE = [];

    function RE(OO) {
      var {
        value: yO,
        selection: EO,
        onChange: kO,
        onStatistics: LO,
        onCreateEditor: BO,
        onUpdate: HO,
        extensions: QO = UE,
        autoFocus: hO,
        theme: VO = "light",
        height: tO = null,
        minHeight: gO = null,
        maxHeight: wO = null,
        width: bO = null,
        minWidth: DO = null,
        maxWidth: UO = null,
        placeholder: RO = "",
        editable: KO = !0,
        readOnly: cO = !1,
        indentWithTab: FO = !0,
        basicSetup: fO = !0,
        root: GO,
        initialState: ZO
      } = OO, [vO, JO] = (0, zO.useState)(), [pO, mO] = (0, zO.useState)(), [jO, sO] = (0, zO.useState)(), oO = (0, zO.useState)((() => ({
        current: null
      })))[0], iO = (0, zO.useState)((() => ({
        current: null
      })))[0], lO = dO.i.theme({
        "&": {
          height: tO,
          minHeight: gO,
          maxHeight: wO,
          width: bO,
          minWidth: DO,
          maxWidth: UO
        },
        "& .cm-scroller": {
          height: "100% !important"
        }
      }), TO = dO.i.updateListener.of((OO => {
        if (OO.docChanged && "function" === typeof kO && !OO.transactions.some((OO => OO.annotation(DE)))) {
          oO.current ? oO.current.reset() : (oO.current = new gE((() => {
            if (iO.current) {
              var OO = iO.current;
              iO.current = null, OO()
            }
            oO.current = null
          }), 200), ("undefined" === typeof window ? new wE : (bE || (bE = new wE), bE)).add(oO.current));
          var yO = OO.state.doc.toString();
          kO(yO, OO)
        }
        LO && LO((OO => ({
          line: OO.state.doc.lineAt(OO.state.selection.main.from),
          lineCount: OO.state.doc.lines,
          lineBreak: OO.state.lineBreak,
          length: OO.state.doc.length,
          readOnly: OO.state.readOnly,
          tabSize: OO.state.tabSize,
          selection: OO.state.selection,
          selectionAsSingle: OO.state.selection.asSingle().main,
          zV: OO.state.selection.zV,
          selectionCode: OO.state.sliceDoc(OO.state.selection.main.from, OO.state.selection.main.to),
          selections: OO.state.selection.zV.map((yO => OO.state.sliceDoc(yO.from, yO.to))),
          selectedText: OO.state.selection.zV.some((OO => !OO.empty))
        }))(OO))
      })), uO = function(OO) {
        void 0 === OO && (OO = {});
        var {
          indentWithTab: yO = !0,
          editable: EO = !0,
          readOnly: kO = !1,
          theme: LO = "light",
          placeholder: zO = "",
          basicSetup: BO = !0
        } = OO, HO = [];
        switch (yO && HO.unshift(dO.T.of([Iy])), BO && ("boolean" === typeof BO ? HO.unshift(Cy()) : HO.unshift(Cy(BO))), zO && HO.unshift((0, dO.Y)(zO)), LO) {
          case "light":
            HO.push(tE);
            break;
          case "dark":
            HO.push(VE);
            break;
          case "none":
            break;
          default:
            HO.push(LO)
        }
        return !1 === EO && HO.push(dO.i.editable.of(!1)), kO && HO.push(nO.q.readOnly.of(!0)), [...HO]
      }({
        theme: VO,
        editable: KO,
        readOnly: cO,
        placeholder: RO,
        indentWithTab: FO,
        basicSetup: fO
      }), qO = [TO, lO, ...uO];
      return HO && "function" === typeof HO && qO.push(dO.i.updateListener.of(HO)), qO = qO.concat(QO), (0, zO.useLayoutEffect)((() => {
        if (vO && !jO) {
          var OO = {
              doc: yO,
              selection: EO,
              extensions: qO
            },
            kO = ZO ? nO.q.fromJSON(ZO.json, OO, ZO.fields) : nO.q.create(OO);
          if (sO(kO), !pO) {
            var LO = new dO.i({
              state: kO,
              parent: vO,
              root: GO
            });
            mO(LO), BO && BO(LO, kO)
          }
        }
        return () => {
          pO && (sO(void 0), mO(void 0))
        }
      }), [vO, jO]), (0, zO.useEffect)((() => {
        OO.container && JO(OO.container)
      }), [OO.container]), (0, zO.useEffect)((() => () => {
        pO && (pO.destroy(), mO(void 0)), oO.current && (oO.current.cancel(), oO.current = null)
      }), [pO]), (0, zO.useEffect)((() => {
        hO && pO && pO.focus()
      }), [hO, pO]), (0, zO.useEffect)((() => {
        pO && pO.dispatch({
          effects: nO.K.reconfigure.of(qO)
        })
      }), [VO, QO, tO, gO, wO, bO, DO, UO, RO, KO, cO, FO, fO, kO, HO]), (0, zO.useEffect)((() => {
        if (void 0 !== yO) {
          var OO = pO ? pO.state.doc.toString() : "";
          if (pO && yO !== OO) {
            var EO = () => {
              pO && yO !== pO.state.doc.toString() && pO.dispatch({
                changes: {
                  from: 0,
                  to: pO.state.doc.toString().length,
                  insert: yO || ""
                },
                annotations: [DE.of(!0)]
              })
            };
            oO.current && !oO.current.isDone ? iO.current = EO : EO()
          }
        }
      }), [yO, pO]), {
        state: jO,
        setState: sO,
        view: pO,
        setView: mO,
        container: vO,
        setContainer: JO
      }
    }
    var KE = EO(1265),
      cE = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly", "root", "initialState"],
      FE = (0, zO.forwardRef)(((OO, yO) => {
        var {
          className: EO,
          value: nO = "",
          selection: dO,
          extensions: BO = [],
          onChange: HO,
          onStatistics: QO,
          onCreateEditor: hO,
          onUpdate: VO,
          autoFocus: tO,
          theme: gO = "light",
          height: wO,
          minHeight: bO,
          maxHeight: DO,
          width: UO,
          minWidth: RO,
          maxWidth: KO,
          basicSetup: cO,
          placeholder: FO,
          indentWithTab: fO,
          editable: GO,
          readOnly: ZO,
          root: vO,
          initialState: JO
        } = OO, pO = (0, LO.d)(OO, cE), mO = (0, zO.useRef)(null), {
          state: jO,
          view: sO,
          container: oO,
          setContainer: iO
        } = RE({
          root: vO,
          value: nO,
          autoFocus: tO,
          theme: gO,
          height: wO,
          minHeight: bO,
          maxHeight: DO,
          width: UO,
          minWidth: RO,
          maxWidth: KO,
          basicSetup: cO,
          placeholder: FO,
          indentWithTab: fO,
          editable: GO,
          readOnly: ZO,
          selection: dO,
          onChange: HO,
          onStatistics: QO,
          onCreateEditor: hO,
          onUpdate: VO,
          extensions: BO,
          initialState: JO
        });
        (0, zO.useImperativeHandle)(yO, (() => ({
          editor: mO.current,
          state: jO,
          view: sO
        })), [mO, oO, jO, sO]);
        var lO = (0, zO.useCallback)((OO => {
          mO.current = OO, iO(OO)
        }), [iO]);
        if ("string" !== typeof nO) throw new Error("value must be typeof string but got " + typeof nO);
        var TO = "string" === typeof gO ? "cm-theme-" + gO : "cm-theme";
        return (0, KE.jsx)("div", (0, kO.b)({
          ref: lO,
          className: TO + (EO ? " " + EO : "")
        }, pO))
      }));
    FE.displayName = "CodeMirror";
    const fE = FE
  },
  54450: (OO, yO, EO) => {
    function kO() {
      var OO = arguments[0];
      "string" == typeof OO && (OO = document.createElement(OO));
      var yO = 1,
        EO = arguments[1];
      if (EO && "object" == typeof EO && null == EO.nodeType && !Array.isArray(EO)) {
        for (var kO in EO)
          if (Object.prototype.hasOwnProperty.call(EO, kO)) {
            var zO = EO[kO];
            "string" == typeof zO ? OO.setAttribute(kO, zO) : null != zO && (OO[kO] = zO)
          } yO++
      }
      for (; yO < arguments.length; yO++) LO(OO, arguments[yO]);
      return OO
    }

    function LO(OO, yO) {
      if ("string" == typeof yO) OO.appendChild(document.createTextNode(yO));
      else if (null == yO);
      else if (null != yO.nodeType) OO.appendChild(yO);
      else {
        if (!Array.isArray(yO)) throw new RangeError("Unsupported child node: " + yO);
        for (var EO = 0; EO < yO.length; EO++) LO(OO, yO[EO])
      }
    }
    EO.d(yO, {
      c: () => kO
    })
  },
  54446: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => nO
    });
    const kO = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
      LO = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
      zO = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
    class nO {
      constructor(OO, yO) {
        this.rules = [];
        let {
          finish: EO
        } = yO || {};

        function kO(OO) {
          return /^@/.test(OO) ? [OO] : OO.split(/,\s*/)
        }

        function LO(OO, yO, zO, nO) {
          let dO = [],
            BO = /^@(\w+)\b/.exec(OO[0]),
            HO = BO && "keyframes" == BO[1];
          if (BO && null == yO) return zO.push(OO[0] + ";");
          for (let EO in yO) {
            let nO = yO[EO];
            if (/&/.test(EO)) LO(EO.split(/,\s*/).map((yO => OO.map((OO => yO.replace(/&/, OO))))).reduce(((OO, yO) => OO.concat(yO))), nO, zO);
            else if (nO && "object" == typeof nO) {
              if (!BO) throw new RangeError("The value of a property (" + EO + ") should be a primitive value.");
              LO(kO(EO), nO, dO, HO)
            } else null != nO && dO.push(EO.replace(/_.*/, "").replace(/[A-Z]/g, (OO => "-" + OO.toLowerCase())) + ": " + nO + ";")
          }(dO.length || HO) && zO.push((!EO || BO || nO ? OO : OO.map(EO)).join(", ") + " {" + dO.join(" ") + "}")
        }
        for (let zO in OO) LO(kO(zO), OO[zO], this.rules)
      }
      getRules() {
        return this.rules.join("\n")
      }
      static newName() {
        let OO = zO[kO] || 1;
        return zO[kO] = OO + 1, "\u037c" + OO.toString(36)
      }
      static mount(OO, yO, EO) {
        let kO = OO[LO],
          zO = EO && EO.nonce;
        kO ? zO && kO.setNonce(zO) : kO = new BO(OO, zO), kO.mount(Array.isArray(yO) ? yO : [yO], OO)
      }
    }
    let dO = new Map;
    class BO {
      constructor(OO, yO) {
        let EO = OO.ownerDocument || OO,
          kO = EO.defaultView;
        if (!OO.head && OO.adoptedStyleSheets && kO.CSSStyleSheet) {
          let yO = dO.get(EO);
          if (yO) return OO[LO] = yO;
          this.sheet = new kO.CSSStyleSheet, dO.set(EO, this)
        } else this.styleTag = EO.createElement("style"), yO && this.styleTag.setAttribute("nonce", yO);
        this.modules = [], OO[LO] = this
      }
      mount(OO, yO) {
        let EO = this.sheet,
          kO = 0,
          LO = 0;
        for (let zO = 0; zO < OO.length; zO++) {
          let yO = OO[zO],
            nO = this.modules.indexOf(yO);
          if (nO < LO && nO > -1 && (this.modules.splice(nO, 1), LO--, nO = -1), -1 == nO) {
            if (this.modules.splice(LO++, 0, yO), EO)
              for (let OO = 0; OO < yO.rules.length; OO++) EO.insertRule(yO.rules[OO], kO++)
          } else {
            for (; LO < nO;) kO += this.modules[LO++].rules.length;
            kO += yO.rules.length, LO++
          }
        }
        if (EO) yO.adoptedStyleSheets.indexOf(this.sheet) < 0 && (yO.adoptedStyleSheets = [this.sheet, ...yO.adoptedStyleSheets]);
        else {
          let OO = "";
          for (let yO = 0; yO < this.modules.length; yO++) OO += this.modules[yO].getRules() + "\n";
          this.styleTag.textContent = OO;
          let EO = yO.head || yO;
          this.styleTag.parentNode != EO && EO.insertBefore(this.styleTag, EO.firstChild)
        }
      }
      setNonce(OO) {
        this.styleTag && this.styleTag.getAttribute("nonce") != OO && this.styleTag.setAttribute("nonce", OO)
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);