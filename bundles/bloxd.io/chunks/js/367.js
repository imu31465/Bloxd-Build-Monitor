export const id = 367;
export const ids = [367];
export const modules = {
  55478: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => WD,
      h: () => sD,
      j: () => pD,
      n: () => kO,
      r: () => fD,
      v: () => aO,
      y: () => gD
    });
    var TO = MO(55481),
      SO = MO(55489),
      HO = MO(55507);
    class IO {
      constructor(OO, DO, MO, TO) {
        this.state = OO, this.pos = DO, this.explicit = MO, this.view = TO, this.abortListeners = [], this.abortOnDocChange = !1
      }
      tokenBefore(OO) {
        let DO = (0, HO.eb)(this.state).resolveInner(this.pos, -1);
        for (; DO && OO.indexOf(DO.name) < 0;) DO = DO.parent;
        return DO ? {
          from: DO.from,
          to: this.pos,
          text: this.state.sliceDoc(DO.from, this.pos),
          type: DO.type
        } : null
      }
      matchBefore(OO) {
        let DO = this.state.doc.lineAt(this.pos),
          MO = Math.max(DO.from, this.pos - 250),
          TO = DO.text.slice(MO - DO.from, this.pos - DO.from),
          SO = TO.search(gO(OO, !1));
        return SO < 0 ? null : {
          from: MO + SO,
          to: this.pos,
          text: TO.slice(SO)
        }
      }
      get aborted() {
        return null == this.abortListeners
      }
      addEventListener(OO, DO, MO) {
        "abort" == OO && this.abortListeners && (this.abortListeners.push(DO), MO && MO.onDocChange && (this.abortOnDocChange = !0))
      }
    }

    function uO(OO) {
      let DO = Object.keys(OO).join(""),
        MO = /\w/.test(DO);
      return MO && (DO = DO.replace(/\w/g, "")), `[${MO?"\\w":""}${DO.replace(/[^\w\s]/g,"\\$&")}]`
    }

    function kO(OO) {
      let DO = OO.map((OO => "string" == typeof OO ? {
          label: OO
        } : OO)),
        [MO, TO] = DO.every((OO => /^\w+$/.test(OO.label))) ? [/\w*$/, /\w+$/] : function(OO) {
          let DO = Object.create(null),
            MO = Object.create(null);
          for (let {
              label: SO
            }
            of OO) {
            DO[SO[0]] = !0;
            for (let OO = 1; OO < SO.length; OO++) MO[SO[OO]] = !0
          }
          let TO = uO(DO) + uO(MO) + "*$";
          return [new RegExp("^" + TO), new RegExp(TO)]
        }(DO);
      return OO => {
        let SO = OO.matchBefore(TO);
        return SO || OO.explicit ? {
          from: SO ? SO.from : OO.pos,
          options: DO,
          validFor: MO
        } : null
      }
    }

    function aO(OO, DO) {
      return MO => {
        for (let DO = (0, HO.eb)(MO.state).resolveInner(MO.pos, -1); DO; DO = DO.parent) {
          if (OO.indexOf(DO.name) > -1) return null;
          if (DO.type.isTop) break
        }
        return DO(MO)
      }
    }
    class QO {
      constructor(OO, DO, MO, TO) {
        this.completion = OO, this.source = DO, this.match = MO, this.score = TO
      }
    }

    function LO(OO) {
      return OO.selection.main.from
    }

    function gO(OO, DO) {
      var MO;
      let {
        source: TO
      } = OO, SO = DO && "^" != TO[0], HO = "$" != TO[TO.length - 1];
      return SO || HO ? new RegExp(`${SO?"^":""}(?:${TO})${HO?"$":""}`, null !== (MO = OO.flags) && void 0 !== MO ? MO : OO.ignoreCase ? "i" : "") : OO
    }
    const zO = TO.d.define();

    function EO(OO, DO, MO, SO) {
      let {
        main: HO
      } = OO.selection, IO = MO - HO.from, uO = SO - HO.from;
      return {
        ...OO.changeByRange((kO => {
          if (kO != HO && MO != SO && OO.sliceDoc(kO.from + IO, kO.from + uO) != OO.sliceDoc(MO, SO)) return {
            range: kO
          };
          let aO = OO.toText(DO);
          return {
            changes: {
              from: kO.from + IO,
              to: SO == HO.from ? kO.to : kO.from + uO,
              insert: aO
            },
            range: TO.i.cursor(kO.from + IO + aO.length)
          }
        })),
        scrollIntoView: !0,
        userEvent: "input.complete"
      }
    }
    const PO = new WeakMap;

    function xO(OO) {
      if (!Array.isArray(OO)) return OO;
      let DO = PO.get(OO);
      return DO || PO.set(OO, DO = kO(OO)), DO
    }
    const XO = TO.y.define(),
      pO = TO.y.define();
    class wO {
      constructor(OO) {
        this.pattern = OO, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
        for (let DO = 0; DO < OO.length;) {
          let MO = (0, TO.G)(OO, DO),
            SO = (0, TO.K)(MO);
          this.chars.push(MO);
          let HO = OO.slice(DO, DO + SO),
            IO = HO.toUpperCase();
          this.folded.push((0, TO.G)(IO == HO ? HO.toLowerCase() : IO, 0)), DO += SO
        }
        this.astral = OO.length != this.chars.length
      }
      ret(OO, DO) {
        return this.score = OO, this.matched = DO, this
      }
      match(OO) {
        if (0 == this.pattern.length) return this.ret(-100, []);
        if (OO.length < this.pattern.length) return null;
        let {
          chars: DO,
          folded: MO,
          any: SO,
          precise: HO,
          byWord: IO
        } = this;
        if (1 == DO.length) {
          let SO = (0, TO.G)(OO, 0),
            HO = (0, TO.K)(SO),
            IO = HO == OO.length ? 0 : -100;
          if (SO == DO[0]);
          else {
            if (SO != MO[0]) return null;
            IO += -200
          }
          return this.ret(IO, [0, HO])
        }
        let uO = OO.indexOf(this.pattern);
        if (0 == uO) return this.ret(OO.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
        let kO = DO.length,
          aO = 0;
        if (uO < 0) {
          for (let HO = 0, IO = Math.min(OO.length, 200); HO < IO && aO < kO;) {
            let IO = (0, TO.G)(OO, HO);
            IO != DO[aO] && IO != MO[aO] || (SO[aO++] = HO), HO += (0, TO.K)(IO)
          }
          if (aO < kO) return null
        }
        let QO = 0,
          LO = 0,
          gO = !1,
          zO = 0,
          EO = -1,
          PO = -1,
          xO = /[a-z]/.test(OO),
          XO = !0;
        for (let pO = 0, wO = Math.min(OO.length, 200), CO = 0; pO < wO && LO < kO;) {
          let SO = (0, TO.G)(OO, pO);
          uO < 0 && (QO < kO && SO == DO[QO] && (HO[QO++] = pO), zO < kO && (SO == DO[zO] || SO == MO[zO] ? (0 == zO && (EO = pO), PO = pO + 1, zO++) : zO = 0));
          let aO, wO = SO < 255 ? SO >= 48 && SO <= 57 || SO >= 97 && SO <= 122 ? 2 : SO >= 65 && SO <= 90 ? 1 : 0 : (aO = (0, TO.Z)(SO)) != aO.toLowerCase() ? 1 : aO != aO.toUpperCase() ? 2 : 0;
          (!pO || 1 == wO && xO || 0 == CO && 0 != wO) && (DO[LO] == SO || MO[LO] == SO && (gO = !0) ? IO[LO++] = pO : IO.length && (XO = !1)), CO = wO, pO += (0, TO.K)(SO)
        }
        return LO == kO && 0 == IO[0] && XO ? this.result((gO ? -200 : 0) - 100, IO, OO) : zO == kO && 0 == EO ? this.ret(-200 - OO.length + (PO == OO.length ? 0 : -100), [0, PO]) : uO > -1 ? this.ret(-700 - OO.length, [uO, uO + this.pattern.length]) : zO == kO ? this.ret(-900 - OO.length, [EO, PO]) : LO == kO ? this.result((gO ? -200 : 0) - 100 - 700 + (XO ? 0 : -1100), IO, OO) : 2 == DO.length ? null : this.result((SO[0] ? -700 : 0) - 200 - 1100, SO, OO)
      }
      result(OO, DO, MO) {
        let SO = [],
          HO = 0;
        for (let IO of DO) {
          let OO = IO + (this.astral ? (0, TO.K)((0, TO.G)(MO, IO)) : 1);
          HO && SO[HO - 1] == IO ? SO[HO - 1] = OO : (SO[HO++] = IO, SO[HO++] = OO)
        }
        return this.ret(OO - MO.length, SO)
      }
    }
    class CO {
      constructor(OO) {
        this.pattern = OO, this.matched = [], this.score = 0, this.folded = OO.toLowerCase()
      }
      match(OO) {
        if (OO.length < this.pattern.length) return null;
        let DO = OO.slice(0, this.pattern.length),
          MO = DO == this.pattern ? 0 : DO.toLowerCase() == this.folded ? -200 : null;
        return null == MO ? null : (this.matched = [0, DO.length], this.score = MO + (OO.length == this.pattern.length ? 0 : -100), this)
      }
    }
    const ZO = TO.l.define({
      combine: OO => (0, TO.M)(OO, {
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
        positionInfo: UO,
        filterStrict: !1,
        compareCompletions: (OO, DO) => (OO.sortText || OO.label).localeCompare(DO.sortText || DO.label),
        interactionDelay: 75,
        updateSyncTime: 100
      }, {
        defaultKeymap: (OO, DO) => OO && DO,
        closeOnBlur: (OO, DO) => OO && DO,
        icons: (OO, DO) => OO && DO,
        tooltipClass: (OO, DO) => MO => KO(OO(MO), DO(MO)),
        optionClass: (OO, DO) => MO => KO(OO(MO), DO(MO)),
        addToOptions: (OO, DO) => OO.concat(DO),
        filterStrict: (OO, DO) => OO || DO
      })
    });

    function KO(OO, DO) {
      return OO ? DO ? OO + " " + DO : OO : DO
    }

    function UO(OO, DO, MO, TO, HO, IO) {
      let uO, kO, aO = OO.textDirection == SO.f.RTL,
        QO = aO,
        LO = !1,
        gO = "top",
        zO = DO.left - HO.left,
        EO = HO.right - DO.right,
        PO = TO.right - TO.left,
        xO = TO.bottom - TO.top;
      if (QO && zO < Math.min(PO, EO) ? QO = !1 : !QO && EO < Math.min(PO, zO) && (QO = !0), PO <= (QO ? zO : EO)) uO = Math.max(HO.top, Math.min(MO.top, HO.bottom - xO)) - DO.top, kO = Math.min(400, QO ? zO : EO);
      else {
        LO = !0, kO = Math.min(400, (aO ? DO.right : HO.right - DO.left) - 30);
        let OO = HO.bottom - DO.bottom;
        OO >= xO || OO > DO.top ? uO = MO.bottom - DO.top : (gO = "bottom", uO = DO.bottom - MO.top)
      }
      return {
        style: `${gO}: ${uO/((DO.bottom-DO.top)/IO.offsetHeight)}px; max-width: ${kO/((DO.right-DO.left)/IO.offsetWidth)}px`,
        class: "cm-completionInfo-" + (LO ? aO ? "left-narrow" : "right-narrow" : QO ? "left" : "right")
      }
    }
    const sO = TO.y.define();

    function AO(OO, DO, MO) {
      if (OO <= MO) return {
        from: 0,
        to: OO
      };
      if (DO < 0 && (DO = 0), DO <= OO >> 1) {
        let OO = Math.floor(DO / MO);
        return {
          from: OO * MO,
          to: (OO + 1) * MO
        }
      }
      let TO = Math.floor((OO - DO) / MO);
      return {
        from: OO - (TO + 1) * MO,
        to: OO - TO * MO
      }
    }
    class RO {
      constructor(OO, DO, MO) {
        this.view = OO, this.stateField = DO, this.applyCompletion = MO, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
          read: () => this.measureInfo(),
          write: OO => this.placeInfo(OO),
          key: this
        }, this.space = null, this.currentClass = "";
        let TO = OO.state.field(DO),
          {
            options: SO,
            selected: HO
          } = TO.open,
          IO = OO.state.facet(ZO);
        this.optionContent = function(OO) {
          let DO = OO.addToOptions.slice();
          return OO.icons && DO.push({
            render(OO) {
              let DO = document.createElement("div");
              return DO.classList.add("cm-completionIcon"), OO.type && DO.classList.add(...OO.type.split(/\s+/g).map((OO => "cm-completionIcon-" + OO))), DO.setAttribute("aria-hidden", "true"), DO
            },
            position: 20
          }), DO.push({
            render(OO, DO, MO, TO) {
              let SO = document.createElement("span");
              SO.className = "cm-completionLabel";
              let HO = OO.displayLabel || OO.label,
                IO = 0;
              for (let uO = 0; uO < TO.length;) {
                let OO = TO[uO++],
                  DO = TO[uO++];
                OO > IO && SO.appendChild(document.createTextNode(HO.slice(IO, OO)));
                let MO = SO.appendChild(document.createElement("span"));
                MO.appendChild(document.createTextNode(HO.slice(OO, DO))), MO.className = "cm-completionMatchedText", IO = DO
              }
              return IO < HO.length && SO.appendChild(document.createTextNode(HO.slice(IO))), SO
            },
            position: 50
          }, {
            render(OO) {
              if (!OO.detail) return null;
              let DO = document.createElement("span");
              return DO.className = "cm-completionDetail", DO.textContent = OO.detail, DO
            },
            position: 80
          }), DO.sort(((OO, DO) => OO.position - DO.position)).map((OO => OO.render))
        }(IO), this.optionClass = IO.optionClass, this.tooltipClass = IO.tooltipClass, this.range = AO(SO.length, HO, IO.maxRenderedOptions), this.dom = document.createElement("div"), this.dom.className = "cm-tooltip-autocomplete", this.updateTooltipClass(OO.state), this.dom.addEventListener("mousedown", (MO => {
          let {
            options: TO
          } = OO.state.field(DO).open;
          for (let DO, SO = MO.target; SO && SO != this.dom; SO = SO.parentNode)
            if ("LI" == SO.nodeName && (DO = /-(\d+)$/.exec(SO.id)) && +DO[1] < TO.length) return this.applyCompletion(OO, TO[+DO[1]]), void MO.preventDefault();
          if (MO.target == this.list) {
            let DO = this.list.classList.contains("cm-completionListIncompleteTop") && MO.clientY < this.list.firstChild.getBoundingClientRect().top ? this.range.from - 1 : this.list.classList.contains("cm-completionListIncompleteBottom") && MO.clientY > this.list.lastChild.getBoundingClientRect().bottom ? this.range.to : null;
            null != DO && (OO.dispatch({
              effects: sO.of(DO)
            }), MO.preventDefault())
          }
        })), this.dom.addEventListener("focusout", (DO => {
          let MO = OO.state.field(this.stateField, !1);
          MO && MO.tooltip && OO.state.facet(ZO).closeOnBlur && DO.relatedTarget != OO.contentDOM && OO.dispatch({
            effects: pO.of(null)
          })
        })), this.showOptions(SO, TO.id)
      }
      mount() {
        this.updateSel()
      }
      showOptions(OO, DO) {
        this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(OO, DO, this.range)), this.list.addEventListener("scroll", (() => {
          this.info && this.view.requestMeasure(this.placeInfoReq)
        }))
      }
      update(OO) {
        var DO;
        let MO = OO.state.field(this.stateField),
          TO = OO.startState.field(this.stateField);
        if (this.updateTooltipClass(OO.state), MO != TO) {
          let {
            options: SO,
            selected: HO,
            disabled: IO
          } = MO.open;
          TO.open && TO.open.options == SO || (this.range = AO(SO.length, HO, OO.state.facet(ZO).maxRenderedOptions), this.showOptions(SO, MO.id)), this.updateSel(), IO != (null === (DO = TO.open) || void 0 === DO ? void 0 : DO.disabled) && this.dom.classList.toggle("cm-tooltip-autocomplete-disabled", !!IO)
        }
      }
      updateTooltipClass(OO) {
        let DO = this.tooltipClass(OO);
        if (DO != this.currentClass) {
          for (let OO of this.currentClass.split(" ")) OO && this.dom.classList.remove(OO);
          for (let OO of DO.split(" ")) OO && this.dom.classList.add(OO);
          this.currentClass = DO
        }
      }
      positioned(OO) {
        this.space = OO, this.info && this.view.requestMeasure(this.placeInfoReq)
      }
      updateSel() {
        let OO = this.view.state.field(this.stateField),
          DO = OO.open;
        (DO.selected > -1 && DO.selected < this.range.from || DO.selected >= this.range.to) && (this.range = AO(DO.options.length, DO.selected, this.view.state.facet(ZO).maxRenderedOptions), this.showOptions(DO.options, OO.id));
        let MO = this.updateSelectedOption(DO.selected);
        if (MO) {
          this.destroyInfo();
          let {
            completion: TO
          } = DO.options[DO.selected], {
            info: HO
          } = TO;
          if (!HO) return;
          let IO = "string" === typeof HO ? document.createTextNode(HO) : HO(TO);
          if (!IO) return;
          "then" in IO ? IO.then((DO => {
            DO && this.view.state.field(this.stateField, !1) == OO && this.addInfoPane(DO, TO)
          })).catch((OO => (0, SO._)(this.view.state, OO, "completion info"))) : (this.addInfoPane(IO, TO), MO.setAttribute("aria-describedby", this.info.id))
        }
      }
      addInfoPane(OO, DO) {
        this.destroyInfo();
        let MO = this.info = document.createElement("div");
        if (MO.className = "cm-tooltip cm-completionInfo", MO.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != OO.nodeType) MO.appendChild(OO), this.infoDestroy = null;
        else {
          let {
            dom: DO,
            destroy: TO
          } = OO;
          MO.appendChild(DO), this.infoDestroy = TO || null
        }
        this.dom.appendChild(MO), this.view.requestMeasure(this.placeInfoReq)
      }
      updateSelectedOption(OO) {
        let DO = null;
        for (let MO = this.list.firstChild, TO = this.range.from; MO; MO = MO.nextSibling, TO++) "LI" == MO.nodeName && MO.id ? TO == OO ? MO.hasAttribute("aria-selected") || (MO.setAttribute("aria-selected", "true"), DO = MO) : MO.hasAttribute("aria-selected") && (MO.removeAttribute("aria-selected"), MO.removeAttribute("aria-describedby")) : TO--;
        return DO && function(OO, DO) {
          let MO = OO.getBoundingClientRect(),
            TO = DO.getBoundingClientRect(),
            SO = MO.height / OO.offsetHeight;
          TO.top < MO.top ? OO.scrollTop -= (MO.top - TO.top) / SO : TO.bottom > MO.bottom && (OO.scrollTop += (TO.bottom - MO.bottom) / SO)
        }(this.list, DO), DO
      }
      measureInfo() {
        let OO = this.dom.querySelector("[aria-selected]");
        if (!OO || !this.info) return null;
        let DO = this.dom.getBoundingClientRect(),
          MO = this.info.getBoundingClientRect(),
          TO = OO.getBoundingClientRect(),
          SO = this.space;
        if (!SO) {
          let OO = this.dom.ownerDocument.documentElement;
          SO = {
            left: 0,
            top: 0,
            right: OO.clientWidth,
            bottom: OO.clientHeight
          }
        }
        return TO.top > Math.min(SO.bottom, DO.bottom) - 10 || TO.bottom < Math.max(SO.top, DO.top) + 10 ? null : this.view.state.facet(ZO).positionInfo(this.view, DO, TO, MO, SO, this.dom)
      }
      placeInfo(OO) {
        this.info && (OO ? (OO.style && (this.info.style.cssText = OO.style), this.info.className = "cm-tooltip cm-completionInfo " + (OO.class || "")) : this.info.style.cssText = "top: -1e6px")
      }
      createListBox(OO, DO, MO) {
        const TO = document.createElement("ul");
        TO.id = DO, TO.setAttribute("role", "listbox"), TO.setAttribute("aria-expanded", "true"), TO.setAttribute("aria-label", this.view.state.phrase("Completions")), TO.addEventListener("mousedown", (OO => {
          OO.target == TO && OO.preventDefault()
        }));
        let SO = null;
        for (let HO = MO.from; HO < MO.to; HO++) {
          let {
            completion: IO,
            match: uO
          } = OO[HO], {
            section: kO
          } = IO;
          if (kO) {
            let OO = "string" == typeof kO ? kO : kO.name;
            if (OO != SO && (HO > MO.from || 0 == MO.from))
              if (SO = OO, "string" != typeof kO && kO.header) TO.appendChild(kO.header(kO));
              else {
                TO.appendChild(document.createElement("completion-section")).textContent = OO
              }
          }
          const aO = TO.appendChild(document.createElement("li"));
          aO.id = DO + "-" + HO, aO.setAttribute("role", "option");
          let QO = this.optionClass(IO);
          QO && (aO.className = QO);
          for (let OO of this.optionContent) {
            let DO = OO(IO, this.view.state, this.view, uO);
            DO && aO.appendChild(DO)
          }
        }
        return MO.from && TO.classList.add("cm-completionListIncompleteTop"), MO.to < OO.length && TO.classList.add("cm-completionListIncompleteBottom"), TO
      }
      destroyInfo() {
        this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
      }
      destroy() {
        this.destroyInfo()
      }
    }

    function jO(OO, DO) {
      return MO => new RO(MO, OO, DO)
    }

    function eO(OO) {
      return 100 * (OO.boost || 0) + (OO.apply ? 10 : 0) + (OO.info ? 5 : 0) + (OO.type ? 1 : 0)
    }
    class yO {
      constructor(OO, DO, MO, TO, SO, HO) {
        this.options = OO, this.attrs = DO, this.tooltip = MO, this.timestamp = TO, this.selected = SO, this.disabled = HO
      }
      setSelected(OO, DO) {
        return OO == this.selected || OO >= this.options.length ? this : new yO(this.options, fO(DO, OO), this.tooltip, this.timestamp, OO, this.disabled)
      }
      static build(OO, DO, MO, TO, SO, HO) {
        if (TO && !HO && OO.some((OO => OO.isPending))) return TO.setDisabled();
        let IO = function(OO, DO) {
          let MO = [],
            TO = null,
            SO = null,
            HO = OO => {
              MO.push(OO);
              let {
                section: DO
              } = OO.completion;
              if (DO) {
                TO || (TO = []);
                let OO = "string" == typeof DO ? DO : DO.name;
                TO.some((DO => DO.name == OO)) || TO.push("string" == typeof DO ? {
                  name: OO
                } : DO)
              }
            },
            IO = DO.facet(ZO);
          for (let LO of OO)
            if (LO.hasResult()) {
              let OO = LO.result.getMatch;
              if (!1 === LO.result.filter)
                for (let DO of LO.result.options) HO(new QO(DO, LO.source, OO ? OO(DO) : [], 1e9 - MO.length));
              else {
                let MO, TO = DO.sliceDoc(LO.from, LO.to),
                  uO = IO.filterStrict ? new CO(TO) : new wO(TO);
                for (let DO of LO.result.options)
                  if (MO = uO.match(DO.label)) {
                    let TO = DO.displayLabel ? OO ? OO(DO, MO.matched) : [] : MO.matched,
                      IO = MO.score + (DO.boost || 0);
                    if (HO(new QO(DO, LO.source, TO, IO)), "object" == typeof DO.section && "dynamic" === DO.section.rank) {
                      let {
                        name: OO
                      } = DO.section;
                      SO || (SO = Object.create(null)), SO[OO] = Math.max(IO, SO[OO] || -1e9)
                    }
                  }
              }
            } if (TO) {
            let OO = Object.create(null),
              DO = 0,
              HO = (OO, DO) => ("dynamic" === OO.rank && "dynamic" === DO.rank ? SO[DO.name] - SO[OO.name] : 0) || ("number" == typeof OO.rank ? OO.rank : 1e9) - ("number" == typeof DO.rank ? DO.rank : 1e9) || (OO.name < DO.name ? -1 : 1);
            for (let MO of TO.sort(HO)) DO -= 1e5, OO[MO.name] = DO;
            for (let TO of MO) {
              let {
                section: DO
              } = TO.completion;
              DO && (TO.score += OO["string" == typeof DO ? DO : DO.name])
            }
          }
          let uO = [],
            kO = null,
            aO = IO.compareCompletions;
          for (let QO of MO.sort(((OO, DO) => DO.score - OO.score || aO(OO.completion, DO.completion)))) {
            let OO = QO.completion;
            !kO || kO.label != OO.label || kO.detail != OO.detail || null != kO.type && null != OO.type && kO.type != OO.type || kO.apply != OO.apply || kO.boost != OO.boost ? uO.push(QO) : eO(QO.completion) > eO(kO) && (uO[uO.length - 1] = QO), kO = QO.completion
          }
          return uO
        }(OO, DO);
        if (!IO.length) return TO && OO.some((OO => OO.isPending)) ? TO.setDisabled() : null;
        let uO = DO.facet(ZO).selectOnOpen ? 0 : -1;
        if (TO && TO.selected != uO && -1 != TO.selected) {
          let OO = TO.options[TO.selected].completion;
          for (let DO = 0; DO < IO.length; DO++)
            if (IO[DO].completion == OO) {
              uO = DO;
              break
            }
        }
        return new yO(IO, fO(MO, uO), {
          pos: OO.reduce(((OO, DO) => DO.hasResult() ? Math.min(OO, DO.from) : OO), 1e8),
          create: JO,
          above: SO.aboveCursor
        }, TO ? TO.timestamp : Date.now(), uO, !1)
      }
      map(OO) {
        return new yO(this.options, this.attrs, {
          ...this.tooltip,
          pos: OO.mapPos(this.tooltip.pos)
        }, this.timestamp, this.selected, this.disabled)
      }
      setDisabled() {
        return new yO(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
      }
    }
    class iO {
      constructor(OO, DO, MO) {
        this.active = OO, this.id = DO, this.open = MO
      }
      static start() {
        return new iO(NO, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
      }
      update(OO) {
        let {
          state: DO
        } = OO, MO = DO.facet(ZO), TO = (MO.override || DO.languageDataAt("autocomplete", LO(DO)).map(xO)).map((DO => (this.active.find((OO => OO.source == DO)) || new dO(DO, this.active.some((OO => 0 != OO.state)) ? 1 : 0)).update(OO, MO)));
        TO.length == this.active.length && TO.every(((OO, DO) => OO == this.active[DO])) && (TO = this.active);
        let SO = this.open,
          HO = OO.effects.some((OO => OO.is(hO)));
        SO && OO.docChanged && (SO = SO.map(OO.changes)), OO.selection || TO.some((DO => DO.hasResult() && OO.changes.touchesRange(DO.from, DO.to))) || ! function(OO, DO) {
          if (OO == DO) return !0;
          for (let MO = 0, TO = 0;;) {
            for (; MO < OO.length && !OO[MO].hasResult();) MO++;
            for (; TO < DO.length && !DO[TO].hasResult();) TO++;
            let SO = MO == OO.length,
              HO = TO == DO.length;
            if (SO || HO) return SO == HO;
            if (OO[MO++].result != DO[TO++].result) return !1
          }
        }(TO, this.active) || HO ? SO = yO.build(TO, DO, this.id, SO, MO, HO) : SO && SO.disabled && !TO.some((OO => OO.isPending)) && (SO = null), !SO && TO.every((OO => !OO.isPending)) && TO.some((OO => OO.hasResult())) && (TO = TO.map((OO => OO.hasResult() ? new dO(OO.source, 0) : OO)));
        for (let IO of OO.effects) IO.is(sO) && (SO = SO && SO.setSelected(IO.value, this.id));
        return TO == this.active && SO == this.open ? this : new iO(TO, this.id, SO)
      }
      get tooltip() {
        return this.open ? this.open.tooltip : null
      }
      get attrs() {
        return this.open ? this.open.attrs : this.active.length ? YO : WO
      }
    }
    const YO = {
        "aria-autocomplete": "list"
      },
      WO = {};

    function fO(OO, DO) {
      let MO = {
        "aria-autocomplete": "list",
        "aria-haspopup": "listbox",
        "aria-controls": OO
      };
      return DO > -1 && (MO["aria-activedescendant"] = OO + "-" + DO), MO
    }
    const NO = [];

    function lO(OO, DO) {
      if (OO.isUserEvent("input.complete")) {
        let MO = OO.annotation(zO);
        if (MO && DO.activateOnCompletion(MO)) return 12
      }
      let MO = OO.isUserEvent("input.type");
      return MO && DO.activateOnTyping ? 5 : MO ? 1 : OO.isUserEvent("delete.backward") ? 2 : OO.selection ? 8 : OO.docChanged ? 16 : 0
    }
    class dO {
      constructor(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.source = OO, this.state = DO, this.explicit = MO
      }
      hasResult() {
        return !1
      }
      get isPending() {
        return 1 == this.state
      }
      update(OO, DO) {
        let MO = lO(OO, DO),
          TO = this;
        (8 & MO || 16 & MO && this.touches(OO)) && (TO = new dO(TO.source, 0)), 4 & MO && 0 == TO.state && (TO = new dO(this.source, 1)), TO = TO.updateFor(OO, MO);
        for (let SO of OO.effects)
          if (SO.is(XO)) TO = new dO(TO.source, 1, SO.value);
          else if (SO.is(pO)) TO = new dO(TO.source, 0);
        else if (SO.is(hO))
          for (let OO of SO.value) OO.source == TO.source && (TO = OO);
        return TO
      }
      updateFor(OO, DO) {
        return this.map(OO.changes)
      }
      map(OO) {
        return this
      }
      touches(OO) {
        return OO.changes.touchesRange(LO(OO.state))
      }
    }
    class qO extends dO {
      constructor(OO, DO, MO, TO, SO, HO) {
        super(OO, 3, DO), this.limit = MO, this.result = TO, this.from = SO, this.to = HO
      }
      hasResult() {
        return !0
      }
      updateFor(OO, DO) {
        var MO;
        if (!(3 & DO)) return this.map(OO.changes);
        let TO = this.result;
        TO.map && !OO.changes.empty && (TO = TO.map(TO, OO.changes));
        let SO = OO.changes.mapPos(this.from),
          HO = OO.changes.mapPos(this.to, 1),
          uO = LO(OO.state);
        if (uO > HO || !TO || 2 & DO && (LO(OO.startState) == this.from || uO < this.limit)) return new dO(this.source, 4 & DO ? 1 : 0);
        let kO = OO.changes.mapPos(this.limit);
        return function(OO, DO, MO, TO) {
          if (!OO) return !1;
          let SO = DO.sliceDoc(MO, TO);
          return "function" == typeof OO ? OO(SO, MO, TO, DO) : gO(OO, !0).test(SO)
        }(TO.validFor, OO.state, SO, HO) ? new qO(this.source, this.explicit, kO, TO, SO, HO) : TO.update && (TO = TO.update(TO, SO, HO, new IO(OO.state, uO, !1))) ? new qO(this.source, this.explicit, kO, TO, TO.from, null !== (MO = TO.to) && void 0 !== MO ? MO : LO(OO.state)) : new dO(this.source, 1, this.explicit)
      }
      map(OO) {
        if (OO.empty) return this;
        return (this.result.map ? this.result.map(this.result, OO) : this.result) ? new qO(this.source, this.explicit, OO.mapPos(this.limit), this.result, OO.mapPos(this.from), OO.mapPos(this.to, 1)) : new dO(this.source, 0)
      }
      touches(OO) {
        return OO.changes.touchesRange(this.from, this.to)
      }
    }
    const hO = TO.y.define({
        map: (OO, DO) => OO.map((OO => OO.map(DO)))
      }),
      rO = TO.A.define({
        create: () => iO.start(),
        update: (OO, DO) => OO.update(DO),
        provide: OO => [SO.qb.from(OO, (OO => OO.tooltip)), SO.j.contentAttributes.from(OO, (OO => OO.attrs))]
      });

    function cO(OO, DO) {
      const MO = DO.completion.apply || DO.completion.label;
      let TO = OO.state.field(rO).active.find((OO => OO.source == DO.source));
      return TO instanceof qO && ("string" == typeof MO ? OO.dispatch({
        ...EO(OO.state, MO, TO.from, TO.to),
        annotations: zO.of(DO.completion)
      }) : MO(OO, DO.completion, TO.from, TO.to), !0)
    }
    const JO = jO(rO, cO);

    function BO(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
      return MO => {
        let TO = MO.state.field(rO, !1);
        if (!TO || !TO.open || TO.open.disabled || Date.now() - TO.open.timestamp < MO.state.facet(ZO).interactionDelay) return !1;
        let HO, IO = 1;
        "page" == DO && (HO = (0, SO.E)(MO, TO.open.tooltip)) && (IO = Math.max(2, Math.floor(HO.dom.offsetHeight / HO.dom.querySelector("li").offsetHeight) - 1));
        let {
          length: uO
        } = TO.open.options, kO = TO.open.selected > -1 ? TO.open.selected + IO * (OO ? 1 : -1) : OO ? 0 : uO - 1;
        return kO < 0 ? kO = "page" == DO ? 0 : uO - 1 : kO >= uO && (kO = "page" == DO ? uO - 1 : 0), MO.dispatch({
          effects: sO.of(kO)
        }), !0
      }
    }
    const mO = OO => !!OO.state.field(rO, !1) && (OO.dispatch({
      effects: XO.of(!0)
    }), !0);
    class FO {
      constructor(OO, DO) {
        this.active = OO, this.context = DO, this.time = Date.now(), this.updates = [], this.done = void 0
      }
    }
    const tO = SO.q.fromClass(class {
        constructor(OO) {
          this.view = OO, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
          for (let DO of OO.state.field(rO).active) DO.isPending && this.startQuery(DO)
        }
        update(OO) {
          let DO = OO.state.field(rO),
            MO = OO.state.facet(ZO);
          if (!OO.selectionSet && !OO.docChanged && OO.startState.field(rO) == DO) return;
          let TO = OO.transactions.some((OO => {
            let DO = lO(OO, MO);
            return 8 & DO || (OO.selection || OO.docChanged) && !(3 & DO)
          }));
          for (let uO = 0; uO < this.running.length; uO++) {
            let DO = this.running[uO];
            if (TO || DO.context.abortOnDocChange && OO.docChanged || DO.updates.length + OO.transactions.length > 50 && Date.now() - DO.time > 1e3) {
              for (let OO of DO.context.abortListeners) try {
                OO()
              } catch (IO) {
                (0, SO._)(this.view.state, IO)
              }
              DO.context.abortListeners = null, this.running.splice(uO--, 1)
            } else DO.updates.push(...OO.transactions)
          }
          this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), OO.transactions.some((OO => OO.effects.some((OO => OO.is(XO))))) && (this.pendingStart = !0);
          let HO = this.pendingStart ? 50 : MO.activateOnTypingDelay;
          if (this.debounceUpdate = DO.active.some((OO => OO.isPending && !this.running.some((DO => DO.active.source == OO.source)))) ? setTimeout((() => this.startUpdate()), HO) : -1, 0 != this.composing)
            for (let SO of OO.transactions) SO.isUserEvent("input.type") ? this.composing = 2 : 2 == this.composing && SO.selection && (this.composing = 3)
        }
        startUpdate() {
          this.debounceUpdate = -1, this.pendingStart = !1;
          let {
            state: OO
          } = this.view, DO = OO.field(rO);
          for (let MO of DO.active) MO.isPending && !this.running.some((OO => OO.active.source == MO.source)) && this.startQuery(MO);
          this.running.length && DO.open && DO.open.disabled && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(ZO).updateSyncTime))
        }
        startQuery(OO) {
          let {
            state: DO
          } = this.view, MO = LO(DO), TO = new IO(DO, MO, OO.explicit, this.view), HO = new FO(OO, TO);
          this.running.push(HO), Promise.resolve(OO.source(TO)).then((OO => {
            HO.context.aborted || (HO.done = OO || null, this.scheduleAccept())
          }), (OO => {
            this.view.dispatch({
              effects: pO.of(null)
            }), (0, SO._)(this.view.state, OO)
          }))
        }
        scheduleAccept() {
          this.running.every((OO => void 0 !== OO.done)) ? this.accept() : this.debounceAccept < 0 && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(ZO).updateSyncTime))
        }
        accept() {
          var OO;
          this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
          let DO = [],
            MO = this.view.state.facet(ZO),
            TO = this.view.state.field(rO);
          for (let SO = 0; SO < this.running.length; SO++) {
            let HO = this.running[SO];
            if (void 0 === HO.done) continue;
            if (this.running.splice(SO--, 1), HO.done) {
              let TO = LO(HO.updates.length ? HO.updates[0].startState : this.view.state),
                SO = Math.min(TO, HO.done.from + (HO.active.explicit ? 0 : 1)),
                IO = new qO(HO.active.source, HO.active.explicit, SO, HO.done, HO.done.from, null !== (OO = HO.done.to) && void 0 !== OO ? OO : TO);
              for (let OO of HO.updates) IO = IO.update(OO, MO);
              if (IO.hasResult()) {
                DO.push(IO);
                continue
              }
            }
            let IO = TO.active.find((OO => OO.source == HO.active.source));
            if (IO && IO.isPending)
              if (null == HO.done) {
                let OO = new dO(HO.active.source, 0);
                for (let DO of HO.updates) OO = OO.update(DO, MO);
                OO.isPending || DO.push(OO)
              } else this.startQuery(IO)
          }(DO.length || TO.open && TO.open.disabled) && this.view.dispatch({
            effects: hO.of(DO)
          })
        }
      }, {
        eventHandlers: {
          blur(OO) {
            let DO = this.view.state.field(rO, !1);
            if (DO && DO.tooltip && this.view.state.facet(ZO).closeOnBlur) {
              let MO = DO.open && (0, SO.E)(this.view, DO.open.tooltip);
              MO && MO.dom.contains(OO.relatedTarget) || setTimeout((() => this.view.dispatch({
                effects: pO.of(null)
              })), 10)
            }
          },
          compositionstart() {
            this.composing = 1
          },
          compositionend() {
            3 == this.composing && setTimeout((() => this.view.dispatch({
              effects: XO.of(!1)
            })), 20), this.composing = 0
          }
        }
      }),
      oO = "object" == typeof navigator && /Win/.test(navigator.platform),
      vO = TO.n.highest(SO.j.domEventHandlers({
        keydown(OO, DO) {
          let MO = DO.state.field(rO, !1);
          if (!MO || !MO.open || MO.open.disabled || MO.open.selected < 0 || OO.key.length > 1 || OO.ctrlKey && (!oO || !OO.altKey) || OO.metaKey) return !1;
          let TO = MO.open.options[MO.open.selected],
            SO = MO.active.find((OO => OO.source == TO.source)),
            HO = TO.completion.commitCharacters || SO.result.commitCharacters;
          return HO && HO.indexOf(OO.key) > -1 && cO(DO, TO), !1
        }
      })),
      VO = SO.j.baseTheme({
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
    class bO {
      constructor(OO, DO, MO, TO) {
        this.field = OO, this.line = DO, this.from = MO, this.to = TO
      }
    }
    class GO {
      constructor(OO, DO, MO) {
        this.field = OO, this.from = DO, this.to = MO
      }
      map(OO) {
        let DO = OO.mapPos(this.from, -1, TO.m.TrackDel),
          MO = OO.mapPos(this.to, 1, TO.m.TrackDel);
        return null == DO || null == MO ? null : new GO(this.field, DO, MO)
      }
    }
    class nO {
      constructor(OO, DO) {
        this.lines = OO, this.fieldPositions = DO
      }
      instantiate(OO, DO) {
        let MO = [],
          TO = [DO],
          SO = OO.doc.lineAt(DO),
          IO = /^\s*/.exec(SO.text)[0];
        for (let kO of this.lines) {
          if (MO.length) {
            let MO = IO,
              SO = /^\t*/.exec(kO)[0].length;
            for (let DO = 0; DO < SO; DO++) MO += OO.facet(HO.W);
            TO.push(DO + MO.length - SO), kO = MO + kO.slice(SO)
          }
          MO.push(kO), DO += kO.length + 1
        }
        let uO = this.fieldPositions.map((OO => new GO(OO.field, TO[OO.line] + OO.from, TO[OO.line] + OO.to)));
        return {
          text: MO,
          nL: uO
        }
      }
      static parse(OO) {
        let DO, MO = [],
          TO = [],
          SO = [];
        for (let HO of OO.split(/\r\n?|\n/)) {
          for (; DO = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(HO);) {
            let OO = DO[1] ? +DO[1] : null,
              IO = DO[2] || DO[3] || "",
              uO = -1,
              kO = IO.replace(/\\[{}]/g, (OO => OO[1]));
            for (let DO = 0; DO < MO.length; DO++)(null != OO ? MO[DO].seq == OO : kO && MO[DO].name == kO) && (uO = DO);
            if (uO < 0) {
              let DO = 0;
              for (; DO < MO.length && (null == OO || null != MO[DO].seq && MO[DO].seq < OO);) DO++;
              MO.splice(DO, 0, {
                seq: OO,
                name: kO
              }), uO = DO;
              for (let OO of SO) OO.field >= uO && OO.field++
            }
            for (let MO of SO)
              if (MO.line == TO.length && MO.from > DO.index) {
                let OO = DO[2] ? 3 + (DO[1] || "").length : 2;
                MO.from -= OO, MO.to -= OO
              } SO.push(new bO(uO, TO.length, DO.index, DO.index + kO.length)), HO = HO.slice(0, DO.index) + IO + HO.slice(DO.index + DO[0].length)
          }
          HO = HO.replace(/\\([{}])/g, ((OO, DO, MO) => {
            for (let HO of SO) HO.line == TO.length && HO.from > MO && (HO.from--, HO.to--);
            return DO
          })), TO.push(HO)
        }
        return new nO(TO, SO)
      }
    }
    let OD = SO.b.widget({
        widget: new class extends SO.t {
          toDOM() {
            let OO = document.createElement("span");
            return OO.className = "cm-snippetFieldPosition", OO
          }
          ignoreEvent() {
            return !1
          }
        }
      }),
      DD = SO.b.mark({
        class: "cm-snippetField"
      });
    class MD {
      constructor(OO, DO) {
        this.nL = OO, this.active = DO, this.deco = SO.b.set(OO.map((OO => (OO.from == OO.to ? OD : DD).range(OO.from, OO.to))), !0)
      }
      map(OO) {
        let DO = [];
        for (let MO of this.nL) {
          let TO = MO.map(OO);
          if (!TO) return null;
          DO.push(TO)
        }
        return new MD(DO, this.active)
      }
      selectionInsideField(OO) {
        return OO.nL.every((OO => this.nL.some((DO => DO.field == this.active && DO.from <= OO.from && DO.to >= OO.to))))
      }
    }
    const TD = TO.y.define({
        map: (OO, DO) => OO && OO.map(DO)
      }),
      SD = TO.y.define(),
      HD = TO.A.define({
        create: () => null,
        update(OO, DO) {
          for (let MO of DO.effects) {
            if (MO.is(TD)) return MO.value;
            if (MO.is(SD) && OO) return new MD(OO.nL, MO.value)
          }
          return OO && DO.docChanged && (OO = OO.map(DO.changes)), OO && DO.selection && !OO.selectionInsideField(DO.selection) && (OO = null), OO
        },
        provide: OO => SO.j.eS.from(OO, (OO => OO ? OO.deco : SO.b.none))
      });

    function ID(OO, DO) {
      return TO.i.create(OO.filter((OO => OO.field == DO)).map((OO => TO.i.range(OO.from, OO.to))))
    }

    function uD(OO) {
      let DO = nO.parse(OO);
      return (OO, MO, SO, HO) => {
        let {
          text: IO,
          nL: uO
        } = DO.instantiate(OO.state, SO), {
          main: kO
        } = OO.state.selection, aO = {
          changes: {
            from: SO,
            to: HO == kO.from ? kO.to : HO,
            insert: TO.B.of(IO)
          },
          scrollIntoView: !0,
          annotations: MO ? [zO.of(MO), TO.C.userEvent.of("input.complete")] : void 0
        };
        if (uO.length && (aO.selection = ID(uO, 0)), uO.some((OO => OO.field > 0))) {
          let DO = new MD(uO, 0),
            MO = aO.effects = [TD.of(DO)];
          void 0 === OO.state.field(HD, !1) && MO.push(TO.y.appendConfig.of([HD, LD, zD, VO]))
        }
        OO.dispatch(OO.state.update(aO))
      }
    }

    function kD(OO) {
      return DO => {
        let {
          state: MO,
          dispatch: TO
        } = DO, SO = MO.field(HD, !1);
        if (!SO || OO < 0 && 0 == SO.active) return !1;
        let HO = SO.active + OO,
          IO = OO > 0 && !SO.nL.some((DO => DO.field == HO + OO));
        return TO(MO.update({
          selection: ID(SO.nL, HO),
          effects: TD.of(IO ? null : new MD(SO.nL, HO)),
          scrollIntoView: !0
        })), !0
      }
    }
    const aD = [{
        key: "Tab",
        run: kD(1),
        shift: kD(-1)
      }, {
        key: "Escape",
        run: OO => {
          let {
            state: DO,
            dispatch: MO
          } = OO;
          return !!DO.field(HD, !1) && (MO(DO.update({
            effects: TD.of(null)
          })), !0)
        }
      }],
      QD = TO.l.define({
        combine: OO => OO.length ? OO[0] : aD
      }),
      LD = TO.n.highest(SO.W.compute([QD], (OO => OO.facet(QD))));

    function gD(OO, DO) {
      return {
        ...DO,
        apply: uD(OO)
      }
    }
    const zD = SO.j.domEventHandlers({
      mousedown(OO, DO) {
        let MO, TO = DO.state.field(HD, !1);
        if (!TO || null == (MO = DO.posAtCoords({
            x: OO.clientX,
            y: OO.clientY
          }))) return !1;
        let SO = TO.nL.find((OO => OO.from <= MO && OO.to >= MO));
        return !(!SO || SO.field == TO.active) && (DO.dispatch({
          selection: ID(TO.nL, SO.field),
          effects: TD.of(TO.nL.some((OO => OO.field > SO.field)) ? new MD(TO.nL, SO.field) : null),
          scrollIntoView: !0
        }), !0)
      }
    });
    const ED = {
        brackets: ["(", "[", "{", "'", '"'],
        before: ")]}:;>",
        stringPrefixes: []
      },
      PD = TO.y.define({
        map(OO, DO) {
          let MO = DO.mapPos(OO, -1, TO.m.TrackAfter);
          return null == MO ? void 0 : MO
        }
      }),
      xD = new class extends TO.v {};
    xD.startSide = 1, xD.endSide = -1;
    const XD = TO.A.define({
      create: () => TO.u.empty,
      update(OO, DO) {
        if (OO = OO.map(DO.changes), DO.selection) {
          let MO = DO.state.doc.lineAt(DO.selection.main.head);
          OO = OO.update({
            filter: OO => OO >= MO.from && OO <= MO.to
          })
        }
        for (let MO of DO.effects) MO.is(PD) && (OO = OO.update({
          add: [xD.range(MO.value, MO.value + 1)]
        }));
        return OO
      }
    });

    function pD() {
      return [UD, XD]
    }
    const wD = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";

    function CD(OO) {
      for (let DO = 0; DO < 16; DO += 2)
        if (wD.charCodeAt(DO) == OO) return wD.charAt(DO + 1);
      return (0, TO.Z)(OO < 128 ? OO : OO + 1)
    }

    function ZD(OO, DO) {
      return OO.languageDataAt("closeBrackets", DO)[0] || ED
    }
    const KD = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      UD = SO.j.inputHandler.of(((OO, DO, MO, SO) => {
        if ((KD ? OO.composing : OO.compositionStarted) || OO.state.readOnly) return !1;
        let HO = OO.state.selection.main;
        if (SO.length > 2 || 2 == SO.length && 1 == (0, TO.K)((0, TO.G)(SO, 0)) || DO != HO.from || MO != HO.to) return !1;
        let IO = function(OO, DO) {
          let MO = ZD(OO, OO.selection.main.head),
            SO = MO.brackets || ED.brackets;
          for (let HO of SO) {
            let IO = CD((0, TO.G)(HO, 0));
            if (DO == HO) return IO == HO ? yD(OO, HO, SO.indexOf(HO + HO + HO) > -1, MO) : jD(OO, HO, IO, MO.before || ED.before);
            if (DO == IO && AD(OO, OO.selection.main.from)) return eD(OO, HO, IO)
          }
          return null
        }(OO.state, SO);
        return !!IO && (OO.dispatch(IO), !0)
      })),
      sD = [{
        key: "Backspace",
        run: OO => {
          let {
            state: DO,
            dispatch: MO
          } = OO;
          if (DO.readOnly) return !1;
          let SO = ZD(DO, DO.selection.main.head).brackets || ED.brackets,
            HO = null,
            IO = DO.changeByRange((OO => {
              if (OO.empty) {
                let MO = function(OO, DO) {
                  let MO = OO.sliceString(DO - 2, DO);
                  return (0, TO.K)((0, TO.G)(MO, 0)) == MO.length ? MO : MO.slice(1)
                }(DO.doc, OO.head);
                for (let HO of SO)
                  if (HO == MO && RD(DO.doc, OO.head) == CD((0, TO.G)(HO, 0))) return {
                    changes: {
                      from: OO.head - HO.length,
                      to: OO.head + HO.length
                    },
                    range: TO.i.cursor(OO.head - HO.length)
                  }
              }
              return {
                range: HO = OO
              }
            }));
          return HO || MO(DO.update(IO, {
            scrollIntoView: !0,
            userEvent: "delete.backward"
          })), !HO
        }
      }];

    function AD(OO, DO) {
      let MO = !1;
      return OO.field(XD).between(0, OO.doc.length, (OO => {
        OO == DO && (MO = !0)
      })), MO
    }

    function RD(OO, DO) {
      let MO = OO.sliceString(DO, DO + 2);
      return MO.slice(0, (0, TO.K)((0, TO.G)(MO, 0)))
    }

    function jD(OO, DO, MO, SO) {
      let HO = null,
        IO = OO.changeByRange((IO => {
          if (!IO.empty) return {
            changes: [{
              insert: DO,
              from: IO.from
            }, {
              insert: MO,
              from: IO.to
            }],
            effects: PD.of(IO.to + DO.length),
            range: TO.i.range(IO.anchor + DO.length, IO.head + DO.length)
          };
          let uO = RD(OO.doc, IO.head);
          return !uO || /\s/.test(uO) || SO.indexOf(uO) > -1 ? {
            changes: {
              insert: DO + MO,
              from: IO.head
            },
            effects: PD.of(IO.head + DO.length),
            range: TO.i.cursor(IO.head + DO.length)
          } : {
            range: HO = IO
          }
        }));
      return HO ? null : OO.update(IO, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function eD(OO, DO, MO) {
      let SO = null,
        HO = OO.changeByRange((DO => DO.empty && RD(OO.doc, DO.head) == MO ? {
          changes: {
            from: DO.head,
            to: DO.head + MO.length,
            insert: MO
          },
          range: TO.i.cursor(DO.head + MO.length)
        } : SO = {
          range: DO
        }));
      return SO ? null : OO.update(HO, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function yD(OO, DO, MO, SO) {
      let IO = SO.stringPrefixes || ED.stringPrefixes,
        uO = null,
        kO = OO.changeByRange((SO => {
          if (!SO.empty) return {
            changes: [{
              insert: DO,
              from: SO.from
            }, {
              insert: DO,
              from: SO.to
            }],
            effects: PD.of(SO.to + DO.length),
            range: TO.i.range(SO.anchor + DO.length, SO.head + DO.length)
          };
          let kO, aO = SO.head,
            QO = RD(OO.doc, aO);
          if (QO == DO) {
            if (iD(OO, aO)) return {
              changes: {
                insert: DO + DO,
                from: aO
              },
              effects: PD.of(aO + DO.length),
              range: TO.i.cursor(aO + DO.length)
            };
            if (AD(OO, aO)) {
              let SO = MO && OO.sliceDoc(aO, aO + 3 * DO.length) == DO + DO + DO ? DO + DO + DO : DO;
              return {
                changes: {
                  from: aO,
                  to: aO + SO.length,
                  insert: SO
                },
                range: TO.i.cursor(aO + SO.length)
              }
            }
          } else {
            if (MO && OO.sliceDoc(aO - 2 * DO.length, aO) == DO + DO && (kO = YD(OO, aO - 2 * DO.length, IO)) > -1 && iD(OO, kO)) return {
              changes: {
                insert: DO + DO + DO + DO,
                from: aO
              },
              effects: PD.of(aO + DO.length),
              range: TO.i.cursor(aO + DO.length)
            };
            if (OO.charCategorizer(aO)(QO) != TO.g.Word && YD(OO, aO, IO) > -1 && ! function(OO, DO, MO, TO) {
                let SO = (0, HO.eb)(OO).resolveInner(DO, -1),
                  IO = TO.reduce(((OO, DO) => Math.max(OO, DO.length)), 0);
                for (let HO = 0; HO < 5; HO++) {
                  let HO = OO.sliceDoc(SO.from, Math.min(SO.to, SO.from + MO.length + IO)),
                    uO = HO.indexOf(MO);
                  if (!uO || uO > -1 && TO.indexOf(HO.slice(0, uO)) > -1) {
                    let DO = SO.firstChild;
                    for (; DO && DO.from == SO.from && DO.to - DO.from > MO.length + uO;) {
                      if (OO.sliceDoc(DO.to - MO.length, DO.to) == MO) return !1;
                      DO = DO.firstChild
                    }
                    return !0
                  }
                  let kO = SO.to == DO && SO.parent;
                  if (!kO) break;
                  SO = kO
                }
                return !1
              }(OO, aO, DO, IO)) return {
              changes: {
                insert: DO + DO,
                from: aO
              },
              effects: PD.of(aO + DO.length),
              range: TO.i.cursor(aO + DO.length)
            }
          }
          return {
            range: uO = SO
          }
        }));
      return uO ? null : OO.update(kO, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function iD(OO, DO) {
      let MO = (0, HO.eb)(OO).resolveInner(DO + 1);
      return MO.parent && MO.from == DO
    }

    function YD(OO, DO, MO) {
      let SO = OO.charCategorizer(DO);
      if (SO(OO.sliceDoc(DO - 1, DO)) != TO.g.Word) return DO;
      for (let HO of MO) {
        let MO = DO - HO.length;
        if (OO.sliceDoc(MO, DO) == HO && SO(OO.sliceDoc(MO - 1, MO)) != TO.g.Word) return MO
      }
      return -1
    }

    function WD() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [vO, rO, ZO.of(OO), tO, ND, VO]
    }
    const fD = [{
        key: "Ctrl-Space",
        run: mO
      }, {
        mac: "Alt-`",
        run: mO
      }, {
        mac: "Alt-i",
        run: mO
      }, {
        key: "Escape",
        run: OO => {
          let DO = OO.state.field(rO, !1);
          return !(!DO || !DO.active.some((OO => 0 != OO.state))) && (OO.dispatch({
            effects: pO.of(null)
          }), !0)
        }
      }, {
        key: "ArrowDown",
        run: BO(!0)
      }, {
        key: "ArrowUp",
        run: BO(!1)
      }, {
        key: "PageDown",
        run: BO(!0, "page")
      }, {
        key: "PageUp",
        run: BO(!1, "page")
      }, {
        key: "Enter",
        run: OO => {
          let DO = OO.state.field(rO, !1);
          return !(OO.state.readOnly || !DO || !DO.open || DO.open.selected < 0 || DO.open.disabled || Date.now() - DO.open.timestamp < OO.state.facet(ZO).interactionDelay) && cO(OO, DO.open.options[DO.open.selected])
        }
      }],
      ND = TO.n.highest(SO.W.computeN([ZO], (OO => OO.facet(ZO).defaultKeymap ? [fD] : [])))
  },
  55628: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => aO,
      f: () => gO,
      g: () => QO,
      k: () => LO
    });
    var TO = MO(55481);
    class SO {
      constructor(OO, DO, MO, TO) {
        this.origin = OO, this.changes = DO, this.effects = MO, this.clientID = TO
      }
    }
    class HO {
      constructor(OO, DO) {
        this.version = OO, this.unconfirmed = DO
      }
    }
    const IO = TO.l.define({
        combine(OO) {
          let DO = (0, TO.M)(OO, {
            startVersion: 0,
            clientID: null,
            sharedEffects: () => []
          }, {
            generatedID: OO => OO
          });
          return null == DO.clientID && (DO.clientID = OO.length && OO[0].generatedID || ""), DO
        }
      }),
      uO = TO.d.define(),
      kO = TO.A.define({
        create: OO => new HO(OO.facet(IO).startVersion, []),
        update(OO, DO) {
          let MO = DO.annotation(uO);
          if (MO) return MO;
          let {
            sharedEffects: TO,
            clientID: kO
          } = DO.startState.facet(IO), aO = TO(DO);
          return aO.length || !DO.changes.empty ? new HO(OO.version, OO.unconfirmed.concat(new SO(DO, DO.changes, aO, kO))) : OO
        }
      });

    function aO() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [kO, IO.of(Object.assign({
        generatedID: Math.floor(1e9 * Math.random()).toString(36)
      }, OO))]
    }

    function QO(OO, DO) {
      let {
        version: MO,
        unconfirmed: aO
      } = OO.field(kO), {
        clientID: QO
      } = OO.facet(IO);
      MO += DO.length;
      let LO = [],
        gO = null,
        zO = 0;
      for (let SO of DO) {
        let OO = zO < aO.length ? aO[zO] : null;
        OO && OO.clientID == SO.clientID ? (gO && (gO = gO.map(OO.changes, !0)), LO = TO.y.mapEffects(LO, SO.changes), zO++) : (LO = TO.y.mapEffects(LO, SO.changes), SO.effects && (LO = LO.concat(SO.effects)), gO = gO ? gO.compose(SO.changes) : SO.changes)
      }
      if (zO && (aO = aO.slice(zO)), aO.length && (gO && (aO = aO.map((OO => {
          let DO = OO.changes.map(gO);
          return gO = gO.map(OO.changes, !0), new SO(OO.origin, DO, TO.y.mapEffects(OO.effects, gO), QO)
        }))), LO.length)) {
        let OO = aO.reduce(((OO, DO) => OO.compose(DO.changes)), TO.ChangeSet.empty(aO[0].changes.length));
        LO = TO.y.mapEffects(LO, OO)
      }
      return gO ? OO.update({
        changes: gO,
        effects: LO,
        annotations: [TO.C.addToHistory.of(!1), TO.C.remote.of(!0), uO.of(new HO(MO, aO))],
        filter: !1
      }) : OO.update({
        annotations: [uO.of(new HO(MO, aO))]
      })
    }

    function LO(OO) {
      return OO.field(kO).unconfirmed
    }

    function gO(OO) {
      return OO.field(kO).version
    }
  },
  55528: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => PD
    });
    var TO = MO(55511);
    class SO {
      constructor(OO, DO, MO, TO, SO, HO, IO, uO, kO) {
        let aO = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          QO = arguments.length > 10 ? arguments[10] : void 0;
        this.p = OO, this.stack = DO, this.state = MO, this.reducePos = TO, this.pos = SO, this.score = HO, this.buffer = IO, this.bufferBase = uO, this.curContext = kO, this.lookAhead = aO, this.parent = QO
      }
      toString() {
        return `[${this.stack.filter(((OO,DO)=>DO%3==0)).concat(this.state)}]@${this.pos}${this.score?"!"+this.score:""}`
      }
      static start(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          TO = OO.parser.context;
        return new SO(OO, [], DO, MO, MO, 0, [], 0, TO ? new HO(TO, TO.start) : null, 0, null)
      }
      get context() {
        return this.curContext ? this.curContext.context : null
      }
      pushState(OO, DO) {
        this.stack.push(this.state, DO, this.bufferBase + this.buffer.length), this.state = OO
      }
      reduce(OO) {
        var DO;
        let MO = OO >> 19,
          TO = 65535 & OO,
          {
            parser: SO
          } = this.p,
          HO = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos),
          IO = SO.dynamicPrecedence(TO);
        if (IO && (this.score += IO), 0 == MO) return this.pushState(SO.getGoto(this.state, TO, !0), this.reducePos), TO < SO.minRepeatTerm && this.storeNode(TO, this.reducePos, this.reducePos, HO ? 8 : 4, !0), void this.reduceContext(TO, this.reducePos);
        let uO = this.stack.length - 3 * (MO - 1) - (262144 & OO ? 6 : 0),
          kO = uO ? this.stack[uO - 2] : this.p.nL[0].from,
          aO = this.reducePos - kO;
        aO >= 2e3 && !(null === (DO = this.p.parser.nodeSet.types[TO]) || void 0 === DO ? void 0 : DO.isAnonymous) && (kO == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = aO) : this.p.lastBigReductionSize < aO && (this.p.bigReductionCount = 1, this.p.lastBigReductionStart = kO, this.p.lastBigReductionSize = aO));
        let QO = uO ? this.stack[uO - 1] : 0,
          LO = this.bufferBase + this.buffer.length - QO;
        if (TO < SO.minRepeatTerm || 131072 & OO) {
          let OO = SO.stateFlag(this.state, 1) ? this.pos : this.reducePos;
          this.storeNode(TO, kO, OO, LO + 4, !0)
        }
        if (262144 & OO) this.state = this.stack[uO];
        else {
          let OO = this.stack[uO - 3];
          this.state = SO.getGoto(OO, TO, !0)
        }
        for (; this.stack.length > uO;) this.stack.pop();
        this.reduceContext(TO, kO)
      }
      storeNode(OO, DO, MO) {
        let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
          SO = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (0 == OO && (!this.stack.length || this.stack[this.stack.length - 1] < this.buffer.length + this.bufferBase)) {
          let OO = this,
            TO = this.buffer.length;
          if (0 == TO && OO.parent && (TO = OO.bufferBase - OO.parent.bufferBase, OO = OO.parent), TO > 0 && 0 == OO.buffer[TO - 4] && OO.buffer[TO - 1] > -1) {
            if (DO == MO) return;
            if (OO.buffer[TO - 2] >= DO) return void(OO.buffer[TO - 2] = MO)
          }
        }
        if (SO && this.pos != MO) {
          let SO = this.buffer.length;
          if (SO > 0 && (0 != this.buffer[SO - 4] || this.buffer[SO - 1] < 0)) {
            let OO = !1;
            for (let DO = SO; DO > 0 && this.buffer[DO - 2] > MO; DO -= 4)
              if (this.buffer[DO - 1] >= 0) {
                OO = !0;
                break
              } if (OO)
              for (; SO > 0 && this.buffer[SO - 2] > MO;) this.buffer[SO] = this.buffer[SO - 4], this.buffer[SO + 1] = this.buffer[SO - 3], this.buffer[SO + 2] = this.buffer[SO - 2], this.buffer[SO + 3] = this.buffer[SO - 1], SO -= 4, TO > 4 && (TO -= 4)
          }
          this.buffer[SO] = OO, this.buffer[SO + 1] = DO, this.buffer[SO + 2] = MO, this.buffer[SO + 3] = TO
        } else this.buffer.push(OO, DO, MO, TO)
      }
      shift(OO, DO, MO, TO) {
        if (131072 & OO) this.pushState(65535 & OO, this.pos);
        else if (0 == (262144 & OO)) {
          let SO = OO,
            {
              parser: HO
            } = this.p;
          this.pos = TO;
          let IO = HO.stateFlag(SO, 1);
          !IO && (TO > MO || DO <= HO.maxNode) && (this.reducePos = TO), this.pushState(SO, IO ? MO : Math.min(MO, this.reducePos)), this.shiftContext(DO, MO), DO <= HO.maxNode && this.buffer.push(DO, MO, TO, 4)
        } else this.pos = TO, this.shiftContext(DO, MO), DO <= this.p.parser.maxNode && this.buffer.push(DO, MO, TO, 4)
      }
      apply(OO, DO, MO, TO) {
        65536 & OO ? this.reduce(OO) : this.shift(OO, DO, MO, TO)
      }
      useNode(OO, DO) {
        let MO = this.p.reused.length - 1;
        (MO < 0 || this.p.reused[MO] != OO) && (this.p.reused.push(OO), MO++);
        let TO = this.pos;
        this.reducePos = this.pos = TO + OO.length, this.pushState(DO, TO), this.buffer.push(MO, TO, this.reducePos, -1), this.curContext && this.updateContext(this.curContext.tracker.reuse(this.curContext.context, OO, this, this.p.stream.reset(this.pos - OO.length)))
      }
      split() {
        let OO = this,
          DO = OO.buffer.length;
        for (; DO > 0 && OO.buffer[DO - 2] > OO.reducePos;) DO -= 4;
        let MO = OO.buffer.slice(DO),
          TO = OO.bufferBase + DO;
        for (; OO && TO == OO.bufferBase;) OO = OO.parent;
        return new SO(this.p, this.stack.slice(), this.state, this.reducePos, this.pos, this.score, MO, TO, this.curContext, this.lookAhead, OO)
      }
      recoverByDelete(OO, DO) {
        let MO = OO <= this.p.parser.maxNode;
        MO && this.storeNode(OO, this.pos, DO, 4), this.storeNode(0, this.pos, DO, MO ? 8 : 4), this.pos = this.reducePos = DO, this.score -= 190
      }
      canShift(OO) {
        for (let DO = new IO(this);;) {
          let MO = this.p.parser.stateSlot(DO.state, 4) || this.p.parser.hasAction(DO.state, OO);
          if (0 == MO) return !1;
          if (0 == (65536 & MO)) return !0;
          DO.reduce(MO)
        }
      }
      recoverByInsert(OO) {
        if (this.stack.length >= 300) return [];
        let DO = this.p.parser.nextStates(this.state);
        if (DO.length > 8 || this.stack.length >= 120) {
          let MO = [];
          for (let TO, SO = 0; SO < DO.length; SO += 2)(TO = DO[SO + 1]) != this.state && this.p.parser.hasAction(TO, OO) && MO.push(DO[SO], TO);
          if (this.stack.length < 120)
            for (let OO = 0; MO.length < 8 && OO < DO.length; OO += 2) {
              let TO = DO[OO + 1];
              MO.some(((OO, DO) => 1 & DO && OO == TO)) || MO.push(DO[OO], TO)
            }
          DO = MO
        }
        let MO = [];
        for (let TO = 0; TO < DO.length && MO.length < 4; TO += 2) {
          let OO = DO[TO + 1];
          if (OO == this.state) continue;
          let SO = this.split();
          SO.pushState(OO, this.pos), SO.storeNode(0, SO.pos, SO.pos, 4, !0), SO.shiftContext(DO[TO], this.pos), SO.reducePos = this.pos, SO.score -= 200, MO.push(SO)
        }
        return MO
      }
      forceReduce() {
        let {
          parser: OO
        } = this.p, DO = OO.stateSlot(this.state, 5);
        if (0 == (65536 & DO)) return !1;
        if (!OO.validAction(this.state, DO)) {
          let MO = DO >> 19,
            TO = 65535 & DO,
            SO = this.stack.length - 3 * MO;
          if (SO < 0 || OO.getGoto(this.stack[SO], TO, !1) < 0) {
            let OO = this.findForcedReduction();
            if (null == OO) return !1;
            DO = OO
          }
          this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100
        }
        return this.reducePos = this.pos, this.reduce(DO), !0
      }
      findForcedReduction() {
        let {
          parser: OO
        } = this.p, DO = [], MO = (TO, SO) => {
          if (!DO.includes(TO)) return DO.push(TO), OO.allActions(TO, (DO => {
            if (393216 & DO);
            else if (65536 & DO) {
              let MO = (DO >> 19) - SO;
              if (MO > 1) {
                let TO = 65535 & DO,
                  SO = this.stack.length - 3 * MO;
                if (SO >= 0 && OO.getGoto(this.stack[SO], TO, !1) >= 0) return MO << 19 | 65536 | TO
              }
            } else {
              let OO = MO(DO, SO + 1);
              if (null != OO) return OO
            }
          }))
        };
        return MO(this.state, 0)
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
        for (let DO = 0; DO < this.stack.length; DO += 3)
          if (this.stack[DO] != OO.stack[DO]) return !1;
        return !0
      }
      get parser() {
        return this.p.parser
      }
      dialectEnabled(OO) {
        return this.p.parser.dialect.flags[OO]
      }
      shiftContext(OO, DO) {
        this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, OO, this, this.p.stream.reset(DO)))
      }
      reduceContext(OO, DO) {
        this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, OO, this, this.p.stream.reset(DO)))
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
          let DO = new HO(this.curContext.tracker, OO);
          DO.hash != this.curContext.hash && this.emitContext(), this.curContext = DO
        }
      }
      setLookAhead(OO) {
        return !(OO <= this.lookAhead) && (this.emitLookAhead(), this.lookAhead = OO, !0)
      }
      close() {
        this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead()
      }
    }
    class HO {
      constructor(OO, DO) {
        this.tracker = OO, this.context = DO, this.hash = OO.strict ? OO.hash(DO) : 0
      }
    }
    class IO {
      constructor(OO) {
        this.start = OO, this.state = OO.state, this.stack = OO.stack, this.base = this.stack.length
      }
      reduce(OO) {
        let DO = 65535 & OO,
          MO = OO >> 19;
        0 == MO ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= 3 * (MO - 1);
        let TO = this.start.p.parser.getGoto(this.stack[this.base - 3], DO, !0);
        this.state = TO
      }
    }
    class uO {
      constructor(OO, DO, MO) {
        this.stack = OO, this.pos = DO, this.index = MO, this.buffer = OO.buffer, 0 == this.index && this.maybeNext()
      }
      static create(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OO.bufferBase + OO.buffer.length;
        return new uO(OO, DO, DO - OO.bufferBase)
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
        return new uO(this.stack, this.pos, this.index)
      }
    }

    function kO(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uint16Array;
      if ("string" != typeof OO) return OO;
      let MO = null;
      for (let TO = 0, SO = 0; TO < OO.length;) {
        let HO = 0;
        for (;;) {
          let DO = OO.charCodeAt(TO++),
            MO = !1;
          if (126 == DO) {
            HO = 65535;
            break
          }
          DO >= 92 && DO--, DO >= 34 && DO--;
          let SO = DO - 32;
          if (SO >= 46 && (SO -= 46, MO = !0), HO += SO, MO) break;
          HO *= 46
        }
        MO ? MO[SO++] = HO : MO = new DO(HO)
      }
      return MO
    }
    class aO {
      constructor() {
        this.start = -1, this.value = -1, this.end = -1, this.extended = -1, this.lookAhead = 0, this.mask = 0, this.context = 0
      }
    }
    const QO = new aO;
    class LO {
      constructor(OO, DO) {
        this.input = OO, this.nL = DO, this.chunk = "", this.chunkOff = 0, this.chunk2 = "", this.chunk2Pos = 0, this.next = -1, this.token = QO, this.rangeIndex = 0, this.pos = this.chunkPos = DO[0].from, this.range = DO[0], this.end = DO[DO.length - 1].to, this.readNext()
      }
      resolveOffset(OO, DO) {
        let MO = this.range,
          TO = this.rangeIndex,
          SO = this.pos + OO;
        for (; SO < MO.from;) {
          if (!TO) return null;
          let OO = this.nL[--TO];
          SO -= MO.from - OO.to, MO = OO
        }
        for (; DO < 0 ? SO > MO.to : SO >= MO.to;) {
          if (TO == this.nL.length - 1) return null;
          let OO = this.nL[++TO];
          SO += OO.from - MO.to, MO = OO
        }
        return SO
      }
      clipPos(OO) {
        if (OO >= this.range.from && OO < this.range.to) return OO;
        for (let DO of this.nL)
          if (DO.to > OO) return Math.max(OO, DO.from);
        return this.end
      }
      peek(OO) {
        let DO, MO, TO = this.chunkOff + OO;
        if (TO >= 0 && TO < this.chunk.length) DO = this.pos + OO, MO = this.chunk.charCodeAt(TO);
        else {
          let TO = this.resolveOffset(OO, 1);
          if (null == TO) return -1;
          if (DO = TO, DO >= this.chunk2Pos && DO < this.chunk2Pos + this.chunk2.length) MO = this.chunk2.charCodeAt(DO - this.chunk2Pos);
          else {
            let OO = this.rangeIndex,
              TO = this.range;
            for (; TO.to <= DO;) TO = this.nL[++OO];
            this.chunk2 = this.input.chunk(this.chunk2Pos = DO), DO + this.chunk2.length > TO.to && (this.chunk2 = this.chunk2.slice(0, TO.to - DO)), MO = this.chunk2.charCodeAt(0)
          }
        }
        return DO >= this.token.lookAhead && (this.token.lookAhead = DO + 1), MO
      }
      acceptToken(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          MO = DO ? this.resolveOffset(DO, -1) : this.pos;
        if (null == MO || MO < this.token.start) throw new RangeError("Token end out of bounds");
        this.token.value = OO, this.token.end = MO
      }
      acceptTokenTo(OO, DO) {
        this.token.value = OO, this.token.end = DO
      }
      getChunk() {
        if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
          let {
            chunk: OO,
            chunkPos: DO
          } = this;
          this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = OO, this.chunk2Pos = DO, this.chunkOff = this.pos - this.chunkPos
        } else {
          this.chunk2 = this.chunk, this.chunk2Pos = this.chunkPos;
          let OO = this.input.chunk(this.pos),
            DO = this.pos + OO.length;
          this.chunk = DO > this.range.to ? OO.slice(0, this.range.to - this.pos) : OO, this.chunkPos = this.pos, this.chunkOff = 0
        }
      }
      readNext() {
        return this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? this.next = -1 : this.next = this.chunk.charCodeAt(this.chunkOff)
      }
      advance() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        for (this.chunkOff += OO; this.pos + OO >= this.range.to;) {
          if (this.rangeIndex == this.nL.length - 1) return this.setDone();
          OO -= this.range.to - this.pos, this.range = this.nL[++this.rangeIndex], this.pos = this.range.from
        }
        return this.pos += OO, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext()
      }
      setDone() {
        return this.pos = this.chunkPos = this.end, this.range = this.nL[this.rangeIndex = this.nL.length - 1], this.chunk = "", this.next = -1
      }
      reset(OO, DO) {
        if (DO ? (this.token = DO, DO.start = OO, DO.lookAhead = OO + 1, DO.value = DO.extended = -1) : this.token = QO, this.pos != OO) {
          if (this.pos = OO, OO == this.end) return this.setDone(), this;
          for (; OO < this.range.from;) this.range = this.nL[--this.rangeIndex];
          for (; OO >= this.range.to;) this.range = this.nL[++this.rangeIndex];
          OO >= this.chunkPos && OO < this.chunkPos + this.chunk.length ? this.chunkOff = OO - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext()
        }
        return this
      }
      read(OO, DO) {
        if (OO >= this.chunkPos && DO <= this.chunkPos + this.chunk.length) return this.chunk.slice(OO - this.chunkPos, DO - this.chunkPos);
        if (OO >= this.chunk2Pos && DO <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(OO - this.chunk2Pos, DO - this.chunk2Pos);
        if (OO >= this.range.from && DO <= this.range.to) return this.input.read(OO, DO);
        let MO = "";
        for (let TO of this.nL) {
          if (TO.from >= DO) break;
          TO.to > OO && (MO += this.input.read(Math.max(TO.from, OO), Math.min(TO.to, DO)))
        }
        return MO
      }
    }
    class gO {
      constructor(OO, DO) {
        this.data = OO, this.id = DO
      }
      token(OO, DO) {
        let {
          parser: MO
        } = DO.p;
        PO(this.data, OO, DO, this.id, MO.data, MO.tokenPrecTable)
      }
    }
    gO.prototype.contextual = gO.prototype.fallback = gO.prototype.extend = !1;
    class zO {
      constructor(OO, DO, MO) {
        this.precTable = DO, this.elseToken = MO, this.data = "string" == typeof OO ? kO(OO) : OO
      }
      token(OO, DO) {
        let MO = OO.pos,
          TO = 0;
        for (;;) {
          let MO = OO.next < 0,
            SO = OO.resolveOffset(1, 1);
          if (PO(this.data, OO, DO, 0, this.data, this.precTable), OO.token.value > -1) break;
          if (null == this.elseToken) return;
          if (MO || TO++, null == SO) break;
          OO.reset(SO, OO.token)
        }
        TO && (OO.reset(MO, OO.token), OO.acceptToken(this.elseToken, TO))
      }
    }
    zO.prototype.contextual = gO.prototype.fallback = gO.prototype.extend = !1;
    class EO {
      constructor(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.token = OO, this.contextual = !!DO.contextual, this.fallback = !!DO.fallback, this.extend = !!DO.extend
      }
    }

    function PO(OO, DO, MO, TO, SO, HO) {
      let IO = 0,
        uO = 1 << TO,
        {
          dialect: kO
        } = MO.p.parser;
      OO: for (; 0 != (uO & OO[IO]);) {
        let MO = OO[IO + 1];
        for (let LO = IO + 3; LO < MO; LO += 2)
          if ((OO[LO + 1] & uO) > 0) {
            let MO = OO[LO];
            if (kO.allows(MO) && (-1 == DO.token.value || DO.token.value == MO || XO(MO, DO.token.value, SO, HO))) {
              DO.acceptToken(MO);
              break
            }
          } let TO = DO.next,
          aO = 0,
          QO = OO[IO + 2];
        if (!(DO.next < 0 && QO > aO && 65535 == OO[MO + 3 * QO - 3])) {
          for (; aO < QO;) {
            let SO = aO + QO >> 1,
              HO = MO + SO + (SO << 1),
              uO = OO[HO],
              kO = OO[HO + 1] || 65536;
            if (TO < uO) QO = SO;
            else {
              if (!(TO >= kO)) {
                IO = OO[HO + 2], DO.advance();
                continue OO
              }
              aO = SO + 1
            }
          }
          break
        }
        IO = OO[MO + 3 * QO - 1]
      }
    }

    function xO(OO, DO, MO) {
      for (let TO, SO = DO; 65535 != (TO = OO[SO]); SO++)
        if (TO == MO) return SO - DO;
      return -1
    }

    function XO(OO, DO, MO, TO) {
      let SO = xO(MO, TO, DO);
      return SO < 0 || xO(MO, TO, OO) < SO
    }
    const pO = "undefined" != typeof process && {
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
    let wO = null;

    function CO(OO, DO, MO) {
      let SO = OO.cursor(TO.f.IncludeAnonymous);
      for (SO.moveTo(DO);;)
        if (!(MO < 0 ? SO.childBefore(DO) : SO.childAfter(DO)))
          for (;;) {
            if ((MO < 0 ? SO.to < DO : SO.from > DO) && !SO.type.isError) return MO < 0 ? Math.max(0, Math.min(SO.to - 1, DO - 25)) : Math.min(OO.length, Math.max(SO.from + 1, DO + 25));
            if (MO < 0 ? SO.prevSibling() : SO.nextSibling()) break;
            if (!SO.parent()) return MO < 0 ? 0 : OO.length
          }
    }
    class ZO {
      constructor(OO, DO) {
        this.fragments = OO, this.nodeSet = DO, this.i = 0, this.fragment = null, this.safeFrom = -1, this.safeTo = -1, this.trees = [], this.start = [], this.index = [], this.nextFragment()
      }
      nextFragment() {
        let OO = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
        if (OO) {
          for (this.safeFrom = OO.openStart ? CO(OO.tree, OO.from + OO.offset, 1) - OO.offset : OO.from, this.safeTo = OO.openEnd ? CO(OO.tree, OO.to + OO.offset, -1) - OO.offset : OO.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
          this.trees.push(OO.tree), this.start.push(-OO.offset), this.index.push(0), this.nextStart = this.safeFrom
        } else this.nextStart = 1e9
      }
      nodeAt(OO) {
        if (OO < this.nextStart) return null;
        for (; this.fragment && this.safeTo <= OO;) this.nextFragment();
        if (!this.fragment) return null;
        for (;;) {
          let DO = this.trees.length - 1;
          if (DO < 0) return this.nextFragment(), null;
          let MO = this.trees[DO],
            SO = this.index[DO];
          if (SO == MO.children.length) {
            this.trees.pop(), this.start.pop(), this.index.pop();
            continue
          }
          let HO = MO.children[SO],
            IO = this.start[DO] + MO.positions[SO];
          if (IO > OO) return this.nextStart = IO, null;
          if (HO instanceof TO.s) {
            if (IO == OO) {
              if (IO < this.safeFrom) return null;
              let OO = IO + HO.length;
              if (OO <= this.safeTo) {
                let DO = HO.prop(TO.i.lookAhead);
                if (!DO || OO + DO < this.fragment.to) return HO
              }
            }
            this.index[DO]++, IO + HO.length >= Math.max(this.safeFrom, OO) && (this.trees.push(HO), this.start.push(IO), this.index.push(0))
          } else this.index[DO]++, this.nextStart = IO + HO.length
        }
      }
    }
    class KO {
      constructor(OO, DO) {
        this.stream = DO, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = OO.tokenizers.map((OO => new aO))
      }
      getActions(OO) {
        let DO = 0,
          MO = null,
          {
            parser: TO
          } = OO.p,
          {
            tokenizers: SO
          } = TO,
          HO = TO.stateSlot(OO.state, 3),
          IO = OO.curContext ? OO.curContext.hash : 0,
          uO = 0;
        for (let kO = 0; kO < SO.length; kO++) {
          if (0 == (1 << kO & HO)) continue;
          let TO = SO[kO],
            aO = this.tokens[kO];
          if ((!MO || TO.fallback) && ((TO.contextual || aO.start != OO.pos || aO.mask != HO || aO.context != IO) && (this.updateCachedToken(aO, TO, OO), aO.mask = HO, aO.context = IO), aO.lookAhead > aO.end + 25 && (uO = Math.max(aO.lookAhead, uO)), 0 != aO.value)) {
            let SO = DO;
            if (aO.extended > -1 && (DO = this.addActions(OO, aO.extended, aO.end, DO)), DO = this.addActions(OO, aO.value, aO.end, DO), !TO.extend && (MO = aO, DO > SO)) break
          }
        }
        for (; this.actions.length > DO;) this.actions.pop();
        return uO && OO.setLookAhead(uO), MO || OO.pos != this.stream.end || (MO = new aO, MO.value = OO.p.parser.eofTerm, MO.start = MO.end = OO.pos, DO = this.addActions(OO, MO.value, MO.end, DO)), this.mainToken = MO, this.actions
      }
      getMainToken(OO) {
        if (this.mainToken) return this.mainToken;
        let DO = new aO,
          {
            pos: MO,
            p: TO
          } = OO;
        return DO.start = MO, DO.end = Math.min(MO + 1, TO.stream.end), DO.value = MO == TO.stream.end ? TO.parser.eofTerm : 0, DO
      }
      updateCachedToken(OO, DO, MO) {
        let TO = this.stream.clipPos(MO.pos);
        if (DO.token(this.stream.reset(TO, OO), MO), OO.value > -1) {
          let {
            parser: DO
          } = MO.p;
          for (let TO = 0; TO < DO.specialized.length; TO++)
            if (DO.specialized[TO] == OO.value) {
              let SO = DO.specializers[TO](this.stream.read(OO.start, OO.end), MO);
              if (SO >= 0 && MO.p.parser.dialect.allows(SO >> 1)) {
                0 == (1 & SO) ? OO.value = SO >> 1 : OO.extended = SO >> 1;
                break
              }
            }
        } else OO.value = 0, OO.end = this.stream.clipPos(TO + 1)
      }
      putAction(OO, DO, MO, TO) {
        for (let SO = 0; SO < TO; SO += 3)
          if (this.actions[SO] == OO) return TO;
        return this.actions[TO++] = OO, this.actions[TO++] = DO, this.actions[TO++] = MO, TO
      }
      addActions(OO, DO, MO, TO) {
        let {
          state: SO
        } = OO, {
          parser: HO
        } = OO.p, {
          data: IO
        } = HO;
        for (let uO = 0; uO < 2; uO++)
          for (let OO = HO.stateSlot(SO, uO ? 2 : 1);; OO += 3) {
            if (65535 == IO[OO]) {
              if (1 != IO[OO + 1]) {
                0 == TO && 2 == IO[OO + 1] && (TO = this.putAction(eO(IO, OO + 2), DO, MO, TO));
                break
              }
              OO = eO(IO, OO + 2)
            }
            IO[OO] == DO && (TO = this.putAction(eO(IO, OO + 1), DO, MO, TO))
          }
        return TO
      }
    }
    class UO {
      constructor(OO, DO, MO, TO) {
        this.parser = OO, this.input = DO, this.nL = TO, this.recovering = 0, this.nextStackID = 9812, this.minStackPos = 0, this.reused = [], this.stoppedAt = null, this.lastBigReductionStart = -1, this.lastBigReductionSize = 0, this.bigReductionCount = 0, this.stream = new LO(DO, TO), this.tokens = new KO(OO, this.stream), this.topTerm = OO.top[1];
        let {
          from: HO
        } = TO[0];
        this.stacks = [SO.start(this, OO.top[0], HO)], this.fragments = MO.length && this.stream.end - HO > 4 * OO.bufferLength ? new ZO(MO, OO.nodeSet) : null
      }
      get parsedPos() {
        return this.minStackPos
      }
      advance() {
        let OO, DO, MO = this.stacks,
          TO = this.minStackPos,
          SO = this.stacks = [];
        if (this.bigReductionCount > 300 && 1 == MO.length) {
          let [OO] = MO;
          for (; OO.forceReduce() && OO.stack.length && OO.stack[OO.stack.length - 2] >= this.lastBigReductionStart;);
          this.bigReductionCount = this.lastBigReductionSize = 0
        }
        for (let HO = 0; HO < MO.length; HO++) {
          let IO = MO[HO];
          for (;;) {
            if (this.tokens.mainToken = null, IO.pos > TO) SO.push(IO);
            else {
              if (this.advanceStack(IO, SO, MO)) continue;
              {
                OO || (OO = [], DO = []), OO.push(IO);
                let MO = this.tokens.getMainToken(IO);
                DO.push(MO.value, MO.end)
              }
            }
            break
          }
        }
        if (!SO.length) {
          let DO = OO && function(OO) {
            let DO = null;
            for (let MO of OO) {
              let OO = MO.p.stoppedAt;
              (MO.pos == MO.p.stream.end || null != OO && MO.pos > OO) && MO.p.parser.stateFlag(MO.state, 2) && (!DO || DO.score < MO.score) && (DO = MO)
            }
            return DO
          }(OO);
          if (DO) return pO && console.log("Finish with " + this.stackID(DO)), this.stackToTree(DO);
          if (this.parser.strict) throw pO && OO && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), new SyntaxError("No parse at " + TO);
          this.recovering || (this.recovering = 5)
        }
        if (this.recovering && OO) {
          let MO = null != this.stoppedAt && OO[0].pos > this.stoppedAt ? OO[0] : this.runRecovery(OO, DO, SO);
          if (MO) return pO && console.log("Force-finish " + this.stackID(MO)), this.stackToTree(MO.forceAll())
        }
        if (this.recovering) {
          let OO = 1 == this.recovering ? 1 : 3 * this.recovering;
          if (SO.length > OO)
            for (SO.sort(((OO, DO) => DO.score - OO.score)); SO.length > OO;) SO.pop();
          SO.some((OO => OO.reducePos > TO)) && this.recovering--
        } else if (SO.length > 1) {
          OO: for (let OO = 0; OO < SO.length - 1; OO++) {
            let DO = SO[OO];
            for (let MO = OO + 1; MO < SO.length; MO++) {
              let TO = SO[MO];
              if (DO.sameState(TO) || DO.buffer.length > 500 && TO.buffer.length > 500) {
                if (!((DO.score - TO.score || DO.buffer.length - TO.buffer.length) > 0)) {
                  SO.splice(OO--, 1);
                  continue OO
                }
                SO.splice(MO--, 1)
              }
            }
          }
          SO.length > 12 && (SO.sort(((OO, DO) => DO.score - OO.score)), SO.splice(12, SO.length - 12))
        }
        this.minStackPos = SO[0].pos;
        for (let HO = 1; HO < SO.length; HO++) SO[HO].pos < this.minStackPos && (this.minStackPos = SO[HO].pos);
        return null
      }
      stopAt(OO) {
        if (null != this.stoppedAt && this.stoppedAt < OO) throw new RangeError("Can't move stoppedAt forward");
        this.stoppedAt = OO
      }
      advanceStack(OO, DO, MO) {
        let SO = OO.pos,
          {
            parser: HO
          } = this,
          IO = pO ? this.stackID(OO) + " -> " : "";
        if (null != this.stoppedAt && SO > this.stoppedAt) return OO.forceReduce() ? OO : null;
        if (this.fragments) {
          let DO = OO.curContext && OO.curContext.tracker.strict,
            MO = DO ? OO.curContext.hash : 0;
          for (let uO = this.fragments.nodeAt(SO); uO;) {
            let SO = this.parser.nodeSet.types[uO.type.id] == uO.type ? HO.getGoto(OO.state, uO.type.id) : -1;
            if (SO > -1 && uO.length && (!DO || (uO.prop(TO.i.contextHash) || 0) == MO)) return OO.useNode(uO, SO), pO && console.log(IO + this.stackID(OO) + ` (via reuse of ${HO.getName(uO.type.id)})`), !0;
            if (!(uO instanceof TO.s) || 0 == uO.children.length || uO.positions[0] > 0) break;
            let kO = uO.children[0];
            if (!(kO instanceof TO.s && 0 == uO.positions[0])) break;
            uO = kO
          }
        }
        let uO = HO.stateSlot(OO.state, 4);
        if (uO > 0) return OO.reduce(uO), pO && console.log(IO + this.stackID(OO) + ` (via always-reduce ${HO.getName(65535&uO)})`), !0;
        if (OO.stack.length >= 8400)
          for (; OO.stack.length > 6e3 && OO.forceReduce(););
        let kO = this.tokens.getActions(OO);
        for (let TO = 0; TO < kO.length;) {
          let uO = kO[TO++],
            aO = kO[TO++],
            QO = kO[TO++],
            LO = TO == kO.length || !MO,
            gO = LO ? OO : OO.split(),
            zO = this.tokens.mainToken;
          if (gO.apply(uO, aO, zO ? zO.start : gO.pos, QO), pO && console.log(IO + this.stackID(gO) + ` (via ${0==(65536&uO)?"shift":`reduce of ${HO.getName(65535&uO)}`} for ${HO.getName(aO)} @ ${SO}${gO==OO?"":", split"})`), LO) return !0;
          gO.pos > SO ? DO.push(gO) : MO.push(gO)
        }
        return !1
      }
      advanceFully(OO, DO) {
        let MO = OO.pos;
        for (;;) {
          if (!this.advanceStack(OO, null, null)) return !1;
          if (OO.pos > MO) return sO(OO, DO), !0
        }
      }
      runRecovery(OO, DO, MO) {
        let TO = null,
          SO = !1;
        for (let HO = 0; HO < OO.length; HO++) {
          let IO = OO[HO],
            uO = DO[HO << 1],
            kO = DO[1 + (HO << 1)],
            aO = pO ? this.stackID(IO) + " -> " : "";
          if (IO.deadEnd) {
            if (SO) continue;
            if (SO = !0, IO.restart(), pO && console.log(aO + this.stackID(IO) + " (restarted)"), this.advanceFully(IO, MO)) continue
          }
          let QO = IO.split(),
            LO = aO;
          for (let OO = 0; OO < 10 && QO.forceReduce(); OO++) {
            if (pO && console.log(LO + this.stackID(QO) + " (via force-reduce)"), this.advanceFully(QO, MO)) break;
            pO && (LO = this.stackID(QO) + " -> ")
          }
          for (let OO of IO.recoverByInsert(uO)) pO && console.log(aO + this.stackID(OO) + " (via recover-insert)"), this.advanceFully(OO, MO);
          this.stream.end > IO.pos ? (kO == IO.pos && (kO++, uO = 0), IO.recoverByDelete(uO, kO), pO && console.log(aO + this.stackID(IO) + ` (via recover-delete ${this.parser.getName(uO)})`), sO(IO, MO)) : (!TO || TO.score < QO.score) && (TO = QO)
        }
        return TO
      }
      stackToTree(OO) {
        return OO.close(), TO.s.build({
          buffer: uO.create(OO),
          nodeSet: this.parser.nodeSet,
          topID: this.topTerm,
          maxBufferLength: this.parser.bufferLength,
          reused: this.reused,
          start: this.nL[0].from,
          length: OO.pos - this.nL[0].from,
          minRepeatType: this.parser.minRepeatTerm
        })
      }
      stackID(OO) {
        let DO = (wO || (wO = new WeakMap)).get(OO);
        return DO || wO.set(OO, DO = String.fromCodePoint(this.nextStackID++)), DO + OO
      }
    }

    function sO(OO, DO) {
      for (let MO = 0; MO < DO.length; MO++) {
        let TO = DO[MO];
        if (TO.pos == OO.pos && TO.sameState(OO)) return void(DO[MO].score < OO.score && (DO[MO] = OO))
      }
      DO.push(OO)
    }
    class AO {
      constructor(OO, DO, MO) {
        this.source = OO, this.flags = DO, this.disabled = MO
      }
      allows(OO) {
        return !this.disabled || 0 == this.disabled[OO]
      }
    }
    const RO = OO => OO;
    class jO extends TO.o {
      constructor(OO) {
        if (super(), this.wrappers = [], 14 != OO.version) throw new RangeError(`Parser version (${OO.version}) doesn't match runtime version (14)`);
        let DO = OO.nodeNames.split(" ");
        this.minRepeatTerm = DO.length;
        for (let TO = 0; TO < OO.repeatNodeCount; TO++) DO.push("");
        let MO = Object.keys(OO.topRules).map((DO => OO.topRules[DO][1])),
          SO = [];
        for (let TO = 0; TO < DO.length; TO++) SO.push([]);

        function HO(OO, DO, MO) {
          SO[OO].push([DO, DO.deserialize(String(MO))])
        }
        if (OO.nodeProps)
          for (let uO of OO.nodeProps) {
            let OO = uO[0];
            "string" == typeof OO && (OO = TO.i[OO]);
            for (let DO = 1; DO < uO.length;) {
              let MO = uO[DO++];
              if (MO >= 0) HO(MO, OO, uO[DO++]);
              else {
                let TO = uO[DO + -MO];
                for (let SO = -MO; SO > 0; SO--) HO(uO[DO++], OO, TO);
                DO++
              }
            }
          }
        this.nodeSet = new TO.j(DO.map(((DO, HO) => TO.m.define({
          name: HO >= this.minRepeatTerm ? void 0 : DO,
          id: HO,
          props: SO[HO],
          top: MO.indexOf(HO) > -1,
          error: 0 == HO,
          skipped: OO.skippedNodes && OO.skippedNodes.indexOf(HO) > -1
        })))), OO.propSources && (this.nodeSet = this.nodeSet.extend(...OO.propSources)), this.strict = !1, this.bufferLength = TO.d;
        let IO = kO(OO.tokenData);
        this.context = OO.context, this.specializerSpecs = OO.specialized || [], this.specialized = new Uint16Array(this.specializerSpecs.length);
        for (let TO = 0; TO < this.specializerSpecs.length; TO++) this.specialized[TO] = this.specializerSpecs[TO].term;
        this.specializers = this.specializerSpecs.map(yO), this.states = kO(OO.states, Uint32Array), this.data = kO(OO.stateData), this.goto = kO(OO.goto), this.maxTerm = OO.maxTerm, this.tokenizers = OO.tokenizers.map((OO => "number" == typeof OO ? new gO(IO, OO) : OO)), this.topRules = OO.topRules, this.dialects = OO.dialects || {}, this.dynamicPrecedences = OO.dynamicPrecedences || null, this.tokenPrecTable = OO.tokenPrec, this.termNames = OO.termNames || null, this.maxNode = this.nodeSet.types.length - 1, this.dialect = this.parseDialect(), this.top = this.topRules[Object.keys(this.topRules)[0]]
      }
      createParse(OO, DO, MO) {
        let TO = new UO(this, OO, DO, MO);
        for (let SO of this.wrappers) TO = SO(TO, OO, DO, MO);
        return TO
      }
      getGoto(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          TO = this.goto;
        if (DO >= TO[0]) return -1;
        for (let SO = TO[DO + 1];;) {
          let DO = TO[SO++],
            HO = 1 & DO,
            IO = TO[SO++];
          if (HO && MO) return IO;
          for (let MO = SO + (DO >> 1); SO < MO; SO++)
            if (TO[SO] == OO) return IO;
          if (HO) return -1
        }
      }
      hasAction(OO, DO) {
        let MO = this.data;
        for (let TO = 0; TO < 2; TO++)
          for (let SO, HO = this.stateSlot(OO, TO ? 2 : 1);; HO += 3) {
            if (65535 == (SO = MO[HO])) {
              if (1 != MO[HO + 1]) {
                if (2 == MO[HO + 1]) return eO(MO, HO + 2);
                break
              }
              SO = MO[HO = eO(MO, HO + 2)]
            }
            if (SO == DO || 0 == SO) return eO(MO, HO + 1)
          }
        return 0
      }
      stateSlot(OO, DO) {
        return this.states[6 * OO + DO]
      }
      stateFlag(OO, DO) {
        return (this.stateSlot(OO, 0) & DO) > 0
      }
      validAction(OO, DO) {
        return !!this.allActions(OO, (OO => OO == DO || null))
      }
      allActions(OO, DO) {
        let MO = this.stateSlot(OO, 4),
          TO = MO ? DO(MO) : void 0;
        for (let SO = this.stateSlot(OO, 1); null == TO; SO += 3) {
          if (65535 == this.data[SO]) {
            if (1 != this.data[SO + 1]) break;
            SO = eO(this.data, SO + 2)
          }
          TO = DO(eO(this.data, SO + 1))
        }
        return TO
      }
      nextStates(OO) {
        let DO = [];
        for (let MO = this.stateSlot(OO, 1);; MO += 3) {
          if (65535 == this.data[MO]) {
            if (1 != this.data[MO + 1]) break;
            MO = eO(this.data, MO + 2)
          }
          if (0 == (1 & this.data[MO + 2])) {
            let OO = this.data[MO + 1];
            DO.some(((DO, MO) => 1 & MO && DO == OO)) || DO.push(this.data[MO], OO)
          }
        }
        return DO
      }
      configure(OO) {
        let DO = Object.assign(Object.create(jO.prototype), this);
        if (OO.props && (DO.nodeSet = this.nodeSet.extend(...OO.props)), OO.top) {
          let MO = this.topRules[OO.top];
          if (!MO) throw new RangeError(`Invalid top rule name ${OO.top}`);
          DO.top = MO
        }
        return OO.tokenizers && (DO.tokenizers = this.tokenizers.map((DO => {
          let MO = OO.tokenizers.find((OO => OO.from == DO));
          return MO ? MO.to : DO
        }))), OO.specializers && (DO.specializers = this.specializers.slice(), DO.specializerSpecs = this.specializerSpecs.map(((MO, TO) => {
          let SO = OO.specializers.find((OO => OO.from == MO.external));
          if (!SO) return MO;
          let HO = Object.assign(Object.assign({}, MO), {
            external: SO.to
          });
          return DO.specializers[TO] = yO(HO), HO
        }))), OO.contextTracker && (DO.context = OO.contextTracker), OO.dialect && (DO.dialect = this.parseDialect(OO.dialect)), null != OO.strict && (DO.strict = OO.strict), OO.wrap && (DO.wrappers = DO.wrappers.concat(OO.wrap)), null != OO.bufferLength && (DO.bufferLength = OO.bufferLength), DO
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
        let DO = this.dynamicPrecedences;
        return null == DO ? 0 : DO[OO] || 0
      }
      parseDialect(OO) {
        let DO = Object.keys(this.dialects),
          MO = DO.map((() => !1));
        if (OO)
          for (let SO of OO.split(" ")) {
            let OO = DO.indexOf(SO);
            OO >= 0 && (MO[OO] = !0)
          }
        let TO = null;
        for (let SO = 0; SO < DO.length; SO++)
          if (!MO[SO])
            for (let OO, MO = this.dialects[DO[SO]]; 65535 != (OO = this.data[MO++]);)(TO || (TO = new Uint8Array(this.maxTerm + 1)))[OO] = 1;
        return new AO(OO, MO, TO)
      }
      static deserialize(OO) {
        return new jO(OO)
      }
    }

    function eO(OO, DO) {
      return OO[DO] | OO[DO + 1] << 16
    }

    function yO(OO) {
      if (OO.external) {
        let DO = OO.extend ? 1 : 0;
        return (MO, TO) => OO.external(MO, TO) << 1 | DO
      }
      return OO.get
    }
    var iO = MO(55519);
    const YO = [9, 10, 11, 12, 13, 32, 133, 160, 5760, 8192, 8193, 8194, 8195, 8196, 8197, 8198, 8199, 8200, 8201, 8202, 8232, 8233, 8239, 8287, 12288],
      WO = new class {
        constructor(OO) {
          this.start = OO.start, this.shift = OO.shift || RO, this.reduce = OO.reduce || RO, this.reuse = OO.reuse || RO, this.hash = OO.hash || (() => 0), this.strict = !1 !== OO.strict
        }
      }({
        start: !1,
        shift: (OO, DO) => 5 == DO || 6 == DO || 320 == DO ? OO : 321 == DO,
        strict: !1
      }),
      fO = new EO(((OO, DO) => {
        let {
          next: MO
        } = OO;
        (125 == MO || -1 == MO || DO.context) && OO.acceptToken(318)
      }), {
        contextual: !0,
        fallback: !0
      }),
      NO = new EO(((OO, DO) => {
        let MO, {
          next: TO
        } = OO;
        YO.indexOf(TO) > -1 || (47 != TO || 47 != (MO = OO.peek(1)) && 42 != MO) && (125 == TO || 59 == TO || -1 == TO || DO.context || OO.acceptToken(316))
      }), {
        contextual: !0
      }),
      lO = new EO(((OO, DO) => {
        91 != OO.next || DO.context || OO.acceptToken(317)
      }), {
        contextual: !0
      }),
      dO = new EO(((OO, DO) => {
        let {
          next: MO
        } = OO;
        if (43 == MO || 45 == MO) {
          if (OO.advance(), MO == OO.next) {
            OO.advance();
            let MO = !DO.context && DO.canShift(1);
            OO.acceptToken(MO ? 1 : 2)
          }
        } else 63 == MO && 46 == OO.peek(1) && (OO.advance(), OO.advance(), (OO.next < 48 || OO.next > 57) && OO.acceptToken(3))
      }), {
        contextual: !0
      });

    function qO(OO, DO) {
      return OO >= 65 && OO <= 90 || OO >= 97 && OO <= 122 || 95 == OO || OO >= 192 || !DO && OO >= 48 && OO <= 57
    }
    const hO = new EO(((OO, DO) => {
        if (60 != OO.next || !DO.dialectEnabled(0)) return;
        if (OO.advance(), 47 == OO.next) return;
        let MO = 0;
        for (; YO.indexOf(OO.next) > -1;) OO.advance(), MO++;
        if (qO(OO.next, !0)) {
          for (OO.advance(), MO++; qO(OO.next, !1);) OO.advance(), MO++;
          for (; YO.indexOf(OO.next) > -1;) OO.advance(), MO++;
          if (44 == OO.next) return;
          for (let DO = 0;; DO++) {
            if (7 == DO) {
              if (!qO(OO.next, !0)) return;
              break
            }
            if (OO.next != "extends".charCodeAt(DO)) break;
            OO.advance(), MO++
          }
        }
        OO.acceptToken(4, -MO)
      })),
      rO = (0, iO.h)({
        "get set async static": iO.n.modifier,
        "for while do if else switch try catch finally return throw break continue default case defer": iO.n.controlKeyword,
        "in of await yield void typeof delete instanceof as satisfies": iO.n.operatorKeyword,
        "let var const using function class extends": iO.n.definitionKeyword,
        "import export from": iO.n.moduleKeyword,
        "with debugger new": iO.n.keyword,
        TemplateString: iO.n.special(iO.n.string),
        super: iO.n.atom,
        BooleanLiteral: iO.n.bool,
        this: iO.n.self,
        null: iO.n.null,
        Star: iO.n.modifier,
        VariableName: iO.n.variableName,
        "CallExpression/VariableName TaggedTemplateExpression/VariableName": iO.n.function(iO.n.variableName),
        VariableDefinition: iO.n.definition(iO.n.variableName),
        Label: iO.n.labelName,
        PropertyName: iO.n.propertyName,
        PrivatePropertyName: iO.n.special(iO.n.propertyName),
        "CallExpression/MemberExpression/PropertyName": iO.n.function(iO.n.propertyName),
        "FunctionDeclaration/VariableDefinition": iO.n.function(iO.n.definition(iO.n.variableName)),
        "ClassDeclaration/VariableDefinition": iO.n.definition(iO.n.className),
        "NewExpression/VariableName": iO.n.className,
        PropertyDefinition: iO.n.definition(iO.n.propertyName),
        PrivatePropertyDefinition: iO.n.definition(iO.n.special(iO.n.propertyName)),
        UpdateOp: iO.n.updateOperator,
        "LineComment Hashbang": iO.n.lineComment,
        BlockComment: iO.n.blockComment,
        Number: iO.n.number,
        String: iO.n.string,
        Escape: iO.n.escape,
        ArithOp: iO.n.arithmeticOperator,
        LogicOp: iO.n.logicOperator,
        BitOp: iO.n.bitwiseOperator,
        CompareOp: iO.n.compareOperator,
        RegExp: iO.n.regexp,
        Equals: iO.n.definitionOperator,
        Arrow: iO.n.function(iO.n.punctuation),
        ": Spread": iO.n.punctuation,
        "( )": iO.n.paren,
        "[ ]": iO.n.squareBracket,
        "{ }": iO.n.brace,
        "InterpolationStart InterpolationEnd": iO.n.special(iO.n.brace),
        ".": iO.n.derefOperator,
        ", ;": iO.n.separator,
        "@": iO.n.meta,
        TypeName: iO.n.typeName,
        TypeDefinition: iO.n.definition(iO.n.typeName),
        "type enum interface implements namespace module declare": iO.n.definitionKeyword,
        "abstract global Privacy readonly override": iO.n.modifier,
        "is keyof unique infer asserts": iO.n.operatorKeyword,
        JSXAttributeValue: iO.n.attributeValue,
        JSXText: iO.n.content,
        "JSXStartTag JSXStartCloseTag JSXSelfCloseEndTag JSXEndTag": iO.n.angleBracket,
        "JSXIdentifier JSXNameSpacedName": iO.n.tagName,
        "JSXAttribute/JSXIdentifier JSXAttribute/JSXNameSpacedName": iO.n.attributeName,
        "JSXBuiltin/JSXIdentifier": iO.n.standard(iO.n.tagName)
      }),
      cO = {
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
      JO = {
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
      BO = {
        __proto__: null,
        "<": 193
      },
      mO = jO.deserialize({
        version: 14,
        states: "$F|Q%TQlOOO%[QlOOO'_QpOOP(lO`OOO*zQ!0MxO'#CiO+RO#tO'#CjO+aO&jO'#CjO+oO#@ItO'#DaO.QQlO'#DgO.bQlO'#DrO%[QlO'#DzO0fQlO'#ESOOQ!0Lf'#E['#E[O1PQ`O'#EXOOQO'#Ep'#EpOOQO'#Il'#IlO1XQ`O'#GsO1dQ`O'#EoO1iQ`O'#EoO3hQ!0MxO'#JrO6[Q!0MxO'#JsO6uQ`O'#F]O6zQ,UO'#FtOOQ!0Lf'#Ff'#FfO7VO7dO'#FfO9XQMhO'#F|O9`Q`O'#F{OOQ!0Lf'#Js'#JsOOQ!0Lb'#Jr'#JrO9eQ`O'#GwOOQ['#K_'#K_O9pQ`O'#IYO9uQ!0LrO'#IZOOQ['#J`'#J`OOQ['#I_'#I_Q`QlOOQ`QlOOO9}Q!L^O'#DvO:UQlO'#EOO:]QlO'#EQO9kQ`O'#GsO:dQMhO'#CoO:rQ`O'#EnO:}Q`O'#EyO;hQMhO'#FeO;xQ`O'#GsOOQO'#K`'#K`O;}Q`O'#K`O<]Q`O'#G{O<]Q`O'#G|O<]Q`O'#HOO9kQ`O'#HRO=SQ`O'#HUO>kQ`O'#CeO>{Q`O'#HcO?TQ`O'#HiO?TQ`O'#HkO`QlO'#HmO?TQ`O'#HoO?TQ`O'#HrO?YQ`O'#HxO?_Q!0LsO'#IOO%[QlO'#IQO?jQ!0LsO'#ISO?uQ!0LsO'#IUO9uQ!0LrO'#IWO@QQ!0MxO'#CiOASQpO'#DlQOQ`OOO%[QlO'#EQOAjQ`O'#ETO:dQMhO'#EnOAuQ`O'#EnOBQQ!bO'#FeOOQ['#Cg'#CgOOQ!0Lb'#Dq'#DqOOQ!0Lb'#Jv'#JvO%[QlO'#JvOOQO'#Jy'#JyOOQO'#Ih'#IhOCQQpO'#EgOOQ!0Lb'#Ef'#EfOOQ!0Lb'#J}'#J}OC|Q!0MSO'#EgODWQpO'#EWOOQO'#Jx'#JxODlQpO'#JyOEyQpO'#EWODWQpO'#EgPFWO&2DjO'#CbPOOO)CD})CD}OOOO'#I`'#I`OFcO#tO,59UOOQ!0Lh,59U,59UOOOO'#Ia'#IaOFqO&jO,59UOGPQ!L^O'#DcOOOO'#Ic'#IcOGWO#@ItO,59{OOQ!0Lf,59{,59{OGfQlO'#IdOGyQ`O'#JtOIxQ!fO'#JtO+}QlO'#JtOJPQ`O,5:ROJgQ`O'#EpOJtQ`O'#KTOKPQ`O'#KSOKPQ`O'#KSOKXQ`O,5;^OK^Q`O'#KROOQ!0Ln,5:^,5:^OKeQlO,5:^OMcQ!0MxO,5:fONSQ`O,5:nONmQ!0LrO'#KQONtQ`O'#KPO9eQ`O'#KPO! YQ`O'#KPO! bQ`O,5;]O! gQ`O'#KPO!#lQ!fO'#JsOOQ!0Lh'#Ci'#CiO%[QlO'#ESO!$[Q!fO,5:sOOQS'#Jz'#JzOOQO-E<j-E<jO9kQ`O,5=_O!$rQ`O,5=_O!$wQlO,5;ZO!&zQMhO'#EkO!(eQ`O,5;ZO!(jQlO'#DyO!(tQpO,5;dO!(|QpO,5;dO%[QlO,5;dOOQ['#FT'#FTOOQ['#FV'#FVO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eOOQ['#FZ'#FZO!)[QlO,5;tOOQ!0Lf,5;y,5;yOOQ!0Lf,5;z,5;zOOQ!0Lf,5;|,5;|O%[QlO'#IpO!+_Q!0LrO,5<iO%[QlO,5;eO!&zQMhO,5;eO!+|QMhO,5;eO!-nQMhO'#E^O%[QlO,5;wOOQ!0Lf,5;{,5;{O!-uQ,UO'#FjO!.rQ,UO'#KXO!.^Q,UO'#KXO!.yQ,UO'#KXOOQO'#KX'#KXO!/_Q,UO,5<SOOOW,5<`,5<`O!/pQlO'#FvOOOW'#Io'#IoO7VO7dO,5<QO!/wQ,UO'#FxOOQ!0Lf,5<Q,5<QO!0hQ$IUO'#CyOOQ!0Lh'#C}'#C}O!0{O#@ItO'#DRO!1iQMjO,5<eO!1pQ`O,5<hO!3YQ(CWO'#GXO!3jQ`O'#GYO!3oQ`O'#GYO!5_Q(CWO'#G^O!6dQpO'#GbOOQO'#Gn'#GnO!,TQMhO'#GmOOQO'#Gp'#GpO!,TQMhO'#GoO!7VQ$IUO'#JlOOQ!0Lh'#Jl'#JlO!7aQ`O'#JkO!7oQ`O'#JjO!7wQ`O'#CuOOQ!0Lh'#C{'#C{O!8YQ`O'#C}OOQ!0Lh'#DV'#DVOOQ!0Lh'#DX'#DXO!8_Q`O,5<eO1SQ`O'#DZO!,TQMhO'#GPO!,TQMhO'#GRO!8gQ`O'#GTO!8lQ`O'#GUO!3oQ`O'#G[O!,TQMhO'#GaO<]Q`O'#JkO!8qQ`O'#EqO!9`Q`O,5<gOOQ!0Lb'#Cr'#CrO!9hQ`O'#ErO!:bQpO'#EsOOQ!0Lb'#KR'#KRO!:iQ!0LrO'#KaO9uQ!0LrO,5=cO`QlO,5>tOOQ['#Jh'#JhOOQ[,5>u,5>uOOQ[-E<]-E<]O!<hQ!0MxO,5:bO!:]QpO,5:`O!?RQ!0MxO,5:jO%[QlO,5:jO!AiQ!0MxO,5:lOOQO,5@z,5@zO!BYQMhO,5=_O!BhQ!0LrO'#JiO9`Q`O'#JiO!ByQ!0LrO,59ZO!CUQpO,59ZO!C^QMhO,59ZO:dQMhO,59ZO!CiQ`O,5;ZO!CqQ`O'#HbO!DVQ`O'#KdO%[QlO,5;}O!:]QpO,5<PO!D_Q`O,5=zO!DdQ`O,5=zO!DiQ`O,5=zO!DwQ`O,5=zO9uQ!0LrO,5=zO<]Q`O,5=jOOQO'#Cy'#CyO!EOQpO,5=gO!EWQMhO,5=hO!EcQ`O,5=jO!EhQ!bO,5=mO!EpQ`O'#K`O?YQ`O'#HWO9kQ`O'#HYO!EuQ`O'#HYO:dQMhO'#H[O!EzQ`O'#H[OOQ[,5=p,5=pO!FPQ`O'#H]O!FbQ`O'#CoO!FgQ`O,59PO!FqQ`O,59PO!HvQlO,59POOQ[,59P,59PO!IWQ!0LrO,59PO%[QlO,59PO!KcQlO'#HeOOQ['#Hf'#HfOOQ['#Hg'#HgO`QlO,5=}O!KyQ`O,5=}O`QlO,5>TO`QlO,5>VO!LOQ`O,5>XO`QlO,5>ZO!LTQ`O,5>^O!LYQlO,5>dOOQ[,5>j,5>jO%[QlO,5>jO9uQ!0LrO,5>lOOQ[,5>n,5>nO#!dQ`O,5>nOOQ[,5>p,5>pO#!dQ`O,5>pOOQ[,5>r,5>rO##QQpO'#D_O%[QlO'#JvO##sQpO'#JvO##}QpO'#DmO#$`QpO'#DmO#&qQlO'#DmO#&xQ`O'#JuO#'QQ`O,5:WO#'VQ`O'#EtO#'eQ`O'#KUO#'mQ`O,5;_O#'rQpO'#DmO#(PQpO'#EVOOQ!0Lf,5:o,5:oO%[QlO,5:oO#(WQ`O,5:oO?YQ`O,5;YO!CUQpO,5;YO!C^QMhO,5;YO:dQMhO,5;YO#(`Q`O,5@bO#(eQ07dO,5:sOOQO-E<f-E<fO#)kQ!0MSO,5;RODWQpO,5:rO#)uQpO,5:rODWQpO,5;RO!ByQ!0LrO,5:rOOQ!0Lb'#Ej'#EjOOQO,5;R,5;RO%[QlO,5;RO#*SQ!0LrO,5;RO#*_Q!0LrO,5;RO!CUQpO,5:rOOQO,5;X,5;XO#*mQ!0LrO,5;RPOOO'#I^'#I^P#+RO&2DjO,58|POOO,58|,58|OOOO-E<^-E<^OOQ!0Lh1G.p1G.pOOOO-E<_-E<_OOOO,59},59}O#+^Q!bO,59}OOOO-E<a-E<aOOQ!0Lf1G/g1G/gO#+cQ!fO,5?OO+}QlO,5?OOOQO,5?U,5?UO#+mQlO'#IdOOQO-E<b-E<bO#+zQ`O,5@`O#,SQ!fO,5@`O#,ZQ`O,5@nOOQ!0Lf1G/m1G/mO%[QlO,5@oO#,cQ`O'#IjOOQO-E<h-E<hO#,ZQ`O,5@nOOQ!0Lb1G0x1G0xOOQ!0Ln1G/x1G/xOOQ!0Ln1G0Y1G0YO%[QlO,5@lO#,wQ!0LrO,5@lO#-YQ!0LrO,5@lO#-aQ`O,5@kO9eQ`O,5@kO#-iQ`O,5@kO#-wQ`O'#ImO#-aQ`O,5@kOOQ!0Lb1G0w1G0wO!(tQpO,5:uO!)PQpO,5:uOOQS,5:w,5:wO#.iQdO,5:wO#.qQMhO1G2yO9kQ`O1G2yOOQ!0Lf1G0u1G0uO#/PQ!0MxO1G0uO#0UQ!0MvO,5;VOOQ!0Lh'#GW'#GWO#0rQ!0MzO'#JlO!$wQlO1G0uO#2}Q!fO'#JwO%[QlO'#JwO#3XQ`O,5:eOOQ!0Lh'#D_'#D_OOQ!0Lf1G1O1G1OO%[QlO1G1OOOQ!0Lf1G1f1G1fO#3^Q`O1G1OO#5rQ!0MxO1G1PO#5yQ!0MxO1G1PO#8aQ!0MxO1G1PO#8hQ!0MxO1G1PO#;OQ!0MxO1G1PO#=fQ!0MxO1G1PO#=mQ!0MxO1G1PO#=tQ!0MxO1G1PO#@[Q!0MxO1G1PO#@cQ!0MxO1G1PO#BpQ?MtO'#CiO#DkQ?MtO1G1`O#DrQ?MtO'#JsO#EVQ!0MxO,5?[OOQ!0Lb-E<n-E<nO#GdQ!0MxO1G1PO#HaQ!0MzO1G1POOQ!0Lf1G1P1G1PO#IdQMjO'#J|O#InQ`O,5:xO#IsQ!0MxO1G1cO#JgQ,UO,5<WO#JoQ,UO,5<XO#JwQ,UO'#FoO#K`Q`O'#FnOOQO'#KY'#KYOOQO'#In'#InO#KeQ,UO1G1nOOQ!0Lf1G1n1G1nOOOW1G1y1G1yO#KvQ?MtO'#JrO#LQQ`O,5<bO!)[QlO,5<bOOOW-E<m-E<mOOQ!0Lf1G1l1G1lO#LVQpO'#KXOOQ!0Lf,5<d,5<dO#L_QpO,5<dO#LdQMhO'#DTOOOO'#Ib'#IbO#LkO#@ItO,59mOOQ!0Lh,59m,59mO%[QlO1G2PO!8lQ`O'#IrO#LvQ`O,5<zOOQ!0Lh,5<w,5<wO!,TQMhO'#IuO#MdQMjO,5=XO!,TQMhO'#IwO#NVQMjO,5=ZO!&zQMhO,5=]OOQO1G2S1G2SO#NaQ!dO'#CrO#NtQ(CWO'#ErO$ |QpO'#GbO$!dQ!dO,5<sO$!kQ`O'#K[O9eQ`O'#K[O$!yQ`O,5<uO$#aQ!dO'#C{O!,TQMhO,5<tO$#kQ`O'#GZO$$PQ`O,5<tO$$UQ!dO'#GWO$$cQ!dO'#K]O$$mQ`O'#K]O!&zQMhO'#K]O$$rQ`O,5<xO$$wQlO'#JvO$%RQpO'#GcO#$`QpO'#GcO$%dQ`O'#GgO!3oQ`O'#GkO$%iQ!0LrO'#ItO$%tQpO,5<|OOQ!0Lp,5<|,5<|O$%{QpO'#GcO$&YQpO'#GdO$&kQpO'#GdO$&pQMjO,5=XO$'QQMjO,5=ZOOQ!0Lh,5=^,5=^O!,TQMhO,5@VO!,TQMhO,5@VO$'bQ`O'#IyO$'vQ`O,5@UO$(OQ`O,59aOOQ!0Lh,59i,59iO$(TQ`O,5@VO$)TQ$IYO,59uOOQ!0Lh'#Jp'#JpO$)vQMjO,5<kO$*iQMjO,5<mO@zQ`O,5<oOOQ!0Lh,5<p,5<pO$*sQ`O,5<vO$*xQMjO,5<{O$+YQ`O'#KPO!$wQlO1G2RO$+_Q`O1G2RO9eQ`O'#KSO9eQ`O'#EtO%[QlO'#EtO9eQ`O'#I{O$+dQ!0LrO,5@{OOQ[1G2}1G2}OOQ[1G4`1G4`OOQ!0Lf1G/|1G/|OOQ!0Lf1G/z1G/zO$-fQ!0MxO1G0UOOQ[1G2y1G2yO!&zQMhO1G2yO%[QlO1G2yO#.tQ`O1G2yO$/jQMhO'#EkOOQ!0Lb,5@T,5@TO$/wQ!0LrO,5@TOOQ[1G.u1G.uO!ByQ!0LrO1G.uO!CUQpO1G.uO!C^QMhO1G.uO$0YQ`O1G0uO$0_Q`O'#CiO$0jQ`O'#KeO$0rQ`O,5=|O$0wQ`O'#KeO$0|Q`O'#KeO$1[Q`O'#JRO$1jQ`O,5AOO$1rQ!fO1G1iOOQ!0Lf1G1k1G1kO9kQ`O1G3fO@zQ`O1G3fO$1yQ`O1G3fO$2OQ`O1G3fO!DiQ`O1G3fO9uQ!0LrO1G3fOOQ[1G3f1G3fO!EcQ`O1G3UO!&zQMhO1G3RO$2TQ`O1G3ROOQ[1G3S1G3SO!&zQMhO1G3SO$2YQ`O1G3SO$2bQpO'#HQOOQ[1G3U1G3UO!6_QpO'#I}O!EhQ!bO1G3XOOQ[1G3X1G3XOOQ[,5=r,5=rO$2jQMhO,5=tO9kQ`O,5=tO$%dQ`O,5=vO9`Q`O,5=vO!CUQpO,5=vO!C^QMhO,5=vO:dQMhO,5=vO$2xQ`O'#KcO$3TQ`O,5=wOOQ[1G.k1G.kO$3YQ!0LrO1G.kO@zQ`O1G.kO$3eQ`O1G.kO9uQ!0LrO1G.kO$5mQ!fO,5AQO$5zQ`O,5AQO9eQ`O,5AQO$6VQlO,5>PO$6^Q`O,5>POOQ[1G3i1G3iO`QlO1G3iOOQ[1G3o1G3oOOQ[1G3q1G3qO?TQ`O1G3sO$6cQlO1G3uO$:gQlO'#HtOOQ[1G3x1G3xO$:tQ`O'#HzO?YQ`O'#H|OOQ[1G4O1G4OO$:|QlO1G4OO9uQ!0LrO1G4UOOQ[1G4W1G4WOOQ!0Lb'#G_'#G_O9uQ!0LrO1G4YO9uQ!0LrO1G4[O$?TQ`O,5@bO!)[QlO,5;`O9eQ`O,5;`O?YQ`O,5:XO!)[QlO,5:XO!CUQpO,5:XO$?YQ?MtO,5:XOOQO,5;`,5;`O$?dQpO'#IeO$?zQ`O,5@aOOQ!0Lf1G/r1G/rO$@SQpO'#IkO$@^Q`O,5@pOOQ!0Lb1G0y1G0yO#$`QpO,5:XOOQO'#Ig'#IgO$@fQpO,5:qOOQ!0Ln,5:q,5:qO#(ZQ`O1G0ZOOQ!0Lf1G0Z1G0ZO%[QlO1G0ZOOQ!0Lf1G0t1G0tO?YQ`O1G0tO!CUQpO1G0tO!C^QMhO1G0tOOQ!0Lb1G5|1G5|O!ByQ!0LrO1G0^OOQO1G0m1G0mO%[QlO1G0mO$@mQ!0LrO1G0mO$@xQ!0LrO1G0mO!CUQpO1G0^ODWQpO1G0^O$AWQ!0LrO1G0mOOQO1G0^1G0^O$AlQ!0MxO1G0mPOOO-E<[-E<[POOO1G.h1G.hOOOO1G/i1G/iO$AvQ!bO,5<iO$BOQ!fO1G4jOOQO1G4p1G4pO%[QlO,5?OO$BYQ`O1G5zO$BbQ`O1G6YO$BjQ!fO1G6ZO9eQ`O,5?UO$BtQ!0MxO1G6WO%[QlO1G6WO$CUQ!0LrO1G6WO$CgQ`O1G6VO$CgQ`O1G6VO9eQ`O1G6VO$CoQ`O,5?XO9eQ`O,5?XOOQO,5?X,5?XO$DTQ`O,5?XO$+YQ`O,5?XOOQO-E<k-E<kOOQS1G0a1G0aOOQS1G0c1G0cO#.lQ`O1G0cOOQ[7+(e7+(eO!&zQMhO7+(eO%[QlO7+(eO$DcQ`O7+(eO$DnQMhO7+(eO$D|Q!0MzO,5=XO$GXQ!0MzO,5=ZO$IdQ!0MzO,5=XO$KuQ!0MzO,5=ZO$NWQ!0MzO,59uO%!]Q!0MzO,5<kO%$hQ!0MzO,5<mO%&sQ!0MzO,5<{OOQ!0Lf7+&a7+&aO%)UQ!0MxO7+&aO%)xQlO'#IfO%*VQ`O,5@cO%*_Q!fO,5@cOOQ!0Lf1G0P1G0PO%*iQ`O7+&jOOQ!0Lf7+&j7+&jO%*nQ?MtO,5:fO%[QlO7+&zO%*xQ?MtO,5:bO%+VQ?MtO,5:jO%+aQ?MtO,5:lO%+kQMhO'#IiO%+uQ`O,5@hOOQ!0Lh1G0d1G0dOOQO1G1r1G1rOOQO1G1s1G1sO%+}Q!jO,5<ZO!)[QlO,5<YOOQO-E<l-E<lOOQ!0Lf7+'Y7+'YOOOW7+'e7+'eOOOW1G1|1G1|O%,YQ`O1G1|OOQ!0Lf1G2O1G2OOOOO,59o,59oO%,_Q!dO,59oOOOO-E<`-E<`OOQ!0Lh1G/X1G/XO%,fQ!0MxO7+'kOOQ!0Lh,5?^,5?^O%-YQMhO1G2fP%-aQ`O'#IrPOQ!0Lh-E<p-E<pO%-}QMjO,5?aOOQ!0Lh-E<s-E<sO%.pQMjO,5?cOOQ!0Lh-E<u-E<uO%.zQ!dO1G2wO%/RQ!dO'#CrO%/iQMhO'#KSO$$wQlO'#JvOOQ!0Lh1G2_1G2_O%/sQ`O'#IqO%0[Q`O,5@vO%0[Q`O,5@vO%0dQ`O,5@vO%0oQ`O,5@vOOQO1G2a1G2aO%0}QMjO1G2`O$+YQ`O'#K[O!,TQMhO1G2`O%1_Q(CWO'#IsO%1lQ`O,5@wO!&zQMhO,5@wO%1tQ!dO,5@wOOQ!0Lh1G2d1G2dO%4UQ!fO'#CiO%4`Q`O,5=POOQ!0Lb,5<},5<}O%4hQpO,5<}OOQ!0Lb,5=O,5=OOCwQ`O,5<}O%4sQpO,5<}OOQ!0Lb,5=R,5=RO$+YQ`O,5=VOOQO,5?`,5?`OOQO-E<r-E<rOOQ!0Lp1G2h1G2hO#$`QpO,5<}O$$wQlO,5=PO%5RQ`O,5=OO%5^QpO,5=OO!,TQMhO'#IuO%6WQMjO1G2sO!,TQMhO'#IwO%6yQMjO1G2uO%7TQMjO1G5qO%7_QMjO1G5qOOQO,5?e,5?eOOQO-E<w-E<wOOQO1G.{1G.{O!,TQMhO1G5qO!,TQMhO1G5qO!:]QpO,59wO%[QlO,59wOOQ!0Lh,5<j,5<jO%7lQ`O1G2ZO!,TQMhO1G2bO%7qQ!0MxO7+'mOOQ!0Lf7+'m7+'mO!$wQlO7+'mO%8eQ`O,5;`OOQ!0Lb,5?g,5?gOOQ!0Lb-E<y-E<yO%8jQ!dO'#K^O#(ZQ`O7+(eO4UQ!fO7+(eO$DfQ`O7+(eO%8tQ!0MvO'#CiO%9XQ!0MvO,5=SO%9lQ`O,5=SO%9tQ`O,5=SOOQ!0Lb1G5o1G5oOOQ[7+$a7+$aO!ByQ!0LrO7+$aO!CUQpO7+$aO!$wQlO7+&aO%9yQ`O'#JQO%:bQ`O,5APOOQO1G3h1G3hO9kQ`O,5APO%:bQ`O,5APO%:jQ`O,5APOOQO,5?m,5?mOOQO-E=P-E=POOQ!0Lf7+'T7+'TO%:oQ`O7+)QO9uQ!0LrO7+)QO9kQ`O7+)QO@zQ`O7+)QO%:tQ`O7+)QOOQ[7+)Q7+)QOOQ[7+(p7+(pO%:yQ!0MvO7+(mO!&zQMhO7+(mO!E^Q`O7+(nOOQ[7+(n7+(nO!&zQMhO7+(nO%;TQ`O'#KbO%;`Q`O,5=lOOQO,5?i,5?iOOQO-E<{-E<{OOQ[7+(s7+(sO%<rQpO'#HZOOQ[1G3`1G3`O!&zQMhO1G3`O%[QlO1G3`O%<yQ`O1G3`O%=UQMhO1G3`O9uQ!0LrO1G3bO$%dQ`O1G3bO9`Q`O1G3bO!CUQpO1G3bO!C^QMhO1G3bO%=dQ`O'#JPO%=xQ`O,5@}O%>QQpO,5@}OOQ!0Lb1G3c1G3cOOQ[7+$V7+$VO@zQ`O7+$VO9uQ!0LrO7+$VO%>]Q`O7+$VO%[QlO1G6lO%[QlO1G6mO%>bQ!0LrO1G6lO%>lQlO1G3kO%>sQ`O1G3kO%>xQlO1G3kOOQ[7+)T7+)TO9uQ!0LrO7+)_O`QlO7+)aOOQ['#Kh'#KhOOQ['#JS'#JSO%?PQlO,5>`OOQ[,5>`,5>`O%[QlO'#HuO%?^Q`O'#HwOOQ[,5>f,5>fO9eQ`O,5>fOOQ[,5>h,5>hOOQ[7+)j7+)jOOQ[7+)p7+)pOOQ[7+)t7+)tOOQ[7+)v7+)vO%?cQpO1G5|O%?}Q?MtO1G0zO%@XQ`O1G0zOOQO1G/s1G/sO%@dQ?MtO1G/sO?YQ`O1G/sO!)[QlO'#DmOOQO,5?P,5?POOQO-E<c-E<cOOQO,5?V,5?VOOQO-E<i-E<iO!CUQpO1G/sOOQO-E<e-E<eOOQ!0Ln1G0]1G0]OOQ!0Lf7+%u7+%uO#(ZQ`O7+%uOOQ!0Lf7+&`7+&`O?YQ`O7+&`O!CUQpO7+&`OOQO7+%x7+%xO$AlQ!0MxO7+&XOOQO7+&X7+&XO%[QlO7+&XO%@nQ!0LrO7+&XO!ByQ!0LrO7+%xO!CUQpO7+%xO%@yQ!0LrO7+&XO%AXQ!0MxO7++rO%[QlO7++rO%AiQ`O7++qO%AiQ`O7++qOOQO1G4s1G4sO9eQ`O1G4sO%AqQ`O1G4sOOQS7+%}7+%}O#(ZQ`O<<LPO4UQ!fO<<LPO%BPQ`O<<LPOOQ[<<LP<<LPO!&zQMhO<<LPO%[QlO<<LPO%BXQ`O<<LPO%BdQ!0MzO,5?aO%DoQ!0MzO,5?cO%FzQ!0MzO1G2`O%I]Q!0MzO1G2sO%KhQ!0MzO1G2uO%MsQ!fO,5?QO%[QlO,5?QOOQO-E<d-E<dO%M}Q`O1G5}OOQ!0Lf<<JU<<JUO%NVQ?MtO1G0uO&!^Q?MtO1G1PO&!eQ?MtO1G1PO&$fQ?MtO1G1PO&$mQ?MtO1G1PO&&nQ?MtO1G1PO&(oQ?MtO1G1PO&(vQ?MtO1G1PO&(}Q?MtO1G1PO&+OQ?MtO1G1PO&+VQ?MtO1G1PO&+^Q!0MxO<<JfO&-UQ?MtO1G1PO&.RQ?MvO1G1PO&/UQ?MvO'#JlO&1[Q?MtO1G1cO&1iQ?MtO1G0UO&1sQMjO,5?TOOQO-E<g-E<gO!)[QlO'#FqOOQO'#KZ'#KZOOQO1G1u1G1uO&1}Q`O1G1tO&2SQ?MtO,5?[OOOW7+'h7+'hOOOO1G/Z1G/ZO&2^Q!dO1G4xOOQ!0Lh7+(Q7+(QP!&zQMhO,5?^O!,TQMhO7+(cO&2eQ`O,5?]O9eQ`O,5?]O$+YQ`O,5?]OOQO-E<o-E<oO&2sQ`O1G6bO&2sQ`O1G6bO&2{Q`O1G6bO&3WQMjO7+'zO&3hQ!dO,5?_O&3rQ`O,5?_O!&zQMhO,5?_OOQO-E<q-E<qO&3wQ!dO1G6cO&4RQ`O1G6cO&4ZQ`O1G2kO!&zQMhO1G2kOOQ!0Lb1G2i1G2iOOQ!0Lb1G2j1G2jO%4hQpO1G2iO!CUQpO1G2iOCwQ`O1G2iOOQ!0Lb1G2q1G2qO&4`QpO1G2iO&4nQ`O1G2kO$+YQ`O1G2jOCwQ`O1G2jO$$wQlO1G2kO&4vQ`O1G2jO&5jQMjO,5?aOOQ!0Lh-E<t-E<tO&6]QMjO,5?cOOQ!0Lh-E<v-E<vO!,TQMhO7++]O&6gQMjO7++]O&6qQMjO7++]OOQ!0Lh1G/c1G/cO&7OQ`O1G/cOOQ!0Lh7+'u7+'uO&7TQMjO7+'|O&7eQ!0MxO<<KXOOQ!0Lf<<KX<<KXO&8XQ`O1G0zO!&zQMhO'#IzO&8^Q`O,5@xO&:`Q!fO<<LPO!&zQMhO1G2nO&:gQ!0LrO1G2nOOQ[<<G{<<G{O!ByQ!0LrO<<G{O&:xQ!0MxO<<I{OOQ!0Lf<<I{<<I{OOQO,5?l,5?lO&;lQ`O,5?lO&;qQ`O,5?lOOQO-E=O-E=OO&<PQ`O1G6kO&<PQ`O1G6kO9kQ`O1G6kO@zQ`O<<LlOOQ[<<Ll<<LlO&<XQ`O<<LlO9uQ!0LrO<<LlO9kQ`O<<LlOOQ[<<LX<<LXO%:yQ!0MvO<<LXOOQ[<<LY<<LYO!E^Q`O<<LYO&<^QpO'#I|O&<iQ`O,5@|O!)[QlO,5@|OOQ[1G3W1G3WOOQO'#JO'#JOO9uQ!0LrO'#JOO&<qQpO,5=uOOQ[,5=u,5=uO&<xQpO'#EgO&=PQpO'#GeO&=UQ`O7+(zO&=ZQ`O7+(zOOQ[7+(z7+(zO!&zQMhO7+(zO%[QlO7+(zO&=cQ`O7+(zOOQ[7+(|7+(|O9uQ!0LrO7+(|O$%dQ`O7+(|O9`Q`O7+(|O!CUQpO7+(|O&=nQ`O,5?kOOQO-E<}-E<}OOQO'#H^'#H^O&=yQ`O1G6iO9uQ!0LrO<<GqOOQ[<<Gq<<GqO@zQ`O<<GqO&>RQ`O7+,WO&>WQ`O7+,XO%[QlO7+,WO%[QlO7+,XOOQ[7+)V7+)VO&>]Q`O7+)VO&>bQlO7+)VO&>iQ`O7+)VOOQ[<<Ly<<LyOOQ[<<L{<<L{OOQ[-E=Q-E=QOOQ[1G3z1G3zO&>nQ`O,5>aOOQ[,5>c,5>cO&>sQ`O1G4QO9eQ`O7+&fO!)[QlO7+&fOOQO7+%_7+%_O&>xQ?MtO1G6ZO?YQ`O7+%_OOQ!0Lf<<Ia<<IaOOQ!0Lf<<Iz<<IzO?YQ`O<<IzOOQO<<Is<<IsO$AlQ!0MxO<<IsO%[QlO<<IsOOQO<<Id<<IdO!ByQ!0LrO<<IdO&?SQ!0LrO<<IsO&?_Q!0MxO<= ^O&?oQ`O<= ]OOQO7+*_7+*_O9eQ`O7+*_OOQ[ANAkANAkO&?wQ!fOANAkO!&zQMhOANAkO#(ZQ`OANAkO4UQ!fOANAkO&@OQ`OANAkO%[QlOANAkO&@WQ!0MzO7+'zO&BiQ!0MzO,5?aO&DtQ!0MzO,5?cO&GPQ!0MzO7+'|O&IbQ!fO1G4lO&IlQ?MtO7+&aO&KpQ?MvO,5=XO&MwQ?MvO,5=ZO&NXQ?MvO,5=XO&NiQ?MvO,5=ZO&NyQ?MvO,59uO'#PQ?MvO,5<kO'%SQ?MvO,5<mO''hQ?MvO,5<{O')^Q?MtO7+'kO')kQ?MtO7+'mO')xQ`O,5<]OOQO7+'`7+'`OOQ!0Lh7+*d7+*dO')}QMjO<<K}OOQO1G4w1G4wO'*UQ`O1G4wO'*aQ`O1G4wO'*oQ`O7++|O'*oQ`O7++|O!&zQMhO1G4yO'*wQ!dO1G4yO'+RQ`O7++}O'+ZQ`O7+(VO'+fQ!dO7+(VOOQ!0Lb7+(T7+(TOOQ!0Lb7+(U7+(UO!CUQpO7+(TOCwQ`O7+(TO'+pQ`O7+(VO!&zQMhO7+(VO$+YQ`O7+(UO'+uQ`O7+(VOCwQ`O7+(UO'+}QMjO<<NwO!,TQMhO<<NwOOQ!0Lh7+$}7+$}O',XQ!dO,5?fOOQO-E<x-E<xO',cQ!0MvO7+(YO!&zQMhO7+(YOOQ[AN=gAN=gO9kQ`O1G5WOOQO1G5W1G5WO',sQ`O1G5WO',xQ`O7+,VO',xQ`O7+,VO9uQ!0LrOANBWO@zQ`OANBWOOQ[ANBWANBWO'-QQ`OANBWOOQ[ANAsANAsOOQ[ANAtANAtO'-VQ`O,5?hOOQO-E<z-E<zO'-bQ?MtO1G6hOOQO,5?j,5?jOOQO-E<|-E<|OOQ[1G3a1G3aO'-lQ`O,5=POOQ[<<Lf<<LfO!&zQMhO<<LfO&=UQ`O<<LfO'-qQ`O<<LfO%[QlO<<LfOOQ[<<Lh<<LhO9uQ!0LrO<<LhO$%dQ`O<<LhO9`Q`O<<LhO'-yQpO1G5VO'.UQ`O7+,TOOQ[AN=]AN=]O9uQ!0LrOAN=]OOQ[<= r<= rOOQ[<= s<= sO'.^Q`O<= rO'.cQ`O<= sOOQ[<<Lq<<LqO'.hQ`O<<LqO'.mQlO<<LqOOQ[1G3{1G3{O?YQ`O7+)lO'.tQ`O<<JQO'/PQ?MtO<<JQOOQO<<Hy<<HyOOQ!0LfAN?fAN?fOOQOAN?_AN?_O$AlQ!0MxOAN?_OOQOAN?OAN?OO%[QlOAN?_OOQO<<My<<MyOOQ[G27VG27VO!&zQMhOG27VO#(ZQ`OG27VO'/ZQ!fOG27VO4UQ!fOG27VO'/bQ`OG27VO'/jQ?MtO<<JfO'/wQ?MvO1G2`O'1mQ?MvO,5?aO'3pQ?MvO,5?cO'5sQ?MvO1G2sO'7vQ?MvO1G2uO'9yQ?MtO<<KXO':WQ?MtO<<I{OOQO1G1w1G1wO!,TQMhOANAiOOQO7+*c7+*cO':eQ`O7+*cO':pQ`O<= hO':xQ!dO7+*eOOQ!0Lb<<Kq<<KqO$+YQ`O<<KqOCwQ`O<<KqO';SQ`O<<KqO!&zQMhO<<KqOOQ!0Lb<<Ko<<KoO!CUQpO<<KoO';_Q!dO<<KqOOQ!0Lb<<Kp<<KpO';iQ`O<<KqO!&zQMhO<<KqO$+YQ`O<<KpO';nQMjOANDcO';xQ!0MvO<<KtOOQO7+*r7+*rO9kQ`O7+*rO'<YQ`O<= qOOQ[G27rG27rO9uQ!0LrOG27rO@zQ`OG27rO!)[QlO1G5SO'<bQ`O7+,SO'<jQ`O1G2kO&=UQ`OANBQOOQ[ANBQANBQO!&zQMhOANBQO'<oQ`OANBQOOQ[ANBSANBSO9uQ!0LrOANBSO$%dQ`OANBSOOQO'#H_'#H_OOQO7+*q7+*qOOQ[G22wG22wOOQ[ANE^ANE^OOQ[ANE_ANE_OOQ[ANB]ANB]O'<wQ`OANB]OOQ[<<MW<<MWO!)[QlOAN?lOOQOG24yG24yO$AlQ!0MxOG24yO#(ZQ`OLD,qOOQ[LD,qLD,qO!&zQMhOLD,qO'<|Q!fOLD,qO'=TQ?MvO7+'zO'>yQ?MvO,5?aO'@|Q?MvO,5?cO'CPQ?MvO7+'|O'DuQMjOG27TOOQO<<M}<<M}OOQ!0LbANA]ANA]O$+YQ`OANA]OCwQ`OANA]O'EVQ!dOANA]OOQ!0LbANAZANAZO'E^Q`OANA]O!&zQMhOANA]O'EiQ!dOANA]OOQ!0LbANA[ANA[OOQO<<N^<<N^OOQ[LD-^LD-^O9uQ!0LrOLD-^O'EsQ?MtO7+*nOOQO'#Gf'#GfOOQ[G27lG27lO&=UQ`OG27lO!&zQMhOG27lOOQ[G27nG27nO9uQ!0LrOG27nOOQ[G27wG27wO'E}Q?MtOG25WOOQOLD*eLD*eOOQ[!$(!]!$(!]O#(ZQ`O!$(!]O!&zQMhO!$(!]O'FXQ!0MzOG27TOOQ!0LbG26wG26wO$+YQ`OG26wO'HjQ`OG26wOCwQ`OG26wO'HuQ!dOG26wO!&zQMhOG26wOOQ[!$(!x!$(!xOOQ[LD-WLD-WO&=UQ`OLD-WOOQ[LD-YLD-YOOQ[!)9Ew!)9EwO#(ZQ`O!)9EwOOQ!0LbLD,cLD,cO$+YQ`OLD,cOCwQ`OLD,cO'H|Q`OLD,cO'IXQ!dOLD,cOOQ[!$(!r!$(!rOOQ[!.K;c!.K;cO'I`Q?MvOG27TOOQ!0Lb!$( }!$( }O$+YQ`O!$( }OCwQ`O!$( }O'KUQ`O!$( }OOQ!0Lb!)9Ei!)9EiO$+YQ`O!)9EiOCwQ`O!)9EiOOQ!0Lb!.K;T!.K;TO$+YQ`O!.K;TOOQ!0Lb!4/0o!4/0oO!)[QlO'#DzO1PQ`O'#EXO'KaQ!fO'#JrO'KhQ!L^O'#DvO'KoQlO'#EOO'KvQ!fO'#CiO'N^Q!fO'#CiO!)[QlO'#EQO'NnQlO,5;ZO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO'#IpO(!qQ`O,5<iO!)[QlO,5;eO(!yQMhO,5;eO($dQMhO,5;eO!)[QlO,5;wO!&zQMhO'#GmO(!yQMhO'#GmO!&zQMhO'#GoO(!yQMhO'#GoO1SQ`O'#DZO1SQ`O'#DZO!&zQMhO'#GPO(!yQMhO'#GPO!&zQMhO'#GRO(!yQMhO'#GRO!&zQMhO'#GaO(!yQMhO'#GaO!)[QlO,5:jO($kQpO'#D_O($uQpO'#JvO!)[QlO,5@oO'NnQlO1G0uO(%PQ?MtO'#CiO!)[QlO1G2PO!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO(%ZQ!dO'#CrO!&zQMhO,5<tO(!yQMhO,5<tO'NnQlO1G2RO!)[QlO7+&zO!&zQMhO1G2`O(!yQMhO1G2`O!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO!&zQMhO1G2bO(!yQMhO1G2bO'NnQlO7+'mO'NnQlO7+&aO!&zQMhOANAiO(!yQMhOANAiO(%nQ`O'#EoO(%sQ`O'#EoO(%{Q`O'#F]O(&QQ`O'#EyO(&VQ`O'#KTO(&bQ`O'#KRO(&mQ`O,5;ZO(&rQMjO,5<eO(&yQ`O'#GYO('OQ`O'#GYO('TQ`O,5<eO(']Q`O,5<gO('eQ`O,5;ZO('mQ?MtO1G1`O('tQ`O,5<tO('yQ`O,5<tO((OQ`O,5<vO((TQ`O,5<vO((YQ`O1G2RO((_Q`O1G0uO((dQMjO<<K}O((kQMjO<<K}O((rQMhO'#F|O9`Q`O'#F{OAuQ`O'#EnO!)[QlO,5;tO!3oQ`O'#GYO!3oQ`O'#GYO!3oQ`O'#G[O!3oQ`O'#G[O!,TQMhO7+(cO!,TQMhO7+(cO%.zQ!dO1G2wO%.zQ!dO1G2wO!&zQMhO,5=]O!&zQMhO,5=]",
        stateData: "()x~O'|OS'}OSTOS(ORQ~OPYOQYOSfOY!VOaqOdzOeyOl!POpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!uwO!xxO!|]O$W|O$niO%h}O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO&W!WO&^!XO&`!YO&b!ZO&d![O&g!]O&m!^O&s!_O&u!`O&w!aO&y!bO&{!cO(TSO(VTO(YUO(aVO(o[O~OWtO~P`OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa!wOs!nO!S!oO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!xO#W!pO#X!pO#[!zO#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O(O!{O~OP]XR]X[]Xa]Xj]Xr]X!Q]X!S]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X'z]X(a]X(r]X(y]X(z]X~O!g%RX~P(qO_!}O(V#PO(W!}O(X#PO~O_#QO(X#PO(Y#PO(Z#QO~Ox#SO!U#TO(b#TO(c#VO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T<ZO(VTO(YUO(aVO(o[O~O![#ZO!]#WO!Y(hP!Y(vP~P+}O!^#cO~P`OPYOQYOSfOd!jOe!iOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(VTO(YUO(aVO(o[O~Op#mO![#iO!|]O#i#lO#j#iO(T<[O!k(sP~P.iO!l#oO(T#nO~O!x#sO!|]O%h#tO~O#k#uO~O!g#vO#k#uO~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!]$_O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa(fX'z(fX'w(fX!k(fX!Y(fX!_(fX%i(fX!g(fX~P1qO#S$dO#`$eO$Q$eOP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX!_(gX%i(gX~Oa(gX'z(gX'w(gX!Y(gX!k(gXv(gX!g(gX~P4UO#`$eO~O$]$hO$_$gO$f$mO~OSfO!_$nO$i$oO$k$qO~Oh%VOj%dOk%dOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T$sO(VTO(YUO(a$uO(y$}O(z%POg(^P~Ol%[O~P7eO!l%eO~O!S%hO!_%iO(T%gO~O!g%mO~Oa%nO'z%nO~O!Q%rO~P%[O(U!lO~P%[O%n%vO~P%[Oh%VO!l%eO(T%gO(U!lO~Oe%}O!l%eO(T%gO~Oj$RO~O!_&PO(T%gO(U!lO(VTO(YUO`)WP~O!Q&SO!l&RO%j&VO&T&WO~P;SO!x#sO~O%s&YO!S)SX!_)SX(T)SX~O(T&ZO~Ol!PO!u&`O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO~Od&eOe&dO!x&bO%h&cO%{&aO~P<bOd&hOeyOl!PO!_&gO!u&`O!xxO!|]O%h}O%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO~Ob&kO#`&nO%j&iO(U!lO~P=gO!l&oO!u&sO~O!l#oO~O!_XO~Oa%nO'x&{O'z%nO~Oa%nO'x'OO'z%nO~Oa%nO'x'QO'z%nO~O'w]X!Y]Xv]X!k]X&[]X!_]X%i]X!g]X~P(qO!b'_O!c'WO!d'WO(U!lO(VTO(YUO~Os'UO!S'TO!['XO(e'SO!^(iP!^(xP~P@nOn'bO!_'`O(T%gO~Oe'gO!l%eO(T%gO~O!Q&SO!l&RO~Os!nO!S!oO!|<VO#T!pO#U!pO#W!pO#X!pO(U!lO(VTO(YUO(e!mO(o!sO~O!b'mO!c'lO!d'lO#V!pO#['nO#]'nO~PBYOa%nOh%VO!g#vO!l%eO'z%nO(r'pO~O!p'tO#`'rO~PChOs!nO!S!oO(VTO(YUO(e!mO(o!sO~O!_XOs(mX!S(mX!b(mX!c(mX!d(mX!|(mX#T(mX#U(mX#V(mX#W(mX#X(mX#[(mX#](mX(U(mX(V(mX(Y(mX(e(mX(o(mX~O!c'lO!d'lO(U!lO~PDWO(P'xO(Q'xO(R'zO~O_!}O(V'|O(W!}O(X'|O~O_#QO(X'|O(Y'|O(Z#QO~Ov(OO~P%[Ox#SO!U#TO(b#TO(c(RO~O![(TO!Y'WX!Y'^X!]'WX!]'^X~P+}O!](VO!Y(hX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!](VO!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~O!Y(hX~PHRO!Y([O~O!Y(uX!](uX!g(uX!k(uX(r(uX~O#`(uX#k#dX!^(uX~PJUO#`(]O!Y(wX!](wX~O!](^O!Y(vX~O!Y(aO~O#`$eO~PJUO!^(bO~P`OR#zO!Q#yO!S#{O!l#xO(aVOP!na[!naj!nar!na!]!na!p!na#R!na#n!na#o!na#p!na#q!na#r!na#s!na#t!na#u!na#v!na#x!na#z!na#{!na(r!na(y!na(z!na~Oa!na'z!na'w!na!Y!na!k!nav!na!_!na%i!na!g!na~PKlO!k(cO~O!g#vO#`(dO(r'pO!](tXa(tX'z(tX~O!k(tX~PNXO!S%hO!_%iO!|]O#i(iO#j(hO(T%gO~O!](jO!k(sX~O!k(lO~O!S%hO!_%iO#j(hO(T%gO~OP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~O!g#vO!k(gX~P! uOR(nO!Q(mO!l#xO#S$dO!|!{a!S!{a~O!x!{a%h!{a!_!{a#i!{a#j!{a(T!{a~P!#vO!x(rO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~O#k(xO~O![(zO!k(kP~P%[O(e(|O(o[O~O!S)OO!l#xO(e(|O(o[O~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]$_Oa$qa'z$qa'w$qa!k$qa!Y$qa!_$qa%i$qa!g$qa~Ol)dO~P!&zOh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Og(pP~P!,TO!Q)iO!g)hO!_$^X$Z$^X$]$^X$_$^X$f$^X~O!g)hO!_({X$Z({X$]({X$_({X$f({X~O!Q)iO~P!.^O!Q)iO!_({X$Z({X$]({X$_({X$f({X~O!_)kO$Z)oO$])jO$_)jO$f)pO~O![)sO~P!)[O$]$hO$_$gO$f)wO~On$zX!Q$zX#S$zX'y$zX(y$zX(z$zX~OgmXg$zXnmX!]mX#`mX~P!0SOx)yO(b)zO(c)|O~On*VO!Q*OO'y*PO(y$}O(z%PO~Og)}O~P!1WOg*WO~Oh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S*YO!_*ZO!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op*`O![*^O(T*XO!k)OP~P!1uO#k*aO~O!l*bO~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T*dO(VTO(YUO(a$uO(y$}O(z%PO~O![*gO!Y)PP~P!3tOr*sOs!nO!S*iO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO(e!mO~O!^*pO~P!5iO#S$dOn(`X!Q(`X'y(`X(y(`X(z(`X!](`X#`(`X~Og(`X$O(`X~P!6kOn*xO#`*wOg(_X!](_X~O!]*yOg(^X~Oj%dOk%dOl%dO(T&ZOg(^P~Os*|O~Og)}O(T&ZO~O!l+SO~O(T(vO~Op+WO!S%hO![#iO!_%iO!|]O#i#lO#j#iO(T%gO!k(sP~O!g#vO#k+XO~O!S%hO![+ZO!](^O!_%iO(T%gO!Y(vP~Os'[O!S+]O![+[O(VTO(YUO(e(|O~O!^(xP~P!9|O!]+^Oa)TX'z)TX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa!ja!]!ja'z!ja'w!ja!Y!ja!k!jav!ja!_!ja%i!ja!g!ja~P!:tOR#zO!Q#yO!S#{O!l#xO(aVOP!ra[!raj!rar!ra!]!ra!p!ra#R!ra#n!ra#o!ra#p!ra#q!ra#r!ra#s!ra#t!ra#u!ra#v!ra#x!ra#z!ra#{!ra(r!ra(y!ra(z!ra~Oa!ra'z!ra'w!ra!Y!ra!k!rav!ra!_!ra%i!ra!g!ra~P!=[OR#zO!Q#yO!S#{O!l#xO(aVOP!ta[!taj!tar!ta!]!ta!p!ta#R!ta#n!ta#o!ta#p!ta#q!ta#r!ta#s!ta#t!ta#u!ta#v!ta#x!ta#z!ta#{!ta(r!ta(y!ta(z!ta~Oa!ta'z!ta'w!ta!Y!ta!k!tav!ta!_!ta%i!ta!g!ta~P!?rOh%VOn+gO!_'`O%i+fO~O!g+iOa(]X!_(]X'z(]X!](]X~Oa%nO!_XO'z%nO~Oh%VO!l%eO~Oh%VO!l%eO(T%gO~O!g#vO#k(xO~Ob+tO%j+uO(T+qO(VTO(YUO!^)XP~O!]+vO`)WX~O[+zO~O`+{O~O!_&PO(T%gO(U!lO`)WP~O%j,OO~P;SOh%VO#`,SO~Oh%VOn,VO!_$|O~O!_,XO~O!Q,ZO!_XO~O%n%vO~O!x,`O~Oe,eO~Ob,fO(T#nO(VTO(YUO!^)VP~Oe%}O~O%j!QO(T&ZO~P=gO[,kO`,jO~OPYOQYOSfOdzOeyOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!iuO!lZO!oYO!pYO!qYO!svO!xxO!|]O$niO%h}O(VTO(YUO(aVO(o[O~O!_!eO!u!gO$W!kO(T!dO~P!FyO`,jOa%nO'z%nO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa,pOl!OO!uwO%l!OO%m!OO%n!OO~P!IcO!l&oO~O&^,vO~O!_,xO~O&o,zO&q,{OP&laQ&laS&laY&laa&lad&lae&lal&lap&lar&las&lat&laz&la|&la!O&la!S&la!W&la!X&la!_&la!i&la!l&la!o&la!p&la!q&la!s&la!u&la!x&la!|&la$W&la$n&la%h&la%j&la%l&la%m&la%n&la%q&la%s&la%v&la%w&la%y&la&W&la&^&la&`&la&b&la&d&la&g&la&m&la&s&la&u&la&w&la&y&la&{&la'w&la(T&la(V&la(Y&la(a&la(o&la!^&la&e&lab&la&j&la~O(T-QO~Oh!eX!]!RX!^!RX!g!RX!g!eX!l!eX#`!RX~O!]!eX!^!eX~P#!iO!g-VO#`-UOh(jX!]#hX!^#hX!g(jX!l(jX~O!](jX!^(jX~P##[Oh%VO!g-XO!l%eO!]!aX!^!aX~Os!nO!S!oO(VTO(YUO(e!mO~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(VTO(YUO(aVO(o[O~O(T=QO~P#$qO!]-]O!^(iX~O!^-_O~O!g-VO#`-UO!]#hX!^#hX~O!]-`O!^(xX~O!^-bO~O!c-cO!d-cO(U!lO~P#$`O!^-fO~P'_On-iO!_'`O~O!Y-nO~Os!{a!b!{a!c!{a!d!{a#T!{a#U!{a#V!{a#W!{a#X!{a#[!{a#]!{a(U!{a(V!{a(Y!{a(e!{a(o!{a~P!#vO!p-sO#`-qO~PChO!c-uO!d-uO(U!lO~PDWOa%nO#`-qO'z%nO~Oa%nO!g#vO#`-qO'z%nO~Oa%nO!g#vO!p-sO#`-qO'z%nO(r'pO~O(P'xO(Q'xO(R-zO~Ov-{O~O!Y'Wa!]'Wa~P!:tO![.PO!Y'WX!]'WX~P%[O!](VO!Y(ha~O!Y(ha~PHRO!](^O!Y(va~O!S%hO![.TO!_%iO(T%gO!Y'^X!]'^X~O#`.VO!](ta!k(taa(ta'z(ta~O!g#vO~P#,wO!](jO!k(sa~O!S%hO!_%iO#j.ZO(T%gO~Op.`O!S%hO![.]O!_%iO!|]O#i._O#j.]O(T%gO!]'aX!k'aX~OR.dO!l#xO~Oh%VOn.gO!_'`O%i.fO~Oa#ci!]#ci'z#ci'w#ci!Y#ci!k#civ#ci!_#ci%i#ci!g#ci~P!:tOn>]O!Q*OO'y*PO(y$}O(z%PO~O#k#_aa#_a#`#_a'z#_a!]#_a!k#_a!_#_a!Y#_a~P#/sO#k(`XP(`XR(`X[(`Xa(`Xj(`Xr(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X'z(`X(a(`X(r(`X!k(`X!Y(`X'w(`Xv(`X!_(`X%i(`X!g(`X~P!6kO!].tO!k(kX~P!:tO!k.wO~O!Y.yO~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mia#mij#mir#mi!]#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#n#mi~P#3cO#n$OO~P#3cOP$[OR#zOr$aO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO[#mia#mij#mi!]#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#r#mi~P#6QO#r$QO~P#6QOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO(aVOa#mi!]#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#v#mi~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO(aVO(z#}Oa#mi!]#mi#z#mi#{#mi'z#mi(r#mi(y#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#x$UO~P#;VO#x#mi~P#;VO#v$SO~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO(aVO(y#|O(z#}Oa#mi!]#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#z#mi~P#={O#z$WO~P#={OP]XR]X[]Xj]Xr]X!Q]X!S]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X!]]X!^]X~O$O]X~P#@jOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO#z<gO#{<hO(aVO(r$YO(y#|O(z#}O~O$O.{O~P#BwO#S$dO#`<nO$Q<nO$O(gX!^(gX~P! uOa'da!]'da'z'da'w'da!k'da!Y'dav'da!_'da%i'da!g'da~P!:tO[#mia#mij#mir#mi!]#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO(y#mi(z#mi~P#EyOn>]O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P#EyO!]/POg(pX~P!1WOg/RO~Oa$Pi!]$Pi'z$Pi'w$Pi!Y$Pi!k$Piv$Pi!_$Pi%i$Pi!g$Pi~P!:tO$]/SO$_/SO~O$]/TO$_/TO~O!g)hO#`/UO!_$cX$Z$cX$]$cX$_$cX$f$cX~O![/VO~O!_)kO$Z/XO$])jO$_)jO$f/YO~O!]<iO!^(fX~P#BwO!^/ZO~O!g)hO$f({X~O$f/]O~Ov/^O~P!&zOx)yO(b)zO(c/aO~O!S/dO~O(y$}On%aa!Q%aa'y%aa(z%aa!]%aa#`%aa~Og%aa$O%aa~P#L{O(z%POn%ca!Q%ca'y%ca(y%ca!]%ca#`%ca~Og%ca$O%ca~P#MnO!]fX!gfX!kfX!k$zX(rfX~P!0SOp%WO![/mO!](^O(T/lO!Y(vP!Y)PP~P!1uOr*sO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO~Os<}O!S/nO![+[O!^*pO(e<|O!^(xP~P$ [O!k/oO~P#/sO!]/pO!g#vO(r'pO!k)OX~O!k/uO~OnoX!QoX'yoX(yoX(zoX~O!g#vO!koX~P$#OOp/wO!S%hO![*^O!_%iO(T%gO!k)OP~O#k/xO~O!Y$zX!]$zX!g%RX~P!0SO!]/yO!Y)PX~P#/sO!g/{O~O!Y/}O~OpkO(T0OO~P.iOh%VOr0TO!g#vO!l%eO(r'pO~O!g+iO~Oa%nO!]0XO'z%nO~O!^0ZO~P!5iO!c0[O!d0[O(U!lO~P#$`Os!nO!S0]O(VTO(YUO(e!mO~O#[0_O~Og%aa!]%aa#`%aa$O%aa~P!1WOg%ca!]%ca#`%ca$O%ca~P!1WOj%dOk%dOl%dO(T&ZOg'mX!]'mX~O!]*yOg(^a~Og0hO~On0jO#`0iOg(_a!](_a~OR0kO!Q0kO!S0lO#S$dOn}a'y}a(y}a(z}a!]}a#`}a~Og}a$O}a~P$(cO!Q*OO'y*POn$sa(y$sa(z$sa!]$sa#`$sa~Og$sa$O$sa~P$)_O!Q*OO'y*POn$ua(y$ua(z$ua!]$ua#`$ua~Og$ua$O$ua~P$*QO#k0oO~Og%Ta!]%Ta#`%Ta$O%Ta~P!1WO!g#vO~O#k0rO~O!]+^Oa)Ta'z)Ta~OR#zO!Q#yO!S#{O!l#xO(aVOP!ri[!rij!rir!ri!]!ri!p!ri#R!ri#n!ri#o!ri#p!ri#q!ri#r!ri#s!ri#t!ri#u!ri#v!ri#x!ri#z!ri#{!ri(r!ri(y!ri(z!ri~Oa!ri'z!ri'w!ri!Y!ri!k!riv!ri!_!ri%i!ri!g!ri~P$+oOh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op0{O%]0|O(T0zO~P$.VO!g+iOa(]a!_(]a'z(]a!](]a~O#k1SO~O[]X!]fX!^fX~O!]1TO!^)XX~O!^1VO~O[1WO~Ob1YO(T+qO(VTO(YUO~O!_&PO(T%gO`'uX!]'uX~O!]+vO`)Wa~O!k1]O~P!:tO[1`O~O`1aO~O#`1fO~On1iO!_$|O~O(e(|O!^)UP~Oh%VOn1rO!_1oO%i1qO~O[1|O!]1zO!^)VX~O!^1}O~O`2POa%nO'z%nO~O(T#nO(VTO(YUO~O#S$dO#`$eO$Q$eOP(gXR(gX[(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~Oj2SO&[2TOa(gX~P$3pOj2SO#`$eO&[2TO~Oa2VO~P%[Oa2XO~O&e2[OP&ciQ&ciS&ciY&cia&cid&cie&cil&cip&cir&cis&cit&ciz&ci|&ci!O&ci!S&ci!W&ci!X&ci!_&ci!i&ci!l&ci!o&ci!p&ci!q&ci!s&ci!u&ci!x&ci!|&ci$W&ci$n&ci%h&ci%j&ci%l&ci%m&ci%n&ci%q&ci%s&ci%v&ci%w&ci%y&ci&W&ci&^&ci&`&ci&b&ci&d&ci&g&ci&m&ci&s&ci&u&ci&w&ci&y&ci&{&ci'w&ci(T&ci(V&ci(Y&ci(a&ci(o&ci!^&cib&ci&j&ci~Ob2bO!^2`O&j2aO~P`O!_XO!l2dO~O&q,{OP&liQ&liS&liY&lia&lid&lie&lil&lip&lir&lis&lit&liz&li|&li!O&li!S&li!W&li!X&li!_&li!i&li!l&li!o&li!p&li!q&li!s&li!u&li!x&li!|&li$W&li$n&li%h&li%j&li%l&li%m&li%n&li%q&li%s&li%v&li%w&li%y&li&W&li&^&li&`&li&b&li&d&li&g&li&m&li&s&li&u&li&w&li&y&li&{&li'w&li(T&li(V&li(Y&li(a&li(o&li!^&li&e&lib&li&j&li~O!Y2jO~O!]!aa!^!aa~P#BwOs!nO!S!oO![2pO(e!mO!]'XX!^'XX~P@nO!]-]O!^(ia~O!]'_X!^'_X~P!9|O!]-`O!^(xa~O!^2wO~P'_Oa%nO#`3QO'z%nO~Oa%nO!g#vO#`3QO'z%nO~Oa%nO!g#vO!p3UO#`3QO'z%nO(r'pO~Oa%nO'z%nO~P!:tO!]$_Ov$qa~O!Y'Wi!]'Wi~P!:tO!](VO!Y(hi~O!](^O!Y(vi~O!Y(wi!](wi~P!:tO!](ti!k(tia(ti'z(ti~P!:tO#`3WO!](ti!k(tia(ti'z(ti~O!](jO!k(si~O!S%hO!_%iO!|]O#i3]O#j3[O(T%gO~O!S%hO!_%iO#j3[O(T%gO~On3dO!_'`O%i3cO~Oh%VOn3dO!_'`O%i3cO~O#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aav%aa!_%aa%i%aa!g%aa~P#L{O#k%caP%caR%ca[%caa%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%cav%ca!_%ca%i%ca!g%ca~P#MnO#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!]%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aa#`%aav%aa!_%aa%i%aa!g%aa~P#/sO#k%caP%caR%ca[%caa%caj%car%ca!S%ca!]%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%ca#`%cav%ca!_%ca%i%ca!g%ca~P#/sO#k}aP}a[}aa}aj}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a'z}a(a}a(r}a!k}a!Y}a'w}av}a!_}a%i}a!g}a~P$(cO#k$saP$saR$sa[$saa$saj$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa'z$sa(a$sa(r$sa!k$sa!Y$sa'w$sav$sa!_$sa%i$sa!g$sa~P$)_O#k$uaP$uaR$ua[$uaa$uaj$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua'z$ua(a$ua(r$ua!k$ua!Y$ua'w$uav$ua!_$ua%i$ua!g$ua~P$*QO#k%TaP%TaR%Ta[%Taa%Taj%Tar%Ta!S%Ta!]%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta'z%Ta(a%Ta(r%Ta!k%Ta!Y%Ta'w%Ta#`%Tav%Ta!_%Ta%i%Ta!g%Ta~P#/sOa#cq!]#cq'z#cq'w#cq!Y#cq!k#cqv#cq!_#cq%i#cq!g#cq~P!:tO![3lO!]'YX!k'YX~P%[O!].tO!k(ka~O!].tO!k(ka~P!:tO!Y3oO~O$O!na!^!na~PKlO$O!ja!]!ja!^!ja~P#BwO$O!ra!^!ra~P!=[O$O!ta!^!ta~P!?rOg']X!]']X~P!,TO!]/POg(pa~OSfO!_4TO$d4UO~O!^4YO~Ov4ZO~P#/sOa$mq!]$mq'z$mq'w$mq!Y$mq!k$mqv$mq!_$mq%i$mq!g$mq~P!:tO!Y4]O~P!&zO!S4^O~O!Q*OO'y*PO(z%POn'ia(y'ia!]'ia#`'ia~Og'ia$O'ia~P%-fO!Q*OO'y*POn'ka(y'ka(z'ka!]'ka#`'ka~Og'ka$O'ka~P%.XO(r$YO~P#/sO!YfX!Y$zX!]fX!]$zX!g%RX#`fX~P!0SOp%WO(T=WO~P!1uOp4bO!S%hO![4aO!_%iO(T%gO!]'eX!k'eX~O!]/pO!k)Oa~O!]/pO!g#vO!k)Oa~O!]/pO!g#vO(r'pO!k)Oa~Og$|i!]$|i#`$|i$O$|i~P!1WO![4jO!Y'gX!]'gX~P!3tO!]/yO!Y)Pa~O!]/yO!Y)Pa~P#/sOP]XR]X[]Xj]Xr]X!Q]X!S]X!Y]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~Oj%YX!g%YX~P%2OOj4oO!g#vO~Oh%VO!g#vO!l%eO~Oh%VOr4tO!l%eO(r'pO~Or4yO!g#vO(r'pO~Os!nO!S4zO(VTO(YUO(e!mO~O(y$}On%ai!Q%ai'y%ai(z%ai!]%ai#`%ai~Og%ai$O%ai~P%5oO(z%POn%ci!Q%ci'y%ci(y%ci!]%ci#`%ci~Og%ci$O%ci~P%6bOg(_i!](_i~P!1WO#`5QOg(_i!](_i~P!1WO!k5VO~Oa$oq!]$oq'z$oq'w$oq!Y$oq!k$oqv$oq!_$oq%i$oq!g$oq~P!:tO!Y5ZO~O!]5[O!_)QX~P#/sOa$zX!_$zX%^]X'z$zX!]$zX~P!0SO%^5_OaoX!_oX'zoX!]oX~P$#OOp5`O(T#nO~O%^5_O~Ob5fO%j5gO(T+qO(VTO(YUO!]'tX!^'tX~O!]1TO!^)Xa~O[5kO~O`5lO~O[5pO~Oa%nO'z%nO~P#/sO!]5uO#`5wO!^)UX~O!^5xO~Or6OOs!nO!S*iO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!pO#W!pO#X!pO#[5}O#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O!^5|O~P%;eOn6TO!_1oO%i6SO~Oh%VOn6TO!_1oO%i6SO~Ob6[O(T#nO(VTO(YUO!]'sX!^'sX~O!]1zO!^)Va~O(VTO(YUO(e6^O~O`6bO~Oj6eO&[6fO~PNXO!k6gO~P%[Oa6iO~Oa6iO~P%[Ob2bO!^6nO&j2aO~P`O!g6pO~O!g6rOh(ji!](ji!^(ji!g(ji!l(jir(ji(r(ji~O!]#hi!^#hi~P#BwO#`6sO!]#hi!^#hi~O!]!ai!^!ai~P#BwOa%nO#`6|O'z%nO~Oa%nO!g#vO#`6|O'z%nO~O!](tq!k(tqa(tq'z(tq~P!:tO!](jO!k(sq~O!S%hO!_%iO#j7TO(T%gO~O!_'`O%i7WO~On7[O!_'`O%i7WO~O#k'iaP'iaR'ia['iaa'iaj'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia'z'ia(a'ia(r'ia!k'ia!Y'ia'w'iav'ia!_'ia%i'ia!g'ia~P%-fO#k'kaP'kaR'ka['kaa'kaj'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka'z'ka(a'ka(r'ka!k'ka!Y'ka'w'kav'ka!_'ka%i'ka!g'ka~P%.XO#k$|iP$|iR$|i[$|ia$|ij$|ir$|i!S$|i!]$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i'z$|i(a$|i(r$|i!k$|i!Y$|i'w$|i#`$|iv$|i!_$|i%i$|i!g$|i~P#/sO#k%aiP%aiR%ai[%aia%aij%air%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai'z%ai(a%ai(r%ai!k%ai!Y%ai'w%aiv%ai!_%ai%i%ai!g%ai~P%5oO#k%ciP%ciR%ci[%cia%cij%cir%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci'z%ci(a%ci(r%ci!k%ci!Y%ci'w%civ%ci!_%ci%i%ci!g%ci~P%6bO!]'Ya!k'Ya~P!:tO!].tO!k(ki~O$O#ci!]#ci!^#ci~P#BwOP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mij#mir#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#n#mi~P%NdO#n<_O~P%NdOP$[OR#zOr<kO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO[#mij#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#r#mi~P&!lO#r<aO~P&!lOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO(aVO#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#v#mi~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO(aVO(z#}O#z#mi#{#mi$O#mi(r#mi(y#mi!]#mi!^#mi~O#x<eO~P&&uO#x#mi~P&&uO#v<cO~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO(aVO(y#|O(z#}O#{#mi$O#mi(r#mi!]#mi!^#mi~O#z#mi~P&)UO#z<gO~P&)UOa#|y!]#|y'z#|y'w#|y!Y#|y!k#|yv#|y!_#|y%i#|y!g#|y~P!:tO[#mij#mir#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi!]#mi!^#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO(y#mi(z#mi~P&,QOn>^O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P&,QO#S$dOP(`XR(`X[(`Xj(`Xn(`Xr(`X!Q(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X$O(`X'y(`X(a(`X(r(`X(y(`X(z(`X!](`X!^(`X~O$O$Pi!]$Pi!^$Pi~P#BwO$O!ri!^!ri~P$+oOg']a!]']a~P!1WO!^7nO~O!]'da!^'da~P#BwO!Y7oO~P#/sO!g#vO(r'pO!]'ea!k'ea~O!]/pO!k)Oi~O!]/pO!g#vO!k)Oi~Og$|q!]$|q#`$|q$O$|q~P!1WO!Y'ga!]'ga~P#/sO!g7vO~O!]/yO!Y)Pi~P#/sO!]/yO!Y)Pi~O!Y7yO~Oh%VOr8OO!l%eO(r'pO~Oj8QO!g#vO~Or8TO!g#vO(r'pO~O!Q*OO'y*PO(z%POn'ja(y'ja!]'ja#`'ja~Og'ja$O'ja~P&5RO!Q*OO'y*POn'la(y'la(z'la!]'la#`'la~Og'la$O'la~P&5tOg(_q!](_q~P!1WO#`8VOg(_q!](_q~P!1WO!Y8WO~Og%Oq!]%Oq#`%Oq$O%Oq~P!1WOa$oy!]$oy'z$oy'w$oy!Y$oy!k$oyv$oy!_$oy%i$oy!g$oy~P!:tO!g6rO~O!]5[O!_)Qa~O!_'`OP$TaR$Ta[$Taj$Tar$Ta!Q$Ta!S$Ta!]$Ta!l$Ta!p$Ta#R$Ta#n$Ta#o$Ta#p$Ta#q$Ta#r$Ta#s$Ta#t$Ta#u$Ta#v$Ta#x$Ta#z$Ta#{$Ta(a$Ta(r$Ta(y$Ta(z$Ta~O%i7WO~P&8fO%^8[Oa%[i!_%[i'z%[i!]%[i~Oa#cy!]#cy'z#cy'w#cy!Y#cy!k#cyv#cy!_#cy%i#cy!g#cy~P!:tO[8^O~Ob8`O(T+qO(VTO(YUO~O!]1TO!^)Xi~O`8dO~O(e(|O!]'pX!^'pX~O!]5uO!^)Ua~O!^8nO~P%;eO(o!sO~P$&YO#[8oO~O!_1oO~O!_1oO%i8qO~On8tO!_1oO%i8qO~O[8yO!]'sa!^'sa~O!]1zO!^)Vi~O!k8}O~O!k9OO~O!k9RO~O!k9RO~P%[Oa9TO~O!g9UO~O!k9VO~O!](wi!^(wi~P#BwOa%nO#`9_O'z%nO~O!](ty!k(tya(ty'z(ty~P!:tO!](jO!k(sy~O%i9bO~P&8fO!_'`O%i9bO~O#k$|qP$|qR$|q[$|qa$|qj$|qr$|q!S$|q!]$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q'z$|q(a$|q(r$|q!k$|q!Y$|q'w$|q#`$|qv$|q!_$|q%i$|q!g$|q~P#/sO#k'jaP'jaR'ja['jaa'jaj'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja'z'ja(a'ja(r'ja!k'ja!Y'ja'w'jav'ja!_'ja%i'ja!g'ja~P&5RO#k'laP'laR'la['laa'laj'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la'z'la(a'la(r'la!k'la!Y'la'w'lav'la!_'la%i'la!g'la~P&5tO#k%OqP%OqR%Oq[%Oqa%Oqj%Oqr%Oq!S%Oq!]%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq'z%Oq(a%Oq(r%Oq!k%Oq!Y%Oq'w%Oq#`%Oqv%Oq!_%Oq%i%Oq!g%Oq~P#/sO!]'Yi!k'Yi~P!:tO$O#cq!]#cq!^#cq~P#BwO(y$}OP%aaR%aa[%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa$O%aa(a%aa(r%aa!]%aa!^%aa~On%aa!Q%aa'y%aa(z%aa~P&IyO(z%POP%caR%ca[%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca$O%ca(a%ca(r%ca!]%ca!^%ca~On%ca!Q%ca'y%ca(y%ca~P&LQOn>^O!Q*OO'y*PO(z%PO~P&IyOn>^O!Q*OO'y*PO(y$}O~P&LQOR0kO!Q0kO!S0lO#S$dOP}a[}aj}an}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a$O}a'y}a(a}a(r}a(y}a(z}a!]}a!^}a~O!Q*OO'y*POP$saR$sa[$saj$san$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa$O$sa(a$sa(r$sa(y$sa(z$sa!]$sa!^$sa~O!Q*OO'y*POP$uaR$ua[$uaj$uan$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua$O$ua(a$ua(r$ua(y$ua(z$ua!]$ua!^$ua~On>^O!Q*OO'y*PO(y$}O(z%PO~OP%TaR%Ta[%Taj%Tar%Ta!S%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta$O%Ta(a%Ta(r%Ta!]%Ta!^%Ta~P''VO$O$mq!]$mq!^$mq~P#BwO$O$oq!]$oq!^$oq~P#BwO!^9oO~O$O9pO~P!1WO!g#vO!]'ei!k'ei~O!g#vO(r'pO!]'ei!k'ei~O!]/pO!k)Oq~O!Y'gi!]'gi~P#/sO!]/yO!Y)Pq~Or9wO!g#vO(r'pO~O[9yO!Y9xO~P#/sO!Y9xO~Oj:PO!g#vO~Og(_y!](_y~P!1WO!]'na!_'na~P#/sOa%[q!_%[q'z%[q!]%[q~P#/sO[:UO~O!]1TO!^)Xq~O`:YO~O#`:ZO!]'pa!^'pa~O!]5uO!^)Ui~P#BwO!S:]O~O!_1oO%i:`O~O(VTO(YUO(e:eO~O!]1zO!^)Vq~O!k:hO~O!k:iO~O!k:jO~O!k:jO~P%[O#`:mO!]#hy!^#hy~O!]#hy!^#hy~P#BwO%i:rO~P&8fO!_'`O%i:rO~O$O#|y!]#|y!^#|y~P#BwOP$|iR$|i[$|ij$|ir$|i!S$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i$O$|i(a$|i(r$|i!]$|i!^$|i~P''VO!Q*OO'y*PO(z%POP'iaR'ia['iaj'ian'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia$O'ia(a'ia(r'ia(y'ia!]'ia!^'ia~O!Q*OO'y*POP'kaR'ka['kaj'kan'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka$O'ka(a'ka(r'ka(y'ka(z'ka!]'ka!^'ka~O(y$}OP%aiR%ai[%aij%ain%air%ai!Q%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai$O%ai'y%ai(a%ai(r%ai(z%ai!]%ai!^%ai~O(z%POP%ciR%ci[%cij%cin%cir%ci!Q%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci$O%ci'y%ci(a%ci(r%ci(y%ci!]%ci!^%ci~O$O$oy!]$oy!^$oy~P#BwO$O#cy!]#cy!^#cy~P#BwO!g#vO!]'eq!k'eq~O!]/pO!k)Oy~O!Y'gq!]'gq~P#/sOr:|O!g#vO(r'pO~O[;QO!Y;PO~P#/sO!Y;PO~Og(_!R!](_!R~P!1WOa%[y!_%[y'z%[y!]%[y~P#/sO!]1TO!^)Xy~O!]5uO!^)Uq~O(T;XO~O!_1oO%i;[O~O!k;_O~O%i;dO~P&8fOP$|qR$|q[$|qj$|qr$|q!S$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q$O$|q(a$|q(r$|q!]$|q!^$|q~P''VO!Q*OO'y*PO(z%POP'jaR'ja['jaj'jan'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja$O'ja(a'ja(r'ja(y'ja!]'ja!^'ja~O!Q*OO'y*POP'laR'la['laj'lan'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la$O'la(a'la(r'la(y'la(z'la!]'la!^'la~OP%OqR%Oq[%Oqj%Oqr%Oq!S%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq$O%Oq(a%Oq(r%Oq!]%Oq!^%Oq~P''VOg%e!Z!]%e!Z#`%e!Z$O%e!Z~P!1WO!Y;hO~P#/sOr;iO!g#vO(r'pO~O[;kO!Y;hO~P#/sO!]'pq!^'pq~P#BwO!]#h!Z!^#h!Z~P#BwO#k%e!ZP%e!ZR%e!Z[%e!Za%e!Zj%e!Zr%e!Z!S%e!Z!]%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z'z%e!Z(a%e!Z(r%e!Z!k%e!Z!Y%e!Z'w%e!Z#`%e!Zv%e!Z!_%e!Z%i%e!Z!g%e!Z~P#/sOr;tO!g#vO(r'pO~O!Y;uO~P#/sOr;|O!g#vO(r'pO~O!Y;}O~P#/sOP%e!ZR%e!Z[%e!Zj%e!Zr%e!Z!S%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z$O%e!Z(a%e!Z(r%e!Z!]%e!Z!^%e!Z~P''VOr<QO!g#vO(r'pO~Ov(fX~P1qO!Q%rO~P!)[O(U!lO~P!)[O!YfX!]fX#`fX~P%2OOP]XR]X[]Xj]Xr]X!Q]X!S]X!]]X!]fX!l]X!p]X#R]X#S]X#`]X#`fX#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~O!gfX!k]X!kfX(rfX~P'LTOP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_XO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]<iO!^$qa~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<tO!S${O!_$|O!i>WO!l$xO#j<zO$W%`O$t<vO$v<xO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Ol)dO~P(!yOr!eX(r!eX~P#!iOr(jX(r(jX~P##[O!^]X!^fX~P'LTO!YfX!Y$zX!]fX!]$zX#`fX~P!0SO#k<^O~O!g#vO#k<^O~O#`<nO~Oj<bO~O#`=OO!](wX!^(wX~O#`<nO!](uX!^(uX~O#k=PO~Og=RO~P!1WO#k=XO~O#k=YO~Og=RO(T&ZO~O!g#vO#k=ZO~O!g#vO#k=PO~O$O=[O~P#BwO#k=]O~O#k=^O~O#k=cO~O#k=dO~O#k=eO~O#k=fO~O$O=gO~P!1WO$O=hO~P!1WOl=sO~P7eOk#S#T#U#W#X#[#i#j#u$n$t$v$y%]%^%h%i%j%q%s%v%w%y%{~(OT#o!X'|(U#ps#n#qr!Q'}$]'}(T$_(e~",
        goto: "$9Y)]PPPPPP)^PP)aP)rP+W/]PPPP6mPP7TPP=QPPP@tPA^PA^PPPA^PCfPA^PA^PA^PCjPCoPD^PIWPPPI[PPPPI[L_PPPLeMVPI[PI[PP! eI[PPPI[PI[P!#lI[P!'S!(X!(bP!)U!)Y!)U!,gPPPPPPP!-W!(XPP!-h!/YP!2iI[I[!2n!5z!:h!:h!>gPPP!>oI[PPPPPPPPP!BOP!C]PPI[!DnPI[PI[I[I[I[I[PI[!FQP!I[P!LbP!Lf!Lp!Lt!LtP!IXP!Lx!LxP#!OP#!SI[PI[#!Y#%_CjA^PA^PA^A^P#&lA^A^#)OA^#+vA^#.SA^A^#.r#1W#1W#1]#1f#1W#1qPP#1WPA^#2ZA^#6YA^A^6mPPP#:_PPP#:x#:xP#:xP#;`#:xPP#;fP#;]P#;]#;y#;]#<e#<k#<n)aP#<q)aP#<z#<z#<zP)aP)aP)aP)aPP)aP#=Q#=TP#=T)aP#=XP#=[P)aP)aP)aP)aP)aP)a)aPP#=b#=h#=s#=y#>P#>V#>]#>k#>q#>{#?R#?]#?c#?s#?y#@k#@}#AT#AZ#Ai#BO#Cs#DR#DY#Et#FS#Gt#HS#HY#H`#Hf#Hp#Hv#H|#IW#Ij#IpPPPPPPPPPPP#IvPPPPPPP#Jk#Mx$ b$ i$ qPPP$']P$'f$*_$0x$0{$1O$1}$2Q$2X$2aP$2g$2jP$3W$3[$4S$5b$5g$5}PP$6S$6Y$6^$6a$6e$6i$7e$7|$8e$8i$8l$8o$8y$8|$9Q$9UR!|RoqOXst!Z#d%m&r&t&u&w,s,x2[2_Y!vQ'`-e1o5{Q%tvQ%|yQ&T|Q&j!VS'W!e-]Q'f!iS'l!r!yU*k$|*Z*oQ+o%}S+|&V&WQ,d&dQ-c'_Q-m'gQ-u'mQ0[*qQ1b,OQ1y,eR<{<Y%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_S#q]<V!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU+P%]<s<tQ+t&PQ,f&gQ,m&oQ0x+gQ0}+iQ1Y+uQ2R,kQ3`.gQ5`0|Q5f1TQ6[1zQ7Y3dQ8`5gR9e7['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S!S!nQ!r!v!y!z$|'W'_'`'l'm'n*k*o*q*r-]-c-e-u0[0_1o5{5}%[$ti#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q&X|Q'U!eS'[%i-`Q+t&PQ,P&WQ,f&gQ0n+SQ1Y+uQ1_+{Q2Q,jQ2R,kQ5f1TQ5o1aQ6[1zQ6_1|Q6`2PQ8`5gQ8c5lQ8|6bQ:X8dQ:f8yQ;V:YR<}*ZrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R,h&k&z^OPXYstuvwz!Z!`!g!j!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'b'r(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>R>S[#]WZ#W#Z'X(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ%wxQ%{yW&Q|&V&W,OQ&_!TQ'c!hQ'e!iQ(q#sS+n%|%}Q+r&PQ,_&bQ,c&dS-l'f'gQ.i(rQ1R+oQ1X+uQ1Z+vQ1^+zQ1t,`S1x,d,eQ2|-mQ5e1TQ5i1WQ5n1`Q6Z1yQ8_5gQ8b5kQ8f5pQ:T8^R;T:U!U$zi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y!^%yy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{Q+h%wQ,T&[Q,W&]Q,b&dQ.h(qQ1s,_U1w,c,d,eQ3e.iQ6U1tS6Y1x1yQ8x6Z#f>T#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o>U<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hW%Ti%V*y>PS&[!Q&iQ&]!RQ&^!SU*}%[%d=sR,R&Y%]%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^T)z$u){V+P%]<s<tW'[!e%i*Z-`S(}#y#zQ+c%rQ+y&SS.b(m(nQ1j,XQ5T0kR8i5u'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S$i$^c#Y#e%q%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.|.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vT#TV#U'RkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ'Y!eR2q-]!W!nQ!e!r!v!y!z$|'W'_'`'l'm'n*Z*k*o*q*r-]-c-e-u0[0_1o5{5}R1l,ZnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&y!^Q'v!xS(s#u<^Q+l%zQ,]&_Q,^&aQ-j'dQ-w'oS.r(x=PS0q+X=ZQ1P+mQ1n,[Q2c,zQ2e,{Q2m-WQ2z-kQ2}-oS5Y0r=eQ5a1QS5d1S=fQ6t2oQ6x2{Q6}3SQ8]5bQ9Y6vQ9Z6yQ9^7OR:l9V$d$]c#Y#e%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vS(o#p'iQ)P#zS+b%q.|S.c(n(pR3^.d'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS#q]<VQ&t!XQ&u!YQ&w![Q&x!]R2Z,vQ'a!hQ+e%wQ-h'cS.e(q+hQ2x-gW3b.h.i0w0yQ6w2yW7U3_3a3e5^U9a7V7X7ZU:q9c9d9fS;b:p:sQ;p;cR;x;qU!wQ'`-eT5y1o5{!Q_OXZ`st!V!Z#d#h%e%m&i&k&r&t&u&w(j,s,x.[2[2_]!pQ!r'`-e1o5{T#q]<V%^{OPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S(}#y#zS.b(m(n!s=l$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU$fd)_,mS(p#p'iU*v%R(w4OU0m+O.n7gQ5^0xQ7V3`Q9d7YR:s9em!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}Q't!uS(f#g2US-s'k'wQ/s*]Q0R*jQ3U-vQ4f/tQ4r0TQ4s0UQ4x0^Q7r4`S7}4t4vS8R4y4{Q9r7sQ9v7yQ9{8OQ:Q8TS:{9w9xS;g:|;PS;s;h;iS;{;t;uS<P;|;}R<S<QQ#wbQ's!uS(e#g2US(g#m+WQ+Y%fQ+j%xQ+p&OU-r'k't'wQ.W(fU/r*]*`/wQ0S*jQ0V*lQ1O+kQ1u,aS3R-s-vQ3Z.`S4e/s/tQ4n0PS4q0R0^Q4u0WQ6W1vQ7P3US7q4`4bQ7u4fU7|4r4x4{Q8P4wQ8v6XS9q7r7sQ9u7yQ9}8RQ:O8SQ:c8wQ:y9rS:z9v9xQ;S:QQ;^:dS;f:{;PS;r;g;hS;z;s;uS<O;{;}Q<R<PQ<T<SQ=o=jQ={=tR=|=uV!wQ'`-e%^aOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S#wz!j!r=i$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=o>R%^bOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Q%fj!^%xy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{S&Oz!jQ+k%yQ,a&dW1v,b,c,d,eU6X1w1x1yS8w6Y6ZQ:d8x!r=j$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ=t>QR=u>R%QeOPXYstuvw!Z!`!g!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Y#bWZ#W#Z(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ,n&o!p=k$Z$n)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=n'XU']!e%i*ZR2s-`%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ,m&oQ0x+gQ3`.gQ7Y3dR9e7[!b$Tc#Y%q(S(Y(t(y)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!P<d)^)q-Z.|2k2n3p3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!f$Vc#Y%q(S(Y(t(y)W)X)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!T<f)^)q-Z.|2k2n3p3v3w3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!^$Zc#Y%q(S(Y(t(y)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<WQ4_/kz>S)^)q-Z.|2k2n3p4P4X6u7b7k7l8k9X9g9m9n;W;`=vQ>X>ZR>Y>['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS$oh$pR4U/U'XgOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$kf$qQ$ifS)j$l)nR)v$qT$jf$qT)l$l)n'XhOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$oh$pQ$rhR)u$p%^jOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_!s>Q$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S#glOPXZst!Z!`!o#S#d#o#{$n%m&k&n&o&r&t&u&w&{'T'b)O)s*i+]+g,p,s,x-i.g/V/n0]0l1r2S2T2V2X2[2_2a3d4T4z6T6e6f6i7[8t9T!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^Q+T%aQ/c*Oo4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!U$yi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>YQ*c$zU*l$|*Z*oQ+U%bQ0W*m#f=q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n=r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hQ=w>TQ=x>UQ=y>VR=z>W!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hnoOXst!Z#d%m&r&t&u&w,s,x2[2_S*f${*YQ-R'OQ-S'QR4i/y%[%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q,U&]Q1h,WQ5s1gR8h5tV*n$|*Z*oU*n$|*Z*oT5z1o5{S0P*i/nQ4w0]T8S4z:]Q+j%xQ0V*lQ1O+kQ1u,aQ6W1vQ8v6XQ:c8wR;^:d!U%Oi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Yx*R$v)e*S*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>OS0`*t0a#f<o#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<p<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!d=S(u)c*[*e.j.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[`=T3}7c7f7j9h:t:w;yS=_.l3iT=`7e9k!U%Qi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y|*T$v)e*U*t+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>OS0b*u0c#f<q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!h=U(u)c*[*e.k.l.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[d=V3}7d7e7j9h9i:t:u:w;yS=a.m3jT=b7f9lrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q&f!UR,p&ornOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R&f!UQ,Y&^R1d,RsnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q1p,_S6R1s1tU8p6P6Q6US:_8r8sS;Y:^:aQ;m;ZR;w;nQ&m!VR,i&iR6_1|R:f8yW&Q|&V&W,OR1Z+vQ&r!WR,s&sR,y&xT2],x2_R,}&yQ,|&yR2f,}Q'y!{R-y'ySsOtQ#dXT%ps#dQ#OTR'{#OQ#RUR'}#RQ){$uR/`){Q#UVR(Q#UQ#XWU(W#X(X.QQ(X#YR.Q(YQ-^'YR2r-^Q.u(yS3m.u3nR3n.vQ-e'`R2v-eY!rQ'`-e1o5{R'j!rQ/Q)eR4S/QU#_W%h*YU(_#_(`.RQ(`#`R.R(ZQ-a']R2t-at`OXst!V!Z#d%m&i&k&r&t&u&w,s,x2[2_S#hZ%eU#r`#h.[R.[(jQ(k#jQ.X(gW.a(k.X3X7RQ3X.YR7R3YQ)n$lR/W)nQ$phR)t$pQ$`cU)a$`-|<jQ-|<WR<j)qQ/q*]W4c/q4d7t9sU4d/r/s/tS7t4e4fR9s7u$e*Q$v(u)c)e*[*e*t*u+Q+R+V.l.m.o.p.q/_/g/i/k/v/|0d0e0v1e3f3g3h3}4R4[4g4h4l4|5O5R5S5W5r7]7^7_7`7e7f7h7i7j7p7w7z8U8X8Z9h9i9j9t9|:R:S:t:u:v:w:x:};R;e;j;v;y=p=}>O>Z>[Q/z*eU4k/z4m7xQ4m/|R7x4lS*o$|*ZR0Y*ox*S$v)e*t*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>O!d.j(u)c*[*e.l.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/h*S.j7ca7c3}7e7f7j9h:t:w;yQ0a*tQ3i.lU4}0a3i9kR9k7e|*U$v)e*t*u+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>O!h.k(u)c*[*e.l.m.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/j*U.k7de7d3}7e7f7j9h9i:t:u:w;yQ0c*uQ3j.mU5P0c3j9lR9l7fQ*z%UR0g*zQ5]0vR8Y5]Q+_%kR0u+_Q5v1jS8j5v:[R:[8kQ,[&_R1m,[Q5{1oR8m5{Q1{,fS6]1{8zR8z6_Q1U+rW5h1U5j8a:VQ5j1XQ8a5iR:V8bQ+w&QR1[+wQ2_,xR6m2_YrOXst#dQ&v!ZQ+a%mQ,r&rQ,t&tQ,u&uQ,w&wQ2Y,sS2],x2_R6l2[Q%opQ&z!_Q&}!aQ'P!bQ'R!cQ'q!uQ+`%lQ+l%zQ,Q&XQ,h&mQ-P&|W-p'k's't'wQ-w'oQ0X*nQ1P+mQ1c,PS2O,i,lQ2g-OQ2h-RQ2i-SQ2}-oW3P-r-s-v-xQ5a1QQ5m1_Q5q1eQ6V1uQ6a2QQ6k2ZU6z3O3R3UQ6}3SQ8]5bQ8e5oQ8g5rQ8l5zQ8u6WQ8{6`S9[6{7PQ9^7OQ:W8cQ:b8vQ:g8|Q:n9]Q;U:XQ;]:cQ;a:oQ;l;VR;o;^Q%zyQ'd!iQ'o!uU+m%{%|%}Q-W'VU-k'e'f'gS-o'k'uQ0Q*jS1Q+n+oQ2o-YS2{-l-mQ3S-tS4p0R0UQ5b1RQ6v2uQ6y2|Q7O3TU7{4r4s4vQ9z7}R;O9{S$wi>PR*{%VU%Ui%V>PR0f*yQ$viS(u#v+iS)c$b$cQ)e$dQ*[$xS*e${*YQ*t%OQ*u%QQ+Q%^Q+R%_Q+V%cQ.l<oQ.m<qQ.o<uQ.p<wQ.q<yQ/_)yQ/g*RQ/i*TQ/k*VQ/v*aS/|*g/mQ0d*wQ0e*xl0v+f,V.f1i1q3c6S7W8q9b:`:r;[;dQ1e,SQ3f=SQ3g=UQ3h=XS3}<l<mQ4R/PS4[/d4^Q4g/xQ4h/yQ4l/{Q4|0`Q5O0bQ5R0iQ5S0jQ5W0oQ5r1fQ7]=]Q7^=_Q7_=aQ7`=cQ7e<pQ7f<rQ7h<vQ7i<xQ7j<zQ7p4_Q7w4jQ7z4oQ8U5QQ8X5[Q8Z5_Q9h=YQ9i=TQ9j=VQ9t7vQ9|8QQ:R8VQ:S8[Q:t=^Q:u=`Q:v=bQ:w=dQ:x9pQ:}9yQ;R:PQ;e=gQ;j;QQ;v;kQ;y=hQ=p>PQ=}>XQ>O>YQ>Z>]R>[>^Q+O%]Q.n<sR7g<tnpOXst!Z#d%m&r&t&u&w,s,x2[2_Q!fPS#fZ#oQ&|!`W'h!o*i0]4zQ(P#SQ)Q#{Q)r$nS,l&k&nQ,q&oQ-O&{S-T'T/nQ-g'bQ.x)OQ/[)sQ0s+]Q0y+gQ2W,pQ2y-iQ3a.gQ4W/VQ5U0lQ6Q1rQ6c2SQ6d2TQ6h2VQ6j2XQ6o2aQ7Z3dQ7m4TQ8s6TQ9P6eQ9Q6fQ9S6iQ9f7[Q:a8tR:k9T#[cOPXZst!Z!`!o#d#o#{%m&k&n&o&r&t&u&w&{'T'b)O*i+]+g,p,s,x-i.g/n0]0l1r2S2T2V2X2[2_2a3d4z6T6e6f6i7[8t9TQ#YWQ#eYQ%quQ%svS%uw!gS(S#W(VQ(Y#ZQ(t#uQ(y#xQ)R$OQ)S$PQ)T$QQ)U$RQ)V$SQ)W$TQ)X$UQ)Y$VQ)Z$WQ)[$XQ)^$ZQ)`$_Q)b$aQ)g$eW)q$n)s/V4TQ+d%tQ+x&RS-Z'X2pQ-x'rS-}(T.PQ.S(]Q.U(dQ.s(xQ.v(zQ.z<UQ.|<XQ.}<YQ/O<]Q/b)}Q0p+XQ2k-UQ2n-XQ3O-qQ3V.VQ3k.tQ3p<^Q3q<_Q3r<`Q3s<aQ3t<bQ3u<cQ3v<dQ3w<eQ3x<fQ3y<gQ3z<hQ3{.{Q3|<kQ4P<nQ4Q<{Q4X<iQ5X0rQ5c1SQ6u=OQ6{3QQ7Q3WQ7a3lQ7b=PQ7k=RQ7l=ZQ8k5wQ9X6sQ9]6|Q9g=[Q9m=eQ9n=fQ:o9_Q;W:ZQ;`:mQ<W#SR=v>SR#[WR'Z!el!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}S'V!e-]U*j$|*Z*oS-Y'W'_S0U*k*qQ0^*rQ2u-cQ4v0[R4{0_R({#xQ!fQT-d'`-e]!qQ!r'`-e1o5{Q#p]R'i<VR)f$dY!uQ'`-e1o5{Q'k!rS'u!v!yS'w!z5}S-t'l'mQ-v'nR3T-uT#kZ%eS#jZ%eS%km,oU(g#h#i#lS.Y(h(iQ.^(jQ0t+^Q3Y.ZU3Z.[.]._S7S3[3]R9`7Td#^W#W#Z%h(T(^*Y+Z.T/mr#gZm#h#i#l%e(h(i(j+^.Z.[.]._3[3]7TS*]$x*bQ/t*^Q2U,oQ2l-VQ4`/pQ6q2dQ7s4aQ9W6rT=m'X+[V#aW%h*YU#`W%h*YS(U#W(^U(Z#Z+Z/mS-['X+[T.O(T.TV'^!e%i*ZQ$lfR)x$qT)m$l)nR4V/UT*_$x*bT*h${*YQ0w+fQ1g,VQ3_.fQ5t1iQ6P1qQ7X3cQ8r6SQ9c7WQ:^8qQ:p9bQ;Z:`Q;c:rQ;n;[R;q;dnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&l!VR,h&itmOXst!U!V!Z#d%m&i&r&t&u&w,s,x2[2_R,o&oT%lm,oR1k,XR,g&gQ&U|S+}&V&WR1^,OR+s&PT&p!W&sT&q!W&sT2^,x2_",
        nodeNames: "\u26a0 ArithOp ArithOp ?. JSXStartTag LineComment BlockComment Script Hashbang ExportDeclaration export Star as VariableName String Escape from ; default FunctionDeclaration async function VariableDefinition > < TypeParamList in out const TypeDefinition extends ThisType this LiteralType ArithOp Number BooleanLiteral TemplateType InterpolationEnd Interpolation InterpolationStart NullType null VoidType void TypeofType typeof MemberExpression . PropertyName [ TemplateString Escape Interpolation super RegExp ] ArrayExpression Spread , } { ObjectExpression Property async get set PropertyDefinition Block : NewTarget new NewExpression ) ( ArgList UnaryExpression delete LogicOp BitOp YieldExpression yield AwaitExpression await ParenthesizedExpression ClassExpression class ClassBody MethodDeclaration Decorator @ MemberExpression PrivatePropertyName CallExpression TypeArgList CompareOp < declare Privacy static abstract override PrivatePropertyDefinition PropertyDeclaration readonly accessor Optional TypeAnnotation Equals StaticBlock FunctionExpression ArrowFunction ParamList ParamList ArrayPattern ObjectPattern PatternProperty Privacy readonly Arrow MemberExpression BinaryExpression ArithOp ArithOp ArithOp ArithOp BitOp CompareOp instanceof satisfies CompareOp BitOp BitOp BitOp LogicOp LogicOp ConditionalExpression LogicOp LogicOp AssignmentExpression UpdateOp PostfixExpression CallExpression InstantiationExpression TaggedTemplateExpression DynamicImport import ImportMeta JSXElement JSXSelfCloseEndTag JSXSelfClosingTag JSXIdentifier JSXBuiltin JSXIdentifier JSXNamespacedName JSXMemberExpression JSXSpreadAttribute JSXAttribute JSXAttributeValue JSXEscape JSXEndTag JSXOpenTag JSXFragmentTag JSXText JSXEscape JSXStartCloseTag JSXCloseTag PrefixCast < ArrowFunction TypeParamList SequenceExpression InstantiationExpression KeyofType keyof UniqueType unique ImportType InferredType infer TypeName ParenthesizedType FunctionSignature ParamList NewSignature IndexedType TupleType Label ArrayType ReadonlyType ObjectType MethodType PropertyType IndexSignature PropertyDefinition CallSignature TypePredicate asserts is NewSignature new UnionType LogicOp IntersectionType LogicOp ConditionalType ParameterizedType ClassDeclaration abstract implements type VariableDeclaration let var using TypeAliasDeclaration InterfaceDeclaration interface EnumDeclaration enum EnumBody NamespaceDeclaration namespace module AmbientDeclaration declare GlobalDeclaration global ClassDeclaration ClassBody AmbientFunctionDeclaration ExportGroup VariableName VariableName ImportDeclaration defer ImportGroup ForStatement for ForSpec ForInSpec ForOfSpec of WhileStatement while WithStatement with DoStatement do IfStatement if else SwitchStatement switch SwitchBody CaseLabel case DefaultLabel TryStatement try CatchClause catch FinallyClause finally ReturnStatement return ThrowStatement throw BreakStatement break ContinueStatement continue DebuggerStatement debugger LabeledStatement ExpressionStatement SingleExpression SingleClassItem",
        maxTerm: 380,
        context: WO,
        nodeProps: [
          ["isolate", -8, 5, 6, 14, 37, 39, 51, 53, 55, ""],
          ["group", -26, 9, 17, 19, 68, 207, 211, 215, 216, 218, 221, 224, 234, 237, 243, 245, 247, 249, 252, 258, 264, 266, 268, 270, 272, 274, 275, "Statement", -34, 13, 14, 32, 35, 36, 42, 51, 54, 55, 57, 62, 70, 72, 76, 80, 82, 84, 85, 110, 111, 120, 121, 136, 139, 141, 142, 143, 144, 145, 147, 148, 167, 169, 171, "Expression", -23, 31, 33, 37, 41, 43, 45, 173, 175, 177, 178, 180, 181, 182, 184, 185, 186, 188, 189, 190, 201, 203, 205, 206, "Type", -3, 88, 103, 109, "ClassItem"],
          ["openedBy", 23, "<", 38, "InterpolationStart", 56, "[", 60, "{", 73, "(", 160, "JSXStartCloseTag"],
          ["closedBy", -2, 24, 168, ">", 40, "InterpolationEnd", 50, "]", 61, "}", 74, ")", 165, "JSXEndTag"]
        ],
        propSources: [rO],
        skippedNodes: [0, 5, 6, 278],
        repeatNodeCount: 37,
        tokenData: "$Fq07[R!bOX%ZXY+gYZ-yZ[+g[]%Z]^.c^p%Zpq+gqr/mrs3cst:_tuEruvJSvwLkwx! Yxy!'iyz!(sz{!)}{|!,q|}!.O}!O!,q!O!P!/Y!P!Q!9j!Q!R#:O!R![#<_![!]#I_!]!^#Jk!^!_#Ku!_!`$![!`!a$$v!a!b$*T!b!c$,r!c!}Er!}#O$-|#O#P$/W#P#Q$4o#Q#R$5y#R#SEr#S#T$7W#T#o$8b#o#p$<r#p#q$=h#q#r$>x#r#s$@U#s$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$I|Er$I|$I}$Dk$I}$JO$Dk$JO$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr(n%d_$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z&j&hT$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c&j&zP;=`<%l&c'|'U]$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!b(SU(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!b(iP;=`<%l'}'|(oP;=`<%l&}'[(y]$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(rp)wU(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)rp*^P;=`<%l)r'[*dP;=`<%l(r#S*nX(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g#S+^P;=`<%l*g(n+dP;=`<%l%Z07[+rq$i&j(Wp(Z!b'|0/lOX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p$f%Z$f$g+g$g#BY%Z#BY#BZ+g#BZ$IS%Z$IS$I_+g$I_$JT%Z$JT$JU+g$JU$KV%Z$KV$KW+g$KW&FU%Z&FU&FV+g&FV;'S%Z;'S;=`+a<%l?HT%Z?HT?HU+g?HUO%Z07[.ST(X#S$i&j'}0/lO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c07[.n_$i&j(Wp(Z!b'}0/lOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)3p/x`$i&j!p),Q(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW1V`#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`2X!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW2d_#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At3l_(V':f$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k(^4r_$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k&z5vX$i&jOr5qrs6cs!^5q!^!_6y!_#o5q#o#p6y#p;'S5q;'S;=`7h<%lO5q&z6jT$d`$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c`6|TOr6yrs7]s;'S6y;'S;=`7b<%lO6y`7bO$d``7eP;=`<%l6y&z7kP;=`<%l5q(^7w]$d`$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!r8uZ(Z!bOY8pYZ6yZr8prs9hsw8pwx6yx#O8p#O#P6y#P;'S8p;'S;=`:R<%lO8p!r9oU$d`(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!r:UP;=`<%l8p(^:[P;=`<%l4k%9[:hh$i&j(Wp(Z!bOY%ZYZ&cZq%Zqr<Srs&}st%ZtuCruw%Zwx(rx!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr(r<__WS$i&j(Wp(Z!bOY<SYZ&cZr<Srs=^sw<Swx@nx!^<S!^!_Bm!_#O<S#O#P>`#P#o<S#o#pBm#p;'S<S;'S;=`Cl<%lO<S(Q=g]WS$i&j(Z!bOY=^YZ&cZw=^wx>`x!^=^!^!_?q!_#O=^#O#P>`#P#o=^#o#p?q#p;'S=^;'S;=`@h<%lO=^&n>gXWS$i&jOY>`YZ&cZ!^>`!^!_?S!_#o>`#o#p?S#p;'S>`;'S;=`?k<%lO>`S?XSWSOY?SZ;'S?S;'S;=`?e<%lO?SS?hP;=`<%l?S&n?nP;=`<%l>`!f?xWWS(Z!bOY?qZw?qwx?Sx#O?q#O#P?S#P;'S?q;'S;=`@b<%lO?q!f@eP;=`<%l?q(Q@kP;=`<%l=^'`@w]WS$i&j(WpOY@nYZ&cZr@nrs>`s!^@n!^!_Ap!_#O@n#O#P>`#P#o@n#o#pAp#p;'S@n;'S;=`Bg<%lO@ntAwWWS(WpOYApZrAprs?Ss#OAp#O#P?S#P;'SAp;'S;=`Ba<%lOAptBdP;=`<%lAp'`BjP;=`<%l@n#WBvYWS(Wp(Z!bOYBmZrBmrs?qswBmwxApx#OBm#O#P?S#P;'SBm;'S;=`Cf<%lOBm#WCiP;=`<%lBm(rCoP;=`<%l<S%9[C}i$i&j(o%1l(Wp(Z!bOY%ZYZ&cZr%Zrs&}st%ZtuCruw%Zwx(rx!Q%Z!Q![Cr![!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr%9[EoP;=`<%lCr07[FRk$i&j(Wp(Z!b$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr+dHRk$i&j(Wp(Z!b$]#tOY%ZYZ&cZr%Zrs&}st%ZtuGvuw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Gv![!^%Z!^!_*g!_!c%Z!c!}Gv!}#O%Z#O#P&c#P#R%Z#R#SGv#S#T%Z#T#oGv#o#p*g#p$g%Z$g;'SGv;'S;=`Iv<%lOGv+dIyP;=`<%lGv07[JPP;=`<%lEr(KWJ_`$i&j(Wp(Z!b#p(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWKl_$i&j$Q(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,#xLva(z+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sv%ZvwM{wx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWNW`$i&j#z(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At! c_(Y';W$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b'l!!i_$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b&z!#mX$i&jOw!#hwx6cx!^!#h!^!_!$Y!_#o!#h#o#p!$Y#p;'S!#h;'S;=`!$r<%lO!#h`!$]TOw!$Ywx7]x;'S!$Y;'S;=`!$l<%lO!$Y`!$oP;=`<%l!$Y&z!$uP;=`<%l!#h'l!%R]$d`$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r!Q!&PZ(WpOY!%zYZ!$YZr!%zrs!$Ysw!%zwx!&rx#O!%z#O#P!$Y#P;'S!%z;'S;=`!']<%lO!%z!Q!&yU$d`(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)r!Q!'`P;=`<%l!%z'l!'fP;=`<%l!!b/5|!'t_!l/.^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#&U!)O_!k!Lf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z-!n!*[b$i&j(Wp(Z!b(U%&f#q(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rxz%Zz{!+d{!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW!+o`$i&j(Wp(Z!b#n(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;x!,|`$i&j(Wp(Z!br+4YOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,$U!.Z_!]+Jf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!/ec$i&j(Wp(Z!b!Q.2^OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!0p!P!Q%Z!Q![!3Y![!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!0ya$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!2O!P!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!2Z_![!L^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!3eg$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!3Y![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S!3Y#S#X%Z#X#Y!4|#Y#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!5Vg$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx{%Z{|!6n|}%Z}!O!6n!O!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!6wc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!8_c$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!9uf$i&j(Wp(Z!b#o(ChOY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcxz!;Zz{#-}{!P!;Z!P!Q#/d!Q!^!;Z!^!_#(i!_!`#7S!`!a#8i!a!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z?O!;fb$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z>^!<w`$i&j(Z!b!X7`OY!<nYZ&cZw!<nwx!=yx!P!<n!P!Q!Eq!Q!^!<n!^!_!Gr!_!}!<n!}#O!KS#O#P!Dy#P#o!<n#o#p!Gr#p;'S!<n;'S;=`!L]<%lO!<n<z!>Q^$i&j!X7`OY!=yYZ&cZ!P!=y!P!Q!>|!Q!^!=y!^!_!@c!_!}!=y!}#O!CW#O#P!Dy#P#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!?Td$i&j!X7`O!^&c!_#W&c#W#X!>|#X#Z&c#Z#[!>|#[#]&c#]#^!>|#^#a&c#a#b!>|#b#g&c#g#h!>|#h#i&c#i#j!>|#j#k!>|#k#m&c#m#n!>|#n#o&c#p;'S&c;'S;=`&w<%lO&c7`!@hX!X7`OY!@cZ!P!@c!P!Q!AT!Q!}!@c!}#O!Ar#O#P!Bq#P;'S!@c;'S;=`!CQ<%lO!@c7`!AYW!X7`#W#X!AT#Z#[!AT#]#^!AT#a#b!AT#g#h!AT#i#j!AT#j#k!AT#m#n!AT7`!AuVOY!ArZ#O!Ar#O#P!B[#P#Q!@c#Q;'S!Ar;'S;=`!Bk<%lO!Ar7`!B_SOY!ArZ;'S!Ar;'S;=`!Bk<%lO!Ar7`!BnP;=`<%l!Ar7`!BtSOY!@cZ;'S!@c;'S;=`!CQ<%lO!@c7`!CTP;=`<%l!@c<z!C][$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#O!CW#O#P!DR#P#Q!=y#Q#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DWX$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DvP;=`<%l!CW<z!EOX$i&jOY!=yYZ&cZ!^!=y!^!_!@c!_#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!EnP;=`<%l!=y>^!Ezl$i&j(Z!b!X7`OY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#W&}#W#X!Eq#X#Z&}#Z#[!Eq#[#]&}#]#^!Eq#^#a&}#a#b!Eq#b#g&}#g#h!Eq#h#i&}#i#j!Eq#j#k!Eq#k#m&}#m#n!Eq#n#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}8r!GyZ(Z!b!X7`OY!GrZw!Grwx!@cx!P!Gr!P!Q!Hl!Q!}!Gr!}#O!JU#O#P!Bq#P;'S!Gr;'S;=`!J|<%lO!Gr8r!Hse(Z!b!X7`OY'}Zw'}x#O'}#P#W'}#W#X!Hl#X#Z'}#Z#[!Hl#[#]'}#]#^!Hl#^#a'}#a#b!Hl#b#g'}#g#h!Hl#h#i'}#i#j!Hl#j#k!Hl#k#m'}#m#n!Hl#n;'S'};'S;=`(f<%lO'}8r!JZX(Z!bOY!JUZw!JUwx!Arx#O!JU#O#P!B[#P#Q!Gr#Q;'S!JU;'S;=`!Jv<%lO!JU8r!JyP;=`<%l!JU8r!KPP;=`<%l!Gr>^!KZ^$i&j(Z!bOY!KSYZ&cZw!KSwx!CWx!^!KS!^!_!JU!_#O!KS#O#P!DR#P#Q!<n#Q#o!KS#o#p!JU#p;'S!KS;'S;=`!LV<%lO!KS>^!LYP;=`<%l!KS>^!L`P;=`<%l!<n=l!Ll`$i&j(Wp!X7`OY!LcYZ&cZr!Lcrs!=ys!P!Lc!P!Q!Mn!Q!^!Lc!^!_# o!_!}!Lc!}#O#%P#O#P!Dy#P#o!Lc#o#p# o#p;'S!Lc;'S;=`#&Y<%lO!Lc=l!Mwl$i&j(Wp!X7`OY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#W(r#W#X!Mn#X#Z(r#Z#[!Mn#[#](r#]#^!Mn#^#a(r#a#b!Mn#b#g(r#g#h!Mn#h#i(r#i#j!Mn#j#k!Mn#k#m(r#m#n!Mn#n#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r8Q# vZ(Wp!X7`OY# oZr# ors!@cs!P# o!P!Q#!i!Q!}# o!}#O#$R#O#P!Bq#P;'S# o;'S;=`#$y<%lO# o8Q#!pe(Wp!X7`OY)rZr)rs#O)r#P#W)r#W#X#!i#X#Z)r#Z#[#!i#[#])r#]#^#!i#^#a)r#a#b#!i#b#g)r#g#h#!i#h#i)r#i#j#!i#j#k#!i#k#m)r#m#n#!i#n;'S)r;'S;=`*Z<%lO)r8Q#$WX(WpOY#$RZr#$Rrs!Ars#O#$R#O#P!B[#P#Q# o#Q;'S#$R;'S;=`#$s<%lO#$R8Q#$vP;=`<%l#$R8Q#$|P;=`<%l# o=l#%W^$i&j(WpOY#%PYZ&cZr#%Prs!CWs!^#%P!^!_#$R!_#O#%P#O#P!DR#P#Q!Lc#Q#o#%P#o#p#$R#p;'S#%P;'S;=`#&S<%lO#%P=l#&VP;=`<%l#%P=l#&]P;=`<%l!Lc?O#&kn$i&j(Wp(Z!b!X7`OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#W%Z#W#X#&`#X#Z%Z#Z#[#&`#[#]%Z#]#^#&`#^#a%Z#a#b#&`#b#g%Z#g#h#&`#h#i%Z#i#j#&`#j#k#&`#k#m%Z#m#n#&`#n#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z9d#(r](Wp(Z!b!X7`OY#(iZr#(irs!Grsw#(iwx# ox!P#(i!P!Q#)k!Q!}#(i!}#O#+`#O#P!Bq#P;'S#(i;'S;=`#,`<%lO#(i9d#)th(Wp(Z!b!X7`OY*gZr*grs'}sw*gwx)rx#O*g#P#W*g#W#X#)k#X#Z*g#Z#[#)k#[#]*g#]#^#)k#^#a*g#a#b#)k#b#g*g#g#h#)k#h#i*g#i#j#)k#j#k#)k#k#m*g#m#n#)k#n;'S*g;'S;=`+Z<%lO*g9d#+gZ(Wp(Z!bOY#+`Zr#+`rs!JUsw#+`wx#$Rx#O#+`#O#P!B[#P#Q#(i#Q;'S#+`;'S;=`#,Y<%lO#+`9d#,]P;=`<%l#+`9d#,cP;=`<%l#(i?O#,o`$i&j(Wp(Z!bOY#,fYZ&cZr#,frs!KSsw#,fwx#%Px!^#,f!^!_#+`!_#O#,f#O#P!DR#P#Q!;Z#Q#o#,f#o#p#+`#p;'S#,f;'S;=`#-q<%lO#,f?O#-tP;=`<%l#,f?O#-zP;=`<%l!;Z07[#.[b$i&j(Wp(Z!b(O0/l!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z07[#/o_$i&j(Wp(Z!bT0/lOY#/dYZ&cZr#/drs#0nsw#/dwx#4Ox!^#/d!^!_#5}!_#O#/d#O#P#1p#P#o#/d#o#p#5}#p;'S#/d;'S;=`#6|<%lO#/d06j#0w]$i&j(Z!bT0/lOY#0nYZ&cZw#0nwx#1px!^#0n!^!_#3R!_#O#0n#O#P#1p#P#o#0n#o#p#3R#p;'S#0n;'S;=`#3x<%lO#0n05W#1wX$i&jT0/lOY#1pYZ&cZ!^#1p!^!_#2d!_#o#1p#o#p#2d#p;'S#1p;'S;=`#2{<%lO#1p0/l#2iST0/lOY#2dZ;'S#2d;'S;=`#2u<%lO#2d0/l#2xP;=`<%l#2d05W#3OP;=`<%l#1p01O#3YW(Z!bT0/lOY#3RZw#3Rwx#2dx#O#3R#O#P#2d#P;'S#3R;'S;=`#3r<%lO#3R01O#3uP;=`<%l#3R06j#3{P;=`<%l#0n05x#4X]$i&j(WpT0/lOY#4OYZ&cZr#4Ors#1ps!^#4O!^!_#5Q!_#O#4O#O#P#1p#P#o#4O#o#p#5Q#p;'S#4O;'S;=`#5w<%lO#4O00^#5XW(WpT0/lOY#5QZr#5Qrs#2ds#O#5Q#O#P#2d#P;'S#5Q;'S;=`#5q<%lO#5Q00^#5tP;=`<%l#5Q05x#5zP;=`<%l#4O01p#6WY(Wp(Z!bT0/lOY#5}Zr#5}rs#3Rsw#5}wx#5Qx#O#5}#O#P#2d#P;'S#5};'S;=`#6v<%lO#5}01p#6yP;=`<%l#5}07[#7PP;=`<%l#/d)3h#7ab$i&j$Q(Ch(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;ZAt#8vb$Z#t$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z'Ad#:Zp$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#U%Z#U#V#?i#V#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#d#Bq#d#l%Z#l#m#Es#m#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#<jk$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#>j_$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#?rd$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#A]f$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Bzc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Dbe$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#E|g$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Gpi$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x#Il_!g$b$i&j$O)Lv(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)[#Jv_al$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f#LS^h#)`#R-<U(Wp(Z!b$n7`OY*gZr*grs'}sw*gwx)rx!P*g!P!Q#MO!Q!^*g!^!_#Mt!_!`$ f!`#O*g#P;'S*g;'S;=`+Z<%lO*g(n#MXX$k&j(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El#M}Z#r(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx!_*g!_!`#Np!`#O*g#P;'S*g;'S;=`+Z<%lO*g(El#NyX$Q(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El$ oX#s(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g*)x$!ga#`*!Y$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`!a$#l!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(K[$#w_#k(Cl$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x$%Vag!*r#s(Ch$f#|$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`$&[!`!a$'f!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$&g_#s(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$'qa#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`!a$(v!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$)R`#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(Kd$*`a(r(Ct$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!a%Z!a!b$+e!b#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$+p`$i&j#{(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z%#`$,}_!|$Ip$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f$.X_!S0,v$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(n$/]Z$i&jO!^$0O!^!_$0f!_#i$0O#i#j$0k#j#l$0O#l#m$2^#m#o$0O#o#p$0f#p;'S$0O;'S;=`$4i<%lO$0O(n$0VT_#S$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c#S$0kO_#S(n$0p[$i&jO!Q&c!Q![$1f![!^&c!_!c&c!c!i$1f!i#T&c#T#Z$1f#Z#o&c#o#p$3|#p;'S&c;'S;=`&w<%lO&c(n$1kZ$i&jO!Q&c!Q![$2^![!^&c!_!c&c!c!i$2^!i#T&c#T#Z$2^#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$2cZ$i&jO!Q&c!Q![$3U![!^&c!_!c&c!c!i$3U!i#T&c#T#Z$3U#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$3ZZ$i&jO!Q&c!Q![$0O![!^&c!_!c&c!c!i$0O!i#T&c#T#Z$0O#Z#o&c#p;'S&c;'S;=`&w<%lO&c#S$4PR!Q![$4Y!c!i$4Y#T#Z$4Y#S$4]S!Q![$4Y!c!i$4Y#T#Z$4Y#q#r$0f(n$4lP;=`<%l$0O#1[$4z_!Y#)l$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$6U`#x(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;p$7c_$i&j(Wp(Z!b(a+4QOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$8qk$i&j(Wp(Z!b(T,2j$_#t(e$I[OY%ZYZ&cZr%Zrs&}st%Ztu$8buw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$8b![!^%Z!^!_*g!_!c%Z!c!}$8b!}#O%Z#O#P&c#P#R%Z#R#S$8b#S#T%Z#T#o$8b#o#p*g#p$g%Z$g;'S$8b;'S;=`$<l<%lO$8b+d$:qk$i&j(Wp(Z!b$_#tOY%ZYZ&cZr%Zrs&}st%Ztu$:fuw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$:f![!^%Z!^!_*g!_!c%Z!c!}$:f!}#O%Z#O#P&c#P#R%Z#R#S$:f#S#T%Z#T#o$:f#o#p*g#p$g%Z$g;'S$:f;'S;=`$<f<%lO$:f+d$<iP;=`<%l$:f07[$<oP;=`<%l$8b#Jf$<{X!_#Hb(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g,#x$=sa(y+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p#q$+e#q;'S%Z;'S;=`+a<%lO%Z)>v$?V_!^(CdvBr$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z?O$@a_!q7`$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$Aq|$i&j(Wp(Z!b'|0/l$]#t(T,2j(e$I[OX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr07[$D|k$i&j(Wp(Z!b'}0/l$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr",
        tokenizers: [NO, lO, dO, hO, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, fO, new zO("$S~RRtu[#O#Pg#S#T#|~_P#o#pb~gOx~~jVO#i!P#i#j!U#j#l!P#l#m!q#m;'S!P;'S;=`#v<%lO!P~!UO!U~~!XS!Q![!e!c!i!e#T#Z!e#o#p#Z~!hR!Q![!q!c!i!q#T#Z!q~!tR!Q![!}!c!i!}#T#Z!}~#QR!Q![!P!c!i!P#T#Z!P~#^R!Q![#g!c!i#g#T#Z#g~#jS!Q![#g!c!i#g#T#Z#g#q#r!P~#yP;=`<%l!P~$RO(c~~", 141, 340), new zO("j~RQYZXz{^~^O(Q~~aP!P!Qd~iO(R~~", 25, 323)],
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
          get: OO => cO[OO] || -1
        }, {
          term: 343,
          get: OO => JO[OO] || -1
        }, {
          term: 95,
          get: OO => BO[OO] || -1
        }],
        tokenPrec: 15201
      });
    var FO = MO(55507),
      tO = MO(55481),
      oO = MO(55489),
      vO = MO(55478);
    const VO = [(0, vO.y)("function ${name}(${params}) {\n\t${}\n}", {
        label: "function",
        detail: "definition",
        type: "keyword"
      }), (0, vO.y)("for (let ${index} = 0; ${index} < ${bound}; ${index}++) {\n\t${}\n}", {
        label: "for",
        detail: "loop",
        type: "keyword"
      }), (0, vO.y)("for (let ${name} of ${collection}) {\n\t${}\n}", {
        label: "for",
        detail: "of loop",
        type: "keyword"
      }), (0, vO.y)("do {\n\t${}\n} while (${})", {
        label: "do",
        detail: "loop",
        type: "keyword"
      }), (0, vO.y)("while (${}) {\n\t${}\n}", {
        label: "while",
        detail: "loop",
        type: "keyword"
      }), (0, vO.y)("try {\n\t${}\n} catch (${error}) {\n\t${}\n}", {
        label: "try",
        detail: "/ catch block",
        type: "keyword"
      }), (0, vO.y)("if (${}) {\n\t${}\n}", {
        label: "if",
        detail: "block",
        type: "keyword"
      }), (0, vO.y)("if (${}) {\n\t${}\n} else {\n\t${}\n}", {
        label: "if",
        detail: "/ else block",
        type: "keyword"
      }), (0, vO.y)("class ${name} {\n\tconstructor(${params}) {\n\t\t${}\n\t}\n}", {
        label: "class",
        detail: "definition",
        type: "keyword"
      }), (0, vO.y)('import {${names}} from "${module}"\n${}', {
        label: "import",
        detail: "named",
        type: "keyword"
      }), (0, vO.y)('import ${name} from "${module}"\n${}', {
        label: "import",
        detail: "default",
        type: "keyword"
      })],
      bO = VO.concat([(0, vO.y)("interface ${name} {\n\t${}\n}", {
        label: "interface",
        detail: "definition",
        type: "keyword"
      }), (0, vO.y)("type ${name} = ${type}", {
        label: "type",
        detail: "definition",
        type: "keyword"
      }), (0, vO.y)("enum ${name} {\n\t${}\n}", {
        label: "enum",
        detail: "definition",
        type: "keyword"
      })]),
      GO = new TO.n,
      nO = new Set(["Script", "Block", "FunctionExpression", "FunctionDeclaration", "ArrowFunction", "MethodDeclaration", "ForStatement"]);

    function OD(OO) {
      return (DO, MO) => {
        let TO = DO.node.getChild("VariableDefinition");
        return TO && MO(TO, OO), !0
      }
    }
    const DD = ["FunctionDeclaration"],
      MD = {
        FunctionDeclaration: OD("function"),
        ClassDeclaration: OD("class"),
        ClassExpression: () => !0,
        EnumDeclaration: OD("constant"),
        TypeAliasDeclaration: OD("type"),
        NamespaceDeclaration: OD("namespace"),
        VariableDefinition(OO, DO) {
          OO.matchContext(DD) || DO(OO, "variable")
        },
        TypeDefinition(OO, DO) {
          DO(OO, "type")
        },
        __proto__: null
      };

    function TD(OO, DO) {
      let MO = GO.get(DO);
      if (MO) return MO;
      let SO = [],
        HO = !0;

      function IO(DO, MO) {
        let TO = OO.sliceString(DO.from, DO.to);
        SO.push({
          label: TO,
          type: MO
        })
      }
      return DO.cursor(TO.f.IncludeAnonymous).iterate((DO => {
        if (HO) HO = !1;
        else if (DO.name) {
          let OO = MD[DO.name];
          if (OO && OO(DO, IO) || nO.has(DO.name)) return !1
        } else if (DO.to - DO.from > 8192) {
          for (let MO of TD(OO, DO.node)) SO.push(MO);
          return !1
        }
      })), GO.set(DO, SO), SO
    }
    const SD = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,
      HD = ["TemplateString", "String", "RegExp", "LineComment", "BlockComment", "VariableDefinition", "TypeDefinition", "Label", "PropertyDefinition", "PropertyName", "PrivatePropertyDefinition", "PrivatePropertyName", "JSXText", "JSXAttributeValue", "JSXOpenTag", "JSXCloseTag", "JSXSelfClosingTag", ".", "?."];

    function ID(OO) {
      let DO = (0, FO.eb)(OO.state).resolveInner(OO.pos, -1);
      if (HD.indexOf(DO.name) > -1) return null;
      let MO = "VariableName" == DO.name || DO.to - DO.from < 20 && SD.test(OO.state.sliceDoc(DO.from, DO.to));
      if (!MO && !OO.explicit) return null;
      let TO = [];
      for (let SO = DO; SO; SO = SO.parent) nO.has(SO.name) && (TO = TO.concat(TD(OO.state.doc, SO)));
      return {
        options: TO,
        from: MO ? DO.from : OO.pos,
        validFor: SD
      }
    }
    const uD = FO.h.define({
        name: "javascript",
        parser: mO.configure({
          props: [FO.T.add({
            IfStatement: (0, FO.o)({
              except: /^\s*({|else\b)/
            }),
            TryStatement: (0, FO.o)({
              except: /^\s*({|catch\b|finally\b)/
            }),
            LabeledStatement: FO.y,
            SwitchBody: OO => {
              let DO = OO.textAfter,
                MO = /^\s*\}/.test(DO),
                TO = /^\s*(case|default)\b/.test(DO);
              return OO.baseIndent + (MO ? 0 : TO ? 1 : 2) * OO.unit
            },
            Block: (0, FO.v)({
              closing: "}"
            }),
            ArrowFunction: OO => OO.baseIndent + OO.unit,
            "TemplateString BlockComment": () => null,
            "Statement Property": (0, FO.o)({
              except: /^\s*{/
            }),
            JSXElement(OO) {
              let DO = /^\s*<\//.test(OO.textAfter);
              return OO.lineIndent(OO.node.from) + (DO ? 0 : OO.unit)
            },
            JSXEscape(OO) {
              let DO = /\s*\}/.test(OO.textAfter);
              return OO.lineIndent(OO.node.from) + (DO ? 0 : OO.unit)
            },
            "JSXOpenTag JSXSelfClosingTag": OO => OO.column(OO.node.from) + OO.unit
          }), FO.H.add({
            "Block ClassBody SwitchBody EnumBody ObjectExpression ArrayExpression ObjectType": FO.A,
            BlockComment: OO => ({
              from: OO.from + 2,
              to: OO.to - 2
            }),
            JSXElement(OO) {
              let DO = OO.firstChild;
              if (!DO || "JSXSelfClosingTag" == DO.name) return null;
              let MO = OO.lastChild;
              return {
                from: DO.to,
                to: MO.type.isError ? OO.to : MO.from
              }
            },
            "JSXSelfClosingTag JSXOpenTag"(OO) {
              var DO;
              let MO = null === (DO = OO.firstChild) || void 0 === DO ? void 0 : DO.nextSibling,
                TO = OO.lastChild;
              return !MO || MO.type.isError ? null : {
                from: MO.to,
                to: TO.type.isError ? OO.to : TO.from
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
      kD = {
        test: OO => /^JSX/.test(OO.name),
        facet: (0, FO.r)({
          commentTokens: {
            block: {
              open: "{/*",
              close: "*/}"
            }
          }
        })
      },
      aD = uD.configure({
        dialect: "ts"
      }, "typescript"),
      QD = uD.configure({
        dialect: "jsx",
        props: [FO.Z.add((OO => OO.isTop ? [kD] : void 0))]
      }),
      LD = uD.configure({
        dialect: "jsx ts",
        props: [FO.Z.add((OO => OO.isTop ? [kD] : void 0))]
      }, "typescript");
    let gD = OO => ({
      label: OO,
      type: "keyword"
    });
    const zD = "break case const continue default delete export extends false finally in instanceof let new return static super switch this throw true typeof var yield".split(" ").map(gD),
      ED = zD.concat(["declare", "implements", "private", "protected", "public"].map(gD));

    function PD() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        DO = OO.jsx ? OO.typescript ? LD : QD : OO.typescript ? aD : uD,
        MO = OO.typescript ? bO.concat(ED) : VO.concat(zD);
      return new FO.i(DO, [uD.data.of({
        autocomplete: (0, vO.v)(HD, (0, vO.n)(MO))
      }), uD.data.of({
        autocomplete: ID
      }), OO.jsx ? pD : []])
    }

    function xD(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : OO.length;
      for (let TO = null === DO || void 0 === DO ? void 0 : DO.firstChild; TO; TO = TO.nextSibling)
        if ("JSXIdentifier" == TO.name || "JSXBuiltin" == TO.name || "JSXNamespacedName" == TO.name || "JSXMemberExpression" == TO.name) return OO.sliceString(TO.from, Math.min(TO.to, MO));
      return ""
    }
    const XD = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      pD = oO.j.inputHandler.of(((OO, DO, MO, TO, SO) => {
        if ((XD ? OO.composing : OO.compositionStarted) || OO.state.readOnly || DO != MO || ">" != TO && "/" != TO || !uD.isActiveAt(OO.state, DO, -1)) return !1;
        let HO = SO(),
          {
            state: IO
          } = HO,
          uO = IO.changeByRange((OO => {
            var DO;
            let MO, {
                head: SO
              } = OO,
              HO = (0, FO.eb)(IO).resolveInner(SO - 1, -1);
            if ("JSXStartTag" == HO.name && (HO = HO.parent), IO.doc.sliceString(SO - 1, SO) != TO || "JSXAttributeValue" == HO.name && HO.to > SO);
            else {
              if (">" == TO && "JSXFragmentTag" == HO.name) return {
                range: OO,
                changes: {
                  from: SO,
                  insert: "</>"
                }
              };
              if ("/" == TO && "JSXStartCloseTag" == HO.name) {
                let OO = HO.parent,
                  TO = OO.parent;
                if (TO && OO.from == SO - 2 && ((MO = xD(IO.doc, TO.firstChild, SO)) || "JSXFragmentTag" == (null === (DO = TO.firstChild) || void 0 === DO ? void 0 : DO.name))) {
                  let OO = `${MO}>`;
                  return {
                    range: tO.i.cursor(SO + OO.length, -1),
                    changes: {
                      from: SO,
                      insert: OO
                    }
                  }
                }
              } else if (">" == TO) {
                let DO = function(OO) {
                  for (;;) {
                    if ("JSXOpenTag" == OO.name || "JSXSelfClosingTag" == OO.name || "JSXFragmentTag" == OO.name) return OO;
                    if ("JSXEscape" == OO.name || !OO.parent) return null;
                    OO = OO.parent
                  }
                }(HO);
                if (DO && "JSXOpenTag" == DO.name && !/^\/?>|^<\//.test(IO.doc.sliceString(SO, SO + 2)) && (MO = xD(IO.doc, DO, SO))) return {
                  range: OO,
                  changes: {
                    from: SO,
                    insert: `</${MO}>`
                  }
                }
              }
            }
            return {
              range: OO
            }
          }));
        return !uO.changes.empty && (OO.dispatch([HO, IO.update(uO, {
          userEvent: "input.complete",
          scrollIntoView: !0
        })]), !0)
      }))
  },
  55507: (OO, DO, MO) => {
    MO.d(DO, {
      $: () => sD,
      A: () => VO,
      E: () => aD,
      H: () => vO,
      K: () => XO,
      M: () => iO,
      Q: () => WO,
      T: () => NO,
      U: () => tO,
      V: () => YO,
      W: () => yO,
      X: () => JD,
      Z: () => LO,
      b: () => CD,
      bb: () => xO,
      eb: () => PO,
      f: () => fO,
      h: () => EO,
      i: () => jO,
      m: () => qD,
      o: () => mO,
      p: () => jD,
      r: () => QO,
      v: () => cO,
      y: () => BO,
      z: () => pD
    });
    var TO, SO = MO(55511),
      HO = MO(55481),
      IO = MO(55489),
      uO = MO(55519),
      kO = MO(55495);
    const aO = new SO.i;

    function QO(OO) {
      return HO.l.define({
        combine: OO ? DO => DO.concat(OO) : void 0
      })
    }
    const LO = new SO.i;
    class gO {
      constructor(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this.data = OO, this.name = TO, HO.k.prototype.hasOwnProperty("tree") || Object.defineProperty(HO.k.prototype, "tree", {
          get() {
            return PO(this)
          }
        }), this.parser = DO, this.extension = [RO.of(this), HO.k.languageData.of(((OO, DO, MO) => {
          let TO = zO(OO, DO, MO),
            SO = TO.type.prop(aO);
          if (!SO) return [];
          let HO = OO.facet(SO),
            IO = TO.type.prop(LO);
          if (IO) {
            let SO = TO.resolve(DO - TO.from, MO);
            for (let DO of IO)
              if (DO.test(SO, OO)) {
                let MO = OO.facet(DO.facet);
                return "replace" == DO.type ? MO : MO.concat(HO)
              }
          }
          return HO
        }))].concat(MO)
      }
      isActiveAt(OO, DO) {
        return zO(OO, DO, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1).type.prop(aO) == this.data
      }
      findRegions(OO) {
        let DO = OO.facet(RO);
        if ((null === DO || void 0 === DO ? void 0 : DO.data) == this.data) return [{
          from: 0,
          to: OO.doc.length
        }];
        if (!DO || !DO.allowsNesting) return [];
        let MO = [],
          TO = (OO, DO) => {
            if (OO.prop(aO) == this.data) return void MO.push({
              from: DO,
              to: DO + OO.length
            });
            let HO = OO.prop(SO.i.mounted);
            if (HO) {
              if (HO.tree.prop(aO) == this.data) {
                if (HO.overlay)
                  for (let OO of HO.overlay) MO.push({
                    from: OO.from + DO,
                    to: OO.to + DO
                  });
                else MO.push({
                  from: DO,
                  to: DO + OO.length
                });
                return
              }
              if (HO.overlay) {
                let OO = MO.length;
                if (TO(HO.tree, HO.overlay[0].from + DO), MO.length > OO) return
              }
            }
            for (let MO = 0; MO < OO.children.length; MO++) {
              let HO = OO.children[MO];
              HO instanceof SO.s && TO(HO, OO.positions[MO] + DO)
            }
          };
        return TO(PO(OO), 0), MO
      }
      get allowsNesting() {
        return !0
      }
    }

    function zO(OO, DO, MO) {
      let TO = OO.facet(RO),
        HO = PO(OO).topNode;
      if (!TO || TO.allowsNesting)
        for (let IO = HO; IO; IO = IO.enter(DO, MO, SO.f.ExcludeBuffers | SO.f.EnterBracketed)) IO.type.isTop && (HO = IO);
      return HO
    }
    gO.setState = HO.y.define();
    class EO extends gO {
      constructor(OO, DO, MO) {
        super(OO, DO, [], MO), this.parser = DO
      }
      static define(OO) {
        let DO = QO(OO.languageData);
        return new EO(DO, OO.parser.configure({
          props: [aO.add((OO => OO.isTop ? DO : void 0))]
        }), OO.name)
      }
      configure(OO, DO) {
        return new EO(this.data, this.parser.configure(OO), DO || this.name)
      }
      get allowsNesting() {
        return this.parser.hasWrappers()
      }
    }

    function PO(OO) {
      let DO = OO.field(gO.state, !1);
      return DO ? DO.tree : SO.s.empty
    }

    function xO(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OO.doc.length;
      var MO;
      return (null === (MO = OO.field(gO.state, !1)) || void 0 === MO ? void 0 : MO.context.isDone(DO)) || !1
    }

    function XO(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OO.viewport.to,
        MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        TO = function(OO, DO) {
          let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
          var TO;
          let SO = null === (TO = OO.field(gO.state, !1)) || void 0 === TO ? void 0 : TO.context;
          if (!SO) return null;
          let HO = SO.viewport;
          SO.updateViewport({
            from: 0,
            to: DO
          });
          let IO = SO.isDone(DO) || SO.work(MO, DO) ? SO.tree : null;
          return SO.updateViewport(HO), IO
        }(OO.state, DO, MO);
      return TO != PO(OO.state) && OO.dispatch({}), !!TO
    }
    class pO {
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
      read(OO, DO) {
        let MO = this.cursorPos - this.string.length;
        return OO < MO || DO >= this.cursorPos ? this.doc.sliceString(OO, DO) : this.string.slice(OO - MO, DO - MO)
      }
    }
    let wO = null;
    class CO {
      constructor(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          TO = arguments.length > 3 ? arguments[3] : void 0,
          SO = arguments.length > 4 ? arguments[4] : void 0,
          HO = arguments.length > 5 ? arguments[5] : void 0,
          IO = arguments.length > 6 ? arguments[6] : void 0,
          uO = arguments.length > 7 ? arguments[7] : void 0;
        this.parser = OO, this.state = DO, this.fragments = MO, this.tree = TO, this.treeLen = SO, this.viewport = HO, this.skipped = IO, this.scheduleOn = uO, this.parse = null, this.tempSkipped = []
      }
      static create(OO, DO, MO) {
        return new CO(OO, DO, [], SO.s.empty, 0, MO, [], null)
      }
      startParse() {
        return this.parser.startParse(new pO(this.state.doc), this.fragments)
      }
      work(OO, DO) {
        return null != DO && DO >= this.state.doc.length && (DO = void 0), this.tree != SO.s.empty && this.isDone(null !== DO && void 0 !== DO ? DO : this.state.doc.length) ? (this.takeTree(), !0) : this.withContext((() => {
          var MO;
          if ("number" == typeof OO) {
            let DO = Date.now() + OO;
            OO = () => Date.now() > DO
          }
          for (this.parse || (this.parse = this.startParse()), null != DO && (null == this.parse.stoppedAt || this.parse.stoppedAt > DO) && DO < this.state.doc.length && this.parse.stopAt(DO);;) {
            let TO = this.parse.advance();
            if (TO) {
              if (this.fragments = this.withoutTempSkipped(SO.p.addTree(TO, this.fragments, null != this.parse.stoppedAt)), this.treeLen = null !== (MO = this.parse.stoppedAt) && void 0 !== MO ? MO : this.state.doc.length, this.tree = TO, this.parse = null, !(this.treeLen < (null !== DO && void 0 !== DO ? DO : this.state.doc.length))) return !0;
              this.parse = this.startParse()
            }
            if (OO()) return !1
          }
        }))
      }
      takeTree() {
        let OO, DO;
        this.parse && (OO = this.parse.parsedPos) >= this.treeLen && ((null == this.parse.stoppedAt || this.parse.stoppedAt > OO) && this.parse.stopAt(OO), this.withContext((() => {
          for (; !(DO = this.parse.advance()););
        })), this.treeLen = OO, this.tree = DO, this.fragments = this.withoutTempSkipped(SO.p.addTree(this.tree, this.fragments, !0)), this.parse = null)
      }
      withContext(OO) {
        let DO = wO;
        wO = this;
        try {
          return OO()
        } finally {
          wO = DO
        }
      }
      withoutTempSkipped(OO) {
        for (let DO; DO = this.tempSkipped.pop();) OO = ZO(OO, DO.from, DO.to);
        return OO
      }
      changes(OO, DO) {
        let {
          fragments: MO,
          tree: TO,
          treeLen: HO,
          viewport: IO,
          skipped: uO
        } = this;
        if (this.takeTree(), !OO.empty) {
          let DO = [];
          if (OO.iterChangedRanges(((OO, MO, TO, SO) => DO.push({
              fromA: OO,
              toA: MO,
              fromB: TO,
              toB: SO
            }))), MO = SO.p.applyChanges(MO, DO), TO = SO.s.empty, HO = 0, IO = {
              from: OO.mapPos(IO.from, -1),
              to: OO.mapPos(IO.to, 1)
            }, this.skipped.length) {
            uO = [];
            for (let DO of this.skipped) {
              let MO = OO.mapPos(DO.from, 1),
                TO = OO.mapPos(DO.to, -1);
              MO < TO && uO.push({
                from: MO,
                to: TO
              })
            }
          }
        }
        return new CO(this.parser, DO, MO, TO, HO, IO, uO, this.scheduleOn)
      }
      updateViewport(OO) {
        if (this.viewport.from == OO.from && this.viewport.to == OO.to) return !1;
        this.viewport = OO;
        let DO = this.skipped.length;
        for (let MO = 0; MO < this.skipped.length; MO++) {
          let {
            from: DO,
            to: TO
          } = this.skipped[MO];
          DO < OO.to && TO > OO.from && (this.fragments = ZO(this.fragments, DO, TO), this.skipped.splice(MO--, 1))
        }
        return !(this.skipped.length >= DO) && (this.reset(), !0)
      }
      reset() {
        this.parse && (this.takeTree(), this.parse = null)
      }
      skipUntilInView(OO, DO) {
        this.skipped.push({
          from: OO,
          to: DO
        })
      }
      static getSkippingParser(OO) {
        return new class extends SO.o {
          createParse(DO, MO, TO) {
            let HO = TO[0].from,
              IO = TO[TO.length - 1].to;
            return {
              parsedPos: HO,
              advance() {
                let DO = wO;
                if (DO) {
                  for (let OO of TO) DO.tempSkipped.push(OO);
                  OO && (DO.scheduleOn = DO.scheduleOn ? Promise.all([DO.scheduleOn, OO]) : OO)
                }
                return this.parsedPos = IO, new SO.s(SO.m.none, [], [], IO - HO)
              },
              stoppedAt: null,
              stopAt() {}
            }
          }
        }
      }
      isDone(OO) {
        OO = Math.min(OO, this.state.doc.length);
        let DO = this.fragments;
        return this.treeLen >= OO && DO.length && 0 == DO[0].from && DO[0].to >= OO
      }
      static get() {
        return wO
      }
    }

    function ZO(OO, DO, MO) {
      return SO.p.applyChanges(OO, [{
        fromA: DO,
        toA: MO,
        fromB: DO,
        toB: MO
      }])
    }
    class KO {
      constructor(OO) {
        this.context = OO, this.tree = OO.tree
      }
      apply(OO) {
        if (!OO.docChanged && this.tree == this.context.tree) return this;
        let DO = this.context.changes(OO.changes, OO.state),
          MO = this.context.treeLen == OO.startState.doc.length ? void 0 : Math.max(OO.changes.mapPos(this.context.treeLen), DO.viewport.to);
        return DO.work(20, MO) || DO.takeTree(), new KO(DO)
      }
      static init(OO) {
        let DO = Math.min(3e3, OO.doc.length),
          MO = CO.create(OO.facet(RO).parser, OO, {
            from: 0,
            to: DO
          });
        return MO.work(20, DO) || MO.takeTree(), new KO(MO)
      }
    }
    gO.state = HO.A.define({
      create: KO.init,
      update(OO, DO) {
        for (let MO of DO.effects)
          if (MO.is(gO.setState)) return MO.value;
        return DO.startState.facet(RO) != DO.state.facet(RO) ? KO.init(DO.state) : OO.apply(DO)
      }
    });
    let UO = OO => {
      let DO = setTimeout((() => OO()), 500);
      return () => clearTimeout(DO)
    };
    "undefined" != typeof requestIdleCallback && (UO = OO => {
      let DO = -1,
        MO = setTimeout((() => {
          DO = requestIdleCallback(OO, {
            timeout: 400
          })
        }), 100);
      return () => DO < 0 ? clearTimeout(MO) : cancelIdleCallback(DO)
    });
    const sO = "undefined" != typeof navigator && (null === (TO = navigator.scheduling) || void 0 === TO ? void 0 : TO.isInputPending) ? () => navigator.scheduling.isInputPending() : null,
      AO = IO.q.fromClass(class {
        constructor(OO) {
          this.view = OO, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork()
        }
        update(OO) {
          let DO = this.view.state.field(gO.state).context;
          (DO.updateViewport(OO.view.viewport) || this.view.viewport.to > DO.treeLen) && this.scheduleWork(), (OO.docChanged || OO.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(DO)
        }
        scheduleWork() {
          if (this.working) return;
          let {
            state: OO
          } = this.view, DO = OO.field(gO.state);
          DO.tree == DO.context.tree && DO.context.isDone(OO.doc.length) || (this.working = UO(this.work))
        }
        work(OO) {
          this.working = null;
          let DO = Date.now();
          if (this.chunkEnd < DO && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = DO + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return;
          let {
            state: MO,
            viewport: {
              to: TO
            }
          } = this.view, SO = MO.field(gO.state);
          if (SO.tree == SO.context.tree && SO.context.isDone(TO + 1e5)) return;
          let HO = Date.now() + Math.min(this.chunkBudget, 100, OO && !sO ? Math.max(25, OO.timeRemaining() - 5) : 1e9),
            IO = SO.context.treeLen < TO && MO.doc.length > TO + 1e3,
            uO = SO.context.work((() => sO && sO() || Date.now() > HO), TO + (IO ? 0 : 1e5));
          this.chunkBudget -= Date.now() - DO, (uO || this.chunkBudget <= 0) && (SO.context.takeTree(), this.view.dispatch({
            effects: gO.setState.of(new KO(SO.context))
          })), this.chunkBudget > 0 && (!uO || IO) && this.scheduleWork(), this.checkAsyncSchedule(SO.context)
        }
        checkAsyncSchedule(OO) {
          OO.scheduleOn && (this.workScheduled++, OO.scheduleOn.then((() => this.scheduleWork())).catch((OO => (0, IO._)(this.view.state, OO))).then((() => this.workScheduled--)), OO.scheduleOn = null)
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
      RO = HO.l.define({
        combine: OO => OO.length ? OO[0] : null,
        enables: OO => [gO.state, AO, IO.j.contentAttributes.compute([OO], (DO => {
          let MO = DO.facet(OO);
          return MO && MO.name ? {
            "data-language": MO.name
          } : {}
        }))]
      });
    class jO {
      constructor(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        this.language = OO, this.support = DO, this.extension = [OO, DO]
      }
    }
    const eO = HO.l.define(),
      yO = HO.l.define({
        combine: OO => {
          if (!OO.length) return "  ";
          let DO = OO[0];
          if (!DO || /\S/.test(DO) || Array.from(DO).some((OO => OO != DO[0]))) throw new Error("Invalid indent unit: " + JSON.stringify(OO[0]));
          return DO
        }
      });

    function iO(OO) {
      let DO = OO.facet(yO);
      return 9 == DO.charCodeAt(0) ? OO.tabSize * DO.length : DO.length
    }

    function YO(OO, DO) {
      let MO = "",
        TO = OO.tabSize,
        SO = OO.facet(yO)[0];
      if ("\t" == SO) {
        for (; DO >= TO;) MO += "\t", DO -= TO;
        SO = " "
      }
      for (let HO = 0; HO < DO; HO++) MO += SO;
      return MO
    }

    function WO(OO, DO) {
      OO instanceof HO.k && (OO = new fO(OO));
      for (let TO of OO.state.facet(eO)) {
        let MO = TO(OO, DO);
        if (void 0 !== MO) return MO
      }
      let MO = PO(OO.state);
      return MO.length >= DO ? function(OO, DO, MO) {
        let TO = DO.resolveStack(MO),
          SO = DO.resolveInner(MO, -1).resolve(MO, 0).enterUnfinishedNodesBefore(MO);
        if (SO != TO.node) {
          let OO = [];
          for (let DO = SO; DO && !(DO.from < TO.node.from || DO.to > TO.node.to || DO.from == TO.node.from && DO.type == TO.node.type); DO = DO.parent) OO.push(DO);
          for (let DO = OO.length - 1; DO >= 0; DO--) TO = {
            node: OO[DO],
            next: TO
          }
        }
        return lO(TO, OO, MO)
      }(OO, MO, DO) : null
    }
    class fO {
      constructor(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.state = OO, this.options = DO, this.unit = iO(OO)
      }
      lineAt(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          MO = this.state.doc.lineAt(OO),
          {
            simulateBreak: TO,
            simulateDoubleBreak: SO
          } = this.options;
        return null != TO && TO >= MO.from && TO <= MO.to ? SO && TO == OO ? {
          text: "",
          from: OO
        } : (DO < 0 ? TO < OO : TO <= OO) ? {
          text: MO.text.slice(TO - MO.from),
          from: TO
        } : {
          text: MO.text.slice(0, TO - MO.from),
          from: MO.from
        } : MO
      }
      textAfterPos(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        if (this.options.simulateDoubleBreak && OO == this.options.simulateBreak) return "";
        let {
          text: MO,
          from: TO
        } = this.lineAt(OO, DO);
        return MO.slice(OO - TO, Math.min(MO.length, OO + 100 - TO))
      }
      column(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: MO,
            from: TO
          } = this.lineAt(OO, DO),
          SO = this.countColumn(MO, OO - TO),
          HO = this.options.overrideIndentation ? this.options.overrideIndentation(TO) : -1;
        return HO > -1 && (SO += HO - this.countColumn(MO, MO.search(/\S|$/))), SO
      }
      countColumn(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OO.length;
        return (0, HO.Q)(OO, this.state.tabSize, DO)
      }
      lineIndent(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: MO,
            from: TO
          } = this.lineAt(OO, DO),
          SO = this.options.overrideIndentation;
        if (SO) {
          let OO = SO(TO);
          if (OO > -1) return OO
        }
        return this.countColumn(MO, MO.search(/\S|$/))
      }
      get simulatedBreak() {
        return this.options.simulateBreak || null
      }
    }
    const NO = new SO.i;

    function lO(OO, DO, MO) {
      for (let TO = OO; TO; TO = TO.next) {
        let OO = dO(TO.node);
        if (OO) return OO(hO.create(DO, MO, TO))
      }
      return 0
    }

    function dO(OO) {
      let DO = OO.type.prop(NO);
      if (DO) return DO;
      let MO, TO = OO.firstChild;
      if (TO && (MO = TO.type.prop(SO.i.closedBy))) {
        let DO = OO.lastChild,
          TO = DO && MO.indexOf(DO.name) > -1;
        return OO => JO(OO, !0, 1, void 0, TO && ! function(OO) {
          return OO.pos == OO.options.simulateBreak && OO.options.simulateDoubleBreak
        }(OO) ? DO.from : void 0)
      }
      return null == OO.parent ? qO : null
    }

    function qO() {
      return 0
    }
    class hO extends fO {
      constructor(OO, DO, MO) {
        super(OO.state, OO.options), this.base = OO, this.pos = DO, this.context = MO
      }
      get node() {
        return this.context.node
      }
      static create(OO, DO, MO) {
        return new hO(OO, DO, MO)
      }
      get textAfter() {
        return this.textAfterPos(this.pos)
      }
      get baseIndent() {
        return this.baseIndentFor(this.node)
      }
      baseIndentFor(OO) {
        let DO = this.state.doc.lineAt(OO.from);
        for (;;) {
          let MO = OO.resolve(DO.from);
          for (; MO.parent && MO.parent.from == MO.from;) MO = MO.parent;
          if (rO(MO, OO)) break;
          DO = this.state.doc.lineAt(MO.from)
        }
        return this.lineIndent(DO.from)
      }
      continue () {
        return lO(this.context.next, this.base, this.pos)
      }
    }

    function rO(OO, DO) {
      for (let MO = DO; MO; MO = MO.parent)
        if (OO == MO) return !0;
      return !1
    }

    function cO(OO) {
      let {
        closing: DO,
        align: MO = !0,
        units: TO = 1
      } = OO;
      return OO => JO(OO, MO, TO, DO)
    }

    function JO(OO, DO, MO, TO, SO) {
      let HO = OO.textAfter,
        IO = HO.match(/^\s*/)[0].length,
        uO = TO && HO.slice(IO, IO + TO.length) == TO || SO == OO.pos + IO,
        kO = DO ? function(OO) {
          let DO = OO.node,
            MO = DO.childAfter(DO.from),
            TO = DO.lastChild;
          if (!MO) return null;
          let SO = OO.options.simulateBreak,
            HO = OO.state.doc.lineAt(MO.from),
            IO = null == SO || SO <= HO.from ? HO.to : Math.min(HO.to, SO);
          for (let uO = MO.to;;) {
            let OO = DO.childAfter(uO);
            if (!OO || OO == TO) return null;
            if (!OO.type.isSkipped) {
              if (OO.from >= IO) return null;
              let DO = /^ */.exec(HO.text.slice(MO.to - HO.from))[0].length;
              return {
                from: MO.from,
                to: MO.to + DO
              }
            }
            uO = OO.to
          }
        }(OO) : null;
      return kO ? uO ? OO.column(kO.from) : OO.column(kO.to) : OO.baseIndent + (uO ? 0 : OO.unit * MO)
    }
    const BO = OO => OO.baseIndent;

    function mO() {
      let {
        except: OO,
        units: DO = 1
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return MO => {
        let TO = OO && OO.test(MO.textAfter);
        return MO.baseIndent + (TO ? 0 : DO * MO.unit)
      }
    }
    const FO = 200;

    function tO() {
      return HO.k.transactionFilter.of((OO => {
        if (!OO.docChanged || !OO.isUserEvent("input.type") && !OO.isUserEvent("input.complete")) return OO;
        let DO = OO.startState.languageDataAt("indentOnInput", OO.startState.selection.main.head);
        if (!DO.length) return OO;
        let MO = OO.newDoc,
          {
            head: TO
          } = OO.newSelection.main,
          SO = MO.lineAt(TO);
        if (TO > SO.from + FO) return OO;
        let HO = MO.sliceString(SO.from, TO);
        if (!DO.some((OO => OO.test(HO)))) return OO;
        let {
          state: IO
        } = OO, uO = -1, kO = [];
        for (let {
            head: aO
          }
          of IO.selection.nL) {
          let OO = IO.doc.lineAt(aO);
          if (OO.from == uO) continue;
          uO = OO.from;
          let DO = WO(IO, OO.from);
          if (null == DO) continue;
          let MO = /^\s*/.exec(OO.text)[0],
            TO = YO(IO, DO);
          MO != TO && kO.push({
            from: OO.from,
            to: OO.from + MO.length,
            insert: TO
          })
        }
        return kO.length ? [OO, {
          changes: kO,
          sequential: !0
        }] : OO
      }))
    }
    const oO = HO.l.define(),
      vO = new SO.i;

    function VO(OO) {
      let DO = OO.firstChild,
        MO = OO.lastChild;
      return DO && DO.to < MO.from ? {
        from: DO.to,
        to: MO.type.isError ? OO.to : MO.from
      } : null
    }

    function bO(OO) {
      let DO = OO.lastChild;
      return DO && DO.to == OO.to && DO.type.isError
    }

    function GO(OO, DO, MO) {
      for (let TO of OO.facet(oO)) {
        let SO = TO(OO, DO, MO);
        if (SO) return SO
      }
      return function(OO, DO, MO) {
        let TO = PO(OO);
        if (TO.length < MO) return null;
        let SO = null;
        for (let HO = TO.resolveStack(MO, 1); HO; HO = HO.next) {
          let IO = HO.node;
          if (IO.to <= MO || IO.from > MO) continue;
          if (SO && IO.from < DO) break;
          let uO = IO.type.prop(vO);
          if (uO && (IO.to < TO.length - 50 || TO.length == OO.doc.length || !bO(IO))) {
            let TO = uO(IO, OO);
            TO && TO.from <= MO && TO.from >= DO && TO.to > MO && (SO = TO)
          }
        }
        return SO
      }(OO, DO, MO)
    }

    function nO(OO, DO) {
      let MO = DO.mapPos(OO.from, 1),
        TO = DO.mapPos(OO.to, -1);
      return MO >= TO ? void 0 : {
        from: MO,
        to: TO
      }
    }
    const OD = HO.y.define({
        map: nO
      }),
      DD = HO.y.define({
        map: nO
      });

    function MD(OO) {
      let DO = [];
      for (let {
          head: MO
        }
        of OO.state.selection.nL) DO.some((OO => OO.from <= MO && OO.to >= MO)) || DO.push(OO.lineBlockAt(MO));
      return DO
    }
    const TD = HO.A.define({
      create: () => IO.b.none,
      update(OO, DO) {
        DO.isUserEvent("delete") && DO.changes.iterChangedRanges(((DO, MO) => OO = SD(OO, DO, MO))), OO = OO.map(DO.changes);
        for (let MO of DO.effects)
          if (MO.is(OD) && !ID(OO, MO.value.from, MO.value.to)) {
            let {
              preparePlaceholder: TO
            } = DO.state.facet(LD), SO = TO ? IO.b.replace({
              widget: new PD(TO(DO.state, MO.value))
            }) : ED;
            OO = OO.update({
              add: [SO.range(MO.value.from, MO.value.to)]
            })
          } else MO.is(DD) && (OO = OO.update({
            filter: (OO, DO) => MO.value.from != OO || MO.value.to != DO,
            filterFrom: MO.value.from,
            filterTo: MO.value.to
          }));
        return DO.selection && (OO = SD(OO, DO.selection.main.head)), OO
      },
      provide: OO => IO.j.eS.from(OO),
      toJSON(OO, DO) {
        let MO = [];
        return OO.between(0, DO.doc.length, ((OO, DO) => {
          MO.push(OO, DO)
        })), MO
      },
      fromJSON(OO) {
        if (!Array.isArray(OO) || OO.length % 2) throw new RangeError("Invalid JSON for fold state");
        let DO = [];
        for (let MO = 0; MO < OO.length;) {
          let TO = OO[MO++],
            SO = OO[MO++];
          if ("number" != typeof TO || "number" != typeof SO) throw new RangeError("Invalid JSON for fold state");
          DO.push(ED.range(TO, SO))
        }
        return IO.b.set(DO, !0)
      }
    });

    function SD(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : DO,
        TO = !1;
      return OO.between(DO, MO, ((OO, SO) => {
        OO < MO && SO > DO && (TO = !0)
      })), TO ? OO.update({
        filterFrom: DO,
        filterTo: MO,
        filter: (OO, TO) => OO >= MO || TO <= DO
      }) : OO
    }

    function HD(OO, DO, MO) {
      var TO;
      let SO = null;
      return null === (TO = OO.field(TD, !1)) || void 0 === TO || TO.between(DO, MO, ((OO, DO) => {
        (!SO || SO.from > OO) && (SO = {
          from: OO,
          to: DO
        })
      })), SO
    }

    function ID(OO, DO, MO) {
      let TO = !1;
      return OO.between(DO, DO, ((OO, SO) => {
        OO == DO && SO == MO && (TO = !0)
      })), TO
    }

    function uD(OO, DO) {
      return OO.field(TD, !1) ? DO : DO.concat(HO.y.appendConfig.of(gD()))
    }

    function kD(OO, DO) {
      let MO = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
        TO = OO.state.doc.lineAt(DO.from).number,
        SO = OO.state.doc.lineAt(DO.to).number;
      return IO.j.announce.of(`${OO.state.phrase(MO?"Folded lines":"Unfolded lines")} ${TO} ${OO.state.phrase("to")} ${SO}.`)
    }
    const aD = [{
        key: "Ctrl-Shift-[",
        mac: "Cmd-Alt-[",
        run: OO => {
          for (let DO of MD(OO)) {
            let MO = GO(OO.state, DO.from, DO.to);
            if (MO) return OO.dispatch({
              effects: uD(OO.state, [OD.of(MO), kD(OO, MO)])
            }), !0
          }
          return !1
        }
      }, {
        key: "Ctrl-Shift-]",
        mac: "Cmd-Alt-]",
        run: OO => {
          if (!OO.state.field(TD, !1)) return !1;
          let DO = [];
          for (let MO of MD(OO)) {
            let TO = HD(OO.state, MO.from, MO.to);
            TO && DO.push(DD.of(TO), kD(OO, TO, !1))
          }
          return DO.length && OO.dispatch({
            effects: DO
          }), DO.length > 0
        }
      }, {
        key: "Ctrl-Alt-[",
        run: OO => {
          let {
            state: DO
          } = OO, MO = [];
          for (let TO = 0; TO < DO.doc.length;) {
            let SO = OO.lineBlockAt(TO),
              HO = GO(DO, SO.from, SO.to);
            HO && MO.push(OD.of(HO)), TO = (HO ? OO.lineBlockAt(HO.to) : SO).to + 1
          }
          return MO.length && OO.dispatch({
            effects: uD(OO.state, MO)
          }), !!MO.length
        }
      }, {
        key: "Ctrl-Alt-]",
        run: OO => {
          let DO = OO.state.field(TD, !1);
          if (!DO || !DO.size) return !1;
          let MO = [];
          return DO.between(0, OO.state.doc.length, ((OO, DO) => {
            MO.push(DD.of({
              from: OO,
              to: DO
            }))
          })), OO.dispatch({
            effects: MO
          }), !0
        }
      }],
      QD = {
        placeholderDOM: null,
        preparePlaceholder: null,
        placeholderText: "\u2026"
      },
      LD = HO.l.define({
        combine: OO => (0, HO.M)(OO, QD)
      });

    function gD(OO) {
      let DO = [TD, wD];
      return OO && DO.push(LD.of(OO)), DO
    }

    function zD(OO, DO) {
      let {
        state: MO
      } = OO, TO = MO.facet(LD), SO = DO => {
        let MO = OO.lineBlockAt(OO.posAtDOM(DO.target)),
          TO = HD(OO.state, MO.from, MO.to);
        TO && OO.dispatch({
          effects: DD.of(TO)
        }), DO.preventDefault()
      };
      if (TO.placeholderDOM) return TO.placeholderDOM(OO, SO, DO);
      let HO = document.createElement("span");
      return HO.textContent = TO.placeholderText, HO.setAttribute("aria-label", MO.phrase("folded code")), HO.title = MO.phrase("unfold"), HO.className = "cm-foldPlaceholder", HO.onclick = SO, HO
    }
    const ED = IO.b.replace({
      widget: new class extends IO.t {
        toDOM(OO) {
          return zD(OO, null)
        }
      }
    });
    class PD extends IO.t {
      constructor(OO) {
        super(), this.value = OO
      }
      eq(OO) {
        return this.value == OO.value
      }
      toDOM(OO) {
        return zD(OO, this.value)
      }
    }
    const xD = {
      openText: "\u2304",
      closedText: "\u203a",
      markerDOM: null,
      domEventHandlers: {},
      foldingChanged: () => !1
    };
    class XD extends IO.m {
      constructor(OO, DO) {
        super(), this.config = OO, this.open = DO
      }
      eq(OO) {
        return this.config == OO.config && this.open == OO.open
      }
      toDOM(OO) {
        if (this.config.markerDOM) return this.config.markerDOM(this.open);
        let DO = document.createElement("span");
        return DO.textContent = this.open ? this.config.openText : this.config.closedText, DO.title = OO.state.phrase(this.open ? "Fold line" : "Unfold line"), DO
      }
    }

    function pD() {
      let OO = {
          ...xD,
          ...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
        },
        DO = new XD(OO, !0),
        MO = new XD(OO, !1),
        TO = IO.q.fromClass(class {
          constructor(OO) {
            this.from = OO.viewport.from, this.markers = this.buildMarkers(OO)
          }
          update(DO) {
            (DO.docChanged || DO.viewportChanged || DO.startState.facet(RO) != DO.state.facet(RO) || DO.startState.field(TD, !1) != DO.state.field(TD, !1) || PO(DO.startState) != PO(DO.state) || OO.foldingChanged(DO)) && (this.markers = this.buildMarkers(DO.view))
          }
          buildMarkers(OO) {
            let TO = new HO.r;
            for (let SO of OO.viewportLineBlocks) {
              let HO = HD(OO.state, SO.from, SO.to) ? MO : GO(OO.state, SO.from, SO.to) ? DO : null;
              HO && TO.add(SO.from, SO.from, HO)
            }
            return TO.finish()
          }
        }),
        {
          domEventHandlers: SO
        } = OO;
      return [TO, (0, IO.F)({
        class: "cm-foldGutter",
        markers(OO) {
          var DO;
          return (null === (DO = OO.plugin(TO)) || void 0 === DO ? void 0 : DO.markers) || HO.u.empty
        },
        initialSpacer: () => new XD(OO, !1),
        domEventHandlers: {
          ...SO,
          click: (OO, DO, MO) => {
            if (SO.click && SO.click(OO, DO, MO)) return !0;
            let TO = HD(OO.state, DO.from, DO.to);
            if (TO) return OO.dispatch({
              effects: DD.of(TO)
            }), !0;
            let HO = GO(OO.state, DO.from, DO.to);
            return !!HO && (OO.dispatch({
              effects: OD.of(HO)
            }), !0)
          }
        }
      }), gD()]
    }
    const wD = IO.j.baseTheme({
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
    class CD {
      constructor(OO, DO) {
        let MO;

        function TO(OO) {
          let DO = kO.d.newName();
          return (MO || (MO = Object.create(null)))["." + DO] = OO, DO
        }
        this.specs = OO;
        const SO = "string" == typeof DO.all ? DO.all : DO.all ? TO(DO.all) : void 0,
          HO = DO.scope;
        this.scope = HO instanceof gO ? OO => OO.prop(aO) == HO.data : HO ? OO => OO == HO : void 0, this.style = (0, uO.l)(OO.map((OO => ({
          tag: OO.tag,
          class: OO.class || TO(Object.assign({}, OO, {
            tag: null
          }))
        }))), {
          all: SO
        }).style, this.module = MO ? new kO.d(MO) : null, this.themeType = DO.themeType
      }
      static define(OO, DO) {
        return new CD(OO, DO || {})
      }
    }
    const ZD = HO.l.define(),
      KD = HO.l.define({
        combine: OO => OO.length ? [OO[0]] : null
      });

    function UD(OO) {
      let DO = OO.facet(ZD);
      return DO.length ? DO : OO.facet(KD)
    }

    function sD(OO, DO) {
      let MO, TO = [RD];
      return OO instanceof CD && (OO.module && TO.push(IO.j.styleModule.of(OO.module)), MO = OO.themeType), (null === DO || void 0 === DO ? void 0 : DO.fallback) ? TO.push(KD.of(OO)) : MO ? TO.push(ZD.computeN([IO.j.darkTheme], (DO => DO.facet(IO.j.darkTheme) == ("dark" == MO) ? [OO] : []))) : TO.push(ZD.of(OO)), TO
    }
    class AD {
      constructor(OO) {
        this.markCache = Object.create(null), this.tree = PO(OO.state), this.eS = this.buildDeco(OO, UD(OO.state)), this.decoratedTo = OO.viewport.to
      }
      update(OO) {
        let DO = PO(OO.state),
          MO = UD(OO.state),
          TO = MO != UD(OO.startState),
          {
            viewport: SO
          } = OO.view,
          HO = OO.changes.mapPos(this.decoratedTo, 1);
        DO.length < SO.to && !TO && DO.type == this.tree.type && HO >= SO.to ? (this.eS = this.eS.map(OO.changes), this.decoratedTo = HO) : (DO != this.tree || OO.viewportChanged || TO) && (this.tree = DO, this.eS = this.buildDeco(OO.view, MO), this.decoratedTo = SO.to)
      }
      buildDeco(OO, DO) {
        if (!DO || !this.tree.length) return IO.b.none;
        let MO = new HO.r;
        for (let {
            from: TO,
            to: SO
          }
          of OO.HMO)(0, uO.d)(this.tree, DO, ((OO, DO, TO) => {
          MO.add(OO, DO, this.markCache[TO] || (this.markCache[TO] = IO.b.mark({
            class: TO
          })))
        }), TO, SO);
        return MO.finish()
      }
    }
    const RD = HO.n.high(IO.q.fromClass(AD, {
        eS: OO => OO.eS
      })),
      jD = CD.define([{
        tag: uO.n.meta,
        color: "#404740"
      }, {
        tag: uO.n.link,
        textDecoration: "underline"
      }, {
        tag: uO.n.heading,
        textDecoration: "underline",
        fontWeight: "bold"
      }, {
        tag: uO.n.emphasis,
        fontStyle: "italic"
      }, {
        tag: uO.n.strong,
        fontWeight: "bold"
      }, {
        tag: uO.n.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: uO.n.keyword,
        color: "#708"
      }, {
        tag: [uO.n.atom, uO.n.bool, uO.n.url, uO.n.contentSeparator, uO.n.labelName],
        color: "#219"
      }, {
        tag: [uO.n.literal, uO.n.inserted],
        color: "#164"
      }, {
        tag: [uO.n.string, uO.n.deleted],
        color: "#a11"
      }, {
        tag: [uO.n.regexp, uO.n.escape, uO.n.special(uO.n.string)],
        color: "#e40"
      }, {
        tag: uO.n.definition(uO.n.variableName),
        color: "#00f"
      }, {
        tag: uO.n.local(uO.n.variableName),
        color: "#30a"
      }, {
        tag: [uO.n.typeName, uO.n.namespace],
        color: "#085"
      }, {
        tag: uO.n.className,
        color: "#167"
      }, {
        tag: [uO.n.special(uO.n.variableName), uO.n.macroName],
        color: "#256"
      }, {
        tag: uO.n.definition(uO.n.propertyName),
        color: "#00c"
      }, {
        tag: uO.n.comment,
        color: "#940"
      }, {
        tag: uO.n.invalid,
        color: "#f00"
      }]),
      eD = IO.j.baseTheme({
        "&.cm-focused .cm-matchingBracket": {
          backgroundColor: "#328c8252"
        },
        "&.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#bb555544"
        }
      }),
      yD = 1e4,
      iD = "()[]{}",
      YD = HO.l.define({
        combine: OO => (0, HO.M)(OO, {
          afterCursor: !0,
          brackets: iD,
          maxScanDistance: yD,
          renderMatch: ND
        })
      }),
      WD = IO.b.mark({
        class: "cm-matchingBracket"
      }),
      fD = IO.b.mark({
        class: "cm-nonmatchingBracket"
      });

    function ND(OO) {
      let DO = [],
        MO = OO.matched ? WD : fD;
      return DO.push(MO.range(OO.start.from, OO.start.to)), OO.end && DO.push(MO.range(OO.end.from, OO.end.to)), DO
    }

    function lD(OO) {
      let DO = [],
        MO = OO.facet(YD);
      for (let TO of OO.selection.nL) {
        if (!TO.empty) continue;
        let SO = JD(OO, TO.head, -1, MO) || TO.head > 0 && JD(OO, TO.head - 1, 1, MO) || MO.afterCursor && (JD(OO, TO.head, 1, MO) || TO.head < OO.doc.length && JD(OO, TO.head + 1, -1, MO));
        SO && (DO = DO.concat(MO.renderMatch(SO, OO)))
      }
      return IO.b.set(DO, !0)
    }
    const dD = [IO.q.fromClass(class {
      constructor(OO) {
        this.paused = !1, this.eS = lD(OO.state)
      }
      update(OO) {
        (OO.docChanged || OO.selectionSet || this.paused) && (OO.view.composing ? (this.eS = this.eS.map(OO.changes), this.paused = !0) : (this.eS = lD(OO.state), this.paused = !1))
      }
    }, {
      eS: OO => OO.eS
    }), eD];

    function qD() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [YD.of(OO), dD]
    }
    const hD = new SO.i;

    function rD(OO, DO, MO) {
      let TO = OO.prop(DO < 0 ? SO.i.openedBy : SO.i.closedBy);
      if (TO) return TO;
      if (1 == OO.name.length) {
        let TO = MO.indexOf(OO.name);
        if (TO > -1 && TO % 2 == (DO < 0 ? 1 : 0)) return [MO[TO + DO]]
      }
      return null
    }

    function cD(OO) {
      let DO = OO.type.prop(hD);
      return DO ? DO(OO.node) : OO
    }

    function JD(OO, DO, MO) {
      let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        SO = TO.maxScanDistance || yD,
        HO = TO.brackets || iD,
        IO = PO(OO),
        uO = IO.resolveInner(DO, MO);
      for (let kO = uO; kO; kO = kO.parent) {
        let TO = rD(kO.type, MO, HO);
        if (TO && kO.from < kO.to) {
          let SO = cD(kO);
          if (SO && (MO > 0 ? DO >= SO.from && DO < SO.to : DO > SO.from && DO <= SO.to)) return BD(OO, DO, MO, kO, SO, TO, HO)
        }
      }
      return function(OO, DO, MO, TO, SO, HO, IO) {
        if (MO < 0 ? !DO : DO == OO.doc.length) return null;
        let uO = MO < 0 ? OO.sliceDoc(DO - 1, DO) : OO.sliceDoc(DO, DO + 1),
          kO = IO.indexOf(uO);
        if (kO < 0 || kO % 2 == 0 != MO > 0) return null;
        let aO = {
            from: MO < 0 ? DO - 1 : DO,
            to: MO > 0 ? DO + 1 : DO
          },
          QO = OO.doc.iterRange(DO, MO > 0 ? OO.doc.length : 0),
          LO = 0;
        for (let gO = 0; !QO.next().done && gO <= HO;) {
          let OO = QO.value;
          MO < 0 && (gO += OO.length);
          let HO = DO + gO * MO;
          for (let DO = MO > 0 ? 0 : OO.length - 1, uO = MO > 0 ? OO.length : -1; DO != uO; DO += MO) {
            let uO = IO.indexOf(OO[DO]);
            if (!(uO < 0 || TO.resolveInner(HO + DO, 1).type != SO))
              if (uO % 2 == 0 == MO > 0) LO++;
              else {
                if (1 == LO) return {
                  start: aO,
                  end: {
                    from: HO + DO,
                    to: HO + DO + 1
                  },
                  matched: uO >> 1 == kO >> 1
                };
                LO--
              }
          }
          MO > 0 && (gO += OO.length)
        }
        return QO.done ? {
          start: aO,
          matched: !1
        } : null
      }(OO, DO, MO, IO, uO.type, SO, HO)
    }

    function BD(OO, DO, MO, TO, SO, HO, IO) {
      let uO = TO.parent,
        kO = {
          from: SO.from,
          to: SO.to
        },
        aO = 0,
        QO = null === uO || void 0 === uO ? void 0 : uO.cursor();
      if (QO && (MO < 0 ? QO.childBefore(TO.from) : QO.childAfter(TO.to)))
        do {
          if (MO < 0 ? QO.to <= TO.from : QO.from >= TO.to) {
            if (0 == aO && HO.indexOf(QO.type.name) > -1 && QO.from < QO.to) {
              let OO = cD(QO);
              return {
                start: kO,
                end: OO ? {
                  from: OO.from,
                  to: OO.to
                } : void 0,
                matched: !0
              }
            }
            if (rD(QO.type, MO, IO)) aO++;
            else if (rD(QO.type, -MO, IO)) {
              if (0 == aO) {
                let OO = cD(QO);
                return {
                  start: kO,
                  end: OO && OO.from < OO.to ? {
                    from: OO.from,
                    to: OO.to
                  } : void 0,
                  matched: !1
                }
              }
              aO--
            }
          }
        } while (MO < 0 ? QO.prevSibling() : QO.nextSibling());
      return {
        start: kO,
        matched: !1
      }
    }
    const mD = Object.create(null),
      FD = [SO.m.none],
      tD = [],
      oD = Object.create(null),
      vD = Object.create(null);
    for (let [GD, nD] of [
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
      ]) vD[GD] = bD(mD, nD);

    function VD(OO, DO) {
      tD.indexOf(OO) > -1 || (tD.push(OO), console.warn(DO))
    }

    function bD(OO, DO) {
      let MO = [];
      for (let SO of DO.split(" ")) {
        let DO = [];
        for (let MO of SO.split(".")) {
          let TO = OO[MO] || uO.n[MO];
          TO ? "function" == typeof TO ? DO.length ? DO = DO.map(TO) : VD(MO, `Modifier ${MO} used at start of tag`) : DO.length ? VD(MO, `Tag ${MO} used as modifier`) : DO = Array.isArray(TO) ? TO : [TO] : VD(MO, `Unknown highlighting tag ${MO}`)
        }
        for (let OO of DO) MO.push(OO)
      }
      if (!MO.length) return 0;
      let TO = DO.replace(/ /g, "_"),
        HO = TO + " " + MO.map((OO => OO.id)),
        IO = oD[HO];
      if (IO) return IO.id;
      let kO = oD[HO] = SO.m.define({
        id: FD.length,
        name: TO,
        props: [(0, uO.h)({
          [TO]: MO
        })]
      });
      return FD.push(kO), kO.id
    }
    IO.f.RTL, IO.f.LTR
  },
  55538: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => wO,
      f: () => UO
    });
    var TO = MO(55489),
      SO = MO(55481),
      HO = MO(55502);
    class IO {
      constructor(OO, DO, MO) {
        this.from = OO, this.to = DO, this.diagnostic = MO
      }
    }
    class uO {
      constructor(OO, DO, MO) {
        this.diagnostics = OO, this.panel = DO, this.selected = MO
      }
      static init(OO, DO, MO) {
        let HO = MO.facet(ZO).markerFilter;
        HO && (OO = HO(OO, MO));
        let IO = OO.slice().sort(((OO, DO) => OO.from - DO.from || OO.to - DO.to)),
          aO = new SO.r,
          QO = [],
          LO = 0,
          gO = MO.doc.iter(),
          zO = 0,
          EO = MO.doc.length;
        for (let SO = 0;;) {
          let OO, DO, MO = SO == IO.length ? null : IO[SO];
          if (!MO && !QO.length) break;
          if (QO.length) OO = LO, DO = QO.reduce(((OO, DO) => Math.min(OO, DO.to)), MO && MO.from > OO ? MO.from : 1e8);
          else {
            if (OO = MO.from, OO > EO) break;
            DO = MO.to, QO.push(MO), SO++
          }
          for (; SO < IO.length;) {
            let MO = IO[SO];
            if (MO.from != OO || !(MO.to > MO.from || MO.to == OO)) {
              DO = Math.min(MO.from, DO);
              break
            }
            QO.push(MO), SO++, DO = Math.min(MO.to, DO)
          }
          DO = Math.min(DO, EO);
          let HO = !1;
          if (QO.some((MO => MO.from == OO && (MO.to == DO || DO == EO))) && (HO = OO == DO, !HO && DO - OO < 10)) {
            let MO = OO - (zO + gO.value.length);
            MO > 0 && (gO.next(MO), zO = OO);
            for (let TO = OO;;) {
              if (TO >= DO) {
                HO = !0;
                break
              }
              if (!gO.lineBreak && zO + gO.value.length > TO) break;
              TO = zO + gO.value.length, zO += gO.value.length, gO.next()
            }
          }
          let uO = fO(QO);
          if (HO) aO.add(OO, OO, TO.b.widget({
            widget: new RO(uO),
            diagnostics: QO.slice()
          }));
          else {
            let MO = QO.reduce(((OO, DO) => DO.markClass ? OO + " " + DO.markClass : OO), "");
            aO.add(OO, DO, TO.b.mark({
              class: "cm-lintRange cm-lintRange-" + uO + MO,
              diagnostics: QO.slice(),
              inclusiveEnd: QO.some((OO => OO.to > DO))
            }))
          }
          if (LO = DO, LO == EO) break;
          for (let TO = 0; TO < QO.length; TO++) QO[TO].to <= LO && QO.splice(TO--, 1)
        }
        let PO = aO.finish();
        return new uO(PO, DO, kO(PO))
      }
    }

    function kO(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        TO = null;
      return OO.between(MO, 1e9, ((OO, MO, SO) => {
        let {
          spec: HO
        } = SO;
        if (!(DO && HO.diagnostics.indexOf(DO) < 0))
          if (TO) {
            if (HO.diagnostics.indexOf(TO.diagnostic) < 0) return !1;
            TO = new IO(TO.from, MO, TO.diagnostic)
          } else TO = new IO(OO, MO, DO || HO.diagnostics[0])
      })), TO
    }

    function aO(OO, DO) {
      let MO = DO.pos,
        TO = DO.end || MO,
        SO = OO.state.facet(ZO).hideOn(OO, MO, TO);
      if (null != SO) return SO;
      let HO = OO.startState.doc.lineAt(DO.pos);
      return !(!OO.effects.some((OO => OO.is(LO))) && !OO.changes.touchesRange(HO.from, Math.max(HO.to, TO)))
    }

    function QO(OO, DO) {
      return OO.field(EO, !1) ? DO : DO.concat(SO.y.appendConfig.of(NO))
    }
    const LO = SO.y.define(),
      gO = SO.y.define(),
      zO = SO.y.define(),
      EO = SO.A.define({
        create: () => new uO(TO.b.none, null, null),
        update(OO, DO) {
          if (DO.docChanged && OO.diagnostics.size) {
            let MO = OO.diagnostics.map(DO.changes),
              TO = null,
              SO = OO.panel;
            if (OO.selected) {
              let SO = DO.changes.mapPos(OO.selected.from, 1);
              TO = kO(MO, OO.selected.diagnostic, SO) || kO(MO, null, SO)
            }!MO.size && SO && DO.state.facet(ZO).autoPanel && (SO = null), OO = new uO(MO, SO, TO)
          }
          for (let MO of DO.effects)
            if (MO.is(LO)) {
              let TO = DO.state.facet(ZO).autoPanel ? MO.value.length ? eO.open : null : OO.panel;
              OO = uO.init(MO.value, TO, DO.state)
            } else MO.is(gO) ? OO = new uO(OO.diagnostics, MO.value ? eO.open : null, OO.selected) : MO.is(zO) && (OO = new uO(OO.diagnostics, OO.panel, MO.value));
          return OO
        },
        provide: OO => [TO.ob.from(OO, (OO => OO.panel)), TO.j.eS.from(OO, (OO => OO.diagnostics))]
      });
    const PO = TO.b.mark({
      class: "cm-lintRange cm-lintRange-active"
    });

    function xO(OO, DO, MO) {
      let TO, {
          diagnostics: SO
        } = OO.state.field(EO),
        HO = -1,
        IO = -1;
      SO.between(DO - (MO < 0 ? 1 : 0), DO + (MO > 0 ? 1 : 0), ((OO, SO, uO) => {
        let {
          spec: kO
        } = uO;
        if (DO >= OO && DO <= SO && (OO == SO || (DO > OO || MO > 0) && (DO < SO || MO < 0))) return TO = kO.diagnostics, HO = OO, IO = SO, !1
      }));
      let uO = OO.state.facet(ZO).tooltipFilter;
      return TO && uO && (TO = uO(TO, OO.state)), TO ? {
        pos: HO,
        end: IO,
        above: OO.state.doc.lineAt(HO).to < IO,
        create: () => ({
          dom: XO(OO, TO)
        })
      } : null
    }

    function XO(OO, DO) {
      return (0, HO.d)("ul", {
        class: "cm-tooltip-lint"
      }, DO.map((DO => AO(OO, DO, !1))))
    }
    const pO = OO => {
        let DO = OO.state.field(EO, !1);
        return !(!DO || !DO.panel) && (OO.dispatch({
          effects: gO.of(!1)
        }), !0)
      },
      wO = [{
        key: "Mod-Shift-m",
        run: OO => {
          let DO = OO.state.field(EO, !1);
          DO && DO.panel || OO.dispatch({
            effects: QO(OO.state, [gO.of(!0)])
          });
          let MO = (0, TO.B)(OO, eO.open);
          return MO && MO.dom.querySelector(".cm-panel-lint ul").focus(), !0
        },
        preventDefault: !0
      }, {
        key: "F8",
        run: OO => {
          let DO = OO.state.field(EO, !1);
          if (!DO) return !1;
          let MO = OO.state.selection.main,
            TO = kO(DO.diagnostics, null, MO.to + 1);
          return !(!TO && (TO = kO(DO.diagnostics, null, 0), !TO || TO.from == MO.from && TO.to == MO.to)) && (OO.dispatch({
            selection: {
              anchor: TO.from,
              head: TO.to
            },
            scrollIntoView: !0
          }), !0)
        }
      }],
      CO = TO.q.fromClass(class {
        constructor(OO) {
          this.view = OO, this.timeout = -1, this.set = !0;
          let {
            delay: DO
          } = OO.state.facet(ZO);
          this.lintTime = Date.now() + DO, this.run = this.run.bind(this), this.timeout = setTimeout(this.run, DO)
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
              sources: DO
            } = OO.facet(ZO);
            DO.length && function(OO, DO, MO) {
              let TO = [],
                SO = -1;
              for (let HO of OO) HO.then((MO => {
                TO.push(MO), clearTimeout(SO), TO.length == OO.length ? DO(TO) : SO = setTimeout((() => DO(TO)), 200)
              }), MO)
            }(DO.map((OO => Promise.resolve(OO(this.view)))), (DO => {
              this.view.state.doc == OO.doc && this.view.dispatch(function(OO, DO) {
                return {
                  effects: QO(OO, [LO.of(DO)])
                }
              }(this.view.state, DO.reduce(((OO, DO) => OO.concat(DO)))))
            }), (OO => {
              (0, TO._)(this.view.state, OO)
            }))
          }
        }
        update(OO) {
          let DO = OO.state.facet(ZO);
          (OO.docChanged || DO != OO.startState.facet(ZO) || DO.needsRefresh && DO.needsRefresh(OO)) && (this.lintTime = Date.now() + DO.delay, this.set || (this.set = !0, this.timeout = setTimeout(this.run, DO.delay)))
        }
        force() {
          this.set && (this.lintTime = Date.now(), this.run())
        }
        destroy() {
          clearTimeout(this.timeout)
        }
      });
    const ZO = SO.l.define({
      combine: OO => ({
        sources: OO.map((OO => OO.source)).filter((OO => null != OO)),
        ...(0, SO.M)(OO.map((OO => OO.config)), {
          delay: 750,
          markerFilter: null,
          tooltipFilter: null,
          needsRefresh: null,
          hideOn: () => null
        }, {
          delay: Math.max,
          markerFilter: KO,
          tooltipFilter: KO,
          needsRefresh: (OO, DO) => OO ? DO ? MO => OO(MO) || DO(MO) : OO : DO,
          hideOn: (OO, DO) => OO ? DO ? (MO, TO, SO) => OO(MO, TO, SO) || DO(MO, TO, SO) : OO : DO,
          autoPanel: (OO, DO) => OO || DO
        })
      })
    });

    function KO(OO, DO) {
      return OO ? DO ? (MO, TO) => DO(OO(MO, TO), TO) : OO : DO
    }

    function UO(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return [ZO.of({
        source: OO,
        config: DO
      }), CO, NO]
    }

    function sO(OO) {
      let DO = [];
      if (OO) OO: for (let {
          name: MO
        }
        of OO) {
        for (let OO = 0; OO < MO.length; OO++) {
          let TO = MO[OO];
          if (/[a-zA-Z]/.test(TO) && !DO.some((OO => OO.toLowerCase() == TO.toLowerCase()))) {
            DO.push(TO);
            continue OO
          }
        }
        DO.push("")
      }
      return DO
    }

    function AO(OO, DO, MO) {
      var TO;
      let SO = MO ? sO(DO.actions) : [];
      return (0, HO.d)("li", {
        class: "cm-diagnostic cm-diagnostic-" + DO.severity
      }, (0, HO.d)("span", {
        class: "cm-diagnosticText"
      }, DO.renderMessage ? DO.renderMessage(OO) : DO.message), null === (TO = DO.actions) || void 0 === TO ? void 0 : TO.map(((MO, TO) => {
        let IO = !1,
          uO = TO => {
            if (TO.preventDefault(), IO) return;
            IO = !0;
            let SO = kO(OO.state.field(EO).diagnostics, DO);
            SO && MO.apply(OO, SO.from, SO.to)
          },
          {
            name: aO
          } = MO,
          QO = SO[TO] ? aO.indexOf(SO[TO]) : -1,
          LO = QO < 0 ? aO : [aO.slice(0, QO), (0, HO.d)("u", aO.slice(QO, QO + 1)), aO.slice(QO + 1)],
          gO = MO.markClass ? " " + MO.markClass : "";
        return (0, HO.d)("button", {
          type: "button",
          class: "cm-diagnosticAction" + gO,
          onclick: uO,
          onmousedown: uO,
          "aria-label": ` Action: ${aO}${QO<0?"":` (access key "${SO[TO]})"`}.`
        }, LO)
      })), DO.source && (0, HO.d)("div", {
        class: "cm-diagnosticSource"
      }, DO.source))
    }
    class RO extends TO.t {
      constructor(OO) {
        super(), this.sev = OO
      }
      eq(OO) {
        return OO.sev == this.sev
      }
      toDOM() {
        return (0, HO.d)("span", {
          class: "cm-lintPoint cm-lintPoint-" + this.sev
        })
      }
    }
    class jO {
      constructor(OO, DO) {
        this.diagnostic = DO, this.id = "item_" + Math.floor(4294967295 * Math.random()).toString(16), this.dom = AO(OO, DO, !0), this.dom.id = this.id, this.dom.setAttribute("role", "option")
      }
    }
    class eO {
      constructor(OO) {
        this.view = OO, this.items = [];
        this.list = (0, HO.d)("ul", {
          tabIndex: 0,
          role: "listbox",
          "aria-label": this.view.state.phrase("Diagnostics"),
          onkeydown: DO => {
            if (!(DO.ctrlKey || DO.altKey || DO.metaKey)) {
              if (27 == DO.keyCode) pO(this.view), this.view.focus();
              else if (38 == DO.keyCode || 33 == DO.keyCode) this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
              else if (40 == DO.keyCode || 34 == DO.keyCode) this.moveSelection((this.selectedIndex + 1) % this.items.length);
              else if (36 == DO.keyCode) this.moveSelection(0);
              else if (35 == DO.keyCode) this.moveSelection(this.items.length - 1);
              else if (13 == DO.keyCode) this.view.focus();
              else {
                if (!(DO.keyCode >= 65 && DO.keyCode <= 90 && this.selectedIndex >= 0)) return;
                {
                  let {
                    diagnostic: MO
                  } = this.items[this.selectedIndex], TO = sO(MO.actions);
                  for (let SO = 0; SO < TO.length; SO++)
                    if (TO[SO].toUpperCase().charCodeAt(0) == DO.keyCode) {
                      let DO = kO(this.view.state.field(EO).diagnostics, MO);
                      DO && MO.actions[SO].apply(OO, DO.from, DO.to)
                    }
                }
              }
              DO.preventDefault()
            }
          },
          onclick: OO => {
            for (let DO = 0; DO < this.items.length; DO++) this.items[DO].dom.contains(OO.target) && this.moveSelection(DO)
          }
        }), this.dom = (0, HO.d)("div", {
          class: "cm-panel-lint"
        }, this.list, (0, HO.d)("button", {
          type: "button",
          name: "close",
          "aria-label": this.view.state.phrase("close"),
          onclick: () => pO(this.view)
        }, "\xd7")), this.update()
      }
      get selectedIndex() {
        let OO = this.view.state.field(EO).selected;
        if (!OO) return -1;
        for (let DO = 0; DO < this.items.length; DO++)
          if (this.items[DO].diagnostic == OO.diagnostic) return DO;
        return -1
      }
      update() {
        let {
          diagnostics: OO,
          selected: DO
        } = this.view.state.field(EO), MO = 0, TO = !1, SO = null, HO = new Set;
        for (OO.between(0, this.view.state.doc.length, ((OO, IO, uO) => {
            let {
              spec: kO
            } = uO;
            for (let aO of kO.diagnostics) {
              if (HO.has(aO)) continue;
              HO.add(aO);
              let OO, IO = -1;
              for (let DO = MO; DO < this.items.length; DO++)
                if (this.items[DO].diagnostic == aO) {
                  IO = DO;
                  break
                } IO < 0 ? (OO = new jO(this.view, aO), this.items.splice(MO, 0, OO), TO = !0) : (OO = this.items[IO], IO > MO && (this.items.splice(MO, IO - MO), TO = !0)), DO && OO.diagnostic == DO.diagnostic ? OO.dom.hasAttribute("aria-selected") || (OO.dom.setAttribute("aria-selected", "true"), SO = OO) : OO.dom.hasAttribute("aria-selected") && OO.dom.removeAttribute("aria-selected"), MO++
            }
          })); MO < this.items.length && !(1 == this.items.length && this.items[0].diagnostic.from < 0);) TO = !0, this.items.pop();
        0 == this.items.length && (this.items.push(new jO(this.view, {
          from: -1,
          to: -1,
          severity: "info",
          message: this.view.state.phrase("No diagnostics")
        })), TO = !0), SO ? (this.list.setAttribute("aria-activedescendant", SO.id), this.view.requestMeasure({
          key: this,
          read: () => ({
            sel: SO.dom.getBoundingClientRect(),
            panel: this.list.getBoundingClientRect()
          }),
          write: OO => {
            let {
              sel: DO,
              panel: MO
            } = OO, TO = MO.height / this.list.offsetHeight;
            DO.top < MO.top ? this.list.scrollTop -= (MO.top - DO.top) / TO : DO.bottom > MO.bottom && (this.list.scrollTop += (DO.bottom - MO.bottom) / TO)
          }
        })) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), TO && this.sync()
      }
      sync() {
        let OO = this.list.firstChild;

        function DO() {
          let DO = OO;
          OO = DO.nextSibling, DO.remove()
        }
        for (let MO of this.items)
          if (MO.dom.parentNode == this.list) {
            for (; OO != MO.dom;) DO();
            OO = MO.dom.nextSibling
          } else this.list.insertBefore(MO.dom, OO);
        for (; OO;) DO()
      }
      moveSelection(OO) {
        if (this.selectedIndex < 0) return;
        let DO = kO(this.view.state.field(EO).diagnostics, this.items[OO].diagnostic);
        DO && this.view.dispatch({
          selection: {
            anchor: DO.from,
            head: DO.to
          },
          scrollIntoView: !0,
          effects: zO.of(DO)
        })
      }
      static open(OO) {
        return new eO(OO)
      }
    }

    function yO(OO) {
      return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(OO)}</svg>')`
    }

    function iO(OO) {
      return yO(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${OO}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
    }
    const YO = TO.j.baseTheme({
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
        backgroundImage: iO("#d11")
      },
      ".cm-lintRange-warning": {
        backgroundImage: iO("orange")
      },
      ".cm-lintRange-info": {
        backgroundImage: iO("#999")
      },
      ".cm-lintRange-hint": {
        backgroundImage: iO("#66d")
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

    function WO(OO) {
      return "error" == OO ? 4 : "warning" == OO ? 3 : "info" == OO ? 2 : 1
    }

    function fO(OO) {
      let DO = "hint",
        MO = 1;
      for (let TO of OO) {
        let OO = WO(TO.severity);
        OO > MO && (MO = OO, DO = TO.severity)
      }
      return DO
    }
    TO.m;
    const NO = [EO, TO.j.eS.compute([EO], (OO => {
      let {
        selected: DO,
        panel: MO
      } = OO.field(EO);
      return DO && MO && DO.from != DO.to ? TO.b.set([PO.range(DO.from, DO.to)]) : TO.b.none
    })), (0, TO.S)(xO, {
      hideOn: aO
    }), YO]
  },
  55536: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => GO,
      f: () => XO,
      h: () => nO
    });
    var TO = MO(55489),
      SO = MO(55481),
      HO = MO(55502);
    const IO = "function" == typeof String.prototype.normalize ? OO => OO.normalize("NFKD") : OO => OO;
    class uO {
      constructor(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : OO.length,
          SO = arguments.length > 4 ? arguments[4] : void 0,
          HO = arguments.length > 5 ? arguments[5] : void 0;
        this.test = HO, this.value = {
          from: 0,
          to: 0
        }, this.done = !1, this.matches = [], this.buffer = "", this.bufferPos = 0, this.iter = OO.iterRange(MO, TO), this.bufferStart = MO, this.normalize = SO ? OO => SO(IO(OO)) : IO, this.query = this.normalize(DO)
      }
      peek() {
        if (this.bufferPos == this.buffer.length) {
          if (this.bufferStart += this.buffer.length, this.iter.next(), this.iter.done) return -1;
          this.bufferPos = 0, this.buffer = this.iter.value
        }
        return (0, SO.G)(this.buffer, this.bufferPos)
      }
      next() {
        for (; this.matches.length;) this.matches.pop();
        return this.nextOverlapping()
      }
      nextOverlapping() {
        for (;;) {
          let OO = this.peek();
          if (OO < 0) return this.done = !0, this;
          let DO = (0, SO.Z)(OO),
            MO = this.bufferStart + this.bufferPos;
          this.bufferPos += (0, SO.K)(OO);
          let TO = this.normalize(DO);
          if (TO.length)
            for (let SO = 0, HO = MO;; SO++) {
              let OO = TO.charCodeAt(SO),
                IO = this.match(OO, HO, this.bufferPos + this.bufferStart);
              if (SO == TO.length - 1) {
                if (IO) return this.value = IO, this;
                break
              }
              HO == MO && SO < DO.length && DO.charCodeAt(SO) == OO && HO++
            }
        }
      }
      match(OO, DO, MO) {
        let TO = null;
        for (let SO = 0; SO < this.matches.length; SO += 2) {
          let DO = this.matches[SO],
            HO = !1;
          this.query.charCodeAt(DO) == OO && (DO == this.query.length - 1 ? TO = {
            from: this.matches[SO + 1],
            to: MO
          } : (this.matches[SO]++, HO = !0)), HO || (this.matches.splice(SO, 2), SO -= 2)
        }
        return this.query.charCodeAt(0) == OO && (1 == this.query.length ? TO = {
          from: DO,
          to: MO
        } : this.matches.push(1, DO)), TO && this.test && !this.test(TO.from, TO.to, this.buffer, this.bufferStart) && (TO = null), TO
      }
    }
    "undefined" != typeof Symbol && (uO.prototype[Symbol.iterator] = function() {
      return this
    });
    const kO = {
        from: -1,
        to: -1,
        match: /.*/.exec("")
      },
      aO = "gm" + (null == /x/.unicode ? "" : "u");
    class QO {
      constructor(OO, DO, MO) {
        let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          SO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : OO.length;
        if (this.text = OO, this.to = SO, this.curLine = "", this.done = !1, this.value = kO, /\\[sWDnr]|\n|\r|\[\^/.test(DO)) return new zO(OO, DO, MO, TO, SO);
        this.re = new RegExp(DO, aO + ((null === MO || void 0 === MO ? void 0 : MO.ignoreCase) ? "i" : "")), this.test = null === MO || void 0 === MO ? void 0 : MO.test, this.iter = OO.iter();
        let HO = OO.lineAt(TO);
        this.curLineStart = HO.from, this.matchPos = EO(OO, TO), this.getLine(this.curLineStart)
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
          let DO = this.matchPos <= this.to && this.re.exec(this.curLine);
          if (DO) {
            let MO = this.curLineStart + DO.index,
              TO = MO + DO[0].length;
            if (this.matchPos = EO(this.text, TO + (MO == TO ? 1 : 0)), MO == this.curLineStart + this.curLine.length && this.nextLine(), (MO < TO || MO > this.value.to) && (!this.test || this.test(MO, TO, DO))) return this.value = {
              from: MO,
              to: TO,
              match: DO
            }, this;
            OO = this.matchPos - this.curLineStart
          } else {
            if (!(this.curLineStart + this.curLine.length < this.to)) return this.done = !0, this;
            this.nextLine(), OO = 0
          }
        }
      }
    }
    const LO = new WeakMap;
    class gO {
      constructor(OO, DO) {
        this.from = OO, this.text = DO
      }
      get to() {
        return this.from + this.text.length
      }
      static get(OO, DO, MO) {
        let TO = LO.get(OO);
        if (!TO || TO.from >= MO || TO.to <= DO) {
          let TO = new gO(DO, OO.sliceString(DO, MO));
          return LO.set(OO, TO), TO
        }
        if (TO.from == DO && TO.to == MO) return TO;
        let {
          text: SO,
          from: HO
        } = TO;
        return HO > DO && (SO = OO.sliceString(DO, HO) + SO, HO = DO), TO.to < MO && (SO += OO.sliceString(TO.to, MO)), LO.set(OO, new gO(HO, SO)), new gO(DO, SO.slice(DO - HO, MO - HO))
      }
    }
    class zO {
      constructor(OO, DO, MO, TO, SO) {
        this.text = OO, this.to = SO, this.done = !1, this.value = kO, this.matchPos = EO(OO, TO), this.re = new RegExp(DO, aO + ((null === MO || void 0 === MO ? void 0 : MO.ignoreCase) ? "i" : "")), this.test = null === MO || void 0 === MO ? void 0 : MO.test, this.flat = gO.get(OO, TO, this.chunkEnd(TO + 5e3))
      }
      chunkEnd(OO) {
        return OO >= this.to ? this.to : this.text.lineAt(OO).to
      }
      next() {
        for (;;) {
          let OO = this.re.lastIndex = this.matchPos - this.flat.from,
            DO = this.re.exec(this.flat.text);
          if (DO && !DO[0] && DO.index == OO && (this.re.lastIndex = OO + 1, DO = this.re.exec(this.flat.text)), DO) {
            let OO = this.flat.from + DO.index,
              MO = OO + DO[0].length;
            if ((this.flat.to >= this.to || DO.index + DO[0].length <= this.flat.text.length - 10) && (!this.test || this.test(OO, MO, DO))) return this.value = {
              from: OO,
              to: MO,
              match: DO
            }, this.matchPos = EO(this.text, MO + (OO == MO ? 1 : 0)), this
          }
          if (this.flat.to == this.to) return this.done = !0, this;
          this.flat = gO.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + 2 * this.flat.text.length))
        }
      }
    }

    function EO(OO, DO) {
      if (DO >= OO.length) return DO;
      let MO, TO = OO.lineAt(DO);
      for (; DO < TO.to && (MO = TO.text.charCodeAt(DO - TO.from)) >= 56320 && MO < 57344;) DO++;
      return DO
    }
    "undefined" != typeof Symbol && (QO.prototype[Symbol.iterator] = zO.prototype[Symbol.iterator] = function() {
      return this
    });
    const PO = {
        highlightWordAroundCursor: !1,
        minSelectionLength: 1,
        maxMatches: 100,
        wholeWords: !1
      },
      xO = SO.l.define({
        combine: OO => (0, SO.M)(OO, PO, {
          highlightWordAroundCursor: (OO, DO) => OO || DO,
          minSelectionLength: Math.min,
          maxMatches: Math.min
        })
      });

    function XO(OO) {
      let DO = [KO, ZO];
      return OO && DO.push(xO.of(OO)), DO
    }
    const pO = TO.b.mark({
        class: "cm-selectionMatch"
      }),
      wO = TO.b.mark({
        class: "cm-selectionMatch cm-selectionMatch-main"
      });

    function CO(OO, DO, MO, TO) {
      return (0 == MO || OO(DO.sliceDoc(MO - 1, MO)) != SO.g.Word) && (TO == DO.doc.length || OO(DO.sliceDoc(TO, TO + 1)) != SO.g.Word)
    }
    const ZO = TO.q.fromClass(class {
        constructor(OO) {
          this.eS = this.getDeco(OO)
        }
        update(OO) {
          (OO.selectionSet || OO.docChanged || OO.viewportChanged) && (this.eS = this.getDeco(OO.view))
        }
        getDeco(OO) {
          let DO = OO.state.facet(xO),
            {
              state: MO
            } = OO,
            HO = MO.selection;
          if (HO.nL.length > 1) return TO.b.none;
          let IO, kO = HO.main,
            aO = null;
          if (kO.empty) {
            if (!DO.highlightWordAroundCursor) return TO.b.none;
            let OO = MO.wordAt(kO.head);
            if (!OO) return TO.b.none;
            aO = MO.charCategorizer(kO.head), IO = MO.sliceDoc(OO.from, OO.to)
          } else {
            let OO = kO.to - kO.from;
            if (OO < DO.minSelectionLength || OO > 200) return TO.b.none;
            if (DO.wholeWords) {
              if (IO = MO.sliceDoc(kO.from, kO.to), aO = MO.charCategorizer(kO.head), !CO(aO, MO, kO.from, kO.to) || ! function(OO, DO, MO, TO) {
                  return OO(DO.sliceDoc(MO, MO + 1)) == SO.g.Word && OO(DO.sliceDoc(TO - 1, TO)) == SO.g.Word
                }(aO, MO, kO.from, kO.to)) return TO.b.none
            } else if (IO = MO.sliceDoc(kO.from, kO.to), !IO) return TO.b.none
          }
          let QO = [];
          for (let SO of OO.HMO) {
            let OO = new uO(MO.doc, IO, SO.from, SO.to);
            for (; !OO.next().done;) {
              let {
                from: SO,
                to: HO
              } = OO.value;
              if ((!aO || CO(aO, MO, SO, HO)) && (kO.empty && SO <= kO.from && HO >= kO.to ? QO.push(wO.range(SO, HO)) : (SO >= kO.to || HO <= kO.from) && QO.push(pO.range(SO, HO)), QO.length > DO.maxMatches)) return TO.b.none
            }
          }
          return TO.b.set(QO)
        }
      }, {
        eS: OO => OO.eS
      }),
      KO = TO.j.baseTheme({
        ".cm-selectionMatch": {
          backgroundColor: "#99ff7780"
        },
        ".cm-searchMatch .cm-selectionMatch": {
          backgroundColor: "transparent"
        }
      });
    const UO = SO.l.define({
      combine: OO => (0, SO.M)(OO, {
        top: !1,
        caseSensitive: !1,
        literal: !1,
        regexp: !1,
        wholeWord: !1,
        createPanel: OO => new OD(OO),
        scrollToMatch: OO => TO.j.scrollIntoView(OO)
      })
    });
    class sO {
      constructor(OO) {
        this.search = OO.search, this.caseSensitive = !!OO.caseSensitive, this.literal = !!OO.literal, this.regexp = !!OO.regexp, this.replace = OO.replace || "", this.valid = !!this.search && (!this.regexp || function(OO) {
          try {
            return new RegExp(OO, aO), !0
          } catch (DO) {
            return !1
          }
        }(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!OO.wholeWord, this.test = OO.test
      }
      unquote(OO) {
        return this.literal ? OO : OO.replace(/\\([nrt\\])/g, ((OO, DO) => "n" == DO ? "\n" : "r" == DO ? "\r" : "t" == DO ? "\t" : "\\"))
      }
      eq(OO) {
        return this.search == OO.search && this.replace == OO.replace && this.caseSensitive == OO.caseSensitive && this.regexp == OO.regexp && this.wholeWord == OO.wholeWord && this.test == OO.test
      }
      create() {
        return this.regexp ? new YO(this) : new jO(this)
      }
      getCursor(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          MO = arguments.length > 2 ? arguments[2] : void 0,
          TO = OO.doc ? OO : SO.k.create({
            doc: OO
          });
        return null == MO && (MO = TO.doc.length), this.regexp ? eO(this, TO, DO, MO) : RO(this, TO, DO, MO)
      }
    }
    class AO {
      constructor(OO) {
        this.spec = OO
      }
    }

    function RO(OO, DO, MO, TO) {
      let HO;
      var IO, kO;
      return OO.wholeWord && (IO = DO.doc, kO = DO.charCategorizer(DO.selection.main.head), HO = (OO, DO, MO, TO) => ((TO > OO || TO + MO.length < DO) && (TO = Math.max(0, OO - 2), MO = IO.sliceString(TO, Math.min(IO.length, DO + 2))), (kO(yO(MO, OO - TO)) != SO.g.Word || kO(iO(MO, OO - TO)) != SO.g.Word) && (kO(iO(MO, DO - TO)) != SO.g.Word || kO(yO(MO, DO - TO)) != SO.g.Word))), OO.test && (HO = function(OO, DO, MO) {
        return (TO, SO, HO, IO) => {
          if (MO && !MO(TO, SO, HO, IO)) return !1;
          let uO = TO >= IO && SO <= IO + HO.length ? HO.slice(TO - IO, SO - IO) : DO.doc.sliceString(TO, SO);
          return OO(uO, DO, TO, SO)
        }
      }(OO.test, DO, HO)), new uO(DO.doc, OO.unquoted, MO, TO, OO.caseSensitive ? void 0 : OO => OO.toLowerCase(), HO)
    }
    class jO extends AO {
      constructor(OO) {
        super(OO)
      }
      nextMatch(OO, DO, MO) {
        let TO = RO(this.spec, OO, MO, OO.doc.length).nextOverlapping();
        if (TO.done) {
          let MO = Math.min(OO.doc.length, DO + this.spec.unquoted.length);
          TO = RO(this.spec, OO, 0, MO).nextOverlapping()
        }
        return TO.done || TO.value.from == DO && TO.value.to == MO ? null : TO.value
      }
      prevMatchInRange(OO, DO, MO) {
        for (let TO = MO;;) {
          let MO = Math.max(DO, TO - 1e4 - this.spec.unquoted.length),
            SO = RO(this.spec, OO, MO, TO),
            HO = null;
          for (; !SO.nextOverlapping().done;) HO = SO.value;
          if (HO) return HO;
          if (MO == DO) return null;
          TO -= 1e4
        }
      }
      prevMatch(OO, DO, MO) {
        let TO = this.prevMatchInRange(OO, 0, DO);
        return TO || (TO = this.prevMatchInRange(OO, Math.max(0, MO - this.spec.unquoted.length), OO.doc.length)), !TO || TO.from == DO && TO.to == MO ? null : TO
      }
      getReplacement(OO) {
        return this.spec.unquote(this.spec.replace)
      }
      matchAll(OO, DO) {
        let MO = RO(this.spec, OO, 0, OO.doc.length),
          TO = [];
        for (; !MO.next().done;) {
          if (TO.length >= DO) return null;
          TO.push(MO.value)
        }
        return TO
      }
      highlight(OO, DO, MO, TO) {
        let SO = RO(this.spec, OO, Math.max(0, DO - this.spec.unquoted.length), Math.min(MO + this.spec.unquoted.length, OO.doc.length));
        for (; !SO.next().done;) TO(SO.value.from, SO.value.to)
      }
    }

    function eO(OO, DO, MO, TO) {
      let HO;
      var IO;
      return OO.wholeWord && (IO = DO.charCategorizer(DO.selection.main.head), HO = (OO, DO, MO) => !MO[0].length || (IO(yO(MO.input, MO.index)) != SO.g.Word || IO(iO(MO.input, MO.index)) != SO.g.Word) && (IO(iO(MO.input, MO.index + MO[0].length)) != SO.g.Word || IO(yO(MO.input, MO.index + MO[0].length)) != SO.g.Word)), OO.test && (HO = function(OO, DO, MO) {
        return (TO, SO, HO) => (!MO || MO(TO, SO, HO)) && OO(HO[0], DO, TO, SO)
      }(OO.test, DO, HO)), new QO(DO.doc, OO.search, {
        ignoreCase: !OO.caseSensitive,
        test: HO
      }, MO, TO)
    }

    function yO(OO, DO) {
      return OO.slice((0, SO.U)(OO, DO, !1), DO)
    }

    function iO(OO, DO) {
      return OO.slice(DO, (0, SO.U)(OO, DO))
    }
    class YO extends AO {
      nextMatch(OO, DO, MO) {
        let TO = eO(this.spec, OO, MO, OO.doc.length).next();
        return TO.done && (TO = eO(this.spec, OO, 0, DO).next()), TO.done ? null : TO.value
      }
      prevMatchInRange(OO, DO, MO) {
        for (let TO = 1;; TO++) {
          let SO = Math.max(DO, MO - 1e4 * TO),
            HO = eO(this.spec, OO, SO, MO),
            IO = null;
          for (; !HO.next().done;) IO = HO.value;
          if (IO && (SO == DO || IO.from > SO + 10)) return IO;
          if (SO == DO) return null
        }
      }
      prevMatch(OO, DO, MO) {
        return this.prevMatchInRange(OO, 0, DO) || this.prevMatchInRange(OO, MO, OO.doc.length)
      }
      getReplacement(OO) {
        return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g, ((DO, MO) => {
          if ("&" == MO) return OO.match[0];
          if ("$" == MO) return "$";
          for (let TO = MO.length; TO > 0; TO--) {
            let DO = +MO.slice(0, TO);
            if (DO > 0 && DO < OO.match.length) return OO.match[DO] + MO.slice(TO)
          }
          return DO
        }))
      }
      matchAll(OO, DO) {
        let MO = eO(this.spec, OO, 0, OO.doc.length),
          TO = [];
        for (; !MO.next().done;) {
          if (TO.length >= DO) return null;
          TO.push(MO.value)
        }
        return TO
      }
      highlight(OO, DO, MO, TO) {
        let SO = eO(this.spec, OO, Math.max(0, DO - 250), Math.min(MO + 250, OO.doc.length));
        for (; !SO.next().done;) TO(SO.value.from, SO.value.to)
      }
    }
    const WO = SO.y.define(),
      fO = SO.y.define(),
      NO = SO.A.define({
        create: OO => new lO(oO(OO).create(), null),
        update(OO, DO) {
          for (let MO of DO.effects) MO.is(WO) ? OO = new lO(MO.value.create(), OO.panel) : MO.is(fO) && (OO = new lO(OO.query, MO.value ? tO : null));
          return OO
        },
        provide: OO => TO.ob.from(OO, (OO => OO.panel))
      });
    class lO {
      constructor(OO, DO) {
        this.query = OO, this.panel = DO
      }
    }
    const dO = TO.b.mark({
        class: "cm-searchMatch"
      }),
      qO = TO.b.mark({
        class: "cm-searchMatch cm-searchMatch-selected"
      }),
      hO = TO.q.fromClass(class {
        constructor(OO) {
          this.view = OO, this.eS = this.highlight(OO.state.field(NO))
        }
        update(OO) {
          let DO = OO.state.field(NO);
          (DO != OO.startState.field(NO) || OO.docChanged || OO.selectionSet || OO.viewportChanged) && (this.eS = this.highlight(DO))
        }
        highlight(OO) {
          let {
            query: DO,
            panel: MO
          } = OO;
          if (!MO || !DO.spec.valid) return TO.b.none;
          let {
            view: HO
          } = this, IO = new SO.r;
          for (let TO = 0, SO = HO.HMO, uO = SO.length; TO < uO; TO++) {
            let {
              from: OO,
              to: MO
            } = SO[TO];
            for (; TO < uO - 1 && MO > SO[TO + 1].from - 500;) MO = SO[++TO].to;
            DO.highlight(HO.state, OO, MO, ((OO, DO) => {
              let MO = HO.state.selection.nL.some((MO => MO.from == OO && MO.to == DO));
              IO.add(OO, DO, MO ? qO : dO)
            }))
          }
          return IO.finish()
        }
      }, {
        eS: OO => OO.eS
      });

    function rO(OO) {
      return DO => {
        let MO = DO.state.field(NO, !1);
        return MO && MO.query.spec.valid ? OO(DO, MO) : bO(DO)
      }
    }
    const cO = rO(((OO, DO) => {
        let {
          query: MO
        } = DO, {
          to: TO
        } = OO.state.selection.main, HO = MO.nextMatch(OO.state, TO, TO);
        if (!HO) return !1;
        let IO = SO.i.single(HO.from, HO.to),
          uO = OO.state.facet(UO);
        return OO.dispatch({
          selection: IO,
          effects: [SD(OO, HO), uO.scrollToMatch(IO.main, OO)],
          userEvent: "select.search"
        }), VO(OO), !0
      })),
      JO = rO(((OO, DO) => {
        let {
          query: MO
        } = DO, {
          state: TO
        } = OO, {
          from: HO
        } = TO.selection.main, IO = MO.prevMatch(TO, HO, HO);
        if (!IO) return !1;
        let uO = SO.i.single(IO.from, IO.to),
          kO = OO.state.facet(UO);
        return OO.dispatch({
          selection: uO,
          effects: [SD(OO, IO), kO.scrollToMatch(uO.main, OO)],
          userEvent: "select.search"
        }), VO(OO), !0
      })),
      BO = rO(((OO, DO) => {
        let {
          query: MO
        } = DO, TO = MO.matchAll(OO.state, 1e3);
        return !(!TO || !TO.length) && (OO.dispatch({
          selection: SO.i.create(TO.map((OO => SO.i.range(OO.from, OO.to)))),
          userEvent: "select.search.matches"
        }), !0)
      })),
      mO = rO(((OO, DO) => {
        let {
          query: MO
        } = DO, {
          state: HO
        } = OO, {
          from: IO,
          to: uO
        } = HO.selection.main;
        if (HO.readOnly) return !1;
        let kO = MO.nextMatch(HO, IO, IO);
        if (!kO) return !1;
        let aO, QO, LO = kO,
          gO = [],
          zO = [];
        LO.from == IO && LO.to == uO && (QO = HO.toText(MO.getReplacement(LO)), gO.push({
          from: LO.from,
          to: LO.to,
          insert: QO
        }), LO = MO.nextMatch(HO, LO.from, LO.to), zO.push(TO.j.announce.of(HO.phrase("replaced match on line $", HO.doc.lineAt(IO).number) + ".")));
        let EO = OO.state.changes(gO);
        return LO && (aO = SO.i.single(LO.from, LO.to).map(EO), zO.push(SD(OO, LO)), zO.push(HO.facet(UO).scrollToMatch(aO.main, OO))), OO.dispatch({
          changes: EO,
          selection: aO,
          effects: zO,
          userEvent: "input.replace"
        }), !0
      })),
      FO = rO(((OO, DO) => {
        let {
          query: MO
        } = DO;
        if (OO.state.readOnly) return !1;
        let SO = MO.matchAll(OO.state, 1e9).map((OO => {
          let {
            from: DO,
            to: TO
          } = OO;
          return {
            from: DO,
            to: TO,
            insert: MO.getReplacement(OO)
          }
        }));
        if (!SO.length) return !1;
        let HO = OO.state.phrase("replaced $ matches", SO.length) + ".";
        return OO.dispatch({
          changes: SO,
          effects: TO.j.announce.of(HO),
          userEvent: "input.replace.all"
        }), !0
      }));

    function tO(OO) {
      return OO.state.facet(UO).createPanel(OO)
    }

    function oO(OO, DO) {
      var MO, TO, SO, HO, IO;
      let uO = OO.selection.main,
        kO = uO.empty || uO.to > uO.from + 100 ? "" : OO.sliceDoc(uO.from, uO.to);
      if (DO && !kO) return DO;
      let aO = OO.facet(UO);
      return new sO({
        search: (null !== (MO = null === DO || void 0 === DO ? void 0 : DO.literal) && void 0 !== MO ? MO : aO.literal) ? kO : kO.replace(/\n/g, "\\n"),
        caseSensitive: null !== (TO = null === DO || void 0 === DO ? void 0 : DO.caseSensitive) && void 0 !== TO ? TO : aO.caseSensitive,
        literal: null !== (SO = null === DO || void 0 === DO ? void 0 : DO.literal) && void 0 !== SO ? SO : aO.literal,
        regexp: null !== (HO = null === DO || void 0 === DO ? void 0 : DO.regexp) && void 0 !== HO ? HO : aO.regexp,
        wholeWord: null !== (IO = null === DO || void 0 === DO ? void 0 : DO.wholeWord) && void 0 !== IO ? IO : aO.wholeWord
      })
    }

    function vO(OO) {
      let DO = (0, TO.B)(OO, tO);
      return DO && DO.dom.querySelector("[main-field]")
    }

    function VO(OO) {
      let DO = vO(OO);
      DO && DO == OO.root.activeElement && DO.select()
    }
    const bO = OO => {
        let DO = OO.state.field(NO, !1);
        if (DO && DO.panel) {
          let MO = vO(OO);
          if (MO && MO != OO.root.activeElement) {
            let TO = oO(OO.state, DO.query.spec);
            TO.valid && OO.dispatch({
              effects: WO.of(TO)
            }), MO.focus(), MO.select()
          }
        } else OO.dispatch({
          effects: [fO.of(!0), DO ? WO.of(oO(OO.state, DO.query.spec)) : SO.y.appendConfig.of(ID)]
        });
        return !0
      },
      GO = OO => {
        let DO = OO.state.field(NO, !1);
        if (!DO || !DO.panel) return !1;
        let MO = (0, TO.B)(OO, tO);
        return MO && MO.dom.contains(OO.root.activeElement) && OO.focus(), OO.dispatch({
          effects: fO.of(!1)
        }), !0
      },
      nO = [{
        key: "Mod-f",
        run: bO,
        scope: "editor search-panel"
      }, {
        key: "F3",
        run: cO,
        shift: JO,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Mod-g",
        run: cO,
        shift: JO,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Escape",
        run: GO,
        scope: "editor search-panel"
      }, {
        key: "Mod-Shift-l",
        run: OO => {
          let {
            state: DO,
            dispatch: MO
          } = OO, TO = DO.selection;
          if (TO.nL.length > 1 || TO.main.empty) return !1;
          let {
            from: HO,
            to: IO
          } = TO.main, kO = [], aO = 0;
          for (let QO = new uO(DO.doc, DO.sliceDoc(HO, IO)); !QO.next().done;) {
            if (kO.length > 1e3) return !1;
            QO.value.from == HO && (aO = kO.length), kO.push(SO.i.range(QO.value.from, QO.value.to))
          }
          return MO(DO.update({
            selection: SO.i.create(kO, aO),
            userEvent: "select.search.matches"
          })), !0
        }
      }, {
        key: "Mod-Alt-g",
        run: OO => {
          let {
            state: DO
          } = OO, MO = String(DO.doc.lineAt(OO.state.selection.main.head).number), {
            close: HO,
            result: IO
          } = (0, TO.lb)(OO, {
            label: DO.phrase("Go to line"),
            input: {
              type: "text",
              name: "line",
              value: MO
            },
            focus: !0,
            submitLabel: DO.phrase("go")
          });
          return IO.then((MO => {
            let IO = MO && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(MO.elements.line.value);
            if (!IO) return void OO.dispatch({
              effects: HO
            });
            let uO = DO.doc.lineAt(DO.selection.main.head),
              [, kO, aO, QO, LO] = IO,
              gO = QO ? +QO.slice(1) : 0,
              zO = aO ? +aO : uO.number;
            if (aO && LO) {
              let OO = zO / 100;
              kO && (OO = OO * ("-" == kO ? -1 : 1) + uO.number / DO.doc.lines), zO = Math.round(DO.doc.lines * OO)
            } else aO && kO && (zO = zO * ("-" == kO ? -1 : 1) + uO.number);
            let EO = DO.doc.line(Math.max(1, Math.min(DO.doc.lines, zO))),
              PO = SO.i.cursor(EO.from + Math.max(0, Math.min(gO, EO.length)));
            OO.dispatch({
              effects: [HO, TO.j.scrollIntoView(PO.from, {
                y: "center"
              })],
              selection: PO
            })
          })), !0
        }
      }, {
        key: "Mod-d",
        run: OO => {
          let {
            state: DO,
            dispatch: MO
          } = OO, {
            nL: HO
          } = DO.selection;
          if (HO.some((OO => OO.from === OO.to))) return (OO => {
            let {
              state: DO,
              dispatch: MO
            } = OO, {
              selection: TO
            } = DO, HO = SO.i.create(TO.nL.map((OO => DO.wordAt(OO.head) || SO.i.cursor(OO.head))), TO.mainIndex);
            return !HO.eq(TO) && (MO(DO.update({
              selection: HO
            })), !0)
          })({
            state: DO,
            dispatch: MO
          });
          let IO = DO.sliceDoc(HO[0].from, HO[0].to);
          if (DO.selection.nL.some((OO => DO.sliceDoc(OO.from, OO.to) != IO))) return !1;
          let kO = function(OO, DO) {
            let {
              main: MO,
              nL: TO
            } = OO.selection, SO = OO.wordAt(MO.head), HO = SO && SO.from == MO.from && SO.to == MO.to;
            for (let IO = !1, kO = new uO(OO.doc, DO, TO[TO.length - 1].to);;) {
              if (kO.next(), !kO.done) {
                if (IO && TO.some((OO => OO.from == kO.value.from))) continue;
                if (HO) {
                  let DO = OO.wordAt(kO.value.from);
                  if (!DO || DO.from != kO.value.from || DO.to != kO.value.to) continue
                }
                return kO.value
              }
              if (IO) return null;
              kO = new uO(OO.doc, DO, 0, Math.max(0, TO[TO.length - 1].from - 1)), IO = !0
            }
          }(DO, IO);
          return !!kO && (MO(DO.update({
            selection: DO.selection.addRange(SO.i.range(kO.from, kO.to), !1),
            effects: TO.j.scrollIntoView(kO.to)
          })), !0)
        },
        preventDefault: !0
      }];
    class OD {
      constructor(OO) {
        this.view = OO;
        let DO = this.query = OO.state.field(NO).query.spec;

        function MO(OO, DO, MO) {
          return (0, HO.d)("button", {
            class: "cm-button",
            name: OO,
            onclick: DO,
            type: "button"
          }, MO)
        }
        this.commit = this.commit.bind(this), this.searchField = (0, HO.d)("input", {
          value: DO.search,
          placeholder: DD(OO, "Find"),
          "aria-label": DD(OO, "Find"),
          class: "cm-textfield",
          name: "search",
          form: "",
          "main-field": "true",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.replaceField = (0, HO.d)("input", {
          value: DO.replace,
          placeholder: DD(OO, "Replace"),
          "aria-label": DD(OO, "Replace"),
          class: "cm-textfield",
          name: "replace",
          form: "",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.caseField = (0, HO.d)("input", {
          type: "checkbox",
          name: "case",
          form: "",
          checked: DO.caseSensitive,
          onchange: this.commit
        }), this.reField = (0, HO.d)("input", {
          type: "checkbox",
          name: "re",
          form: "",
          checked: DO.regexp,
          onchange: this.commit
        }), this.wordField = (0, HO.d)("input", {
          type: "checkbox",
          name: "word",
          form: "",
          checked: DO.wholeWord,
          onchange: this.commit
        }), this.dom = (0, HO.d)("div", {
          onkeydown: OO => this.keydown(OO),
          class: "cm-search"
        }, [this.searchField, MO("next", (() => cO(OO)), [DD(OO, "next")]), MO("prev", (() => JO(OO)), [DD(OO, "previous")]), MO("select", (() => BO(OO)), [DD(OO, "all")]), (0, HO.d)("label", null, [this.caseField, DD(OO, "match case")]), (0, HO.d)("label", null, [this.reField, DD(OO, "regexp")]), (0, HO.d)("label", null, [this.wordField, DD(OO, "by word")]), ...OO.state.readOnly ? [] : [(0, HO.d)("br"), this.replaceField, MO("replace", (() => mO(OO)), [DD(OO, "replace")]), MO("replaceAll", (() => FO(OO)), [DD(OO, "replace all")])], (0, HO.d)("button", {
          name: "close",
          onclick: () => GO(OO),
          "aria-label": DD(OO, "close"),
          type: "button"
        }, ["\xd7"])])
      }
      commit() {
        let OO = new sO({
          search: this.searchField.value,
          caseSensitive: this.caseField.checked,
          regexp: this.reField.checked,
          wholeWord: this.wordField.checked,
          replace: this.replaceField.value
        });
        OO.eq(this.query) || (this.query = OO, this.view.dispatch({
          effects: WO.of(OO)
        }))
      }
      keydown(OO) {
        (0, TO.kb)(this.view, OO, "search-panel") ? OO.preventDefault(): 13 == OO.keyCode && OO.target == this.searchField ? (OO.preventDefault(), (OO.shiftKey ? JO : cO)(this.view)) : 13 == OO.keyCode && OO.target == this.replaceField && (OO.preventDefault(), mO(this.view))
      }
      update(OO) {
        for (let DO of OO.transactions)
          for (let OO of DO.effects) OO.is(WO) && !OO.value.eq(this.query) && this.setQuery(OO.value)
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
        return this.view.state.facet(UO).top
      }
    }

    function DD(OO, DO) {
      return OO.state.phrase(DO)
    }
    const MD = 30,
      TD = /[\s\.,:;?!]/;

    function SD(OO, DO) {
      let {
        from: MO,
        to: SO
      } = DO, HO = OO.state.doc.lineAt(MO), IO = OO.state.doc.lineAt(SO).to, uO = Math.max(HO.from, MO - MD), kO = Math.min(IO, SO + MD), aO = OO.state.sliceDoc(uO, kO);
      if (uO != HO.from)
        for (let TO = 0; TO < MD; TO++)
          if (!TD.test(aO[TO + 1]) && TD.test(aO[TO])) {
            aO = aO.slice(TO);
            break
          } if (kO != IO)
        for (let TO = aO.length - 1; TO > aO.length - MD; TO--)
          if (!TD.test(aO[TO - 1]) && TD.test(aO[TO])) {
            aO = aO.slice(0, TO);
            break
          } return TO.j.announce.of(`${OO.state.phrase("current match")}. ${aO} ${OO.state.phrase("on line")} ${HO.number}.`)
    }
    const HD = TO.j.baseTheme({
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
      ID = [NO, SO.n.low(hO), HD]
  },
  55489: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => YO,
      f: () => aD,
      j: () => AS,
      m: () => HI,
      q: () => VD,
      t: () => yO,
      x: () => eH,
      y: () => VS,
      A: () => HH,
      B: () => VH,
      E: () => tH,
      F: () => QI,
      L: () => XH,
      H: () => yI,
      P: () => zH,
      S: () => FH,
      W: () => fS,
      Z: () => AI,
      _: () => FD,
      cb: () => ZH,
      gb: () => AH,
      kb: () => dS,
      lb: () => DI,
      ob: () => OI,
      qb: () => hH
    });
    for (var TO = MO(55481), SO = MO(55495), HO = {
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
      }, IO = {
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
      }, uO = "undefined" != typeof navigator && /Mac/.test(navigator.platform), kO = "undefined" != typeof navigator && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent), aO = 0; aO < 10; aO++) HO[48 + aO] = HO[96 + aO] = String(aO);
    for (aO = 1; aO <= 24; aO++) HO[aO + 111] = "F" + aO;
    for (aO = 65; aO <= 90; aO++) HO[aO] = String.fromCharCode(aO + 32), IO[aO] = String.fromCharCode(aO);
    for (var QO in HO) IO.hasOwnProperty(QO) || (IO[QO] = HO[QO]);
    var LO = MO(55502);
    let gO = "undefined" != typeof navigator ? navigator : {
        userAgent: "",
        vendor: "",
        platform: ""
      },
      zO = "undefined" != typeof document ? document : {
        documentElement: {
          style: {}
        }
      };
    const EO = /Edge\/(\d+)/.exec(gO.userAgent),
      PO = /MSIE \d/.test(gO.userAgent),
      xO = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(gO.userAgent),
      XO = !!(PO || xO || EO),
      pO = !XO && /gecko\/(\d+)/i.test(gO.userAgent),
      wO = !XO && /Chrome\/(\d+)/.exec(gO.userAgent),
      CO = "webkitFontSmoothing" in zO.documentElement.style,
      ZO = !XO && /Apple Computer/.test(gO.vendor),
      KO = ZO && (/Mobile\/\w+/.test(gO.userAgent) || gO.maxTouchPoints > 2);
    var UO = {
      mac: KO || /Mac/.test(gO.platform),
      windows: /Win/.test(gO.platform),
      linux: /Linux|X11/.test(gO.platform),
      ie: XO,
      ie_version: PO ? zO.documentMode || 6 : xO ? +xO[1] : EO ? +EO[1] : 0,
      gecko: pO,
      gecko_version: pO ? +(/Firefox\/(\d+)/.exec(gO.userAgent) || [0, 0])[1] : 0,
      chrome: !!wO,
      chrome_version: wO ? +wO[1] : 0,
      ios: KO,
      android: /Android\b/.test(gO.userAgent),
      webkit: CO,
      webkit_version: CO ? +(/\bAppleWebKit\/(\d+)/.exec(gO.userAgent) || [0, 0])[1] : 0,
      safari: ZO,
      safari_version: ZO ? +(/\bVersion\/(\d+(\.\d+)?)/.exec(gO.userAgent) || [0, 0])[1] : 0,
      tabSize: null != zO.documentElement.style.tabSize ? "tab-size" : "-moz-tab-size"
    };

    function sO(OO, DO) {
      for (let MO in OO) "class" == MO && DO.class ? DO.class += " " + OO.class : "style" == MO && DO.style ? DO.style += ";" + OO.style : DO[MO] = OO[MO];
      return DO
    }
    const AO = Object.create(null);

    function RO(OO, DO, MO) {
      if (OO == DO) return !0;
      OO || (OO = AO), DO || (DO = AO);
      let TO = Object.keys(OO),
        SO = Object.keys(DO);
      if (TO.length - (MO && TO.indexOf(MO) > -1 ? 1 : 0) != SO.length - (MO && SO.indexOf(MO) > -1 ? 1 : 0)) return !1;
      for (let HO of TO)
        if (HO != MO && (-1 == SO.indexOf(HO) || OO[HO] !== DO[HO])) return !1;
      return !0
    }

    function jO(OO, DO, MO) {
      let TO = !1;
      if (DO)
        for (let SO in DO) MO && SO in MO || (TO = !0, "style" == SO ? OO.style.cssText = "" : OO.removeAttribute(SO));
      if (MO)
        for (let SO in MO) DO && DO[SO] == MO[SO] || (TO = !0, "style" == SO ? OO.style.cssText = MO[SO] : OO.setAttribute(SO, MO[SO]));
      return TO
    }

    function eO(OO) {
      let DO = Object.create(null);
      for (let MO = 0; MO < OO.attributes.length; MO++) {
        let TO = OO.attributes[MO];
        DO[TO.name] = TO.value
      }
      return DO
    }
    class yO {
      eq(OO) {
        return !1
      }
      updateDOM(OO, DO, MO) {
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
      coordsAt(OO, DO, MO) {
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
    var iO = function(OO) {
      return OO[OO.Text = 0] = "Text", OO[OO.WidgetBefore = 1] = "WidgetBefore", OO[OO.WidgetAfter = 2] = "WidgetAfter", OO[OO.WidgetRange = 3] = "WidgetRange", OO
    }(iO || (iO = {}));
    class YO extends TO.v {
      constructor(OO, DO, MO, TO) {
        super(), this.startSide = OO, this.endSide = DO, this.widget = MO, this.spec = TO
      }
      get heightRelevant() {
        return !1
      }
      static mark(OO) {
        return new WO(OO)
      }
      static widget(OO) {
        let DO = Math.max(-1e4, Math.min(1e4, OO.side || 0)),
          MO = !!OO.block;
        return DO += MO && !OO.inlineOrder ? DO > 0 ? 3e8 : -4e8 : DO > 0 ? 1e8 : -1e8, new NO(OO, DO, DO, MO, OO.widget || null, !1)
      }
      static replace(OO) {
        let DO, MO, TO = !!OO.block;
        if (OO.isBlockGap) DO = -5e8, MO = 4e8;
        else {
          let {
            start: SO,
            end: HO
          } = lO(OO, TO);
          DO = (SO ? TO ? -3e8 : -1 : 5e8) - 1, MO = 1 + (HO ? TO ? 2e8 : 1 : -6e8)
        }
        return new NO(OO, DO, MO, TO, OO.widget || null, !0)
      }
      static line(OO) {
        return new fO(OO)
      }
      static set(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return TO.u.of(OO, DO)
      }
      hasHeight() {
        return !!this.widget && this.widget.estimatedHeight > -1
      }
    }
    YO.none = TO.u.empty;
    class WO extends YO {
      constructor(OO) {
        let {
          start: DO,
          end: MO
        } = lO(OO);
        super(DO ? -1 : 5e8, MO ? 1 : -6e8, null, OO), this.tagName = OO.tagName || "span", this.attrs = OO.class && OO.attributes ? sO(OO.attributes, {
          class: OO.class
        }) : OO.class ? {
          class: OO.class
        } : OO.attributes || AO
      }
      eq(OO) {
        return this == OO || OO instanceof WO && this.tagName == OO.tagName && RO(this.attrs, OO.attrs)
      }
      range(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OO;
        if (OO >= DO) throw new RangeError("Mark decorations may not be empty");
        return super.range(OO, DO)
      }
    }
    WO.prototype.point = !1;
    class fO extends YO {
      constructor(OO) {
        super(-2e8, -2e8, null, OO)
      }
      eq(OO) {
        return OO instanceof fO && this.spec.class == OO.spec.class && RO(this.spec.attributes, OO.spec.attributes)
      }
      range(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OO;
        if (DO != OO) throw new RangeError("Line decoration ranges must be zero-length");
        return super.range(OO, DO)
      }
    }
    fO.prototype.mapMode = TO.m.TrackBefore, fO.prototype.point = !0;
    class NO extends YO {
      constructor(OO, DO, MO, SO, HO, IO) {
        super(DO, MO, HO, OO), this.block = SO, this.isReplace = IO, this.mapMode = SO ? DO <= 0 ? TO.m.TrackBefore : TO.m.TrackAfter : TO.m.TrackDel
      }
      get type() {
        return this.startSide != this.endSide ? iO.WidgetRange : this.startSide <= 0 ? iO.WidgetBefore : iO.WidgetAfter
      }
      get heightRelevant() {
        return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0)
      }
      eq(OO) {
        return OO instanceof NO && (DO = this.widget, MO = OO.widget, DO == MO || !!(DO && MO && DO.compare(MO))) && this.block == OO.block && this.startSide == OO.startSide && this.endSide == OO.endSide;
        var DO, MO
      }
      range(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OO;
        if (this.isReplace && (OO > DO || OO == DO && this.startSide > 0 && this.endSide <= 0)) throw new RangeError("Invalid range for replacement decoration");
        if (!this.isReplace && DO != OO) throw new RangeError("Widget decorations can only have zero-length ranges");
        return super.range(OO, DO)
      }
    }

    function lO(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        {
          inclusiveStart: MO,
          inclusiveEnd: TO
        } = OO;
      return null == MO && (MO = OO.inclusive), null == TO && (TO = OO.inclusive), {
        start: null !== MO && void 0 !== MO ? MO : DO,
        end: null !== TO && void 0 !== TO ? TO : DO
      }
    }

    function dO(OO, DO, MO) {
      let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        SO = MO.length - 1;
      SO >= 0 && MO[SO] + TO >= OO ? MO[SO] = Math.max(MO[SO], DO) : MO.push(OO, DO)
    }
    NO.prototype.point = !0;
    class qO extends TO.v {
      constructor(OO, DO) {
        super(), this.tagName = OO, this.attributes = DO
      }
      eq(OO) {
        return OO == this || OO instanceof qO && this.tagName == OO.tagName && RO(this.attributes, OO.attributes)
      }
      static create(OO) {
        return new qO(OO.tagName, OO.attributes || AO)
      }
      static set(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return TO.u.of(OO, DO)
      }
    }

    function hO(OO) {
      let DO;
      return DO = 11 == OO.nodeType ? OO.getSelection ? OO : OO.ownerDocument : OO, DO.getSelection()
    }

    function rO(OO, DO) {
      return !!DO && (OO == DO || OO.contains(1 != DO.nodeType ? DO.parentNode : DO))
    }

    function cO(OO, DO) {
      if (!DO.anchorNode) return !1;
      try {
        return rO(OO, DO.anchorNode)
      } catch (MO) {
        return !1
      }
    }

    function JO(OO) {
      return 3 == OO.nodeType ? TD(OO, 0, OO.nodeValue.length).getClientRects() : 1 == OO.nodeType ? OO.getClientRects() : []
    }

    function BO(OO, DO, MO, TO) {
      return !!MO && (tO(OO, DO, MO, TO, -1) || tO(OO, DO, MO, TO, 1))
    }

    function mO(OO) {
      for (var DO = 0;; DO++)
        if (!(OO = OO.previousSibling)) return DO
    }

    function FO(OO) {
      return 1 == OO.nodeType && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(OO.nodeName)
    }

    function tO(OO, DO, MO, TO, SO) {
      for (;;) {
        if (OO == MO && DO == TO) return !0;
        if (DO == (SO < 0 ? 0 : oO(OO))) {
          if ("DIV" == OO.nodeName) return !1;
          let MO = OO.parentNode;
          if (!MO || 1 != MO.nodeType) return !1;
          DO = mO(OO) + (SO < 0 ? 0 : 1), OO = MO
        } else {
          if (1 != OO.nodeType) return !1;
          if (1 == (OO = OO.childNodes[DO + (SO < 0 ? -1 : 0)]).nodeType && "false" == OO.contentEditable) return !1;
          DO = SO < 0 ? oO(OO) : 0
        }
      }
    }

    function oO(OO) {
      return 3 == OO.nodeType ? OO.nodeValue.length : OO.childNodes.length
    }

    function vO(OO, DO) {
      let MO = DO ? OO.left : OO.right;
      return {
        left: MO,
        right: MO,
        top: OO.top,
        bottom: OO.bottom
      }
    }

    function VO(OO) {
      let DO = OO.visualViewport;
      return DO ? {
        left: 0,
        right: DO.width,
        top: 0,
        bottom: DO.height
      } : {
        left: 0,
        right: OO.innerWidth,
        top: 0,
        bottom: OO.innerHeight
      }
    }

    function bO(OO, DO) {
      let MO = DO.width / OO.offsetWidth,
        TO = DO.height / OO.offsetHeight;
      return (MO > .995 && MO < 1.005 || !isFinite(MO) || Math.abs(DO.width - OO.offsetWidth) < 1) && (MO = 1), (TO > .995 && TO < 1.005 || !isFinite(TO) || Math.abs(DO.height - OO.offsetHeight) < 1) && (TO = 1), {
        scaleX: MO,
        scaleY: TO
      }
    }

    function GO(OO) {
      let DO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
        MO = OO.ownerDocument,
        TO = null,
        SO = null;
      for (let HO = OO.parentNode; HO && (HO != MO.body && (DO && !TO || !SO));)
        if (1 == HO.nodeType) !SO && HO.scrollHeight > HO.clientHeight && (SO = HO), DO && !TO && HO.scrollWidth > HO.clientWidth && (TO = HO), HO = HO.assignedSlot || HO.parentNode;
        else {
          if (11 != HO.nodeType) break;
          HO = HO.host
        } return {
        x: TO,
        y: SO
      }
    }
    qO.prototype.startSide = qO.prototype.endSide = -1;
    class nO {
      constructor() {
        this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0
      }
      eq(OO) {
        return this.anchorNode == OO.anchorNode && this.anchorOffset == OO.anchorOffset && this.focusNode == OO.focusNode && this.focusOffset == OO.focusOffset
      }
      setRange(OO) {
        let {
          anchorNode: DO,
          focusNode: MO
        } = OO;
        this.set(DO, Math.min(OO.anchorOffset, DO ? oO(DO) : 0), MO, Math.min(OO.focusOffset, MO ? oO(MO) : 0))
      }
      set(OO, DO, MO, TO) {
        this.anchorNode = OO, this.anchorOffset = DO, this.focusNode = MO, this.focusOffset = TO
      }
    }
    let OD, DD = null;

    function MD(OO) {
      if (OO.setActive) return OO.setActive();
      if (DD) return OO.focus(DD);
      let DO = [];
      for (let MO = OO; MO && (DO.push(MO, MO.scrollTop, MO.scrollLeft), MO != MO.ownerDocument); MO = MO.parentNode);
      if (OO.focus(null == DD ? {
          get preventScroll() {
            return DD = {
              preventScroll: !0
            }, !0
          }
        } : void 0), !DD) {
        DD = !1;
        for (let OO = 0; OO < DO.length;) {
          let MO = DO[OO++],
            TO = DO[OO++],
            SO = DO[OO++];
          MO.scrollTop != TO && (MO.scrollTop = TO), MO.scrollLeft != SO && (MO.scrollLeft = SO)
        }
      }
    }

    function TD(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : DO,
        TO = OD || (OD = document.createRange());
      return TO.setEnd(OO, MO), TO.setStart(OO, DO), TO
    }

    function SD(OO, DO, MO, TO) {
      let SO = {
        key: DO,
        code: DO,
        keyCode: MO,
        which: MO,
        cancelable: !0
      };
      TO && ({
        altKey: SO.altKey,
        ctrlKey: SO.ctrlKey,
        shiftKey: SO.shiftKey,
        metaKey: SO.metaKey
      } = TO);
      let HO = new KeyboardEvent("keydown", SO);
      HO.synthetic = !0, OO.dispatchEvent(HO);
      let IO = new KeyboardEvent("keyup", SO);
      return IO.synthetic = !0, OO.dispatchEvent(IO), HO.defaultPrevented || IO.defaultPrevented
    }

    function HD(OO) {
      return OO instanceof Window ? OO.pageYOffset > Math.max(0, OO.document.documentElement.scrollHeight - OO.innerHeight - 4) : OO.scrollTop > Math.max(1, OO.scrollHeight - OO.clientHeight - 4)
    }

    function ID(OO, DO) {
      for (let MO = OO, TO = DO;;) {
        if (3 == MO.nodeType && TO > 0) return {
          node: MO,
          offset: TO
        };
        if (1 == MO.nodeType && TO > 0) {
          if ("false" == MO.contentEditable) return null;
          MO = MO.childNodes[TO - 1], TO = oO(MO)
        } else {
          if (!MO.parentNode || FO(MO)) return null;
          TO = mO(MO), MO = MO.parentNode
        }
      }
    }

    function uD(OO, DO) {
      for (let MO = OO, TO = DO;;) {
        if (3 == MO.nodeType && TO < MO.nodeValue.length) return {
          node: MO,
          offset: TO
        };
        if (1 == MO.nodeType && TO < MO.childNodes.length) {
          if ("false" == MO.contentEditable) return null;
          MO = MO.childNodes[TO], TO = 0
        } else {
          if (!MO.parentNode || FO(MO)) return null;
          TO = mO(MO) + 1, MO = MO.parentNode
        }
      }
    }
    UO.safari && UO.safari_version >= 26 && (DD = !1);
    class kD {
      constructor(OO, DO) {
        let MO = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.node = OO, this.offset = DO, this.precise = MO
      }
      static before(OO, DO) {
        return new kD(OO.parentNode, mO(OO), DO)
      }
      static after(OO, DO) {
        return new kD(OO.parentNode, mO(OO) + 1, DO)
      }
    }
    var aD = function(OO) {
      return OO[OO.LTR = 0] = "LTR", OO[OO.RTL = 1] = "RTL", OO
    }(aD || (aD = {}));
    const QD = aD.LTR,
      LD = aD.RTL;

    function gD(OO) {
      let DO = [];
      for (let MO = 0; MO < OO.length; MO++) DO.push(1 << +OO[MO]);
      return DO
    }
    const zD = gD("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"),
      ED = gD("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"),
      PD = Object.create(null),
      xD = [];
    for (let iI of ["()", "[]", "{}"]) {
      let OO = iI.charCodeAt(0),
        DO = iI.charCodeAt(1);
      PD[OO] = DO, PD[DO] = -OO
    }

    function XD(OO) {
      return OO <= 247 ? zD[OO] : 1424 <= OO && OO <= 1524 ? 2 : 1536 <= OO && OO <= 1785 ? ED[OO - 1536] : 1774 <= OO && OO <= 2220 ? 4 : 8192 <= OO && OO <= 8204 ? 256 : 64336 <= OO && OO <= 65023 ? 4 : 1
    }
    const pD = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;
    class wD {
      get dir() {
        return this.level % 2 ? LD : QD
      }
      constructor(OO, DO, MO) {
        this.from = OO, this.to = DO, this.level = MO
      }
      side(OO, DO) {
        return this.dir == DO == OO ? this.to : this.from
      }
      forward(OO, DO) {
        return OO == (this.dir == DO)
      }
      static find(OO, DO, MO, TO) {
        let SO = -1;
        for (let HO = 0; HO < OO.length; HO++) {
          let IO = OO[HO];
          if (IO.from <= DO && IO.to >= DO) {
            if (IO.level == MO) return HO;
            (SO < 0 || (0 != TO ? TO < 0 ? IO.from < DO : IO.to > DO : OO[SO].level > IO.level)) && (SO = HO)
          }
        }
        if (SO < 0) throw new RangeError("Index out of range");
        return SO
      }
    }

    function CD(OO, DO) {
      if (OO.length != DO.length) return !1;
      for (let MO = 0; MO < OO.length; MO++) {
        let TO = OO[MO],
          SO = DO[MO];
        if (TO.from != SO.from || TO.to != SO.to || TO.direction != SO.direction || !CD(TO.inner, SO.inner)) return !1
      }
      return !0
    }
    const ZD = [];

    function KD(OO, DO, MO, TO, SO, HO, IO) {
      let uO = TO % 2 ? 2 : 1;
      if (TO % 2 == SO % 2)
        for (let kO = DO, aO = 0; kO < MO;) {
          let DO = !0,
            QO = !1;
          if (aO == HO.length || kO < HO[aO].from) {
            let OO = ZD[kO];
            OO != uO && (DO = !1, QO = 16 == OO)
          }
          let LO = DO || 1 != uO ? null : [],
            gO = DO ? TO : TO + 1,
            zO = kO;
          OO: for (;;)
            if (aO < HO.length && zO == HO[aO].from) {
              if (QO) break OO;
              let EO = HO[aO];
              if (!DO)
                for (let OO = EO.to, DO = aO + 1;;) {
                  if (OO == MO) break OO;
                  if (!(DO < HO.length && HO[DO].from == OO)) {
                    if (ZD[OO] == uO) break OO;
                    break
                  }
                  OO = HO[DO++].to
                }
              if (aO++, LO) LO.push(EO);
              else {
                EO.from > kO && IO.push(new wD(kO, EO.from, gO)), UD(OO, EO.direction == QD != !(gO % 2) ? TO + 1 : TO, SO, EO.inner, EO.from, EO.to, IO), kO = EO.to
              }
              zO = EO.to
            } else {
              if (zO == MO || (DO ? ZD[zO] != uO : ZD[zO] == uO)) break;
              zO++
            } LO ? KD(OO, kO, zO, TO + 1, SO, LO, IO) : kO < zO && IO.push(new wD(kO, zO, gO)), kO = zO
        } else
          for (let kO = MO, aO = HO.length; kO > DO;) {
            let MO = !0,
              QO = !1;
            if (!aO || kO > HO[aO - 1].to) {
              let OO = ZD[kO - 1];
              OO != uO && (MO = !1, QO = 16 == OO)
            }
            let LO = MO || 1 != uO ? null : [],
              gO = MO ? TO : TO + 1,
              zO = kO;
            OO: for (;;)
              if (aO && zO == HO[aO - 1].to) {
                if (QO) break OO;
                let EO = HO[--aO];
                if (!MO)
                  for (let OO = EO.from, MO = aO;;) {
                    if (OO == DO) break OO;
                    if (!MO || HO[MO - 1].to != OO) {
                      if (ZD[OO - 1] == uO) break OO;
                      break
                    }
                    OO = HO[--MO].from
                  }
                if (LO) LO.push(EO);
                else {
                  EO.to < kO && IO.push(new wD(EO.to, kO, gO)), UD(OO, EO.direction == QD != !(gO % 2) ? TO + 1 : TO, SO, EO.inner, EO.from, EO.to, IO), kO = EO.from
                }
                zO = EO.from
              } else {
                if (zO == DO || (MO ? ZD[zO - 1] != uO : ZD[zO - 1] == uO)) break;
                zO--
              } LO ? KD(OO, zO, kO, TO + 1, SO, LO, IO) : zO < kO && IO.push(new wD(zO, kO, gO)), kO = zO
          }
    }

    function UD(OO, DO, MO, TO, SO, HO, IO) {
      let uO = DO % 2 ? 2 : 1;
      ! function(OO, DO, MO, TO, SO) {
        for (let HO = 0; HO <= TO.length; HO++) {
          let IO = HO ? TO[HO - 1].to : DO,
            uO = HO < TO.length ? TO[HO].from : MO,
            kO = HO ? 256 : SO;
          for (let DO = IO, MO = kO, TO = kO; DO < uO; DO++) {
            let SO = XD(OO.charCodeAt(DO));
            512 == SO ? SO = MO : 8 == SO && 4 == TO && (SO = 16), ZD[DO] = 4 == SO ? 2 : SO, 7 & SO && (TO = SO), MO = SO
          }
          for (let OO = IO, DO = kO, TO = kO; OO < uO; OO++) {
            let SO = ZD[OO];
            if (128 == SO) OO < uO - 1 && DO == ZD[OO + 1] && 24 & DO ? SO = ZD[OO] = DO : ZD[OO] = 256;
            else if (64 == SO) {
              let SO = OO + 1;
              for (; SO < uO && 64 == ZD[SO];) SO++;
              let HO = OO && 8 == DO || SO < MO && 8 == ZD[SO] ? 1 == TO ? 1 : 8 : 256;
              for (let DO = OO; DO < SO; DO++) ZD[DO] = HO;
              OO = SO - 1
            } else 8 == SO && 1 == TO && (ZD[OO] = 1);
            DO = SO, 7 & SO && (TO = SO)
          }
        }
      }(OO, SO, HO, TO, uO),
      function(OO, DO, MO, TO, SO) {
        let HO = 1 == SO ? 2 : 1;
        for (let IO = 0, uO = 0, kO = 0; IO <= TO.length; IO++) {
          let aO = IO ? TO[IO - 1].to : DO,
            QO = IO < TO.length ? TO[IO].from : MO;
          for (let DO, MO, TO, IO = aO; IO < QO; IO++)
            if (MO = PD[DO = OO.charCodeAt(IO)])
              if (MO < 0) {
                for (let OO = uO - 3; OO >= 0; OO -= 3)
                  if (xD[OO + 1] == -MO) {
                    let DO = xD[OO + 2],
                      MO = 2 & DO ? SO : 4 & DO ? 1 & DO ? HO : SO : 0;
                    MO && (ZD[IO] = ZD[xD[OO]] = MO), uO = OO;
                    break
                  }
              } else {
                if (189 == xD.length) break;
                xD[uO++] = IO, xD[uO++] = DO, xD[uO++] = kO
              }
          else if (2 == (TO = ZD[IO]) || 1 == TO) {
            let OO = TO == SO;
            kO = OO ? 0 : 1;
            for (let DO = uO - 3; DO >= 0; DO -= 3) {
              let MO = xD[DO + 2];
              if (2 & MO) break;
              if (OO) xD[DO + 2] |= 2;
              else {
                if (4 & MO) break;
                xD[DO + 2] |= 4
              }
            }
          }
        }
      }(OO, SO, HO, TO, uO),
      function(OO, DO, MO, TO) {
        for (let SO = 0, HO = TO; SO <= MO.length; SO++) {
          let IO = SO ? MO[SO - 1].to : OO,
            uO = SO < MO.length ? MO[SO].from : DO;
          for (let kO = IO; kO < uO;) {
            let IO = ZD[kO];
            if (256 == IO) {
              let IO = kO + 1;
              for (;;)
                if (IO == uO) {
                  if (SO == MO.length) break;
                  IO = MO[SO++].to, uO = SO < MO.length ? MO[SO].from : DO
                } else {
                  if (256 != ZD[IO]) break;
                  IO++
                } let aO = 1 == HO,
                QO = aO == (1 == (IO < DO ? ZD[IO] : TO)) ? aO ? 1 : 2 : TO;
              for (let DO = IO, TO = SO, HO = TO ? MO[TO - 1].to : OO; DO > kO;) DO == HO && (DO = MO[--TO].from, HO = TO ? MO[TO - 1].to : OO), ZD[--DO] = QO;
              kO = IO
            } else HO = IO, kO++
          }
        }
      }(SO, HO, TO, uO), KD(OO, SO, HO, DO, MO, TO, IO)
    }

    function sD(OO, DO, MO) {
      if (!OO) return [new wD(0, 0, DO == LD ? 1 : 0)];
      if (DO == QD && !MO.length && !pD.test(OO)) return AD(OO.length);
      if (MO.length)
        for (; OO.length > ZD.length;) ZD[ZD.length] = 256;
      let TO = [],
        SO = DO == QD ? 0 : 1;
      return UD(OO, SO, SO, MO, 0, OO.length, TO), TO
    }

    function AD(OO) {
      return [new wD(0, OO, 0)]
    }
    let RD = "";

    function jD(OO, DO, MO, SO, HO) {
      var IO;
      let uO = SO.head - OO.from,
        kO = wD.find(DO, uO, null !== (IO = SO.bidiLevel) && void 0 !== IO ? IO : -1, SO.assoc),
        aO = DO[kO],
        QO = aO.side(HO, MO);
      if (uO == QO) {
        let OO = kO += HO ? 1 : -1;
        if (OO < 0 || OO >= DO.length) return null;
        aO = DO[kO = OO], uO = aO.side(!HO, MO), QO = aO.side(HO, MO)
      }
      let LO = (0, TO.U)(OO.text, uO, aO.forward(HO, MO));
      (LO < aO.from || LO > aO.to) && (LO = QO), RD = OO.text.slice(Math.min(uO, LO), Math.max(uO, LO));
      let gO = kO == (HO ? DO.length - 1 : 0) ? null : DO[kO + (HO ? 1 : -1)];
      return gO && LO == QO && gO.level + (HO ? 0 : 1) < aO.level ? TO.i.cursor(gO.side(!HO, MO) + OO.from, gO.forward(HO, MO) ? 1 : -1, gO.level) : TO.i.cursor(LO + OO.from, aO.forward(HO, MO) ? -1 : 1, aO.level)
    }

    function eD(OO, DO, MO) {
      for (let TO = DO; TO < MO; TO++) {
        let DO = XD(OO.charCodeAt(TO));
        if (1 == DO) return QD;
        if (2 == DO || 4 == DO) return LD
      }
      return QD
    }
    const yD = TO.l.define(),
      iD = TO.l.define(),
      YD = TO.l.define(),
      WD = TO.l.define(),
      fD = TO.l.define(),
      ND = TO.l.define(),
      lD = TO.l.define(),
      dD = TO.l.define(),
      qD = TO.l.define(),
      hD = TO.l.define({
        combine: OO => OO.some((OO => OO))
      }),
      rD = TO.l.define({
        combine: OO => OO.some((OO => OO))
      }),
      cD = TO.l.define();
    class JD {
      constructor(OO, DO, MO, TO, SO) {
        let HO = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.range = OO, this.y = DO, this.x = MO, this.yMargin = TO, this.xMargin = SO, this.isSnapshot = HO
      }
      map(OO) {
        return OO.empty ? this : new JD(this.range.map(OO), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
      clip(OO) {
        return this.range.to <= OO.doc.length ? this : new JD(TO.i.cursor(OO.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
    }
    const BD = TO.y.define({
        map: (OO, DO) => OO.map(DO)
      }),
      mD = TO.y.define();

    function FD(OO, DO, MO) {
      let TO = OO.facet(WD);
      TO.length ? TO[0](DO) : window.onerror && window.onerror(String(DO), MO, void 0, void 0, DO) || (MO ? console.error(MO + ":", DO) : console.error(DO))
    }
    const tD = TO.l.define({
      combine: OO => !OO.length || OO[0]
    });
    let oD = 0;
    const vD = TO.l.define({
      combine: OO => OO.filter(((DO, MO) => {
        for (let TO = 0; TO < MO; TO++)
          if (OO[TO].plugin == DO.plugin) return !1;
        return !0
      }))
    });
    class VD {
      constructor(OO, DO, MO, TO, SO) {
        this.id = OO, this.create = DO, this.domEventHandlers = MO, this.domEventObservers = TO, this.baseExtensions = SO(this), this.extension = this.baseExtensions.concat(vD.of({
          plugin: this,
          arg: void 0
        }))
      }
      of(OO) {
        return this.baseExtensions.concat(vD.of({
          plugin: this,
          arg: OO
        }))
      }
      static define(OO, DO) {
        const {
          eventHandlers: MO,
          eventObservers: TO,
          provide: SO,
          eS: HO
        } = DO || {};
        return new VD(oD++, OO, MO, TO, (OO => {
          let DO = [];
          return HO && DO.push(OM.of((DO => {
            let MO = DO.plugin(OO);
            return MO ? HO(MO) : YO.none
          }))), SO && DO.push(SO(OO)), DO
        }))
      }
      static fromClass(OO, DO) {
        return VD.define(((DO, MO) => new OO(DO, MO)), DO)
      }
    }
    class bD {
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
            } catch (DO) {
              if (FD(OO.state, DO, "CodeMirror plugin crashed"), this.value.destroy) try {
                this.value.destroy()
              } catch (MO) {}
              this.deactivate()
            }
          }
        } else if (this.spec) try {
          this.value = this.spec.plugin.create(OO, this.spec.arg)
        } catch (DO) {
          FD(OO.state, DO, "CodeMirror plugin crashed"), this.deactivate()
        }
        return this
      }
      destroy(OO) {
        var DO;
        if (null === (DO = this.value) || void 0 === DO ? void 0 : DO.destroy) try {
          this.value.destroy()
        } catch (MO) {
          FD(OO.state, MO, "CodeMirror plugin crashed")
        }
      }
      deactivate() {
        this.spec = this.value = null
      }
    }
    const GD = TO.l.define(),
      nD = TO.l.define(),
      OM = TO.l.define(),
      DM = TO.l.define(),
      MM = TO.l.define(),
      TM = TO.l.define(),
      SM = TO.l.define();

    function HM(OO, DO) {
      let MO = OO.state.facet(SM);
      if (!MO.length) return MO;
      let SO = MO.map((DO => DO instanceof Function ? DO(OO) : DO)),
        HO = [];
      return TO.u.spans(SO, DO.from, DO.to, {
        point() {},
        span(OO, MO, TO, SO) {
          let IO = OO - DO.from,
            uO = MO - DO.from,
            kO = HO;
          for (let HO = TO.length - 1; HO >= 0; HO--, SO--) {
            let OO, MO = TO[HO].spec.bidiIsolate;
            if (null == MO && (MO = eD(DO.text, IO, uO)), SO > 0 && kO.length && (OO = kO[kO.length - 1]).to == IO && OO.direction == MO) OO.to = uO, kO = OO.inner;
            else {
              let OO = {
                from: IO,
                to: uO,
                direction: MO,
                inner: []
              };
              kO.push(OO), kO = OO.inner
            }
          }
        }
      }), HO
    }
    const IM = TO.l.define();

    function uM(OO) {
      let DO = 0,
        MO = 0,
        TO = 0,
        SO = 0;
      for (let HO of OO.state.facet(IM)) {
        let IO = HO(OO);
        IO && (null != IO.left && (DO = Math.max(DO, IO.left)), null != IO.right && (MO = Math.max(MO, IO.right)), null != IO.top && (TO = Math.max(TO, IO.top)), null != IO.bottom && (SO = Math.max(SO, IO.bottom)))
      }
      return {
        left: DO,
        right: MO,
        top: TO,
        bottom: SO
      }
    }
    const kM = TO.l.define();
    class aM {
      constructor(OO, DO, MO, TO) {
        this.fromA = OO, this.toA = DO, this.fromB = MO, this.toB = TO
      }
      join(OO) {
        return new aM(Math.min(this.fromA, OO.fromA), Math.max(this.toA, OO.toA), Math.min(this.fromB, OO.fromB), Math.max(this.toB, OO.toB))
      }
      addToSet(OO) {
        let DO = OO.length,
          MO = this;
        for (; DO > 0; DO--) {
          let TO = OO[DO - 1];
          if (!(TO.fromA > MO.toA)) {
            if (TO.toA < MO.fromA) break;
            MO = MO.join(TO), OO.splice(DO - 1, 1)
          }
        }
        return OO.splice(DO, 0, MO), OO
      }
      static extendWithRanges(OO, DO) {
        if (0 == DO.length) return OO;
        let MO = [];
        for (let TO = 0, SO = 0, HO = 0;;) {
          let IO = TO < OO.length ? OO[TO].fromB : 1e9,
            uO = SO < DO.length ? DO[SO] : 1e9,
            kO = Math.min(IO, uO);
          if (1e9 == kO) break;
          let aO = kO + HO,
            QO = kO,
            LO = aO;
          for (;;)
            if (SO < DO.length && DO[SO] <= QO) {
              let MO = DO[SO + 1];
              SO += 2, QO = Math.max(QO, MO);
              for (let DO = TO; DO < OO.length && OO[DO].fromB <= QO; DO++) HO = OO[DO].toA - OO[DO].toB;
              LO = Math.max(LO, MO + HO)
            } else {
              if (!(TO < OO.length && OO[TO].fromB <= QO)) break;
              {
                let DO = OO[TO++];
                QO = Math.max(QO, DO.toB), LO = Math.max(LO, DO.toA), HO = DO.toA - DO.toB
              }
            } MO.push(new aM(aO, LO, kO, QO))
        }
        return MO
      }
    }
    class QM {
      constructor(OO, DO, MO) {
        this.view = OO, this.state = DO, this.transactions = MO, this.flags = 0, this.startState = OO.state, this.changes = TO.ChangeSet.empty(this.startState.doc.length);
        for (let TO of MO) this.changes = this.changes.compose(TO.changes);
        let SO = [];
        this.changes.iterChangedRanges(((OO, DO, MO, TO) => SO.push(new aM(OO, DO, MO, TO)))), this.changedRanges = SO
      }
      static create(OO, DO, MO) {
        return new QM(OO, DO, MO)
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
    const LM = [];
    class gM {
      constructor(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.dom = OO, this.length = DO, this.flags = MO, this.parent = null, OO.cmTile = this
      }
      get breakAfter() {
        return 1 & this.flags
      }
      get children() {
        return LM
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
          OO && function(OO, DO) {
            for (let MO = OO.attributes.length - 1; MO >= 0; MO--) {
              let TO = OO.attributes[MO].name;
              null == DO[TO] && OO.removeAttribute(TO)
            }
            for (let MO in DO) {
              let TO = DO[MO];
              "style" == MO ? OO.style.cssText = TO : OO.getAttribute(MO) != TO && OO.setAttribute(MO, TO)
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
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.posAtStart;
        for (let MO of this.children) {
          if (MO == OO) return DO;
          DO += MO.length + MO.breakAfter
        }
        throw new RangeError("Invalid child in posBefore")
      }
      posAfter(OO) {
        return this.posBefore(OO) + OO.length
      }
      covers(OO) {
        return !0
      }
      coordsIn(OO, DO) {
        return null
      }
      domPosFor(OO, DO) {
        let MO = mO(this.dom),
          TO = this.length ? OO > 0 : DO > 0;
        return new kD(this.parent.dom, MO + (TO ? 1 : 0), 0 == OO || OO == this.length)
      }
      markDirty(OO) {
        this.flags &= -3, OO && (this.flags |= 4), this.parent && 2 & this.parent.flags && this.parent.markDirty(!1)
      }
      get overrideDOMText() {
        return null
      }
      get root() {
        for (let OO = this; OO; OO = OO.parent)
          if (OO instanceof PM) return OO;
        return null
      }
      static get(OO) {
        return OO.cmTile
      }
    }
    class zM extends gM {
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
        let DO, MO = this.dom,
          TO = null,
          SO = (null === OO || void 0 === OO ? void 0 : OO.node) == MO ? OO : null,
          HO = 0;
        for (let IO of this.children) {
          if (IO.sync(OO), HO += IO.length + IO.breakAfter, DO = TO ? TO.nextSibling : MO.firstChild, SO && DO != IO.dom && (SO.written = !0), IO.dom.parentNode == MO)
            for (; DO && DO != IO.dom;) DO = EM(DO);
          else MO.insertBefore(IO.dom, DO);
          TO = IO.dom
        }
        for (DO = TO ? TO.nextSibling : MO.firstChild, SO && DO && (SO.written = !0); DO;) DO = EM(DO);
        this.length = HO
      }
    }

    function EM(OO) {
      let DO = OO.nextSibling;
      return OO.parentNode.removeChild(OO), DO
    }
    class PM extends zM {
      constructor(OO, DO) {
        super(DO), this.view = OO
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
          let DO = gM.get(OO);
          if (DO && this.owns(DO)) return DO;
          OO = OO.parentNode
        }
      }
      blockTiles(OO) {
        for (let DO = [], MO = this, TO = 0, SO = 0;;)
          if (TO == MO.children.length) {
            if (!DO.length) return;
            MO = MO.parent, MO.breakAfter && SO++, TO = DO.pop()
          } else {
            let HO = MO.children[TO++];
            if (HO instanceof xM) DO.push(TO), MO = HO, TO = 0;
            else {
              let DO = SO + HO.length,
                MO = OO(HO, SO);
              if (void 0 !== MO) return MO;
              SO = DO + HO.breakAfter
            }
          }
      }
      resolveBlock(OO, DO) {
        let MO, TO, SO = -1,
          HO = -1;
        if (this.blockTiles(((IO, uO) => {
            let kO = uO + IO.length;
            if (OO >= uO && OO <= kO) {
              if (IO.isWidget() && DO >= -1 && DO <= 1) {
                if (32 & IO.flags) return !0;
                16 & IO.flags && (MO = void 0)
              }(uO < OO || OO == kO && (DO < -1 ? IO.length : IO.covers(1))) && (!MO || !IO.isWidget() && MO.isWidget()) && (MO = IO, SO = OO - uO), (kO > OO || OO == uO && (DO > 1 ? IO.length : IO.covers(-1))) && (!TO || !IO.isWidget() && TO.isWidget()) && (TO = IO, HO = OO - uO)
            }
          })), !MO && !TO) throw new Error("No tile at position " + OO);
        return MO && DO < 0 || !TO ? {
          tile: MO,
          offset: SO
        } : {
          tile: TO,
          offset: HO
        }
      }
    }
    class xM extends zM {
      constructor(OO, DO) {
        super(OO), this.wrapper = DO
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
      static of (OO, DO) {
        let MO = new xM(DO || document.createElement(OO.tagName), OO);
        return DO || (MO.flags |= 4), MO
      }
    }
    class XM extends zM {
      constructor(OO, DO) {
        super(OO), this.attrs = DO
      }
      isLine() {
        return !0
      }
      static start(OO, DO, MO) {
        let TO = new XM(DO || document.createElement("div"), OO);
        return DO && MO || (TO.flags |= 4), TO
      }
      get domAttrs() {
        return this.attrs
      }
      resolveInline(OO, DO, MO) {
        let TO = null,
          SO = -1,
          HO = null,
          IO = -1;
        ! function OO(uO, kO) {
          for (let aO = 0, QO = 0; aO < uO.children.length && QO <= kO; aO++) {
            let LO = uO.children[aO],
              gO = QO + LO.length;
            gO >= kO && (LO.isComposite() ? OO(LO, kO - QO) : (!HO || HO.isHidden && (DO > 0 || MO && pM(HO, LO))) && (gO > kO || 32 & LO.flags) ? (HO = LO, IO = kO - QO) : (QO < kO || 16 & LO.flags && !LO.isHidden) && (TO = LO, SO = kO - QO)), QO = gO
          }
        }(this, OO);
        let uO = (DO < 0 ? TO : HO) || TO || HO;
        return uO ? {
          tile: uO,
          offset: uO == TO ? SO : IO
        } : null
      }
      coordsIn(OO, DO) {
        let MO = this.resolveInline(OO, DO, !0);
        return MO ? MO.tile.coordsIn(Math.max(0, MO.offset), DO) : function(OO) {
          let DO = OO.dom.lastChild;
          if (!DO) return OO.dom.getBoundingClientRect();
          let MO = JO(DO);
          return MO[MO.length - 1] || null
        }(this)
      }
      domIn(OO, DO) {
        let MO = this.resolveInline(OO, DO);
        if (MO) {
          let {
            tile: OO,
            offset: TO
          } = MO;
          if (this.dom.contains(OO.dom)) return OO.isText() ? new kD(OO.dom, Math.min(OO.dom.nodeValue.length, TO)) : OO.domPosFor(TO, 16 & OO.flags ? 1 : 32 & OO.flags ? -1 : DO);
          let SO = MO.tile.parent,
            HO = !1;
          for (let DO of SO.children) {
            if (HO) return new kD(DO.dom, 0);
            DO == MO.tile && (HO = !0)
          }
        }
        return new kD(this.dom, 0)
      }
    }

    function pM(OO, DO) {
      let MO = OO.coordsIn(0, 1),
        TO = DO.coordsIn(0, 1);
      return MO && TO && TO.top < MO.bottom
    }
    class wM extends zM {
      constructor(OO, DO) {
        super(OO), this.mark = DO
      }
      get domAttrs() {
        return this.mark.attrs
      }
      static of (OO, DO) {
        let MO = new wM(DO || document.createElement(OO.tagName), OO);
        return DO || (MO.flags |= 4), MO
      }
    }
    class CM extends gM {
      constructor(OO, DO) {
        super(OO, DO.length), this.text = DO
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
      coordsIn(OO, DO) {
        let MO = this.dom.nodeValue.length;
        OO > MO && (OO = MO);
        let TO = OO,
          SO = OO,
          HO = 0;
        0 == OO && DO < 0 || OO == MO && DO >= 0 ? UO.chrome || UO.gecko || (OO ? (TO--, HO = 1) : SO < MO && (SO++, HO = -1)) : DO < 0 ? TO-- : SO < MO && SO++;
        let IO = TD(this.dom, TO, SO).getClientRects();
        if (!IO.length) return null;
        let uO = IO[(HO ? HO < 0 : DO >= 0) ? 0 : IO.length - 1];
        return UO.safari && !HO && 0 == uO.width && (uO = Array.prototype.find.call(IO, (OO => OO.width)) || uO), HO ? vO(uO, HO < 0) : uO || null
      }
      static of (OO, DO) {
        let MO = new CM(DO || document.createTextNode(OO), OO);
        return DO || (MO.flags |= 2), MO
      }
    }
    class ZM extends gM {
      constructor(OO, DO, MO, TO) {
        super(OO, DO, TO), this.widget = MO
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
      coordsIn(OO, DO) {
        return this.coordsInWidget(OO, DO, !1)
      }
      coordsInWidget(OO, DO, MO) {
        let TO = this.widget.coordsAt(this.dom, OO, DO);
        if (TO) return TO;
        if (MO) return vO(this.dom.getBoundingClientRect(), this.length ? 0 == OO : DO <= 0);
        {
          let DO = this.dom.getClientRects(),
            MO = null;
          if (!DO.length) return null;
          let TO = !!(16 & this.flags) || !(32 & this.flags) && OO > 0;
          for (let SO = TO ? DO.length - 1 : 0; MO = DO[SO], !(OO > 0 ? 0 == SO : SO == DO.length - 1 || MO.top < MO.bottom); SO += TO ? -1 : 1);
          return vO(MO, !TO)
        }
      }
      get overrideDOMText() {
        if (!this.length) return TO.B.empty;
        let {
          root: OO
        } = this;
        if (!OO) return TO.B.empty;
        let DO = this.posAtStart;
        return OO.view.state.doc.slice(DO, DO + this.length)
      }
      destroy() {
        super.destroy(), this.widget.destroy(this.dom)
      }
      static of (OO, DO, MO, TO, SO) {
        return SO || (SO = OO.toDOM(DO), OO.editable || (SO.contentEditable = "false")), new ZM(SO, MO, OO, TO)
      }
    }
    class KM extends gM {
      constructor(OO) {
        let DO = document.createElement("img");
        DO.className = "cm-widgetBuffer", DO.setAttribute("aria-hidden", "true"), super(DO, 0, OO)
      }
      get isHidden() {
        return !0
      }
      get overrideDOMText() {
        return TO.B.empty
      }
      coordsIn(OO) {
        return this.dom.getBoundingClientRect()
      }
    }
    class UM {
      constructor(OO) {
        this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = OO
      }
      advance(OO, DO, MO) {
        let {
          tile: TO,
          index: SO,
          beforeBreak: HO,
          parents: IO
        } = this;
        for (; OO || DO > 0;)
          if (TO.isComposite())
            if (HO) {
              if (!OO) break;
              MO && MO.break(), OO--, HO = !1
            } else if (SO == TO.children.length) {
          if (!OO && !IO.length) break;
          MO && MO.leave(TO), HO = !!TO.breakAfter, ({
            tile: TO,
            index: SO
          } = IO.pop()), SO++
        } else {
          let uO = TO.children[SO],
            kO = uO.breakAfter;
          !(DO > 0 ? uO.length <= OO : uO.length < OO) || MO && !1 === MO.skip(uO, 0, uO.length) && uO.isComposite ? (IO.push({
            tile: TO,
            index: SO
          }), TO = uO, SO = 0, MO && uO.isComposite() && MO.enter(uO)) : (HO = !!kO, SO++, OO -= uO.length)
        } else if (SO == TO.length) HO = !!TO.breakAfter, ({
          tile: TO,
          index: SO
        } = IO.pop()), SO++;
        else {
          if (!OO) break;
          {
            let DO = Math.min(OO, TO.length - SO);
            MO && MO.skip(TO, SO, SO + DO), OO -= DO, SO += DO
          }
        }
        return this.tile = TO, this.index = SO, this.beforeBreak = HO, this
      }
      get root() {
        return this.parents.length ? this.parents[0].tile : this.tile
      }
    }
    class sM {
      constructor(OO, DO, MO, TO) {
        this.from = OO, this.to = DO, this.wrapper = MO, this.rank = TO
      }
    }
    class AM {
      constructor(OO, DO, MO) {
        this.cache = OO, this.root = DO, this.blockWrappers = MO, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0
      }
      addText(OO, DO, MO, TO) {
        var SO;
        this.flushBuffer();
        let HO = this.ensureMarks(DO, MO),
          IO = HO.lastChild;
        if (IO && IO.isText() && !(8 & IO.flags) && IO.length + OO.length < 512) {
          this.cache.reused.set(IO, 2), (HO.children[HO.children.length - 1] = new CM(IO.dom, IO.text + OO)).parent = HO
        } else HO.append(TO || CM.of(OO, null === (SO = this.cache.find(CM)) || void 0 === SO ? void 0 : SO.dom));
        this.pos += OO.length, this.afterWidget = null
      }
      addComposition(OO, DO) {
        let MO = this.curLine;
        MO.dom != DO.line.dom && (MO.setDOM(this.cache.reused.has(DO.line) ? WM(DO.line.dom) : DO.line.dom), this.cache.reused.set(DO.line, 2));
        let TO = MO;
        for (let IO = DO.marks.length - 1; IO >= 0; IO--) {
          let OO = DO.marks[IO],
            MO = TO.lastChild;
          if (MO instanceof wM && MO.mark.eq(OO.mark)) MO.dom != OO.dom && MO.setDOM(WM(OO.dom)), TO = MO;
          else {
            if (this.cache.reused.get(OO)) {
              let DO = gM.get(OO.dom);
              DO && DO.setDOM(WM(OO.dom))
            }
            let DO = wM.of(OO.mark, OO.dom);
            TO.append(DO), TO = DO
          }
          this.cache.reused.set(OO, 2)
        }
        let SO = gM.get(OO.text);
        SO && this.cache.reused.set(SO, 2);
        let HO = new CM(OO.text, OO.text.nodeValue);
        HO.flags |= 8, TO.append(HO)
      }
      addInlineWidget(OO, DO, MO) {
        let TO = this.afterWidget && 48 & OO.flags && (48 & this.afterWidget.flags) == (48 & OO.flags);
        TO || this.flushBuffer();
        let SO = this.ensureMarks(DO, MO);
        TO || 16 & OO.flags || SO.append(this.getBuffer(1)), SO.append(OO), this.pos += OO.length, this.afterWidget = OO
      }
      addMark(OO, DO, MO) {
        this.flushBuffer(), this.ensureMarks(DO, MO).append(OO), this.pos += OO.length, this.afterWidget = null
      }
      addBlockWidget(OO) {
        this.getBlockPos().append(OO), this.pos += OO.length, this.lastBlock = OO, this.endLine()
      }
      continueWidget(OO) {
        (this.afterWidget || this.lastBlock).length += OO, this.pos += OO
      }
      addLineStart(OO, DO) {
        var MO;
        OO || (OO = YM);
        let TO = XM.start(OO, DO || (null === (MO = this.cache.find(XM)) || void 0 === MO ? void 0 : MO.dom), !!DO);
        this.getBlockPos().append(this.lastBlock = this.curLine = TO)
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
      ensureMarks(OO, DO) {
        var MO;
        let TO = this.curLine;
        for (let SO = OO.length - 1; SO >= 0; SO--) {
          let HO, IO = OO[SO];
          if (DO > 0 && (HO = TO.lastChild) && HO instanceof wM && HO.mark.eq(IO)) TO = HO, DO--;
          else {
            let OO = wM.of(IO, null === (MO = this.cache.find(wM, (OO => OO.mark.eq(IO)))) || void 0 === MO ? void 0 : MO.dom);
            TO.append(OO), TO = OO, DO = 0
          }
        }
        return TO
      }
      endLine() {
        if (this.curLine) {
          this.flushBuffer();
          let OO = this.curLine.lastChild;
          OO && iM(this.curLine, !1) && ("BR" == OO.dom.nodeName || !OO.isWidget() || UO.ios && iM(this.curLine, !0)) || this.curLine.append(this.cache.findWidget(NM, 0, 32) || new ZM(NM.toDOM(), 0, NM, 32)), this.curLine = this.afterWidget = null
        }
      }
      updateBlockWrappers() {
        this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0);
        for (let OO = this.wrappers.length - 1; OO >= 0; OO--) this.wrappers[OO].to < this.pos && this.wrappers.splice(OO, 1);
        for (let OO = this.blockWrappers; OO.value && OO.from <= this.pos; OO.next())
          if (OO.to >= this.pos) {
            let DO = new sM(OO.from, OO.to, OO.value, OO.rank),
              MO = this.wrappers.length;
            for (; MO > 0 && (this.wrappers[MO - 1].rank - DO.rank || this.wrappers[MO - 1].to - DO.to) < 0;) MO--;
            this.wrappers.splice(MO, 0, DO)
          } this.wrapperPos = this.pos
      }
      getBlockPos() {
        var OO;
        this.updateBlockWrappers();
        let DO = this.root;
        for (let MO of this.wrappers) {
          let TO = DO.lastChild;
          if (MO.from < this.pos && TO instanceof xM && TO.wrapper.eq(MO.wrapper)) DO = TO;
          else {
            let TO = xM.of(MO.wrapper, null === (OO = this.cache.find(xM, (OO => OO.wrapper.eq(MO.wrapper)))) || void 0 === OO ? void 0 : OO.dom);
            DO.append(TO), DO = TO
          }
        }
        return DO
      }
      blockPosCovered() {
        let OO = this.lastBlock;
        return null != OO && !OO.breakAfter && (!OO.isWidget() || (160 & OO.flags) > 0)
      }
      getBuffer(OO) {
        let DO = 2 | (OO < 0 ? 16 : 32),
          MO = this.cache.find(KM, void 0, 1);
        return MO && (MO.flags = DO), MO || new KM(DO)
      }
      flushBuffer() {
        !this.afterWidget || 32 & this.afterWidget.flags || (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null)
      }
    }
    class RM {
      constructor(OO) {
        this.skipCount = 0, this.text = "", this.textOff = 0, this.cursor = OO.iter()
      }
      skip(OO) {
        this.textOff + OO <= this.text.length ? this.textOff += OO : (this.skipCount += OO - (this.text.length - this.textOff), this.text = "", this.textOff = 0)
      }
      next(OO) {
        if (this.textOff == this.text.length) {
          let {
            value: DO,
            lineBreak: MO,
            done: TO
          } = this.cursor.next(this.skipCount);
          if (this.skipCount = 0, TO) throw new Error("Ran out of text content when drawing inline views");
          this.text = DO;
          let SO = this.textOff = Math.min(OO, DO.length);
          return MO ? null : DO.slice(0, SO)
        }
        let DO = Math.min(this.text.length, this.textOff + OO),
          MO = this.text.slice(this.textOff, DO);
        return this.textOff = DO, MO
      }
    }
    const jM = [ZM, XM, CM, wM, KM, xM, PM];
    for (let iI = 0; iI < jM.length; iI++) jM[iI].bucket = iI;
    class eM {
      constructor(OO) {
        this.view = OO, this.buckets = jM.map((() => [])), this.index = jM.map((() => 0)), this.reused = new Map
      }
      add(OO) {
        let DO = OO.constructor.bucket,
          MO = this.buckets[DO];
        MO.length < 6 ? MO.push(OO) : MO[this.index[DO] = (this.index[DO] + 1) % 6] = OO
      }
      find(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
          TO = OO.bucket,
          SO = this.buckets[TO],
          HO = this.index[TO];
        for (let IO = SO.length - 1; IO >= 0; IO--) {
          let OO = (IO + HO) % SO.length,
            uO = SO[OO];
          if ((!DO || DO(uO)) && !this.reused.has(uO)) return SO.splice(OO, 1), OO < HO && this.index[TO]--, this.reused.set(uO, MO), uO
        }
        return null
      }
      findWidget(OO, DO, MO) {
        let TO = this.buckets[0];
        if (TO.length)
          for (let SO = 0, HO = 0;; SO++) {
            if (SO == TO.length) {
              if (HO) return null;
              HO = 1, SO = 0
            }
            let IO = TO[SO];
            if (!this.reused.has(IO) && (0 == HO ? IO.widget.compare(OO) : IO.widget.constructor == OO.constructor && OO.updateDOM(IO.dom, this.view, IO.widget))) return TO.splice(SO, 1), SO < this.index[0] && this.index[0]--, IO.widget == OO && IO.length == DO && (497 & IO.flags) == MO ? (this.reused.set(IO, 1), IO) : (this.reused.set(IO, 2), new ZM(IO.dom, DO, OO, -498 & IO.flags | MO))
          }
      }
      reuse(OO) {
        return this.reused.set(OO, 1), OO
      }
      maybeReuse(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        if (!this.reused.has(OO)) return this.reused.set(OO, DO), OO.dom
      }
      clear() {
        for (let OO = 0; OO < this.buckets.length; OO++) this.buckets[OO].length = this.index[OO] = 0
      }
    }
    class yM {
      constructor(OO, DO, MO, SO, HO) {
        this.view = OO, this.eS = SO, this.disallowBlockEffectsFor = HO, this.openWidget = !1, this.openMarks = 0, this.cache = new eM(OO), this.text = new RM(OO.state.doc), this.builder = new AM(this.cache, new PM(OO, OO.contentDOM), TO.u.iter(MO)), this.cache.reused.set(DO, 2), this.old = new UM(DO), this.reuseWalker = {
          skip: (OO, DO, MO) => {
            if (this.cache.add(OO), OO.isComposite()) return !1
          },
          enter: OO => this.cache.add(OO),
          leave: () => {},
          break: () => {}
        }
      }
      run(OO, DO) {
        let MO = DO && this.getCompositionContext(DO.text);
        for (let TO = 0, SO = 0, HO = 0;;) {
          let IO = HO < OO.length ? OO[HO++] : null,
            uO = IO ? IO.fromA : this.old.root.length;
          if (uO > TO) {
            let OO = uO - TO;
            this.preserve(OO, !HO, !IO), TO = uO, SO += OO
          }
          if (!IO) break;
          DO && IO.fromA <= DO.range.fromA && IO.toA >= DO.range.toA ? (this.forward(IO.fromA, DO.range.fromA, DO.range.fromA < DO.range.toA ? 1 : -1), this.emit(SO, DO.range.fromB), this.cache.clear(), this.builder.addComposition(DO, MO), this.text.skip(DO.range.toB - DO.range.fromB), this.forward(DO.range.fromA, IO.toA), this.emit(DO.range.toB, IO.toB)) : (this.forward(IO.fromA, IO.toA), this.emit(SO, IO.toB)), SO = IO.toB, TO = IO.toA
        }
        return this.builder.curLine && this.builder.endLine(), this.builder.root
      }
      preserve(OO, DO, MO) {
        let TO = function(OO) {
            let DO = [];
            for (let MO = OO.parents.length; MO > 1; MO--) {
              let TO = MO == OO.parents.length ? OO.tile : OO.parents[MO].tile;
              TO instanceof wM && DO.push(TO.mark)
            }
            return DO
          }(this.old),
          SO = this.openMarks;
        this.old.advance(OO, MO ? 1 : -1, {
          skip: (OO, DO, MO) => {
            if (OO.isWidget())
              if (this.openWidget) this.builder.continueWidget(MO - DO);
              else {
                let HO = MO > 0 || DO < OO.length ? ZM.of(OO.widget, this.view, MO - DO, 496 & OO.flags, this.cache.maybeReuse(OO)) : this.cache.reuse(OO);
                256 & HO.flags ? (HO.flags &= -2, this.builder.addBlockWidget(HO)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(HO, TO, SO), SO = TO.length)
              }
            else if (OO.isText()) this.builder.ensureLine(null), DO || MO != OO.length || this.cache.reused.has(OO) ? (this.cache.add(OO), this.builder.addText(OO.text.slice(DO, MO), TO, SO)) : this.builder.addText(OO.text, TO, SO, this.cache.reuse(OO)), SO = TO.length;
            else if (OO.isLine()) OO.flags &= -2, this.cache.reused.set(OO, 1), this.builder.addLine(OO);
            else if (OO instanceof KM) this.cache.add(OO);
            else {
              if (!(OO instanceof wM)) return !1;
              this.builder.ensureLine(null), this.builder.addMark(OO, TO, SO), this.cache.reused.set(OO, 1), SO = TO.length
            }
            this.openWidget = !1
          },
          enter: OO => {
            OO.isLine() ? this.builder.addLineStart(OO.attrs, this.cache.maybeReuse(OO)) : (this.cache.add(OO), OO instanceof wM && TO.unshift(OO.mark)), this.openWidget = !1
          },
          leave: OO => {
            OO.isLine() ? TO.length && (TO.length = SO = 0) : OO instanceof wM && (TO.shift(), SO = Math.min(SO, TO.length))
          },
          break: () => {
            this.builder.addBreak(), this.openWidget = !1
          }
        }), this.text.skip(OO)
      }
      emit(OO, DO) {
        let MO = null,
          SO = this.builder,
          HO = 0,
          IO = TO.u.spans(this.eS, OO, DO, {
            point: (OO, DO, TO, IO, uO, kO) => {
              if (TO instanceof NO) {
                if (this.disallowBlockEffectsFor[kO]) {
                  if (TO.block) throw new RangeError("Block decorations may not be specified via plugins");
                  if (DO > this.view.state.doc.lineAt(OO).to) throw new RangeError("Decorations that replace line breaks may not be specified via plugins")
                }
                if (HO = IO.length, uO > IO.length) SO.continueWidget(DO - OO);
                else {
                  let HO = TO.widget || (TO.block ? fM.block : fM.inline),
                    kO = function(OO) {
                      let DO = OO.isReplace ? (OO.startSide < 0 ? 64 : 0) | (OO.endSide > 0 ? 128 : 0) : OO.startSide > 0 ? 32 : 16;
                      OO.block && (DO |= 256);
                      return DO
                    }(TO),
                    aO = this.cache.findWidget(HO, DO - OO, kO) || ZM.of(HO, this.view, DO - OO, kO);
                  TO.block ? (TO.startSide > 0 && SO.addLineStartIfNotCovered(MO), SO.addBlockWidget(aO)) : (SO.ensureLine(MO), SO.addInlineWidget(aO, IO, uO))
                }
                MO = null
              } else MO = function(OO, DO) {
                let MO = DO.spec.attributes,
                  TO = DO.spec.class;
                if (!MO && !TO) return OO;
                OO || (OO = {
                  class: "cm-line"
                });
                MO && sO(MO, OO);
                TO && (OO.class += " " + TO);
                return OO
              }(MO, TO);
              DO > OO && this.text.skip(DO - OO)
            },
            span: (OO, DO, TO, HO) => {
              for (let IO = OO; IO < DO;) {
                let uO = this.text.next(Math.min(512, DO - IO));
                null == uO ? (SO.addLineStartIfNotCovered(MO), SO.addBreak(), IO++) : (SO.ensureLine(MO), SO.addText(uO, TO, IO == OO ? HO : TO.length), IO += uO.length), MO = null
              }
            }
          });
        SO.addLineStartIfNotCovered(MO), this.openWidget = IO > HO, this.openMarks = IO
      }
      forward(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        DO - OO <= 10 ? this.old.advance(DO - OO, MO, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(DO - OO - 10, -1), this.old.advance(5, MO, this.reuseWalker))
      }
      getCompositionContext(OO) {
        let DO = [],
          MO = null;
        for (let TO = OO.parentNode;; TO = TO.parentNode) {
          let OO = gM.get(TO);
          if (TO == this.view.contentDOM) break;
          OO instanceof wM ? DO.push(OO) : (null === OO || void 0 === OO ? void 0 : OO.isLine()) ? MO = OO : OO instanceof xM || ("DIV" != TO.nodeName || MO || TO == this.view.contentDOM ? MO || DO.push(wM.of(new WO({
            tagName: TO.nodeName.toLowerCase(),
            attributes: eO(TO)
          }), TO)) : MO = new XM(TO, YM))
        }
        return {
          line: MO,
          marks: DO
        }
      }
    }

    function iM(OO, DO) {
      let MO = OO => {
        for (let TO of OO.children)
          if ((DO ? TO.isText() : TO.length) || MO(TO)) return !0;
        return !1
      };
      return MO(OO)
    }
    const YM = {
      class: "cm-line"
    };

    function WM(OO) {
      let DO = gM.get(OO);
      return DO && DO.setDOM(OO.cloneNode()), OO
    }
    class fM extends yO {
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
    fM.inline = new fM("span"), fM.block = new fM("div");
    const NM = new class extends yO {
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
    class lM {
      constructor(OO) {
        this.view = OO, this.eS = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = YO.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidthTo = 0, this.impreciseAnchor = null, this.impreciseHead = null, this.forceSelection = !1, this.lastUpdate = Date.now(), this.updateDeco(), this.tile = new PM(OO, OO.contentDOM), this.updateInner([new aM(0, 0, 0, OO.state.doc.length)], null)
      }
      update(OO) {
        var DO;
        let MO = OO.changedRanges;
        this.minWidth > 0 && MO.length && (MO.every((OO => {
          let {
            fromA: DO,
            toA: MO
          } = OO;
          return MO < this.minWidthFrom || DO > this.minWidthTo
        })) ? (this.minWidthFrom = OO.changes.mapPos(this.minWidthFrom, 1), this.minWidthTo = OO.changes.mapPos(this.minWidthTo, 1)) : this.minWidth = this.minWidthFrom = this.minWidthTo = 0), this.updateEditContextFormatting(OO);
        let SO = -1;
        this.view.inputState.composing >= 0 && !this.view.observer.editContext && ((null === (DO = this.domChanged) || void 0 === DO ? void 0 : DO.newSel) ? SO = this.domChanged.newSel.head : function(OO, DO) {
          let MO = !1;
          DO && OO.iterChangedRanges(((OO, TO) => {
            OO < DO.to && TO > DO.from && (MO = !0)
          }));
          return MO
        }(OO.changes, this.hasComposition) || OO.selectionSet || (SO = OO.state.selection.main.head));
        let HO = SO > -1 ? function(OO, DO, MO) {
          let TO = qM(OO, MO);
          if (!TO) return null;
          let {
            node: SO,
            from: HO,
            to: IO
          } = TO, uO = SO.nodeValue;
          if (/[\n\r]/.test(uO)) return null;
          if (OO.state.doc.sliceString(TO.from, TO.to) != uO) return null;
          let kO = DO.invertedDesc;
          return {
            range: new aM(kO.mapPos(HO), kO.mapPos(IO), HO, IO),
            text: SO
          }
        }(this.view, OO.changes, SO) : null;
        if (this.domChanged = null, this.hasComposition) {
          let {
            from: DO,
            to: TO
          } = this.hasComposition;
          MO = new aM(DO, TO, OO.changes.mapPos(DO, -1), OO.changes.mapPos(TO, 1)).addToSet(MO.slice())
        }
        this.hasComposition = HO ? {
          from: HO.range.fromB,
          to: HO.range.toB
        } : null, (UO.ie || UO.chrome) && !HO && OO && OO.state.doc.lines != OO.startState.doc.lines && (this.forceSelection = !0);
        let IO = this.eS,
          uO = this.blockWrappers;
        this.updateDeco();
        let kO = function(OO, DO, MO) {
          let SO = new hM;
          return TO.u.compare(OO, DO, MO, SO), SO.changes
        }(IO, this.eS, OO.changes);
        kO.length && (MO = aM.extendWithRanges(MO, kO));
        let aO = function(OO, DO, MO) {
          let SO = new rM;
          return TO.u.compare(OO, DO, MO, SO), SO.changes
        }(uO, this.blockWrappers, OO.changes);
        return aO.length && (MO = aM.extendWithRanges(MO, aO)), HO && !MO.some((OO => OO.fromA <= HO.range.fromA && OO.toA >= HO.range.toA)) && (MO = HO.range.addToSet(MO.slice())), !(2 & this.tile.flags && 0 == MO.length) && (this.updateInner(MO, HO), OO.transactions.length && (this.lastUpdate = Date.now()), !0)
      }
      updateInner(OO, DO) {
        this.view.viewState.mustMeasureContent = !0;
        let {
          observer: MO
        } = this.view;
        MO.ignore((() => {
          if (DO || OO.length) {
            let MO = this.tile,
              TO = new yM(this.view, MO, this.blockWrappers, this.eS, this.dynamicDecorationMap);
            DO && gM.get(DO.text) && TO.cache.reused.set(gM.get(DO.text), 2), this.tile = TO.run(OO, DO), dM(MO, TO.cache.reused)
          }
          this.tile.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + "px", this.tile.dom.style.flexBasis = this.minWidth ? this.minWidth + "px" : "";
          let TO = UO.chrome || UO.ios ? {
            node: MO.selectionRange.focusNode,
            written: !1
          } : void 0;
          this.tile.sync(TO), !TO || !TO.written && MO.selectionRange.focusNode == TO.node && this.tile.dom.contains(TO.node) || (this.forceSelection = !0), this.tile.dom.style.height = ""
        }));
        let TO = [];
        if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length)
          for (let SO of this.tile.children) SO.isWidget() && SO.widget instanceof cM && TO.push(SO.dom);
        MO.updateGaps(TO)
      }
      updateEditContextFormatting(OO) {
        this.editContextFormatting = this.editContextFormatting.map(OO.changes);
        for (let DO of OO.transactions)
          for (let OO of DO.effects) OO.is(mD) && (this.editContextFormatting = OO.value)
      }
      updateSelection() {
        let OO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this.view.observer.selectionRange.focusNode || this.view.observer.readSelectionRange();
        let {
          dom: DO
        } = this.tile, MO = this.view.root.activeElement, TO = MO == DO, SO = !TO && !(this.view.state.facet(tD) || DO.tabIndex > -1) && cO(DO, this.view.observer.selectionRange) && !(MO && DO.contains(MO));
        if (!(TO || OO || SO)) return;
        let HO = this.forceSelection;
        this.forceSelection = !1;
        let IO, uO, kO = this.view.state.selection.main;
        if (kO.empty ? uO = IO = this.inlineDOMNearPos(kO.anchor, kO.assoc || 1) : (uO = this.inlineDOMNearPos(kO.head, kO.head == kO.from ? 1 : -1), IO = this.inlineDOMNearPos(kO.anchor, kO.anchor == kO.from ? 1 : -1)), UO.gecko && kO.empty && !this.hasComposition && (1 == (aO = IO).node.nodeType && aO.node.firstChild && (0 == aO.offset || "false" == aO.node.childNodes[aO.offset - 1].contentEditable) && (aO.offset == aO.node.childNodes.length || "false" == aO.node.childNodes[aO.offset].contentEditable))) {
          let OO = document.createTextNode("");
          this.view.observer.ignore((() => IO.node.insertBefore(OO, IO.node.childNodes[IO.offset] || null))), IO = uO = new kD(OO, 0), HO = !0
        }
        var aO;
        let QO = this.view.observer.selectionRange;
        !HO && QO.focusNode && (BO(IO.node, IO.offset, QO.anchorNode, QO.anchorOffset) && BO(uO.node, uO.offset, QO.focusNode, QO.focusOffset) || this.suppressWidgetCursorChange(QO, kO)) || (this.view.observer.ignore((() => {
          UO.android && UO.chrome && DO.contains(QO.focusNode) && function(OO, DO) {
            for (let MO = OO; MO && MO != DO; MO = MO.assignedSlot || MO.parentNode)
              if (1 == MO.nodeType && "false" == MO.contentEditable) return !0;
            return !1
          }(QO.focusNode, DO) && (DO.blur(), DO.focus({
            preventScroll: !0
          }));
          let OO = hO(this.view.root);
          if (OO)
            if (kO.empty) {
              if (UO.gecko) {
                let OO = (TO = IO.node, HO = IO.offset, 1 != TO.nodeType ? 0 : (HO && "false" == TO.childNodes[HO - 1].contentEditable ? 1 : 0) | (HO < TO.childNodes.length && "false" == TO.childNodes[HO].contentEditable ? 2 : 0));
                if (OO && 3 != OO) {
                  let DO = (1 == OO ? ID : uD)(IO.node, IO.offset);
                  DO && (IO = new kD(DO.node, DO.offset))
                }
              }
              OO.collapse(IO.node, IO.offset), null != kO.bidiLevel && void 0 !== OO.caretBidiLevel && (OO.caretBidiLevel = kO.bidiLevel)
            } else if (OO.extend) {
            OO.collapse(IO.node, IO.offset);
            try {
              OO.extend(uO.node, uO.offset)
            } catch (aO) {}
          } else {
            let DO = document.createRange();
            kO.anchor > kO.head && ([IO, uO] = [uO, IO]), DO.setEnd(uO.node, uO.offset), DO.setStart(IO.node, IO.offset), OO.removeAllRanges(), OO.addRange(DO)
          } else;
          var TO, HO;
          SO && this.view.root.activeElement == DO && (DO.blur(), MO && MO.focus())
        })), this.view.observer.setSelectionRange(IO, uO)), this.impreciseAnchor = IO.precise ? null : new kD(QO.anchorNode, QO.anchorOffset), this.impreciseHead = uO.precise ? null : new kD(QO.focusNode, QO.focusOffset)
      }
      suppressWidgetCursorChange(OO, DO) {
        return this.hasComposition && DO.empty && BO(OO.focusNode, OO.focusOffset, OO.anchorNode, OO.anchorOffset) && this.posFromDOM(OO.focusNode, OO.focusOffset) == DO.head
      }
      enforceCursorAssoc() {
        if (this.hasComposition) return;
        let {
          view: OO
        } = this, DO = OO.state.selection.main, MO = hO(OO.root), {
          anchorNode: TO,
          anchorOffset: SO
        } = OO.observer.selectionRange;
        if (!MO || !DO.empty || !DO.assoc || !MO.modify) return;
        let HO = this.lineAt(DO.head, DO.assoc);
        if (!HO) return;
        let IO = HO.posAtStart;
        if (DO.head == IO || DO.head == IO + HO.length) return;
        let uO = this.coordsAt(DO.head, -1),
          kO = this.coordsAt(DO.head, 1);
        if (!uO || !kO || uO.bottom > kO.top) return;
        let aO = this.domAtPos(DO.head + DO.assoc, DO.assoc);
        MO.collapse(aO.node, aO.offset), MO.modify("move", DO.assoc < 0 ? "forward" : "backward", "lineboundary"), OO.observer.readSelectionRange();
        let QO = OO.observer.selectionRange;
        OO.docView.posFromDOM(QO.anchorNode, QO.anchorOffset) != DO.from && MO.collapse(TO, SO)
      }
      posFromDOM(OO, DO) {
        let MO = this.tile.nearest(OO);
        if (!MO) return 2 & this.tile.dom.compareDocumentPosition(OO) ? 0 : this.view.state.doc.length;
        let TO = MO.posAtStart;
        if (!MO.isComposite()) return MO.isText() ? OO == MO.dom ? TO + DO : TO + (DO ? MO.length : 0) : TO;
        {
          let SO;
          if (OO == MO.dom) SO = MO.dom.childNodes[DO];
          else {
            let TO = 0 == oO(OO) ? 0 : 0 == DO ? -1 : 1;
            for (;;) {
              let DO = OO.parentNode;
              if (DO == MO.dom) break;
              0 == TO && DO.firstChild != DO.lastChild && (TO = OO == DO.firstChild ? -1 : 1), OO = DO
            }
            SO = TO < 0 ? OO : OO.nextSibling
          }
          if (SO == MO.dom.firstChild) return TO;
          for (; SO && !gM.get(SO);) SO = SO.nextSibling;
          if (!SO) return TO + MO.length;
          for (let OO = 0, DO = TO;; OO++) {
            let TO = MO.children[OO];
            if (TO.dom == SO) return DO;
            DO += TO.length + TO.breakAfter
          }
        }
      }
      domAtPos(OO, DO) {
        let {
          tile: MO,
          offset: TO
        } = this.tile.resolveBlock(OO, DO);
        return MO.isWidget() ? MO.domPosFor(OO, DO) : MO.domIn(TO, DO)
      }
      inlineDOMNearPos(OO, DO) {
        let MO, TO, SO = -1,
          HO = !1,
          IO = -1,
          uO = !1;
        return this.tile.blockTiles(((DO, kO) => {
          if (DO.isWidget()) {
            if (32 & DO.flags && kO >= OO) return !0;
            16 & DO.flags && (HO = !0)
          } else {
            let aO = kO + DO.length;
            if (kO <= OO && (MO = DO, SO = OO - kO, HO = aO < OO), aO >= OO && !TO && (TO = DO, IO = OO - kO, uO = kO > OO), kO > OO && TO) return !0
          }
        })), MO || TO ? (HO && TO ? MO = null : uO && MO && (TO = null), MO && DO < 0 || !TO ? MO.domIn(SO, DO) : TO.domIn(IO, DO)) : this.domAtPos(OO, DO)
      }
      coordsAt(OO, DO) {
        let {
          tile: MO,
          offset: TO
        } = this.tile.resolveBlock(OO, DO);
        return MO.isWidget() ? MO.widget instanceof cM ? null : MO.coordsInWidget(TO, DO, !0) : MO.coordsIn(TO, DO)
      }
      lineAt(OO, DO) {
        let {
          tile: MO
        } = this.tile.resolveBlock(OO, DO);
        return MO.isLine() ? MO : null
      }
      coordsForChar(OO) {
        let {
          tile: DO,
          offset: MO
        } = this.tile.resolveBlock(OO, 1);
        if (!DO.isLine()) return null;
        return function OO(DO, MO) {
          if (DO.isComposite())
            for (let TO of DO.children) {
              if (TO.length >= MO) {
                let DO = OO(TO, MO);
                if (DO) return DO
              }
              if ((MO -= TO.length) < 0) break
            } else if (DO.isText() && MO < DO.length) {
              let OO = (0, TO.U)(DO.text, MO);
              if (OO == MO) return null;
              let SO = TD(DO.dom, MO, OO).getClientRects();
              for (let DO = 0; DO < SO.length; DO++) {
                let OO = SO[DO];
                if (DO == SO.length - 1 || OO.top < OO.bottom && OO.left < OO.right) return OO
              }
            } return null
        }(DO, MO)
      }
      measureVisibleLineHeights(OO) {
        let DO = [],
          {
            from: MO,
            to: TO
          } = OO,
          SO = this.view.contentDOM.clientWidth,
          HO = SO > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1,
          IO = -1,
          uO = this.view.textDirection == aD.LTR,
          kO = 0,
          aO = (OO, QO, LO) => {
            for (let gO = 0; gO < OO.children.length && !(QO > TO); gO++) {
              let TO = OO.children[gO],
                zO = QO + TO.length,
                EO = TO.dom.getBoundingClientRect(),
                {
                  height: PO
                } = EO;
              if (LO && !gO && (kO += EO.top - LO.top), TO instanceof xM) zO > MO && aO(TO, QO, EO);
              else if (QO >= MO && (kO > 0 && DO.push(-kO), DO.push(PO + kO), kO = 0, HO)) {
                let OO = TO.dom.lastChild,
                  DO = OO ? JO(OO) : [];
                if (DO.length) {
                  let OO = DO[DO.length - 1],
                    MO = uO ? OO.right - EO.left : EO.right - OO.left;
                  MO > IO && (IO = MO, this.minWidth = SO, this.minWidthFrom = QO, this.minWidthTo = zO)
                }
              }
              LO && gO == OO.children.length - 1 && (kO += LO.bottom - EO.bottom), QO = zO + TO.breakAfter
            }
          };
        return aO(this.tile, 0, null), DO
      }
      textDirectionAt(OO) {
        let {
          tile: DO
        } = this.tile.resolveBlock(OO, 1);
        return "rtl" == getComputedStyle(DO.dom).direction ? aD.RTL : aD.LTR
      }
      measureTextSize() {
        let OO = this.tile.blockTiles((OO => {
          if (OO.isLine() && OO.children.length && OO.length <= 20) {
            let DO, MO = 0;
            for (let TO of OO.children) {
              if (!TO.isText() || /[^ -~]/.test(TO.text)) return;
              let OO = JO(TO.dom);
              if (1 != OO.length) return;
              MO += OO[0].width, DO = OO[0].height
            }
            if (MO) return {
              lineHeight: OO.dom.getBoundingClientRect().height,
              charWidth: MO / OO.length,
              textHeight: DO
            }
          }
        }));
        if (OO) return OO;
        let DO, MO, TO, SO = document.createElement("div");
        return SO.className = "cm-line", SO.style.width = "99999px", SO.style.position = "absolute", SO.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore((() => {
          this.tile.dom.appendChild(SO);
          let OO = JO(SO.firstChild)[0];
          DO = SO.getBoundingClientRect().height, MO = OO && OO.width ? OO.width / 27 : 7, TO = OO && OO.height ? OO.height : DO, SO.remove()
        })), {
          lineHeight: DO,
          charWidth: MO,
          textHeight: TO
        }
      }
      computeBlockGapDeco() {
        let OO = [],
          DO = this.view.viewState;
        for (let MO = 0, TO = 0;; TO++) {
          let SO = TO == DO.viewports.length ? null : DO.viewports[TO],
            HO = SO ? SO.from - 1 : this.view.state.doc.length;
          if (HO > MO) {
            let TO = (DO.lineBlockAt(HO).bottom - DO.lineBlockAt(MO).top) / this.view.scaleY;
            OO.push(YO.replace({
              widget: new cM(TO),
              block: !0,
              inclusive: !0,
              isBlockGap: !0
            }).range(MO, HO))
          }
          if (!SO) break;
          MO = SO.to + 1
        }
        return YO.set(OO)
      }
      updateDeco() {
        let OO = 1,
          DO = this.view.state.facet(OM).map((DO => (this.dynamicDecorationMap[OO++] = "function" == typeof DO) ? DO(this.view) : DO)),
          MO = !1,
          SO = this.view.state.facet(MM).map(((OO, DO) => {
            let TO = "function" == typeof OO;
            return TO && (MO = !0), TO ? OO(this.view) : OO
          }));
        for (SO.length && (this.dynamicDecorationMap[OO++] = MO, DO.push(TO.u.join(SO))), this.eS = [this.editContextFormatting, ...DO, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; OO < this.eS.length;) this.dynamicDecorationMap[OO++] = !1;
        this.blockWrappers = this.view.state.facet(DM).map((OO => "function" == typeof OO ? OO(this.view) : OO))
      }
      scrollIntoView(OO) {
        var DO;
        if (OO.isSnapshot) {
          let DO = this.view.viewState.lineBlockAt(OO.range.head);
          return this.view.scrollDOM.scrollTop = DO.top - OO.yMargin, void(this.view.scrollDOM.scrollLeft = OO.xMargin)
        }
        for (let QO of this.view.state.facet(cD)) try {
          if (QO(this.view, OO.range, OO)) return !0
        } catch (aO) {
          FD(this.view.state, aO, "scroll handler")
        }
        let MO, {
            range: TO
          } = OO,
          SO = this.coordsAt(TO.head, null !== (DO = TO.assoc) && void 0 !== DO ? DO : TO.empty ? 0 : TO.head > TO.anchor ? -1 : 1);
        if (!SO) return;
        !TO.empty && (MO = this.coordsAt(TO.anchor, TO.anchor > TO.head ? -1 : 1)) && (SO = {
          left: Math.min(SO.left, MO.left),
          top: Math.min(SO.top, MO.top),
          right: Math.max(SO.right, MO.right),
          bottom: Math.max(SO.bottom, MO.bottom)
        });
        let HO = uM(this.view),
          IO = {
            left: SO.left - HO.left,
            top: SO.top - HO.top,
            right: SO.right + HO.right,
            bottom: SO.bottom + HO.bottom
          },
          {
            offsetWidth: uO,
            offsetHeight: kO
          } = this.view.scrollDOM;
        if (function(OO, DO, MO, TO, SO, HO, IO, uO) {
            let kO = OO.ownerDocument,
              aO = kO.defaultView || window;
            for (let QO = OO, LO = !1; QO && !LO;)
              if (1 == QO.nodeType) {
                let OO, gO = QO == kO.body,
                  zO = 1,
                  EO = 1;
                if (gO) OO = VO(aO);
                else {
                  if (/^(fixed|sticky)$/.test(getComputedStyle(QO).position) && (LO = !0), QO.scrollHeight <= QO.clientHeight && QO.scrollWidth <= QO.clientWidth) {
                    QO = QO.assignedSlot || QO.parentNode;
                    continue
                  }
                  let DO = QO.getBoundingClientRect();
                  ({
                    scaleX: zO,
                    scaleY: EO
                  } = bO(QO, DO)), OO = {
                    left: DO.left,
                    right: DO.left + QO.clientWidth * zO,
                    top: DO.top,
                    bottom: DO.top + QO.clientHeight * EO
                  }
                }
                let PO = 0,
                  xO = 0;
                if ("nearest" == SO) DO.top < OO.top + IO ? (xO = DO.top - (OO.top + IO), MO > 0 && DO.bottom > OO.bottom + xO && (xO = DO.bottom - OO.bottom + IO)) : DO.bottom > OO.bottom - IO && (xO = DO.bottom - OO.bottom + IO, MO < 0 && DO.top - xO < OO.top && (xO = DO.top - (OO.top + IO)));
                else {
                  let TO = DO.bottom - DO.top,
                    HO = OO.bottom - OO.top;
                  xO = ("center" == SO && TO <= HO ? DO.top + TO / 2 - HO / 2 : "start" == SO || "center" == SO && MO < 0 ? DO.top - IO : DO.bottom - HO + IO) - OO.top
                }
                if ("nearest" == TO ? DO.left < OO.left + HO ? (PO = DO.left - (OO.left + HO), MO > 0 && DO.right > OO.right + PO && (PO = DO.right - OO.right + HO)) : DO.right > OO.right - HO && (PO = DO.right - OO.right + HO, MO < 0 && DO.left < OO.left + PO && (PO = DO.left - (OO.left + HO))) : PO = ("center" == TO ? DO.left + (DO.right - DO.left) / 2 - (OO.right - OO.left) / 2 : "start" == TO == uO ? DO.left - HO : DO.right - (OO.right - OO.left) + HO) - OO.left, PO || xO)
                  if (gO) aO.scrollBy(PO, xO);
                  else {
                    let OO = 0,
                      MO = 0;
                    if (xO) {
                      let OO = QO.scrollTop;
                      QO.scrollTop += xO / EO, MO = (QO.scrollTop - OO) * EO
                    }
                    if (PO) {
                      let DO = QO.scrollLeft;
                      QO.scrollLeft += PO / zO, OO = (QO.scrollLeft - DO) * zO
                    }
                    DO = {
                      left: DO.left - OO,
                      top: DO.top - MO,
                      right: DO.right - OO,
                      bottom: DO.bottom - MO
                    }, OO && Math.abs(OO - PO) < 1 && (TO = "nearest"), MO && Math.abs(MO - xO) < 1 && (SO = "nearest")
                  } if (gO) break;
                (DO.top < OO.top || DO.bottom > OO.bottom || DO.left < OO.left || DO.right > OO.right) && (DO = {
                  left: Math.max(DO.left, OO.left),
                  right: Math.min(DO.right, OO.right),
                  top: Math.max(DO.top, OO.top),
                  bottom: Math.min(DO.bottom, OO.bottom)
                }), QO = QO.assignedSlot || QO.parentNode
              } else {
                if (11 != QO.nodeType) break;
                QO = QO.host
              }
          }(this.view.scrollDOM, IO, TO.head < TO.anchor ? -1 : 1, OO.x, OO.y, Math.max(Math.min(OO.xMargin, uO), -uO), Math.max(Math.min(OO.yMargin, kO), -kO), this.view.textDirection == aD.LTR), window.visualViewport && window.innerHeight - window.visualViewport.height > 1 && (SO.top > window.pageYOffset + window.visualViewport.offsetTop + window.visualViewport.height || SO.bottom < window.pageYOffset + window.visualViewport.offsetTop)) {
          let OO = this.view.docView.lineAt(TO.head, 1);
          OO && OO.dom.scrollIntoView({
            block: "nearest"
          })
        }
      }
      lineHasWidget(OO) {
        let DO = OO => OO.isWidget() || OO.children.some(DO);
        return DO(this.tile.resolveBlock(OO, 1).tile)
      }
      destroy() {
        dM(this.tile)
      }
    }

    function dM(OO, DO) {
      let MO = null === DO || void 0 === DO ? void 0 : DO.get(OO);
      if (1 != MO) {
        null == MO && OO.destroy();
        for (let MO of OO.children) dM(MO, DO)
      }
    }

    function qM(OO, DO) {
      let MO = OO.observer.selectionRange;
      if (!MO.focusNode) return null;
      let TO = ID(MO.focusNode, MO.focusOffset),
        SO = uD(MO.focusNode, MO.focusOffset),
        HO = TO || SO;
      if (SO && TO && SO.node != TO.node) {
        let DO = gM.get(SO.node);
        if (!DO || DO.isText() && DO.text != SO.node.nodeValue) HO = SO;
        else if (OO.docView.lastCompositionAfterCursor) {
          let OO = gM.get(TO.node);
          !OO || OO.isText() && OO.text != TO.node.nodeValue || (HO = SO)
        }
      }
      if (OO.docView.lastCompositionAfterCursor = HO != TO, !HO) return null;
      let IO = DO - HO.offset;
      return {
        from: IO,
        to: IO + HO.node.nodeValue.length,
        node: HO.node
      }
    }
    let hM = class {
      constructor() {
        this.changes = []
      }
      compareRange(OO, DO) {
        dO(OO, DO, this.changes)
      }
      comparePoint(OO, DO) {
        dO(OO, DO, this.changes)
      }
      boundChange(OO) {
        dO(OO, OO, this.changes)
      }
    };
    class rM {
      constructor() {
        this.changes = []
      }
      compareRange(OO, DO) {
        dO(OO, DO, this.changes)
      }
      comparePoint() {}
      boundChange(OO) {
        dO(OO, OO, this.changes)
      }
    }
    class cM extends yO {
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

    function JM(OO, DO, MO) {
      let TO = OO.lineBlockAt(DO);
      if (Array.isArray(TO.type)) {
        let OO;
        for (let SO of TO.type) {
          if (SO.from > DO) break;
          if (!(SO.to < DO)) {
            if (SO.from < DO && SO.to > DO) return SO;
            OO && (SO.type != iO.Text || OO.type == SO.type && !(MO < 0 ? SO.from < DO : SO.to > DO)) || (OO = SO)
          }
        }
        return OO || TO
      }
      return TO
    }

    function BM(OO, DO, MO, TO) {
      let SO = OO.state.doc.lineAt(DO.head),
        HO = OO.bidiSpans(SO),
        IO = OO.textDirectionAt(SO.from);
      for (let uO = DO, kO = null;;) {
        let DO = jD(SO, HO, IO, uO, MO),
          aO = RD;
        if (!DO) {
          if (SO.number == (MO ? OO.state.doc.lines : 1)) return uO;
          aO = "\n", SO = OO.state.doc.line(SO.number + (MO ? 1 : -1)), HO = OO.bidiSpans(SO), DO = OO.visualLineSide(SO, !MO)
        }
        if (kO) {
          if (!kO(aO)) return uO
        } else {
          if (!TO) return DO;
          kO = TO(aO)
        }
        uO = DO
      }
    }

    function mM(OO, DO, MO) {
      for (;;) {
        let TO = 0;
        for (let SO of OO) SO.between(DO - 1, DO + 1, ((OO, SO, HO) => {
          if (DO > OO && DO < SO) {
            let HO = TO || MO || (DO - OO < SO - DO ? -1 : 1);
            DO = HO < 0 ? OO : SO, TO = HO
          }
        }));
        if (!TO) return DO
      }
    }

    function FM(OO, DO) {
      let MO = null;
      for (let SO = 0; SO < DO.nL.length; SO++) {
        let HO = DO.nL[SO],
          IO = null;
        if (HO.empty) {
          let DO = mM(OO, HO.from, 0);
          DO != HO.from && (IO = TO.i.cursor(DO, -1))
        } else {
          let DO = mM(OO, HO.from, -1),
            MO = mM(OO, HO.to, 1);
          DO == HO.from && MO == HO.to || (IO = TO.i.range(HO.from == HO.anchor ? DO : MO, HO.from == HO.head ? DO : MO))
        }
        IO && (MO || (MO = DO.nL.slice()), MO[SO] = IO)
      }
      return MO ? TO.i.create(MO, DO.mainIndex) : DO
    }

    function tM(OO, DO, MO) {
      let SO = mM(OO.state.facet(TM).map((DO => DO(OO))), MO.from, DO.head > MO.from ? -1 : 1);
      return SO == MO.from ? MO : TO.i.cursor(SO, SO < MO.from ? 1 : -1)
    }
    class oM {
      constructor(OO, DO) {
        this.pos = OO, this.assoc = DO
      }
    }

    function vM(OO, DO, MO, SO) {
      let HO, IO = OO.contentDOM.getBoundingClientRect(),
        uO = IO.top + OO.viewState.paddingTop,
        {
          x: kO,
          y: aO
        } = DO,
        QO = aO - uO;
      for (;;) {
        if (QO < 0) return new oM(0, 1);
        if (QO > OO.viewState.docHeight) return new oM(OO.state.doc.length, -1);
        if (HO = OO.elementAtHeight(QO), null == SO) break;
        if (HO.type == iO.Text) {
          if (SO < 0 ? HO.to < OO.viewport.from : HO.from > OO.viewport.to) break;
          let DO = OO.docView.coordsAt(SO < 0 ? HO.from : HO.to, SO > 0 ? -1 : 1);
          if (DO && (SO < 0 ? DO.top <= QO + uO : DO.bottom >= QO + uO)) break
        }
        let DO = OO.viewState.heightOracle.textHeight / 2;
        QO = SO > 0 ? HO.bottom + DO : HO.top - DO
      }
      if (OO.viewport.from >= HO.to || OO.viewport.to <= HO.from) {
        if (MO) return null;
        if (HO.type == iO.Text) {
          let DO = function(OO, DO, MO, SO, HO) {
            let IO = Math.round((SO - DO.left) * OO.defaultCharacterWidth);
            if (OO.lineWrapping && MO.height > 1.5 * OO.defaultLineHeight) {
              let DO = OO.viewState.heightOracle.textHeight;
              IO += Math.floor((HO - MO.top - .5 * (OO.defaultLineHeight - DO)) / DO) * OO.viewState.heightOracle.lineLength
            }
            let uO = OO.state.sliceDoc(MO.from, MO.to);
            return MO.from + (0, TO.X)(uO, IO, OO.state.tabSize)
          }(OO, IO, HO, kO, aO);
          return new oM(DO, DO == HO.from ? 1 : -1)
        }
      }
      if (HO.type != iO.Text) return QO < (HO.top + HO.bottom) / 2 ? new oM(HO.from, 1) : new oM(HO.to, -1);
      let LO = OO.docView.lineAt(HO.from, 2);
      return LO && LO.length == HO.length || (LO = OO.docView.lineAt(HO.from, -2)), new VM(OO, kO, aO, OO.textDirectionAt(HO.from)).scanTile(LO, HO.from)
    }
    class VM {
      constructor(OO, DO, MO, TO) {
        this.view = OO, this.x = DO, this.y = MO, this.baseDir = TO, this.line = null, this.spans = null
      }
      bidiSpansAt(OO) {
        return (!this.line || this.line.from > OO || this.line.to < OO) && (this.line = this.view.state.doc.lineAt(OO), this.spans = this.view.bidiSpans(this.line)), this
      }
      baseDirAt(OO, DO) {
        let {
          line: MO,
          spans: TO
        } = this.bidiSpansAt(OO);
        return TO[wD.find(TO, OO - MO.from, -1, DO)].level == this.baseDir
      }
      dirAt(OO, DO) {
        let {
          line: MO,
          spans: TO
        } = this.bidiSpansAt(OO);
        return TO[wD.find(TO, OO - MO.from, -1, DO)].dir
      }
      bidiIn(OO, DO) {
        let {
          spans: MO,
          line: TO
        } = this.bidiSpansAt(OO);
        return MO.length > 1 || MO.length && (MO[0].level != this.baseDir || MO[0].to + TO.from < DO)
      }
      scan(OO, DO) {
        let MO, TO, SO, HO = 0,
          IO = OO.length - 1,
          uO = new Set,
          kO = this.bidiIn(OO[0], OO[IO]),
          aO = -1,
          QO = 1e9;
        OO: for (; HO < IO;) {
          let LO = IO - HO,
            gO = HO + IO >> 1;
          DO: if (uO.has(gO)) {
            let OO = HO + Math.floor(Math.random() * LO);
            for (let DO = 0; DO < LO; DO++) {
              if (!uO.has(OO)) {
                gO = OO;
                break DO
              }
              OO++, OO == IO && (OO = HO)
            }
            break OO
          } uO.add(gO);
          let zO = DO(gO);
          if (zO)
            for (let DO = 0; DO < zO.length; DO++) {
              let uO = zO[DO],
                LO = 0;
              if (!(0 == uO.width && zO.length > 1)) {
                if (uO.bottom < this.y)(!MO || MO.bottom < uO.bottom) && (MO = uO), LO = 1;
                else if (uO.top > this.y)(!TO || TO.top > uO.top) && (TO = uO), LO = -1;
                else {
                  let OO = uO.left > this.x ? this.x - uO.left : uO.right < this.x ? this.x - uO.right : 0,
                    DO = Math.abs(OO);
                  DO < QO && (aO = gO, QO = DO, SO = uO), OO && (LO = OO < 0 == (this.baseDir == aD.LTR) ? -1 : 1)
                } - 1 != LO || kO && !this.baseDirAt(OO[gO], 1) ? 1 != LO || kO && !this.baseDirAt(OO[gO + 1], -1) || (HO = gO + 1) : IO = gO
              }
            }
        }
        if (!SO) {
          let SO = MO && (!TO || this.y - MO.bottom < TO.top - this.y) ? MO : TO;
          return this.y = (SO.top + SO.bottom) / 2, this.scan(OO, DO)
        }
        if (QO) {
          if (MO && MO.bottom > SO.top) return this.y = MO.bottom - 1, this.scan(OO, DO);
          if (TO && TO.top < SO.bottom) return this.y = TO.top + 1, this.scan(OO, DO)
        }
        let LO = (kO ? this.dirAt(OO[aO], 1) : this.baseDir) == aD.LTR;
        return {
          i: aO,
          after: this.x > (SO.left + SO.right) / 2 == LO
        }
      }
      scanText(OO, DO) {
        let MO = [];
        for (let HO = 0; HO < OO.length; HO = (0, TO.U)(OO.text, HO)) MO.push(DO + HO);
        MO.push(DO + OO.length);
        let SO = this.scan(MO, (TO => {
          let SO = MO[TO] - DO,
            HO = MO[TO + 1] - DO;
          return TD(OO.dom, SO, HO).getClientRects()
        }));
        return SO.after ? new oM(MO[SO.i + 1], -1) : new oM(MO[SO.i], 1)
      }
      scanTile(OO, DO) {
        if (!OO.length) return new oM(DO, 1);
        if (1 == OO.children.length) {
          let MO = OO.children[0];
          if (MO.isText()) return this.scanText(MO, DO);
          if (MO.isComposite()) return this.scanTile(MO, DO)
        }
        let MO = [DO];
        for (let IO = 0, uO = DO; IO < OO.children.length; IO++) MO.push(uO += OO.children[IO].length);
        let TO = this.scan(MO, (DO => {
            let MO = OO.children[DO];
            return 48 & MO.flags ? null : (1 == MO.dom.nodeType ? MO.dom : TD(MO.dom, 0, MO.length)).getClientRects()
          })),
          SO = OO.children[TO.i],
          HO = MO[TO.i];
        return SO.isText() ? this.scanText(SO, HO) : SO.isComposite() ? this.scanTile(SO, HO) : TO.after ? new oM(MO[TO.i + 1], -1) : new oM(HO, 1)
      }
    }
    const bM = "\uffff";
    class GM {
      constructor(OO, DO) {
        this.points = OO, this.view = DO, this.text = "", this.lineSeparator = DO.state.facet(TO.k.lineSeparator)
      }
      append(OO) {
        this.text += OO
      }
      lineBreak() {
        this.text += bM
      }
      readRange(OO, DO) {
        if (!OO) return this;
        let MO = OO.parentNode;
        for (let TO = OO;;) {
          this.findPointBefore(MO, TO);
          let OO = this.text.length;
          this.readNode(TO);
          let SO = gM.get(TO),
            HO = TO.nextSibling;
          if (HO == DO) {
            (null === SO || void 0 === SO ? void 0 : SO.breakAfter) && !HO && MO != this.view.contentDOM && this.lineBreak();
            break
          }
          let IO = gM.get(HO);
          (SO && IO ? SO.breakAfter : (SO ? SO.breakAfter : FO(TO)) || FO(HO) && ("BR" != TO.nodeName || (null === SO || void 0 === SO ? void 0 : SO.isWidget())) && this.text.length > OO) && !OT(HO, DO) && this.lineBreak(), TO = HO
        }
        return this.findPointBefore(MO, DO), this
      }
      readTextNode(OO) {
        let DO = OO.nodeValue;
        for (let MO of this.points) MO.node == OO && (MO.pos = this.text.length + Math.min(MO.offset, DO.length));
        for (let MO = 0, TO = this.lineSeparator ? null : /\r\n?|\n/g;;) {
          let SO, HO = -1,
            IO = 1;
          if (this.lineSeparator ? (HO = DO.indexOf(this.lineSeparator, MO), IO = this.lineSeparator.length) : (SO = TO.exec(DO)) && (HO = SO.index, IO = SO[0].length), this.append(DO.slice(MO, HO < 0 ? DO.length : HO)), HO < 0) break;
          if (this.lineBreak(), IO > 1)
            for (let DO of this.points) DO.node == OO && DO.pos > this.text.length && (DO.pos -= IO - 1);
          MO = HO + IO
        }
      }
      readNode(OO) {
        let DO = gM.get(OO),
          MO = DO && DO.overrideDOMText;
        if (null != MO) {
          this.findPointInside(OO, MO.length);
          for (let OO = MO.iter(); !OO.next().done;) OO.lineBreak ? this.lineBreak() : this.append(OO.value)
        } else 3 == OO.nodeType ? this.readTextNode(OO) : "BR" == OO.nodeName ? OO.nextSibling && this.lineBreak() : 1 == OO.nodeType && this.readRange(OO.firstChild, null)
      }
      findPointBefore(OO, DO) {
        for (let MO of this.points) MO.node == OO && OO.childNodes[MO.offset] == DO && (MO.pos = this.text.length)
      }
      findPointInside(OO, DO) {
        for (let MO of this.points)(3 == OO.nodeType ? MO.node == OO : OO.contains(MO.node)) && (MO.pos = this.text.length + (nM(OO, MO.node, MO.offset) ? DO : 0))
      }
    }

    function nM(OO, DO, MO) {
      for (;;) {
        if (!DO || MO < oO(DO)) return !1;
        if (DO == OO) return !0;
        MO = mO(DO) + 1, DO = DO.parentNode
      }
    }

    function OT(OO, DO) {
      let MO;
      for (; OO != DO && OO; OO = OO.nextSibling) {
        let DO = gM.get(OO);
        if (!(null === DO || void 0 === DO ? void 0 : DO.isWidget())) return !1;
        DO && (MO || (MO = [])).push(DO)
      }
      if (MO)
        for (let TO of MO) {
          let OO = TO.overrideDOMText;
          if (null === OO || void 0 === OO ? void 0 : OO.length) return !1
        }
      return !0
    }
    class DT {
      constructor(OO, DO) {
        this.node = OO, this.offset = DO, this.pos = -1
      }
    }
    class MT {
      constructor(OO, DO, MO, SO) {
        this.typeOver = SO, this.bounds = null, this.text = "", this.domChanged = DO > -1;
        let {
          impreciseHead: HO,
          impreciseAnchor: IO
        } = OO.docView, uO = OO.state.selection;
        if (OO.state.readOnly && DO > -1) this.newSel = null;
        else if (DO > -1 && (this.bounds = TT(OO.docView.tile, DO, MO, 0))) {
          let DO = HO || IO ? [] : function(OO) {
              let DO = [];
              if (OO.root.activeElement != OO.contentDOM) return DO;
              let {
                anchorNode: MO,
                anchorOffset: TO,
                focusNode: SO,
                focusOffset: HO
              } = OO.observer.selectionRange;
              MO && (DO.push(new DT(MO, TO)), SO == MO && HO == TO || DO.push(new DT(SO, HO)));
              return DO
            }(OO),
            MO = new GM(DO, OO);
          MO.readRange(this.bounds.startDOM, this.bounds.endDOM), this.text = MO.text, this.newSel = function(OO, DO) {
            if (0 == OO.length) return null;
            let MO = OO[0].pos,
              SO = 2 == OO.length ? OO[1].pos : MO;
            return MO > -1 && SO > -1 ? TO.i.single(MO + DO, SO + DO) : null
          }(DO, this.bounds.from)
        } else {
          let DO = OO.observer.selectionRange,
            MO = HO && HO.node == DO.focusNode && HO.offset == DO.focusOffset || !rO(OO.contentDOM, DO.focusNode) ? uO.main.head : OO.docView.posFromDOM(DO.focusNode, DO.focusOffset),
            SO = IO && IO.node == DO.anchorNode && IO.offset == DO.anchorOffset || !rO(OO.contentDOM, DO.anchorNode) ? uO.main.anchor : OO.docView.posFromDOM(DO.anchorNode, DO.anchorOffset),
            kO = OO.viewport;
          if ((UO.ios || UO.chrome) && uO.main.empty && MO != SO && (kO.from > 0 || kO.to < OO.state.doc.length)) {
            let DO = Math.min(MO, SO),
              TO = Math.max(MO, SO),
              HO = kO.from - DO,
              IO = kO.to - TO;
            0 != HO && 1 != HO && 0 != DO || 0 != IO && -1 != IO && TO != OO.state.doc.length || (MO = 0, SO = OO.state.doc.length)
          }
          if (OO.inputState.composing > -1 && uO.nL.length > 1) this.newSel = uO.replaceRange(TO.i.range(SO, MO));
          else if (OO.lineWrapping && SO == MO && (!uO.main.empty || uO.main.head != MO) && OO.inputState.lastTouchTime > Date.now() - 100) {
            let DO = OO.coordsAtPos(MO, -1),
              SO = 0;
            DO && (SO = OO.inputState.lastTouchY <= DO.bottom ? -1 : 1), this.newSel = TO.i.create([TO.i.cursor(MO, SO)])
          } else this.newSel = TO.i.single(SO, MO)
        }
      }
    }

    function TT(OO, DO, MO, TO) {
      if (OO.isComposite()) {
        let SO = -1,
          HO = -1,
          IO = -1,
          uO = -1;
        for (let kO = 0, aO = TO, QO = TO; kO < OO.children.length; kO++) {
          let TO = OO.children[kO],
            LO = aO + TO.length;
          if (aO < DO && LO > MO) return TT(TO, DO, MO, aO);
          if (LO >= DO && -1 == SO && (SO = kO, HO = aO), aO > MO && TO.dom.parentNode == OO.dom) {
            IO = kO, uO = QO;
            break
          }
          QO = LO, aO = LO + TO.breakAfter
        }
        return {
          from: HO,
          to: uO < 0 ? TO + OO.length : uO,
          startDOM: (SO ? OO.children[SO - 1].dom.nextSibling : null) || OO.dom.firstChild,
          endDOM: IO < OO.children.length && IO >= 0 ? OO.children[IO].dom : null
        }
      }
      return OO.isText() ? {
        from: TO,
        to: TO + OO.length,
        startDOM: OO.dom,
        endDOM: OO.dom.nextSibling
      } : null
    }

    function ST(OO, DO) {
      let MO, {
          newSel: SO
        } = DO,
        {
          state: HO
        } = OO,
        IO = HO.selection.main,
        uO = OO.inputState.lastKeyTime > Date.now() - 100 ? OO.inputState.lastKeyCode : -1;
      if (DO.bounds) {
        let {
          from: OO,
          to: SO
        } = DO.bounds, kO = IO.from, aO = null;
        (8 === uO || UO.android && DO.text.length < SO - OO) && (kO = IO.to, aO = "end");
        let QO, LO, gO = HO.doc.sliceString(OO, SO, bM);
        !IO.empty && IO.from >= OO && IO.to <= SO && (DO.typeOver || gO != DO.text) && gO.slice(0, IO.from - OO) == DO.text.slice(0, IO.from - OO) && gO.slice(IO.to - OO) == DO.text.slice(QO = DO.text.length - (gO.length - (IO.to - OO))) ? MO = {
          from: IO.from,
          to: IO.to,
          insert: TO.B.of(DO.text.slice(IO.from - OO, QO).split(bM))
        } : (LO = IT(gO, DO.text, kO - OO, aO)) && (UO.chrome && 13 == uO && LO.toB == LO.from + 2 && DO.text.slice(LO.from, LO.toB) == bM + bM && LO.toB--, MO = {
          from: OO + LO.from,
          to: OO + LO.toA,
          insert: TO.B.of(DO.text.slice(LO.from, LO.toB).split(bM))
        })
      } else SO && (!OO.hasFocus && HO.facet(tD) || uT(SO, IO)) && (SO = null);
      if (!MO && !SO) return !1;
      if ((UO.mac || UO.android) && MO && MO.from == MO.to && MO.from == IO.head - 1 && /^\. ?$/.test(MO.insert.toString()) && "off" == OO.contentDOM.getAttribute("autocorrect") ? (SO && 2 == MO.insert.length && (SO = TO.i.single(SO.main.anchor - 1, SO.main.head - 1)), MO = {
          from: MO.from,
          to: MO.to,
          insert: TO.B.of([MO.insert.toString().replace(".", " ")])
        }) : HO.doc.lineAt(IO.from).to < IO.to && OO.docView.lineHasWidget(IO.to) && OO.inputState.insertingTextAt > Date.now() - 50 ? MO = {
          from: IO.from,
          to: IO.to,
          insert: HO.toText(OO.inputState.insertingText)
        } : UO.chrome && MO && MO.from == MO.to && MO.from == IO.head && "\n " == MO.insert.toString() && OO.lineWrapping && (SO && (SO = TO.i.single(SO.main.anchor - 1, SO.main.head - 1)), MO = {
          from: IO.from,
          to: IO.to,
          insert: TO.B.of([" "])
        }), MO) return HT(OO, MO, SO, uO);
      if (SO && !uT(SO, IO)) {
        let DO = !1,
          MO = "select";
        return OO.inputState.lastSelectionTime > Date.now() - 50 && ("select" == OO.inputState.lastSelectionOrigin && (DO = !0), MO = OO.inputState.lastSelectionOrigin, "select.pointer" == MO && (SO = FM(HO.facet(TM).map((DO => DO(OO))), SO))), OO.dispatch({
          selection: SO,
          scrollIntoView: DO,
          userEvent: MO
        }), !0
      }
      return !1
    }

    function HT(OO, DO, MO) {
      let SO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1;
      if (UO.ios && OO.inputState.flushIOSKey(DO)) return !0;
      let HO = OO.state.selection.main;
      if (UO.android && (DO.to == HO.to && (DO.from == HO.from || DO.from == HO.from - 1 && " " == OO.state.sliceDoc(DO.from, HO.from)) && 1 == DO.insert.length && 2 == DO.insert.lines && SD(OO.contentDOM, "Enter", 13) || (DO.from == HO.from - 1 && DO.to == HO.to && 0 == DO.insert.length || 8 == SO && DO.insert.length < DO.to - DO.from && DO.to > HO.head) && SD(OO.contentDOM, "Backspace", 8) || DO.from == HO.from && DO.to == HO.to + 1 && 0 == DO.insert.length && SD(OO.contentDOM, "Delete", 46))) return !0;
      let IO, uO = DO.insert.toString();
      OO.inputState.composing >= 0 && OO.inputState.composing++;
      let kO = () => IO || (IO = function(OO, DO, MO) {
        let SO, HO = OO.state,
          IO = HO.selection.main,
          uO = -1;
        if (DO.from == DO.to && DO.from < IO.from || DO.from > IO.to) {
          let MO = DO.from < IO.from ? -1 : 1,
            TO = MO < 0 ? IO.from : IO.to,
            SO = mM(HO.facet(TM).map((DO => DO(OO))), TO, MO);
          DO.from == SO && (uO = SO)
        }
        if (uO > -1) SO = {
          changes: DO,
          selection: TO.i.cursor(DO.from + DO.insert.length, -1)
        };
        else if (DO.from >= IO.from && DO.to <= IO.to && DO.to - DO.from >= (IO.to - IO.from) / 3 && (!MO || MO.main.empty && MO.main.from == DO.from + DO.insert.length) && OO.inputState.composing < 0) {
          let MO = IO.from < DO.from ? HO.sliceDoc(IO.from, DO.from) : "",
            TO = IO.to > DO.to ? HO.sliceDoc(DO.to, IO.to) : "";
          SO = HO.replaceSelection(OO.state.toText(MO + DO.insert.sliceString(0, void 0, OO.state.lineBreak) + TO))
        } else {
          let uO = HO.changes(DO),
            kO = MO && MO.main.to <= uO.newLength ? MO.main : void 0;
          if (HO.selection.nL.length > 1 && (OO.inputState.composing >= 0 || OO.inputState.compositionPendingChange) && DO.to <= IO.to + 10 && DO.to >= IO.to - 10) {
            let aO, QO = OO.state.sliceDoc(DO.from, DO.to),
              LO = MO && qM(OO, MO.main.head);
            if (LO) {
              let OO = DO.insert.length - (DO.to - DO.from);
              aO = {
                from: LO.from,
                to: LO.to - OO
              }
            } else aO = OO.state.doc.lineAt(IO.head);
            let gO = IO.to - DO.to;
            SO = HO.changeByRange((MO => {
              if (MO.from == IO.from && MO.to == IO.to) return {
                changes: uO,
                range: kO || MO.map(uO)
              };
              let SO = MO.to - gO,
                LO = SO - QO.length;
              if (OO.state.sliceDoc(LO, SO) != QO || SO >= aO.from && LO <= aO.to) return {
                range: MO
              };
              let zO = HO.changes({
                  from: LO,
                  to: SO,
                  insert: DO.insert
                }),
                EO = MO.to - IO.to;
              return {
                changes: zO,
                range: kO ? TO.i.range(Math.max(0, kO.anchor + EO), Math.max(0, kO.head + EO)) : MO.map(zO)
              }
            }))
          } else SO = {
            changes: uO,
            selection: kO && HO.selection.replaceRange(kO)
          }
        }
        let kO = "input.type";
        (OO.composing || OO.inputState.compositionPendingChange && OO.inputState.compositionEndedAt > Date.now() - 50) && (OO.inputState.compositionPendingChange = !1, kO += ".compose", OO.inputState.compositionFirstChange && (kO += ".start", OO.inputState.compositionFirstChange = !1));
        return HO.update(SO, {
          userEvent: kO,
          scrollIntoView: !0
        })
      }(OO, DO, MO));
      return OO.state.facet(ND).some((MO => MO(OO, DO.from, DO.to, uO, kO))) || OO.dispatch(kO()), !0
    }

    function IT(OO, DO, MO, TO) {
      let SO = Math.min(OO.length, DO.length),
        HO = 0;
      for (; HO < SO && OO.charCodeAt(HO) == DO.charCodeAt(HO);) HO++;
      if (HO == SO && OO.length == DO.length) return null;
      let IO = OO.length,
        uO = DO.length;
      for (; IO > 0 && uO > 0 && OO.charCodeAt(IO - 1) == DO.charCodeAt(uO - 1);) IO--, uO--;
      if ("end" == TO) {
        MO -= IO + Math.max(0, HO - Math.min(IO, uO)) - HO
      }
      if (IO < HO && OO.length < DO.length) {
        HO -= MO <= HO && MO >= IO ? HO - MO : 0, uO = HO + (uO - IO), IO = HO
      } else if (uO < HO) {
        HO -= MO <= HO && MO >= uO ? HO - MO : 0, IO = HO + (IO - uO), uO = HO
      }
      return {
        from: HO,
        toA: IO,
        toB: uO
      }
    }

    function uT(OO, DO) {
      return DO.head == OO.main.head && DO.anchor == OO.main.anchor
    }
    class kT {
      setSelectionOrigin(OO) {
        this.lastSelectionOrigin = OO, this.lastSelectionTime = Date.now()
      }
      constructor(OO) {
        this.view = OO, this.lastKeyCode = 0, this.lastKeyTime = 0, this.lastTouchTime = 0, this.lastTouchX = 0, this.lastTouchY = 0, this.lastFocusTime = 0, this.lastScrollTop = 0, this.lastScrollLeft = 0, this.lastWheelEvent = 0, this.pendingIOSKey = void 0, this.tabFocusMode = -1, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastContextMenu = 0, this.scrollHandlers = [], this.handlers = Object.create(null), this.composing = -1, this.compositionFirstChange = null, this.compositionEndedAt = 0, this.compositionPendingKey = !1, this.compositionPendingChange = !1, this.insertingText = "", this.insertingTextAt = 0, this.mouseSelection = null, this.draggedContent = null, this.handleEvent = this.handleEvent.bind(this), this.notifiedFocused = OO.hasFocus, UO.safari && OO.contentDOM.addEventListener("input", (() => null)), UO.gecko && function(OO) {
          WT.has(OO) || (WT.add(OO), OO.addEventListener("copy", (() => {})), OO.addEventListener("cut", (() => {})))
        }(OO.contentDOM.ownerDocument)
      }
      handleEvent(OO) {
        (function(OO, DO) {
          if (!DO.bubbles) return !0;
          if (DO.defaultPrevented) return !1;
          for (let MO, TO = DO.target; TO != OO.contentDOM; TO = TO.parentNode)
            if (!TO || 11 == TO.nodeType || (MO = gM.get(TO)) && MO.isWidget() && !MO.isHidden && MO.widget.ignoreEvent(DO)) return !1;
          return !0
        })(this.view, OO) && !this.ignoreDuringComposition(OO) && ("keydown" == OO.type && this.keydown(OO) || (0 != this.view.updateState ? Promise.resolve().then((() => this.runHandlers(OO.type, OO))) : this.runHandlers(OO.type, OO)))
      }
      runHandlers(OO, DO) {
        let MO = this.handlers[OO];
        if (MO) {
          for (let OO of MO.observers) OO(this.view, DO);
          for (let OO of MO.handlers) {
            if (DO.defaultPrevented) break;
            if (OO(this.view, DO)) {
              DO.preventDefault();
              break
            }
          }
        }
      }
      ensureHandlers(OO) {
        let DO = QT(OO),
          MO = this.handlers,
          TO = this.view.contentDOM;
        for (let SO in DO)
          if ("scroll" != SO) {
            let OO = !DO[SO].handlers.length,
              HO = MO[SO];
            HO && OO != !HO.handlers.length && (TO.removeEventListener(SO, this.handleEvent), HO = null), HO || TO.addEventListener(SO, this.handleEvent, {
              passive: OO
            })
          } for (let SO in MO) "scroll" == SO || DO[SO] || TO.removeEventListener(SO, this.handleEvent);
        this.handlers = DO
      }
      keydown(OO) {
        if (this.lastKeyCode = OO.keyCode, this.lastKeyTime = Date.now(), 9 == OO.keyCode && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
        if (this.tabFocusMode > 0 && 27 != OO.keyCode && zT.indexOf(OO.keyCode) < 0 && (this.tabFocusMode = -1), UO.android && UO.chrome && !OO.synthetic && (13 == OO.keyCode || 8 == OO.keyCode)) return this.view.observer.delayAndroidKey(OO.key, OO.keyCode), !0;
        let DO;
        return !UO.ios || OO.synthetic || OO.altKey || OO.metaKey || OO.shiftKey || !((DO = LT.find((DO => DO.keyCode == OO.keyCode))) && !OO.ctrlKey || gT.indexOf(OO.key) > -1 && OO.ctrlKey) ? (229 != OO.keyCode && this.view.observer.forceFlush(), !1) : (this.pendingIOSKey = DO || OO, setTimeout((() => this.flushIOSKey()), 250), !0)
      }
      flushIOSKey(OO) {
        let DO = this.pendingIOSKey;
        return !!DO && (!("Enter" == DO.key && OO && OO.from < OO.to && /^\S+$/.test(OO.insert.toString())) && (this.pendingIOSKey = void 0, SD(this.view.contentDOM, DO.key, DO.keyCode, DO instanceof KeyboardEvent ? DO : void 0)))
      }
      ignoreDuringComposition(OO) {
        return !(!/^key/.test(OO.type) || OO.synthetic) && (this.composing > 0 || !!(UO.safari && !UO.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100) && (this.compositionPendingKey = !1, !0))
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

    function aT(OO, DO) {
      return (MO, TO) => {
        try {
          return DO.call(OO, TO, MO)
        } catch (SO) {
          FD(MO.state, SO)
        }
      }
    }

    function QT(OO) {
      let DO = Object.create(null);

      function MO(OO) {
        return DO[OO] || (DO[OO] = {
          observers: [],
          handlers: []
        })
      }
      for (let TO of OO) {
        let OO = TO.spec,
          DO = OO && OO.plugin.domEventHandlers,
          SO = OO && OO.plugin.domEventObservers;
        if (DO)
          for (let HO in DO) {
            let OO = DO[HO];
            OO && MO(HO).handlers.push(aT(TO.value, OO))
          }
        if (SO)
          for (let HO in SO) {
            let OO = SO[HO];
            OO && MO(HO).observers.push(aT(TO.value, OO))
          }
      }
      for (let TO in xT) MO(TO).handlers.push(xT[TO]);
      for (let TO in XT) MO(TO).observers.push(XT[TO]);
      return DO
    }
    const LT = [{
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
      gT = "dthko",
      zT = [16, 17, 18, 20, 91, 92, 224, 225];

    function ET(OO) {
      return .7 * Math.max(0, OO) + 8
    }
    class PT {
      constructor(OO, DO, MO, SO) {
        this.view = OO, this.startEvent = DO, this.style = MO, this.mustSelect = SO, this.scrollSpeed = {
          x: 0,
          y: 0
        }, this.scrolling = -1, this.lastEvent = DO, this.scrollParents = GO(OO.contentDOM), this.atoms = OO.state.facet(TM).map((DO => DO(OO)));
        let HO = OO.contentDOM.ownerDocument;
        HO.addEventListener("mousemove", this.move = this.move.bind(this)), HO.addEventListener("mouseup", this.up = this.up.bind(this)), this.extend = DO.shiftKey, this.multiple = OO.state.facet(TO.k.allowMultipleSelections) && function(OO, DO) {
          let MO = OO.state.facet(yD);
          return MO.length ? MO[0](DO) : UO.mac ? DO.metaKey : DO.ctrlKey
        }(OO, DO), this.dragging = !(! function(OO, DO) {
          let {
            main: MO
          } = OO.state.selection;
          if (MO.empty) return !1;
          let TO = hO(OO.root);
          if (!TO || 0 == TO.rangeCount) return !0;
          let SO = TO.getRangeAt(0).getClientRects();
          for (let HO = 0; HO < SO.length; HO++) {
            let OO = SO[HO];
            if (OO.left <= DO.clientX && OO.right >= DO.clientX && OO.top <= DO.clientY && OO.bottom >= DO.clientY) return !0
          }
          return !1
        }(OO, DO) || 1 != RT(DO)) && null
      }
      start(OO) {
        !1 === this.dragging && this.select(OO)
      }
      move(OO) {
        if (0 == OO.buttons) return this.destroy();
        if (this.dragging || null == this.dragging && (DO = this.startEvent, MO = OO, Math.max(Math.abs(DO.clientX - MO.clientX), Math.abs(DO.clientY - MO.clientY)) < 10)) return;
        var DO, MO;
        this.select(this.lastEvent = OO);
        let TO = 0,
          SO = 0,
          HO = 0,
          IO = 0,
          uO = this.view.win.innerWidth,
          kO = this.view.win.innerHeight;
        this.scrollParents.x && ({
          left: HO,
          right: uO
        } = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({
          top: IO,
          bottom: kO
        } = this.scrollParents.y.getBoundingClientRect());
        let aO = uM(this.view);
        OO.clientX - aO.left <= HO + 6 ? TO = -ET(HO - OO.clientX) : OO.clientX + aO.right >= uO - 6 && (TO = ET(OO.clientX - uO)), OO.clientY - aO.top <= IO + 6 ? SO = -ET(IO - OO.clientY) : OO.clientY + aO.bottom >= kO - 6 && (SO = ET(OO.clientY - kO)), this.setScrollSpeed(TO, SO)
      }
      up(OO) {
        null == this.dragging && this.select(this.lastEvent), this.dragging || OO.preventDefault(), this.destroy()
      }
      destroy() {
        this.setScrollSpeed(0, 0);
        let OO = this.view.contentDOM.ownerDocument;
        OO.removeEventListener("mousemove", this.move), OO.removeEventListener("mouseup", this.up), this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null
      }
      setScrollSpeed(OO, DO) {
        this.scrollSpeed = {
          x: OO,
          y: DO
        }, OO || DO ? this.scrolling < 0 && (this.scrolling = setInterval((() => this.scroll()), 50)) : this.scrolling > -1 && (clearInterval(this.scrolling), this.scrolling = -1)
      }
      scroll() {
        let {
          x: OO,
          y: DO
        } = this.scrollSpeed;
        OO && this.scrollParents.x && (this.scrollParents.x.scrollLeft += OO, OO = 0), DO && this.scrollParents.y && (this.scrollParents.y.scrollTop += DO, DO = 0), (OO || DO) && this.view.win.scrollBy(OO, DO), !1 === this.dragging && this.select(this.lastEvent)
      }
      select(OO) {
        let {
          view: DO
        } = this, MO = FM(this.atoms, this.style.get(OO, this.extend, this.multiple));
        !this.mustSelect && MO.eq(DO.state.selection, !1 === this.dragging) || this.view.dispatch({
          selection: MO,
          userEvent: "select.pointer"
        }), this.mustSelect = !1
      }
      update(OO) {
        OO.transactions.some((OO => OO.isUserEvent("input.type"))) ? this.destroy() : this.style.update(OO) && setTimeout((() => this.select(this.lastEvent)), 20)
      }
    }
    const xT = Object.create(null),
      XT = Object.create(null),
      pT = UO.ie && UO.ie_version < 15 || UO.ios && UO.webkit_version < 604;

    function wT(OO, DO, MO) {
      for (let TO of OO.facet(DO)) MO = TO(MO, OO);
      return MO
    }

    function CT(OO, DO) {
      DO = wT(OO.state, dD, DO);
      let MO, {
          state: SO
        } = OO,
        HO = 1,
        IO = SO.toText(DO),
        uO = IO.lines == SO.selection.nL.length;
      if (null != eT && SO.selection.nL.every((OO => OO.empty)) && eT == IO.toString()) {
        let OO = -1;
        MO = SO.changeByRange((MO => {
          let kO = SO.doc.lineAt(MO.from);
          if (kO.from == OO) return {
            range: MO
          };
          OO = kO.from;
          let aO = SO.toText((uO ? IO.line(HO++).text : DO) + SO.lineBreak);
          return {
            changes: {
              from: kO.from,
              insert: aO
            },
            range: TO.i.cursor(MO.from + aO.length)
          }
        }))
      } else MO = uO ? SO.changeByRange((OO => {
        let DO = IO.line(HO++);
        return {
          changes: {
            from: OO.from,
            to: OO.to,
            insert: DO.text
          },
          range: TO.i.cursor(OO.from + DO.length)
        }
      })) : SO.replaceSelection(IO);
      OO.dispatch(MO, {
        userEvent: "input.paste",
        scrollIntoView: !0
      })
    }

    function ZT(OO, DO, MO, SO) {
      if (1 == SO) return TO.i.cursor(DO, MO);
      if (2 == SO) return function(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          SO = OO.charCategorizer(DO),
          HO = OO.doc.lineAt(DO),
          IO = DO - HO.from;
        if (0 == HO.length) return TO.i.cursor(DO);
        0 == IO ? MO = 1 : IO == HO.length && (MO = -1);
        let uO = IO,
          kO = IO;
        MO < 0 ? uO = (0, TO.U)(HO.text, IO, !1) : kO = (0, TO.U)(HO.text, IO);
        let aO = SO(HO.text.slice(uO, kO));
        for (; uO > 0;) {
          let OO = (0, TO.U)(HO.text, uO, !1);
          if (SO(HO.text.slice(OO, uO)) != aO) break;
          uO = OO
        }
        for (; kO < HO.length;) {
          let OO = (0, TO.U)(HO.text, kO);
          if (SO(HO.text.slice(kO, OO)) != aO) break;
          kO = OO
        }
        return TO.i.range(uO + HO.from, kO + HO.from)
      }(OO.state, DO, MO);
      {
        let SO = OO.docView.lineAt(DO, MO),
          HO = OO.state.doc.lineAt(SO ? SO.posAtEnd : DO),
          IO = SO ? SO.posAtStart : HO.from,
          uO = SO ? SO.posAtEnd : HO.to;
        return uO < OO.state.doc.length && uO == HO.to && uO++, TO.i.range(IO, uO)
      }
    }
    XT.scroll = OO => {
      OO.inputState.lastScrollTop = OO.scrollDOM.scrollTop, OO.inputState.lastScrollLeft = OO.scrollDOM.scrollLeft
    }, XT.wheel = XT.mousewheel = OO => {
      OO.inputState.lastWheelEvent = Date.now()
    }, xT.keydown = (OO, DO) => (OO.inputState.setSelectionOrigin("select"), 27 == DO.keyCode && 0 != OO.inputState.tabFocusMode && (OO.inputState.tabFocusMode = Date.now() + 2e3), !1), XT.touchstart = (OO, DO) => {
      let MO = OO.inputState,
        TO = DO.targetTouches[0];
      MO.lastTouchTime = Date.now(), TO && (MO.lastTouchX = TO.clientX, MO.lastTouchY = TO.clientY), MO.setSelectionOrigin("select.pointer")
    }, XT.touchmove = OO => {
      OO.inputState.setSelectionOrigin("select.pointer")
    }, xT.mousedown = (OO, DO) => {
      if (OO.observer.flush(), OO.inputState.lastTouchTime > Date.now() - 2e3) return !1;
      let MO = null;
      for (let TO of OO.state.facet(YD))
        if (MO = TO(OO, DO), MO) break;
      if (MO || 0 != DO.button || (MO = function(OO, DO) {
          let MO = OO.posAndSideAtCoords({
              x: DO.clientX,
              y: DO.clientY
            }, !1),
            SO = RT(DO),
            HO = OO.state.selection;
          return {
            update(OO) {
              OO.docChanged && (MO.pos = OO.changes.mapPos(MO.pos), HO = HO.map(OO.changes))
            },
            get(DO, IO, uO) {
              let kO, aO = OO.posAndSideAtCoords({
                  x: DO.clientX,
                  y: DO.clientY
                }, !1),
                QO = ZT(OO, aO.pos, aO.assoc, SO);
              if (MO.pos != aO.pos && !IO) {
                let DO = ZT(OO, MO.pos, MO.assoc, SO),
                  HO = Math.min(DO.from, QO.from),
                  IO = Math.max(DO.to, QO.to);
                QO = HO < QO.from ? TO.i.range(HO, IO, QO.assoc) : TO.i.range(IO, HO, QO.assoc)
              }
              return IO ? HO.replaceRange(HO.main.extend(QO.from, QO.to, QO.assoc)) : uO && 1 == SO && HO.nL.length > 1 && (kO = function(OO, DO) {
                for (let MO = 0; MO < OO.nL.length; MO++) {
                  let {
                    from: SO,
                    to: HO
                  } = OO.nL[MO];
                  if (SO <= DO && HO >= DO) return TO.i.create(OO.nL.slice(0, MO).concat(OO.nL.slice(MO + 1)), OO.mainIndex == MO ? 0 : OO.mainIndex - (OO.mainIndex > MO ? 1 : 0))
                }
                return null
              }(HO, aO.pos)) ? kO : uO ? HO.addRange(QO) : TO.i.create([QO])
            }
          }
        }(OO, DO)), MO) {
        let TO = !OO.hasFocus;
        OO.inputState.startMouseSelection(new PT(OO, DO, MO, TO)), TO && OO.observer.ignore((() => {
          MD(OO.contentDOM);
          let DO = OO.root.activeElement;
          DO && !DO.contains(OO.contentDOM) && DO.blur()
        }));
        let SO = OO.inputState.mouseSelection;
        if (SO) return SO.start(DO), !1 === SO.dragging
      } else OO.inputState.setSelectionOrigin("select.pointer");
      return !1
    };
    const KT = UO.ie && UO.ie_version <= 11;
    let UT = null,
      sT = 0,
      AT = 0;

    function RT(OO) {
      if (!KT) return OO.detail;
      let DO = UT,
        MO = AT;
      return UT = OO, AT = Date.now(), sT = !DO || MO > Date.now() - 400 && Math.abs(DO.clientX - OO.clientX) < 2 && Math.abs(DO.clientY - OO.clientY) < 2 ? (sT + 1) % 3 : 1
    }

    function jT(OO, DO, MO, TO) {
      if (!(MO = wT(OO.state, dD, MO))) return;
      let SO = OO.posAtCoords({
          x: DO.clientX,
          y: DO.clientY
        }, !1),
        {
          draggedContent: HO
        } = OO.inputState,
        IO = TO && HO && function(OO, DO) {
          let MO = OO.state.facet(iD);
          return MO.length ? MO[0](DO) : UO.mac ? !DO.altKey : !DO.ctrlKey
        }(OO, DO) ? {
          from: HO.from,
          to: HO.to
        } : null,
        uO = {
          from: SO,
          insert: MO
        },
        kO = OO.state.changes(IO ? [IO, uO] : uO);
      OO.focus(), OO.dispatch({
        changes: kO,
        selection: {
          anchor: kO.mapPos(SO, -1),
          head: kO.mapPos(SO, 1)
        },
        userEvent: IO ? "move.drop" : "input.drop"
      }), OO.inputState.draggedContent = null
    }
    xT.dragstart = (OO, DO) => {
      let {
        selection: {
          main: MO
        }
      } = OO.state;
      if (DO.target.draggable) {
        let SO = OO.docView.tile.nearest(DO.target);
        if (SO && SO.isWidget()) {
          let OO = SO.posAtStart,
            DO = OO + SO.length;
          (OO >= MO.to || DO <= MO.from) && (MO = TO.i.range(OO, DO))
        }
      }
      let {
        inputState: SO
      } = OO;
      return SO.mouseSelection && (SO.mouseSelection.dragging = !0), SO.draggedContent = MO, DO.dataTransfer && (DO.dataTransfer.setData("Text", wT(OO.state, qD, OO.state.sliceDoc(MO.from, MO.to))), DO.dataTransfer.effectAllowed = "copyMove"), !1
    }, xT.dragend = OO => (OO.inputState.draggedContent = null, !1), xT.drop = (OO, DO) => {
      if (!DO.dataTransfer) return !1;
      if (OO.state.readOnly) return !0;
      let MO = DO.dataTransfer.files;
      if (MO && MO.length) {
        let TO = Array(MO.length),
          SO = 0,
          HO = () => {
            ++SO == MO.length && jT(OO, DO, TO.filter((OO => null != OO)).join(OO.state.lineBreak), !1)
          };
        for (let OO = 0; OO < MO.length; OO++) {
          let DO = new FileReader;
          DO.onerror = HO, DO.onload = () => {
            /[\x00-\x08\x0e-\x1f]{2}/.test(DO.result) || (TO[OO] = DO.result), HO()
          }, DO.readAsText(MO[OO])
        }
        return !0
      } {
        let MO = DO.dataTransfer.getData("Text");
        if (MO) return jT(OO, DO, MO, !0), !0
      }
      return !1
    }, xT.paste = (OO, DO) => {
      if (OO.state.readOnly) return !0;
      OO.observer.flush();
      let MO = pT ? null : DO.clipboardData;
      return MO ? (CT(OO, MO.getData("text/plain") || MO.getData("text/uri-list")), !0) : (function(OO) {
        let DO = OO.dom.parentNode;
        if (!DO) return;
        let MO = DO.appendChild(document.createElement("textarea"));
        MO.style.cssText = "position: fixed; left: -10000px; top: 10px", MO.focus(), setTimeout((() => {
          OO.focus(), MO.remove(), CT(OO, MO.value)
        }), 50)
      }(OO), !1)
    };
    let eT = null;
    xT.copy = xT.cut = (OO, DO) => {
      if (!cO(OO.contentDOM, OO.observer.selectionRange)) return !1;
      let {
        text: MO,
        nL: TO,
        linewise: SO
      } = function(OO) {
        let DO = [],
          MO = [],
          TO = !1;
        for (let SO of OO.selection.nL) SO.empty || (DO.push(OO.sliceDoc(SO.from, SO.to)), MO.push(SO));
        if (!DO.length) {
          let SO = -1;
          for (let {
              from: TO
            }
            of OO.selection.nL) {
            let HO = OO.doc.lineAt(TO);
            HO.number > SO && (DO.push(HO.text), MO.push({
              from: HO.from,
              to: Math.min(OO.doc.length, HO.to + 1)
            })), SO = HO.number
          }
          TO = !0
        }
        return {
          text: wT(OO, qD, DO.join(OO.lineBreak)),
          nL: MO,
          linewise: TO
        }
      }(OO.state);
      if (!MO && !SO) return !1;
      eT = SO ? MO : null, "cut" != DO.type || OO.state.readOnly || OO.dispatch({
        changes: TO,
        scrollIntoView: !0,
        userEvent: "delete.cut"
      });
      let HO = pT ? null : DO.clipboardData;
      return HO ? (HO.clearData(), HO.setData("text/plain", MO), !0) : (function(OO, DO) {
        let MO = OO.dom.parentNode;
        if (!MO) return;
        let TO = MO.appendChild(document.createElement("textarea"));
        TO.style.cssText = "position: fixed; left: -10000px; top: 10px", TO.value = DO, TO.focus(), TO.selectionEnd = DO.length, TO.selectionStart = 0, setTimeout((() => {
          TO.remove(), OO.focus()
        }), 50)
      }(OO, MO), !1)
    };
    const yT = TO.d.define();

    function iT(OO, DO) {
      let MO = [];
      for (let TO of OO.facet(lD)) {
        let SO = TO(OO, DO);
        SO && MO.push(SO)
      }
      return MO.length ? OO.update({
        effects: MO,
        annotations: yT.of(!0)
      }) : null
    }

    function YT(OO) {
      setTimeout((() => {
        let DO = OO.hasFocus;
        if (DO != OO.inputState.notifiedFocused) {
          let MO = iT(OO.state, DO);
          MO ? OO.dispatch(MO) : OO.update([])
        }
      }), 10)
    }
    XT.focus = OO => {
      OO.inputState.lastFocusTime = Date.now(), OO.scrollDOM.scrollTop || !OO.inputState.lastScrollTop && !OO.inputState.lastScrollLeft || (OO.scrollDOM.scrollTop = OO.inputState.lastScrollTop, OO.scrollDOM.scrollLeft = OO.inputState.lastScrollLeft), YT(OO)
    }, XT.blur = OO => {
      OO.observer.clearSelectionRange(), YT(OO)
    }, XT.compositionstart = XT.compositionupdate = OO => {
      OO.observer.editContext || (null == OO.inputState.compositionFirstChange && (OO.inputState.compositionFirstChange = !0), OO.inputState.composing < 0 && (OO.inputState.composing = 0))
    }, XT.compositionend = OO => {
      OO.observer.editContext || (OO.inputState.composing = -1, OO.inputState.compositionEndedAt = Date.now(), OO.inputState.compositionPendingKey = !0, OO.inputState.compositionPendingChange = OO.observer.pendingRecords().length > 0, OO.inputState.compositionFirstChange = null, UO.chrome && UO.android ? OO.observer.flushSoon() : OO.inputState.compositionPendingChange ? Promise.resolve().then((() => OO.observer.flush())) : setTimeout((() => {
        OO.inputState.composing < 0 && OO.docView.hasComposition && OO.update([])
      }), 50))
    }, XT.contextmenu = OO => {
      OO.inputState.lastContextMenu = Date.now()
    }, xT.beforeinput = (OO, DO) => {
      var MO, TO;
      if ("insertText" != DO.inputType && "insertCompositionText" != DO.inputType || (OO.inputState.insertingText = DO.data, OO.inputState.insertingTextAt = Date.now()), "insertReplacementText" == DO.inputType && OO.observer.editContext) {
        let TO = null === (MO = DO.dataTransfer) || void 0 === MO ? void 0 : MO.getData("text/plain"),
          SO = DO.getTargetRanges();
        if (TO && SO.length) {
          let DO = SO[0],
            MO = OO.posAtDOM(DO.startContainer, DO.startOffset),
            HO = OO.posAtDOM(DO.endContainer, DO.endOffset);
          return HT(OO, {
            from: MO,
            to: HO,
            insert: OO.state.toText(TO)
          }, null), !0
        }
      }
      let SO;
      if (UO.chrome && UO.android && (SO = LT.find((OO => OO.inputType == DO.inputType))) && (OO.observer.delayAndroidKey(SO.key, SO.keyCode), "Backspace" == SO.key || "Delete" == SO.key)) {
        let DO = (null === (TO = window.visualViewport) || void 0 === TO ? void 0 : TO.height) || 0;
        setTimeout((() => {
          var MO;
          ((null === (MO = window.visualViewport) || void 0 === MO ? void 0 : MO.height) || 0) > DO + 10 && OO.hasFocus && (OO.contentDOM.blur(), OO.focus())
        }), 100)
      }
      return UO.ios && "deleteContentForward" == DO.inputType && OO.observer.flushSoon(), UO.safari && "insertText" == DO.inputType && OO.inputState.composing >= 0 && setTimeout((() => XT.compositionend(OO, DO)), 20), !1
    };
    const WT = new Set;
    const fT = ["pre-wrap", "normal", "pre-line", "break-spaces"];
    let NT = !1;

    function lT() {
      NT = !1
    }
    class dT {
      constructor(OO) {
        this.lineWrapping = OO, this.doc = TO.B.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
      }
      heightForGap(OO, DO) {
        let MO = this.doc.lineAt(DO).number - this.doc.lineAt(OO).number + 1;
        return this.lineWrapping && (MO += Math.max(0, Math.ceil((DO - OO - MO * this.lineLength * .5) / this.lineLength))), this.lineHeight * MO
      }
      heightForLine(OO) {
        if (!this.lineWrapping) return this.lineHeight;
        return (1 + Math.max(0, Math.ceil((OO - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight
      }
      setDoc(OO) {
        return this.doc = OO, this
      }
      mustRefreshForWrapping(OO) {
        return fT.indexOf(OO) > -1 != this.lineWrapping
      }
      mustRefreshForHeights(OO) {
        let DO = !1;
        for (let MO = 0; MO < OO.length; MO++) {
          let TO = OO[MO];
          TO < 0 ? MO++ : this.heightSamples[Math.floor(10 * TO)] || (DO = !0, this.heightSamples[Math.floor(10 * TO)] = !0)
        }
        return DO
      }
      refresh(OO, DO, MO, TO, SO, HO) {
        let IO = fT.indexOf(OO) > -1,
          uO = Math.abs(DO - this.lineHeight) > .3 || this.lineWrapping != IO || Math.abs(MO - this.charWidth) > .1;
        if (this.lineWrapping = IO, this.lineHeight = DO, this.charWidth = MO, this.textHeight = TO, this.lineLength = SO, uO) {
          this.heightSamples = {};
          for (let OO = 0; OO < HO.length; OO++) {
            let DO = HO[OO];
            DO < 0 ? OO++ : this.heightSamples[Math.floor(10 * DO)] = !0
          }
        }
        return uO
      }
    }
    class qT {
      constructor(OO, DO) {
        this.from = OO, this.heights = DO, this.index = 0
      }
      get more() {
        return this.index < this.heights.length
      }
    }
    class hT {
      constructor(OO, DO, MO, TO, SO) {
        this.from = OO, this.length = DO, this.top = MO, this.height = TO, this._content = SO
      }
      get type() {
        return "number" == typeof this._content ? iO.Text : Array.isArray(this._content) ? this._content : this._content.type
      }
      get to() {
        return this.from + this.length
      }
      get bottom() {
        return this.top + this.height
      }
      get widget() {
        return this._content instanceof NO ? this._content.widget : null
      }
      get widgetLineBreaks() {
        return "number" == typeof this._content ? this._content : 0
      }
      join(OO) {
        let DO = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(OO._content) ? OO._content : [OO]);
        return new hT(this.from, this.length + OO.length, this.top, this.height + OO.height, DO)
      }
    }
    var rT = function(OO) {
      return OO[OO.ByPos = 0] = "ByPos", OO[OO.ByHeight = 1] = "ByHeight", OO[OO.ByPosNoHeight = 2] = "ByPosNoHeight", OO
    }(rT || (rT = {}));
    const cT = .001;
    class JT {
      constructor(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.length = OO, this.height = DO, this.flags = MO
      }
      get outdated() {
        return (2 & this.flags) > 0
      }
      set outdated(OO) {
        this.flags = (OO ? 2 : 0) | -3 & this.flags
      }
      setHeight(OO) {
        this.height != OO && (Math.abs(this.height - OO) > cT && (NT = !0), this.height = OO)
      }
      replace(OO, DO, MO) {
        return JT.of(MO)
      }
      decomposeLeft(OO, DO) {
        DO.push(this)
      }
      decomposeRight(OO, DO) {
        DO.push(this)
      }
      applyChanges(OO, DO, MO, TO) {
        let SO = this,
          HO = MO.doc;
        for (let IO = TO.length - 1; IO >= 0; IO--) {
          let {
            fromA: uO,
            toA: kO,
            fromB: aO,
            toB: QO
          } = TO[IO], LO = SO.lineAt(uO, rT.ByPosNoHeight, MO.setDoc(DO), 0, 0), gO = LO.to >= kO ? LO : SO.lineAt(kO, rT.ByPosNoHeight, MO, 0, 0);
          for (QO += gO.to - kO, kO = gO.to; IO > 0 && LO.from <= TO[IO - 1].toA;) uO = TO[IO - 1].fromA, aO = TO[IO - 1].fromB, IO--, uO < LO.from && (LO = SO.lineAt(uO, rT.ByPosNoHeight, MO, 0, 0));
          aO += LO.from - uO, uO = LO.from;
          let zO = bT.build(MO.setDoc(HO), OO, aO, QO);
          SO = BT(SO, SO.replace(uO, kO, zO))
        }
        return SO.updateHeight(MO, 0)
      }
      static empty() {
        return new tT(0, 0, 0)
      }
      static of (OO) {
        if (1 == OO.length) return OO[0];
        let DO = 0,
          MO = OO.length,
          TO = 0,
          SO = 0;
        for (;;)
          if (DO == MO)
            if (TO > 2 * SO) {
              let SO = OO[DO - 1];
              SO.break ? OO.splice(--DO, 1, SO.left, null, SO.right) : OO.splice(--DO, 1, SO.left, SO.right), MO += 1 + SO.break, TO -= SO.size
            } else {
              if (!(SO > 2 * TO)) break;
              {
                let DO = OO[MO];
                DO.break ? OO.splice(MO, 1, DO.left, null, DO.right) : OO.splice(MO, 1, DO.left, DO.right), MO += 2 + DO.break, SO -= DO.size
              }
            }
        else if (TO < SO) {
          let MO = OO[DO++];
          MO && (TO += MO.size)
        } else {
          let DO = OO[--MO];
          DO && (SO += DO.size)
        }
        let HO = 0;
        return null == OO[DO - 1] ? (HO = 1, DO--) : null == OO[DO] && (HO = 1, MO++), new vT(JT.of(OO.slice(0, DO)), HO, JT.of(OO.slice(MO)))
      }
    }

    function BT(OO, DO) {
      return OO == DO ? OO : (OO.constructor != DO.constructor && (NT = !0), DO)
    }
    JT.prototype.size = 1;
    const mT = YO.replace({});
    class FT extends JT {
      constructor(OO, DO, MO) {
        super(OO, DO), this.deco = MO, this.spaceAbove = 0
      }
      mainBlock(OO, DO) {
        return new hT(DO, this.length, OO + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0)
      }
      blockAt(OO, DO, MO, TO) {
        return this.spaceAbove && OO < MO + this.spaceAbove ? new hT(TO, 0, MO, this.spaceAbove, mT) : this.mainBlock(MO, TO)
      }
      lineAt(OO, DO, MO, TO, SO) {
        let HO = this.mainBlock(TO, SO);
        return this.spaceAbove ? this.blockAt(0, MO, TO, SO).join(HO) : HO
      }
      forEachLine(OO, DO, MO, TO, SO, HO) {
        OO <= SO + this.length && DO >= SO && HO(this.lineAt(0, rT.ByPos, MO, TO, SO))
      }
      setMeasuredHeight(OO) {
        let DO = OO.heights[OO.index++];
        DO < 0 ? (this.spaceAbove = -DO, DO = OO.heights[OO.index++]) : this.spaceAbove = 0, this.setHeight(DO)
      }
      updateHeight(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          MO = arguments.length > 3 ? arguments[3] : void 0;
        return MO && MO.from <= DO && MO.more && this.setMeasuredHeight(MO), this.outdated = !1, this
      }
      toString() {
        return `block(${this.length})`
      }
    }
    class tT extends FT {
      constructor(OO, DO, MO) {
        super(OO, DO, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = MO
      }
      mainBlock(OO, DO) {
        return new hT(DO, this.length, OO + this.spaceAbove, this.height - this.spaceAbove, this.breaks)
      }
      replace(OO, DO, MO) {
        let TO = MO[0];
        return 1 == MO.length && (TO instanceof tT || TO instanceof oT && 4 & TO.flags) && Math.abs(this.length - TO.length) < 10 ? (TO instanceof oT ? TO = new tT(TO.length, this.height, this.spaceAbove) : TO.height = this.height, this.outdated || (TO.outdated = !1), TO) : JT.of(MO)
      }
      updateHeight(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          MO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          TO = arguments.length > 3 ? arguments[3] : void 0;
        return TO && TO.from <= DO && TO.more ? this.setMeasuredHeight(TO) : (MO || this.outdated) && (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, OO.heightForLine(this.length - this.collapsed)) + this.breaks * OO.lineHeight)), this.outdated = !1, this
      }
      toString() {
        return `line(${this.length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`
      }
    }
    class oT extends JT {
      constructor(OO) {
        super(OO, 0)
      }
      heightMetrics(OO, DO) {
        let MO, TO = OO.doc.lineAt(DO).number,
          SO = OO.doc.lineAt(DO + this.length).number,
          HO = SO - TO + 1,
          IO = 0;
        if (OO.lineWrapping) {
          let DO = Math.min(this.height, OO.lineHeight * HO);
          MO = DO / HO, this.length > HO + 1 && (IO = (this.height - DO) / (this.length - HO - 1))
        } else MO = this.height / HO;
        return {
          firstLine: TO,
          lastLine: SO,
          perLine: MO,
          perChar: IO
        }
      }
      blockAt(OO, DO, MO, TO) {
        let {
          firstLine: SO,
          lastLine: HO,
          perLine: IO,
          perChar: uO
        } = this.heightMetrics(DO, TO);
        if (DO.lineWrapping) {
          let SO = TO + (OO < DO.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (OO - MO) / this.height)) * this.length)),
            HO = DO.doc.lineAt(SO),
            kO = IO + HO.length * uO,
            aO = Math.max(MO, OO - kO / 2);
          return new hT(HO.from, HO.length, aO, kO, 0)
        } {
          let TO = Math.max(0, Math.min(HO - SO, Math.floor((OO - MO) / IO))),
            {
              from: uO,
              length: kO
            } = DO.doc.line(SO + TO);
          return new hT(uO, kO, MO + IO * TO, IO, 0)
        }
      }
      lineAt(OO, DO, MO, TO, SO) {
        if (DO == rT.ByHeight) return this.blockAt(OO, MO, TO, SO);
        if (DO == rT.ByPosNoHeight) {
          let {
            from: DO,
            to: TO
          } = MO.doc.lineAt(OO);
          return new hT(DO, TO - DO, 0, 0, 0)
        }
        let {
          firstLine: HO,
          perLine: IO,
          perChar: uO
        } = this.heightMetrics(MO, SO), kO = MO.doc.lineAt(OO), aO = IO + kO.length * uO, QO = kO.number - HO, LO = TO + IO * QO + uO * (kO.from - SO - QO);
        return new hT(kO.from, kO.length, Math.max(TO, Math.min(LO, TO + this.height - aO)), aO, 0)
      }
      forEachLine(OO, DO, MO, TO, SO, HO) {
        OO = Math.max(OO, SO), DO = Math.min(DO, SO + this.length);
        let {
          firstLine: IO,
          perLine: uO,
          perChar: kO
        } = this.heightMetrics(MO, SO);
        for (let aO = OO, QO = TO; aO <= DO;) {
          let DO = MO.doc.lineAt(aO);
          if (aO == OO) {
            let MO = DO.number - IO;
            QO += uO * MO + kO * (OO - SO - MO)
          }
          let TO = uO + kO * DO.length;
          HO(new hT(DO.from, DO.length, QO, TO, 0)), QO += TO, aO = DO.to + 1
        }
      }
      replace(OO, DO, MO) {
        let TO = this.length - DO;
        if (TO > 0) {
          let OO = MO[MO.length - 1];
          OO instanceof oT ? MO[MO.length - 1] = new oT(OO.length + TO) : MO.push(null, new oT(TO - 1))
        }
        if (OO > 0) {
          let DO = MO[0];
          DO instanceof oT ? MO[0] = new oT(OO + DO.length) : MO.unshift(new oT(OO - 1), null)
        }
        return JT.of(MO)
      }
      decomposeLeft(OO, DO) {
        DO.push(new oT(OO - 1), null)
      }
      decomposeRight(OO, DO) {
        DO.push(null, new oT(this.length - OO - 1))
      }
      updateHeight(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          MO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          TO = arguments.length > 3 ? arguments[3] : void 0,
          SO = DO + this.length;
        if (TO && TO.from <= DO + this.length && TO.more) {
          let MO = [],
            HO = Math.max(DO, TO.from),
            IO = -1;
          for (TO.from > DO && MO.push(new oT(TO.from - DO - 1).updateHeight(OO, DO)); HO <= SO && TO.more;) {
            let DO = OO.doc.lineAt(HO).length;
            MO.length && MO.push(null);
            let SO = TO.heights[TO.index++],
              uO = 0;
            SO < 0 && (uO = -SO, SO = TO.heights[TO.index++]), -1 == IO ? IO = SO : Math.abs(SO - IO) >= cT && (IO = -2);
            let kO = new tT(DO, SO, uO);
            kO.outdated = !1, MO.push(kO), HO += DO + 1
          }
          HO <= SO && MO.push(null, new oT(SO - HO).updateHeight(OO, HO));
          let uO = JT.of(MO);
          return (IO < 0 || Math.abs(uO.height - this.height) >= cT || Math.abs(IO - this.heightMetrics(OO, DO).perLine) >= cT) && (NT = !0), BT(this, uO)
        }
        return (MO || this.outdated) && (this.setHeight(OO.heightForGap(DO, DO + this.length)), this.outdated = !1), this
      }
      toString() {
        return `gap(${this.length})`
      }
    }
    class vT extends JT {
      constructor(OO, DO, MO) {
        super(OO.length + DO + MO.length, OO.height + MO.height, DO | (OO.outdated || MO.outdated ? 2 : 0)), this.left = OO, this.right = MO, this.size = OO.size + MO.size
      }
      get break() {
        return 1 & this.flags
      }
      blockAt(OO, DO, MO, TO) {
        let SO = MO + this.left.height;
        return OO < SO ? this.left.blockAt(OO, DO, MO, TO) : this.right.blockAt(OO, DO, SO, TO + this.left.length + this.break)
      }
      lineAt(OO, DO, MO, TO, SO) {
        let HO = TO + this.left.height,
          IO = SO + this.left.length + this.break,
          uO = DO == rT.ByHeight ? OO < HO : OO < IO,
          kO = uO ? this.left.lineAt(OO, DO, MO, TO, SO) : this.right.lineAt(OO, DO, MO, HO, IO);
        if (this.break || (uO ? kO.to < IO : kO.from > IO)) return kO;
        let aO = DO == rT.ByPosNoHeight ? rT.ByPosNoHeight : rT.ByPos;
        return uO ? kO.join(this.right.lineAt(IO, aO, MO, HO, IO)) : this.left.lineAt(IO, aO, MO, TO, SO).join(kO)
      }
      forEachLine(OO, DO, MO, TO, SO, HO) {
        let IO = TO + this.left.height,
          uO = SO + this.left.length + this.break;
        if (this.break) OO < uO && this.left.forEachLine(OO, DO, MO, TO, SO, HO), DO >= uO && this.right.forEachLine(OO, DO, MO, IO, uO, HO);
        else {
          let kO = this.lineAt(uO, rT.ByPos, MO, TO, SO);
          OO < kO.from && this.left.forEachLine(OO, kO.from - 1, MO, TO, SO, HO), kO.to >= OO && kO.from <= DO && HO(kO), DO > kO.to && this.right.forEachLine(kO.to + 1, DO, MO, IO, uO, HO)
        }
      }
      replace(OO, DO, MO) {
        let TO = this.left.length + this.break;
        if (DO < TO) return this.balanced(this.left.replace(OO, DO, MO), this.right);
        if (OO > this.left.length) return this.balanced(this.left, this.right.replace(OO - TO, DO - TO, MO));
        let SO = [];
        OO > 0 && this.decomposeLeft(OO, SO);
        let HO = SO.length;
        for (let IO of MO) SO.push(IO);
        if (OO > 0 && VT(SO, HO - 1), DO < this.length) {
          let OO = SO.length;
          this.decomposeRight(DO, SO), VT(SO, OO)
        }
        return JT.of(SO)
      }
      decomposeLeft(OO, DO) {
        let MO = this.left.length;
        if (OO <= MO) return this.left.decomposeLeft(OO, DO);
        DO.push(this.left), this.break && (MO++, OO >= MO && DO.push(null)), OO > MO && this.right.decomposeLeft(OO - MO, DO)
      }
      decomposeRight(OO, DO) {
        let MO = this.left.length,
          TO = MO + this.break;
        if (OO >= TO) return this.right.decomposeRight(OO - TO, DO);
        OO < MO && this.left.decomposeRight(OO, DO), this.break && OO < TO && DO.push(null), DO.push(this.right)
      }
      balanced(OO, DO) {
        return OO.size > 2 * DO.size || DO.size > 2 * OO.size ? JT.of(this.break ? [OO, null, DO] : [OO, DO]) : (this.left = BT(this.left, OO), this.right = BT(this.right, DO), this.setHeight(OO.height + DO.height), this.outdated = OO.outdated || DO.outdated, this.size = OO.size + DO.size, this.length = OO.length + this.break+DO.length, this)
      }
      updateHeight(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          MO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          TO = arguments.length > 3 ? arguments[3] : void 0,
          {
            left: SO,
            right: HO
          } = this,
          IO = DO + SO.length + this.break,
          uO = null;
        return TO && TO.from <= DO + SO.length && TO.more ? uO = SO = SO.updateHeight(OO, DO, MO, TO) : SO.updateHeight(OO, DO, MO), TO && TO.from <= IO + HO.length && TO.more ? uO = HO = HO.updateHeight(OO, IO, MO, TO) : HO.updateHeight(OO, IO, MO), uO ? this.balanced(SO, HO) : (this.height = this.left.height + this.right.height, this.outdated = !1, this)
      }
      toString() {
        return this.left + (this.break ? " " : "-") + this.right
      }
    }

    function VT(OO, DO) {
      let MO, TO;
      null == OO[DO] && (MO = OO[DO - 1]) instanceof oT && (TO = OO[DO + 1]) instanceof oT && OO.splice(DO - 1, 3, new oT(MO.length + 1 + TO.length))
    }
    class bT {
      constructor(OO, DO) {
        this.pos = OO, this.oracle = DO, this.nodes = [], this.lineStart = -1, this.lineEnd = -1, this.covering = null, this.writtenTo = OO
      }
      get isCovered() {
        return this.covering && this.nodes[this.nodes.length - 1] == this.covering
      }
      span(OO, DO) {
        if (this.lineStart > -1) {
          let OO = Math.min(DO, this.lineEnd),
            MO = this.nodes[this.nodes.length - 1];
          MO instanceof tT ? MO.length += OO - this.pos : (OO > this.pos || !this.isCovered) && this.nodes.push(new tT(OO - this.pos, -1, 0)), this.writtenTo = OO, DO > OO && (this.nodes.push(null), this.writtenTo++, this.lineStart = -1)
        }
        this.pos = DO
      }
      point(OO, DO, MO) {
        if (OO < DO || MO.heightRelevant) {
          let TO = MO.widget ? MO.widget.estimatedHeight : 0,
            SO = MO.widget ? MO.widget.lineBreaks : 0;
          TO < 0 && (TO = this.oracle.lineHeight);
          let HO = DO - OO;
          MO.block ? this.pSO(new FT(HO, TO, MO)) : (HO || SO || TO >= 5) && this.addLineDeco(TO, SO, HO)
        } else DO > OO && this.span(OO, DO);
        this.lineEnd > -1 && this.lineEnd < this.pos && (this.lineEnd = this.oracle.doc.lineAt(this.pos).to)
      }
      enterLine() {
        if (this.lineStart > -1) return;
        let {
          from: OO,
          to: DO
        } = this.oracle.doc.lineAt(this.pos);
        this.lineStart = OO, this.lineEnd = DO, this.writtenTo < OO && ((this.writtenTo < OO - 1 || null == this.nodes[this.nodes.length - 1]) && this.nodes.push(this.blankContent(this.writtenTo, OO - 1)), this.nodes.push(null)), this.pos > OO && this.nodes.push(new tT(this.pos - OO, -1, 0)), this.writtenTo = this.pos
      }
      blankContent(OO, DO) {
        let MO = new oT(DO - OO);
        return this.oracle.doc.lineAt(OO).to == DO && (MO.flags |= 4), MO
      }
      ensureLine() {
        this.enterLine();
        let OO = this.nodes.length ? this.nodes[this.nodes.length - 1] : null;
        if (OO instanceof tT) return OO;
        let DO = new tT(0, -1, 0);
        return this.nodes.push(DO), DO
      }
      pSO(OO) {
        this.enterLine();
        let DO = OO.deco;
        DO && DO.startSide > 0 && !this.isCovered && this.ensureLine(), this.nodes.push(OO), this.writtenTo = this.pos = this.pos + OO.length, DO && DO.endSide > 0 && (this.covering = OO)
      }
      addLineDeco(OO, DO, MO) {
        let TO = this.ensureLine();
        TO.length += MO, TO.collapsed += MO, TO.widgetHeight = Math.max(TO.widgetHeight, OO), TO.breaks += DO, this.writtenTo = this.pos = this.pos + MO
      }
      finish(OO) {
        let DO = 0 == this.nodes.length ? null : this.nodes[this.nodes.length - 1];
        !(this.lineStart > -1) || DO instanceof tT || this.isCovered ? (this.writtenTo < this.pos || null == DO) && this.nodes.push(this.blankContent(this.writtenTo, this.pos)) : this.nodes.push(new tT(0, -1, 0));
        let MO = OO;
        for (let TO of this.nodes) TO instanceof tT && TO.updateHeight(this.oracle, MO), MO += TO ? TO.length : 1;
        return this.nodes
      }
      static build(OO, DO, MO, SO) {
        let HO = new bT(MO, OO);
        return TO.u.spans(DO, MO, SO, HO, 0), HO.finish(MO)
      }
    }
    class GT {
      constructor() {
        this.changes = []
      }
      compareRange() {}
      comparePoint(OO, DO, MO, TO) {
        (OO < DO || MO && MO.heightRelevant || TO && TO.heightRelevant) && dO(OO, DO, this.changes, 5)
      }
    }

    function nT(OO, DO) {
      let MO = OO.getBoundingClientRect(),
        TO = OO.ownerDocument,
        SO = TO.defaultView || window,
        HO = Math.max(0, MO.left),
        IO = Math.min(SO.innerWidth, MO.right),
        uO = Math.max(0, MO.top),
        kO = Math.min(SO.innerHeight, MO.bottom);
      for (let aO = OO.parentNode; aO && aO != TO.body;)
        if (1 == aO.nodeType) {
          let DO = aO,
            MO = window.getComputedStyle(DO);
          if ((DO.scrollHeight > DO.clientHeight || DO.scrollWidth > DO.clientWidth) && "visible" != MO.overflow) {
            let MO = DO.getBoundingClientRect();
            HO = Math.max(HO, MO.left), IO = Math.min(IO, MO.right), uO = Math.max(uO, MO.top), kO = Math.min(aO == OO.parentNode ? SO.innerHeight : kO, MO.bottom)
          }
          aO = "absolute" == MO.position || "fixed" == MO.position ? DO.offsetParent : DO.parentNode
        } else {
          if (11 != aO.nodeType) break;
          aO = aO.host
        } return {
        left: HO - MO.left,
        right: Math.max(HO, IO) - MO.left,
        top: uO - (MO.top + DO),
        bottom: Math.max(uO, kO) - (MO.top + DO)
      }
    }

    function OS(OO, DO) {
      let MO = OO.getBoundingClientRect();
      return {
        left: 0,
        right: MO.right - MO.left,
        top: DO,
        bottom: MO.bottom - (MO.top + DO)
      }
    }
    class DS {
      constructor(OO, DO, MO, TO) {
        this.from = OO, this.to = DO, this.size = MO, this.displaySize = TO
      }
      static same(OO, DO) {
        if (OO.length != DO.length) return !1;
        for (let MO = 0; MO < OO.length; MO++) {
          let TO = OO[MO],
            SO = DO[MO];
          if (TO.from != SO.from || TO.to != SO.to || TO.size != SO.size) return !1
        }
        return !0
      }
      draw(OO, DO) {
        return YO.replace({
          widget: new MS(this.displaySize * (DO ? OO.scaleY : OO.scaleX), DO)
        }).range(this.from, this.to)
      }
    }
    class MS extends yO {
      constructor(OO, DO) {
        super(), this.size = OO, this.vertical = DO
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
    class TS {
      constructor(OO, DO) {
        this.view = OO, this.state = DO, this.pixelViewport = {
          left: 0,
          right: window.innerWidth,
          top: 0,
          bottom: 0
        }, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos = 0, this.scrollAnchorHeight = -1, this.scaler = uS, this.scrollTarget = null, this.printing = !1, this.mustMeasureContent = !0, this.defaultTextDirection = aD.LTR, this.HMO = [], this.mustEnforceCursorAssoc = !1;
        let MO = DO.facet(nD).some((OO => "function" != typeof OO && "cm-lineWrapping" == OO.class));
        this.heightOracle = new dT(MO), this.stateDeco = kS(DO), this.heightMap = JT.empty().applyChanges(this.stateDeco, TO.B.empty, this.heightOracle.setDoc(DO.doc), [new aM(0, 0, 0, DO.doc.length)]);
        for (let TO = 0; TO < 2 && (this.viewport = this.getViewport(0, null), this.updateForViewport()); TO++);
        this.updateViewportLines(), this.lineGaps = this.ensureLineGaps([]), this.lineGapDeco = YO.set(this.lineGaps.map((OO => OO.draw(this, !1)))), this.scrollParent = OO.scrollDOM, this.computeVisibleRanges()
      }
      updateForViewport() {
        let OO = [this.viewport],
          {
            main: DO
          } = this.state.selection;
        for (let MO = 0; MO <= 1; MO++) {
          let TO = MO ? DO.head : DO.anchor;
          if (!OO.some((OO => {
              let {
                from: DO,
                to: MO
              } = OO;
              return TO >= DO && TO <= MO
            }))) {
            let {
              from: DO,
              to: MO
            } = this.lineBlockAt(TO);
            OO.push(new SS(DO, MO))
          }
        }
        return this.viewports = OO.sort(((OO, DO) => OO.from - DO.from)), this.updateScaler()
      }
      updateScaler() {
        let OO = this.scaler;
        return this.scaler = this.heightMap.height <= 7e6 ? uS : new aS(this.heightOracle, this.heightMap, this.viewports), OO.eq(this.scaler) ? 0 : 2
      }
      updateViewportLines() {
        this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (OO => {
          this.viewportLines.push(QS(OO, this.scaler))
        }))
      }
      update(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.state = OO.state;
        let MO = this.stateDeco;
        this.stateDeco = kS(this.state);
        let SO = OO.changedRanges,
          HO = aM.extendWithRanges(SO, function(OO, DO, MO) {
            let SO = new GT;
            return TO.u.compare(OO, DO, MO, SO, 0), SO.changes
          }(MO, this.stateDeco, OO ? OO.changes : TO.ChangeSet.empty(this.state.doc.length))),
          IO = this.heightMap.height,
          uO = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset);
        lT(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, OO.startState.doc, this.heightOracle.setDoc(this.state.doc), HO), (this.heightMap.height != IO || NT) && (OO.flags |= 2), uO ? (this.scrollAnchorPos = OO.changes.mapPos(uO.from, -1), this.scrollAnchorHeight = uO.top) : (this.scrollAnchorPos = -1, this.scrollAnchorHeight = IO);
        let kO = HO.length ? this.mapViewport(this.viewport, OO.changes) : this.viewport;
        (DO && (DO.range.head < kO.from || DO.range.head > kO.to) || !this.viewportIsAppropriate(kO)) && (kO = this.getViewport(0, DO));
        let aO = kO.from != this.viewport.from || kO.to != this.viewport.to;
        this.viewport = kO, OO.flags |= this.updateForViewport(), (aO || !OO.changes.empty || 2 & OO.flags) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, OO.changes))), OO.flags |= this.computeVisibleRanges(OO.changes), DO && (this.scrollTarget = DO), !this.mustEnforceCursorAssoc && (OO.selectionSet || OO.focusChanged) && OO.view.lineWrapping && OO.state.selection.main.empty && OO.state.selection.main.assoc && !OO.state.facet(rD) && (this.mustEnforceCursorAssoc = !0)
      }
      measure() {
        let {
          view: OO
        } = this, DO = OO.contentDOM, MO = window.getComputedStyle(DO), SO = this.heightOracle, HO = MO.whiteSpace;
        this.defaultTextDirection = "rtl" == MO.direction ? aD.RTL : aD.LTR;
        let IO = this.heightOracle.mustRefreshForWrapping(HO) || "refresh" === this.mustMeasureContent,
          uO = DO.getBoundingClientRect(),
          kO = IO || this.mustMeasureContent || this.contentDOMHeight != uO.height;
        this.contentDOMHeight = uO.height, this.mustMeasureContent = !1;
        let aO = 0,
          QO = 0;
        if (uO.width && uO.height) {
          let {
            scaleX: OO,
            scaleY: MO
          } = bO(DO, uO);
          (OO > .005 && Math.abs(this.scaleX - OO) > .005 || MO > .005 && Math.abs(this.scaleY - MO) > .005) && (this.scaleX = OO, this.scaleY = MO, aO |= 16, IO = kO = !0)
        }
        let LO = (parseInt(MO.paddingTop) || 0) * this.scaleY,
          gO = (parseInt(MO.paddingBottom) || 0) * this.scaleY;
        this.paddingTop == LO && this.paddingBottom == gO || (this.paddingTop = LO, this.paddingBottom = gO, aO |= 18), this.editorWidth != OO.scrollDOM.clientWidth && (SO.lineWrapping && (kO = !0), this.editorWidth = OO.scrollDOM.clientWidth, aO |= 16);
        let zO = GO(this.view.contentDOM, !1).y;
        zO != this.scrollParent && (this.scrollParent = zO, this.scrollAnchorHeight = -1, this.scrollOffset = 0);
        let EO = this.getScrollOffset();
        this.scrollOffset != EO && (this.scrollAnchorHeight = -1, this.scrollOffset = EO), this.scrolledToBottom = HD(this.scrollParent || OO.win);
        let PO = (this.printing ? OS : nT)(DO, this.paddingTop),
          xO = PO.top - this.pixelViewport.top,
          XO = PO.bottom - this.pixelViewport.bottom;
        this.pixelViewport = PO;
        let pO = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left;
        if (pO != this.inView && (this.inView = pO, pO && (kO = !0)), !this.inView && !this.scrollTarget && ! function(OO) {
            let DO = OO.getBoundingClientRect(),
              MO = OO.ownerDocument.defaultView || window;
            return DO.left < MO.innerWidth && DO.right > 0 && DO.top < MO.innerHeight && DO.bottom > 0
          }(OO.dom)) return 0;
        let wO = uO.width;
        if (this.contentDOMWidth == wO && this.editorHeight == OO.scrollDOM.clientHeight || (this.contentDOMWidth = uO.width, this.editorHeight = OO.scrollDOM.clientHeight, aO |= 16), kO) {
          let DO = OO.docView.measureVisibleLineHeights(this.viewport);
          if (SO.mustRefreshForHeights(DO) && (IO = !0), IO || SO.lineWrapping && Math.abs(wO - this.contentDOMWidth) > SO.charWidth) {
            let {
              lineHeight: MO,
              charWidth: TO,
              textHeight: uO
            } = OO.docView.measureTextSize();
            IO = MO > 0 && SO.refresh(HO, MO, TO, uO, Math.max(5, wO / TO), DO), IO && (OO.docView.minWidth = 0, aO |= 16)
          }
          xO > 0 && XO > 0 ? QO = Math.max(xO, XO) : xO < 0 && XO < 0 && (QO = Math.min(xO, XO)), lT();
          for (let MO of this.viewports) {
            let HO = MO.from == this.viewport.from ? DO : OO.docView.measureVisibleLineHeights(MO);
            this.heightMap = (IO ? JT.empty().applyChanges(this.stateDeco, TO.B.empty, this.heightOracle, [new aM(0, 0, 0, OO.state.doc.length)]) : this.heightMap).updateHeight(SO, 0, IO, new qT(MO.from, HO))
          }
          NT && (aO |= 2)
        }
        let CO = !this.viewportIsAppropriate(this.viewport, QO) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
        return CO && (2 & aO && (aO |= this.updateScaler()), this.viewport = this.getViewport(QO, this.scrollTarget), aO |= this.updateForViewport()), (2 & aO || CO) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(IO ? [] : this.lineGaps, OO)), aO |= this.computeVisibleRanges(), this.mustEnforceCursorAssoc && (this.mustEnforceCursorAssoc = !1, OO.docView.enforceCursorAssoc()), aO
      }
      get visibleTop() {
        return this.scaler.fromDOM(this.pixelViewport.top)
      }
      get visibleBottom() {
        return this.scaler.fromDOM(this.pixelViewport.bottom)
      }
      getViewport(OO, DO) {
        let MO = .5 - Math.max(-.5, Math.min(.5, OO / 1e3 / 2)),
          TO = this.heightMap,
          SO = this.heightOracle,
          {
            visibleTop: HO,
            visibleBottom: IO
          } = this,
          uO = new SS(TO.lineAt(HO - 1e3 * MO, rT.ByHeight, SO, 0, 0).from, TO.lineAt(IO + 1e3 * (1 - MO), rT.ByHeight, SO, 0, 0).to);
        if (DO) {
          let {
            head: OO
          } = DO.range;
          if (OO < uO.from || OO > uO.to) {
            let MO, HO = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top),
              IO = TO.lineAt(OO, rT.ByPos, SO, 0, 0);
            MO = "center" == DO.y ? (IO.top + IO.bottom) / 2 - HO / 2 : "start" == DO.y || "nearest" == DO.y && OO < uO.from ? IO.top : IO.bottom - HO, uO = new SS(TO.lineAt(MO - 500, rT.ByHeight, SO, 0, 0).from, TO.lineAt(MO + HO + 500, rT.ByHeight, SO, 0, 0).to)
          }
        }
        return uO
      }
      mapViewport(OO, DO) {
        let MO = DO.mapPos(OO.from, -1),
          TO = DO.mapPos(OO.to, 1);
        return new SS(this.heightMap.lineAt(MO, rT.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(TO, rT.ByPos, this.heightOracle, 0, 0).to)
      }
      viewportIsAppropriate(OO) {
        let {
          from: DO,
          to: MO
        } = OO, TO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!this.inView) return !0;
        let {
          top: SO
        } = this.heightMap.lineAt(DO, rT.ByPos, this.heightOracle, 0, 0), {
          bottom: HO
        } = this.heightMap.lineAt(MO, rT.ByPos, this.heightOracle, 0, 0), {
          visibleTop: IO,
          visibleBottom: uO
        } = this;
        return (0 == DO || SO <= IO - Math.max(10, Math.min(-TO, 250))) && (MO == this.state.doc.length || HO >= uO + Math.max(10, Math.min(TO, 250))) && SO > IO - 2e3 && HO < uO + 2e3
      }
      mapLineGaps(OO, DO) {
        if (!OO.length || DO.empty) return OO;
        let MO = [];
        for (let TO of OO) DO.touchesRange(TO.from, TO.to) || MO.push(new DS(DO.mapPos(TO.from), DO.mapPos(TO.to), TO.size, TO.displaySize));
        return MO
      }
      ensureLineGaps(OO, DO) {
        let MO = this.heightOracle.lineWrapping,
          SO = MO ? 1e4 : 2e3,
          HO = SO >> 1,
          IO = SO << 1;
        if (this.defaultTextDirection != aD.LTR && !MO) return [];
        let uO = [],
          kO = (SO, IO, aO, QO) => {
            if (IO - SO < HO) return;
            let LO = this.state.selection.main,
              gO = [LO.from];
            LO.empty || gO.push(LO.to);
            for (let OO of gO)
              if (OO > SO && OO < IO) return kO(SO, OO - 10, aO, QO), void kO(OO + 10, IO, aO, QO);
            let zO = function(OO, DO) {
              for (let MO of OO)
                if (DO(MO)) return MO;
              return
            }(OO, (OO => OO.from >= aO.from && OO.to <= aO.to && Math.abs(OO.from - SO) < HO && Math.abs(OO.to - IO) < HO && !gO.some((DO => OO.from < DO && OO.to > DO))));
            if (!zO) {
              if (IO < aO.to && DO && MO && DO.HMO.some((OO => OO.from <= IO && OO.to >= IO))) {
                let OO = DO.moveToLineBoundary(TO.i.cursor(IO), !1, !0).head;
                OO > SO && (IO = OO)
              }
              let OO = this.gapSize(aO, SO, IO, QO);
              zO = new DS(SO, IO, OO, MO || OO < 2e6 ? OO : 2e6)
            }
            uO.push(zO)
          },
          aO = DO => {
            if (DO.length < IO || DO.type != iO.Text) return;
            let HO = function(OO, DO, MO) {
              let SO = [],
                HO = OO,
                IO = 0;
              TO.u.spans(MO, OO, DO, {
                span() {},
                point(OO, DO) {
                  OO > HO && (SO.push({
                    from: HO,
                    to: OO
                  }), IO += OO - HO), HO = DO
                }
              }, 20), HO < DO && (SO.push({
                from: HO,
                to: DO
              }), IO += DO - HO);
              return {
                total: IO,
                nL: SO
              }
            }(DO.from, DO.to, this.stateDeco);
            if (HO.total < IO) return;
            let uO, aO, QO = this.scrollTarget ? this.scrollTarget.range.head : null;
            if (MO) {
              let OO, MO, TO = SO / this.heightOracle.lineLength * this.heightOracle.lineHeight;
              if (null != QO) {
                let SO = IS(HO, QO),
                  IO = ((this.visibleBottom - this.visibleTop) / 2 + TO) / DO.height;
                OO = SO - IO, MO = SO + IO
              } else OO = (this.visibleTop - DO.top - TO) / DO.height, MO = (this.visibleBottom - DO.top + TO) / DO.height;
              uO = HS(HO, OO), aO = HS(HO, MO)
            } else {
              let MO = HO.total * this.heightOracle.charWidth,
                TO = SO * this.heightOracle.charWidth,
                IO = 0;
              if (MO > 2e6)
                for (let SO of OO) SO.from >= DO.from && SO.from < DO.to && SO.size != SO.displaySize && SO.from * this.heightOracle.charWidth + IO < this.pixelViewport.left && (IO = SO.size - SO.displaySize);
              let kO, LO, gO = this.pixelViewport.left + IO,
                zO = this.pixelViewport.right + IO;
              if (null != QO) {
                let OO = IS(HO, QO),
                  DO = ((zO - gO) / 2 + TO) / MO;
                kO = OO - DO, LO = OO + DO
              } else kO = (gO - TO) / MO, LO = (zO + TO) / MO;
              uO = HS(HO, kO), aO = HS(HO, LO)
            }
            uO > DO.from && kO(DO.from, uO, DO, HO), aO < DO.to && kO(aO, DO.to, DO, HO)
          };
        for (let TO of this.viewportLines) Array.isArray(TO.type) ? TO.type.forEach(aO) : aO(TO);
        return uO
      }
      gapSize(OO, DO, MO, TO) {
        let SO = IS(TO, MO) - IS(TO, DO);
        return this.heightOracle.lineWrapping ? OO.height * SO : TO.total * this.heightOracle.charWidth * SO
      }
      updateLineGaps(OO) {
        DS.same(OO, this.lineGaps) || (this.lineGaps = OO, this.lineGapDeco = YO.set(OO.map((OO => OO.draw(this, this.heightOracle.lineWrapping)))))
      }
      computeVisibleRanges(OO) {
        let DO = this.stateDeco;
        this.lineGaps.length && (DO = DO.concat(this.lineGapDeco));
        let MO = [];
        TO.u.spans(DO, this.viewport.from, this.viewport.to, {
          span(OO, DO) {
            MO.push({
              from: OO,
              to: DO
            })
          },
          point() {}
        }, 20);
        let SO = 0;
        if (MO.length != this.HMO.length) SO = 12;
        else
          for (let TO = 0; TO < MO.length && !(8 & SO); TO++) {
            let DO = this.HMO[TO],
              HO = MO[TO];
            DO.from == HO.from && DO.to == HO.to || (SO |= 4, OO && OO.mapPos(DO.from, -1) == HO.from && OO.mapPos(DO.to, 1) == HO.to || (SO |= 8))
          }
        return this.HMO = MO, SO
      }
      lineBlockAt(OO) {
        return OO >= this.viewport.from && OO <= this.viewport.to && this.viewportLines.find((DO => DO.from <= OO && DO.to >= OO)) || QS(this.heightMap.lineAt(OO, rT.ByPos, this.heightOracle, 0, 0), this.scaler)
      }
      lineBlockAtHeight(OO) {
        return OO >= this.viewportLines[0].top && OO <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((DO => DO.top <= OO && DO.bottom >= OO)) || QS(this.heightMap.lineAt(this.scaler.fromDOM(OO), rT.ByHeight, this.heightOracle, 0, 0), this.scaler)
      }
      getScrollOffset() {
        return (this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top) * this.scaleY
      }
      scrollAnchorAt(OO) {
        let DO = this.lineBlockAtHeight(OO + 8);
        return DO.from >= this.viewport.from || this.viewportLines[0].top - OO > 200 ? DO : this.viewportLines[0]
      }
      elementAtHeight(OO) {
        return QS(this.heightMap.blockAt(this.scaler.fromDOM(OO), this.heightOracle, 0, 0), this.scaler)
      }
      get docHeight() {
        return this.scaler.toDOM(this.heightMap.height)
      }
      get contentHeight() {
        return this.docHeight + this.paddingTop + this.paddingBottom
      }
    }
    class SS {
      constructor(OO, DO) {
        this.from = OO, this.to = DO
      }
    }

    function HS(OO, DO) {
      let {
        total: MO,
        nL: TO
      } = OO;
      if (DO <= 0) return TO[0].from;
      if (DO >= 1) return TO[TO.length - 1].to;
      let SO = Math.floor(MO * DO);
      for (let HO = 0;; HO++) {
        let {
          from: OO,
          to: DO
        } = TO[HO], MO = DO - OO;
        if (SO <= MO) return OO + SO;
        SO -= MO
      }
    }

    function IS(OO, DO) {
      let MO = 0;
      for (let {
          from: TO,
          to: SO
        }
        of OO.nL) {
        if (DO <= SO) {
          MO += DO - TO;
          break
        }
        MO += SO - TO
      }
      return MO / OO.total
    }
    const uS = {
      toDOM: OO => OO,
      fromDOM: OO => OO,
      scale: 1,
      eq(OO) {
        return OO == this
      }
    };

    function kS(OO) {
      let DO = OO.facet(OM).filter((OO => "function" != typeof OO)),
        MO = OO.facet(MM).filter((OO => "function" != typeof OO));
      return MO.length && DO.push(TO.u.join(MO)), DO
    }
    class aS {
      constructor(OO, DO, MO) {
        let TO = 0,
          SO = 0,
          HO = 0;
        this.viewports = MO.map((MO => {
          let {
            from: SO,
            to: HO
          } = MO, IO = DO.lineAt(SO, rT.ByPos, OO, 0, 0).top, uO = DO.lineAt(HO, rT.ByPos, OO, 0, 0).bottom;
          return TO += uO - IO, {
            from: SO,
            to: HO,
            top: IO,
            bottom: uO,
            domTop: 0,
            domBottom: 0
          }
        })), this.scale = (7e6 - TO) / (DO.height - TO);
        for (let IO of this.viewports) IO.domTop = HO + (IO.top - SO) * this.scale, HO = IO.domBottom = IO.domTop + (IO.bottom - IO.top), SO = IO.bottom
      }
      toDOM(OO) {
        for (let DO = 0, MO = 0, TO = 0;; DO++) {
          let SO = DO < this.viewports.length ? this.viewports[DO] : null;
          if (!SO || OO < SO.top) return TO + (OO - MO) * this.scale;
          if (OO <= SO.bottom) return SO.domTop + (OO - SO.top);
          MO = SO.bottom, TO = SO.domBottom
        }
      }
      fromDOM(OO) {
        for (let DO = 0, MO = 0, TO = 0;; DO++) {
          let SO = DO < this.viewports.length ? this.viewports[DO] : null;
          if (!SO || OO < SO.domTop) return MO + (OO - TO) / this.scale;
          if (OO <= SO.domBottom) return SO.top + (OO - SO.domTop);
          MO = SO.bottom, TO = SO.domBottom
        }
      }
      eq(OO) {
        return OO instanceof aS && (this.scale == OO.scale && this.viewports.length == OO.viewports.length && this.viewports.every(((DO, MO) => DO.from == OO.viewports[MO].from && DO.to == OO.viewports[MO].to)))
      }
    }

    function QS(OO, DO) {
      if (1 == DO.scale) return OO;
      let MO = DO.toDOM(OO.top),
        TO = DO.toDOM(OO.bottom);
      return new hT(OO.from, OO.length, MO, TO - MO, Array.isArray(OO._content) ? OO._content.map((OO => QS(OO, DO))) : OO._content)
    }
    const LS = TO.l.define({
        combine: OO => OO.join(" ")
      }),
      gS = TO.l.define({
        combine: OO => OO.indexOf(!0) > -1
      }),
      zS = SO.d.newName(),
      ES = SO.d.newName(),
      PS = SO.d.newName(),
      xS = {
        "&light": "." + ES,
        "&dark": "." + PS
      };

    function XS(OO, DO, MO) {
      return new SO.d(DO, {
        finish: DO => /&/.test(DO) ? DO.replace(/&\w*/, (DO => {
          if ("&" == DO) return OO;
          if (!MO || !MO[DO]) throw new RangeError(`Unsupported selector: ${DO}`);
          return MO[DO]
        })) : OO + " " + DO
      })
    }
    const pS = XS("." + zS, {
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
      }, xS),
      wS = {
        childList: !0,
        characterData: !0,
        subtree: !0,
        attributes: !0,
        characterDataOldValue: !0
      },
      CS = UO.ie && UO.ie_version <= 11;
    class ZS {
      constructor(OO) {
        this.view = OO, this.active = !1, this.editContext = null, this.selectionRange = new nO, this.selectionChanged = !1, this.delayedFlush = -1, this.resizeTimeout = -1, this.queue = [], this.delayedAndroidKey = null, this.flushingAndroidKey = -1, this.lastChange = 0, this.scrollTargets = [], this.intersection = null, this.resizeScroll = null, this.intersecting = !1, this.gapIntersection = null, this.gaps = [], this.printQuery = null, this.parentCheck = -1, this.dom = OO.contentDOM, this.observer = new MutationObserver((DO => {
          for (let OO of DO) this.queue.push(OO);
          (UO.ie && UO.ie_version <= 11 || UO.ios && OO.composing) && DO.some((OO => "childList" == OO.type && OO.removedNodes.length || "characterData" == OO.type && OO.oldValue.length > OO.target.nodeValue.length)) ? this.flushSoon() : this.flush()
        })), !window.EditContext || !UO.android || !1 === OO.constructor.EDIT_CONTEXT || UO.chrome && UO.chrome_version < 126 || (this.editContext = new sS(OO), OO.state.facet(tD) && (OO.contentDOM.editContext = this.editContext.editContext)), CS && (this.onCharData = OO => {
          this.queue.push({
            target: OO.target,
            type: "characterData",
            oldValue: OO.prevValue
          }), this.flushSoon()
        }), this.onSelectionChange = this.onSelectionChange.bind(this), this.Mw = this.Mw.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), "function" == typeof ResizeObserver && (this.resizeScroll = new ResizeObserver((() => {
          var OO;
          (null === (OO = this.view.docView) || void 0 === OO ? void 0 : OO.lastUpdate) < Date.now() - 75 && this.Mw()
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
      Mw() {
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
        if (this.gapIntersection && (OO.length != this.gaps.length || this.gaps.some(((DO, MO) => DO != OO[MO])))) {
          this.gapIntersection.disconnect();
          for (let DO of OO) this.gapIntersection.observe(DO);
          this.gaps = OO
        }
      }
      onSelectionChange(OO) {
        let DO = this.selectionChanged;
        if (!this.readSelectionRange() || this.delayedAndroidKey) return;
        let {
          view: MO
        } = this, TO = this.selectionRange;
        if (MO.state.facet(tD) ? MO.root.activeElement != this.dom : !cO(this.dom, TO)) return;
        let SO = TO.anchorNode && MO.docView.tile.nearest(TO.anchorNode);
        SO && SO.isWidget() && SO.widget.ignoreEvent(OO) ? DO || (this.selectionChanged = !1) : (UO.ie && UO.ie_version <= 11 || UO.android && UO.chrome) && !MO.state.selection.main.empty && TO.focusNode && BO(TO.focusNode, TO.focusOffset, TO.anchorNode, TO.anchorOffset) ? this.flushSoon() : this.flush(!1)
      }
      readSelectionRange() {
        let {
          view: OO
        } = this, DO = hO(OO.root);
        if (!DO) return !1;
        let MO = UO.safari && 11 == OO.root.nodeType && OO.root.activeElement == this.dom && function(OO, DO) {
          if (DO.getComposedRanges) {
            let MO = DO.getComposedRanges(OO.root)[0];
            if (MO) return US(OO, MO)
          }
          let MO = null;

          function TO(OO) {
            OO.preventDefault(), OO.stopImmediatePropagation(), MO = OO.getTargetRanges()[0]
          }
          return OO.contentDOM.addEventListener("beforeinput", TO, !0), OO.dom.ownerDocument.execCommand("indent"), OO.contentDOM.removeEventListener("beforeinput", TO, !0), MO ? US(OO, MO) : null
        }(this.view, DO) || DO;
        if (!MO || this.selectionRange.eq(MO)) return !1;
        let TO = cO(this.dom, MO);
        return TO && !this.selectionChanged && OO.inputState.lastFocusTime > Date.now() - 200 && OO.inputState.lastTouchTime < Date.now() - 300 && function(OO, DO) {
          let MO = DO.focusNode,
            TO = DO.focusOffset;
          if (!MO || DO.anchorNode != MO || DO.anchorOffset != TO) return !1;
          for (TO = Math.min(TO, oO(MO));;)
            if (TO) {
              if (1 != MO.nodeType) return !1;
              let OO = MO.childNodes[TO - 1];
              "false" == OO.contentEditable ? TO-- : (MO = OO, TO = oO(MO))
            } else {
              if (MO == OO) return !0;
              TO = mO(MO), MO = MO.parentNode
            }
        }(this.dom, MO) ? (this.view.inputState.lastFocusTime = 0, OO.docView.updateSelection(), !1) : (this.selectionRange.setRange(MO), TO && (this.selectionChanged = !0), !0)
      }
      setSelectionRange(OO, DO) {
        this.selectionRange.set(OO.node, OO.offset, DO.node, DO.offset), this.selectionChanged = !1
      }
      clearSelectionRange() {
        this.selectionRange.set(null, 0, null, 0)
      }
      listenForScroll() {
        this.parentCheck = -1;
        let OO = 0,
          DO = null;
        for (let MO = this.dom; MO;)
          if (1 == MO.nodeType) !DO && OO < this.scrollTargets.length && this.scrollTargets[OO] == MO ? OO++ : DO || (DO = this.scrollTargets.slice(0, OO)), DO && DO.push(MO), MO = MO.assignedSlot || MO.parentNode;
          else {
            if (11 != MO.nodeType) break;
            MO = MO.host
          } if (OO < this.scrollTargets.length && !DO && (DO = this.scrollTargets.slice(0, OO)), DO) {
          for (let OO of this.scrollTargets) OO.removeEventListener("scroll", this.onScroll);
          for (let OO of this.scrollTargets = DO) OO.addEventListener("scroll", this.onScroll)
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
        this.active || (this.observer.observe(this.dom, wS), CS && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.active = !0)
      }
      stop() {
        this.active && (this.active = !1, this.observer.disconnect(), CS && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData))
      }
      clear() {
        this.processRecords(), this.queue.length = 0, this.selectionChanged = !1
      }
      delayAndroidKey(OO, DO) {
        var MO;
        if (!this.delayedAndroidKey) {
          let OO = () => {
            let OO = this.delayedAndroidKey;
            if (OO) {
              this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = OO.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && OO.force && SD(this.dom, OO.key, OO.keyCode)
            }
          };
          this.flushingAndroidKey = this.view.win.requestAnimationFrame(OO)
        }
        this.delayedAndroidKey && "Enter" != OO || (this.delayedAndroidKey = {
          key: OO,
          keyCode: DO,
          force: this.lastChange < Date.now() - 50 || !!(null === (MO = this.delayedAndroidKey) || void 0 === MO ? void 0 : MO.force)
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
        let DO = -1,
          MO = -1,
          TO = !1;
        for (let SO of OO) {
          let OO = this.readMutation(SO);
          OO && (OO.typeOver && (TO = !0), -1 == DO ? ({
            from: DO,
            to: MO
          } = OO) : (DO = Math.min(OO.from, DO), MO = Math.max(OO.to, MO)))
        }
        return {
          from: DO,
          to: MO,
          typeOver: TO
        }
      }
      readChange() {
        let {
          from: OO,
          to: DO,
          typeOver: MO
        } = this.processRecords(), TO = this.selectionChanged && cO(this.dom, this.selectionRange);
        if (OO < 0 && !TO) return null;
        OO > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
        let SO = new MT(this.view, OO, DO, MO);
        return this.view.docView.domChanged = {
          newSel: SO.newSel ? SO.newSel.main : null
        }, SO
      }
      flush() {
        let OO = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.delayedFlush >= 0 || this.delayedAndroidKey) return !1;
        OO && this.readSelectionRange();
        let DO = this.readChange();
        if (!DO) return this.view.requestMeasure(), !1;
        let MO = this.view.state,
          TO = ST(this.view, DO);
        return this.view.state == MO && (DO.domChanged || DO.newSel && !uT(this.view.state.selection, DO.newSel.main)) && this.view.update([]), TO
      }
      readMutation(OO) {
        let DO = this.view.docView.tile.nearest(OO.target);
        if (!DO || DO.isWidget()) return null;
        if (DO.markDirty("attributes" == OO.type), "childList" == OO.type) {
          let MO = KS(DO, OO.previousSibling || OO.target.previousSibling, -1),
            TO = KS(DO, OO.nextSibling || OO.target.nextSibling, 1);
          return {
            from: MO ? DO.posAfter(MO) : DO.posAtStart,
            to: TO ? DO.posBefore(TO) : DO.posAtEnd,
            typeOver: !1
          }
        }
        return "characterData" == OO.type ? {
          from: DO.posAtStart,
          to: DO.posAtEnd,
          typeOver: OO.target.nodeValue == OO.oldValue
        } : null
      }
      setWindow(OO) {
        OO != this.win && (this.removeWindowListeners(this.win), this.win = OO, this.addWindowListeners(this.win))
      }
      addWindowListeners(OO) {
        OO.addEventListener("resize", this.Mw), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : OO.addEventListener("beforeprint", this.onPrint), OO.addEventListener("scroll", this.onScroll), OO.document.addEventListener("selectionchange", this.onSelectionChange)
      }
      removeWindowListeners(OO) {
        OO.removeEventListener("scroll", this.onScroll), OO.removeEventListener("resize", this.Mw), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : OO.removeEventListener("beforeprint", this.onPrint), OO.document.removeEventListener("selectionchange", this.onSelectionChange)
      }
      update(OO) {
        this.editContext && (this.editContext.update(OO), OO.startState.facet(tD) != OO.state.facet(tD) && (OO.view.contentDOM.editContext = OO.state.facet(tD) ? this.editContext.editContext : null))
      }
      destroy() {
        var OO, DO, MO;
        this.stop(), null === (OO = this.intersection) || void 0 === OO || OO.disconnect(), null === (DO = this.gapIntersection) || void 0 === DO || DO.disconnect(), null === (MO = this.resizeScroll) || void 0 === MO || MO.disconnect();
        for (let TO of this.scrollTargets) TO.removeEventListener("scroll", this.onScroll);
        this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null, this.editContext.destroy())
      }
    }

    function KS(OO, DO, MO) {
      for (; DO;) {
        let TO = gM.get(DO);
        if (TO && TO.parent == OO) return TO;
        let SO = DO.parentNode;
        DO = SO != OO.dom ? SO : MO > 0 ? DO.nextSibling : DO.previousSibling
      }
      return null
    }

    function US(OO, DO) {
      let MO = DO.startContainer,
        TO = DO.startOffset,
        SO = DO.endContainer,
        HO = DO.endOffset,
        IO = OO.docView.domAtPos(OO.state.selection.main.anchor, 1);
      return BO(IO.node, IO.offset, SO, HO) && ([MO, TO, SO, HO] = [SO, HO, MO, TO]), {
        anchorNode: MO,
        anchorOffset: TO,
        focusNode: SO,
        focusOffset: HO
      }
    }
    class sS {
      constructor(OO) {
        this.from = 0, this.to = 0, this.pendingContextChange = null, this.handlers = Object.create(null), this.composing = null, this.resetRange(OO.state);
        let DO = this.editContext = new window.EditContext({
          text: OO.state.doc.sliceString(this.from, this.to),
          selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, OO.state.selection.main.anchor))),
          selectionEnd: this.toContextPos(OO.state.selection.main.head)
        });
        this.handlers.textupdate = MO => {
          let SO = OO.state.selection.main,
            {
              anchor: HO,
              head: IO
            } = SO,
            uO = this.toEditorPos(MO.updateRangeStart),
            kO = this.toEditorPos(MO.updateRangeEnd);
          OO.inputState.composing >= 0 && !this.composing && (this.composing = {
            contextBase: MO.updateRangeStart,
            editorBase: uO,
            drifted: !1
          });
          let aO = kO - uO > MO.text.length;
          uO == this.from && HO < this.from ? uO = HO : kO == this.to && HO > this.to && (kO = HO);
          let QO = IT(OO.state.sliceDoc(uO, kO), MO.text, (aO ? SO.from : SO.to) - uO, aO ? "end" : null);
          if (!QO) {
            let DO = TO.i.single(this.toEditorPos(MO.selectionStart), this.toEditorPos(MO.selectionEnd));
            return void(uT(DO, SO) || OO.dispatch({
              selection: DO,
              userEvent: "select"
            }))
          }
          let LO = {
            from: QO.from + uO,
            to: QO.toA + uO,
            insert: TO.B.of(MO.text.slice(QO.from, QO.toB).split("\n"))
          };
          if ((UO.mac || UO.android) && LO.from == IO - 1 && /^\. ?$/.test(MO.text) && "off" == OO.contentDOM.getAttribute("autocorrect") && (LO = {
              from: uO,
              to: kO,
              insert: TO.B.of([MO.text.replace(".", " ")])
            }), this.pendingContextChange = LO, !OO.state.readOnly) {
            let DO = this.to - this.from + (LO.to - LO.from + LO.insert.length);
            HT(OO, LO, TO.i.single(this.toEditorPos(MO.selectionStart, DO), this.toEditorPos(MO.selectionEnd, DO)))
          }
          this.pendingContextChange && (this.revertPending(OO.state), this.setSelection(OO.state)), LO.from < LO.to && !LO.insert.length && OO.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(DO.text.slice(Math.max(0, MO.updateRangeStart - 1), Math.min(DO.text.length, MO.updateRangeStart + 1))) && this.handlers.compositionend(MO)
        }, this.handlers.characterboundsupdate = MO => {
          let TO = [],
            SO = null;
          for (let DO = this.toEditorPos(MO.rangeStart), HO = this.toEditorPos(MO.rangeEnd); DO < HO; DO++) {
            let MO = OO.coordsForChar(DO);
            SO = MO && new DOMRect(MO.left, MO.top, MO.right - MO.left, MO.bottom - MO.top) || SO || new DOMRect, TO.push(SO)
          }
          DO.updateCharacterBounds(MO.rangeStart, TO)
        }, this.handlers.textformatupdate = DO => {
          let MO = [];
          for (let OO of DO.getTextFormats()) {
            let DO = OO.underlineStyle,
              TO = OO.underlineThickness;
            if (!/none/i.test(DO) && !/none/i.test(TO)) {
              let SO = this.toEditorPos(OO.rangeStart),
                HO = this.toEditorPos(OO.rangeEnd);
              if (SO < HO) {
                let OO = `text-decoration: underline ${/^[a-z]/.test(DO)?DO+" ":"Dashed"==DO?"dashed ":"Squiggle"==DO?"wavy ":""}${/thin/i.test(TO)?1:2}px`;
                MO.push(YO.mark({
                  attributes: {
                    style: OO
                  }
                }).range(SO, HO))
              }
            }
          }
          OO.dispatch({
            effects: mD.of(YO.set(MO))
          })
        }, this.handlers.compositionstart = () => {
          OO.inputState.composing < 0 && (OO.inputState.composing = 0, OO.inputState.compositionFirstChange = !0)
        }, this.handlers.compositionend = () => {
          if (OO.inputState.composing = -1, OO.inputState.compositionFirstChange = null, this.composing) {
            let {
              drifted: DO
            } = this.composing;
            this.composing = null, DO && this.reset(OO.state)
          }
        };
        for (let MO in this.handlers) DO.addEventListener(MO, this.handlers[MO]);
        this.measureReq = {
          read: OO => {
            this.editContext.updateControlBounds(OO.contentDOM.getBoundingClientRect());
            let DO = hO(OO.root);
            DO && DO.rangeCount && this.editContext.updateSelectionBounds(DO.getRangeAt(0).getBoundingClientRect())
          }
        }
      }
      applyEdits(OO) {
        let DO = 0,
          MO = !1,
          TO = this.pendingContextChange;
        return OO.changes.iterChanges(((SO, HO, IO, uO, kO) => {
          if (MO) return;
          let aO = kO.length - (HO - SO);
          if (TO && HO >= TO.to) {
            if (TO.from == SO && TO.to == HO && TO.insert.eq(kO)) return TO = this.pendingContextChange = null, DO += aO, void(this.to += aO);
            TO = null, this.revertPending(OO.state)
          }
          if (SO += DO, (HO += DO) <= this.from) this.from += aO, this.to += aO;
          else if (SO < this.to) {
            if (SO < this.from || HO > this.to || this.to - this.from + kO.length > 3e4) return void(MO = !0);
            this.editContext.updateText(this.toContextPos(SO), this.toContextPos(HO), kO.toString()), this.to += aO
          }
          DO += aO
        })), TO && !MO && this.revertPending(OO.state), !MO
      }
      update(OO) {
        let DO = this.pendingContextChange,
          MO = OO.startState.selection.main;
        this.composing && (this.composing.drifted || !OO.changes.touchesRange(MO.from, MO.to) && OO.transactions.some((OO => !OO.isUserEvent("input.type") && OO.changes.touchesRange(this.from, this.to)))) ? (this.composing.drifted = !0, this.composing.editorBase = OO.changes.mapPos(this.composing.editorBase)) : this.applyEdits(OO) && this.rangeIsValid(OO.state) ? (OO.docChanged || OO.selectionSet || DO) && this.setSelection(OO.state) : (this.pendingContextChange = null, this.reset(OO.state)), (OO.geometryChanged || OO.docChanged || OO.selectionSet) && OO.view.requestMeasure(this.measureReq)
      }
      resetRange(OO) {
        let {
          head: DO
        } = OO.selection.main;
        this.from = Math.max(0, DO - 1e4), this.to = Math.min(OO.doc.length, DO + 1e4)
      }
      reset(OO) {
        this.resetRange(OO), this.editContext.updateText(0, this.editContext.text.length, OO.doc.sliceString(this.from, this.to)), this.setSelection(OO)
      }
      revertPending(OO) {
        let DO = this.pendingContextChange;
        this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(DO.from), this.toContextPos(DO.from + DO.insert.length), OO.doc.sliceString(DO.from, DO.to))
      }
      setSelection(OO) {
        let {
          main: DO
        } = OO.selection, MO = this.toContextPos(Math.max(this.from, Math.min(this.to, DO.anchor))), TO = this.toContextPos(DO.head);
        this.editContext.selectionStart == MO && this.editContext.selectionEnd == TO || this.editContext.updateSelection(MO, TO)
      }
      rangeIsValid(OO) {
        let {
          head: DO
        } = OO.selection.main;
        return !(this.from > 0 && DO - this.from < 500 || this.to < OO.doc.length && this.to - DO < 500 || this.to - this.from > 3e4)
      }
      toEditorPos(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.to - this.from;
        OO = Math.min(OO, DO);
        let MO = this.composing;
        return MO && MO.drifted ? MO.editorBase + (OO - MO.contextBase) : OO + this.from
      }
      toContextPos(OO) {
        let DO = this.composing;
        return DO && DO.drifted ? DO.contextBase + (OO - DO.editorBase) : OO - this.from
      }
      destroy() {
        for (let OO in this.handlers) this.editContext.removeEventListener(OO, this.handlers[OO])
      }
    }
    class AS {
      get state() {
        return this.viewState.state
      }
      get viewport() {
        return this.viewState.viewport
      }
      get HMO() {
        return this.viewState.HMO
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
        var DO;
        this.plugins = [], this.pluginMap = new Map, this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.contentDOM = document.createElement("div"), this.scrollDOM = document.createElement("div"), this.scrollDOM.tabIndex = -1, this.scrollDOM.className = "cm-scroller", this.scrollDOM.appendChild(this.contentDOM), this.announceDOM = document.createElement("div"), this.announceDOM.className = "cm-announced", this.announceDOM.setAttribute("aria-live", "polite"), this.dom = document.createElement("div"), this.dom.appendChild(this.announceDOM), this.dom.appendChild(this.scrollDOM), OO.parent && OO.parent.appendChild(this.dom);
        let {
          dispatch: MO
        } = OO;
        this.dispatchTransactions = OO.dispatchTransactions || MO && (OO => OO.forEach((OO => MO(OO, this)))) || (OO => this.update(OO)), this.dispatch = this.dispatch.bind(this), this._root = OO.root || function(OO) {
          for (; OO;) {
            if (OO && (9 == OO.nodeType || 11 == OO.nodeType && OO.host)) return OO;
            OO = OO.assignedSlot || OO.parentNode
          }
          return null
        }(OO.parent) || document, this.viewState = new TS(this, OO.state || TO.k.create(OO)), OO.scrollTo && OO.scrollTo.is(BD) && (this.viewState.scrollTarget = OO.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(vD).map((OO => new bD(OO)));
        for (let TO of this.plugins) TO.update(this);
        this.observer = new ZS(this), this.inputState = new kT(this), this.inputState.ensureHandlers(this.plugins), this.docView = new lM(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), (null === (DO = document.fonts) || void 0 === DO ? void 0 : DO.ready) && document.fonts.ready.then((() => {
          this.viewState.mustMeasureContent = "refresh", this.requestMeasure()
        }))
      }
      dispatch() {
        for (var OO = arguments.length, DO = new Array(OO), MO = 0; MO < OO; MO++) DO[MO] = arguments[MO];
        let SO = 1 == DO.length && DO[0] instanceof TO.C ? DO : 1 == DO.length && Array.isArray(DO[0]) ? DO[0] : [this.state.update(...DO)];
        this.dispatchTransactions(SO, this)
      }
      update(OO) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.update are not allowed while an update is in progress");
        let DO, MO = !1,
          SO = !1,
          HO = this.state;
        for (let TO of OO) {
          if (TO.startState != HO) throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
          HO = TO.state
        }
        if (this.destroyed) return void(this.viewState.state = HO);
        let IO = this.hasFocus,
          uO = 0,
          kO = null;
        OO.some((OO => OO.annotation(yT))) ? (this.inputState.notifiedFocused = IO, uO = 1) : IO != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = IO, kO = iT(HO, IO), kO || (uO = 1));
        let aO = this.observer.delayedAndroidKey,
          QO = null;
        if (aO ? (this.observer.clearDelayedAndroidKey(), QO = this.observer.readChange(), (QO && !this.state.doc.eq(HO.doc) || !this.state.selection.eq(HO.selection)) && (QO = null)) : this.observer.clear(), HO.facet(TO.k.phrases) != this.state.facet(TO.k.phrases)) return this.setState(HO);
        DO = QM.create(this, HO, OO), DO.flags |= uO;
        let LO = this.viewState.scrollTarget;
        try {
          this.updateState = 2;
          for (let DO of OO) {
            if (LO && (LO = LO.map(DO.changes)), DO.scrollIntoView) {
              let {
                main: OO
              } = DO.state.selection, {
                x: MO,
                y: SO
              } = this.state.facet(AS.cursorScrollMargin);
              LO = new JD(OO.empty ? OO : TO.i.cursor(OO.head, OO.head > OO.anchor ? -1 : 1), "nearest", "nearest", SO, MO)
            }
            for (let OO of DO.effects) OO.is(BD) && (LO = OO.value.clip(this.state))
          }
          this.viewState.update(DO, LO), this.bidiCache = eS.update(this.bidiCache, DO.changes), DO.empty || (this.updatePlugins(DO), this.inputState.update(DO)), MO = this.docView.update(DO), this.state.facet(kM) != this.styleModules && this.mountStyles(), SO = this.updateAttrs(), this.showAnnouncements(OO), this.docView.updateSelection(MO, OO.some((OO => OO.isUserEvent("select.pointer"))))
        } finally {
          this.updateState = 0
        }
        if (DO.startState.facet(LS) != DO.state.facet(LS) && (this.viewState.mustMeasureContent = !0), (MO || SO || LO || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), MO && this.docViewUpdate(), !DO.empty)
          for (let TO of this.state.facet(fD)) try {
            TO(DO)
          } catch (gO) {
            FD(this.state, gO, "update listener")
          }(kO || QO) && Promise.resolve().then((() => {
            kO && this.state == kO.startState && this.dispatch(kO), QO && !ST(this, QO) && aO.force && SD(this.contentDOM, aO.key, aO.keyCode)
          }))
      }
      setState(OO) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
        if (this.destroyed) return void(this.viewState.state = OO);
        this.updateState = 2;
        let DO = this.hasFocus;
        try {
          for (let OO of this.plugins) OO.destroy(this);
          this.viewState = new TS(this, OO), this.plugins = OO.facet(vD).map((OO => new bD(OO))), this.pluginMap.clear();
          for (let OO of this.plugins) OO.update(this);
          this.docView.destroy(), this.docView = new lM(this), this.inputState.ensureHandlers(this.plugins), this.mountStyles(), this.updateAttrs(), this.bidiCache = []
        } finally {
          this.updateState = 0
        }
        DO && this.focus(), this.requestMeasure()
      }
      updatePlugins(OO) {
        let DO = OO.startState.facet(vD),
          MO = OO.state.facet(vD);
        if (DO != MO) {
          let TO = [];
          for (let SO of MO) {
            let MO = DO.indexOf(SO);
            if (MO < 0) TO.push(new bD(SO));
            else {
              let DO = this.plugins[MO];
              DO.mustUpdate = OO, TO.push(DO)
            }
          }
          for (let DO of this.plugins) DO.mustUpdate != OO && DO.destroy(this);
          this.plugins = TO, this.pluginMap.clear()
        } else
          for (let TO of this.plugins) TO.mustUpdate = OO;
        for (let TO = 0; TO < this.plugins.length; TO++) this.plugins[TO].update(this);
        DO != MO && this.inputState.ensureHandlers(this.plugins)
      }
      docViewUpdate() {
        for (let DO of this.plugins) {
          let MO = DO.value;
          if (MO && MO.docViewUpdate) try {
            MO.docViewUpdate(this)
          } catch (OO) {
            FD(this.state, OO, "doc view update listener")
          }
        }
      }
      measure() {
        let OO = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.destroyed) return;
        if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) return this.measureScheduled = -1, void this.requestMeasure();
        this.measureScheduled = 0, OO && this.observer.forceFlush();
        let DO = null,
          MO = this.viewState.scrollParent,
          TO = this.viewState.getScrollOffset(),
          {
            scrollAnchorPos: SO,
            scrollAnchorHeight: HO
          } = this.viewState;
        Math.abs(TO - this.viewState.scrollOffset) > 1 && (HO = -1), this.viewState.scrollAnchorHeight = -1;
        try {
          for (let OO = 0;; OO++) {
            if (HO < 0)
              if (HD(MO || this.win)) SO = -1, HO = this.viewState.heightMap.height;
              else {
                let OO = this.viewState.scrollAnchorAt(TO);
                SO = OO.from, HO = OO.top
              } this.updateState = 1;
            let uO = this.viewState.measure();
            if (!uO && !this.measureRequests.length && null == this.viewState.scrollTarget) break;
            if (OO > 5) {
              console.warn(this.measureRequests.length ? "Measure loop restarted more than 5 times" : "Viewport failed to stabilize");
              break
            }
            let kO = [];
            4 & uO || ([this.measureRequests, kO] = [kO, this.measureRequests]);
            let aO = kO.map((OO => {
                try {
                  return OO.read(this)
                } catch (DO) {
                  return FD(this.state, DO), jS
                }
              })),
              QO = QM.create(this, this.state, []),
              LO = !1;
            QO.flags |= uO, DO ? DO.flags |= uO : DO = QO, this.updateState = 2, QO.empty || (this.updatePlugins(QO), this.inputState.update(QO), this.updateAttrs(), LO = this.docView.update(QO), LO && this.docViewUpdate());
            for (let OO = 0; OO < kO.length; OO++)
              if (aO[OO] != jS) try {
                let DO = kO[OO];
                DO.write && DO.write(aO[OO], this)
              } catch (IO) {
                FD(this.state, IO)
              }
            if (LO && this.docView.updateSelection(!0), !QO.viewportChanged && 0 == this.measureRequests.length) {
              if (this.viewState.editorHeight) {
                if (this.viewState.scrollTarget) {
                  this.docView.scrollIntoView(this.viewState.scrollTarget), this.viewState.scrollTarget = null, HO = -1;
                  continue
                } {
                  let OO = ((SO < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(SO).top) - HO) / this.scaleY;
                  if ((OO > 1 || OO < -1) && (MO == this.scrollDOM || this.hasFocus || Math.max(this.inputState.lastWheelEvent, this.inputState.lastTouchTime) > Date.now() - 100)) {
                    TO += OO, MO ? MO.scrollTop += OO : this.win.scrollBy(0, OO), HO = -1;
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
        if (DO && !DO.empty)
          for (let uO of this.state.facet(fD)) uO(DO)
      }
      get themeClasses() {
        return zS + " " + (this.state.facet(gS) ? PS : ES) + " " + this.state.facet(LS)
      }
      updateAttrs() {
        let OO = yS(this, GD, {
            class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
          }),
          DO = {
            spellcheck: "false",
            autocorrect: "off",
            autocapitalize: "off",
            writingsuggestions: "false",
            translate: "no",
            contenteditable: this.state.facet(tD) ? "true" : "false",
            class: "cm-content",
            style: `${UO.tabSize}: ${this.state.tabSize}`,
            role: "textbox",
            "aria-multiline": "true"
          };
        this.state.readOnly && (DO["aria-readonly"] = "true"), yS(this, nD, DO);
        let MO = this.observer.ignore((() => {
          let MO = jO(this.contentDOM, this.contentAttrs, DO),
            TO = jO(this.dom, this.editorAttrs, OO);
          return MO || TO
        }));
        return this.editorAttrs = OO, this.contentAttrs = DO, MO
      }
      showAnnouncements(OO) {
        let DO = !0;
        for (let MO of OO)
          for (let OO of MO.effects)
            if (OO.is(AS.announce)) {
              DO && (this.announceDOM.textContent = ""), DO = !1, this.announceDOM.appendChild(document.createElement("div")).textContent = OO.value
            }
      }
      mountStyles() {
        this.styleModules = this.state.facet(kM);
        let OO = this.state.facet(AS.cspNonce);
        SO.d.mount(this.root, this.styleModules.concat(pS).reverse(), OO ? {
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
            for (let DO = 0; DO < this.measureRequests.length; DO++)
              if (this.measureRequests[DO].key === OO.key) return void(this.measureRequests[DO] = OO);
          this.measureRequests.push(OO)
        }
      }
      plugin(OO) {
        let DO = this.pluginMap.get(OO);
        return (void 0 === DO || DO && DO.plugin != OO) && this.pluginMap.set(OO, DO = this.plugins.find((DO => DO.plugin == OO)) || null), DO && DO.update(this).value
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
      moveByChar(OO, DO, MO) {
        return tM(this, OO, BM(this, OO, DO, MO))
      }
      moveByGroup(OO, DO) {
        return tM(this, OO, BM(this, OO, DO, (DO => function(OO, DO, MO) {
          let SO = OO.state.charCategorizer(DO),
            HO = SO(MO);
          return OO => {
            let DO = SO(OO);
            return HO == TO.g.Space && (HO = DO), HO == DO
          }
        }(this, OO.head, DO))))
      }
      visualLineSide(OO, DO) {
        let MO = this.bidiSpans(OO),
          SO = this.textDirectionAt(OO.from),
          HO = MO[DO ? MO.length - 1 : 0];
        return TO.i.cursor(HO.side(DO, SO) + OO.from, HO.forward(!DO, SO) ? 1 : -1)
      }
      moveToLineBoundary(OO, DO) {
        return function(OO, DO, MO, SO) {
          let HO = JM(OO, DO.head, DO.assoc || -1),
            IO = SO && HO.type == iO.Text && (OO.lineWrapping || HO.widgetLineBreaks) ? OO.coordsAtPos(DO.assoc < 0 && DO.head > HO.from ? DO.head - 1 : DO.head) : null;
          if (IO) {
            let DO = OO.dom.getBoundingClientRect(),
              SO = OO.textDirectionAt(HO.from),
              uO = OO.posAtCoords({
                x: MO == (SO == aD.LTR) ? DO.right - 1 : DO.left + 1,
                y: (IO.top + IO.bottom) / 2
              });
            if (null != uO) return TO.i.cursor(uO, MO ? -1 : 1)
          }
          return TO.i.cursor(MO ? HO.to : HO.from, MO ? -1 : 1)
        }(this, OO, DO, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2])
      }
      moveVertically(OO, DO, MO) {
        return tM(this, OO, function(OO, DO, MO, SO) {
          let HO = DO.head,
            IO = MO ? 1 : -1;
          if (HO == (MO ? OO.state.doc.length : 0)) return TO.i.cursor(HO, DO.assoc);
          let uO, kO = DO.goalColumn,
            aO = OO.contentDOM.getBoundingClientRect(),
            QO = OO.coordsAtPos(HO, DO.assoc || ((DO.empty ? MO : DO.head == DO.from) ? 1 : -1)),
            LO = OO.documentTop;
          if (QO) null == kO && (kO = QO.left - aO.left), uO = IO < 0 ? QO.top : QO.bottom;
          else {
            let DO = OO.viewState.lineBlockAt(HO);
            null == kO && (kO = Math.min(aO.right - aO.left, OO.defaultCharacterWidth * (HO - DO.from))), uO = (IO < 0 ? DO.top : DO.bottom) + LO
          }
          let gO = aO.left + kO,
            zO = OO.viewState.heightOracle.textHeight >> 1,
            EO = null !== SO && void 0 !== SO ? SO : zO;
          for (let PO = 0;; PO += zO) {
            let DO = uO + (EO + PO) * IO,
              SO = vM(OO, {
                x: gO,
                y: DO
              }, !1, IO);
            if (MO ? DO > aO.bottom : DO < aO.top) return TO.i.cursor(SO.pos, SO.assoc);
            let HO = OO.coordsAtPos(SO.pos, SO.assoc),
              QO = HO ? (HO.top + HO.bottom) / 2 : 0;
            if (!HO || (MO ? QO > uO : QO < uO)) return TO.i.cursor(SO.pos, SO.assoc, void 0, kO)
          }
        }(this, OO, DO, MO))
      }
      domAtPos(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return this.docView.domAtPos(OO, DO)
      }
      posAtDOM(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.docView.posFromDOM(OO, DO)
      }
      posAtCoords(OO) {
        let DO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this.readMeasured();
        let MO = vM(this, OO, DO);
        return MO && MO.pos
      }
      posAndSideAtCoords(OO) {
        let DO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return this.readMeasured(), vM(this, OO, DO)
      }
      coordsAtPos(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.readMeasured();
        let MO = this.docView.coordsAt(OO, DO);
        if (!MO || MO.left == MO.right) return MO;
        let TO = this.state.doc.lineAt(OO),
          SO = this.bidiSpans(TO);
        return vO(MO, SO[wD.find(SO, OO - TO.from, -1, DO)].dir == aD.LTR == DO > 0)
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
        return !this.state.facet(hD) || OO < this.viewport.from || OO > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(OO))
      }
      get lineWrapping() {
        return this.viewState.heightOracle.lineWrapping
      }
      bidiSpans(OO) {
        if (OO.length > RS) return AD(OO.length);
        let DO, MO = this.textDirectionAt(OO.from);
        for (let SO of this.bidiCache)
          if (SO.from == OO.from && SO.dir == MO && (SO.fresh || CD(SO.isolates, DO = HM(this, OO)))) return SO.order;
        DO || (DO = HM(this, OO));
        let TO = sD(OO.text, MO, DO);
        return this.bidiCache.push(new eS(OO.from, OO.to, MO, DO, !0, TO)), TO
      }
      get hasFocus() {
        var OO;
        return (this.dom.ownerDocument.hasFocus() || UO.safari && (null === (OO = this.inputState) || void 0 === OO ? void 0 : OO.lastContextMenu) > Date.now() - 3e4) && this.root.activeElement == this.contentDOM
      }
      focus() {
        this.observer.ignore((() => {
          MD(this.contentDOM), this.docView.updateSelection()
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
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var MO, SO, HO, IO;
        return BD.of(new JD("number" == typeof OO ? TO.i.cursor(OO) : OO, null !== (MO = DO.y) && void 0 !== MO ? MO : "nearest", null !== (SO = DO.x) && void 0 !== SO ? SO : "nearest", null !== (HO = DO.yMargin) && void 0 !== HO ? HO : 5, null !== (IO = DO.xMargin) && void 0 !== IO ? IO : 5))
      }
      scrollSnapshot() {
        let {
          scrollTop: OO,
          scrollLeft: DO
        } = this.scrollDOM, MO = this.viewState.scrollAnchorAt(OO);
        return BD.of(new JD(TO.i.cursor(MO.from), "start", "start", MO.top - OO, DO, !0))
      }
      setTabFocusMode(OO) {
        null == OO ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : "boolean" == typeof OO ? this.inputState.tabFocusMode = OO ? 0 : -1 : 0 != this.inputState.tabFocusMode && (this.inputState.tabFocusMode = Date.now() + OO)
      }
      static domEventHandlers(OO) {
        return VD.define((() => ({})), {
          eventHandlers: OO
        })
      }
      static domEventObservers(OO) {
        return VD.define((() => ({})), {
          eventObservers: OO
        })
      }
      static theme(OO, DO) {
        let MO = SO.d.newName(),
          TO = [LS.of(MO), kM.of(XS(`.${MO}`, OO))];
        return DO && DO.dark && TO.push(gS.of(!0)), TO
      }
      static baseTheme(OO) {
        return TO.n.lowest(kM.of(XS("." + zS, OO, xS)))
      }
      static findFromDOM(OO) {
        var DO;
        let MO = OO.querySelector(".cm-content"),
          TO = MO && gM.get(MO) || gM.get(OO);
        return (null === (DO = null === TO || void 0 === TO ? void 0 : TO.root) || void 0 === DO ? void 0 : DO.view) || null
      }
    }
    AS.styleModule = kM, AS.inputHandler = ND, AS.clipboardInputFilter = dD, AS.clipboardOutputFilter = qD, AS.scrollHandler = cD, AS.focusChangeEffect = lD, AS.perLineTextDirection = hD, AS.exceptionSink = WD, AS.updateListener = fD, AS.editable = tD, AS.mouseSelectionStyle = YD, AS.dragMovesSelection = iD, AS.clickAddsSelectionRange = yD, AS.eS = OM, AS.blockWrappers = DM, AS.outerDecorations = MM, AS.atomicRanges = TM, AS.bidiIsolatedRanges = SM, AS.cursorScrollMargin = TO.l.define({
      combine: OO => {
        let DO = 5,
          MO = 5;
        for (let TO of OO) "number" == typeof TO ? DO = MO = TO : ({
          x: DO,
          y: MO
        } = TO);
        return {
          x: DO,
          y: MO
        }
      }
    }), AS.scrollMargins = IM, AS.darkTheme = gS, AS.cspNonce = TO.l.define({
      combine: OO => OO.length ? OO[0] : ""
    }), AS.contentAttributes = nD, AS.editorAttributes = GD, AS.lineWrapping = AS.contentAttributes.of({
      class: "cm-lineWrapping"
    }), AS.announce = TO.y.define();
    const RS = 4096,
      jS = {};
    class eS {
      constructor(OO, DO, MO, TO, SO, HO) {
        this.from = OO, this.to = DO, this.dir = MO, this.isolates = TO, this.fresh = SO, this.order = HO
      }
      static update(OO, DO) {
        if (DO.empty && !OO.some((OO => OO.fresh))) return OO;
        let MO = [],
          TO = OO.length ? OO[OO.length - 1].dir : aD.LTR;
        for (let SO = Math.max(0, OO.length - 10); SO < OO.length; SO++) {
          let HO = OO[SO];
          HO.dir != TO || DO.touchesRange(HO.from, HO.to) || MO.push(new eS(DO.mapPos(HO.from, 1), DO.mapPos(HO.to, -1), HO.dir, HO.isolates, !1, HO.order))
        }
        return MO
      }
    }

    function yS(OO, DO, MO) {
      for (let TO = OO.state.facet(DO), SO = TO.length - 1; SO >= 0; SO--) {
        let DO = TO[SO],
          HO = "function" == typeof DO ? DO(OO) : DO;
        HO && sO(HO, MO)
      }
      return MO
    }
    const iS = UO.mac ? "mac" : UO.windows ? "win" : UO.linux ? "linux" : "key";

    function YS(OO, DO, MO) {
      return DO.altKey && (OO = "Alt-" + OO), DO.ctrlKey && (OO = "Ctrl-" + OO), DO.metaKey && (OO = "Meta-" + OO), !1 !== MO && DO.shiftKey && (OO = "Shift-" + OO), OO
    }
    const WS = TO.n.default(AS.domEventHandlers({
        keydown: (OO, DO) => cS(lS(DO.state), OO, DO, "editor")
      })),
      fS = TO.l.define({
        enables: WS
      }),
      NS = new WeakMap;

    function lS(OO) {
      let DO = OO.facet(fS),
        MO = NS.get(DO);
      return MO || NS.set(DO, MO = function(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iS,
          MO = Object.create(null),
          TO = Object.create(null),
          SO = (OO, DO) => {
            let MO = TO[OO];
            if (null == MO) TO[OO] = DO;
            else if (MO != DO) throw new Error("Key binding " + OO + " is used both as a regular binding and as a multi-stroke prefix")
          },
          HO = (OO, TO, HO, IO, uO) => {
            var kO, aO;
            let QO = MO[OO] || (MO[OO] = Object.create(null)),
              LO = TO.split(/ (?!$)/).map((OO => function(OO, DO) {
                const MO = OO.split(/-(?!$)/);
                let TO, SO, HO, IO, uO = MO[MO.length - 1];
                "Space" == uO && (uO = " ");
                for (let kO = 0; kO < MO.length - 1; ++kO) {
                  const OO = MO[kO];
                  if (/^(cmd|meta|m)$/i.test(OO)) IO = !0;
                  else if (/^a(lt)?$/i.test(OO)) TO = !0;
                  else if (/^(c|ctrl|control)$/i.test(OO)) SO = !0;
                  else if (/^s(hift)?$/i.test(OO)) HO = !0;
                  else {
                    if (!/^mod$/i.test(OO)) throw new Error("Unrecognized modifier name: " + OO);
                    "mac" == DO ? IO = !0 : SO = !0
                  }
                }
                return TO && (uO = "Alt-" + uO), SO && (uO = "Ctrl-" + uO), IO && (uO = "Meta-" + uO), HO && (uO = "Shift-" + uO), uO
              }(OO, DO)));
            for (let DO = 1; DO < LO.length; DO++) {
              let MO = LO.slice(0, DO).join(" ");
              SO(MO, !0), QO[MO] || (QO[MO] = {
                preventDefault: !0,
                stopPropagation: !1,
                run: [DO => {
                  let TO = qS = {
                    view: DO,
                    prefix: MO,
                    scope: OO
                  };
                  return setTimeout((() => {
                    qS == TO && (qS = null)
                  }), hS), !0
                }]
              })
            }
            let gO = LO.join(" ");
            SO(gO, !1);
            let zO = QO[gO] || (QO[gO] = {
              preventDefault: !1,
              stopPropagation: !1,
              run: (null === (aO = null === (kO = QO._any) || void 0 === kO ? void 0 : kO.run) || void 0 === aO ? void 0 : aO.slice()) || []
            });
            HO && zO.run.push(HO), IO && (zO.preventDefault = !0), uO && (zO.stopPropagation = !0)
          };
        for (let IO of OO) {
          let OO = IO.scope ? IO.scope.split(" ") : ["editor"];
          if (IO.any)
            for (let DO of OO) {
              let OO = MO[DO] || (MO[DO] = Object.create(null));
              OO._any || (OO._any = {
                preventDefault: !1,
                stopPropagation: !1,
                run: []
              });
              let {
                any: TO
              } = IO;
              for (let DO in OO) OO[DO].run.push((OO => TO(OO, rS)))
            }
          let TO = IO[DO] || IO.key;
          if (TO)
            for (let DO of OO) HO(DO, TO, IO.run, IO.preventDefault, IO.stopPropagation), IO.shift && HO(DO, "Shift-" + TO, IO.shift, IO.preventDefault, IO.stopPropagation)
        }
        return MO
      }(DO.reduce(((OO, DO) => OO.concat(DO)), []))), MO
    }

    function dS(OO, DO, MO) {
      return cS(lS(OO.state), DO, OO, MO)
    }
    let qS = null;
    const hS = 4e3;
    let rS = null;

    function cS(OO, DO, MO, SO) {
      rS = DO;
      let aO = function(OO) {
          var DO = !(uO && OO.metaKey && OO.shiftKey && !OO.ctrlKey && !OO.altKey || kO && OO.shiftKey && OO.key && 1 == OO.key.length || "Unidentified" == OO.key) && OO.key || (OO.shiftKey ? IO : HO)[OO.keyCode] || OO.key || "Unidentified";
          return "Esc" == DO && (DO = "Escape"), "Del" == DO && (DO = "Delete"), "Left" == DO && (DO = "ArrowLeft"), "Up" == DO && (DO = "ArrowUp"), "Right" == DO && (DO = "ArrowRight"), "Down" == DO && (DO = "ArrowDown"), DO
        }(DO),
        QO = (0, TO.G)(aO, 0),
        LO = (0, TO.K)(QO) == aO.length && " " != aO,
        gO = "",
        zO = !1,
        EO = !1,
        PO = !1;
      qS && qS.view == MO && qS.scope == SO && (gO = qS.prefix + " ", zT.indexOf(DO.keyCode) < 0 && (EO = !0, qS = null));
      let xO, XO, pO = new Set,
        wO = OO => {
          if (OO) {
            for (let DO of OO.run)
              if (!pO.has(DO) && (pO.add(DO), DO(MO))) return OO.stopPropagation && (PO = !0), !0;
            OO.preventDefault && (OO.stopPropagation && (PO = !0), EO = !0)
          }
          return !1
        },
        CO = OO[SO];
      return CO && (wO(CO[gO + YS(aO, DO, !LO)]) ? zO = !0 : !LO || !(DO.altKey || DO.metaKey || DO.ctrlKey) || UO.windows && DO.ctrlKey && DO.altKey || UO.mac && DO.altKey && !DO.ctrlKey && !DO.metaKey || !(xO = HO[DO.keyCode]) || xO == aO ? LO && DO.shiftKey && wO(CO[gO + YS(aO, DO, !0)]) && (zO = !0) : (wO(CO[gO + YS(xO, DO, !0)]) || DO.shiftKey && (XO = IO[DO.keyCode]) != aO && XO != xO && wO(CO[gO + YS(XO, DO, !1)])) && (zO = !0), !zO && wO(CO._any) && (zO = !0)), EO && (zO = !0), zO && PO && DO.stopPropagation(), rS = null, zO
    }
    class JS {
      constructor(OO, DO, MO, TO, SO) {
        this.className = OO, this.left = DO, this.top = MO, this.width = TO, this.height = SO
      }
      draw() {
        let OO = document.createElement("div");
        return OO.className = this.className, this.adjust(OO), OO
      }
      update(OO, DO) {
        return DO.className == this.className && (this.adjust(OO), !0)
      }
      adjust(OO) {
        OO.style.left = this.left + "px", OO.style.top = this.top + "px", null != this.width && (OO.style.width = this.width + "px"), OO.style.height = this.height + "px"
      }
      eq(OO) {
        return this.left == OO.left && this.top == OO.top && this.width == OO.width && this.height == OO.height && this.className == OO.className
      }
      static forRange(OO, DO, MO) {
        if (MO.empty) {
          let TO = OO.coordsAtPos(MO.head, MO.assoc || 1);
          if (!TO) return [];
          let SO = BS(OO);
          return [new JS(DO, TO.left - SO.left, TO.top - SO.top, null, TO.bottom - TO.top)]
        }
        return function(OO, DO, MO) {
          if (MO.to <= OO.viewport.from || MO.from >= OO.viewport.to) return [];
          let TO = Math.max(MO.from, OO.viewport.from),
            SO = Math.min(MO.to, OO.viewport.to),
            HO = OO.textDirection == aD.LTR,
            IO = OO.contentDOM,
            uO = IO.getBoundingClientRect(),
            kO = BS(OO),
            aO = IO.querySelector(".cm-line"),
            QO = aO && window.getComputedStyle(aO),
            LO = uO.left + (QO ? parseInt(QO.paddingLeft) + Math.min(0, parseInt(QO.textIndent)) : 0),
            gO = uO.right - (QO ? parseInt(QO.paddingRight) : 0),
            zO = JM(OO, TO, 1),
            EO = JM(OO, SO, -1),
            PO = zO.type == iO.Text ? zO : null,
            xO = EO.type == iO.Text ? EO : null;
          PO && (OO.lineWrapping || zO.widgetLineBreaks) && (PO = mS(OO, TO, 1, PO));
          xO && (OO.lineWrapping || EO.widgetLineBreaks) && (xO = mS(OO, SO, -1, xO));
          if (PO && xO && PO.from == xO.from && PO.to == xO.to) return pO(wO(MO.from, MO.to, PO));
          {
            let DO = PO ? wO(MO.from, null, PO) : CO(zO, !1),
              TO = xO ? wO(null, MO.to, xO) : CO(EO, !0),
              SO = [];
            return (PO || zO).to < (xO || EO).from - (PO && xO ? 1 : 0) || zO.widgetLineBreaks > 1 && DO.bottom + OO.defaultLineHeight / 2 < TO.top ? SO.push(XO(LO, DO.bottom, gO, TO.top)) : DO.bottom < TO.top && OO.elementAtHeight((DO.bottom + TO.top) / 2).type == iO.Text && (DO.bottom = TO.top = (DO.bottom + TO.top) / 2), pO(DO).concat(SO).concat(pO(TO))
          }

          function XO(OO, MO, TO, SO) {
            return new JS(DO, OO - kO.left, MO - kO.top, Math.max(0, TO - OO), SO - MO)
          }

          function pO(OO) {
            let {
              top: DO,
              bottom: MO,
              horizontal: TO
            } = OO, SO = [];
            for (let HO = 0; HO < TO.length; HO += 2) SO.push(XO(TO[HO], DO, TO[HO + 1], MO));
            return SO
          }

          function wO(DO, MO, TO) {
            let SO = 1e9,
              IO = -1e9,
              uO = [];

            function kO(DO, MO, kO, aO, QO) {
              let zO = OO.coordsAtPos(DO, DO == TO.to ? -2 : 2),
                EO = OO.coordsAtPos(kO, kO == TO.from ? 2 : -2);
              zO && EO && (SO = Math.min(zO.top, EO.top, SO), IO = Math.max(zO.bottom, EO.bottom, IO), QO == aD.LTR ? uO.push(HO && MO ? LO : zO.left, HO && aO ? gO : EO.right) : uO.push(!HO && aO ? LO : EO.left, !HO && MO ? gO : zO.right))
            }
            let aO = null !== DO && void 0 !== DO ? DO : TO.from,
              QO = null !== MO && void 0 !== MO ? MO : TO.to;
            for (let HO of OO.HMO)
              if (HO.to > aO && HO.from < QO)
                for (let TO = Math.max(HO.from, aO), SO = Math.min(HO.to, QO);;) {
                  let HO = OO.state.doc.lineAt(TO);
                  for (let IO of OO.bidiSpans(HO)) {
                    let OO = IO.from + HO.from,
                      uO = IO.to + HO.from;
                    if (OO >= SO) break;
                    uO > TO && kO(Math.max(OO, TO), null == DO && OO <= aO, Math.min(uO, SO), null == MO && uO >= QO, IO.dir)
                  }
                  if (TO = HO.to + 1, TO >= SO) break
                }
            return 0 == uO.length && kO(aO, null == DO, QO, null == MO, OO.textDirection), {
              top: SO,
              bottom: IO,
              horizontal: uO
            }
          }

          function CO(OO, DO) {
            let MO = uO.top + (DO ? OO.top : OO.bottom);
            return {
              top: MO,
              bottom: MO,
              horizontal: []
            }
          }
        }(OO, DO, MO)
      }
    }

    function BS(OO) {
      let DO = OO.scrollDOM.getBoundingClientRect();
      return {
        left: (OO.textDirection == aD.LTR ? DO.left : DO.right - OO.scrollDOM.clientWidth * OO.scaleX) - OO.scrollDOM.scrollLeft * OO.scaleX,
        top: DO.top - OO.scrollDOM.scrollTop * OO.scaleY
      }
    }

    function mS(OO, DO, MO, TO) {
      let SO = OO.coordsAtPos(DO, 2 * MO);
      if (!SO) return TO;
      let HO = OO.dom.getBoundingClientRect(),
        IO = (SO.top + SO.bottom) / 2,
        uO = OO.posAtCoords({
          x: HO.left + 1,
          y: IO
        }),
        kO = OO.posAtCoords({
          x: HO.right - 1,
          y: IO
        });
      return null == uO || null == kO ? TO : {
        from: Math.max(TO.from, Math.min(uO, kO)),
        to: Math.min(TO.to, Math.max(uO, kO))
      }
    }
    class FS {
      constructor(OO, DO) {
        this.view = OO, this.layer = DO, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
          read: this.measure.bind(this),
          write: this.draw.bind(this)
        }, this.dom = OO.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), DO.above && this.dom.classList.add("cm-layer-above"), DO.class && this.dom.classList.add(DO.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this.setOrder(OO.state), OO.requestMeasure(this.measureReq), DO.mount && DO.mount(this.dom, OO)
      }
      update(OO) {
        OO.startState.facet(tS) != OO.state.facet(tS) && this.setOrder(OO.state), (this.layer.update(OO, this.dom) || OO.geometryChanged) && (this.scale(), OO.view.requestMeasure(this.measureReq))
      }
      docViewUpdate(OO) {
        !1 !== this.layer.updateOnDocViewUpdate && OO.requestMeasure(this.measureReq)
      }
      setOrder(OO) {
        let DO = 0,
          MO = OO.facet(tS);
        for (; DO < MO.length && MO[DO] != this.layer;) DO++;
        this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - DO)
      }
      measure() {
        return this.layer.markers(this.view)
      }
      scale() {
        let {
          scaleX: OO,
          scaleY: DO
        } = this.view;
        OO == this.scaleX && DO == this.scaleY || (this.scaleX = OO, this.scaleY = DO, this.dom.style.transform = `scale(${1/OO}, ${1/DO})`)
      }
      draw(OO) {
        if (OO.length != this.drawn.length || OO.some(((OO, DO) => {
            return MO = OO, TO = this.drawn[DO], !(MO.constructor == TO.constructor && MO.eq(TO));
            var MO, TO
          }))) {
          let DO = this.dom.firstChild,
            MO = 0;
          for (let TO of OO) TO.update && DO && TO.constructor && this.drawn[MO].constructor && TO.update(DO, this.drawn[MO]) ? (DO = DO.nextSibling, MO++) : this.dom.insertBefore(TO.draw(), DO);
          for (; DO;) {
            let OO = DO.nextSibling;
            DO.remove(), DO = OO
          }
          this.drawn = OO, UO.webkit && (this.dom.style.display = this.dom.firstChild ? "" : "none")
        }
      }
      destroy() {
        this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove()
      }
    }
    const tS = TO.l.define();

    function oS(OO) {
      return [VD.define((DO => new FS(DO, OO))), tS.of(OO)]
    }
    const vS = TO.l.define({
      combine: OO => (0, TO.M)(OO, {
        cursorBlinkRate: 1200,
        drawRangeCursor: !0,
        iosSelectionHandles: !0
      }, {
        cursorBlinkRate: (OO, DO) => Math.min(OO, DO),
        drawRangeCursor: (OO, DO) => OO || DO
      })
    });

    function VS() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [vS.of(OO), GS, OH, DH, rD.of(!0)]
    }

    function bS(OO) {
      return OO.startState.facet(vS) != OO.state.facet(vS)
    }
    const GS = oS({
      above: !0,
      markers(OO) {
        let {
          state: DO
        } = OO, MO = DO.facet(vS), SO = [];
        for (let HO of DO.selection.nL) {
          let IO = HO == DO.selection.main;
          if (HO.empty || MO.drawRangeCursor && !(IO && UO.ios && MO.iosSelectionHandles)) {
            let DO = IO ? "cm-cursor cm-cursor-primary" : "cm-cursor cm-cursor-secondary",
              MO = HO.empty ? HO : TO.i.cursor(HO.head, HO.assoc);
            for (let TO of JS.forRange(OO, DO, MO)) SO.push(TO)
          }
        }
        return SO
      },
      update(OO, DO) {
        OO.transactions.some((OO => OO.selection)) && (DO.style.animationName = "cm-blink" == DO.style.animationName ? "cm-blink2" : "cm-blink");
        let MO = bS(OO);
        return MO && nS(OO.state, DO), OO.docChanged || OO.selectionSet || MO
      },
      mount(OO, DO) {
        nS(DO.state, OO)
      },
      class: "cm-cursorLayer"
    });

    function nS(OO, DO) {
      DO.style.animationDuration = OO.facet(vS).cursorBlinkRate + "ms"
    }
    const OH = oS({
        above: !1,
        markers(OO) {
          let DO = [],
            {
              main: MO,
              nL: SO
            } = OO.state.selection;
          for (let TO of SO)
            if (!TO.empty)
              for (let MO of JS.forRange(OO, "cm-selectionBackground", TO)) DO.push(MO);
          if (UO.ios && !MO.empty && OO.state.facet(vS).iosSelectionHandles) {
            for (let SO of JS.forRange(OO, "cm-selectionHandle cm-selectionHandle-start", TO.i.cursor(MO.from, 1))) DO.push(SO);
            for (let SO of JS.forRange(OO, "cm-selectionHandle cm-selectionHandle-end", TO.i.cursor(MO.to, 1))) DO.push(SO)
          }
          return DO
        },
        update: (OO, DO) => OO.docChanged || OO.selectionSet || OO.viewportChanged || bS(OO),
        class: "cm-selectionLayer"
      }),
      DH = TO.n.highest(AS.theme({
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
      MH = TO.y.define({
        map: (OO, DO) => null == OO ? null : DO.mapPos(OO)
      }),
      TH = TO.A.define({
        create: () => null,
        update: (OO, DO) => (null != OO && (OO = DO.changes.mapPos(OO)), DO.effects.reduce(((OO, DO) => DO.is(MH) ? DO.value : OO), OO))
      }),
      SH = VD.fromClass(class {
        constructor(OO) {
          this.view = OO, this.cursor = null, this.measureReq = {
            read: this.readPos.bind(this),
            write: this.drawCursor.bind(this)
          }
        }
        update(OO) {
          var DO;
          let MO = OO.state.field(TH);
          null == MO ? null != this.cursor && (null === (DO = this.cursor) || void 0 === DO || DO.remove(), this.cursor = null) : (this.cursor || (this.cursor = this.view.scrollDOM.appendChild(document.createElement("div")), this.cursor.className = "cm-dropCursor"), (OO.startState.field(TH) != MO || OO.docChanged || OO.geometryChanged) && this.view.requestMeasure(this.measureReq))
        }
        readPos() {
          let {
            view: OO
          } = this, DO = OO.state.field(TH), MO = null != DO && OO.coordsAtPos(DO);
          if (!MO) return null;
          let TO = OO.scrollDOM.getBoundingClientRect();
          return {
            left: MO.left - TO.left + OO.scrollDOM.scrollLeft * OO.scaleX,
            top: MO.top - TO.top + OO.scrollDOM.scrollTop * OO.scaleY,
            height: MO.bottom - MO.top
          }
        }
        drawCursor(OO) {
          if (this.cursor) {
            let {
              scaleX: DO,
              scaleY: MO
            } = this.view;
            OO ? (this.cursor.style.left = OO.left / DO + "px", this.cursor.style.top = OO.top / MO + "px", this.cursor.style.height = OO.height / MO + "px") : this.cursor.style.left = "-100000px"
          }
        }
        destroy() {
          this.cursor && this.cursor.remove()
        }
        setDropPos(OO) {
          this.view.state.field(TH) != OO && this.view.dispatch({
            effects: MH.of(OO)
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

    function HH() {
      return [TH, SH]
    }

    function IH(OO, DO, MO, TO, SO) {
      DO.lastIndex = 0;
      for (let HO, IO = OO.iterRange(MO, TO), uO = MO; !IO.next().done; uO += IO.value.length)
        if (!IO.lineBreak)
          for (; HO = DO.exec(IO.value);) SO(uO + HO.index, HO)
    }
    class uH {
      constructor(OO) {
        const {
          regexp: DO,
          decoration: MO,
          decorate: TO,
          boundary: SO,
          maxLength: HO = 1e3
        } = OO;
        if (!DO.global) throw new RangeError("The regular expression given to MatchDecorator should have its 'g' flag set");
        if (this.regexp = DO, TO) this.addMatch = (OO, DO, MO, SO) => TO(SO, MO, MO + OO[0].length, OO, DO);
        else if ("function" == typeof MO) this.addMatch = (OO, DO, TO, SO) => {
          let HO = MO(OO, DO, TO);
          HO && SO(TO, TO + OO[0].length, HO)
        };
        else {
          if (!MO) throw new RangeError("Either 'decorate' or 'decoration' should be provided to MatchDecorator");
          this.addMatch = (OO, DO, TO, SO) => SO(TO, TO + OO[0].length, MO)
        }
        this.boundary = SO, this.maxLength = HO
      }
      createDeco(OO) {
        let DO = new TO.r,
          MO = DO.add.bind(DO);
        for (let {
            from: TO,
            to: SO
          }
          of
          function(OO, DO) {
            let MO = OO.HMO;
            if (1 == MO.length && MO[0].from == OO.viewport.from && MO[0].to == OO.viewport.to) return MO;
            let TO = [];
            for (let {
                from: SO,
                to: HO
              }
              of MO) SO = Math.max(OO.state.doc.lineAt(SO).from, SO - DO), HO = Math.min(OO.state.doc.lineAt(HO).to, HO + DO), TO.length && TO[TO.length - 1].to >= SO ? TO[TO.length - 1].to = HO : TO.push({
              from: SO,
              to: HO
            });
            return TO
          }(OO, this.maxLength)) IH(OO.state.doc, this.regexp, TO, SO, ((DO, TO) => this.addMatch(TO, OO, DO, MO)));
        return DO.finish()
      }
      updateDeco(OO, DO) {
        let MO = 1e9,
          TO = -1;
        return OO.docChanged && OO.changes.iterChanges(((DO, SO, HO, IO) => {
          IO >= OO.view.viewport.from && HO <= OO.view.viewport.to && (MO = Math.min(HO, MO), TO = Math.max(IO, TO))
        })), OO.viewportMoved || TO - MO > 1e3 ? this.createDeco(OO.view) : TO > -1 ? this.updateRange(OO.view, DO.map(OO.changes), MO, TO) : DO
      }
      updateRange(OO, DO, MO, TO) {
        for (let SO of OO.HMO) {
          let HO = Math.max(SO.from, MO),
            IO = Math.min(SO.to, TO);
          if (IO >= HO) {
            let MO = OO.state.doc.lineAt(HO),
              TO = MO.to < IO ? OO.state.doc.lineAt(IO) : MO,
              uO = Math.max(SO.from, MO.from),
              kO = Math.min(SO.to, TO.to);
            if (this.boundary) {
              for (; HO > MO.from; HO--)
                if (this.boundary.test(MO.text[HO - 1 - MO.from])) {
                  uO = HO;
                  break
                } for (; IO < TO.to; IO++)
                if (this.boundary.test(TO.text[IO - TO.from])) {
                  kO = IO;
                  break
                }
            }
            let aO, QO = [],
              LO = (OO, DO, MO) => QO.push(MO.range(OO, DO));
            if (MO == TO)
              for (this.regexp.lastIndex = uO - MO.from;
                (aO = this.regexp.exec(MO.text)) && aO.index < kO - MO.from;) this.addMatch(aO, OO, aO.index + MO.from, LO);
            else IH(OO.state.doc, this.regexp, uO, kO, ((DO, MO) => this.addMatch(MO, OO, DO, LO)));
            DO = DO.update({
              filterFrom: uO,
              filterTo: kO,
              filter: (OO, DO) => OO < uO || DO > kO,
              add: QO
            })
          }
        }
        return DO
      }
    }
    const kH = null != /x/.unicode ? "gu" : "g",
      aH = new RegExp("[\0-\b\n-\x1f\x7f-\x9f\xad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]", kH),
      QH = {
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
    let LH = null;
    const gH = TO.l.define({
      combine(OO) {
        let DO = (0, TO.M)(OO, {
          render: null,
          specialChars: aH,
          addSpecialChars: null
        });
        return (DO.replaceTabs = ! function() {
          var OO;
          if (null == LH && "undefined" != typeof document && document.body) {
            let DO = document.body.style;
            LH = null != (null !== (OO = DO.tabSize) && void 0 !== OO ? OO : DO.MozTabSize)
          }
          return LH || !1
        }()) && (DO.specialChars = new RegExp("\t|" + DO.specialChars.source, kH)), DO.addSpecialChars && (DO.specialChars = new RegExp(DO.specialChars.source + "|" + DO.addSpecialChars.source, kH)), DO
      }
    });

    function zH() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [gH.of(OO), EH || (EH = VD.fromClass(class {
        constructor(OO) {
          this.view = OO, this.eS = YO.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(OO.state.facet(gH)), this.eS = this.decorator.createDeco(OO)
        }
        makeDecorator(OO) {
          return new uH({
            regexp: OO.specialChars,
            decoration: (DO, MO, SO) => {
              let {
                doc: HO
              } = MO.state, IO = (0, TO.G)(DO[0], 0);
              if (9 == IO) {
                let OO = HO.lineAt(SO),
                  DO = MO.state.tabSize,
                  IO = (0, TO.Q)(OO.text, DO, SO - OO.from);
                return YO.replace({
                  widget: new xH((DO - IO % DO) * this.view.defaultCharacterWidth / this.view.scaleX)
                })
              }
              return this.decorationCache[IO] || (this.decorationCache[IO] = YO.replace({
                widget: new PH(OO, IO)
              }))
            },
            boundary: OO.replaceTabs ? void 0 : /[^]/
          })
        }
        update(OO) {
          let DO = OO.state.facet(gH);
          OO.startState.facet(gH) != DO ? (this.decorator = this.makeDecorator(DO), this.eS = this.decorator.createDeco(OO.view)) : this.eS = this.decorator.updateDeco(OO, this.eS)
        }
      }, {
        eS: OO => OO.eS
      }))]
    }
    let EH = null;
    class PH extends yO {
      constructor(OO, DO) {
        super(), this.options = OO, this.code = DO
      }
      eq(OO) {
        return OO.code == this.code
      }
      toDOM(OO) {
        let DO = function(OO) {
            return OO >= 32 ? "\u2022" : 10 == OO ? "\u2424" : String.fromCharCode(9216 + OO)
          }(this.code),
          MO = OO.state.phrase("Control character") + " " + (QH[this.code] || "0x" + this.code.toString(16)),
          TO = this.options.render && this.options.render(this.code, MO, DO);
        if (TO) return TO;
        let SO = document.createElement("span");
        return SO.textContent = DO, SO.title = MO, SO.setAttribute("aria-label", MO), SO.className = "cm-specialChar", SO
      }
      ignoreEvent() {
        return !1
      }
    }
    class xH extends yO {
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

    function XH() {
      return wH
    }
    const pH = YO.line({
        class: "cm-activeLine"
      }),
      wH = VD.fromClass(class {
        constructor(OO) {
          this.eS = this.getDeco(OO)
        }
        update(OO) {
          (OO.docChanged || OO.selectionSet) && (this.eS = this.getDeco(OO.view))
        }
        getDeco(OO) {
          let DO = -1,
            MO = [];
          for (let TO of OO.state.selection.nL) {
            let SO = OO.lineBlockAt(TO.head);
            SO.from > DO && (MO.push(pH.range(SO.from)), DO = SO.from)
          }
          return YO.set(MO)
        }
      }, {
        eS: OO => OO.eS
      });
    class CH extends yO {
      constructor(OO) {
        super(), this.content = OO
      }
      toDOM(OO) {
        let DO = document.createElement("span");
        return DO.className = "cm-placeholder", DO.style.pointerEvents = "none", DO.appendChild("string" == typeof this.content ? document.createTextNode(this.content) : "function" == typeof this.content ? this.content(OO) : this.content.cloneNode(!0)), DO.setAttribute("aria-hidden", "true"), DO
      }
      coordsAt(OO) {
        let DO = OO.firstChild ? JO(OO.firstChild) : [];
        if (!DO.length) return null;
        let MO = window.getComputedStyle(OO.parentNode),
          TO = vO(DO[0], "rtl" != MO.direction),
          SO = parseInt(MO.lineHeight);
        return TO.bottom - TO.top > 1.5 * SO ? {
          left: TO.left,
          right: TO.right,
          top: TO.top,
          bottom: TO.top + SO
        } : TO
      }
      ignoreEvent() {
        return !1
      }
    }

    function ZH(OO) {
      let DO = VD.fromClass(class {
        constructor(DO) {
          this.view = DO, this.placeholder = OO ? YO.set([YO.widget({
            widget: new CH(OO),
            side: 1
          }).range(0)]) : YO.none
        }
        get eS() {
          return this.view.state.doc.length ? YO.none : this.placeholder
        }
      }, {
        eS: OO => OO.eS
      });
      return "string" == typeof OO ? [DO, AS.contentAttributes.of({
        "aria-placeholder": OO
      })] : DO
    }
    const KH = 2e3;

    function UH(OO, DO) {
      let MO = OO.posAtCoords({
          x: DO.clientX,
          y: DO.clientY
        }, !1),
        SO = OO.state.doc.lineAt(MO),
        HO = MO - SO.from,
        IO = HO > KH ? -1 : HO == SO.length ? function(OO, DO) {
          let MO = OO.coordsAtPos(OO.viewport.from);
          return MO ? Math.round(Math.abs((MO.left - DO) / OO.defaultCharacterWidth)) : -1
        }(OO, DO.clientX) : (0, TO.Q)(SO.text, OO.state.tabSize, MO - SO.from);
      return {
        line: SO.number,
        col: IO,
        off: HO
      }
    }

    function sH(OO, DO) {
      let MO = UH(OO, DO),
        SO = OO.state.selection;
      return MO ? {
        update(OO) {
          if (OO.docChanged) {
            let DO = OO.changes.mapPos(OO.startState.doc.line(MO.line).from),
              TO = OO.state.doc.lineAt(DO);
            MO = {
              line: TO.number,
              col: MO.col,
              off: Math.min(MO.off, TO.length)
            }, SO = SO.map(OO.changes)
          }
        },
        get(DO, HO, IO) {
          let uO = UH(OO, DO);
          if (!uO) return SO;
          let kO = function(OO, DO, MO) {
            let SO = Math.min(DO.line, MO.line),
              HO = Math.max(DO.line, MO.line),
              IO = [];
            if (DO.off > KH || MO.off > KH || DO.col < 0 || MO.col < 0) {
              let uO = Math.min(DO.off, MO.off),
                kO = Math.max(DO.off, MO.off);
              for (let DO = SO; DO <= HO; DO++) {
                let MO = OO.doc.line(DO);
                MO.length <= kO && IO.push(TO.i.range(MO.from + uO, MO.to + kO))
              }
            } else {
              let uO = Math.min(DO.col, MO.col),
                kO = Math.max(DO.col, MO.col);
              for (let DO = SO; DO <= HO; DO++) {
                let MO = OO.doc.line(DO),
                  SO = (0, TO.X)(MO.text, uO, OO.tabSize, !0);
                if (SO < 0) IO.push(TO.i.cursor(MO.to));
                else {
                  let DO = (0, TO.X)(MO.text, kO, OO.tabSize);
                  IO.push(TO.i.range(MO.from + SO, MO.from + DO))
                }
              }
            }
            return IO
          }(OO.state, MO, uO);
          return kO.length ? IO ? TO.i.create(kO.concat(SO.nL)) : TO.i.create(kO) : SO
        }
      } : null
    }

    function AH(OO) {
      let DO = (null === OO || void 0 === OO ? void 0 : OO.eventFilter) || (OO => OO.altKey && 0 == OO.button);
      return AS.mouseSelectionStyle.of(((OO, MO) => DO(MO) ? sH(OO, MO) : null))
    }
    const RH = {
        Alt: [18, OO => !!OO.altKey],
        Control: [17, OO => !!OO.ctrlKey],
        Shift: [16, OO => !!OO.shiftKey],
        Meta: [91, OO => !!OO.metaKey]
      },
      jH = {
        style: "cursor: crosshair"
      };

    function eH() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        [DO, MO] = RH[OO.key || "Alt"],
        TO = VD.fromClass(class {
          constructor(OO) {
            this.view = OO, this.isDown = !1
          }
          set(OO) {
            this.isDown != OO && (this.isDown = OO, this.view.update([]))
          }
        }, {
          eventObservers: {
            keydown(OO) {
              this.set(OO.keyCode == DO || MO(OO))
            },
            keyup(OO) {
              OO.keyCode != DO && MO(OO) || this.set(!1)
            },
            mousemove(OO) {
              this.set(MO(OO))
            }
          }
        });
      return [TO, AS.contentAttributes.of((OO => {
        var DO;
        return (null === (DO = OO.plugin(TO)) || void 0 === DO ? void 0 : DO.isDown) ? jH : null
      }))]
    }
    const yH = "-10000px";
    class iH {
      constructor(OO, DO, MO, TO) {
        this.facet = DO, this.createTooltipView = MO, this.removeTooltipView = TO, this.input = OO.state.facet(DO), this.tooltips = this.input.filter((OO => OO));
        let SO = null;
        this.tooltipViews = this.tooltips.map((OO => SO = MO(OO, SO)))
      }
      update(OO, DO) {
        var MO;
        let TO = OO.state.facet(this.facet),
          SO = TO.filter((OO => OO));
        if (TO === this.input) {
          for (let DO of this.tooltipViews) DO.update && DO.update(OO);
          return !1
        }
        let HO = [],
          IO = DO ? [] : null;
        for (let uO = 0; uO < SO.length; uO++) {
          let MO = SO[uO],
            TO = -1;
          if (MO) {
            for (let OO = 0; OO < this.tooltips.length; OO++) {
              let DO = this.tooltips[OO];
              DO && DO.create == MO.create && (TO = OO)
            }
            if (TO < 0) HO[uO] = this.createTooltipView(MO, uO ? HO[uO - 1] : null), IO && (IO[uO] = !!MO.above);
            else {
              let MO = HO[uO] = this.tooltipViews[TO];
              IO && (IO[uO] = DO[TO]), MO.update && MO.update(OO)
            }
          }
        }
        for (let uO of this.tooltipViews) HO.indexOf(uO) < 0 && (this.removeTooltipView(uO), null === (MO = uO.destroy) || void 0 === MO || MO.call(uO));
        return DO && (IO.forEach(((OO, MO) => DO[MO] = OO)), DO.length = IO.length), this.input = TO, this.tooltips = SO, this.tooltipViews = HO, !0
      }
    }

    function YH(OO) {
      let DO = OO.dom.ownerDocument.documentElement;
      return {
        top: 0,
        left: 0,
        bottom: DO.clientHeight,
        right: DO.clientWidth
      }
    }
    const WH = TO.l.define({
        combine: OO => {
          var DO, MO, TO;
          return {
            position: UO.ios ? "absolute" : (null === (DO = OO.find((OO => OO.position))) || void 0 === DO ? void 0 : DO.position) || "fixed",
            parent: (null === (MO = OO.find((OO => OO.parent))) || void 0 === MO ? void 0 : MO.parent) || null,
            tooltipSpace: (null === (TO = OO.find((OO => OO.tooltipSpace))) || void 0 === TO ? void 0 : TO.tooltipSpace) || YH
          }
        }
      }),
      fH = new WeakMap,
      NH = VD.fromClass(class {
        constructor(OO) {
          this.view = OO, this.above = [], this.inView = !0, this.madeAbsolute = !1, this.lastTransaction = 0, this.measureTimeout = -1;
          let DO = OO.state.facet(WH);
          this.position = DO.position, this.parent = DO.parent, this.classes = OO.themeClasses, this.createContainer(), this.measureReq = {
            read: this.readMeasure.bind(this),
            write: this.writeMeasure.bind(this),
            key: this
          }, this.resizeObserver = "function" == typeof ResizeObserver ? new ResizeObserver((() => this.measureSoon())) : null, this.manager = new iH(OO, hH, ((OO, DO) => this.createTooltip(OO, DO)), (OO => {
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
          let DO = this.manager.update(OO, this.above);
          DO && this.observeIntersection();
          let MO = DO || OO.geometryChanged,
            TO = OO.state.facet(WH);
          if (TO.position != this.position && !this.madeAbsolute) {
            this.position = TO.position;
            for (let OO of this.manager.tooltipViews) OO.dom.style.position = this.position;
            MO = !0
          }
          if (TO.parent != this.parent) {
            this.parent && this.container.remove(), this.parent = TO.parent, this.createContainer();
            for (let OO of this.manager.tooltipViews) this.container.appendChild(OO.dom);
            MO = !0
          } else this.parent && this.view.themeClasses != this.classes && (this.classes = this.container.className = this.view.themeClasses);
          MO && this.maybeMeasure()
        }
        createTooltip(OO, DO) {
          let MO = OO.create(this.view),
            TO = DO ? DO.dom : null;
          if (MO.dom.classList.add("cm-tooltip"), OO.arrow && !MO.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")) {
            let OO = document.createElement("div");
            OO.className = "cm-tooltip-arrow", MO.dom.appendChild(OO)
          }
          return MO.dom.style.position = this.position, MO.dom.style.top = yH, MO.dom.style.left = "0px", this.container.insertBefore(MO.dom, TO), MO.mount && MO.mount(this.view), this.resizeObserver && this.resizeObserver.observe(MO.dom), MO
        }
        destroy() {
          var OO, DO, MO;
          this.view.win.removeEventListener("resize", this.measureSoon);
          for (let TO of this.manager.tooltipViews) TO.dom.remove(), null === (OO = TO.destroy) || void 0 === OO || OO.call(TO);
          this.parent && this.container.remove(), null === (DO = this.resizeObserver) || void 0 === DO || DO.disconnect(), null === (MO = this.intersectionObserver) || void 0 === MO || MO.disconnect(), clearTimeout(this.measureTimeout)
        }
        readMeasure() {
          let OO = 1,
            DO = 1,
            MO = !1;
          if ("fixed" == this.position && this.manager.tooltipViews.length) {
            let {
              dom: OO
            } = this.manager.tooltipViews[0];
            if (UO.safari) {
              let DO = OO.getBoundingClientRect();
              MO = Math.abs(DO.top + 1e4) > 1 || Math.abs(DO.left) > 1
            } else MO = !!OO.offsetParent && OO.offsetParent != this.container.ownerDocument.body
          }
          if (MO || "absolute" == this.position)
            if (this.parent) {
              let MO = this.parent.getBoundingClientRect();
              MO.width && MO.height && (OO = MO.width / this.parent.offsetWidth, DO = MO.height / this.parent.offsetHeight)
            } else({
              scaleX: OO,
              scaleY: DO
            } = this.view.viewState);
          let TO = this.view.scrollDOM.getBoundingClientRect(),
            SO = uM(this.view);
          return {
            visible: {
              left: TO.left + SO.left,
              top: TO.top + SO.top,
              right: TO.right - SO.right,
              bottom: TO.bottom - SO.bottom
            },
            parent: this.parent ? this.container.getBoundingClientRect() : this.view.dom.getBoundingClientRect(),
            pos: this.manager.tooltips.map(((OO, DO) => {
              let MO = this.manager.tooltipViews[DO];
              return MO.getCoords ? MO.getCoords(OO.pos) : this.view.coordsAtPos(OO.pos)
            })),
            size: this.manager.tooltipViews.map((OO => {
              let {
                dom: DO
              } = OO;
              return DO.getBoundingClientRect()
            })),
            space: this.view.state.facet(WH).tooltipSpace(this.view),
            scaleX: OO,
            scaleY: DO,
            makeAbsolute: MO
          }
        }
        writeMeasure(OO) {
          var DO;
          if (OO.makeAbsolute) {
            this.madeAbsolute = !0, this.position = "absolute";
            for (let OO of this.manager.tooltipViews) OO.dom.style.position = "absolute"
          }
          let {
            visible: MO,
            space: TO,
            scaleX: SO,
            scaleY: HO
          } = OO, IO = [];
          for (let uO = 0; uO < this.manager.tooltips.length; uO++) {
            let kO = this.manager.tooltips[uO],
              aO = this.manager.tooltipViews[uO],
              {
                dom: QO
              } = aO,
              LO = OO.pos[uO],
              gO = OO.size[uO];
            if (!LO || !1 !== kO.clip && (LO.bottom <= Math.max(MO.top, TO.top) || LO.top >= Math.min(MO.bottom, TO.bottom) || LO.right < Math.max(MO.left, TO.left) - .1 || LO.left > Math.min(MO.right, TO.right) + .1)) {
              QO.style.top = yH;
              continue
            }
            let zO = kO.arrow ? aO.dom.querySelector(".cm-tooltip-arrow") : null,
              EO = zO ? 7 : 0,
              PO = gO.right - gO.left,
              xO = null !== (DO = fH.get(aO)) && void 0 !== DO ? DO : gO.bottom - gO.top,
              XO = aO.offset || qH,
              pO = this.view.textDirection == aD.LTR,
              wO = gO.width > TO.right - TO.left ? pO ? TO.left : TO.right - gO.width : pO ? Math.max(TO.left, Math.min(LO.left - (zO ? 14 : 0) + XO.x, TO.right - PO)) : Math.min(Math.max(TO.left, LO.left - PO + (zO ? 14 : 0) - XO.x), TO.right - PO),
              CO = this.above[uO];
            !kO.strictSide && (CO ? LO.top - xO - EO - XO.y < TO.top : LO.bottom + xO + EO + XO.y > TO.bottom) && CO == TO.bottom - LO.bottom > LO.top - TO.top && (CO = this.above[uO] = !CO);
            let ZO = (CO ? LO.top - TO.top : TO.bottom - LO.bottom) - EO;
            if (ZO < xO && !1 !== aO.resize) {
              if (ZO < this.view.defaultLineHeight) {
                QO.style.top = yH;
                continue
              }
              fH.set(aO, xO), QO.style.height = (xO = ZO) / HO + "px"
            } else QO.style.height && (QO.style.height = "");
            let KO = CO ? LO.top - xO - EO - XO.y : LO.bottom + EO + XO.y,
              UO = wO + PO;
            if (!0 !== aO.overlap)
              for (let OO of IO) OO.left < UO && OO.right > wO && OO.top < KO + xO && OO.bottom > KO && (KO = CO ? OO.top - xO - 2 - EO : OO.bottom + EO + 2);
            if ("absolute" == this.position ? (QO.style.top = (KO - OO.parent.top) / HO + "px", lH(QO, (wO - OO.parent.left) / SO)) : (QO.style.top = KO / HO + "px", lH(QO, wO / SO)), zO) {
              let OO = LO.left + (pO ? XO.x : -XO.x) - (wO + 14 - 7);
              zO.style.left = OO / SO + "px"
            }!0 !== aO.overlap && IO.push({
              left: wO,
              top: KO,
              right: UO,
              bottom: KO + xO
            }), QO.classList.toggle("cm-tooltip-above", CO), QO.classList.toggle("cm-tooltip-below", !CO), aO.positioned && aO.positioned(OO.space)
          }
        }
        maybeMeasure() {
          if (this.manager.tooltips.length && (this.view.inView && this.view.requestMeasure(this.measureReq), this.inView != this.view.inView && (this.inView = this.view.inView, !this.inView)))
            for (let OO of this.manager.tooltipViews) OO.dom.style.top = yH
        }
      }, {
        eventObservers: {
          scroll() {
            this.maybeMeasure()
          }
        }
      });

    function lH(OO, DO) {
      let MO = parseInt(OO.style.left, 10);
      (isNaN(MO) || Math.abs(DO - MO) > 1) && (OO.style.left = DO + "px")
    }
    const dH = AS.baseTheme({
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
      qH = {
        x: 0,
        y: 0
      },
      hH = TO.l.define({
        enables: [NH, dH]
      }),
      rH = TO.l.define({
        combine: OO => OO.reduce(((OO, DO) => OO.concat(DO)), [])
      });
    class cH {
      static create(OO) {
        return new cH(OO)
      }
      constructor(OO) {
        this.view = OO, this.mounted = !1, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new iH(OO, rH, ((OO, DO) => this.createHostedView(OO, DO)), (OO => OO.dom.remove()))
      }
      createHostedView(OO, DO) {
        let MO = OO.create(this.view);
        return MO.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(MO.dom, DO ? DO.dom.nextSibling : this.dom.firstChild), this.mounted && MO.mount && MO.mount(this.view), MO
      }
      mount(OO) {
        for (let DO of this.manager.tooltipViews) DO.mount && DO.mount(OO);
        this.mounted = !0
      }
      positioned(OO) {
        for (let DO of this.manager.tooltipViews) DO.positioned && DO.positioned(OO)
      }
      update(OO) {
        this.manager.update(OO)
      }
      destroy() {
        var OO;
        for (let DO of this.manager.tooltipViews) null === (OO = DO.destroy) || void 0 === OO || OO.call(DO)
      }
      passProp(OO) {
        let DO;
        for (let MO of this.manager.tooltipViews) {
          let TO = MO[OO];
          if (void 0 !== TO)
            if (void 0 === DO) DO = TO;
            else if (DO !== TO) return
        }
        return DO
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
    const JH = hH.compute([rH], (OO => {
      let DO = OO.facet(rH);
      return 0 === DO.length ? null : {
        pos: Math.min(...DO.map((OO => OO.pos))),
        end: Math.max(...DO.map((OO => {
          var DO;
          return null !== (DO = OO.end) && void 0 !== DO ? DO : OO.pos
        }))),
        create: cH.create,
        above: DO[0].above,
        arrow: DO.some((OO => OO.arrow))
      }
    }));
    class BH {
      constructor(OO, DO, MO, TO, SO) {
        this.view = OO, this.source = DO, this.field = MO, this.setHover = TO, this.hoverTime = SO, this.hoverTimeout = -1, this.restartTimeout = -1, this.pending = null, this.lastMove = {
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
          lastMove: DO
        } = this, MO = OO.docView.tile.nearest(DO.target);
        if (!MO) return;
        let TO, SO = 1;
        if (MO.isWidget()) TO = MO.posAtStart;
        else {
          if (TO = OO.posAtCoords(DO), null == TO) return;
          let MO = OO.coordsAtPos(TO);
          if (!MO || DO.y < MO.top || DO.y > MO.bottom || DO.x < MO.left - OO.defaultCharacterWidth || DO.x > MO.right + OO.defaultCharacterWidth) return;
          let HO = OO.bidiSpans(OO.state.doc.lineAt(TO)).find((OO => OO.from <= TO && OO.to >= TO)),
            IO = HO && HO.dir == aD.RTL ? -1 : 1;
          SO = DO.x < MO.left ? -IO : IO
        }
        let HO = this.source(OO, TO, SO);
        if (null === HO || void 0 === HO ? void 0 : HO.then) {
          let DO = this.pending = {
            pos: TO
          };
          HO.then((MO => {
            this.pending == DO && (this.pending = null, !MO || Array.isArray(MO) && !MO.length || OO.dispatch({
              effects: this.setHover.of(Array.isArray(MO) ? MO : [MO])
            }))
          }), (DO => FD(OO.state, DO, "hover tooltip")))
        } else !HO || Array.isArray(HO) && !HO.length || OO.dispatch({
          effects: this.setHover.of(Array.isArray(HO) ? HO : [HO])
        })
      }
      get tooltip() {
        let OO = this.view.plugin(NH),
          DO = OO ? OO.manager.tooltips.findIndex((OO => OO.create == cH.create)) : -1;
        return DO > -1 ? OO.manager.tooltipViews[DO] : null
      }
      mousemove(OO) {
        var DO, MO;
        this.lastMove = {
          x: OO.clientX,
          y: OO.clientY,
          target: OO.target,
          time: Date.now()
        }, this.hoverTimeout < 0 && (this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime));
        let {
          active: TO,
          tooltip: SO
        } = this;
        if (TO.length && SO && ! function(OO, DO) {
            let MO, {
              left: TO,
              right: SO,
              top: HO,
              bottom: IO
            } = OO.getBoundingClientRect();
            if (MO = OO.querySelector(".cm-tooltip-arrow")) {
              let OO = MO.getBoundingClientRect();
              HO = Math.min(OO.top, HO), IO = Math.max(OO.bottom, IO)
            }
            return DO.clientX >= TO - mH && DO.clientX <= SO + mH && DO.clientY >= HO - mH && DO.clientY <= IO + mH
          }(SO.dom, OO) || this.pending) {
          let {
            pos: SO
          } = TO[0] || this.pending, HO = null !== (MO = null === (DO = TO[0]) || void 0 === DO ? void 0 : DO.end) && void 0 !== MO ? MO : SO;
          (SO == HO ? this.view.posAtCoords(this.lastMove) == SO : function(OO, DO, MO, TO, SO) {
            let HO = OO.scrollDOM.getBoundingClientRect(),
              IO = OO.documentTop + OO.documentPadding.top + OO.contentHeight;
            if (HO.left > TO || HO.right < TO || HO.top > SO || Math.min(HO.bottom, IO) < SO) return !1;
            let uO = OO.posAtCoords({
              x: TO,
              y: SO
            }, !1);
            return uO >= DO && uO <= MO
          }(this.view, SO, HO, OO.clientX, OO.clientY)) || (this.view.dispatch({
            effects: this.setHover.of([])
          }), this.pending = null)
        }
      }
      mouseleave(OO) {
        clearTimeout(this.hoverTimeout), this.hoverTimeout = -1;
        let {
          active: DO
        } = this;
        if (DO.length) {
          let {
            tooltip: DO
          } = this;
          DO && DO.dom.contains(OO.relatedTarget) ? this.watchTooltipLeave(DO.dom) : this.view.dispatch({
            effects: this.setHover.of([])
          })
        }
      }
      watchTooltipLeave(OO) {
        let DO = MO => {
          OO.removeEventListener("mouseleave", DO), this.active.length && !this.view.dom.contains(MO.relatedTarget) && this.view.dispatch({
            effects: this.setHover.of([])
          })
        };
        OO.addEventListener("mouseleave", DO)
      }
      destroy() {
        clearTimeout(this.hoverTimeout), clearTimeout(this.restartTimeout), this.view.dom.removeEventListener("mouseleave", this.mouseleave), this.view.dom.removeEventListener("mousemove", this.mousemove)
      }
    }
    const mH = 4;

    function FH(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        MO = TO.y.define(),
        SO = TO.A.define({
          create: () => [],
          update(OO, SO) {
            if (OO.length && (DO.hideOnChange && (SO.docChanged || SO.selection) ? OO = [] : DO.hideOn && (OO = OO.filter((OO => !DO.hideOn(SO, OO)))), SO.docChanged)) {
              let DO = [];
              for (let MO of OO) {
                let OO = SO.changes.mapPos(MO.pos, -1, TO.m.TrackDel);
                if (null != OO) {
                  let TO = Object.assign(Object.create(null), MO);
                  TO.pos = OO, null != TO.end && (TO.end = SO.changes.mapPos(TO.end)), DO.push(TO)
                }
              }
              OO = DO
            }
            for (let DO of SO.effects) DO.is(MO) && (OO = DO.value), DO.is(oH) && (OO = []);
            return OO
          },
          provide: OO => rH.from(OO)
        });
      return {
        active: SO,
        extension: [SO, VD.define((TO => new BH(TO, OO, SO, MO, DO.hoverTime || 300))), JH]
      }
    }

    function tH(OO, DO) {
      let MO = OO.plugin(NH);
      if (!MO) return null;
      let TO = MO.manager.tooltips.indexOf(DO);
      return TO < 0 ? null : MO.manager.tooltipViews[TO]
    }
    const oH = TO.y.define();
    const vH = TO.l.define({
      combine(OO) {
        let DO, MO;
        for (let TO of OO) DO = DO || TO.topContainer, MO = MO || TO.bottomContainer;
        return {
          topContainer: DO,
          bottomContainer: MO
        }
      }
    });

    function VH(OO, DO) {
      let MO = OO.plugin(bH),
        TO = MO ? MO.specs.indexOf(DO) : -1;
      return TO > -1 ? MO.panels[TO] : null
    }
    const bH = VD.fromClass(class {
      constructor(OO) {
        this.input = OO.state.facet(OI), this.specs = this.input.filter((OO => OO)), this.panels = this.specs.map((DO => DO(OO)));
        let DO = OO.state.facet(vH);
        this.top = new GH(OO, !0, DO.topContainer), this.bottom = new GH(OO, !1, DO.bottomContainer), this.top.sync(this.panels.filter((OO => OO.top))), this.bottom.sync(this.panels.filter((OO => !OO.top)));
        for (let MO of this.panels) MO.dom.classList.add("cm-panel"), MO.mount && MO.mount()
      }
      update(OO) {
        let DO = OO.state.facet(vH);
        this.top.container != DO.topContainer && (this.top.sync([]), this.top = new GH(OO.view, !0, DO.topContainer)), this.bottom.container != DO.bottomContainer && (this.bottom.sync([]), this.bottom = new GH(OO.view, !1, DO.bottomContainer)), this.top.syncClasses(), this.bottom.syncClasses();
        let MO = OO.state.facet(OI);
        if (MO != this.input) {
          let DO = MO.filter((OO => OO)),
            TO = [],
            SO = [],
            HO = [],
            IO = [];
          for (let MO of DO) {
            let DO, uO = this.specs.indexOf(MO);
            uO < 0 ? (DO = MO(OO.view), IO.push(DO)) : (DO = this.panels[uO], DO.update && DO.update(OO)), TO.push(DO), (DO.top ? SO : HO).push(DO)
          }
          this.specs = DO, this.panels = TO, this.top.sync(SO), this.bottom.sync(HO);
          for (let OO of IO) OO.dom.classList.add("cm-panel"), OO.mount && OO.mount()
        } else
          for (let TO of this.panels) TO.update && TO.update(OO)
      }
      destroy() {
        this.top.sync([]), this.bottom.sync([])
      }
    }, {
      provide: OO => AS.scrollMargins.of((DO => {
        let MO = DO.plugin(OO);
        return MO && {
          top: MO.top.scrollMargin(),
          bottom: MO.bottom.scrollMargin()
        }
      }))
    });
    class GH {
      constructor(OO, DO, MO) {
        this.view = OO, this.top = DO, this.container = MO, this.dom = void 0, this.classes = "", this.panels = [], this.syncClasses()
      }
      sync(OO) {
        for (let DO of this.panels) DO.destroy && OO.indexOf(DO) < 0 && DO.destroy();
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
        for (let DO of this.panels)
          if (DO.dom.parentNode == this.dom) {
            for (; OO != DO.dom;) OO = nH(OO);
            OO = OO.nextSibling
          } else this.dom.insertBefore(DO.dom, OO);
        for (; OO;) OO = nH(OO)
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

    function nH(OO) {
      let DO = OO.nextSibling;
      return OO.remove(), DO
    }
    const OI = TO.l.define({
      enables: bH
    });

    function DI(OO, DO) {
      let MO, SO = new Promise((OO => MO = OO)),
        HO = OO => function(OO, DO, MO) {
          let TO = DO.content ? DO.content(OO, (() => IO(null))) : null;
          if (!TO) {
            if (TO = (0, LO.d)("form"), DO.input) {
              let OO = (0, LO.d)("input", DO.input);
              /^(text|password|number|email|tel|url)$/.test(OO.type) && OO.classList.add("cm-textfield"), OO.name || (OO.name = "input"), TO.appendChild((0, LO.d)("label", (DO.label || "") + ": ", OO))
            } else TO.appendChild(document.createTextNode(DO.label || ""));
            TO.appendChild(document.createTextNode(" ")), TO.appendChild((0, LO.d)("button", {
              class: "cm-button",
              type: "submit"
            }, DO.submitLabel || "OK"))
          }
          let SO = "FORM" == TO.nodeName ? [TO] : TO.querySelectorAll("form");
          for (let uO = 0; uO < SO.length; uO++) {
            let OO = SO[uO];
            OO.addEventListener("keydown", (DO => {
              27 == DO.keyCode ? (DO.preventDefault(), IO(null)) : 13 == DO.keyCode && (DO.preventDefault(), IO(OO))
            })), OO.addEventListener("submit", (DO => {
              DO.preventDefault(), IO(OO)
            }))
          }
          let HO = (0, LO.d)("div", TO, (0, LO.d)("button", {
            onclick: () => IO(null),
            "aria-label": OO.state.phrase("close"),
            class: "cm-dialog-close",
            type: "button"
          }, ["\xd7"]));
          DO.class && (HO.className = DO.class);

          function IO(DO) {
            HO.contains(HO.ownerDocument.activeElement) && OO.focus(), MO(DO)
          }
          return HO.classList.add("cm-dialog"), {
            dom: HO,
            top: DO.top,
            mount: () => {
              if (DO.focus) {
                let OO;
                OO = "string" == typeof DO.focus ? TO.querySelector(DO.focus) : TO.querySelector("input") || TO.querySelector("button"), OO && "select" in OO ? OO.select() : OO && "focus" in OO && OO.focus()
              }
            }
          }
        }(OO, DO, MO);
      OO.state.field(MI, !1) ? OO.dispatch({
        effects: TI.of(HO)
      }) : OO.dispatch({
        effects: TO.y.appendConfig.of(MI.init((() => [HO])))
      });
      let IO = SI.of(HO);
      return {
        close: IO,
        result: SO.then((DO => ((OO.win.queueMicrotask || (DO => OO.win.setTimeout(DO, 10)))((() => {
          OO.state.field(MI).indexOf(HO) > -1 && OO.dispatch({
            effects: IO
          })
        })), DO)))
      }
    }
    const MI = TO.A.define({
        create: () => [],
        update(OO, DO) {
          for (let MO of DO.effects) MO.is(TI) ? OO = [MO.value].concat(OO) : MO.is(SI) && (OO = OO.filter((OO => OO != MO.value)));
          return OO
        },
        provide: OO => OI.computeN([OO], (DO => DO.field(OO)))
      }),
      TI = TO.y.define(),
      SI = TO.y.define();
    class HI extends TO.v {
      compare(OO) {
        return this == OO || this.constructor == OO.constructor && this.eq(OO)
      }
      eq(OO) {
        return !1
      }
      destroy(OO) {}
    }
    HI.prototype.elementClass = "", HI.prototype.toDOM = void 0, HI.prototype.mapMode = TO.m.TrackBefore, HI.prototype.startSide = HI.prototype.endSide = -1, HI.prototype.point = !0;
    const II = TO.l.define(),
      uI = TO.l.define(),
      kI = {
        class: "",
        renderEmptyElements: !1,
        elementStyle: "",
        markers: () => TO.u.empty,
        lineMarker: () => null,
        widgetMarker: () => null,
        lineMarkerChange: null,
        initialSpacer: null,
        updateSpacer: null,
        domEventHandlers: {},
        side: "before"
      },
      aI = TO.l.define();

    function QI(OO) {
      return [gI(), aI.of({
        ...kI,
        ...OO
      })]
    }
    const LI = TO.l.define({
      combine: OO => OO.some((OO => OO))
    });

    function gI(OO) {
      let DO = [zI];
      return OO && !1 === OO.fixed && DO.push(LI.of(!0)), DO
    }
    const zI = VD.fromClass(class {
      constructor(OO) {
        this.view = OO, this.domAfter = null, this.prevViewport = OO.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.gutters = OO.state.facet(aI).map((DO => new XI(OO, DO))), this.fixed = !OO.state.facet(LI);
        for (let DO of this.gutters) "after" == DO.config.side ? this.getDOMAfter().appendChild(DO.dom) : this.dom.appendChild(DO.dom);
        this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), OO.scrollDOM.insertBefore(this.dom, OO.contentDOM)
      }
      getDOMAfter() {
        return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domAfter.style.position = this.fixed ? "sticky" : "", this.view.scrollDOM.appendChild(this.domAfter)), this.domAfter
      }
      update(OO) {
        if (this.updateGutters(OO)) {
          let DO = this.prevViewport,
            MO = OO.view.viewport,
            TO = Math.min(DO.to, MO.to) - Math.max(DO.from, MO.from);
          this.syncGutters(TO < .8 * (MO.to - MO.from))
        }
        if (OO.geometryChanged) {
          let OO = this.view.contentHeight / this.view.scaleY + "px";
          this.dom.style.minHeight = OO, this.domAfter && (this.domAfter.style.minHeight = OO)
        }
        this.view.state.facet(LI) != !this.fixed && (this.fixed = !this.fixed, this.dom.style.position = this.fixed ? "sticky" : "", this.domAfter && (this.domAfter.style.position = this.fixed ? "sticky" : "")), this.prevViewport = OO.view.viewport
      }
      syncGutters(OO) {
        let DO = this.dom.nextSibling;
        OO && (this.dom.remove(), this.domAfter && this.domAfter.remove());
        let MO = TO.u.iter(this.view.state.facet(II), this.view.viewport.from),
          SO = [],
          HO = this.gutters.map((OO => new xI(OO, this.view.viewport, -this.view.documentPadding.top)));
        for (let TO of this.view.viewportLineBlocks)
          if (SO.length && (SO = []), Array.isArray(TO.type)) {
            let OO = !0;
            for (let DO of TO.type)
              if (DO.type == iO.Text && OO) {
                PI(MO, SO, DO.from);
                for (let OO of HO) OO.line(this.view, DO, SO);
                OO = !1
              } else if (DO.widget)
              for (let OO of HO) OO.widget(this.view, DO)
          } else if (TO.type == iO.Text) {
          PI(MO, SO, TO.from);
          for (let OO of HO) OO.line(this.view, TO, SO)
        } else if (TO.widget)
          for (let OO of HO) OO.widget(this.view, TO);
        for (let TO of HO) TO.finish();
        OO && (this.view.scrollDOM.insertBefore(this.dom, DO), this.domAfter && this.view.scrollDOM.appendChild(this.domAfter))
      }
      updateGutters(OO) {
        let DO = OO.startState.facet(aI),
          MO = OO.state.facet(aI),
          SO = OO.docChanged || OO.heightChanged || OO.viewportChanged || !TO.u.eq(OO.startState.facet(II), OO.state.facet(II), OO.view.viewport.from, OO.view.viewport.to);
        if (DO == MO)
          for (let TO of this.gutters) TO.update(OO) && (SO = !0);
        else {
          SO = !0;
          let TO = [];
          for (let SO of MO) {
            let MO = DO.indexOf(SO);
            MO < 0 ? TO.push(new XI(this.view, SO)) : (this.gutters[MO].update(OO), TO.push(this.gutters[MO]))
          }
          for (let OO of this.gutters) OO.dom.remove(), TO.indexOf(OO) < 0 && OO.destroy();
          for (let OO of TO) "after" == OO.config.side ? this.getDOMAfter().appendChild(OO.dom) : this.dom.appendChild(OO.dom);
          this.gutters = TO
        }
        return SO
      }
      destroy() {
        for (let OO of this.gutters) OO.destroy();
        this.dom.remove(), this.domAfter && this.domAfter.remove()
      }
    }, {
      provide: OO => AS.scrollMargins.of((DO => {
        let MO = DO.plugin(OO);
        if (!MO || 0 == MO.gutters.length || !MO.fixed) return null;
        let TO = MO.dom.offsetWidth * DO.scaleX,
          SO = MO.domAfter ? MO.domAfter.offsetWidth * DO.scaleX : 0;
        return DO.textDirection == aD.LTR ? {
          left: TO,
          right: SO
        } : {
          right: TO,
          left: SO
        }
      }))
    });

    function EI(OO) {
      return Array.isArray(OO) ? OO : [OO]
    }

    function PI(OO, DO, MO) {
      for (; OO.value && OO.from <= MO;) OO.from == MO && DO.push(OO.value), OO.next()
    }
    class xI {
      constructor(OO, DO, MO) {
        this.gutter = OO, this.height = MO, this.i = 0, this.cursor = TO.u.iter(OO.markers, DO.from)
      }
      addElement(OO, DO, MO) {
        let {
          gutter: TO
        } = this, SO = (DO.top - this.height) / OO.scaleY, HO = DO.height / OO.scaleY;
        if (this.i == TO.elements.length) {
          let DO = new pI(OO, HO, SO, MO);
          TO.elements.push(DO), TO.dom.appendChild(DO.dom)
        } else TO.elements[this.i].update(OO, HO, SO, MO);
        this.height = DO.bottom, this.i++
      }
      line(OO, DO, MO) {
        let TO = [];
        PI(this.cursor, TO, DO.from), MO.length && (TO = TO.concat(MO));
        let SO = this.gutter.config.lineMarker(OO, DO, TO);
        SO && TO.unshift(SO);
        let HO = this.gutter;
        (0 != TO.length || HO.config.renderEmptyElements) && this.addElement(OO, DO, TO)
      }
      widget(OO, DO) {
        let MO = this.gutter.config.widgetMarker(OO, DO.widget, DO),
          TO = MO ? [MO] : null;
        for (let SO of OO.state.facet(uI)) {
          let MO = SO(OO, DO.widget, DO);
          MO && (TO || (TO = [])).push(MO)
        }
        TO && this.addElement(OO, DO, TO)
      }
      finish() {
        let OO = this.gutter;
        for (; OO.elements.length > this.i;) {
          let DO = OO.elements.pop();
          OO.dom.removeChild(DO.dom), DO.destroy()
        }
      }
    }
    class XI {
      constructor(OO, DO) {
        this.view = OO, this.config = DO, this.elements = [], this.spacer = null, this.dom = document.createElement("div"), this.dom.className = "cm-gutter" + (this.config.class ? " " + this.config.class : "");
        for (let MO in DO.domEventHandlers) this.dom.addEventListener(MO, (TO => {
          let SO, HO = TO.target;
          if (HO != this.dom && this.dom.contains(HO)) {
            for (; HO.parentNode != this.dom;) HO = HO.parentNode;
            let OO = HO.getBoundingClientRect();
            SO = (OO.top + OO.bottom) / 2
          } else SO = TO.clientY;
          let IO = OO.lineBlockAtHeight(SO - OO.documentTop);
          DO.domEventHandlers[MO](OO, IO, TO) && TO.preventDefault()
        }));
        this.markers = EI(DO.markers(OO)), DO.initialSpacer && (this.spacer = new pI(OO, 0, 0, [DO.initialSpacer(OO)]), this.dom.appendChild(this.spacer.dom), this.spacer.dom.style.cssText += "visibility: hidden; pointer-events: none")
      }
      update(OO) {
        let DO = this.markers;
        if (this.markers = EI(this.config.markers(OO.view)), this.spacer && this.config.updateSpacer) {
          let DO = this.config.updateSpacer(this.spacer.markers[0], OO);
          DO != this.spacer.markers[0] && this.spacer.update(OO.view, 0, 0, [DO])
        }
        let MO = OO.view.viewport;
        return !TO.u.eq(this.markers, DO, MO.from, MO.to) || !!this.config.lineMarkerChange && this.config.lineMarkerChange(OO)
      }
      destroy() {
        for (let OO of this.elements) OO.destroy()
      }
    }
    class pI {
      constructor(OO, DO, MO, TO) {
        this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(OO, DO, MO, TO)
      }
      update(OO, DO, MO, TO) {
        this.height != DO && (this.height = DO, this.dom.style.height = DO + "px"), this.above != MO && (this.dom.style.marginTop = (this.above = MO) ? MO + "px" : ""),
          function(OO, DO) {
            if (OO.length != DO.length) return !1;
            for (let MO = 0; MO < OO.length; MO++)
              if (!OO[MO].compare(DO[MO])) return !1;
            return !0
          }(this.markers, TO) || this.setMarkers(OO, TO)
      }
      setMarkers(OO, DO) {
        let MO = "cm-gutterElement",
          TO = this.dom.firstChild;
        for (let SO = 0, HO = 0;;) {
          let IO = HO,
            uO = SO < DO.length ? DO[SO++] : null,
            kO = !1;
          if (uO) {
            let OO = uO.elementClass;
            OO && (MO += " " + OO);
            for (let DO = HO; DO < this.markers.length; DO++)
              if (this.markers[DO].compare(uO)) {
                IO = DO, kO = !0;
                break
              }
          } else IO = this.markers.length;
          for (; HO < IO;) {
            let OO = this.markers[HO++];
            if (OO.toDOM) {
              OO.destroy(TO);
              let DO = TO.nextSibling;
              TO.remove(), TO = DO
            }
          }
          if (!uO) break;
          uO.toDOM && (kO ? TO = TO.nextSibling : this.dom.insertBefore(uO.toDOM(OO), TO)), kO && HO++
        }
        this.dom.className = MO, this.markers = DO
      }
      destroy() {
        this.setMarkers(null, [])
      }
    }
    const wI = TO.l.define(),
      CI = TO.l.define(),
      ZI = TO.l.define({
        combine: OO => (0, TO.M)(OO, {
          formatNumber: String,
          domEventHandlers: {}
        }, {
          domEventHandlers(OO, DO) {
            let MO = Object.assign({}, OO);
            for (let TO in DO) {
              let OO = MO[TO],
                SO = DO[TO];
              MO[TO] = OO ? (DO, MO, TO) => OO(DO, MO, TO) || SO(DO, MO, TO) : SO
            }
            return MO
          }
        })
      });
    class KI extends HI {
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

    function UI(OO, DO) {
      return OO.state.facet(ZI).formatNumber(DO, OO.state)
    }
    const sI = aI.compute([ZI], (OO => ({
      class: "cm-lineNumbers",
      renderEmptyElements: !1,
      markers: OO => OO.state.facet(wI),
      lineMarker: (OO, DO, MO) => MO.some((OO => OO.toDOM)) ? null : new KI(UI(OO, OO.state.doc.lineAt(DO.from).number)),
      widgetMarker: (OO, DO, MO) => {
        for (let TO of OO.state.facet(CI)) {
          let SO = TO(OO, DO, MO);
          if (SO) return SO
        }
        return null
      },
      lineMarkerChange: OO => OO.startState.facet(ZI) != OO.state.facet(ZI),
      initialSpacer: OO => new KI(UI(OO, RI(OO.state.doc.lines))),
      updateSpacer(OO, DO) {
        let MO = UI(DO.view, RI(DO.view.state.doc.lines));
        return MO == OO.number ? OO : new KI(MO)
      },
      domEventHandlers: OO.facet(ZI).domEventHandlers,
      side: "before"
    })));

    function AI() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [ZI.of(OO), gI(), sI]
    }

    function RI(OO) {
      let DO = 9;
      for (; DO < OO;) DO = 10 * DO + 9;
      return DO
    }
    const jI = new class extends HI {
        constructor() {
          super(...arguments), this.elementClass = "cm-activeLineGutter"
        }
      },
      eI = II.compute(["selection"], (OO => {
        let DO = [],
          MO = -1;
        for (let TO of OO.selection.nL) {
          let SO = OO.doc.lineAt(TO.head).from;
          SO > MO && (MO = SO, DO.push(jI.range(SO)))
        }
        return TO.u.of(DO)
      }));

    function yI() {
      return eI
    }
  },
  55511: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => TO,
      f: () => zO,
      i: () => IO,
      j: () => QO,
      m: () => aO,
      n: () => WO,
      o: () => NO,
      p: () => fO,
      s: () => EO
    });
    const TO = 1024;
    let SO = 0;
    class HO {
      constructor(OO, DO) {
        this.from = OO, this.to = DO
      }
    }
    class IO {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.id = SO++, this.perNode = !!OO.perNode, this.deserialize = OO.deserialize || (() => {
          throw new Error("This node type doesn't define a deserialize function")
        }), this.combine = OO.combine || null
      }
      add(OO) {
        if (this.perNode) throw new RangeError("Can't add per-node props to node types");
        return "function" != typeof OO && (OO = aO.match(OO)), DO => {
          let MO = OO(DO);
          return void 0 === MO ? null : [this, MO]
        }
      }
    }
    IO.closedBy = new IO({
      deserialize: OO => OO.split(" ")
    }), IO.openedBy = new IO({
      deserialize: OO => OO.split(" ")
    }), IO.group = new IO({
      deserialize: OO => OO.split(" ")
    }), IO.isolate = new IO({
      deserialize: OO => {
        if (OO && "rtl" != OO && "ltr" != OO && "auto" != OO) throw new RangeError("Invalid value for isolate: " + OO);
        return OO || "auto"
      }
    }), IO.contextHash = new IO({
      perNode: !0
    }), IO.lookAhead = new IO({
      perNode: !0
    }), IO.mounted = new IO({
      perNode: !0
    });
    class uO {
      constructor(OO, DO, MO) {
        let TO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.tree = OO, this.overlay = DO, this.parser = MO, this.bracketed = TO
      }
      static get(OO) {
        return OO && OO.props && OO.props[IO.mounted.id]
      }
    }
    const kO = Object.create(null);
    class aO {
      constructor(OO, DO, MO) {
        let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.name = OO, this.props = DO, this.id = MO, this.flags = TO
      }
      static define(OO) {
        let DO = OO.props && OO.props.length ? Object.create(null) : kO,
          MO = (OO.top ? 1 : 0) | (OO.skipped ? 2 : 0) | (OO.error ? 4 : 0) | (null == OO.name ? 8 : 0),
          TO = new aO(OO.name || "", DO, OO.id, MO);
        if (OO.props)
          for (let SO of OO.props)
            if (Array.isArray(SO) || (SO = SO(TO)), SO) {
              if (SO[0].perNode) throw new RangeError("Can't store a per-node prop on a node type");
              DO[SO[0].id] = SO[1]
            } return TO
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
          let DO = this.prop(IO.group);
          return !!DO && DO.indexOf(OO) > -1
        }
        return this.id == OO
      }
      static match(OO) {
        let DO = Object.create(null);
        for (let MO in OO)
          for (let TO of MO.split(" ")) DO[TO] = OO[MO];
        return OO => {
          for (let MO = OO.prop(IO.group), TO = -1; TO < (MO ? MO.length : 0); TO++) {
            let SO = DO[TO < 0 ? OO.name : MO[TO]];
            if (SO) return SO
          }
        }
      }
    }
    aO.none = new aO("", Object.create(null), 0, 8);
    class QO {
      constructor(OO) {
        this.types = OO;
        for (let DO = 0; DO < OO.length; DO++)
          if (OO[DO].id != DO) throw new RangeError("Node type ids should correspond to array positions when creating a node set")
      }
      extend() {
        let OO = [];
        for (var DO = arguments.length, MO = new Array(DO), TO = 0; TO < DO; TO++) MO[TO] = arguments[TO];
        for (let SO of this.types) {
          let DO = null;
          for (let OO of MO) {
            let MO = OO(SO);
            if (MO) {
              DO || (DO = Object.assign({}, SO.props));
              let OO = MO[1],
                TO = MO[0];
              TO.combine && TO.id in DO && (OO = TO.combine(DO[TO.id], OO)), DO[TO.id] = OO
            }
          }
          OO.push(DO ? new aO(SO.name, DO, SO.id, SO.flags) : SO)
        }
        return new QO(OO)
      }
    }
    const LO = new WeakMap,
      gO = new WeakMap;
    var zO;
    ! function(OO) {
      OO[OO.ExcludeBuffers = 1] = "ExcludeBuffers", OO[OO.IncludeAnonymous = 2] = "IncludeAnonymous", OO[OO.IgnoreMounts = 4] = "IgnoreMounts", OO[OO.IgnoreOverlays = 8] = "IgnoreOverlays", OO[OO.EnterBracketed = 16] = "EnterBracketed"
    }(zO || (zO = {}));
    class EO {
      constructor(OO, DO, MO, TO, SO) {
        if (this.type = OO, this.children = DO, this.positions = MO, this.length = TO, this.props = null, SO && SO.length) {
          this.props = Object.create(null);
          for (let [OO, DO] of SO) this.props["number" == typeof OO ? OO : OO.id] = DO
        }
      }
      toString() {
        let OO = uO.get(this);
        if (OO && !OO.overlay) return OO.tree.toString();
        let DO = "";
        for (let MO of this.children) {
          let OO = MO.toString();
          OO && (DO && (DO += ","), DO += OO)
        }
        return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (DO.length ? "(" + DO + ")" : "") : DO
      }
      cursor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return new jO(this.topNode, OO)
      }
      cursorAt(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          MO = LO.get(this) || this.topNode,
          TO = new jO(MO);
        return TO.moveTo(OO, DO), LO.set(this, TO._tree), TO
      }
      get topNode() {
        return new CO(this, 0, 0, null)
      }
      resolve(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          MO = pO(LO.get(this) || this.topNode, OO, DO, !1);
        return LO.set(this, MO), MO
      }
      resolveInner(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          MO = pO(gO.get(this) || this.topNode, OO, DO, !0);
        return gO.set(this, MO), MO
      }
      resolveStack(OO) {
        return function(OO, DO, MO) {
          let TO = OO.resolveInner(DO, MO),
            SO = null;
          for (let HO = TO instanceof CO ? TO : TO.context.parent; HO; HO = HO.parent)
            if (HO.index < 0) {
              let OO = HO.parent;
              (SO || (SO = [TO])).push(OO.resolve(DO, MO)), HO = OO
            } else {
              let OO = uO.get(HO.tree);
              if (OO && OO.overlay && OO.overlay[0].from <= DO && OO.overlay[OO.overlay.length - 1].to >= DO) {
                let IO = new CO(OO.tree, OO.overlay[0].from + HO.from, -1, HO);
                (SO || (SO = [TO])).push(pO(IO, DO, MO, !1))
              }
            } return SO ? AO(SO) : TO
        }(this, OO, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0)
      }
      iterate(OO) {
        let {
          enter: DO,
          leave: MO,
          from: TO = 0,
          to: SO = this.length
        } = OO, HO = OO.mode || 0, IO = (HO & zO.IncludeAnonymous) > 0;
        for (let uO = this.cursor(HO | zO.IncludeAnonymous);;) {
          let OO = !1;
          if (uO.from <= SO && uO.to >= TO && (!IO && uO.type.isAnonymous || !1 !== DO(uO))) {
            if (uO.firstChild()) continue;
            OO = !0
          }
          for (; OO && MO && (IO || !uO.type.isAnonymous) && MO(uO), !uO.nextSibling();) {
            if (!uO.parent()) return;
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
          for (let DO in this.props) OO.push([+DO, this.props[DO]]);
        return OO
      }
      balance() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return this.children.length <= 8 ? this : YO(aO.none, this.children, this.positions, 0, this.children.length, 0, this.length, ((OO, DO, MO) => new EO(this.type, OO, DO, MO, this.propValues)), OO.makeTree || ((OO, DO, MO) => new EO(aO.none, OO, DO, MO)))
      }
      static build(OO) {
        return function(OO) {
          var DO;
          let {
            buffer: MO,
            nodeSet: SO,
            maxBufferLength: HO = TO,
            reused: uO = [],
            minRepeatType: kO = SO.types.length
          } = OO, aO = Array.isArray(MO) ? new PO(MO, MO.length) : MO, QO = SO.types, LO = 0, gO = 0;

          function zO(OO, DO, MO, TO, IO, EO) {
            let {
              id: PO,
              start: UO,
              end: sO,
              size: AO
            } = aO, RO = gO, jO = LO;
            if (AO < 0) {
              if (aO.next(), -1 == AO) {
                let DO = uO[PO];
                return MO.push(DO), void TO.push(UO - OO)
              }
              if (-3 == AO) return void(LO = PO);
              if (-4 == AO) return void(gO = PO);
              throw new RangeError(`Unrecognized record size: ${AO}`)
            }
            let eO, yO, iO = QO[PO],
              WO = UO - OO;
            if (sO - UO <= HO && (yO = ZO(aO.pos - DO, IO))) {
              let DO = new Uint16Array(yO.size - yO.skip),
                MO = aO.pos - yO.size,
                TO = DO.length;
              for (; aO.pos > MO;) TO = KO(yO.start, DO, TO);
              eO = new xO(DO, sO - yO.start, SO), WO = yO.start - OO
            } else {
              let OO = aO.pos - AO;
              aO.next();
              let DO = [],
                MO = [],
                TO = PO >= kO ? PO : -1,
                SO = 0,
                IO = sO;
              for (; aO.pos > OO;) TO >= 0 && aO.id == TO && aO.size >= 0 ? (aO.end <= IO - HO && (wO(DO, MO, UO, SO, aO.end, IO, TO, RO, jO), SO = DO.length, IO = aO.end), aO.next()) : EO > 2500 ? XO(UO, OO, DO, MO) : zO(UO, OO, DO, MO, TO, EO + 1);
              if (TO >= 0 && SO > 0 && SO < DO.length && wO(DO, MO, UO, SO, UO, IO, TO, RO, jO), DO.reverse(), MO.reverse(), TO > -1 && SO > 0) {
                let OO = pO(iO, jO);
                eO = YO(iO, DO, MO, 0, DO.length, 0, sO - UO, OO, OO)
              } else eO = CO(iO, DO, MO, sO - UO, RO - sO, jO)
            }
            MO.push(eO), TO.push(WO)
          }

          function XO(OO, DO, MO, TO) {
            let IO = [],
              uO = 0,
              kO = -1;
            for (; aO.pos > DO;) {
              let {
                id: OO,
                start: DO,
                end: MO,
                size: TO
              } = aO;
              if (TO > 4) aO.next();
              else {
                if (kO > -1 && DO < kO) break;
                kO < 0 && (kO = MO - HO), IO.push(OO, DO, MO), uO++, aO.next()
              }
            }
            if (uO) {
              let DO = new Uint16Array(4 * uO),
                HO = IO[IO.length - 2];
              for (let OO = IO.length - 3, MO = 0; OO >= 0; OO -= 3) DO[MO++] = IO[OO], DO[MO++] = IO[OO + 1] - HO, DO[MO++] = IO[OO + 2] - HO, DO[MO++] = MO;
              MO.push(new xO(DO, IO[2] - HO, SO)), TO.push(HO - OO)
            }
          }

          function pO(OO, DO) {
            return (MO, TO, SO) => {
              let HO, uO, kO = 0,
                aO = MO.length - 1;
              if (aO >= 0 && (HO = MO[aO]) instanceof EO) {
                if (!aO && HO.type == OO && HO.length == SO) return HO;
                (uO = HO.prop(IO.lookAhead)) && (kO = TO[aO] + HO.length + uO)
              }
              return CO(OO, MO, TO, SO, kO, DO)
            }
          }

          function wO(OO, DO, MO, TO, HO, IO, uO, kO, aO) {
            let QO = [],
              LO = [];
            for (; OO.length > TO;) QO.push(OO.pop()), LO.push(DO.pop() + MO - HO);
            OO.push(CO(SO.types[uO], QO, LO, IO - HO, kO - IO, aO)), DO.push(HO - MO)
          }

          function CO(OO, DO, MO, TO, SO, HO, uO) {
            if (HO) {
              let OO = [IO.contextHash, HO];
              uO = uO ? [OO].concat(uO) : [OO]
            }
            if (SO > 25) {
              let OO = [IO.lookAhead, SO];
              uO = uO ? [OO].concat(uO) : [OO]
            }
            return new EO(OO, DO, MO, TO, uO)
          }

          function ZO(OO, DO) {
            let MO = aO.fork(),
              TO = 0,
              SO = 0,
              IO = 0,
              uO = MO.end - HO,
              QO = {
                size: 0,
                start: 0,
                skip: 0
              };
            OO: for (let HO = MO.pos - OO; MO.pos > HO;) {
              let OO = MO.size;
              if (MO.id == DO && OO >= 0) {
                QO.size = TO, QO.start = SO, QO.skip = IO, IO += 4, TO += 4, MO.next();
                continue
              }
              let aO = MO.pos - OO;
              if (OO < 0 || aO < HO || MO.start < uO) break;
              let LO = MO.id >= kO ? 4 : 0,
                gO = MO.start;
              for (MO.next(); MO.pos > aO;) {
                if (MO.size < 0) {
                  if (-3 != MO.size && -4 != MO.size) break OO;
                  LO += 4
                } else MO.id >= kO && (LO += 4);
                MO.next()
              }
              SO = gO, TO += OO, IO += LO
            }
            return (DO < 0 || TO == OO) && (QO.size = TO, QO.start = SO, QO.skip = IO), QO.size > 4 ? QO : void 0
          }

          function KO(OO, DO, MO) {
            let {
              id: TO,
              start: SO,
              end: HO,
              size: IO
            } = aO;
            if (aO.next(), IO >= 0 && TO < kO) {
              let uO = MO;
              if (IO > 4) {
                let TO = aO.pos - (IO - 4);
                for (; aO.pos > TO;) MO = KO(OO, DO, MO)
              }
              DO[--MO] = uO, DO[--MO] = HO - OO, DO[--MO] = SO - OO, DO[--MO] = TO
            } else - 3 == IO ? LO = TO : -4 == IO && (gO = TO);
            return MO
          }
          let UO = [],
            sO = [];
          for (; aO.pos > 0;) zO(OO.start || 0, OO.bufferStart || 0, UO, sO, -1, 0);
          let AO = null !== (DO = OO.length) && void 0 !== DO ? DO : UO.length ? sO[0] + UO[0].length : 0;
          return new EO(QO[OO.topID], UO.reverse(), sO.reverse(), AO)
        }(OO)
      }
    }
    EO.empty = new EO(aO.none, [], [], 0);
    class PO {
      constructor(OO, DO) {
        this.buffer = OO, this.index = DO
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
        return new PO(this.buffer, this.index)
      }
    }
    class xO {
      constructor(OO, DO, MO) {
        this.buffer = OO, this.length = DO, this.set = MO
      }
      get type() {
        return aO.none
      }
      toString() {
        let OO = [];
        for (let DO = 0; DO < this.buffer.length;) OO.push(this.childString(DO)), DO = this.buffer[DO + 3];
        return OO.join(",")
      }
      childString(OO) {
        let DO = this.buffer[OO],
          MO = this.buffer[OO + 3],
          TO = this.set.types[DO],
          SO = TO.name;
        if (/\W/.test(SO) && !TO.isError && (SO = JSON.stringify(SO)), MO == (OO += 4)) return SO;
        let HO = [];
        for (; OO < MO;) HO.push(this.childString(OO)), OO = this.buffer[OO + 3];
        return SO + "(" + HO.join(",") + ")"
      }
      findChild(OO, DO, MO, TO, SO) {
        let {
          buffer: HO
        } = this, IO = -1;
        for (let uO = OO; uO != DO && !(XO(SO, TO, HO[uO + 1], HO[uO + 2]) && (IO = uO, MO > 0)); uO = HO[uO + 3]);
        return IO
      }
      slice(OO, DO, MO) {
        let TO = this.buffer,
          SO = new Uint16Array(DO - OO),
          HO = 0;
        for (let IO = OO, uO = 0; IO < DO;) {
          SO[uO++] = TO[IO++], SO[uO++] = TO[IO++] - MO;
          let DO = SO[uO++] = TO[IO++] - MO;
          SO[uO++] = TO[IO++] - OO, HO = Math.max(HO, DO)
        }
        return new xO(SO, HO, this.set)
      }
    }

    function XO(OO, DO, MO, TO) {
      switch (OO) {
        case -2:
          return MO < DO;
        case -1:
          return TO >= DO && MO < DO;
        case 0:
          return MO < DO && TO > DO;
        case 1:
          return MO <= DO && TO > DO;
        case 2:
          return TO > DO;
        case 4:
          return !0
      }
    }

    function pO(OO, DO, MO, TO) {
      for (var SO; OO.from == OO.to || (MO < 1 ? OO.from >= DO : OO.from > DO) || (MO > -1 ? OO.to <= DO : OO.to < DO);) {
        let DO = !TO && OO instanceof CO && OO.index < 0 ? null : OO.parent;
        if (!DO) return OO;
        OO = DO
      }
      let HO = TO ? 0 : zO.IgnoreOverlays;
      if (TO)
        for (let IO = OO, uO = IO.parent; uO; IO = uO, uO = IO.parent) IO instanceof CO && IO.index < 0 && (null === (SO = uO.enter(DO, MO, HO)) || void 0 === SO ? void 0 : SO.from) != IO.from && (OO = uO);
      for (;;) {
        let TO = OO.enter(DO, MO, HO);
        if (!TO) return OO;
        OO = TO
      }
    }
    class wO {
      cursor() {
        return new jO(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)
      }
      getChild(OO) {
        let DO = ZO(this, OO, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null);
        return DO.length ? DO[0] : null
      }
      getChildren(OO) {
        return ZO(this, OO, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
      }
      resolve(OO) {
        return pO(this, OO, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !1)
      }
      resolveInner(OO) {
        return pO(this, OO, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !0)
      }
      matchContext(OO) {
        return KO(this.parent, OO)
      }
      enterUnfinishedNodesBefore(OO) {
        let DO = this.childBefore(OO),
          MO = this;
        for (; DO;) {
          let OO = DO.lastChild;
          if (!OO || OO.to != DO.to) break;
          OO.type.isError && OO.from == OO.to ? (MO = DO, DO = OO.prevSibling) : DO = OO
        }
        return MO
      }
      get node() {
        return this
      }
      get next() {
        return this.parent
      }
    }
    class CO extends wO {
      constructor(OO, DO, MO, TO) {
        super(), this._tree = OO, this.from = DO, this.index = MO, this._parent = TO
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
      nextChild(OO, DO, MO, TO) {
        let SO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        for (let HO = this;;) {
          for (let {
              children: IO,
              positions: kO
            } = HO._tree, aO = DO > 0 ? IO.length : -1; OO != aO; OO += DO) {
            let aO, QO = IO[OO],
              LO = kO[OO] + HO.from;
            if (SO & zO.EnterBracketed && QO instanceof EO && (aO = uO.get(QO)) && !aO.overlay && aO.bracketed && MO >= LO && MO <= LO + QO.length || XO(TO, MO, LO, LO + QO.length))
              if (QO instanceof xO) {
                if (SO & zO.ExcludeBuffers) continue;
                let IO = QO.findChild(0, QO.buffer.length, DO, MO - LO, TO);
                if (IO > -1) return new sO(new UO(HO, QO, OO, LO), null, IO)
              } else if (SO & zO.IncludeAnonymous || !QO.type.isAnonymous || eO(QO)) {
              let IO;
              if (!(SO & zO.IgnoreMounts) && (IO = uO.get(QO)) && !IO.overlay) return new CO(IO.tree, LO, OO, HO);
              let kO = new CO(QO, LO, OO, HO);
              return SO & zO.IncludeAnonymous || !kO.type.isAnonymous ? kO : kO.nextChild(DO < 0 ? QO.children.length - 1 : 0, DO, MO, TO, SO)
            }
          }
          if (SO & zO.IncludeAnonymous || !HO.type.isAnonymous) return null;
          if (OO = HO.index >= 0 ? HO.index + DO : DO < 0 ? -1 : HO._parent._tree.children.length, HO = HO._parent, !HO) return null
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
      enter(OO, DO) {
        let MO, TO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (!(TO & zO.IgnoreOverlays) && (MO = uO.get(this._tree)) && MO.overlay) {
          let SO = OO - this.from,
            HO = TO & zO.EnterBracketed && MO.bracketed;
          for (let {
              from: OO,
              to: TO
            }
            of MO.overlay)
            if ((DO > 0 || HO ? OO <= SO : OO < SO) && (DO < 0 || HO ? TO >= SO : TO > SO)) return new CO(MO.tree, MO.overlay[0].from + this.from, -1, this)
        }
        return this.nextChild(0, 1, OO, DO, TO)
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

    function ZO(OO, DO, MO, TO) {
      let SO = OO.cursor(),
        HO = [];
      if (!SO.firstChild()) return HO;
      if (null != MO)
        for (let IO = !1; !IO;)
          if (IO = SO.type.is(MO), !SO.nextSibling()) return HO;
      for (;;) {
        if (null != TO && SO.type.is(TO)) return HO;
        if (SO.type.is(DO) && HO.push(SO.node), !SO.nextSibling()) return null == TO ? HO : []
      }
    }

    function KO(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : DO.length - 1;
      for (let TO = OO; MO >= 0; TO = TO.parent) {
        if (!TO) return !1;
        if (!TO.type.isAnonymous) {
          if (DO[MO] && DO[MO] != TO.name) return !1;
          MO--
        }
      }
      return !0
    }
    class UO {
      constructor(OO, DO, MO, TO) {
        this.parent = OO, this.buffer = DO, this.index = MO, this.start = TO
      }
    }
    class sO extends wO {
      get name() {
        return this.type.name
      }
      get from() {
        return this.context.start + this.context.buffer.buffer[this.index + 1]
      }
      get to() {
        return this.context.start + this.context.buffer.buffer[this.index + 2]
      }
      constructor(OO, DO, MO) {
        super(), this.context = OO, this._parent = DO, this.index = MO, this.type = OO.buffer.set.types[OO.buffer.buffer[MO]]
      }
      child(OO, DO, MO) {
        let {
          buffer: TO
        } = this.context, SO = TO.findChild(this.index + 4, TO.buffer[this.index + 3], OO, DO - this.context.start, MO);
        return SO < 0 ? null : new sO(this.context, this, SO)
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
      enter(OO, DO) {
        if ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0) & zO.ExcludeBuffers) return null;
        let {
          buffer: MO
        } = this.context, TO = MO.findChild(this.index + 4, MO.buffer[this.index + 3], DO > 0 ? 1 : -1, OO - this.context.start, DO);
        return TO < 0 ? null : new sO(this.context, this, TO)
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
        } = this.context, DO = OO.buffer[this.index + 3];
        return DO < (this._parent ? OO.buffer[this._parent.index + 3] : OO.buffer.length) ? new sO(this.context, this._parent, DO) : this.externalSibling(1)
      }
      get prevSibling() {
        let {
          buffer: OO
        } = this.context, DO = this._parent ? this._parent.index + 4 : 0;
        return this.index == DO ? this.externalSibling(-1) : new sO(this.context, this._parent, OO.findChild(DO, this.index, -1, 0, 4))
      }
      get tree() {
        return null
      }
      toTree() {
        let OO = [],
          DO = [],
          {
            buffer: MO
          } = this.context,
          TO = this.index + 4,
          SO = MO.buffer[this.index + 3];
        if (SO > TO) {
          let HO = MO.buffer[this.index + 1];
          OO.push(MO.slice(TO, SO, HO)), DO.push(0)
        }
        return new EO(this.type, OO, DO, this.to - this.from)
      }
      toString() {
        return this.context.buffer.childString(this.index)
      }
    }

    function AO(OO) {
      if (!OO.length) return null;
      let DO = 0,
        MO = OO[0];
      for (let HO = 1; HO < OO.length; HO++) {
        let TO = OO[HO];
        (TO.from > MO.from || TO.to < MO.to) && (MO = TO, DO = HO)
      }
      let TO = MO instanceof CO && MO.index < 0 ? null : MO.parent,
        SO = OO.slice();
      return TO ? SO[DO] = TO : SO.splice(DO, 1), new RO(SO, MO)
    }
    class RO {
      constructor(OO, DO) {
        this.heads = OO, this.node = DO
      }
      get next() {
        return AO(this.heads)
      }
    }
    class jO {
      get name() {
        return this.type.name
      }
      constructor(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = DO & ~zO.EnterBracketed, OO instanceof CO) this.yieldNode(OO);
        else {
          this._tree = OO.context.parent, this.buffer = OO.context;
          for (let DO = OO._parent; DO; DO = DO._parent) this.stack.unshift(DO.index);
          this.bufferNode = OO, this.yieldBuf(OO.index)
        }
      }
      yieldNode(OO) {
        return !!OO && (this._tree = OO, this.type = OO.type, this.from = OO.from, this.to = OO.to, !0)
      }
      yieldBuf(OO, DO) {
        this.index = OO;
        let {
          start: MO,
          buffer: TO
        } = this.buffer;
        return this.type = DO || TO.set.types[TO.buffer[OO]], this.from = MO + TO.buffer[OO + 1], this.to = MO + TO.buffer[OO + 2], !0
      }
      yield(OO) {
        return !!OO && (OO instanceof CO ? (this.buffer = null, this.yieldNode(OO)) : (this.buffer = OO.context, this.yieldBuf(OO.index, OO.type)))
      }
      toString() {
        return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString()
      }
      enterChild(OO, DO, MO) {
        if (!this.buffer) return this.yield(this._tree.nextChild(OO < 0 ? this._tree._tree.children.length - 1 : 0, OO, DO, MO, this.mode));
        let {
          buffer: TO
        } = this.buffer, SO = TO.findChild(this.index + 4, TO.buffer[this.index + 3], OO, DO - this.buffer.start, MO);
        return !(SO < 0) && (this.stack.push(this.index), this.yieldBuf(SO))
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
      enter(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.mode;
        return this.buffer ? !(MO & zO.ExcludeBuffers) && this.enterChild(1, OO, DO) : this.yield(this._tree.enter(OO, DO, MO))
      }
      parent() {
        if (!this.buffer) return this.yieldNode(this.mode & zO.IncludeAnonymous ? this._tree._parent : this._tree.parent);
        if (this.stack.length) return this.yieldBuf(this.stack.pop());
        let OO = this.mode & zO.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
        return this.buffer = null, this.yieldNode(OO)
      }
      sibling(OO) {
        if (!this.buffer) return !!this._tree._parent && this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + OO, OO, 0, 4, this.mode));
        let {
          buffer: DO
        } = this.buffer, MO = this.stack.length - 1;
        if (OO < 0) {
          let OO = MO < 0 ? 0 : this.stack[MO] + 4;
          if (this.index != OO) return this.yieldBuf(DO.findChild(OO, this.index, -1, 0, 4))
        } else {
          let OO = DO.buffer[this.index + 3];
          if (OO < (MO < 0 ? DO.buffer.length : DO.buffer[this.stack[MO] + 3])) return this.yieldBuf(OO)
        }
        return MO < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + OO, OO, 0, 4, this.mode))
      }
      nextSibling() {
        return this.sibling(1)
      }
      prevSibling() {
        return this.sibling(-1)
      }
      atLastNode(OO) {
        let DO, MO, {
          buffer: TO
        } = this;
        if (TO) {
          if (OO > 0) {
            if (this.index < TO.buffer.buffer.length) return !1
          } else
            for (let OO = 0; OO < this.index; OO++)
              if (TO.buffer.buffer[OO + 3] < this.index) return !1;
          ({
            index: DO,
            parent: MO
          } = TO)
        } else({
          index: DO,
          _parent: MO
        } = this._tree);
        for (; MO;
          ({
            index: DO,
            _parent: MO
          } = MO))
          if (DO > -1)
            for (let TO = DO + OO, SO = OO < 0 ? -1 : MO._tree.children.length; TO != SO; TO += OO) {
              let OO = MO._tree.children[TO];
              if (this.mode & zO.IncludeAnonymous || OO instanceof xO || !OO.type.isAnonymous || eO(OO)) return !1
            }
        return !0
      }
      move(OO, DO) {
        if (DO && this.enterChild(OO, 0, 4)) return !0;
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
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        for (;
          (this.from == this.to || (DO < 1 ? this.from >= OO : this.from > OO) || (DO > -1 ? this.to <= OO : this.to < OO)) && this.parent(););
        for (; this.enterChild(1, OO, DO););
        return this
      }
      get node() {
        if (!this.buffer) return this._tree;
        let OO = this.bufferNode,
          DO = null,
          MO = 0;
        if (OO && OO.context == this.buffer) OO: for (let TO = this.index, SO = this.stack.length; SO >= 0;) {
          for (let HO = OO; HO; HO = HO._parent)
            if (HO.index == TO) {
              if (TO == this.index) return HO;
              DO = HO, MO = SO + 1;
              break OO
            } TO = this.stack[--SO]
        }
        for (let TO = MO; TO < this.stack.length; TO++) DO = new sO(this.buffer, DO, this.stack[TO]);
        return this.bufferNode = new sO(this.buffer, DO, this.index)
      }
      get tree() {
        return this.buffer ? null : this._tree._tree
      }
      iterate(OO, DO) {
        for (let MO = 0;;) {
          let TO = !1;
          if (this.type.isAnonymous || !1 !== OO(this)) {
            if (this.firstChild()) {
              MO++;
              continue
            }
            this.type.isAnonymous || (TO = !0)
          }
          for (;;) {
            if (TO && DO && DO(this), TO = this.type.isAnonymous, !MO) return;
            if (this.nextSibling()) break;
            this.parent(), MO--, TO = !0
          }
        }
      }
      matchContext(OO) {
        if (!this.buffer) return KO(this.node.parent, OO);
        let {
          buffer: DO
        } = this.buffer, {
          types: MO
        } = DO.set;
        for (let TO = OO.length - 1, SO = this.stack.length - 1; TO >= 0; SO--) {
          if (SO < 0) return KO(this._tree, OO, TO);
          let HO = MO[DO.buffer[this.stack[SO]]];
          if (!HO.isAnonymous) {
            if (OO[TO] && OO[TO] != HO.name) return !1;
            TO--
          }
        }
        return !0
      }
    }

    function eO(OO) {
      return OO.children.some((OO => OO instanceof xO || !OO.type.isAnonymous || eO(OO)))
    }
    const yO = new WeakMap;

    function iO(OO, DO) {
      if (!OO.isAnonymous || DO instanceof xO || DO.type != OO) return 1;
      let MO = yO.get(DO);
      if (null == MO) {
        MO = 1;
        for (let TO of DO.children) {
          if (TO.type != OO || !(TO instanceof EO)) {
            MO = 1;
            break
          }
          MO += iO(OO, TO)
        }
        yO.set(DO, MO)
      }
      return MO
    }

    function YO(OO, DO, MO, TO, SO, HO, IO, uO, kO) {
      let aO = 0;
      for (let zO = TO; zO < SO; zO++) aO += iO(OO, DO[zO]);
      let QO = Math.ceil(1.5 * aO / 8),
        LO = [],
        gO = [];
      return function DO(MO, TO, SO, IO, uO) {
        for (let aO = SO; aO < IO;) {
          let SO = aO,
            zO = TO[aO],
            EO = iO(OO, MO[aO]);
          for (aO++; aO < IO; aO++) {
            let DO = iO(OO, MO[aO]);
            if (EO + DO >= QO) break;
            EO += DO
          }
          if (aO == SO + 1) {
            if (EO > QO) {
              let OO = MO[SO];
              DO(OO.children, OO.positions, 0, OO.children.length, TO[SO] + uO);
              continue
            }
            LO.push(MO[SO])
          } else {
            let DO = TO[aO - 1] + MO[aO - 1].length - zO;
            LO.push(YO(OO, MO, TO, SO, aO, zO, DO, null, kO))
          }
          gO.push(zO + uO - HO)
        }
      }(DO, MO, TO, SO, 0), (uO || kO)(LO, gO, IO)
    }
    class WO {
      constructor() {
        this.map = new WeakMap
      }
      setBuffer(OO, DO, MO) {
        let TO = this.map.get(OO);
        TO || this.map.set(OO, TO = new Map), TO.set(DO, MO)
      }
      getBuffer(OO, DO) {
        let MO = this.map.get(OO);
        return MO && MO.get(DO)
      }
      set(OO, DO) {
        OO instanceof sO ? this.setBuffer(OO.context.buffer, OO.index, DO) : OO instanceof CO && this.map.set(OO.tree, DO)
      }
      get(OO) {
        return OO instanceof sO ? this.getBuffer(OO.context.buffer, OO.index) : OO instanceof CO ? this.map.get(OO.tree) : void 0
      }
      cursorSet(OO, DO) {
        OO.buffer ? this.setBuffer(OO.buffer.buffer, OO.index, DO) : this.map.set(OO.tree, DO)
      }
      cursorGet(OO) {
        return OO.buffer ? this.getBuffer(OO.buffer.buffer, OO.index) : this.map.get(OO.tree)
      }
    }
    class fO {
      constructor(OO, DO, MO, TO) {
        let SO = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          HO = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.from = OO, this.to = DO, this.tree = MO, this.offset = TO, this.open = (SO ? 1 : 0) | (HO ? 2 : 0)
      }
      get openStart() {
        return (1 & this.open) > 0
      }
      get openEnd() {
        return (2 & this.open) > 0
      }
      static addTree(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          MO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          TO = [new fO(0, OO.length, OO, 0, !1, MO)];
        for (let SO of DO) SO.to > OO.length && TO.push(SO);
        return TO
      }
      static applyChanges(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
        if (!DO.length) return OO;
        let TO = [],
          SO = 1,
          HO = OO.length ? OO[0] : null;
        for (let IO = 0, uO = 0, kO = 0;; IO++) {
          let aO = IO < DO.length ? DO[IO] : null,
            QO = aO ? aO.fromA : 1e9;
          if (QO - uO >= MO)
            for (; HO && HO.from < QO;) {
              let DO = HO;
              if (uO >= DO.from || QO <= DO.to || kO) {
                let OO = Math.max(DO.from, uO) - kO,
                  MO = Math.min(DO.to, QO) - kO;
                DO = OO >= MO ? null : new fO(OO, MO, DO.tree, DO.offset + kO, IO > 0, !!aO)
              }
              if (DO && TO.push(DO), HO.to > QO) break;
              HO = SO < OO.length ? OO[SO++] : null
            }
          if (!aO) break;
          uO = aO.toA, kO = aO.toA - aO.toB
        }
        return TO
      }
    }
    class NO {
      startParse(OO, DO, MO) {
        return "string" == typeof OO && (OO = new lO(OO)), MO = MO ? MO.length ? MO.map((OO => new HO(OO.from, OO.to))) : [new HO(0, 0)] : [new HO(0, OO.length)], this.createParse(OO, DO || [], MO)
      }
      parse(OO, DO, MO) {
        let TO = this.startParse(OO, DO, MO);
        for (;;) {
          let OO = TO.advance();
          if (OO) return OO
        }
      }
    }
    class lO {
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
      read(OO, DO) {
        return this.string.slice(OO, DO)
      }
    }
    new IO({
      perNode: !0
    })
  },
  55519: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => gO,
      h: () => kO,
      l: () => LO,
      n: () => yO
    });
    var TO = MO(55511);
    let SO = 0;
    class HO {
      constructor(OO, DO, MO, TO) {
        this.name = OO, this.set = DO, this.base = MO, this.modified = TO, this.id = SO++
      }
      toString() {
        let {
          name: OO
        } = this;
        for (let DO of this.modified) DO.name && (OO = `${DO.name}(${OO})`);
        return OO
      }
      static define(OO, DO) {
        let MO = "string" == typeof OO ? OO : "?";
        if (OO instanceof HO && (DO = OO), null === DO || void 0 === DO ? void 0 : DO.base) throw new Error("Can not derive from a modified tag");
        let TO = new HO(MO, [], null, []);
        if (TO.set.push(TO), DO)
          for (let SO of DO.set) TO.set.push(SO);
        return TO
      }
      static defineModifier(OO) {
        let DO = new uO(OO);
        return OO => OO.modified.indexOf(DO) > -1 ? OO : uO.get(OO.base || OO, OO.modified.concat(DO).sort(((OO, DO) => OO.id - DO.id)))
      }
    }
    let IO = 0;
    class uO {
      constructor(OO) {
        this.name = OO, this.instances = [], this.id = IO++
      }
      static get(OO, DO) {
        if (!DO.length) return OO;
        let MO = DO[0].instances.find((MO => {
          return MO.base == OO && (TO = DO, SO = MO.modified, TO.length == SO.length && TO.every(((OO, DO) => OO == SO[DO])));
          var TO, SO
        }));
        if (MO) return MO;
        let TO = [],
          SO = new HO(OO.name, TO, OO, DO);
        for (let HO of DO) HO.instances.push(SO);
        let IO = function(OO) {
          let DO = [
            []
          ];
          for (let MO = 0; MO < OO.length; MO++)
            for (let TO = 0, SO = DO.length; TO < SO; TO++) DO.push(DO[TO].concat(OO[MO]));
          return DO.sort(((OO, DO) => DO.length - OO.length))
        }(DO);
        for (let HO of OO.set)
          if (!HO.modified.length)
            for (let OO of IO) TO.push(uO.get(HO, OO));
        return SO
      }
    }

    function kO(OO) {
      let DO = Object.create(null);
      for (let MO in OO) {
        let TO = OO[MO];
        Array.isArray(TO) || (TO = [TO]);
        for (let OO of MO.split(" "))
          if (OO) {
            let MO = [],
              SO = 2,
              HO = OO;
            for (let DO = 0;;) {
              if ("..." == HO && DO > 0 && DO + 3 == OO.length) {
                SO = 1;
                break
              }
              let TO = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(HO);
              if (!TO) throw new RangeError("Invalid path: " + OO);
              if (MO.push("*" == TO[0] ? "" : '"' == TO[0][0] ? JSON.parse(TO[0]) : TO[0]), DO += TO[0].length, DO == OO.length) break;
              let IO = OO[DO++];
              if (DO == OO.length && "!" == IO) {
                SO = 0;
                break
              }
              if ("/" != IO) throw new RangeError("Invalid path: " + OO);
              HO = OO.slice(DO)
            }
            let IO = MO.length - 1,
              uO = MO[IO];
            if (!uO) throw new RangeError("Invalid path: " + OO);
            let kO = new QO(TO, SO, IO > 0 ? MO.slice(0, IO) : null);
            DO[uO] = kO.sort(DO[uO])
          }
      }
      return aO.add(DO)
    }
    const aO = new TO.i({
      combine(OO, DO) {
        let MO, TO, SO;
        for (; OO || DO;) {
          if (!OO || DO && OO.depth >= DO.depth ? (SO = DO, DO = DO.next) : (SO = OO, OO = OO.next), MO && MO.mode == SO.mode && !SO.context && !MO.context) continue;
          let HO = new QO(SO.tags, SO.mode, SO.context);
          MO ? MO.next = HO : TO = HO, MO = HO
        }
        return TO
      }
    });
    class QO {
      constructor(OO, DO, MO, TO) {
        this.tags = OO, this.mode = DO, this.context = MO, this.next = TO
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

    function LO(OO, DO) {
      let MO = Object.create(null);
      for (let HO of OO)
        if (Array.isArray(HO.tag))
          for (let OO of HO.tag) MO[OO.id] = HO.class;
        else MO[HO.tag.id] = HO.class;
      let {
        scope: TO,
        all: SO = null
      } = DO || {};
      return {
        style: OO => {
          let DO = SO;
          for (let TO of OO)
            for (let OO of TO.set) {
              let TO = MO[OO.id];
              if (TO) {
                DO = DO ? DO + " " + TO : TO;
                break
              }
            }
          return DO
        },
        scope: TO
      }
    }

    function gO(OO, DO, MO) {
      let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        SO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : OO.length,
        HO = new zO(TO, Array.isArray(DO) ? DO : [DO], MO);
      HO.highlightRange(OO.cursor(), TO, SO, "", HO.highlighters), HO.flush(SO)
    }
    QO.empty = new QO([], 2, null);
    class zO {
      constructor(OO, DO, MO) {
        this.at = OO, this.highlighters = DO, this.span = MO, this.class = ""
      }
      startSpan(OO, DO) {
        DO != this.class && (this.flush(OO), OO > this.at && (this.at = OO), this.class = DO)
      }
      flush(OO) {
        OO > this.at && this.class && this.span(this.at, OO, this.class)
      }
      highlightRange(OO, DO, MO, SO, HO) {
        let {
          type: IO,
          from: uO,
          to: kO
        } = OO;
        if (uO >= MO || kO <= DO) return;
        IO.isTop && (HO = this.highlighters.filter((OO => !OO.scope || OO.scope(IO))));
        let LO = SO,
          gO = function(OO) {
            let DO = OO.type.prop(aO);
            for (; DO && DO.context && !OO.matchContext(DO.context);) DO = DO.next;
            return DO || null
          }(OO) || QO.empty,
          zO = function(OO, DO) {
            let MO = null;
            for (let TO of OO) {
              let OO = TO.style(DO);
              OO && (MO = MO ? MO + " " + OO : OO)
            }
            return MO
          }(HO, gO.tags);
        if (zO && (LO && (LO += " "), LO += zO, 1 == gO.mode && (SO += (SO ? " " : "") + zO)), this.startSpan(Math.max(DO, uO), LO), gO.opaque) return;
        let EO = OO.tree && OO.tree.prop(TO.i.mounted);
        if (EO && EO.overlay) {
          let TO = OO.node.enter(EO.overlay[0].from + uO, 1),
            IO = this.highlighters.filter((OO => !OO.scope || OO.scope(EO.tree.type))),
            aO = OO.firstChild();
          for (let QO = 0, gO = uO;; QO++) {
            let zO = QO < EO.overlay.length ? EO.overlay[QO] : null,
              PO = zO ? zO.from + uO : kO,
              xO = Math.max(DO, gO),
              XO = Math.min(MO, PO);
            if (xO < XO && aO)
              for (; OO.from < XO && (this.highlightRange(OO, xO, XO, SO, HO), this.startSpan(Math.min(XO, OO.to), LO), !(OO.to >= PO) && OO.nextSibling()););
            if (!zO || PO > MO) break;
            gO = zO.to + uO, gO > DO && (this.highlightRange(TO.cursor(), Math.max(DO, zO.from + uO), Math.min(MO, gO), "", IO), this.startSpan(Math.min(MO, gO), LO))
          }
          aO && OO.parent()
        } else if (OO.firstChild()) {
          EO && (SO = "");
          do {
            if (!(OO.to <= DO)) {
              if (OO.from >= MO) break;
              this.highlightRange(OO, DO, MO, SO, HO), this.startSpan(Math.min(MO, OO.to), LO)
            }
          } while (OO.nextSibling());
          OO.parent()
        }
      }
    }
    const EO = HO.define,
      PO = EO(),
      xO = EO(),
      XO = EO(xO),
      pO = EO(xO),
      wO = EO(),
      CO = EO(wO),
      ZO = EO(wO),
      KO = EO(),
      UO = EO(KO),
      sO = EO(),
      AO = EO(),
      RO = EO(),
      jO = EO(RO),
      eO = EO(),
      yO = {
        comment: PO,
        lineComment: EO(PO),
        blockComment: EO(PO),
        docComment: EO(PO),
        name: xO,
        variableName: EO(xO),
        typeName: XO,
        tagName: EO(XO),
        propertyName: pO,
        attributeName: EO(pO),
        className: EO(xO),
        labelName: EO(xO),
        namespace: EO(xO),
        macroName: EO(xO),
        literal: wO,
        string: CO,
        docString: EO(CO),
        character: EO(CO),
        attributeValue: EO(CO),
        number: ZO,
        integer: EO(ZO),
        float: EO(ZO),
        bool: EO(wO),
        regexp: EO(wO),
        escape: EO(wO),
        color: EO(wO),
        url: EO(wO),
        keyword: sO,
        self: EO(sO),
        null: EO(sO),
        atom: EO(sO),
        unit: EO(sO),
        modifier: EO(sO),
        operatorKeyword: EO(sO),
        controlKeyword: EO(sO),
        definitionKeyword: EO(sO),
        moduleKeyword: EO(sO),
        operator: AO,
        derefOperator: EO(AO),
        arithmeticOperator: EO(AO),
        logicOperator: EO(AO),
        bitwiseOperator: EO(AO),
        compareOperator: EO(AO),
        updateOperator: EO(AO),
        definitionOperator: EO(AO),
        typeOperator: EO(AO),
        controlOperator: EO(AO),
        punctuation: RO,
        separator: EO(RO),
        bracket: jO,
        angleBracket: EO(jO),
        squareBracket: EO(jO),
        paren: EO(jO),
        brace: EO(jO),
        content: KO,
        heading: UO,
        heading1: EO(UO),
        heading2: EO(UO),
        heading3: EO(UO),
        heading4: EO(UO),
        heading5: EO(UO),
        heading6: EO(UO),
        contentSeparator: EO(KO),
        list: EO(KO),
        quote: EO(KO),
        emphasis: EO(KO),
        strong: EO(KO),
        link: EO(KO),
        monospace: EO(KO),
        strikethrough: EO(KO),
        inserted: EO(),
        deleted: EO(),
        changed: EO(),
        invalid: EO(),
        meta: eO,
        documentMeta: EO(eO),
        annotation: EO(eO),
        processingInstruction: EO(eO),
        definition: HO.defineModifier("definition"),
        constant: HO.defineModifier("constant"),
        function: HO.defineModifier("function"),
        standard: HO.defineModifier("standard"),
        local: HO.defineModifier("local"),
        special: HO.defineModifier("special")
      };
    for (let iO in yO) {
      let OO = yO[iO];
      OO instanceof HO && (OO.name = iO)
    }
    LO([{
      tag: yO.link,
      class: "tok-link"
    }, {
      tag: yO.heading,
      class: "tok-heading"
    }, {
      tag: yO.emphasis,
      class: "tok-emphasis"
    }, {
      tag: yO.strong,
      class: "tok-strong"
    }, {
      tag: yO.keyword,
      class: "tok-keyword"
    }, {
      tag: yO.atom,
      class: "tok-atom"
    }, {
      tag: yO.bool,
      class: "tok-bool"
    }, {
      tag: yO.url,
      class: "tok-url"
    }, {
      tag: yO.labelName,
      class: "tok-labelName"
    }, {
      tag: yO.inserted,
      class: "tok-inserted"
    }, {
      tag: yO.deleted,
      class: "tok-deleted"
    }, {
      tag: yO.literal,
      class: "tok-literal"
    }, {
      tag: yO.string,
      class: "tok-string"
    }, {
      tag: yO.number,
      class: "tok-number"
    }, {
      tag: [yO.regexp, yO.escape, yO.special(yO.string)],
      class: "tok-string2"
    }, {
      tag: yO.variableName,
      class: "tok-variableName"
    }, {
      tag: yO.local(yO.variableName),
      class: "tok-variableName tok-local"
    }, {
      tag: yO.definition(yO.variableName),
      class: "tok-variableName tok-definition"
    }, {
      tag: yO.special(yO.variableName),
      class: "tok-variableName2"
    }, {
      tag: yO.definition(yO.propertyName),
      class: "tok-propertyName tok-definition"
    }, {
      tag: yO.typeName,
      class: "tok-typeName"
    }, {
      tag: yO.namespace,
      class: "tok-namespace"
    }, {
      tag: yO.className,
      class: "tok-className"
    }, {
      tag: yO.macroName,
      class: "tok-macroName"
    }, {
      tag: yO.propertyName,
      class: "tok-propertyName"
    }, {
      tag: yO.operator,
      class: "tok-operator"
    }, {
      tag: yO.comment,
      class: "tok-comment"
    }, {
      tag: yO.meta,
      class: "tok-meta"
    }, {
      tag: yO.invalid,
      class: "tok-invalid"
    }, {
      tag: yO.punctuation,
      class: "tok-punctuation"
    }])
  },
  55532: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => uO.j,
      h: () => IO.n,
      k: () => IO.y,
      o: () => IO.A,
      q: () => uO.q,
      r: () => UM,
      u: () => uO.S,
      w: () => uO.qb
    });
    var TO = MO(1835),
      SO = MO(1826),
      HO = MO(63),
      IO = MO(55481),
      uO = MO(55489),
      kO = MO(55507),
      aO = MO(55511);

    function QO(OO, DO) {
      return MO => {
        let {
          state: TO,
          dispatch: SO
        } = MO;
        if (TO.readOnly) return !1;
        let HO = OO(DO, TO);
        return !!HO && (SO(TO.update(HO)), !0)
      }
    }
    const LO = QO(XO, 0),
      gO = QO(xO, 0),
      zO = QO(((OO, DO) => xO(OO, DO, function(OO) {
        let DO = [];
        for (let MO of OO.selection.nL) {
          let TO = OO.doc.lineAt(MO.from),
            SO = MO.to <= TO.to ? TO : OO.doc.lineAt(MO.to);
          SO.from > TO.from && SO.from == MO.to && (SO = MO.to == TO.to + 1 ? TO : OO.doc.lineAt(MO.to - 1));
          let HO = DO.length - 1;
          HO >= 0 && DO[HO].to > TO.from ? DO[HO].to = SO.to : DO.push({
            from: TO.from + /^\s*/.exec(TO.text)[0].length,
            to: SO.to
          })
        }
        return DO
      }(DO))), 0);

    function EO(OO, DO) {
      let MO = OO.languageDataAt("commentTokens", DO, 1);
      return MO.length ? MO[0] : {}
    }
    const PO = 50;

    function xO(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : DO.selection.nL,
        TO = MO.map((OO => EO(DO, OO.from).block));
      if (!TO.every((OO => OO))) return null;
      let SO = MO.map(((OO, MO) => function(OO, DO, MO, TO) {
        let SO, HO, {
            open: IO,
            close: uO
          } = DO,
          kO = OO.sliceDoc(MO - PO, MO),
          aO = OO.sliceDoc(TO, TO + PO),
          QO = /\s*$/.exec(kO)[0].length,
          LO = /^\s*/.exec(aO)[0].length,
          gO = kO.length - QO;
        if (kO.slice(gO - IO.length, gO) == IO && aO.slice(LO, LO + uO.length) == uO) return {
          open: {
            pos: MO - QO,
            margin: QO && 1
          },
          close: {
            pos: TO + LO,
            margin: LO && 1
          }
        };
        TO - MO <= 2 * PO ? SO = HO = OO.sliceDoc(MO, TO) : (SO = OO.sliceDoc(MO, MO + PO), HO = OO.sliceDoc(TO - PO, TO));
        let zO = /^\s*/.exec(SO)[0].length,
          EO = /\s*$/.exec(HO)[0].length,
          xO = HO.length - EO - uO.length;
        return SO.slice(zO, zO + IO.length) == IO && HO.slice(xO, xO + uO.length) == uO ? {
          open: {
            pos: MO + zO + IO.length,
            margin: /\s/.test(SO.charAt(zO + IO.length)) ? 1 : 0
          },
          close: {
            pos: TO - EO - uO.length,
            margin: /\s/.test(HO.charAt(xO - 1)) ? 1 : 0
          }
        } : null
      }(DO, TO[MO], OO.from, OO.to)));
      if (2 != OO && !SO.every((OO => OO))) return {
        changes: DO.changes(MO.map(((OO, DO) => SO[DO] ? [] : [{
          from: OO.from,
          insert: TO[DO].open + " "
        }, {
          from: OO.to,
          insert: " " + TO[DO].close
        }])))
      };
      if (1 != OO && SO.some((OO => OO))) {
        let OO = [];
        for (let DO, MO = 0; MO < SO.length; MO++)
          if (DO = SO[MO]) {
            let SO = TO[MO],
              {
                open: HO,
                close: IO
              } = DO;
            OO.push({
              from: HO.pos - SO.open.length,
              to: HO.pos + HO.margin
            }, {
              from: IO.pos - IO.margin,
              to: IO.pos + SO.close.length
            })
          } return {
          changes: OO
        }
      }
      return null
    }

    function XO(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : DO.selection.nL,
        TO = [],
        SO = -1;
      OO: for (let {
          from: HO,
          to: IO
        }
        of MO) {
        let OO, MO = TO.length,
          uO = 1e9;
        for (let kO = HO; kO <= IO;) {
          let MO = DO.doc.lineAt(kO);
          if (void 0 == OO && (OO = EO(DO, MO.from).line, !OO)) continue OO;
          if (MO.from > SO && (HO == IO || IO > MO.from)) {
            SO = MO.from;
            let DO = /^\s*/.exec(MO.text)[0].length,
              HO = DO == MO.length,
              IO = MO.text.slice(DO, DO + OO.length) == OO ? DO : -1;
            DO < MO.text.length && DO < uO && (uO = DO), TO.push({
              line: MO,
              comment: IO,
              token: OO,
              indent: DO,
              empty: HO,
              single: !1
            })
          }
          kO = MO.to + 1
        }
        if (uO < 1e9)
          for (let DO = MO; DO < TO.length; DO++) TO[DO].indent < TO[DO].line.text.length && (TO[DO].indent = uO);
        TO.length == MO + 1 && (TO[MO].single = !0)
      }
      if (2 != OO && TO.some((OO => OO.comment < 0 && (!OO.empty || OO.single)))) {
        let OO = [];
        for (let {
            line: DO,
            token: SO,
            indent: HO,
            empty: IO,
            single: uO
          }
          of TO) !uO && IO || OO.push({
          from: DO.from + HO,
          insert: SO + " "
        });
        let MO = DO.changes(OO);
        return {
          changes: MO,
          selection: DO.selection.map(MO, 1)
        }
      }
      if (1 != OO && TO.some((OO => OO.comment >= 0))) {
        let OO = [];
        for (let {
            line: DO,
            comment: MO,
            token: SO
          }
          of TO)
          if (MO >= 0) {
            let TO = DO.from + MO,
              HO = TO + SO.length;
            " " == DO.text[HO - DO.from] && HO++, OO.push({
              from: TO,
              to: HO
            })
          } return {
          changes: OO
        }
      }
      return null
    }
    const pO = IO.d.define(),
      wO = IO.d.define(),
      CO = IO.l.define(),
      ZO = IO.l.define({
        combine: OO => (0, IO.M)(OO, {
          minDepth: 100,
          newGroupDelay: 500,
          joinToEvent: (OO, DO) => DO
        }, {
          minDepth: Math.max,
          newGroupDelay: Math.min,
          joinToEvent: (OO, DO) => (MO, TO) => OO(MO, TO) || DO(MO, TO)
        })
      }),
      KO = IO.A.define({
        create: () => hO.empty,
        update(OO, DO) {
          let MO = DO.state.facet(ZO),
            TO = DO.annotation(pO);
          if (TO) {
            let SO = eO.fromTransaction(DO, TO.selection),
              HO = TO.side,
              IO = 0 == HO ? OO.undone : OO.done;
            return IO = SO ? yO(IO, IO.length, MO.minDepth, SO) : fO(IO, DO.startState.selection), new hO(0 == HO ? TO.rest : IO, 0 == HO ? IO : TO.rest)
          }
          let SO = DO.annotation(wO);
          if ("full" != SO && "before" != SO || (OO = OO.isolate()), !1 === DO.annotation(IO.C.addToHistory)) return DO.changes.empty ? OO : OO.addMapping(DO.changes.desc);
          let HO = eO.fromTransaction(DO),
            uO = DO.annotation(IO.C.time),
            kO = DO.annotation(IO.C.userEvent);
          return HO ? OO = OO.addChanges(HO, uO, kO, MO, DO) : DO.selection && (OO = OO.addSelection(DO.startState.selection, uO, kO, MO.newGroupDelay)), "full" != SO && "after" != SO || (OO = OO.isolate()), OO
        },
        toJSON: OO => ({
          done: OO.done.map((OO => OO.toJSON())),
          undone: OO.undone.map((OO => OO.toJSON()))
        }),
        fromJSON: OO => new hO(OO.done.map(eO.fromJSON), OO.undone.map(eO.fromJSON))
      });

    function UO(OO, DO) {
      return function(MO) {
        let {
          state: TO,
          dispatch: SO
        } = MO;
        if (!DO && TO.readOnly) return !1;
        let HO = TO.field(KO, !1);
        if (!HO) return !1;
        let IO = HO.pop(OO, TO, DO);
        return !!IO && (SO(IO), !0)
      }
    }
    const sO = UO(0, !1),
      AO = UO(1, !1),
      RO = UO(0, !0),
      jO = UO(1, !0);
    class eO {
      constructor(OO, DO, MO, TO, SO) {
        this.changes = OO, this.effects = DO, this.mapped = MO, this.startSelection = TO, this.selectionsAfter = SO
      }
      setSelAfter(OO) {
        return new eO(this.changes, this.effects, this.mapped, this.startSelection, OO)
      }
      toJSON() {
        var OO, DO, MO;
        return {
          changes: null === (OO = this.changes) || void 0 === OO ? void 0 : OO.toJSON(),
          mapped: null === (DO = this.mapped) || void 0 === DO ? void 0 : DO.toJSON(),
          startSelection: null === (MO = this.startSelection) || void 0 === MO ? void 0 : MO.toJSON(),
          selectionsAfter: this.selectionsAfter.map((OO => OO.toJSON()))
        }
      }
      static fromJSON(OO) {
        return new eO(OO.changes && IO.ChangeSet.fromJSON(OO.changes), [], OO.mapped && IO.e.fromJSON(OO.mapped), OO.startSelection && IO.i.fromJSON(OO.startSelection), OO.selectionsAfter.map(IO.i.fromJSON))
      }
      static fromTransaction(OO, DO) {
        let MO = YO;
        for (let TO of OO.startState.facet(CO)) {
          let DO = TO(OO);
          DO.length && (MO = MO.concat(DO))
        }
        return !MO.length && OO.changes.empty ? null : new eO(OO.changes.invert(OO.startState.doc), MO, void 0, DO || OO.startState.selection, YO)
      }
      static selection(OO) {
        return new eO(void 0, YO, void 0, void 0, OO)
      }
    }

    function yO(OO, DO, MO, TO) {
      let SO = DO + 1 > MO + 20 ? DO - MO - 1 : 0,
        HO = OO.slice(SO, DO);
      return HO.push(TO), HO
    }

    function iO(OO, DO) {
      return OO.length ? DO.length ? OO.concat(DO) : OO : DO
    }
    const YO = [],
      WO = 200;

    function fO(OO, DO) {
      if (OO.length) {
        let MO = OO[OO.length - 1],
          TO = MO.selectionsAfter.slice(Math.max(0, MO.selectionsAfter.length - WO));
        return TO.length && TO[TO.length - 1].eq(DO) ? OO : (TO.push(DO), yO(OO, OO.length - 1, 1e9, MO.setSelAfter(TO)))
      }
      return [eO.selection([DO])]
    }

    function NO(OO) {
      let DO = OO[OO.length - 1],
        MO = OO.slice();
      return MO[OO.length - 1] = DO.setSelAfter(DO.selectionsAfter.slice(0, DO.selectionsAfter.length - 1)), MO
    }

    function lO(OO, DO) {
      if (!OO.length) return OO;
      let MO = OO.length,
        TO = YO;
      for (; MO;) {
        let SO = dO(OO[MO - 1], DO, TO);
        if (SO.changes && !SO.changes.empty || SO.effects.length) {
          let DO = OO.slice(0, MO);
          return DO[MO - 1] = SO, DO
        }
        DO = SO.mapped, MO--, TO = SO.selectionsAfter
      }
      return TO.length ? [eO.selection(TO)] : YO
    }

    function dO(OO, DO, MO) {
      let TO = iO(OO.selectionsAfter.length ? OO.selectionsAfter.map((OO => OO.map(DO))) : YO, MO);
      if (!OO.changes) return eO.selection(TO);
      let SO = OO.changes.map(DO),
        HO = DO.mapDesc(OO.changes, !0),
        uO = OO.mapped ? OO.mapped.composeDesc(HO) : HO;
      return new eO(SO, IO.y.mapEffects(OO.effects, DO), uO, OO.startSelection.map(HO), TO)
    }
    const qO = /^(input\.type|delete)($|\.)/;
    class hO {
      constructor(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
        this.done = OO, this.undone = DO, this.prevTime = MO, this.prevUserEvent = TO
      }
      isolate() {
        return this.prevTime ? new hO(this.done, this.undone) : this
      }
      addChanges(OO, DO, MO, TO, SO) {
        let HO = this.done,
          uO = HO[HO.length - 1];
        return HO = uO && uO.changes && !uO.changes.empty && OO.changes && (!MO || qO.test(MO)) && (!uO.selectionsAfter.length && DO - this.prevTime < TO.newGroupDelay && TO.joinToEvent(SO, function(OO, DO) {
          let MO = [],
            TO = !1;
          return OO.iterChangedRanges(((OO, DO) => MO.push(OO, DO))), DO.iterChangedRanges(((OO, DO, SO, HO) => {
            for (let IO = 0; IO < MO.length;) {
              let OO = MO[IO++],
                DO = MO[IO++];
              HO >= OO && SO <= DO && (TO = !0)
            }
          })), TO
        }(uO.changes, OO.changes)) || "input.type.compose" == MO) ? yO(HO, HO.length - 1, TO.minDepth, new eO(OO.changes.compose(uO.changes), iO(IO.y.mapEffects(OO.effects, uO.changes), uO.effects), uO.mapped, uO.startSelection, YO)) : yO(HO, HO.length, TO.minDepth, OO), new hO(HO, YO, DO, MO)
      }
      addSelection(OO, DO, MO, TO) {
        let SO = this.done.length ? this.done[this.done.length - 1].selectionsAfter : YO;
        return SO.length > 0 && DO - this.prevTime < TO && MO == this.prevUserEvent && MO && /^select($|\.)/.test(MO) && (HO = SO[SO.length - 1], IO = OO, HO.nL.length == IO.nL.length && 0 === HO.nL.filter(((OO, DO) => OO.empty != IO.nL[DO].empty)).length) ? this : new hO(fO(this.done, OO), this.undone, DO, MO);
        var HO, IO
      }
      addMapping(OO) {
        return new hO(lO(this.done, OO), lO(this.undone, OO), this.prevTime, this.prevUserEvent)
      }
      pop(OO, DO, MO) {
        let TO = 0 == OO ? this.done : this.undone;
        if (0 == TO.length) return null;
        let SO = TO[TO.length - 1],
          HO = SO.selectionsAfter[0] || (SO.startSelection ? SO.startSelection.map(SO.changes.invertedDesc, 1) : DO.selection);
        if (MO && SO.selectionsAfter.length) return DO.update({
          selection: SO.selectionsAfter[SO.selectionsAfter.length - 1],
          annotations: pO.of({
            side: OO,
            rest: NO(TO),
            selection: HO
          }),
          userEvent: 0 == OO ? "select.undo" : "select.redo",
          scrollIntoView: !0
        });
        if (SO.changes) {
          let MO = 1 == TO.length ? YO : TO.slice(0, TO.length - 1);
          return SO.mapped && (MO = lO(MO, SO.mapped)), DO.update({
            changes: SO.changes,
            selection: SO.startSelection,
            effects: SO.effects,
            annotations: pO.of({
              side: OO,
              rest: MO,
              selection: HO
            }),
            filter: !1,
            userEvent: 0 == OO ? "undo" : "redo",
            scrollIntoView: !0
          })
        }
        return null
      }
    }
    hO.empty = new hO(YO, YO);
    const rO = [{
      key: "Mod-z",
      run: sO,
      preventDefault: !0
    }, {
      key: "Mod-y",
      mac: "Mod-Shift-z",
      run: AO,
      preventDefault: !0
    }, {
      linux: "Ctrl-Shift-z",
      run: AO,
      preventDefault: !0
    }, {
      key: "Mod-u",
      run: RO,
      preventDefault: !0
    }, {
      key: "Alt-u",
      mac: "Mod-Shift-u",
      run: jO,
      preventDefault: !0
    }];

    function cO(OO, DO) {
      return IO.i.create(OO.nL.map(DO), OO.mainIndex)
    }

    function JO(OO, DO) {
      return OO.update({
        selection: DO,
        scrollIntoView: !0,
        userEvent: "select"
      })
    }

    function BO(OO, DO) {
      let {
        state: MO,
        dispatch: TO
      } = OO, SO = cO(MO.selection, DO);
      return !SO.eq(MO.selection, !0) && (TO(JO(MO, SO)), !0)
    }

    function mO(OO, DO) {
      return IO.i.cursor(DO ? OO.to : OO.from)
    }

    function FO(OO, DO) {
      return BO(OO, (MO => MO.empty ? OO.moveByChar(MO, DO) : mO(MO, DO)))
    }

    function tO(OO) {
      return OO.textDirectionAt(OO.state.selection.main.head) == uO.f.LTR
    }
    const oO = OO => FO(OO, !tO(OO)),
      vO = OO => FO(OO, tO(OO));

    function VO(OO, DO) {
      return BO(OO, (MO => MO.empty ? OO.moveByGroup(MO, DO) : mO(MO, DO)))
    }
    "undefined" != typeof Intl && Intl.Segmenter;

    function bO(OO, DO, MO) {
      if (DO.type.prop(MO)) return !0;
      let TO = DO.to - DO.from;
      return TO && (TO > 2 || /[^\s,.;:]/.test(OO.sliceDoc(DO.from, DO.to))) || DO.firstChild
    }

    function GO(OO, DO, MO) {
      let TO, SO, HO = (0, kO.eb)(OO).resolveInner(DO.head),
        uO = MO ? aO.i.closedBy : aO.i.openedBy;
      for (let IO = DO.head;;) {
        let DO = MO ? HO.childAfter(IO) : HO.childBefore(IO);
        if (!DO) break;
        bO(OO, DO, uO) ? HO = DO : IO = MO ? DO.to : DO.from
      }
      return SO = HO.type.prop(uO) && (TO = MO ? (0, kO.X)(OO, HO.from, 1) : (0, kO.X)(OO, HO.to, -1)) && TO.matched ? MO ? TO.end.to : TO.end.from : MO ? HO.to : HO.from, IO.i.cursor(SO, MO ? -1 : 1)
    }

    function nO(OO, DO) {
      return BO(OO, (MO => {
        if (!MO.empty) return mO(MO, DO);
        let TO = OO.moveVertically(MO, DO);
        return TO.head != MO.head ? TO : OO.moveToLineBoundary(MO, DO)
      }))
    }
    const OD = OO => nO(OO, !1),
      DD = OO => nO(OO, !0);

    function MD(OO) {
      let DO, MO = OO.scrollDOM.clientHeight < OO.scrollDOM.scrollHeight - 2,
        TO = 0,
        SO = 0;
      if (MO) {
        for (let DO of OO.state.facet(uO.j.scrollMargins)) {
          let MO = DO(OO);
          (null === MO || void 0 === MO ? void 0 : MO.top) && (TO = Math.max(null === MO || void 0 === MO ? void 0 : MO.top, TO)), (null === MO || void 0 === MO ? void 0 : MO.bottom) && (SO = Math.max(null === MO || void 0 === MO ? void 0 : MO.bottom, SO))
        }
        DO = OO.scrollDOM.clientHeight - TO - SO
      } else DO = (OO.dom.ownerDocument.defaultView || window).innerHeight;
      return {
        marginTop: TO,
        marginBottom: SO,
        selfScroll: MO,
        height: Math.max(OO.defaultLineHeight, DO - 5)
      }
    }

    function TD(OO, DO) {
      let MO, TO = MD(OO),
        {
          state: SO
        } = OO,
        HO = cO(SO.selection, (MO => MO.empty ? OO.moveVertically(MO, DO, TO.height) : mO(MO, DO)));
      if (HO.eq(SO.selection)) return !1;
      if (TO.selfScroll) {
        let DO = OO.coordsAtPos(SO.selection.main.head),
          IO = OO.scrollDOM.getBoundingClientRect(),
          kO = IO.top + TO.marginTop,
          aO = IO.bottom - TO.marginBottom;
        DO && DO.top > kO && DO.bottom < aO && (MO = uO.j.scrollIntoView(HO.main.head, {
          y: "start",
          yMargin: DO.top - kO
        }))
      }
      return OO.dispatch(JO(SO, HO), {
        effects: MO
      }), !0
    }
    const SD = OO => TD(OO, !1),
      HD = OO => TD(OO, !0);

    function ID(OO, DO, MO) {
      let TO = OO.lineBlockAt(DO.head),
        SO = OO.moveToLineBoundary(DO, MO);
      if (SO.head == DO.head && SO.head != (MO ? TO.to : TO.from) && (SO = OO.moveToLineBoundary(DO, MO, !1)), !MO && SO.head == TO.from && TO.length) {
        let MO = /^\s*/.exec(OO.state.sliceDoc(TO.from, Math.min(TO.from + 100, TO.to)))[0].length;
        MO && DO.head != TO.from + MO && (SO = IO.i.cursor(TO.from + MO))
      }
      return SO
    }

    function uD(OO, DO, MO) {
      let TO = !1,
        SO = cO(OO.selection, (DO => {
          let SO = (0, kO.X)(OO, DO.head, -1) || (0, kO.X)(OO, DO.head, 1) || DO.head > 0 && (0, kO.X)(OO, DO.head - 1, 1) || DO.head < OO.doc.length && (0, kO.X)(OO, DO.head + 1, -1);
          if (!SO || !SO.end) return DO;
          TO = !0;
          let HO = SO.start.from == DO.head ? SO.end.to : SO.end.from;
          return MO ? IO.i.range(DO.anchor, HO) : IO.i.cursor(HO)
        }));
      return !!TO && (DO(JO(OO, SO)), !0)
    }

    function kD(OO, DO) {
      let MO = cO(OO.state.selection, (OO => {
        let MO = DO(OO);
        return IO.i.range(OO.anchor, MO.head, MO.goalColumn, MO.bidiLevel || void 0, MO.assoc)
      }));
      return !MO.eq(OO.state.selection) && (OO.dispatch(JO(OO.state, MO)), !0)
    }

    function aD(OO, DO) {
      return kD(OO, (MO => OO.moveByChar(MO, DO)))
    }
    const QD = OO => aD(OO, !tO(OO)),
      LD = OO => aD(OO, tO(OO));

    function gD(OO, DO) {
      return kD(OO, (MO => OO.moveByGroup(MO, DO)))
    }

    function zD(OO, DO) {
      return kD(OO, (MO => OO.moveVertically(MO, DO)))
    }
    const ED = OO => zD(OO, !1),
      PD = OO => zD(OO, !0);

    function xD(OO, DO) {
      return kD(OO, (MO => OO.moveVertically(MO, DO, MD(OO).height)))
    }
    const XD = OO => xD(OO, !1),
      pD = OO => xD(OO, !0),
      wD = OO => {
        let {
          state: DO,
          dispatch: MO
        } = OO;
        return MO(JO(DO, {
          anchor: 0
        })), !0
      },
      CD = OO => {
        let {
          state: DO,
          dispatch: MO
        } = OO;
        return MO(JO(DO, {
          anchor: DO.doc.length
        })), !0
      },
      ZD = OO => {
        let {
          state: DO,
          dispatch: MO
        } = OO;
        return MO(JO(DO, {
          anchor: DO.selection.main.anchor,
          head: 0
        })), !0
      },
      KD = OO => {
        let {
          state: DO,
          dispatch: MO
        } = OO;
        return MO(JO(DO, {
          anchor: DO.selection.main.anchor,
          head: DO.doc.length
        })), !0
      };

    function UD(OO, DO) {
      let {
        state: MO
      } = OO, TO = MO.selection, SO = MO.selection.nL.slice();
      for (let HO of MO.selection.nL) {
        let TO = MO.doc.lineAt(HO.head);
        if (DO ? TO.to < OO.state.doc.length : TO.from > 0)
          for (let MO = HO;;) {
            let HO = OO.moveVertically(MO, DO);
            if (HO.head < TO.from || HO.head > TO.to) {
              SO.some((OO => OO.head == HO.head)) || SO.push(HO);
              break
            }
            if (HO.head == MO.head) break;
            MO = HO
          }
      }
      return SO.length != TO.nL.length && (OO.dispatch(JO(MO, IO.i.create(SO, SO.length - 1))), !0)
    }

    function sD(OO, DO) {
      if (OO.state.readOnly) return !1;
      let MO = "delete.selection",
        {
          state: TO
        } = OO,
        SO = TO.changeByRange((TO => {
          let {
            from: SO,
            to: HO
          } = TO;
          if (SO == HO) {
            let IO = DO(TO);
            IO < SO ? (MO = "delete.backward", IO = AD(OO, IO, !1)) : IO > SO && (MO = "delete.forward", IO = AD(OO, IO, !0)), SO = Math.min(SO, IO), HO = Math.max(HO, IO)
          } else SO = AD(OO, SO, !1), HO = AD(OO, HO, !0);
          return SO == HO ? {
            range: TO
          } : {
            changes: {
              from: SO,
              to: HO
            },
            range: IO.i.cursor(SO, SO < TO.head ? -1 : 1)
          }
        }));
      return !SO.changes.empty && (OO.dispatch(TO.update(SO, {
        scrollIntoView: !0,
        userEvent: MO,
        effects: "delete.selection" == MO ? uO.j.announce.of(TO.phrase("Selection deleted")) : void 0
      })), !0)
    }

    function AD(OO, DO, MO) {
      if (OO instanceof uO.j)
        for (let TO of OO.state.facet(uO.j.atomicRanges).map((DO => DO(OO)))) TO.between(DO, DO, ((OO, TO) => {
          OO < DO && TO > DO && (DO = MO ? TO : OO)
        }));
      return DO
    }
    const RD = (OO, DO, MO) => sD(OO, (TO => {
        let SO, HO, uO = TO.from,
          {
            state: aO
          } = OO,
          QO = aO.doc.lineAt(uO);
        if (MO && !DO && uO > QO.from && uO < QO.from + 200 && !/[^ \t]/.test(SO = QO.text.slice(0, uO - QO.from))) {
          if ("\t" == SO[SO.length - 1]) return uO - 1;
          let OO = (0, IO.Q)(SO, aO.tabSize) % (0, kO.M)(aO) || (0, kO.M)(aO);
          for (let DO = 0; DO < OO && " " == SO[SO.length - 1 - DO]; DO++) uO--;
          HO = uO
        } else HO = (0, IO.U)(QO.text, uO - QO.from, DO, DO) + QO.from, HO == uO && QO.number != (DO ? aO.doc.lines : 1) ? HO += DO ? 1 : -1 : !DO && /[\ufe00-\ufe0f]/.test(QO.text.slice(HO - QO.from, uO - QO.from)) && (HO = (0, IO.U)(QO.text, HO - QO.from, !1, !1) + QO.from);
        return HO
      })),
      jD = OO => RD(OO, !1, !0),
      eD = OO => RD(OO, !0, !1),
      yD = (OO, DO) => sD(OO, (MO => {
        let TO = MO.head,
          {
            state: SO
          } = OO,
          HO = SO.doc.lineAt(TO),
          uO = SO.charCategorizer(TO);
        for (let OO = null;;) {
          if (TO == (DO ? HO.to : HO.from)) {
            TO == MO.head && HO.number != (DO ? SO.doc.lines : 1) && (TO += DO ? 1 : -1);
            break
          }
          let kO = (0, IO.U)(HO.text, TO - HO.from, DO) + HO.from,
            aO = HO.text.slice(Math.min(TO, kO) - HO.from, Math.max(TO, kO) - HO.from),
            QO = uO(aO);
          if (null != OO && QO != OO) break;
          " " == aO && TO == MO.head || (OO = QO), TO = kO
        }
        return TO
      })),
      iD = OO => yD(OO, !1);

    function YD(OO) {
      let DO = [],
        MO = -1;
      for (let TO of OO.selection.nL) {
        let SO = OO.doc.lineAt(TO.from),
          HO = OO.doc.lineAt(TO.to);
        if (TO.empty || TO.to != HO.from || (HO = OO.doc.lineAt(TO.to - 1)), MO >= SO.number) {
          let OO = DO[DO.length - 1];
          OO.to = HO.to, OO.nL.push(TO)
        } else DO.push({
          from: SO.from,
          to: HO.to,
          nL: [TO]
        });
        MO = HO.number + 1
      }
      return DO
    }

    function WD(OO, DO, MO) {
      if (OO.readOnly) return !1;
      let TO = [],
        SO = [];
      for (let HO of YD(OO)) {
        if (MO ? HO.to == OO.doc.length : 0 == HO.from) continue;
        let DO = OO.doc.lineAt(MO ? HO.to + 1 : HO.from - 1),
          uO = DO.length + 1;
        if (MO) {
          TO.push({
            from: HO.to,
            to: DO.to
          }, {
            from: HO.from,
            insert: DO.text + OO.lineBreak
          });
          for (let DO of HO.nL) SO.push(IO.i.range(Math.min(OO.doc.length, DO.anchor + uO), Math.min(OO.doc.length, DO.head + uO)))
        } else {
          TO.push({
            from: DO.from,
            to: HO.from
          }, {
            from: HO.to,
            insert: OO.lineBreak + DO.text
          });
          for (let OO of HO.nL) SO.push(IO.i.range(OO.anchor - uO, OO.head - uO))
        }
      }
      return !!TO.length && (DO(OO.update({
        changes: TO,
        scrollIntoView: !0,
        selection: IO.i.create(SO, OO.selection.mainIndex),
        userEvent: "move.line"
      })), !0)
    }

    function fD(OO, DO, MO) {
      if (OO.readOnly) return !1;
      let TO = [];
      for (let HO of YD(OO)) MO ? TO.push({
        from: HO.from,
        insert: OO.doc.slice(HO.from, HO.to) + OO.lineBreak
      }) : TO.push({
        from: HO.to,
        insert: OO.lineBreak + OO.doc.slice(HO.from, HO.to)
      });
      let SO = OO.changes(TO);
      return DO(OO.update({
        changes: SO,
        selection: OO.selection.map(SO, MO ? 1 : -1),
        scrollIntoView: !0,
        userEvent: "input.copyline"
      })), !0
    }
    const ND = lD(!1);

    function lD(OO) {
      return DO => {
        let {
          state: MO,
          dispatch: TO
        } = DO;
        if (MO.readOnly) return !1;
        let SO = MO.changeByRange((DO => {
          let {
            from: TO,
            to: SO
          } = DO, HO = MO.doc.lineAt(TO), uO = !OO && TO == SO && function(OO, DO) {
            if (/\(\)|\[\]|\{\}/.test(OO.sliceDoc(DO - 1, DO + 1))) return {
              from: DO,
              to: DO
            };
            let MO, TO = (0, kO.eb)(OO).resolveInner(DO),
              SO = TO.childBefore(DO),
              HO = TO.childAfter(DO);
            return SO && HO && SO.to <= DO && HO.from >= DO && (MO = SO.type.prop(aO.i.closedBy)) && MO.indexOf(HO.name) > -1 && OO.doc.lineAt(SO.to).from == OO.doc.lineAt(HO.from).from && !/\S/.test(OO.sliceDoc(SO.to, HO.from)) ? {
              from: SO.to,
              to: HO.from
            } : null
          }(MO, TO);
          OO && (TO = SO = (SO <= HO.to ? HO : MO.doc.lineAt(SO)).to);
          let QO = new kO.f(MO, {
              simulateBreak: TO,
              simulateDoubleBreak: !!uO
            }),
            LO = (0, kO.Q)(QO, TO);
          for (null == LO && (LO = (0, IO.Q)(/^\s*/.exec(MO.doc.lineAt(TO).text)[0], MO.tabSize)); SO < HO.to && /\s/.test(HO.text[SO - HO.from]);) SO++;
          uO ? ({
            from: TO,
            to: SO
          } = uO) : TO > HO.from && TO < HO.from + 100 && !/\S/.test(HO.text.slice(0, TO)) && (TO = HO.from);
          let gO = ["", (0, kO.V)(MO, LO)];
          return uO && gO.push((0, kO.V)(MO, QO.lineIndent(HO.from, -1))), {
            changes: {
              from: TO,
              to: SO,
              insert: IO.B.of(gO)
            },
            range: IO.i.cursor(TO + 1 + gO[1].length)
          }
        }));
        return TO(MO.update(SO, {
          scrollIntoView: !0,
          userEvent: "input"
        })), !0
      }
    }

    function dD(OO, DO) {
      let MO = -1;
      return OO.changeByRange((TO => {
        let SO = [];
        for (let IO = TO.from; IO <= TO.to;) {
          let HO = OO.doc.lineAt(IO);
          HO.number > MO && (TO.empty || TO.to > HO.from) && (DO(HO, SO, TO), MO = HO.number), IO = HO.to + 1
        }
        let HO = OO.changes(SO);
        return {
          changes: SO,
          range: IO.i.range(HO.mapPos(TO.anchor, 1), HO.mapPos(TO.head, 1))
        }
      }))
    }
    const qD = OO => {
        let {
          state: DO,
          dispatch: MO
        } = OO;
        return !DO.readOnly && (MO(DO.update(dD(DO, ((OO, MO) => {
          MO.push({
            from: OO.from,
            insert: DO.facet(kO.W)
          })
        })), {
          userEvent: "input.indent"
        })), !0)
      },
      hD = OO => {
        let {
          state: DO,
          dispatch: MO
        } = OO;
        return !DO.readOnly && (MO(DO.update(dD(DO, ((OO, MO) => {
          let TO = /^\s*/.exec(OO.text)[0];
          if (!TO) return;
          let SO = (0, IO.Q)(TO, DO.tabSize),
            HO = 0,
            uO = (0, kO.V)(DO, Math.max(0, SO - (0, kO.M)(DO)));
          for (; HO < TO.length && HO < uO.length && TO.charCodeAt(HO) == uO.charCodeAt(HO);) HO++;
          MO.push({
            from: OO.from + HO,
            to: OO.from + TO.length,
            insert: uO.slice(HO)
          })
        })), {
          userEvent: "delete.dedent"
        })), !0)
      },
      rD = [{
        key: "Alt-ArrowLeft",
        mac: "Ctrl-ArrowLeft",
        run: OO => BO(OO, (DO => GO(OO.state, DO, !tO(OO)))),
        shift: OO => kD(OO, (DO => GO(OO.state, DO, !tO(OO))))
      }, {
        key: "Alt-ArrowRight",
        mac: "Ctrl-ArrowRight",
        run: OO => BO(OO, (DO => GO(OO.state, DO, tO(OO)))),
        shift: OO => kD(OO, (DO => GO(OO.state, DO, tO(OO))))
      }, {
        key: "Alt-ArrowUp",
        run: OO => {
          let {
            state: DO,
            dispatch: MO
          } = OO;
          return WD(DO, MO, !1)
        }
      }, {
        key: "Shift-Alt-ArrowUp",
        run: OO => {
          let {
            state: DO,
            dispatch: MO
          } = OO;
          return fD(DO, MO, !1)
        }
      }, {
        key: "Alt-ArrowDown",
        run: OO => {
          let {
            state: DO,
            dispatch: MO
          } = OO;
          return WD(DO, MO, !0)
        }
      }, {
        key: "Shift-Alt-ArrowDown",
        run: OO => {
          let {
            state: DO,
            dispatch: MO
          } = OO;
          return fD(DO, MO, !0)
        }
      }, {
        key: "Mod-Alt-ArrowUp",
        run: OO => UD(OO, !1)
      }, {
        key: "Mod-Alt-ArrowDown",
        run: OO => UD(OO, !0)
      }, {
        key: "Escape",
        run: OO => {
          let {
            state: DO,
            dispatch: MO
          } = OO, TO = DO.selection, SO = null;
          return TO.nL.length > 1 ? SO = IO.i.create([TO.main]) : TO.main.empty || (SO = IO.i.create([IO.i.cursor(TO.main.head)])), !!SO && (MO(JO(DO, SO)), !0)
        }
      }, {
        key: "Mod-Enter",
        run: lD(!0)
      }, {
        key: "Alt-l",
        mac: "Ctrl-l",
        run: OO => {
          let {
            state: DO,
            dispatch: MO
          } = OO, TO = YD(DO).map((OO => {
            let {
              from: MO,
              to: TO
            } = OO;
            return IO.i.range(MO, Math.min(TO + 1, DO.doc.length))
          }));
          return MO(DO.update({
            selection: IO.i.create(TO),
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Mod-i",
        run: OO => {
          let {
            state: DO,
            dispatch: MO
          } = OO, TO = cO(DO.selection, (OO => {
            let MO = (0, kO.eb)(DO),
              TO = MO.resolveStack(OO.from, 1);
            if (OO.empty) {
              let DO = MO.resolveStack(OO.from, -1);
              DO.node.from >= TO.node.from && DO.node.to <= TO.node.to && (TO = DO)
            }
            for (let DO = TO; DO; DO = DO.next) {
              let {
                node: MO
              } = DO;
              if ((MO.from < OO.from && MO.to >= OO.to || MO.to > OO.to && MO.from <= OO.from) && DO.next) return IO.i.range(MO.to, MO.from)
            }
            return OO
          }));
          return !TO.eq(DO.selection) && (MO(JO(DO, TO)), !0)
        },
        preventDefault: !0
      }, {
        key: "Mod-[",
        run: hD
      }, {
        key: "Mod-]",
        run: qD
      }, {
        key: "Mod-Alt-\\",
        run: OO => {
          let {
            state: DO,
            dispatch: MO
          } = OO;
          if (DO.readOnly) return !1;
          let TO = Object.create(null),
            SO = new kO.f(DO, {
              overrideIndentation: OO => {
                let DO = TO[OO];
                return null == DO ? -1 : DO
              }
            }),
            HO = dD(DO, ((OO, MO, HO) => {
              let IO = (0, kO.Q)(SO, OO.from);
              if (null == IO) return;
              /\S/.test(OO.text) || (IO = 0);
              let uO = /^\s*/.exec(OO.text)[0],
                aO = (0, kO.V)(DO, IO);
              (uO != aO || HO.from < OO.from + uO.length) && (TO[OO.from] = IO, MO.push({
                from: OO.from,
                to: OO.from + uO.length,
                insert: aO
              }))
            }));
          return HO.changes.empty || MO(DO.update(HO, {
            userEvent: "indent"
          })), !0
        }
      }, {
        key: "Shift-Mod-k",
        run: OO => {
          if (OO.state.readOnly) return !1;
          let {
            state: DO
          } = OO, MO = DO.changes(YD(DO).map((OO => {
            let {
              from: MO,
              to: TO
            } = OO;
            return MO > 0 ? MO-- : TO < DO.doc.length && TO++, {
              from: MO,
              to: TO
            }
          }))), TO = cO(DO.selection, (DO => {
            let MO;
            if (OO.lineWrapping) {
              let TO = OO.lineBlockAt(DO.head),
                SO = OO.coordsAtPos(DO.head, DO.assoc || 1);
              SO && (MO = TO.bottom + OO.documentTop - SO.bottom + OO.defaultLineHeight / 2)
            }
            return OO.moveVertically(DO, !0, MO)
          })).map(MO);
          return OO.dispatch({
            changes: MO,
            selection: TO,
            scrollIntoView: !0,
            userEvent: "delete.line"
          }), !0
        }
      }, {
        key: "Shift-Mod-\\",
        run: OO => {
          let {
            state: DO,
            dispatch: MO
          } = OO;
          return uD(DO, MO, !1)
        }
      }, {
        key: "Mod-/",
        run: OO => {
          let {
            state: DO
          } = OO, MO = DO.doc.lineAt(DO.selection.main.from), TO = EO(OO.state, MO.from);
          return TO.line ? LO(OO) : !!TO.block && zO(OO)
        }
      }, {
        key: "Alt-A",
        run: gO
      }, {
        key: "Ctrl-m",
        mac: "Shift-Alt-m",
        run: OO => (OO.setTabFocusMode(), !0)
      }].concat([{
        key: "ArrowLeft",
        run: oO,
        shift: QD,
        preventDefault: !0
      }, {
        key: "Mod-ArrowLeft",
        mac: "Alt-ArrowLeft",
        run: OO => VO(OO, !tO(OO)),
        shift: OO => gD(OO, !tO(OO)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowLeft",
        run: OO => BO(OO, (DO => ID(OO, DO, !tO(OO)))),
        shift: OO => kD(OO, (DO => ID(OO, DO, !tO(OO)))),
        preventDefault: !0
      }, {
        key: "ArrowRight",
        run: vO,
        shift: LD,
        preventDefault: !0
      }, {
        key: "Mod-ArrowRight",
        mac: "Alt-ArrowRight",
        run: OO => VO(OO, tO(OO)),
        shift: OO => gD(OO, tO(OO)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowRight",
        run: OO => BO(OO, (DO => ID(OO, DO, tO(OO)))),
        shift: OO => kD(OO, (DO => ID(OO, DO, tO(OO)))),
        preventDefault: !0
      }, {
        key: "ArrowUp",
        run: OD,
        shift: ED,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowUp",
        run: wD,
        shift: ZD
      }, {
        mac: "Ctrl-ArrowUp",
        run: SD,
        shift: XD
      }, {
        key: "ArrowDown",
        run: DD,
        shift: PD,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowDown",
        run: CD,
        shift: KD
      }, {
        mac: "Ctrl-ArrowDown",
        run: HD,
        shift: pD
      }, {
        key: "PageUp",
        run: SD,
        shift: XD
      }, {
        key: "PageDown",
        run: HD,
        shift: pD
      }, {
        key: "Home",
        run: OO => BO(OO, (DO => ID(OO, DO, !1))),
        shift: OO => kD(OO, (DO => ID(OO, DO, !1))),
        preventDefault: !0
      }, {
        key: "Mod-Home",
        run: wD,
        shift: ZD
      }, {
        key: "End",
        run: OO => BO(OO, (DO => ID(OO, DO, !0))),
        shift: OO => kD(OO, (DO => ID(OO, DO, !0))),
        preventDefault: !0
      }, {
        key: "Mod-End",
        run: CD,
        shift: KD
      }, {
        key: "Enter",
        run: ND,
        shift: ND
      }, {
        key: "Mod-a",
        run: OO => {
          let {
            state: DO,
            dispatch: MO
          } = OO;
          return MO(DO.update({
            selection: {
              anchor: 0,
              head: DO.doc.length
            },
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Backspace",
        run: jD,
        shift: jD,
        preventDefault: !0
      }, {
        key: "Delete",
        run: eD,
        preventDefault: !0
      }, {
        key: "Mod-Backspace",
        mac: "Alt-Backspace",
        run: iD,
        preventDefault: !0
      }, {
        key: "Mod-Delete",
        mac: "Alt-Delete",
        run: OO => yD(OO, !0),
        preventDefault: !0
      }, {
        mac: "Mod-Backspace",
        run: OO => sD(OO, (DO => {
          let MO = OO.moveToLineBoundary(DO, !1).head;
          return DO.head > MO ? MO : Math.max(0, DO.head - 1)
        })),
        preventDefault: !0
      }, {
        mac: "Mod-Delete",
        run: OO => sD(OO, (DO => {
          let MO = OO.moveToLineBoundary(DO, !0).head;
          return DO.head < MO ? MO : Math.min(OO.state.doc.length, DO.head + 1)
        })),
        preventDefault: !0
      }].concat([{
        key: "Ctrl-b",
        run: oO,
        shift: QD,
        preventDefault: !0
      }, {
        key: "Ctrl-f",
        run: vO,
        shift: LD
      }, {
        key: "Ctrl-p",
        run: OD,
        shift: ED
      }, {
        key: "Ctrl-n",
        run: DD,
        shift: PD
      }, {
        key: "Ctrl-a",
        run: OO => BO(OO, (DO => IO.i.cursor(OO.lineBlockAt(DO.head).from, 1))),
        shift: OO => kD(OO, (DO => IO.i.cursor(OO.lineBlockAt(DO.head).from)))
      }, {
        key: "Ctrl-e",
        run: OO => BO(OO, (DO => IO.i.cursor(OO.lineBlockAt(DO.head).to, -1))),
        shift: OO => kD(OO, (DO => IO.i.cursor(OO.lineBlockAt(DO.head).to)))
      }, {
        key: "Ctrl-d",
        run: eD
      }, {
        key: "Ctrl-h",
        run: jD
      }, {
        key: "Ctrl-k",
        run: OO => sD(OO, (DO => {
          let MO = OO.lineBlockAt(DO.head).to;
          return DO.head < MO ? MO : Math.min(OO.state.doc.length, DO.head + 1)
        }))
      }, {
        key: "Ctrl-Alt-h",
        run: iD
      }, {
        key: "Ctrl-o",
        run: OO => {
          let {
            state: DO,
            dispatch: MO
          } = OO;
          if (DO.readOnly) return !1;
          let TO = DO.changeByRange((OO => ({
            changes: {
              from: OO.from,
              to: OO.to,
              insert: IO.B.of(["", ""])
            },
            range: IO.i.cursor(OO.from)
          })));
          return MO(DO.update(TO, {
            scrollIntoView: !0,
            userEvent: "input"
          })), !0
        }
      }, {
        key: "Ctrl-t",
        run: OO => {
          let {
            state: DO,
            dispatch: MO
          } = OO;
          if (DO.readOnly) return !1;
          let TO = DO.changeByRange((OO => {
            if (!OO.empty || 0 == OO.from || OO.from == DO.doc.length) return {
              range: OO
            };
            let MO = OO.from,
              TO = DO.doc.lineAt(MO),
              SO = MO == TO.from ? MO - 1 : (0, IO.U)(TO.text, MO - TO.from, !1) + TO.from,
              HO = MO == TO.to ? MO + 1 : (0, IO.U)(TO.text, MO - TO.from, !0) + TO.from;
            return {
              changes: {
                from: SO,
                to: HO,
                insert: DO.doc.slice(MO, HO).append(DO.doc.slice(SO, MO))
              },
              range: IO.i.cursor(HO)
            }
          }));
          return !TO.changes.empty && (MO(DO.update(TO, {
            scrollIntoView: !0,
            userEvent: "move.character"
          })), !0)
        }
      }, {
        key: "Ctrl-v",
        run: HD
      }].map((OO => ({
        mac: OO.key,
        run: OO.run,
        shift: OO.shift
      }))))),
      cD = {
        key: "Tab",
        run: qD,
        shift: hD
      };
    var JD = MO(55536),
      BD = MO(55478),
      mD = MO(55538),
      FD = function(OO) {
        void 0 === OO && (OO = {});
        var {
          crosshairCursor: DO = !1
        } = OO, MO = [];
        !1 !== OO.closeBracketsKeymap && (MO = MO.concat(BD.h)), !1 !== OO.defaultKeymap && (MO = MO.concat(rD)), !1 !== OO.searchKeymap && (MO = MO.concat(JD.h)), !1 !== OO.historyKeymap && (MO = MO.concat(rO)), !1 !== OO.foldKeymap && (MO = MO.concat(kO.E)), !1 !== OO.completionKeymap && (MO = MO.concat(BD.r)), !1 !== OO.lintKeymap && (MO = MO.concat(mD.d));
        var TO = [];
        return !1 !== OO.lineNumbers && TO.push((0, uO.Z)()), !1 !== OO.highlightActiveLineGutter && TO.push((0, uO.H)()), !1 !== OO.highlightSpecialChars && TO.push((0, uO.P)()), !1 !== OO.history && TO.push(function() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return [KO, ZO.of(OO), uO.j.domEventHandlers({
            beforeinput(OO, DO) {
              let MO = "historyUndo" == OO.inputType ? sO : "historyRedo" == OO.inputType ? AO : null;
              return !!MO && (OO.preventDefault(), MO(DO))
            }
          })]
        }()), !1 !== OO.foldGutter && TO.push((0, kO.z)()), !1 !== OO.drawSelection && TO.push((0, uO.y)()), !1 !== OO.dropCursor && TO.push((0, uO.A)()), !1 !== OO.allowMultipleSelections && TO.push(IO.k.allowMultipleSelections.of(!0)), !1 !== OO.indentOnInput && TO.push((0, kO.U)()), !1 !== OO.syntaxHighlighting && TO.push((0, kO.$)(kO.p, {
          fallback: !0
        })), !1 !== OO.bracketMatching && TO.push((0, kO.m)()), !1 !== OO.closeBrackets && TO.push((0, BD.j)()), !1 !== OO.autocompletion && TO.push((0, BD.d)()), !1 !== OO.rectangularSelection && TO.push((0, uO.gb)()), !1 !== DO && TO.push((0, uO.x)()), !1 !== OO.highlightActiveLine && TO.push((0, uO.L)()), !1 !== OO.highlightSelectionMatches && TO.push((0, JD.f)()), OO.tabSize && "number" === typeof OO.tabSize && TO.push(kO.W.of(" ".repeat(OO.tabSize))), TO.concat([uO.W.of(MO.flat())]).filter(Boolean)
      },
      tD = MO(55519);
    const oD = "#e5c07b",
      vD = "#e06c75",
      VD = "#56b6c2",
      bD = "#ffffff",
      GD = "#abb2bf",
      nD = "#7d8799",
      OM = "#61afef",
      DM = "#98c379",
      MM = "#d19a66",
      TM = "#c678dd",
      SM = "#21252b",
      HM = "#2c313a",
      IM = "#282c34",
      uM = "#353a42",
      kM = "#3E4451",
      aM = "#528bff",
      QM = uO.j.theme({
        "&": {
          color: GD,
          backgroundColor: IM
        },
        ".cm-content": {
          caretColor: aM
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: aM
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: kM
        },
        ".cm-panels": {
          backgroundColor: SM,
          color: GD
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
          backgroundColor: IM,
          color: nD,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: HM
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#ddd"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: uM
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: uM,
          borderBottomColor: uM
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: HM,
            color: GD
          }
        }
      }, {
        dark: !0
      }),
      LM = kO.b.define([{
        tag: tD.n.keyword,
        color: TM
      }, {
        tag: [tD.n.name, tD.n.deleted, tD.n.character, tD.n.propertyName, tD.n.macroName],
        color: vD
      }, {
        tag: [tD.n.function(tD.n.variableName), tD.n.labelName],
        color: OM
      }, {
        tag: [tD.n.color, tD.n.constant(tD.n.name), tD.n.standard(tD.n.name)],
        color: MM
      }, {
        tag: [tD.n.definition(tD.n.name), tD.n.separator],
        color: GD
      }, {
        tag: [tD.n.typeName, tD.n.className, tD.n.number, tD.n.changed, tD.n.annotation, tD.n.modifier, tD.n.self, tD.n.namespace],
        color: oD
      }, {
        tag: [tD.n.operator, tD.n.operatorKeyword, tD.n.url, tD.n.escape, tD.n.regexp, tD.n.link, tD.n.special(tD.n.string)],
        color: VD
      }, {
        tag: [tD.n.meta, tD.n.comment],
        color: nD
      }, {
        tag: tD.n.strong,
        fontWeight: "bold"
      }, {
        tag: tD.n.emphasis,
        fontStyle: "italic"
      }, {
        tag: tD.n.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: tD.n.link,
        color: nD,
        textDecoration: "underline"
      }, {
        tag: tD.n.heading,
        fontWeight: "bold",
        color: vD
      }, {
        tag: [tD.n.atom, tD.n.bool, tD.n.special(tD.n.variableName)],
        color: MM
      }, {
        tag: [tD.n.processingInstruction, tD.n.string, tD.n.inserted],
        color: DM
      }, {
        tag: tD.n.invalid,
        color: bD
      }]),
      gM = [QM, (0, kO.$)(LM)];
    var zM = uO.j.theme({
      "&": {
        backgroundColor: "#fff"
      }
    }, {
      dark: !1
    });
    class EM {
      constructor(OO, DO) {
        this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = DO, this.timeoutMS = DO, this.callbacks.push(OO)
      }
      fL() {
        if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
          this.isTimeExhausted = !0;
          var OO = this.callbacks.slice();
          this.callbacks.length = 0, OO.forEach((OO => {
            try {
              OO()
            } catch (DO) {
              console.error("TimeoutLatch callback error:", DO)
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
    class PM {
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
            OO.fL(), OO.isDone && this.remove(OO)
          }))
        }), 1))
      }
      stop() {
        null !== this.interval && (clearInterval(this.interval), this.interval = null)
      }
    }
    var xM = null,
      XM = IO.d.define(),
      pM = [];

    function wM(OO) {
      var {
        value: DO,
        selection: MO,
        onChange: TO,
        onStatistics: SO,
        onCreateEditor: kO,
        onUpdate: aO,
        extensions: QO = pM,
        autoFocus: LO,
        theme: gO = "light",
        height: zO = null,
        minHeight: EO = null,
        maxHeight: PO = null,
        width: xO = null,
        minWidth: XO = null,
        maxWidth: pO = null,
        placeholder: wO = "",
        editable: CO = !0,
        readOnly: ZO = !1,
        indentWithTab: KO = !0,
        basicSetup: UO = !0,
        root: sO,
        initialState: AO
      } = OO, [RO, jO] = (0, HO.useState)(), [eO, yO] = (0, HO.useState)(), [iO, YO] = (0, HO.useState)(), WO = (0, HO.useState)((() => ({
        current: null
      })))[0], fO = (0, HO.useState)((() => ({
        current: null
      })))[0], NO = uO.j.theme({
        "&": {
          height: zO,
          minHeight: EO,
          maxHeight: PO,
          width: xO,
          minWidth: XO,
          maxWidth: pO
        },
        "& .cm-scroller": {
          height: "100% !important"
        }
      }), lO = uO.j.updateListener.of((OO => {
        if (OO.docChanged && "function" === typeof TO && !OO.transactions.some((OO => OO.annotation(XM)))) {
          WO.current ? WO.current.reset() : (WO.current = new EM((() => {
            if (fO.current) {
              var OO = fO.current;
              fO.current = null, OO()
            }
            WO.current = null
          }), 200), ("undefined" === typeof window ? new PM : (xM || (xM = new PM), xM)).add(WO.current));
          var DO = OO.state.doc.toString();
          TO(DO, OO)
        }
        SO && SO((OO => ({
          line: OO.state.doc.lineAt(OO.state.selection.main.from),
          lineCount: OO.state.doc.lines,
          lineBreak: OO.state.lineBreak,
          length: OO.state.doc.length,
          readOnly: OO.state.readOnly,
          tabSize: OO.state.tabSize,
          selection: OO.state.selection,
          selectionAsSingle: OO.state.selection.asSingle().main,
          nL: OO.state.selection.nL,
          selectionCode: OO.state.sliceDoc(OO.state.selection.main.from, OO.state.selection.main.to),
          selections: OO.state.selection.nL.map((DO => OO.state.sliceDoc(DO.from, DO.to))),
          selectedText: OO.state.selection.nL.some((OO => !OO.empty))
        }))(OO))
      })), dO = function(OO) {
        void 0 === OO && (OO = {});
        var {
          indentWithTab: DO = !0,
          editable: MO = !0,
          readOnly: TO = !1,
          theme: SO = "light",
          placeholder: HO = "",
          basicSetup: kO = !0
        } = OO, aO = [];
        switch (DO && aO.unshift(uO.W.of([cD])), kO && ("boolean" === typeof kO ? aO.unshift(FD()) : aO.unshift(FD(kO))), HO && aO.unshift((0, uO.cb)(HO)), SO) {
          case "light":
            aO.push(zM);
            break;
          case "dark":
            aO.push(gM);
            break;
          case "none":
            break;
          default:
            aO.push(SO)
        }
        return !1 === MO && aO.push(uO.j.editable.of(!1)), TO && aO.push(IO.k.readOnly.of(!0)), [...aO]
      }({
        theme: gO,
        editable: CO,
        readOnly: ZO,
        placeholder: wO,
        indentWithTab: KO,
        basicSetup: UO
      }), qO = [lO, NO, ...dO];
      return aO && "function" === typeof aO && qO.push(uO.j.updateListener.of(aO)), qO = qO.concat(QO), (0, HO.useLayoutEffect)((() => {
        if (RO && !iO) {
          var OO = {
              doc: DO,
              selection: MO,
              extensions: qO
            },
            TO = AO ? IO.k.fromJSON(AO.json, OO, AO.fields) : IO.k.create(OO);
          if (YO(TO), !eO) {
            var SO = new uO.j({
              state: TO,
              parent: RO,
              root: sO
            });
            yO(SO), kO && kO(SO, TO)
          }
        }
        return () => {
          eO && (YO(void 0), yO(void 0))
        }
      }), [RO, iO]), (0, HO.useEffect)((() => {
        OO.container && jO(OO.container)
      }), [OO.container]), (0, HO.useEffect)((() => () => {
        eO && (eO.destroy(), yO(void 0)), WO.current && (WO.current.cancel(), WO.current = null)
      }), [eO]), (0, HO.useEffect)((() => {
        LO && eO && eO.focus()
      }), [LO, eO]), (0, HO.useEffect)((() => {
        eO && eO.dispatch({
          effects: IO.y.reconfigure.of(qO)
        })
      }), [gO, QO, zO, EO, PO, xO, XO, pO, wO, CO, ZO, KO, UO, TO, aO]), (0, HO.useEffect)((() => {
        if (void 0 !== DO) {
          var OO = eO ? eO.state.doc.toString() : "";
          if (eO && DO !== OO) {
            var MO = () => {
              eO && DO !== eO.state.doc.toString() && eO.dispatch({
                changes: {
                  from: 0,
                  to: eO.state.doc.toString().length,
                  insert: DO || ""
                },
                annotations: [XM.of(!0)]
              })
            };
            WO.current && !WO.current.isDone ? fO.current = MO : MO()
          }
        }
      }), [DO, eO]), {
        state: iO,
        setState: YO,
        view: eO,
        setView: yO,
        container: RO,
        setContainer: jO
      }
    }
    var CM = MO(1386),
      ZM = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly", "root", "initialState"],
      KM = (0, HO.forwardRef)(((OO, DO) => {
        var {
          className: MO,
          value: IO = "",
          selection: uO,
          extensions: kO = [],
          onChange: aO,
          onStatistics: QO,
          onCreateEditor: LO,
          onUpdate: gO,
          autoFocus: zO,
          theme: EO = "light",
          height: PO,
          minHeight: xO,
          maxHeight: XO,
          width: pO,
          minWidth: wO,
          maxWidth: CO,
          basicSetup: ZO,
          placeholder: KO,
          indentWithTab: UO,
          editable: sO,
          readOnly: AO,
          root: RO,
          initialState: jO
        } = OO, eO = (0, SO.e)(OO, ZM), yO = (0, HO.useRef)(null), {
          state: iO,
          view: YO,
          container: WO,
          setContainer: fO
        } = wM({
          root: RO,
          value: IO,
          autoFocus: zO,
          theme: EO,
          height: PO,
          minHeight: xO,
          maxHeight: XO,
          width: pO,
          minWidth: wO,
          maxWidth: CO,
          basicSetup: ZO,
          placeholder: KO,
          indentWithTab: UO,
          editable: sO,
          readOnly: AO,
          selection: uO,
          onChange: aO,
          onStatistics: QO,
          onCreateEditor: LO,
          onUpdate: gO,
          extensions: kO,
          initialState: jO
        });
        (0, HO.useImperativeHandle)(DO, (() => ({
          editor: yO.current,
          state: iO,
          view: YO
        })), [yO, WO, iO, YO]);
        var NO = (0, HO.useCallback)((OO => {
          yO.current = OO, fO(OO)
        }), [fO]);
        if ("string" !== typeof IO) throw new Error("value must be typeof string but got " + typeof IO);
        var lO = "string" === typeof EO ? "cm-theme-" + EO : "cm-theme";
        return (0, CM.jsx)("div", (0, TO.d)({
          ref: NO,
          className: lO + (MO ? " " + MO : "")
        }, eO))
      }));
    KM.displayName = "CodeMirror";
    const UM = KM
  },
  55502: (OO, DO, MO) => {
    function TO() {
      var OO = arguments[0];
      "string" == typeof OO && (OO = document.createElement(OO));
      var DO = 1,
        MO = arguments[1];
      if (MO && "object" == typeof MO && null == MO.nodeType && !Array.isArray(MO)) {
        for (var TO in MO)
          if (Object.prototype.hasOwnProperty.call(MO, TO)) {
            var HO = MO[TO];
            "string" == typeof HO ? OO.setAttribute(TO, HO) : null != HO && (OO[TO] = HO)
          } DO++
      }
      for (; DO < arguments.length; DO++) SO(OO, arguments[DO]);
      return OO
    }

    function SO(OO, DO) {
      if ("string" == typeof DO) OO.appendChild(document.createTextNode(DO));
      else if (null == DO);
      else if (null != DO.nodeType) OO.appendChild(DO);
      else {
        if (!Array.isArray(DO)) throw new RangeError("Unsupported child node: " + DO);
        for (var MO = 0; MO < DO.length; MO++) SO(OO, DO[MO])
      }
    }
    MO.d(DO, {
      d: () => TO
    })
  },
  55495: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => IO
    });
    const TO = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
      SO = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
      HO = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
    class IO {
      constructor(OO, DO) {
        this.rules = [];
        let {
          finish: MO
        } = DO || {};

        function TO(OO) {
          return /^@/.test(OO) ? [OO] : OO.split(/,\s*/)
        }

        function SO(OO, DO, HO, IO) {
          let uO = [],
            kO = /^@(\w+)\b/.exec(OO[0]),
            aO = kO && "keyframes" == kO[1];
          if (kO && null == DO) return HO.push(OO[0] + ";");
          for (let MO in DO) {
            let IO = DO[MO];
            if (/&/.test(MO)) SO(MO.split(/,\s*/).map((DO => OO.map((OO => DO.replace(/&/, OO))))).reduce(((OO, DO) => OO.concat(DO))), IO, HO);
            else if (IO && "object" == typeof IO) {
              if (!kO) throw new RangeError("The value of a property (" + MO + ") should be a primitive value.");
              SO(TO(MO), IO, uO, aO)
            } else null != IO && uO.push(MO.replace(/_.*/, "").replace(/[A-Z]/g, (OO => "-" + OO.toLowerCase())) + ": " + IO + ";")
          }(uO.length || aO) && HO.push((!MO || kO || IO ? OO : OO.map(MO)).join(", ") + " {" + uO.join(" ") + "}")
        }
        for (let HO in OO) SO(TO(HO), OO[HO], this.rules)
      }
      getRules() {
        return this.rules.join("\n")
      }
      static newName() {
        let OO = HO[TO] || 1;
        return HO[TO] = OO + 1, "\u037c" + OO.toString(36)
      }
      static mount(OO, DO, MO) {
        let TO = OO[SO],
          HO = MO && MO.nonce;
        TO ? HO && TO.setNonce(HO) : TO = new kO(OO, HO), TO.mount(Array.isArray(DO) ? DO : [DO], OO)
      }
    }
    let uO = new Map;
    class kO {
      constructor(OO, DO) {
        let MO = OO.ownerDocument || OO,
          TO = MO.defaultView;
        if (!OO.head && OO.adoptedStyleSheets && TO.CSSStyleSheet) {
          let DO = uO.get(MO);
          if (DO) return OO[SO] = DO;
          this.sheet = new TO.CSSStyleSheet, uO.set(MO, this)
        } else this.styleTag = MO.createElement("style"), DO && this.styleTag.setAttribute("nonce", DO);
        this.modules = [], OO[SO] = this
      }
      mount(OO, DO) {
        let MO = this.sheet,
          TO = 0,
          SO = 0;
        for (let HO = 0; HO < OO.length; HO++) {
          let DO = OO[HO],
            IO = this.modules.indexOf(DO);
          if (IO < SO && IO > -1 && (this.modules.splice(IO, 1), SO--, IO = -1), -1 == IO) {
            if (this.modules.splice(SO++, 0, DO), MO)
              for (let OO = 0; OO < DO.rules.length; OO++) MO.insertRule(DO.rules[OO], TO++)
          } else {
            for (; SO < IO;) TO += this.modules[SO++].rules.length;
            TO += DO.rules.length, SO++
          }
        }
        if (MO) DO.adoptedStyleSheets.indexOf(this.sheet) < 0 && (DO.adoptedStyleSheets = [this.sheet, ...DO.adoptedStyleSheets]);
        else {
          let OO = "";
          for (let DO = 0; DO < this.modules.length; DO++) OO += this.modules[DO].getRules() + "\n";
          this.styleTag.textContent = OO;
          let MO = DO.head || DO;
          this.styleTag.parentNode != MO && MO.insertBefore(this.styleTag, MO.firstChild)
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