export const id = 364;
export const ids = [364];
export const modules = {
  55423: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => mJ,
      d: () => IJ,
      h: () => BJ,
      k: () => uD,
      n: () => KJ,
      p: () => pD,
      t: () => tJ
    });
    var kD = FD(55429),
      sD = FD(55436),
      UD = FD(55459);
    class xD {
      constructor(DD, JD, FD, kD) {
        this.state = DD, this.pos = JD, this.explicit = FD, this.view = kD, this.abortListeners = [], this.abortOnDocChange = !1
      }
      tokenBefore(DD) {
        let JD = (0, UD.tb)(this.state).resolveInner(this.pos, -1);
        for (; JD && DD.indexOf(JD.name) < 0;) JD = JD.parent;
        return JD ? {
          from: JD.from,
          to: this.pos,
          text: this.state.sliceDoc(JD.from, this.pos),
          type: JD.type
        } : null
      }
      matchBefore(DD) {
        let JD = this.state.doc.lineAt(this.pos),
          FD = Math.max(JD.from, this.pos - 250),
          kD = JD.text.slice(FD - JD.from, this.pos - JD.from),
          sD = kD.search(tD(DD, !1));
        return sD < 0 ? null : {
          from: FD + sD,
          to: this.pos,
          text: kD.slice(sD)
        }
      }
      get aborted() {
        return null == this.abortListeners
      }
      addEventListener(DD, JD, FD) {
        "abort" == DD && this.abortListeners && (this.abortListeners.push(JD), FD && FD.onDocChange && (this.abortOnDocChange = !0))
      }
    }

    function dD(DD) {
      let JD = Object.keys(DD).join(""),
        FD = /\w/.test(JD);
      return FD && (JD = JD.replace(/\w/g, "")), `[${FD?"\\w":""}${JD.replace(/[^\w\s]/g,"\\$&")}]`
    }

    function uD(DD) {
      let JD = DD.map((DD => "string" == typeof DD ? {
          label: DD
        } : DD)),
        [FD, kD] = JD.every((DD => /^\w+$/.test(DD.label))) ? [/\w*$/, /\w+$/] : function(DD) {
          let JD = Object.create(null),
            FD = Object.create(null);
          for (let {
              label: sD
            }
            of DD) {
            JD[sD[0]] = !0;
            for (let DD = 1; DD < sD.length; DD++) FD[sD[DD]] = !0
          }
          let kD = dD(JD) + dD(FD) + "*$";
          return [new RegExp("^" + kD), new RegExp(kD)]
        }(JD);
      return DD => {
        let sD = DD.matchBefore(kD);
        return sD || DD.explicit ? {
          from: sD ? sD.from : DD.pos,
          options: JD,
          validFor: FD
        } : null
      }
    }

    function pD(DD, JD) {
      return FD => {
        for (let JD = (0, UD.tb)(FD.state).resolveInner(FD.pos, -1); JD; JD = JD.parent) {
          if (DD.indexOf(JD.name) > -1) return null;
          if (JD.type.isTop) break
        }
        return JD(FD)
      }
    }
    class zD {
      constructor(DD, JD, FD, kD) {
        this.completion = DD, this.source = JD, this.match = FD, this.score = kD
      }
    }

    function jD(DD) {
      return DD.selection.main.from
    }

    function tD(DD, JD) {
      var FD;
      let {
        source: kD
      } = DD, sD = JD && "^" != kD[0], UD = "$" != kD[kD.length - 1];
      return sD || UD ? new RegExp(`${sD?"^":""}(?:${kD})${UD?"$":""}`, null !== (FD = DD.flags) && void 0 !== FD ? FD : DD.ignoreCase ? "i" : "") : DD
    }
    const eD = kD.d.define();

    function yD(DD, JD, FD, sD) {
      let {
        main: UD
      } = DD.selection, xD = FD - UD.from, dD = sD - UD.from;
      return {
        ...DD.changeByRange((uD => {
          if (uD != UD && FD != sD && DD.sliceDoc(uD.from + xD, uD.from + dD) != DD.sliceDoc(FD, sD)) return {
            range: uD
          };
          let pD = DD.toText(JD);
          return {
            changes: {
              from: uD.from + xD,
              to: sD == UD.from ? uD.to : uD.from + dD,
              insert: pD
            },
            range: kD.j.cursor(uD.from + xD + pD.length)
          }
        })),
        scrollIntoView: !0,
        userEvent: "input.complete"
      }
    }
    const hD = new WeakMap;

    function rD(DD) {
      if (!Array.isArray(DD)) return DD;
      let JD = hD.get(DD);
      return JD || hD.set(DD, JD = uD(DD)), JD
    }
    const GD = kD.C.define(),
      BD = kD.C.define();
    class LD {
      constructor(DD) {
        this.pattern = DD, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
        for (let JD = 0; JD < DD.length;) {
          let FD = (0, kD.M)(DD, JD),
            sD = (0, kD.O)(FD);
          this.chars.push(FD);
          let UD = DD.slice(JD, JD + sD),
            xD = UD.toUpperCase();
          this.folded.push((0, kD.M)(xD == UD ? UD.toLowerCase() : xD, 0)), JD += sD
        }
        this.astral = DD.length != this.chars.length
      }
      ret(DD, JD) {
        return this.score = DD, this.matched = JD, this
      }
      match(DD) {
        if (0 == this.pattern.length) return this.ret(-100, []);
        if (DD.length < this.pattern.length) return null;
        let {
          chars: JD,
          folded: FD,
          any: sD,
          precise: UD,
          byWord: xD
        } = this;
        if (1 == JD.length) {
          let sD = (0, kD.M)(DD, 0),
            UD = (0, kD.O)(sD),
            xD = UD == DD.length ? 0 : -100;
          if (sD == JD[0]);
          else {
            if (sD != FD[0]) return null;
            xD += -200
          }
          return this.ret(xD, [0, UD])
        }
        let dD = DD.indexOf(this.pattern);
        if (0 == dD) return this.ret(DD.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
        let uD = JD.length,
          pD = 0;
        if (dD < 0) {
          for (let UD = 0, xD = Math.min(DD.length, 200); UD < xD && pD < uD;) {
            let xD = (0, kD.M)(DD, UD);
            xD != JD[pD] && xD != FD[pD] || (sD[pD++] = UD), UD += (0, kD.O)(xD)
          }
          if (pD < uD) return null
        }
        let zD = 0,
          jD = 0,
          tD = !1,
          eD = 0,
          yD = -1,
          hD = -1,
          rD = /[a-z]/.test(DD),
          GD = !0;
        for (let BD = 0, LD = Math.min(DD.length, 200), SD = 0; BD < LD && jD < uD;) {
          let sD = (0, kD.M)(DD, BD);
          dD < 0 && (zD < uD && sD == JD[zD] && (UD[zD++] = BD), eD < uD && (sD == JD[eD] || sD == FD[eD] ? (0 == eD && (yD = BD), hD = BD + 1, eD++) : eD = 0));
          let pD, LD = sD < 255 ? sD >= 48 && sD <= 57 || sD >= 97 && sD <= 122 ? 2 : sD >= 65 && sD <= 90 ? 1 : 0 : (pD = (0, kD._)(sD)) != pD.toLowerCase() ? 1 : pD != pD.toUpperCase() ? 2 : 0;
          (!BD || 1 == LD && rD || 0 == SD && 0 != LD) && (JD[jD] == sD || FD[jD] == sD && (tD = !0) ? xD[jD++] = BD : xD.length && (GD = !1)), SD = LD, BD += (0, kD.O)(sD)
        }
        return jD == uD && 0 == xD[0] && GD ? this.result((tD ? -200 : 0) - 100, xD, DD) : eD == uD && 0 == yD ? this.ret(-200 - DD.length + (hD == DD.length ? 0 : -100), [0, hD]) : dD > -1 ? this.ret(-700 - DD.length, [dD, dD + this.pattern.length]) : eD == uD ? this.ret(-900 - DD.length, [yD, hD]) : jD == uD ? this.result((tD ? -200 : 0) - 100 - 700 + (GD ? 0 : -1100), xD, DD) : 2 == JD.length ? null : this.result((sD[0] ? -700 : 0) - 200 - 1100, sD, DD)
      }
      result(DD, JD, FD) {
        let sD = [],
          UD = 0;
        for (let xD of JD) {
          let DD = xD + (this.astral ? (0, kD.O)((0, kD.M)(FD, xD)) : 1);
          UD && sD[UD - 1] == xD ? sD[UD - 1] = DD : (sD[UD++] = xD, sD[UD++] = DD)
        }
        return this.ret(DD - FD.length, sD)
      }
    }
    class SD {
      constructor(DD) {
        this.pattern = DD, this.matched = [], this.score = 0, this.folded = DD.toLowerCase()
      }
      match(DD) {
        if (DD.length < this.pattern.length) return null;
        let JD = DD.slice(0, this.pattern.length),
          FD = JD == this.pattern ? 0 : JD.toLowerCase() == this.folded ? -200 : null;
        return null == FD ? null : (this.matched = [0, JD.length], this.score = FD + (DD.length == this.pattern.length ? 0 : -100), this)
      }
    }
    const fD = kD.o.define({
      combine: DD => (0, kD.P)(DD, {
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
        positionInfo: qD,
        filterStrict: !1,
        compareCompletions: (DD, JD) => (DD.sortText || DD.label).localeCompare(JD.sortText || JD.label),
        interactionDelay: 75,
        updateSyncTime: 100
      }, {
        defaultKeymap: (DD, JD) => DD && JD,
        closeOnBlur: (DD, JD) => DD && JD,
        icons: (DD, JD) => DD && JD,
        tooltipClass: (DD, JD) => FD => nD(DD(FD), JD(FD)),
        optionClass: (DD, JD) => FD => nD(DD(FD), JD(FD)),
        addToOptions: (DD, JD) => DD.concat(JD),
        filterStrict: (DD, JD) => DD || JD
      })
    });

    function nD(DD, JD) {
      return DD ? JD ? DD + " " + JD : DD : JD
    }

    function qD(DD, JD, FD, kD, UD, xD) {
      let dD, uD, pD = DD.textDirection == sD.g.RTL,
        zD = pD,
        jD = !1,
        tD = "top",
        eD = JD.left - UD.left,
        yD = UD.right - JD.right,
        hD = kD.right - kD.left,
        rD = kD.bottom - kD.top;
      if (zD && eD < Math.min(hD, yD) ? zD = !1 : !zD && yD < Math.min(hD, eD) && (zD = !0), hD <= (zD ? eD : yD)) dD = Math.max(UD.top, Math.min(FD.top, UD.bottom - rD)) - JD.top, uD = Math.min(400, zD ? eD : yD);
      else {
        jD = !0, uD = Math.min(400, (pD ? JD.right : UD.right - JD.left) - 30);
        let DD = UD.bottom - JD.bottom;
        DD >= rD || DD > JD.top ? dD = FD.bottom - JD.top : (tD = "bottom", dD = JD.bottom - FD.top)
      }
      return {
        style: `${tD}: ${dD/((JD.bottom-JD.top)/xD.offsetHeight)}px; max-width: ${uD/((JD.right-JD.left)/xD.offsetWidth)}px`,
        class: "cm-completionInfo-" + (jD ? pD ? "left-narrow" : "right-narrow" : zD ? "left" : "right")
      }
    }
    const ID = kD.C.define();

    function cD(DD, JD, FD) {
      if (DD <= FD) return {
        from: 0,
        to: DD
      };
      if (JD < 0 && (JD = 0), JD <= DD >> 1) {
        let DD = Math.floor(JD / FD);
        return {
          from: DD * FD,
          to: (DD + 1) * FD
        }
      }
      let kD = Math.floor((DD - JD) / FD);
      return {
        from: DD - (kD + 1) * FD,
        to: DD - kD * FD
      }
    }
    class CD {
      constructor(DD, JD, FD) {
        this.view = DD, this.stateField = JD, this.applyCompletion = FD, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
          read: () => this.measureInfo(),
          write: DD => this.placeInfo(DD),
          key: this
        }, this.space = null, this.currentClass = "";
        let kD = DD.state.field(JD),
          {
            options: sD,
            selected: UD
          } = kD.open,
          xD = DD.state.facet(fD);
        this.optionContent = function(DD) {
          let JD = DD.addToOptions.slice();
          return DD.icons && JD.push({
            render(DD) {
              let JD = document.createElement("div");
              return JD.classList.add("cm-completionIcon"), DD.type && JD.classList.add(...DD.type.split(/\s+/g).map((DD => "cm-completionIcon-" + DD))), JD.setAttribute("aria-hidden", "true"), JD
            },
            position: 20
          }), JD.push({
            render(DD, JD, FD, kD) {
              let sD = document.createElement("span");
              sD.className = "cm-completionLabel";
              let UD = DD.displayLabel || DD.label,
                xD = 0;
              for (let dD = 0; dD < kD.length;) {
                let DD = kD[dD++],
                  JD = kD[dD++];
                DD > xD && sD.appendChild(document.createTextNode(UD.slice(xD, DD)));
                let FD = sD.appendChild(document.createElement("span"));
                FD.appendChild(document.createTextNode(UD.slice(DD, JD))), FD.className = "cm-completionMatchedText", xD = JD
              }
              return xD < UD.length && sD.appendChild(document.createTextNode(UD.slice(xD))), sD
            },
            position: 50
          }, {
            render(DD) {
              if (!DD.detail) return null;
              let JD = document.createElement("span");
              return JD.className = "cm-completionDetail", JD.textContent = DD.detail, JD
            },
            position: 80
          }), JD.sort(((DD, JD) => DD.position - JD.position)).map((DD => DD.render))
        }(xD), this.optionClass = xD.optionClass, this.tooltipClass = xD.tooltipClass, this.range = cD(sD.length, UD, xD.maxRenderedOptions), this.dom = document.createElement("div"), this.dom.className = "cm-tooltip-autocomplete", this.updateTooltipClass(DD.state), this.dom.addEventListener("mousedown", (FD => {
          let {
            options: kD
          } = DD.state.field(JD).open;
          for (let JD, sD = FD.target; sD && sD != this.dom; sD = sD.parentNode)
            if ("LI" == sD.nodeName && (JD = /-(\d+)$/.exec(sD.id)) && +JD[1] < kD.length) return this.applyCompletion(DD, kD[+JD[1]]), void FD.preventDefault();
          if (FD.target == this.list) {
            let JD = this.list.classList.contains("cm-completionListIncompleteTop") && FD.clientY < this.list.firstChild.getBoundingClientRect().top ? this.range.from - 1 : this.list.classList.contains("cm-completionListIncompleteBottom") && FD.clientY > this.list.lastChild.getBoundingClientRect().bottom ? this.range.to : null;
            null != JD && (DD.dispatch({
              effects: ID.of(JD)
            }), FD.preventDefault())
          }
        })), this.dom.addEventListener("focusout", (JD => {
          let FD = DD.state.field(this.stateField, !1);
          FD && FD.tooltip && DD.state.facet(fD).closeOnBlur && JD.relatedTarget != DD.contentDOM && DD.dispatch({
            effects: BD.of(null)
          })
        })), this.showOptions(sD, kD.id)
      }
      mount() {
        this.updateSel()
      }
      showOptions(DD, JD) {
        this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(DD, JD, this.range)), this.list.addEventListener("scroll", (() => {
          this.info && this.view.requestMeasure(this.placeInfoReq)
        }))
      }
      update(DD) {
        var JD;
        let FD = DD.state.field(this.stateField),
          kD = DD.startState.field(this.stateField);
        if (this.updateTooltipClass(DD.state), FD != kD) {
          let {
            options: sD,
            selected: UD,
            disabled: xD
          } = FD.open;
          kD.open && kD.open.options == sD || (this.range = cD(sD.length, UD, DD.state.facet(fD).maxRenderedOptions), this.showOptions(sD, FD.id)), this.updateSel(), xD != (null === (JD = kD.open) || void 0 === JD ? void 0 : JD.disabled) && this.dom.classList.toggle("cm-tooltip-autocomplete-disabled", !!xD)
        }
      }
      updateTooltipClass(DD) {
        let JD = this.tooltipClass(DD);
        if (JD != this.currentClass) {
          for (let DD of this.currentClass.split(" ")) DD && this.dom.classList.remove(DD);
          for (let DD of JD.split(" ")) DD && this.dom.classList.add(DD);
          this.currentClass = JD
        }
      }
      positioned(DD) {
        this.space = DD, this.info && this.view.requestMeasure(this.placeInfoReq)
      }
      updateSel() {
        let DD = this.view.state.field(this.stateField),
          JD = DD.open;
        (JD.selected > -1 && JD.selected < this.range.from || JD.selected >= this.range.to) && (this.range = cD(JD.options.length, JD.selected, this.view.state.facet(fD).maxRenderedOptions), this.showOptions(JD.options, DD.id));
        let FD = this.updateSelectedOption(JD.selected);
        if (FD) {
          this.destroyInfo();
          let {
            completion: kD
          } = JD.options[JD.selected], {
            info: UD
          } = kD;
          if (!UD) return;
          let xD = "string" === typeof UD ? document.createTextNode(UD) : UD(kD);
          if (!xD) return;
          "then" in xD ? xD.then((JD => {
            JD && this.view.state.field(this.stateField, !1) == DD && this.addInfoPane(JD, kD)
          })).catch((DD => (0, sD.R)(this.view.state, DD, "completion info"))) : (this.addInfoPane(xD, kD), FD.setAttribute("aria-describedby", this.info.id))
        }
      }
      addInfoPane(DD, JD) {
        this.destroyInfo();
        let FD = this.info = document.createElement("div");
        if (FD.className = "cm-tooltip cm-completionInfo", FD.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != DD.nodeType) FD.appendChild(DD), this.infoDestroy = null;
        else {
          let {
            dom: JD,
            destroy: kD
          } = DD;
          FD.appendChild(JD), this.infoDestroy = kD || null
        }
        this.dom.appendChild(FD), this.view.requestMeasure(this.placeInfoReq)
      }
      updateSelectedOption(DD) {
        let JD = null;
        for (let FD = this.list.firstChild, kD = this.range.from; FD; FD = FD.nextSibling, kD++) "LI" == FD.nodeName && FD.id ? kD == DD ? FD.hasAttribute("aria-selected") || (FD.setAttribute("aria-selected", "true"), JD = FD) : FD.hasAttribute("aria-selected") && (FD.removeAttribute("aria-selected"), FD.removeAttribute("aria-describedby")) : kD--;
        return JD && function(DD, JD) {
          let FD = DD.getBoundingClientRect(),
            kD = JD.getBoundingClientRect(),
            sD = FD.height / DD.offsetHeight;
          kD.top < FD.top ? DD.scrollTop -= (FD.top - kD.top) / sD : kD.bottom > FD.bottom && (DD.scrollTop += (kD.bottom - FD.bottom) / sD)
        }(this.list, JD), JD
      }
      measureInfo() {
        let DD = this.dom.querySelector("[aria-selected]");
        if (!DD || !this.info) return null;
        let JD = this.dom.getBoundingClientRect(),
          FD = this.info.getBoundingClientRect(),
          kD = DD.getBoundingClientRect(),
          sD = this.space;
        if (!sD) {
          let DD = this.dom.ownerDocument.documentElement;
          sD = {
            left: 0,
            top: 0,
            right: DD.clientWidth,
            bottom: DD.clientHeight
          }
        }
        return kD.top > Math.min(sD.bottom, JD.bottom) - 10 || kD.bottom < Math.max(sD.top, JD.top) + 10 ? null : this.view.state.facet(fD).positionInfo(this.view, JD, kD, FD, sD, this.dom)
      }
      placeInfo(DD) {
        this.info && (DD ? (DD.style && (this.info.style.cssText = DD.style), this.info.className = "cm-tooltip cm-completionInfo " + (DD.class || "")) : this.info.style.cssText = "top: -1e6px")
      }
      createListBox(DD, JD, FD) {
        const kD = document.createElement("ul");
        kD.id = JD, kD.setAttribute("role", "listbox"), kD.setAttribute("aria-expanded", "true"), kD.setAttribute("aria-label", this.view.state.phrase("Completions")), kD.addEventListener("mousedown", (DD => {
          DD.target == kD && DD.preventDefault()
        }));
        let sD = null;
        for (let UD = FD.from; UD < FD.to; UD++) {
          let {
            completion: xD,
            match: dD
          } = DD[UD], {
            section: uD
          } = xD;
          if (uD) {
            let DD = "string" == typeof uD ? uD : uD.name;
            if (DD != sD && (UD > FD.from || 0 == FD.from))
              if (sD = DD, "string" != typeof uD && uD.header) kD.appendChild(uD.header(uD));
              else {
                kD.appendChild(document.createElement("completion-section")).textContent = DD
              }
          }
          const pD = kD.appendChild(document.createElement("li"));
          pD.id = JD + "-" + UD, pD.setAttribute("role", "option");
          let zD = this.optionClass(xD);
          zD && (pD.className = zD);
          for (let DD of this.optionContent) {
            let JD = DD(xD, this.view.state, this.view, dD);
            JD && pD.appendChild(JD)
          }
        }
        return FD.from && kD.classList.add("cm-completionListIncompleteTop"), FD.to < DD.length && kD.classList.add("cm-completionListIncompleteBottom"), kD
      }
      destroyInfo() {
        this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
      }
      destroy() {
        this.destroyInfo()
      }
    }

    function ZD(DD, JD) {
      return FD => new CD(FD, DD, JD)
    }

    function VD(DD) {
      return 100 * (DD.boost || 0) + (DD.apply ? 10 : 0) + (DD.info ? 5 : 0) + (DD.type ? 1 : 0)
    }
    class bD {
      constructor(DD, JD, FD, kD, sD, UD) {
        this.options = DD, this.attrs = JD, this.tooltip = FD, this.timestamp = kD, this.selected = sD, this.disabled = UD
      }
      setSelected(DD, JD) {
        return DD == this.selected || DD >= this.options.length ? this : new bD(this.options, KD(JD, DD), this.tooltip, this.timestamp, DD, this.disabled)
      }
      static build(DD, JD, FD, kD, sD, UD) {
        if (kD && !UD && DD.some((DD => DD.isPending))) return kD.setDisabled();
        let xD = function(DD, JD) {
          let FD = [],
            kD = null,
            sD = null,
            UD = DD => {
              FD.push(DD);
              let {
                section: JD
              } = DD.completion;
              if (JD) {
                kD || (kD = []);
                let DD = "string" == typeof JD ? JD : JD.name;
                kD.some((JD => JD.name == DD)) || kD.push("string" == typeof JD ? {
                  name: DD
                } : JD)
              }
            },
            xD = JD.facet(fD);
          for (let jD of DD)
            if (jD.hasResult()) {
              let DD = jD.result.getMatch;
              if (!1 === jD.result.filter)
                for (let JD of jD.result.options) UD(new zD(JD, jD.source, DD ? DD(JD) : [], 1e9 - FD.length));
              else {
                let FD, kD = JD.sliceDoc(jD.from, jD.to),
                  dD = xD.filterStrict ? new SD(kD) : new LD(kD);
                for (let JD of jD.result.options)
                  if (FD = dD.match(JD.label)) {
                    let kD = JD.displayLabel ? DD ? DD(JD, FD.matched) : [] : FD.matched,
                      xD = FD.score + (JD.boost || 0);
                    if (UD(new zD(JD, jD.source, kD, xD)), "object" == typeof JD.section && "dynamic" === JD.section.rank) {
                      let {
                        name: DD
                      } = JD.section;
                      sD || (sD = Object.create(null)), sD[DD] = Math.max(xD, sD[DD] || -1e9)
                    }
                  }
              }
            } if (kD) {
            let DD = Object.create(null),
              JD = 0,
              UD = (DD, JD) => ("dynamic" === DD.rank && "dynamic" === JD.rank ? sD[JD.name] - sD[DD.name] : 0) || ("number" == typeof DD.rank ? DD.rank : 1e9) - ("number" == typeof JD.rank ? JD.rank : 1e9) || (DD.name < JD.name ? -1 : 1);
            for (let FD of kD.sort(UD)) JD -= 1e5, DD[FD.name] = JD;
            for (let kD of FD) {
              let {
                section: JD
              } = kD.completion;
              JD && (kD.score += DD["string" == typeof JD ? JD : JD.name])
            }
          }
          let dD = [],
            uD = null,
            pD = xD.compareCompletions;
          for (let zD of FD.sort(((DD, JD) => JD.score - DD.score || pD(DD.completion, JD.completion)))) {
            let DD = zD.completion;
            !uD || uD.label != DD.label || uD.detail != DD.detail || null != uD.type && null != DD.type && uD.type != DD.type || uD.apply != DD.apply || uD.boost != DD.boost ? dD.push(zD) : VD(zD.completion) > VD(uD) && (dD[dD.length - 1] = zD), uD = zD.completion
          }
          return dD
        }(DD, JD);
        if (!xD.length) return kD && DD.some((DD => DD.isPending)) ? kD.setDisabled() : null;
        let dD = JD.facet(fD).selectOnOpen ? 0 : -1;
        if (kD && kD.selected != dD && -1 != kD.selected) {
          let DD = kD.options[kD.selected].completion;
          for (let JD = 0; JD < xD.length; JD++)
            if (xD[JD].completion == DD) {
              dD = JD;
              break
            }
        }
        return new bD(xD, KD(FD, dD), {
          pos: DD.reduce(((DD, JD) => JD.hasResult() ? Math.min(DD, JD.from) : DD), 1e8),
          create: oD,
          above: sD.aboveCursor
        }, kD ? kD.timestamp : Date.now(), dD, !1)
      }
      map(DD) {
        return new bD(this.options, this.attrs, {
          ...this.tooltip,
          pos: DD.mapPos(this.tooltip.pos)
        }, this.timestamp, this.selected, this.disabled)
      }
      setDisabled() {
        return new bD(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
      }
    }
    class TD {
      constructor(DD, JD, FD) {
        this.active = DD, this.id = JD, this.open = FD
      }
      static start() {
        return new TD(ED, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
      }
      update(DD) {
        let {
          state: JD
        } = DD, FD = JD.facet(fD), kD = (FD.override || JD.languageDataAt("autocomplete", jD(JD)).map(rD)).map((JD => (this.active.find((DD => DD.source == JD)) || new MD(JD, this.active.some((DD => 0 != DD.state)) ? 1 : 0)).update(DD, FD)));
        kD.length == this.active.length && kD.every(((DD, JD) => DD == this.active[JD])) && (kD = this.active);
        let sD = this.open,
          UD = DD.effects.some((DD => DD.is(aD)));
        sD && DD.docChanged && (sD = sD.map(DD.changes)), DD.selection || kD.some((JD => JD.hasResult() && DD.changes.touchesRange(JD.from, JD.to))) || ! function(DD, JD) {
          if (DD == JD) return !0;
          for (let FD = 0, kD = 0;;) {
            for (; FD < DD.length && !DD[FD].hasResult();) FD++;
            for (; kD < JD.length && !JD[kD].hasResult();) kD++;
            let sD = FD == DD.length,
              UD = kD == JD.length;
            if (sD || UD) return sD == UD;
            if (DD[FD++].result != JD[kD++].result) return !1
          }
        }(kD, this.active) || UD ? sD = bD.build(kD, JD, this.id, sD, FD, UD) : sD && sD.disabled && !kD.some((DD => DD.isPending)) && (sD = null), !sD && kD.every((DD => !DD.isPending)) && kD.some((DD => DD.hasResult())) && (kD = kD.map((DD => DD.hasResult() ? new MD(DD.source, 0) : DD)));
        for (let xD of DD.effects) xD.is(ID) && (sD = sD && sD.setSelected(xD.value, this.id));
        return kD == this.active && sD == this.open ? this : new TD(kD, this.id, sD)
      }
      get tooltip() {
        return this.open ? this.open.tooltip : null
      }
      get attrs() {
        return this.open ? this.open.attrs : this.active.length ? iD : mD
      }
    }
    const iD = {
        "aria-autocomplete": "list"
      },
      mD = {};

    function KD(DD, JD) {
      let FD = {
        "aria-autocomplete": "list",
        "aria-haspopup": "listbox",
        "aria-controls": DD
      };
      return JD > -1 && (FD["aria-activedescendant"] = DD + "-" + JD), FD
    }
    const ED = [];

    function YD(DD, JD) {
      if (DD.isUserEvent("input.complete")) {
        let FD = DD.annotation(eD);
        if (FD && JD.activateOnCompletion(FD)) return 12
      }
      let FD = DD.isUserEvent("input.type");
      return FD && JD.activateOnTyping ? 5 : FD ? 1 : DD.isUserEvent("delete.backward") ? 2 : DD.selection ? 8 : DD.docChanged ? 16 : 0
    }
    class MD {
      constructor(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.source = DD, this.state = JD, this.explicit = FD
      }
      hasResult() {
        return !1
      }
      get isPending() {
        return 1 == this.state
      }
      update(DD, JD) {
        let FD = YD(DD, JD),
          kD = this;
        (8 & FD || 16 & FD && this.touches(DD)) && (kD = new MD(kD.source, 0)), 4 & FD && 0 == kD.state && (kD = new MD(this.source, 1)), kD = kD.updateFor(DD, FD);
        for (let sD of DD.effects)
          if (sD.is(GD)) kD = new MD(kD.source, 1, sD.value);
          else if (sD.is(BD)) kD = new MD(kD.source, 0);
        else if (sD.is(aD))
          for (let DD of sD.value) DD.source == kD.source && (kD = DD);
        return kD
      }
      updateFor(DD, JD) {
        return this.map(DD.changes)
      }
      map(DD) {
        return this
      }
      touches(DD) {
        return DD.changes.touchesRange(jD(DD.state))
      }
    }
    class ND extends MD {
      constructor(DD, JD, FD, kD, sD, UD) {
        super(DD, 3, JD), this.limit = FD, this.result = kD, this.from = sD, this.to = UD
      }
      hasResult() {
        return !0
      }
      updateFor(DD, JD) {
        var FD;
        if (!(3 & JD)) return this.map(DD.changes);
        let kD = this.result;
        kD.map && !DD.changes.empty && (kD = kD.map(kD, DD.changes));
        let sD = DD.changes.mapPos(this.from),
          UD = DD.changes.mapPos(this.to, 1),
          dD = jD(DD.state);
        if (dD > UD || !kD || 2 & JD && (jD(DD.startState) == this.from || dD < this.limit)) return new MD(this.source, 4 & JD ? 1 : 0);
        let uD = DD.changes.mapPos(this.limit);
        return function(DD, JD, FD, kD) {
          if (!DD) return !1;
          let sD = JD.sliceDoc(FD, kD);
          return "function" == typeof DD ? DD(sD, FD, kD, JD) : tD(DD, !0).test(sD)
        }(kD.validFor, DD.state, sD, UD) ? new ND(this.source, this.explicit, uD, kD, sD, UD) : kD.update && (kD = kD.update(kD, sD, UD, new xD(DD.state, dD, !1))) ? new ND(this.source, this.explicit, uD, kD, kD.from, null !== (FD = kD.to) && void 0 !== FD ? FD : jD(DD.state)) : new MD(this.source, 1, this.explicit)
      }
      map(DD) {
        if (DD.empty) return this;
        return (this.result.map ? this.result.map(this.result, DD) : this.result) ? new ND(this.source, this.explicit, DD.mapPos(this.limit), this.result, DD.mapPos(this.from), DD.mapPos(this.to, 1)) : new MD(this.source, 0)
      }
      touches(DD) {
        return DD.changes.touchesRange(this.from, this.to)
      }
    }
    const aD = kD.C.define({
        map: (DD, JD) => DD.map((DD => DD.map(JD)))
      }),
      RD = kD.G.define({
        create: () => TD.start(),
        update: (DD, JD) => DD.update(JD),
        provide: DD => [sD.cb.from(DD, (DD => DD.tooltip)), sD.h.contentAttributes.from(DD, (DD => DD.attrs))]
      });

    function HD(DD, JD) {
      const FD = JD.completion.apply || JD.completion.label;
      let kD = DD.state.field(RD).active.find((DD => DD.source == JD.source));
      return kD instanceof ND && ("string" == typeof FD ? DD.dispatch({
        ...yD(DD.state, FD, kD.from, kD.to),
        annotations: eD.of(JD.completion)
      }) : FD(DD, JD.completion, kD.from, kD.to), !0)
    }
    const oD = ZD(RD, HD);

    function gD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
      return FD => {
        let kD = FD.state.field(RD, !1);
        if (!kD || !kD.open || kD.open.disabled || Date.now() - kD.open.timestamp < FD.state.facet(fD).interactionDelay) return !1;
        let UD, xD = 1;
        "page" == JD && (UD = (0, sD.C)(FD, kD.open.tooltip)) && (xD = Math.max(2, Math.floor(UD.dom.offsetHeight / UD.dom.querySelector("li").offsetHeight) - 1));
        let {
          length: dD
        } = kD.open.options, uD = kD.open.selected > -1 ? kD.open.selected + xD * (DD ? 1 : -1) : DD ? 0 : dD - 1;
        return uD < 0 ? uD = "page" == JD ? 0 : dD - 1 : uD >= dD && (uD = "page" == JD ? dD - 1 : 0), FD.dispatch({
          effects: ID.of(uD)
        }), !0
      }
    }
    const vD = DD => !!DD.state.field(RD, !1) && (DD.dispatch({
      effects: GD.of(!0)
    }), !0);
    class PD {
      constructor(DD, JD) {
        this.active = DD, this.context = JD, this.time = Date.now(), this.updates = [], this.done = void 0
      }
    }
    const lD = sD.m.fromClass(class {
        constructor(DD) {
          this.view = DD, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
          for (let JD of DD.state.field(RD).active) JD.isPending && this.startQuery(JD)
        }
        update(DD) {
          let JD = DD.state.field(RD),
            FD = DD.state.facet(fD);
          if (!DD.selectionSet && !DD.docChanged && DD.startState.field(RD) == JD) return;
          let kD = DD.transactions.some((DD => {
            let JD = YD(DD, FD);
            return 8 & JD || (DD.selection || DD.docChanged) && !(3 & JD)
          }));
          for (let dD = 0; dD < this.running.length; dD++) {
            let JD = this.running[dD];
            if (kD || JD.context.abortOnDocChange && DD.docChanged || JD.updates.length + DD.transactions.length > 50 && Date.now() - JD.time > 1e3) {
              for (let DD of JD.context.abortListeners) try {
                DD()
              } catch (xD) {
                (0, sD.R)(this.view.state, xD)
              }
              JD.context.abortListeners = null, this.running.splice(dD--, 1)
            } else JD.updates.push(...DD.transactions)
          }
          this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), DD.transactions.some((DD => DD.effects.some((DD => DD.is(GD))))) && (this.pendingStart = !0);
          let UD = this.pendingStart ? 50 : FD.activateOnTypingDelay;
          if (this.debounceUpdate = JD.active.some((DD => DD.isPending && !this.running.some((JD => JD.active.source == DD.source)))) ? setTimeout((() => this.startUpdate()), UD) : -1, 0 != this.composing)
            for (let sD of DD.transactions) sD.isUserEvent("input.type") ? this.composing = 2 : 2 == this.composing && sD.selection && (this.composing = 3)
        }
        startUpdate() {
          this.debounceUpdate = -1, this.pendingStart = !1;
          let {
            state: DD
          } = this.view, JD = DD.field(RD);
          for (let FD of JD.active) FD.isPending && !this.running.some((DD => DD.active.source == FD.source)) && this.startQuery(FD);
          this.running.length && JD.open && JD.open.disabled && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(fD).updateSyncTime))
        }
        startQuery(DD) {
          let {
            state: JD
          } = this.view, FD = jD(JD), kD = new xD(JD, FD, DD.explicit, this.view), UD = new PD(DD, kD);
          this.running.push(UD), Promise.resolve(DD.source(kD)).then((DD => {
            UD.context.aborted || (UD.done = DD || null, this.scheduleAccept())
          }), (DD => {
            this.view.dispatch({
              effects: BD.of(null)
            }), (0, sD.R)(this.view.state, DD)
          }))
        }
        scheduleAccept() {
          this.running.every((DD => void 0 !== DD.done)) ? this.accept() : this.debounceAccept < 0 && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(fD).updateSyncTime))
        }
        accept() {
          var DD;
          this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
          let JD = [],
            FD = this.view.state.facet(fD),
            kD = this.view.state.field(RD);
          for (let sD = 0; sD < this.running.length; sD++) {
            let UD = this.running[sD];
            if (void 0 === UD.done) continue;
            if (this.running.splice(sD--, 1), UD.done) {
              let kD = jD(UD.updates.length ? UD.updates[0].startState : this.view.state),
                sD = Math.min(kD, UD.done.from + (UD.active.explicit ? 0 : 1)),
                xD = new ND(UD.active.source, UD.active.explicit, sD, UD.done, UD.done.from, null !== (DD = UD.done.to) && void 0 !== DD ? DD : kD);
              for (let DD of UD.updates) xD = xD.update(DD, FD);
              if (xD.hasResult()) {
                JD.push(xD);
                continue
              }
            }
            let xD = kD.active.find((DD => DD.source == UD.active.source));
            if (xD && xD.isPending)
              if (null == UD.done) {
                let DD = new MD(UD.active.source, 0);
                for (let JD of UD.updates) DD = DD.update(JD, FD);
                DD.isPending || JD.push(DD)
              } else this.startQuery(xD)
          }(JD.length || kD.open && kD.open.disabled) && this.view.dispatch({
            effects: aD.of(JD)
          })
        }
      }, {
        eventHandlers: {
          blur(DD) {
            let JD = this.view.state.field(RD, !1);
            if (JD && JD.tooltip && this.view.state.facet(fD).closeOnBlur) {
              let FD = JD.open && (0, sD.C)(this.view, JD.open.tooltip);
              FD && FD.dom.contains(DD.relatedTarget) || setTimeout((() => this.view.dispatch({
                effects: BD.of(null)
              })), 10)
            }
          },
          compositionstart() {
            this.composing = 1
          },
          compositionend() {
            3 == this.composing && setTimeout((() => this.view.dispatch({
              effects: GD.of(!1)
            })), 20), this.composing = 0
          }
        }
      }),
      OD = "object" == typeof navigator && /Win/.test(navigator.platform),
      QD = kD.s.highest(sD.h.domEventHandlers({
        keydown(DD, JD) {
          let FD = JD.state.field(RD, !1);
          if (!FD || !FD.open || FD.open.disabled || FD.open.selected < 0 || DD.key.length > 1 || DD.ctrlKey && (!OD || !DD.altKey) || DD.metaKey) return !1;
          let kD = FD.open.options[FD.open.selected],
            sD = FD.active.find((DD => DD.source == kD.source)),
            UD = kD.completion.commitCharacters || sD.result.commitCharacters;
          return UD && UD.indexOf(DD.key) > -1 && HD(JD, kD), !1
        }
      })),
      XD = sD.h.baseTheme({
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
    class wD {
      constructor(DD, JD, FD, kD) {
        this.field = DD, this.line = JD, this.from = FD, this.to = kD
      }
    }
    class WD {
      constructor(DD, JD, FD) {
        this.field = DD, this.from = JD, this.to = FD
      }
      map(DD) {
        let JD = DD.mapPos(this.from, -1, kD.r.TrackDel),
          FD = DD.mapPos(this.to, 1, kD.r.TrackDel);
        return null == JD || null == FD ? null : new WD(this.field, JD, FD)
      }
    }
    class AD {
      constructor(DD, JD) {
        this.lines = DD, this.fieldPositions = JD
      }
      instantiate(DD, JD) {
        let FD = [],
          kD = [JD],
          sD = DD.doc.lineAt(JD),
          xD = /^\s*/.exec(sD.text)[0];
        for (let uD of this.lines) {
          if (FD.length) {
            let FD = xD,
              sD = /^\t*/.exec(uD)[0].length;
            for (let JD = 0; JD < sD; JD++) FD += DD.facet(UD.db);
            kD.push(JD + FD.length - sD), uD = FD + uD.slice(sD)
          }
          FD.push(uD), JD += uD.length + 1
        }
        let dD = this.fieldPositions.map((DD => new WD(DD.field, kD[DD.line] + DD.from, kD[DD.line] + DD.to)));
        return {
          text: FD,
          xt: dD
        }
      }
      static parse(DD) {
        let JD, FD = [],
          kD = [],
          sD = [];
        for (let UD of DD.split(/\r\n?|\n/)) {
          for (; JD = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(UD);) {
            let DD = JD[1] ? +JD[1] : null,
              xD = JD[2] || JD[3] || "",
              dD = -1,
              uD = xD.replace(/\\[{}]/g, (DD => DD[1]));
            for (let JD = 0; JD < FD.length; JD++)(null != DD ? FD[JD].seq == DD : uD && FD[JD].name == uD) && (dD = JD);
            if (dD < 0) {
              let JD = 0;
              for (; JD < FD.length && (null == DD || null != FD[JD].seq && FD[JD].seq < DD);) JD++;
              FD.splice(JD, 0, {
                seq: DD,
                name: uD
              }), dD = JD;
              for (let DD of sD) DD.field >= dD && DD.field++
            }
            for (let FD of sD)
              if (FD.line == kD.length && FD.from > JD.index) {
                let DD = JD[2] ? 3 + (JD[1] || "").length : 2;
                FD.from -= DD, FD.to -= DD
              } sD.push(new wD(dD, kD.length, JD.index, JD.index + uD.length)), UD = UD.slice(0, JD.index) + xD + UD.slice(JD.index + JD[0].length)
          }
          UD = UD.replace(/\\([{}])/g, ((DD, JD, FD) => {
            for (let UD of sD) UD.line == kD.length && UD.from > FD && (UD.from--, UD.to--);
            return JD
          })), kD.push(UD)
        }
        return new AD(kD, sD)
      }
    }
    let DJ = sD.d.widget({
        widget: new class extends sD.n {
          toDOM() {
            let DD = document.createElement("span");
            return DD.className = "cm-snippetFieldPosition", DD
          }
          ignoreEvent() {
            return !1
          }
        }
      }),
      JJ = sD.d.mark({
        class: "cm-snippetField"
      });
    class FJ {
      constructor(DD, JD) {
        this.xt = DD, this.active = JD, this.deco = sD.d.set(DD.map((DD => (DD.from == DD.to ? DJ : JJ).range(DD.from, DD.to))), !0)
      }
      map(DD) {
        let JD = [];
        for (let FD of this.xt) {
          let kD = FD.map(DD);
          if (!kD) return null;
          JD.push(kD)
        }
        return new FJ(JD, this.active)
      }
      selectionInsideField(DD) {
        return DD.xt.every((DD => this.xt.some((JD => JD.field == this.active && JD.from <= DD.from && JD.to >= DD.to))))
      }
    }
    const kJ = kD.C.define({
        map: (DD, JD) => DD && DD.map(JD)
      }),
      sJ = kD.C.define(),
      UJ = kD.G.define({
        create: () => null,
        update(DD, JD) {
          for (let FD of JD.effects) {
            if (FD.is(kJ)) return FD.value;
            if (FD.is(sJ) && DD) return new FJ(DD.xt, FD.value)
          }
          return DD && JD.docChanged && (DD = DD.map(JD.changes)), DD && JD.selection && !DD.selectionInsideField(JD.selection) && (DD = null), DD
        },
        provide: DD => sD.h.wD.from(DD, (DD => DD ? DD.deco : sD.d.none))
      });

    function xJ(DD, JD) {
      return kD.j.create(DD.filter((DD => DD.field == JD)).map((DD => kD.j.range(DD.from, DD.to))))
    }

    function dJ(DD) {
      let JD = AD.parse(DD);
      return (DD, FD, sD, UD) => {
        let {
          text: xD,
          xt: dD
        } = JD.instantiate(DD.state, sD), {
          main: uD
        } = DD.state.selection, pD = {
          changes: {
            from: sD,
            to: UD == uD.from ? uD.to : UD,
            insert: kD.I.of(xD)
          },
          scrollIntoView: !0,
          annotations: FD ? [eD.of(FD), kD.J.userEvent.of("input.complete")] : void 0
        };
        if (dD.length && (pD.selection = xJ(dD, 0)), dD.some((DD => DD.field > 0))) {
          let JD = new FJ(dD, 0),
            FD = pD.effects = [kJ.of(JD)];
          void 0 === DD.state.field(UJ, !1) && FD.push(kD.C.appendConfig.of([UJ, jJ, eJ, XD]))
        }
        DD.dispatch(DD.state.update(pD))
      }
    }

    function uJ(DD) {
      return JD => {
        let {
          state: FD,
          dispatch: kD
        } = JD, sD = FD.field(UJ, !1);
        if (!sD || DD < 0 && 0 == sD.active) return !1;
        let UD = sD.active + DD,
          xD = DD > 0 && !sD.xt.some((JD => JD.field == UD + DD));
        return kD(FD.update({
          selection: xJ(sD.xt, UD),
          effects: kJ.of(xD ? null : new FJ(sD.xt, UD)),
          scrollIntoView: !0
        })), !0
      }
    }
    const pJ = [{
        key: "Tab",
        run: uJ(1),
        shift: uJ(-1)
      }, {
        key: "Escape",
        run: DD => {
          let {
            state: JD,
            dispatch: FD
          } = DD;
          return !!JD.field(UJ, !1) && (FD(JD.update({
            effects: kJ.of(null)
          })), !0)
        }
      }],
      zJ = kD.o.define({
        combine: DD => DD.length ? DD[0] : pJ
      }),
      jJ = kD.s.highest(sD.N.compute([zJ], (DD => DD.facet(zJ))));

    function tJ(DD, JD) {
      return {
        ...JD,
        apply: dJ(DD)
      }
    }
    const eJ = sD.h.domEventHandlers({
      mousedown(DD, JD) {
        let FD, kD = JD.state.field(UJ, !1);
        if (!kD || null == (FD = JD.posAtCoords({
            x: DD.clientX,
            y: DD.clientY
          }))) return !1;
        let sD = kD.xt.find((DD => DD.from <= FD && DD.to >= FD));
        return !(!sD || sD.field == kD.active) && (JD.dispatch({
          selection: xJ(kD.xt, sD.field),
          effects: kJ.of(kD.xt.some((DD => DD.field > sD.field)) ? new FJ(kD.xt, sD.field) : null),
          scrollIntoView: !0
        }), !0)
      }
    });
    const yJ = {
        brackets: ["(", "[", "{", "'", '"'],
        before: ")]}:;>",
        stringPrefixes: []
      },
      hJ = kD.C.define({
        map(DD, JD) {
          let FD = JD.mapPos(DD, -1, kD.r.TrackAfter);
          return null == FD ? void 0 : FD
        }
      }),
      rJ = new class extends kD.z {};
    rJ.startSide = 1, rJ.endSide = -1;
    const GJ = kD.G.define({
      create: () => kD.w.empty,
      update(DD, JD) {
        if (DD = DD.map(JD.changes), JD.selection) {
          let FD = JD.state.doc.lineAt(JD.selection.main.head);
          DD = DD.update({
            filter: DD => DD >= FD.from && DD <= FD.to
          })
        }
        for (let FD of JD.effects) FD.is(hJ) && (DD = DD.update({
          add: [rJ.range(FD.value, FD.value + 1)]
        }));
        return DD
      }
    });

    function BJ() {
      return [qJ, GJ]
    }
    const LJ = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";

    function SJ(DD) {
      for (let JD = 0; JD < 16; JD += 2)
        if (LJ.charCodeAt(JD) == DD) return LJ.charAt(JD + 1);
      return (0, kD._)(DD < 128 ? DD : DD + 1)
    }

    function fJ(DD, JD) {
      return DD.languageDataAt("closeBrackets", JD)[0] || yJ
    }
    const nJ = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      qJ = sD.h.inputHandler.of(((DD, JD, FD, sD) => {
        if ((nJ ? DD.composing : DD.compositionStarted) || DD.state.readOnly) return !1;
        let UD = DD.state.selection.main;
        if (sD.length > 2 || 2 == sD.length && 1 == (0, kD.O)((0, kD.M)(sD, 0)) || JD != UD.from || FD != UD.to) return !1;
        let xD = function(DD, JD) {
          let FD = fJ(DD, DD.selection.main.head),
            sD = FD.brackets || yJ.brackets;
          for (let UD of sD) {
            let xD = SJ((0, kD.M)(UD, 0));
            if (JD == UD) return xD == UD ? bJ(DD, UD, sD.indexOf(UD + UD + UD) > -1, FD) : ZJ(DD, UD, xD, FD.before || yJ.before);
            if (JD == xD && cJ(DD, DD.selection.main.from)) return VJ(DD, UD, xD)
          }
          return null
        }(DD.state, sD);
        return !!xD && (DD.dispatch(xD), !0)
      })),
      IJ = [{
        key: "Backspace",
        run: DD => {
          let {
            state: JD,
            dispatch: FD
          } = DD;
          if (JD.readOnly) return !1;
          let sD = fJ(JD, JD.selection.main.head).brackets || yJ.brackets,
            UD = null,
            xD = JD.changeByRange((DD => {
              if (DD.empty) {
                let FD = function(DD, JD) {
                  let FD = DD.sliceString(JD - 2, JD);
                  return (0, kD.O)((0, kD.M)(FD, 0)) == FD.length ? FD : FD.slice(1)
                }(JD.doc, DD.head);
                for (let UD of sD)
                  if (UD == FD && CJ(JD.doc, DD.head) == SJ((0, kD.M)(UD, 0))) return {
                    changes: {
                      from: DD.head - UD.length,
                      to: DD.head + UD.length
                    },
                    range: kD.j.cursor(DD.head - UD.length)
                  }
              }
              return {
                range: UD = DD
              }
            }));
          return UD || FD(JD.update(xD, {
            scrollIntoView: !0,
            userEvent: "delete.backward"
          })), !UD
        }
      }];

    function cJ(DD, JD) {
      let FD = !1;
      return DD.field(GJ).between(0, DD.doc.length, (DD => {
        DD == JD && (FD = !0)
      })), FD
    }

    function CJ(DD, JD) {
      let FD = DD.sliceString(JD, JD + 2);
      return FD.slice(0, (0, kD.O)((0, kD.M)(FD, 0)))
    }

    function ZJ(DD, JD, FD, sD) {
      let UD = null,
        xD = DD.changeByRange((xD => {
          if (!xD.empty) return {
            changes: [{
              insert: JD,
              from: xD.from
            }, {
              insert: FD,
              from: xD.to
            }],
            effects: hJ.of(xD.to + JD.length),
            range: kD.j.range(xD.anchor + JD.length, xD.head + JD.length)
          };
          let dD = CJ(DD.doc, xD.head);
          return !dD || /\s/.test(dD) || sD.indexOf(dD) > -1 ? {
            changes: {
              insert: JD + FD,
              from: xD.head
            },
            effects: hJ.of(xD.head + JD.length),
            range: kD.j.cursor(xD.head + JD.length)
          } : {
            range: UD = xD
          }
        }));
      return UD ? null : DD.update(xD, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function VJ(DD, JD, FD) {
      let sD = null,
        UD = DD.changeByRange((JD => JD.empty && CJ(DD.doc, JD.head) == FD ? {
          changes: {
            from: JD.head,
            to: JD.head + FD.length,
            insert: FD
          },
          range: kD.j.cursor(JD.head + FD.length)
        } : sD = {
          range: JD
        }));
      return sD ? null : DD.update(UD, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function bJ(DD, JD, FD, sD) {
      let xD = sD.stringPrefixes || yJ.stringPrefixes,
        dD = null,
        uD = DD.changeByRange((sD => {
          if (!sD.empty) return {
            changes: [{
              insert: JD,
              from: sD.from
            }, {
              insert: JD,
              from: sD.to
            }],
            effects: hJ.of(sD.to + JD.length),
            range: kD.j.range(sD.anchor + JD.length, sD.head + JD.length)
          };
          let uD, pD = sD.head,
            zD = CJ(DD.doc, pD);
          if (zD == JD) {
            if (TJ(DD, pD)) return {
              changes: {
                insert: JD + JD,
                from: pD
              },
              effects: hJ.of(pD + JD.length),
              range: kD.j.cursor(pD + JD.length)
            };
            if (cJ(DD, pD)) {
              let sD = FD && DD.sliceDoc(pD, pD + 3 * JD.length) == JD + JD + JD ? JD + JD + JD : JD;
              return {
                changes: {
                  from: pD,
                  to: pD + sD.length,
                  insert: sD
                },
                range: kD.j.cursor(pD + sD.length)
              }
            }
          } else {
            if (FD && DD.sliceDoc(pD - 2 * JD.length, pD) == JD + JD && (uD = iJ(DD, pD - 2 * JD.length, xD)) > -1 && TJ(DD, uD)) return {
              changes: {
                insert: JD + JD + JD + JD,
                from: pD
              },
              effects: hJ.of(pD + JD.length),
              range: kD.j.cursor(pD + JD.length)
            };
            if (DD.charCategorizer(pD)(zD) != kD.i.Word && iJ(DD, pD, xD) > -1 && ! function(DD, JD, FD, kD) {
                let sD = (0, UD.tb)(DD).resolveInner(JD, -1),
                  xD = kD.reduce(((DD, JD) => Math.max(DD, JD.length)), 0);
                for (let UD = 0; UD < 5; UD++) {
                  let UD = DD.sliceDoc(sD.from, Math.min(sD.to, sD.from + FD.length + xD)),
                    dD = UD.indexOf(FD);
                  if (!dD || dD > -1 && kD.indexOf(UD.slice(0, dD)) > -1) {
                    let JD = sD.firstChild;
                    for (; JD && JD.from == sD.from && JD.to - JD.from > FD.length + dD;) {
                      if (DD.sliceDoc(JD.to - FD.length, JD.to) == FD) return !1;
                      JD = JD.firstChild
                    }
                    return !0
                  }
                  let uD = sD.to == JD && sD.parent;
                  if (!uD) break;
                  sD = uD
                }
                return !1
              }(DD, pD, JD, xD)) return {
              changes: {
                insert: JD + JD,
                from: pD
              },
              effects: hJ.of(pD + JD.length),
              range: kD.j.cursor(pD + JD.length)
            }
          }
          return {
            range: dD = sD
          }
        }));
      return dD ? null : DD.update(uD, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function TJ(DD, JD) {
      let FD = (0, UD.tb)(DD).resolveInner(JD + 1);
      return FD.parent && FD.from == JD
    }

    function iJ(DD, JD, FD) {
      let sD = DD.charCategorizer(JD);
      if (sD(DD.sliceDoc(JD - 1, JD)) != kD.i.Word) return JD;
      for (let UD of FD) {
        let FD = JD - UD.length;
        if (DD.sliceDoc(FD, JD) == UD && sD(DD.sliceDoc(FD - 1, FD)) != kD.i.Word) return FD
      }
      return -1
    }

    function mJ() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [QD, RD, fD.of(DD), lD, EJ, XD]
    }
    const KJ = [{
        key: "Ctrl-Space",
        run: vD
      }, {
        mac: "Alt-`",
        run: vD
      }, {
        mac: "Alt-i",
        run: vD
      }, {
        key: "Escape",
        run: DD => {
          let JD = DD.state.field(RD, !1);
          return !(!JD || !JD.active.some((DD => 0 != DD.state))) && (DD.dispatch({
            effects: BD.of(null)
          }), !0)
        }
      }, {
        key: "ArrowDown",
        run: gD(!0)
      }, {
        key: "ArrowUp",
        run: gD(!1)
      }, {
        key: "PageDown",
        run: gD(!0, "page")
      }, {
        key: "PageUp",
        run: gD(!1, "page")
      }, {
        key: "Enter",
        run: DD => {
          let JD = DD.state.field(RD, !1);
          return !(DD.state.readOnly || !JD || !JD.open || JD.open.selected < 0 || JD.open.disabled || Date.now() - JD.open.timestamp < DD.state.facet(fD).interactionDelay) && HD(DD, JD.open.options[JD.open.selected])
        }
      }],
      EJ = kD.s.highest(sD.N.computeN([fD], (DD => DD.facet(fD).defaultKeymap ? [KJ] : [])))
  },
  55589: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => pD,
      f: () => tD,
      i: () => zD,
      k: () => jD
    });
    var kD = FD(55429);
    class sD {
      constructor(DD, JD, FD, kD) {
        this.origin = DD, this.changes = JD, this.effects = FD, this.clientID = kD
      }
    }
    class UD {
      constructor(DD, JD) {
        this.version = DD, this.unconfirmed = JD
      }
    }
    const xD = kD.o.define({
        combine(DD) {
          let JD = (0, kD.P)(DD, {
            startVersion: 0,
            clientID: null,
            sharedEffects: () => []
          }, {
            generatedID: DD => DD
          });
          return null == JD.clientID && (JD.clientID = DD.length && DD[0].generatedID || ""), JD
        }
      }),
      dD = kD.d.define(),
      uD = kD.G.define({
        create: DD => new UD(DD.facet(xD).startVersion, []),
        update(DD, JD) {
          let FD = JD.annotation(dD);
          if (FD) return FD;
          let {
            sharedEffects: kD,
            clientID: uD
          } = JD.startState.facet(xD), pD = kD(JD);
          return pD.length || !JD.changes.empty ? new UD(DD.version, DD.unconfirmed.concat(new sD(JD, JD.changes, pD, uD))) : DD
        }
      });

    function pD() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [uD, xD.of(Object.assign({
        generatedID: Math.floor(1e9 * Math.random()).toString(36)
      }, DD))]
    }

    function zD(DD, JD) {
      let {
        version: FD,
        unconfirmed: pD
      } = DD.field(uD), {
        clientID: zD
      } = DD.facet(xD);
      FD += JD.length;
      let jD = [],
        tD = null,
        eD = 0;
      for (let sD of JD) {
        let DD = eD < pD.length ? pD[eD] : null;
        DD && DD.clientID == sD.clientID ? (tD && (tD = tD.map(DD.changes, !0)), jD = kD.C.mapEffects(jD, sD.changes), eD++) : (jD = kD.C.mapEffects(jD, sD.changes), sD.effects && (jD = jD.concat(sD.effects)), tD = tD ? tD.compose(sD.changes) : sD.changes)
      }
      if (eD && (pD = pD.slice(eD)), pD.length && (tD && (pD = pD.map((DD => {
          let JD = DD.changes.map(tD);
          return tD = tD.map(DD.changes, !0), new sD(DD.origin, JD, kD.C.mapEffects(DD.effects, tD), zD)
        }))), jD.length)) {
        let DD = pD.reduce(((DD, JD) => DD.compose(JD.changes)), kD.ChangeSet.empty(pD[0].changes.length));
        jD = kD.C.mapEffects(jD, DD)
      }
      return tD ? DD.update({
        changes: tD,
        effects: jD,
        annotations: [kD.J.addToHistory.of(!1), kD.J.remote.of(!0), dD.of(new UD(FD, pD))],
        filter: !1
      }) : DD.update({
        annotations: [dD.of(new UD(FD, pD))]
      })
    }

    function jD(DD) {
      return DD.field(uD).unconfirmed
    }

    function tD(DD) {
      return DD.field(uD).version
    }
  },
  55479: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => hJ
    });
    var kD = FD(55467);
    class sD {
      constructor(DD, JD, FD, kD, sD, UD, xD, dD, uD) {
        let pD = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          zD = arguments.length > 10 ? arguments[10] : void 0;
        this.p = DD, this.stack = JD, this.state = FD, this.reducePos = kD, this.pos = sD, this.score = UD, this.buffer = xD, this.bufferBase = dD, this.curContext = uD, this.lookAhead = pD, this.parent = zD
      }
      toString() {
        return `[${this.stack.filter(((DD,JD)=>JD%3==0)).concat(this.state)}]@${this.pos}${this.score?"!"+this.score:""}`
      }
      static start(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          kD = DD.parser.context;
        return new sD(DD, [], JD, FD, FD, 0, [], 0, kD ? new UD(kD, kD.start) : null, 0, null)
      }
      get context() {
        return this.curContext ? this.curContext.context : null
      }
      pushState(DD, JD) {
        this.stack.push(this.state, JD, this.bufferBase + this.buffer.length), this.state = DD
      }
      reduce(DD) {
        var JD;
        let FD = DD >> 19,
          kD = 65535 & DD,
          {
            parser: sD
          } = this.p,
          UD = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos),
          xD = sD.dynamicPrecedence(kD);
        if (xD && (this.score += xD), 0 == FD) return this.pushState(sD.getGoto(this.state, kD, !0), this.reducePos), kD < sD.minRepeatTerm && this.storeNode(kD, this.reducePos, this.reducePos, UD ? 8 : 4, !0), void this.reduceContext(kD, this.reducePos);
        let dD = this.stack.length - 3 * (FD - 1) - (262144 & DD ? 6 : 0),
          uD = dD ? this.stack[dD - 2] : this.p.xt[0].from,
          pD = this.reducePos - uD;
        pD >= 2e3 && !(null === (JD = this.p.parser.nodeSet.types[kD]) || void 0 === JD ? void 0 : JD.isAnonymous) && (uD == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = pD) : this.p.lastBigReductionSize < pD && (this.p.bigReductionCount = 1, this.p.lastBigReductionStart = uD, this.p.lastBigReductionSize = pD));
        let zD = dD ? this.stack[dD - 1] : 0,
          jD = this.bufferBase + this.buffer.length - zD;
        if (kD < sD.minRepeatTerm || 131072 & DD) {
          let DD = sD.stateFlag(this.state, 1) ? this.pos : this.reducePos;
          this.storeNode(kD, uD, DD, jD + 4, !0)
        }
        if (262144 & DD) this.state = this.stack[dD];
        else {
          let DD = this.stack[dD - 3];
          this.state = sD.getGoto(DD, kD, !0)
        }
        for (; this.stack.length > dD;) this.stack.pop();
        this.reduceContext(kD, uD)
      }
      storeNode(DD, JD, FD) {
        let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
          sD = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (0 == DD && (!this.stack.length || this.stack[this.stack.length - 1] < this.buffer.length + this.bufferBase)) {
          let DD = this,
            kD = this.buffer.length;
          if (0 == kD && DD.parent && (kD = DD.bufferBase - DD.parent.bufferBase, DD = DD.parent), kD > 0 && 0 == DD.buffer[kD - 4] && DD.buffer[kD - 1] > -1) {
            if (JD == FD) return;
            if (DD.buffer[kD - 2] >= JD) return void(DD.buffer[kD - 2] = FD)
          }
        }
        if (sD && this.pos != FD) {
          let sD = this.buffer.length;
          if (sD > 0 && (0 != this.buffer[sD - 4] || this.buffer[sD - 1] < 0)) {
            let DD = !1;
            for (let JD = sD; JD > 0 && this.buffer[JD - 2] > FD; JD -= 4)
              if (this.buffer[JD - 1] >= 0) {
                DD = !0;
                break
              } if (DD)
              for (; sD > 0 && this.buffer[sD - 2] > FD;) this.buffer[sD] = this.buffer[sD - 4], this.buffer[sD + 1] = this.buffer[sD - 3], this.buffer[sD + 2] = this.buffer[sD - 2], this.buffer[sD + 3] = this.buffer[sD - 1], sD -= 4, kD > 4 && (kD -= 4)
          }
          this.buffer[sD] = DD, this.buffer[sD + 1] = JD, this.buffer[sD + 2] = FD, this.buffer[sD + 3] = kD
        } else this.buffer.push(DD, JD, FD, kD)
      }
      shift(DD, JD, FD, kD) {
        if (131072 & DD) this.pushState(65535 & DD, this.pos);
        else if (0 == (262144 & DD)) {
          let sD = DD,
            {
              parser: UD
            } = this.p;
          this.pos = kD;
          let xD = UD.stateFlag(sD, 1);
          !xD && (kD > FD || JD <= UD.maxNode) && (this.reducePos = kD), this.pushState(sD, xD ? FD : Math.min(FD, this.reducePos)), this.shiftContext(JD, FD), JD <= UD.maxNode && this.buffer.push(JD, FD, kD, 4)
        } else this.pos = kD, this.shiftContext(JD, FD), JD <= this.p.parser.maxNode && this.buffer.push(JD, FD, kD, 4)
      }
      apply(DD, JD, FD, kD) {
        65536 & DD ? this.reduce(DD) : this.shift(DD, JD, FD, kD)
      }
      useNode(DD, JD) {
        let FD = this.p.reused.length - 1;
        (FD < 0 || this.p.reused[FD] != DD) && (this.p.reused.push(DD), FD++);
        let kD = this.pos;
        this.reducePos = this.pos = kD + DD.length, this.pushState(JD, kD), this.buffer.push(FD, kD, this.reducePos, -1), this.curContext && this.updateContext(this.curContext.tracker.reuse(this.curContext.context, DD, this, this.p.stream.reset(this.pos - DD.length)))
      }
      split() {
        let DD = this,
          JD = DD.buffer.length;
        for (; JD > 0 && DD.buffer[JD - 2] > DD.reducePos;) JD -= 4;
        let FD = DD.buffer.slice(JD),
          kD = DD.bufferBase + JD;
        for (; DD && kD == DD.bufferBase;) DD = DD.parent;
        return new sD(this.p, this.stack.slice(), this.state, this.reducePos, this.pos, this.score, FD, kD, this.curContext, this.lookAhead, DD)
      }
      recoverByDelete(DD, JD) {
        let FD = DD <= this.p.parser.maxNode;
        FD && this.storeNode(DD, this.pos, JD, 4), this.storeNode(0, this.pos, JD, FD ? 8 : 4), this.pos = this.reducePos = JD, this.score -= 190
      }
      canShift(DD) {
        for (let JD = new xD(this);;) {
          let FD = this.p.parser.stateSlot(JD.state, 4) || this.p.parser.hasAction(JD.state, DD);
          if (0 == FD) return !1;
          if (0 == (65536 & FD)) return !0;
          JD.reduce(FD)
        }
      }
      recoverByInsert(DD) {
        if (this.stack.length >= 300) return [];
        let JD = this.p.parser.nextStates(this.state);
        if (JD.length > 8 || this.stack.length >= 120) {
          let FD = [];
          for (let kD, sD = 0; sD < JD.length; sD += 2)(kD = JD[sD + 1]) != this.state && this.p.parser.hasAction(kD, DD) && FD.push(JD[sD], kD);
          if (this.stack.length < 120)
            for (let DD = 0; FD.length < 8 && DD < JD.length; DD += 2) {
              let kD = JD[DD + 1];
              FD.some(((DD, JD) => 1 & JD && DD == kD)) || FD.push(JD[DD], kD)
            }
          JD = FD
        }
        let FD = [];
        for (let kD = 0; kD < JD.length && FD.length < 4; kD += 2) {
          let DD = JD[kD + 1];
          if (DD == this.state) continue;
          let sD = this.split();
          sD.pushState(DD, this.pos), sD.storeNode(0, sD.pos, sD.pos, 4, !0), sD.shiftContext(JD[kD], this.pos), sD.reducePos = this.pos, sD.score -= 200, FD.push(sD)
        }
        return FD
      }
      forceReduce() {
        let {
          parser: DD
        } = this.p, JD = DD.stateSlot(this.state, 5);
        if (0 == (65536 & JD)) return !1;
        if (!DD.validAction(this.state, JD)) {
          let FD = JD >> 19,
            kD = 65535 & JD,
            sD = this.stack.length - 3 * FD;
          if (sD < 0 || DD.getGoto(this.stack[sD], kD, !1) < 0) {
            let DD = this.findForcedReduction();
            if (null == DD) return !1;
            JD = DD
          }
          this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100
        }
        return this.reducePos = this.pos, this.reduce(JD), !0
      }
      findForcedReduction() {
        let {
          parser: DD
        } = this.p, JD = [], FD = (kD, sD) => {
          if (!JD.includes(kD)) return JD.push(kD), DD.allActions(kD, (JD => {
            if (393216 & JD);
            else if (65536 & JD) {
              let FD = (JD >> 19) - sD;
              if (FD > 1) {
                let kD = 65535 & JD,
                  sD = this.stack.length - 3 * FD;
                if (sD >= 0 && DD.getGoto(this.stack[sD], kD, !1) >= 0) return FD << 19 | 65536 | kD
              }
            } else {
              let DD = FD(JD, sD + 1);
              if (null != DD) return DD
            }
          }))
        };
        return FD(this.state, 0)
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
          parser: DD
        } = this.p;
        return 65535 == DD.data[DD.stateSlot(this.state, 1)] && !DD.stateSlot(this.state, 4)
      }
      restart() {
        this.storeNode(0, this.pos, this.pos, 4, !0), this.state = this.stack[0], this.stack.length = 0
      }
      sameState(DD) {
        if (this.state != DD.state || this.stack.length != DD.stack.length) return !1;
        for (let JD = 0; JD < this.stack.length; JD += 3)
          if (this.stack[JD] != DD.stack[JD]) return !1;
        return !0
      }
      get parser() {
        return this.p.parser
      }
      dialectEnabled(DD) {
        return this.p.parser.dialect.flags[DD]
      }
      shiftContext(DD, JD) {
        this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, DD, this, this.p.stream.reset(JD)))
      }
      reduceContext(DD, JD) {
        this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, DD, this, this.p.stream.reset(JD)))
      }
      emitContext() {
        let DD = this.buffer.length - 1;
        (DD < 0 || -3 != this.buffer[DD]) && this.buffer.push(this.curContext.hash, this.pos, this.pos, -3)
      }
      emitLookAhead() {
        let DD = this.buffer.length - 1;
        (DD < 0 || -4 != this.buffer[DD]) && this.buffer.push(this.lookAhead, this.pos, this.pos, -4)
      }
      updateContext(DD) {
        if (DD != this.curContext.context) {
          let JD = new UD(this.curContext.tracker, DD);
          JD.hash != this.curContext.hash && this.emitContext(), this.curContext = JD
        }
      }
      setLookAhead(DD) {
        return !(DD <= this.lookAhead) && (this.emitLookAhead(), this.lookAhead = DD, !0)
      }
      close() {
        this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead()
      }
    }
    class UD {
      constructor(DD, JD) {
        this.tracker = DD, this.context = JD, this.hash = DD.strict ? DD.hash(JD) : 0
      }
    }
    class xD {
      constructor(DD) {
        this.start = DD, this.state = DD.state, this.stack = DD.stack, this.base = this.stack.length
      }
      reduce(DD) {
        let JD = 65535 & DD,
          FD = DD >> 19;
        0 == FD ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= 3 * (FD - 1);
        let kD = this.start.p.parser.getGoto(this.stack[this.base - 3], JD, !0);
        this.state = kD
      }
    }
    class dD {
      constructor(DD, JD, FD) {
        this.stack = DD, this.pos = JD, this.index = FD, this.buffer = DD.buffer, 0 == this.index && this.maybeNext()
      }
      static create(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DD.bufferBase + DD.buffer.length;
        return new dD(DD, JD, JD - DD.bufferBase)
      }
      maybeNext() {
        let DD = this.stack.parent;
        null != DD && (this.index = this.stack.bufferBase - DD.bufferBase, this.stack = DD, this.buffer = DD.buffer)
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
        return new dD(this.stack, this.pos, this.index)
      }
    }

    function uD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uint16Array;
      if ("string" != typeof DD) return DD;
      let FD = null;
      for (let kD = 0, sD = 0; kD < DD.length;) {
        let UD = 0;
        for (;;) {
          let JD = DD.charCodeAt(kD++),
            FD = !1;
          if (126 == JD) {
            UD = 65535;
            break
          }
          JD >= 92 && JD--, JD >= 34 && JD--;
          let sD = JD - 32;
          if (sD >= 46 && (sD -= 46, FD = !0), UD += sD, FD) break;
          UD *= 46
        }
        FD ? FD[sD++] = UD : FD = new JD(UD)
      }
      return FD
    }
    class pD {
      constructor() {
        this.start = -1, this.value = -1, this.end = -1, this.extended = -1, this.lookAhead = 0, this.mask = 0, this.context = 0
      }
    }
    const zD = new pD;
    class jD {
      constructor(DD, JD) {
        this.input = DD, this.xt = JD, this.chunk = "", this.chunkOff = 0, this.chunk2 = "", this.chunk2Pos = 0, this.next = -1, this.token = zD, this.rangeIndex = 0, this.pos = this.chunkPos = JD[0].from, this.range = JD[0], this.end = JD[JD.length - 1].to, this.readNext()
      }
      resolveOffset(DD, JD) {
        let FD = this.range,
          kD = this.rangeIndex,
          sD = this.pos + DD;
        for (; sD < FD.from;) {
          if (!kD) return null;
          let DD = this.xt[--kD];
          sD -= FD.from - DD.to, FD = DD
        }
        for (; JD < 0 ? sD > FD.to : sD >= FD.to;) {
          if (kD == this.xt.length - 1) return null;
          let DD = this.xt[++kD];
          sD += DD.from - FD.to, FD = DD
        }
        return sD
      }
      clipPos(DD) {
        if (DD >= this.range.from && DD < this.range.to) return DD;
        for (let JD of this.xt)
          if (JD.to > DD) return Math.max(DD, JD.from);
        return this.end
      }
      peek(DD) {
        let JD, FD, kD = this.chunkOff + DD;
        if (kD >= 0 && kD < this.chunk.length) JD = this.pos + DD, FD = this.chunk.charCodeAt(kD);
        else {
          let kD = this.resolveOffset(DD, 1);
          if (null == kD) return -1;
          if (JD = kD, JD >= this.chunk2Pos && JD < this.chunk2Pos + this.chunk2.length) FD = this.chunk2.charCodeAt(JD - this.chunk2Pos);
          else {
            let DD = this.rangeIndex,
              kD = this.range;
            for (; kD.to <= JD;) kD = this.xt[++DD];
            this.chunk2 = this.input.chunk(this.chunk2Pos = JD), JD + this.chunk2.length > kD.to && (this.chunk2 = this.chunk2.slice(0, kD.to - JD)), FD = this.chunk2.charCodeAt(0)
          }
        }
        return JD >= this.token.lookAhead && (this.token.lookAhead = JD + 1), FD
      }
      acceptToken(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          FD = JD ? this.resolveOffset(JD, -1) : this.pos;
        if (null == FD || FD < this.token.start) throw new RangeError("Token end out of bounds");
        this.token.value = DD, this.token.end = FD
      }
      acceptTokenTo(DD, JD) {
        this.token.value = DD, this.token.end = JD
      }
      getChunk() {
        if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
          let {
            chunk: DD,
            chunkPos: JD
          } = this;
          this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = DD, this.chunk2Pos = JD, this.chunkOff = this.pos - this.chunkPos
        } else {
          this.chunk2 = this.chunk, this.chunk2Pos = this.chunkPos;
          let DD = this.input.chunk(this.pos),
            JD = this.pos + DD.length;
          this.chunk = JD > this.range.to ? DD.slice(0, this.range.to - this.pos) : DD, this.chunkPos = this.pos, this.chunkOff = 0
        }
      }
      readNext() {
        return this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? this.next = -1 : this.next = this.chunk.charCodeAt(this.chunkOff)
      }
      advance() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        for (this.chunkOff += DD; this.pos + DD >= this.range.to;) {
          if (this.rangeIndex == this.xt.length - 1) return this.setDone();
          DD -= this.range.to - this.pos, this.range = this.xt[++this.rangeIndex], this.pos = this.range.from
        }
        return this.pos += DD, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext()
      }
      setDone() {
        return this.pos = this.chunkPos = this.end, this.range = this.xt[this.rangeIndex = this.xt.length - 1], this.chunk = "", this.next = -1
      }
      reset(DD, JD) {
        if (JD ? (this.token = JD, JD.start = DD, JD.lookAhead = DD + 1, JD.value = JD.extended = -1) : this.token = zD, this.pos != DD) {
          if (this.pos = DD, DD == this.end) return this.setDone(), this;
          for (; DD < this.range.from;) this.range = this.xt[--this.rangeIndex];
          for (; DD >= this.range.to;) this.range = this.xt[++this.rangeIndex];
          DD >= this.chunkPos && DD < this.chunkPos + this.chunk.length ? this.chunkOff = DD - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext()
        }
        return this
      }
      read(DD, JD) {
        if (DD >= this.chunkPos && JD <= this.chunkPos + this.chunk.length) return this.chunk.slice(DD - this.chunkPos, JD - this.chunkPos);
        if (DD >= this.chunk2Pos && JD <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(DD - this.chunk2Pos, JD - this.chunk2Pos);
        if (DD >= this.range.from && JD <= this.range.to) return this.input.read(DD, JD);
        let FD = "";
        for (let kD of this.xt) {
          if (kD.from >= JD) break;
          kD.to > DD && (FD += this.input.read(Math.max(kD.from, DD), Math.min(kD.to, JD)))
        }
        return FD
      }
    }
    class tD {
      constructor(DD, JD) {
        this.data = DD, this.id = JD
      }
      token(DD, JD) {
        let {
          parser: FD
        } = JD.p;
        hD(this.data, DD, JD, this.id, FD.data, FD.tokenPrecTable)
      }
    }
    tD.prototype.contextual = tD.prototype.fallback = tD.prototype.extend = !1;
    class eD {
      constructor(DD, JD, FD) {
        this.precTable = JD, this.elseToken = FD, this.data = "string" == typeof DD ? uD(DD) : DD
      }
      token(DD, JD) {
        let FD = DD.pos,
          kD = 0;
        for (;;) {
          let FD = DD.next < 0,
            sD = DD.resolveOffset(1, 1);
          if (hD(this.data, DD, JD, 0, this.data, this.precTable), DD.token.value > -1) break;
          if (null == this.elseToken) return;
          if (FD || kD++, null == sD) break;
          DD.reset(sD, DD.token)
        }
        kD && (DD.reset(FD, DD.token), DD.acceptToken(this.elseToken, kD))
      }
    }
    eD.prototype.contextual = tD.prototype.fallback = tD.prototype.extend = !1;
    class yD {
      constructor(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.token = DD, this.contextual = !!JD.contextual, this.fallback = !!JD.fallback, this.extend = !!JD.extend
      }
    }

    function hD(DD, JD, FD, kD, sD, UD) {
      let xD = 0,
        dD = 1 << kD,
        {
          dialect: uD
        } = FD.p.parser;
      DD: for (; 0 != (dD & DD[xD]);) {
        let FD = DD[xD + 1];
        for (let jD = xD + 3; jD < FD; jD += 2)
          if ((DD[jD + 1] & dD) > 0) {
            let FD = DD[jD];
            if (uD.allows(FD) && (-1 == JD.token.value || JD.token.value == FD || GD(FD, JD.token.value, sD, UD))) {
              JD.acceptToken(FD);
              break
            }
          } let kD = JD.next,
          pD = 0,
          zD = DD[xD + 2];
        if (!(JD.next < 0 && zD > pD && 65535 == DD[FD + 3 * zD - 3])) {
          for (; pD < zD;) {
            let sD = pD + zD >> 1,
              UD = FD + sD + (sD << 1),
              dD = DD[UD],
              uD = DD[UD + 1] || 65536;
            if (kD < dD) zD = sD;
            else {
              if (!(kD >= uD)) {
                xD = DD[UD + 2], JD.advance();
                continue DD
              }
              pD = sD + 1
            }
          }
          break
        }
        xD = DD[FD + 3 * zD - 1]
      }
    }

    function rD(DD, JD, FD) {
      for (let kD, sD = JD; 65535 != (kD = DD[sD]); sD++)
        if (kD == FD) return sD - JD;
      return -1
    }

    function GD(DD, JD, FD, kD) {
      let sD = rD(FD, kD, JD);
      return sD < 0 || rD(FD, kD, DD) < sD
    }
    const BD = "undefined" != typeof process && {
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
    let LD = null;

    function SD(DD, JD, FD) {
      let sD = DD.cursor(kD.f.IncludeAnonymous);
      for (sD.moveTo(JD);;)
        if (!(FD < 0 ? sD.childBefore(JD) : sD.childAfter(JD)))
          for (;;) {
            if ((FD < 0 ? sD.to < JD : sD.from > JD) && !sD.type.isError) return FD < 0 ? Math.max(0, Math.min(sD.to - 1, JD - 25)) : Math.min(DD.length, Math.max(sD.from + 1, JD + 25));
            if (FD < 0 ? sD.prevSibling() : sD.nextSibling()) break;
            if (!sD.parent()) return FD < 0 ? 0 : DD.length
          }
    }
    class fD {
      constructor(DD, JD) {
        this.fragments = DD, this.nodeSet = JD, this.i = 0, this.fragment = null, this.safeFrom = -1, this.safeTo = -1, this.trees = [], this.start = [], this.index = [], this.nextFragment()
      }
      nextFragment() {
        let DD = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
        if (DD) {
          for (this.safeFrom = DD.openStart ? SD(DD.tree, DD.from + DD.offset, 1) - DD.offset : DD.from, this.safeTo = DD.openEnd ? SD(DD.tree, DD.to + DD.offset, -1) - DD.offset : DD.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
          this.trees.push(DD.tree), this.start.push(-DD.offset), this.index.push(0), this.nextStart = this.safeFrom
        } else this.nextStart = 1e9
      }
      nodeAt(DD) {
        if (DD < this.nextStart) return null;
        for (; this.fragment && this.safeTo <= DD;) this.nextFragment();
        if (!this.fragment) return null;
        for (;;) {
          let JD = this.trees.length - 1;
          if (JD < 0) return this.nextFragment(), null;
          let FD = this.trees[JD],
            sD = this.index[JD];
          if (sD == FD.children.length) {
            this.trees.pop(), this.start.pop(), this.index.pop();
            continue
          }
          let UD = FD.children[sD],
            xD = this.start[JD] + FD.positions[sD];
          if (xD > DD) return this.nextStart = xD, null;
          if (UD instanceof kD.v) {
            if (xD == DD) {
              if (xD < this.safeFrom) return null;
              let DD = xD + UD.length;
              if (DD <= this.safeTo) {
                let JD = UD.prop(kD.h.lookAhead);
                if (!JD || DD + JD < this.fragment.to) return UD
              }
            }
            this.index[JD]++, xD + UD.length >= Math.max(this.safeFrom, DD) && (this.trees.push(UD), this.start.push(xD), this.index.push(0))
          } else this.index[JD]++, this.nextStart = xD + UD.length
        }
      }
    }
    class nD {
      constructor(DD, JD) {
        this.stream = JD, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = DD.tokenizers.map((DD => new pD))
      }
      getActions(DD) {
        let JD = 0,
          FD = null,
          {
            parser: kD
          } = DD.p,
          {
            tokenizers: sD
          } = kD,
          UD = kD.stateSlot(DD.state, 3),
          xD = DD.curContext ? DD.curContext.hash : 0,
          dD = 0;
        for (let uD = 0; uD < sD.length; uD++) {
          if (0 == (1 << uD & UD)) continue;
          let kD = sD[uD],
            pD = this.tokens[uD];
          if ((!FD || kD.fallback) && ((kD.contextual || pD.start != DD.pos || pD.mask != UD || pD.context != xD) && (this.updateCachedToken(pD, kD, DD), pD.mask = UD, pD.context = xD), pD.lookAhead > pD.end + 25 && (dD = Math.max(pD.lookAhead, dD)), 0 != pD.value)) {
            let sD = JD;
            if (pD.extended > -1 && (JD = this.addActions(DD, pD.extended, pD.end, JD)), JD = this.addActions(DD, pD.value, pD.end, JD), !kD.extend && (FD = pD, JD > sD)) break
          }
        }
        for (; this.actions.length > JD;) this.actions.pop();
        return dD && DD.setLookAhead(dD), FD || DD.pos != this.stream.end || (FD = new pD, FD.value = DD.p.parser.eofTerm, FD.start = FD.end = DD.pos, JD = this.addActions(DD, FD.value, FD.end, JD)), this.mainToken = FD, this.actions
      }
      getMainToken(DD) {
        if (this.mainToken) return this.mainToken;
        let JD = new pD,
          {
            pos: FD,
            p: kD
          } = DD;
        return JD.start = FD, JD.end = Math.min(FD + 1, kD.stream.end), JD.value = FD == kD.stream.end ? kD.parser.eofTerm : 0, JD
      }
      updateCachedToken(DD, JD, FD) {
        let kD = this.stream.clipPos(FD.pos);
        if (JD.token(this.stream.reset(kD, DD), FD), DD.value > -1) {
          let {
            parser: JD
          } = FD.p;
          for (let kD = 0; kD < JD.specialized.length; kD++)
            if (JD.specialized[kD] == DD.value) {
              let sD = JD.specializers[kD](this.stream.read(DD.start, DD.end), FD);
              if (sD >= 0 && FD.p.parser.dialect.allows(sD >> 1)) {
                0 == (1 & sD) ? DD.value = sD >> 1 : DD.extended = sD >> 1;
                break
              }
            }
        } else DD.value = 0, DD.end = this.stream.clipPos(kD + 1)
      }
      putAction(DD, JD, FD, kD) {
        for (let sD = 0; sD < kD; sD += 3)
          if (this.actions[sD] == DD) return kD;
        return this.actions[kD++] = DD, this.actions[kD++] = JD, this.actions[kD++] = FD, kD
      }
      addActions(DD, JD, FD, kD) {
        let {
          state: sD
        } = DD, {
          parser: UD
        } = DD.p, {
          data: xD
        } = UD;
        for (let dD = 0; dD < 2; dD++)
          for (let DD = UD.stateSlot(sD, dD ? 2 : 1);; DD += 3) {
            if (65535 == xD[DD]) {
              if (1 != xD[DD + 1]) {
                0 == kD && 2 == xD[DD + 1] && (kD = this.putAction(VD(xD, DD + 2), JD, FD, kD));
                break
              }
              DD = VD(xD, DD + 2)
            }
            xD[DD] == JD && (kD = this.putAction(VD(xD, DD + 1), JD, FD, kD))
          }
        return kD
      }
    }
    class qD {
      constructor(DD, JD, FD, kD) {
        this.parser = DD, this.input = JD, this.xt = kD, this.recovering = 0, this.nextStackID = 9812, this.minStackPos = 0, this.reused = [], this.stoppedAt = null, this.lastBigReductionStart = -1, this.lastBigReductionSize = 0, this.bigReductionCount = 0, this.stream = new jD(JD, kD), this.tokens = new nD(DD, this.stream), this.topTerm = DD.top[1];
        let {
          from: UD
        } = kD[0];
        this.stacks = [sD.start(this, DD.top[0], UD)], this.fragments = FD.length && this.stream.end - UD > 4 * DD.bufferLength ? new fD(FD, DD.nodeSet) : null
      }
      get parsedPos() {
        return this.minStackPos
      }
      advance() {
        let DD, JD, FD = this.stacks,
          kD = this.minStackPos,
          sD = this.stacks = [];
        if (this.bigReductionCount > 300 && 1 == FD.length) {
          let [DD] = FD;
          for (; DD.forceReduce() && DD.stack.length && DD.stack[DD.stack.length - 2] >= this.lastBigReductionStart;);
          this.bigReductionCount = this.lastBigReductionSize = 0
        }
        for (let UD = 0; UD < FD.length; UD++) {
          let xD = FD[UD];
          for (;;) {
            if (this.tokens.mainToken = null, xD.pos > kD) sD.push(xD);
            else {
              if (this.advanceStack(xD, sD, FD)) continue;
              {
                DD || (DD = [], JD = []), DD.push(xD);
                let FD = this.tokens.getMainToken(xD);
                JD.push(FD.value, FD.end)
              }
            }
            break
          }
        }
        if (!sD.length) {
          let JD = DD && function(DD) {
            let JD = null;
            for (let FD of DD) {
              let DD = FD.p.stoppedAt;
              (FD.pos == FD.p.stream.end || null != DD && FD.pos > DD) && FD.p.parser.stateFlag(FD.state, 2) && (!JD || JD.score < FD.score) && (JD = FD)
            }
            return JD
          }(DD);
          if (JD) return BD && console.log("Finish with " + this.stackID(JD)), this.stackToTree(JD);
          if (this.parser.strict) throw BD && DD && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), new SyntaxError("No parse at " + kD);
          this.recovering || (this.recovering = 5)
        }
        if (this.recovering && DD) {
          let FD = null != this.stoppedAt && DD[0].pos > this.stoppedAt ? DD[0] : this.runRecovery(DD, JD, sD);
          if (FD) return BD && console.log("Force-finish " + this.stackID(FD)), this.stackToTree(FD.forceAll())
        }
        if (this.recovering) {
          let DD = 1 == this.recovering ? 1 : 3 * this.recovering;
          if (sD.length > DD)
            for (sD.sort(((DD, JD) => JD.score - DD.score)); sD.length > DD;) sD.pop();
          sD.some((DD => DD.reducePos > kD)) && this.recovering--
        } else if (sD.length > 1) {
          DD: for (let DD = 0; DD < sD.length - 1; DD++) {
            let JD = sD[DD];
            for (let FD = DD + 1; FD < sD.length; FD++) {
              let kD = sD[FD];
              if (JD.sameState(kD) || JD.buffer.length > 500 && kD.buffer.length > 500) {
                if (!((JD.score - kD.score || JD.buffer.length - kD.buffer.length) > 0)) {
                  sD.splice(DD--, 1);
                  continue DD
                }
                sD.splice(FD--, 1)
              }
            }
          }
          sD.length > 12 && (sD.sort(((DD, JD) => JD.score - DD.score)), sD.splice(12, sD.length - 12))
        }
        this.minStackPos = sD[0].pos;
        for (let UD = 1; UD < sD.length; UD++) sD[UD].pos < this.minStackPos && (this.minStackPos = sD[UD].pos);
        return null
      }
      stopAt(DD) {
        if (null != this.stoppedAt && this.stoppedAt < DD) throw new RangeError("Can't move stoppedAt forward");
        this.stoppedAt = DD
      }
      advanceStack(DD, JD, FD) {
        let sD = DD.pos,
          {
            parser: UD
          } = this,
          xD = BD ? this.stackID(DD) + " -> " : "";
        if (null != this.stoppedAt && sD > this.stoppedAt) return DD.forceReduce() ? DD : null;
        if (this.fragments) {
          let JD = DD.curContext && DD.curContext.tracker.strict,
            FD = JD ? DD.curContext.hash : 0;
          for (let dD = this.fragments.nodeAt(sD); dD;) {
            let sD = this.parser.nodeSet.types[dD.type.id] == dD.type ? UD.getGoto(DD.state, dD.type.id) : -1;
            if (sD > -1 && dD.length && (!JD || (dD.prop(kD.h.contextHash) || 0) == FD)) return DD.useNode(dD, sD), BD && console.log(xD + this.stackID(DD) + ` (via reuse of ${UD.getName(dD.type.id)})`), !0;
            if (!(dD instanceof kD.v) || 0 == dD.children.length || dD.positions[0] > 0) break;
            let uD = dD.children[0];
            if (!(uD instanceof kD.v && 0 == dD.positions[0])) break;
            dD = uD
          }
        }
        let dD = UD.stateSlot(DD.state, 4);
        if (dD > 0) return DD.reduce(dD), BD && console.log(xD + this.stackID(DD) + ` (via always-reduce ${UD.getName(65535&dD)})`), !0;
        if (DD.stack.length >= 8400)
          for (; DD.stack.length > 6e3 && DD.forceReduce(););
        let uD = this.tokens.getActions(DD);
        for (let kD = 0; kD < uD.length;) {
          let dD = uD[kD++],
            pD = uD[kD++],
            zD = uD[kD++],
            jD = kD == uD.length || !FD,
            tD = jD ? DD : DD.split(),
            eD = this.tokens.mainToken;
          if (tD.apply(dD, pD, eD ? eD.start : tD.pos, zD), BD && console.log(xD + this.stackID(tD) + ` (via ${0==(65536&dD)?"shift":`reduce of ${UD.getName(65535&dD)}`} for ${UD.getName(pD)} @ ${sD}${tD==DD?"":", split"})`), jD) return !0;
          tD.pos > sD ? JD.push(tD) : FD.push(tD)
        }
        return !1
      }
      advanceFully(DD, JD) {
        let FD = DD.pos;
        for (;;) {
          if (!this.advanceStack(DD, null, null)) return !1;
          if (DD.pos > FD) return ID(DD, JD), !0
        }
      }
      runRecovery(DD, JD, FD) {
        let kD = null,
          sD = !1;
        for (let UD = 0; UD < DD.length; UD++) {
          let xD = DD[UD],
            dD = JD[UD << 1],
            uD = JD[1 + (UD << 1)],
            pD = BD ? this.stackID(xD) + " -> " : "";
          if (xD.deadEnd) {
            if (sD) continue;
            if (sD = !0, xD.restart(), BD && console.log(pD + this.stackID(xD) + " (restarted)"), this.advanceFully(xD, FD)) continue
          }
          let zD = xD.split(),
            jD = pD;
          for (let DD = 0; DD < 10 && zD.forceReduce(); DD++) {
            if (BD && console.log(jD + this.stackID(zD) + " (via force-reduce)"), this.advanceFully(zD, FD)) break;
            BD && (jD = this.stackID(zD) + " -> ")
          }
          for (let DD of xD.recoverByInsert(dD)) BD && console.log(pD + this.stackID(DD) + " (via recover-insert)"), this.advanceFully(DD, FD);
          this.stream.end > xD.pos ? (uD == xD.pos && (uD++, dD = 0), xD.recoverByDelete(dD, uD), BD && console.log(pD + this.stackID(xD) + ` (via recover-delete ${this.parser.getName(dD)})`), ID(xD, FD)) : (!kD || kD.score < zD.score) && (kD = zD)
        }
        return kD
      }
      stackToTree(DD) {
        return DD.close(), kD.v.build({
          buffer: dD.create(DD),
          nodeSet: this.parser.nodeSet,
          topID: this.topTerm,
          maxBufferLength: this.parser.bufferLength,
          reused: this.reused,
          start: this.xt[0].from,
          length: DD.pos - this.xt[0].from,
          minRepeatType: this.parser.minRepeatTerm
        })
      }
      stackID(DD) {
        let JD = (LD || (LD = new WeakMap)).get(DD);
        return JD || LD.set(DD, JD = String.fromCodePoint(this.nextStackID++)), JD + DD
      }
    }

    function ID(DD, JD) {
      for (let FD = 0; FD < JD.length; FD++) {
        let kD = JD[FD];
        if (kD.pos == DD.pos && kD.sameState(DD)) return void(JD[FD].score < DD.score && (JD[FD] = DD))
      }
      JD.push(DD)
    }
    class cD {
      constructor(DD, JD, FD) {
        this.source = DD, this.flags = JD, this.disabled = FD
      }
      allows(DD) {
        return !this.disabled || 0 == this.disabled[DD]
      }
    }
    const CD = DD => DD;
    class ZD extends kD.p {
      constructor(DD) {
        if (super(), this.wrappers = [], 14 != DD.version) throw new RangeError(`Parser version (${DD.version}) doesn't match runtime version (14)`);
        let JD = DD.nodeNames.split(" ");
        this.minRepeatTerm = JD.length;
        for (let kD = 0; kD < DD.repeatNodeCount; kD++) JD.push("");
        let FD = Object.keys(DD.topRules).map((JD => DD.topRules[JD][1])),
          sD = [];
        for (let kD = 0; kD < JD.length; kD++) sD.push([]);

        function UD(DD, JD, FD) {
          sD[DD].push([JD, JD.deserialize(String(FD))])
        }
        if (DD.nodeProps)
          for (let dD of DD.nodeProps) {
            let DD = dD[0];
            "string" == typeof DD && (DD = kD.h[DD]);
            for (let JD = 1; JD < dD.length;) {
              let FD = dD[JD++];
              if (FD >= 0) UD(FD, DD, dD[JD++]);
              else {
                let kD = dD[JD + -FD];
                for (let sD = -FD; sD > 0; sD--) UD(dD[JD++], DD, kD);
                JD++
              }
            }
          }
        this.nodeSet = new kD.l(JD.map(((JD, UD) => kD.n.define({
          name: UD >= this.minRepeatTerm ? void 0 : JD,
          id: UD,
          props: sD[UD],
          top: FD.indexOf(UD) > -1,
          error: 0 == UD,
          skipped: DD.skippedNodes && DD.skippedNodes.indexOf(UD) > -1
        })))), DD.propSources && (this.nodeSet = this.nodeSet.extend(...DD.propSources)), this.strict = !1, this.bufferLength = kD.c;
        let xD = uD(DD.tokenData);
        this.context = DD.context, this.specializerSpecs = DD.specialized || [], this.specialized = new Uint16Array(this.specializerSpecs.length);
        for (let kD = 0; kD < this.specializerSpecs.length; kD++) this.specialized[kD] = this.specializerSpecs[kD].term;
        this.specializers = this.specializerSpecs.map(bD), this.states = uD(DD.states, Uint32Array), this.data = uD(DD.stateData), this.goto = uD(DD.goto), this.maxTerm = DD.maxTerm, this.tokenizers = DD.tokenizers.map((DD => "number" == typeof DD ? new tD(xD, DD) : DD)), this.topRules = DD.topRules, this.dialects = DD.dialects || {}, this.dynamicPrecedences = DD.dynamicPrecedences || null, this.tokenPrecTable = DD.tokenPrec, this.termNames = DD.termNames || null, this.maxNode = this.nodeSet.types.length - 1, this.dialect = this.parseDialect(), this.top = this.topRules[Object.keys(this.topRules)[0]]
      }
      createParse(DD, JD, FD) {
        let kD = new qD(this, DD, JD, FD);
        for (let sD of this.wrappers) kD = sD(kD, DD, JD, FD);
        return kD
      }
      getGoto(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          kD = this.goto;
        if (JD >= kD[0]) return -1;
        for (let sD = kD[JD + 1];;) {
          let JD = kD[sD++],
            UD = 1 & JD,
            xD = kD[sD++];
          if (UD && FD) return xD;
          for (let FD = sD + (JD >> 1); sD < FD; sD++)
            if (kD[sD] == DD) return xD;
          if (UD) return -1
        }
      }
      hasAction(DD, JD) {
        let FD = this.data;
        for (let kD = 0; kD < 2; kD++)
          for (let sD, UD = this.stateSlot(DD, kD ? 2 : 1);; UD += 3) {
            if (65535 == (sD = FD[UD])) {
              if (1 != FD[UD + 1]) {
                if (2 == FD[UD + 1]) return VD(FD, UD + 2);
                break
              }
              sD = FD[UD = VD(FD, UD + 2)]
            }
            if (sD == JD || 0 == sD) return VD(FD, UD + 1)
          }
        return 0
      }
      stateSlot(DD, JD) {
        return this.states[6 * DD + JD]
      }
      stateFlag(DD, JD) {
        return (this.stateSlot(DD, 0) & JD) > 0
      }
      validAction(DD, JD) {
        return !!this.allActions(DD, (DD => DD == JD || null))
      }
      allActions(DD, JD) {
        let FD = this.stateSlot(DD, 4),
          kD = FD ? JD(FD) : void 0;
        for (let sD = this.stateSlot(DD, 1); null == kD; sD += 3) {
          if (65535 == this.data[sD]) {
            if (1 != this.data[sD + 1]) break;
            sD = VD(this.data, sD + 2)
          }
          kD = JD(VD(this.data, sD + 1))
        }
        return kD
      }
      nextStates(DD) {
        let JD = [];
        for (let FD = this.stateSlot(DD, 1);; FD += 3) {
          if (65535 == this.data[FD]) {
            if (1 != this.data[FD + 1]) break;
            FD = VD(this.data, FD + 2)
          }
          if (0 == (1 & this.data[FD + 2])) {
            let DD = this.data[FD + 1];
            JD.some(((JD, FD) => 1 & FD && JD == DD)) || JD.push(this.data[FD], DD)
          }
        }
        return JD
      }
      configure(DD) {
        let JD = Object.assign(Object.create(ZD.prototype), this);
        if (DD.props && (JD.nodeSet = this.nodeSet.extend(...DD.props)), DD.top) {
          let FD = this.topRules[DD.top];
          if (!FD) throw new RangeError(`Invalid top rule name ${DD.top}`);
          JD.top = FD
        }
        return DD.tokenizers && (JD.tokenizers = this.tokenizers.map((JD => {
          let FD = DD.tokenizers.find((DD => DD.from == JD));
          return FD ? FD.to : JD
        }))), DD.specializers && (JD.specializers = this.specializers.slice(), JD.specializerSpecs = this.specializerSpecs.map(((FD, kD) => {
          let sD = DD.specializers.find((DD => DD.from == FD.external));
          if (!sD) return FD;
          let UD = Object.assign(Object.assign({}, FD), {
            external: sD.to
          });
          return JD.specializers[kD] = bD(UD), UD
        }))), DD.contextTracker && (JD.context = DD.contextTracker), DD.dialect && (JD.dialect = this.parseDialect(DD.dialect)), null != DD.strict && (JD.strict = DD.strict), DD.wrap && (JD.wrappers = JD.wrappers.concat(DD.wrap)), null != DD.bufferLength && (JD.bufferLength = DD.bufferLength), JD
      }
      hasWrappers() {
        return this.wrappers.length > 0
      }
      getName(DD) {
        return this.termNames ? this.termNames[DD] : String(DD <= this.maxNode && this.nodeSet.types[DD].name || DD)
      }
      get eofTerm() {
        return this.maxNode + 1
      }
      get topNode() {
        return this.nodeSet.types[this.top[1]]
      }
      dynamicPrecedence(DD) {
        let JD = this.dynamicPrecedences;
        return null == JD ? 0 : JD[DD] || 0
      }
      parseDialect(DD) {
        let JD = Object.keys(this.dialects),
          FD = JD.map((() => !1));
        if (DD)
          for (let sD of DD.split(" ")) {
            let DD = JD.indexOf(sD);
            DD >= 0 && (FD[DD] = !0)
          }
        let kD = null;
        for (let sD = 0; sD < JD.length; sD++)
          if (!FD[sD])
            for (let DD, FD = this.dialects[JD[sD]]; 65535 != (DD = this.data[FD++]);)(kD || (kD = new Uint8Array(this.maxTerm + 1)))[DD] = 1;
        return new cD(DD, FD, kD)
      }
      static deserialize(DD) {
        return new ZD(DD)
      }
    }

    function VD(DD, JD) {
      return DD[JD] | DD[JD + 1] << 16
    }

    function bD(DD) {
      if (DD.external) {
        let JD = DD.extend ? 1 : 0;
        return (FD, kD) => DD.external(FD, kD) << 1 | JD
      }
      return DD.get
    }
    var TD = FD(55474);
    const iD = [9, 10, 11, 12, 13, 32, 133, 160, 5760, 8192, 8193, 8194, 8195, 8196, 8197, 8198, 8199, 8200, 8201, 8202, 8232, 8233, 8239, 8287, 12288],
      mD = new class {
        constructor(DD) {
          this.start = DD.start, this.shift = DD.shift || CD, this.reduce = DD.reduce || CD, this.reuse = DD.reuse || CD, this.hash = DD.hash || (() => 0), this.strict = !1 !== DD.strict
        }
      }({
        start: !1,
        shift: (DD, JD) => 5 == JD || 6 == JD || 320 == JD ? DD : 321 == JD,
        strict: !1
      }),
      KD = new yD(((DD, JD) => {
        let {
          next: FD
        } = DD;
        (125 == FD || -1 == FD || JD.context) && DD.acceptToken(318)
      }), {
        contextual: !0,
        fallback: !0
      }),
      ED = new yD(((DD, JD) => {
        let FD, {
          next: kD
        } = DD;
        iD.indexOf(kD) > -1 || (47 != kD || 47 != (FD = DD.peek(1)) && 42 != FD) && (125 == kD || 59 == kD || -1 == kD || JD.context || DD.acceptToken(316))
      }), {
        contextual: !0
      }),
      YD = new yD(((DD, JD) => {
        91 != DD.next || JD.context || DD.acceptToken(317)
      }), {
        contextual: !0
      }),
      MD = new yD(((DD, JD) => {
        let {
          next: FD
        } = DD;
        if (43 == FD || 45 == FD) {
          if (DD.advance(), FD == DD.next) {
            DD.advance();
            let FD = !JD.context && JD.canShift(1);
            DD.acceptToken(FD ? 1 : 2)
          }
        } else 63 == FD && 46 == DD.peek(1) && (DD.advance(), DD.advance(), (DD.next < 48 || DD.next > 57) && DD.acceptToken(3))
      }), {
        contextual: !0
      });

    function ND(DD, JD) {
      return DD >= 65 && DD <= 90 || DD >= 97 && DD <= 122 || 95 == DD || DD >= 192 || !JD && DD >= 48 && DD <= 57
    }
    const aD = new yD(((DD, JD) => {
        if (60 != DD.next || !JD.dialectEnabled(0)) return;
        if (DD.advance(), 47 == DD.next) return;
        let FD = 0;
        for (; iD.indexOf(DD.next) > -1;) DD.advance(), FD++;
        if (ND(DD.next, !0)) {
          for (DD.advance(), FD++; ND(DD.next, !1);) DD.advance(), FD++;
          for (; iD.indexOf(DD.next) > -1;) DD.advance(), FD++;
          if (44 == DD.next) return;
          for (let JD = 0;; JD++) {
            if (7 == JD) {
              if (!ND(DD.next, !0)) return;
              break
            }
            if (DD.next != "extends".charCodeAt(JD)) break;
            DD.advance(), FD++
          }
        }
        DD.acceptToken(4, -FD)
      })),
      RD = (0, TD.d)({
        "get set async static": TD.g.modifier,
        "for while do if else switch try catch finally return throw break continue default case defer": TD.g.controlKeyword,
        "in of await yield void typeof delete instanceof as satisfies": TD.g.operatorKeyword,
        "let var const using function class extends": TD.g.definitionKeyword,
        "import export from": TD.g.moduleKeyword,
        "with debugger new": TD.g.keyword,
        TemplateString: TD.g.special(TD.g.string),
        super: TD.g.atom,
        BooleanLiteral: TD.g.bool,
        this: TD.g.self,
        null: TD.g.null,
        Star: TD.g.modifier,
        VariableName: TD.g.variableName,
        "CallExpression/VariableName TaggedTemplateExpression/VariableName": TD.g.function(TD.g.variableName),
        VariableDefinition: TD.g.definition(TD.g.variableName),
        Label: TD.g.labelName,
        PropertyName: TD.g.propertyName,
        PrivatePropertyName: TD.g.special(TD.g.propertyName),
        "CallExpression/MemberExpression/PropertyName": TD.g.function(TD.g.propertyName),
        "FunctionDeclaration/VariableDefinition": TD.g.function(TD.g.definition(TD.g.variableName)),
        "ClassDeclaration/VariableDefinition": TD.g.definition(TD.g.className),
        "NewExpression/VariableName": TD.g.className,
        PropertyDefinition: TD.g.definition(TD.g.propertyName),
        PrivatePropertyDefinition: TD.g.definition(TD.g.special(TD.g.propertyName)),
        UpdateOp: TD.g.updateOperator,
        "LineComment Hashbang": TD.g.lineComment,
        BlockComment: TD.g.blockComment,
        Number: TD.g.number,
        String: TD.g.string,
        Escape: TD.g.escape,
        ArithOp: TD.g.arithmeticOperator,
        LogicOp: TD.g.logicOperator,
        BitOp: TD.g.bitwiseOperator,
        CompareOp: TD.g.compareOperator,
        RegExp: TD.g.regexp,
        Equals: TD.g.definitionOperator,
        Arrow: TD.g.function(TD.g.punctuation),
        ": Spread": TD.g.punctuation,
        "( )": TD.g.paren,
        "[ ]": TD.g.squareBracket,
        "{ }": TD.g.brace,
        "InterpolationStart InterpolationEnd": TD.g.special(TD.g.brace),
        ".": TD.g.derefOperator,
        ", ;": TD.g.separator,
        "@": TD.g.meta,
        TypeName: TD.g.typeName,
        TypeDefinition: TD.g.definition(TD.g.typeName),
        "type enum interface implements namespace module declare": TD.g.definitionKeyword,
        "abstract global Privacy readonly override": TD.g.modifier,
        "is keyof unique infer asserts": TD.g.operatorKeyword,
        JSXAttributeValue: TD.g.attributeValue,
        JSXText: TD.g.content,
        "JSXStartTag JSXStartCloseTag JSXSelfCloseEndTag JSXEndTag": TD.g.angleBracket,
        "JSXIdentifier JSXNameSpacedName": TD.g.tagName,
        "JSXAttribute/JSXIdentifier JSXAttribute/JSXNameSpacedName": TD.g.attributeName,
        "JSXBuiltin/JSXIdentifier": TD.g.standard(TD.g.tagName)
      }),
      HD = {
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
      oD = {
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
      gD = {
        __proto__: null,
        "<": 193
      },
      vD = ZD.deserialize({
        version: 14,
        states: "$F|Q%TQlOOO%[QlOOO'_QpOOP(lO`OOO*zQ!0MxO'#CiO+RO#tO'#CjO+aO&jO'#CjO+oO#@ItO'#DaO.QQlO'#DgO.bQlO'#DrO%[QlO'#DzO0fQlO'#ESOOQ!0Lf'#E['#E[O1PQ`O'#EXOOQO'#Ep'#EpOOQO'#Il'#IlO1XQ`O'#GsO1dQ`O'#EoO1iQ`O'#EoO3hQ!0MxO'#JrO6[Q!0MxO'#JsO6uQ`O'#F]O6zQ,UO'#FtOOQ!0Lf'#Ff'#FfO7VO7dO'#FfO9XQMhO'#F|O9`Q`O'#F{OOQ!0Lf'#Js'#JsOOQ!0Lb'#Jr'#JrO9eQ`O'#GwOOQ['#K_'#K_O9pQ`O'#IYO9uQ!0LrO'#IZOOQ['#J`'#J`OOQ['#I_'#I_Q`QlOOQ`QlOOO9}Q!L^O'#DvO:UQlO'#EOO:]QlO'#EQO9kQ`O'#GsO:dQMhO'#CoO:rQ`O'#EnO:}Q`O'#EyO;hQMhO'#FeO;xQ`O'#GsOOQO'#K`'#K`O;}Q`O'#K`O<]Q`O'#G{O<]Q`O'#G|O<]Q`O'#HOO9kQ`O'#HRO=SQ`O'#HUO>kQ`O'#CeO>{Q`O'#HcO?TQ`O'#HiO?TQ`O'#HkO`QlO'#HmO?TQ`O'#HoO?TQ`O'#HrO?YQ`O'#HxO?_Q!0LsO'#IOO%[QlO'#IQO?jQ!0LsO'#ISO?uQ!0LsO'#IUO9uQ!0LrO'#IWO@QQ!0MxO'#CiOASQpO'#DlQOQ`OOO%[QlO'#EQOAjQ`O'#ETO:dQMhO'#EnOAuQ`O'#EnOBQQ!bO'#FeOOQ['#Cg'#CgOOQ!0Lb'#Dq'#DqOOQ!0Lb'#Jv'#JvO%[QlO'#JvOOQO'#Jy'#JyOOQO'#Ih'#IhOCQQpO'#EgOOQ!0Lb'#Ef'#EfOOQ!0Lb'#J}'#J}OC|Q!0MSO'#EgODWQpO'#EWOOQO'#Jx'#JxODlQpO'#JyOEyQpO'#EWODWQpO'#EgPFWO&2DjO'#CbPOOO)CD})CD}OOOO'#I`'#I`OFcO#tO,59UOOQ!0Lh,59U,59UOOOO'#Ia'#IaOFqO&jO,59UOGPQ!L^O'#DcOOOO'#Ic'#IcOGWO#@ItO,59{OOQ!0Lf,59{,59{OGfQlO'#IdOGyQ`O'#JtOIxQ!fO'#JtO+}QlO'#JtOJPQ`O,5:ROJgQ`O'#EpOJtQ`O'#KTOKPQ`O'#KSOKPQ`O'#KSOKXQ`O,5;^OK^Q`O'#KROOQ!0Ln,5:^,5:^OKeQlO,5:^OMcQ!0MxO,5:fONSQ`O,5:nONmQ!0LrO'#KQONtQ`O'#KPO9eQ`O'#KPO! YQ`O'#KPO! bQ`O,5;]O! gQ`O'#KPO!#lQ!fO'#JsOOQ!0Lh'#Ci'#CiO%[QlO'#ESO!$[Q!fO,5:sOOQS'#Jz'#JzOOQO-E<j-E<jO9kQ`O,5=_O!$rQ`O,5=_O!$wQlO,5;ZO!&zQMhO'#EkO!(eQ`O,5;ZO!(jQlO'#DyO!(tQpO,5;dO!(|QpO,5;dO%[QlO,5;dOOQ['#FT'#FTOOQ['#FV'#FVO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eOOQ['#FZ'#FZO!)[QlO,5;tOOQ!0Lf,5;y,5;yOOQ!0Lf,5;z,5;zOOQ!0Lf,5;|,5;|O%[QlO'#IpO!+_Q!0LrO,5<iO%[QlO,5;eO!&zQMhO,5;eO!+|QMhO,5;eO!-nQMhO'#E^O%[QlO,5;wOOQ!0Lf,5;{,5;{O!-uQ,UO'#FjO!.rQ,UO'#KXO!.^Q,UO'#KXO!.yQ,UO'#KXOOQO'#KX'#KXO!/_Q,UO,5<SOOOW,5<`,5<`O!/pQlO'#FvOOOW'#Io'#IoO7VO7dO,5<QO!/wQ,UO'#FxOOQ!0Lf,5<Q,5<QO!0hQ$IUO'#CyOOQ!0Lh'#C}'#C}O!0{O#@ItO'#DRO!1iQMjO,5<eO!1pQ`O,5<hO!3YQ(CWO'#GXO!3jQ`O'#GYO!3oQ`O'#GYO!5_Q(CWO'#G^O!6dQpO'#GbOOQO'#Gn'#GnO!,TQMhO'#GmOOQO'#Gp'#GpO!,TQMhO'#GoO!7VQ$IUO'#JlOOQ!0Lh'#Jl'#JlO!7aQ`O'#JkO!7oQ`O'#JjO!7wQ`O'#CuOOQ!0Lh'#C{'#C{O!8YQ`O'#C}OOQ!0Lh'#DV'#DVOOQ!0Lh'#DX'#DXO!8_Q`O,5<eO1SQ`O'#DZO!,TQMhO'#GPO!,TQMhO'#GRO!8gQ`O'#GTO!8lQ`O'#GUO!3oQ`O'#G[O!,TQMhO'#GaO<]Q`O'#JkO!8qQ`O'#EqO!9`Q`O,5<gOOQ!0Lb'#Cr'#CrO!9hQ`O'#ErO!:bQpO'#EsOOQ!0Lb'#KR'#KRO!:iQ!0LrO'#KaO9uQ!0LrO,5=cO`QlO,5>tOOQ['#Jh'#JhOOQ[,5>u,5>uOOQ[-E<]-E<]O!<hQ!0MxO,5:bO!:]QpO,5:`O!?RQ!0MxO,5:jO%[QlO,5:jO!AiQ!0MxO,5:lOOQO,5@z,5@zO!BYQMhO,5=_O!BhQ!0LrO'#JiO9`Q`O'#JiO!ByQ!0LrO,59ZO!CUQpO,59ZO!C^QMhO,59ZO:dQMhO,59ZO!CiQ`O,5;ZO!CqQ`O'#HbO!DVQ`O'#KdO%[QlO,5;}O!:]QpO,5<PO!D_Q`O,5=zO!DdQ`O,5=zO!DiQ`O,5=zO!DwQ`O,5=zO9uQ!0LrO,5=zO<]Q`O,5=jOOQO'#Cy'#CyO!EOQpO,5=gO!EWQMhO,5=hO!EcQ`O,5=jO!EhQ!bO,5=mO!EpQ`O'#K`O?YQ`O'#HWO9kQ`O'#HYO!EuQ`O'#HYO:dQMhO'#H[O!EzQ`O'#H[OOQ[,5=p,5=pO!FPQ`O'#H]O!FbQ`O'#CoO!FgQ`O,59PO!FqQ`O,59PO!HvQlO,59POOQ[,59P,59PO!IWQ!0LrO,59PO%[QlO,59PO!KcQlO'#HeOOQ['#Hf'#HfOOQ['#Hg'#HgO`QlO,5=}O!KyQ`O,5=}O`QlO,5>TO`QlO,5>VO!LOQ`O,5>XO`QlO,5>ZO!LTQ`O,5>^O!LYQlO,5>dOOQ[,5>j,5>jO%[QlO,5>jO9uQ!0LrO,5>lOOQ[,5>n,5>nO#!dQ`O,5>nOOQ[,5>p,5>pO#!dQ`O,5>pOOQ[,5>r,5>rO##QQpO'#D_O%[QlO'#JvO##sQpO'#JvO##}QpO'#DmO#$`QpO'#DmO#&qQlO'#DmO#&xQ`O'#JuO#'QQ`O,5:WO#'VQ`O'#EtO#'eQ`O'#KUO#'mQ`O,5;_O#'rQpO'#DmO#(PQpO'#EVOOQ!0Lf,5:o,5:oO%[QlO,5:oO#(WQ`O,5:oO?YQ`O,5;YO!CUQpO,5;YO!C^QMhO,5;YO:dQMhO,5;YO#(`Q`O,5@bO#(eQ07dO,5:sOOQO-E<f-E<fO#)kQ!0MSO,5;RODWQpO,5:rO#)uQpO,5:rODWQpO,5;RO!ByQ!0LrO,5:rOOQ!0Lb'#Ej'#EjOOQO,5;R,5;RO%[QlO,5;RO#*SQ!0LrO,5;RO#*_Q!0LrO,5;RO!CUQpO,5:rOOQO,5;X,5;XO#*mQ!0LrO,5;RPOOO'#I^'#I^P#+RO&2DjO,58|POOO,58|,58|OOOO-E<^-E<^OOQ!0Lh1G.p1G.pOOOO-E<_-E<_OOOO,59},59}O#+^Q!bO,59}OOOO-E<a-E<aOOQ!0Lf1G/g1G/gO#+cQ!fO,5?OO+}QlO,5?OOOQO,5?U,5?UO#+mQlO'#IdOOQO-E<b-E<bO#+zQ`O,5@`O#,SQ!fO,5@`O#,ZQ`O,5@nOOQ!0Lf1G/m1G/mO%[QlO,5@oO#,cQ`O'#IjOOQO-E<h-E<hO#,ZQ`O,5@nOOQ!0Lb1G0x1G0xOOQ!0Ln1G/x1G/xOOQ!0Ln1G0Y1G0YO%[QlO,5@lO#,wQ!0LrO,5@lO#-YQ!0LrO,5@lO#-aQ`O,5@kO9eQ`O,5@kO#-iQ`O,5@kO#-wQ`O'#ImO#-aQ`O,5@kOOQ!0Lb1G0w1G0wO!(tQpO,5:uO!)PQpO,5:uOOQS,5:w,5:wO#.iQdO,5:wO#.qQMhO1G2yO9kQ`O1G2yOOQ!0Lf1G0u1G0uO#/PQ!0MxO1G0uO#0UQ!0MvO,5;VOOQ!0Lh'#GW'#GWO#0rQ!0MzO'#JlO!$wQlO1G0uO#2}Q!fO'#JwO%[QlO'#JwO#3XQ`O,5:eOOQ!0Lh'#D_'#D_OOQ!0Lf1G1O1G1OO%[QlO1G1OOOQ!0Lf1G1f1G1fO#3^Q`O1G1OO#5rQ!0MxO1G1PO#5yQ!0MxO1G1PO#8aQ!0MxO1G1PO#8hQ!0MxO1G1PO#;OQ!0MxO1G1PO#=fQ!0MxO1G1PO#=mQ!0MxO1G1PO#=tQ!0MxO1G1PO#@[Q!0MxO1G1PO#@cQ!0MxO1G1PO#BpQ?MtO'#CiO#DkQ?MtO1G1`O#DrQ?MtO'#JsO#EVQ!0MxO,5?[OOQ!0Lb-E<n-E<nO#GdQ!0MxO1G1PO#HaQ!0MzO1G1POOQ!0Lf1G1P1G1PO#IdQMjO'#J|O#InQ`O,5:xO#IsQ!0MxO1G1cO#JgQ,UO,5<WO#JoQ,UO,5<XO#JwQ,UO'#FoO#K`Q`O'#FnOOQO'#KY'#KYOOQO'#In'#InO#KeQ,UO1G1nOOQ!0Lf1G1n1G1nOOOW1G1y1G1yO#KvQ?MtO'#JrO#LQQ`O,5<bO!)[QlO,5<bOOOW-E<m-E<mOOQ!0Lf1G1l1G1lO#LVQpO'#KXOOQ!0Lf,5<d,5<dO#L_QpO,5<dO#LdQMhO'#DTOOOO'#Ib'#IbO#LkO#@ItO,59mOOQ!0Lh,59m,59mO%[QlO1G2PO!8lQ`O'#IrO#LvQ`O,5<zOOQ!0Lh,5<w,5<wO!,TQMhO'#IuO#MdQMjO,5=XO!,TQMhO'#IwO#NVQMjO,5=ZO!&zQMhO,5=]OOQO1G2S1G2SO#NaQ!dO'#CrO#NtQ(CWO'#ErO$ |QpO'#GbO$!dQ!dO,5<sO$!kQ`O'#K[O9eQ`O'#K[O$!yQ`O,5<uO$#aQ!dO'#C{O!,TQMhO,5<tO$#kQ`O'#GZO$$PQ`O,5<tO$$UQ!dO'#GWO$$cQ!dO'#K]O$$mQ`O'#K]O!&zQMhO'#K]O$$rQ`O,5<xO$$wQlO'#JvO$%RQpO'#GcO#$`QpO'#GcO$%dQ`O'#GgO!3oQ`O'#GkO$%iQ!0LrO'#ItO$%tQpO,5<|OOQ!0Lp,5<|,5<|O$%{QpO'#GcO$&YQpO'#GdO$&kQpO'#GdO$&pQMjO,5=XO$'QQMjO,5=ZOOQ!0Lh,5=^,5=^O!,TQMhO,5@VO!,TQMhO,5@VO$'bQ`O'#IyO$'vQ`O,5@UO$(OQ`O,59aOOQ!0Lh,59i,59iO$(TQ`O,5@VO$)TQ$IYO,59uOOQ!0Lh'#Jp'#JpO$)vQMjO,5<kO$*iQMjO,5<mO@zQ`O,5<oOOQ!0Lh,5<p,5<pO$*sQ`O,5<vO$*xQMjO,5<{O$+YQ`O'#KPO!$wQlO1G2RO$+_Q`O1G2RO9eQ`O'#KSO9eQ`O'#EtO%[QlO'#EtO9eQ`O'#I{O$+dQ!0LrO,5@{OOQ[1G2}1G2}OOQ[1G4`1G4`OOQ!0Lf1G/|1G/|OOQ!0Lf1G/z1G/zO$-fQ!0MxO1G0UOOQ[1G2y1G2yO!&zQMhO1G2yO%[QlO1G2yO#.tQ`O1G2yO$/jQMhO'#EkOOQ!0Lb,5@T,5@TO$/wQ!0LrO,5@TOOQ[1G.u1G.uO!ByQ!0LrO1G.uO!CUQpO1G.uO!C^QMhO1G.uO$0YQ`O1G0uO$0_Q`O'#CiO$0jQ`O'#KeO$0rQ`O,5=|O$0wQ`O'#KeO$0|Q`O'#KeO$1[Q`O'#JRO$1jQ`O,5AOO$1rQ!fO1G1iOOQ!0Lf1G1k1G1kO9kQ`O1G3fO@zQ`O1G3fO$1yQ`O1G3fO$2OQ`O1G3fO!DiQ`O1G3fO9uQ!0LrO1G3fOOQ[1G3f1G3fO!EcQ`O1G3UO!&zQMhO1G3RO$2TQ`O1G3ROOQ[1G3S1G3SO!&zQMhO1G3SO$2YQ`O1G3SO$2bQpO'#HQOOQ[1G3U1G3UO!6_QpO'#I}O!EhQ!bO1G3XOOQ[1G3X1G3XOOQ[,5=r,5=rO$2jQMhO,5=tO9kQ`O,5=tO$%dQ`O,5=vO9`Q`O,5=vO!CUQpO,5=vO!C^QMhO,5=vO:dQMhO,5=vO$2xQ`O'#KcO$3TQ`O,5=wOOQ[1G.k1G.kO$3YQ!0LrO1G.kO@zQ`O1G.kO$3eQ`O1G.kO9uQ!0LrO1G.kO$5mQ!fO,5AQO$5zQ`O,5AQO9eQ`O,5AQO$6VQlO,5>PO$6^Q`O,5>POOQ[1G3i1G3iO`QlO1G3iOOQ[1G3o1G3oOOQ[1G3q1G3qO?TQ`O1G3sO$6cQlO1G3uO$:gQlO'#HtOOQ[1G3x1G3xO$:tQ`O'#HzO?YQ`O'#H|OOQ[1G4O1G4OO$:|QlO1G4OO9uQ!0LrO1G4UOOQ[1G4W1G4WOOQ!0Lb'#G_'#G_O9uQ!0LrO1G4YO9uQ!0LrO1G4[O$?TQ`O,5@bO!)[QlO,5;`O9eQ`O,5;`O?YQ`O,5:XO!)[QlO,5:XO!CUQpO,5:XO$?YQ?MtO,5:XOOQO,5;`,5;`O$?dQpO'#IeO$?zQ`O,5@aOOQ!0Lf1G/r1G/rO$@SQpO'#IkO$@^Q`O,5@pOOQ!0Lb1G0y1G0yO#$`QpO,5:XOOQO'#Ig'#IgO$@fQpO,5:qOOQ!0Ln,5:q,5:qO#(ZQ`O1G0ZOOQ!0Lf1G0Z1G0ZO%[QlO1G0ZOOQ!0Lf1G0t1G0tO?YQ`O1G0tO!CUQpO1G0tO!C^QMhO1G0tOOQ!0Lb1G5|1G5|O!ByQ!0LrO1G0^OOQO1G0m1G0mO%[QlO1G0mO$@mQ!0LrO1G0mO$@xQ!0LrO1G0mO!CUQpO1G0^ODWQpO1G0^O$AWQ!0LrO1G0mOOQO1G0^1G0^O$AlQ!0MxO1G0mPOOO-E<[-E<[POOO1G.h1G.hOOOO1G/i1G/iO$AvQ!bO,5<iO$BOQ!fO1G4jOOQO1G4p1G4pO%[QlO,5?OO$BYQ`O1G5zO$BbQ`O1G6YO$BjQ!fO1G6ZO9eQ`O,5?UO$BtQ!0MxO1G6WO%[QlO1G6WO$CUQ!0LrO1G6WO$CgQ`O1G6VO$CgQ`O1G6VO9eQ`O1G6VO$CoQ`O,5?XO9eQ`O,5?XOOQO,5?X,5?XO$DTQ`O,5?XO$+YQ`O,5?XOOQO-E<k-E<kOOQS1G0a1G0aOOQS1G0c1G0cO#.lQ`O1G0cOOQ[7+(e7+(eO!&zQMhO7+(eO%[QlO7+(eO$DcQ`O7+(eO$DnQMhO7+(eO$D|Q!0MzO,5=XO$GXQ!0MzO,5=ZO$IdQ!0MzO,5=XO$KuQ!0MzO,5=ZO$NWQ!0MzO,59uO%!]Q!0MzO,5<kO%$hQ!0MzO,5<mO%&sQ!0MzO,5<{OOQ!0Lf7+&a7+&aO%)UQ!0MxO7+&aO%)xQlO'#IfO%*VQ`O,5@cO%*_Q!fO,5@cOOQ!0Lf1G0P1G0PO%*iQ`O7+&jOOQ!0Lf7+&j7+&jO%*nQ?MtO,5:fO%[QlO7+&zO%*xQ?MtO,5:bO%+VQ?MtO,5:jO%+aQ?MtO,5:lO%+kQMhO'#IiO%+uQ`O,5@hOOQ!0Lh1G0d1G0dOOQO1G1r1G1rOOQO1G1s1G1sO%+}Q!jO,5<ZO!)[QlO,5<YOOQO-E<l-E<lOOQ!0Lf7+'Y7+'YOOOW7+'e7+'eOOOW1G1|1G1|O%,YQ`O1G1|OOQ!0Lf1G2O1G2OOOOO,59o,59oO%,_Q!dO,59oOOOO-E<`-E<`OOQ!0Lh1G/X1G/XO%,fQ!0MxO7+'kOOQ!0Lh,5?^,5?^O%-YQMhO1G2fP%-aQ`O'#IrPOQ!0Lh-E<p-E<pO%-}QMjO,5?aOOQ!0Lh-E<s-E<sO%.pQMjO,5?cOOQ!0Lh-E<u-E<uO%.zQ!dO1G2wO%/RQ!dO'#CrO%/iQMhO'#KSO$$wQlO'#JvOOQ!0Lh1G2_1G2_O%/sQ`O'#IqO%0[Q`O,5@vO%0[Q`O,5@vO%0dQ`O,5@vO%0oQ`O,5@vOOQO1G2a1G2aO%0}QMjO1G2`O$+YQ`O'#K[O!,TQMhO1G2`O%1_Q(CWO'#IsO%1lQ`O,5@wO!&zQMhO,5@wO%1tQ!dO,5@wOOQ!0Lh1G2d1G2dO%4UQ!fO'#CiO%4`Q`O,5=POOQ!0Lb,5<},5<}O%4hQpO,5<}OOQ!0Lb,5=O,5=OOCwQ`O,5<}O%4sQpO,5<}OOQ!0Lb,5=R,5=RO$+YQ`O,5=VOOQO,5?`,5?`OOQO-E<r-E<rOOQ!0Lp1G2h1G2hO#$`QpO,5<}O$$wQlO,5=PO%5RQ`O,5=OO%5^QpO,5=OO!,TQMhO'#IuO%6WQMjO1G2sO!,TQMhO'#IwO%6yQMjO1G2uO%7TQMjO1G5qO%7_QMjO1G5qOOQO,5?e,5?eOOQO-E<w-E<wOOQO1G.{1G.{O!,TQMhO1G5qO!,TQMhO1G5qO!:]QpO,59wO%[QlO,59wOOQ!0Lh,5<j,5<jO%7lQ`O1G2ZO!,TQMhO1G2bO%7qQ!0MxO7+'mOOQ!0Lf7+'m7+'mO!$wQlO7+'mO%8eQ`O,5;`OOQ!0Lb,5?g,5?gOOQ!0Lb-E<y-E<yO%8jQ!dO'#K^O#(ZQ`O7+(eO4UQ!fO7+(eO$DfQ`O7+(eO%8tQ!0MvO'#CiO%9XQ!0MvO,5=SO%9lQ`O,5=SO%9tQ`O,5=SOOQ!0Lb1G5o1G5oOOQ[7+$a7+$aO!ByQ!0LrO7+$aO!CUQpO7+$aO!$wQlO7+&aO%9yQ`O'#JQO%:bQ`O,5APOOQO1G3h1G3hO9kQ`O,5APO%:bQ`O,5APO%:jQ`O,5APOOQO,5?m,5?mOOQO-E=P-E=POOQ!0Lf7+'T7+'TO%:oQ`O7+)QO9uQ!0LrO7+)QO9kQ`O7+)QO@zQ`O7+)QO%:tQ`O7+)QOOQ[7+)Q7+)QOOQ[7+(p7+(pO%:yQ!0MvO7+(mO!&zQMhO7+(mO!E^Q`O7+(nOOQ[7+(n7+(nO!&zQMhO7+(nO%;TQ`O'#KbO%;`Q`O,5=lOOQO,5?i,5?iOOQO-E<{-E<{OOQ[7+(s7+(sO%<rQpO'#HZOOQ[1G3`1G3`O!&zQMhO1G3`O%[QlO1G3`O%<yQ`O1G3`O%=UQMhO1G3`O9uQ!0LrO1G3bO$%dQ`O1G3bO9`Q`O1G3bO!CUQpO1G3bO!C^QMhO1G3bO%=dQ`O'#JPO%=xQ`O,5@}O%>QQpO,5@}OOQ!0Lb1G3c1G3cOOQ[7+$V7+$VO@zQ`O7+$VO9uQ!0LrO7+$VO%>]Q`O7+$VO%[QlO1G6lO%[QlO1G6mO%>bQ!0LrO1G6lO%>lQlO1G3kO%>sQ`O1G3kO%>xQlO1G3kOOQ[7+)T7+)TO9uQ!0LrO7+)_O`QlO7+)aOOQ['#Kh'#KhOOQ['#JS'#JSO%?PQlO,5>`OOQ[,5>`,5>`O%[QlO'#HuO%?^Q`O'#HwOOQ[,5>f,5>fO9eQ`O,5>fOOQ[,5>h,5>hOOQ[7+)j7+)jOOQ[7+)p7+)pOOQ[7+)t7+)tOOQ[7+)v7+)vO%?cQpO1G5|O%?}Q?MtO1G0zO%@XQ`O1G0zOOQO1G/s1G/sO%@dQ?MtO1G/sO?YQ`O1G/sO!)[QlO'#DmOOQO,5?P,5?POOQO-E<c-E<cOOQO,5?V,5?VOOQO-E<i-E<iO!CUQpO1G/sOOQO-E<e-E<eOOQ!0Ln1G0]1G0]OOQ!0Lf7+%u7+%uO#(ZQ`O7+%uOOQ!0Lf7+&`7+&`O?YQ`O7+&`O!CUQpO7+&`OOQO7+%x7+%xO$AlQ!0MxO7+&XOOQO7+&X7+&XO%[QlO7+&XO%@nQ!0LrO7+&XO!ByQ!0LrO7+%xO!CUQpO7+%xO%@yQ!0LrO7+&XO%AXQ!0MxO7++rO%[QlO7++rO%AiQ`O7++qO%AiQ`O7++qOOQO1G4s1G4sO9eQ`O1G4sO%AqQ`O1G4sOOQS7+%}7+%}O#(ZQ`O<<LPO4UQ!fO<<LPO%BPQ`O<<LPOOQ[<<LP<<LPO!&zQMhO<<LPO%[QlO<<LPO%BXQ`O<<LPO%BdQ!0MzO,5?aO%DoQ!0MzO,5?cO%FzQ!0MzO1G2`O%I]Q!0MzO1G2sO%KhQ!0MzO1G2uO%MsQ!fO,5?QO%[QlO,5?QOOQO-E<d-E<dO%M}Q`O1G5}OOQ!0Lf<<JU<<JUO%NVQ?MtO1G0uO&!^Q?MtO1G1PO&!eQ?MtO1G1PO&$fQ?MtO1G1PO&$mQ?MtO1G1PO&&nQ?MtO1G1PO&(oQ?MtO1G1PO&(vQ?MtO1G1PO&(}Q?MtO1G1PO&+OQ?MtO1G1PO&+VQ?MtO1G1PO&+^Q!0MxO<<JfO&-UQ?MtO1G1PO&.RQ?MvO1G1PO&/UQ?MvO'#JlO&1[Q?MtO1G1cO&1iQ?MtO1G0UO&1sQMjO,5?TOOQO-E<g-E<gO!)[QlO'#FqOOQO'#KZ'#KZOOQO1G1u1G1uO&1}Q`O1G1tO&2SQ?MtO,5?[OOOW7+'h7+'hOOOO1G/Z1G/ZO&2^Q!dO1G4xOOQ!0Lh7+(Q7+(QP!&zQMhO,5?^O!,TQMhO7+(cO&2eQ`O,5?]O9eQ`O,5?]O$+YQ`O,5?]OOQO-E<o-E<oO&2sQ`O1G6bO&2sQ`O1G6bO&2{Q`O1G6bO&3WQMjO7+'zO&3hQ!dO,5?_O&3rQ`O,5?_O!&zQMhO,5?_OOQO-E<q-E<qO&3wQ!dO1G6cO&4RQ`O1G6cO&4ZQ`O1G2kO!&zQMhO1G2kOOQ!0Lb1G2i1G2iOOQ!0Lb1G2j1G2jO%4hQpO1G2iO!CUQpO1G2iOCwQ`O1G2iOOQ!0Lb1G2q1G2qO&4`QpO1G2iO&4nQ`O1G2kO$+YQ`O1G2jOCwQ`O1G2jO$$wQlO1G2kO&4vQ`O1G2jO&5jQMjO,5?aOOQ!0Lh-E<t-E<tO&6]QMjO,5?cOOQ!0Lh-E<v-E<vO!,TQMhO7++]O&6gQMjO7++]O&6qQMjO7++]OOQ!0Lh1G/c1G/cO&7OQ`O1G/cOOQ!0Lh7+'u7+'uO&7TQMjO7+'|O&7eQ!0MxO<<KXOOQ!0Lf<<KX<<KXO&8XQ`O1G0zO!&zQMhO'#IzO&8^Q`O,5@xO&:`Q!fO<<LPO!&zQMhO1G2nO&:gQ!0LrO1G2nOOQ[<<G{<<G{O!ByQ!0LrO<<G{O&:xQ!0MxO<<I{OOQ!0Lf<<I{<<I{OOQO,5?l,5?lO&;lQ`O,5?lO&;qQ`O,5?lOOQO-E=O-E=OO&<PQ`O1G6kO&<PQ`O1G6kO9kQ`O1G6kO@zQ`O<<LlOOQ[<<Ll<<LlO&<XQ`O<<LlO9uQ!0LrO<<LlO9kQ`O<<LlOOQ[<<LX<<LXO%:yQ!0MvO<<LXOOQ[<<LY<<LYO!E^Q`O<<LYO&<^QpO'#I|O&<iQ`O,5@|O!)[QlO,5@|OOQ[1G3W1G3WOOQO'#JO'#JOO9uQ!0LrO'#JOO&<qQpO,5=uOOQ[,5=u,5=uO&<xQpO'#EgO&=PQpO'#GeO&=UQ`O7+(zO&=ZQ`O7+(zOOQ[7+(z7+(zO!&zQMhO7+(zO%[QlO7+(zO&=cQ`O7+(zOOQ[7+(|7+(|O9uQ!0LrO7+(|O$%dQ`O7+(|O9`Q`O7+(|O!CUQpO7+(|O&=nQ`O,5?kOOQO-E<}-E<}OOQO'#H^'#H^O&=yQ`O1G6iO9uQ!0LrO<<GqOOQ[<<Gq<<GqO@zQ`O<<GqO&>RQ`O7+,WO&>WQ`O7+,XO%[QlO7+,WO%[QlO7+,XOOQ[7+)V7+)VO&>]Q`O7+)VO&>bQlO7+)VO&>iQ`O7+)VOOQ[<<Ly<<LyOOQ[<<L{<<L{OOQ[-E=Q-E=QOOQ[1G3z1G3zO&>nQ`O,5>aOOQ[,5>c,5>cO&>sQ`O1G4QO9eQ`O7+&fO!)[QlO7+&fOOQO7+%_7+%_O&>xQ?MtO1G6ZO?YQ`O7+%_OOQ!0Lf<<Ia<<IaOOQ!0Lf<<Iz<<IzO?YQ`O<<IzOOQO<<Is<<IsO$AlQ!0MxO<<IsO%[QlO<<IsOOQO<<Id<<IdO!ByQ!0LrO<<IdO&?SQ!0LrO<<IsO&?_Q!0MxO<= ^O&?oQ`O<= ]OOQO7+*_7+*_O9eQ`O7+*_OOQ[ANAkANAkO&?wQ!fOANAkO!&zQMhOANAkO#(ZQ`OANAkO4UQ!fOANAkO&@OQ`OANAkO%[QlOANAkO&@WQ!0MzO7+'zO&BiQ!0MzO,5?aO&DtQ!0MzO,5?cO&GPQ!0MzO7+'|O&IbQ!fO1G4lO&IlQ?MtO7+&aO&KpQ?MvO,5=XO&MwQ?MvO,5=ZO&NXQ?MvO,5=XO&NiQ?MvO,5=ZO&NyQ?MvO,59uO'#PQ?MvO,5<kO'%SQ?MvO,5<mO''hQ?MvO,5<{O')^Q?MtO7+'kO')kQ?MtO7+'mO')xQ`O,5<]OOQO7+'`7+'`OOQ!0Lh7+*d7+*dO')}QMjO<<K}OOQO1G4w1G4wO'*UQ`O1G4wO'*aQ`O1G4wO'*oQ`O7++|O'*oQ`O7++|O!&zQMhO1G4yO'*wQ!dO1G4yO'+RQ`O7++}O'+ZQ`O7+(VO'+fQ!dO7+(VOOQ!0Lb7+(T7+(TOOQ!0Lb7+(U7+(UO!CUQpO7+(TOCwQ`O7+(TO'+pQ`O7+(VO!&zQMhO7+(VO$+YQ`O7+(UO'+uQ`O7+(VOCwQ`O7+(UO'+}QMjO<<NwO!,TQMhO<<NwOOQ!0Lh7+$}7+$}O',XQ!dO,5?fOOQO-E<x-E<xO',cQ!0MvO7+(YO!&zQMhO7+(YOOQ[AN=gAN=gO9kQ`O1G5WOOQO1G5W1G5WO',sQ`O1G5WO',xQ`O7+,VO',xQ`O7+,VO9uQ!0LrOANBWO@zQ`OANBWOOQ[ANBWANBWO'-QQ`OANBWOOQ[ANAsANAsOOQ[ANAtANAtO'-VQ`O,5?hOOQO-E<z-E<zO'-bQ?MtO1G6hOOQO,5?j,5?jOOQO-E<|-E<|OOQ[1G3a1G3aO'-lQ`O,5=POOQ[<<Lf<<LfO!&zQMhO<<LfO&=UQ`O<<LfO'-qQ`O<<LfO%[QlO<<LfOOQ[<<Lh<<LhO9uQ!0LrO<<LhO$%dQ`O<<LhO9`Q`O<<LhO'-yQpO1G5VO'.UQ`O7+,TOOQ[AN=]AN=]O9uQ!0LrOAN=]OOQ[<= r<= rOOQ[<= s<= sO'.^Q`O<= rO'.cQ`O<= sOOQ[<<Lq<<LqO'.hQ`O<<LqO'.mQlO<<LqOOQ[1G3{1G3{O?YQ`O7+)lO'.tQ`O<<JQO'/PQ?MtO<<JQOOQO<<Hy<<HyOOQ!0LfAN?fAN?fOOQOAN?_AN?_O$AlQ!0MxOAN?_OOQOAN?OAN?OO%[QlOAN?_OOQO<<My<<MyOOQ[G27VG27VO!&zQMhOG27VO#(ZQ`OG27VO'/ZQ!fOG27VO4UQ!fOG27VO'/bQ`OG27VO'/jQ?MtO<<JfO'/wQ?MvO1G2`O'1mQ?MvO,5?aO'3pQ?MvO,5?cO'5sQ?MvO1G2sO'7vQ?MvO1G2uO'9yQ?MtO<<KXO':WQ?MtO<<I{OOQO1G1w1G1wO!,TQMhOANAiOOQO7+*c7+*cO':eQ`O7+*cO':pQ`O<= hO':xQ!dO7+*eOOQ!0Lb<<Kq<<KqO$+YQ`O<<KqOCwQ`O<<KqO';SQ`O<<KqO!&zQMhO<<KqOOQ!0Lb<<Ko<<KoO!CUQpO<<KoO';_Q!dO<<KqOOQ!0Lb<<Kp<<KpO';iQ`O<<KqO!&zQMhO<<KqO$+YQ`O<<KpO';nQMjOANDcO';xQ!0MvO<<KtOOQO7+*r7+*rO9kQ`O7+*rO'<YQ`O<= qOOQ[G27rG27rO9uQ!0LrOG27rO@zQ`OG27rO!)[QlO1G5SO'<bQ`O7+,SO'<jQ`O1G2kO&=UQ`OANBQOOQ[ANBQANBQO!&zQMhOANBQO'<oQ`OANBQOOQ[ANBSANBSO9uQ!0LrOANBSO$%dQ`OANBSOOQO'#H_'#H_OOQO7+*q7+*qOOQ[G22wG22wOOQ[ANE^ANE^OOQ[ANE_ANE_OOQ[ANB]ANB]O'<wQ`OANB]OOQ[<<MW<<MWO!)[QlOAN?lOOQOG24yG24yO$AlQ!0MxOG24yO#(ZQ`OLD,qOOQ[LD,qLD,qO!&zQMhOLD,qO'<|Q!fOLD,qO'=TQ?MvO7+'zO'>yQ?MvO,5?aO'@|Q?MvO,5?cO'CPQ?MvO7+'|O'DuQMjOG27TOOQO<<M}<<M}OOQ!0LbANA]ANA]O$+YQ`OANA]OCwQ`OANA]O'EVQ!dOANA]OOQ!0LbANAZANAZO'E^Q`OANA]O!&zQMhOANA]O'EiQ!dOANA]OOQ!0LbANA[ANA[OOQO<<N^<<N^OOQ[LD-^LD-^O9uQ!0LrOLD-^O'EsQ?MtO7+*nOOQO'#Gf'#GfOOQ[G27lG27lO&=UQ`OG27lO!&zQMhOG27lOOQ[G27nG27nO9uQ!0LrOG27nOOQ[G27wG27wO'E}Q?MtOG25WOOQOLD*eLD*eOOQ[!$(!]!$(!]O#(ZQ`O!$(!]O!&zQMhO!$(!]O'FXQ!0MzOG27TOOQ!0LbG26wG26wO$+YQ`OG26wO'HjQ`OG26wOCwQ`OG26wO'HuQ!dOG26wO!&zQMhOG26wOOQ[!$(!x!$(!xOOQ[LD-WLD-WO&=UQ`OLD-WOOQ[LD-YLD-YOOQ[!)9Ew!)9EwO#(ZQ`O!)9EwOOQ!0LbLD,cLD,cO$+YQ`OLD,cOCwQ`OLD,cO'H|Q`OLD,cO'IXQ!dOLD,cOOQ[!$(!r!$(!rOOQ[!.K;c!.K;cO'I`Q?MvOG27TOOQ!0Lb!$( }!$( }O$+YQ`O!$( }OCwQ`O!$( }O'KUQ`O!$( }OOQ!0Lb!)9Ei!)9EiO$+YQ`O!)9EiOCwQ`O!)9EiOOQ!0Lb!.K;T!.K;TO$+YQ`O!.K;TOOQ!0Lb!4/0o!4/0oO!)[QlO'#DzO1PQ`O'#EXO'KaQ!fO'#JrO'KhQ!L^O'#DvO'KoQlO'#EOO'KvQ!fO'#CiO'N^Q!fO'#CiO!)[QlO'#EQO'NnQlO,5;ZO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO'#IpO(!qQ`O,5<iO!)[QlO,5;eO(!yQMhO,5;eO($dQMhO,5;eO!)[QlO,5;wO!&zQMhO'#GmO(!yQMhO'#GmO!&zQMhO'#GoO(!yQMhO'#GoO1SQ`O'#DZO1SQ`O'#DZO!&zQMhO'#GPO(!yQMhO'#GPO!&zQMhO'#GRO(!yQMhO'#GRO!&zQMhO'#GaO(!yQMhO'#GaO!)[QlO,5:jO($kQpO'#D_O($uQpO'#JvO!)[QlO,5@oO'NnQlO1G0uO(%PQ?MtO'#CiO!)[QlO1G2PO!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO(%ZQ!dO'#CrO!&zQMhO,5<tO(!yQMhO,5<tO'NnQlO1G2RO!)[QlO7+&zO!&zQMhO1G2`O(!yQMhO1G2`O!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO!&zQMhO1G2bO(!yQMhO1G2bO'NnQlO7+'mO'NnQlO7+&aO!&zQMhOANAiO(!yQMhOANAiO(%nQ`O'#EoO(%sQ`O'#EoO(%{Q`O'#F]O(&QQ`O'#EyO(&VQ`O'#KTO(&bQ`O'#KRO(&mQ`O,5;ZO(&rQMjO,5<eO(&yQ`O'#GYO('OQ`O'#GYO('TQ`O,5<eO(']Q`O,5<gO('eQ`O,5;ZO('mQ?MtO1G1`O('tQ`O,5<tO('yQ`O,5<tO((OQ`O,5<vO((TQ`O,5<vO((YQ`O1G2RO((_Q`O1G0uO((dQMjO<<K}O((kQMjO<<K}O((rQMhO'#F|O9`Q`O'#F{OAuQ`O'#EnO!)[QlO,5;tO!3oQ`O'#GYO!3oQ`O'#GYO!3oQ`O'#G[O!3oQ`O'#G[O!,TQMhO7+(cO!,TQMhO7+(cO%.zQ!dO1G2wO%.zQ!dO1G2wO!&zQMhO,5=]O!&zQMhO,5=]",
        stateData: "()x~O'|OS'}OSTOS(ORQ~OPYOQYOSfOY!VOaqOdzOeyOl!POpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!uwO!xxO!|]O$W|O$niO%h}O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO&W!WO&^!XO&`!YO&b!ZO&d![O&g!]O&m!^O&s!_O&u!`O&w!aO&y!bO&{!cO(TSO(VTO(YUO(aVO(o[O~OWtO~P`OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa!wOs!nO!S!oO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!xO#W!pO#X!pO#[!zO#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O(O!{O~OP]XR]X[]Xa]Xj]Xr]X!Q]X!S]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X'z]X(a]X(r]X(y]X(z]X~O!g%RX~P(qO_!}O(V#PO(W!}O(X#PO~O_#QO(X#PO(Y#PO(Z#QO~Ox#SO!U#TO(b#TO(c#VO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T<ZO(VTO(YUO(aVO(o[O~O![#ZO!]#WO!Y(hP!Y(vP~P+}O!^#cO~P`OPYOQYOSfOd!jOe!iOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(VTO(YUO(aVO(o[O~Op#mO![#iO!|]O#i#lO#j#iO(T<[O!k(sP~P.iO!l#oO(T#nO~O!x#sO!|]O%h#tO~O#k#uO~O!g#vO#k#uO~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!]$_O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa(fX'z(fX'w(fX!k(fX!Y(fX!_(fX%i(fX!g(fX~P1qO#S$dO#`$eO$Q$eOP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX!_(gX%i(gX~Oa(gX'z(gX'w(gX!Y(gX!k(gXv(gX!g(gX~P4UO#`$eO~O$]$hO$_$gO$f$mO~OSfO!_$nO$i$oO$k$qO~Oh%VOj%dOk%dOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T$sO(VTO(YUO(a$uO(y$}O(z%POg(^P~Ol%[O~P7eO!l%eO~O!S%hO!_%iO(T%gO~O!g%mO~Oa%nO'z%nO~O!Q%rO~P%[O(U!lO~P%[O%n%vO~P%[Oh%VO!l%eO(T%gO(U!lO~Oe%}O!l%eO(T%gO~Oj$RO~O!_&PO(T%gO(U!lO(VTO(YUO`)WP~O!Q&SO!l&RO%j&VO&T&WO~P;SO!x#sO~O%s&YO!S)SX!_)SX(T)SX~O(T&ZO~Ol!PO!u&`O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO~Od&eOe&dO!x&bO%h&cO%{&aO~P<bOd&hOeyOl!PO!_&gO!u&`O!xxO!|]O%h}O%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO~Ob&kO#`&nO%j&iO(U!lO~P=gO!l&oO!u&sO~O!l#oO~O!_XO~Oa%nO'x&{O'z%nO~Oa%nO'x'OO'z%nO~Oa%nO'x'QO'z%nO~O'w]X!Y]Xv]X!k]X&[]X!_]X%i]X!g]X~P(qO!b'_O!c'WO!d'WO(U!lO(VTO(YUO~Os'UO!S'TO!['XO(e'SO!^(iP!^(xP~P@nOn'bO!_'`O(T%gO~Oe'gO!l%eO(T%gO~O!Q&SO!l&RO~Os!nO!S!oO!|<VO#T!pO#U!pO#W!pO#X!pO(U!lO(VTO(YUO(e!mO(o!sO~O!b'mO!c'lO!d'lO#V!pO#['nO#]'nO~PBYOa%nOh%VO!g#vO!l%eO'z%nO(r'pO~O!p'tO#`'rO~PChOs!nO!S!oO(VTO(YUO(e!mO(o!sO~O!_XOs(mX!S(mX!b(mX!c(mX!d(mX!|(mX#T(mX#U(mX#V(mX#W(mX#X(mX#[(mX#](mX(U(mX(V(mX(Y(mX(e(mX(o(mX~O!c'lO!d'lO(U!lO~PDWO(P'xO(Q'xO(R'zO~O_!}O(V'|O(W!}O(X'|O~O_#QO(X'|O(Y'|O(Z#QO~Ov(OO~P%[Ox#SO!U#TO(b#TO(c(RO~O![(TO!Y'WX!Y'^X!]'WX!]'^X~P+}O!](VO!Y(hX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!](VO!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~O!Y(hX~PHRO!Y([O~O!Y(uX!](uX!g(uX!k(uX(r(uX~O#`(uX#k#dX!^(uX~PJUO#`(]O!Y(wX!](wX~O!](^O!Y(vX~O!Y(aO~O#`$eO~PJUO!^(bO~P`OR#zO!Q#yO!S#{O!l#xO(aVOP!na[!naj!nar!na!]!na!p!na#R!na#n!na#o!na#p!na#q!na#r!na#s!na#t!na#u!na#v!na#x!na#z!na#{!na(r!na(y!na(z!na~Oa!na'z!na'w!na!Y!na!k!nav!na!_!na%i!na!g!na~PKlO!k(cO~O!g#vO#`(dO(r'pO!](tXa(tX'z(tX~O!k(tX~PNXO!S%hO!_%iO!|]O#i(iO#j(hO(T%gO~O!](jO!k(sX~O!k(lO~O!S%hO!_%iO#j(hO(T%gO~OP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~O!g#vO!k(gX~P! uOR(nO!Q(mO!l#xO#S$dO!|!{a!S!{a~O!x!{a%h!{a!_!{a#i!{a#j!{a(T!{a~P!#vO!x(rO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~O#k(xO~O![(zO!k(kP~P%[O(e(|O(o[O~O!S)OO!l#xO(e(|O(o[O~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]$_Oa$qa'z$qa'w$qa!k$qa!Y$qa!_$qa%i$qa!g$qa~Ol)dO~P!&zOh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Og(pP~P!,TO!Q)iO!g)hO!_$^X$Z$^X$]$^X$_$^X$f$^X~O!g)hO!_({X$Z({X$]({X$_({X$f({X~O!Q)iO~P!.^O!Q)iO!_({X$Z({X$]({X$_({X$f({X~O!_)kO$Z)oO$])jO$_)jO$f)pO~O![)sO~P!)[O$]$hO$_$gO$f)wO~On$zX!Q$zX#S$zX'y$zX(y$zX(z$zX~OgmXg$zXnmX!]mX#`mX~P!0SOx)yO(b)zO(c)|O~On*VO!Q*OO'y*PO(y$}O(z%PO~Og)}O~P!1WOg*WO~Oh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S*YO!_*ZO!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op*`O![*^O(T*XO!k)OP~P!1uO#k*aO~O!l*bO~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T*dO(VTO(YUO(a$uO(y$}O(z%PO~O![*gO!Y)PP~P!3tOr*sOs!nO!S*iO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO(e!mO~O!^*pO~P!5iO#S$dOn(`X!Q(`X'y(`X(y(`X(z(`X!](`X#`(`X~Og(`X$O(`X~P!6kOn*xO#`*wOg(_X!](_X~O!]*yOg(^X~Oj%dOk%dOl%dO(T&ZOg(^P~Os*|O~Og)}O(T&ZO~O!l+SO~O(T(vO~Op+WO!S%hO![#iO!_%iO!|]O#i#lO#j#iO(T%gO!k(sP~O!g#vO#k+XO~O!S%hO![+ZO!](^O!_%iO(T%gO!Y(vP~Os'[O!S+]O![+[O(VTO(YUO(e(|O~O!^(xP~P!9|O!]+^Oa)TX'z)TX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa!ja!]!ja'z!ja'w!ja!Y!ja!k!jav!ja!_!ja%i!ja!g!ja~P!:tOR#zO!Q#yO!S#{O!l#xO(aVOP!ra[!raj!rar!ra!]!ra!p!ra#R!ra#n!ra#o!ra#p!ra#q!ra#r!ra#s!ra#t!ra#u!ra#v!ra#x!ra#z!ra#{!ra(r!ra(y!ra(z!ra~Oa!ra'z!ra'w!ra!Y!ra!k!rav!ra!_!ra%i!ra!g!ra~P!=[OR#zO!Q#yO!S#{O!l#xO(aVOP!ta[!taj!tar!ta!]!ta!p!ta#R!ta#n!ta#o!ta#p!ta#q!ta#r!ta#s!ta#t!ta#u!ta#v!ta#x!ta#z!ta#{!ta(r!ta(y!ta(z!ta~Oa!ta'z!ta'w!ta!Y!ta!k!tav!ta!_!ta%i!ta!g!ta~P!?rOh%VOn+gO!_'`O%i+fO~O!g+iOa(]X!_(]X'z(]X!](]X~Oa%nO!_XO'z%nO~Oh%VO!l%eO~Oh%VO!l%eO(T%gO~O!g#vO#k(xO~Ob+tO%j+uO(T+qO(VTO(YUO!^)XP~O!]+vO`)WX~O[+zO~O`+{O~O!_&PO(T%gO(U!lO`)WP~O%j,OO~P;SOh%VO#`,SO~Oh%VOn,VO!_$|O~O!_,XO~O!Q,ZO!_XO~O%n%vO~O!x,`O~Oe,eO~Ob,fO(T#nO(VTO(YUO!^)VP~Oe%}O~O%j!QO(T&ZO~P=gO[,kO`,jO~OPYOQYOSfOdzOeyOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!iuO!lZO!oYO!pYO!qYO!svO!xxO!|]O$niO%h}O(VTO(YUO(aVO(o[O~O!_!eO!u!gO$W!kO(T!dO~P!FyO`,jOa%nO'z%nO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa,pOl!OO!uwO%l!OO%m!OO%n!OO~P!IcO!l&oO~O&^,vO~O!_,xO~O&o,zO&q,{OP&laQ&laS&laY&laa&lad&lae&lal&lap&lar&las&lat&laz&la|&la!O&la!S&la!W&la!X&la!_&la!i&la!l&la!o&la!p&la!q&la!s&la!u&la!x&la!|&la$W&la$n&la%h&la%j&la%l&la%m&la%n&la%q&la%s&la%v&la%w&la%y&la&W&la&^&la&`&la&b&la&d&la&g&la&m&la&s&la&u&la&w&la&y&la&{&la'w&la(T&la(V&la(Y&la(a&la(o&la!^&la&e&lab&la&j&la~O(T-QO~Oh!eX!]!RX!^!RX!g!RX!g!eX!l!eX#`!RX~O!]!eX!^!eX~P#!iO!g-VO#`-UOh(jX!]#hX!^#hX!g(jX!l(jX~O!](jX!^(jX~P##[Oh%VO!g-XO!l%eO!]!aX!^!aX~Os!nO!S!oO(VTO(YUO(e!mO~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(VTO(YUO(aVO(o[O~O(T=QO~P#$qO!]-]O!^(iX~O!^-_O~O!g-VO#`-UO!]#hX!^#hX~O!]-`O!^(xX~O!^-bO~O!c-cO!d-cO(U!lO~P#$`O!^-fO~P'_On-iO!_'`O~O!Y-nO~Os!{a!b!{a!c!{a!d!{a#T!{a#U!{a#V!{a#W!{a#X!{a#[!{a#]!{a(U!{a(V!{a(Y!{a(e!{a(o!{a~P!#vO!p-sO#`-qO~PChO!c-uO!d-uO(U!lO~PDWOa%nO#`-qO'z%nO~Oa%nO!g#vO#`-qO'z%nO~Oa%nO!g#vO!p-sO#`-qO'z%nO(r'pO~O(P'xO(Q'xO(R-zO~Ov-{O~O!Y'Wa!]'Wa~P!:tO![.PO!Y'WX!]'WX~P%[O!](VO!Y(ha~O!Y(ha~PHRO!](^O!Y(va~O!S%hO![.TO!_%iO(T%gO!Y'^X!]'^X~O#`.VO!](ta!k(taa(ta'z(ta~O!g#vO~P#,wO!](jO!k(sa~O!S%hO!_%iO#j.ZO(T%gO~Op.`O!S%hO![.]O!_%iO!|]O#i._O#j.]O(T%gO!]'aX!k'aX~OR.dO!l#xO~Oh%VOn.gO!_'`O%i.fO~Oa#ci!]#ci'z#ci'w#ci!Y#ci!k#civ#ci!_#ci%i#ci!g#ci~P!:tOn>]O!Q*OO'y*PO(y$}O(z%PO~O#k#_aa#_a#`#_a'z#_a!]#_a!k#_a!_#_a!Y#_a~P#/sO#k(`XP(`XR(`X[(`Xa(`Xj(`Xr(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X'z(`X(a(`X(r(`X!k(`X!Y(`X'w(`Xv(`X!_(`X%i(`X!g(`X~P!6kO!].tO!k(kX~P!:tO!k.wO~O!Y.yO~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mia#mij#mir#mi!]#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#n#mi~P#3cO#n$OO~P#3cOP$[OR#zOr$aO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO[#mia#mij#mi!]#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#r#mi~P#6QO#r$QO~P#6QOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO(aVOa#mi!]#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#v#mi~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO(aVO(z#}Oa#mi!]#mi#z#mi#{#mi'z#mi(r#mi(y#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#x$UO~P#;VO#x#mi~P#;VO#v$SO~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO(aVO(y#|O(z#}Oa#mi!]#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#z#mi~P#={O#z$WO~P#={OP]XR]X[]Xj]Xr]X!Q]X!S]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X!]]X!^]X~O$O]X~P#@jOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO#z<gO#{<hO(aVO(r$YO(y#|O(z#}O~O$O.{O~P#BwO#S$dO#`<nO$Q<nO$O(gX!^(gX~P! uOa'da!]'da'z'da'w'da!k'da!Y'dav'da!_'da%i'da!g'da~P!:tO[#mia#mij#mir#mi!]#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO(y#mi(z#mi~P#EyOn>]O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P#EyO!]/POg(pX~P!1WOg/RO~Oa$Pi!]$Pi'z$Pi'w$Pi!Y$Pi!k$Piv$Pi!_$Pi%i$Pi!g$Pi~P!:tO$]/SO$_/SO~O$]/TO$_/TO~O!g)hO#`/UO!_$cX$Z$cX$]$cX$_$cX$f$cX~O![/VO~O!_)kO$Z/XO$])jO$_)jO$f/YO~O!]<iO!^(fX~P#BwO!^/ZO~O!g)hO$f({X~O$f/]O~Ov/^O~P!&zOx)yO(b)zO(c/aO~O!S/dO~O(y$}On%aa!Q%aa'y%aa(z%aa!]%aa#`%aa~Og%aa$O%aa~P#L{O(z%POn%ca!Q%ca'y%ca(y%ca!]%ca#`%ca~Og%ca$O%ca~P#MnO!]fX!gfX!kfX!k$zX(rfX~P!0SOp%WO![/mO!](^O(T/lO!Y(vP!Y)PP~P!1uOr*sO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO~Os<}O!S/nO![+[O!^*pO(e<|O!^(xP~P$ [O!k/oO~P#/sO!]/pO!g#vO(r'pO!k)OX~O!k/uO~OnoX!QoX'yoX(yoX(zoX~O!g#vO!koX~P$#OOp/wO!S%hO![*^O!_%iO(T%gO!k)OP~O#k/xO~O!Y$zX!]$zX!g%RX~P!0SO!]/yO!Y)PX~P#/sO!g/{O~O!Y/}O~OpkO(T0OO~P.iOh%VOr0TO!g#vO!l%eO(r'pO~O!g+iO~Oa%nO!]0XO'z%nO~O!^0ZO~P!5iO!c0[O!d0[O(U!lO~P#$`Os!nO!S0]O(VTO(YUO(e!mO~O#[0_O~Og%aa!]%aa#`%aa$O%aa~P!1WOg%ca!]%ca#`%ca$O%ca~P!1WOj%dOk%dOl%dO(T&ZOg'mX!]'mX~O!]*yOg(^a~Og0hO~On0jO#`0iOg(_a!](_a~OR0kO!Q0kO!S0lO#S$dOn}a'y}a(y}a(z}a!]}a#`}a~Og}a$O}a~P$(cO!Q*OO'y*POn$sa(y$sa(z$sa!]$sa#`$sa~Og$sa$O$sa~P$)_O!Q*OO'y*POn$ua(y$ua(z$ua!]$ua#`$ua~Og$ua$O$ua~P$*QO#k0oO~Og%Ta!]%Ta#`%Ta$O%Ta~P!1WO!g#vO~O#k0rO~O!]+^Oa)Ta'z)Ta~OR#zO!Q#yO!S#{O!l#xO(aVOP!ri[!rij!rir!ri!]!ri!p!ri#R!ri#n!ri#o!ri#p!ri#q!ri#r!ri#s!ri#t!ri#u!ri#v!ri#x!ri#z!ri#{!ri(r!ri(y!ri(z!ri~Oa!ri'z!ri'w!ri!Y!ri!k!riv!ri!_!ri%i!ri!g!ri~P$+oOh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op0{O%]0|O(T0zO~P$.VO!g+iOa(]a!_(]a'z(]a!](]a~O#k1SO~O[]X!]fX!^fX~O!]1TO!^)XX~O!^1VO~O[1WO~Ob1YO(T+qO(VTO(YUO~O!_&PO(T%gO`'uX!]'uX~O!]+vO`)Wa~O!k1]O~P!:tO[1`O~O`1aO~O#`1fO~On1iO!_$|O~O(e(|O!^)UP~Oh%VOn1rO!_1oO%i1qO~O[1|O!]1zO!^)VX~O!^1}O~O`2POa%nO'z%nO~O(T#nO(VTO(YUO~O#S$dO#`$eO$Q$eOP(gXR(gX[(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~Oj2SO&[2TOa(gX~P$3pOj2SO#`$eO&[2TO~Oa2VO~P%[Oa2XO~O&e2[OP&ciQ&ciS&ciY&cia&cid&cie&cil&cip&cir&cis&cit&ciz&ci|&ci!O&ci!S&ci!W&ci!X&ci!_&ci!i&ci!l&ci!o&ci!p&ci!q&ci!s&ci!u&ci!x&ci!|&ci$W&ci$n&ci%h&ci%j&ci%l&ci%m&ci%n&ci%q&ci%s&ci%v&ci%w&ci%y&ci&W&ci&^&ci&`&ci&b&ci&d&ci&g&ci&m&ci&s&ci&u&ci&w&ci&y&ci&{&ci'w&ci(T&ci(V&ci(Y&ci(a&ci(o&ci!^&cib&ci&j&ci~Ob2bO!^2`O&j2aO~P`O!_XO!l2dO~O&q,{OP&liQ&liS&liY&lia&lid&lie&lil&lip&lir&lis&lit&liz&li|&li!O&li!S&li!W&li!X&li!_&li!i&li!l&li!o&li!p&li!q&li!s&li!u&li!x&li!|&li$W&li$n&li%h&li%j&li%l&li%m&li%n&li%q&li%s&li%v&li%w&li%y&li&W&li&^&li&`&li&b&li&d&li&g&li&m&li&s&li&u&li&w&li&y&li&{&li'w&li(T&li(V&li(Y&li(a&li(o&li!^&li&e&lib&li&j&li~O!Y2jO~O!]!aa!^!aa~P#BwOs!nO!S!oO![2pO(e!mO!]'XX!^'XX~P@nO!]-]O!^(ia~O!]'_X!^'_X~P!9|O!]-`O!^(xa~O!^2wO~P'_Oa%nO#`3QO'z%nO~Oa%nO!g#vO#`3QO'z%nO~Oa%nO!g#vO!p3UO#`3QO'z%nO(r'pO~Oa%nO'z%nO~P!:tO!]$_Ov$qa~O!Y'Wi!]'Wi~P!:tO!](VO!Y(hi~O!](^O!Y(vi~O!Y(wi!](wi~P!:tO!](ti!k(tia(ti'z(ti~P!:tO#`3WO!](ti!k(tia(ti'z(ti~O!](jO!k(si~O!S%hO!_%iO!|]O#i3]O#j3[O(T%gO~O!S%hO!_%iO#j3[O(T%gO~On3dO!_'`O%i3cO~Oh%VOn3dO!_'`O%i3cO~O#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aav%aa!_%aa%i%aa!g%aa~P#L{O#k%caP%caR%ca[%caa%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%cav%ca!_%ca%i%ca!g%ca~P#MnO#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!]%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aa#`%aav%aa!_%aa%i%aa!g%aa~P#/sO#k%caP%caR%ca[%caa%caj%car%ca!S%ca!]%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%ca#`%cav%ca!_%ca%i%ca!g%ca~P#/sO#k}aP}a[}aa}aj}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a'z}a(a}a(r}a!k}a!Y}a'w}av}a!_}a%i}a!g}a~P$(cO#k$saP$saR$sa[$saa$saj$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa'z$sa(a$sa(r$sa!k$sa!Y$sa'w$sav$sa!_$sa%i$sa!g$sa~P$)_O#k$uaP$uaR$ua[$uaa$uaj$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua'z$ua(a$ua(r$ua!k$ua!Y$ua'w$uav$ua!_$ua%i$ua!g$ua~P$*QO#k%TaP%TaR%Ta[%Taa%Taj%Tar%Ta!S%Ta!]%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta'z%Ta(a%Ta(r%Ta!k%Ta!Y%Ta'w%Ta#`%Tav%Ta!_%Ta%i%Ta!g%Ta~P#/sOa#cq!]#cq'z#cq'w#cq!Y#cq!k#cqv#cq!_#cq%i#cq!g#cq~P!:tO![3lO!]'YX!k'YX~P%[O!].tO!k(ka~O!].tO!k(ka~P!:tO!Y3oO~O$O!na!^!na~PKlO$O!ja!]!ja!^!ja~P#BwO$O!ra!^!ra~P!=[O$O!ta!^!ta~P!?rOg']X!]']X~P!,TO!]/POg(pa~OSfO!_4TO$d4UO~O!^4YO~Ov4ZO~P#/sOa$mq!]$mq'z$mq'w$mq!Y$mq!k$mqv$mq!_$mq%i$mq!g$mq~P!:tO!Y4]O~P!&zO!S4^O~O!Q*OO'y*PO(z%POn'ia(y'ia!]'ia#`'ia~Og'ia$O'ia~P%-fO!Q*OO'y*POn'ka(y'ka(z'ka!]'ka#`'ka~Og'ka$O'ka~P%.XO(r$YO~P#/sO!YfX!Y$zX!]fX!]$zX!g%RX#`fX~P!0SOp%WO(T=WO~P!1uOp4bO!S%hO![4aO!_%iO(T%gO!]'eX!k'eX~O!]/pO!k)Oa~O!]/pO!g#vO!k)Oa~O!]/pO!g#vO(r'pO!k)Oa~Og$|i!]$|i#`$|i$O$|i~P!1WO![4jO!Y'gX!]'gX~P!3tO!]/yO!Y)Pa~O!]/yO!Y)Pa~P#/sOP]XR]X[]Xj]Xr]X!Q]X!S]X!Y]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~Oj%YX!g%YX~P%2OOj4oO!g#vO~Oh%VO!g#vO!l%eO~Oh%VOr4tO!l%eO(r'pO~Or4yO!g#vO(r'pO~Os!nO!S4zO(VTO(YUO(e!mO~O(y$}On%ai!Q%ai'y%ai(z%ai!]%ai#`%ai~Og%ai$O%ai~P%5oO(z%POn%ci!Q%ci'y%ci(y%ci!]%ci#`%ci~Og%ci$O%ci~P%6bOg(_i!](_i~P!1WO#`5QOg(_i!](_i~P!1WO!k5VO~Oa$oq!]$oq'z$oq'w$oq!Y$oq!k$oqv$oq!_$oq%i$oq!g$oq~P!:tO!Y5ZO~O!]5[O!_)QX~P#/sOa$zX!_$zX%^]X'z$zX!]$zX~P!0SO%^5_OaoX!_oX'zoX!]oX~P$#OOp5`O(T#nO~O%^5_O~Ob5fO%j5gO(T+qO(VTO(YUO!]'tX!^'tX~O!]1TO!^)Xa~O[5kO~O`5lO~O[5pO~Oa%nO'z%nO~P#/sO!]5uO#`5wO!^)UX~O!^5xO~Or6OOs!nO!S*iO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!pO#W!pO#X!pO#[5}O#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O!^5|O~P%;eOn6TO!_1oO%i6SO~Oh%VOn6TO!_1oO%i6SO~Ob6[O(T#nO(VTO(YUO!]'sX!^'sX~O!]1zO!^)Va~O(VTO(YUO(e6^O~O`6bO~Oj6eO&[6fO~PNXO!k6gO~P%[Oa6iO~Oa6iO~P%[Ob2bO!^6nO&j2aO~P`O!g6pO~O!g6rOh(ji!](ji!^(ji!g(ji!l(jir(ji(r(ji~O!]#hi!^#hi~P#BwO#`6sO!]#hi!^#hi~O!]!ai!^!ai~P#BwOa%nO#`6|O'z%nO~Oa%nO!g#vO#`6|O'z%nO~O!](tq!k(tqa(tq'z(tq~P!:tO!](jO!k(sq~O!S%hO!_%iO#j7TO(T%gO~O!_'`O%i7WO~On7[O!_'`O%i7WO~O#k'iaP'iaR'ia['iaa'iaj'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia'z'ia(a'ia(r'ia!k'ia!Y'ia'w'iav'ia!_'ia%i'ia!g'ia~P%-fO#k'kaP'kaR'ka['kaa'kaj'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka'z'ka(a'ka(r'ka!k'ka!Y'ka'w'kav'ka!_'ka%i'ka!g'ka~P%.XO#k$|iP$|iR$|i[$|ia$|ij$|ir$|i!S$|i!]$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i'z$|i(a$|i(r$|i!k$|i!Y$|i'w$|i#`$|iv$|i!_$|i%i$|i!g$|i~P#/sO#k%aiP%aiR%ai[%aia%aij%air%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai'z%ai(a%ai(r%ai!k%ai!Y%ai'w%aiv%ai!_%ai%i%ai!g%ai~P%5oO#k%ciP%ciR%ci[%cia%cij%cir%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci'z%ci(a%ci(r%ci!k%ci!Y%ci'w%civ%ci!_%ci%i%ci!g%ci~P%6bO!]'Ya!k'Ya~P!:tO!].tO!k(ki~O$O#ci!]#ci!^#ci~P#BwOP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mij#mir#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#n#mi~P%NdO#n<_O~P%NdOP$[OR#zOr<kO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO[#mij#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#r#mi~P&!lO#r<aO~P&!lOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO(aVO#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#v#mi~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO(aVO(z#}O#z#mi#{#mi$O#mi(r#mi(y#mi!]#mi!^#mi~O#x<eO~P&&uO#x#mi~P&&uO#v<cO~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO(aVO(y#|O(z#}O#{#mi$O#mi(r#mi!]#mi!^#mi~O#z#mi~P&)UO#z<gO~P&)UOa#|y!]#|y'z#|y'w#|y!Y#|y!k#|yv#|y!_#|y%i#|y!g#|y~P!:tO[#mij#mir#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi!]#mi!^#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO(y#mi(z#mi~P&,QOn>^O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P&,QO#S$dOP(`XR(`X[(`Xj(`Xn(`Xr(`X!Q(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X$O(`X'y(`X(a(`X(r(`X(y(`X(z(`X!](`X!^(`X~O$O$Pi!]$Pi!^$Pi~P#BwO$O!ri!^!ri~P$+oOg']a!]']a~P!1WO!^7nO~O!]'da!^'da~P#BwO!Y7oO~P#/sO!g#vO(r'pO!]'ea!k'ea~O!]/pO!k)Oi~O!]/pO!g#vO!k)Oi~Og$|q!]$|q#`$|q$O$|q~P!1WO!Y'ga!]'ga~P#/sO!g7vO~O!]/yO!Y)Pi~P#/sO!]/yO!Y)Pi~O!Y7yO~Oh%VOr8OO!l%eO(r'pO~Oj8QO!g#vO~Or8TO!g#vO(r'pO~O!Q*OO'y*PO(z%POn'ja(y'ja!]'ja#`'ja~Og'ja$O'ja~P&5RO!Q*OO'y*POn'la(y'la(z'la!]'la#`'la~Og'la$O'la~P&5tOg(_q!](_q~P!1WO#`8VOg(_q!](_q~P!1WO!Y8WO~Og%Oq!]%Oq#`%Oq$O%Oq~P!1WOa$oy!]$oy'z$oy'w$oy!Y$oy!k$oyv$oy!_$oy%i$oy!g$oy~P!:tO!g6rO~O!]5[O!_)Qa~O!_'`OP$TaR$Ta[$Taj$Tar$Ta!Q$Ta!S$Ta!]$Ta!l$Ta!p$Ta#R$Ta#n$Ta#o$Ta#p$Ta#q$Ta#r$Ta#s$Ta#t$Ta#u$Ta#v$Ta#x$Ta#z$Ta#{$Ta(a$Ta(r$Ta(y$Ta(z$Ta~O%i7WO~P&8fO%^8[Oa%[i!_%[i'z%[i!]%[i~Oa#cy!]#cy'z#cy'w#cy!Y#cy!k#cyv#cy!_#cy%i#cy!g#cy~P!:tO[8^O~Ob8`O(T+qO(VTO(YUO~O!]1TO!^)Xi~O`8dO~O(e(|O!]'pX!^'pX~O!]5uO!^)Ua~O!^8nO~P%;eO(o!sO~P$&YO#[8oO~O!_1oO~O!_1oO%i8qO~On8tO!_1oO%i8qO~O[8yO!]'sa!^'sa~O!]1zO!^)Vi~O!k8}O~O!k9OO~O!k9RO~O!k9RO~P%[Oa9TO~O!g9UO~O!k9VO~O!](wi!^(wi~P#BwOa%nO#`9_O'z%nO~O!](ty!k(tya(ty'z(ty~P!:tO!](jO!k(sy~O%i9bO~P&8fO!_'`O%i9bO~O#k$|qP$|qR$|q[$|qa$|qj$|qr$|q!S$|q!]$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q'z$|q(a$|q(r$|q!k$|q!Y$|q'w$|q#`$|qv$|q!_$|q%i$|q!g$|q~P#/sO#k'jaP'jaR'ja['jaa'jaj'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja'z'ja(a'ja(r'ja!k'ja!Y'ja'w'jav'ja!_'ja%i'ja!g'ja~P&5RO#k'laP'laR'la['laa'laj'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la'z'la(a'la(r'la!k'la!Y'la'w'lav'la!_'la%i'la!g'la~P&5tO#k%OqP%OqR%Oq[%Oqa%Oqj%Oqr%Oq!S%Oq!]%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq'z%Oq(a%Oq(r%Oq!k%Oq!Y%Oq'w%Oq#`%Oqv%Oq!_%Oq%i%Oq!g%Oq~P#/sO!]'Yi!k'Yi~P!:tO$O#cq!]#cq!^#cq~P#BwO(y$}OP%aaR%aa[%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa$O%aa(a%aa(r%aa!]%aa!^%aa~On%aa!Q%aa'y%aa(z%aa~P&IyO(z%POP%caR%ca[%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca$O%ca(a%ca(r%ca!]%ca!^%ca~On%ca!Q%ca'y%ca(y%ca~P&LQOn>^O!Q*OO'y*PO(z%PO~P&IyOn>^O!Q*OO'y*PO(y$}O~P&LQOR0kO!Q0kO!S0lO#S$dOP}a[}aj}an}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a$O}a'y}a(a}a(r}a(y}a(z}a!]}a!^}a~O!Q*OO'y*POP$saR$sa[$saj$san$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa$O$sa(a$sa(r$sa(y$sa(z$sa!]$sa!^$sa~O!Q*OO'y*POP$uaR$ua[$uaj$uan$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua$O$ua(a$ua(r$ua(y$ua(z$ua!]$ua!^$ua~On>^O!Q*OO'y*PO(y$}O(z%PO~OP%TaR%Ta[%Taj%Tar%Ta!S%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta$O%Ta(a%Ta(r%Ta!]%Ta!^%Ta~P''VO$O$mq!]$mq!^$mq~P#BwO$O$oq!]$oq!^$oq~P#BwO!^9oO~O$O9pO~P!1WO!g#vO!]'ei!k'ei~O!g#vO(r'pO!]'ei!k'ei~O!]/pO!k)Oq~O!Y'gi!]'gi~P#/sO!]/yO!Y)Pq~Or9wO!g#vO(r'pO~O[9yO!Y9xO~P#/sO!Y9xO~Oj:PO!g#vO~Og(_y!](_y~P!1WO!]'na!_'na~P#/sOa%[q!_%[q'z%[q!]%[q~P#/sO[:UO~O!]1TO!^)Xq~O`:YO~O#`:ZO!]'pa!^'pa~O!]5uO!^)Ui~P#BwO!S:]O~O!_1oO%i:`O~O(VTO(YUO(e:eO~O!]1zO!^)Vq~O!k:hO~O!k:iO~O!k:jO~O!k:jO~P%[O#`:mO!]#hy!^#hy~O!]#hy!^#hy~P#BwO%i:rO~P&8fO!_'`O%i:rO~O$O#|y!]#|y!^#|y~P#BwOP$|iR$|i[$|ij$|ir$|i!S$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i$O$|i(a$|i(r$|i!]$|i!^$|i~P''VO!Q*OO'y*PO(z%POP'iaR'ia['iaj'ian'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia$O'ia(a'ia(r'ia(y'ia!]'ia!^'ia~O!Q*OO'y*POP'kaR'ka['kaj'kan'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka$O'ka(a'ka(r'ka(y'ka(z'ka!]'ka!^'ka~O(y$}OP%aiR%ai[%aij%ain%air%ai!Q%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai$O%ai'y%ai(a%ai(r%ai(z%ai!]%ai!^%ai~O(z%POP%ciR%ci[%cij%cin%cir%ci!Q%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci$O%ci'y%ci(a%ci(r%ci(y%ci!]%ci!^%ci~O$O$oy!]$oy!^$oy~P#BwO$O#cy!]#cy!^#cy~P#BwO!g#vO!]'eq!k'eq~O!]/pO!k)Oy~O!Y'gq!]'gq~P#/sOr:|O!g#vO(r'pO~O[;QO!Y;PO~P#/sO!Y;PO~Og(_!R!](_!R~P!1WOa%[y!_%[y'z%[y!]%[y~P#/sO!]1TO!^)Xy~O!]5uO!^)Uq~O(T;XO~O!_1oO%i;[O~O!k;_O~O%i;dO~P&8fOP$|qR$|q[$|qj$|qr$|q!S$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q$O$|q(a$|q(r$|q!]$|q!^$|q~P''VO!Q*OO'y*PO(z%POP'jaR'ja['jaj'jan'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja$O'ja(a'ja(r'ja(y'ja!]'ja!^'ja~O!Q*OO'y*POP'laR'la['laj'lan'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la$O'la(a'la(r'la(y'la(z'la!]'la!^'la~OP%OqR%Oq[%Oqj%Oqr%Oq!S%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq$O%Oq(a%Oq(r%Oq!]%Oq!^%Oq~P''VOg%e!Z!]%e!Z#`%e!Z$O%e!Z~P!1WO!Y;hO~P#/sOr;iO!g#vO(r'pO~O[;kO!Y;hO~P#/sO!]'pq!^'pq~P#BwO!]#h!Z!^#h!Z~P#BwO#k%e!ZP%e!ZR%e!Z[%e!Za%e!Zj%e!Zr%e!Z!S%e!Z!]%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z'z%e!Z(a%e!Z(r%e!Z!k%e!Z!Y%e!Z'w%e!Z#`%e!Zv%e!Z!_%e!Z%i%e!Z!g%e!Z~P#/sOr;tO!g#vO(r'pO~O!Y;uO~P#/sOr;|O!g#vO(r'pO~O!Y;}O~P#/sOP%e!ZR%e!Z[%e!Zj%e!Zr%e!Z!S%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z$O%e!Z(a%e!Z(r%e!Z!]%e!Z!^%e!Z~P''VOr<QO!g#vO(r'pO~Ov(fX~P1qO!Q%rO~P!)[O(U!lO~P!)[O!YfX!]fX#`fX~P%2OOP]XR]X[]Xj]Xr]X!Q]X!S]X!]]X!]fX!l]X!p]X#R]X#S]X#`]X#`fX#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~O!gfX!k]X!kfX(rfX~P'LTOP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_XO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]<iO!^$qa~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<tO!S${O!_$|O!i>WO!l$xO#j<zO$W%`O$t<vO$v<xO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Ol)dO~P(!yOr!eX(r!eX~P#!iOr(jX(r(jX~P##[O!^]X!^fX~P'LTO!YfX!Y$zX!]fX!]$zX#`fX~P!0SO#k<^O~O!g#vO#k<^O~O#`<nO~Oj<bO~O#`=OO!](wX!^(wX~O#`<nO!](uX!^(uX~O#k=PO~Og=RO~P!1WO#k=XO~O#k=YO~Og=RO(T&ZO~O!g#vO#k=ZO~O!g#vO#k=PO~O$O=[O~P#BwO#k=]O~O#k=^O~O#k=cO~O#k=dO~O#k=eO~O#k=fO~O$O=gO~P!1WO$O=hO~P!1WOl=sO~P7eOk#S#T#U#W#X#[#i#j#u$n$t$v$y%]%^%h%i%j%q%s%v%w%y%{~(OT#o!X'|(U#ps#n#qr!Q'}$]'}(T$_(e~",
        goto: "$9Y)]PPPPPP)^PP)aP)rP+W/]PPPP6mPP7TPP=QPPP@tPA^PA^PPPA^PCfPA^PA^PA^PCjPCoPD^PIWPPPI[PPPPI[L_PPPLeMVPI[PI[PP! eI[PPPI[PI[P!#lI[P!'S!(X!(bP!)U!)Y!)U!,gPPPPPPP!-W!(XPP!-h!/YP!2iI[I[!2n!5z!:h!:h!>gPPP!>oI[PPPPPPPPP!BOP!C]PPI[!DnPI[PI[I[I[I[I[PI[!FQP!I[P!LbP!Lf!Lp!Lt!LtP!IXP!Lx!LxP#!OP#!SI[PI[#!Y#%_CjA^PA^PA^A^P#&lA^A^#)OA^#+vA^#.SA^A^#.r#1W#1W#1]#1f#1W#1qPP#1WPA^#2ZA^#6YA^A^6mPPP#:_PPP#:x#:xP#:xP#;`#:xPP#;fP#;]P#;]#;y#;]#<e#<k#<n)aP#<q)aP#<z#<z#<zP)aP)aP)aP)aPP)aP#=Q#=TP#=T)aP#=XP#=[P)aP)aP)aP)aP)aP)a)aPP#=b#=h#=s#=y#>P#>V#>]#>k#>q#>{#?R#?]#?c#?s#?y#@k#@}#AT#AZ#Ai#BO#Cs#DR#DY#Et#FS#Gt#HS#HY#H`#Hf#Hp#Hv#H|#IW#Ij#IpPPPPPPPPPPP#IvPPPPPPP#Jk#Mx$ b$ i$ qPPP$']P$'f$*_$0x$0{$1O$1}$2Q$2X$2aP$2g$2jP$3W$3[$4S$5b$5g$5}PP$6S$6Y$6^$6a$6e$6i$7e$7|$8e$8i$8l$8o$8y$8|$9Q$9UR!|RoqOXst!Z#d%m&r&t&u&w,s,x2[2_Y!vQ'`-e1o5{Q%tvQ%|yQ&T|Q&j!VS'W!e-]Q'f!iS'l!r!yU*k$|*Z*oQ+o%}S+|&V&WQ,d&dQ-c'_Q-m'gQ-u'mQ0[*qQ1b,OQ1y,eR<{<Y%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_S#q]<V!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU+P%]<s<tQ+t&PQ,f&gQ,m&oQ0x+gQ0}+iQ1Y+uQ2R,kQ3`.gQ5`0|Q5f1TQ6[1zQ7Y3dQ8`5gR9e7['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S!S!nQ!r!v!y!z$|'W'_'`'l'm'n*k*o*q*r-]-c-e-u0[0_1o5{5}%[$ti#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q&X|Q'U!eS'[%i-`Q+t&PQ,P&WQ,f&gQ0n+SQ1Y+uQ1_+{Q2Q,jQ2R,kQ5f1TQ5o1aQ6[1zQ6_1|Q6`2PQ8`5gQ8c5lQ8|6bQ:X8dQ:f8yQ;V:YR<}*ZrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R,h&k&z^OPXYstuvwz!Z!`!g!j!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'b'r(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>R>S[#]WZ#W#Z'X(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ%wxQ%{yW&Q|&V&W,OQ&_!TQ'c!hQ'e!iQ(q#sS+n%|%}Q+r&PQ,_&bQ,c&dS-l'f'gQ.i(rQ1R+oQ1X+uQ1Z+vQ1^+zQ1t,`S1x,d,eQ2|-mQ5e1TQ5i1WQ5n1`Q6Z1yQ8_5gQ8b5kQ8f5pQ:T8^R;T:U!U$zi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y!^%yy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{Q+h%wQ,T&[Q,W&]Q,b&dQ.h(qQ1s,_U1w,c,d,eQ3e.iQ6U1tS6Y1x1yQ8x6Z#f>T#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o>U<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hW%Ti%V*y>PS&[!Q&iQ&]!RQ&^!SU*}%[%d=sR,R&Y%]%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^T)z$u){V+P%]<s<tW'[!e%i*Z-`S(}#y#zQ+c%rQ+y&SS.b(m(nQ1j,XQ5T0kR8i5u'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S$i$^c#Y#e%q%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.|.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vT#TV#U'RkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ'Y!eR2q-]!W!nQ!e!r!v!y!z$|'W'_'`'l'm'n*Z*k*o*q*r-]-c-e-u0[0_1o5{5}R1l,ZnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&y!^Q'v!xS(s#u<^Q+l%zQ,]&_Q,^&aQ-j'dQ-w'oS.r(x=PS0q+X=ZQ1P+mQ1n,[Q2c,zQ2e,{Q2m-WQ2z-kQ2}-oS5Y0r=eQ5a1QS5d1S=fQ6t2oQ6x2{Q6}3SQ8]5bQ9Y6vQ9Z6yQ9^7OR:l9V$d$]c#Y#e%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vS(o#p'iQ)P#zS+b%q.|S.c(n(pR3^.d'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS#q]<VQ&t!XQ&u!YQ&w![Q&x!]R2Z,vQ'a!hQ+e%wQ-h'cS.e(q+hQ2x-gW3b.h.i0w0yQ6w2yW7U3_3a3e5^U9a7V7X7ZU:q9c9d9fS;b:p:sQ;p;cR;x;qU!wQ'`-eT5y1o5{!Q_OXZ`st!V!Z#d#h%e%m&i&k&r&t&u&w(j,s,x.[2[2_]!pQ!r'`-e1o5{T#q]<V%^{OPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S(}#y#zS.b(m(n!s=l$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU$fd)_,mS(p#p'iU*v%R(w4OU0m+O.n7gQ5^0xQ7V3`Q9d7YR:s9em!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}Q't!uS(f#g2US-s'k'wQ/s*]Q0R*jQ3U-vQ4f/tQ4r0TQ4s0UQ4x0^Q7r4`S7}4t4vS8R4y4{Q9r7sQ9v7yQ9{8OQ:Q8TS:{9w9xS;g:|;PS;s;h;iS;{;t;uS<P;|;}R<S<QQ#wbQ's!uS(e#g2US(g#m+WQ+Y%fQ+j%xQ+p&OU-r'k't'wQ.W(fU/r*]*`/wQ0S*jQ0V*lQ1O+kQ1u,aS3R-s-vQ3Z.`S4e/s/tQ4n0PS4q0R0^Q4u0WQ6W1vQ7P3US7q4`4bQ7u4fU7|4r4x4{Q8P4wQ8v6XS9q7r7sQ9u7yQ9}8RQ:O8SQ:c8wQ:y9rS:z9v9xQ;S:QQ;^:dS;f:{;PS;r;g;hS;z;s;uS<O;{;}Q<R<PQ<T<SQ=o=jQ={=tR=|=uV!wQ'`-e%^aOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S#wz!j!r=i$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=o>R%^bOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Q%fj!^%xy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{S&Oz!jQ+k%yQ,a&dW1v,b,c,d,eU6X1w1x1yS8w6Y6ZQ:d8x!r=j$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ=t>QR=u>R%QeOPXYstuvw!Z!`!g!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Y#bWZ#W#Z(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ,n&o!p=k$Z$n)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=n'XU']!e%i*ZR2s-`%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ,m&oQ0x+gQ3`.gQ7Y3dR9e7[!b$Tc#Y%q(S(Y(t(y)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!P<d)^)q-Z.|2k2n3p3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!f$Vc#Y%q(S(Y(t(y)W)X)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!T<f)^)q-Z.|2k2n3p3v3w3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!^$Zc#Y%q(S(Y(t(y)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<WQ4_/kz>S)^)q-Z.|2k2n3p4P4X6u7b7k7l8k9X9g9m9n;W;`=vQ>X>ZR>Y>['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS$oh$pR4U/U'XgOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$kf$qQ$ifS)j$l)nR)v$qT$jf$qT)l$l)n'XhOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$oh$pQ$rhR)u$p%^jOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_!s>Q$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S#glOPXZst!Z!`!o#S#d#o#{$n%m&k&n&o&r&t&u&w&{'T'b)O)s*i+]+g,p,s,x-i.g/V/n0]0l1r2S2T2V2X2[2_2a3d4T4z6T6e6f6i7[8t9T!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^Q+T%aQ/c*Oo4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!U$yi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>YQ*c$zU*l$|*Z*oQ+U%bQ0W*m#f=q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n=r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hQ=w>TQ=x>UQ=y>VR=z>W!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hnoOXst!Z#d%m&r&t&u&w,s,x2[2_S*f${*YQ-R'OQ-S'QR4i/y%[%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q,U&]Q1h,WQ5s1gR8h5tV*n$|*Z*oU*n$|*Z*oT5z1o5{S0P*i/nQ4w0]T8S4z:]Q+j%xQ0V*lQ1O+kQ1u,aQ6W1vQ8v6XQ:c8wR;^:d!U%Oi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Yx*R$v)e*S*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>OS0`*t0a#f<o#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<p<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!d=S(u)c*[*e.j.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[`=T3}7c7f7j9h:t:w;yS=_.l3iT=`7e9k!U%Qi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y|*T$v)e*U*t+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>OS0b*u0c#f<q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!h=U(u)c*[*e.k.l.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[d=V3}7d7e7j9h9i:t:u:w;yS=a.m3jT=b7f9lrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q&f!UR,p&ornOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R&f!UQ,Y&^R1d,RsnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q1p,_S6R1s1tU8p6P6Q6US:_8r8sS;Y:^:aQ;m;ZR;w;nQ&m!VR,i&iR6_1|R:f8yW&Q|&V&W,OR1Z+vQ&r!WR,s&sR,y&xT2],x2_R,}&yQ,|&yR2f,}Q'y!{R-y'ySsOtQ#dXT%ps#dQ#OTR'{#OQ#RUR'}#RQ){$uR/`){Q#UVR(Q#UQ#XWU(W#X(X.QQ(X#YR.Q(YQ-^'YR2r-^Q.u(yS3m.u3nR3n.vQ-e'`R2v-eY!rQ'`-e1o5{R'j!rQ/Q)eR4S/QU#_W%h*YU(_#_(`.RQ(`#`R.R(ZQ-a']R2t-at`OXst!V!Z#d%m&i&k&r&t&u&w,s,x2[2_S#hZ%eU#r`#h.[R.[(jQ(k#jQ.X(gW.a(k.X3X7RQ3X.YR7R3YQ)n$lR/W)nQ$phR)t$pQ$`cU)a$`-|<jQ-|<WR<j)qQ/q*]W4c/q4d7t9sU4d/r/s/tS7t4e4fR9s7u$e*Q$v(u)c)e*[*e*t*u+Q+R+V.l.m.o.p.q/_/g/i/k/v/|0d0e0v1e3f3g3h3}4R4[4g4h4l4|5O5R5S5W5r7]7^7_7`7e7f7h7i7j7p7w7z8U8X8Z9h9i9j9t9|:R:S:t:u:v:w:x:};R;e;j;v;y=p=}>O>Z>[Q/z*eU4k/z4m7xQ4m/|R7x4lS*o$|*ZR0Y*ox*S$v)e*t*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>O!d.j(u)c*[*e.l.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/h*S.j7ca7c3}7e7f7j9h:t:w;yQ0a*tQ3i.lU4}0a3i9kR9k7e|*U$v)e*t*u+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>O!h.k(u)c*[*e.l.m.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/j*U.k7de7d3}7e7f7j9h9i:t:u:w;yQ0c*uQ3j.mU5P0c3j9lR9l7fQ*z%UR0g*zQ5]0vR8Y5]Q+_%kR0u+_Q5v1jS8j5v:[R:[8kQ,[&_R1m,[Q5{1oR8m5{Q1{,fS6]1{8zR8z6_Q1U+rW5h1U5j8a:VQ5j1XQ8a5iR:V8bQ+w&QR1[+wQ2_,xR6m2_YrOXst#dQ&v!ZQ+a%mQ,r&rQ,t&tQ,u&uQ,w&wQ2Y,sS2],x2_R6l2[Q%opQ&z!_Q&}!aQ'P!bQ'R!cQ'q!uQ+`%lQ+l%zQ,Q&XQ,h&mQ-P&|W-p'k's't'wQ-w'oQ0X*nQ1P+mQ1c,PS2O,i,lQ2g-OQ2h-RQ2i-SQ2}-oW3P-r-s-v-xQ5a1QQ5m1_Q5q1eQ6V1uQ6a2QQ6k2ZU6z3O3R3UQ6}3SQ8]5bQ8e5oQ8g5rQ8l5zQ8u6WQ8{6`S9[6{7PQ9^7OQ:W8cQ:b8vQ:g8|Q:n9]Q;U:XQ;]:cQ;a:oQ;l;VR;o;^Q%zyQ'd!iQ'o!uU+m%{%|%}Q-W'VU-k'e'f'gS-o'k'uQ0Q*jS1Q+n+oQ2o-YS2{-l-mQ3S-tS4p0R0UQ5b1RQ6v2uQ6y2|Q7O3TU7{4r4s4vQ9z7}R;O9{S$wi>PR*{%VU%Ui%V>PR0f*yQ$viS(u#v+iS)c$b$cQ)e$dQ*[$xS*e${*YQ*t%OQ*u%QQ+Q%^Q+R%_Q+V%cQ.l<oQ.m<qQ.o<uQ.p<wQ.q<yQ/_)yQ/g*RQ/i*TQ/k*VQ/v*aS/|*g/mQ0d*wQ0e*xl0v+f,V.f1i1q3c6S7W8q9b:`:r;[;dQ1e,SQ3f=SQ3g=UQ3h=XS3}<l<mQ4R/PS4[/d4^Q4g/xQ4h/yQ4l/{Q4|0`Q5O0bQ5R0iQ5S0jQ5W0oQ5r1fQ7]=]Q7^=_Q7_=aQ7`=cQ7e<pQ7f<rQ7h<vQ7i<xQ7j<zQ7p4_Q7w4jQ7z4oQ8U5QQ8X5[Q8Z5_Q9h=YQ9i=TQ9j=VQ9t7vQ9|8QQ:R8VQ:S8[Q:t=^Q:u=`Q:v=bQ:w=dQ:x9pQ:}9yQ;R:PQ;e=gQ;j;QQ;v;kQ;y=hQ=p>PQ=}>XQ>O>YQ>Z>]R>[>^Q+O%]Q.n<sR7g<tnpOXst!Z#d%m&r&t&u&w,s,x2[2_Q!fPS#fZ#oQ&|!`W'h!o*i0]4zQ(P#SQ)Q#{Q)r$nS,l&k&nQ,q&oQ-O&{S-T'T/nQ-g'bQ.x)OQ/[)sQ0s+]Q0y+gQ2W,pQ2y-iQ3a.gQ4W/VQ5U0lQ6Q1rQ6c2SQ6d2TQ6h2VQ6j2XQ6o2aQ7Z3dQ7m4TQ8s6TQ9P6eQ9Q6fQ9S6iQ9f7[Q:a8tR:k9T#[cOPXZst!Z!`!o#d#o#{%m&k&n&o&r&t&u&w&{'T'b)O*i+]+g,p,s,x-i.g/n0]0l1r2S2T2V2X2[2_2a3d4z6T6e6f6i7[8t9TQ#YWQ#eYQ%quQ%svS%uw!gS(S#W(VQ(Y#ZQ(t#uQ(y#xQ)R$OQ)S$PQ)T$QQ)U$RQ)V$SQ)W$TQ)X$UQ)Y$VQ)Z$WQ)[$XQ)^$ZQ)`$_Q)b$aQ)g$eW)q$n)s/V4TQ+d%tQ+x&RS-Z'X2pQ-x'rS-}(T.PQ.S(]Q.U(dQ.s(xQ.v(zQ.z<UQ.|<XQ.}<YQ/O<]Q/b)}Q0p+XQ2k-UQ2n-XQ3O-qQ3V.VQ3k.tQ3p<^Q3q<_Q3r<`Q3s<aQ3t<bQ3u<cQ3v<dQ3w<eQ3x<fQ3y<gQ3z<hQ3{.{Q3|<kQ4P<nQ4Q<{Q4X<iQ5X0rQ5c1SQ6u=OQ6{3QQ7Q3WQ7a3lQ7b=PQ7k=RQ7l=ZQ8k5wQ9X6sQ9]6|Q9g=[Q9m=eQ9n=fQ:o9_Q;W:ZQ;`:mQ<W#SR=v>SR#[WR'Z!el!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}S'V!e-]U*j$|*Z*oS-Y'W'_S0U*k*qQ0^*rQ2u-cQ4v0[R4{0_R({#xQ!fQT-d'`-e]!qQ!r'`-e1o5{Q#p]R'i<VR)f$dY!uQ'`-e1o5{Q'k!rS'u!v!yS'w!z5}S-t'l'mQ-v'nR3T-uT#kZ%eS#jZ%eS%km,oU(g#h#i#lS.Y(h(iQ.^(jQ0t+^Q3Y.ZU3Z.[.]._S7S3[3]R9`7Td#^W#W#Z%h(T(^*Y+Z.T/mr#gZm#h#i#l%e(h(i(j+^.Z.[.]._3[3]7TS*]$x*bQ/t*^Q2U,oQ2l-VQ4`/pQ6q2dQ7s4aQ9W6rT=m'X+[V#aW%h*YU#`W%h*YS(U#W(^U(Z#Z+Z/mS-['X+[T.O(T.TV'^!e%i*ZQ$lfR)x$qT)m$l)nR4V/UT*_$x*bT*h${*YQ0w+fQ1g,VQ3_.fQ5t1iQ6P1qQ7X3cQ8r6SQ9c7WQ:^8qQ:p9bQ;Z:`Q;c:rQ;n;[R;q;dnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&l!VR,h&itmOXst!U!V!Z#d%m&i&r&t&u&w,s,x2[2_R,o&oT%lm,oR1k,XR,g&gQ&U|S+}&V&WR1^,OR+s&PT&p!W&sT&q!W&sT2^,x2_",
        nodeNames: "\u26a0 ArithOp ArithOp ?. JSXStartTag LineComment BlockComment Script Hashbang ExportDeclaration export Star as VariableName String Escape from ; default FunctionDeclaration async function VariableDefinition > < TypeParamList in out const TypeDefinition extends ThisType this LiteralType ArithOp Number BooleanLiteral TemplateType InterpolationEnd Interpolation InterpolationStart NullType null VoidType void TypeofType typeof MemberExpression . PropertyName [ TemplateString Escape Interpolation super RegExp ] ArrayExpression Spread , } { ObjectExpression Property async get set PropertyDefinition Block : NewTarget new NewExpression ) ( ArgList UnaryExpression delete LogicOp BitOp YieldExpression yield AwaitExpression await ParenthesizedExpression ClassExpression class ClassBody MethodDeclaration Decorator @ MemberExpression PrivatePropertyName CallExpression TypeArgList CompareOp < declare Privacy static abstract override PrivatePropertyDefinition PropertyDeclaration readonly accessor Optional TypeAnnotation Equals StaticBlock FunctionExpression ArrowFunction ParamList ParamList ArrayPattern ObjectPattern PatternProperty Privacy readonly Arrow MemberExpression BinaryExpression ArithOp ArithOp ArithOp ArithOp BitOp CompareOp instanceof satisfies CompareOp BitOp BitOp BitOp LogicOp LogicOp ConditionalExpression LogicOp LogicOp AssignmentExpression UpdateOp PostfixExpression CallExpression InstantiationExpression TaggedTemplateExpression DynamicImport import ImportMeta JSXElement JSXSelfCloseEndTag JSXSelfClosingTag JSXIdentifier JSXBuiltin JSXIdentifier JSXNamespacedName JSXMemberExpression JSXSpreadAttribute JSXAttribute JSXAttributeValue JSXEscape JSXEndTag JSXOpenTag JSXFragmentTag JSXText JSXEscape JSXStartCloseTag JSXCloseTag PrefixCast < ArrowFunction TypeParamList SequenceExpression InstantiationExpression KeyofType keyof UniqueType unique ImportType InferredType infer TypeName ParenthesizedType FunctionSignature ParamList NewSignature IndexedType TupleType Label ArrayType ReadonlyType ObjectType MethodType PropertyType IndexSignature PropertyDefinition CallSignature TypePredicate asserts is NewSignature new UnionType LogicOp IntersectionType LogicOp ConditionalType ParameterizedType ClassDeclaration abstract implements type VariableDeclaration let var using TypeAliasDeclaration InterfaceDeclaration interface EnumDeclaration enum EnumBody NamespaceDeclaration namespace module AmbientDeclaration declare GlobalDeclaration global ClassDeclaration ClassBody AmbientFunctionDeclaration ExportGroup VariableName VariableName ImportDeclaration defer ImportGroup ForStatement for ForSpec ForInSpec ForOfSpec of WhileStatement while WithStatement with DoStatement do IfStatement if else SwitchStatement switch SwitchBody CaseLabel case DefaultLabel TryStatement try CatchClause catch FinallyClause finally ReturnStatement return ThrowStatement throw BreakStatement break ContinueStatement continue DebuggerStatement debugger LabeledStatement ExpressionStatement SingleExpression SingleClassItem",
        maxTerm: 380,
        context: mD,
        nodeProps: [
          ["isolate", -8, 5, 6, 14, 37, 39, 51, 53, 55, ""],
          ["group", -26, 9, 17, 19, 68, 207, 211, 215, 216, 218, 221, 224, 234, 237, 243, 245, 247, 249, 252, 258, 264, 266, 268, 270, 272, 274, 275, "Statement", -34, 13, 14, 32, 35, 36, 42, 51, 54, 55, 57, 62, 70, 72, 76, 80, 82, 84, 85, 110, 111, 120, 121, 136, 139, 141, 142, 143, 144, 145, 147, 148, 167, 169, 171, "Expression", -23, 31, 33, 37, 41, 43, 45, 173, 175, 177, 178, 180, 181, 182, 184, 185, 186, 188, 189, 190, 201, 203, 205, 206, "Type", -3, 88, 103, 109, "ClassItem"],
          ["openedBy", 23, "<", 38, "InterpolationStart", 56, "[", 60, "{", 73, "(", 160, "JSXStartCloseTag"],
          ["closedBy", -2, 24, 168, ">", 40, "InterpolationEnd", 50, "]", 61, "}", 74, ")", 165, "JSXEndTag"]
        ],
        propSources: [RD],
        skippedNodes: [0, 5, 6, 278],
        repeatNodeCount: 37,
        tokenData: "$Fq07[R!bOX%ZXY+gYZ-yZ[+g[]%Z]^.c^p%Zpq+gqr/mrs3cst:_tuEruvJSvwLkwx! Yxy!'iyz!(sz{!)}{|!,q|}!.O}!O!,q!O!P!/Y!P!Q!9j!Q!R#:O!R![#<_![!]#I_!]!^#Jk!^!_#Ku!_!`$![!`!a$$v!a!b$*T!b!c$,r!c!}Er!}#O$-|#O#P$/W#P#Q$4o#Q#R$5y#R#SEr#S#T$7W#T#o$8b#o#p$<r#p#q$=h#q#r$>x#r#s$@U#s$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$I|Er$I|$I}$Dk$I}$JO$Dk$JO$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr(n%d_$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z&j&hT$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c&j&zP;=`<%l&c'|'U]$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!b(SU(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!b(iP;=`<%l'}'|(oP;=`<%l&}'[(y]$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(rp)wU(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)rp*^P;=`<%l)r'[*dP;=`<%l(r#S*nX(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g#S+^P;=`<%l*g(n+dP;=`<%l%Z07[+rq$i&j(Wp(Z!b'|0/lOX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p$f%Z$f$g+g$g#BY%Z#BY#BZ+g#BZ$IS%Z$IS$I_+g$I_$JT%Z$JT$JU+g$JU$KV%Z$KV$KW+g$KW&FU%Z&FU&FV+g&FV;'S%Z;'S;=`+a<%l?HT%Z?HT?HU+g?HUO%Z07[.ST(X#S$i&j'}0/lO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c07[.n_$i&j(Wp(Z!b'}0/lOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)3p/x`$i&j!p),Q(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW1V`#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`2X!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW2d_#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At3l_(V':f$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k(^4r_$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k&z5vX$i&jOr5qrs6cs!^5q!^!_6y!_#o5q#o#p6y#p;'S5q;'S;=`7h<%lO5q&z6jT$d`$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c`6|TOr6yrs7]s;'S6y;'S;=`7b<%lO6y`7bO$d``7eP;=`<%l6y&z7kP;=`<%l5q(^7w]$d`$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!r8uZ(Z!bOY8pYZ6yZr8prs9hsw8pwx6yx#O8p#O#P6y#P;'S8p;'S;=`:R<%lO8p!r9oU$d`(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!r:UP;=`<%l8p(^:[P;=`<%l4k%9[:hh$i&j(Wp(Z!bOY%ZYZ&cZq%Zqr<Srs&}st%ZtuCruw%Zwx(rx!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr(r<__WS$i&j(Wp(Z!bOY<SYZ&cZr<Srs=^sw<Swx@nx!^<S!^!_Bm!_#O<S#O#P>`#P#o<S#o#pBm#p;'S<S;'S;=`Cl<%lO<S(Q=g]WS$i&j(Z!bOY=^YZ&cZw=^wx>`x!^=^!^!_?q!_#O=^#O#P>`#P#o=^#o#p?q#p;'S=^;'S;=`@h<%lO=^&n>gXWS$i&jOY>`YZ&cZ!^>`!^!_?S!_#o>`#o#p?S#p;'S>`;'S;=`?k<%lO>`S?XSWSOY?SZ;'S?S;'S;=`?e<%lO?SS?hP;=`<%l?S&n?nP;=`<%l>`!f?xWWS(Z!bOY?qZw?qwx?Sx#O?q#O#P?S#P;'S?q;'S;=`@b<%lO?q!f@eP;=`<%l?q(Q@kP;=`<%l=^'`@w]WS$i&j(WpOY@nYZ&cZr@nrs>`s!^@n!^!_Ap!_#O@n#O#P>`#P#o@n#o#pAp#p;'S@n;'S;=`Bg<%lO@ntAwWWS(WpOYApZrAprs?Ss#OAp#O#P?S#P;'SAp;'S;=`Ba<%lOAptBdP;=`<%lAp'`BjP;=`<%l@n#WBvYWS(Wp(Z!bOYBmZrBmrs?qswBmwxApx#OBm#O#P?S#P;'SBm;'S;=`Cf<%lOBm#WCiP;=`<%lBm(rCoP;=`<%l<S%9[C}i$i&j(o%1l(Wp(Z!bOY%ZYZ&cZr%Zrs&}st%ZtuCruw%Zwx(rx!Q%Z!Q![Cr![!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr%9[EoP;=`<%lCr07[FRk$i&j(Wp(Z!b$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr+dHRk$i&j(Wp(Z!b$]#tOY%ZYZ&cZr%Zrs&}st%ZtuGvuw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Gv![!^%Z!^!_*g!_!c%Z!c!}Gv!}#O%Z#O#P&c#P#R%Z#R#SGv#S#T%Z#T#oGv#o#p*g#p$g%Z$g;'SGv;'S;=`Iv<%lOGv+dIyP;=`<%lGv07[JPP;=`<%lEr(KWJ_`$i&j(Wp(Z!b#p(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWKl_$i&j$Q(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,#xLva(z+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sv%ZvwM{wx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWNW`$i&j#z(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At! c_(Y';W$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b'l!!i_$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b&z!#mX$i&jOw!#hwx6cx!^!#h!^!_!$Y!_#o!#h#o#p!$Y#p;'S!#h;'S;=`!$r<%lO!#h`!$]TOw!$Ywx7]x;'S!$Y;'S;=`!$l<%lO!$Y`!$oP;=`<%l!$Y&z!$uP;=`<%l!#h'l!%R]$d`$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r!Q!&PZ(WpOY!%zYZ!$YZr!%zrs!$Ysw!%zwx!&rx#O!%z#O#P!$Y#P;'S!%z;'S;=`!']<%lO!%z!Q!&yU$d`(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)r!Q!'`P;=`<%l!%z'l!'fP;=`<%l!!b/5|!'t_!l/.^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#&U!)O_!k!Lf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z-!n!*[b$i&j(Wp(Z!b(U%&f#q(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rxz%Zz{!+d{!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW!+o`$i&j(Wp(Z!b#n(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;x!,|`$i&j(Wp(Z!br+4YOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,$U!.Z_!]+Jf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!/ec$i&j(Wp(Z!b!Q.2^OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!0p!P!Q%Z!Q![!3Y![!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!0ya$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!2O!P!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!2Z_![!L^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!3eg$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!3Y![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S!3Y#S#X%Z#X#Y!4|#Y#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!5Vg$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx{%Z{|!6n|}%Z}!O!6n!O!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!6wc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!8_c$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!9uf$i&j(Wp(Z!b#o(ChOY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcxz!;Zz{#-}{!P!;Z!P!Q#/d!Q!^!;Z!^!_#(i!_!`#7S!`!a#8i!a!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z?O!;fb$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z>^!<w`$i&j(Z!b!X7`OY!<nYZ&cZw!<nwx!=yx!P!<n!P!Q!Eq!Q!^!<n!^!_!Gr!_!}!<n!}#O!KS#O#P!Dy#P#o!<n#o#p!Gr#p;'S!<n;'S;=`!L]<%lO!<n<z!>Q^$i&j!X7`OY!=yYZ&cZ!P!=y!P!Q!>|!Q!^!=y!^!_!@c!_!}!=y!}#O!CW#O#P!Dy#P#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!?Td$i&j!X7`O!^&c!_#W&c#W#X!>|#X#Z&c#Z#[!>|#[#]&c#]#^!>|#^#a&c#a#b!>|#b#g&c#g#h!>|#h#i&c#i#j!>|#j#k!>|#k#m&c#m#n!>|#n#o&c#p;'S&c;'S;=`&w<%lO&c7`!@hX!X7`OY!@cZ!P!@c!P!Q!AT!Q!}!@c!}#O!Ar#O#P!Bq#P;'S!@c;'S;=`!CQ<%lO!@c7`!AYW!X7`#W#X!AT#Z#[!AT#]#^!AT#a#b!AT#g#h!AT#i#j!AT#j#k!AT#m#n!AT7`!AuVOY!ArZ#O!Ar#O#P!B[#P#Q!@c#Q;'S!Ar;'S;=`!Bk<%lO!Ar7`!B_SOY!ArZ;'S!Ar;'S;=`!Bk<%lO!Ar7`!BnP;=`<%l!Ar7`!BtSOY!@cZ;'S!@c;'S;=`!CQ<%lO!@c7`!CTP;=`<%l!@c<z!C][$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#O!CW#O#P!DR#P#Q!=y#Q#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DWX$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DvP;=`<%l!CW<z!EOX$i&jOY!=yYZ&cZ!^!=y!^!_!@c!_#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!EnP;=`<%l!=y>^!Ezl$i&j(Z!b!X7`OY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#W&}#W#X!Eq#X#Z&}#Z#[!Eq#[#]&}#]#^!Eq#^#a&}#a#b!Eq#b#g&}#g#h!Eq#h#i&}#i#j!Eq#j#k!Eq#k#m&}#m#n!Eq#n#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}8r!GyZ(Z!b!X7`OY!GrZw!Grwx!@cx!P!Gr!P!Q!Hl!Q!}!Gr!}#O!JU#O#P!Bq#P;'S!Gr;'S;=`!J|<%lO!Gr8r!Hse(Z!b!X7`OY'}Zw'}x#O'}#P#W'}#W#X!Hl#X#Z'}#Z#[!Hl#[#]'}#]#^!Hl#^#a'}#a#b!Hl#b#g'}#g#h!Hl#h#i'}#i#j!Hl#j#k!Hl#k#m'}#m#n!Hl#n;'S'};'S;=`(f<%lO'}8r!JZX(Z!bOY!JUZw!JUwx!Arx#O!JU#O#P!B[#P#Q!Gr#Q;'S!JU;'S;=`!Jv<%lO!JU8r!JyP;=`<%l!JU8r!KPP;=`<%l!Gr>^!KZ^$i&j(Z!bOY!KSYZ&cZw!KSwx!CWx!^!KS!^!_!JU!_#O!KS#O#P!DR#P#Q!<n#Q#o!KS#o#p!JU#p;'S!KS;'S;=`!LV<%lO!KS>^!LYP;=`<%l!KS>^!L`P;=`<%l!<n=l!Ll`$i&j(Wp!X7`OY!LcYZ&cZr!Lcrs!=ys!P!Lc!P!Q!Mn!Q!^!Lc!^!_# o!_!}!Lc!}#O#%P#O#P!Dy#P#o!Lc#o#p# o#p;'S!Lc;'S;=`#&Y<%lO!Lc=l!Mwl$i&j(Wp!X7`OY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#W(r#W#X!Mn#X#Z(r#Z#[!Mn#[#](r#]#^!Mn#^#a(r#a#b!Mn#b#g(r#g#h!Mn#h#i(r#i#j!Mn#j#k!Mn#k#m(r#m#n!Mn#n#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r8Q# vZ(Wp!X7`OY# oZr# ors!@cs!P# o!P!Q#!i!Q!}# o!}#O#$R#O#P!Bq#P;'S# o;'S;=`#$y<%lO# o8Q#!pe(Wp!X7`OY)rZr)rs#O)r#P#W)r#W#X#!i#X#Z)r#Z#[#!i#[#])r#]#^#!i#^#a)r#a#b#!i#b#g)r#g#h#!i#h#i)r#i#j#!i#j#k#!i#k#m)r#m#n#!i#n;'S)r;'S;=`*Z<%lO)r8Q#$WX(WpOY#$RZr#$Rrs!Ars#O#$R#O#P!B[#P#Q# o#Q;'S#$R;'S;=`#$s<%lO#$R8Q#$vP;=`<%l#$R8Q#$|P;=`<%l# o=l#%W^$i&j(WpOY#%PYZ&cZr#%Prs!CWs!^#%P!^!_#$R!_#O#%P#O#P!DR#P#Q!Lc#Q#o#%P#o#p#$R#p;'S#%P;'S;=`#&S<%lO#%P=l#&VP;=`<%l#%P=l#&]P;=`<%l!Lc?O#&kn$i&j(Wp(Z!b!X7`OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#W%Z#W#X#&`#X#Z%Z#Z#[#&`#[#]%Z#]#^#&`#^#a%Z#a#b#&`#b#g%Z#g#h#&`#h#i%Z#i#j#&`#j#k#&`#k#m%Z#m#n#&`#n#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z9d#(r](Wp(Z!b!X7`OY#(iZr#(irs!Grsw#(iwx# ox!P#(i!P!Q#)k!Q!}#(i!}#O#+`#O#P!Bq#P;'S#(i;'S;=`#,`<%lO#(i9d#)th(Wp(Z!b!X7`OY*gZr*grs'}sw*gwx)rx#O*g#P#W*g#W#X#)k#X#Z*g#Z#[#)k#[#]*g#]#^#)k#^#a*g#a#b#)k#b#g*g#g#h#)k#h#i*g#i#j#)k#j#k#)k#k#m*g#m#n#)k#n;'S*g;'S;=`+Z<%lO*g9d#+gZ(Wp(Z!bOY#+`Zr#+`rs!JUsw#+`wx#$Rx#O#+`#O#P!B[#P#Q#(i#Q;'S#+`;'S;=`#,Y<%lO#+`9d#,]P;=`<%l#+`9d#,cP;=`<%l#(i?O#,o`$i&j(Wp(Z!bOY#,fYZ&cZr#,frs!KSsw#,fwx#%Px!^#,f!^!_#+`!_#O#,f#O#P!DR#P#Q!;Z#Q#o#,f#o#p#+`#p;'S#,f;'S;=`#-q<%lO#,f?O#-tP;=`<%l#,f?O#-zP;=`<%l!;Z07[#.[b$i&j(Wp(Z!b(O0/l!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z07[#/o_$i&j(Wp(Z!bT0/lOY#/dYZ&cZr#/drs#0nsw#/dwx#4Ox!^#/d!^!_#5}!_#O#/d#O#P#1p#P#o#/d#o#p#5}#p;'S#/d;'S;=`#6|<%lO#/d06j#0w]$i&j(Z!bT0/lOY#0nYZ&cZw#0nwx#1px!^#0n!^!_#3R!_#O#0n#O#P#1p#P#o#0n#o#p#3R#p;'S#0n;'S;=`#3x<%lO#0n05W#1wX$i&jT0/lOY#1pYZ&cZ!^#1p!^!_#2d!_#o#1p#o#p#2d#p;'S#1p;'S;=`#2{<%lO#1p0/l#2iST0/lOY#2dZ;'S#2d;'S;=`#2u<%lO#2d0/l#2xP;=`<%l#2d05W#3OP;=`<%l#1p01O#3YW(Z!bT0/lOY#3RZw#3Rwx#2dx#O#3R#O#P#2d#P;'S#3R;'S;=`#3r<%lO#3R01O#3uP;=`<%l#3R06j#3{P;=`<%l#0n05x#4X]$i&j(WpT0/lOY#4OYZ&cZr#4Ors#1ps!^#4O!^!_#5Q!_#O#4O#O#P#1p#P#o#4O#o#p#5Q#p;'S#4O;'S;=`#5w<%lO#4O00^#5XW(WpT0/lOY#5QZr#5Qrs#2ds#O#5Q#O#P#2d#P;'S#5Q;'S;=`#5q<%lO#5Q00^#5tP;=`<%l#5Q05x#5zP;=`<%l#4O01p#6WY(Wp(Z!bT0/lOY#5}Zr#5}rs#3Rsw#5}wx#5Qx#O#5}#O#P#2d#P;'S#5};'S;=`#6v<%lO#5}01p#6yP;=`<%l#5}07[#7PP;=`<%l#/d)3h#7ab$i&j$Q(Ch(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;ZAt#8vb$Z#t$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z'Ad#:Zp$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#U%Z#U#V#?i#V#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#d#Bq#d#l%Z#l#m#Es#m#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#<jk$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#>j_$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#?rd$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#A]f$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Bzc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Dbe$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#E|g$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Gpi$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x#Il_!g$b$i&j$O)Lv(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)[#Jv_al$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f#LS^h#)`#R-<U(Wp(Z!b$n7`OY*gZr*grs'}sw*gwx)rx!P*g!P!Q#MO!Q!^*g!^!_#Mt!_!`$ f!`#O*g#P;'S*g;'S;=`+Z<%lO*g(n#MXX$k&j(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El#M}Z#r(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx!_*g!_!`#Np!`#O*g#P;'S*g;'S;=`+Z<%lO*g(El#NyX$Q(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El$ oX#s(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g*)x$!ga#`*!Y$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`!a$#l!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(K[$#w_#k(Cl$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x$%Vag!*r#s(Ch$f#|$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`$&[!`!a$'f!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$&g_#s(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$'qa#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`!a$(v!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$)R`#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(Kd$*`a(r(Ct$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!a%Z!a!b$+e!b#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$+p`$i&j#{(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z%#`$,}_!|$Ip$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f$.X_!S0,v$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(n$/]Z$i&jO!^$0O!^!_$0f!_#i$0O#i#j$0k#j#l$0O#l#m$2^#m#o$0O#o#p$0f#p;'S$0O;'S;=`$4i<%lO$0O(n$0VT_#S$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c#S$0kO_#S(n$0p[$i&jO!Q&c!Q![$1f![!^&c!_!c&c!c!i$1f!i#T&c#T#Z$1f#Z#o&c#o#p$3|#p;'S&c;'S;=`&w<%lO&c(n$1kZ$i&jO!Q&c!Q![$2^![!^&c!_!c&c!c!i$2^!i#T&c#T#Z$2^#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$2cZ$i&jO!Q&c!Q![$3U![!^&c!_!c&c!c!i$3U!i#T&c#T#Z$3U#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$3ZZ$i&jO!Q&c!Q![$0O![!^&c!_!c&c!c!i$0O!i#T&c#T#Z$0O#Z#o&c#p;'S&c;'S;=`&w<%lO&c#S$4PR!Q![$4Y!c!i$4Y#T#Z$4Y#S$4]S!Q![$4Y!c!i$4Y#T#Z$4Y#q#r$0f(n$4lP;=`<%l$0O#1[$4z_!Y#)l$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$6U`#x(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;p$7c_$i&j(Wp(Z!b(a+4QOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$8qk$i&j(Wp(Z!b(T,2j$_#t(e$I[OY%ZYZ&cZr%Zrs&}st%Ztu$8buw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$8b![!^%Z!^!_*g!_!c%Z!c!}$8b!}#O%Z#O#P&c#P#R%Z#R#S$8b#S#T%Z#T#o$8b#o#p*g#p$g%Z$g;'S$8b;'S;=`$<l<%lO$8b+d$:qk$i&j(Wp(Z!b$_#tOY%ZYZ&cZr%Zrs&}st%Ztu$:fuw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$:f![!^%Z!^!_*g!_!c%Z!c!}$:f!}#O%Z#O#P&c#P#R%Z#R#S$:f#S#T%Z#T#o$:f#o#p*g#p$g%Z$g;'S$:f;'S;=`$<f<%lO$:f+d$<iP;=`<%l$:f07[$<oP;=`<%l$8b#Jf$<{X!_#Hb(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g,#x$=sa(y+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p#q$+e#q;'S%Z;'S;=`+a<%lO%Z)>v$?V_!^(CdvBr$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z?O$@a_!q7`$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$Aq|$i&j(Wp(Z!b'|0/l$]#t(T,2j(e$I[OX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr07[$D|k$i&j(Wp(Z!b'}0/l$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr",
        tokenizers: [ED, YD, MD, aD, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, KD, new eD("$S~RRtu[#O#Pg#S#T#|~_P#o#pb~gOx~~jVO#i!P#i#j!U#j#l!P#l#m!q#m;'S!P;'S;=`#v<%lO!P~!UO!U~~!XS!Q![!e!c!i!e#T#Z!e#o#p#Z~!hR!Q![!q!c!i!q#T#Z!q~!tR!Q![!}!c!i!}#T#Z!}~#QR!Q![!P!c!i!P#T#Z!P~#^R!Q![#g!c!i#g#T#Z#g~#jS!Q![#g!c!i#g#T#Z#g#q#r!P~#yP;=`<%l!P~$RO(c~~", 141, 340), new eD("j~RQYZXz{^~^O(Q~~aP!P!Qd~iO(R~~", 25, 323)],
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
          get: DD => HD[DD] || -1
        }, {
          term: 343,
          get: DD => oD[DD] || -1
        }, {
          term: 95,
          get: DD => gD[DD] || -1
        }],
        tokenPrec: 15201
      });
    var PD = FD(55459),
      lD = FD(55429),
      OD = FD(55436),
      QD = FD(55423);
    const XD = [(0, QD.t)("function ${name}(${params}) {\n\t${}\n}", {
        label: "function",
        detail: "definition",
        type: "keyword"
      }), (0, QD.t)("for (let ${index} = 0; ${index} < ${bound}; ${index}++) {\n\t${}\n}", {
        label: "for",
        detail: "loop",
        type: "keyword"
      }), (0, QD.t)("for (let ${name} of ${collection}) {\n\t${}\n}", {
        label: "for",
        detail: "of loop",
        type: "keyword"
      }), (0, QD.t)("do {\n\t${}\n} while (${})", {
        label: "do",
        detail: "loop",
        type: "keyword"
      }), (0, QD.t)("while (${}) {\n\t${}\n}", {
        label: "while",
        detail: "loop",
        type: "keyword"
      }), (0, QD.t)("try {\n\t${}\n} catch (${error}) {\n\t${}\n}", {
        label: "try",
        detail: "/ catch block",
        type: "keyword"
      }), (0, QD.t)("if (${}) {\n\t${}\n}", {
        label: "if",
        detail: "block",
        type: "keyword"
      }), (0, QD.t)("if (${}) {\n\t${}\n} else {\n\t${}\n}", {
        label: "if",
        detail: "/ else block",
        type: "keyword"
      }), (0, QD.t)("class ${name} {\n\tconstructor(${params}) {\n\t\t${}\n\t}\n}", {
        label: "class",
        detail: "definition",
        type: "keyword"
      }), (0, QD.t)('import {${names}} from "${module}"\n${}', {
        label: "import",
        detail: "named",
        type: "keyword"
      }), (0, QD.t)('import ${name} from "${module}"\n${}', {
        label: "import",
        detail: "default",
        type: "keyword"
      })],
      wD = XD.concat([(0, QD.t)("interface ${name} {\n\t${}\n}", {
        label: "interface",
        detail: "definition",
        type: "keyword"
      }), (0, QD.t)("type ${name} = ${type}", {
        label: "type",
        detail: "definition",
        type: "keyword"
      }), (0, QD.t)("enum ${name} {\n\t${}\n}", {
        label: "enum",
        detail: "definition",
        type: "keyword"
      })]),
      WD = new kD.o,
      AD = new Set(["Script", "Block", "FunctionExpression", "FunctionDeclaration", "ArrowFunction", "MethodDeclaration", "ForStatement"]);

    function DJ(DD) {
      return (JD, FD) => {
        let kD = JD.node.getChild("VariableDefinition");
        return kD && FD(kD, DD), !0
      }
    }
    const JJ = ["FunctionDeclaration"],
      FJ = {
        FunctionDeclaration: DJ("function"),
        ClassDeclaration: DJ("class"),
        ClassExpression: () => !0,
        EnumDeclaration: DJ("constant"),
        TypeAliasDeclaration: DJ("type"),
        NamespaceDeclaration: DJ("namespace"),
        VariableDefinition(DD, JD) {
          DD.matchContext(JJ) || JD(DD, "variable")
        },
        TypeDefinition(DD, JD) {
          JD(DD, "type")
        },
        __proto__: null
      };

    function kJ(DD, JD) {
      let FD = WD.get(JD);
      if (FD) return FD;
      let sD = [],
        UD = !0;

      function xD(JD, FD) {
        let kD = DD.sliceString(JD.from, JD.to);
        sD.push({
          label: kD,
          type: FD
        })
      }
      return JD.cursor(kD.f.IncludeAnonymous).iterate((JD => {
        if (UD) UD = !1;
        else if (JD.name) {
          let DD = FJ[JD.name];
          if (DD && DD(JD, xD) || AD.has(JD.name)) return !1
        } else if (JD.to - JD.from > 8192) {
          for (let FD of kJ(DD, JD.node)) sD.push(FD);
          return !1
        }
      })), WD.set(JD, sD), sD
    }
    const sJ = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,
      UJ = ["TemplateString", "String", "RegExp", "LineComment", "BlockComment", "VariableDefinition", "TypeDefinition", "Label", "PropertyDefinition", "PropertyName", "PrivatePropertyDefinition", "PrivatePropertyName", "JSXText", "JSXAttributeValue", "JSXOpenTag", "JSXCloseTag", "JSXSelfClosingTag", ".", "?."];

    function xJ(DD) {
      let JD = (0, PD.tb)(DD.state).resolveInner(DD.pos, -1);
      if (UJ.indexOf(JD.name) > -1) return null;
      let FD = "VariableName" == JD.name || JD.to - JD.from < 20 && sJ.test(DD.state.sliceDoc(JD.from, JD.to));
      if (!FD && !DD.explicit) return null;
      let kD = [];
      for (let sD = JD; sD; sD = sD.parent) AD.has(sD.name) && (kD = kD.concat(kJ(DD.state.doc, sD)));
      return {
        options: kD,
        from: FD ? JD.from : DD.pos,
        validFor: sJ
      }
    }
    const dJ = PD.i.define({
        name: "javascript",
        parser: vD.configure({
          props: [PD.V.add({
            IfStatement: (0, PD.o)({
              except: /^\s*({|else\b)/
            }),
            TryStatement: (0, PD.o)({
              except: /^\s*({|catch\b|finally\b)/
            }),
            LabeledStatement: PD.z,
            SwitchBody: DD => {
              let JD = DD.textAfter,
                FD = /^\s*\}/.test(JD),
                kD = /^\s*(case|default)\b/.test(JD);
              return DD.baseIndent + (FD ? 0 : kD ? 1 : 2) * DD.unit
            },
            Block: (0, PD.y)({
              closing: "}"
            }),
            ArrowFunction: DD => DD.baseIndent + DD.unit,
            "TemplateString BlockComment": () => null,
            "Statement Property": (0, PD.o)({
              except: /^\s*{/
            }),
            JSXElement(DD) {
              let JD = /^\s*<\//.test(DD.textAfter);
              return DD.lineIndent(DD.node.from) + (JD ? 0 : DD.unit)
            },
            JSXEscape(DD) {
              let JD = /\s*\}/.test(DD.textAfter);
              return DD.lineIndent(DD.node.from) + (JD ? 0 : DD.unit)
            },
            "JSXOpenTag JSXSelfClosingTag": DD => DD.column(DD.node.from) + DD.unit
          }), PD.L.add({
            "Block ClassBody SwitchBody EnumBody ObjectExpression ArrayExpression ObjectType": PD.E,
            BlockComment: DD => ({
              from: DD.from + 2,
              to: DD.to - 2
            }),
            JSXElement(DD) {
              let JD = DD.firstChild;
              if (!JD || "JSXSelfClosingTag" == JD.name) return null;
              let FD = DD.lastChild;
              return {
                from: JD.to,
                to: FD.type.isError ? DD.to : FD.from
              }
            },
            "JSXSelfClosingTag JSXOpenTag"(DD) {
              var JD;
              let FD = null === (JD = DD.firstChild) || void 0 === JD ? void 0 : JD.nextSibling,
                kD = DD.lastChild;
              return !FD || FD.type.isError ? null : {
                from: FD.to,
                to: kD.type.isError ? DD.to : kD.from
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
      uJ = {
        test: DD => /^JSX/.test(DD.name),
        facet: (0, PD.u)({
          commentTokens: {
            block: {
              open: "{/*",
              close: "*/}"
            }
          }
        })
      },
      pJ = dJ.configure({
        dialect: "ts"
      }, "typescript"),
      zJ = dJ.configure({
        dialect: "jsx",
        props: [PD.lb.add((DD => DD.isTop ? [uJ] : void 0))]
      }),
      jJ = dJ.configure({
        dialect: "jsx ts",
        props: [PD.lb.add((DD => DD.isTop ? [uJ] : void 0))]
      }, "typescript");
    let tJ = DD => ({
      label: DD,
      type: "keyword"
    });
    const eJ = "break case const continue default delete export extends false finally in instanceof let new return static super switch this throw true typeof var yield".split(" ").map(tJ),
      yJ = eJ.concat(["declare", "implements", "private", "protected", "public"].map(tJ));

    function hJ() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        JD = DD.jsx ? DD.typescript ? jJ : zJ : DD.typescript ? pJ : dJ,
        FD = DD.typescript ? wD.concat(yJ) : XD.concat(eJ);
      return new PD.m(JD, [dJ.data.of({
        autocomplete: (0, QD.p)(UJ, (0, QD.k)(FD))
      }), dJ.data.of({
        autocomplete: xJ
      }), DD.jsx ? BJ : []])
    }

    function rJ(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : DD.length;
      for (let kD = null === JD || void 0 === JD ? void 0 : JD.firstChild; kD; kD = kD.nextSibling)
        if ("JSXIdentifier" == kD.name || "JSXBuiltin" == kD.name || "JSXNamespacedName" == kD.name || "JSXMemberExpression" == kD.name) return DD.sliceString(kD.from, Math.min(kD.to, FD));
      return ""
    }
    const GJ = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      BJ = OD.h.inputHandler.of(((DD, JD, FD, kD, sD) => {
        if ((GJ ? DD.composing : DD.compositionStarted) || DD.state.readOnly || JD != FD || ">" != kD && "/" != kD || !dJ.isActiveAt(DD.state, JD, -1)) return !1;
        let UD = sD(),
          {
            state: xD
          } = UD,
          dD = xD.changeByRange((DD => {
            var JD;
            let FD, {
                head: sD
              } = DD,
              UD = (0, PD.tb)(xD).resolveInner(sD - 1, -1);
            if ("JSXStartTag" == UD.name && (UD = UD.parent), xD.doc.sliceString(sD - 1, sD) != kD || "JSXAttributeValue" == UD.name && UD.to > sD);
            else {
              if (">" == kD && "JSXFragmentTag" == UD.name) return {
                range: DD,
                changes: {
                  from: sD,
                  insert: "</>"
                }
              };
              if ("/" == kD && "JSXStartCloseTag" == UD.name) {
                let DD = UD.parent,
                  kD = DD.parent;
                if (kD && DD.from == sD - 2 && ((FD = rJ(xD.doc, kD.firstChild, sD)) || "JSXFragmentTag" == (null === (JD = kD.firstChild) || void 0 === JD ? void 0 : JD.name))) {
                  let DD = `${FD}>`;
                  return {
                    range: lD.j.cursor(sD + DD.length, -1),
                    changes: {
                      from: sD,
                      insert: DD
                    }
                  }
                }
              } else if (">" == kD) {
                let JD = function(DD) {
                  for (;;) {
                    if ("JSXOpenTag" == DD.name || "JSXSelfClosingTag" == DD.name || "JSXFragmentTag" == DD.name) return DD;
                    if ("JSXEscape" == DD.name || !DD.parent) return null;
                    DD = DD.parent
                  }
                }(UD);
                if (JD && "JSXOpenTag" == JD.name && !/^\/?>|^<\//.test(xD.doc.sliceString(sD, sD + 2)) && (FD = rJ(xD.doc, JD, sD))) return {
                  range: DD,
                  changes: {
                    from: sD,
                    insert: `</${FD}>`
                  }
                }
              }
            }
            return {
              range: DD
            }
          }));
        return !dD.changes.empty && (DD.dispatch([UD, xD.update(dD, {
          userEvent: "input.complete",
          scrollIntoView: !0
        })]), !0)
      }))
  },
  55459: (DD, JD, FD) => {
    FD.d(JD, {
      D: () => BJ,
      E: () => XD,
      I: () => pJ,
      L: () => QD,
      O: () => GD,
      Q: () => TD,
      R: () => mD,
      V: () => ED,
      Z: () => lD,
      ab: () => iD,
      b: () => SJ,
      db: () => bD,
      f: () => KD,
      hb: () => oJ,
      i: () => yD,
      lb: () => jD,
      m: () => ZD,
      n: () => NJ,
      o: () => vD,
      ob: () => IJ,
      r: () => ZJ,
      sb: () => rD,
      tb: () => hD,
      u: () => zD,
      y: () => HD,
      z: () => gD
    });
    var kD, sD = FD(55467),
      UD = FD(55429),
      xD = FD(55436),
      dD = FD(55474),
      uD = FD(55445);
    const pD = new sD.h;

    function zD(DD) {
      return UD.o.define({
        combine: DD ? JD => JD.concat(DD) : void 0
      })
    }
    const jD = new sD.h;
    class tD {
      constructor(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this.data = DD, this.name = kD, UD.l.prototype.hasOwnProperty("tree") || Object.defineProperty(UD.l.prototype, "tree", {
          get() {
            return hD(this)
          }
        }), this.parser = JD, this.extension = [CD.of(this), UD.l.languageData.of(((DD, JD, FD) => {
          let kD = eD(DD, JD, FD),
            sD = kD.type.prop(pD);
          if (!sD) return [];
          let UD = DD.facet(sD),
            xD = kD.type.prop(jD);
          if (xD) {
            let sD = kD.resolve(JD - kD.from, FD);
            for (let JD of xD)
              if (JD.test(sD, DD)) {
                let FD = DD.facet(JD.facet);
                return "replace" == JD.type ? FD : FD.concat(UD)
              }
          }
          return UD
        }))].concat(FD)
      }
      isActiveAt(DD, JD) {
        return eD(DD, JD, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1).type.prop(pD) == this.data
      }
      findRegions(DD) {
        let JD = DD.facet(CD);
        if ((null === JD || void 0 === JD ? void 0 : JD.data) == this.data) return [{
          from: 0,
          to: DD.doc.length
        }];
        if (!JD || !JD.allowsNesting) return [];
        let FD = [],
          kD = (DD, JD) => {
            if (DD.prop(pD) == this.data) return void FD.push({
              from: JD,
              to: JD + DD.length
            });
            let UD = DD.prop(sD.h.mounted);
            if (UD) {
              if (UD.tree.prop(pD) == this.data) {
                if (UD.overlay)
                  for (let DD of UD.overlay) FD.push({
                    from: DD.from + JD,
                    to: DD.to + JD
                  });
                else FD.push({
                  from: JD,
                  to: JD + DD.length
                });
                return
              }
              if (UD.overlay) {
                let DD = FD.length;
                if (kD(UD.tree, UD.overlay[0].from + JD), FD.length > DD) return
              }
            }
            for (let FD = 0; FD < DD.children.length; FD++) {
              let UD = DD.children[FD];
              UD instanceof sD.v && kD(UD, DD.positions[FD] + JD)
            }
          };
        return kD(hD(DD), 0), FD
      }
      get allowsNesting() {
        return !0
      }
    }

    function eD(DD, JD, FD) {
      let kD = DD.facet(CD),
        UD = hD(DD).topNode;
      if (!kD || kD.allowsNesting)
        for (let xD = UD; xD; xD = xD.enter(JD, FD, sD.f.ExcludeBuffers | sD.f.EnterBracketed)) xD.type.isTop && (UD = xD);
      return UD
    }
    tD.setState = UD.C.define();
    class yD extends tD {
      constructor(DD, JD, FD) {
        super(DD, JD, [], FD), this.parser = JD
      }
      static define(DD) {
        let JD = zD(DD.languageData);
        return new yD(JD, DD.parser.configure({
          props: [pD.add((DD => DD.isTop ? JD : void 0))]
        }), DD.name)
      }
      configure(DD, JD) {
        return new yD(this.data, this.parser.configure(DD), JD || this.name)
      }
      get allowsNesting() {
        return this.parser.hasWrappers()
      }
    }

    function hD(DD) {
      let JD = DD.field(tD.state, !1);
      return JD ? JD.tree : sD.v.empty
    }

    function rD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DD.doc.length;
      var FD;
      return (null === (FD = DD.field(tD.state, !1)) || void 0 === FD ? void 0 : FD.context.isDone(JD)) || !1
    }

    function GD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DD.viewport.to,
        FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        kD = function(DD, JD) {
          let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
          var kD;
          let sD = null === (kD = DD.field(tD.state, !1)) || void 0 === kD ? void 0 : kD.context;
          if (!sD) return null;
          let UD = sD.viewport;
          sD.updateViewport({
            from: 0,
            to: JD
          });
          let xD = sD.isDone(JD) || sD.work(FD, JD) ? sD.tree : null;
          return sD.updateViewport(UD), xD
        }(DD.state, JD, FD);
      return kD != hD(DD.state) && DD.dispatch({}), !!kD
    }
    class BD {
      constructor(DD) {
        this.doc = DD, this.cursorPos = 0, this.string = "", this.cursor = DD.iter()
      }
      get length() {
        return this.doc.length
      }
      syncTo(DD) {
        return this.string = this.cursor.next(DD - this.cursorPos).value, this.cursorPos = DD + this.string.length, this.cursorPos - this.string.length
      }
      chunk(DD) {
        return this.syncTo(DD), this.string
      }
      get lineChunks() {
        return !0
      }
      read(DD, JD) {
        let FD = this.cursorPos - this.string.length;
        return DD < FD || JD >= this.cursorPos ? this.doc.sliceString(DD, JD) : this.string.slice(DD - FD, JD - FD)
      }
    }
    let LD = null;
    class SD {
      constructor(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          kD = arguments.length > 3 ? arguments[3] : void 0,
          sD = arguments.length > 4 ? arguments[4] : void 0,
          UD = arguments.length > 5 ? arguments[5] : void 0,
          xD = arguments.length > 6 ? arguments[6] : void 0,
          dD = arguments.length > 7 ? arguments[7] : void 0;
        this.parser = DD, this.state = JD, this.fragments = FD, this.tree = kD, this.treeLen = sD, this.viewport = UD, this.skipped = xD, this.scheduleOn = dD, this.parse = null, this.tempSkipped = []
      }
      static create(DD, JD, FD) {
        return new SD(DD, JD, [], sD.v.empty, 0, FD, [], null)
      }
      startParse() {
        return this.parser.startParse(new BD(this.state.doc), this.fragments)
      }
      work(DD, JD) {
        return null != JD && JD >= this.state.doc.length && (JD = void 0), this.tree != sD.v.empty && this.isDone(null !== JD && void 0 !== JD ? JD : this.state.doc.length) ? (this.takeTree(), !0) : this.withContext((() => {
          var FD;
          if ("number" == typeof DD) {
            let JD = Date.now() + DD;
            DD = () => Date.now() > JD
          }
          for (this.parse || (this.parse = this.startParse()), null != JD && (null == this.parse.stoppedAt || this.parse.stoppedAt > JD) && JD < this.state.doc.length && this.parse.stopAt(JD);;) {
            let kD = this.parse.advance();
            if (kD) {
              if (this.fragments = this.withoutTempSkipped(sD.s.addTree(kD, this.fragments, null != this.parse.stoppedAt)), this.treeLen = null !== (FD = this.parse.stoppedAt) && void 0 !== FD ? FD : this.state.doc.length, this.tree = kD, this.parse = null, !(this.treeLen < (null !== JD && void 0 !== JD ? JD : this.state.doc.length))) return !0;
              this.parse = this.startParse()
            }
            if (DD()) return !1
          }
        }))
      }
      takeTree() {
        let DD, JD;
        this.parse && (DD = this.parse.parsedPos) >= this.treeLen && ((null == this.parse.stoppedAt || this.parse.stoppedAt > DD) && this.parse.stopAt(DD), this.withContext((() => {
          for (; !(JD = this.parse.advance()););
        })), this.treeLen = DD, this.tree = JD, this.fragments = this.withoutTempSkipped(sD.s.addTree(this.tree, this.fragments, !0)), this.parse = null)
      }
      withContext(DD) {
        let JD = LD;
        LD = this;
        try {
          return DD()
        } finally {
          LD = JD
        }
      }
      withoutTempSkipped(DD) {
        for (let JD; JD = this.tempSkipped.pop();) DD = fD(DD, JD.from, JD.to);
        return DD
      }
      changes(DD, JD) {
        let {
          fragments: FD,
          tree: kD,
          treeLen: UD,
          viewport: xD,
          skipped: dD
        } = this;
        if (this.takeTree(), !DD.empty) {
          let JD = [];
          if (DD.iterChangedRanges(((DD, FD, kD, sD) => JD.push({
              fromA: DD,
              toA: FD,
              fromB: kD,
              toB: sD
            }))), FD = sD.s.applyChanges(FD, JD), kD = sD.v.empty, UD = 0, xD = {
              from: DD.mapPos(xD.from, -1),
              to: DD.mapPos(xD.to, 1)
            }, this.skipped.length) {
            dD = [];
            for (let JD of this.skipped) {
              let FD = DD.mapPos(JD.from, 1),
                kD = DD.mapPos(JD.to, -1);
              FD < kD && dD.push({
                from: FD,
                to: kD
              })
            }
          }
        }
        return new SD(this.parser, JD, FD, kD, UD, xD, dD, this.scheduleOn)
      }
      updateViewport(DD) {
        if (this.viewport.from == DD.from && this.viewport.to == DD.to) return !1;
        this.viewport = DD;
        let JD = this.skipped.length;
        for (let FD = 0; FD < this.skipped.length; FD++) {
          let {
            from: JD,
            to: kD
          } = this.skipped[FD];
          JD < DD.to && kD > DD.from && (this.fragments = fD(this.fragments, JD, kD), this.skipped.splice(FD--, 1))
        }
        return !(this.skipped.length >= JD) && (this.reset(), !0)
      }
      reset() {
        this.parse && (this.takeTree(), this.parse = null)
      }
      skipUntilInView(DD, JD) {
        this.skipped.push({
          from: DD,
          to: JD
        })
      }
      static getSkippingParser(DD) {
        return new class extends sD.p {
          createParse(JD, FD, kD) {
            let UD = kD[0].from,
              xD = kD[kD.length - 1].to;
            return {
              parsedPos: UD,
              advance() {
                let JD = LD;
                if (JD) {
                  for (let DD of kD) JD.tempSkipped.push(DD);
                  DD && (JD.scheduleOn = JD.scheduleOn ? Promise.all([JD.scheduleOn, DD]) : DD)
                }
                return this.parsedPos = xD, new sD.v(sD.n.none, [], [], xD - UD)
              },
              stoppedAt: null,
              stopAt() {}
            }
          }
        }
      }
      isDone(DD) {
        DD = Math.min(DD, this.state.doc.length);
        let JD = this.fragments;
        return this.treeLen >= DD && JD.length && 0 == JD[0].from && JD[0].to >= DD
      }
      static get() {
        return LD
      }
    }

    function fD(DD, JD, FD) {
      return sD.s.applyChanges(DD, [{
        fromA: JD,
        toA: FD,
        fromB: JD,
        toB: FD
      }])
    }
    class nD {
      constructor(DD) {
        this.context = DD, this.tree = DD.tree
      }
      apply(DD) {
        if (!DD.docChanged && this.tree == this.context.tree) return this;
        let JD = this.context.changes(DD.changes, DD.state),
          FD = this.context.treeLen == DD.startState.doc.length ? void 0 : Math.max(DD.changes.mapPos(this.context.treeLen), JD.viewport.to);
        return JD.work(20, FD) || JD.takeTree(), new nD(JD)
      }
      static init(DD) {
        let JD = Math.min(3e3, DD.doc.length),
          FD = SD.create(DD.facet(CD).parser, DD, {
            from: 0,
            to: JD
          });
        return FD.work(20, JD) || FD.takeTree(), new nD(FD)
      }
    }
    tD.state = UD.G.define({
      create: nD.init,
      update(DD, JD) {
        for (let FD of JD.effects)
          if (FD.is(tD.setState)) return FD.value;
        return JD.startState.facet(CD) != JD.state.facet(CD) ? nD.init(JD.state) : DD.apply(JD)
      }
    });
    let qD = DD => {
      let JD = setTimeout((() => DD()), 500);
      return () => clearTimeout(JD)
    };
    "undefined" != typeof requestIdleCallback && (qD = DD => {
      let JD = -1,
        FD = setTimeout((() => {
          JD = requestIdleCallback(DD, {
            timeout: 400
          })
        }), 100);
      return () => JD < 0 ? clearTimeout(FD) : cancelIdleCallback(JD)
    });
    const ID = "undefined" != typeof navigator && (null === (kD = navigator.scheduling) || void 0 === kD ? void 0 : kD.isInputPending) ? () => navigator.scheduling.isInputPending() : null,
      cD = xD.m.fromClass(class {
        constructor(DD) {
          this.view = DD, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork()
        }
        update(DD) {
          let JD = this.view.state.field(tD.state).context;
          (JD.updateViewport(DD.view.viewport) || this.view.viewport.to > JD.treeLen) && this.scheduleWork(), (DD.docChanged || DD.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(JD)
        }
        scheduleWork() {
          if (this.working) return;
          let {
            state: DD
          } = this.view, JD = DD.field(tD.state);
          JD.tree == JD.context.tree && JD.context.isDone(DD.doc.length) || (this.working = qD(this.work))
        }
        work(DD) {
          this.working = null;
          let JD = Date.now();
          if (this.chunkEnd < JD && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = JD + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return;
          let {
            state: FD,
            viewport: {
              to: kD
            }
          } = this.view, sD = FD.field(tD.state);
          if (sD.tree == sD.context.tree && sD.context.isDone(kD + 1e5)) return;
          let UD = Date.now() + Math.min(this.chunkBudget, 100, DD && !ID ? Math.max(25, DD.timeRemaining() - 5) : 1e9),
            xD = sD.context.treeLen < kD && FD.doc.length > kD + 1e3,
            dD = sD.context.work((() => ID && ID() || Date.now() > UD), kD + (xD ? 0 : 1e5));
          this.chunkBudget -= Date.now() - JD, (dD || this.chunkBudget <= 0) && (sD.context.takeTree(), this.view.dispatch({
            effects: tD.setState.of(new nD(sD.context))
          })), this.chunkBudget > 0 && (!dD || xD) && this.scheduleWork(), this.checkAsyncSchedule(sD.context)
        }
        checkAsyncSchedule(DD) {
          DD.scheduleOn && (this.workScheduled++, DD.scheduleOn.then((() => this.scheduleWork())).catch((DD => (0, xD.R)(this.view.state, DD))).then((() => this.workScheduled--)), DD.scheduleOn = null)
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
      CD = UD.o.define({
        combine: DD => DD.length ? DD[0] : null,
        enables: DD => [tD.state, cD, xD.h.contentAttributes.compute([DD], (JD => {
          let FD = JD.facet(DD);
          return FD && FD.name ? {
            "data-language": FD.name
          } : {}
        }))]
      });
    class ZD {
      constructor(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        this.language = DD, this.support = JD, this.extension = [DD, JD]
      }
    }
    const VD = UD.o.define(),
      bD = UD.o.define({
        combine: DD => {
          if (!DD.length) return "  ";
          let JD = DD[0];
          if (!JD || /\S/.test(JD) || Array.from(JD).some((DD => DD != JD[0]))) throw new Error("Invalid indent unit: " + JSON.stringify(DD[0]));
          return JD
        }
      });

    function TD(DD) {
      let JD = DD.facet(bD);
      return 9 == JD.charCodeAt(0) ? DD.tabSize * JD.length : JD.length
    }

    function iD(DD, JD) {
      let FD = "",
        kD = DD.tabSize,
        sD = DD.facet(bD)[0];
      if ("\t" == sD) {
        for (; JD >= kD;) FD += "\t", JD -= kD;
        sD = " "
      }
      for (let UD = 0; UD < JD; UD++) FD += sD;
      return FD
    }

    function mD(DD, JD) {
      DD instanceof UD.l && (DD = new KD(DD));
      for (let kD of DD.state.facet(VD)) {
        let FD = kD(DD, JD);
        if (void 0 !== FD) return FD
      }
      let FD = hD(DD.state);
      return FD.length >= JD ? function(DD, JD, FD) {
        let kD = JD.resolveStack(FD),
          sD = JD.resolveInner(FD, -1).resolve(FD, 0).enterUnfinishedNodesBefore(FD);
        if (sD != kD.node) {
          let DD = [];
          for (let JD = sD; JD && !(JD.from < kD.node.from || JD.to > kD.node.to || JD.from == kD.node.from && JD.type == kD.node.type); JD = JD.parent) DD.push(JD);
          for (let JD = DD.length - 1; JD >= 0; JD--) kD = {
            node: DD[JD],
            next: kD
          }
        }
        return YD(kD, DD, FD)
      }(DD, FD, JD) : null
    }
    class KD {
      constructor(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.state = DD, this.options = JD, this.unit = TD(DD)
      }
      lineAt(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          FD = this.state.doc.lineAt(DD),
          {
            simulateBreak: kD,
            simulateDoubleBreak: sD
          } = this.options;
        return null != kD && kD >= FD.from && kD <= FD.to ? sD && kD == DD ? {
          text: "",
          from: DD
        } : (JD < 0 ? kD < DD : kD <= DD) ? {
          text: FD.text.slice(kD - FD.from),
          from: kD
        } : {
          text: FD.text.slice(0, kD - FD.from),
          from: FD.from
        } : FD
      }
      textAfterPos(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        if (this.options.simulateDoubleBreak && DD == this.options.simulateBreak) return "";
        let {
          text: FD,
          from: kD
        } = this.lineAt(DD, JD);
        return FD.slice(DD - kD, Math.min(FD.length, DD + 100 - kD))
      }
      column(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: FD,
            from: kD
          } = this.lineAt(DD, JD),
          sD = this.countColumn(FD, DD - kD),
          UD = this.options.overrideIndentation ? this.options.overrideIndentation(kD) : -1;
        return UD > -1 && (sD += UD - this.countColumn(FD, FD.search(/\S|$/))), sD
      }
      countColumn(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DD.length;
        return (0, UD.S)(DD, this.state.tabSize, JD)
      }
      lineIndent(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: FD,
            from: kD
          } = this.lineAt(DD, JD),
          sD = this.options.overrideIndentation;
        if (sD) {
          let DD = sD(kD);
          if (DD > -1) return DD
        }
        return this.countColumn(FD, FD.search(/\S|$/))
      }
      get simulatedBreak() {
        return this.options.simulateBreak || null
      }
    }
    const ED = new sD.h;

    function YD(DD, JD, FD) {
      for (let kD = DD; kD; kD = kD.next) {
        let DD = MD(kD.node);
        if (DD) return DD(aD.create(JD, FD, kD))
      }
      return 0
    }

    function MD(DD) {
      let JD = DD.type.prop(ED);
      if (JD) return JD;
      let FD, kD = DD.firstChild;
      if (kD && (FD = kD.type.prop(sD.h.closedBy))) {
        let JD = DD.lastChild,
          kD = JD && FD.indexOf(JD.name) > -1;
        return DD => oD(DD, !0, 1, void 0, kD && ! function(DD) {
          return DD.pos == DD.options.simulateBreak && DD.options.simulateDoubleBreak
        }(DD) ? JD.from : void 0)
      }
      return null == DD.parent ? ND : null
    }

    function ND() {
      return 0
    }
    class aD extends KD {
      constructor(DD, JD, FD) {
        super(DD.state, DD.options), this.base = DD, this.pos = JD, this.context = FD
      }
      get node() {
        return this.context.node
      }
      static create(DD, JD, FD) {
        return new aD(DD, JD, FD)
      }
      get textAfter() {
        return this.textAfterPos(this.pos)
      }
      get baseIndent() {
        return this.baseIndentFor(this.node)
      }
      baseIndentFor(DD) {
        let JD = this.state.doc.lineAt(DD.from);
        for (;;) {
          let FD = DD.resolve(JD.from);
          for (; FD.parent && FD.parent.from == FD.from;) FD = FD.parent;
          if (RD(FD, DD)) break;
          JD = this.state.doc.lineAt(FD.from)
        }
        return this.lineIndent(JD.from)
      }
      continue () {
        return YD(this.context.next, this.base, this.pos)
      }
    }

    function RD(DD, JD) {
      for (let FD = JD; FD; FD = FD.parent)
        if (DD == FD) return !0;
      return !1
    }

    function HD(DD) {
      let {
        closing: JD,
        align: FD = !0,
        units: kD = 1
      } = DD;
      return DD => oD(DD, FD, kD, JD)
    }

    function oD(DD, JD, FD, kD, sD) {
      let UD = DD.textAfter,
        xD = UD.match(/^\s*/)[0].length,
        dD = kD && UD.slice(xD, xD + kD.length) == kD || sD == DD.pos + xD,
        uD = JD ? function(DD) {
          let JD = DD.node,
            FD = JD.childAfter(JD.from),
            kD = JD.lastChild;
          if (!FD) return null;
          let sD = DD.options.simulateBreak,
            UD = DD.state.doc.lineAt(FD.from),
            xD = null == sD || sD <= UD.from ? UD.to : Math.min(UD.to, sD);
          for (let dD = FD.to;;) {
            let DD = JD.childAfter(dD);
            if (!DD || DD == kD) return null;
            if (!DD.type.isSkipped) {
              if (DD.from >= xD) return null;
              let JD = /^ */.exec(UD.text.slice(FD.to - UD.from))[0].length;
              return {
                from: FD.from,
                to: FD.to + JD
              }
            }
            dD = DD.to
          }
        }(DD) : null;
      return uD ? dD ? DD.column(uD.from) : DD.column(uD.to) : DD.baseIndent + (dD ? 0 : DD.unit * FD)
    }
    const gD = DD => DD.baseIndent;

    function vD() {
      let {
        except: DD,
        units: JD = 1
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return FD => {
        let kD = DD && DD.test(FD.textAfter);
        return FD.baseIndent + (kD ? 0 : JD * FD.unit)
      }
    }
    const PD = 200;

    function lD() {
      return UD.l.transactionFilter.of((DD => {
        if (!DD.docChanged || !DD.isUserEvent("input.type") && !DD.isUserEvent("input.complete")) return DD;
        let JD = DD.startState.languageDataAt("indentOnInput", DD.startState.selection.main.head);
        if (!JD.length) return DD;
        let FD = DD.newDoc,
          {
            head: kD
          } = DD.newSelection.main,
          sD = FD.lineAt(kD);
        if (kD > sD.from + PD) return DD;
        let UD = FD.sliceString(sD.from, kD);
        if (!JD.some((DD => DD.test(UD)))) return DD;
        let {
          state: xD
        } = DD, dD = -1, uD = [];
        for (let {
            head: pD
          }
          of xD.selection.xt) {
          let DD = xD.doc.lineAt(pD);
          if (DD.from == dD) continue;
          dD = DD.from;
          let JD = mD(xD, DD.from);
          if (null == JD) continue;
          let FD = /^\s*/.exec(DD.text)[0],
            kD = iD(xD, JD);
          FD != kD && uD.push({
            from: DD.from,
            to: DD.from + FD.length,
            insert: kD
          })
        }
        return uD.length ? [DD, {
          changes: uD,
          sequential: !0
        }] : DD
      }))
    }
    const OD = UD.o.define(),
      QD = new sD.h;

    function XD(DD) {
      let JD = DD.firstChild,
        FD = DD.lastChild;
      return JD && JD.to < FD.from ? {
        from: JD.to,
        to: FD.type.isError ? DD.to : FD.from
      } : null
    }

    function wD(DD) {
      let JD = DD.lastChild;
      return JD && JD.to == DD.to && JD.type.isError
    }

    function WD(DD, JD, FD) {
      for (let kD of DD.facet(OD)) {
        let sD = kD(DD, JD, FD);
        if (sD) return sD
      }
      return function(DD, JD, FD) {
        let kD = hD(DD);
        if (kD.length < FD) return null;
        let sD = null;
        for (let UD = kD.resolveStack(FD, 1); UD; UD = UD.next) {
          let xD = UD.node;
          if (xD.to <= FD || xD.from > FD) continue;
          if (sD && xD.from < JD) break;
          let dD = xD.type.prop(QD);
          if (dD && (xD.to < kD.length - 50 || kD.length == DD.doc.length || !wD(xD))) {
            let kD = dD(xD, DD);
            kD && kD.from <= FD && kD.from >= JD && kD.to > FD && (sD = kD)
          }
        }
        return sD
      }(DD, JD, FD)
    }

    function AD(DD, JD) {
      let FD = JD.mapPos(DD.from, 1),
        kD = JD.mapPos(DD.to, -1);
      return FD >= kD ? void 0 : {
        from: FD,
        to: kD
      }
    }
    const DJ = UD.C.define({
        map: AD
      }),
      JJ = UD.C.define({
        map: AD
      });

    function FJ(DD) {
      let JD = [];
      for (let {
          head: FD
        }
        of DD.state.selection.xt) JD.some((DD => DD.from <= FD && DD.to >= FD)) || JD.push(DD.lineBlockAt(FD));
      return JD
    }
    const kJ = UD.G.define({
      create: () => xD.d.none,
      update(DD, JD) {
        JD.isUserEvent("delete") && JD.changes.iterChangedRanges(((JD, FD) => DD = sJ(DD, JD, FD))), DD = DD.map(JD.changes);
        for (let FD of JD.effects)
          if (FD.is(DJ) && !xJ(DD, FD.value.from, FD.value.to)) {
            let {
              preparePlaceholder: kD
            } = JD.state.facet(jJ), sD = kD ? xD.d.replace({
              widget: new hJ(kD(JD.state, FD.value))
            }) : yJ;
            DD = DD.update({
              add: [sD.range(FD.value.from, FD.value.to)]
            })
          } else FD.is(JJ) && (DD = DD.update({
            filter: (DD, JD) => FD.value.from != DD || FD.value.to != JD,
            filterFrom: FD.value.from,
            filterTo: FD.value.to
          }));
        return JD.selection && (DD = sJ(DD, JD.selection.main.head)), DD
      },
      provide: DD => xD.h.wD.from(DD),
      toJSON(DD, JD) {
        let FD = [];
        return DD.between(0, JD.doc.length, ((DD, JD) => {
          FD.push(DD, JD)
        })), FD
      },
      fromJSON(DD) {
        if (!Array.isArray(DD) || DD.length % 2) throw new RangeError("Invalid JSON for fold state");
        let JD = [];
        for (let FD = 0; FD < DD.length;) {
          let kD = DD[FD++],
            sD = DD[FD++];
          if ("number" != typeof kD || "number" != typeof sD) throw new RangeError("Invalid JSON for fold state");
          JD.push(yJ.range(kD, sD))
        }
        return xD.d.set(JD, !0)
      }
    });

    function sJ(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : JD,
        kD = !1;
      return DD.between(JD, FD, ((DD, sD) => {
        DD < FD && sD > JD && (kD = !0)
      })), kD ? DD.update({
        filterFrom: JD,
        filterTo: FD,
        filter: (DD, kD) => DD >= FD || kD <= JD
      }) : DD
    }

    function UJ(DD, JD, FD) {
      var kD;
      let sD = null;
      return null === (kD = DD.field(kJ, !1)) || void 0 === kD || kD.between(JD, FD, ((DD, JD) => {
        (!sD || sD.from > DD) && (sD = {
          from: DD,
          to: JD
        })
      })), sD
    }

    function xJ(DD, JD, FD) {
      let kD = !1;
      return DD.between(JD, JD, ((DD, sD) => {
        DD == JD && sD == FD && (kD = !0)
      })), kD
    }

    function dJ(DD, JD) {
      return DD.field(kJ, !1) ? JD : JD.concat(UD.C.appendConfig.of(tJ()))
    }

    function uJ(DD, JD) {
      let FD = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
        kD = DD.state.doc.lineAt(JD.from).number,
        sD = DD.state.doc.lineAt(JD.to).number;
      return xD.h.announce.of(`${DD.state.phrase(FD?"Folded lines":"Unfolded lines")} ${kD} ${DD.state.phrase("to")} ${sD}.`)
    }
    const pJ = [{
        key: "Ctrl-Shift-[",
        mac: "Cmd-Alt-[",
        run: DD => {
          for (let JD of FJ(DD)) {
            let FD = WD(DD.state, JD.from, JD.to);
            if (FD) return DD.dispatch({
              effects: dJ(DD.state, [DJ.of(FD), uJ(DD, FD)])
            }), !0
          }
          return !1
        }
      }, {
        key: "Ctrl-Shift-]",
        mac: "Cmd-Alt-]",
        run: DD => {
          if (!DD.state.field(kJ, !1)) return !1;
          let JD = [];
          for (let FD of FJ(DD)) {
            let kD = UJ(DD.state, FD.from, FD.to);
            kD && JD.push(JJ.of(kD), uJ(DD, kD, !1))
          }
          return JD.length && DD.dispatch({
            effects: JD
          }), JD.length > 0
        }
      }, {
        key: "Ctrl-Alt-[",
        run: DD => {
          let {
            state: JD
          } = DD, FD = [];
          for (let kD = 0; kD < JD.doc.length;) {
            let sD = DD.lineBlockAt(kD),
              UD = WD(JD, sD.from, sD.to);
            UD && FD.push(DJ.of(UD)), kD = (UD ? DD.lineBlockAt(UD.to) : sD).to + 1
          }
          return FD.length && DD.dispatch({
            effects: dJ(DD.state, FD)
          }), !!FD.length
        }
      }, {
        key: "Ctrl-Alt-]",
        run: DD => {
          let JD = DD.state.field(kJ, !1);
          if (!JD || !JD.size) return !1;
          let FD = [];
          return JD.between(0, DD.state.doc.length, ((DD, JD) => {
            FD.push(JJ.of({
              from: DD,
              to: JD
            }))
          })), DD.dispatch({
            effects: FD
          }), !0
        }
      }],
      zJ = {
        placeholderDOM: null,
        preparePlaceholder: null,
        placeholderText: "\u2026"
      },
      jJ = UD.o.define({
        combine: DD => (0, UD.P)(DD, zJ)
      });

    function tJ(DD) {
      let JD = [kJ, LJ];
      return DD && JD.push(jJ.of(DD)), JD
    }

    function eJ(DD, JD) {
      let {
        state: FD
      } = DD, kD = FD.facet(jJ), sD = JD => {
        let FD = DD.lineBlockAt(DD.posAtDOM(JD.target)),
          kD = UJ(DD.state, FD.from, FD.to);
        kD && DD.dispatch({
          effects: JJ.of(kD)
        }), JD.preventDefault()
      };
      if (kD.placeholderDOM) return kD.placeholderDOM(DD, sD, JD);
      let UD = document.createElement("span");
      return UD.textContent = kD.placeholderText, UD.setAttribute("aria-label", FD.phrase("folded code")), UD.title = FD.phrase("unfold"), UD.className = "cm-foldPlaceholder", UD.onclick = sD, UD
    }
    const yJ = xD.d.replace({
      widget: new class extends xD.n {
        toDOM(DD) {
          return eJ(DD, null)
        }
      }
    });
    class hJ extends xD.n {
      constructor(DD) {
        super(), this.value = DD
      }
      eq(DD) {
        return this.value == DD.value
      }
      toDOM(DD) {
        return eJ(DD, this.value)
      }
    }
    const rJ = {
      openText: "\u2304",
      closedText: "\u203a",
      markerDOM: null,
      domEventHandlers: {},
      foldingChanged: () => !1
    };
    class GJ extends xD.j {
      constructor(DD, JD) {
        super(), this.config = DD, this.open = JD
      }
      eq(DD) {
        return this.config == DD.config && this.open == DD.open
      }
      toDOM(DD) {
        if (this.config.markerDOM) return this.config.markerDOM(this.open);
        let JD = document.createElement("span");
        return JD.textContent = this.open ? this.config.openText : this.config.closedText, JD.title = DD.state.phrase(this.open ? "Fold line" : "Unfold line"), JD
      }
    }

    function BJ() {
      let DD = {
          ...rJ,
          ...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
        },
        JD = new GJ(DD, !0),
        FD = new GJ(DD, !1),
        kD = xD.m.fromClass(class {
          constructor(DD) {
            this.from = DD.viewport.from, this.markers = this.buildMarkers(DD)
          }
          update(JD) {
            (JD.docChanged || JD.viewportChanged || JD.startState.facet(CD) != JD.state.facet(CD) || JD.startState.field(kJ, !1) != JD.state.field(kJ, !1) || hD(JD.startState) != hD(JD.state) || DD.foldingChanged(JD)) && (this.markers = this.buildMarkers(JD.view))
          }
          buildMarkers(DD) {
            let kD = new UD.u;
            for (let sD of DD.viewportLineBlocks) {
              let UD = UJ(DD.state, sD.from, sD.to) ? FD : WD(DD.state, sD.from, sD.to) ? JD : null;
              UD && kD.add(sD.from, sD.from, UD)
            }
            return kD.finish()
          }
        }),
        {
          domEventHandlers: sD
        } = DD;
      return [kD, (0, xD.D)({
        class: "cm-foldGutter",
        markers(DD) {
          var JD;
          return (null === (JD = DD.plugin(kD)) || void 0 === JD ? void 0 : JD.markers) || UD.w.empty
        },
        initialSpacer: () => new GJ(DD, !1),
        domEventHandlers: {
          ...sD,
          click: (DD, JD, FD) => {
            if (sD.click && sD.click(DD, JD, FD)) return !0;
            let kD = UJ(DD.state, JD.from, JD.to);
            if (kD) return DD.dispatch({
              effects: JJ.of(kD)
            }), !0;
            let UD = WD(DD.state, JD.from, JD.to);
            return !!UD && (DD.dispatch({
              effects: DJ.of(UD)
            }), !0)
          }
        }
      }), tJ()]
    }
    const LJ = xD.h.baseTheme({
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
    class SJ {
      constructor(DD, JD) {
        let FD;

        function kD(DD) {
          let JD = uD.e.newName();
          return (FD || (FD = Object.create(null)))["." + JD] = DD, JD
        }
        this.specs = DD;
        const sD = "string" == typeof JD.all ? JD.all : JD.all ? kD(JD.all) : void 0,
          UD = JD.scope;
        this.scope = UD instanceof tD ? DD => DD.prop(pD) == UD.data : UD ? DD => DD == UD : void 0, this.style = (0, dD.e)(DD.map((DD => ({
          tag: DD.tag,
          class: DD.class || kD(Object.assign({}, DD, {
            tag: null
          }))
        }))), {
          all: sD
        }).style, this.module = FD ? new uD.e(FD) : null, this.themeType = JD.themeType
      }
      static define(DD, JD) {
        return new SJ(DD, JD || {})
      }
    }
    const fJ = UD.o.define(),
      nJ = UD.o.define({
        combine: DD => DD.length ? [DD[0]] : null
      });

    function qJ(DD) {
      let JD = DD.facet(fJ);
      return JD.length ? JD : DD.facet(nJ)
    }

    function IJ(DD, JD) {
      let FD, kD = [CJ];
      return DD instanceof SJ && (DD.module && kD.push(xD.h.styleModule.of(DD.module)), FD = DD.themeType), (null === JD || void 0 === JD ? void 0 : JD.fallback) ? kD.push(nJ.of(DD)) : FD ? kD.push(fJ.computeN([xD.h.darkTheme], (JD => JD.facet(xD.h.darkTheme) == ("dark" == FD) ? [DD] : []))) : kD.push(fJ.of(DD)), kD
    }
    class cJ {
      constructor(DD) {
        this.markCache = Object.create(null), this.tree = hD(DD.state), this.wD = this.buildDeco(DD, qJ(DD.state)), this.decoratedTo = DD.viewport.to
      }
      update(DD) {
        let JD = hD(DD.state),
          FD = qJ(DD.state),
          kD = FD != qJ(DD.startState),
          {
            viewport: sD
          } = DD.view,
          UD = DD.changes.mapPos(this.decoratedTo, 1);
        JD.length < sD.to && !kD && JD.type == this.tree.type && UD >= sD.to ? (this.wD = this.wD.map(DD.changes), this.decoratedTo = UD) : (JD != this.tree || DD.viewportChanged || kD) && (this.tree = JD, this.wD = this.buildDeco(DD.view, FD), this.decoratedTo = sD.to)
      }
      buildDeco(DD, JD) {
        if (!JD || !this.tree.length) return xD.d.none;
        let FD = new UD.u;
        for (let {
            from: kD,
            to: sD
          }
          of DD.tFD)(0, dD.b)(this.tree, JD, ((DD, JD, kD) => {
          FD.add(DD, JD, this.markCache[kD] || (this.markCache[kD] = xD.d.mark({
            class: kD
          })))
        }), kD, sD);
        return FD.finish()
      }
    }
    const CJ = UD.s.high(xD.m.fromClass(cJ, {
        wD: DD => DD.wD
      })),
      ZJ = SJ.define([{
        tag: dD.g.meta,
        color: "#404740"
      }, {
        tag: dD.g.link,
        textDecoration: "underline"
      }, {
        tag: dD.g.heading,
        textDecoration: "underline",
        fontWeight: "bold"
      }, {
        tag: dD.g.emphasis,
        fontStyle: "italic"
      }, {
        tag: dD.g.strong,
        fontWeight: "bold"
      }, {
        tag: dD.g.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: dD.g.keyword,
        color: "#708"
      }, {
        tag: [dD.g.atom, dD.g.bool, dD.g.url, dD.g.contentSeparator, dD.g.labelName],
        color: "#219"
      }, {
        tag: [dD.g.literal, dD.g.inserted],
        color: "#164"
      }, {
        tag: [dD.g.string, dD.g.deleted],
        color: "#a11"
      }, {
        tag: [dD.g.regexp, dD.g.escape, dD.g.special(dD.g.string)],
        color: "#e40"
      }, {
        tag: dD.g.definition(dD.g.variableName),
        color: "#00f"
      }, {
        tag: dD.g.local(dD.g.variableName),
        color: "#30a"
      }, {
        tag: [dD.g.typeName, dD.g.namespace],
        color: "#085"
      }, {
        tag: dD.g.className,
        color: "#167"
      }, {
        tag: [dD.g.special(dD.g.variableName), dD.g.macroName],
        color: "#256"
      }, {
        tag: dD.g.definition(dD.g.propertyName),
        color: "#00c"
      }, {
        tag: dD.g.comment,
        color: "#940"
      }, {
        tag: dD.g.invalid,
        color: "#f00"
      }]),
      VJ = xD.h.baseTheme({
        "&.cm-focused .cm-matchingBracket": {
          backgroundColor: "#328c8252"
        },
        "&.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#bb555544"
        }
      }),
      bJ = 1e4,
      TJ = "()[]{}",
      iJ = UD.o.define({
        combine: DD => (0, UD.P)(DD, {
          afterCursor: !0,
          brackets: TJ,
          maxScanDistance: bJ,
          renderMatch: EJ
        })
      }),
      mJ = xD.d.mark({
        class: "cm-matchingBracket"
      }),
      KJ = xD.d.mark({
        class: "cm-nonmatchingBracket"
      });

    function EJ(DD) {
      let JD = [],
        FD = DD.matched ? mJ : KJ;
      return JD.push(FD.range(DD.start.from, DD.start.to)), DD.end && JD.push(FD.range(DD.end.from, DD.end.to)), JD
    }

    function YJ(DD) {
      let JD = [],
        FD = DD.facet(iJ);
      for (let kD of DD.selection.xt) {
        if (!kD.empty) continue;
        let sD = oJ(DD, kD.head, -1, FD) || kD.head > 0 && oJ(DD, kD.head - 1, 1, FD) || FD.afterCursor && (oJ(DD, kD.head, 1, FD) || kD.head < DD.doc.length && oJ(DD, kD.head + 1, -1, FD));
        sD && (JD = JD.concat(FD.renderMatch(sD, DD)))
      }
      return xD.d.set(JD, !0)
    }
    const MJ = [xD.m.fromClass(class {
      constructor(DD) {
        this.paused = !1, this.wD = YJ(DD.state)
      }
      update(DD) {
        (DD.docChanged || DD.selectionSet || this.paused) && (DD.view.composing ? (this.wD = this.wD.map(DD.changes), this.paused = !0) : (this.wD = YJ(DD.state), this.paused = !1))
      }
    }, {
      wD: DD => DD.wD
    }), VJ];

    function NJ() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [iJ.of(DD), MJ]
    }
    const aJ = new sD.h;

    function RJ(DD, JD, FD) {
      let kD = DD.prop(JD < 0 ? sD.h.openedBy : sD.h.closedBy);
      if (kD) return kD;
      if (1 == DD.name.length) {
        let kD = FD.indexOf(DD.name);
        if (kD > -1 && kD % 2 == (JD < 0 ? 1 : 0)) return [FD[kD + JD]]
      }
      return null
    }

    function HJ(DD) {
      let JD = DD.type.prop(aJ);
      return JD ? JD(DD.node) : DD
    }

    function oJ(DD, JD, FD) {
      let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        sD = kD.maxScanDistance || bJ,
        UD = kD.brackets || TJ,
        xD = hD(DD),
        dD = xD.resolveInner(JD, FD);
      for (let uD = dD; uD; uD = uD.parent) {
        let kD = RJ(uD.type, FD, UD);
        if (kD && uD.from < uD.to) {
          let sD = HJ(uD);
          if (sD && (FD > 0 ? JD >= sD.from && JD < sD.to : JD > sD.from && JD <= sD.to)) return gJ(DD, JD, FD, uD, sD, kD, UD)
        }
      }
      return function(DD, JD, FD, kD, sD, UD, xD) {
        if (FD < 0 ? !JD : JD == DD.doc.length) return null;
        let dD = FD < 0 ? DD.sliceDoc(JD - 1, JD) : DD.sliceDoc(JD, JD + 1),
          uD = xD.indexOf(dD);
        if (uD < 0 || uD % 2 == 0 != FD > 0) return null;
        let pD = {
            from: FD < 0 ? JD - 1 : JD,
            to: FD > 0 ? JD + 1 : JD
          },
          zD = DD.doc.iterRange(JD, FD > 0 ? DD.doc.length : 0),
          jD = 0;
        for (let tD = 0; !zD.next().done && tD <= UD;) {
          let DD = zD.value;
          FD < 0 && (tD += DD.length);
          let UD = JD + tD * FD;
          for (let JD = FD > 0 ? 0 : DD.length - 1, dD = FD > 0 ? DD.length : -1; JD != dD; JD += FD) {
            let dD = xD.indexOf(DD[JD]);
            if (!(dD < 0 || kD.resolveInner(UD + JD, 1).type != sD))
              if (dD % 2 == 0 == FD > 0) jD++;
              else {
                if (1 == jD) return {
                  start: pD,
                  end: {
                    from: UD + JD,
                    to: UD + JD + 1
                  },
                  matched: dD >> 1 == uD >> 1
                };
                jD--
              }
          }
          FD > 0 && (tD += DD.length)
        }
        return zD.done ? {
          start: pD,
          matched: !1
        } : null
      }(DD, JD, FD, xD, dD.type, sD, UD)
    }

    function gJ(DD, JD, FD, kD, sD, UD, xD) {
      let dD = kD.parent,
        uD = {
          from: sD.from,
          to: sD.to
        },
        pD = 0,
        zD = null === dD || void 0 === dD ? void 0 : dD.cursor();
      if (zD && (FD < 0 ? zD.childBefore(kD.from) : zD.childAfter(kD.to)))
        do {
          if (FD < 0 ? zD.to <= kD.from : zD.from >= kD.to) {
            if (0 == pD && UD.indexOf(zD.type.name) > -1 && zD.from < zD.to) {
              let DD = HJ(zD);
              return {
                start: uD,
                end: DD ? {
                  from: DD.from,
                  to: DD.to
                } : void 0,
                matched: !0
              }
            }
            if (RJ(zD.type, FD, xD)) pD++;
            else if (RJ(zD.type, -FD, xD)) {
              if (0 == pD) {
                let DD = HJ(zD);
                return {
                  start: uD,
                  end: DD && DD.from < DD.to ? {
                    from: DD.from,
                    to: DD.to
                  } : void 0,
                  matched: !1
                }
              }
              pD--
            }
          }
        } while (FD < 0 ? zD.prevSibling() : zD.nextSibling());
      return {
        start: uD,
        matched: !1
      }
    }
    const vJ = Object.create(null),
      PJ = [sD.n.none],
      lJ = [],
      OJ = Object.create(null),
      QJ = Object.create(null);
    for (let [WJ, AJ] of [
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
      ]) QJ[WJ] = wJ(vJ, AJ);

    function XJ(DD, JD) {
      lJ.indexOf(DD) > -1 || (lJ.push(DD), console.warn(JD))
    }

    function wJ(DD, JD) {
      let FD = [];
      for (let sD of JD.split(" ")) {
        let JD = [];
        for (let FD of sD.split(".")) {
          let kD = DD[FD] || dD.g[FD];
          kD ? "function" == typeof kD ? JD.length ? JD = JD.map(kD) : XJ(FD, `Modifier ${FD} used at start of tag`) : JD.length ? XJ(FD, `Tag ${FD} used as modifier`) : JD = Array.isArray(kD) ? kD : [kD] : XJ(FD, `Unknown highlighting tag ${FD}`)
        }
        for (let DD of JD) FD.push(DD)
      }
      if (!FD.length) return 0;
      let kD = JD.replace(/ /g, "_"),
        UD = kD + " " + FD.map((DD => DD.id)),
        xD = OJ[UD];
      if (xD) return xD.id;
      let uD = OJ[UD] = sD.n.define({
        id: PJ.length,
        name: kD,
        props: [(0, dD.d)({
          [kD]: FD
        })]
      });
      return PJ.push(uD), uD.id
    }
    xD.g.RTL, xD.g.LTR
  },
  55502: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => LD,
      h: () => qD
    });
    var kD = FD(55436),
      sD = FD(55429),
      UD = FD(55450);
    class xD {
      constructor(DD, JD, FD) {
        this.from = DD, this.to = JD, this.diagnostic = FD
      }
    }
    class dD {
      constructor(DD, JD, FD) {
        this.diagnostics = DD, this.panel = JD, this.selected = FD
      }
      static init(DD, JD, FD) {
        let UD = FD.facet(fD).markerFilter;
        UD && (DD = UD(DD, FD));
        let xD = DD.slice().sort(((DD, JD) => DD.from - JD.from || DD.to - JD.to)),
          pD = new sD.u,
          zD = [],
          jD = 0,
          tD = FD.doc.iter(),
          eD = 0,
          yD = FD.doc.length;
        for (let sD = 0;;) {
          let DD, JD, FD = sD == xD.length ? null : xD[sD];
          if (!FD && !zD.length) break;
          if (zD.length) DD = jD, JD = zD.reduce(((DD, JD) => Math.min(DD, JD.to)), FD && FD.from > DD ? FD.from : 1e8);
          else {
            if (DD = FD.from, DD > yD) break;
            JD = FD.to, zD.push(FD), sD++
          }
          for (; sD < xD.length;) {
            let FD = xD[sD];
            if (FD.from != DD || !(FD.to > FD.from || FD.to == DD)) {
              JD = Math.min(FD.from, JD);
              break
            }
            zD.push(FD), sD++, JD = Math.min(FD.to, JD)
          }
          JD = Math.min(JD, yD);
          let UD = !1;
          if (zD.some((FD => FD.from == DD && (FD.to == JD || JD == yD))) && (UD = DD == JD, !UD && JD - DD < 10)) {
            let FD = DD - (eD + tD.value.length);
            FD > 0 && (tD.next(FD), eD = DD);
            for (let kD = DD;;) {
              if (kD >= JD) {
                UD = !0;
                break
              }
              if (!tD.lineBreak && eD + tD.value.length > kD) break;
              kD = eD + tD.value.length, eD += tD.value.length, tD.next()
            }
          }
          let dD = KD(zD);
          if (UD) pD.add(DD, DD, kD.d.widget({
            widget: new CD(dD),
            diagnostics: zD.slice()
          }));
          else {
            let FD = zD.reduce(((DD, JD) => JD.markClass ? DD + " " + JD.markClass : DD), "");
            pD.add(DD, JD, kD.d.mark({
              class: "cm-lintRange cm-lintRange-" + dD + FD,
              diagnostics: zD.slice(),
              inclusiveEnd: zD.some((DD => DD.to > JD))
            }))
          }
          if (jD = JD, jD == yD) break;
          for (let kD = 0; kD < zD.length; kD++) zD[kD].to <= jD && zD.splice(kD--, 1)
        }
        let hD = pD.finish();
        return new dD(hD, JD, uD(hD))
      }
    }

    function uD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        kD = null;
      return DD.between(FD, 1e9, ((DD, FD, sD) => {
        let {
          spec: UD
        } = sD;
        if (!(JD && UD.diagnostics.indexOf(JD) < 0))
          if (kD) {
            if (UD.diagnostics.indexOf(kD.diagnostic) < 0) return !1;
            kD = new xD(kD.from, FD, kD.diagnostic)
          } else kD = new xD(DD, FD, JD || UD.diagnostics[0])
      })), kD
    }

    function pD(DD, JD) {
      let FD = JD.pos,
        kD = JD.end || FD,
        sD = DD.state.facet(fD).hideOn(DD, FD, kD);
      if (null != sD) return sD;
      let UD = DD.startState.doc.lineAt(JD.pos);
      return !(!DD.effects.some((DD => DD.is(jD))) && !DD.changes.touchesRange(UD.from, Math.max(UD.to, kD)))
    }

    function zD(DD, JD) {
      return DD.field(yD, !1) ? JD : JD.concat(sD.C.appendConfig.of(ED))
    }
    const jD = sD.C.define(),
      tD = sD.C.define(),
      eD = sD.C.define(),
      yD = sD.G.define({
        create: () => new dD(kD.d.none, null, null),
        update(DD, JD) {
          if (JD.docChanged && DD.diagnostics.size) {
            let FD = DD.diagnostics.map(JD.changes),
              kD = null,
              sD = DD.panel;
            if (DD.selected) {
              let sD = JD.changes.mapPos(DD.selected.from, 1);
              kD = uD(FD, DD.selected.diagnostic, sD) || uD(FD, null, sD)
            }!FD.size && sD && JD.state.facet(fD).autoPanel && (sD = null), DD = new dD(FD, sD, kD)
          }
          for (let FD of JD.effects)
            if (FD.is(jD)) {
              let kD = JD.state.facet(fD).autoPanel ? FD.value.length ? VD.open : null : DD.panel;
              DD = dD.init(FD.value, kD, JD.state)
            } else FD.is(tD) ? DD = new dD(DD.diagnostics, FD.value ? VD.open : null, DD.selected) : FD.is(eD) && (DD = new dD(DD.diagnostics, DD.panel, FD.value));
          return DD
        },
        provide: DD => [kD.bb.from(DD, (DD => DD.panel)), kD.h.wD.from(DD, (DD => DD.diagnostics))]
      });
    const hD = kD.d.mark({
      class: "cm-lintRange cm-lintRange-active"
    });

    function rD(DD, JD, FD) {
      let kD, {
          diagnostics: sD
        } = DD.state.field(yD),
        UD = -1,
        xD = -1;
      sD.between(JD - (FD < 0 ? 1 : 0), JD + (FD > 0 ? 1 : 0), ((DD, sD, dD) => {
        let {
          spec: uD
        } = dD;
        if (JD >= DD && JD <= sD && (DD == sD || (JD > DD || FD > 0) && (JD < sD || FD < 0))) return kD = uD.diagnostics, UD = DD, xD = sD, !1
      }));
      let dD = DD.state.facet(fD).tooltipFilter;
      return kD && dD && (kD = dD(kD, DD.state)), kD ? {
        pos: UD,
        end: xD,
        above: DD.state.doc.lineAt(UD).to < xD,
        create: () => ({
          dom: GD(DD, kD)
        })
      } : null
    }

    function GD(DD, JD) {
      return (0, UD.e)("ul", {
        class: "cm-tooltip-lint"
      }, JD.map((JD => cD(DD, JD, !1))))
    }
    const BD = DD => {
        let JD = DD.state.field(yD, !1);
        return !(!JD || !JD.panel) && (DD.dispatch({
          effects: tD.of(!1)
        }), !0)
      },
      LD = [{
        key: "Mod-Shift-m",
        run: DD => {
          let JD = DD.state.field(yD, !1);
          JD && JD.panel || DD.dispatch({
            effects: zD(DD.state, [tD.of(!0)])
          });
          let FD = (0, kD.A)(DD, VD.open);
          return FD && FD.dom.querySelector(".cm-panel-lint ul").focus(), !0
        },
        preventDefault: !0
      }, {
        key: "F8",
        run: DD => {
          let JD = DD.state.field(yD, !1);
          if (!JD) return !1;
          let FD = DD.state.selection.main,
            kD = uD(JD.diagnostics, null, FD.to + 1);
          return !(!kD && (kD = uD(JD.diagnostics, null, 0), !kD || kD.from == FD.from && kD.to == FD.to)) && (DD.dispatch({
            selection: {
              anchor: kD.from,
              head: kD.to
            },
            scrollIntoView: !0
          }), !0)
        }
      }],
      SD = kD.m.fromClass(class {
        constructor(DD) {
          this.view = DD, this.timeout = -1, this.set = !0;
          let {
            delay: JD
          } = DD.state.facet(fD);
          this.lintTime = Date.now() + JD, this.run = this.run.bind(this), this.timeout = setTimeout(this.run, JD)
        }
        run() {
          clearTimeout(this.timeout);
          let DD = Date.now();
          if (DD < this.lintTime - 10) this.timeout = setTimeout(this.run, this.lintTime - DD);
          else {
            this.set = !1;
            let {
              state: DD
            } = this.view, {
              sources: JD
            } = DD.facet(fD);
            JD.length && function(DD, JD, FD) {
              let kD = [],
                sD = -1;
              for (let UD of DD) UD.then((FD => {
                kD.push(FD), clearTimeout(sD), kD.length == DD.length ? JD(kD) : sD = setTimeout((() => JD(kD)), 200)
              }), FD)
            }(JD.map((DD => Promise.resolve(DD(this.view)))), (JD => {
              this.view.state.doc == DD.doc && this.view.dispatch(function(DD, JD) {
                return {
                  effects: zD(DD, [jD.of(JD)])
                }
              }(this.view.state, JD.reduce(((DD, JD) => DD.concat(JD)))))
            }), (DD => {
              (0, kD.R)(this.view.state, DD)
            }))
          }
        }
        update(DD) {
          let JD = DD.state.facet(fD);
          (DD.docChanged || JD != DD.startState.facet(fD) || JD.needsRefresh && JD.needsRefresh(DD)) && (this.lintTime = Date.now() + JD.delay, this.set || (this.set = !0, this.timeout = setTimeout(this.run, JD.delay)))
        }
        force() {
          this.set && (this.lintTime = Date.now(), this.run())
        }
        destroy() {
          clearTimeout(this.timeout)
        }
      });
    const fD = sD.o.define({
      combine: DD => ({
        sources: DD.map((DD => DD.source)).filter((DD => null != DD)),
        ...(0, sD.P)(DD.map((DD => DD.config)), {
          delay: 750,
          markerFilter: null,
          tooltipFilter: null,
          needsRefresh: null,
          hideOn: () => null
        }, {
          delay: Math.max,
          markerFilter: nD,
          tooltipFilter: nD,
          needsRefresh: (DD, JD) => DD ? JD ? FD => DD(FD) || JD(FD) : DD : JD,
          hideOn: (DD, JD) => DD ? JD ? (FD, kD, sD) => DD(FD, kD, sD) || JD(FD, kD, sD) : DD : JD,
          autoPanel: (DD, JD) => DD || JD
        })
      })
    });

    function nD(DD, JD) {
      return DD ? JD ? (FD, kD) => JD(DD(FD, kD), kD) : DD : JD
    }

    function qD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return [fD.of({
        source: DD,
        config: JD
      }), SD, ED]
    }

    function ID(DD) {
      let JD = [];
      if (DD) DD: for (let {
          name: FD
        }
        of DD) {
        for (let DD = 0; DD < FD.length; DD++) {
          let kD = FD[DD];
          if (/[a-zA-Z]/.test(kD) && !JD.some((DD => DD.toLowerCase() == kD.toLowerCase()))) {
            JD.push(kD);
            continue DD
          }
        }
        JD.push("")
      }
      return JD
    }

    function cD(DD, JD, FD) {
      var kD;
      let sD = FD ? ID(JD.actions) : [];
      return (0, UD.e)("li", {
        class: "cm-diagnostic cm-diagnostic-" + JD.severity
      }, (0, UD.e)("span", {
        class: "cm-diagnosticText"
      }, JD.renderMessage ? JD.renderMessage(DD) : JD.message), null === (kD = JD.actions) || void 0 === kD ? void 0 : kD.map(((FD, kD) => {
        let xD = !1,
          dD = kD => {
            if (kD.preventDefault(), xD) return;
            xD = !0;
            let sD = uD(DD.state.field(yD).diagnostics, JD);
            sD && FD.apply(DD, sD.from, sD.to)
          },
          {
            name: pD
          } = FD,
          zD = sD[kD] ? pD.indexOf(sD[kD]) : -1,
          jD = zD < 0 ? pD : [pD.slice(0, zD), (0, UD.e)("u", pD.slice(zD, zD + 1)), pD.slice(zD + 1)],
          tD = FD.markClass ? " " + FD.markClass : "";
        return (0, UD.e)("button", {
          type: "button",
          class: "cm-diagnosticAction" + tD,
          onclick: dD,
          onmousedown: dD,
          "aria-label": ` Action: ${pD}${zD<0?"":` (access key "${sD[kD]})"`}.`
        }, jD)
      })), JD.source && (0, UD.e)("div", {
        class: "cm-diagnosticSource"
      }, JD.source))
    }
    class CD extends kD.n {
      constructor(DD) {
        super(), this.sev = DD
      }
      eq(DD) {
        return DD.sev == this.sev
      }
      toDOM() {
        return (0, UD.e)("span", {
          class: "cm-lintPoint cm-lintPoint-" + this.sev
        })
      }
    }
    class ZD {
      constructor(DD, JD) {
        this.diagnostic = JD, this.id = "item_" + Math.floor(4294967295 * Math.random()).toString(16), this.dom = cD(DD, JD, !0), this.dom.id = this.id, this.dom.setAttribute("role", "option")
      }
    }
    class VD {
      constructor(DD) {
        this.view = DD, this.items = [];
        this.list = (0, UD.e)("ul", {
          tabIndex: 0,
          role: "listbox",
          "aria-label": this.view.state.phrase("Diagnostics"),
          onkeydown: JD => {
            if (!(JD.ctrlKey || JD.altKey || JD.metaKey)) {
              if (27 == JD.keyCode) BD(this.view), this.view.focus();
              else if (38 == JD.keyCode || 33 == JD.keyCode) this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
              else if (40 == JD.keyCode || 34 == JD.keyCode) this.moveSelection((this.selectedIndex + 1) % this.items.length);
              else if (36 == JD.keyCode) this.moveSelection(0);
              else if (35 == JD.keyCode) this.moveSelection(this.items.length - 1);
              else if (13 == JD.keyCode) this.view.focus();
              else {
                if (!(JD.keyCode >= 65 && JD.keyCode <= 90 && this.selectedIndex >= 0)) return;
                {
                  let {
                    diagnostic: FD
                  } = this.items[this.selectedIndex], kD = ID(FD.actions);
                  for (let sD = 0; sD < kD.length; sD++)
                    if (kD[sD].toUpperCase().charCodeAt(0) == JD.keyCode) {
                      let JD = uD(this.view.state.field(yD).diagnostics, FD);
                      JD && FD.actions[sD].apply(DD, JD.from, JD.to)
                    }
                }
              }
              JD.preventDefault()
            }
          },
          onclick: DD => {
            for (let JD = 0; JD < this.items.length; JD++) this.items[JD].dom.contains(DD.target) && this.moveSelection(JD)
          }
        }), this.dom = (0, UD.e)("div", {
          class: "cm-panel-lint"
        }, this.list, (0, UD.e)("button", {
          type: "button",
          name: "close",
          "aria-label": this.view.state.phrase("close"),
          onclick: () => BD(this.view)
        }, "\xd7")), this.update()
      }
      get selectedIndex() {
        let DD = this.view.state.field(yD).selected;
        if (!DD) return -1;
        for (let JD = 0; JD < this.items.length; JD++)
          if (this.items[JD].diagnostic == DD.diagnostic) return JD;
        return -1
      }
      update() {
        let {
          diagnostics: DD,
          selected: JD
        } = this.view.state.field(yD), FD = 0, kD = !1, sD = null, UD = new Set;
        for (DD.between(0, this.view.state.doc.length, ((DD, xD, dD) => {
            let {
              spec: uD
            } = dD;
            for (let pD of uD.diagnostics) {
              if (UD.has(pD)) continue;
              UD.add(pD);
              let DD, xD = -1;
              for (let JD = FD; JD < this.items.length; JD++)
                if (this.items[JD].diagnostic == pD) {
                  xD = JD;
                  break
                } xD < 0 ? (DD = new ZD(this.view, pD), this.items.splice(FD, 0, DD), kD = !0) : (DD = this.items[xD], xD > FD && (this.items.splice(FD, xD - FD), kD = !0)), JD && DD.diagnostic == JD.diagnostic ? DD.dom.hasAttribute("aria-selected") || (DD.dom.setAttribute("aria-selected", "true"), sD = DD) : DD.dom.hasAttribute("aria-selected") && DD.dom.removeAttribute("aria-selected"), FD++
            }
          })); FD < this.items.length && !(1 == this.items.length && this.items[0].diagnostic.from < 0);) kD = !0, this.items.pop();
        0 == this.items.length && (this.items.push(new ZD(this.view, {
          from: -1,
          to: -1,
          severity: "info",
          message: this.view.state.phrase("No diagnostics")
        })), kD = !0), sD ? (this.list.setAttribute("aria-activedescendant", sD.id), this.view.requestMeasure({
          key: this,
          read: () => ({
            sel: sD.dom.getBoundingClientRect(),
            panel: this.list.getBoundingClientRect()
          }),
          write: DD => {
            let {
              sel: JD,
              panel: FD
            } = DD, kD = FD.height / this.list.offsetHeight;
            JD.top < FD.top ? this.list.scrollTop -= (FD.top - JD.top) / kD : JD.bottom > FD.bottom && (this.list.scrollTop += (JD.bottom - FD.bottom) / kD)
          }
        })) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), kD && this.sync()
      }
      sync() {
        let DD = this.list.firstChild;

        function JD() {
          let JD = DD;
          DD = JD.nextSibling, JD.remove()
        }
        for (let FD of this.items)
          if (FD.dom.parentNode == this.list) {
            for (; DD != FD.dom;) JD();
            DD = FD.dom.nextSibling
          } else this.list.insertBefore(FD.dom, DD);
        for (; DD;) JD()
      }
      moveSelection(DD) {
        if (this.selectedIndex < 0) return;
        let JD = uD(this.view.state.field(yD).diagnostics, this.items[DD].diagnostic);
        JD && this.view.dispatch({
          selection: {
            anchor: JD.from,
            head: JD.to
          },
          scrollIntoView: !0,
          effects: eD.of(JD)
        })
      }
      static open(DD) {
        return new VD(DD)
      }
    }

    function bD(DD) {
      return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(DD)}</svg>')`
    }

    function TD(DD) {
      return bD(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${DD}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
    }
    const iD = kD.h.baseTheme({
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
        backgroundImage: TD("#d11")
      },
      ".cm-lintRange-warning": {
        backgroundImage: TD("orange")
      },
      ".cm-lintRange-info": {
        backgroundImage: TD("#999")
      },
      ".cm-lintRange-hint": {
        backgroundImage: TD("#66d")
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

    function mD(DD) {
      return "error" == DD ? 4 : "warning" == DD ? 3 : "info" == DD ? 2 : 1
    }

    function KD(DD) {
      let JD = "hint",
        FD = 1;
      for (let kD of DD) {
        let DD = mD(kD.severity);
        DD > FD && (FD = DD, JD = kD.severity)
      }
      return JD
    }
    kD.j;
    const ED = [yD, kD.h.wD.compute([yD], (DD => {
      let {
        selected: JD,
        panel: FD
      } = DD.field(yD);
      return JD && FD && JD.from != JD.to ? kD.d.set([hD.range(JD.from, JD.to)]) : kD.d.none
    })), (0, kD.M)(rD, {
      hideOn: pD
    }), iD]
  },
  55494: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => WD,
      e: () => GD,
      i: () => AD
    });
    var kD = FD(55436),
      sD = FD(55429),
      UD = FD(55450);
    const xD = "function" == typeof String.prototype.normalize ? DD => DD.normalize("NFKD") : DD => DD;
    class dD {
      constructor(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : DD.length,
          sD = arguments.length > 4 ? arguments[4] : void 0,
          UD = arguments.length > 5 ? arguments[5] : void 0;
        this.test = UD, this.value = {
          from: 0,
          to: 0
        }, this.done = !1, this.matches = [], this.buffer = "", this.bufferPos = 0, this.iter = DD.iterRange(FD, kD), this.bufferStart = FD, this.normalize = sD ? DD => sD(xD(DD)) : xD, this.query = this.normalize(JD)
      }
      peek() {
        if (this.bufferPos == this.buffer.length) {
          if (this.bufferStart += this.buffer.length, this.iter.next(), this.iter.done) return -1;
          this.bufferPos = 0, this.buffer = this.iter.value
        }
        return (0, sD.M)(this.buffer, this.bufferPos)
      }
      next() {
        for (; this.matches.length;) this.matches.pop();
        return this.nextOverlapping()
      }
      nextOverlapping() {
        for (;;) {
          let DD = this.peek();
          if (DD < 0) return this.done = !0, this;
          let JD = (0, sD._)(DD),
            FD = this.bufferStart + this.bufferPos;
          this.bufferPos += (0, sD.O)(DD);
          let kD = this.normalize(JD);
          if (kD.length)
            for (let sD = 0, UD = FD;; sD++) {
              let DD = kD.charCodeAt(sD),
                xD = this.match(DD, UD, this.bufferPos + this.bufferStart);
              if (sD == kD.length - 1) {
                if (xD) return this.value = xD, this;
                break
              }
              UD == FD && sD < JD.length && JD.charCodeAt(sD) == DD && UD++
            }
        }
      }
      match(DD, JD, FD) {
        let kD = null;
        for (let sD = 0; sD < this.matches.length; sD += 2) {
          let JD = this.matches[sD],
            UD = !1;
          this.query.charCodeAt(JD) == DD && (JD == this.query.length - 1 ? kD = {
            from: this.matches[sD + 1],
            to: FD
          } : (this.matches[sD]++, UD = !0)), UD || (this.matches.splice(sD, 2), sD -= 2)
        }
        return this.query.charCodeAt(0) == DD && (1 == this.query.length ? kD = {
          from: JD,
          to: FD
        } : this.matches.push(1, JD)), kD && this.test && !this.test(kD.from, kD.to, this.buffer, this.bufferStart) && (kD = null), kD
      }
    }
    "undefined" != typeof Symbol && (dD.prototype[Symbol.iterator] = function() {
      return this
    });
    const uD = {
        from: -1,
        to: -1,
        match: /.*/.exec("")
      },
      pD = "gm" + (null == /x/.unicode ? "" : "u");
    class zD {
      constructor(DD, JD, FD) {
        let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          sD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : DD.length;
        if (this.text = DD, this.to = sD, this.curLine = "", this.done = !1, this.value = uD, /\\[sWDnr]|\n|\r|\[\^/.test(JD)) return new eD(DD, JD, FD, kD, sD);
        this.re = new RegExp(JD, pD + ((null === FD || void 0 === FD ? void 0 : FD.ignoreCase) ? "i" : "")), this.test = null === FD || void 0 === FD ? void 0 : FD.test, this.iter = DD.iter();
        let UD = DD.lineAt(kD);
        this.curLineStart = UD.from, this.matchPos = yD(DD, kD), this.getLine(this.curLineStart)
      }
      getLine(DD) {
        this.iter.next(DD), this.iter.lineBreak ? this.curLine = "" : (this.curLine = this.iter.value, this.curLineStart + this.curLine.length > this.to && (this.curLine = this.curLine.slice(0, this.to - this.curLineStart)), this.iter.next())
      }
      nextLine() {
        this.curLineStart = this.curLineStart + this.curLine.length + 1, this.curLineStart > this.to ? this.curLine = "" : this.getLine(0)
      }
      next() {
        for (let DD = this.matchPos - this.curLineStart;;) {
          this.re.lastIndex = DD;
          let JD = this.matchPos <= this.to && this.re.exec(this.curLine);
          if (JD) {
            let FD = this.curLineStart + JD.index,
              kD = FD + JD[0].length;
            if (this.matchPos = yD(this.text, kD + (FD == kD ? 1 : 0)), FD == this.curLineStart + this.curLine.length && this.nextLine(), (FD < kD || FD > this.value.to) && (!this.test || this.test(FD, kD, JD))) return this.value = {
              from: FD,
              to: kD,
              match: JD
            }, this;
            DD = this.matchPos - this.curLineStart
          } else {
            if (!(this.curLineStart + this.curLine.length < this.to)) return this.done = !0, this;
            this.nextLine(), DD = 0
          }
        }
      }
    }
    const jD = new WeakMap;
    class tD {
      constructor(DD, JD) {
        this.from = DD, this.text = JD
      }
      get to() {
        return this.from + this.text.length
      }
      static get(DD, JD, FD) {
        let kD = jD.get(DD);
        if (!kD || kD.from >= FD || kD.to <= JD) {
          let kD = new tD(JD, DD.sliceString(JD, FD));
          return jD.set(DD, kD), kD
        }
        if (kD.from == JD && kD.to == FD) return kD;
        let {
          text: sD,
          from: UD
        } = kD;
        return UD > JD && (sD = DD.sliceString(JD, UD) + sD, UD = JD), kD.to < FD && (sD += DD.sliceString(kD.to, FD)), jD.set(DD, new tD(UD, sD)), new tD(JD, sD.slice(JD - UD, FD - UD))
      }
    }
    class eD {
      constructor(DD, JD, FD, kD, sD) {
        this.text = DD, this.to = sD, this.done = !1, this.value = uD, this.matchPos = yD(DD, kD), this.re = new RegExp(JD, pD + ((null === FD || void 0 === FD ? void 0 : FD.ignoreCase) ? "i" : "")), this.test = null === FD || void 0 === FD ? void 0 : FD.test, this.flat = tD.get(DD, kD, this.chunkEnd(kD + 5e3))
      }
      chunkEnd(DD) {
        return DD >= this.to ? this.to : this.text.lineAt(DD).to
      }
      next() {
        for (;;) {
          let DD = this.re.lastIndex = this.matchPos - this.flat.from,
            JD = this.re.exec(this.flat.text);
          if (JD && !JD[0] && JD.index == DD && (this.re.lastIndex = DD + 1, JD = this.re.exec(this.flat.text)), JD) {
            let DD = this.flat.from + JD.index,
              FD = DD + JD[0].length;
            if ((this.flat.to >= this.to || JD.index + JD[0].length <= this.flat.text.length - 10) && (!this.test || this.test(DD, FD, JD))) return this.value = {
              from: DD,
              to: FD,
              match: JD
            }, this.matchPos = yD(this.text, FD + (DD == FD ? 1 : 0)), this
          }
          if (this.flat.to == this.to) return this.done = !0, this;
          this.flat = tD.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + 2 * this.flat.text.length))
        }
      }
    }

    function yD(DD, JD) {
      if (JD >= DD.length) return JD;
      let FD, kD = DD.lineAt(JD);
      for (; JD < kD.to && (FD = kD.text.charCodeAt(JD - kD.from)) >= 56320 && FD < 57344;) JD++;
      return JD
    }
    "undefined" != typeof Symbol && (zD.prototype[Symbol.iterator] = eD.prototype[Symbol.iterator] = function() {
      return this
    });
    const hD = {
        highlightWordAroundCursor: !1,
        minSelectionLength: 1,
        maxMatches: 100,
        wholeWords: !1
      },
      rD = sD.o.define({
        combine: DD => (0, sD.P)(DD, hD, {
          highlightWordAroundCursor: (DD, JD) => DD || JD,
          minSelectionLength: Math.min,
          maxMatches: Math.min
        })
      });

    function GD(DD) {
      let JD = [nD, fD];
      return DD && JD.push(rD.of(DD)), JD
    }
    const BD = kD.d.mark({
        class: "cm-selectionMatch"
      }),
      LD = kD.d.mark({
        class: "cm-selectionMatch cm-selectionMatch-main"
      });

    function SD(DD, JD, FD, kD) {
      return (0 == FD || DD(JD.sliceDoc(FD - 1, FD)) != sD.i.Word) && (kD == JD.doc.length || DD(JD.sliceDoc(kD, kD + 1)) != sD.i.Word)
    }
    const fD = kD.m.fromClass(class {
        constructor(DD) {
          this.wD = this.getDeco(DD)
        }
        update(DD) {
          (DD.selectionSet || DD.docChanged || DD.viewportChanged) && (this.wD = this.getDeco(DD.view))
        }
        getDeco(DD) {
          let JD = DD.state.facet(rD),
            {
              state: FD
            } = DD,
            UD = FD.selection;
          if (UD.xt.length > 1) return kD.d.none;
          let xD, uD = UD.main,
            pD = null;
          if (uD.empty) {
            if (!JD.highlightWordAroundCursor) return kD.d.none;
            let DD = FD.wordAt(uD.head);
            if (!DD) return kD.d.none;
            pD = FD.charCategorizer(uD.head), xD = FD.sliceDoc(DD.from, DD.to)
          } else {
            let DD = uD.to - uD.from;
            if (DD < JD.minSelectionLength || DD > 200) return kD.d.none;
            if (JD.wholeWords) {
              if (xD = FD.sliceDoc(uD.from, uD.to), pD = FD.charCategorizer(uD.head), !SD(pD, FD, uD.from, uD.to) || ! function(DD, JD, FD, kD) {
                  return DD(JD.sliceDoc(FD, FD + 1)) == sD.i.Word && DD(JD.sliceDoc(kD - 1, kD)) == sD.i.Word
                }(pD, FD, uD.from, uD.to)) return kD.d.none
            } else if (xD = FD.sliceDoc(uD.from, uD.to), !xD) return kD.d.none
          }
          let zD = [];
          for (let sD of DD.tFD) {
            let DD = new dD(FD.doc, xD, sD.from, sD.to);
            for (; !DD.next().done;) {
              let {
                from: sD,
                to: UD
              } = DD.value;
              if ((!pD || SD(pD, FD, sD, UD)) && (uD.empty && sD <= uD.from && UD >= uD.to ? zD.push(LD.range(sD, UD)) : (sD >= uD.to || UD <= uD.from) && zD.push(BD.range(sD, UD)), zD.length > JD.maxMatches)) return kD.d.none
            }
          }
          return kD.d.set(zD)
        }
      }, {
        wD: DD => DD.wD
      }),
      nD = kD.h.baseTheme({
        ".cm-selectionMatch": {
          backgroundColor: "#99ff7780"
        },
        ".cm-searchMatch .cm-selectionMatch": {
          backgroundColor: "transparent"
        }
      });
    const qD = sD.o.define({
      combine: DD => (0, sD.P)(DD, {
        top: !1,
        caseSensitive: !1,
        literal: !1,
        regexp: !1,
        wholeWord: !1,
        createPanel: DD => new DJ(DD),
        scrollToMatch: DD => kD.h.scrollIntoView(DD)
      })
    });
    class ID {
      constructor(DD) {
        this.search = DD.search, this.caseSensitive = !!DD.caseSensitive, this.literal = !!DD.literal, this.regexp = !!DD.regexp, this.replace = DD.replace || "", this.valid = !!this.search && (!this.regexp || function(DD) {
          try {
            return new RegExp(DD, pD), !0
          } catch (JD) {
            return !1
          }
        }(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!DD.wholeWord, this.test = DD.test
      }
      unquote(DD) {
        return this.literal ? DD : DD.replace(/\\([nrt\\])/g, ((DD, JD) => "n" == JD ? "\n" : "r" == JD ? "\r" : "t" == JD ? "\t" : "\\"))
      }
      eq(DD) {
        return this.search == DD.search && this.replace == DD.replace && this.caseSensitive == DD.caseSensitive && this.regexp == DD.regexp && this.wholeWord == DD.wholeWord && this.test == DD.test
      }
      create() {
        return this.regexp ? new iD(this) : new ZD(this)
      }
      getCursor(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          FD = arguments.length > 2 ? arguments[2] : void 0,
          kD = DD.doc ? DD : sD.l.create({
            doc: DD
          });
        return null == FD && (FD = kD.doc.length), this.regexp ? VD(this, kD, JD, FD) : CD(this, kD, JD, FD)
      }
    }
    class cD {
      constructor(DD) {
        this.spec = DD
      }
    }

    function CD(DD, JD, FD, kD) {
      let UD;
      var xD, uD;
      return DD.wholeWord && (xD = JD.doc, uD = JD.charCategorizer(JD.selection.main.head), UD = (DD, JD, FD, kD) => ((kD > DD || kD + FD.length < JD) && (kD = Math.max(0, DD - 2), FD = xD.sliceString(kD, Math.min(xD.length, JD + 2))), (uD(bD(FD, DD - kD)) != sD.i.Word || uD(TD(FD, DD - kD)) != sD.i.Word) && (uD(TD(FD, JD - kD)) != sD.i.Word || uD(bD(FD, JD - kD)) != sD.i.Word))), DD.test && (UD = function(DD, JD, FD) {
        return (kD, sD, UD, xD) => {
          if (FD && !FD(kD, sD, UD, xD)) return !1;
          let dD = kD >= xD && sD <= xD + UD.length ? UD.slice(kD - xD, sD - xD) : JD.doc.sliceString(kD, sD);
          return DD(dD, JD, kD, sD)
        }
      }(DD.test, JD, UD)), new dD(JD.doc, DD.unquoted, FD, kD, DD.caseSensitive ? void 0 : DD => DD.toLowerCase(), UD)
    }
    class ZD extends cD {
      constructor(DD) {
        super(DD)
      }
      nextMatch(DD, JD, FD) {
        let kD = CD(this.spec, DD, FD, DD.doc.length).nextOverlapping();
        if (kD.done) {
          let FD = Math.min(DD.doc.length, JD + this.spec.unquoted.length);
          kD = CD(this.spec, DD, 0, FD).nextOverlapping()
        }
        return kD.done || kD.value.from == JD && kD.value.to == FD ? null : kD.value
      }
      prevMatchInRange(DD, JD, FD) {
        for (let kD = FD;;) {
          let FD = Math.max(JD, kD - 1e4 - this.spec.unquoted.length),
            sD = CD(this.spec, DD, FD, kD),
            UD = null;
          for (; !sD.nextOverlapping().done;) UD = sD.value;
          if (UD) return UD;
          if (FD == JD) return null;
          kD -= 1e4
        }
      }
      prevMatch(DD, JD, FD) {
        let kD = this.prevMatchInRange(DD, 0, JD);
        return kD || (kD = this.prevMatchInRange(DD, Math.max(0, FD - this.spec.unquoted.length), DD.doc.length)), !kD || kD.from == JD && kD.to == FD ? null : kD
      }
      getReplacement(DD) {
        return this.spec.unquote(this.spec.replace)
      }
      matchAll(DD, JD) {
        let FD = CD(this.spec, DD, 0, DD.doc.length),
          kD = [];
        for (; !FD.next().done;) {
          if (kD.length >= JD) return null;
          kD.push(FD.value)
        }
        return kD
      }
      highlight(DD, JD, FD, kD) {
        let sD = CD(this.spec, DD, Math.max(0, JD - this.spec.unquoted.length), Math.min(FD + this.spec.unquoted.length, DD.doc.length));
        for (; !sD.next().done;) kD(sD.value.from, sD.value.to)
      }
    }

    function VD(DD, JD, FD, kD) {
      let UD;
      var xD;
      return DD.wholeWord && (xD = JD.charCategorizer(JD.selection.main.head), UD = (DD, JD, FD) => !FD[0].length || (xD(bD(FD.input, FD.index)) != sD.i.Word || xD(TD(FD.input, FD.index)) != sD.i.Word) && (xD(TD(FD.input, FD.index + FD[0].length)) != sD.i.Word || xD(bD(FD.input, FD.index + FD[0].length)) != sD.i.Word)), DD.test && (UD = function(DD, JD, FD) {
        return (kD, sD, UD) => (!FD || FD(kD, sD, UD)) && DD(UD[0], JD, kD, sD)
      }(DD.test, JD, UD)), new zD(JD.doc, DD.search, {
        ignoreCase: !DD.caseSensitive,
        test: UD
      }, FD, kD)
    }

    function bD(DD, JD) {
      return DD.slice((0, sD.T)(DD, JD, !1), JD)
    }

    function TD(DD, JD) {
      return DD.slice(JD, (0, sD.T)(DD, JD))
    }
    class iD extends cD {
      nextMatch(DD, JD, FD) {
        let kD = VD(this.spec, DD, FD, DD.doc.length).next();
        return kD.done && (kD = VD(this.spec, DD, 0, JD).next()), kD.done ? null : kD.value
      }
      prevMatchInRange(DD, JD, FD) {
        for (let kD = 1;; kD++) {
          let sD = Math.max(JD, FD - 1e4 * kD),
            UD = VD(this.spec, DD, sD, FD),
            xD = null;
          for (; !UD.next().done;) xD = UD.value;
          if (xD && (sD == JD || xD.from > sD + 10)) return xD;
          if (sD == JD) return null
        }
      }
      prevMatch(DD, JD, FD) {
        return this.prevMatchInRange(DD, 0, JD) || this.prevMatchInRange(DD, FD, DD.doc.length)
      }
      getReplacement(DD) {
        return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g, ((JD, FD) => {
          if ("&" == FD) return DD.match[0];
          if ("$" == FD) return "$";
          for (let kD = FD.length; kD > 0; kD--) {
            let JD = +FD.slice(0, kD);
            if (JD > 0 && JD < DD.match.length) return DD.match[JD] + FD.slice(kD)
          }
          return JD
        }))
      }
      matchAll(DD, JD) {
        let FD = VD(this.spec, DD, 0, DD.doc.length),
          kD = [];
        for (; !FD.next().done;) {
          if (kD.length >= JD) return null;
          kD.push(FD.value)
        }
        return kD
      }
      highlight(DD, JD, FD, kD) {
        let sD = VD(this.spec, DD, Math.max(0, JD - 250), Math.min(FD + 250, DD.doc.length));
        for (; !sD.next().done;) kD(sD.value.from, sD.value.to)
      }
    }
    const mD = sD.C.define(),
      KD = sD.C.define(),
      ED = sD.G.define({
        create: DD => new YD(OD(DD).create(), null),
        update(DD, JD) {
          for (let FD of JD.effects) FD.is(mD) ? DD = new YD(FD.value.create(), DD.panel) : FD.is(KD) && (DD = new YD(DD.query, FD.value ? lD : null));
          return DD
        },
        provide: DD => kD.bb.from(DD, (DD => DD.panel))
      });
    class YD {
      constructor(DD, JD) {
        this.query = DD, this.panel = JD
      }
    }
    const MD = kD.d.mark({
        class: "cm-searchMatch"
      }),
      ND = kD.d.mark({
        class: "cm-searchMatch cm-searchMatch-selected"
      }),
      aD = kD.m.fromClass(class {
        constructor(DD) {
          this.view = DD, this.wD = this.highlight(DD.state.field(ED))
        }
        update(DD) {
          let JD = DD.state.field(ED);
          (JD != DD.startState.field(ED) || DD.docChanged || DD.selectionSet || DD.viewportChanged) && (this.wD = this.highlight(JD))
        }
        highlight(DD) {
          let {
            query: JD,
            panel: FD
          } = DD;
          if (!FD || !JD.spec.valid) return kD.d.none;
          let {
            view: UD
          } = this, xD = new sD.u;
          for (let kD = 0, sD = UD.tFD, dD = sD.length; kD < dD; kD++) {
            let {
              from: DD,
              to: FD
            } = sD[kD];
            for (; kD < dD - 1 && FD > sD[kD + 1].from - 500;) FD = sD[++kD].to;
            JD.highlight(UD.state, DD, FD, ((DD, JD) => {
              let FD = UD.state.selection.xt.some((FD => FD.from == DD && FD.to == JD));
              xD.add(DD, JD, FD ? ND : MD)
            }))
          }
          return xD.finish()
        }
      }, {
        wD: DD => DD.wD
      });

    function RD(DD) {
      return JD => {
        let FD = JD.state.field(ED, !1);
        return FD && FD.query.spec.valid ? DD(JD, FD) : wD(JD)
      }
    }
    const HD = RD(((DD, JD) => {
        let {
          query: FD
        } = JD, {
          to: kD
        } = DD.state.selection.main, UD = FD.nextMatch(DD.state, kD, kD);
        if (!UD) return !1;
        let xD = sD.j.single(UD.from, UD.to),
          dD = DD.state.facet(qD);
        return DD.dispatch({
          selection: xD,
          effects: [sJ(DD, UD), dD.scrollToMatch(xD.main, DD)],
          userEvent: "select.search"
        }), XD(DD), !0
      })),
      oD = RD(((DD, JD) => {
        let {
          query: FD
        } = JD, {
          state: kD
        } = DD, {
          from: UD
        } = kD.selection.main, xD = FD.prevMatch(kD, UD, UD);
        if (!xD) return !1;
        let dD = sD.j.single(xD.from, xD.to),
          uD = DD.state.facet(qD);
        return DD.dispatch({
          selection: dD,
          effects: [sJ(DD, xD), uD.scrollToMatch(dD.main, DD)],
          userEvent: "select.search"
        }), XD(DD), !0
      })),
      gD = RD(((DD, JD) => {
        let {
          query: FD
        } = JD, kD = FD.matchAll(DD.state, 1e3);
        return !(!kD || !kD.length) && (DD.dispatch({
          selection: sD.j.create(kD.map((DD => sD.j.range(DD.from, DD.to)))),
          userEvent: "select.search.matches"
        }), !0)
      })),
      vD = RD(((DD, JD) => {
        let {
          query: FD
        } = JD, {
          state: UD
        } = DD, {
          from: xD,
          to: dD
        } = UD.selection.main;
        if (UD.readOnly) return !1;
        let uD = FD.nextMatch(UD, xD, xD);
        if (!uD) return !1;
        let pD, zD, jD = uD,
          tD = [],
          eD = [];
        jD.from == xD && jD.to == dD && (zD = UD.toText(FD.getReplacement(jD)), tD.push({
          from: jD.from,
          to: jD.to,
          insert: zD
        }), jD = FD.nextMatch(UD, jD.from, jD.to), eD.push(kD.h.announce.of(UD.phrase("replaced match on line $", UD.doc.lineAt(xD).number) + ".")));
        let yD = DD.state.changes(tD);
        return jD && (pD = sD.j.single(jD.from, jD.to).map(yD), eD.push(sJ(DD, jD)), eD.push(UD.facet(qD).scrollToMatch(pD.main, DD))), DD.dispatch({
          changes: yD,
          selection: pD,
          effects: eD,
          userEvent: "input.replace"
        }), !0
      })),
      PD = RD(((DD, JD) => {
        let {
          query: FD
        } = JD;
        if (DD.state.readOnly) return !1;
        let sD = FD.matchAll(DD.state, 1e9).map((DD => {
          let {
            from: JD,
            to: kD
          } = DD;
          return {
            from: JD,
            to: kD,
            insert: FD.getReplacement(DD)
          }
        }));
        if (!sD.length) return !1;
        let UD = DD.state.phrase("replaced $ matches", sD.length) + ".";
        return DD.dispatch({
          changes: sD,
          effects: kD.h.announce.of(UD),
          userEvent: "input.replace.all"
        }), !0
      }));

    function lD(DD) {
      return DD.state.facet(qD).createPanel(DD)
    }

    function OD(DD, JD) {
      var FD, kD, sD, UD, xD;
      let dD = DD.selection.main,
        uD = dD.empty || dD.to > dD.from + 100 ? "" : DD.sliceDoc(dD.from, dD.to);
      if (JD && !uD) return JD;
      let pD = DD.facet(qD);
      return new ID({
        search: (null !== (FD = null === JD || void 0 === JD ? void 0 : JD.literal) && void 0 !== FD ? FD : pD.literal) ? uD : uD.replace(/\n/g, "\\n"),
        caseSensitive: null !== (kD = null === JD || void 0 === JD ? void 0 : JD.caseSensitive) && void 0 !== kD ? kD : pD.caseSensitive,
        literal: null !== (sD = null === JD || void 0 === JD ? void 0 : JD.literal) && void 0 !== sD ? sD : pD.literal,
        regexp: null !== (UD = null === JD || void 0 === JD ? void 0 : JD.regexp) && void 0 !== UD ? UD : pD.regexp,
        wholeWord: null !== (xD = null === JD || void 0 === JD ? void 0 : JD.wholeWord) && void 0 !== xD ? xD : pD.wholeWord
      })
    }

    function QD(DD) {
      let JD = (0, kD.A)(DD, lD);
      return JD && JD.dom.querySelector("[main-field]")
    }

    function XD(DD) {
      let JD = QD(DD);
      JD && JD == DD.root.activeElement && JD.select()
    }
    const wD = DD => {
        let JD = DD.state.field(ED, !1);
        if (JD && JD.panel) {
          let FD = QD(DD);
          if (FD && FD != DD.root.activeElement) {
            let kD = OD(DD.state, JD.query.spec);
            kD.valid && DD.dispatch({
              effects: mD.of(kD)
            }), FD.focus(), FD.select()
          }
        } else DD.dispatch({
          effects: [KD.of(!0), JD ? mD.of(OD(DD.state, JD.query.spec)) : sD.C.appendConfig.of(xJ)]
        });
        return !0
      },
      WD = DD => {
        let JD = DD.state.field(ED, !1);
        if (!JD || !JD.panel) return !1;
        let FD = (0, kD.A)(DD, lD);
        return FD && FD.dom.contains(DD.root.activeElement) && DD.focus(), DD.dispatch({
          effects: KD.of(!1)
        }), !0
      },
      AD = [{
        key: "Mod-f",
        run: wD,
        scope: "editor search-panel"
      }, {
        key: "F3",
        run: HD,
        shift: oD,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Mod-g",
        run: HD,
        shift: oD,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Escape",
        run: WD,
        scope: "editor search-panel"
      }, {
        key: "Mod-Shift-l",
        run: DD => {
          let {
            state: JD,
            dispatch: FD
          } = DD, kD = JD.selection;
          if (kD.xt.length > 1 || kD.main.empty) return !1;
          let {
            from: UD,
            to: xD
          } = kD.main, uD = [], pD = 0;
          for (let zD = new dD(JD.doc, JD.sliceDoc(UD, xD)); !zD.next().done;) {
            if (uD.length > 1e3) return !1;
            zD.value.from == UD && (pD = uD.length), uD.push(sD.j.range(zD.value.from, zD.value.to))
          }
          return FD(JD.update({
            selection: sD.j.create(uD, pD),
            userEvent: "select.search.matches"
          })), !0
        }
      }, {
        key: "Mod-Alt-g",
        run: DD => {
          let {
            state: JD
          } = DD, FD = String(JD.doc.lineAt(DD.state.selection.main.head).number), {
            close: UD,
            result: xD
          } = (0, kD.Z)(DD, {
            label: JD.phrase("Go to line"),
            input: {
              type: "text",
              name: "line",
              value: FD
            },
            focus: !0,
            submitLabel: JD.phrase("go")
          });
          return xD.then((FD => {
            let xD = FD && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(FD.elements.line.value);
            if (!xD) return void DD.dispatch({
              effects: UD
            });
            let dD = JD.doc.lineAt(JD.selection.main.head),
              [, uD, pD, zD, jD] = xD,
              tD = zD ? +zD.slice(1) : 0,
              eD = pD ? +pD : dD.number;
            if (pD && jD) {
              let DD = eD / 100;
              uD && (DD = DD * ("-" == uD ? -1 : 1) + dD.number / JD.doc.lines), eD = Math.round(JD.doc.lines * DD)
            } else pD && uD && (eD = eD * ("-" == uD ? -1 : 1) + dD.number);
            let yD = JD.doc.line(Math.max(1, Math.min(JD.doc.lines, eD))),
              hD = sD.j.cursor(yD.from + Math.max(0, Math.min(tD, yD.length)));
            DD.dispatch({
              effects: [UD, kD.h.scrollIntoView(hD.from, {
                y: "center"
              })],
              selection: hD
            })
          })), !0
        }
      }, {
        key: "Mod-d",
        run: DD => {
          let {
            state: JD,
            dispatch: FD
          } = DD, {
            xt: UD
          } = JD.selection;
          if (UD.some((DD => DD.from === DD.to))) return (DD => {
            let {
              state: JD,
              dispatch: FD
            } = DD, {
              selection: kD
            } = JD, UD = sD.j.create(kD.xt.map((DD => JD.wordAt(DD.head) || sD.j.cursor(DD.head))), kD.mainIndex);
            return !UD.eq(kD) && (FD(JD.update({
              selection: UD
            })), !0)
          })({
            state: JD,
            dispatch: FD
          });
          let xD = JD.sliceDoc(UD[0].from, UD[0].to);
          if (JD.selection.xt.some((DD => JD.sliceDoc(DD.from, DD.to) != xD))) return !1;
          let uD = function(DD, JD) {
            let {
              main: FD,
              xt: kD
            } = DD.selection, sD = DD.wordAt(FD.head), UD = sD && sD.from == FD.from && sD.to == FD.to;
            for (let xD = !1, uD = new dD(DD.doc, JD, kD[kD.length - 1].to);;) {
              if (uD.next(), !uD.done) {
                if (xD && kD.some((DD => DD.from == uD.value.from))) continue;
                if (UD) {
                  let JD = DD.wordAt(uD.value.from);
                  if (!JD || JD.from != uD.value.from || JD.to != uD.value.to) continue
                }
                return uD.value
              }
              if (xD) return null;
              uD = new dD(DD.doc, JD, 0, Math.max(0, kD[kD.length - 1].from - 1)), xD = !0
            }
          }(JD, xD);
          return !!uD && (FD(JD.update({
            selection: JD.selection.addRange(sD.j.range(uD.from, uD.to), !1),
            effects: kD.h.scrollIntoView(uD.to)
          })), !0)
        },
        preventDefault: !0
      }];
    class DJ {
      constructor(DD) {
        this.view = DD;
        let JD = this.query = DD.state.field(ED).query.spec;

        function FD(DD, JD, FD) {
          return (0, UD.e)("button", {
            class: "cm-button",
            name: DD,
            onclick: JD,
            type: "button"
          }, FD)
        }
        this.commit = this.commit.bind(this), this.searchField = (0, UD.e)("input", {
          value: JD.search,
          placeholder: JJ(DD, "Find"),
          "aria-label": JJ(DD, "Find"),
          class: "cm-textfield",
          name: "search",
          form: "",
          "main-field": "true",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.replaceField = (0, UD.e)("input", {
          value: JD.replace,
          placeholder: JJ(DD, "Replace"),
          "aria-label": JJ(DD, "Replace"),
          class: "cm-textfield",
          name: "replace",
          form: "",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.caseField = (0, UD.e)("input", {
          type: "checkbox",
          name: "case",
          form: "",
          checked: JD.caseSensitive,
          onchange: this.commit
        }), this.reField = (0, UD.e)("input", {
          type: "checkbox",
          name: "re",
          form: "",
          checked: JD.regexp,
          onchange: this.commit
        }), this.wordField = (0, UD.e)("input", {
          type: "checkbox",
          name: "word",
          form: "",
          checked: JD.wholeWord,
          onchange: this.commit
        }), this.dom = (0, UD.e)("div", {
          onkeydown: DD => this.keydown(DD),
          class: "cm-search"
        }, [this.searchField, FD("next", (() => HD(DD)), [JJ(DD, "next")]), FD("prev", (() => oD(DD)), [JJ(DD, "previous")]), FD("select", (() => gD(DD)), [JJ(DD, "all")]), (0, UD.e)("label", null, [this.caseField, JJ(DD, "match case")]), (0, UD.e)("label", null, [this.reField, JJ(DD, "regexp")]), (0, UD.e)("label", null, [this.wordField, JJ(DD, "by word")]), ...DD.state.readOnly ? [] : [(0, UD.e)("br"), this.replaceField, FD("replace", (() => vD(DD)), [JJ(DD, "replace")]), FD("replaceAll", (() => PD(DD)), [JJ(DD, "replace all")])], (0, UD.e)("button", {
          name: "close",
          onclick: () => WD(DD),
          "aria-label": JJ(DD, "close"),
          type: "button"
        }, ["\xd7"])])
      }
      commit() {
        let DD = new ID({
          search: this.searchField.value,
          caseSensitive: this.caseField.checked,
          regexp: this.reField.checked,
          wholeWord: this.wordField.checked,
          replace: this.replaceField.value
        });
        DD.eq(this.query) || (this.query = DD, this.view.dispatch({
          effects: mD.of(DD)
        }))
      }
      keydown(DD) {
        (0, kD.Y)(this.view, DD, "search-panel") ? DD.preventDefault(): 13 == DD.keyCode && DD.target == this.searchField ? (DD.preventDefault(), (DD.shiftKey ? oD : HD)(this.view)) : 13 == DD.keyCode && DD.target == this.replaceField && (DD.preventDefault(), vD(this.view))
      }
      update(DD) {
        for (let JD of DD.transactions)
          for (let DD of JD.effects) DD.is(mD) && !DD.value.eq(this.query) && this.setQuery(DD.value)
      }
      setQuery(DD) {
        this.query = DD, this.searchField.value = DD.search, this.replaceField.value = DD.replace, this.caseField.checked = DD.caseSensitive, this.reField.checked = DD.regexp, this.wordField.checked = DD.wholeWord
      }
      mount() {
        this.searchField.select()
      }
      get pos() {
        return 80
      }
      get top() {
        return this.view.state.facet(qD).top
      }
    }

    function JJ(DD, JD) {
      return DD.state.phrase(JD)
    }
    const FJ = 30,
      kJ = /[\s\.,:;?!]/;

    function sJ(DD, JD) {
      let {
        from: FD,
        to: sD
      } = JD, UD = DD.state.doc.lineAt(FD), xD = DD.state.doc.lineAt(sD).to, dD = Math.max(UD.from, FD - FJ), uD = Math.min(xD, sD + FJ), pD = DD.state.sliceDoc(dD, uD);
      if (dD != UD.from)
        for (let kD = 0; kD < FJ; kD++)
          if (!kJ.test(pD[kD + 1]) && kJ.test(pD[kD])) {
            pD = pD.slice(kD);
            break
          } if (uD != xD)
        for (let kD = pD.length - 1; kD > pD.length - FJ; kD--)
          if (!kJ.test(pD[kD - 1]) && kJ.test(pD[kD])) {
            pD = pD.slice(0, kD);
            break
          } return kD.h.announce.of(`${DD.state.phrase("current match")}. ${pD} ${DD.state.phrase("on line")} ${UD.number}.`)
    }
    const UJ = kD.h.baseTheme({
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
      xJ = [ED, sD.s.low(aD), UJ]
  },
  55436: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => iD,
      g: () => pJ,
      h: () => Vs,
      j: () => ux,
      m: () => XJ,
      n: () => bD,
      r: () => iU,
      v: () => As,
      y: () => uU,
      A: () => AU,
      C: () => XU,
      D: () => ex,
      G: () => SU,
      E: () => mx,
      K: () => rU,
      M: () => QU,
      N: () => Ms,
      O: () => Vx,
      R: () => PJ,
      S: () => IU,
      V: () => VU,
      Y: () => Rs,
      Z: () => sx,
      bb: () => kx,
      cb: () => oU
    });
    for (var kD = FD(55429), sD = FD(55445), UD = {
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
      }, xD = {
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
      }, dD = "undefined" != typeof navigator && /Mac/.test(navigator.platform), uD = "undefined" != typeof navigator && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent), pD = 0; pD < 10; pD++) UD[48 + pD] = UD[96 + pD] = String(pD);
    for (pD = 1; pD <= 24; pD++) UD[pD + 111] = "F" + pD;
    for (pD = 65; pD <= 90; pD++) UD[pD] = String.fromCharCode(pD + 32), xD[pD] = String.fromCharCode(pD);
    for (var zD in UD) xD.hasOwnProperty(zD) || (xD[zD] = UD[zD]);
    var jD = FD(55450);
    let tD = "undefined" != typeof navigator ? navigator : {
        userAgent: "",
        vendor: "",
        platform: ""
      },
      eD = "undefined" != typeof document ? document : {
        documentElement: {
          style: {}
        }
      };
    const yD = /Edge\/(\d+)/.exec(tD.userAgent),
      hD = /MSIE \d/.test(tD.userAgent),
      rD = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(tD.userAgent),
      GD = !!(hD || rD || yD),
      BD = !GD && /gecko\/(\d+)/i.test(tD.userAgent),
      LD = !GD && /Chrome\/(\d+)/.exec(tD.userAgent),
      SD = "webkitFontSmoothing" in eD.documentElement.style,
      fD = !GD && /Apple Computer/.test(tD.vendor),
      nD = fD && (/Mobile\/\w+/.test(tD.userAgent) || tD.maxTouchPoints > 2);
    var qD = {
      mac: nD || /Mac/.test(tD.platform),
      windows: /Win/.test(tD.platform),
      linux: /Linux|X11/.test(tD.platform),
      ie: GD,
      ie_version: hD ? eD.documentMode || 6 : rD ? +rD[1] : yD ? +yD[1] : 0,
      gecko: BD,
      gecko_version: BD ? +(/Firefox\/(\d+)/.exec(tD.userAgent) || [0, 0])[1] : 0,
      chrome: !!LD,
      chrome_version: LD ? +LD[1] : 0,
      ios: nD,
      android: /Android\b/.test(tD.userAgent),
      webkit: SD,
      webkit_version: SD ? +(/\bAppleWebKit\/(\d+)/.exec(tD.userAgent) || [0, 0])[1] : 0,
      safari: fD,
      safari_version: fD ? +(/\bVersion\/(\d+(\.\d+)?)/.exec(tD.userAgent) || [0, 0])[1] : 0,
      tabSize: null != eD.documentElement.style.tabSize ? "tab-size" : "-moz-tab-size"
    };

    function ID(DD, JD) {
      for (let FD in DD) "class" == FD && JD.class ? JD.class += " " + DD.class : "style" == FD && JD.style ? JD.style += ";" + DD.style : JD[FD] = DD[FD];
      return JD
    }
    const cD = Object.create(null);

    function CD(DD, JD, FD) {
      if (DD == JD) return !0;
      DD || (DD = cD), JD || (JD = cD);
      let kD = Object.keys(DD),
        sD = Object.keys(JD);
      if (kD.length - (FD && kD.indexOf(FD) > -1 ? 1 : 0) != sD.length - (FD && sD.indexOf(FD) > -1 ? 1 : 0)) return !1;
      for (let UD of kD)
        if (UD != FD && (-1 == sD.indexOf(UD) || DD[UD] !== JD[UD])) return !1;
      return !0
    }

    function ZD(DD, JD, FD) {
      let kD = !1;
      if (JD)
        for (let sD in JD) FD && sD in FD || (kD = !0, "style" == sD ? DD.style.cssText = "" : DD.removeAttribute(sD));
      if (FD)
        for (let sD in FD) JD && JD[sD] == FD[sD] || (kD = !0, "style" == sD ? DD.style.cssText = FD[sD] : DD.setAttribute(sD, FD[sD]));
      return kD
    }

    function VD(DD) {
      let JD = Object.create(null);
      for (let FD = 0; FD < DD.attributes.length; FD++) {
        let kD = DD.attributes[FD];
        JD[kD.name] = kD.value
      }
      return JD
    }
    class bD {
      eq(DD) {
        return !1
      }
      updateDOM(DD, JD, FD) {
        return !1
      }
      compare(DD) {
        return this == DD || this.constructor == DD.constructor && this.eq(DD)
      }
      get estimatedHeight() {
        return -1
      }
      get lineBreaks() {
        return 0
      }
      ignoreEvent(DD) {
        return !0
      }
      coordsAt(DD, JD, FD) {
        return null
      }
      get isHidden() {
        return !1
      }
      get editable() {
        return !1
      }
      destroy(DD) {}
    }
    var TD = function(DD) {
      return DD[DD.Text = 0] = "Text", DD[DD.WidgetBefore = 1] = "WidgetBefore", DD[DD.WidgetAfter = 2] = "WidgetAfter", DD[DD.WidgetRange = 3] = "WidgetRange", DD
    }(TD || (TD = {}));
    class iD extends kD.z {
      constructor(DD, JD, FD, kD) {
        super(), this.startSide = DD, this.endSide = JD, this.widget = FD, this.spec = kD
      }
      get heightRelevant() {
        return !1
      }
      static mark(DD) {
        return new mD(DD)
      }
      static widget(DD) {
        let JD = Math.max(-1e4, Math.min(1e4, DD.side || 0)),
          FD = !!DD.block;
        return JD += FD && !DD.inlineOrder ? JD > 0 ? 3e8 : -4e8 : JD > 0 ? 1e8 : -1e8, new ED(DD, JD, JD, FD, DD.widget || null, !1)
      }
      static replace(DD) {
        let JD, FD, kD = !!DD.block;
        if (DD.isBlockGap) JD = -5e8, FD = 4e8;
        else {
          let {
            start: sD,
            end: UD
          } = YD(DD, kD);
          JD = (sD ? kD ? -3e8 : -1 : 5e8) - 1, FD = 1 + (UD ? kD ? 2e8 : 1 : -6e8)
        }
        return new ED(DD, JD, FD, kD, DD.widget || null, !0)
      }
      static line(DD) {
        return new KD(DD)
      }
      static set(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return kD.w.of(DD, JD)
      }
      hasHeight() {
        return !!this.widget && this.widget.estimatedHeight > -1
      }
    }
    iD.none = kD.w.empty;
    class mD extends iD {
      constructor(DD) {
        let {
          start: JD,
          end: FD
        } = YD(DD);
        super(JD ? -1 : 5e8, FD ? 1 : -6e8, null, DD), this.tagName = DD.tagName || "span", this.attrs = DD.class && DD.attributes ? ID(DD.attributes, {
          class: DD.class
        }) : DD.class ? {
          class: DD.class
        } : DD.attributes || cD
      }
      eq(DD) {
        return this == DD || DD instanceof mD && this.tagName == DD.tagName && CD(this.attrs, DD.attrs)
      }
      range(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DD;
        if (DD >= JD) throw new RangeError("Mark decorations may not be empty");
        return super.range(DD, JD)
      }
    }
    mD.prototype.point = !1;
    class KD extends iD {
      constructor(DD) {
        super(-2e8, -2e8, null, DD)
      }
      eq(DD) {
        return DD instanceof KD && this.spec.class == DD.spec.class && CD(this.spec.attributes, DD.spec.attributes)
      }
      range(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DD;
        if (JD != DD) throw new RangeError("Line decoration ranges must be zero-length");
        return super.range(DD, JD)
      }
    }
    KD.prototype.mapMode = kD.r.TrackBefore, KD.prototype.point = !0;
    class ED extends iD {
      constructor(DD, JD, FD, sD, UD, xD) {
        super(JD, FD, UD, DD), this.block = sD, this.isReplace = xD, this.mapMode = sD ? JD <= 0 ? kD.r.TrackBefore : kD.r.TrackAfter : kD.r.TrackDel
      }
      get type() {
        return this.startSide != this.endSide ? TD.WidgetRange : this.startSide <= 0 ? TD.WidgetBefore : TD.WidgetAfter
      }
      get heightRelevant() {
        return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0)
      }
      eq(DD) {
        return DD instanceof ED && (JD = this.widget, FD = DD.widget, JD == FD || !!(JD && FD && JD.compare(FD))) && this.block == DD.block && this.startSide == DD.startSide && this.endSide == DD.endSide;
        var JD, FD
      }
      range(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DD;
        if (this.isReplace && (DD > JD || DD == JD && this.startSide > 0 && this.endSide <= 0)) throw new RangeError("Invalid range for replacement decoration");
        if (!this.isReplace && JD != DD) throw new RangeError("Widget decorations can only have zero-length ranges");
        return super.range(DD, JD)
      }
    }

    function YD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        {
          inclusiveStart: FD,
          inclusiveEnd: kD
        } = DD;
      return null == FD && (FD = DD.inclusive), null == kD && (kD = DD.inclusive), {
        start: null !== FD && void 0 !== FD ? FD : JD,
        end: null !== kD && void 0 !== kD ? kD : JD
      }
    }

    function MD(DD, JD, FD) {
      let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        sD = FD.length - 1;
      sD >= 0 && FD[sD] + kD >= DD ? FD[sD] = Math.max(FD[sD], JD) : FD.push(DD, JD)
    }
    ED.prototype.point = !0;
    class ND extends kD.z {
      constructor(DD, JD) {
        super(), this.tagName = DD, this.attributes = JD
      }
      eq(DD) {
        return DD == this || DD instanceof ND && this.tagName == DD.tagName && CD(this.attributes, DD.attributes)
      }
      static create(DD) {
        return new ND(DD.tagName, DD.attributes || cD)
      }
      static set(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return kD.w.of(DD, JD)
      }
    }

    function aD(DD) {
      let JD;
      return JD = 11 == DD.nodeType ? DD.getSelection ? DD : DD.ownerDocument : DD, JD.getSelection()
    }

    function RD(DD, JD) {
      return !!JD && (DD == JD || DD.contains(1 != JD.nodeType ? JD.parentNode : JD))
    }

    function HD(DD, JD) {
      if (!JD.anchorNode) return !1;
      try {
        return RD(DD, JD.anchorNode)
      } catch (FD) {
        return !1
      }
    }

    function oD(DD) {
      return 3 == DD.nodeType ? kJ(DD, 0, DD.nodeValue.length).getClientRects() : 1 == DD.nodeType ? DD.getClientRects() : []
    }

    function gD(DD, JD, FD, kD) {
      return !!FD && (lD(DD, JD, FD, kD, -1) || lD(DD, JD, FD, kD, 1))
    }

    function vD(DD) {
      for (var JD = 0;; JD++)
        if (!(DD = DD.previousSibling)) return JD
    }

    function PD(DD) {
      return 1 == DD.nodeType && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(DD.nodeName)
    }

    function lD(DD, JD, FD, kD, sD) {
      for (;;) {
        if (DD == FD && JD == kD) return !0;
        if (JD == (sD < 0 ? 0 : OD(DD))) {
          if ("DIV" == DD.nodeName) return !1;
          let FD = DD.parentNode;
          if (!FD || 1 != FD.nodeType) return !1;
          JD = vD(DD) + (sD < 0 ? 0 : 1), DD = FD
        } else {
          if (1 != DD.nodeType) return !1;
          if (1 == (DD = DD.childNodes[JD + (sD < 0 ? -1 : 0)]).nodeType && "false" == DD.contentEditable) return !1;
          JD = sD < 0 ? OD(DD) : 0
        }
      }
    }

    function OD(DD) {
      return 3 == DD.nodeType ? DD.nodeValue.length : DD.childNodes.length
    }

    function QD(DD, JD) {
      let FD = JD ? DD.left : DD.right;
      return {
        left: FD,
        right: FD,
        top: DD.top,
        bottom: DD.bottom
      }
    }

    function XD(DD) {
      let JD = DD.visualViewport;
      return JD ? {
        left: 0,
        right: JD.width,
        top: 0,
        bottom: JD.height
      } : {
        left: 0,
        right: DD.innerWidth,
        top: 0,
        bottom: DD.innerHeight
      }
    }

    function wD(DD, JD) {
      let FD = JD.width / DD.offsetWidth,
        kD = JD.height / DD.offsetHeight;
      return (FD > .995 && FD < 1.005 || !isFinite(FD) || Math.abs(JD.width - DD.offsetWidth) < 1) && (FD = 1), (kD > .995 && kD < 1.005 || !isFinite(kD) || Math.abs(JD.height - DD.offsetHeight) < 1) && (kD = 1), {
        scaleX: FD,
        scaleY: kD
      }
    }

    function WD(DD) {
      let JD = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
        FD = DD.ownerDocument,
        kD = null,
        sD = null;
      for (let UD = DD.parentNode; UD && (UD != FD.body && (JD && !kD || !sD));)
        if (1 == UD.nodeType) !sD && UD.scrollHeight > UD.clientHeight && (sD = UD), JD && !kD && UD.scrollWidth > UD.clientWidth && (kD = UD), UD = UD.assignedSlot || UD.parentNode;
        else {
          if (11 != UD.nodeType) break;
          UD = UD.host
        } return {
        x: kD,
        y: sD
      }
    }
    ND.prototype.startSide = ND.prototype.endSide = -1;
    class AD {
      constructor() {
        this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0
      }
      eq(DD) {
        return this.anchorNode == DD.anchorNode && this.anchorOffset == DD.anchorOffset && this.focusNode == DD.focusNode && this.focusOffset == DD.focusOffset
      }
      setRange(DD) {
        let {
          anchorNode: JD,
          focusNode: FD
        } = DD;
        this.set(JD, Math.min(DD.anchorOffset, JD ? OD(JD) : 0), FD, Math.min(DD.focusOffset, FD ? OD(FD) : 0))
      }
      set(DD, JD, FD, kD) {
        this.anchorNode = DD, this.anchorOffset = JD, this.focusNode = FD, this.focusOffset = kD
      }
    }
    let DJ, JJ = null;

    function FJ(DD) {
      if (DD.setActive) return DD.setActive();
      if (JJ) return DD.focus(JJ);
      let JD = [];
      for (let FD = DD; FD && (JD.push(FD, FD.scrollTop, FD.scrollLeft), FD != FD.ownerDocument); FD = FD.parentNode);
      if (DD.focus(null == JJ ? {
          get preventScroll() {
            return JJ = {
              preventScroll: !0
            }, !0
          }
        } : void 0), !JJ) {
        JJ = !1;
        for (let DD = 0; DD < JD.length;) {
          let FD = JD[DD++],
            kD = JD[DD++],
            sD = JD[DD++];
          FD.scrollTop != kD && (FD.scrollTop = kD), FD.scrollLeft != sD && (FD.scrollLeft = sD)
        }
      }
    }

    function kJ(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : JD,
        kD = DJ || (DJ = document.createRange());
      return kD.setEnd(DD, FD), kD.setStart(DD, JD), kD
    }

    function sJ(DD, JD, FD, kD) {
      let sD = {
        key: JD,
        code: JD,
        keyCode: FD,
        which: FD,
        cancelable: !0
      };
      kD && ({
        altKey: sD.altKey,
        ctrlKey: sD.ctrlKey,
        shiftKey: sD.shiftKey,
        metaKey: sD.metaKey
      } = kD);
      let UD = new KeyboardEvent("keydown", sD);
      UD.synthetic = !0, DD.dispatchEvent(UD);
      let xD = new KeyboardEvent("keyup", sD);
      return xD.synthetic = !0, DD.dispatchEvent(xD), UD.defaultPrevented || xD.defaultPrevented
    }

    function UJ(DD) {
      return DD instanceof Window ? DD.pageYOffset > Math.max(0, DD.document.documentElement.scrollHeight - DD.innerHeight - 4) : DD.scrollTop > Math.max(1, DD.scrollHeight - DD.clientHeight - 4)
    }

    function xJ(DD, JD) {
      for (let FD = DD, kD = JD;;) {
        if (3 == FD.nodeType && kD > 0) return {
          node: FD,
          offset: kD
        };
        if (1 == FD.nodeType && kD > 0) {
          if ("false" == FD.contentEditable) return null;
          FD = FD.childNodes[kD - 1], kD = OD(FD)
        } else {
          if (!FD.parentNode || PD(FD)) return null;
          kD = vD(FD), FD = FD.parentNode
        }
      }
    }

    function dJ(DD, JD) {
      for (let FD = DD, kD = JD;;) {
        if (3 == FD.nodeType && kD < FD.nodeValue.length) return {
          node: FD,
          offset: kD
        };
        if (1 == FD.nodeType && kD < FD.childNodes.length) {
          if ("false" == FD.contentEditable) return null;
          FD = FD.childNodes[kD], kD = 0
        } else {
          if (!FD.parentNode || PD(FD)) return null;
          kD = vD(FD) + 1, FD = FD.parentNode
        }
      }
    }
    qD.safari && qD.safari_version >= 26 && (JJ = !1);
    class uJ {
      constructor(DD, JD) {
        let FD = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.node = DD, this.offset = JD, this.precise = FD
      }
      static before(DD, JD) {
        return new uJ(DD.parentNode, vD(DD), JD)
      }
      static after(DD, JD) {
        return new uJ(DD.parentNode, vD(DD) + 1, JD)
      }
    }
    var pJ = function(DD) {
      return DD[DD.LTR = 0] = "LTR", DD[DD.RTL = 1] = "RTL", DD
    }(pJ || (pJ = {}));
    const zJ = pJ.LTR,
      jJ = pJ.RTL;

    function tJ(DD) {
      let JD = [];
      for (let FD = 0; FD < DD.length; FD++) JD.push(1 << +DD[FD]);
      return JD
    }
    const eJ = tJ("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"),
      yJ = tJ("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"),
      hJ = Object.create(null),
      rJ = [];
    for (let Kx of ["()", "[]", "{}"]) {
      let DD = Kx.charCodeAt(0),
        JD = Kx.charCodeAt(1);
      hJ[DD] = JD, hJ[JD] = -DD
    }

    function GJ(DD) {
      return DD <= 247 ? eJ[DD] : 1424 <= DD && DD <= 1524 ? 2 : 1536 <= DD && DD <= 1785 ? yJ[DD - 1536] : 1774 <= DD && DD <= 2220 ? 4 : 8192 <= DD && DD <= 8204 ? 256 : 64336 <= DD && DD <= 65023 ? 4 : 1
    }
    const BJ = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;
    class LJ {
      get dir() {
        return this.level % 2 ? jJ : zJ
      }
      constructor(DD, JD, FD) {
        this.from = DD, this.to = JD, this.level = FD
      }
      side(DD, JD) {
        return this.dir == JD == DD ? this.to : this.from
      }
      forward(DD, JD) {
        return DD == (this.dir == JD)
      }
      static find(DD, JD, FD, kD) {
        let sD = -1;
        for (let UD = 0; UD < DD.length; UD++) {
          let xD = DD[UD];
          if (xD.from <= JD && xD.to >= JD) {
            if (xD.level == FD) return UD;
            (sD < 0 || (0 != kD ? kD < 0 ? xD.from < JD : xD.to > JD : DD[sD].level > xD.level)) && (sD = UD)
          }
        }
        if (sD < 0) throw new RangeError("Index out of range");
        return sD
      }
    }

    function SJ(DD, JD) {
      if (DD.length != JD.length) return !1;
      for (let FD = 0; FD < DD.length; FD++) {
        let kD = DD[FD],
          sD = JD[FD];
        if (kD.from != sD.from || kD.to != sD.to || kD.direction != sD.direction || !SJ(kD.inner, sD.inner)) return !1
      }
      return !0
    }
    const fJ = [];

    function nJ(DD, JD, FD, kD, sD, UD, xD) {
      let dD = kD % 2 ? 2 : 1;
      if (kD % 2 == sD % 2)
        for (let uD = JD, pD = 0; uD < FD;) {
          let JD = !0,
            zD = !1;
          if (pD == UD.length || uD < UD[pD].from) {
            let DD = fJ[uD];
            DD != dD && (JD = !1, zD = 16 == DD)
          }
          let jD = JD || 1 != dD ? null : [],
            tD = JD ? kD : kD + 1,
            eD = uD;
          DD: for (;;)
            if (pD < UD.length && eD == UD[pD].from) {
              if (zD) break DD;
              let yD = UD[pD];
              if (!JD)
                for (let DD = yD.to, JD = pD + 1;;) {
                  if (DD == FD) break DD;
                  if (!(JD < UD.length && UD[JD].from == DD)) {
                    if (fJ[DD] == dD) break DD;
                    break
                  }
                  DD = UD[JD++].to
                }
              if (pD++, jD) jD.push(yD);
              else {
                yD.from > uD && xD.push(new LJ(uD, yD.from, tD)), qJ(DD, yD.direction == zJ != !(tD % 2) ? kD + 1 : kD, sD, yD.inner, yD.from, yD.to, xD), uD = yD.to
              }
              eD = yD.to
            } else {
              if (eD == FD || (JD ? fJ[eD] != dD : fJ[eD] == dD)) break;
              eD++
            } jD ? nJ(DD, uD, eD, kD + 1, sD, jD, xD) : uD < eD && xD.push(new LJ(uD, eD, tD)), uD = eD
        } else
          for (let uD = FD, pD = UD.length; uD > JD;) {
            let FD = !0,
              zD = !1;
            if (!pD || uD > UD[pD - 1].to) {
              let DD = fJ[uD - 1];
              DD != dD && (FD = !1, zD = 16 == DD)
            }
            let jD = FD || 1 != dD ? null : [],
              tD = FD ? kD : kD + 1,
              eD = uD;
            DD: for (;;)
              if (pD && eD == UD[pD - 1].to) {
                if (zD) break DD;
                let yD = UD[--pD];
                if (!FD)
                  for (let DD = yD.from, FD = pD;;) {
                    if (DD == JD) break DD;
                    if (!FD || UD[FD - 1].to != DD) {
                      if (fJ[DD - 1] == dD) break DD;
                      break
                    }
                    DD = UD[--FD].from
                  }
                if (jD) jD.push(yD);
                else {
                  yD.to < uD && xD.push(new LJ(yD.to, uD, tD)), qJ(DD, yD.direction == zJ != !(tD % 2) ? kD + 1 : kD, sD, yD.inner, yD.from, yD.to, xD), uD = yD.from
                }
                eD = yD.from
              } else {
                if (eD == JD || (FD ? fJ[eD - 1] != dD : fJ[eD - 1] == dD)) break;
                eD--
              } jD ? nJ(DD, eD, uD, kD + 1, sD, jD, xD) : eD < uD && xD.push(new LJ(eD, uD, tD)), uD = eD
          }
    }

    function qJ(DD, JD, FD, kD, sD, UD, xD) {
      let dD = JD % 2 ? 2 : 1;
      ! function(DD, JD, FD, kD, sD) {
        for (let UD = 0; UD <= kD.length; UD++) {
          let xD = UD ? kD[UD - 1].to : JD,
            dD = UD < kD.length ? kD[UD].from : FD,
            uD = UD ? 256 : sD;
          for (let JD = xD, FD = uD, kD = uD; JD < dD; JD++) {
            let sD = GJ(DD.charCodeAt(JD));
            512 == sD ? sD = FD : 8 == sD && 4 == kD && (sD = 16), fJ[JD] = 4 == sD ? 2 : sD, 7 & sD && (kD = sD), FD = sD
          }
          for (let DD = xD, JD = uD, kD = uD; DD < dD; DD++) {
            let sD = fJ[DD];
            if (128 == sD) DD < dD - 1 && JD == fJ[DD + 1] && 24 & JD ? sD = fJ[DD] = JD : fJ[DD] = 256;
            else if (64 == sD) {
              let sD = DD + 1;
              for (; sD < dD && 64 == fJ[sD];) sD++;
              let UD = DD && 8 == JD || sD < FD && 8 == fJ[sD] ? 1 == kD ? 1 : 8 : 256;
              for (let JD = DD; JD < sD; JD++) fJ[JD] = UD;
              DD = sD - 1
            } else 8 == sD && 1 == kD && (fJ[DD] = 1);
            JD = sD, 7 & sD && (kD = sD)
          }
        }
      }(DD, sD, UD, kD, dD),
      function(DD, JD, FD, kD, sD) {
        let UD = 1 == sD ? 2 : 1;
        for (let xD = 0, dD = 0, uD = 0; xD <= kD.length; xD++) {
          let pD = xD ? kD[xD - 1].to : JD,
            zD = xD < kD.length ? kD[xD].from : FD;
          for (let JD, FD, kD, xD = pD; xD < zD; xD++)
            if (FD = hJ[JD = DD.charCodeAt(xD)])
              if (FD < 0) {
                for (let DD = dD - 3; DD >= 0; DD -= 3)
                  if (rJ[DD + 1] == -FD) {
                    let JD = rJ[DD + 2],
                      FD = 2 & JD ? sD : 4 & JD ? 1 & JD ? UD : sD : 0;
                    FD && (fJ[xD] = fJ[rJ[DD]] = FD), dD = DD;
                    break
                  }
              } else {
                if (189 == rJ.length) break;
                rJ[dD++] = xD, rJ[dD++] = JD, rJ[dD++] = uD
              }
          else if (2 == (kD = fJ[xD]) || 1 == kD) {
            let DD = kD == sD;
            uD = DD ? 0 : 1;
            for (let JD = dD - 3; JD >= 0; JD -= 3) {
              let FD = rJ[JD + 2];
              if (2 & FD) break;
              if (DD) rJ[JD + 2] |= 2;
              else {
                if (4 & FD) break;
                rJ[JD + 2] |= 4
              }
            }
          }
        }
      }(DD, sD, UD, kD, dD),
      function(DD, JD, FD, kD) {
        for (let sD = 0, UD = kD; sD <= FD.length; sD++) {
          let xD = sD ? FD[sD - 1].to : DD,
            dD = sD < FD.length ? FD[sD].from : JD;
          for (let uD = xD; uD < dD;) {
            let xD = fJ[uD];
            if (256 == xD) {
              let xD = uD + 1;
              for (;;)
                if (xD == dD) {
                  if (sD == FD.length) break;
                  xD = FD[sD++].to, dD = sD < FD.length ? FD[sD].from : JD
                } else {
                  if (256 != fJ[xD]) break;
                  xD++
                } let pD = 1 == UD,
                zD = pD == (1 == (xD < JD ? fJ[xD] : kD)) ? pD ? 1 : 2 : kD;
              for (let JD = xD, kD = sD, UD = kD ? FD[kD - 1].to : DD; JD > uD;) JD == UD && (JD = FD[--kD].from, UD = kD ? FD[kD - 1].to : DD), fJ[--JD] = zD;
              uD = xD
            } else UD = xD, uD++
          }
        }
      }(sD, UD, kD, dD), nJ(DD, sD, UD, JD, FD, kD, xD)
    }

    function IJ(DD, JD, FD) {
      if (!DD) return [new LJ(0, 0, JD == jJ ? 1 : 0)];
      if (JD == zJ && !FD.length && !BJ.test(DD)) return cJ(DD.length);
      if (FD.length)
        for (; DD.length > fJ.length;) fJ[fJ.length] = 256;
      let kD = [],
        sD = JD == zJ ? 0 : 1;
      return qJ(DD, sD, sD, FD, 0, DD.length, kD), kD
    }

    function cJ(DD) {
      return [new LJ(0, DD, 0)]
    }
    let CJ = "";

    function ZJ(DD, JD, FD, sD, UD) {
      var xD;
      let dD = sD.head - DD.from,
        uD = LJ.find(JD, dD, null !== (xD = sD.bidiLevel) && void 0 !== xD ? xD : -1, sD.assoc),
        pD = JD[uD],
        zD = pD.side(UD, FD);
      if (dD == zD) {
        let DD = uD += UD ? 1 : -1;
        if (DD < 0 || DD >= JD.length) return null;
        pD = JD[uD = DD], dD = pD.side(!UD, FD), zD = pD.side(UD, FD)
      }
      let jD = (0, kD.T)(DD.text, dD, pD.forward(UD, FD));
      (jD < pD.from || jD > pD.to) && (jD = zD), CJ = DD.text.slice(Math.min(dD, jD), Math.max(dD, jD));
      let tD = uD == (UD ? JD.length - 1 : 0) ? null : JD[uD + (UD ? 1 : -1)];
      return tD && jD == zD && tD.level + (UD ? 0 : 1) < pD.level ? kD.j.cursor(tD.side(!UD, FD) + DD.from, tD.forward(UD, FD) ? 1 : -1, tD.level) : kD.j.cursor(jD + DD.from, pD.forward(UD, FD) ? -1 : 1, pD.level)
    }

    function VJ(DD, JD, FD) {
      for (let kD = JD; kD < FD; kD++) {
        let JD = GJ(DD.charCodeAt(kD));
        if (1 == JD) return zJ;
        if (2 == JD || 4 == JD) return jJ
      }
      return zJ
    }
    const bJ = kD.o.define(),
      TJ = kD.o.define(),
      iJ = kD.o.define(),
      mJ = kD.o.define(),
      KJ = kD.o.define(),
      EJ = kD.o.define(),
      YJ = kD.o.define(),
      MJ = kD.o.define(),
      NJ = kD.o.define(),
      aJ = kD.o.define({
        combine: DD => DD.some((DD => DD))
      }),
      RJ = kD.o.define({
        combine: DD => DD.some((DD => DD))
      }),
      HJ = kD.o.define();
    class oJ {
      constructor(DD, JD, FD, kD, sD) {
        let UD = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.range = DD, this.y = JD, this.x = FD, this.yMargin = kD, this.xMargin = sD, this.isSnapshot = UD
      }
      map(DD) {
        return DD.empty ? this : new oJ(this.range.map(DD), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
      clip(DD) {
        return this.range.to <= DD.doc.length ? this : new oJ(kD.j.cursor(DD.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
    }
    const gJ = kD.C.define({
        map: (DD, JD) => DD.map(JD)
      }),
      vJ = kD.C.define();

    function PJ(DD, JD, FD) {
      let kD = DD.facet(mJ);
      kD.length ? kD[0](JD) : window.onerror && window.onerror(String(JD), FD, void 0, void 0, JD) || (FD ? console.error(FD + ":", JD) : console.error(JD))
    }
    const lJ = kD.o.define({
      combine: DD => !DD.length || DD[0]
    });
    let OJ = 0;
    const QJ = kD.o.define({
      combine: DD => DD.filter(((JD, FD) => {
        for (let kD = 0; kD < FD; kD++)
          if (DD[kD].plugin == JD.plugin) return !1;
        return !0
      }))
    });
    class XJ {
      constructor(DD, JD, FD, kD, sD) {
        this.id = DD, this.create = JD, this.domEventHandlers = FD, this.domEventObservers = kD, this.baseExtensions = sD(this), this.extension = this.baseExtensions.concat(QJ.of({
          plugin: this,
          arg: void 0
        }))
      }
      of(DD) {
        return this.baseExtensions.concat(QJ.of({
          plugin: this,
          arg: DD
        }))
      }
      static define(DD, JD) {
        const {
          eventHandlers: FD,
          eventObservers: kD,
          provide: sD,
          wD: UD
        } = JD || {};
        return new XJ(OJ++, DD, FD, kD, (DD => {
          let JD = [];
          return UD && JD.push(DF.of((JD => {
            let FD = JD.plugin(DD);
            return FD ? UD(FD) : iD.none
          }))), sD && JD.push(sD(DD)), JD
        }))
      }
      static fromClass(DD, JD) {
        return XJ.define(((JD, FD) => new DD(JD, FD)), JD)
      }
    }
    class wJ {
      constructor(DD) {
        this.spec = DD, this.mustUpdate = null, this.value = null
      }
      get plugin() {
        return this.spec && this.spec.plugin
      }
      update(DD) {
        if (this.value) {
          if (this.mustUpdate) {
            let DD = this.mustUpdate;
            if (this.mustUpdate = null, this.value.update) try {
              this.value.update(DD)
            } catch (JD) {
              if (PJ(DD.state, JD, "CodeMirror plugin crashed"), this.value.destroy) try {
                this.value.destroy()
              } catch (FD) {}
              this.deactivate()
            }
          }
        } else if (this.spec) try {
          this.value = this.spec.plugin.create(DD, this.spec.arg)
        } catch (JD) {
          PJ(DD.state, JD, "CodeMirror plugin crashed"), this.deactivate()
        }
        return this
      }
      destroy(DD) {
        var JD;
        if (null === (JD = this.value) || void 0 === JD ? void 0 : JD.destroy) try {
          this.value.destroy()
        } catch (FD) {
          PJ(DD.state, FD, "CodeMirror plugin crashed")
        }
      }
      deactivate() {
        this.spec = this.value = null
      }
    }
    const WJ = kD.o.define(),
      AJ = kD.o.define(),
      DF = kD.o.define(),
      JF = kD.o.define(),
      FF = kD.o.define(),
      kF = kD.o.define(),
      sF = kD.o.define();

    function UF(DD, JD) {
      let FD = DD.state.facet(sF);
      if (!FD.length) return FD;
      let sD = FD.map((JD => JD instanceof Function ? JD(DD) : JD)),
        UD = [];
      return kD.w.spans(sD, JD.from, JD.to, {
        point() {},
        span(DD, FD, kD, sD) {
          let xD = DD - JD.from,
            dD = FD - JD.from,
            uD = UD;
          for (let UD = kD.length - 1; UD >= 0; UD--, sD--) {
            let DD, FD = kD[UD].spec.bidiIsolate;
            if (null == FD && (FD = VJ(JD.text, xD, dD)), sD > 0 && uD.length && (DD = uD[uD.length - 1]).to == xD && DD.direction == FD) DD.to = dD, uD = DD.inner;
            else {
              let DD = {
                from: xD,
                to: dD,
                direction: FD,
                inner: []
              };
              uD.push(DD), uD = DD.inner
            }
          }
        }
      }), UD
    }
    const xF = kD.o.define();

    function dF(DD) {
      let JD = 0,
        FD = 0,
        kD = 0,
        sD = 0;
      for (let UD of DD.state.facet(xF)) {
        let xD = UD(DD);
        xD && (null != xD.left && (JD = Math.max(JD, xD.left)), null != xD.right && (FD = Math.max(FD, xD.right)), null != xD.top && (kD = Math.max(kD, xD.top)), null != xD.bottom && (sD = Math.max(sD, xD.bottom)))
      }
      return {
        left: JD,
        right: FD,
        top: kD,
        bottom: sD
      }
    }
    const uF = kD.o.define();
    class pF {
      constructor(DD, JD, FD, kD) {
        this.fromA = DD, this.toA = JD, this.fromB = FD, this.toB = kD
      }
      join(DD) {
        return new pF(Math.min(this.fromA, DD.fromA), Math.max(this.toA, DD.toA), Math.min(this.fromB, DD.fromB), Math.max(this.toB, DD.toB))
      }
      addToSet(DD) {
        let JD = DD.length,
          FD = this;
        for (; JD > 0; JD--) {
          let kD = DD[JD - 1];
          if (!(kD.fromA > FD.toA)) {
            if (kD.toA < FD.fromA) break;
            FD = FD.join(kD), DD.splice(JD - 1, 1)
          }
        }
        return DD.splice(JD, 0, FD), DD
      }
      static extendWithRanges(DD, JD) {
        if (0 == JD.length) return DD;
        let FD = [];
        for (let kD = 0, sD = 0, UD = 0;;) {
          let xD = kD < DD.length ? DD[kD].fromB : 1e9,
            dD = sD < JD.length ? JD[sD] : 1e9,
            uD = Math.min(xD, dD);
          if (1e9 == uD) break;
          let pD = uD + UD,
            zD = uD,
            jD = pD;
          for (;;)
            if (sD < JD.length && JD[sD] <= zD) {
              let FD = JD[sD + 1];
              sD += 2, zD = Math.max(zD, FD);
              for (let JD = kD; JD < DD.length && DD[JD].fromB <= zD; JD++) UD = DD[JD].toA - DD[JD].toB;
              jD = Math.max(jD, FD + UD)
            } else {
              if (!(kD < DD.length && DD[kD].fromB <= zD)) break;
              {
                let JD = DD[kD++];
                zD = Math.max(zD, JD.toB), jD = Math.max(jD, JD.toA), UD = JD.toA - JD.toB
              }
            } FD.push(new pF(pD, jD, uD, zD))
        }
        return FD
      }
    }
    class zF {
      constructor(DD, JD, FD) {
        this.view = DD, this.state = JD, this.transactions = FD, this.flags = 0, this.startState = DD.state, this.changes = kD.ChangeSet.empty(this.startState.doc.length);
        for (let kD of FD) this.changes = this.changes.compose(kD.changes);
        let sD = [];
        this.changes.iterChangedRanges(((DD, JD, FD, kD) => sD.push(new pF(DD, JD, FD, kD)))), this.changedRanges = sD
      }
      static create(DD, JD, FD) {
        return new zF(DD, JD, FD)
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
        return this.transactions.some((DD => DD.selection))
      }
      get empty() {
        return 0 == this.flags && 0 == this.transactions.length
      }
    }
    const jF = [];
    class tF {
      constructor(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.dom = DD, this.length = JD, this.flags = FD, this.parent = null, DD.cmTile = this
      }
      get breakAfter() {
        return 1 & this.flags
      }
      get children() {
        return jF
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
      sync(DD) {
        if (this.flags |= 2, 4 & this.flags) {
          this.flags &= -5;
          let DD = this.domAttrs;
          DD && function(DD, JD) {
            for (let FD = DD.attributes.length - 1; FD >= 0; FD--) {
              let kD = DD.attributes[FD].name;
              null == JD[kD] && DD.removeAttribute(kD)
            }
            for (let FD in JD) {
              let kD = JD[FD];
              "style" == FD ? DD.style.cssText = kD : DD.getAttribute(FD) != kD && DD.setAttribute(FD, kD)
            }
          }(this.dom, DD)
        }
      }
      toString() {
        return this.constructor.name + (this.children.length ? `(${this.children})` : "") + (this.breakAfter ? "#" : "")
      }
      destroy() {
        this.parent = null
      }
      setDOM(DD) {
        this.dom = DD, DD.cmTile = this
      }
      get posAtStart() {
        return this.parent ? this.parent.posBefore(this) : 0
      }
      get posAtEnd() {
        return this.posAtStart + this.length
      }
      posBefore(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.posAtStart;
        for (let FD of this.children) {
          if (FD == DD) return JD;
          JD += FD.length + FD.breakAfter
        }
        throw new RangeError("Invalid child in posBefore")
      }
      posAfter(DD) {
        return this.posBefore(DD) + DD.length
      }
      covers(DD) {
        return !0
      }
      coordsIn(DD, JD) {
        return null
      }
      domPosFor(DD, JD) {
        let FD = vD(this.dom),
          kD = this.length ? DD > 0 : JD > 0;
        return new uJ(this.parent.dom, FD + (kD ? 1 : 0), 0 == DD || DD == this.length)
      }
      markDirty(DD) {
        this.flags &= -3, DD && (this.flags |= 4), this.parent && 2 & this.parent.flags && this.parent.markDirty(!1)
      }
      get overrideDOMText() {
        return null
      }
      get root() {
        for (let DD = this; DD; DD = DD.parent)
          if (DD instanceof hF) return DD;
        return null
      }
      static get(DD) {
        return DD.cmTile
      }
    }
    class eF extends tF {
      constructor(DD) {
        super(DD, 0), this._children = []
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
      append(DD) {
        this.children.push(DD), DD.parent = this
      }
      sync(DD) {
        if (2 & this.flags) return;
        super.sync(DD);
        let JD, FD = this.dom,
          kD = null,
          sD = (null === DD || void 0 === DD ? void 0 : DD.node) == FD ? DD : null,
          UD = 0;
        for (let xD of this.children) {
          if (xD.sync(DD), UD += xD.length + xD.breakAfter, JD = kD ? kD.nextSibling : FD.firstChild, sD && JD != xD.dom && (sD.written = !0), xD.dom.parentNode == FD)
            for (; JD && JD != xD.dom;) JD = yF(JD);
          else FD.insertBefore(xD.dom, JD);
          kD = xD.dom
        }
        for (JD = kD ? kD.nextSibling : FD.firstChild, sD && JD && (sD.written = !0); JD;) JD = yF(JD);
        this.length = UD
      }
    }

    function yF(DD) {
      let JD = DD.nextSibling;
      return DD.parentNode.removeChild(DD), JD
    }
    class hF extends eF {
      constructor(DD, JD) {
        super(JD), this.view = DD
      }
      owns(DD) {
        for (; DD; DD = DD.parent)
          if (DD == this) return !0;
        return !1
      }
      isBlock() {
        return !0
      }
      nearest(DD) {
        for (;;) {
          if (!DD) return null;
          let JD = tF.get(DD);
          if (JD && this.owns(JD)) return JD;
          DD = DD.parentNode
        }
      }
      blockTiles(DD) {
        for (let JD = [], FD = this, kD = 0, sD = 0;;)
          if (kD == FD.children.length) {
            if (!JD.length) return;
            FD = FD.parent, FD.breakAfter && sD++, kD = JD.pop()
          } else {
            let UD = FD.children[kD++];
            if (UD instanceof rF) JD.push(kD), FD = UD, kD = 0;
            else {
              let JD = sD + UD.length,
                FD = DD(UD, sD);
              if (void 0 !== FD) return FD;
              sD = JD + UD.breakAfter
            }
          }
      }
      resolveBlock(DD, JD) {
        let FD, kD, sD = -1,
          UD = -1;
        if (this.blockTiles(((xD, dD) => {
            let uD = dD + xD.length;
            if (DD >= dD && DD <= uD) {
              if (xD.isWidget() && JD >= -1 && JD <= 1) {
                if (32 & xD.flags) return !0;
                16 & xD.flags && (FD = void 0)
              }(dD < DD || DD == uD && (JD < -1 ? xD.length : xD.covers(1))) && (!FD || !xD.isWidget() && FD.isWidget()) && (FD = xD, sD = DD - dD), (uD > DD || DD == dD && (JD > 1 ? xD.length : xD.covers(-1))) && (!kD || !xD.isWidget() && kD.isWidget()) && (kD = xD, UD = DD - dD)
            }
          })), !FD && !kD) throw new Error("No tile at position " + DD);
        return FD && JD < 0 || !kD ? {
          tile: FD,
          offset: sD
        } : {
          tile: kD,
          offset: UD
        }
      }
    }
    class rF extends eF {
      constructor(DD, JD) {
        super(DD), this.wrapper = JD
      }
      isBlock() {
        return !0
      }
      covers(DD) {
        return !!this.children.length && (DD < 0 ? this.children[0].covers(-1) : this.lastChild.covers(1))
      }
      get domAttrs() {
        return this.wrapper.attributes
      }
      static of (DD, JD) {
        let FD = new rF(JD || document.createElement(DD.tagName), DD);
        return JD || (FD.flags |= 4), FD
      }
    }
    class GF extends eF {
      constructor(DD, JD) {
        super(DD), this.attrs = JD
      }
      isLine() {
        return !0
      }
      static start(DD, JD, FD) {
        let kD = new GF(JD || document.createElement("div"), DD);
        return JD && FD || (kD.flags |= 4), kD
      }
      get domAttrs() {
        return this.attrs
      }
      resolveInline(DD, JD, FD) {
        let kD = null,
          sD = -1,
          UD = null,
          xD = -1;
        ! function DD(dD, uD) {
          for (let pD = 0, zD = 0; pD < dD.children.length && zD <= uD; pD++) {
            let jD = dD.children[pD],
              tD = zD + jD.length;
            tD >= uD && (jD.isComposite() ? DD(jD, uD - zD) : (!UD || UD.isHidden && (JD > 0 || FD && BF(UD, jD))) && (tD > uD || 32 & jD.flags) ? (UD = jD, xD = uD - zD) : (zD < uD || 16 & jD.flags && !jD.isHidden) && (kD = jD, sD = uD - zD)), zD = tD
          }
        }(this, DD);
        let dD = (JD < 0 ? kD : UD) || kD || UD;
        return dD ? {
          tile: dD,
          offset: dD == kD ? sD : xD
        } : null
      }
      coordsIn(DD, JD) {
        let FD = this.resolveInline(DD, JD, !0);
        return FD ? FD.tile.coordsIn(Math.max(0, FD.offset), JD) : function(DD) {
          let JD = DD.dom.lastChild;
          if (!JD) return DD.dom.getBoundingClientRect();
          let FD = oD(JD);
          return FD[FD.length - 1] || null
        }(this)
      }
      domIn(DD, JD) {
        let FD = this.resolveInline(DD, JD);
        if (FD) {
          let {
            tile: DD,
            offset: kD
          } = FD;
          if (this.dom.contains(DD.dom)) return DD.isText() ? new uJ(DD.dom, Math.min(DD.dom.nodeValue.length, kD)) : DD.domPosFor(kD, 16 & DD.flags ? 1 : 32 & DD.flags ? -1 : JD);
          let sD = FD.tile.parent,
            UD = !1;
          for (let JD of sD.children) {
            if (UD) return new uJ(JD.dom, 0);
            JD == FD.tile && (UD = !0)
          }
        }
        return new uJ(this.dom, 0)
      }
    }

    function BF(DD, JD) {
      let FD = DD.coordsIn(0, 1),
        kD = JD.coordsIn(0, 1);
      return FD && kD && kD.top < FD.bottom
    }
    class LF extends eF {
      constructor(DD, JD) {
        super(DD), this.mark = JD
      }
      get domAttrs() {
        return this.mark.attrs
      }
      static of (DD, JD) {
        let FD = new LF(JD || document.createElement(DD.tagName), DD);
        return JD || (FD.flags |= 4), FD
      }
    }
    class SF extends tF {
      constructor(DD, JD) {
        super(DD, JD.length), this.text = JD
      }
      sync(DD) {
        2 & this.flags || (super.sync(DD), this.dom.nodeValue != this.text && (DD && DD.node == this.dom && (DD.written = !0), this.dom.nodeValue = this.text))
      }
      isText() {
        return !0
      }
      toString() {
        return JSON.stringify(this.text)
      }
      coordsIn(DD, JD) {
        let FD = this.dom.nodeValue.length;
        DD > FD && (DD = FD);
        let kD = DD,
          sD = DD,
          UD = 0;
        0 == DD && JD < 0 || DD == FD && JD >= 0 ? qD.chrome || qD.gecko || (DD ? (kD--, UD = 1) : sD < FD && (sD++, UD = -1)) : JD < 0 ? kD-- : sD < FD && sD++;
        let xD = kJ(this.dom, kD, sD).getClientRects();
        if (!xD.length) return null;
        let dD = xD[(UD ? UD < 0 : JD >= 0) ? 0 : xD.length - 1];
        return qD.safari && !UD && 0 == dD.width && (dD = Array.prototype.find.call(xD, (DD => DD.width)) || dD), UD ? QD(dD, UD < 0) : dD || null
      }
      static of (DD, JD) {
        let FD = new SF(JD || document.createTextNode(DD), DD);
        return JD || (FD.flags |= 2), FD
      }
    }
    class fF extends tF {
      constructor(DD, JD, FD, kD) {
        super(DD, JD, kD), this.widget = FD
      }
      isWidget() {
        return !0
      }
      get isHidden() {
        return this.widget.isHidden
      }
      covers(DD) {
        return !(48 & this.flags) && (this.flags & (DD < 0 ? 64 : 128)) > 0
      }
      coordsIn(DD, JD) {
        return this.coordsInWidget(DD, JD, !1)
      }
      coordsInWidget(DD, JD, FD) {
        let kD = this.widget.coordsAt(this.dom, DD, JD);
        if (kD) return kD;
        if (FD) return QD(this.dom.getBoundingClientRect(), this.length ? 0 == DD : JD <= 0);
        {
          let JD = this.dom.getClientRects(),
            FD = null;
          if (!JD.length) return null;
          let kD = !!(16 & this.flags) || !(32 & this.flags) && DD > 0;
          for (let sD = kD ? JD.length - 1 : 0; FD = JD[sD], !(DD > 0 ? 0 == sD : sD == JD.length - 1 || FD.top < FD.bottom); sD += kD ? -1 : 1);
          return QD(FD, !kD)
        }
      }
      get overrideDOMText() {
        if (!this.length) return kD.I.empty;
        let {
          root: DD
        } = this;
        if (!DD) return kD.I.empty;
        let JD = this.posAtStart;
        return DD.view.state.doc.slice(JD, JD + this.length)
      }
      destroy() {
        super.destroy(), this.widget.destroy(this.dom)
      }
      static of (DD, JD, FD, kD, sD) {
        return sD || (sD = DD.toDOM(JD), DD.editable || (sD.contentEditable = "false")), new fF(sD, FD, DD, kD)
      }
    }
    class nF extends tF {
      constructor(DD) {
        let JD = document.createElement("img");
        JD.className = "cm-widgetBuffer", JD.setAttribute("aria-hidden", "true"), super(JD, 0, DD)
      }
      get isHidden() {
        return !0
      }
      get overrideDOMText() {
        return kD.I.empty
      }
      coordsIn(DD) {
        return this.dom.getBoundingClientRect()
      }
    }
    class qF {
      constructor(DD) {
        this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = DD
      }
      advance(DD, JD, FD) {
        let {
          tile: kD,
          index: sD,
          beforeBreak: UD,
          parents: xD
        } = this;
        for (; DD || JD > 0;)
          if (kD.isComposite())
            if (UD) {
              if (!DD) break;
              FD && FD.break(), DD--, UD = !1
            } else if (sD == kD.children.length) {
          if (!DD && !xD.length) break;
          FD && FD.leave(kD), UD = !!kD.breakAfter, ({
            tile: kD,
            index: sD
          } = xD.pop()), sD++
        } else {
          let dD = kD.children[sD],
            uD = dD.breakAfter;
          !(JD > 0 ? dD.length <= DD : dD.length < DD) || FD && !1 === FD.skip(dD, 0, dD.length) && dD.isComposite ? (xD.push({
            tile: kD,
            index: sD
          }), kD = dD, sD = 0, FD && dD.isComposite() && FD.enter(dD)) : (UD = !!uD, sD++, DD -= dD.length)
        } else if (sD == kD.length) UD = !!kD.breakAfter, ({
          tile: kD,
          index: sD
        } = xD.pop()), sD++;
        else {
          if (!DD) break;
          {
            let JD = Math.min(DD, kD.length - sD);
            FD && FD.skip(kD, sD, sD + JD), DD -= JD, sD += JD
          }
        }
        return this.tile = kD, this.index = sD, this.beforeBreak = UD, this
      }
      get root() {
        return this.parents.length ? this.parents[0].tile : this.tile
      }
    }
    class IF {
      constructor(DD, JD, FD, kD) {
        this.from = DD, this.to = JD, this.wrapper = FD, this.rank = kD
      }
    }
    class cF {
      constructor(DD, JD, FD) {
        this.cache = DD, this.root = JD, this.blockWrappers = FD, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0
      }
      addText(DD, JD, FD, kD) {
        var sD;
        this.flushBuffer();
        let UD = this.ensureMarks(JD, FD),
          xD = UD.lastChild;
        if (xD && xD.isText() && !(8 & xD.flags) && xD.length + DD.length < 512) {
          this.cache.reused.set(xD, 2), (UD.children[UD.children.length - 1] = new SF(xD.dom, xD.text + DD)).parent = UD
        } else UD.append(kD || SF.of(DD, null === (sD = this.cache.find(SF)) || void 0 === sD ? void 0 : sD.dom));
        this.pos += DD.length, this.afterWidget = null
      }
      addComposition(DD, JD) {
        let FD = this.curLine;
        FD.dom != JD.line.dom && (FD.setDOM(this.cache.reused.has(JD.line) ? mF(JD.line.dom) : JD.line.dom), this.cache.reused.set(JD.line, 2));
        let kD = FD;
        for (let xD = JD.marks.length - 1; xD >= 0; xD--) {
          let DD = JD.marks[xD],
            FD = kD.lastChild;
          if (FD instanceof LF && FD.mark.eq(DD.mark)) FD.dom != DD.dom && FD.setDOM(mF(DD.dom)), kD = FD;
          else {
            if (this.cache.reused.get(DD)) {
              let JD = tF.get(DD.dom);
              JD && JD.setDOM(mF(DD.dom))
            }
            let JD = LF.of(DD.mark, DD.dom);
            kD.append(JD), kD = JD
          }
          this.cache.reused.set(DD, 2)
        }
        let sD = tF.get(DD.text);
        sD && this.cache.reused.set(sD, 2);
        let UD = new SF(DD.text, DD.text.nodeValue);
        UD.flags |= 8, kD.append(UD)
      }
      addInlineWidget(DD, JD, FD) {
        let kD = this.afterWidget && 48 & DD.flags && (48 & this.afterWidget.flags) == (48 & DD.flags);
        kD || this.flushBuffer();
        let sD = this.ensureMarks(JD, FD);
        kD || 16 & DD.flags || sD.append(this.getBuffer(1)), sD.append(DD), this.pos += DD.length, this.afterWidget = DD
      }
      addMark(DD, JD, FD) {
        this.flushBuffer(), this.ensureMarks(JD, FD).append(DD), this.pos += DD.length, this.afterWidget = null
      }
      addBlockWidget(DD) {
        this.getBlockPos().append(DD), this.pos += DD.length, this.lastBlock = DD, this.endLine()
      }
      continueWidget(DD) {
        (this.afterWidget || this.lastBlock).length += DD, this.pos += DD
      }
      addLineStart(DD, JD) {
        var FD;
        DD || (DD = iF);
        let kD = GF.start(DD, JD || (null === (FD = this.cache.find(GF)) || void 0 === FD ? void 0 : FD.dom), !!JD);
        this.getBlockPos().append(this.lastBlock = this.curLine = kD)
      }
      addLine(DD) {
        this.getBlockPos().append(DD), this.pos += DD.length, this.lastBlock = DD, this.endLine()
      }
      addBreak() {
        this.lastBlock.flags |= 1, this.endLine(), this.pos++
      }
      addLineStartIfNotCovered(DD) {
        this.blockPosCovered() || this.addLineStart(DD)
      }
      ensureLine(DD) {
        this.curLine || this.addLineStart(DD)
      }
      ensureMarks(DD, JD) {
        var FD;
        let kD = this.curLine;
        for (let sD = DD.length - 1; sD >= 0; sD--) {
          let UD, xD = DD[sD];
          if (JD > 0 && (UD = kD.lastChild) && UD instanceof LF && UD.mark.eq(xD)) kD = UD, JD--;
          else {
            let DD = LF.of(xD, null === (FD = this.cache.find(LF, (DD => DD.mark.eq(xD)))) || void 0 === FD ? void 0 : FD.dom);
            kD.append(DD), kD = DD, JD = 0
          }
        }
        return kD
      }
      endLine() {
        if (this.curLine) {
          this.flushBuffer();
          let DD = this.curLine.lastChild;
          DD && TF(this.curLine, !1) && ("BR" == DD.dom.nodeName || !DD.isWidget() || qD.ios && TF(this.curLine, !0)) || this.curLine.append(this.cache.findWidget(EF, 0, 32) || new fF(EF.toDOM(), 0, EF, 32)), this.curLine = this.afterWidget = null
        }
      }
      updateBlockWrappers() {
        this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0);
        for (let DD = this.wrappers.length - 1; DD >= 0; DD--) this.wrappers[DD].to < this.pos && this.wrappers.splice(DD, 1);
        for (let DD = this.blockWrappers; DD.value && DD.from <= this.pos; DD.next())
          if (DD.to >= this.pos) {
            let JD = new IF(DD.from, DD.to, DD.value, DD.rank),
              FD = this.wrappers.length;
            for (; FD > 0 && (this.wrappers[FD - 1].rank - JD.rank || this.wrappers[FD - 1].to - JD.to) < 0;) FD--;
            this.wrappers.splice(FD, 0, JD)
          } this.wrapperPos = this.pos
      }
      getBlockPos() {
        var DD;
        this.updateBlockWrappers();
        let JD = this.root;
        for (let FD of this.wrappers) {
          let kD = JD.lastChild;
          if (FD.from < this.pos && kD instanceof rF && kD.wrapper.eq(FD.wrapper)) JD = kD;
          else {
            let kD = rF.of(FD.wrapper, null === (DD = this.cache.find(rF, (DD => DD.wrapper.eq(FD.wrapper)))) || void 0 === DD ? void 0 : DD.dom);
            JD.append(kD), JD = kD
          }
        }
        return JD
      }
      blockPosCovered() {
        let DD = this.lastBlock;
        return null != DD && !DD.breakAfter && (!DD.isWidget() || (160 & DD.flags) > 0)
      }
      getBuffer(DD) {
        let JD = 2 | (DD < 0 ? 16 : 32),
          FD = this.cache.find(nF, void 0, 1);
        return FD && (FD.flags = JD), FD || new nF(JD)
      }
      flushBuffer() {
        !this.afterWidget || 32 & this.afterWidget.flags || (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null)
      }
    }
    class CF {
      constructor(DD) {
        this.skipCount = 0, this.text = "", this.textOff = 0, this.cursor = DD.iter()
      }
      skip(DD) {
        this.textOff + DD <= this.text.length ? this.textOff += DD : (this.skipCount += DD - (this.text.length - this.textOff), this.text = "", this.textOff = 0)
      }
      next(DD) {
        if (this.textOff == this.text.length) {
          let {
            value: JD,
            lineBreak: FD,
            done: kD
          } = this.cursor.next(this.skipCount);
          if (this.skipCount = 0, kD) throw new Error("Ran out of text content when drawing inline views");
          this.text = JD;
          let sD = this.textOff = Math.min(DD, JD.length);
          return FD ? null : JD.slice(0, sD)
        }
        let JD = Math.min(this.text.length, this.textOff + DD),
          FD = this.text.slice(this.textOff, JD);
        return this.textOff = JD, FD
      }
    }
    const ZF = [fF, GF, SF, LF, nF, rF, hF];
    for (let Kx = 0; Kx < ZF.length; Kx++) ZF[Kx].bucket = Kx;
    class VF {
      constructor(DD) {
        this.view = DD, this.buckets = ZF.map((() => [])), this.index = ZF.map((() => 0)), this.reused = new Map
      }
      add(DD) {
        let JD = DD.constructor.bucket,
          FD = this.buckets[JD];
        FD.length < 6 ? FD.push(DD) : FD[this.index[JD] = (this.index[JD] + 1) % 6] = DD
      }
      find(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
          kD = DD.bucket,
          sD = this.buckets[kD],
          UD = this.index[kD];
        for (let xD = sD.length - 1; xD >= 0; xD--) {
          let DD = (xD + UD) % sD.length,
            dD = sD[DD];
          if ((!JD || JD(dD)) && !this.reused.has(dD)) return sD.splice(DD, 1), DD < UD && this.index[kD]--, this.reused.set(dD, FD), dD
        }
        return null
      }
      findWidget(DD, JD, FD) {
        let kD = this.buckets[0];
        if (kD.length)
          for (let sD = 0, UD = 0;; sD++) {
            if (sD == kD.length) {
              if (UD) return null;
              UD = 1, sD = 0
            }
            let xD = kD[sD];
            if (!this.reused.has(xD) && (0 == UD ? xD.widget.compare(DD) : xD.widget.constructor == DD.constructor && DD.updateDOM(xD.dom, this.view, xD.widget))) return kD.splice(sD, 1), sD < this.index[0] && this.index[0]--, xD.widget == DD && xD.length == JD && (497 & xD.flags) == FD ? (this.reused.set(xD, 1), xD) : (this.reused.set(xD, 2), new fF(xD.dom, JD, DD, -498 & xD.flags | FD))
          }
      }
      reuse(DD) {
        return this.reused.set(DD, 1), DD
      }
      maybeReuse(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        if (!this.reused.has(DD)) return this.reused.set(DD, JD), DD.dom
      }
      clear() {
        for (let DD = 0; DD < this.buckets.length; DD++) this.buckets[DD].length = this.index[DD] = 0
      }
    }
    class bF {
      constructor(DD, JD, FD, sD, UD) {
        this.view = DD, this.wD = sD, this.disallowBlockEffectsFor = UD, this.openWidget = !1, this.openMarks = 0, this.cache = new VF(DD), this.text = new CF(DD.state.doc), this.builder = new cF(this.cache, new hF(DD, DD.contentDOM), kD.w.iter(FD)), this.cache.reused.set(JD, 2), this.old = new qF(JD), this.reuseWalker = {
          skip: (DD, JD, FD) => {
            if (this.cache.add(DD), DD.isComposite()) return !1
          },
          enter: DD => this.cache.add(DD),
          leave: () => {},
          break: () => {}
        }
      }
      run(DD, JD) {
        let FD = JD && this.getCompositionContext(JD.text);
        for (let kD = 0, sD = 0, UD = 0;;) {
          let xD = UD < DD.length ? DD[UD++] : null,
            dD = xD ? xD.fromA : this.old.root.length;
          if (dD > kD) {
            let DD = dD - kD;
            this.preserve(DD, !UD, !xD), kD = dD, sD += DD
          }
          if (!xD) break;
          JD && xD.fromA <= JD.range.fromA && xD.toA >= JD.range.toA ? (this.forward(xD.fromA, JD.range.fromA, JD.range.fromA < JD.range.toA ? 1 : -1), this.emit(sD, JD.range.fromB), this.cache.clear(), this.builder.addComposition(JD, FD), this.text.skip(JD.range.toB - JD.range.fromB), this.forward(JD.range.fromA, xD.toA), this.emit(JD.range.toB, xD.toB)) : (this.forward(xD.fromA, xD.toA), this.emit(sD, xD.toB)), sD = xD.toB, kD = xD.toA
        }
        return this.builder.curLine && this.builder.endLine(), this.builder.root
      }
      preserve(DD, JD, FD) {
        let kD = function(DD) {
            let JD = [];
            for (let FD = DD.parents.length; FD > 1; FD--) {
              let kD = FD == DD.parents.length ? DD.tile : DD.parents[FD].tile;
              kD instanceof LF && JD.push(kD.mark)
            }
            return JD
          }(this.old),
          sD = this.openMarks;
        this.old.advance(DD, FD ? 1 : -1, {
          skip: (DD, JD, FD) => {
            if (DD.isWidget())
              if (this.openWidget) this.builder.continueWidget(FD - JD);
              else {
                let UD = FD > 0 || JD < DD.length ? fF.of(DD.widget, this.view, FD - JD, 496 & DD.flags, this.cache.maybeReuse(DD)) : this.cache.reuse(DD);
                256 & UD.flags ? (UD.flags &= -2, this.builder.addBlockWidget(UD)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(UD, kD, sD), sD = kD.length)
              }
            else if (DD.isText()) this.builder.ensureLine(null), JD || FD != DD.length || this.cache.reused.has(DD) ? (this.cache.add(DD), this.builder.addText(DD.text.slice(JD, FD), kD, sD)) : this.builder.addText(DD.text, kD, sD, this.cache.reuse(DD)), sD = kD.length;
            else if (DD.isLine()) DD.flags &= -2, this.cache.reused.set(DD, 1), this.builder.addLine(DD);
            else if (DD instanceof nF) this.cache.add(DD);
            else {
              if (!(DD instanceof LF)) return !1;
              this.builder.ensureLine(null), this.builder.addMark(DD, kD, sD), this.cache.reused.set(DD, 1), sD = kD.length
            }
            this.openWidget = !1
          },
          enter: DD => {
            DD.isLine() ? this.builder.addLineStart(DD.attrs, this.cache.maybeReuse(DD)) : (this.cache.add(DD), DD instanceof LF && kD.unshift(DD.mark)), this.openWidget = !1
          },
          leave: DD => {
            DD.isLine() ? kD.length && (kD.length = sD = 0) : DD instanceof LF && (kD.shift(), sD = Math.min(sD, kD.length))
          },
          break: () => {
            this.builder.addBreak(), this.openWidget = !1
          }
        }), this.text.skip(DD)
      }
      emit(DD, JD) {
        let FD = null,
          sD = this.builder,
          UD = 0,
          xD = kD.w.spans(this.wD, DD, JD, {
            point: (DD, JD, kD, xD, dD, uD) => {
              if (kD instanceof ED) {
                if (this.disallowBlockEffectsFor[uD]) {
                  if (kD.block) throw new RangeError("Block decorations may not be specified via plugins");
                  if (JD > this.view.state.doc.lineAt(DD).to) throw new RangeError("Decorations that replace line breaks may not be specified via plugins")
                }
                if (UD = xD.length, dD > xD.length) sD.continueWidget(JD - DD);
                else {
                  let UD = kD.widget || (kD.block ? KF.block : KF.inline),
                    uD = function(DD) {
                      let JD = DD.isReplace ? (DD.startSide < 0 ? 64 : 0) | (DD.endSide > 0 ? 128 : 0) : DD.startSide > 0 ? 32 : 16;
                      DD.block && (JD |= 256);
                      return JD
                    }(kD),
                    pD = this.cache.findWidget(UD, JD - DD, uD) || fF.of(UD, this.view, JD - DD, uD);
                  kD.block ? (kD.startSide > 0 && sD.addLineStartIfNotCovered(FD), sD.addBlockWidget(pD)) : (sD.ensureLine(FD), sD.addInlineWidget(pD, xD, dD))
                }
                FD = null
              } else FD = function(DD, JD) {
                let FD = JD.spec.attributes,
                  kD = JD.spec.class;
                if (!FD && !kD) return DD;
                DD || (DD = {
                  class: "cm-line"
                });
                FD && ID(FD, DD);
                kD && (DD.class += " " + kD);
                return DD
              }(FD, kD);
              JD > DD && this.text.skip(JD - DD)
            },
            span: (DD, JD, kD, UD) => {
              for (let xD = DD; xD < JD;) {
                let dD = this.text.next(Math.min(512, JD - xD));
                null == dD ? (sD.addLineStartIfNotCovered(FD), sD.addBreak(), xD++) : (sD.ensureLine(FD), sD.addText(dD, kD, xD == DD ? UD : kD.length), xD += dD.length), FD = null
              }
            }
          });
        sD.addLineStartIfNotCovered(FD), this.openWidget = xD > UD, this.openMarks = xD
      }
      forward(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        JD - DD <= 10 ? this.old.advance(JD - DD, FD, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(JD - DD - 10, -1), this.old.advance(5, FD, this.reuseWalker))
      }
      getCompositionContext(DD) {
        let JD = [],
          FD = null;
        for (let kD = DD.parentNode;; kD = kD.parentNode) {
          let DD = tF.get(kD);
          if (kD == this.view.contentDOM) break;
          DD instanceof LF ? JD.push(DD) : (null === DD || void 0 === DD ? void 0 : DD.isLine()) ? FD = DD : DD instanceof rF || ("DIV" != kD.nodeName || FD || kD == this.view.contentDOM ? FD || JD.push(LF.of(new mD({
            tagName: kD.nodeName.toLowerCase(),
            attributes: VD(kD)
          }), kD)) : FD = new GF(kD, iF))
        }
        return {
          line: FD,
          marks: JD
        }
      }
    }

    function TF(DD, JD) {
      let FD = DD => {
        for (let kD of DD.children)
          if ((JD ? kD.isText() : kD.length) || FD(kD)) return !0;
        return !1
      };
      return FD(DD)
    }
    const iF = {
      class: "cm-line"
    };

    function mF(DD) {
      let JD = tF.get(DD);
      return JD && JD.setDOM(DD.cloneNode()), DD
    }
    class KF extends bD {
      constructor(DD) {
        super(), this.tag = DD
      }
      eq(DD) {
        return DD.tag == this.tag
      }
      toDOM() {
        return document.createElement(this.tag)
      }
      updateDOM(DD) {
        return DD.nodeName.toLowerCase() == this.tag
      }
      get isHidden() {
        return !0
      }
    }
    KF.inline = new KF("span"), KF.block = new KF("div");
    const EF = new class extends bD {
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
    class YF {
      constructor(DD) {
        this.view = DD, this.wD = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = iD.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidthTo = 0, this.impreciseAnchor = null, this.impreciseHead = null, this.forceSelection = !1, this.lastUpdate = Date.now(), this.updateDeco(), this.tile = new hF(DD, DD.contentDOM), this.updateInner([new pF(0, 0, 0, DD.state.doc.length)], null)
      }
      update(DD) {
        var JD;
        let FD = DD.changedRanges;
        this.minWidth > 0 && FD.length && (FD.every((DD => {
          let {
            fromA: JD,
            toA: FD
          } = DD;
          return FD < this.minWidthFrom || JD > this.minWidthTo
        })) ? (this.minWidthFrom = DD.changes.mapPos(this.minWidthFrom, 1), this.minWidthTo = DD.changes.mapPos(this.minWidthTo, 1)) : this.minWidth = this.minWidthFrom = this.minWidthTo = 0), this.updateEditContextFormatting(DD);
        let sD = -1;
        this.view.inputState.composing >= 0 && !this.view.observer.editContext && ((null === (JD = this.domChanged) || void 0 === JD ? void 0 : JD.newSel) ? sD = this.domChanged.newSel.head : function(DD, JD) {
          let FD = !1;
          JD && DD.iterChangedRanges(((DD, kD) => {
            DD < JD.to && kD > JD.from && (FD = !0)
          }));
          return FD
        }(DD.changes, this.hasComposition) || DD.selectionSet || (sD = DD.state.selection.main.head));
        let UD = sD > -1 ? function(DD, JD, FD) {
          let kD = NF(DD, FD);
          if (!kD) return null;
          let {
            node: sD,
            from: UD,
            to: xD
          } = kD, dD = sD.nodeValue;
          if (/[\n\r]/.test(dD)) return null;
          if (DD.state.doc.sliceString(kD.from, kD.to) != dD) return null;
          let uD = JD.invertedDesc;
          return {
            range: new pF(uD.mapPos(UD), uD.mapPos(xD), UD, xD),
            text: sD
          }
        }(this.view, DD.changes, sD) : null;
        if (this.domChanged = null, this.hasComposition) {
          let {
            from: JD,
            to: kD
          } = this.hasComposition;
          FD = new pF(JD, kD, DD.changes.mapPos(JD, -1), DD.changes.mapPos(kD, 1)).addToSet(FD.slice())
        }
        this.hasComposition = UD ? {
          from: UD.range.fromB,
          to: UD.range.toB
        } : null, (qD.ie || qD.chrome) && !UD && DD && DD.state.doc.lines != DD.startState.doc.lines && (this.forceSelection = !0);
        let xD = this.wD,
          dD = this.blockWrappers;
        this.updateDeco();
        let uD = function(DD, JD, FD) {
          let sD = new aF;
          return kD.w.compare(DD, JD, FD, sD), sD.changes
        }(xD, this.wD, DD.changes);
        uD.length && (FD = pF.extendWithRanges(FD, uD));
        let pD = function(DD, JD, FD) {
          let sD = new RF;
          return kD.w.compare(DD, JD, FD, sD), sD.changes
        }(dD, this.blockWrappers, DD.changes);
        return pD.length && (FD = pF.extendWithRanges(FD, pD)), UD && !FD.some((DD => DD.fromA <= UD.range.fromA && DD.toA >= UD.range.toA)) && (FD = UD.range.addToSet(FD.slice())), !(2 & this.tile.flags && 0 == FD.length) && (this.updateInner(FD, UD), DD.transactions.length && (this.lastUpdate = Date.now()), !0)
      }
      updateInner(DD, JD) {
        this.view.viewState.mustMeasureContent = !0;
        let {
          observer: FD
        } = this.view;
        FD.ignore((() => {
          if (JD || DD.length) {
            let FD = this.tile,
              kD = new bF(this.view, FD, this.blockWrappers, this.wD, this.dynamicDecorationMap);
            JD && tF.get(JD.text) && kD.cache.reused.set(tF.get(JD.text), 2), this.tile = kD.run(DD, JD), MF(FD, kD.cache.reused)
          }
          this.tile.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + "px", this.tile.dom.style.flexBasis = this.minWidth ? this.minWidth + "px" : "";
          let kD = qD.chrome || qD.ios ? {
            node: FD.selectionRange.focusNode,
            written: !1
          } : void 0;
          this.tile.sync(kD), !kD || !kD.written && FD.selectionRange.focusNode == kD.node && this.tile.dom.contains(kD.node) || (this.forceSelection = !0), this.tile.dom.style.height = ""
        }));
        let kD = [];
        if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length)
          for (let sD of this.tile.children) sD.isWidget() && sD.widget instanceof HF && kD.push(sD.dom);
        FD.updateGaps(kD)
      }
      updateEditContextFormatting(DD) {
        this.editContextFormatting = this.editContextFormatting.map(DD.changes);
        for (let JD of DD.transactions)
          for (let DD of JD.effects) DD.is(vJ) && (this.editContextFormatting = DD.value)
      }
      updateSelection() {
        let DD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this.view.observer.selectionRange.focusNode || this.view.observer.readSelectionRange();
        let {
          dom: JD
        } = this.tile, FD = this.view.root.activeElement, kD = FD == JD, sD = !kD && !(this.view.state.facet(lJ) || JD.tabIndex > -1) && HD(JD, this.view.observer.selectionRange) && !(FD && JD.contains(FD));
        if (!(kD || DD || sD)) return;
        let UD = this.forceSelection;
        this.forceSelection = !1;
        let xD, dD, uD = this.view.state.selection.main;
        if (uD.empty ? dD = xD = this.inlineDOMNearPos(uD.anchor, uD.assoc || 1) : (dD = this.inlineDOMNearPos(uD.head, uD.head == uD.from ? 1 : -1), xD = this.inlineDOMNearPos(uD.anchor, uD.anchor == uD.from ? 1 : -1)), qD.gecko && uD.empty && !this.hasComposition && (1 == (pD = xD).node.nodeType && pD.node.firstChild && (0 == pD.offset || "false" == pD.node.childNodes[pD.offset - 1].contentEditable) && (pD.offset == pD.node.childNodes.length || "false" == pD.node.childNodes[pD.offset].contentEditable))) {
          let DD = document.createTextNode("");
          this.view.observer.ignore((() => xD.node.insertBefore(DD, xD.node.childNodes[xD.offset] || null))), xD = dD = new uJ(DD, 0), UD = !0
        }
        var pD;
        let zD = this.view.observer.selectionRange;
        !UD && zD.focusNode && (gD(xD.node, xD.offset, zD.anchorNode, zD.anchorOffset) && gD(dD.node, dD.offset, zD.focusNode, zD.focusOffset) || this.suppressWidgetCursorChange(zD, uD)) || (this.view.observer.ignore((() => {
          qD.android && qD.chrome && JD.contains(zD.focusNode) && function(DD, JD) {
            for (let FD = DD; FD && FD != JD; FD = FD.assignedSlot || FD.parentNode)
              if (1 == FD.nodeType && "false" == FD.contentEditable) return !0;
            return !1
          }(zD.focusNode, JD) && (JD.blur(), JD.focus({
            preventScroll: !0
          }));
          let DD = aD(this.view.root);
          if (DD)
            if (uD.empty) {
              if (qD.gecko) {
                let DD = (kD = xD.node, UD = xD.offset, 1 != kD.nodeType ? 0 : (UD && "false" == kD.childNodes[UD - 1].contentEditable ? 1 : 0) | (UD < kD.childNodes.length && "false" == kD.childNodes[UD].contentEditable ? 2 : 0));
                if (DD && 3 != DD) {
                  let JD = (1 == DD ? xJ : dJ)(xD.node, xD.offset);
                  JD && (xD = new uJ(JD.node, JD.offset))
                }
              }
              DD.collapse(xD.node, xD.offset), null != uD.bidiLevel && void 0 !== DD.caretBidiLevel && (DD.caretBidiLevel = uD.bidiLevel)
            } else if (DD.extend) {
            DD.collapse(xD.node, xD.offset);
            try {
              DD.extend(dD.node, dD.offset)
            } catch (pD) {}
          } else {
            let JD = document.createRange();
            uD.anchor > uD.head && ([xD, dD] = [dD, xD]), JD.setEnd(dD.node, dD.offset), JD.setStart(xD.node, xD.offset), DD.removeAllRanges(), DD.addRange(JD)
          } else;
          var kD, UD;
          sD && this.view.root.activeElement == JD && (JD.blur(), FD && FD.focus())
        })), this.view.observer.setSelectionRange(xD, dD)), this.impreciseAnchor = xD.precise ? null : new uJ(zD.anchorNode, zD.anchorOffset), this.impreciseHead = dD.precise ? null : new uJ(zD.focusNode, zD.focusOffset)
      }
      suppressWidgetCursorChange(DD, JD) {
        return this.hasComposition && JD.empty && gD(DD.focusNode, DD.focusOffset, DD.anchorNode, DD.anchorOffset) && this.posFromDOM(DD.focusNode, DD.focusOffset) == JD.head
      }
      enforceCursorAssoc() {
        if (this.hasComposition) return;
        let {
          view: DD
        } = this, JD = DD.state.selection.main, FD = aD(DD.root), {
          anchorNode: kD,
          anchorOffset: sD
        } = DD.observer.selectionRange;
        if (!FD || !JD.empty || !JD.assoc || !FD.modify) return;
        let UD = this.lineAt(JD.head, JD.assoc);
        if (!UD) return;
        let xD = UD.posAtStart;
        if (JD.head == xD || JD.head == xD + UD.length) return;
        let dD = this.coordsAt(JD.head, -1),
          uD = this.coordsAt(JD.head, 1);
        if (!dD || !uD || dD.bottom > uD.top) return;
        let pD = this.domAtPos(JD.head + JD.assoc, JD.assoc);
        FD.collapse(pD.node, pD.offset), FD.modify("move", JD.assoc < 0 ? "forward" : "backward", "lineboundary"), DD.observer.readSelectionRange();
        let zD = DD.observer.selectionRange;
        DD.docView.posFromDOM(zD.anchorNode, zD.anchorOffset) != JD.from && FD.collapse(kD, sD)
      }
      posFromDOM(DD, JD) {
        let FD = this.tile.nearest(DD);
        if (!FD) return 2 & this.tile.dom.compareDocumentPosition(DD) ? 0 : this.view.state.doc.length;
        let kD = FD.posAtStart;
        if (!FD.isComposite()) return FD.isText() ? DD == FD.dom ? kD + JD : kD + (JD ? FD.length : 0) : kD;
        {
          let sD;
          if (DD == FD.dom) sD = FD.dom.childNodes[JD];
          else {
            let kD = 0 == OD(DD) ? 0 : 0 == JD ? -1 : 1;
            for (;;) {
              let JD = DD.parentNode;
              if (JD == FD.dom) break;
              0 == kD && JD.firstChild != JD.lastChild && (kD = DD == JD.firstChild ? -1 : 1), DD = JD
            }
            sD = kD < 0 ? DD : DD.nextSibling
          }
          if (sD == FD.dom.firstChild) return kD;
          for (; sD && !tF.get(sD);) sD = sD.nextSibling;
          if (!sD) return kD + FD.length;
          for (let DD = 0, JD = kD;; DD++) {
            let kD = FD.children[DD];
            if (kD.dom == sD) return JD;
            JD += kD.length + kD.breakAfter
          }
        }
      }
      domAtPos(DD, JD) {
        let {
          tile: FD,
          offset: kD
        } = this.tile.resolveBlock(DD, JD);
        return FD.isWidget() ? FD.domPosFor(DD, JD) : FD.domIn(kD, JD)
      }
      inlineDOMNearPos(DD, JD) {
        let FD, kD, sD = -1,
          UD = !1,
          xD = -1,
          dD = !1;
        return this.tile.blockTiles(((JD, uD) => {
          if (JD.isWidget()) {
            if (32 & JD.flags && uD >= DD) return !0;
            16 & JD.flags && (UD = !0)
          } else {
            let pD = uD + JD.length;
            if (uD <= DD && (FD = JD, sD = DD - uD, UD = pD < DD), pD >= DD && !kD && (kD = JD, xD = DD - uD, dD = uD > DD), uD > DD && kD) return !0
          }
        })), FD || kD ? (UD && kD ? FD = null : dD && FD && (kD = null), FD && JD < 0 || !kD ? FD.domIn(sD, JD) : kD.domIn(xD, JD)) : this.domAtPos(DD, JD)
      }
      coordsAt(DD, JD) {
        let {
          tile: FD,
          offset: kD
        } = this.tile.resolveBlock(DD, JD);
        return FD.isWidget() ? FD.widget instanceof HF ? null : FD.coordsInWidget(kD, JD, !0) : FD.coordsIn(kD, JD)
      }
      lineAt(DD, JD) {
        let {
          tile: FD
        } = this.tile.resolveBlock(DD, JD);
        return FD.isLine() ? FD : null
      }
      coordsForChar(DD) {
        let {
          tile: JD,
          offset: FD
        } = this.tile.resolveBlock(DD, 1);
        if (!JD.isLine()) return null;
        return function DD(JD, FD) {
          if (JD.isComposite())
            for (let kD of JD.children) {
              if (kD.length >= FD) {
                let JD = DD(kD, FD);
                if (JD) return JD
              }
              if ((FD -= kD.length) < 0) break
            } else if (JD.isText() && FD < JD.length) {
              let DD = (0, kD.T)(JD.text, FD);
              if (DD == FD) return null;
              let sD = kJ(JD.dom, FD, DD).getClientRects();
              for (let JD = 0; JD < sD.length; JD++) {
                let DD = sD[JD];
                if (JD == sD.length - 1 || DD.top < DD.bottom && DD.left < DD.right) return DD
              }
            } return null
        }(JD, FD)
      }
      measureVisibleLineHeights(DD) {
        let JD = [],
          {
            from: FD,
            to: kD
          } = DD,
          sD = this.view.contentDOM.clientWidth,
          UD = sD > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1,
          xD = -1,
          dD = this.view.textDirection == pJ.LTR,
          uD = 0,
          pD = (DD, zD, jD) => {
            for (let tD = 0; tD < DD.children.length && !(zD > kD); tD++) {
              let kD = DD.children[tD],
                eD = zD + kD.length,
                yD = kD.dom.getBoundingClientRect(),
                {
                  height: hD
                } = yD;
              if (jD && !tD && (uD += yD.top - jD.top), kD instanceof rF) eD > FD && pD(kD, zD, yD);
              else if (zD >= FD && (uD > 0 && JD.push(-uD), JD.push(hD + uD), uD = 0, UD)) {
                let DD = kD.dom.lastChild,
                  JD = DD ? oD(DD) : [];
                if (JD.length) {
                  let DD = JD[JD.length - 1],
                    FD = dD ? DD.right - yD.left : yD.right - DD.left;
                  FD > xD && (xD = FD, this.minWidth = sD, this.minWidthFrom = zD, this.minWidthTo = eD)
                }
              }
              jD && tD == DD.children.length - 1 && (uD += jD.bottom - yD.bottom), zD = eD + kD.breakAfter
            }
          };
        return pD(this.tile, 0, null), JD
      }
      textDirectionAt(DD) {
        let {
          tile: JD
        } = this.tile.resolveBlock(DD, 1);
        return "rtl" == getComputedStyle(JD.dom).direction ? pJ.RTL : pJ.LTR
      }
      measureTextSize() {
        let DD = this.tile.blockTiles((DD => {
          if (DD.isLine() && DD.children.length && DD.length <= 20) {
            let JD, FD = 0;
            for (let kD of DD.children) {
              if (!kD.isText() || /[^ -~]/.test(kD.text)) return;
              let DD = oD(kD.dom);
              if (1 != DD.length) return;
              FD += DD[0].width, JD = DD[0].height
            }
            if (FD) return {
              lineHeight: DD.dom.getBoundingClientRect().height,
              charWidth: FD / DD.length,
              textHeight: JD
            }
          }
        }));
        if (DD) return DD;
        let JD, FD, kD, sD = document.createElement("div");
        return sD.className = "cm-line", sD.style.width = "99999px", sD.style.position = "absolute", sD.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore((() => {
          this.tile.dom.appendChild(sD);
          let DD = oD(sD.firstChild)[0];
          JD = sD.getBoundingClientRect().height, FD = DD && DD.width ? DD.width / 27 : 7, kD = DD && DD.height ? DD.height : JD, sD.remove()
        })), {
          lineHeight: JD,
          charWidth: FD,
          textHeight: kD
        }
      }
      computeBlockGapDeco() {
        let DD = [],
          JD = this.view.viewState;
        for (let FD = 0, kD = 0;; kD++) {
          let sD = kD == JD.viewports.length ? null : JD.viewports[kD],
            UD = sD ? sD.from - 1 : this.view.state.doc.length;
          if (UD > FD) {
            let kD = (JD.lineBlockAt(UD).bottom - JD.lineBlockAt(FD).top) / this.view.scaleY;
            DD.push(iD.replace({
              widget: new HF(kD),
              block: !0,
              inclusive: !0,
              isBlockGap: !0
            }).range(FD, UD))
          }
          if (!sD) break;
          FD = sD.to + 1
        }
        return iD.set(DD)
      }
      updateDeco() {
        let DD = 1,
          JD = this.view.state.facet(DF).map((JD => (this.dynamicDecorationMap[DD++] = "function" == typeof JD) ? JD(this.view) : JD)),
          FD = !1,
          sD = this.view.state.facet(FF).map(((DD, JD) => {
            let kD = "function" == typeof DD;
            return kD && (FD = !0), kD ? DD(this.view) : DD
          }));
        for (sD.length && (this.dynamicDecorationMap[DD++] = FD, JD.push(kD.w.join(sD))), this.wD = [this.editContextFormatting, ...JD, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; DD < this.wD.length;) this.dynamicDecorationMap[DD++] = !1;
        this.blockWrappers = this.view.state.facet(JF).map((DD => "function" == typeof DD ? DD(this.view) : DD))
      }
      scrollIntoView(DD) {
        var JD;
        if (DD.isSnapshot) {
          let JD = this.view.viewState.lineBlockAt(DD.range.head);
          return this.view.scrollDOM.scrollTop = JD.top - DD.yMargin, void(this.view.scrollDOM.scrollLeft = DD.xMargin)
        }
        for (let zD of this.view.state.facet(HJ)) try {
          if (zD(this.view, DD.range, DD)) return !0
        } catch (pD) {
          PJ(this.view.state, pD, "scroll handler")
        }
        let FD, {
            range: kD
          } = DD,
          sD = this.coordsAt(kD.head, null !== (JD = kD.assoc) && void 0 !== JD ? JD : kD.empty ? 0 : kD.head > kD.anchor ? -1 : 1);
        if (!sD) return;
        !kD.empty && (FD = this.coordsAt(kD.anchor, kD.anchor > kD.head ? -1 : 1)) && (sD = {
          left: Math.min(sD.left, FD.left),
          top: Math.min(sD.top, FD.top),
          right: Math.max(sD.right, FD.right),
          bottom: Math.max(sD.bottom, FD.bottom)
        });
        let UD = dF(this.view),
          xD = {
            left: sD.left - UD.left,
            top: sD.top - UD.top,
            right: sD.right + UD.right,
            bottom: sD.bottom + UD.bottom
          },
          {
            offsetWidth: dD,
            offsetHeight: uD
          } = this.view.scrollDOM;
        if (function(DD, JD, FD, kD, sD, UD, xD, dD) {
            let uD = DD.ownerDocument,
              pD = uD.defaultView || window;
            for (let zD = DD, jD = !1; zD && !jD;)
              if (1 == zD.nodeType) {
                let DD, tD = zD == uD.body,
                  eD = 1,
                  yD = 1;
                if (tD) DD = XD(pD);
                else {
                  if (/^(fixed|sticky)$/.test(getComputedStyle(zD).position) && (jD = !0), zD.scrollHeight <= zD.clientHeight && zD.scrollWidth <= zD.clientWidth) {
                    zD = zD.assignedSlot || zD.parentNode;
                    continue
                  }
                  let JD = zD.getBoundingClientRect();
                  ({
                    scaleX: eD,
                    scaleY: yD
                  } = wD(zD, JD)), DD = {
                    left: JD.left,
                    right: JD.left + zD.clientWidth * eD,
                    top: JD.top,
                    bottom: JD.top + zD.clientHeight * yD
                  }
                }
                let hD = 0,
                  rD = 0;
                if ("nearest" == sD) JD.top < DD.top + xD ? (rD = JD.top - (DD.top + xD), FD > 0 && JD.bottom > DD.bottom + rD && (rD = JD.bottom - DD.bottom + xD)) : JD.bottom > DD.bottom - xD && (rD = JD.bottom - DD.bottom + xD, FD < 0 && JD.top - rD < DD.top && (rD = JD.top - (DD.top + xD)));
                else {
                  let kD = JD.bottom - JD.top,
                    UD = DD.bottom - DD.top;
                  rD = ("center" == sD && kD <= UD ? JD.top + kD / 2 - UD / 2 : "start" == sD || "center" == sD && FD < 0 ? JD.top - xD : JD.bottom - UD + xD) - DD.top
                }
                if ("nearest" == kD ? JD.left < DD.left + UD ? (hD = JD.left - (DD.left + UD), FD > 0 && JD.right > DD.right + hD && (hD = JD.right - DD.right + UD)) : JD.right > DD.right - UD && (hD = JD.right - DD.right + UD, FD < 0 && JD.left < DD.left + hD && (hD = JD.left - (DD.left + UD))) : hD = ("center" == kD ? JD.left + (JD.right - JD.left) / 2 - (DD.right - DD.left) / 2 : "start" == kD == dD ? JD.left - UD : JD.right - (DD.right - DD.left) + UD) - DD.left, hD || rD)
                  if (tD) pD.scrollBy(hD, rD);
                  else {
                    let DD = 0,
                      FD = 0;
                    if (rD) {
                      let DD = zD.scrollTop;
                      zD.scrollTop += rD / yD, FD = (zD.scrollTop - DD) * yD
                    }
                    if (hD) {
                      let JD = zD.scrollLeft;
                      zD.scrollLeft += hD / eD, DD = (zD.scrollLeft - JD) * eD
                    }
                    JD = {
                      left: JD.left - DD,
                      top: JD.top - FD,
                      right: JD.right - DD,
                      bottom: JD.bottom - FD
                    }, DD && Math.abs(DD - hD) < 1 && (kD = "nearest"), FD && Math.abs(FD - rD) < 1 && (sD = "nearest")
                  } if (tD) break;
                (JD.top < DD.top || JD.bottom > DD.bottom || JD.left < DD.left || JD.right > DD.right) && (JD = {
                  left: Math.max(JD.left, DD.left),
                  right: Math.min(JD.right, DD.right),
                  top: Math.max(JD.top, DD.top),
                  bottom: Math.min(JD.bottom, DD.bottom)
                }), zD = zD.assignedSlot || zD.parentNode
              } else {
                if (11 != zD.nodeType) break;
                zD = zD.host
              }
          }(this.view.scrollDOM, xD, kD.head < kD.anchor ? -1 : 1, DD.x, DD.y, Math.max(Math.min(DD.xMargin, dD), -dD), Math.max(Math.min(DD.yMargin, uD), -uD), this.view.textDirection == pJ.LTR), window.visualViewport && window.innerHeight - window.visualViewport.height > 1 && (sD.top > window.pageYOffset + window.visualViewport.offsetTop + window.visualViewport.height || sD.bottom < window.pageYOffset + window.visualViewport.offsetTop)) {
          let DD = this.view.docView.lineAt(kD.head, 1);
          DD && DD.dom.scrollIntoView({
            block: "nearest"
          })
        }
      }
      lineHasWidget(DD) {
        let JD = DD => DD.isWidget() || DD.children.some(JD);
        return JD(this.tile.resolveBlock(DD, 1).tile)
      }
      destroy() {
        MF(this.tile)
      }
    }

    function MF(DD, JD) {
      let FD = null === JD || void 0 === JD ? void 0 : JD.get(DD);
      if (1 != FD) {
        null == FD && DD.destroy();
        for (let FD of DD.children) MF(FD, JD)
      }
    }

    function NF(DD, JD) {
      let FD = DD.observer.selectionRange;
      if (!FD.focusNode) return null;
      let kD = xJ(FD.focusNode, FD.focusOffset),
        sD = dJ(FD.focusNode, FD.focusOffset),
        UD = kD || sD;
      if (sD && kD && sD.node != kD.node) {
        let JD = tF.get(sD.node);
        if (!JD || JD.isText() && JD.text != sD.node.nodeValue) UD = sD;
        else if (DD.docView.lastCompositionAfterCursor) {
          let DD = tF.get(kD.node);
          !DD || DD.isText() && DD.text != kD.node.nodeValue || (UD = sD)
        }
      }
      if (DD.docView.lastCompositionAfterCursor = UD != kD, !UD) return null;
      let xD = JD - UD.offset;
      return {
        from: xD,
        to: xD + UD.node.nodeValue.length,
        node: UD.node
      }
    }
    let aF = class {
      constructor() {
        this.changes = []
      }
      compareRange(DD, JD) {
        MD(DD, JD, this.changes)
      }
      comparePoint(DD, JD) {
        MD(DD, JD, this.changes)
      }
      boundChange(DD) {
        MD(DD, DD, this.changes)
      }
    };
    class RF {
      constructor() {
        this.changes = []
      }
      compareRange(DD, JD) {
        MD(DD, JD, this.changes)
      }
      comparePoint() {}
      boundChange(DD) {
        MD(DD, DD, this.changes)
      }
    }
    class HF extends bD {
      constructor(DD) {
        super(), this.height = DD
      }
      toDOM() {
        let DD = document.createElement("div");
        return DD.className = "cm-gap", this.updateDOM(DD), DD
      }
      eq(DD) {
        return DD.height == this.height
      }
      updateDOM(DD) {
        return DD.style.height = this.height + "px", !0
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

    function oF(DD, JD, FD) {
      let kD = DD.lineBlockAt(JD);
      if (Array.isArray(kD.type)) {
        let DD;
        for (let sD of kD.type) {
          if (sD.from > JD) break;
          if (!(sD.to < JD)) {
            if (sD.from < JD && sD.to > JD) return sD;
            DD && (sD.type != TD.Text || DD.type == sD.type && !(FD < 0 ? sD.from < JD : sD.to > JD)) || (DD = sD)
          }
        }
        return DD || kD
      }
      return kD
    }

    function gF(DD, JD, FD, kD) {
      let sD = DD.state.doc.lineAt(JD.head),
        UD = DD.bidiSpans(sD),
        xD = DD.textDirectionAt(sD.from);
      for (let dD = JD, uD = null;;) {
        let JD = ZJ(sD, UD, xD, dD, FD),
          pD = CJ;
        if (!JD) {
          if (sD.number == (FD ? DD.state.doc.lines : 1)) return dD;
          pD = "\n", sD = DD.state.doc.line(sD.number + (FD ? 1 : -1)), UD = DD.bidiSpans(sD), JD = DD.visualLineSide(sD, !FD)
        }
        if (uD) {
          if (!uD(pD)) return dD
        } else {
          if (!kD) return JD;
          uD = kD(pD)
        }
        dD = JD
      }
    }

    function vF(DD, JD, FD) {
      for (;;) {
        let kD = 0;
        for (let sD of DD) sD.between(JD - 1, JD + 1, ((DD, sD, UD) => {
          if (JD > DD && JD < sD) {
            let UD = kD || FD || (JD - DD < sD - JD ? -1 : 1);
            JD = UD < 0 ? DD : sD, kD = UD
          }
        }));
        if (!kD) return JD
      }
    }

    function PF(DD, JD) {
      let FD = null;
      for (let sD = 0; sD < JD.xt.length; sD++) {
        let UD = JD.xt[sD],
          xD = null;
        if (UD.empty) {
          let JD = vF(DD, UD.from, 0);
          JD != UD.from && (xD = kD.j.cursor(JD, -1))
        } else {
          let JD = vF(DD, UD.from, -1),
            FD = vF(DD, UD.to, 1);
          JD == UD.from && FD == UD.to || (xD = kD.j.range(UD.from == UD.anchor ? JD : FD, UD.from == UD.head ? JD : FD))
        }
        xD && (FD || (FD = JD.xt.slice()), FD[sD] = xD)
      }
      return FD ? kD.j.create(FD, JD.mainIndex) : JD
    }

    function lF(DD, JD, FD) {
      let sD = vF(DD.state.facet(kF).map((JD => JD(DD))), FD.from, JD.head > FD.from ? -1 : 1);
      return sD == FD.from ? FD : kD.j.cursor(sD, sD < FD.from ? 1 : -1)
    }
    class OF {
      constructor(DD, JD) {
        this.pos = DD, this.assoc = JD
      }
    }

    function QF(DD, JD, FD, sD) {
      let UD, xD = DD.contentDOM.getBoundingClientRect(),
        dD = xD.top + DD.viewState.paddingTop,
        {
          x: uD,
          y: pD
        } = JD,
        zD = pD - dD;
      for (;;) {
        if (zD < 0) return new OF(0, 1);
        if (zD > DD.viewState.docHeight) return new OF(DD.state.doc.length, -1);
        if (UD = DD.elementAtHeight(zD), null == sD) break;
        if (UD.type == TD.Text) {
          if (sD < 0 ? UD.to < DD.viewport.from : UD.from > DD.viewport.to) break;
          let JD = DD.docView.coordsAt(sD < 0 ? UD.from : UD.to, sD > 0 ? -1 : 1);
          if (JD && (sD < 0 ? JD.top <= zD + dD : JD.bottom >= zD + dD)) break
        }
        let JD = DD.viewState.heightOracle.textHeight / 2;
        zD = sD > 0 ? UD.bottom + JD : UD.top - JD
      }
      if (DD.viewport.from >= UD.to || DD.viewport.to <= UD.from) {
        if (FD) return null;
        if (UD.type == TD.Text) {
          let JD = function(DD, JD, FD, sD, UD) {
            let xD = Math.round((sD - JD.left) * DD.defaultCharacterWidth);
            if (DD.lineWrapping && FD.height > 1.5 * DD.defaultLineHeight) {
              let JD = DD.viewState.heightOracle.textHeight;
              xD += Math.floor((UD - FD.top - .5 * (DD.defaultLineHeight - JD)) / JD) * DD.viewState.heightOracle.lineLength
            }
            let dD = DD.state.sliceDoc(FD.from, FD.to);
            return FD.from + (0, kD.W)(dD, xD, DD.state.tabSize)
          }(DD, xD, UD, uD, pD);
          return new OF(JD, JD == UD.from ? 1 : -1)
        }
      }
      if (UD.type != TD.Text) return zD < (UD.top + UD.bottom) / 2 ? new OF(UD.from, 1) : new OF(UD.to, -1);
      let jD = DD.docView.lineAt(UD.from, 2);
      return jD && jD.length == UD.length || (jD = DD.docView.lineAt(UD.from, -2)), new XF(DD, uD, pD, DD.textDirectionAt(UD.from)).scanTile(jD, UD.from)
    }
    class XF {
      constructor(DD, JD, FD, kD) {
        this.view = DD, this.x = JD, this.y = FD, this.baseDir = kD, this.line = null, this.spans = null
      }
      bidiSpansAt(DD) {
        return (!this.line || this.line.from > DD || this.line.to < DD) && (this.line = this.view.state.doc.lineAt(DD), this.spans = this.view.bidiSpans(this.line)), this
      }
      baseDirAt(DD, JD) {
        let {
          line: FD,
          spans: kD
        } = this.bidiSpansAt(DD);
        return kD[LJ.find(kD, DD - FD.from, -1, JD)].level == this.baseDir
      }
      dirAt(DD, JD) {
        let {
          line: FD,
          spans: kD
        } = this.bidiSpansAt(DD);
        return kD[LJ.find(kD, DD - FD.from, -1, JD)].dir
      }
      bidiIn(DD, JD) {
        let {
          spans: FD,
          line: kD
        } = this.bidiSpansAt(DD);
        return FD.length > 1 || FD.length && (FD[0].level != this.baseDir || FD[0].to + kD.from < JD)
      }
      scan(DD, JD) {
        let FD, kD, sD, UD = 0,
          xD = DD.length - 1,
          dD = new Set,
          uD = this.bidiIn(DD[0], DD[xD]),
          pD = -1,
          zD = 1e9;
        DD: for (; UD < xD;) {
          let jD = xD - UD,
            tD = UD + xD >> 1;
          JD: if (dD.has(tD)) {
            let DD = UD + Math.floor(Math.random() * jD);
            for (let JD = 0; JD < jD; JD++) {
              if (!dD.has(DD)) {
                tD = DD;
                break JD
              }
              DD++, DD == xD && (DD = UD)
            }
            break DD
          } dD.add(tD);
          let eD = JD(tD);
          if (eD)
            for (let JD = 0; JD < eD.length; JD++) {
              let dD = eD[JD],
                jD = 0;
              if (!(0 == dD.width && eD.length > 1)) {
                if (dD.bottom < this.y)(!FD || FD.bottom < dD.bottom) && (FD = dD), jD = 1;
                else if (dD.top > this.y)(!kD || kD.top > dD.top) && (kD = dD), jD = -1;
                else {
                  let DD = dD.left > this.x ? this.x - dD.left : dD.right < this.x ? this.x - dD.right : 0,
                    JD = Math.abs(DD);
                  JD < zD && (pD = tD, zD = JD, sD = dD), DD && (jD = DD < 0 == (this.baseDir == pJ.LTR) ? -1 : 1)
                } - 1 != jD || uD && !this.baseDirAt(DD[tD], 1) ? 1 != jD || uD && !this.baseDirAt(DD[tD + 1], -1) || (UD = tD + 1) : xD = tD
              }
            }
        }
        if (!sD) {
          let sD = FD && (!kD || this.y - FD.bottom < kD.top - this.y) ? FD : kD;
          return this.y = (sD.top + sD.bottom) / 2, this.scan(DD, JD)
        }
        if (zD) {
          if (FD && FD.bottom > sD.top) return this.y = FD.bottom - 1, this.scan(DD, JD);
          if (kD && kD.top < sD.bottom) return this.y = kD.top + 1, this.scan(DD, JD)
        }
        let jD = (uD ? this.dirAt(DD[pD], 1) : this.baseDir) == pJ.LTR;
        return {
          i: pD,
          after: this.x > (sD.left + sD.right) / 2 == jD
        }
      }
      scanText(DD, JD) {
        let FD = [];
        for (let UD = 0; UD < DD.length; UD = (0, kD.T)(DD.text, UD)) FD.push(JD + UD);
        FD.push(JD + DD.length);
        let sD = this.scan(FD, (kD => {
          let sD = FD[kD] - JD,
            UD = FD[kD + 1] - JD;
          return kJ(DD.dom, sD, UD).getClientRects()
        }));
        return sD.after ? new OF(FD[sD.i + 1], -1) : new OF(FD[sD.i], 1)
      }
      scanTile(DD, JD) {
        if (!DD.length) return new OF(JD, 1);
        if (1 == DD.children.length) {
          let FD = DD.children[0];
          if (FD.isText()) return this.scanText(FD, JD);
          if (FD.isComposite()) return this.scanTile(FD, JD)
        }
        let FD = [JD];
        for (let xD = 0, dD = JD; xD < DD.children.length; xD++) FD.push(dD += DD.children[xD].length);
        let kD = this.scan(FD, (JD => {
            let FD = DD.children[JD];
            return 48 & FD.flags ? null : (1 == FD.dom.nodeType ? FD.dom : kJ(FD.dom, 0, FD.length)).getClientRects()
          })),
          sD = DD.children[kD.i],
          UD = FD[kD.i];
        return sD.isText() ? this.scanText(sD, UD) : sD.isComposite() ? this.scanTile(sD, UD) : kD.after ? new OF(FD[kD.i + 1], -1) : new OF(UD, 1)
      }
    }
    const wF = "\uffff";
    class WF {
      constructor(DD, JD) {
        this.points = DD, this.view = JD, this.text = "", this.lineSeparator = JD.state.facet(kD.l.lineSeparator)
      }
      append(DD) {
        this.text += DD
      }
      lineBreak() {
        this.text += wF
      }
      readRange(DD, JD) {
        if (!DD) return this;
        let FD = DD.parentNode;
        for (let kD = DD;;) {
          this.findPointBefore(FD, kD);
          let DD = this.text.length;
          this.readNode(kD);
          let sD = tF.get(kD),
            UD = kD.nextSibling;
          if (UD == JD) {
            (null === sD || void 0 === sD ? void 0 : sD.breakAfter) && !UD && FD != this.view.contentDOM && this.lineBreak();
            break
          }
          let xD = tF.get(UD);
          (sD && xD ? sD.breakAfter : (sD ? sD.breakAfter : PD(kD)) || PD(UD) && ("BR" != kD.nodeName || (null === sD || void 0 === sD ? void 0 : sD.isWidget())) && this.text.length > DD) && !Dk(UD, JD) && this.lineBreak(), kD = UD
        }
        return this.findPointBefore(FD, JD), this
      }
      readTextNode(DD) {
        let JD = DD.nodeValue;
        for (let FD of this.points) FD.node == DD && (FD.pos = this.text.length + Math.min(FD.offset, JD.length));
        for (let FD = 0, kD = this.lineSeparator ? null : /\r\n?|\n/g;;) {
          let sD, UD = -1,
            xD = 1;
          if (this.lineSeparator ? (UD = JD.indexOf(this.lineSeparator, FD), xD = this.lineSeparator.length) : (sD = kD.exec(JD)) && (UD = sD.index, xD = sD[0].length), this.append(JD.slice(FD, UD < 0 ? JD.length : UD)), UD < 0) break;
          if (this.lineBreak(), xD > 1)
            for (let JD of this.points) JD.node == DD && JD.pos > this.text.length && (JD.pos -= xD - 1);
          FD = UD + xD
        }
      }
      readNode(DD) {
        let JD = tF.get(DD),
          FD = JD && JD.overrideDOMText;
        if (null != FD) {
          this.findPointInside(DD, FD.length);
          for (let DD = FD.iter(); !DD.next().done;) DD.lineBreak ? this.lineBreak() : this.append(DD.value)
        } else 3 == DD.nodeType ? this.readTextNode(DD) : "BR" == DD.nodeName ? DD.nextSibling && this.lineBreak() : 1 == DD.nodeType && this.readRange(DD.firstChild, null)
      }
      findPointBefore(DD, JD) {
        for (let FD of this.points) FD.node == DD && DD.childNodes[FD.offset] == JD && (FD.pos = this.text.length)
      }
      findPointInside(DD, JD) {
        for (let FD of this.points)(3 == DD.nodeType ? FD.node == DD : DD.contains(FD.node)) && (FD.pos = this.text.length + (AF(DD, FD.node, FD.offset) ? JD : 0))
      }
    }

    function AF(DD, JD, FD) {
      for (;;) {
        if (!JD || FD < OD(JD)) return !1;
        if (JD == DD) return !0;
        FD = vD(JD) + 1, JD = JD.parentNode
      }
    }

    function Dk(DD, JD) {
      let FD;
      for (; DD != JD && DD; DD = DD.nextSibling) {
        let JD = tF.get(DD);
        if (!(null === JD || void 0 === JD ? void 0 : JD.isWidget())) return !1;
        JD && (FD || (FD = [])).push(JD)
      }
      if (FD)
        for (let kD of FD) {
          let DD = kD.overrideDOMText;
          if (null === DD || void 0 === DD ? void 0 : DD.length) return !1
        }
      return !0
    }
    class Jk {
      constructor(DD, JD) {
        this.node = DD, this.offset = JD, this.pos = -1
      }
    }
    class Fk {
      constructor(DD, JD, FD, sD) {
        this.typeOver = sD, this.bounds = null, this.text = "", this.domChanged = JD > -1;
        let {
          impreciseHead: UD,
          impreciseAnchor: xD
        } = DD.docView, dD = DD.state.selection;
        if (DD.state.readOnly && JD > -1) this.newSel = null;
        else if (JD > -1 && (this.bounds = kk(DD.docView.tile, JD, FD, 0))) {
          let JD = UD || xD ? [] : function(DD) {
              let JD = [];
              if (DD.root.activeElement != DD.contentDOM) return JD;
              let {
                anchorNode: FD,
                anchorOffset: kD,
                focusNode: sD,
                focusOffset: UD
              } = DD.observer.selectionRange;
              FD && (JD.push(new Jk(FD, kD)), sD == FD && UD == kD || JD.push(new Jk(sD, UD)));
              return JD
            }(DD),
            FD = new WF(JD, DD);
          FD.readRange(this.bounds.startDOM, this.bounds.endDOM), this.text = FD.text, this.newSel = function(DD, JD) {
            if (0 == DD.length) return null;
            let FD = DD[0].pos,
              sD = 2 == DD.length ? DD[1].pos : FD;
            return FD > -1 && sD > -1 ? kD.j.single(FD + JD, sD + JD) : null
          }(JD, this.bounds.from)
        } else {
          let JD = DD.observer.selectionRange,
            FD = UD && UD.node == JD.focusNode && UD.offset == JD.focusOffset || !RD(DD.contentDOM, JD.focusNode) ? dD.main.head : DD.docView.posFromDOM(JD.focusNode, JD.focusOffset),
            sD = xD && xD.node == JD.anchorNode && xD.offset == JD.anchorOffset || !RD(DD.contentDOM, JD.anchorNode) ? dD.main.anchor : DD.docView.posFromDOM(JD.anchorNode, JD.anchorOffset),
            uD = DD.viewport;
          if ((qD.ios || qD.chrome) && dD.main.empty && FD != sD && (uD.from > 0 || uD.to < DD.state.doc.length)) {
            let JD = Math.min(FD, sD),
              kD = Math.max(FD, sD),
              UD = uD.from - JD,
              xD = uD.to - kD;
            0 != UD && 1 != UD && 0 != JD || 0 != xD && -1 != xD && kD != DD.state.doc.length || (FD = 0, sD = DD.state.doc.length)
          }
          if (DD.inputState.composing > -1 && dD.xt.length > 1) this.newSel = dD.replaceRange(kD.j.range(sD, FD));
          else if (DD.lineWrapping && sD == FD && (!dD.main.empty || dD.main.head != FD) && DD.inputState.lastTouchTime > Date.now() - 100) {
            let JD = DD.coordsAtPos(FD, -1),
              sD = 0;
            JD && (sD = DD.inputState.lastTouchY <= JD.bottom ? -1 : 1), this.newSel = kD.j.create([kD.j.cursor(FD, sD)])
          } else this.newSel = kD.j.single(sD, FD)
        }
      }
    }

    function kk(DD, JD, FD, kD) {
      if (DD.isComposite()) {
        let sD = -1,
          UD = -1,
          xD = -1,
          dD = -1;
        for (let uD = 0, pD = kD, zD = kD; uD < DD.children.length; uD++) {
          let kD = DD.children[uD],
            jD = pD + kD.length;
          if (pD < JD && jD > FD) return kk(kD, JD, FD, pD);
          if (jD >= JD && -1 == sD && (sD = uD, UD = pD), pD > FD && kD.dom.parentNode == DD.dom) {
            xD = uD, dD = zD;
            break
          }
          zD = jD, pD = jD + kD.breakAfter
        }
        return {
          from: UD,
          to: dD < 0 ? kD + DD.length : dD,
          startDOM: (sD ? DD.children[sD - 1].dom.nextSibling : null) || DD.dom.firstChild,
          endDOM: xD < DD.children.length && xD >= 0 ? DD.children[xD].dom : null
        }
      }
      return DD.isText() ? {
        from: kD,
        to: kD + DD.length,
        startDOM: DD.dom,
        endDOM: DD.dom.nextSibling
      } : null
    }

    function sk(DD, JD) {
      let FD, {
          newSel: sD
        } = JD,
        {
          state: UD
        } = DD,
        xD = UD.selection.main,
        dD = DD.inputState.lastKeyTime > Date.now() - 100 ? DD.inputState.lastKeyCode : -1;
      if (JD.bounds) {
        let {
          from: DD,
          to: sD
        } = JD.bounds, uD = xD.from, pD = null;
        (8 === dD || qD.android && JD.text.length < sD - DD) && (uD = xD.to, pD = "end");
        let zD, jD, tD = UD.doc.sliceString(DD, sD, wF);
        !xD.empty && xD.from >= DD && xD.to <= sD && (JD.typeOver || tD != JD.text) && tD.slice(0, xD.from - DD) == JD.text.slice(0, xD.from - DD) && tD.slice(xD.to - DD) == JD.text.slice(zD = JD.text.length - (tD.length - (xD.to - DD))) ? FD = {
          from: xD.from,
          to: xD.to,
          insert: kD.I.of(JD.text.slice(xD.from - DD, zD).split(wF))
        } : (jD = xk(tD, JD.text, uD - DD, pD)) && (qD.chrome && 13 == dD && jD.toB == jD.from + 2 && JD.text.slice(jD.from, jD.toB) == wF + wF && jD.toB--, FD = {
          from: DD + jD.from,
          to: DD + jD.toA,
          insert: kD.I.of(JD.text.slice(jD.from, jD.toB).split(wF))
        })
      } else sD && (!DD.hasFocus && UD.facet(lJ) || dk(sD, xD)) && (sD = null);
      if (!FD && !sD) return !1;
      if ((qD.mac || qD.android) && FD && FD.from == FD.to && FD.from == xD.head - 1 && /^\. ?$/.test(FD.insert.toString()) && "off" == DD.contentDOM.getAttribute("autocorrect") ? (sD && 2 == FD.insert.length && (sD = kD.j.single(sD.main.anchor - 1, sD.main.head - 1)), FD = {
          from: FD.from,
          to: FD.to,
          insert: kD.I.of([FD.insert.toString().replace(".", " ")])
        }) : UD.doc.lineAt(xD.from).to < xD.to && DD.docView.lineHasWidget(xD.to) && DD.inputState.insertingTextAt > Date.now() - 50 ? FD = {
          from: xD.from,
          to: xD.to,
          insert: UD.toText(DD.inputState.insertingText)
        } : qD.chrome && FD && FD.from == FD.to && FD.from == xD.head && "\n " == FD.insert.toString() && DD.lineWrapping && (sD && (sD = kD.j.single(sD.main.anchor - 1, sD.main.head - 1)), FD = {
          from: xD.from,
          to: xD.to,
          insert: kD.I.of([" "])
        }), FD) return Uk(DD, FD, sD, dD);
      if (sD && !dk(sD, xD)) {
        let JD = !1,
          FD = "select";
        return DD.inputState.lastSelectionTime > Date.now() - 50 && ("select" == DD.inputState.lastSelectionOrigin && (JD = !0), FD = DD.inputState.lastSelectionOrigin, "select.pointer" == FD && (sD = PF(UD.facet(kF).map((JD => JD(DD))), sD))), DD.dispatch({
          selection: sD,
          scrollIntoView: JD,
          userEvent: FD
        }), !0
      }
      return !1
    }

    function Uk(DD, JD, FD) {
      let sD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1;
      if (qD.ios && DD.inputState.flushIOSKey(JD)) return !0;
      let UD = DD.state.selection.main;
      if (qD.android && (JD.to == UD.to && (JD.from == UD.from || JD.from == UD.from - 1 && " " == DD.state.sliceDoc(JD.from, UD.from)) && 1 == JD.insert.length && 2 == JD.insert.lines && sJ(DD.contentDOM, "Enter", 13) || (JD.from == UD.from - 1 && JD.to == UD.to && 0 == JD.insert.length || 8 == sD && JD.insert.length < JD.to - JD.from && JD.to > UD.head) && sJ(DD.contentDOM, "Backspace", 8) || JD.from == UD.from && JD.to == UD.to + 1 && 0 == JD.insert.length && sJ(DD.contentDOM, "Delete", 46))) return !0;
      let xD, dD = JD.insert.toString();
      DD.inputState.composing >= 0 && DD.inputState.composing++;
      let uD = () => xD || (xD = function(DD, JD, FD) {
        let sD, UD = DD.state,
          xD = UD.selection.main,
          dD = -1;
        if (JD.from == JD.to && JD.from < xD.from || JD.from > xD.to) {
          let FD = JD.from < xD.from ? -1 : 1,
            kD = FD < 0 ? xD.from : xD.to,
            sD = vF(UD.facet(kF).map((JD => JD(DD))), kD, FD);
          JD.from == sD && (dD = sD)
        }
        if (dD > -1) sD = {
          changes: JD,
          selection: kD.j.cursor(JD.from + JD.insert.length, -1)
        };
        else if (JD.from >= xD.from && JD.to <= xD.to && JD.to - JD.from >= (xD.to - xD.from) / 3 && (!FD || FD.main.empty && FD.main.from == JD.from + JD.insert.length) && DD.inputState.composing < 0) {
          let FD = xD.from < JD.from ? UD.sliceDoc(xD.from, JD.from) : "",
            kD = xD.to > JD.to ? UD.sliceDoc(JD.to, xD.to) : "";
          sD = UD.replaceSelection(DD.state.toText(FD + JD.insert.sliceString(0, void 0, DD.state.lineBreak) + kD))
        } else {
          let dD = UD.changes(JD),
            uD = FD && FD.main.to <= dD.newLength ? FD.main : void 0;
          if (UD.selection.xt.length > 1 && (DD.inputState.composing >= 0 || DD.inputState.compositionPendingChange) && JD.to <= xD.to + 10 && JD.to >= xD.to - 10) {
            let pD, zD = DD.state.sliceDoc(JD.from, JD.to),
              jD = FD && NF(DD, FD.main.head);
            if (jD) {
              let DD = JD.insert.length - (JD.to - JD.from);
              pD = {
                from: jD.from,
                to: jD.to - DD
              }
            } else pD = DD.state.doc.lineAt(xD.head);
            let tD = xD.to - JD.to;
            sD = UD.changeByRange((FD => {
              if (FD.from == xD.from && FD.to == xD.to) return {
                changes: dD,
                range: uD || FD.map(dD)
              };
              let sD = FD.to - tD,
                jD = sD - zD.length;
              if (DD.state.sliceDoc(jD, sD) != zD || sD >= pD.from && jD <= pD.to) return {
                range: FD
              };
              let eD = UD.changes({
                  from: jD,
                  to: sD,
                  insert: JD.insert
                }),
                yD = FD.to - xD.to;
              return {
                changes: eD,
                range: uD ? kD.j.range(Math.max(0, uD.anchor + yD), Math.max(0, uD.head + yD)) : FD.map(eD)
              }
            }))
          } else sD = {
            changes: dD,
            selection: uD && UD.selection.replaceRange(uD)
          }
        }
        let uD = "input.type";
        (DD.composing || DD.inputState.compositionPendingChange && DD.inputState.compositionEndedAt > Date.now() - 50) && (DD.inputState.compositionPendingChange = !1, uD += ".compose", DD.inputState.compositionFirstChange && (uD += ".start", DD.inputState.compositionFirstChange = !1));
        return UD.update(sD, {
          userEvent: uD,
          scrollIntoView: !0
        })
      }(DD, JD, FD));
      return DD.state.facet(EJ).some((FD => FD(DD, JD.from, JD.to, dD, uD))) || DD.dispatch(uD()), !0
    }

    function xk(DD, JD, FD, kD) {
      let sD = Math.min(DD.length, JD.length),
        UD = 0;
      for (; UD < sD && DD.charCodeAt(UD) == JD.charCodeAt(UD);) UD++;
      if (UD == sD && DD.length == JD.length) return null;
      let xD = DD.length,
        dD = JD.length;
      for (; xD > 0 && dD > 0 && DD.charCodeAt(xD - 1) == JD.charCodeAt(dD - 1);) xD--, dD--;
      if ("end" == kD) {
        FD -= xD + Math.max(0, UD - Math.min(xD, dD)) - UD
      }
      if (xD < UD && DD.length < JD.length) {
        UD -= FD <= UD && FD >= xD ? UD - FD : 0, dD = UD + (dD - xD), xD = UD
      } else if (dD < UD) {
        UD -= FD <= UD && FD >= dD ? UD - FD : 0, xD = UD + (xD - dD), dD = UD
      }
      return {
        from: UD,
        toA: xD,
        toB: dD
      }
    }

    function dk(DD, JD) {
      return JD.head == DD.main.head && JD.anchor == DD.main.anchor
    }
    class uk {
      setSelectionOrigin(DD) {
        this.lastSelectionOrigin = DD, this.lastSelectionTime = Date.now()
      }
      constructor(DD) {
        this.view = DD, this.lastKeyCode = 0, this.lastKeyTime = 0, this.lastTouchTime = 0, this.lastTouchX = 0, this.lastTouchY = 0, this.lastFocusTime = 0, this.lastScrollTop = 0, this.lastScrollLeft = 0, this.lastWheelEvent = 0, this.pendingIOSKey = void 0, this.tabFocusMode = -1, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastContextMenu = 0, this.scrollHandlers = [], this.handlers = Object.create(null), this.composing = -1, this.compositionFirstChange = null, this.compositionEndedAt = 0, this.compositionPendingKey = !1, this.compositionPendingChange = !1, this.insertingText = "", this.insertingTextAt = 0, this.mouseSelection = null, this.draggedContent = null, this.handleEvent = this.handleEvent.bind(this), this.notifiedFocused = DD.hasFocus, qD.safari && DD.contentDOM.addEventListener("input", (() => null)), qD.gecko && function(DD) {
          mk.has(DD) || (mk.add(DD), DD.addEventListener("copy", (() => {})), DD.addEventListener("cut", (() => {})))
        }(DD.contentDOM.ownerDocument)
      }
      handleEvent(DD) {
        (function(DD, JD) {
          if (!JD.bubbles) return !0;
          if (JD.defaultPrevented) return !1;
          for (let FD, kD = JD.target; kD != DD.contentDOM; kD = kD.parentNode)
            if (!kD || 11 == kD.nodeType || (FD = tF.get(kD)) && FD.isWidget() && !FD.isHidden && FD.widget.ignoreEvent(JD)) return !1;
          return !0
        })(this.view, DD) && !this.ignoreDuringComposition(DD) && ("keydown" == DD.type && this.keydown(DD) || (0 != this.view.updateState ? Promise.resolve().then((() => this.runHandlers(DD.type, DD))) : this.runHandlers(DD.type, DD)))
      }
      runHandlers(DD, JD) {
        let FD = this.handlers[DD];
        if (FD) {
          for (let DD of FD.observers) DD(this.view, JD);
          for (let DD of FD.handlers) {
            if (JD.defaultPrevented) break;
            if (DD(this.view, JD)) {
              JD.preventDefault();
              break
            }
          }
        }
      }
      ensureHandlers(DD) {
        let JD = zk(DD),
          FD = this.handlers,
          kD = this.view.contentDOM;
        for (let sD in JD)
          if ("scroll" != sD) {
            let DD = !JD[sD].handlers.length,
              UD = FD[sD];
            UD && DD != !UD.handlers.length && (kD.removeEventListener(sD, this.handleEvent), UD = null), UD || kD.addEventListener(sD, this.handleEvent, {
              passive: DD
            })
          } for (let sD in FD) "scroll" == sD || JD[sD] || kD.removeEventListener(sD, this.handleEvent);
        this.handlers = JD
      }
      keydown(DD) {
        if (this.lastKeyCode = DD.keyCode, this.lastKeyTime = Date.now(), 9 == DD.keyCode && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
        if (this.tabFocusMode > 0 && 27 != DD.keyCode && ek.indexOf(DD.keyCode) < 0 && (this.tabFocusMode = -1), qD.android && qD.chrome && !DD.synthetic && (13 == DD.keyCode || 8 == DD.keyCode)) return this.view.observer.delayAndroidKey(DD.key, DD.keyCode), !0;
        let JD;
        return !qD.ios || DD.synthetic || DD.altKey || DD.metaKey || DD.shiftKey || !((JD = jk.find((JD => JD.keyCode == DD.keyCode))) && !DD.ctrlKey || tk.indexOf(DD.key) > -1 && DD.ctrlKey) ? (229 != DD.keyCode && this.view.observer.forceFlush(), !1) : (this.pendingIOSKey = JD || DD, setTimeout((() => this.flushIOSKey()), 250), !0)
      }
      flushIOSKey(DD) {
        let JD = this.pendingIOSKey;
        return !!JD && (!("Enter" == JD.key && DD && DD.from < DD.to && /^\S+$/.test(DD.insert.toString())) && (this.pendingIOSKey = void 0, sJ(this.view.contentDOM, JD.key, JD.keyCode, JD instanceof KeyboardEvent ? JD : void 0)))
      }
      ignoreDuringComposition(DD) {
        return !(!/^key/.test(DD.type) || DD.synthetic) && (this.composing > 0 || !!(qD.safari && !qD.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100) && (this.compositionPendingKey = !1, !0))
      }
      startMouseSelection(DD) {
        this.mouseSelection && this.mouseSelection.destroy(), this.mouseSelection = DD
      }
      update(DD) {
        this.view.observer.update(DD), this.mouseSelection && this.mouseSelection.update(DD), this.draggedContent && DD.docChanged && (this.draggedContent = this.draggedContent.map(DD.changes)), DD.transactions.length && (this.lastKeyCode = this.lastSelectionTime = 0)
      }
      destroy() {
        this.mouseSelection && this.mouseSelection.destroy()
      }
    }

    function pk(DD, JD) {
      return (FD, kD) => {
        try {
          return JD.call(DD, kD, FD)
        } catch (sD) {
          PJ(FD.state, sD)
        }
      }
    }

    function zk(DD) {
      let JD = Object.create(null);

      function FD(DD) {
        return JD[DD] || (JD[DD] = {
          observers: [],
          handlers: []
        })
      }
      for (let kD of DD) {
        let DD = kD.spec,
          JD = DD && DD.plugin.domEventHandlers,
          sD = DD && DD.plugin.domEventObservers;
        if (JD)
          for (let UD in JD) {
            let DD = JD[UD];
            DD && FD(UD).handlers.push(pk(kD.value, DD))
          }
        if (sD)
          for (let UD in sD) {
            let DD = sD[UD];
            DD && FD(UD).observers.push(pk(kD.value, DD))
          }
      }
      for (let kD in rk) FD(kD).handlers.push(rk[kD]);
      for (let kD in Gk) FD(kD).observers.push(Gk[kD]);
      return JD
    }
    const jk = [{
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
      tk = "dthko",
      ek = [16, 17, 18, 20, 91, 92, 224, 225];

    function yk(DD) {
      return .7 * Math.max(0, DD) + 8
    }
    class hk {
      constructor(DD, JD, FD, sD) {
        this.view = DD, this.startEvent = JD, this.style = FD, this.mustSelect = sD, this.scrollSpeed = {
          x: 0,
          y: 0
        }, this.scrolling = -1, this.lastEvent = JD, this.scrollParents = WD(DD.contentDOM), this.atoms = DD.state.facet(kF).map((JD => JD(DD)));
        let UD = DD.contentDOM.ownerDocument;
        UD.addEventListener("mousemove", this.move = this.move.bind(this)), UD.addEventListener("mouseup", this.up = this.up.bind(this)), this.extend = JD.shiftKey, this.multiple = DD.state.facet(kD.l.allowMultipleSelections) && function(DD, JD) {
          let FD = DD.state.facet(bJ);
          return FD.length ? FD[0](JD) : qD.mac ? JD.metaKey : JD.ctrlKey
        }(DD, JD), this.dragging = !(! function(DD, JD) {
          let {
            main: FD
          } = DD.state.selection;
          if (FD.empty) return !1;
          let kD = aD(DD.root);
          if (!kD || 0 == kD.rangeCount) return !0;
          let sD = kD.getRangeAt(0).getClientRects();
          for (let UD = 0; UD < sD.length; UD++) {
            let DD = sD[UD];
            if (DD.left <= JD.clientX && DD.right >= JD.clientX && DD.top <= JD.clientY && DD.bottom >= JD.clientY) return !0
          }
          return !1
        }(DD, JD) || 1 != Ck(JD)) && null
      }
      start(DD) {
        !1 === this.dragging && this.select(DD)
      }
      move(DD) {
        if (0 == DD.buttons) return this.destroy();
        if (this.dragging || null == this.dragging && (JD = this.startEvent, FD = DD, Math.max(Math.abs(JD.clientX - FD.clientX), Math.abs(JD.clientY - FD.clientY)) < 10)) return;
        var JD, FD;
        this.select(this.lastEvent = DD);
        let kD = 0,
          sD = 0,
          UD = 0,
          xD = 0,
          dD = this.view.win.innerWidth,
          uD = this.view.win.innerHeight;
        this.scrollParents.x && ({
          left: UD,
          right: dD
        } = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({
          top: xD,
          bottom: uD
        } = this.scrollParents.y.getBoundingClientRect());
        let pD = dF(this.view);
        DD.clientX - pD.left <= UD + 6 ? kD = -yk(UD - DD.clientX) : DD.clientX + pD.right >= dD - 6 && (kD = yk(DD.clientX - dD)), DD.clientY - pD.top <= xD + 6 ? sD = -yk(xD - DD.clientY) : DD.clientY + pD.bottom >= uD - 6 && (sD = yk(DD.clientY - uD)), this.setScrollSpeed(kD, sD)
      }
      up(DD) {
        null == this.dragging && this.select(this.lastEvent), this.dragging || DD.preventDefault(), this.destroy()
      }
      destroy() {
        this.setScrollSpeed(0, 0);
        let DD = this.view.contentDOM.ownerDocument;
        DD.removeEventListener("mousemove", this.move), DD.removeEventListener("mouseup", this.up), this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null
      }
      setScrollSpeed(DD, JD) {
        this.scrollSpeed = {
          x: DD,
          y: JD
        }, DD || JD ? this.scrolling < 0 && (this.scrolling = setInterval((() => this.scroll()), 50)) : this.scrolling > -1 && (clearInterval(this.scrolling), this.scrolling = -1)
      }
      scroll() {
        let {
          x: DD,
          y: JD
        } = this.scrollSpeed;
        DD && this.scrollParents.x && (this.scrollParents.x.scrollLeft += DD, DD = 0), JD && this.scrollParents.y && (this.scrollParents.y.scrollTop += JD, JD = 0), (DD || JD) && this.view.win.scrollBy(DD, JD), !1 === this.dragging && this.select(this.lastEvent)
      }
      select(DD) {
        let {
          view: JD
        } = this, FD = PF(this.atoms, this.style.get(DD, this.extend, this.multiple));
        !this.mustSelect && FD.eq(JD.state.selection, !1 === this.dragging) || this.view.dispatch({
          selection: FD,
          userEvent: "select.pointer"
        }), this.mustSelect = !1
      }
      update(DD) {
        DD.transactions.some((DD => DD.isUserEvent("input.type"))) ? this.destroy() : this.style.update(DD) && setTimeout((() => this.select(this.lastEvent)), 20)
      }
    }
    const rk = Object.create(null),
      Gk = Object.create(null),
      Bk = qD.ie && qD.ie_version < 15 || qD.ios && qD.webkit_version < 604;

    function Lk(DD, JD, FD) {
      for (let kD of DD.facet(JD)) FD = kD(FD, DD);
      return FD
    }

    function Sk(DD, JD) {
      JD = Lk(DD.state, MJ, JD);
      let FD, {
          state: sD
        } = DD,
        UD = 1,
        xD = sD.toText(JD),
        dD = xD.lines == sD.selection.xt.length;
      if (null != Vk && sD.selection.xt.every((DD => DD.empty)) && Vk == xD.toString()) {
        let DD = -1;
        FD = sD.changeByRange((FD => {
          let uD = sD.doc.lineAt(FD.from);
          if (uD.from == DD) return {
            range: FD
          };
          DD = uD.from;
          let pD = sD.toText((dD ? xD.line(UD++).text : JD) + sD.lineBreak);
          return {
            changes: {
              from: uD.from,
              insert: pD
            },
            range: kD.j.cursor(FD.from + pD.length)
          }
        }))
      } else FD = dD ? sD.changeByRange((DD => {
        let JD = xD.line(UD++);
        return {
          changes: {
            from: DD.from,
            to: DD.to,
            insert: JD.text
          },
          range: kD.j.cursor(DD.from + JD.length)
        }
      })) : sD.replaceSelection(xD);
      DD.dispatch(FD, {
        userEvent: "input.paste",
        scrollIntoView: !0
      })
    }

    function fk(DD, JD, FD, sD) {
      if (1 == sD) return kD.j.cursor(JD, FD);
      if (2 == sD) return function(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          sD = DD.charCategorizer(JD),
          UD = DD.doc.lineAt(JD),
          xD = JD - UD.from;
        if (0 == UD.length) return kD.j.cursor(JD);
        0 == xD ? FD = 1 : xD == UD.length && (FD = -1);
        let dD = xD,
          uD = xD;
        FD < 0 ? dD = (0, kD.T)(UD.text, xD, !1) : uD = (0, kD.T)(UD.text, xD);
        let pD = sD(UD.text.slice(dD, uD));
        for (; dD > 0;) {
          let DD = (0, kD.T)(UD.text, dD, !1);
          if (sD(UD.text.slice(DD, dD)) != pD) break;
          dD = DD
        }
        for (; uD < UD.length;) {
          let DD = (0, kD.T)(UD.text, uD);
          if (sD(UD.text.slice(uD, DD)) != pD) break;
          uD = DD
        }
        return kD.j.range(dD + UD.from, uD + UD.from)
      }(DD.state, JD, FD);
      {
        let sD = DD.docView.lineAt(JD, FD),
          UD = DD.state.doc.lineAt(sD ? sD.posAtEnd : JD),
          xD = sD ? sD.posAtStart : UD.from,
          dD = sD ? sD.posAtEnd : UD.to;
        return dD < DD.state.doc.length && dD == UD.to && dD++, kD.j.range(xD, dD)
      }
    }
    Gk.scroll = DD => {
      DD.inputState.lastScrollTop = DD.scrollDOM.scrollTop, DD.inputState.lastScrollLeft = DD.scrollDOM.scrollLeft
    }, Gk.wheel = Gk.mousewheel = DD => {
      DD.inputState.lastWheelEvent = Date.now()
    }, rk.keydown = (DD, JD) => (DD.inputState.setSelectionOrigin("select"), 27 == JD.keyCode && 0 != DD.inputState.tabFocusMode && (DD.inputState.tabFocusMode = Date.now() + 2e3), !1), Gk.touchstart = (DD, JD) => {
      let FD = DD.inputState,
        kD = JD.targetTouches[0];
      FD.lastTouchTime = Date.now(), kD && (FD.lastTouchX = kD.clientX, FD.lastTouchY = kD.clientY), FD.setSelectionOrigin("select.pointer")
    }, Gk.touchmove = DD => {
      DD.inputState.setSelectionOrigin("select.pointer")
    }, rk.mousedown = (DD, JD) => {
      if (DD.observer.flush(), DD.inputState.lastTouchTime > Date.now() - 2e3) return !1;
      let FD = null;
      for (let kD of DD.state.facet(iJ))
        if (FD = kD(DD, JD), FD) break;
      if (FD || 0 != JD.button || (FD = function(DD, JD) {
          let FD = DD.posAndSideAtCoords({
              x: JD.clientX,
              y: JD.clientY
            }, !1),
            sD = Ck(JD),
            UD = DD.state.selection;
          return {
            update(DD) {
              DD.docChanged && (FD.pos = DD.changes.mapPos(FD.pos), UD = UD.map(DD.changes))
            },
            get(JD, xD, dD) {
              let uD, pD = DD.posAndSideAtCoords({
                  x: JD.clientX,
                  y: JD.clientY
                }, !1),
                zD = fk(DD, pD.pos, pD.assoc, sD);
              if (FD.pos != pD.pos && !xD) {
                let JD = fk(DD, FD.pos, FD.assoc, sD),
                  UD = Math.min(JD.from, zD.from),
                  xD = Math.max(JD.to, zD.to);
                zD = UD < zD.from ? kD.j.range(UD, xD, zD.assoc) : kD.j.range(xD, UD, zD.assoc)
              }
              return xD ? UD.replaceRange(UD.main.extend(zD.from, zD.to, zD.assoc)) : dD && 1 == sD && UD.xt.length > 1 && (uD = function(DD, JD) {
                for (let FD = 0; FD < DD.xt.length; FD++) {
                  let {
                    from: sD,
                    to: UD
                  } = DD.xt[FD];
                  if (sD <= JD && UD >= JD) return kD.j.create(DD.xt.slice(0, FD).concat(DD.xt.slice(FD + 1)), DD.mainIndex == FD ? 0 : DD.mainIndex - (DD.mainIndex > FD ? 1 : 0))
                }
                return null
              }(UD, pD.pos)) ? uD : dD ? UD.addRange(zD) : kD.j.create([zD])
            }
          }
        }(DD, JD)), FD) {
        let kD = !DD.hasFocus;
        DD.inputState.startMouseSelection(new hk(DD, JD, FD, kD)), kD && DD.observer.ignore((() => {
          FJ(DD.contentDOM);
          let JD = DD.root.activeElement;
          JD && !JD.contains(DD.contentDOM) && JD.blur()
        }));
        let sD = DD.inputState.mouseSelection;
        if (sD) return sD.start(JD), !1 === sD.dragging
      } else DD.inputState.setSelectionOrigin("select.pointer");
      return !1
    };
    const nk = qD.ie && qD.ie_version <= 11;
    let qk = null,
      Ik = 0,
      ck = 0;

    function Ck(DD) {
      if (!nk) return DD.detail;
      let JD = qk,
        FD = ck;
      return qk = DD, ck = Date.now(), Ik = !JD || FD > Date.now() - 400 && Math.abs(JD.clientX - DD.clientX) < 2 && Math.abs(JD.clientY - DD.clientY) < 2 ? (Ik + 1) % 3 : 1
    }

    function Zk(DD, JD, FD, kD) {
      if (!(FD = Lk(DD.state, MJ, FD))) return;
      let sD = DD.posAtCoords({
          x: JD.clientX,
          y: JD.clientY
        }, !1),
        {
          draggedContent: UD
        } = DD.inputState,
        xD = kD && UD && function(DD, JD) {
          let FD = DD.state.facet(TJ);
          return FD.length ? FD[0](JD) : qD.mac ? !JD.altKey : !JD.ctrlKey
        }(DD, JD) ? {
          from: UD.from,
          to: UD.to
        } : null,
        dD = {
          from: sD,
          insert: FD
        },
        uD = DD.state.changes(xD ? [xD, dD] : dD);
      DD.focus(), DD.dispatch({
        changes: uD,
        selection: {
          anchor: uD.mapPos(sD, -1),
          head: uD.mapPos(sD, 1)
        },
        userEvent: xD ? "move.drop" : "input.drop"
      }), DD.inputState.draggedContent = null
    }
    rk.dragstart = (DD, JD) => {
      let {
        selection: {
          main: FD
        }
      } = DD.state;
      if (JD.target.draggable) {
        let sD = DD.docView.tile.nearest(JD.target);
        if (sD && sD.isWidget()) {
          let DD = sD.posAtStart,
            JD = DD + sD.length;
          (DD >= FD.to || JD <= FD.from) && (FD = kD.j.range(DD, JD))
        }
      }
      let {
        inputState: sD
      } = DD;
      return sD.mouseSelection && (sD.mouseSelection.dragging = !0), sD.draggedContent = FD, JD.dataTransfer && (JD.dataTransfer.setData("Text", Lk(DD.state, NJ, DD.state.sliceDoc(FD.from, FD.to))), JD.dataTransfer.effectAllowed = "copyMove"), !1
    }, rk.dragend = DD => (DD.inputState.draggedContent = null, !1), rk.drop = (DD, JD) => {
      if (!JD.dataTransfer) return !1;
      if (DD.state.readOnly) return !0;
      let FD = JD.dataTransfer.files;
      if (FD && FD.length) {
        let kD = Array(FD.length),
          sD = 0,
          UD = () => {
            ++sD == FD.length && Zk(DD, JD, kD.filter((DD => null != DD)).join(DD.state.lineBreak), !1)
          };
        for (let DD = 0; DD < FD.length; DD++) {
          let JD = new FileReader;
          JD.onerror = UD, JD.onload = () => {
            /[\x00-\x08\x0e-\x1f]{2}/.test(JD.result) || (kD[DD] = JD.result), UD()
          }, JD.readAsText(FD[DD])
        }
        return !0
      } {
        let FD = JD.dataTransfer.getData("Text");
        if (FD) return Zk(DD, JD, FD, !0), !0
      }
      return !1
    }, rk.paste = (DD, JD) => {
      if (DD.state.readOnly) return !0;
      DD.observer.flush();
      let FD = Bk ? null : JD.clipboardData;
      return FD ? (Sk(DD, FD.getData("text/plain") || FD.getData("text/uri-list")), !0) : (function(DD) {
        let JD = DD.dom.parentNode;
        if (!JD) return;
        let FD = JD.appendChild(document.createElement("textarea"));
        FD.style.cssText = "position: fixed; left: -10000px; top: 10px", FD.focus(), setTimeout((() => {
          DD.focus(), FD.remove(), Sk(DD, FD.value)
        }), 50)
      }(DD), !1)
    };
    let Vk = null;
    rk.copy = rk.cut = (DD, JD) => {
      if (!HD(DD.contentDOM, DD.observer.selectionRange)) return !1;
      let {
        text: FD,
        xt: kD,
        linewise: sD
      } = function(DD) {
        let JD = [],
          FD = [],
          kD = !1;
        for (let sD of DD.selection.xt) sD.empty || (JD.push(DD.sliceDoc(sD.from, sD.to)), FD.push(sD));
        if (!JD.length) {
          let sD = -1;
          for (let {
              from: kD
            }
            of DD.selection.xt) {
            let UD = DD.doc.lineAt(kD);
            UD.number > sD && (JD.push(UD.text), FD.push({
              from: UD.from,
              to: Math.min(DD.doc.length, UD.to + 1)
            })), sD = UD.number
          }
          kD = !0
        }
        return {
          text: Lk(DD, NJ, JD.join(DD.lineBreak)),
          xt: FD,
          linewise: kD
        }
      }(DD.state);
      if (!FD && !sD) return !1;
      Vk = sD ? FD : null, "cut" != JD.type || DD.state.readOnly || DD.dispatch({
        changes: kD,
        scrollIntoView: !0,
        userEvent: "delete.cut"
      });
      let UD = Bk ? null : JD.clipboardData;
      return UD ? (UD.clearData(), UD.setData("text/plain", FD), !0) : (function(DD, JD) {
        let FD = DD.dom.parentNode;
        if (!FD) return;
        let kD = FD.appendChild(document.createElement("textarea"));
        kD.style.cssText = "position: fixed; left: -10000px; top: 10px", kD.value = JD, kD.focus(), kD.selectionEnd = JD.length, kD.selectionStart = 0, setTimeout((() => {
          kD.remove(), DD.focus()
        }), 50)
      }(DD, FD), !1)
    };
    const bk = kD.d.define();

    function Tk(DD, JD) {
      let FD = [];
      for (let kD of DD.facet(YJ)) {
        let sD = kD(DD, JD);
        sD && FD.push(sD)
      }
      return FD.length ? DD.update({
        effects: FD,
        annotations: bk.of(!0)
      }) : null
    }

    function ik(DD) {
      setTimeout((() => {
        let JD = DD.hasFocus;
        if (JD != DD.inputState.notifiedFocused) {
          let FD = Tk(DD.state, JD);
          FD ? DD.dispatch(FD) : DD.update([])
        }
      }), 10)
    }
    Gk.focus = DD => {
      DD.inputState.lastFocusTime = Date.now(), DD.scrollDOM.scrollTop || !DD.inputState.lastScrollTop && !DD.inputState.lastScrollLeft || (DD.scrollDOM.scrollTop = DD.inputState.lastScrollTop, DD.scrollDOM.scrollLeft = DD.inputState.lastScrollLeft), ik(DD)
    }, Gk.blur = DD => {
      DD.observer.clearSelectionRange(), ik(DD)
    }, Gk.compositionstart = Gk.compositionupdate = DD => {
      DD.observer.editContext || (null == DD.inputState.compositionFirstChange && (DD.inputState.compositionFirstChange = !0), DD.inputState.composing < 0 && (DD.inputState.composing = 0))
    }, Gk.compositionend = DD => {
      DD.observer.editContext || (DD.inputState.composing = -1, DD.inputState.compositionEndedAt = Date.now(), DD.inputState.compositionPendingKey = !0, DD.inputState.compositionPendingChange = DD.observer.pendingRecords().length > 0, DD.inputState.compositionFirstChange = null, qD.chrome && qD.android ? DD.observer.flushSoon() : DD.inputState.compositionPendingChange ? Promise.resolve().then((() => DD.observer.flush())) : setTimeout((() => {
        DD.inputState.composing < 0 && DD.docView.hasComposition && DD.update([])
      }), 50))
    }, Gk.contextmenu = DD => {
      DD.inputState.lastContextMenu = Date.now()
    }, rk.beforeinput = (DD, JD) => {
      var FD, kD;
      if ("insertText" != JD.inputType && "insertCompositionText" != JD.inputType || (DD.inputState.insertingText = JD.data, DD.inputState.insertingTextAt = Date.now()), "insertReplacementText" == JD.inputType && DD.observer.editContext) {
        let kD = null === (FD = JD.dataTransfer) || void 0 === FD ? void 0 : FD.getData("text/plain"),
          sD = JD.getTargetRanges();
        if (kD && sD.length) {
          let JD = sD[0],
            FD = DD.posAtDOM(JD.startContainer, JD.startOffset),
            UD = DD.posAtDOM(JD.endContainer, JD.endOffset);
          return Uk(DD, {
            from: FD,
            to: UD,
            insert: DD.state.toText(kD)
          }, null), !0
        }
      }
      let sD;
      if (qD.chrome && qD.android && (sD = jk.find((DD => DD.inputType == JD.inputType))) && (DD.observer.delayAndroidKey(sD.key, sD.keyCode), "Backspace" == sD.key || "Delete" == sD.key)) {
        let JD = (null === (kD = window.visualViewport) || void 0 === kD ? void 0 : kD.height) || 0;
        setTimeout((() => {
          var FD;
          ((null === (FD = window.visualViewport) || void 0 === FD ? void 0 : FD.height) || 0) > JD + 10 && DD.hasFocus && (DD.contentDOM.blur(), DD.focus())
        }), 100)
      }
      return qD.ios && "deleteContentForward" == JD.inputType && DD.observer.flushSoon(), qD.safari && "insertText" == JD.inputType && DD.inputState.composing >= 0 && setTimeout((() => Gk.compositionend(DD, JD)), 20), !1
    };
    const mk = new Set;
    const Kk = ["pre-wrap", "normal", "pre-line", "break-spaces"];
    let Ek = !1;

    function Yk() {
      Ek = !1
    }
    class Mk {
      constructor(DD) {
        this.lineWrapping = DD, this.doc = kD.I.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
      }
      heightForGap(DD, JD) {
        let FD = this.doc.lineAt(JD).number - this.doc.lineAt(DD).number + 1;
        return this.lineWrapping && (FD += Math.max(0, Math.ceil((JD - DD - FD * this.lineLength * .5) / this.lineLength))), this.lineHeight * FD
      }
      heightForLine(DD) {
        if (!this.lineWrapping) return this.lineHeight;
        return (1 + Math.max(0, Math.ceil((DD - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight
      }
      setDoc(DD) {
        return this.doc = DD, this
      }
      mustRefreshForWrapping(DD) {
        return Kk.indexOf(DD) > -1 != this.lineWrapping
      }
      mustRefreshForHeights(DD) {
        let JD = !1;
        for (let FD = 0; FD < DD.length; FD++) {
          let kD = DD[FD];
          kD < 0 ? FD++ : this.heightSamples[Math.floor(10 * kD)] || (JD = !0, this.heightSamples[Math.floor(10 * kD)] = !0)
        }
        return JD
      }
      refresh(DD, JD, FD, kD, sD, UD) {
        let xD = Kk.indexOf(DD) > -1,
          dD = Math.abs(JD - this.lineHeight) > .3 || this.lineWrapping != xD || Math.abs(FD - this.charWidth) > .1;
        if (this.lineWrapping = xD, this.lineHeight = JD, this.charWidth = FD, this.textHeight = kD, this.lineLength = sD, dD) {
          this.heightSamples = {};
          for (let DD = 0; DD < UD.length; DD++) {
            let JD = UD[DD];
            JD < 0 ? DD++ : this.heightSamples[Math.floor(10 * JD)] = !0
          }
        }
        return dD
      }
    }
    class Nk {
      constructor(DD, JD) {
        this.from = DD, this.heights = JD, this.index = 0
      }
      get more() {
        return this.index < this.heights.length
      }
    }
    class ak {
      constructor(DD, JD, FD, kD, sD) {
        this.from = DD, this.length = JD, this.top = FD, this.height = kD, this._content = sD
      }
      get type() {
        return "number" == typeof this._content ? TD.Text : Array.isArray(this._content) ? this._content : this._content.type
      }
      get to() {
        return this.from + this.length
      }
      get bottom() {
        return this.top + this.height
      }
      get widget() {
        return this._content instanceof ED ? this._content.widget : null
      }
      get widgetLineBreaks() {
        return "number" == typeof this._content ? this._content : 0
      }
      join(DD) {
        let JD = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(DD._content) ? DD._content : [DD]);
        return new ak(this.from, this.length + DD.length, this.top, this.height + DD.height, JD)
      }
    }
    var Rk = function(DD) {
      return DD[DD.ByPos = 0] = "ByPos", DD[DD.ByHeight = 1] = "ByHeight", DD[DD.ByPosNoHeight = 2] = "ByPosNoHeight", DD
    }(Rk || (Rk = {}));
    const Hk = .001;
    class gk {
      constructor(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.length = DD, this.height = JD, this.flags = FD
      }
      get outdated() {
        return (2 & this.flags) > 0
      }
      set outdated(DD) {
        this.flags = (DD ? 2 : 0) | -3 & this.flags
      }
      setHeight(DD) {
        this.height != DD && (Math.abs(this.height - DD) > Hk && (Ek = !0), this.height = DD)
      }
      replace(DD, JD, FD) {
        return gk.of(FD)
      }
      decomposeLeft(DD, JD) {
        JD.push(this)
      }
      decomposeRight(DD, JD) {
        JD.push(this)
      }
      applyChanges(DD, JD, FD, kD) {
        let sD = this,
          UD = FD.doc;
        for (let xD = kD.length - 1; xD >= 0; xD--) {
          let {
            fromA: dD,
            toA: uD,
            fromB: pD,
            toB: zD
          } = kD[xD], jD = sD.lineAt(dD, Rk.ByPosNoHeight, FD.setDoc(JD), 0, 0), tD = jD.to >= uD ? jD : sD.lineAt(uD, Rk.ByPosNoHeight, FD, 0, 0);
          for (zD += tD.to - uD, uD = tD.to; xD > 0 && jD.from <= kD[xD - 1].toA;) dD = kD[xD - 1].fromA, pD = kD[xD - 1].fromB, xD--, dD < jD.from && (jD = sD.lineAt(dD, Rk.ByPosNoHeight, FD, 0, 0));
          pD += jD.from - dD, dD = jD.from;
          let eD = Wk.build(FD.setDoc(UD), DD, pD, zD);
          sD = vk(sD, sD.replace(dD, uD, eD))
        }
        return sD.updateHeight(FD, 0)
      }
      static empty() {
        return new Ok(0, 0, 0)
      }
      static of (DD) {
        if (1 == DD.length) return DD[0];
        let JD = 0,
          FD = DD.length,
          kD = 0,
          sD = 0;
        for (;;)
          if (JD == FD)
            if (kD > 2 * sD) {
              let sD = DD[JD - 1];
              sD.break ? DD.splice(--JD, 1, sD.left, null, sD.right) : DD.splice(--JD, 1, sD.left, sD.right), FD += 1 + sD.break, kD -= sD.size
            } else {
              if (!(sD > 2 * kD)) break;
              {
                let JD = DD[FD];
                JD.break ? DD.splice(FD, 1, JD.left, null, JD.right) : DD.splice(FD, 1, JD.left, JD.right), FD += 2 + JD.break, sD -= JD.size
              }
            }
        else if (kD < sD) {
          let FD = DD[JD++];
          FD && (kD += FD.size)
        } else {
          let JD = DD[--FD];
          JD && (sD += JD.size)
        }
        let UD = 0;
        return null == DD[JD - 1] ? (UD = 1, JD--) : null == DD[JD] && (UD = 1, FD++), new Xk(gk.of(DD.slice(0, JD)), UD, gk.of(DD.slice(FD)))
      }
    }

    function vk(DD, JD) {
      return DD == JD ? DD : (DD.constructor != JD.constructor && (Ek = !0), JD)
    }
    gk.prototype.size = 1;
    const Pk = iD.replace({});
    class lk extends gk {
      constructor(DD, JD, FD) {
        super(DD, JD), this.deco = FD, this.spaceAbove = 0
      }
      mainBlock(DD, JD) {
        return new ak(JD, this.length, DD + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0)
      }
      blockAt(DD, JD, FD, kD) {
        return this.spaceAbove && DD < FD + this.spaceAbove ? new ak(kD, 0, FD, this.spaceAbove, Pk) : this.mainBlock(FD, kD)
      }
      lineAt(DD, JD, FD, kD, sD) {
        let UD = this.mainBlock(kD, sD);
        return this.spaceAbove ? this.blockAt(0, FD, kD, sD).join(UD) : UD
      }
      forEachLine(DD, JD, FD, kD, sD, UD) {
        DD <= sD + this.length && JD >= sD && UD(this.lineAt(0, Rk.ByPos, FD, kD, sD))
      }
      setMeasuredHeight(DD) {
        let JD = DD.heights[DD.index++];
        JD < 0 ? (this.spaceAbove = -JD, JD = DD.heights[DD.index++]) : this.spaceAbove = 0, this.setHeight(JD)
      }
      updateHeight(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          FD = arguments.length > 3 ? arguments[3] : void 0;
        return FD && FD.from <= JD && FD.more && this.setMeasuredHeight(FD), this.outdated = !1, this
      }
      toString() {
        return `block(${this.length})`
      }
    }
    class Ok extends lk {
      constructor(DD, JD, FD) {
        super(DD, JD, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = FD
      }
      mainBlock(DD, JD) {
        return new ak(JD, this.length, DD + this.spaceAbove, this.height - this.spaceAbove, this.breaks)
      }
      replace(DD, JD, FD) {
        let kD = FD[0];
        return 1 == FD.length && (kD instanceof Ok || kD instanceof Qk && 4 & kD.flags) && Math.abs(this.length - kD.length) < 10 ? (kD instanceof Qk ? kD = new Ok(kD.length, this.height, this.spaceAbove) : kD.height = this.height, this.outdated || (kD.outdated = !1), kD) : gk.of(FD)
      }
      updateHeight(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          kD = arguments.length > 3 ? arguments[3] : void 0;
        return kD && kD.from <= JD && kD.more ? this.setMeasuredHeight(kD) : (FD || this.outdated) && (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, DD.heightForLine(this.length - this.collapsed)) + this.breaks * DD.lineHeight)), this.outdated = !1, this
      }
      toString() {
        return `line(${this.length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`
      }
    }
    class Qk extends gk {
      constructor(DD) {
        super(DD, 0)
      }
      heightMetrics(DD, JD) {
        let FD, kD = DD.doc.lineAt(JD).number,
          sD = DD.doc.lineAt(JD + this.length).number,
          UD = sD - kD + 1,
          xD = 0;
        if (DD.lineWrapping) {
          let JD = Math.min(this.height, DD.lineHeight * UD);
          FD = JD / UD, this.length > UD + 1 && (xD = (this.height - JD) / (this.length - UD - 1))
        } else FD = this.height / UD;
        return {
          firstLine: kD,
          lastLine: sD,
          perLine: FD,
          perChar: xD
        }
      }
      blockAt(DD, JD, FD, kD) {
        let {
          firstLine: sD,
          lastLine: UD,
          perLine: xD,
          perChar: dD
        } = this.heightMetrics(JD, kD);
        if (JD.lineWrapping) {
          let sD = kD + (DD < JD.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (DD - FD) / this.height)) * this.length)),
            UD = JD.doc.lineAt(sD),
            uD = xD + UD.length * dD,
            pD = Math.max(FD, DD - uD / 2);
          return new ak(UD.from, UD.length, pD, uD, 0)
        } {
          let kD = Math.max(0, Math.min(UD - sD, Math.floor((DD - FD) / xD))),
            {
              from: dD,
              length: uD
            } = JD.doc.line(sD + kD);
          return new ak(dD, uD, FD + xD * kD, xD, 0)
        }
      }
      lineAt(DD, JD, FD, kD, sD) {
        if (JD == Rk.ByHeight) return this.blockAt(DD, FD, kD, sD);
        if (JD == Rk.ByPosNoHeight) {
          let {
            from: JD,
            to: kD
          } = FD.doc.lineAt(DD);
          return new ak(JD, kD - JD, 0, 0, 0)
        }
        let {
          firstLine: UD,
          perLine: xD,
          perChar: dD
        } = this.heightMetrics(FD, sD), uD = FD.doc.lineAt(DD), pD = xD + uD.length * dD, zD = uD.number - UD, jD = kD + xD * zD + dD * (uD.from - sD - zD);
        return new ak(uD.from, uD.length, Math.max(kD, Math.min(jD, kD + this.height - pD)), pD, 0)
      }
      forEachLine(DD, JD, FD, kD, sD, UD) {
        DD = Math.max(DD, sD), JD = Math.min(JD, sD + this.length);
        let {
          firstLine: xD,
          perLine: dD,
          perChar: uD
        } = this.heightMetrics(FD, sD);
        for (let pD = DD, zD = kD; pD <= JD;) {
          let JD = FD.doc.lineAt(pD);
          if (pD == DD) {
            let FD = JD.number - xD;
            zD += dD * FD + uD * (DD - sD - FD)
          }
          let kD = dD + uD * JD.length;
          UD(new ak(JD.from, JD.length, zD, kD, 0)), zD += kD, pD = JD.to + 1
        }
      }
      replace(DD, JD, FD) {
        let kD = this.length - JD;
        if (kD > 0) {
          let DD = FD[FD.length - 1];
          DD instanceof Qk ? FD[FD.length - 1] = new Qk(DD.length + kD) : FD.push(null, new Qk(kD - 1))
        }
        if (DD > 0) {
          let JD = FD[0];
          JD instanceof Qk ? FD[0] = new Qk(DD + JD.length) : FD.unshift(new Qk(DD - 1), null)
        }
        return gk.of(FD)
      }
      decomposeLeft(DD, JD) {
        JD.push(new Qk(DD - 1), null)
      }
      decomposeRight(DD, JD) {
        JD.push(null, new Qk(this.length - DD - 1))
      }
      updateHeight(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          kD = arguments.length > 3 ? arguments[3] : void 0,
          sD = JD + this.length;
        if (kD && kD.from <= JD + this.length && kD.more) {
          let FD = [],
            UD = Math.max(JD, kD.from),
            xD = -1;
          for (kD.from > JD && FD.push(new Qk(kD.from - JD - 1).updateHeight(DD, JD)); UD <= sD && kD.more;) {
            let JD = DD.doc.lineAt(UD).length;
            FD.length && FD.push(null);
            let sD = kD.heights[kD.index++],
              dD = 0;
            sD < 0 && (dD = -sD, sD = kD.heights[kD.index++]), -1 == xD ? xD = sD : Math.abs(sD - xD) >= Hk && (xD = -2);
            let uD = new Ok(JD, sD, dD);
            uD.outdated = !1, FD.push(uD), UD += JD + 1
          }
          UD <= sD && FD.push(null, new Qk(sD - UD).updateHeight(DD, UD));
          let dD = gk.of(FD);
          return (xD < 0 || Math.abs(dD.height - this.height) >= Hk || Math.abs(xD - this.heightMetrics(DD, JD).perLine) >= Hk) && (Ek = !0), vk(this, dD)
        }
        return (FD || this.outdated) && (this.setHeight(DD.heightForGap(JD, JD + this.length)), this.outdated = !1), this
      }
      toString() {
        return `gap(${this.length})`
      }
    }
    class Xk extends gk {
      constructor(DD, JD, FD) {
        super(DD.length + JD + FD.length, DD.height + FD.height, JD | (DD.outdated || FD.outdated ? 2 : 0)), this.left = DD, this.right = FD, this.size = DD.size + FD.size
      }
      get break() {
        return 1 & this.flags
      }
      blockAt(DD, JD, FD, kD) {
        let sD = FD + this.left.height;
        return DD < sD ? this.left.blockAt(DD, JD, FD, kD) : this.right.blockAt(DD, JD, sD, kD + this.left.length + this.break)
      }
      lineAt(DD, JD, FD, kD, sD) {
        let UD = kD + this.left.height,
          xD = sD + this.left.length + this.break,
          dD = JD == Rk.ByHeight ? DD < UD : DD < xD,
          uD = dD ? this.left.lineAt(DD, JD, FD, kD, sD) : this.right.lineAt(DD, JD, FD, UD, xD);
        if (this.break || (dD ? uD.to < xD : uD.from > xD)) return uD;
        let pD = JD == Rk.ByPosNoHeight ? Rk.ByPosNoHeight : Rk.ByPos;
        return dD ? uD.join(this.right.lineAt(xD, pD, FD, UD, xD)) : this.left.lineAt(xD, pD, FD, kD, sD).join(uD)
      }
      forEachLine(DD, JD, FD, kD, sD, UD) {
        let xD = kD + this.left.height,
          dD = sD + this.left.length + this.break;
        if (this.break) DD < dD && this.left.forEachLine(DD, JD, FD, kD, sD, UD), JD >= dD && this.right.forEachLine(DD, JD, FD, xD, dD, UD);
        else {
          let uD = this.lineAt(dD, Rk.ByPos, FD, kD, sD);
          DD < uD.from && this.left.forEachLine(DD, uD.from - 1, FD, kD, sD, UD), uD.to >= DD && uD.from <= JD && UD(uD), JD > uD.to && this.right.forEachLine(uD.to + 1, JD, FD, xD, dD, UD)
        }
      }
      replace(DD, JD, FD) {
        let kD = this.left.length + this.break;
        if (JD < kD) return this.balanced(this.left.replace(DD, JD, FD), this.right);
        if (DD > this.left.length) return this.balanced(this.left, this.right.replace(DD - kD, JD - kD, FD));
        let sD = [];
        DD > 0 && this.decomposeLeft(DD, sD);
        let UD = sD.length;
        for (let xD of FD) sD.push(xD);
        if (DD > 0 && wk(sD, UD - 1), JD < this.length) {
          let DD = sD.length;
          this.decomposeRight(JD, sD), wk(sD, DD)
        }
        return gk.of(sD)
      }
      decomposeLeft(DD, JD) {
        let FD = this.left.length;
        if (DD <= FD) return this.left.decomposeLeft(DD, JD);
        JD.push(this.left), this.break && (FD++, DD >= FD && JD.push(null)), DD > FD && this.right.decomposeLeft(DD - FD, JD)
      }
      decomposeRight(DD, JD) {
        let FD = this.left.length,
          kD = FD + this.break;
        if (DD >= kD) return this.right.decomposeRight(DD - kD, JD);
        DD < FD && this.left.decomposeRight(DD, JD), this.break && DD < kD && JD.push(null), JD.push(this.right)
      }
      balanced(DD, JD) {
        return DD.size > 2 * JD.size || JD.size > 2 * DD.size ? gk.of(this.break ? [DD, null, JD] : [DD, JD]) : (this.left = vk(this.left, DD), this.right = vk(this.right, JD), this.setHeight(DD.height + JD.height), this.outdated = DD.outdated || JD.outdated, this.size = DD.size + JD.size, this.length = DD.length + this.break+JD.length, this)
      }
      updateHeight(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          kD = arguments.length > 3 ? arguments[3] : void 0,
          {
            left: sD,
            right: UD
          } = this,
          xD = JD + sD.length + this.break,
          dD = null;
        return kD && kD.from <= JD + sD.length && kD.more ? dD = sD = sD.updateHeight(DD, JD, FD, kD) : sD.updateHeight(DD, JD, FD), kD && kD.from <= xD + UD.length && kD.more ? dD = UD = UD.updateHeight(DD, xD, FD, kD) : UD.updateHeight(DD, xD, FD), dD ? this.balanced(sD, UD) : (this.height = this.left.height + this.right.height, this.outdated = !1, this)
      }
      toString() {
        return this.left + (this.break ? " " : "-") + this.right
      }
    }

    function wk(DD, JD) {
      let FD, kD;
      null == DD[JD] && (FD = DD[JD - 1]) instanceof Qk && (kD = DD[JD + 1]) instanceof Qk && DD.splice(JD - 1, 3, new Qk(FD.length + 1 + kD.length))
    }
    class Wk {
      constructor(DD, JD) {
        this.pos = DD, this.oracle = JD, this.nodes = [], this.lineStart = -1, this.lineEnd = -1, this.covering = null, this.writtenTo = DD
      }
      get isCovered() {
        return this.covering && this.nodes[this.nodes.length - 1] == this.covering
      }
      span(DD, JD) {
        if (this.lineStart > -1) {
          let DD = Math.min(JD, this.lineEnd),
            FD = this.nodes[this.nodes.length - 1];
          FD instanceof Ok ? FD.length += DD - this.pos : (DD > this.pos || !this.isCovered) && this.nodes.push(new Ok(DD - this.pos, -1, 0)), this.writtenTo = DD, JD > DD && (this.nodes.push(null), this.writtenTo++, this.lineStart = -1)
        }
        this.pos = JD
      }
      point(DD, JD, FD) {
        if (DD < JD || FD.heightRelevant) {
          let kD = FD.widget ? FD.widget.estimatedHeight : 0,
            sD = FD.widget ? FD.widget.lineBreaks : 0;
          kD < 0 && (kD = this.oracle.lineHeight);
          let UD = JD - DD;
          FD.block ? this.GsD(new lk(UD, kD, FD)) : (UD || sD || kD >= 5) && this.addLineDeco(kD, sD, UD)
        } else JD > DD && this.span(DD, JD);
        this.lineEnd > -1 && this.lineEnd < this.pos && (this.lineEnd = this.oracle.doc.lineAt(this.pos).to)
      }
      enterLine() {
        if (this.lineStart > -1) return;
        let {
          from: DD,
          to: JD
        } = this.oracle.doc.lineAt(this.pos);
        this.lineStart = DD, this.lineEnd = JD, this.writtenTo < DD && ((this.writtenTo < DD - 1 || null == this.nodes[this.nodes.length - 1]) && this.nodes.push(this.blankContent(this.writtenTo, DD - 1)), this.nodes.push(null)), this.pos > DD && this.nodes.push(new Ok(this.pos - DD, -1, 0)), this.writtenTo = this.pos
      }
      blankContent(DD, JD) {
        let FD = new Qk(JD - DD);
        return this.oracle.doc.lineAt(DD).to == JD && (FD.flags |= 4), FD
      }
      ensureLine() {
        this.enterLine();
        let DD = this.nodes.length ? this.nodes[this.nodes.length - 1] : null;
        if (DD instanceof Ok) return DD;
        let JD = new Ok(0, -1, 0);
        return this.nodes.push(JD), JD
      }
      GsD(DD) {
        this.enterLine();
        let JD = DD.deco;
        JD && JD.startSide > 0 && !this.isCovered && this.ensureLine(), this.nodes.push(DD), this.writtenTo = this.pos = this.pos + DD.length, JD && JD.endSide > 0 && (this.covering = DD)
      }
      addLineDeco(DD, JD, FD) {
        let kD = this.ensureLine();
        kD.length += FD, kD.collapsed += FD, kD.widgetHeight = Math.max(kD.widgetHeight, DD), kD.breaks += JD, this.writtenTo = this.pos = this.pos + FD
      }
      finish(DD) {
        let JD = 0 == this.nodes.length ? null : this.nodes[this.nodes.length - 1];
        !(this.lineStart > -1) || JD instanceof Ok || this.isCovered ? (this.writtenTo < this.pos || null == JD) && this.nodes.push(this.blankContent(this.writtenTo, this.pos)) : this.nodes.push(new Ok(0, -1, 0));
        let FD = DD;
        for (let kD of this.nodes) kD instanceof Ok && kD.updateHeight(this.oracle, FD), FD += kD ? kD.length : 1;
        return this.nodes
      }
      static build(DD, JD, FD, sD) {
        let UD = new Wk(FD, DD);
        return kD.w.spans(JD, FD, sD, UD, 0), UD.finish(FD)
      }
    }
    class Ak {
      constructor() {
        this.changes = []
      }
      compareRange() {}
      comparePoint(DD, JD, FD, kD) {
        (DD < JD || FD && FD.heightRelevant || kD && kD.heightRelevant) && MD(DD, JD, this.changes, 5)
      }
    }

    function Ds(DD, JD) {
      let FD = DD.getBoundingClientRect(),
        kD = DD.ownerDocument,
        sD = kD.defaultView || window,
        UD = Math.max(0, FD.left),
        xD = Math.min(sD.innerWidth, FD.right),
        dD = Math.max(0, FD.top),
        uD = Math.min(sD.innerHeight, FD.bottom);
      for (let pD = DD.parentNode; pD && pD != kD.body;)
        if (1 == pD.nodeType) {
          let JD = pD,
            FD = window.getComputedStyle(JD);
          if ((JD.scrollHeight > JD.clientHeight || JD.scrollWidth > JD.clientWidth) && "visible" != FD.overflow) {
            let FD = JD.getBoundingClientRect();
            UD = Math.max(UD, FD.left), xD = Math.min(xD, FD.right), dD = Math.max(dD, FD.top), uD = Math.min(pD == DD.parentNode ? sD.innerHeight : uD, FD.bottom)
          }
          pD = "absolute" == FD.position || "fixed" == FD.position ? JD.offsetParent : JD.parentNode
        } else {
          if (11 != pD.nodeType) break;
          pD = pD.host
        } return {
        left: UD - FD.left,
        right: Math.max(UD, xD) - FD.left,
        top: dD - (FD.top + JD),
        bottom: Math.max(dD, uD) - (FD.top + JD)
      }
    }

    function Fs(DD, JD) {
      let FD = DD.getBoundingClientRect();
      return {
        left: 0,
        right: FD.right - FD.left,
        top: JD,
        bottom: FD.bottom - (FD.top + JD)
      }
    }
    class ks {
      constructor(DD, JD, FD, kD) {
        this.from = DD, this.to = JD, this.size = FD, this.displaySize = kD
      }
      static same(DD, JD) {
        if (DD.length != JD.length) return !1;
        for (let FD = 0; FD < DD.length; FD++) {
          let kD = DD[FD],
            sD = JD[FD];
          if (kD.from != sD.from || kD.to != sD.to || kD.size != sD.size) return !1
        }
        return !0
      }
      draw(DD, JD) {
        return iD.replace({
          widget: new ss(this.displaySize * (JD ? DD.scaleY : DD.scaleX), JD)
        }).range(this.from, this.to)
      }
    }
    class ss extends bD {
      constructor(DD, JD) {
        super(), this.size = DD, this.vertical = JD
      }
      eq(DD) {
        return DD.size == this.size && DD.vertical == this.vertical
      }
      toDOM() {
        let DD = document.createElement("div");
        return this.vertical ? DD.style.height = this.size + "px" : (DD.style.width = this.size + "px", DD.style.height = "2px", DD.style.display = "inline-block"), DD
      }
      get estimatedHeight() {
        return this.vertical ? this.size : -1
      }
    }
    class Us {
      constructor(DD, JD) {
        this.view = DD, this.state = JD, this.pixelViewport = {
          left: 0,
          right: window.innerWidth,
          top: 0,
          bottom: 0
        }, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos = 0, this.scrollAnchorHeight = -1, this.scaler = ps, this.scrollTarget = null, this.printing = !1, this.mustMeasureContent = !0, this.defaultTextDirection = pJ.LTR, this.tFD = [], this.mustEnforceCursorAssoc = !1;
        let FD = JD.facet(AJ).some((DD => "function" != typeof DD && "cm-lineWrapping" == DD.class));
        this.heightOracle = new Mk(FD), this.stateDeco = zs(JD), this.heightMap = gk.empty().applyChanges(this.stateDeco, kD.I.empty, this.heightOracle.setDoc(JD.doc), [new pF(0, 0, 0, JD.doc.length)]);
        for (let kD = 0; kD < 2 && (this.viewport = this.getViewport(0, null), this.updateForViewport()); kD++);
        this.updateViewportLines(), this.lineGaps = this.ensureLineGaps([]), this.lineGapDeco = iD.set(this.lineGaps.map((DD => DD.draw(this, !1)))), this.scrollParent = DD.scrollDOM, this.computeVisibleRanges()
      }
      updateForViewport() {
        let DD = [this.viewport],
          {
            main: JD
          } = this.state.selection;
        for (let FD = 0; FD <= 1; FD++) {
          let kD = FD ? JD.head : JD.anchor;
          if (!DD.some((DD => {
              let {
                from: JD,
                to: FD
              } = DD;
              return kD >= JD && kD <= FD
            }))) {
            let {
              from: JD,
              to: FD
            } = this.lineBlockAt(kD);
            DD.push(new xs(JD, FD))
          }
        }
        return this.viewports = DD.sort(((DD, JD) => DD.from - JD.from)), this.updateScaler()
      }
      updateScaler() {
        let DD = this.scaler;
        return this.scaler = this.heightMap.height <= 7e6 ? ps : new ts(this.heightOracle, this.heightMap, this.viewports), DD.eq(this.scaler) ? 0 : 2
      }
      updateViewportLines() {
        this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (DD => {
          this.viewportLines.push(es(DD, this.scaler))
        }))
      }
      update(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.state = DD.state;
        let FD = this.stateDeco;
        this.stateDeco = zs(this.state);
        let sD = DD.changedRanges,
          UD = pF.extendWithRanges(sD, function(DD, JD, FD) {
            let sD = new Ak;
            return kD.w.compare(DD, JD, FD, sD, 0), sD.changes
          }(FD, this.stateDeco, DD ? DD.changes : kD.ChangeSet.empty(this.state.doc.length))),
          xD = this.heightMap.height,
          dD = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset);
        Yk(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, DD.startState.doc, this.heightOracle.setDoc(this.state.doc), UD), (this.heightMap.height != xD || Ek) && (DD.flags |= 2), dD ? (this.scrollAnchorPos = DD.changes.mapPos(dD.from, -1), this.scrollAnchorHeight = dD.top) : (this.scrollAnchorPos = -1, this.scrollAnchorHeight = xD);
        let uD = UD.length ? this.mapViewport(this.viewport, DD.changes) : this.viewport;
        (JD && (JD.range.head < uD.from || JD.range.head > uD.to) || !this.viewportIsAppropriate(uD)) && (uD = this.getViewport(0, JD));
        let pD = uD.from != this.viewport.from || uD.to != this.viewport.to;
        this.viewport = uD, DD.flags |= this.updateForViewport(), (pD || !DD.changes.empty || 2 & DD.flags) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, DD.changes))), DD.flags |= this.computeVisibleRanges(DD.changes), JD && (this.scrollTarget = JD), !this.mustEnforceCursorAssoc && (DD.selectionSet || DD.focusChanged) && DD.view.lineWrapping && DD.state.selection.main.empty && DD.state.selection.main.assoc && !DD.state.facet(RJ) && (this.mustEnforceCursorAssoc = !0)
      }
      measure() {
        let {
          view: DD
        } = this, JD = DD.contentDOM, FD = window.getComputedStyle(JD), sD = this.heightOracle, UD = FD.whiteSpace;
        this.defaultTextDirection = "rtl" == FD.direction ? pJ.RTL : pJ.LTR;
        let xD = this.heightOracle.mustRefreshForWrapping(UD) || "refresh" === this.mustMeasureContent,
          dD = JD.getBoundingClientRect(),
          uD = xD || this.mustMeasureContent || this.contentDOMHeight != dD.height;
        this.contentDOMHeight = dD.height, this.mustMeasureContent = !1;
        let pD = 0,
          zD = 0;
        if (dD.width && dD.height) {
          let {
            scaleX: DD,
            scaleY: FD
          } = wD(JD, dD);
          (DD > .005 && Math.abs(this.scaleX - DD) > .005 || FD > .005 && Math.abs(this.scaleY - FD) > .005) && (this.scaleX = DD, this.scaleY = FD, pD |= 16, xD = uD = !0)
        }
        let jD = (parseInt(FD.paddingTop) || 0) * this.scaleY,
          tD = (parseInt(FD.paddingBottom) || 0) * this.scaleY;
        this.paddingTop == jD && this.paddingBottom == tD || (this.paddingTop = jD, this.paddingBottom = tD, pD |= 18), this.editorWidth != DD.scrollDOM.clientWidth && (sD.lineWrapping && (uD = !0), this.editorWidth = DD.scrollDOM.clientWidth, pD |= 16);
        let eD = WD(this.view.contentDOM, !1).y;
        eD != this.scrollParent && (this.scrollParent = eD, this.scrollAnchorHeight = -1, this.scrollOffset = 0);
        let yD = this.getScrollOffset();
        this.scrollOffset != yD && (this.scrollAnchorHeight = -1, this.scrollOffset = yD), this.scrolledToBottom = UJ(this.scrollParent || DD.win);
        let hD = (this.printing ? Fs : Ds)(JD, this.paddingTop),
          rD = hD.top - this.pixelViewport.top,
          GD = hD.bottom - this.pixelViewport.bottom;
        this.pixelViewport = hD;
        let BD = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left;
        if (BD != this.inView && (this.inView = BD, BD && (uD = !0)), !this.inView && !this.scrollTarget && ! function(DD) {
            let JD = DD.getBoundingClientRect(),
              FD = DD.ownerDocument.defaultView || window;
            return JD.left < FD.innerWidth && JD.right > 0 && JD.top < FD.innerHeight && JD.bottom > 0
          }(DD.dom)) return 0;
        let LD = dD.width;
        if (this.contentDOMWidth == LD && this.editorHeight == DD.scrollDOM.clientHeight || (this.contentDOMWidth = dD.width, this.editorHeight = DD.scrollDOM.clientHeight, pD |= 16), uD) {
          let JD = DD.docView.measureVisibleLineHeights(this.viewport);
          if (sD.mustRefreshForHeights(JD) && (xD = !0), xD || sD.lineWrapping && Math.abs(LD - this.contentDOMWidth) > sD.charWidth) {
            let {
              lineHeight: FD,
              charWidth: kD,
              textHeight: dD
            } = DD.docView.measureTextSize();
            xD = FD > 0 && sD.refresh(UD, FD, kD, dD, Math.max(5, LD / kD), JD), xD && (DD.docView.minWidth = 0, pD |= 16)
          }
          rD > 0 && GD > 0 ? zD = Math.max(rD, GD) : rD < 0 && GD < 0 && (zD = Math.min(rD, GD)), Yk();
          for (let FD of this.viewports) {
            let UD = FD.from == this.viewport.from ? JD : DD.docView.measureVisibleLineHeights(FD);
            this.heightMap = (xD ? gk.empty().applyChanges(this.stateDeco, kD.I.empty, this.heightOracle, [new pF(0, 0, 0, DD.state.doc.length)]) : this.heightMap).updateHeight(sD, 0, xD, new Nk(FD.from, UD))
          }
          Ek && (pD |= 2)
        }
        let SD = !this.viewportIsAppropriate(this.viewport, zD) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
        return SD && (2 & pD && (pD |= this.updateScaler()), this.viewport = this.getViewport(zD, this.scrollTarget), pD |= this.updateForViewport()), (2 & pD || SD) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(xD ? [] : this.lineGaps, DD)), pD |= this.computeVisibleRanges(), this.mustEnforceCursorAssoc && (this.mustEnforceCursorAssoc = !1, DD.docView.enforceCursorAssoc()), pD
      }
      get visibleTop() {
        return this.scaler.fromDOM(this.pixelViewport.top)
      }
      get visibleBottom() {
        return this.scaler.fromDOM(this.pixelViewport.bottom)
      }
      getViewport(DD, JD) {
        let FD = .5 - Math.max(-.5, Math.min(.5, DD / 1e3 / 2)),
          kD = this.heightMap,
          sD = this.heightOracle,
          {
            visibleTop: UD,
            visibleBottom: xD
          } = this,
          dD = new xs(kD.lineAt(UD - 1e3 * FD, Rk.ByHeight, sD, 0, 0).from, kD.lineAt(xD + 1e3 * (1 - FD), Rk.ByHeight, sD, 0, 0).to);
        if (JD) {
          let {
            head: DD
          } = JD.range;
          if (DD < dD.from || DD > dD.to) {
            let FD, UD = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top),
              xD = kD.lineAt(DD, Rk.ByPos, sD, 0, 0);
            FD = "center" == JD.y ? (xD.top + xD.bottom) / 2 - UD / 2 : "start" == JD.y || "nearest" == JD.y && DD < dD.from ? xD.top : xD.bottom - UD, dD = new xs(kD.lineAt(FD - 500, Rk.ByHeight, sD, 0, 0).from, kD.lineAt(FD + UD + 500, Rk.ByHeight, sD, 0, 0).to)
          }
        }
        return dD
      }
      mapViewport(DD, JD) {
        let FD = JD.mapPos(DD.from, -1),
          kD = JD.mapPos(DD.to, 1);
        return new xs(this.heightMap.lineAt(FD, Rk.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(kD, Rk.ByPos, this.heightOracle, 0, 0).to)
      }
      viewportIsAppropriate(DD) {
        let {
          from: JD,
          to: FD
        } = DD, kD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!this.inView) return !0;
        let {
          top: sD
        } = this.heightMap.lineAt(JD, Rk.ByPos, this.heightOracle, 0, 0), {
          bottom: UD
        } = this.heightMap.lineAt(FD, Rk.ByPos, this.heightOracle, 0, 0), {
          visibleTop: xD,
          visibleBottom: dD
        } = this;
        return (0 == JD || sD <= xD - Math.max(10, Math.min(-kD, 250))) && (FD == this.state.doc.length || UD >= dD + Math.max(10, Math.min(kD, 250))) && sD > xD - 2e3 && UD < dD + 2e3
      }
      mapLineGaps(DD, JD) {
        if (!DD.length || JD.empty) return DD;
        let FD = [];
        for (let kD of DD) JD.touchesRange(kD.from, kD.to) || FD.push(new ks(JD.mapPos(kD.from), JD.mapPos(kD.to), kD.size, kD.displaySize));
        return FD
      }
      ensureLineGaps(DD, JD) {
        let FD = this.heightOracle.lineWrapping,
          sD = FD ? 1e4 : 2e3,
          UD = sD >> 1,
          xD = sD << 1;
        if (this.defaultTextDirection != pJ.LTR && !FD) return [];
        let dD = [],
          uD = (sD, xD, pD, zD) => {
            if (xD - sD < UD) return;
            let jD = this.state.selection.main,
              tD = [jD.from];
            jD.empty || tD.push(jD.to);
            for (let DD of tD)
              if (DD > sD && DD < xD) return uD(sD, DD - 10, pD, zD), void uD(DD + 10, xD, pD, zD);
            let eD = function(DD, JD) {
              for (let FD of DD)
                if (JD(FD)) return FD;
              return
            }(DD, (DD => DD.from >= pD.from && DD.to <= pD.to && Math.abs(DD.from - sD) < UD && Math.abs(DD.to - xD) < UD && !tD.some((JD => DD.from < JD && DD.to > JD))));
            if (!eD) {
              if (xD < pD.to && JD && FD && JD.tFD.some((DD => DD.from <= xD && DD.to >= xD))) {
                let DD = JD.moveToLineBoundary(kD.j.cursor(xD), !1, !0).head;
                DD > sD && (xD = DD)
              }
              let DD = this.gapSize(pD, sD, xD, zD);
              eD = new ks(sD, xD, DD, FD || DD < 2e6 ? DD : 2e6)
            }
            dD.push(eD)
          },
          pD = JD => {
            if (JD.length < xD || JD.type != TD.Text) return;
            let UD = function(DD, JD, FD) {
              let sD = [],
                UD = DD,
                xD = 0;
              kD.w.spans(FD, DD, JD, {
                span() {},
                point(DD, JD) {
                  DD > UD && (sD.push({
                    from: UD,
                    to: DD
                  }), xD += DD - UD), UD = JD
                }
              }, 20), UD < JD && (sD.push({
                from: UD,
                to: JD
              }), xD += JD - UD);
              return {
                total: xD,
                xt: sD
              }
            }(JD.from, JD.to, this.stateDeco);
            if (UD.total < xD) return;
            let dD, pD, zD = this.scrollTarget ? this.scrollTarget.range.head : null;
            if (FD) {
              let DD, FD, kD = sD / this.heightOracle.lineLength * this.heightOracle.lineHeight;
              if (null != zD) {
                let sD = us(UD, zD),
                  xD = ((this.visibleBottom - this.visibleTop) / 2 + kD) / JD.height;
                DD = sD - xD, FD = sD + xD
              } else DD = (this.visibleTop - JD.top - kD) / JD.height, FD = (this.visibleBottom - JD.top + kD) / JD.height;
              dD = ds(UD, DD), pD = ds(UD, FD)
            } else {
              let FD = UD.total * this.heightOracle.charWidth,
                kD = sD * this.heightOracle.charWidth,
                xD = 0;
              if (FD > 2e6)
                for (let sD of DD) sD.from >= JD.from && sD.from < JD.to && sD.size != sD.displaySize && sD.from * this.heightOracle.charWidth + xD < this.pixelViewport.left && (xD = sD.size - sD.displaySize);
              let uD, jD, tD = this.pixelViewport.left + xD,
                eD = this.pixelViewport.right + xD;
              if (null != zD) {
                let DD = us(UD, zD),
                  JD = ((eD - tD) / 2 + kD) / FD;
                uD = DD - JD, jD = DD + JD
              } else uD = (tD - kD) / FD, jD = (eD + kD) / FD;
              dD = ds(UD, uD), pD = ds(UD, jD)
            }
            dD > JD.from && uD(JD.from, dD, JD, UD), pD < JD.to && uD(pD, JD.to, JD, UD)
          };
        for (let kD of this.viewportLines) Array.isArray(kD.type) ? kD.type.forEach(pD) : pD(kD);
        return dD
      }
      gapSize(DD, JD, FD, kD) {
        let sD = us(kD, FD) - us(kD, JD);
        return this.heightOracle.lineWrapping ? DD.height * sD : kD.total * this.heightOracle.charWidth * sD
      }
      updateLineGaps(DD) {
        ks.same(DD, this.lineGaps) || (this.lineGaps = DD, this.lineGapDeco = iD.set(DD.map((DD => DD.draw(this, this.heightOracle.lineWrapping)))))
      }
      computeVisibleRanges(DD) {
        let JD = this.stateDeco;
        this.lineGaps.length && (JD = JD.concat(this.lineGapDeco));
        let FD = [];
        kD.w.spans(JD, this.viewport.from, this.viewport.to, {
          span(DD, JD) {
            FD.push({
              from: DD,
              to: JD
            })
          },
          point() {}
        }, 20);
        let sD = 0;
        if (FD.length != this.tFD.length) sD = 12;
        else
          for (let kD = 0; kD < FD.length && !(8 & sD); kD++) {
            let JD = this.tFD[kD],
              UD = FD[kD];
            JD.from == UD.from && JD.to == UD.to || (sD |= 4, DD && DD.mapPos(JD.from, -1) == UD.from && DD.mapPos(JD.to, 1) == UD.to || (sD |= 8))
          }
        return this.tFD = FD, sD
      }
      lineBlockAt(DD) {
        return DD >= this.viewport.from && DD <= this.viewport.to && this.viewportLines.find((JD => JD.from <= DD && JD.to >= DD)) || es(this.heightMap.lineAt(DD, Rk.ByPos, this.heightOracle, 0, 0), this.scaler)
      }
      lineBlockAtHeight(DD) {
        return DD >= this.viewportLines[0].top && DD <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((JD => JD.top <= DD && JD.bottom >= DD)) || es(this.heightMap.lineAt(this.scaler.fromDOM(DD), Rk.ByHeight, this.heightOracle, 0, 0), this.scaler)
      }
      getScrollOffset() {
        return (this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top) * this.scaleY
      }
      scrollAnchorAt(DD) {
        let JD = this.lineBlockAtHeight(DD + 8);
        return JD.from >= this.viewport.from || this.viewportLines[0].top - DD > 200 ? JD : this.viewportLines[0]
      }
      elementAtHeight(DD) {
        return es(this.heightMap.blockAt(this.scaler.fromDOM(DD), this.heightOracle, 0, 0), this.scaler)
      }
      get docHeight() {
        return this.scaler.toDOM(this.heightMap.height)
      }
      get contentHeight() {
        return this.docHeight + this.paddingTop + this.paddingBottom
      }
    }
    class xs {
      constructor(DD, JD) {
        this.from = DD, this.to = JD
      }
    }

    function ds(DD, JD) {
      let {
        total: FD,
        xt: kD
      } = DD;
      if (JD <= 0) return kD[0].from;
      if (JD >= 1) return kD[kD.length - 1].to;
      let sD = Math.floor(FD * JD);
      for (let UD = 0;; UD++) {
        let {
          from: DD,
          to: JD
        } = kD[UD], FD = JD - DD;
        if (sD <= FD) return DD + sD;
        sD -= FD
      }
    }

    function us(DD, JD) {
      let FD = 0;
      for (let {
          from: kD,
          to: sD
        }
        of DD.xt) {
        if (JD <= sD) {
          FD += JD - kD;
          break
        }
        FD += sD - kD
      }
      return FD / DD.total
    }
    const ps = {
      toDOM: DD => DD,
      fromDOM: DD => DD,
      scale: 1,
      eq(DD) {
        return DD == this
      }
    };

    function zs(DD) {
      let JD = DD.facet(DF).filter((DD => "function" != typeof DD)),
        FD = DD.facet(FF).filter((DD => "function" != typeof DD));
      return FD.length && JD.push(kD.w.join(FD)), JD
    }
    class ts {
      constructor(DD, JD, FD) {
        let kD = 0,
          sD = 0,
          UD = 0;
        this.viewports = FD.map((FD => {
          let {
            from: sD,
            to: UD
          } = FD, xD = JD.lineAt(sD, Rk.ByPos, DD, 0, 0).top, dD = JD.lineAt(UD, Rk.ByPos, DD, 0, 0).bottom;
          return kD += dD - xD, {
            from: sD,
            to: UD,
            top: xD,
            bottom: dD,
            domTop: 0,
            domBottom: 0
          }
        })), this.scale = (7e6 - kD) / (JD.height - kD);
        for (let xD of this.viewports) xD.domTop = UD + (xD.top - sD) * this.scale, UD = xD.domBottom = xD.domTop + (xD.bottom - xD.top), sD = xD.bottom
      }
      toDOM(DD) {
        for (let JD = 0, FD = 0, kD = 0;; JD++) {
          let sD = JD < this.viewports.length ? this.viewports[JD] : null;
          if (!sD || DD < sD.top) return kD + (DD - FD) * this.scale;
          if (DD <= sD.bottom) return sD.domTop + (DD - sD.top);
          FD = sD.bottom, kD = sD.domBottom
        }
      }
      fromDOM(DD) {
        for (let JD = 0, FD = 0, kD = 0;; JD++) {
          let sD = JD < this.viewports.length ? this.viewports[JD] : null;
          if (!sD || DD < sD.domTop) return FD + (DD - kD) / this.scale;
          if (DD <= sD.domBottom) return sD.top + (DD - sD.domTop);
          FD = sD.bottom, kD = sD.domBottom
        }
      }
      eq(DD) {
        return DD instanceof ts && (this.scale == DD.scale && this.viewports.length == DD.viewports.length && this.viewports.every(((JD, FD) => JD.from == DD.viewports[FD].from && JD.to == DD.viewports[FD].to)))
      }
    }

    function es(DD, JD) {
      if (1 == JD.scale) return DD;
      let FD = JD.toDOM(DD.top),
        kD = JD.toDOM(DD.bottom);
      return new ak(DD.from, DD.length, FD, kD - FD, Array.isArray(DD._content) ? DD._content.map((DD => es(DD, JD))) : DD._content)
    }
    const ys = kD.o.define({
        combine: DD => DD.join(" ")
      }),
      hs = kD.o.define({
        combine: DD => DD.indexOf(!0) > -1
      }),
      rs = sD.e.newName(),
      Gs = sD.e.newName(),
      Bs = sD.e.newName(),
      Ls = {
        "&light": "." + Gs,
        "&dark": "." + Bs
      };

    function Ss(DD, JD, FD) {
      return new sD.e(JD, {
        finish: JD => /&/.test(JD) ? JD.replace(/&\w*/, (JD => {
          if ("&" == JD) return DD;
          if (!FD || !FD[JD]) throw new RangeError(`Unsupported selector: ${JD}`);
          return FD[JD]
        })) : DD + " " + JD
      })
    }
    const fs = Ss("." + rs, {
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
      }, Ls),
      ns = {
        childList: !0,
        characterData: !0,
        subtree: !0,
        attributes: !0,
        characterDataOldValue: !0
      },
      qs = qD.ie && qD.ie_version <= 11;
    class Is {
      constructor(DD) {
        this.view = DD, this.active = !1, this.editContext = null, this.selectionRange = new AD, this.selectionChanged = !1, this.delayedFlush = -1, this.resizeTimeout = -1, this.queue = [], this.delayedAndroidKey = null, this.flushingAndroidKey = -1, this.lastChange = 0, this.scrollTargets = [], this.intersection = null, this.resizeScroll = null, this.intersecting = !1, this.gapIntersection = null, this.gaps = [], this.printQuery = null, this.parentCheck = -1, this.dom = DD.contentDOM, this.observer = new MutationObserver((JD => {
          for (let DD of JD) this.queue.push(DD);
          (qD.ie && qD.ie_version <= 11 || qD.ios && DD.composing) && JD.some((DD => "childList" == DD.type && DD.removedNodes.length || "characterData" == DD.type && DD.oldValue.length > DD.target.nodeValue.length)) ? this.flushSoon() : this.flush()
        })), !window.EditContext || !qD.android || !1 === DD.constructor.EDIT_CONTEXT || qD.chrome && qD.chrome_version < 126 || (this.editContext = new Zs(DD), DD.state.facet(lJ) && (DD.contentDOM.editContext = this.editContext.editContext)), qs && (this.onCharData = DD => {
          this.queue.push({
            target: DD.target,
            type: "characterData",
            oldValue: DD.prevValue
          }), this.flushSoon()
        }), this.onSelectionChange = this.onSelectionChange.bind(this), this.WG = this.WG.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), "function" == typeof ResizeObserver && (this.resizeScroll = new ResizeObserver((() => {
          var DD;
          (null === (DD = this.view.docView) || void 0 === DD ? void 0 : DD.lastUpdate) < Date.now() - 75 && this.WG()
        })), this.resizeScroll.observe(DD.scrollDOM)), this.addWindowListeners(this.win = DD.win), this.start(), "function" == typeof IntersectionObserver && (this.intersection = new IntersectionObserver((DD => {
          this.parentCheck < 0 && (this.parentCheck = setTimeout(this.listenForScroll.bind(this), 1e3)), DD.length > 0 && DD[DD.length - 1].intersectionRatio > 0 != this.intersecting && (this.intersecting = !this.intersecting, this.intersecting != this.view.inView && this.onScrollChanged(document.createEvent("Event")))
        }), {
          threshold: [0, .001]
        }), this.intersection.observe(this.dom), this.gapIntersection = new IntersectionObserver((DD => {
          DD.length > 0 && DD[DD.length - 1].intersectionRatio > 0 && this.onScrollChanged(document.createEvent("Event"))
        }), {})), this.listenForScroll(), this.readSelectionRange()
      }
      onScrollChanged(DD) {
        this.view.inputState.runHandlers("scroll", DD), this.intersecting && this.view.measure()
      }
      onScroll(DD) {
        this.intersecting && this.flush(!1), this.editContext && this.view.requestMeasure(this.editContext.measureReq), this.onScrollChanged(DD)
      }
      WG() {
        this.resizeTimeout < 0 && (this.resizeTimeout = setTimeout((() => {
          this.resizeTimeout = -1, this.view.requestMeasure()
        }), 50))
      }
      onPrint(DD) {
        ("change" != DD.type && DD.type || DD.matches) && (this.view.viewState.printing = !0, this.view.measure(), setTimeout((() => {
          this.view.viewState.printing = !1, this.view.requestMeasure()
        }), 500))
      }
      updateGaps(DD) {
        if (this.gapIntersection && (DD.length != this.gaps.length || this.gaps.some(((JD, FD) => JD != DD[FD])))) {
          this.gapIntersection.disconnect();
          for (let JD of DD) this.gapIntersection.observe(JD);
          this.gaps = DD
        }
      }
      onSelectionChange(DD) {
        let JD = this.selectionChanged;
        if (!this.readSelectionRange() || this.delayedAndroidKey) return;
        let {
          view: FD
        } = this, kD = this.selectionRange;
        if (FD.state.facet(lJ) ? FD.root.activeElement != this.dom : !HD(this.dom, kD)) return;
        let sD = kD.anchorNode && FD.docView.tile.nearest(kD.anchorNode);
        sD && sD.isWidget() && sD.widget.ignoreEvent(DD) ? JD || (this.selectionChanged = !1) : (qD.ie && qD.ie_version <= 11 || qD.android && qD.chrome) && !FD.state.selection.main.empty && kD.focusNode && gD(kD.focusNode, kD.focusOffset, kD.anchorNode, kD.anchorOffset) ? this.flushSoon() : this.flush(!1)
      }
      readSelectionRange() {
        let {
          view: DD
        } = this, JD = aD(DD.root);
        if (!JD) return !1;
        let FD = qD.safari && 11 == DD.root.nodeType && DD.root.activeElement == this.dom && function(DD, JD) {
          if (JD.getComposedRanges) {
            let FD = JD.getComposedRanges(DD.root)[0];
            if (FD) return Cs(DD, FD)
          }
          let FD = null;

          function kD(DD) {
            DD.preventDefault(), DD.stopImmediatePropagation(), FD = DD.getTargetRanges()[0]
          }
          return DD.contentDOM.addEventListener("beforeinput", kD, !0), DD.dom.ownerDocument.execCommand("indent"), DD.contentDOM.removeEventListener("beforeinput", kD, !0), FD ? Cs(DD, FD) : null
        }(this.view, JD) || JD;
        if (!FD || this.selectionRange.eq(FD)) return !1;
        let kD = HD(this.dom, FD);
        return kD && !this.selectionChanged && DD.inputState.lastFocusTime > Date.now() - 200 && DD.inputState.lastTouchTime < Date.now() - 300 && function(DD, JD) {
          let FD = JD.focusNode,
            kD = JD.focusOffset;
          if (!FD || JD.anchorNode != FD || JD.anchorOffset != kD) return !1;
          for (kD = Math.min(kD, OD(FD));;)
            if (kD) {
              if (1 != FD.nodeType) return !1;
              let DD = FD.childNodes[kD - 1];
              "false" == DD.contentEditable ? kD-- : (FD = DD, kD = OD(FD))
            } else {
              if (FD == DD) return !0;
              kD = vD(FD), FD = FD.parentNode
            }
        }(this.dom, FD) ? (this.view.inputState.lastFocusTime = 0, DD.docView.updateSelection(), !1) : (this.selectionRange.setRange(FD), kD && (this.selectionChanged = !0), !0)
      }
      setSelectionRange(DD, JD) {
        this.selectionRange.set(DD.node, DD.offset, JD.node, JD.offset), this.selectionChanged = !1
      }
      clearSelectionRange() {
        this.selectionRange.set(null, 0, null, 0)
      }
      listenForScroll() {
        this.parentCheck = -1;
        let DD = 0,
          JD = null;
        for (let FD = this.dom; FD;)
          if (1 == FD.nodeType) !JD && DD < this.scrollTargets.length && this.scrollTargets[DD] == FD ? DD++ : JD || (JD = this.scrollTargets.slice(0, DD)), JD && JD.push(FD), FD = FD.assignedSlot || FD.parentNode;
          else {
            if (11 != FD.nodeType) break;
            FD = FD.host
          } if (DD < this.scrollTargets.length && !JD && (JD = this.scrollTargets.slice(0, DD)), JD) {
          for (let DD of this.scrollTargets) DD.removeEventListener("scroll", this.onScroll);
          for (let DD of this.scrollTargets = JD) DD.addEventListener("scroll", this.onScroll)
        }
      }
      ignore(DD) {
        if (!this.active) return DD();
        try {
          return this.stop(), DD()
        } finally {
          this.start(), this.clear()
        }
      }
      start() {
        this.active || (this.observer.observe(this.dom, ns), qs && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.active = !0)
      }
      stop() {
        this.active && (this.active = !1, this.observer.disconnect(), qs && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData))
      }
      clear() {
        this.processRecords(), this.queue.length = 0, this.selectionChanged = !1
      }
      delayAndroidKey(DD, JD) {
        var FD;
        if (!this.delayedAndroidKey) {
          let DD = () => {
            let DD = this.delayedAndroidKey;
            if (DD) {
              this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = DD.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && DD.force && sJ(this.dom, DD.key, DD.keyCode)
            }
          };
          this.flushingAndroidKey = this.view.win.requestAnimationFrame(DD)
        }
        this.delayedAndroidKey && "Enter" != DD || (this.delayedAndroidKey = {
          key: DD,
          keyCode: JD,
          force: this.lastChange < Date.now() - 50 || !!(null === (FD = this.delayedAndroidKey) || void 0 === FD ? void 0 : FD.force)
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
        for (let DD of this.observer.takeRecords()) this.queue.push(DD);
        return this.queue
      }
      processRecords() {
        let DD = this.pendingRecords();
        DD.length && (this.queue = []);
        let JD = -1,
          FD = -1,
          kD = !1;
        for (let sD of DD) {
          let DD = this.readMutation(sD);
          DD && (DD.typeOver && (kD = !0), -1 == JD ? ({
            from: JD,
            to: FD
          } = DD) : (JD = Math.min(DD.from, JD), FD = Math.max(DD.to, FD)))
        }
        return {
          from: JD,
          to: FD,
          typeOver: kD
        }
      }
      readChange() {
        let {
          from: DD,
          to: JD,
          typeOver: FD
        } = this.processRecords(), kD = this.selectionChanged && HD(this.dom, this.selectionRange);
        if (DD < 0 && !kD) return null;
        DD > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
        let sD = new Fk(this.view, DD, JD, FD);
        return this.view.docView.domChanged = {
          newSel: sD.newSel ? sD.newSel.main : null
        }, sD
      }
      flush() {
        let DD = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.delayedFlush >= 0 || this.delayedAndroidKey) return !1;
        DD && this.readSelectionRange();
        let JD = this.readChange();
        if (!JD) return this.view.requestMeasure(), !1;
        let FD = this.view.state,
          kD = sk(this.view, JD);
        return this.view.state == FD && (JD.domChanged || JD.newSel && !dk(this.view.state.selection, JD.newSel.main)) && this.view.update([]), kD
      }
      readMutation(DD) {
        let JD = this.view.docView.tile.nearest(DD.target);
        if (!JD || JD.isWidget()) return null;
        if (JD.markDirty("attributes" == DD.type), "childList" == DD.type) {
          let FD = cs(JD, DD.previousSibling || DD.target.previousSibling, -1),
            kD = cs(JD, DD.nextSibling || DD.target.nextSibling, 1);
          return {
            from: FD ? JD.posAfter(FD) : JD.posAtStart,
            to: kD ? JD.posBefore(kD) : JD.posAtEnd,
            typeOver: !1
          }
        }
        return "characterData" == DD.type ? {
          from: JD.posAtStart,
          to: JD.posAtEnd,
          typeOver: DD.target.nodeValue == DD.oldValue
        } : null
      }
      setWindow(DD) {
        DD != this.win && (this.removeWindowListeners(this.win), this.win = DD, this.addWindowListeners(this.win))
      }
      addWindowListeners(DD) {
        DD.addEventListener("resize", this.WG), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : DD.addEventListener("beforeprint", this.onPrint), DD.addEventListener("scroll", this.onScroll), DD.document.addEventListener("selectionchange", this.onSelectionChange)
      }
      removeWindowListeners(DD) {
        DD.removeEventListener("scroll", this.onScroll), DD.removeEventListener("resize", this.WG), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : DD.removeEventListener("beforeprint", this.onPrint), DD.document.removeEventListener("selectionchange", this.onSelectionChange)
      }
      update(DD) {
        this.editContext && (this.editContext.update(DD), DD.startState.facet(lJ) != DD.state.facet(lJ) && (DD.view.contentDOM.editContext = DD.state.facet(lJ) ? this.editContext.editContext : null))
      }
      destroy() {
        var DD, JD, FD;
        this.stop(), null === (DD = this.intersection) || void 0 === DD || DD.disconnect(), null === (JD = this.gapIntersection) || void 0 === JD || JD.disconnect(), null === (FD = this.resizeScroll) || void 0 === FD || FD.disconnect();
        for (let kD of this.scrollTargets) kD.removeEventListener("scroll", this.onScroll);
        this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null, this.editContext.destroy())
      }
    }

    function cs(DD, JD, FD) {
      for (; JD;) {
        let kD = tF.get(JD);
        if (kD && kD.parent == DD) return kD;
        let sD = JD.parentNode;
        JD = sD != DD.dom ? sD : FD > 0 ? JD.nextSibling : JD.previousSibling
      }
      return null
    }

    function Cs(DD, JD) {
      let FD = JD.startContainer,
        kD = JD.startOffset,
        sD = JD.endContainer,
        UD = JD.endOffset,
        xD = DD.docView.domAtPos(DD.state.selection.main.anchor, 1);
      return gD(xD.node, xD.offset, sD, UD) && ([FD, kD, sD, UD] = [sD, UD, FD, kD]), {
        anchorNode: FD,
        anchorOffset: kD,
        focusNode: sD,
        focusOffset: UD
      }
    }
    class Zs {
      constructor(DD) {
        this.from = 0, this.to = 0, this.pendingContextChange = null, this.handlers = Object.create(null), this.composing = null, this.resetRange(DD.state);
        let JD = this.editContext = new window.EditContext({
          text: DD.state.doc.sliceString(this.from, this.to),
          selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, DD.state.selection.main.anchor))),
          selectionEnd: this.toContextPos(DD.state.selection.main.head)
        });
        this.handlers.textupdate = FD => {
          let sD = DD.state.selection.main,
            {
              anchor: UD,
              head: xD
            } = sD,
            dD = this.toEditorPos(FD.updateRangeStart),
            uD = this.toEditorPos(FD.updateRangeEnd);
          DD.inputState.composing >= 0 && !this.composing && (this.composing = {
            contextBase: FD.updateRangeStart,
            editorBase: dD,
            drifted: !1
          });
          let pD = uD - dD > FD.text.length;
          dD == this.from && UD < this.from ? dD = UD : uD == this.to && UD > this.to && (uD = UD);
          let zD = xk(DD.state.sliceDoc(dD, uD), FD.text, (pD ? sD.from : sD.to) - dD, pD ? "end" : null);
          if (!zD) {
            let JD = kD.j.single(this.toEditorPos(FD.selectionStart), this.toEditorPos(FD.selectionEnd));
            return void(dk(JD, sD) || DD.dispatch({
              selection: JD,
              userEvent: "select"
            }))
          }
          let jD = {
            from: zD.from + dD,
            to: zD.toA + dD,
            insert: kD.I.of(FD.text.slice(zD.from, zD.toB).split("\n"))
          };
          if ((qD.mac || qD.android) && jD.from == xD - 1 && /^\. ?$/.test(FD.text) && "off" == DD.contentDOM.getAttribute("autocorrect") && (jD = {
              from: dD,
              to: uD,
              insert: kD.I.of([FD.text.replace(".", " ")])
            }), this.pendingContextChange = jD, !DD.state.readOnly) {
            let JD = this.to - this.from + (jD.to - jD.from + jD.insert.length);
            Uk(DD, jD, kD.j.single(this.toEditorPos(FD.selectionStart, JD), this.toEditorPos(FD.selectionEnd, JD)))
          }
          this.pendingContextChange && (this.revertPending(DD.state), this.setSelection(DD.state)), jD.from < jD.to && !jD.insert.length && DD.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(JD.text.slice(Math.max(0, FD.updateRangeStart - 1), Math.min(JD.text.length, FD.updateRangeStart + 1))) && this.handlers.compositionend(FD)
        }, this.handlers.characterboundsupdate = FD => {
          let kD = [],
            sD = null;
          for (let JD = this.toEditorPos(FD.rangeStart), UD = this.toEditorPos(FD.rangeEnd); JD < UD; JD++) {
            let FD = DD.coordsForChar(JD);
            sD = FD && new DOMRect(FD.left, FD.top, FD.right - FD.left, FD.bottom - FD.top) || sD || new DOMRect, kD.push(sD)
          }
          JD.updateCharacterBounds(FD.rangeStart, kD)
        }, this.handlers.textformatupdate = JD => {
          let FD = [];
          for (let DD of JD.getTextFormats()) {
            let JD = DD.underlineStyle,
              kD = DD.underlineThickness;
            if (!/none/i.test(JD) && !/none/i.test(kD)) {
              let sD = this.toEditorPos(DD.rangeStart),
                UD = this.toEditorPos(DD.rangeEnd);
              if (sD < UD) {
                let DD = `text-decoration: underline ${/^[a-z]/.test(JD)?JD+" ":"Dashed"==JD?"dashed ":"Squiggle"==JD?"wavy ":""}${/thin/i.test(kD)?1:2}px`;
                FD.push(iD.mark({
                  attributes: {
                    style: DD
                  }
                }).range(sD, UD))
              }
            }
          }
          DD.dispatch({
            effects: vJ.of(iD.set(FD))
          })
        }, this.handlers.compositionstart = () => {
          DD.inputState.composing < 0 && (DD.inputState.composing = 0, DD.inputState.compositionFirstChange = !0)
        }, this.handlers.compositionend = () => {
          if (DD.inputState.composing = -1, DD.inputState.compositionFirstChange = null, this.composing) {
            let {
              drifted: JD
            } = this.composing;
            this.composing = null, JD && this.reset(DD.state)
          }
        };
        for (let FD in this.handlers) JD.addEventListener(FD, this.handlers[FD]);
        this.measureReq = {
          read: DD => {
            this.editContext.updateControlBounds(DD.contentDOM.getBoundingClientRect());
            let JD = aD(DD.root);
            JD && JD.rangeCount && this.editContext.updateSelectionBounds(JD.getRangeAt(0).getBoundingClientRect())
          }
        }
      }
      applyEdits(DD) {
        let JD = 0,
          FD = !1,
          kD = this.pendingContextChange;
        return DD.changes.iterChanges(((sD, UD, xD, dD, uD) => {
          if (FD) return;
          let pD = uD.length - (UD - sD);
          if (kD && UD >= kD.to) {
            if (kD.from == sD && kD.to == UD && kD.insert.eq(uD)) return kD = this.pendingContextChange = null, JD += pD, void(this.to += pD);
            kD = null, this.revertPending(DD.state)
          }
          if (sD += JD, (UD += JD) <= this.from) this.from += pD, this.to += pD;
          else if (sD < this.to) {
            if (sD < this.from || UD > this.to || this.to - this.from + uD.length > 3e4) return void(FD = !0);
            this.editContext.updateText(this.toContextPos(sD), this.toContextPos(UD), uD.toString()), this.to += pD
          }
          JD += pD
        })), kD && !FD && this.revertPending(DD.state), !FD
      }
      update(DD) {
        let JD = this.pendingContextChange,
          FD = DD.startState.selection.main;
        this.composing && (this.composing.drifted || !DD.changes.touchesRange(FD.from, FD.to) && DD.transactions.some((DD => !DD.isUserEvent("input.type") && DD.changes.touchesRange(this.from, this.to)))) ? (this.composing.drifted = !0, this.composing.editorBase = DD.changes.mapPos(this.composing.editorBase)) : this.applyEdits(DD) && this.rangeIsValid(DD.state) ? (DD.docChanged || DD.selectionSet || JD) && this.setSelection(DD.state) : (this.pendingContextChange = null, this.reset(DD.state)), (DD.geometryChanged || DD.docChanged || DD.selectionSet) && DD.view.requestMeasure(this.measureReq)
      }
      resetRange(DD) {
        let {
          head: JD
        } = DD.selection.main;
        this.from = Math.max(0, JD - 1e4), this.to = Math.min(DD.doc.length, JD + 1e4)
      }
      reset(DD) {
        this.resetRange(DD), this.editContext.updateText(0, this.editContext.text.length, DD.doc.sliceString(this.from, this.to)), this.setSelection(DD)
      }
      revertPending(DD) {
        let JD = this.pendingContextChange;
        this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(JD.from), this.toContextPos(JD.from + JD.insert.length), DD.doc.sliceString(JD.from, JD.to))
      }
      setSelection(DD) {
        let {
          main: JD
        } = DD.selection, FD = this.toContextPos(Math.max(this.from, Math.min(this.to, JD.anchor))), kD = this.toContextPos(JD.head);
        this.editContext.selectionStart == FD && this.editContext.selectionEnd == kD || this.editContext.updateSelection(FD, kD)
      }
      rangeIsValid(DD) {
        let {
          head: JD
        } = DD.selection.main;
        return !(this.from > 0 && JD - this.from < 500 || this.to < DD.doc.length && this.to - JD < 500 || this.to - this.from > 3e4)
      }
      toEditorPos(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.to - this.from;
        DD = Math.min(DD, JD);
        let FD = this.composing;
        return FD && FD.drifted ? FD.editorBase + (DD - FD.contextBase) : DD + this.from
      }
      toContextPos(DD) {
        let JD = this.composing;
        return JD && JD.drifted ? JD.contextBase + (DD - JD.editorBase) : DD - this.from
      }
      destroy() {
        for (let DD in this.handlers) this.editContext.removeEventListener(DD, this.handlers[DD])
      }
    }
    class Vs {
      get state() {
        return this.viewState.state
      }
      get viewport() {
        return this.viewState.viewport
      }
      get tFD() {
        return this.viewState.tFD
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
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var JD;
        this.plugins = [], this.pluginMap = new Map, this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.contentDOM = document.createElement("div"), this.scrollDOM = document.createElement("div"), this.scrollDOM.tabIndex = -1, this.scrollDOM.className = "cm-scroller", this.scrollDOM.appendChild(this.contentDOM), this.announceDOM = document.createElement("div"), this.announceDOM.className = "cm-announced", this.announceDOM.setAttribute("aria-live", "polite"), this.dom = document.createElement("div"), this.dom.appendChild(this.announceDOM), this.dom.appendChild(this.scrollDOM), DD.parent && DD.parent.appendChild(this.dom);
        let {
          dispatch: FD
        } = DD;
        this.dispatchTransactions = DD.dispatchTransactions || FD && (DD => DD.forEach((DD => FD(DD, this)))) || (DD => this.update(DD)), this.dispatch = this.dispatch.bind(this), this._root = DD.root || function(DD) {
          for (; DD;) {
            if (DD && (9 == DD.nodeType || 11 == DD.nodeType && DD.host)) return DD;
            DD = DD.assignedSlot || DD.parentNode
          }
          return null
        }(DD.parent) || document, this.viewState = new Us(this, DD.state || kD.l.create(DD)), DD.scrollTo && DD.scrollTo.is(gJ) && (this.viewState.scrollTarget = DD.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(QJ).map((DD => new wJ(DD)));
        for (let kD of this.plugins) kD.update(this);
        this.observer = new Is(this), this.inputState = new uk(this), this.inputState.ensureHandlers(this.plugins), this.docView = new YF(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), (null === (JD = document.fonts) || void 0 === JD ? void 0 : JD.ready) && document.fonts.ready.then((() => {
          this.viewState.mustMeasureContent = "refresh", this.requestMeasure()
        }))
      }
      dispatch() {
        for (var DD = arguments.length, JD = new Array(DD), FD = 0; FD < DD; FD++) JD[FD] = arguments[FD];
        let sD = 1 == JD.length && JD[0] instanceof kD.J ? JD : 1 == JD.length && Array.isArray(JD[0]) ? JD[0] : [this.state.update(...JD)];
        this.dispatchTransactions(sD, this)
      }
      update(DD) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.update are not allowed while an update is in progress");
        let JD, FD = !1,
          sD = !1,
          UD = this.state;
        for (let kD of DD) {
          if (kD.startState != UD) throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
          UD = kD.state
        }
        if (this.destroyed) return void(this.viewState.state = UD);
        let xD = this.hasFocus,
          dD = 0,
          uD = null;
        DD.some((DD => DD.annotation(bk))) ? (this.inputState.notifiedFocused = xD, dD = 1) : xD != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = xD, uD = Tk(UD, xD), uD || (dD = 1));
        let pD = this.observer.delayedAndroidKey,
          zD = null;
        if (pD ? (this.observer.clearDelayedAndroidKey(), zD = this.observer.readChange(), (zD && !this.state.doc.eq(UD.doc) || !this.state.selection.eq(UD.selection)) && (zD = null)) : this.observer.clear(), UD.facet(kD.l.phrases) != this.state.facet(kD.l.phrases)) return this.setState(UD);
        JD = zF.create(this, UD, DD), JD.flags |= dD;
        let jD = this.viewState.scrollTarget;
        try {
          this.updateState = 2;
          for (let JD of DD) {
            if (jD && (jD = jD.map(JD.changes)), JD.scrollIntoView) {
              let {
                main: DD
              } = JD.state.selection, {
                x: FD,
                y: sD
              } = this.state.facet(Vs.cursorScrollMargin);
              jD = new oJ(DD.empty ? DD : kD.j.cursor(DD.head, DD.head > DD.anchor ? -1 : 1), "nearest", "nearest", sD, FD)
            }
            for (let DD of JD.effects) DD.is(gJ) && (jD = DD.value.clip(this.state))
          }
          this.viewState.update(JD, jD), this.bidiCache = is.update(this.bidiCache, JD.changes), JD.empty || (this.updatePlugins(JD), this.inputState.update(JD)), FD = this.docView.update(JD), this.state.facet(uF) != this.styleModules && this.mountStyles(), sD = this.updateAttrs(), this.showAnnouncements(DD), this.docView.updateSelection(FD, DD.some((DD => DD.isUserEvent("select.pointer"))))
        } finally {
          this.updateState = 0
        }
        if (JD.startState.facet(ys) != JD.state.facet(ys) && (this.viewState.mustMeasureContent = !0), (FD || sD || jD || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), FD && this.docViewUpdate(), !JD.empty)
          for (let kD of this.state.facet(KJ)) try {
            kD(JD)
          } catch (tD) {
            PJ(this.state, tD, "update listener")
          }(uD || zD) && Promise.resolve().then((() => {
            uD && this.state == uD.startState && this.dispatch(uD), zD && !sk(this, zD) && pD.force && sJ(this.contentDOM, pD.key, pD.keyCode)
          }))
      }
      setState(DD) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
        if (this.destroyed) return void(this.viewState.state = DD);
        this.updateState = 2;
        let JD = this.hasFocus;
        try {
          for (let DD of this.plugins) DD.destroy(this);
          this.viewState = new Us(this, DD), this.plugins = DD.facet(QJ).map((DD => new wJ(DD))), this.pluginMap.clear();
          for (let DD of this.plugins) DD.update(this);
          this.docView.destroy(), this.docView = new YF(this), this.inputState.ensureHandlers(this.plugins), this.mountStyles(), this.updateAttrs(), this.bidiCache = []
        } finally {
          this.updateState = 0
        }
        JD && this.focus(), this.requestMeasure()
      }
      updatePlugins(DD) {
        let JD = DD.startState.facet(QJ),
          FD = DD.state.facet(QJ);
        if (JD != FD) {
          let kD = [];
          for (let sD of FD) {
            let FD = JD.indexOf(sD);
            if (FD < 0) kD.push(new wJ(sD));
            else {
              let JD = this.plugins[FD];
              JD.mustUpdate = DD, kD.push(JD)
            }
          }
          for (let JD of this.plugins) JD.mustUpdate != DD && JD.destroy(this);
          this.plugins = kD, this.pluginMap.clear()
        } else
          for (let kD of this.plugins) kD.mustUpdate = DD;
        for (let kD = 0; kD < this.plugins.length; kD++) this.plugins[kD].update(this);
        JD != FD && this.inputState.ensureHandlers(this.plugins)
      }
      docViewUpdate() {
        for (let JD of this.plugins) {
          let FD = JD.value;
          if (FD && FD.docViewUpdate) try {
            FD.docViewUpdate(this)
          } catch (DD) {
            PJ(this.state, DD, "doc view update listener")
          }
        }
      }
      measure() {
        let DD = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.destroyed) return;
        if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) return this.measureScheduled = -1, void this.requestMeasure();
        this.measureScheduled = 0, DD && this.observer.forceFlush();
        let JD = null,
          FD = this.viewState.scrollParent,
          kD = this.viewState.getScrollOffset(),
          {
            scrollAnchorPos: sD,
            scrollAnchorHeight: UD
          } = this.viewState;
        Math.abs(kD - this.viewState.scrollOffset) > 1 && (UD = -1), this.viewState.scrollAnchorHeight = -1;
        try {
          for (let DD = 0;; DD++) {
            if (UD < 0)
              if (UJ(FD || this.win)) sD = -1, UD = this.viewState.heightMap.height;
              else {
                let DD = this.viewState.scrollAnchorAt(kD);
                sD = DD.from, UD = DD.top
              } this.updateState = 1;
            let dD = this.viewState.measure();
            if (!dD && !this.measureRequests.length && null == this.viewState.scrollTarget) break;
            if (DD > 5) {
              console.warn(this.measureRequests.length ? "Measure loop restarted more than 5 times" : "Viewport failed to stabilize");
              break
            }
            let uD = [];
            4 & dD || ([this.measureRequests, uD] = [uD, this.measureRequests]);
            let pD = uD.map((DD => {
                try {
                  return DD.read(this)
                } catch (JD) {
                  return PJ(this.state, JD), Ts
                }
              })),
              zD = zF.create(this, this.state, []),
              jD = !1;
            zD.flags |= dD, JD ? JD.flags |= dD : JD = zD, this.updateState = 2, zD.empty || (this.updatePlugins(zD), this.inputState.update(zD), this.updateAttrs(), jD = this.docView.update(zD), jD && this.docViewUpdate());
            for (let DD = 0; DD < uD.length; DD++)
              if (pD[DD] != Ts) try {
                let JD = uD[DD];
                JD.write && JD.write(pD[DD], this)
              } catch (xD) {
                PJ(this.state, xD)
              }
            if (jD && this.docView.updateSelection(!0), !zD.viewportChanged && 0 == this.measureRequests.length) {
              if (this.viewState.editorHeight) {
                if (this.viewState.scrollTarget) {
                  this.docView.scrollIntoView(this.viewState.scrollTarget), this.viewState.scrollTarget = null, UD = -1;
                  continue
                } {
                  let DD = ((sD < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(sD).top) - UD) / this.scaleY;
                  if ((DD > 1 || DD < -1) && (FD == this.scrollDOM || this.hasFocus || Math.max(this.inputState.lastWheelEvent, this.inputState.lastTouchTime) > Date.now() - 100)) {
                    kD += DD, FD ? FD.scrollTop += DD : this.win.scrollBy(0, DD), UD = -1;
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
        if (JD && !JD.empty)
          for (let dD of this.state.facet(KJ)) dD(JD)
      }
      get themeClasses() {
        return rs + " " + (this.state.facet(hs) ? Bs : Gs) + " " + this.state.facet(ys)
      }
      updateAttrs() {
        let DD = ms(this, WJ, {
            class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
          }),
          JD = {
            spellcheck: "false",
            autocorrect: "off",
            autocapitalize: "off",
            writingsuggestions: "false",
            translate: "no",
            contenteditable: this.state.facet(lJ) ? "true" : "false",
            class: "cm-content",
            style: `${qD.tabSize}: ${this.state.tabSize}`,
            role: "textbox",
            "aria-multiline": "true"
          };
        this.state.readOnly && (JD["aria-readonly"] = "true"), ms(this, AJ, JD);
        let FD = this.observer.ignore((() => {
          let FD = ZD(this.contentDOM, this.contentAttrs, JD),
            kD = ZD(this.dom, this.editorAttrs, DD);
          return FD || kD
        }));
        return this.editorAttrs = DD, this.contentAttrs = JD, FD
      }
      showAnnouncements(DD) {
        let JD = !0;
        for (let FD of DD)
          for (let DD of FD.effects)
            if (DD.is(Vs.announce)) {
              JD && (this.announceDOM.textContent = ""), JD = !1, this.announceDOM.appendChild(document.createElement("div")).textContent = DD.value
            }
      }
      mountStyles() {
        this.styleModules = this.state.facet(uF);
        let DD = this.state.facet(Vs.cspNonce);
        sD.e.mount(this.root, this.styleModules.concat(fs).reverse(), DD ? {
          nonce: DD
        } : void 0)
      }
      readMeasured() {
        if (2 == this.updateState) throw new Error("Reading the editor layout isn't allowed during an update");
        0 == this.updateState && this.measureScheduled > -1 && this.measure(!1)
      }
      requestMeasure(DD) {
        if (this.measureScheduled < 0 && (this.measureScheduled = this.win.requestAnimationFrame((() => this.measure()))), DD) {
          if (this.measureRequests.indexOf(DD) > -1) return;
          if (null != DD.key)
            for (let JD = 0; JD < this.measureRequests.length; JD++)
              if (this.measureRequests[JD].key === DD.key) return void(this.measureRequests[JD] = DD);
          this.measureRequests.push(DD)
        }
      }
      plugin(DD) {
        let JD = this.pluginMap.get(DD);
        return (void 0 === JD || JD && JD.plugin != DD) && this.pluginMap.set(DD, JD = this.plugins.find((JD => JD.plugin == DD)) || null), JD && JD.update(this).value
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
      elementAtHeight(DD) {
        return this.readMeasured(), this.viewState.elementAtHeight(DD)
      }
      lineBlockAtHeight(DD) {
        return this.readMeasured(), this.viewState.lineBlockAtHeight(DD)
      }
      get viewportLineBlocks() {
        return this.viewState.viewportLines
      }
      lineBlockAt(DD) {
        return this.viewState.lineBlockAt(DD)
      }
      get contentHeight() {
        return this.viewState.contentHeight
      }
      moveByChar(DD, JD, FD) {
        return lF(this, DD, gF(this, DD, JD, FD))
      }
      moveByGroup(DD, JD) {
        return lF(this, DD, gF(this, DD, JD, (JD => function(DD, JD, FD) {
          let sD = DD.state.charCategorizer(JD),
            UD = sD(FD);
          return DD => {
            let JD = sD(DD);
            return UD == kD.i.Space && (UD = JD), UD == JD
          }
        }(this, DD.head, JD))))
      }
      visualLineSide(DD, JD) {
        let FD = this.bidiSpans(DD),
          sD = this.textDirectionAt(DD.from),
          UD = FD[JD ? FD.length - 1 : 0];
        return kD.j.cursor(UD.side(JD, sD) + DD.from, UD.forward(!JD, sD) ? 1 : -1)
      }
      moveToLineBoundary(DD, JD) {
        return function(DD, JD, FD, sD) {
          let UD = oF(DD, JD.head, JD.assoc || -1),
            xD = sD && UD.type == TD.Text && (DD.lineWrapping || UD.widgetLineBreaks) ? DD.coordsAtPos(JD.assoc < 0 && JD.head > UD.from ? JD.head - 1 : JD.head) : null;
          if (xD) {
            let JD = DD.dom.getBoundingClientRect(),
              sD = DD.textDirectionAt(UD.from),
              dD = DD.posAtCoords({
                x: FD == (sD == pJ.LTR) ? JD.right - 1 : JD.left + 1,
                y: (xD.top + xD.bottom) / 2
              });
            if (null != dD) return kD.j.cursor(dD, FD ? -1 : 1)
          }
          return kD.j.cursor(FD ? UD.to : UD.from, FD ? -1 : 1)
        }(this, DD, JD, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2])
      }
      moveVertically(DD, JD, FD) {
        return lF(this, DD, function(DD, JD, FD, sD) {
          let UD = JD.head,
            xD = FD ? 1 : -1;
          if (UD == (FD ? DD.state.doc.length : 0)) return kD.j.cursor(UD, JD.assoc);
          let dD, uD = JD.goalColumn,
            pD = DD.contentDOM.getBoundingClientRect(),
            zD = DD.coordsAtPos(UD, JD.assoc || ((JD.empty ? FD : JD.head == JD.from) ? 1 : -1)),
            jD = DD.documentTop;
          if (zD) null == uD && (uD = zD.left - pD.left), dD = xD < 0 ? zD.top : zD.bottom;
          else {
            let JD = DD.viewState.lineBlockAt(UD);
            null == uD && (uD = Math.min(pD.right - pD.left, DD.defaultCharacterWidth * (UD - JD.from))), dD = (xD < 0 ? JD.top : JD.bottom) + jD
          }
          let tD = pD.left + uD,
            eD = DD.viewState.heightOracle.textHeight >> 1,
            yD = null !== sD && void 0 !== sD ? sD : eD;
          for (let hD = 0;; hD += eD) {
            let JD = dD + (yD + hD) * xD,
              sD = QF(DD, {
                x: tD,
                y: JD
              }, !1, xD);
            if (FD ? JD > pD.bottom : JD < pD.top) return kD.j.cursor(sD.pos, sD.assoc);
            let UD = DD.coordsAtPos(sD.pos, sD.assoc),
              zD = UD ? (UD.top + UD.bottom) / 2 : 0;
            if (!UD || (FD ? zD > dD : zD < dD)) return kD.j.cursor(sD.pos, sD.assoc, void 0, uD)
          }
        }(this, DD, JD, FD))
      }
      domAtPos(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return this.docView.domAtPos(DD, JD)
      }
      posAtDOM(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.docView.posFromDOM(DD, JD)
      }
      posAtCoords(DD) {
        let JD = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this.readMeasured();
        let FD = QF(this, DD, JD);
        return FD && FD.pos
      }
      posAndSideAtCoords(DD) {
        let JD = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return this.readMeasured(), QF(this, DD, JD)
      }
      coordsAtPos(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.readMeasured();
        let FD = this.docView.coordsAt(DD, JD);
        if (!FD || FD.left == FD.right) return FD;
        let kD = this.state.doc.lineAt(DD),
          sD = this.bidiSpans(kD);
        return QD(FD, sD[LJ.find(sD, DD - kD.from, -1, JD)].dir == pJ.LTR == JD > 0)
      }
      coordsForChar(DD) {
        return this.readMeasured(), this.docView.coordsForChar(DD)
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
      textDirectionAt(DD) {
        return !this.state.facet(aJ) || DD < this.viewport.from || DD > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(DD))
      }
      get lineWrapping() {
        return this.viewState.heightOracle.lineWrapping
      }
      bidiSpans(DD) {
        if (DD.length > bs) return cJ(DD.length);
        let JD, FD = this.textDirectionAt(DD.from);
        for (let sD of this.bidiCache)
          if (sD.from == DD.from && sD.dir == FD && (sD.fresh || SJ(sD.isolates, JD = UF(this, DD)))) return sD.order;
        JD || (JD = UF(this, DD));
        let kD = IJ(DD.text, FD, JD);
        return this.bidiCache.push(new is(DD.from, DD.to, FD, JD, !0, kD)), kD
      }
      get hasFocus() {
        var DD;
        return (this.dom.ownerDocument.hasFocus() || qD.safari && (null === (DD = this.inputState) || void 0 === DD ? void 0 : DD.lastContextMenu) > Date.now() - 3e4) && this.root.activeElement == this.contentDOM
      }
      focus() {
        this.observer.ignore((() => {
          FJ(this.contentDOM), this.docView.updateSelection()
        }))
      }
      setRoot(DD) {
        this._root != DD && (this._root = DD, this.observer.setWindow((9 == DD.nodeType ? DD : DD.ownerDocument).defaultView || window), this.mountStyles())
      }
      destroy() {
        this.root.activeElement == this.contentDOM && this.contentDOM.blur();
        for (let DD of this.plugins) DD.destroy(this);
        this.plugins = [], this.inputState.destroy(), this.docView.destroy(), this.dom.remove(), this.observer.destroy(), this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.destroyed = !0
      }
      static scrollIntoView(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var FD, sD, UD, xD;
        return gJ.of(new oJ("number" == typeof DD ? kD.j.cursor(DD) : DD, null !== (FD = JD.y) && void 0 !== FD ? FD : "nearest", null !== (sD = JD.x) && void 0 !== sD ? sD : "nearest", null !== (UD = JD.yMargin) && void 0 !== UD ? UD : 5, null !== (xD = JD.xMargin) && void 0 !== xD ? xD : 5))
      }
      scrollSnapshot() {
        let {
          scrollTop: DD,
          scrollLeft: JD
        } = this.scrollDOM, FD = this.viewState.scrollAnchorAt(DD);
        return gJ.of(new oJ(kD.j.cursor(FD.from), "start", "start", FD.top - DD, JD, !0))
      }
      setTabFocusMode(DD) {
        null == DD ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : "boolean" == typeof DD ? this.inputState.tabFocusMode = DD ? 0 : -1 : 0 != this.inputState.tabFocusMode && (this.inputState.tabFocusMode = Date.now() + DD)
      }
      static domEventHandlers(DD) {
        return XJ.define((() => ({})), {
          eventHandlers: DD
        })
      }
      static domEventObservers(DD) {
        return XJ.define((() => ({})), {
          eventObservers: DD
        })
      }
      static theme(DD, JD) {
        let FD = sD.e.newName(),
          kD = [ys.of(FD), uF.of(Ss(`.${FD}`, DD))];
        return JD && JD.dark && kD.push(hs.of(!0)), kD
      }
      static baseTheme(DD) {
        return kD.s.lowest(uF.of(Ss("." + rs, DD, Ls)))
      }
      static findFromDOM(DD) {
        var JD;
        let FD = DD.querySelector(".cm-content"),
          kD = FD && tF.get(FD) || tF.get(DD);
        return (null === (JD = null === kD || void 0 === kD ? void 0 : kD.root) || void 0 === JD ? void 0 : JD.view) || null
      }
    }
    Vs.styleModule = uF, Vs.inputHandler = EJ, Vs.clipboardInputFilter = MJ, Vs.clipboardOutputFilter = NJ, Vs.scrollHandler = HJ, Vs.focusChangeEffect = YJ, Vs.perLineTextDirection = aJ, Vs.exceptionSink = mJ, Vs.updateListener = KJ, Vs.editable = lJ, Vs.mouseSelectionStyle = iJ, Vs.dragMovesSelection = TJ, Vs.clickAddsSelectionRange = bJ, Vs.wD = DF, Vs.blockWrappers = JF, Vs.outerDecorations = FF, Vs.atomicRanges = kF, Vs.bidiIsolatedRanges = sF, Vs.cursorScrollMargin = kD.o.define({
      combine: DD => {
        let JD = 5,
          FD = 5;
        for (let kD of DD) "number" == typeof kD ? JD = FD = kD : ({
          x: JD,
          y: FD
        } = kD);
        return {
          x: JD,
          y: FD
        }
      }
    }), Vs.scrollMargins = xF, Vs.darkTheme = hs, Vs.cspNonce = kD.o.define({
      combine: DD => DD.length ? DD[0] : ""
    }), Vs.contentAttributes = AJ, Vs.editorAttributes = WJ, Vs.lineWrapping = Vs.contentAttributes.of({
      class: "cm-lineWrapping"
    }), Vs.announce = kD.C.define();
    const bs = 4096,
      Ts = {};
    class is {
      constructor(DD, JD, FD, kD, sD, UD) {
        this.from = DD, this.to = JD, this.dir = FD, this.isolates = kD, this.fresh = sD, this.order = UD
      }
      static update(DD, JD) {
        if (JD.empty && !DD.some((DD => DD.fresh))) return DD;
        let FD = [],
          kD = DD.length ? DD[DD.length - 1].dir : pJ.LTR;
        for (let sD = Math.max(0, DD.length - 10); sD < DD.length; sD++) {
          let UD = DD[sD];
          UD.dir != kD || JD.touchesRange(UD.from, UD.to) || FD.push(new is(JD.mapPos(UD.from, 1), JD.mapPos(UD.to, -1), UD.dir, UD.isolates, !1, UD.order))
        }
        return FD
      }
    }

    function ms(DD, JD, FD) {
      for (let kD = DD.state.facet(JD), sD = kD.length - 1; sD >= 0; sD--) {
        let JD = kD[sD],
          UD = "function" == typeof JD ? JD(DD) : JD;
        UD && ID(UD, FD)
      }
      return FD
    }
    const Ks = qD.mac ? "mac" : qD.windows ? "win" : qD.linux ? "linux" : "key";

    function Es(DD, JD, FD) {
      return JD.altKey && (DD = "Alt-" + DD), JD.ctrlKey && (DD = "Ctrl-" + DD), JD.metaKey && (DD = "Meta-" + DD), !1 !== FD && JD.shiftKey && (DD = "Shift-" + DD), DD
    }
    const Ys = kD.s.default(Vs.domEventHandlers({
        keydown: (DD, JD) => vs(as(JD.state), DD, JD, "editor")
      })),
      Ms = kD.o.define({
        enables: Ys
      }),
      Ns = new WeakMap;

    function as(DD) {
      let JD = DD.facet(Ms),
        FD = Ns.get(JD);
      return FD || Ns.set(JD, FD = function(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ks,
          FD = Object.create(null),
          kD = Object.create(null),
          sD = (DD, JD) => {
            let FD = kD[DD];
            if (null == FD) kD[DD] = JD;
            else if (FD != JD) throw new Error("Key binding " + DD + " is used both as a regular binding and as a multi-stroke prefix")
          },
          UD = (DD, kD, UD, xD, dD) => {
            var uD, pD;
            let zD = FD[DD] || (FD[DD] = Object.create(null)),
              jD = kD.split(/ (?!$)/).map((DD => function(DD, JD) {
                const FD = DD.split(/-(?!$)/);
                let kD, sD, UD, xD, dD = FD[FD.length - 1];
                "Space" == dD && (dD = " ");
                for (let uD = 0; uD < FD.length - 1; ++uD) {
                  const DD = FD[uD];
                  if (/^(cmd|meta|m)$/i.test(DD)) xD = !0;
                  else if (/^a(lt)?$/i.test(DD)) kD = !0;
                  else if (/^(c|ctrl|control)$/i.test(DD)) sD = !0;
                  else if (/^s(hift)?$/i.test(DD)) UD = !0;
                  else {
                    if (!/^mod$/i.test(DD)) throw new Error("Unrecognized modifier name: " + DD);
                    "mac" == JD ? xD = !0 : sD = !0
                  }
                }
                return kD && (dD = "Alt-" + dD), sD && (dD = "Ctrl-" + dD), xD && (dD = "Meta-" + dD), UD && (dD = "Shift-" + dD), dD
              }(DD, JD)));
            for (let JD = 1; JD < jD.length; JD++) {
              let FD = jD.slice(0, JD).join(" ");
              sD(FD, !0), zD[FD] || (zD[FD] = {
                preventDefault: !0,
                stopPropagation: !1,
                run: [JD => {
                  let kD = Hs = {
                    view: JD,
                    prefix: FD,
                    scope: DD
                  };
                  return setTimeout((() => {
                    Hs == kD && (Hs = null)
                  }), os), !0
                }]
              })
            }
            let tD = jD.join(" ");
            sD(tD, !1);
            let eD = zD[tD] || (zD[tD] = {
              preventDefault: !1,
              stopPropagation: !1,
              run: (null === (pD = null === (uD = zD._any) || void 0 === uD ? void 0 : uD.run) || void 0 === pD ? void 0 : pD.slice()) || []
            });
            UD && eD.run.push(UD), xD && (eD.preventDefault = !0), dD && (eD.stopPropagation = !0)
          };
        for (let xD of DD) {
          let DD = xD.scope ? xD.scope.split(" ") : ["editor"];
          if (xD.any)
            for (let JD of DD) {
              let DD = FD[JD] || (FD[JD] = Object.create(null));
              DD._any || (DD._any = {
                preventDefault: !1,
                stopPropagation: !1,
                run: []
              });
              let {
                any: kD
              } = xD;
              for (let JD in DD) DD[JD].run.push((DD => kD(DD, gs)))
            }
          let kD = xD[JD] || xD.key;
          if (kD)
            for (let JD of DD) UD(JD, kD, xD.run, xD.preventDefault, xD.stopPropagation), xD.shift && UD(JD, "Shift-" + kD, xD.shift, xD.preventDefault, xD.stopPropagation)
        }
        return FD
      }(JD.reduce(((DD, JD) => DD.concat(JD)), []))), FD
    }

    function Rs(DD, JD, FD) {
      return vs(as(DD.state), JD, DD, FD)
    }
    let Hs = null;
    const os = 4e3;
    let gs = null;

    function vs(DD, JD, FD, sD) {
      gs = JD;
      let pD = function(DD) {
          var JD = !(dD && DD.metaKey && DD.shiftKey && !DD.ctrlKey && !DD.altKey || uD && DD.shiftKey && DD.key && 1 == DD.key.length || "Unidentified" == DD.key) && DD.key || (DD.shiftKey ? xD : UD)[DD.keyCode] || DD.key || "Unidentified";
          return "Esc" == JD && (JD = "Escape"), "Del" == JD && (JD = "Delete"), "Left" == JD && (JD = "ArrowLeft"), "Up" == JD && (JD = "ArrowUp"), "Right" == JD && (JD = "ArrowRight"), "Down" == JD && (JD = "ArrowDown"), JD
        }(JD),
        zD = (0, kD.M)(pD, 0),
        jD = (0, kD.O)(zD) == pD.length && " " != pD,
        tD = "",
        eD = !1,
        yD = !1,
        hD = !1;
      Hs && Hs.view == FD && Hs.scope == sD && (tD = Hs.prefix + " ", ek.indexOf(JD.keyCode) < 0 && (yD = !0, Hs = null));
      let rD, GD, BD = new Set,
        LD = DD => {
          if (DD) {
            for (let JD of DD.run)
              if (!BD.has(JD) && (BD.add(JD), JD(FD))) return DD.stopPropagation && (hD = !0), !0;
            DD.preventDefault && (DD.stopPropagation && (hD = !0), yD = !0)
          }
          return !1
        },
        SD = DD[sD];
      return SD && (LD(SD[tD + Es(pD, JD, !jD)]) ? eD = !0 : !jD || !(JD.altKey || JD.metaKey || JD.ctrlKey) || qD.windows && JD.ctrlKey && JD.altKey || qD.mac && JD.altKey && !JD.ctrlKey && !JD.metaKey || !(rD = UD[JD.keyCode]) || rD == pD ? jD && JD.shiftKey && LD(SD[tD + Es(pD, JD, !0)]) && (eD = !0) : (LD(SD[tD + Es(rD, JD, !0)]) || JD.shiftKey && (GD = xD[JD.keyCode]) != pD && GD != rD && LD(SD[tD + Es(GD, JD, !1)])) && (eD = !0), !eD && LD(SD._any) && (eD = !0)), yD && (eD = !0), eD && hD && JD.stopPropagation(), gs = null, eD
    }
    class Ps {
      constructor(DD, JD, FD, kD, sD) {
        this.className = DD, this.left = JD, this.top = FD, this.width = kD, this.height = sD
      }
      draw() {
        let DD = document.createElement("div");
        return DD.className = this.className, this.adjust(DD), DD
      }
      update(DD, JD) {
        return JD.className == this.className && (this.adjust(DD), !0)
      }
      adjust(DD) {
        DD.style.left = this.left + "px", DD.style.top = this.top + "px", null != this.width && (DD.style.width = this.width + "px"), DD.style.height = this.height + "px"
      }
      eq(DD) {
        return this.left == DD.left && this.top == DD.top && this.width == DD.width && this.height == DD.height && this.className == DD.className
      }
      static forRange(DD, JD, FD) {
        if (FD.empty) {
          let kD = DD.coordsAtPos(FD.head, FD.assoc || 1);
          if (!kD) return [];
          let sD = ls(DD);
          return [new Ps(JD, kD.left - sD.left, kD.top - sD.top, null, kD.bottom - kD.top)]
        }
        return function(DD, JD, FD) {
          if (FD.to <= DD.viewport.from || FD.from >= DD.viewport.to) return [];
          let kD = Math.max(FD.from, DD.viewport.from),
            sD = Math.min(FD.to, DD.viewport.to),
            UD = DD.textDirection == pJ.LTR,
            xD = DD.contentDOM,
            dD = xD.getBoundingClientRect(),
            uD = ls(DD),
            pD = xD.querySelector(".cm-line"),
            zD = pD && window.getComputedStyle(pD),
            jD = dD.left + (zD ? parseInt(zD.paddingLeft) + Math.min(0, parseInt(zD.textIndent)) : 0),
            tD = dD.right - (zD ? parseInt(zD.paddingRight) : 0),
            eD = oF(DD, kD, 1),
            yD = oF(DD, sD, -1),
            hD = eD.type == TD.Text ? eD : null,
            rD = yD.type == TD.Text ? yD : null;
          hD && (DD.lineWrapping || eD.widgetLineBreaks) && (hD = Os(DD, kD, 1, hD));
          rD && (DD.lineWrapping || yD.widgetLineBreaks) && (rD = Os(DD, sD, -1, rD));
          if (hD && rD && hD.from == rD.from && hD.to == rD.to) return BD(LD(FD.from, FD.to, hD));
          {
            let JD = hD ? LD(FD.from, null, hD) : SD(eD, !1),
              kD = rD ? LD(null, FD.to, rD) : SD(yD, !0),
              sD = [];
            return (hD || eD).to < (rD || yD).from - (hD && rD ? 1 : 0) || eD.widgetLineBreaks > 1 && JD.bottom + DD.defaultLineHeight / 2 < kD.top ? sD.push(GD(jD, JD.bottom, tD, kD.top)) : JD.bottom < kD.top && DD.elementAtHeight((JD.bottom + kD.top) / 2).type == TD.Text && (JD.bottom = kD.top = (JD.bottom + kD.top) / 2), BD(JD).concat(sD).concat(BD(kD))
          }

          function GD(DD, FD, kD, sD) {
            return new Ps(JD, DD - uD.left, FD - uD.top, Math.max(0, kD - DD), sD - FD)
          }

          function BD(DD) {
            let {
              top: JD,
              bottom: FD,
              horizontal: kD
            } = DD, sD = [];
            for (let UD = 0; UD < kD.length; UD += 2) sD.push(GD(kD[UD], JD, kD[UD + 1], FD));
            return sD
          }

          function LD(JD, FD, kD) {
            let sD = 1e9,
              xD = -1e9,
              dD = [];

            function uD(JD, FD, uD, pD, zD) {
              let eD = DD.coordsAtPos(JD, JD == kD.to ? -2 : 2),
                yD = DD.coordsAtPos(uD, uD == kD.from ? 2 : -2);
              eD && yD && (sD = Math.min(eD.top, yD.top, sD), xD = Math.max(eD.bottom, yD.bottom, xD), zD == pJ.LTR ? dD.push(UD && FD ? jD : eD.left, UD && pD ? tD : yD.right) : dD.push(!UD && pD ? jD : yD.left, !UD && FD ? tD : eD.right))
            }
            let pD = null !== JD && void 0 !== JD ? JD : kD.from,
              zD = null !== FD && void 0 !== FD ? FD : kD.to;
            for (let UD of DD.tFD)
              if (UD.to > pD && UD.from < zD)
                for (let kD = Math.max(UD.from, pD), sD = Math.min(UD.to, zD);;) {
                  let UD = DD.state.doc.lineAt(kD);
                  for (let xD of DD.bidiSpans(UD)) {
                    let DD = xD.from + UD.from,
                      dD = xD.to + UD.from;
                    if (DD >= sD) break;
                    dD > kD && uD(Math.max(DD, kD), null == JD && DD <= pD, Math.min(dD, sD), null == FD && dD >= zD, xD.dir)
                  }
                  if (kD = UD.to + 1, kD >= sD) break
                }
            return 0 == dD.length && uD(pD, null == JD, zD, null == FD, DD.textDirection), {
              top: sD,
              bottom: xD,
              horizontal: dD
            }
          }

          function SD(DD, JD) {
            let FD = dD.top + (JD ? DD.top : DD.bottom);
            return {
              top: FD,
              bottom: FD,
              horizontal: []
            }
          }
        }(DD, JD, FD)
      }
    }

    function ls(DD) {
      let JD = DD.scrollDOM.getBoundingClientRect();
      return {
        left: (DD.textDirection == pJ.LTR ? JD.left : JD.right - DD.scrollDOM.clientWidth * DD.scaleX) - DD.scrollDOM.scrollLeft * DD.scaleX,
        top: JD.top - DD.scrollDOM.scrollTop * DD.scaleY
      }
    }

    function Os(DD, JD, FD, kD) {
      let sD = DD.coordsAtPos(JD, 2 * FD);
      if (!sD) return kD;
      let UD = DD.dom.getBoundingClientRect(),
        xD = (sD.top + sD.bottom) / 2,
        dD = DD.posAtCoords({
          x: UD.left + 1,
          y: xD
        }),
        uD = DD.posAtCoords({
          x: UD.right - 1,
          y: xD
        });
      return null == dD || null == uD ? kD : {
        from: Math.max(kD.from, Math.min(dD, uD)),
        to: Math.min(kD.to, Math.max(dD, uD))
      }
    }
    class Qs {
      constructor(DD, JD) {
        this.view = DD, this.layer = JD, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
          read: this.measure.bind(this),
          write: this.draw.bind(this)
        }, this.dom = DD.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), JD.above && this.dom.classList.add("cm-layer-above"), JD.class && this.dom.classList.add(JD.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this.setOrder(DD.state), DD.requestMeasure(this.measureReq), JD.mount && JD.mount(this.dom, DD)
      }
      update(DD) {
        DD.startState.facet(Xs) != DD.state.facet(Xs) && this.setOrder(DD.state), (this.layer.update(DD, this.dom) || DD.geometryChanged) && (this.scale(), DD.view.requestMeasure(this.measureReq))
      }
      docViewUpdate(DD) {
        !1 !== this.layer.updateOnDocViewUpdate && DD.requestMeasure(this.measureReq)
      }
      setOrder(DD) {
        let JD = 0,
          FD = DD.facet(Xs);
        for (; JD < FD.length && FD[JD] != this.layer;) JD++;
        this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - JD)
      }
      measure() {
        return this.layer.markers(this.view)
      }
      scale() {
        let {
          scaleX: DD,
          scaleY: JD
        } = this.view;
        DD == this.scaleX && JD == this.scaleY || (this.scaleX = DD, this.scaleY = JD, this.dom.style.transform = `scale(${1/DD}, ${1/JD})`)
      }
      draw(DD) {
        if (DD.length != this.drawn.length || DD.some(((DD, JD) => {
            return FD = DD, kD = this.drawn[JD], !(FD.constructor == kD.constructor && FD.eq(kD));
            var FD, kD
          }))) {
          let JD = this.dom.firstChild,
            FD = 0;
          for (let kD of DD) kD.update && JD && kD.constructor && this.drawn[FD].constructor && kD.update(JD, this.drawn[FD]) ? (JD = JD.nextSibling, FD++) : this.dom.insertBefore(kD.draw(), JD);
          for (; JD;) {
            let DD = JD.nextSibling;
            JD.remove(), JD = DD
          }
          this.drawn = DD, qD.webkit && (this.dom.style.display = this.dom.firstChild ? "" : "none")
        }
      }
      destroy() {
        this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove()
      }
    }
    const Xs = kD.o.define();

    function ws(DD) {
      return [XJ.define((JD => new Qs(JD, DD))), Xs.of(DD)]
    }
    const Ws = kD.o.define({
      combine: DD => (0, kD.P)(DD, {
        cursorBlinkRate: 1200,
        drawRangeCursor: !0,
        iosSelectionHandles: !0
      }, {
        cursorBlinkRate: (DD, JD) => Math.min(DD, JD),
        drawRangeCursor: (DD, JD) => DD || JD
      })
    });

    function As() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Ws.of(DD), JU, kU, sU, RJ.of(!0)]
    }

    function DU(DD) {
      return DD.startState.facet(Ws) != DD.state.facet(Ws)
    }
    const JU = ws({
      above: !0,
      markers(DD) {
        let {
          state: JD
        } = DD, FD = JD.facet(Ws), sD = [];
        for (let UD of JD.selection.xt) {
          let xD = UD == JD.selection.main;
          if (UD.empty || FD.drawRangeCursor && !(xD && qD.ios && FD.iosSelectionHandles)) {
            let JD = xD ? "cm-cursor cm-cursor-primary" : "cm-cursor cm-cursor-secondary",
              FD = UD.empty ? UD : kD.j.cursor(UD.head, UD.assoc);
            for (let kD of Ps.forRange(DD, JD, FD)) sD.push(kD)
          }
        }
        return sD
      },
      update(DD, JD) {
        DD.transactions.some((DD => DD.selection)) && (JD.style.animationName = "cm-blink" == JD.style.animationName ? "cm-blink2" : "cm-blink");
        let FD = DU(DD);
        return FD && FU(DD.state, JD), DD.docChanged || DD.selectionSet || FD
      },
      mount(DD, JD) {
        FU(JD.state, DD)
      },
      class: "cm-cursorLayer"
    });

    function FU(DD, JD) {
      JD.style.animationDuration = DD.facet(Ws).cursorBlinkRate + "ms"
    }
    const kU = ws({
        above: !1,
        markers(DD) {
          let JD = [],
            {
              main: FD,
              xt: sD
            } = DD.state.selection;
          for (let kD of sD)
            if (!kD.empty)
              for (let FD of Ps.forRange(DD, "cm-selectionBackground", kD)) JD.push(FD);
          if (qD.ios && !FD.empty && DD.state.facet(Ws).iosSelectionHandles) {
            for (let sD of Ps.forRange(DD, "cm-selectionHandle cm-selectionHandle-start", kD.j.cursor(FD.from, 1))) JD.push(sD);
            for (let sD of Ps.forRange(DD, "cm-selectionHandle cm-selectionHandle-end", kD.j.cursor(FD.to, 1))) JD.push(sD)
          }
          return JD
        },
        update: (DD, JD) => DD.docChanged || DD.selectionSet || DD.viewportChanged || DU(DD),
        class: "cm-selectionLayer"
      }),
      sU = kD.s.highest(Vs.theme({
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
      UU = kD.C.define({
        map: (DD, JD) => null == DD ? null : JD.mapPos(DD)
      }),
      xU = kD.G.define({
        create: () => null,
        update: (DD, JD) => (null != DD && (DD = JD.changes.mapPos(DD)), JD.effects.reduce(((DD, JD) => JD.is(UU) ? JD.value : DD), DD))
      }),
      dU = XJ.fromClass(class {
        constructor(DD) {
          this.view = DD, this.cursor = null, this.measureReq = {
            read: this.readPos.bind(this),
            write: this.drawCursor.bind(this)
          }
        }
        update(DD) {
          var JD;
          let FD = DD.state.field(xU);
          null == FD ? null != this.cursor && (null === (JD = this.cursor) || void 0 === JD || JD.remove(), this.cursor = null) : (this.cursor || (this.cursor = this.view.scrollDOM.appendChild(document.createElement("div")), this.cursor.className = "cm-dropCursor"), (DD.startState.field(xU) != FD || DD.docChanged || DD.geometryChanged) && this.view.requestMeasure(this.measureReq))
        }
        readPos() {
          let {
            view: DD
          } = this, JD = DD.state.field(xU), FD = null != JD && DD.coordsAtPos(JD);
          if (!FD) return null;
          let kD = DD.scrollDOM.getBoundingClientRect();
          return {
            left: FD.left - kD.left + DD.scrollDOM.scrollLeft * DD.scaleX,
            top: FD.top - kD.top + DD.scrollDOM.scrollTop * DD.scaleY,
            height: FD.bottom - FD.top
          }
        }
        drawCursor(DD) {
          if (this.cursor) {
            let {
              scaleX: JD,
              scaleY: FD
            } = this.view;
            DD ? (this.cursor.style.left = DD.left / JD + "px", this.cursor.style.top = DD.top / FD + "px", this.cursor.style.height = DD.height / FD + "px") : this.cursor.style.left = "-100000px"
          }
        }
        destroy() {
          this.cursor && this.cursor.remove()
        }
        setDropPos(DD) {
          this.view.state.field(xU) != DD && this.view.dispatch({
            effects: UU.of(DD)
          })
        }
      }, {
        eventObservers: {
          dragover(DD) {
            this.setDropPos(this.view.posAtCoords({
              x: DD.clientX,
              y: DD.clientY
            }))
          },
          dragleave(DD) {
            DD.target != this.view.contentDOM && this.view.contentDOM.contains(DD.relatedTarget) || this.setDropPos(null)
          },
          dragend() {
            this.setDropPos(null)
          },
          drop() {
            this.setDropPos(null)
          }
        }
      });

    function uU() {
      return [xU, dU]
    }

    function pU(DD, JD, FD, kD, sD) {
      JD.lastIndex = 0;
      for (let UD, xD = DD.iterRange(FD, kD), dD = FD; !xD.next().done; dD += xD.value.length)
        if (!xD.lineBreak)
          for (; UD = JD.exec(xD.value);) sD(dD + UD.index, UD)
    }
    class zU {
      constructor(DD) {
        const {
          regexp: JD,
          decoration: FD,
          decorate: kD,
          boundary: sD,
          maxLength: UD = 1e3
        } = DD;
        if (!JD.global) throw new RangeError("The regular expression given to MatchDecorator should have its 'g' flag set");
        if (this.regexp = JD, kD) this.addMatch = (DD, JD, FD, sD) => kD(sD, FD, FD + DD[0].length, DD, JD);
        else if ("function" == typeof FD) this.addMatch = (DD, JD, kD, sD) => {
          let UD = FD(DD, JD, kD);
          UD && sD(kD, kD + DD[0].length, UD)
        };
        else {
          if (!FD) throw new RangeError("Either 'decorate' or 'decoration' should be provided to MatchDecorator");
          this.addMatch = (DD, JD, kD, sD) => sD(kD, kD + DD[0].length, FD)
        }
        this.boundary = sD, this.maxLength = UD
      }
      createDeco(DD) {
        let JD = new kD.u,
          FD = JD.add.bind(JD);
        for (let {
            from: kD,
            to: sD
          }
          of
          function(DD, JD) {
            let FD = DD.tFD;
            if (1 == FD.length && FD[0].from == DD.viewport.from && FD[0].to == DD.viewport.to) return FD;
            let kD = [];
            for (let {
                from: sD,
                to: UD
              }
              of FD) sD = Math.max(DD.state.doc.lineAt(sD).from, sD - JD), UD = Math.min(DD.state.doc.lineAt(UD).to, UD + JD), kD.length && kD[kD.length - 1].to >= sD ? kD[kD.length - 1].to = UD : kD.push({
              from: sD,
              to: UD
            });
            return kD
          }(DD, this.maxLength)) pU(DD.state.doc, this.regexp, kD, sD, ((JD, kD) => this.addMatch(kD, DD, JD, FD)));
        return JD.finish()
      }
      updateDeco(DD, JD) {
        let FD = 1e9,
          kD = -1;
        return DD.docChanged && DD.changes.iterChanges(((JD, sD, UD, xD) => {
          xD >= DD.view.viewport.from && UD <= DD.view.viewport.to && (FD = Math.min(UD, FD), kD = Math.max(xD, kD))
        })), DD.viewportMoved || kD - FD > 1e3 ? this.createDeco(DD.view) : kD > -1 ? this.updateRange(DD.view, JD.map(DD.changes), FD, kD) : JD
      }
      updateRange(DD, JD, FD, kD) {
        for (let sD of DD.tFD) {
          let UD = Math.max(sD.from, FD),
            xD = Math.min(sD.to, kD);
          if (xD >= UD) {
            let FD = DD.state.doc.lineAt(UD),
              kD = FD.to < xD ? DD.state.doc.lineAt(xD) : FD,
              dD = Math.max(sD.from, FD.from),
              uD = Math.min(sD.to, kD.to);
            if (this.boundary) {
              for (; UD > FD.from; UD--)
                if (this.boundary.test(FD.text[UD - 1 - FD.from])) {
                  dD = UD;
                  break
                } for (; xD < kD.to; xD++)
                if (this.boundary.test(kD.text[xD - kD.from])) {
                  uD = xD;
                  break
                }
            }
            let pD, zD = [],
              jD = (DD, JD, FD) => zD.push(FD.range(DD, JD));
            if (FD == kD)
              for (this.regexp.lastIndex = dD - FD.from;
                (pD = this.regexp.exec(FD.text)) && pD.index < uD - FD.from;) this.addMatch(pD, DD, pD.index + FD.from, jD);
            else pU(DD.state.doc, this.regexp, dD, uD, ((JD, FD) => this.addMatch(FD, DD, JD, jD)));
            JD = JD.update({
              filterFrom: dD,
              filterTo: uD,
              filter: (DD, JD) => DD < dD || JD > uD,
              add: zD
            })
          }
        }
        return JD
      }
    }
    const jU = null != /x/.unicode ? "gu" : "g",
      tU = new RegExp("[\0-\b\n-\x1f\x7f-\x9f\xad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]", jU),
      eU = {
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
    let yU = null;
    const hU = kD.o.define({
      combine(DD) {
        let JD = (0, kD.P)(DD, {
          render: null,
          specialChars: tU,
          addSpecialChars: null
        });
        return (JD.replaceTabs = ! function() {
          var DD;
          if (null == yU && "undefined" != typeof document && document.body) {
            let JD = document.body.style;
            yU = null != (null !== (DD = JD.tabSize) && void 0 !== DD ? DD : JD.MozTabSize)
          }
          return yU || !1
        }()) && (JD.specialChars = new RegExp("\t|" + JD.specialChars.source, jU)), JD.addSpecialChars && (JD.specialChars = new RegExp(JD.specialChars.source + "|" + JD.addSpecialChars.source, jU)), JD
      }
    });

    function rU() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [hU.of(DD), GU || (GU = XJ.fromClass(class {
        constructor(DD) {
          this.view = DD, this.wD = iD.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(DD.state.facet(hU)), this.wD = this.decorator.createDeco(DD)
        }
        makeDecorator(DD) {
          return new zU({
            regexp: DD.specialChars,
            decoration: (JD, FD, sD) => {
              let {
                doc: UD
              } = FD.state, xD = (0, kD.M)(JD[0], 0);
              if (9 == xD) {
                let DD = UD.lineAt(sD),
                  JD = FD.state.tabSize,
                  xD = (0, kD.S)(DD.text, JD, sD - DD.from);
                return iD.replace({
                  widget: new LU((JD - xD % JD) * this.view.defaultCharacterWidth / this.view.scaleX)
                })
              }
              return this.decorationCache[xD] || (this.decorationCache[xD] = iD.replace({
                widget: new BU(DD, xD)
              }))
            },
            boundary: DD.replaceTabs ? void 0 : /[^]/
          })
        }
        update(DD) {
          let JD = DD.state.facet(hU);
          DD.startState.facet(hU) != JD ? (this.decorator = this.makeDecorator(JD), this.wD = this.decorator.createDeco(DD.view)) : this.wD = this.decorator.updateDeco(DD, this.wD)
        }
      }, {
        wD: DD => DD.wD
      }))]
    }
    let GU = null;
    class BU extends bD {
      constructor(DD, JD) {
        super(), this.options = DD, this.code = JD
      }
      eq(DD) {
        return DD.code == this.code
      }
      toDOM(DD) {
        let JD = function(DD) {
            return DD >= 32 ? "\u2022" : 10 == DD ? "\u2424" : String.fromCharCode(9216 + DD)
          }(this.code),
          FD = DD.state.phrase("Control character") + " " + (eU[this.code] || "0x" + this.code.toString(16)),
          kD = this.options.render && this.options.render(this.code, FD, JD);
        if (kD) return kD;
        let sD = document.createElement("span");
        return sD.textContent = JD, sD.title = FD, sD.setAttribute("aria-label", FD), sD.className = "cm-specialChar", sD
      }
      ignoreEvent() {
        return !1
      }
    }
    class LU extends bD {
      constructor(DD) {
        super(), this.width = DD
      }
      eq(DD) {
        return DD.width == this.width
      }
      toDOM() {
        let DD = document.createElement("span");
        return DD.textContent = "\t", DD.className = "cm-tab", DD.style.width = this.width + "px", DD
      }
      ignoreEvent() {
        return !1
      }
    }

    function SU() {
      return nU
    }
    const fU = iD.line({
        class: "cm-activeLine"
      }),
      nU = XJ.fromClass(class {
        constructor(DD) {
          this.wD = this.getDeco(DD)
        }
        update(DD) {
          (DD.docChanged || DD.selectionSet) && (this.wD = this.getDeco(DD.view))
        }
        getDeco(DD) {
          let JD = -1,
            FD = [];
          for (let kD of DD.state.selection.xt) {
            let sD = DD.lineBlockAt(kD.head);
            sD.from > JD && (FD.push(fU.range(sD.from)), JD = sD.from)
          }
          return iD.set(FD)
        }
      }, {
        wD: DD => DD.wD
      });
    class qU extends bD {
      constructor(DD) {
        super(), this.content = DD
      }
      toDOM(DD) {
        let JD = document.createElement("span");
        return JD.className = "cm-placeholder", JD.style.pointerEvents = "none", JD.appendChild("string" == typeof this.content ? document.createTextNode(this.content) : "function" == typeof this.content ? this.content(DD) : this.content.cloneNode(!0)), JD.setAttribute("aria-hidden", "true"), JD
      }
      coordsAt(DD) {
        let JD = DD.firstChild ? oD(DD.firstChild) : [];
        if (!JD.length) return null;
        let FD = window.getComputedStyle(DD.parentNode),
          kD = QD(JD[0], "rtl" != FD.direction),
          sD = parseInt(FD.lineHeight);
        return kD.bottom - kD.top > 1.5 * sD ? {
          left: kD.left,
          right: kD.right,
          top: kD.top,
          bottom: kD.top + sD
        } : kD
      }
      ignoreEvent() {
        return !1
      }
    }

    function IU(DD) {
      let JD = XJ.fromClass(class {
        constructor(JD) {
          this.view = JD, this.placeholder = DD ? iD.set([iD.widget({
            widget: new qU(DD),
            side: 1
          }).range(0)]) : iD.none
        }
        get wD() {
          return this.view.state.doc.length ? iD.none : this.placeholder
        }
      }, {
        wD: DD => DD.wD
      });
      return "string" == typeof DD ? [JD, Vs.contentAttributes.of({
        "aria-placeholder": DD
      })] : JD
    }
    const cU = 2e3;

    function CU(DD, JD) {
      let FD = DD.posAtCoords({
          x: JD.clientX,
          y: JD.clientY
        }, !1),
        sD = DD.state.doc.lineAt(FD),
        UD = FD - sD.from,
        xD = UD > cU ? -1 : UD == sD.length ? function(DD, JD) {
          let FD = DD.coordsAtPos(DD.viewport.from);
          return FD ? Math.round(Math.abs((FD.left - JD) / DD.defaultCharacterWidth)) : -1
        }(DD, JD.clientX) : (0, kD.S)(sD.text, DD.state.tabSize, FD - sD.from);
      return {
        line: sD.number,
        col: xD,
        off: UD
      }
    }

    function ZU(DD, JD) {
      let FD = CU(DD, JD),
        sD = DD.state.selection;
      return FD ? {
        update(DD) {
          if (DD.docChanged) {
            let JD = DD.changes.mapPos(DD.startState.doc.line(FD.line).from),
              kD = DD.state.doc.lineAt(JD);
            FD = {
              line: kD.number,
              col: FD.col,
              off: Math.min(FD.off, kD.length)
            }, sD = sD.map(DD.changes)
          }
        },
        get(JD, UD, xD) {
          let dD = CU(DD, JD);
          if (!dD) return sD;
          let uD = function(DD, JD, FD) {
            let sD = Math.min(JD.line, FD.line),
              UD = Math.max(JD.line, FD.line),
              xD = [];
            if (JD.off > cU || FD.off > cU || JD.col < 0 || FD.col < 0) {
              let dD = Math.min(JD.off, FD.off),
                uD = Math.max(JD.off, FD.off);
              for (let JD = sD; JD <= UD; JD++) {
                let FD = DD.doc.line(JD);
                FD.length <= uD && xD.push(kD.j.range(FD.from + dD, FD.to + uD))
              }
            } else {
              let dD = Math.min(JD.col, FD.col),
                uD = Math.max(JD.col, FD.col);
              for (let JD = sD; JD <= UD; JD++) {
                let FD = DD.doc.line(JD),
                  sD = (0, kD.W)(FD.text, dD, DD.tabSize, !0);
                if (sD < 0) xD.push(kD.j.cursor(FD.to));
                else {
                  let JD = (0, kD.W)(FD.text, uD, DD.tabSize);
                  xD.push(kD.j.range(FD.from + sD, FD.from + JD))
                }
              }
            }
            return xD
          }(DD.state, FD, dD);
          return uD.length ? xD ? kD.j.create(uD.concat(sD.xt)) : kD.j.create(uD) : sD
        }
      } : null
    }

    function VU(DD) {
      let JD = (null === DD || void 0 === DD ? void 0 : DD.eventFilter) || (DD => DD.altKey && 0 == DD.button);
      return Vs.mouseSelectionStyle.of(((DD, FD) => JD(FD) ? ZU(DD, FD) : null))
    }
    const bU = {
        Alt: [18, DD => !!DD.altKey],
        Control: [17, DD => !!DD.ctrlKey],
        Shift: [16, DD => !!DD.shiftKey],
        Meta: [91, DD => !!DD.metaKey]
      },
      TU = {
        style: "cursor: crosshair"
      };

    function iU() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        [JD, FD] = bU[DD.key || "Alt"],
        kD = XJ.fromClass(class {
          constructor(DD) {
            this.view = DD, this.isDown = !1
          }
          set(DD) {
            this.isDown != DD && (this.isDown = DD, this.view.update([]))
          }
        }, {
          eventObservers: {
            keydown(DD) {
              this.set(DD.keyCode == JD || FD(DD))
            },
            keyup(DD) {
              DD.keyCode != JD && FD(DD) || this.set(!1)
            },
            mousemove(DD) {
              this.set(FD(DD))
            }
          }
        });
      return [kD, Vs.contentAttributes.of((DD => {
        var JD;
        return (null === (JD = DD.plugin(kD)) || void 0 === JD ? void 0 : JD.isDown) ? TU : null
      }))]
    }
    const mU = "-10000px";
    class KU {
      constructor(DD, JD, FD, kD) {
        this.facet = JD, this.createTooltipView = FD, this.removeTooltipView = kD, this.input = DD.state.facet(JD), this.tooltips = this.input.filter((DD => DD));
        let sD = null;
        this.tooltipViews = this.tooltips.map((DD => sD = FD(DD, sD)))
      }
      update(DD, JD) {
        var FD;
        let kD = DD.state.facet(this.facet),
          sD = kD.filter((DD => DD));
        if (kD === this.input) {
          for (let JD of this.tooltipViews) JD.update && JD.update(DD);
          return !1
        }
        let UD = [],
          xD = JD ? [] : null;
        for (let dD = 0; dD < sD.length; dD++) {
          let FD = sD[dD],
            kD = -1;
          if (FD) {
            for (let DD = 0; DD < this.tooltips.length; DD++) {
              let JD = this.tooltips[DD];
              JD && JD.create == FD.create && (kD = DD)
            }
            if (kD < 0) UD[dD] = this.createTooltipView(FD, dD ? UD[dD - 1] : null), xD && (xD[dD] = !!FD.above);
            else {
              let FD = UD[dD] = this.tooltipViews[kD];
              xD && (xD[dD] = JD[kD]), FD.update && FD.update(DD)
            }
          }
        }
        for (let dD of this.tooltipViews) UD.indexOf(dD) < 0 && (this.removeTooltipView(dD), null === (FD = dD.destroy) || void 0 === FD || FD.call(dD));
        return JD && (xD.forEach(((DD, FD) => JD[FD] = DD)), JD.length = xD.length), this.input = kD, this.tooltips = sD, this.tooltipViews = UD, !0
      }
    }

    function EU(DD) {
      let JD = DD.dom.ownerDocument.documentElement;
      return {
        top: 0,
        left: 0,
        bottom: JD.clientHeight,
        right: JD.clientWidth
      }
    }
    const YU = kD.o.define({
        combine: DD => {
          var JD, FD, kD;
          return {
            position: qD.ios ? "absolute" : (null === (JD = DD.find((DD => DD.position))) || void 0 === JD ? void 0 : JD.position) || "fixed",
            parent: (null === (FD = DD.find((DD => DD.parent))) || void 0 === FD ? void 0 : FD.parent) || null,
            tooltipSpace: (null === (kD = DD.find((DD => DD.tooltipSpace))) || void 0 === kD ? void 0 : kD.tooltipSpace) || EU
          }
        }
      }),
      MU = new WeakMap,
      NU = XJ.fromClass(class {
        constructor(DD) {
          this.view = DD, this.above = [], this.inView = !0, this.madeAbsolute = !1, this.lastTransaction = 0, this.measureTimeout = -1;
          let JD = DD.state.facet(YU);
          this.position = JD.position, this.parent = JD.parent, this.classes = DD.themeClasses, this.createContainer(), this.measureReq = {
            read: this.readMeasure.bind(this),
            write: this.writeMeasure.bind(this),
            key: this
          }, this.resizeObserver = "function" == typeof ResizeObserver ? new ResizeObserver((() => this.measureSoon())) : null, this.manager = new KU(DD, oU, ((DD, JD) => this.createTooltip(DD, JD)), (DD => {
            this.resizeObserver && this.resizeObserver.unobserve(DD.dom), DD.dom.remove()
          })), this.above = this.manager.tooltips.map((DD => !!DD.above)), this.intersectionObserver = "function" == typeof IntersectionObserver ? new IntersectionObserver((DD => {
            Date.now() > this.lastTransaction - 50 && DD.length > 0 && DD[DD.length - 1].intersectionRatio < 1 && this.measureSoon()
          }), {
            threshold: [1]
          }) : null, this.observeIntersection(), DD.win.addEventListener("resize", this.measureSoon = this.measureSoon.bind(this)), this.maybeMeasure()
        }
        createContainer() {
          this.parent ? (this.container = document.createElement("div"), this.container.style.position = "relative", this.container.className = this.view.themeClasses, this.parent.appendChild(this.container)) : this.container = this.view.dom
        }
        observeIntersection() {
          if (this.intersectionObserver) {
            this.intersectionObserver.disconnect();
            for (let DD of this.manager.tooltipViews) this.intersectionObserver.observe(DD.dom)
          }
        }
        measureSoon() {
          this.measureTimeout < 0 && (this.measureTimeout = setTimeout((() => {
            this.measureTimeout = -1, this.maybeMeasure()
          }), 50))
        }
        update(DD) {
          DD.transactions.length && (this.lastTransaction = Date.now());
          let JD = this.manager.update(DD, this.above);
          JD && this.observeIntersection();
          let FD = JD || DD.geometryChanged,
            kD = DD.state.facet(YU);
          if (kD.position != this.position && !this.madeAbsolute) {
            this.position = kD.position;
            for (let DD of this.manager.tooltipViews) DD.dom.style.position = this.position;
            FD = !0
          }
          if (kD.parent != this.parent) {
            this.parent && this.container.remove(), this.parent = kD.parent, this.createContainer();
            for (let DD of this.manager.tooltipViews) this.container.appendChild(DD.dom);
            FD = !0
          } else this.parent && this.view.themeClasses != this.classes && (this.classes = this.container.className = this.view.themeClasses);
          FD && this.maybeMeasure()
        }
        createTooltip(DD, JD) {
          let FD = DD.create(this.view),
            kD = JD ? JD.dom : null;
          if (FD.dom.classList.add("cm-tooltip"), DD.arrow && !FD.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")) {
            let DD = document.createElement("div");
            DD.className = "cm-tooltip-arrow", FD.dom.appendChild(DD)
          }
          return FD.dom.style.position = this.position, FD.dom.style.top = mU, FD.dom.style.left = "0px", this.container.insertBefore(FD.dom, kD), FD.mount && FD.mount(this.view), this.resizeObserver && this.resizeObserver.observe(FD.dom), FD
        }
        destroy() {
          var DD, JD, FD;
          this.view.win.removeEventListener("resize", this.measureSoon);
          for (let kD of this.manager.tooltipViews) kD.dom.remove(), null === (DD = kD.destroy) || void 0 === DD || DD.call(kD);
          this.parent && this.container.remove(), null === (JD = this.resizeObserver) || void 0 === JD || JD.disconnect(), null === (FD = this.intersectionObserver) || void 0 === FD || FD.disconnect(), clearTimeout(this.measureTimeout)
        }
        readMeasure() {
          let DD = 1,
            JD = 1,
            FD = !1;
          if ("fixed" == this.position && this.manager.tooltipViews.length) {
            let {
              dom: DD
            } = this.manager.tooltipViews[0];
            if (qD.safari) {
              let JD = DD.getBoundingClientRect();
              FD = Math.abs(JD.top + 1e4) > 1 || Math.abs(JD.left) > 1
            } else FD = !!DD.offsetParent && DD.offsetParent != this.container.ownerDocument.body
          }
          if (FD || "absolute" == this.position)
            if (this.parent) {
              let FD = this.parent.getBoundingClientRect();
              FD.width && FD.height && (DD = FD.width / this.parent.offsetWidth, JD = FD.height / this.parent.offsetHeight)
            } else({
              scaleX: DD,
              scaleY: JD
            } = this.view.viewState);
          let kD = this.view.scrollDOM.getBoundingClientRect(),
            sD = dF(this.view);
          return {
            visible: {
              left: kD.left + sD.left,
              top: kD.top + sD.top,
              right: kD.right - sD.right,
              bottom: kD.bottom - sD.bottom
            },
            parent: this.parent ? this.container.getBoundingClientRect() : this.view.dom.getBoundingClientRect(),
            pos: this.manager.tooltips.map(((DD, JD) => {
              let FD = this.manager.tooltipViews[JD];
              return FD.getCoords ? FD.getCoords(DD.pos) : this.view.coordsAtPos(DD.pos)
            })),
            size: this.manager.tooltipViews.map((DD => {
              let {
                dom: JD
              } = DD;
              return JD.getBoundingClientRect()
            })),
            space: this.view.state.facet(YU).tooltipSpace(this.view),
            scaleX: DD,
            scaleY: JD,
            makeAbsolute: FD
          }
        }
        writeMeasure(DD) {
          var JD;
          if (DD.makeAbsolute) {
            this.madeAbsolute = !0, this.position = "absolute";
            for (let DD of this.manager.tooltipViews) DD.dom.style.position = "absolute"
          }
          let {
            visible: FD,
            space: kD,
            scaleX: sD,
            scaleY: UD
          } = DD, xD = [];
          for (let dD = 0; dD < this.manager.tooltips.length; dD++) {
            let uD = this.manager.tooltips[dD],
              pD = this.manager.tooltipViews[dD],
              {
                dom: zD
              } = pD,
              jD = DD.pos[dD],
              tD = DD.size[dD];
            if (!jD || !1 !== uD.clip && (jD.bottom <= Math.max(FD.top, kD.top) || jD.top >= Math.min(FD.bottom, kD.bottom) || jD.right < Math.max(FD.left, kD.left) - .1 || jD.left > Math.min(FD.right, kD.right) + .1)) {
              zD.style.top = mU;
              continue
            }
            let eD = uD.arrow ? pD.dom.querySelector(".cm-tooltip-arrow") : null,
              yD = eD ? 7 : 0,
              hD = tD.right - tD.left,
              rD = null !== (JD = MU.get(pD)) && void 0 !== JD ? JD : tD.bottom - tD.top,
              GD = pD.offset || HU,
              BD = this.view.textDirection == pJ.LTR,
              LD = tD.width > kD.right - kD.left ? BD ? kD.left : kD.right - tD.width : BD ? Math.max(kD.left, Math.min(jD.left - (eD ? 14 : 0) + GD.x, kD.right - hD)) : Math.min(Math.max(kD.left, jD.left - hD + (eD ? 14 : 0) - GD.x), kD.right - hD),
              SD = this.above[dD];
            !uD.strictSide && (SD ? jD.top - rD - yD - GD.y < kD.top : jD.bottom + rD + yD + GD.y > kD.bottom) && SD == kD.bottom - jD.bottom > jD.top - kD.top && (SD = this.above[dD] = !SD);
            let fD = (SD ? jD.top - kD.top : kD.bottom - jD.bottom) - yD;
            if (fD < rD && !1 !== pD.resize) {
              if (fD < this.view.defaultLineHeight) {
                zD.style.top = mU;
                continue
              }
              MU.set(pD, rD), zD.style.height = (rD = fD) / UD + "px"
            } else zD.style.height && (zD.style.height = "");
            let nD = SD ? jD.top - rD - yD - GD.y : jD.bottom + yD + GD.y,
              qD = LD + hD;
            if (!0 !== pD.overlap)
              for (let DD of xD) DD.left < qD && DD.right > LD && DD.top < nD + rD && DD.bottom > nD && (nD = SD ? DD.top - rD - 2 - yD : DD.bottom + yD + 2);
            if ("absolute" == this.position ? (zD.style.top = (nD - DD.parent.top) / UD + "px", aU(zD, (LD - DD.parent.left) / sD)) : (zD.style.top = nD / UD + "px", aU(zD, LD / sD)), eD) {
              let DD = jD.left + (BD ? GD.x : -GD.x) - (LD + 14 - 7);
              eD.style.left = DD / sD + "px"
            }!0 !== pD.overlap && xD.push({
              left: LD,
              top: nD,
              right: qD,
              bottom: nD + rD
            }), zD.classList.toggle("cm-tooltip-above", SD), zD.classList.toggle("cm-tooltip-below", !SD), pD.positioned && pD.positioned(DD.space)
          }
        }
        maybeMeasure() {
          if (this.manager.tooltips.length && (this.view.inView && this.view.requestMeasure(this.measureReq), this.inView != this.view.inView && (this.inView = this.view.inView, !this.inView)))
            for (let DD of this.manager.tooltipViews) DD.dom.style.top = mU
        }
      }, {
        eventObservers: {
          scroll() {
            this.maybeMeasure()
          }
        }
      });

    function aU(DD, JD) {
      let FD = parseInt(DD.style.left, 10);
      (isNaN(FD) || Math.abs(JD - FD) > 1) && (DD.style.left = JD + "px")
    }
    const RU = Vs.baseTheme({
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
      HU = {
        x: 0,
        y: 0
      },
      oU = kD.o.define({
        enables: [NU, RU]
      }),
      gU = kD.o.define({
        combine: DD => DD.reduce(((DD, JD) => DD.concat(JD)), [])
      });
    class vU {
      static create(DD) {
        return new vU(DD)
      }
      constructor(DD) {
        this.view = DD, this.mounted = !1, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new KU(DD, gU, ((DD, JD) => this.createHostedView(DD, JD)), (DD => DD.dom.remove()))
      }
      createHostedView(DD, JD) {
        let FD = DD.create(this.view);
        return FD.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(FD.dom, JD ? JD.dom.nextSibling : this.dom.firstChild), this.mounted && FD.mount && FD.mount(this.view), FD
      }
      mount(DD) {
        for (let JD of this.manager.tooltipViews) JD.mount && JD.mount(DD);
        this.mounted = !0
      }
      positioned(DD) {
        for (let JD of this.manager.tooltipViews) JD.positioned && JD.positioned(DD)
      }
      update(DD) {
        this.manager.update(DD)
      }
      destroy() {
        var DD;
        for (let JD of this.manager.tooltipViews) null === (DD = JD.destroy) || void 0 === DD || DD.call(JD)
      }
      passProp(DD) {
        let JD;
        for (let FD of this.manager.tooltipViews) {
          let kD = FD[DD];
          if (void 0 !== kD)
            if (void 0 === JD) JD = kD;
            else if (JD !== kD) return
        }
        return JD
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
    const PU = oU.compute([gU], (DD => {
      let JD = DD.facet(gU);
      return 0 === JD.length ? null : {
        pos: Math.min(...JD.map((DD => DD.pos))),
        end: Math.max(...JD.map((DD => {
          var JD;
          return null !== (JD = DD.end) && void 0 !== JD ? JD : DD.pos
        }))),
        create: vU.create,
        above: JD[0].above,
        arrow: JD.some((DD => DD.arrow))
      }
    }));
    class lU {
      constructor(DD, JD, FD, kD, sD) {
        this.view = DD, this.source = JD, this.field = FD, this.setHover = kD, this.hoverTime = sD, this.hoverTimeout = -1, this.restartTimeout = -1, this.pending = null, this.lastMove = {
          x: 0,
          y: 0,
          target: DD.dom,
          time: 0
        }, this.checkHover = this.checkHover.bind(this), DD.dom.addEventListener("mouseleave", this.mouseleave = this.mouseleave.bind(this)), DD.dom.addEventListener("mousemove", this.mousemove = this.mousemove.bind(this))
      }
      update() {
        this.pending && (this.pending = null, clearTimeout(this.restartTimeout), this.restartTimeout = setTimeout((() => this.startHover()), 20))
      }
      get active() {
        return this.view.state.field(this.field)
      }
      checkHover() {
        if (this.hoverTimeout = -1, this.active.length) return;
        let DD = Date.now() - this.lastMove.time;
        DD < this.hoverTime ? this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime - DD) : this.startHover()
      }
      startHover() {
        clearTimeout(this.restartTimeout);
        let {
          view: DD,
          lastMove: JD
        } = this, FD = DD.docView.tile.nearest(JD.target);
        if (!FD) return;
        let kD, sD = 1;
        if (FD.isWidget()) kD = FD.posAtStart;
        else {
          if (kD = DD.posAtCoords(JD), null == kD) return;
          let FD = DD.coordsAtPos(kD);
          if (!FD || JD.y < FD.top || JD.y > FD.bottom || JD.x < FD.left - DD.defaultCharacterWidth || JD.x > FD.right + DD.defaultCharacterWidth) return;
          let UD = DD.bidiSpans(DD.state.doc.lineAt(kD)).find((DD => DD.from <= kD && DD.to >= kD)),
            xD = UD && UD.dir == pJ.RTL ? -1 : 1;
          sD = JD.x < FD.left ? -xD : xD
        }
        let UD = this.source(DD, kD, sD);
        if (null === UD || void 0 === UD ? void 0 : UD.then) {
          let JD = this.pending = {
            pos: kD
          };
          UD.then((FD => {
            this.pending == JD && (this.pending = null, !FD || Array.isArray(FD) && !FD.length || DD.dispatch({
              effects: this.setHover.of(Array.isArray(FD) ? FD : [FD])
            }))
          }), (JD => PJ(DD.state, JD, "hover tooltip")))
        } else !UD || Array.isArray(UD) && !UD.length || DD.dispatch({
          effects: this.setHover.of(Array.isArray(UD) ? UD : [UD])
        })
      }
      get tooltip() {
        let DD = this.view.plugin(NU),
          JD = DD ? DD.manager.tooltips.findIndex((DD => DD.create == vU.create)) : -1;
        return JD > -1 ? DD.manager.tooltipViews[JD] : null
      }
      mousemove(DD) {
        var JD, FD;
        this.lastMove = {
          x: DD.clientX,
          y: DD.clientY,
          target: DD.target,
          time: Date.now()
        }, this.hoverTimeout < 0 && (this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime));
        let {
          active: kD,
          tooltip: sD
        } = this;
        if (kD.length && sD && ! function(DD, JD) {
            let FD, {
              left: kD,
              right: sD,
              top: UD,
              bottom: xD
            } = DD.getBoundingClientRect();
            if (FD = DD.querySelector(".cm-tooltip-arrow")) {
              let DD = FD.getBoundingClientRect();
              UD = Math.min(DD.top, UD), xD = Math.max(DD.bottom, xD)
            }
            return JD.clientX >= kD - OU && JD.clientX <= sD + OU && JD.clientY >= UD - OU && JD.clientY <= xD + OU
          }(sD.dom, DD) || this.pending) {
          let {
            pos: sD
          } = kD[0] || this.pending, UD = null !== (FD = null === (JD = kD[0]) || void 0 === JD ? void 0 : JD.end) && void 0 !== FD ? FD : sD;
          (sD == UD ? this.view.posAtCoords(this.lastMove) == sD : function(DD, JD, FD, kD, sD) {
            let UD = DD.scrollDOM.getBoundingClientRect(),
              xD = DD.documentTop + DD.documentPadding.top + DD.contentHeight;
            if (UD.left > kD || UD.right < kD || UD.top > sD || Math.min(UD.bottom, xD) < sD) return !1;
            let dD = DD.posAtCoords({
              x: kD,
              y: sD
            }, !1);
            return dD >= JD && dD <= FD
          }(this.view, sD, UD, DD.clientX, DD.clientY)) || (this.view.dispatch({
            effects: this.setHover.of([])
          }), this.pending = null)
        }
      }
      mouseleave(DD) {
        clearTimeout(this.hoverTimeout), this.hoverTimeout = -1;
        let {
          active: JD
        } = this;
        if (JD.length) {
          let {
            tooltip: JD
          } = this;
          JD && JD.dom.contains(DD.relatedTarget) ? this.watchTooltipLeave(JD.dom) : this.view.dispatch({
            effects: this.setHover.of([])
          })
        }
      }
      watchTooltipLeave(DD) {
        let JD = FD => {
          DD.removeEventListener("mouseleave", JD), this.active.length && !this.view.dom.contains(FD.relatedTarget) && this.view.dispatch({
            effects: this.setHover.of([])
          })
        };
        DD.addEventListener("mouseleave", JD)
      }
      destroy() {
        clearTimeout(this.hoverTimeout), clearTimeout(this.restartTimeout), this.view.dom.removeEventListener("mouseleave", this.mouseleave), this.view.dom.removeEventListener("mousemove", this.mousemove)
      }
    }
    const OU = 4;

    function QU(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        FD = kD.C.define(),
        sD = kD.G.define({
          create: () => [],
          update(DD, sD) {
            if (DD.length && (JD.hideOnChange && (sD.docChanged || sD.selection) ? DD = [] : JD.hideOn && (DD = DD.filter((DD => !JD.hideOn(sD, DD)))), sD.docChanged)) {
              let JD = [];
              for (let FD of DD) {
                let DD = sD.changes.mapPos(FD.pos, -1, kD.r.TrackDel);
                if (null != DD) {
                  let kD = Object.assign(Object.create(null), FD);
                  kD.pos = DD, null != kD.end && (kD.end = sD.changes.mapPos(kD.end)), JD.push(kD)
                }
              }
              DD = JD
            }
            for (let JD of sD.effects) JD.is(FD) && (DD = JD.value), JD.is(wU) && (DD = []);
            return DD
          },
          provide: DD => gU.from(DD)
        });
      return {
        active: sD,
        extension: [sD, XJ.define((kD => new lU(kD, DD, sD, FD, JD.hoverTime || 300))), PU]
      }
    }

    function XU(DD, JD) {
      let FD = DD.plugin(NU);
      if (!FD) return null;
      let kD = FD.manager.tooltips.indexOf(JD);
      return kD < 0 ? null : FD.manager.tooltipViews[kD]
    }
    const wU = kD.C.define();
    const WU = kD.o.define({
      combine(DD) {
        let JD, FD;
        for (let kD of DD) JD = JD || kD.topContainer, FD = FD || kD.bottomContainer;
        return {
          topContainer: JD,
          bottomContainer: FD
        }
      }
    });

    function AU(DD, JD) {
      let FD = DD.plugin(Dx),
        kD = FD ? FD.specs.indexOf(JD) : -1;
      return kD > -1 ? FD.panels[kD] : null
    }
    const Dx = XJ.fromClass(class {
      constructor(DD) {
        this.input = DD.state.facet(kx), this.specs = this.input.filter((DD => DD)), this.panels = this.specs.map((JD => JD(DD)));
        let JD = DD.state.facet(WU);
        this.top = new Jx(DD, !0, JD.topContainer), this.bottom = new Jx(DD, !1, JD.bottomContainer), this.top.sync(this.panels.filter((DD => DD.top))), this.bottom.sync(this.panels.filter((DD => !DD.top)));
        for (let FD of this.panels) FD.dom.classList.add("cm-panel"), FD.mount && FD.mount()
      }
      update(DD) {
        let JD = DD.state.facet(WU);
        this.top.container != JD.topContainer && (this.top.sync([]), this.top = new Jx(DD.view, !0, JD.topContainer)), this.bottom.container != JD.bottomContainer && (this.bottom.sync([]), this.bottom = new Jx(DD.view, !1, JD.bottomContainer)), this.top.syncClasses(), this.bottom.syncClasses();
        let FD = DD.state.facet(kx);
        if (FD != this.input) {
          let JD = FD.filter((DD => DD)),
            kD = [],
            sD = [],
            UD = [],
            xD = [];
          for (let FD of JD) {
            let JD, dD = this.specs.indexOf(FD);
            dD < 0 ? (JD = FD(DD.view), xD.push(JD)) : (JD = this.panels[dD], JD.update && JD.update(DD)), kD.push(JD), (JD.top ? sD : UD).push(JD)
          }
          this.specs = JD, this.panels = kD, this.top.sync(sD), this.bottom.sync(UD);
          for (let DD of xD) DD.dom.classList.add("cm-panel"), DD.mount && DD.mount()
        } else
          for (let kD of this.panels) kD.update && kD.update(DD)
      }
      destroy() {
        this.top.sync([]), this.bottom.sync([])
      }
    }, {
      provide: DD => Vs.scrollMargins.of((JD => {
        let FD = JD.plugin(DD);
        return FD && {
          top: FD.top.scrollMargin(),
          bottom: FD.bottom.scrollMargin()
        }
      }))
    });
    class Jx {
      constructor(DD, JD, FD) {
        this.view = DD, this.top = JD, this.container = FD, this.dom = void 0, this.classes = "", this.panels = [], this.syncClasses()
      }
      sync(DD) {
        for (let JD of this.panels) JD.destroy && DD.indexOf(JD) < 0 && JD.destroy();
        this.panels = DD, this.syncDOM()
      }
      syncDOM() {
        if (0 == this.panels.length) return void(this.dom && (this.dom.remove(), this.dom = void 0));
        if (!this.dom) {
          this.dom = document.createElement("div"), this.dom.className = this.top ? "cm-panels cm-panels-top" : "cm-panels cm-panels-bottom", this.dom.style[this.top ? "top" : "bottom"] = "0";
          let DD = this.container || this.view.dom;
          DD.insertBefore(this.dom, this.top ? DD.firstChild : null)
        }
        let DD = this.dom.firstChild;
        for (let JD of this.panels)
          if (JD.dom.parentNode == this.dom) {
            for (; DD != JD.dom;) DD = Fx(DD);
            DD = DD.nextSibling
          } else this.dom.insertBefore(JD.dom, DD);
        for (; DD;) DD = Fx(DD)
      }
      scrollMargin() {
        return !this.dom || this.container ? 0 : Math.max(0, this.top ? this.dom.getBoundingClientRect().bottom - Math.max(0, this.view.scrollDOM.getBoundingClientRect().top) : Math.min(innerHeight, this.view.scrollDOM.getBoundingClientRect().bottom) - this.dom.getBoundingClientRect().top)
      }
      syncClasses() {
        if (this.container && this.classes != this.view.themeClasses) {
          for (let DD of this.classes.split(" ")) DD && this.container.classList.remove(DD);
          for (let DD of (this.classes = this.view.themeClasses).split(" ")) DD && this.container.classList.add(DD)
        }
      }
    }

    function Fx(DD) {
      let JD = DD.nextSibling;
      return DD.remove(), JD
    }
    const kx = kD.o.define({
      enables: Dx
    });

    function sx(DD, JD) {
      let FD, sD = new Promise((DD => FD = DD)),
        UD = DD => function(DD, JD, FD) {
          let kD = JD.content ? JD.content(DD, (() => xD(null))) : null;
          if (!kD) {
            if (kD = (0, jD.e)("form"), JD.input) {
              let DD = (0, jD.e)("input", JD.input);
              /^(text|password|number|email|tel|url)$/.test(DD.type) && DD.classList.add("cm-textfield"), DD.name || (DD.name = "input"), kD.appendChild((0, jD.e)("label", (JD.label || "") + ": ", DD))
            } else kD.appendChild(document.createTextNode(JD.label || ""));
            kD.appendChild(document.createTextNode(" ")), kD.appendChild((0, jD.e)("button", {
              class: "cm-button",
              type: "submit"
            }, JD.submitLabel || "OK"))
          }
          let sD = "FORM" == kD.nodeName ? [kD] : kD.querySelectorAll("form");
          for (let dD = 0; dD < sD.length; dD++) {
            let DD = sD[dD];
            DD.addEventListener("keydown", (JD => {
              27 == JD.keyCode ? (JD.preventDefault(), xD(null)) : 13 == JD.keyCode && (JD.preventDefault(), xD(DD))
            })), DD.addEventListener("submit", (JD => {
              JD.preventDefault(), xD(DD)
            }))
          }
          let UD = (0, jD.e)("div", kD, (0, jD.e)("button", {
            onclick: () => xD(null),
            "aria-label": DD.state.phrase("close"),
            class: "cm-dialog-close",
            type: "button"
          }, ["\xd7"]));
          JD.class && (UD.className = JD.class);

          function xD(JD) {
            UD.contains(UD.ownerDocument.activeElement) && DD.focus(), FD(JD)
          }
          return UD.classList.add("cm-dialog"), {
            dom: UD,
            top: JD.top,
            mount: () => {
              if (JD.focus) {
                let DD;
                DD = "string" == typeof JD.focus ? kD.querySelector(JD.focus) : kD.querySelector("input") || kD.querySelector("button"), DD && "select" in DD ? DD.select() : DD && "focus" in DD && DD.focus()
              }
            }
          }
        }(DD, JD, FD);
      DD.state.field(Ux, !1) ? DD.dispatch({
        effects: xx.of(UD)
      }) : DD.dispatch({
        effects: kD.C.appendConfig.of(Ux.init((() => [UD])))
      });
      let xD = dx.of(UD);
      return {
        close: xD,
        result: sD.then((JD => ((DD.win.queueMicrotask || (JD => DD.win.setTimeout(JD, 10)))((() => {
          DD.state.field(Ux).indexOf(UD) > -1 && DD.dispatch({
            effects: xD
          })
        })), JD)))
      }
    }
    const Ux = kD.G.define({
        create: () => [],
        update(DD, JD) {
          for (let FD of JD.effects) FD.is(xx) ? DD = [FD.value].concat(DD) : FD.is(dx) && (DD = DD.filter((DD => DD != FD.value)));
          return DD
        },
        provide: DD => kx.computeN([DD], (JD => JD.field(DD)))
      }),
      xx = kD.C.define(),
      dx = kD.C.define();
    class ux extends kD.z {
      compare(DD) {
        return this == DD || this.constructor == DD.constructor && this.eq(DD)
      }
      eq(DD) {
        return !1
      }
      destroy(DD) {}
    }
    ux.prototype.elementClass = "", ux.prototype.toDOM = void 0, ux.prototype.mapMode = kD.r.TrackBefore, ux.prototype.startSide = ux.prototype.endSide = -1, ux.prototype.point = !0;
    const px = kD.o.define(),
      zx = kD.o.define(),
      jx = {
        class: "",
        renderEmptyElements: !1,
        elementStyle: "",
        markers: () => kD.w.empty,
        lineMarker: () => null,
        widgetMarker: () => null,
        lineMarkerChange: null,
        initialSpacer: null,
        updateSpacer: null,
        domEventHandlers: {},
        side: "before"
      },
      tx = kD.o.define();

    function ex(DD) {
      return [hx(), tx.of({
        ...jx,
        ...DD
      })]
    }
    const yx = kD.o.define({
      combine: DD => DD.some((DD => DD))
    });

    function hx(DD) {
      let JD = [rx];
      return DD && !1 === DD.fixed && JD.push(yx.of(!0)), JD
    }
    const rx = XJ.fromClass(class {
      constructor(DD) {
        this.view = DD, this.domAfter = null, this.prevViewport = DD.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.gutters = DD.state.facet(tx).map((JD => new Sx(DD, JD))), this.fixed = !DD.state.facet(yx);
        for (let JD of this.gutters) "after" == JD.config.side ? this.getDOMAfter().appendChild(JD.dom) : this.dom.appendChild(JD.dom);
        this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), DD.scrollDOM.insertBefore(this.dom, DD.contentDOM)
      }
      getDOMAfter() {
        return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domAfter.style.position = this.fixed ? "sticky" : "", this.view.scrollDOM.appendChild(this.domAfter)), this.domAfter
      }
      update(DD) {
        if (this.updateGutters(DD)) {
          let JD = this.prevViewport,
            FD = DD.view.viewport,
            kD = Math.min(JD.to, FD.to) - Math.max(JD.from, FD.from);
          this.syncGutters(kD < .8 * (FD.to - FD.from))
        }
        if (DD.geometryChanged) {
          let DD = this.view.contentHeight / this.view.scaleY + "px";
          this.dom.style.minHeight = DD, this.domAfter && (this.domAfter.style.minHeight = DD)
        }
        this.view.state.facet(yx) != !this.fixed && (this.fixed = !this.fixed, this.dom.style.position = this.fixed ? "sticky" : "", this.domAfter && (this.domAfter.style.position = this.fixed ? "sticky" : "")), this.prevViewport = DD.view.viewport
      }
      syncGutters(DD) {
        let JD = this.dom.nextSibling;
        DD && (this.dom.remove(), this.domAfter && this.domAfter.remove());
        let FD = kD.w.iter(this.view.state.facet(px), this.view.viewport.from),
          sD = [],
          UD = this.gutters.map((DD => new Lx(DD, this.view.viewport, -this.view.documentPadding.top)));
        for (let kD of this.view.viewportLineBlocks)
          if (sD.length && (sD = []), Array.isArray(kD.type)) {
            let DD = !0;
            for (let JD of kD.type)
              if (JD.type == TD.Text && DD) {
                Bx(FD, sD, JD.from);
                for (let DD of UD) DD.line(this.view, JD, sD);
                DD = !1
              } else if (JD.widget)
              for (let DD of UD) DD.widget(this.view, JD)
          } else if (kD.type == TD.Text) {
          Bx(FD, sD, kD.from);
          for (let DD of UD) DD.line(this.view, kD, sD)
        } else if (kD.widget)
          for (let DD of UD) DD.widget(this.view, kD);
        for (let kD of UD) kD.finish();
        DD && (this.view.scrollDOM.insertBefore(this.dom, JD), this.domAfter && this.view.scrollDOM.appendChild(this.domAfter))
      }
      updateGutters(DD) {
        let JD = DD.startState.facet(tx),
          FD = DD.state.facet(tx),
          sD = DD.docChanged || DD.heightChanged || DD.viewportChanged || !kD.w.eq(DD.startState.facet(px), DD.state.facet(px), DD.view.viewport.from, DD.view.viewport.to);
        if (JD == FD)
          for (let kD of this.gutters) kD.update(DD) && (sD = !0);
        else {
          sD = !0;
          let kD = [];
          for (let sD of FD) {
            let FD = JD.indexOf(sD);
            FD < 0 ? kD.push(new Sx(this.view, sD)) : (this.gutters[FD].update(DD), kD.push(this.gutters[FD]))
          }
          for (let DD of this.gutters) DD.dom.remove(), kD.indexOf(DD) < 0 && DD.destroy();
          for (let DD of kD) "after" == DD.config.side ? this.getDOMAfter().appendChild(DD.dom) : this.dom.appendChild(DD.dom);
          this.gutters = kD
        }
        return sD
      }
      destroy() {
        for (let DD of this.gutters) DD.destroy();
        this.dom.remove(), this.domAfter && this.domAfter.remove()
      }
    }, {
      provide: DD => Vs.scrollMargins.of((JD => {
        let FD = JD.plugin(DD);
        if (!FD || 0 == FD.gutters.length || !FD.fixed) return null;
        let kD = FD.dom.offsetWidth * JD.scaleX,
          sD = FD.domAfter ? FD.domAfter.offsetWidth * JD.scaleX : 0;
        return JD.textDirection == pJ.LTR ? {
          left: kD,
          right: sD
        } : {
          right: kD,
          left: sD
        }
      }))
    });

    function Gx(DD) {
      return Array.isArray(DD) ? DD : [DD]
    }

    function Bx(DD, JD, FD) {
      for (; DD.value && DD.from <= FD;) DD.from == FD && JD.push(DD.value), DD.next()
    }
    class Lx {
      constructor(DD, JD, FD) {
        this.gutter = DD, this.height = FD, this.i = 0, this.cursor = kD.w.iter(DD.markers, JD.from)
      }
      addElement(DD, JD, FD) {
        let {
          gutter: kD
        } = this, sD = (JD.top - this.height) / DD.scaleY, UD = JD.height / DD.scaleY;
        if (this.i == kD.elements.length) {
          let JD = new fx(DD, UD, sD, FD);
          kD.elements.push(JD), kD.dom.appendChild(JD.dom)
        } else kD.elements[this.i].update(DD, UD, sD, FD);
        this.height = JD.bottom, this.i++
      }
      line(DD, JD, FD) {
        let kD = [];
        Bx(this.cursor, kD, JD.from), FD.length && (kD = kD.concat(FD));
        let sD = this.gutter.config.lineMarker(DD, JD, kD);
        sD && kD.unshift(sD);
        let UD = this.gutter;
        (0 != kD.length || UD.config.renderEmptyElements) && this.addElement(DD, JD, kD)
      }
      widget(DD, JD) {
        let FD = this.gutter.config.widgetMarker(DD, JD.widget, JD),
          kD = FD ? [FD] : null;
        for (let sD of DD.state.facet(zx)) {
          let FD = sD(DD, JD.widget, JD);
          FD && (kD || (kD = [])).push(FD)
        }
        kD && this.addElement(DD, JD, kD)
      }
      finish() {
        let DD = this.gutter;
        for (; DD.elements.length > this.i;) {
          let JD = DD.elements.pop();
          DD.dom.removeChild(JD.dom), JD.destroy()
        }
      }
    }
    class Sx {
      constructor(DD, JD) {
        this.view = DD, this.config = JD, this.elements = [], this.spacer = null, this.dom = document.createElement("div"), this.dom.className = "cm-gutter" + (this.config.class ? " " + this.config.class : "");
        for (let FD in JD.domEventHandlers) this.dom.addEventListener(FD, (kD => {
          let sD, UD = kD.target;
          if (UD != this.dom && this.dom.contains(UD)) {
            for (; UD.parentNode != this.dom;) UD = UD.parentNode;
            let DD = UD.getBoundingClientRect();
            sD = (DD.top + DD.bottom) / 2
          } else sD = kD.clientY;
          let xD = DD.lineBlockAtHeight(sD - DD.documentTop);
          JD.domEventHandlers[FD](DD, xD, kD) && kD.preventDefault()
        }));
        this.markers = Gx(JD.markers(DD)), JD.initialSpacer && (this.spacer = new fx(DD, 0, 0, [JD.initialSpacer(DD)]), this.dom.appendChild(this.spacer.dom), this.spacer.dom.style.cssText += "visibility: hidden; pointer-events: none")
      }
      update(DD) {
        let JD = this.markers;
        if (this.markers = Gx(this.config.markers(DD.view)), this.spacer && this.config.updateSpacer) {
          let JD = this.config.updateSpacer(this.spacer.markers[0], DD);
          JD != this.spacer.markers[0] && this.spacer.update(DD.view, 0, 0, [JD])
        }
        let FD = DD.view.viewport;
        return !kD.w.eq(this.markers, JD, FD.from, FD.to) || !!this.config.lineMarkerChange && this.config.lineMarkerChange(DD)
      }
      destroy() {
        for (let DD of this.elements) DD.destroy()
      }
    }
    class fx {
      constructor(DD, JD, FD, kD) {
        this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(DD, JD, FD, kD)
      }
      update(DD, JD, FD, kD) {
        this.height != JD && (this.height = JD, this.dom.style.height = JD + "px"), this.above != FD && (this.dom.style.marginTop = (this.above = FD) ? FD + "px" : ""),
          function(DD, JD) {
            if (DD.length != JD.length) return !1;
            for (let FD = 0; FD < DD.length; FD++)
              if (!DD[FD].compare(JD[FD])) return !1;
            return !0
          }(this.markers, kD) || this.setMarkers(DD, kD)
      }
      setMarkers(DD, JD) {
        let FD = "cm-gutterElement",
          kD = this.dom.firstChild;
        for (let sD = 0, UD = 0;;) {
          let xD = UD,
            dD = sD < JD.length ? JD[sD++] : null,
            uD = !1;
          if (dD) {
            let DD = dD.elementClass;
            DD && (FD += " " + DD);
            for (let JD = UD; JD < this.markers.length; JD++)
              if (this.markers[JD].compare(dD)) {
                xD = JD, uD = !0;
                break
              }
          } else xD = this.markers.length;
          for (; UD < xD;) {
            let DD = this.markers[UD++];
            if (DD.toDOM) {
              DD.destroy(kD);
              let JD = kD.nextSibling;
              kD.remove(), kD = JD
            }
          }
          if (!dD) break;
          dD.toDOM && (uD ? kD = kD.nextSibling : this.dom.insertBefore(dD.toDOM(DD), kD)), uD && UD++
        }
        this.dom.className = FD, this.markers = JD
      }
      destroy() {
        this.setMarkers(null, [])
      }
    }
    const nx = kD.o.define(),
      qx = kD.o.define(),
      Ix = kD.o.define({
        combine: DD => (0, kD.P)(DD, {
          formatNumber: String,
          domEventHandlers: {}
        }, {
          domEventHandlers(DD, JD) {
            let FD = Object.assign({}, DD);
            for (let kD in JD) {
              let DD = FD[kD],
                sD = JD[kD];
              FD[kD] = DD ? (JD, FD, kD) => DD(JD, FD, kD) || sD(JD, FD, kD) : sD
            }
            return FD
          }
        })
      });
    class cx extends ux {
      constructor(DD) {
        super(), this.number = DD
      }
      eq(DD) {
        return this.number == DD.number
      }
      toDOM() {
        return document.createTextNode(this.number)
      }
    }

    function Cx(DD, JD) {
      return DD.state.facet(Ix).formatNumber(JD, DD.state)
    }
    const Zx = tx.compute([Ix], (DD => ({
      class: "cm-lineNumbers",
      renderEmptyElements: !1,
      markers: DD => DD.state.facet(nx),
      lineMarker: (DD, JD, FD) => FD.some((DD => DD.toDOM)) ? null : new cx(Cx(DD, DD.state.doc.lineAt(JD.from).number)),
      widgetMarker: (DD, JD, FD) => {
        for (let kD of DD.state.facet(qx)) {
          let sD = kD(DD, JD, FD);
          if (sD) return sD
        }
        return null
      },
      lineMarkerChange: DD => DD.startState.facet(Ix) != DD.state.facet(Ix),
      initialSpacer: DD => new cx(Cx(DD, bx(DD.state.doc.lines))),
      updateSpacer(DD, JD) {
        let FD = Cx(JD.view, bx(JD.view.state.doc.lines));
        return FD == DD.number ? DD : new cx(FD)
      },
      domEventHandlers: DD.facet(Ix).domEventHandlers,
      side: "before"
    })));

    function Vx() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Ix.of(DD), hx(), Zx]
    }

    function bx(DD) {
      let JD = 9;
      for (; JD < DD;) JD = 10 * JD + 9;
      return JD
    }
    const Tx = new class extends ux {
        constructor() {
          super(...arguments), this.elementClass = "cm-activeLineGutter"
        }
      },
      ix = px.compute(["selection"], (DD => {
        let JD = [],
          FD = -1;
        for (let kD of DD.selection.xt) {
          let sD = DD.doc.lineAt(kD.head).from;
          sD > FD && (FD = sD, JD.push(Tx.range(sD)))
        }
        return kD.w.of(JD)
      }));

    function mx() {
      return ix
    }
  },
  55467: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => kD,
      f: () => eD,
      h: () => xD,
      l: () => zD,
      n: () => pD,
      o: () => mD,
      p: () => ED,
      s: () => KD,
      v: () => yD
    });
    const kD = 1024;
    let sD = 0;
    class UD {
      constructor(DD, JD) {
        this.from = DD, this.to = JD
      }
    }
    class xD {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.id = sD++, this.perNode = !!DD.perNode, this.deserialize = DD.deserialize || (() => {
          throw new Error("This node type doesn't define a deserialize function")
        }), this.combine = DD.combine || null
      }
      add(DD) {
        if (this.perNode) throw new RangeError("Can't add per-node props to node types");
        return "function" != typeof DD && (DD = pD.match(DD)), JD => {
          let FD = DD(JD);
          return void 0 === FD ? null : [this, FD]
        }
      }
    }
    xD.closedBy = new xD({
      deserialize: DD => DD.split(" ")
    }), xD.openedBy = new xD({
      deserialize: DD => DD.split(" ")
    }), xD.group = new xD({
      deserialize: DD => DD.split(" ")
    }), xD.isolate = new xD({
      deserialize: DD => {
        if (DD && "rtl" != DD && "ltr" != DD && "auto" != DD) throw new RangeError("Invalid value for isolate: " + DD);
        return DD || "auto"
      }
    }), xD.contextHash = new xD({
      perNode: !0
    }), xD.lookAhead = new xD({
      perNode: !0
    }), xD.mounted = new xD({
      perNode: !0
    });
    class dD {
      constructor(DD, JD, FD) {
        let kD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.tree = DD, this.overlay = JD, this.parser = FD, this.bracketed = kD
      }
      static get(DD) {
        return DD && DD.props && DD.props[xD.mounted.id]
      }
    }
    const uD = Object.create(null);
    class pD {
      constructor(DD, JD, FD) {
        let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.name = DD, this.props = JD, this.id = FD, this.flags = kD
      }
      static define(DD) {
        let JD = DD.props && DD.props.length ? Object.create(null) : uD,
          FD = (DD.top ? 1 : 0) | (DD.skipped ? 2 : 0) | (DD.error ? 4 : 0) | (null == DD.name ? 8 : 0),
          kD = new pD(DD.name || "", JD, DD.id, FD);
        if (DD.props)
          for (let sD of DD.props)
            if (Array.isArray(sD) || (sD = sD(kD)), sD) {
              if (sD[0].perNode) throw new RangeError("Can't store a per-node prop on a node type");
              JD[sD[0].id] = sD[1]
            } return kD
      }
      prop(DD) {
        return this.props[DD.id]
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
      is(DD) {
        if ("string" == typeof DD) {
          if (this.name == DD) return !0;
          let JD = this.prop(xD.group);
          return !!JD && JD.indexOf(DD) > -1
        }
        return this.id == DD
      }
      static match(DD) {
        let JD = Object.create(null);
        for (let FD in DD)
          for (let kD of FD.split(" ")) JD[kD] = DD[FD];
        return DD => {
          for (let FD = DD.prop(xD.group), kD = -1; kD < (FD ? FD.length : 0); kD++) {
            let sD = JD[kD < 0 ? DD.name : FD[kD]];
            if (sD) return sD
          }
        }
      }
    }
    pD.none = new pD("", Object.create(null), 0, 8);
    class zD {
      constructor(DD) {
        this.types = DD;
        for (let JD = 0; JD < DD.length; JD++)
          if (DD[JD].id != JD) throw new RangeError("Node type ids should correspond to array positions when creating a node set")
      }
      extend() {
        let DD = [];
        for (var JD = arguments.length, FD = new Array(JD), kD = 0; kD < JD; kD++) FD[kD] = arguments[kD];
        for (let sD of this.types) {
          let JD = null;
          for (let DD of FD) {
            let FD = DD(sD);
            if (FD) {
              JD || (JD = Object.assign({}, sD.props));
              let DD = FD[1],
                kD = FD[0];
              kD.combine && kD.id in JD && (DD = kD.combine(JD[kD.id], DD)), JD[kD.id] = DD
            }
          }
          DD.push(JD ? new pD(sD.name, JD, sD.id, sD.flags) : sD)
        }
        return new zD(DD)
      }
    }
    const jD = new WeakMap,
      tD = new WeakMap;
    var eD;
    ! function(DD) {
      DD[DD.ExcludeBuffers = 1] = "ExcludeBuffers", DD[DD.IncludeAnonymous = 2] = "IncludeAnonymous", DD[DD.IgnoreMounts = 4] = "IgnoreMounts", DD[DD.IgnoreOverlays = 8] = "IgnoreOverlays", DD[DD.EnterBracketed = 16] = "EnterBracketed"
    }(eD || (eD = {}));
    class yD {
      constructor(DD, JD, FD, kD, sD) {
        if (this.type = DD, this.children = JD, this.positions = FD, this.length = kD, this.props = null, sD && sD.length) {
          this.props = Object.create(null);
          for (let [DD, JD] of sD) this.props["number" == typeof DD ? DD : DD.id] = JD
        }
      }
      toString() {
        let DD = dD.get(this);
        if (DD && !DD.overlay) return DD.tree.toString();
        let JD = "";
        for (let FD of this.children) {
          let DD = FD.toString();
          DD && (JD && (JD += ","), JD += DD)
        }
        return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (JD.length ? "(" + JD + ")" : "") : JD
      }
      cursor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return new ZD(this.topNode, DD)
      }
      cursorAt(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          FD = jD.get(this) || this.topNode,
          kD = new ZD(FD);
        return kD.moveTo(DD, JD), jD.set(this, kD._tree), kD
      }
      get topNode() {
        return new SD(this, 0, 0, null)
      }
      resolve(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          FD = BD(jD.get(this) || this.topNode, DD, JD, !1);
        return jD.set(this, FD), FD
      }
      resolveInner(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          FD = BD(tD.get(this) || this.topNode, DD, JD, !0);
        return tD.set(this, FD), FD
      }
      resolveStack(DD) {
        return function(DD, JD, FD) {
          let kD = DD.resolveInner(JD, FD),
            sD = null;
          for (let UD = kD instanceof SD ? kD : kD.context.parent; UD; UD = UD.parent)
            if (UD.index < 0) {
              let DD = UD.parent;
              (sD || (sD = [kD])).push(DD.resolve(JD, FD)), UD = DD
            } else {
              let DD = dD.get(UD.tree);
              if (DD && DD.overlay && DD.overlay[0].from <= JD && DD.overlay[DD.overlay.length - 1].to >= JD) {
                let xD = new SD(DD.tree, DD.overlay[0].from + UD.from, -1, UD);
                (sD || (sD = [kD])).push(BD(xD, JD, FD, !1))
              }
            } return sD ? cD(sD) : kD
        }(this, DD, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0)
      }
      iterate(DD) {
        let {
          enter: JD,
          leave: FD,
          from: kD = 0,
          to: sD = this.length
        } = DD, UD = DD.mode || 0, xD = (UD & eD.IncludeAnonymous) > 0;
        for (let dD = this.cursor(UD | eD.IncludeAnonymous);;) {
          let DD = !1;
          if (dD.from <= sD && dD.to >= kD && (!xD && dD.type.isAnonymous || !1 !== JD(dD))) {
            if (dD.firstChild()) continue;
            DD = !0
          }
          for (; DD && FD && (xD || !dD.type.isAnonymous) && FD(dD), !dD.nextSibling();) {
            if (!dD.parent()) return;
            DD = !0
          }
        }
      }
      prop(DD) {
        return DD.perNode ? this.props ? this.props[DD.id] : void 0 : this.type.prop(DD)
      }
      get propValues() {
        let DD = [];
        if (this.props)
          for (let JD in this.props) DD.push([+JD, this.props[JD]]);
        return DD
      }
      balance() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return this.children.length <= 8 ? this : iD(pD.none, this.children, this.positions, 0, this.children.length, 0, this.length, ((DD, JD, FD) => new yD(this.type, DD, JD, FD, this.propValues)), DD.makeTree || ((DD, JD, FD) => new yD(pD.none, DD, JD, FD)))
      }
      static build(DD) {
        return function(DD) {
          var JD;
          let {
            buffer: FD,
            nodeSet: sD,
            maxBufferLength: UD = kD,
            reused: dD = [],
            minRepeatType: uD = sD.types.length
          } = DD, pD = Array.isArray(FD) ? new hD(FD, FD.length) : FD, zD = sD.types, jD = 0, tD = 0;

          function eD(DD, JD, FD, kD, xD, yD) {
            let {
              id: hD,
              start: qD,
              end: ID,
              size: cD
            } = pD, CD = tD, ZD = jD;
            if (cD < 0) {
              if (pD.next(), -1 == cD) {
                let JD = dD[hD];
                return FD.push(JD), void kD.push(qD - DD)
              }
              if (-3 == cD) return void(jD = hD);
              if (-4 == cD) return void(tD = hD);
              throw new RangeError(`Unrecognized record size: ${cD}`)
            }
            let VD, bD, TD = zD[hD],
              mD = qD - DD;
            if (ID - qD <= UD && (bD = fD(pD.pos - JD, xD))) {
              let JD = new Uint16Array(bD.size - bD.skip),
                FD = pD.pos - bD.size,
                kD = JD.length;
              for (; pD.pos > FD;) kD = nD(bD.start, JD, kD);
              VD = new rD(JD, ID - bD.start, sD), mD = bD.start - DD
            } else {
              let DD = pD.pos - cD;
              pD.next();
              let JD = [],
                FD = [],
                kD = hD >= uD ? hD : -1,
                sD = 0,
                xD = ID;
              for (; pD.pos > DD;) kD >= 0 && pD.id == kD && pD.size >= 0 ? (pD.end <= xD - UD && (LD(JD, FD, qD, sD, pD.end, xD, kD, CD, ZD), sD = JD.length, xD = pD.end), pD.next()) : yD > 2500 ? GD(qD, DD, JD, FD) : eD(qD, DD, JD, FD, kD, yD + 1);
              if (kD >= 0 && sD > 0 && sD < JD.length && LD(JD, FD, qD, sD, qD, xD, kD, CD, ZD), JD.reverse(), FD.reverse(), kD > -1 && sD > 0) {
                let DD = BD(TD, ZD);
                VD = iD(TD, JD, FD, 0, JD.length, 0, ID - qD, DD, DD)
              } else VD = SD(TD, JD, FD, ID - qD, CD - ID, ZD)
            }
            FD.push(VD), kD.push(mD)
          }

          function GD(DD, JD, FD, kD) {
            let xD = [],
              dD = 0,
              uD = -1;
            for (; pD.pos > JD;) {
              let {
                id: DD,
                start: JD,
                end: FD,
                size: kD
              } = pD;
              if (kD > 4) pD.next();
              else {
                if (uD > -1 && JD < uD) break;
                uD < 0 && (uD = FD - UD), xD.push(DD, JD, FD), dD++, pD.next()
              }
            }
            if (dD) {
              let JD = new Uint16Array(4 * dD),
                UD = xD[xD.length - 2];
              for (let DD = xD.length - 3, FD = 0; DD >= 0; DD -= 3) JD[FD++] = xD[DD], JD[FD++] = xD[DD + 1] - UD, JD[FD++] = xD[DD + 2] - UD, JD[FD++] = FD;
              FD.push(new rD(JD, xD[2] - UD, sD)), kD.push(UD - DD)
            }
          }

          function BD(DD, JD) {
            return (FD, kD, sD) => {
              let UD, dD, uD = 0,
                pD = FD.length - 1;
              if (pD >= 0 && (UD = FD[pD]) instanceof yD) {
                if (!pD && UD.type == DD && UD.length == sD) return UD;
                (dD = UD.prop(xD.lookAhead)) && (uD = kD[pD] + UD.length + dD)
              }
              return SD(DD, FD, kD, sD, uD, JD)
            }
          }

          function LD(DD, JD, FD, kD, UD, xD, dD, uD, pD) {
            let zD = [],
              jD = [];
            for (; DD.length > kD;) zD.push(DD.pop()), jD.push(JD.pop() + FD - UD);
            DD.push(SD(sD.types[dD], zD, jD, xD - UD, uD - xD, pD)), JD.push(UD - FD)
          }

          function SD(DD, JD, FD, kD, sD, UD, dD) {
            if (UD) {
              let DD = [xD.contextHash, UD];
              dD = dD ? [DD].concat(dD) : [DD]
            }
            if (sD > 25) {
              let DD = [xD.lookAhead, sD];
              dD = dD ? [DD].concat(dD) : [DD]
            }
            return new yD(DD, JD, FD, kD, dD)
          }

          function fD(DD, JD) {
            let FD = pD.fork(),
              kD = 0,
              sD = 0,
              xD = 0,
              dD = FD.end - UD,
              zD = {
                size: 0,
                start: 0,
                skip: 0
              };
            DD: for (let UD = FD.pos - DD; FD.pos > UD;) {
              let DD = FD.size;
              if (FD.id == JD && DD >= 0) {
                zD.size = kD, zD.start = sD, zD.skip = xD, xD += 4, kD += 4, FD.next();
                continue
              }
              let pD = FD.pos - DD;
              if (DD < 0 || pD < UD || FD.start < dD) break;
              let jD = FD.id >= uD ? 4 : 0,
                tD = FD.start;
              for (FD.next(); FD.pos > pD;) {
                if (FD.size < 0) {
                  if (-3 != FD.size && -4 != FD.size) break DD;
                  jD += 4
                } else FD.id >= uD && (jD += 4);
                FD.next()
              }
              sD = tD, kD += DD, xD += jD
            }
            return (JD < 0 || kD == DD) && (zD.size = kD, zD.start = sD, zD.skip = xD), zD.size > 4 ? zD : void 0
          }

          function nD(DD, JD, FD) {
            let {
              id: kD,
              start: sD,
              end: UD,
              size: xD
            } = pD;
            if (pD.next(), xD >= 0 && kD < uD) {
              let dD = FD;
              if (xD > 4) {
                let kD = pD.pos - (xD - 4);
                for (; pD.pos > kD;) FD = nD(DD, JD, FD)
              }
              JD[--FD] = dD, JD[--FD] = UD - DD, JD[--FD] = sD - DD, JD[--FD] = kD
            } else - 3 == xD ? jD = kD : -4 == xD && (tD = kD);
            return FD
          }
          let qD = [],
            ID = [];
          for (; pD.pos > 0;) eD(DD.start || 0, DD.bufferStart || 0, qD, ID, -1, 0);
          let cD = null !== (JD = DD.length) && void 0 !== JD ? JD : qD.length ? ID[0] + qD[0].length : 0;
          return new yD(zD[DD.topID], qD.reverse(), ID.reverse(), cD)
        }(DD)
      }
    }
    yD.empty = new yD(pD.none, [], [], 0);
    class hD {
      constructor(DD, JD) {
        this.buffer = DD, this.index = JD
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
        return new hD(this.buffer, this.index)
      }
    }
    class rD {
      constructor(DD, JD, FD) {
        this.buffer = DD, this.length = JD, this.set = FD
      }
      get type() {
        return pD.none
      }
      toString() {
        let DD = [];
        for (let JD = 0; JD < this.buffer.length;) DD.push(this.childString(JD)), JD = this.buffer[JD + 3];
        return DD.join(",")
      }
      childString(DD) {
        let JD = this.buffer[DD],
          FD = this.buffer[DD + 3],
          kD = this.set.types[JD],
          sD = kD.name;
        if (/\W/.test(sD) && !kD.isError && (sD = JSON.stringify(sD)), FD == (DD += 4)) return sD;
        let UD = [];
        for (; DD < FD;) UD.push(this.childString(DD)), DD = this.buffer[DD + 3];
        return sD + "(" + UD.join(",") + ")"
      }
      findChild(DD, JD, FD, kD, sD) {
        let {
          buffer: UD
        } = this, xD = -1;
        for (let dD = DD; dD != JD && !(GD(sD, kD, UD[dD + 1], UD[dD + 2]) && (xD = dD, FD > 0)); dD = UD[dD + 3]);
        return xD
      }
      slice(DD, JD, FD) {
        let kD = this.buffer,
          sD = new Uint16Array(JD - DD),
          UD = 0;
        for (let xD = DD, dD = 0; xD < JD;) {
          sD[dD++] = kD[xD++], sD[dD++] = kD[xD++] - FD;
          let JD = sD[dD++] = kD[xD++] - FD;
          sD[dD++] = kD[xD++] - DD, UD = Math.max(UD, JD)
        }
        return new rD(sD, UD, this.set)
      }
    }

    function GD(DD, JD, FD, kD) {
      switch (DD) {
        case -2:
          return FD < JD;
        case -1:
          return kD >= JD && FD < JD;
        case 0:
          return FD < JD && kD > JD;
        case 1:
          return FD <= JD && kD > JD;
        case 2:
          return kD > JD;
        case 4:
          return !0
      }
    }

    function BD(DD, JD, FD, kD) {
      for (var sD; DD.from == DD.to || (FD < 1 ? DD.from >= JD : DD.from > JD) || (FD > -1 ? DD.to <= JD : DD.to < JD);) {
        let JD = !kD && DD instanceof SD && DD.index < 0 ? null : DD.parent;
        if (!JD) return DD;
        DD = JD
      }
      let UD = kD ? 0 : eD.IgnoreOverlays;
      if (kD)
        for (let xD = DD, dD = xD.parent; dD; xD = dD, dD = xD.parent) xD instanceof SD && xD.index < 0 && (null === (sD = dD.enter(JD, FD, UD)) || void 0 === sD ? void 0 : sD.from) != xD.from && (DD = dD);
      for (;;) {
        let kD = DD.enter(JD, FD, UD);
        if (!kD) return DD;
        DD = kD
      }
    }
    class LD {
      cursor() {
        return new ZD(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)
      }
      getChild(DD) {
        let JD = fD(this, DD, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null);
        return JD.length ? JD[0] : null
      }
      getChildren(DD) {
        return fD(this, DD, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
      }
      resolve(DD) {
        return BD(this, DD, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !1)
      }
      resolveInner(DD) {
        return BD(this, DD, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !0)
      }
      matchContext(DD) {
        return nD(this.parent, DD)
      }
      enterUnfinishedNodesBefore(DD) {
        let JD = this.childBefore(DD),
          FD = this;
        for (; JD;) {
          let DD = JD.lastChild;
          if (!DD || DD.to != JD.to) break;
          DD.type.isError && DD.from == DD.to ? (FD = JD, JD = DD.prevSibling) : JD = DD
        }
        return FD
      }
      get node() {
        return this
      }
      get next() {
        return this.parent
      }
    }
    class SD extends LD {
      constructor(DD, JD, FD, kD) {
        super(), this._tree = DD, this.from = JD, this.index = FD, this._parent = kD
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
      nextChild(DD, JD, FD, kD) {
        let sD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        for (let UD = this;;) {
          for (let {
              children: xD,
              positions: uD
            } = UD._tree, pD = JD > 0 ? xD.length : -1; DD != pD; DD += JD) {
            let pD, zD = xD[DD],
              jD = uD[DD] + UD.from;
            if (sD & eD.EnterBracketed && zD instanceof yD && (pD = dD.get(zD)) && !pD.overlay && pD.bracketed && FD >= jD && FD <= jD + zD.length || GD(kD, FD, jD, jD + zD.length))
              if (zD instanceof rD) {
                if (sD & eD.ExcludeBuffers) continue;
                let xD = zD.findChild(0, zD.buffer.length, JD, FD - jD, kD);
                if (xD > -1) return new ID(new qD(UD, zD, DD, jD), null, xD)
              } else if (sD & eD.IncludeAnonymous || !zD.type.isAnonymous || VD(zD)) {
              let xD;
              if (!(sD & eD.IgnoreMounts) && (xD = dD.get(zD)) && !xD.overlay) return new SD(xD.tree, jD, DD, UD);
              let uD = new SD(zD, jD, DD, UD);
              return sD & eD.IncludeAnonymous || !uD.type.isAnonymous ? uD : uD.nextChild(JD < 0 ? zD.children.length - 1 : 0, JD, FD, kD, sD)
            }
          }
          if (sD & eD.IncludeAnonymous || !UD.type.isAnonymous) return null;
          if (DD = UD.index >= 0 ? UD.index + JD : JD < 0 ? -1 : UD._parent._tree.children.length, UD = UD._parent, !UD) return null
        }
      }
      get firstChild() {
        return this.nextChild(0, 1, 0, 4)
      }
      get lastChild() {
        return this.nextChild(this._tree.children.length - 1, -1, 0, 4)
      }
      childAfter(DD) {
        return this.nextChild(0, 1, DD, 2)
      }
      childBefore(DD) {
        return this.nextChild(this._tree.children.length - 1, -1, DD, -2)
      }
      prop(DD) {
        return this._tree.prop(DD)
      }
      enter(DD, JD) {
        let FD, kD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (!(kD & eD.IgnoreOverlays) && (FD = dD.get(this._tree)) && FD.overlay) {
          let sD = DD - this.from,
            UD = kD & eD.EnterBracketed && FD.bracketed;
          for (let {
              from: DD,
              to: kD
            }
            of FD.overlay)
            if ((JD > 0 || UD ? DD <= sD : DD < sD) && (JD < 0 || UD ? kD >= sD : kD > sD)) return new SD(FD.tree, FD.overlay[0].from + this.from, -1, this)
        }
        return this.nextChild(0, 1, DD, JD, kD)
      }
      nextSignificantParent() {
        let DD = this;
        for (; DD.type.isAnonymous && DD._parent;) DD = DD._parent;
        return DD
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

    function fD(DD, JD, FD, kD) {
      let sD = DD.cursor(),
        UD = [];
      if (!sD.firstChild()) return UD;
      if (null != FD)
        for (let xD = !1; !xD;)
          if (xD = sD.type.is(FD), !sD.nextSibling()) return UD;
      for (;;) {
        if (null != kD && sD.type.is(kD)) return UD;
        if (sD.type.is(JD) && UD.push(sD.node), !sD.nextSibling()) return null == kD ? UD : []
      }
    }

    function nD(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : JD.length - 1;
      for (let kD = DD; FD >= 0; kD = kD.parent) {
        if (!kD) return !1;
        if (!kD.type.isAnonymous) {
          if (JD[FD] && JD[FD] != kD.name) return !1;
          FD--
        }
      }
      return !0
    }
    class qD {
      constructor(DD, JD, FD, kD) {
        this.parent = DD, this.buffer = JD, this.index = FD, this.start = kD
      }
    }
    class ID extends LD {
      get name() {
        return this.type.name
      }
      get from() {
        return this.context.start + this.context.buffer.buffer[this.index + 1]
      }
      get to() {
        return this.context.start + this.context.buffer.buffer[this.index + 2]
      }
      constructor(DD, JD, FD) {
        super(), this.context = DD, this._parent = JD, this.index = FD, this.type = DD.buffer.set.types[DD.buffer.buffer[FD]]
      }
      child(DD, JD, FD) {
        let {
          buffer: kD
        } = this.context, sD = kD.findChild(this.index + 4, kD.buffer[this.index + 3], DD, JD - this.context.start, FD);
        return sD < 0 ? null : new ID(this.context, this, sD)
      }
      get firstChild() {
        return this.child(1, 0, 4)
      }
      get lastChild() {
        return this.child(-1, 0, 4)
      }
      childAfter(DD) {
        return this.child(1, DD, 2)
      }
      childBefore(DD) {
        return this.child(-1, DD, -2)
      }
      prop(DD) {
        return this.type.prop(DD)
      }
      enter(DD, JD) {
        if ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0) & eD.ExcludeBuffers) return null;
        let {
          buffer: FD
        } = this.context, kD = FD.findChild(this.index + 4, FD.buffer[this.index + 3], JD > 0 ? 1 : -1, DD - this.context.start, JD);
        return kD < 0 ? null : new ID(this.context, this, kD)
      }
      get parent() {
        return this._parent || this.context.parent.nextSignificantParent()
      }
      externalSibling(DD) {
        return this._parent ? null : this.context.parent.nextChild(this.context.index + DD, DD, 0, 4)
      }
      get nextSibling() {
        let {
          buffer: DD
        } = this.context, JD = DD.buffer[this.index + 3];
        return JD < (this._parent ? DD.buffer[this._parent.index + 3] : DD.buffer.length) ? new ID(this.context, this._parent, JD) : this.externalSibling(1)
      }
      get prevSibling() {
        let {
          buffer: DD
        } = this.context, JD = this._parent ? this._parent.index + 4 : 0;
        return this.index == JD ? this.externalSibling(-1) : new ID(this.context, this._parent, DD.findChild(JD, this.index, -1, 0, 4))
      }
      get tree() {
        return null
      }
      toTree() {
        let DD = [],
          JD = [],
          {
            buffer: FD
          } = this.context,
          kD = this.index + 4,
          sD = FD.buffer[this.index + 3];
        if (sD > kD) {
          let UD = FD.buffer[this.index + 1];
          DD.push(FD.slice(kD, sD, UD)), JD.push(0)
        }
        return new yD(this.type, DD, JD, this.to - this.from)
      }
      toString() {
        return this.context.buffer.childString(this.index)
      }
    }

    function cD(DD) {
      if (!DD.length) return null;
      let JD = 0,
        FD = DD[0];
      for (let UD = 1; UD < DD.length; UD++) {
        let kD = DD[UD];
        (kD.from > FD.from || kD.to < FD.to) && (FD = kD, JD = UD)
      }
      let kD = FD instanceof SD && FD.index < 0 ? null : FD.parent,
        sD = DD.slice();
      return kD ? sD[JD] = kD : sD.splice(JD, 1), new CD(sD, FD)
    }
    class CD {
      constructor(DD, JD) {
        this.heads = DD, this.node = JD
      }
      get next() {
        return cD(this.heads)
      }
    }
    class ZD {
      get name() {
        return this.type.name
      }
      constructor(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = JD & ~eD.EnterBracketed, DD instanceof SD) this.yieldNode(DD);
        else {
          this._tree = DD.context.parent, this.buffer = DD.context;
          for (let JD = DD._parent; JD; JD = JD._parent) this.stack.unshift(JD.index);
          this.bufferNode = DD, this.yieldBuf(DD.index)
        }
      }
      yieldNode(DD) {
        return !!DD && (this._tree = DD, this.type = DD.type, this.from = DD.from, this.to = DD.to, !0)
      }
      yieldBuf(DD, JD) {
        this.index = DD;
        let {
          start: FD,
          buffer: kD
        } = this.buffer;
        return this.type = JD || kD.set.types[kD.buffer[DD]], this.from = FD + kD.buffer[DD + 1], this.to = FD + kD.buffer[DD + 2], !0
      }
      yield(DD) {
        return !!DD && (DD instanceof SD ? (this.buffer = null, this.yieldNode(DD)) : (this.buffer = DD.context, this.yieldBuf(DD.index, DD.type)))
      }
      toString() {
        return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString()
      }
      enterChild(DD, JD, FD) {
        if (!this.buffer) return this.yield(this._tree.nextChild(DD < 0 ? this._tree._tree.children.length - 1 : 0, DD, JD, FD, this.mode));
        let {
          buffer: kD
        } = this.buffer, sD = kD.findChild(this.index + 4, kD.buffer[this.index + 3], DD, JD - this.buffer.start, FD);
        return !(sD < 0) && (this.stack.push(this.index), this.yieldBuf(sD))
      }
      firstChild() {
        return this.enterChild(1, 0, 4)
      }
      lastChild() {
        return this.enterChild(-1, 0, 4)
      }
      childAfter(DD) {
        return this.enterChild(1, DD, 2)
      }
      childBefore(DD) {
        return this.enterChild(-1, DD, -2)
      }
      enter(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.mode;
        return this.buffer ? !(FD & eD.ExcludeBuffers) && this.enterChild(1, DD, JD) : this.yield(this._tree.enter(DD, JD, FD))
      }
      parent() {
        if (!this.buffer) return this.yieldNode(this.mode & eD.IncludeAnonymous ? this._tree._parent : this._tree.parent);
        if (this.stack.length) return this.yieldBuf(this.stack.pop());
        let DD = this.mode & eD.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
        return this.buffer = null, this.yieldNode(DD)
      }
      sibling(DD) {
        if (!this.buffer) return !!this._tree._parent && this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + DD, DD, 0, 4, this.mode));
        let {
          buffer: JD
        } = this.buffer, FD = this.stack.length - 1;
        if (DD < 0) {
          let DD = FD < 0 ? 0 : this.stack[FD] + 4;
          if (this.index != DD) return this.yieldBuf(JD.findChild(DD, this.index, -1, 0, 4))
        } else {
          let DD = JD.buffer[this.index + 3];
          if (DD < (FD < 0 ? JD.buffer.length : JD.buffer[this.stack[FD] + 3])) return this.yieldBuf(DD)
        }
        return FD < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + DD, DD, 0, 4, this.mode))
      }
      nextSibling() {
        return this.sibling(1)
      }
      prevSibling() {
        return this.sibling(-1)
      }
      atLastNode(DD) {
        let JD, FD, {
          buffer: kD
        } = this;
        if (kD) {
          if (DD > 0) {
            if (this.index < kD.buffer.buffer.length) return !1
          } else
            for (let DD = 0; DD < this.index; DD++)
              if (kD.buffer.buffer[DD + 3] < this.index) return !1;
          ({
            index: JD,
            parent: FD
          } = kD)
        } else({
          index: JD,
          _parent: FD
        } = this._tree);
        for (; FD;
          ({
            index: JD,
            _parent: FD
          } = FD))
          if (JD > -1)
            for (let kD = JD + DD, sD = DD < 0 ? -1 : FD._tree.children.length; kD != sD; kD += DD) {
              let DD = FD._tree.children[kD];
              if (this.mode & eD.IncludeAnonymous || DD instanceof rD || !DD.type.isAnonymous || VD(DD)) return !1
            }
        return !0
      }
      move(DD, JD) {
        if (JD && this.enterChild(DD, 0, 4)) return !0;
        for (;;) {
          if (this.sibling(DD)) return !0;
          if (this.atLastNode(DD) || !this.parent()) return !1
        }
      }
      next() {
        let DD = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(1, DD)
      }
      prev() {
        let DD = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(-1, DD)
      }
      moveTo(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        for (;
          (this.from == this.to || (JD < 1 ? this.from >= DD : this.from > DD) || (JD > -1 ? this.to <= DD : this.to < DD)) && this.parent(););
        for (; this.enterChild(1, DD, JD););
        return this
      }
      get node() {
        if (!this.buffer) return this._tree;
        let DD = this.bufferNode,
          JD = null,
          FD = 0;
        if (DD && DD.context == this.buffer) DD: for (let kD = this.index, sD = this.stack.length; sD >= 0;) {
          for (let UD = DD; UD; UD = UD._parent)
            if (UD.index == kD) {
              if (kD == this.index) return UD;
              JD = UD, FD = sD + 1;
              break DD
            } kD = this.stack[--sD]
        }
        for (let kD = FD; kD < this.stack.length; kD++) JD = new ID(this.buffer, JD, this.stack[kD]);
        return this.bufferNode = new ID(this.buffer, JD, this.index)
      }
      get tree() {
        return this.buffer ? null : this._tree._tree
      }
      iterate(DD, JD) {
        for (let FD = 0;;) {
          let kD = !1;
          if (this.type.isAnonymous || !1 !== DD(this)) {
            if (this.firstChild()) {
              FD++;
              continue
            }
            this.type.isAnonymous || (kD = !0)
          }
          for (;;) {
            if (kD && JD && JD(this), kD = this.type.isAnonymous, !FD) return;
            if (this.nextSibling()) break;
            this.parent(), FD--, kD = !0
          }
        }
      }
      matchContext(DD) {
        if (!this.buffer) return nD(this.node.parent, DD);
        let {
          buffer: JD
        } = this.buffer, {
          types: FD
        } = JD.set;
        for (let kD = DD.length - 1, sD = this.stack.length - 1; kD >= 0; sD--) {
          if (sD < 0) return nD(this._tree, DD, kD);
          let UD = FD[JD.buffer[this.stack[sD]]];
          if (!UD.isAnonymous) {
            if (DD[kD] && DD[kD] != UD.name) return !1;
            kD--
          }
        }
        return !0
      }
    }

    function VD(DD) {
      return DD.children.some((DD => DD instanceof rD || !DD.type.isAnonymous || VD(DD)))
    }
    const bD = new WeakMap;

    function TD(DD, JD) {
      if (!DD.isAnonymous || JD instanceof rD || JD.type != DD) return 1;
      let FD = bD.get(JD);
      if (null == FD) {
        FD = 1;
        for (let kD of JD.children) {
          if (kD.type != DD || !(kD instanceof yD)) {
            FD = 1;
            break
          }
          FD += TD(DD, kD)
        }
        bD.set(JD, FD)
      }
      return FD
    }

    function iD(DD, JD, FD, kD, sD, UD, xD, dD, uD) {
      let pD = 0;
      for (let eD = kD; eD < sD; eD++) pD += TD(DD, JD[eD]);
      let zD = Math.ceil(1.5 * pD / 8),
        jD = [],
        tD = [];
      return function JD(FD, kD, sD, xD, dD) {
        for (let pD = sD; pD < xD;) {
          let sD = pD,
            eD = kD[pD],
            yD = TD(DD, FD[pD]);
          for (pD++; pD < xD; pD++) {
            let JD = TD(DD, FD[pD]);
            if (yD + JD >= zD) break;
            yD += JD
          }
          if (pD == sD + 1) {
            if (yD > zD) {
              let DD = FD[sD];
              JD(DD.children, DD.positions, 0, DD.children.length, kD[sD] + dD);
              continue
            }
            jD.push(FD[sD])
          } else {
            let JD = kD[pD - 1] + FD[pD - 1].length - eD;
            jD.push(iD(DD, FD, kD, sD, pD, eD, JD, null, uD))
          }
          tD.push(eD + dD - UD)
        }
      }(JD, FD, kD, sD, 0), (dD || uD)(jD, tD, xD)
    }
    class mD {
      constructor() {
        this.map = new WeakMap
      }
      setBuffer(DD, JD, FD) {
        let kD = this.map.get(DD);
        kD || this.map.set(DD, kD = new Map), kD.set(JD, FD)
      }
      getBuffer(DD, JD) {
        let FD = this.map.get(DD);
        return FD && FD.get(JD)
      }
      set(DD, JD) {
        DD instanceof ID ? this.setBuffer(DD.context.buffer, DD.index, JD) : DD instanceof SD && this.map.set(DD.tree, JD)
      }
      get(DD) {
        return DD instanceof ID ? this.getBuffer(DD.context.buffer, DD.index) : DD instanceof SD ? this.map.get(DD.tree) : void 0
      }
      cursorSet(DD, JD) {
        DD.buffer ? this.setBuffer(DD.buffer.buffer, DD.index, JD) : this.map.set(DD.tree, JD)
      }
      cursorGet(DD) {
        return DD.buffer ? this.getBuffer(DD.buffer.buffer, DD.index) : this.map.get(DD.tree)
      }
    }
    class KD {
      constructor(DD, JD, FD, kD) {
        let sD = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          UD = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.from = DD, this.to = JD, this.tree = FD, this.offset = kD, this.open = (sD ? 1 : 0) | (UD ? 2 : 0)
      }
      get openStart() {
        return (1 & this.open) > 0
      }
      get openEnd() {
        return (2 & this.open) > 0
      }
      static addTree(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          kD = [new KD(0, DD.length, DD, 0, !1, FD)];
        for (let sD of JD) sD.to > DD.length && kD.push(sD);
        return kD
      }
      static applyChanges(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
        if (!JD.length) return DD;
        let kD = [],
          sD = 1,
          UD = DD.length ? DD[0] : null;
        for (let xD = 0, dD = 0, uD = 0;; xD++) {
          let pD = xD < JD.length ? JD[xD] : null,
            zD = pD ? pD.fromA : 1e9;
          if (zD - dD >= FD)
            for (; UD && UD.from < zD;) {
              let JD = UD;
              if (dD >= JD.from || zD <= JD.to || uD) {
                let DD = Math.max(JD.from, dD) - uD,
                  FD = Math.min(JD.to, zD) - uD;
                JD = DD >= FD ? null : new KD(DD, FD, JD.tree, JD.offset + uD, xD > 0, !!pD)
              }
              if (JD && kD.push(JD), UD.to > zD) break;
              UD = sD < DD.length ? DD[sD++] : null
            }
          if (!pD) break;
          dD = pD.toA, uD = pD.toA - pD.toB
        }
        return kD
      }
    }
    class ED {
      startParse(DD, JD, FD) {
        return "string" == typeof DD && (DD = new YD(DD)), FD = FD ? FD.length ? FD.map((DD => new UD(DD.from, DD.to))) : [new UD(0, 0)] : [new UD(0, DD.length)], this.createParse(DD, JD || [], FD)
      }
      parse(DD, JD, FD) {
        let kD = this.startParse(DD, JD, FD);
        for (;;) {
          let DD = kD.advance();
          if (DD) return DD
        }
      }
    }
    class YD {
      constructor(DD) {
        this.string = DD
      }
      get length() {
        return this.string.length
      }
      chunk(DD) {
        return this.string.slice(DD)
      }
      get lineChunks() {
        return !1
      }
      read(DD, JD) {
        return this.string.slice(DD, JD)
      }
    }
    new xD({
      perNode: !0
    })
  },
  55474: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => tD,
      d: () => uD,
      e: () => jD,
      g: () => bD
    });
    var kD = FD(55467);
    let sD = 0;
    class UD {
      constructor(DD, JD, FD, kD) {
        this.name = DD, this.set = JD, this.base = FD, this.modified = kD, this.id = sD++
      }
      toString() {
        let {
          name: DD
        } = this;
        for (let JD of this.modified) JD.name && (DD = `${JD.name}(${DD})`);
        return DD
      }
      static define(DD, JD) {
        let FD = "string" == typeof DD ? DD : "?";
        if (DD instanceof UD && (JD = DD), null === JD || void 0 === JD ? void 0 : JD.base) throw new Error("Can not derive from a modified tag");
        let kD = new UD(FD, [], null, []);
        if (kD.set.push(kD), JD)
          for (let sD of JD.set) kD.set.push(sD);
        return kD
      }
      static defineModifier(DD) {
        let JD = new dD(DD);
        return DD => DD.modified.indexOf(JD) > -1 ? DD : dD.get(DD.base || DD, DD.modified.concat(JD).sort(((DD, JD) => DD.id - JD.id)))
      }
    }
    let xD = 0;
    class dD {
      constructor(DD) {
        this.name = DD, this.instances = [], this.id = xD++
      }
      static get(DD, JD) {
        if (!JD.length) return DD;
        let FD = JD[0].instances.find((FD => {
          return FD.base == DD && (kD = JD, sD = FD.modified, kD.length == sD.length && kD.every(((DD, JD) => DD == sD[JD])));
          var kD, sD
        }));
        if (FD) return FD;
        let kD = [],
          sD = new UD(DD.name, kD, DD, JD);
        for (let UD of JD) UD.instances.push(sD);
        let xD = function(DD) {
          let JD = [
            []
          ];
          for (let FD = 0; FD < DD.length; FD++)
            for (let kD = 0, sD = JD.length; kD < sD; kD++) JD.push(JD[kD].concat(DD[FD]));
          return JD.sort(((DD, JD) => JD.length - DD.length))
        }(JD);
        for (let UD of DD.set)
          if (!UD.modified.length)
            for (let DD of xD) kD.push(dD.get(UD, DD));
        return sD
      }
    }

    function uD(DD) {
      let JD = Object.create(null);
      for (let FD in DD) {
        let kD = DD[FD];
        Array.isArray(kD) || (kD = [kD]);
        for (let DD of FD.split(" "))
          if (DD) {
            let FD = [],
              sD = 2,
              UD = DD;
            for (let JD = 0;;) {
              if ("..." == UD && JD > 0 && JD + 3 == DD.length) {
                sD = 1;
                break
              }
              let kD = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(UD);
              if (!kD) throw new RangeError("Invalid path: " + DD);
              if (FD.push("*" == kD[0] ? "" : '"' == kD[0][0] ? JSON.parse(kD[0]) : kD[0]), JD += kD[0].length, JD == DD.length) break;
              let xD = DD[JD++];
              if (JD == DD.length && "!" == xD) {
                sD = 0;
                break
              }
              if ("/" != xD) throw new RangeError("Invalid path: " + DD);
              UD = DD.slice(JD)
            }
            let xD = FD.length - 1,
              dD = FD[xD];
            if (!dD) throw new RangeError("Invalid path: " + DD);
            let uD = new zD(kD, sD, xD > 0 ? FD.slice(0, xD) : null);
            JD[dD] = uD.sort(JD[dD])
          }
      }
      return pD.add(JD)
    }
    const pD = new kD.h({
      combine(DD, JD) {
        let FD, kD, sD;
        for (; DD || JD;) {
          if (!DD || JD && DD.depth >= JD.depth ? (sD = JD, JD = JD.next) : (sD = DD, DD = DD.next), FD && FD.mode == sD.mode && !sD.context && !FD.context) continue;
          let UD = new zD(sD.tags, sD.mode, sD.context);
          FD ? FD.next = UD : kD = UD, FD = UD
        }
        return kD
      }
    });
    class zD {
      constructor(DD, JD, FD, kD) {
        this.tags = DD, this.mode = JD, this.context = FD, this.next = kD
      }
      get opaque() {
        return 0 == this.mode
      }
      get inherit() {
        return 1 == this.mode
      }
      sort(DD) {
        return !DD || DD.depth < this.depth ? (this.next = DD, this) : (DD.next = this.sort(DD.next), DD)
      }
      get depth() {
        return this.context ? this.context.length : 0
      }
    }

    function jD(DD, JD) {
      let FD = Object.create(null);
      for (let UD of DD)
        if (Array.isArray(UD.tag))
          for (let DD of UD.tag) FD[DD.id] = UD.class;
        else FD[UD.tag.id] = UD.class;
      let {
        scope: kD,
        all: sD = null
      } = JD || {};
      return {
        style: DD => {
          let JD = sD;
          for (let kD of DD)
            for (let DD of kD.set) {
              let kD = FD[DD.id];
              if (kD) {
                JD = JD ? JD + " " + kD : kD;
                break
              }
            }
          return JD
        },
        scope: kD
      }
    }

    function tD(DD, JD, FD) {
      let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        sD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : DD.length,
        UD = new eD(kD, Array.isArray(JD) ? JD : [JD], FD);
      UD.highlightRange(DD.cursor(), kD, sD, "", UD.highlighters), UD.flush(sD)
    }
    zD.empty = new zD([], 2, null);
    class eD {
      constructor(DD, JD, FD) {
        this.at = DD, this.highlighters = JD, this.span = FD, this.class = ""
      }
      startSpan(DD, JD) {
        JD != this.class && (this.flush(DD), DD > this.at && (this.at = DD), this.class = JD)
      }
      flush(DD) {
        DD > this.at && this.class && this.span(this.at, DD, this.class)
      }
      highlightRange(DD, JD, FD, sD, UD) {
        let {
          type: xD,
          from: dD,
          to: uD
        } = DD;
        if (dD >= FD || uD <= JD) return;
        xD.isTop && (UD = this.highlighters.filter((DD => !DD.scope || DD.scope(xD))));
        let jD = sD,
          tD = function(DD) {
            let JD = DD.type.prop(pD);
            for (; JD && JD.context && !DD.matchContext(JD.context);) JD = JD.next;
            return JD || null
          }(DD) || zD.empty,
          eD = function(DD, JD) {
            let FD = null;
            for (let kD of DD) {
              let DD = kD.style(JD);
              DD && (FD = FD ? FD + " " + DD : DD)
            }
            return FD
          }(UD, tD.tags);
        if (eD && (jD && (jD += " "), jD += eD, 1 == tD.mode && (sD += (sD ? " " : "") + eD)), this.startSpan(Math.max(JD, dD), jD), tD.opaque) return;
        let yD = DD.tree && DD.tree.prop(kD.h.mounted);
        if (yD && yD.overlay) {
          let kD = DD.node.enter(yD.overlay[0].from + dD, 1),
            xD = this.highlighters.filter((DD => !DD.scope || DD.scope(yD.tree.type))),
            pD = DD.firstChild();
          for (let zD = 0, tD = dD;; zD++) {
            let eD = zD < yD.overlay.length ? yD.overlay[zD] : null,
              hD = eD ? eD.from + dD : uD,
              rD = Math.max(JD, tD),
              GD = Math.min(FD, hD);
            if (rD < GD && pD)
              for (; DD.from < GD && (this.highlightRange(DD, rD, GD, sD, UD), this.startSpan(Math.min(GD, DD.to), jD), !(DD.to >= hD) && DD.nextSibling()););
            if (!eD || hD > FD) break;
            tD = eD.to + dD, tD > JD && (this.highlightRange(kD.cursor(), Math.max(JD, eD.from + dD), Math.min(FD, tD), "", xD), this.startSpan(Math.min(FD, tD), jD))
          }
          pD && DD.parent()
        } else if (DD.firstChild()) {
          yD && (sD = "");
          do {
            if (!(DD.to <= JD)) {
              if (DD.from >= FD) break;
              this.highlightRange(DD, JD, FD, sD, UD), this.startSpan(Math.min(FD, DD.to), jD)
            }
          } while (DD.nextSibling());
          DD.parent()
        }
      }
    }
    const yD = UD.define,
      hD = yD(),
      rD = yD(),
      GD = yD(rD),
      BD = yD(rD),
      LD = yD(),
      SD = yD(LD),
      fD = yD(LD),
      nD = yD(),
      qD = yD(nD),
      ID = yD(),
      cD = yD(),
      CD = yD(),
      ZD = yD(CD),
      VD = yD(),
      bD = {
        comment: hD,
        lineComment: yD(hD),
        blockComment: yD(hD),
        docComment: yD(hD),
        name: rD,
        variableName: yD(rD),
        typeName: GD,
        tagName: yD(GD),
        propertyName: BD,
        attributeName: yD(BD),
        className: yD(rD),
        labelName: yD(rD),
        namespace: yD(rD),
        macroName: yD(rD),
        literal: LD,
        string: SD,
        docString: yD(SD),
        character: yD(SD),
        attributeValue: yD(SD),
        number: fD,
        integer: yD(fD),
        float: yD(fD),
        bool: yD(LD),
        regexp: yD(LD),
        escape: yD(LD),
        color: yD(LD),
        url: yD(LD),
        keyword: ID,
        self: yD(ID),
        null: yD(ID),
        atom: yD(ID),
        unit: yD(ID),
        modifier: yD(ID),
        operatorKeyword: yD(ID),
        controlKeyword: yD(ID),
        definitionKeyword: yD(ID),
        moduleKeyword: yD(ID),
        operator: cD,
        derefOperator: yD(cD),
        arithmeticOperator: yD(cD),
        logicOperator: yD(cD),
        bitwiseOperator: yD(cD),
        compareOperator: yD(cD),
        updateOperator: yD(cD),
        definitionOperator: yD(cD),
        typeOperator: yD(cD),
        controlOperator: yD(cD),
        punctuation: CD,
        separator: yD(CD),
        bracket: ZD,
        angleBracket: yD(ZD),
        squareBracket: yD(ZD),
        paren: yD(ZD),
        brace: yD(ZD),
        content: nD,
        heading: qD,
        heading1: yD(qD),
        heading2: yD(qD),
        heading3: yD(qD),
        heading4: yD(qD),
        heading5: yD(qD),
        heading6: yD(qD),
        contentSeparator: yD(nD),
        list: yD(nD),
        quote: yD(nD),
        emphasis: yD(nD),
        strong: yD(nD),
        link: yD(nD),
        monospace: yD(nD),
        strikethrough: yD(nD),
        inserted: yD(),
        deleted: yD(),
        changed: yD(),
        invalid: yD(),
        meta: VD,
        documentMeta: yD(VD),
        annotation: yD(VD),
        processingInstruction: yD(VD),
        definition: UD.defineModifier("definition"),
        constant: UD.defineModifier("constant"),
        function: UD.defineModifier("function"),
        standard: UD.defineModifier("standard"),
        local: UD.defineModifier("local"),
        special: UD.defineModifier("special")
      };
    for (let TD in bD) {
      let DD = bD[TD];
      DD instanceof UD && (DD.name = TD)
    }
    jD([{
      tag: bD.link,
      class: "tok-link"
    }, {
      tag: bD.heading,
      class: "tok-heading"
    }, {
      tag: bD.emphasis,
      class: "tok-emphasis"
    }, {
      tag: bD.strong,
      class: "tok-strong"
    }, {
      tag: bD.keyword,
      class: "tok-keyword"
    }, {
      tag: bD.atom,
      class: "tok-atom"
    }, {
      tag: bD.bool,
      class: "tok-bool"
    }, {
      tag: bD.url,
      class: "tok-url"
    }, {
      tag: bD.labelName,
      class: "tok-labelName"
    }, {
      tag: bD.inserted,
      class: "tok-inserted"
    }, {
      tag: bD.deleted,
      class: "tok-deleted"
    }, {
      tag: bD.literal,
      class: "tok-literal"
    }, {
      tag: bD.string,
      class: "tok-string"
    }, {
      tag: bD.number,
      class: "tok-number"
    }, {
      tag: [bD.regexp, bD.escape, bD.special(bD.string)],
      class: "tok-string2"
    }, {
      tag: bD.variableName,
      class: "tok-variableName"
    }, {
      tag: bD.local(bD.variableName),
      class: "tok-variableName tok-local"
    }, {
      tag: bD.definition(bD.variableName),
      class: "tok-variableName tok-definition"
    }, {
      tag: bD.special(bD.variableName),
      class: "tok-variableName2"
    }, {
      tag: bD.definition(bD.propertyName),
      class: "tok-propertyName tok-definition"
    }, {
      tag: bD.typeName,
      class: "tok-typeName"
    }, {
      tag: bD.namespace,
      class: "tok-namespace"
    }, {
      tag: bD.className,
      class: "tok-className"
    }, {
      tag: bD.macroName,
      class: "tok-macroName"
    }, {
      tag: bD.propertyName,
      class: "tok-propertyName"
    }, {
      tag: bD.operator,
      class: "tok-operator"
    }, {
      tag: bD.comment,
      class: "tok-comment"
    }, {
      tag: bD.meta,
      class: "tok-meta"
    }, {
      tag: bD.invalid,
      class: "tok-invalid"
    }, {
      tag: bD.punctuation,
      class: "tok-punctuation"
    }])
  },
  55487: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => dD.h,
      f: () => xD.s,
      i: () => xD.C,
      k: () => xD.G,
      l: () => dD.m,
      o: () => qF,
      s: () => dD.M,
      v: () => dD.cb
    });
    var kD = FD(1777),
      sD = FD(1771),
      UD = FD(66),
      xD = FD(55429),
      dD = FD(55436),
      uD = FD(55459),
      pD = FD(55467);

    function zD(DD, JD) {
      return FD => {
        let {
          state: kD,
          dispatch: sD
        } = FD;
        if (kD.readOnly) return !1;
        let UD = DD(JD, kD);
        return !!UD && (sD(kD.update(UD)), !0)
      }
    }
    const jD = zD(GD, 0),
      tD = zD(rD, 0),
      eD = zD(((DD, JD) => rD(DD, JD, function(DD) {
        let JD = [];
        for (let FD of DD.selection.xt) {
          let kD = DD.doc.lineAt(FD.from),
            sD = FD.to <= kD.to ? kD : DD.doc.lineAt(FD.to);
          sD.from > kD.from && sD.from == FD.to && (sD = FD.to == kD.to + 1 ? kD : DD.doc.lineAt(FD.to - 1));
          let UD = JD.length - 1;
          UD >= 0 && JD[UD].to > kD.from ? JD[UD].to = sD.to : JD.push({
            from: kD.from + /^\s*/.exec(kD.text)[0].length,
            to: sD.to
          })
        }
        return JD
      }(JD))), 0);

    function yD(DD, JD) {
      let FD = DD.languageDataAt("commentTokens", JD, 1);
      return FD.length ? FD[0] : {}
    }
    const hD = 50;

    function rD(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : JD.selection.xt,
        kD = FD.map((DD => yD(JD, DD.from).block));
      if (!kD.every((DD => DD))) return null;
      let sD = FD.map(((DD, FD) => function(DD, JD, FD, kD) {
        let sD, UD, {
            open: xD,
            close: dD
          } = JD,
          uD = DD.sliceDoc(FD - hD, FD),
          pD = DD.sliceDoc(kD, kD + hD),
          zD = /\s*$/.exec(uD)[0].length,
          jD = /^\s*/.exec(pD)[0].length,
          tD = uD.length - zD;
        if (uD.slice(tD - xD.length, tD) == xD && pD.slice(jD, jD + dD.length) == dD) return {
          open: {
            pos: FD - zD,
            margin: zD && 1
          },
          close: {
            pos: kD + jD,
            margin: jD && 1
          }
        };
        kD - FD <= 2 * hD ? sD = UD = DD.sliceDoc(FD, kD) : (sD = DD.sliceDoc(FD, FD + hD), UD = DD.sliceDoc(kD - hD, kD));
        let eD = /^\s*/.exec(sD)[0].length,
          yD = /\s*$/.exec(UD)[0].length,
          rD = UD.length - yD - dD.length;
        return sD.slice(eD, eD + xD.length) == xD && UD.slice(rD, rD + dD.length) == dD ? {
          open: {
            pos: FD + eD + xD.length,
            margin: /\s/.test(sD.charAt(eD + xD.length)) ? 1 : 0
          },
          close: {
            pos: kD - yD - dD.length,
            margin: /\s/.test(UD.charAt(rD - 1)) ? 1 : 0
          }
        } : null
      }(JD, kD[FD], DD.from, DD.to)));
      if (2 != DD && !sD.every((DD => DD))) return {
        changes: JD.changes(FD.map(((DD, JD) => sD[JD] ? [] : [{
          from: DD.from,
          insert: kD[JD].open + " "
        }, {
          from: DD.to,
          insert: " " + kD[JD].close
        }])))
      };
      if (1 != DD && sD.some((DD => DD))) {
        let DD = [];
        for (let JD, FD = 0; FD < sD.length; FD++)
          if (JD = sD[FD]) {
            let sD = kD[FD],
              {
                open: UD,
                close: xD
              } = JD;
            DD.push({
              from: UD.pos - sD.open.length,
              to: UD.pos + UD.margin
            }, {
              from: xD.pos - xD.margin,
              to: xD.pos + sD.close.length
            })
          } return {
          changes: DD
        }
      }
      return null
    }

    function GD(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : JD.selection.xt,
        kD = [],
        sD = -1;
      DD: for (let {
          from: UD,
          to: xD
        }
        of FD) {
        let DD, FD = kD.length,
          dD = 1e9;
        for (let uD = UD; uD <= xD;) {
          let FD = JD.doc.lineAt(uD);
          if (void 0 == DD && (DD = yD(JD, FD.from).line, !DD)) continue DD;
          if (FD.from > sD && (UD == xD || xD > FD.from)) {
            sD = FD.from;
            let JD = /^\s*/.exec(FD.text)[0].length,
              UD = JD == FD.length,
              xD = FD.text.slice(JD, JD + DD.length) == DD ? JD : -1;
            JD < FD.text.length && JD < dD && (dD = JD), kD.push({
              line: FD,
              comment: xD,
              token: DD,
              indent: JD,
              empty: UD,
              single: !1
            })
          }
          uD = FD.to + 1
        }
        if (dD < 1e9)
          for (let JD = FD; JD < kD.length; JD++) kD[JD].indent < kD[JD].line.text.length && (kD[JD].indent = dD);
        kD.length == FD + 1 && (kD[FD].single = !0)
      }
      if (2 != DD && kD.some((DD => DD.comment < 0 && (!DD.empty || DD.single)))) {
        let DD = [];
        for (let {
            line: JD,
            token: sD,
            indent: UD,
            empty: xD,
            single: dD
          }
          of kD) !dD && xD || DD.push({
          from: JD.from + UD,
          insert: sD + " "
        });
        let FD = JD.changes(DD);
        return {
          changes: FD,
          selection: JD.selection.map(FD, 1)
        }
      }
      if (1 != DD && kD.some((DD => DD.comment >= 0))) {
        let DD = [];
        for (let {
            line: JD,
            comment: FD,
            token: sD
          }
          of kD)
          if (FD >= 0) {
            let kD = JD.from + FD,
              UD = kD + sD.length;
            " " == JD.text[UD - JD.from] && UD++, DD.push({
              from: kD,
              to: UD
            })
          } return {
          changes: DD
        }
      }
      return null
    }
    const BD = xD.d.define(),
      LD = xD.d.define(),
      SD = xD.o.define(),
      fD = xD.o.define({
        combine: DD => (0, xD.P)(DD, {
          minDepth: 100,
          newGroupDelay: 500,
          joinToEvent: (DD, JD) => JD
        }, {
          minDepth: Math.max,
          newGroupDelay: Math.min,
          joinToEvent: (DD, JD) => (FD, kD) => DD(FD, kD) || JD(FD, kD)
        })
      }),
      nD = xD.G.define({
        create: () => aD.empty,
        update(DD, JD) {
          let FD = JD.state.facet(fD),
            kD = JD.annotation(BD);
          if (kD) {
            let sD = VD.fromTransaction(JD, kD.selection),
              UD = kD.side,
              xD = 0 == UD ? DD.undone : DD.done;
            return xD = sD ? bD(xD, xD.length, FD.minDepth, sD) : KD(xD, JD.startState.selection), new aD(0 == UD ? kD.rest : xD, 0 == UD ? xD : kD.rest)
          }
          let sD = JD.annotation(LD);
          if ("full" != sD && "before" != sD || (DD = DD.isolate()), !1 === JD.annotation(xD.J.addToHistory)) return JD.changes.empty ? DD : DD.addMapping(JD.changes.desc);
          let UD = VD.fromTransaction(JD),
            dD = JD.annotation(xD.J.time),
            uD = JD.annotation(xD.J.userEvent);
          return UD ? DD = DD.addChanges(UD, dD, uD, FD, JD) : JD.selection && (DD = DD.addSelection(JD.startState.selection, dD, uD, FD.newGroupDelay)), "full" != sD && "after" != sD || (DD = DD.isolate()), DD
        },
        toJSON: DD => ({
          done: DD.done.map((DD => DD.toJSON())),
          undone: DD.undone.map((DD => DD.toJSON()))
        }),
        fromJSON: DD => new aD(DD.done.map(VD.fromJSON), DD.undone.map(VD.fromJSON))
      });

    function qD(DD, JD) {
      return function(FD) {
        let {
          state: kD,
          dispatch: sD
        } = FD;
        if (!JD && kD.readOnly) return !1;
        let UD = kD.field(nD, !1);
        if (!UD) return !1;
        let xD = UD.pop(DD, kD, JD);
        return !!xD && (sD(xD), !0)
      }
    }
    const ID = qD(0, !1),
      cD = qD(1, !1),
      CD = qD(0, !0),
      ZD = qD(1, !0);
    class VD {
      constructor(DD, JD, FD, kD, sD) {
        this.changes = DD, this.effects = JD, this.mapped = FD, this.startSelection = kD, this.selectionsAfter = sD
      }
      setSelAfter(DD) {
        return new VD(this.changes, this.effects, this.mapped, this.startSelection, DD)
      }
      toJSON() {
        var DD, JD, FD;
        return {
          changes: null === (DD = this.changes) || void 0 === DD ? void 0 : DD.toJSON(),
          mapped: null === (JD = this.mapped) || void 0 === JD ? void 0 : JD.toJSON(),
          startSelection: null === (FD = this.startSelection) || void 0 === FD ? void 0 : FD.toJSON(),
          selectionsAfter: this.selectionsAfter.map((DD => DD.toJSON()))
        }
      }
      static fromJSON(DD) {
        return new VD(DD.changes && xD.ChangeSet.fromJSON(DD.changes), [], DD.mapped && xD.g.fromJSON(DD.mapped), DD.startSelection && xD.j.fromJSON(DD.startSelection), DD.selectionsAfter.map(xD.j.fromJSON))
      }
      static fromTransaction(DD, JD) {
        let FD = iD;
        for (let kD of DD.startState.facet(SD)) {
          let JD = kD(DD);
          JD.length && (FD = FD.concat(JD))
        }
        return !FD.length && DD.changes.empty ? null : new VD(DD.changes.invert(DD.startState.doc), FD, void 0, JD || DD.startState.selection, iD)
      }
      static selection(DD) {
        return new VD(void 0, iD, void 0, void 0, DD)
      }
    }

    function bD(DD, JD, FD, kD) {
      let sD = JD + 1 > FD + 20 ? JD - FD - 1 : 0,
        UD = DD.slice(sD, JD);
      return UD.push(kD), UD
    }

    function TD(DD, JD) {
      return DD.length ? JD.length ? DD.concat(JD) : DD : JD
    }
    const iD = [],
      mD = 200;

    function KD(DD, JD) {
      if (DD.length) {
        let FD = DD[DD.length - 1],
          kD = FD.selectionsAfter.slice(Math.max(0, FD.selectionsAfter.length - mD));
        return kD.length && kD[kD.length - 1].eq(JD) ? DD : (kD.push(JD), bD(DD, DD.length - 1, 1e9, FD.setSelAfter(kD)))
      }
      return [VD.selection([JD])]
    }

    function ED(DD) {
      let JD = DD[DD.length - 1],
        FD = DD.slice();
      return FD[DD.length - 1] = JD.setSelAfter(JD.selectionsAfter.slice(0, JD.selectionsAfter.length - 1)), FD
    }

    function YD(DD, JD) {
      if (!DD.length) return DD;
      let FD = DD.length,
        kD = iD;
      for (; FD;) {
        let sD = MD(DD[FD - 1], JD, kD);
        if (sD.changes && !sD.changes.empty || sD.effects.length) {
          let JD = DD.slice(0, FD);
          return JD[FD - 1] = sD, JD
        }
        JD = sD.mapped, FD--, kD = sD.selectionsAfter
      }
      return kD.length ? [VD.selection(kD)] : iD
    }

    function MD(DD, JD, FD) {
      let kD = TD(DD.selectionsAfter.length ? DD.selectionsAfter.map((DD => DD.map(JD))) : iD, FD);
      if (!DD.changes) return VD.selection(kD);
      let sD = DD.changes.map(JD),
        UD = JD.mapDesc(DD.changes, !0),
        dD = DD.mapped ? DD.mapped.composeDesc(UD) : UD;
      return new VD(sD, xD.C.mapEffects(DD.effects, JD), dD, DD.startSelection.map(UD), kD)
    }
    const ND = /^(input\.type|delete)($|\.)/;
    class aD {
      constructor(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
        this.done = DD, this.undone = JD, this.prevTime = FD, this.prevUserEvent = kD
      }
      isolate() {
        return this.prevTime ? new aD(this.done, this.undone) : this
      }
      addChanges(DD, JD, FD, kD, sD) {
        let UD = this.done,
          dD = UD[UD.length - 1];
        return UD = dD && dD.changes && !dD.changes.empty && DD.changes && (!FD || ND.test(FD)) && (!dD.selectionsAfter.length && JD - this.prevTime < kD.newGroupDelay && kD.joinToEvent(sD, function(DD, JD) {
          let FD = [],
            kD = !1;
          return DD.iterChangedRanges(((DD, JD) => FD.push(DD, JD))), JD.iterChangedRanges(((DD, JD, sD, UD) => {
            for (let xD = 0; xD < FD.length;) {
              let DD = FD[xD++],
                JD = FD[xD++];
              UD >= DD && sD <= JD && (kD = !0)
            }
          })), kD
        }(dD.changes, DD.changes)) || "input.type.compose" == FD) ? bD(UD, UD.length - 1, kD.minDepth, new VD(DD.changes.compose(dD.changes), TD(xD.C.mapEffects(DD.effects, dD.changes), dD.effects), dD.mapped, dD.startSelection, iD)) : bD(UD, UD.length, kD.minDepth, DD), new aD(UD, iD, JD, FD)
      }
      addSelection(DD, JD, FD, kD) {
        let sD = this.done.length ? this.done[this.done.length - 1].selectionsAfter : iD;
        return sD.length > 0 && JD - this.prevTime < kD && FD == this.prevUserEvent && FD && /^select($|\.)/.test(FD) && (UD = sD[sD.length - 1], xD = DD, UD.xt.length == xD.xt.length && 0 === UD.xt.filter(((DD, JD) => DD.empty != xD.xt[JD].empty)).length) ? this : new aD(KD(this.done, DD), this.undone, JD, FD);
        var UD, xD
      }
      addMapping(DD) {
        return new aD(YD(this.done, DD), YD(this.undone, DD), this.prevTime, this.prevUserEvent)
      }
      pop(DD, JD, FD) {
        let kD = 0 == DD ? this.done : this.undone;
        if (0 == kD.length) return null;
        let sD = kD[kD.length - 1],
          UD = sD.selectionsAfter[0] || (sD.startSelection ? sD.startSelection.map(sD.changes.invertedDesc, 1) : JD.selection);
        if (FD && sD.selectionsAfter.length) return JD.update({
          selection: sD.selectionsAfter[sD.selectionsAfter.length - 1],
          annotations: BD.of({
            side: DD,
            rest: ED(kD),
            selection: UD
          }),
          userEvent: 0 == DD ? "select.undo" : "select.redo",
          scrollIntoView: !0
        });
        if (sD.changes) {
          let FD = 1 == kD.length ? iD : kD.slice(0, kD.length - 1);
          return sD.mapped && (FD = YD(FD, sD.mapped)), JD.update({
            changes: sD.changes,
            selection: sD.startSelection,
            effects: sD.effects,
            annotations: BD.of({
              side: DD,
              rest: FD,
              selection: UD
            }),
            filter: !1,
            userEvent: 0 == DD ? "undo" : "redo",
            scrollIntoView: !0
          })
        }
        return null
      }
    }
    aD.empty = new aD(iD, iD);
    const RD = [{
      key: "Mod-z",
      run: ID,
      preventDefault: !0
    }, {
      key: "Mod-y",
      mac: "Mod-Shift-z",
      run: cD,
      preventDefault: !0
    }, {
      linux: "Ctrl-Shift-z",
      run: cD,
      preventDefault: !0
    }, {
      key: "Mod-u",
      run: CD,
      preventDefault: !0
    }, {
      key: "Alt-u",
      mac: "Mod-Shift-u",
      run: ZD,
      preventDefault: !0
    }];

    function HD(DD, JD) {
      return xD.j.create(DD.xt.map(JD), DD.mainIndex)
    }

    function oD(DD, JD) {
      return DD.update({
        selection: JD,
        scrollIntoView: !0,
        userEvent: "select"
      })
    }

    function gD(DD, JD) {
      let {
        state: FD,
        dispatch: kD
      } = DD, sD = HD(FD.selection, JD);
      return !sD.eq(FD.selection, !0) && (kD(oD(FD, sD)), !0)
    }

    function vD(DD, JD) {
      return xD.j.cursor(JD ? DD.to : DD.from)
    }

    function PD(DD, JD) {
      return gD(DD, (FD => FD.empty ? DD.moveByChar(FD, JD) : vD(FD, JD)))
    }

    function lD(DD) {
      return DD.textDirectionAt(DD.state.selection.main.head) == dD.g.LTR
    }
    const OD = DD => PD(DD, !lD(DD)),
      QD = DD => PD(DD, lD(DD));

    function XD(DD, JD) {
      return gD(DD, (FD => FD.empty ? DD.moveByGroup(FD, JD) : vD(FD, JD)))
    }
    "undefined" != typeof Intl && Intl.Segmenter;

    function wD(DD, JD, FD) {
      if (JD.type.prop(FD)) return !0;
      let kD = JD.to - JD.from;
      return kD && (kD > 2 || /[^\s,.;:]/.test(DD.sliceDoc(JD.from, JD.to))) || JD.firstChild
    }

    function WD(DD, JD, FD) {
      let kD, sD, UD = (0, uD.tb)(DD).resolveInner(JD.head),
        dD = FD ? pD.h.closedBy : pD.h.openedBy;
      for (let xD = JD.head;;) {
        let JD = FD ? UD.childAfter(xD) : UD.childBefore(xD);
        if (!JD) break;
        wD(DD, JD, dD) ? UD = JD : xD = FD ? JD.to : JD.from
      }
      return sD = UD.type.prop(dD) && (kD = FD ? (0, uD.hb)(DD, UD.from, 1) : (0, uD.hb)(DD, UD.to, -1)) && kD.matched ? FD ? kD.end.to : kD.end.from : FD ? UD.to : UD.from, xD.j.cursor(sD, FD ? -1 : 1)
    }

    function AD(DD, JD) {
      return gD(DD, (FD => {
        if (!FD.empty) return vD(FD, JD);
        let kD = DD.moveVertically(FD, JD);
        return kD.head != FD.head ? kD : DD.moveToLineBoundary(FD, JD)
      }))
    }
    const DJ = DD => AD(DD, !1),
      JJ = DD => AD(DD, !0);

    function FJ(DD) {
      let JD, FD = DD.scrollDOM.clientHeight < DD.scrollDOM.scrollHeight - 2,
        kD = 0,
        sD = 0;
      if (FD) {
        for (let JD of DD.state.facet(dD.h.scrollMargins)) {
          let FD = JD(DD);
          (null === FD || void 0 === FD ? void 0 : FD.top) && (kD = Math.max(null === FD || void 0 === FD ? void 0 : FD.top, kD)), (null === FD || void 0 === FD ? void 0 : FD.bottom) && (sD = Math.max(null === FD || void 0 === FD ? void 0 : FD.bottom, sD))
        }
        JD = DD.scrollDOM.clientHeight - kD - sD
      } else JD = (DD.dom.ownerDocument.defaultView || window).innerHeight;
      return {
        marginTop: kD,
        marginBottom: sD,
        selfScroll: FD,
        height: Math.max(DD.defaultLineHeight, JD - 5)
      }
    }

    function kJ(DD, JD) {
      let FD, kD = FJ(DD),
        {
          state: sD
        } = DD,
        UD = HD(sD.selection, (FD => FD.empty ? DD.moveVertically(FD, JD, kD.height) : vD(FD, JD)));
      if (UD.eq(sD.selection)) return !1;
      if (kD.selfScroll) {
        let JD = DD.coordsAtPos(sD.selection.main.head),
          xD = DD.scrollDOM.getBoundingClientRect(),
          uD = xD.top + kD.marginTop,
          pD = xD.bottom - kD.marginBottom;
        JD && JD.top > uD && JD.bottom < pD && (FD = dD.h.scrollIntoView(UD.main.head, {
          y: "start",
          yMargin: JD.top - uD
        }))
      }
      return DD.dispatch(oD(sD, UD), {
        effects: FD
      }), !0
    }
    const sJ = DD => kJ(DD, !1),
      UJ = DD => kJ(DD, !0);

    function xJ(DD, JD, FD) {
      let kD = DD.lineBlockAt(JD.head),
        sD = DD.moveToLineBoundary(JD, FD);
      if (sD.head == JD.head && sD.head != (FD ? kD.to : kD.from) && (sD = DD.moveToLineBoundary(JD, FD, !1)), !FD && sD.head == kD.from && kD.length) {
        let FD = /^\s*/.exec(DD.state.sliceDoc(kD.from, Math.min(kD.from + 100, kD.to)))[0].length;
        FD && JD.head != kD.from + FD && (sD = xD.j.cursor(kD.from + FD))
      }
      return sD
    }

    function dJ(DD, JD, FD) {
      let kD = !1,
        sD = HD(DD.selection, (JD => {
          let sD = (0, uD.hb)(DD, JD.head, -1) || (0, uD.hb)(DD, JD.head, 1) || JD.head > 0 && (0, uD.hb)(DD, JD.head - 1, 1) || JD.head < DD.doc.length && (0, uD.hb)(DD, JD.head + 1, -1);
          if (!sD || !sD.end) return JD;
          kD = !0;
          let UD = sD.start.from == JD.head ? sD.end.to : sD.end.from;
          return FD ? xD.j.range(JD.anchor, UD) : xD.j.cursor(UD)
        }));
      return !!kD && (JD(oD(DD, sD)), !0)
    }

    function uJ(DD, JD) {
      let FD = HD(DD.state.selection, (DD => {
        let FD = JD(DD);
        return xD.j.range(DD.anchor, FD.head, FD.goalColumn, FD.bidiLevel || void 0, FD.assoc)
      }));
      return !FD.eq(DD.state.selection) && (DD.dispatch(oD(DD.state, FD)), !0)
    }

    function pJ(DD, JD) {
      return uJ(DD, (FD => DD.moveByChar(FD, JD)))
    }
    const zJ = DD => pJ(DD, !lD(DD)),
      jJ = DD => pJ(DD, lD(DD));

    function tJ(DD, JD) {
      return uJ(DD, (FD => DD.moveByGroup(FD, JD)))
    }

    function eJ(DD, JD) {
      return uJ(DD, (FD => DD.moveVertically(FD, JD)))
    }
    const yJ = DD => eJ(DD, !1),
      hJ = DD => eJ(DD, !0);

    function rJ(DD, JD) {
      return uJ(DD, (FD => DD.moveVertically(FD, JD, FJ(DD).height)))
    }
    const GJ = DD => rJ(DD, !1),
      BJ = DD => rJ(DD, !0),
      LJ = DD => {
        let {
          state: JD,
          dispatch: FD
        } = DD;
        return FD(oD(JD, {
          anchor: 0
        })), !0
      },
      SJ = DD => {
        let {
          state: JD,
          dispatch: FD
        } = DD;
        return FD(oD(JD, {
          anchor: JD.doc.length
        })), !0
      },
      fJ = DD => {
        let {
          state: JD,
          dispatch: FD
        } = DD;
        return FD(oD(JD, {
          anchor: JD.selection.main.anchor,
          head: 0
        })), !0
      },
      nJ = DD => {
        let {
          state: JD,
          dispatch: FD
        } = DD;
        return FD(oD(JD, {
          anchor: JD.selection.main.anchor,
          head: JD.doc.length
        })), !0
      };

    function qJ(DD, JD) {
      let {
        state: FD
      } = DD, kD = FD.selection, sD = FD.selection.xt.slice();
      for (let UD of FD.selection.xt) {
        let kD = FD.doc.lineAt(UD.head);
        if (JD ? kD.to < DD.state.doc.length : kD.from > 0)
          for (let FD = UD;;) {
            let UD = DD.moveVertically(FD, JD);
            if (UD.head < kD.from || UD.head > kD.to) {
              sD.some((DD => DD.head == UD.head)) || sD.push(UD);
              break
            }
            if (UD.head == FD.head) break;
            FD = UD
          }
      }
      return sD.length != kD.xt.length && (DD.dispatch(oD(FD, xD.j.create(sD, sD.length - 1))), !0)
    }

    function IJ(DD, JD) {
      if (DD.state.readOnly) return !1;
      let FD = "delete.selection",
        {
          state: kD
        } = DD,
        sD = kD.changeByRange((kD => {
          let {
            from: sD,
            to: UD
          } = kD;
          if (sD == UD) {
            let xD = JD(kD);
            xD < sD ? (FD = "delete.backward", xD = cJ(DD, xD, !1)) : xD > sD && (FD = "delete.forward", xD = cJ(DD, xD, !0)), sD = Math.min(sD, xD), UD = Math.max(UD, xD)
          } else sD = cJ(DD, sD, !1), UD = cJ(DD, UD, !0);
          return sD == UD ? {
            range: kD
          } : {
            changes: {
              from: sD,
              to: UD
            },
            range: xD.j.cursor(sD, sD < kD.head ? -1 : 1)
          }
        }));
      return !sD.changes.empty && (DD.dispatch(kD.update(sD, {
        scrollIntoView: !0,
        userEvent: FD,
        effects: "delete.selection" == FD ? dD.h.announce.of(kD.phrase("Selection deleted")) : void 0
      })), !0)
    }

    function cJ(DD, JD, FD) {
      if (DD instanceof dD.h)
        for (let kD of DD.state.facet(dD.h.atomicRanges).map((JD => JD(DD)))) kD.between(JD, JD, ((DD, kD) => {
          DD < JD && kD > JD && (JD = FD ? kD : DD)
        }));
      return JD
    }
    const CJ = (DD, JD, FD) => IJ(DD, (kD => {
        let sD, UD, dD = kD.from,
          {
            state: pD
          } = DD,
          zD = pD.doc.lineAt(dD);
        if (FD && !JD && dD > zD.from && dD < zD.from + 200 && !/[^ \t]/.test(sD = zD.text.slice(0, dD - zD.from))) {
          if ("\t" == sD[sD.length - 1]) return dD - 1;
          let DD = (0, xD.S)(sD, pD.tabSize) % (0, uD.Q)(pD) || (0, uD.Q)(pD);
          for (let JD = 0; JD < DD && " " == sD[sD.length - 1 - JD]; JD++) dD--;
          UD = dD
        } else UD = (0, xD.T)(zD.text, dD - zD.from, JD, JD) + zD.from, UD == dD && zD.number != (JD ? pD.doc.lines : 1) ? UD += JD ? 1 : -1 : !JD && /[\ufe00-\ufe0f]/.test(zD.text.slice(UD - zD.from, dD - zD.from)) && (UD = (0, xD.T)(zD.text, UD - zD.from, !1, !1) + zD.from);
        return UD
      })),
      ZJ = DD => CJ(DD, !1, !0),
      VJ = DD => CJ(DD, !0, !1),
      bJ = (DD, JD) => IJ(DD, (FD => {
        let kD = FD.head,
          {
            state: sD
          } = DD,
          UD = sD.doc.lineAt(kD),
          dD = sD.charCategorizer(kD);
        for (let DD = null;;) {
          if (kD == (JD ? UD.to : UD.from)) {
            kD == FD.head && UD.number != (JD ? sD.doc.lines : 1) && (kD += JD ? 1 : -1);
            break
          }
          let uD = (0, xD.T)(UD.text, kD - UD.from, JD) + UD.from,
            pD = UD.text.slice(Math.min(kD, uD) - UD.from, Math.max(kD, uD) - UD.from),
            zD = dD(pD);
          if (null != DD && zD != DD) break;
          " " == pD && kD == FD.head || (DD = zD), kD = uD
        }
        return kD
      })),
      TJ = DD => bJ(DD, !1);

    function iJ(DD) {
      let JD = [],
        FD = -1;
      for (let kD of DD.selection.xt) {
        let sD = DD.doc.lineAt(kD.from),
          UD = DD.doc.lineAt(kD.to);
        if (kD.empty || kD.to != UD.from || (UD = DD.doc.lineAt(kD.to - 1)), FD >= sD.number) {
          let DD = JD[JD.length - 1];
          DD.to = UD.to, DD.xt.push(kD)
        } else JD.push({
          from: sD.from,
          to: UD.to,
          xt: [kD]
        });
        FD = UD.number + 1
      }
      return JD
    }

    function mJ(DD, JD, FD) {
      if (DD.readOnly) return !1;
      let kD = [],
        sD = [];
      for (let UD of iJ(DD)) {
        if (FD ? UD.to == DD.doc.length : 0 == UD.from) continue;
        let JD = DD.doc.lineAt(FD ? UD.to + 1 : UD.from - 1),
          dD = JD.length + 1;
        if (FD) {
          kD.push({
            from: UD.to,
            to: JD.to
          }, {
            from: UD.from,
            insert: JD.text + DD.lineBreak
          });
          for (let JD of UD.xt) sD.push(xD.j.range(Math.min(DD.doc.length, JD.anchor + dD), Math.min(DD.doc.length, JD.head + dD)))
        } else {
          kD.push({
            from: JD.from,
            to: UD.from
          }, {
            from: UD.to,
            insert: DD.lineBreak + JD.text
          });
          for (let DD of UD.xt) sD.push(xD.j.range(DD.anchor - dD, DD.head - dD))
        }
      }
      return !!kD.length && (JD(DD.update({
        changes: kD,
        scrollIntoView: !0,
        selection: xD.j.create(sD, DD.selection.mainIndex),
        userEvent: "move.line"
      })), !0)
    }

    function KJ(DD, JD, FD) {
      if (DD.readOnly) return !1;
      let kD = [];
      for (let UD of iJ(DD)) FD ? kD.push({
        from: UD.from,
        insert: DD.doc.slice(UD.from, UD.to) + DD.lineBreak
      }) : kD.push({
        from: UD.to,
        insert: DD.lineBreak + DD.doc.slice(UD.from, UD.to)
      });
      let sD = DD.changes(kD);
      return JD(DD.update({
        changes: sD,
        selection: DD.selection.map(sD, FD ? 1 : -1),
        scrollIntoView: !0,
        userEvent: "input.copyline"
      })), !0
    }
    const EJ = YJ(!1);

    function YJ(DD) {
      return JD => {
        let {
          state: FD,
          dispatch: kD
        } = JD;
        if (FD.readOnly) return !1;
        let sD = FD.changeByRange((JD => {
          let {
            from: kD,
            to: sD
          } = JD, UD = FD.doc.lineAt(kD), dD = !DD && kD == sD && function(DD, JD) {
            if (/\(\)|\[\]|\{\}/.test(DD.sliceDoc(JD - 1, JD + 1))) return {
              from: JD,
              to: JD
            };
            let FD, kD = (0, uD.tb)(DD).resolveInner(JD),
              sD = kD.childBefore(JD),
              UD = kD.childAfter(JD);
            return sD && UD && sD.to <= JD && UD.from >= JD && (FD = sD.type.prop(pD.h.closedBy)) && FD.indexOf(UD.name) > -1 && DD.doc.lineAt(sD.to).from == DD.doc.lineAt(UD.from).from && !/\S/.test(DD.sliceDoc(sD.to, UD.from)) ? {
              from: sD.to,
              to: UD.from
            } : null
          }(FD, kD);
          DD && (kD = sD = (sD <= UD.to ? UD : FD.doc.lineAt(sD)).to);
          let zD = new uD.f(FD, {
              simulateBreak: kD,
              simulateDoubleBreak: !!dD
            }),
            jD = (0, uD.R)(zD, kD);
          for (null == jD && (jD = (0, xD.S)(/^\s*/.exec(FD.doc.lineAt(kD).text)[0], FD.tabSize)); sD < UD.to && /\s/.test(UD.text[sD - UD.from]);) sD++;
          dD ? ({
            from: kD,
            to: sD
          } = dD) : kD > UD.from && kD < UD.from + 100 && !/\S/.test(UD.text.slice(0, kD)) && (kD = UD.from);
          let tD = ["", (0, uD.ab)(FD, jD)];
          return dD && tD.push((0, uD.ab)(FD, zD.lineIndent(UD.from, -1))), {
            changes: {
              from: kD,
              to: sD,
              insert: xD.I.of(tD)
            },
            range: xD.j.cursor(kD + 1 + tD[1].length)
          }
        }));
        return kD(FD.update(sD, {
          scrollIntoView: !0,
          userEvent: "input"
        })), !0
      }
    }

    function MJ(DD, JD) {
      let FD = -1;
      return DD.changeByRange((kD => {
        let sD = [];
        for (let xD = kD.from; xD <= kD.to;) {
          let UD = DD.doc.lineAt(xD);
          UD.number > FD && (kD.empty || kD.to > UD.from) && (JD(UD, sD, kD), FD = UD.number), xD = UD.to + 1
        }
        let UD = DD.changes(sD);
        return {
          changes: sD,
          range: xD.j.range(UD.mapPos(kD.anchor, 1), UD.mapPos(kD.head, 1))
        }
      }))
    }
    const NJ = DD => {
        let {
          state: JD,
          dispatch: FD
        } = DD;
        return !JD.readOnly && (FD(JD.update(MJ(JD, ((DD, FD) => {
          FD.push({
            from: DD.from,
            insert: JD.facet(uD.db)
          })
        })), {
          userEvent: "input.indent"
        })), !0)
      },
      aJ = DD => {
        let {
          state: JD,
          dispatch: FD
        } = DD;
        return !JD.readOnly && (FD(JD.update(MJ(JD, ((DD, FD) => {
          let kD = /^\s*/.exec(DD.text)[0];
          if (!kD) return;
          let sD = (0, xD.S)(kD, JD.tabSize),
            UD = 0,
            dD = (0, uD.ab)(JD, Math.max(0, sD - (0, uD.Q)(JD)));
          for (; UD < kD.length && UD < dD.length && kD.charCodeAt(UD) == dD.charCodeAt(UD);) UD++;
          FD.push({
            from: DD.from + UD,
            to: DD.from + kD.length,
            insert: dD.slice(UD)
          })
        })), {
          userEvent: "delete.dedent"
        })), !0)
      },
      RJ = [{
        key: "Alt-ArrowLeft",
        mac: "Ctrl-ArrowLeft",
        run: DD => gD(DD, (JD => WD(DD.state, JD, !lD(DD)))),
        shift: DD => uJ(DD, (JD => WD(DD.state, JD, !lD(DD))))
      }, {
        key: "Alt-ArrowRight",
        mac: "Ctrl-ArrowRight",
        run: DD => gD(DD, (JD => WD(DD.state, JD, lD(DD)))),
        shift: DD => uJ(DD, (JD => WD(DD.state, JD, lD(DD))))
      }, {
        key: "Alt-ArrowUp",
        run: DD => {
          let {
            state: JD,
            dispatch: FD
          } = DD;
          return mJ(JD, FD, !1)
        }
      }, {
        key: "Shift-Alt-ArrowUp",
        run: DD => {
          let {
            state: JD,
            dispatch: FD
          } = DD;
          return KJ(JD, FD, !1)
        }
      }, {
        key: "Alt-ArrowDown",
        run: DD => {
          let {
            state: JD,
            dispatch: FD
          } = DD;
          return mJ(JD, FD, !0)
        }
      }, {
        key: "Shift-Alt-ArrowDown",
        run: DD => {
          let {
            state: JD,
            dispatch: FD
          } = DD;
          return KJ(JD, FD, !0)
        }
      }, {
        key: "Mod-Alt-ArrowUp",
        run: DD => qJ(DD, !1)
      }, {
        key: "Mod-Alt-ArrowDown",
        run: DD => qJ(DD, !0)
      }, {
        key: "Escape",
        run: DD => {
          let {
            state: JD,
            dispatch: FD
          } = DD, kD = JD.selection, sD = null;
          return kD.xt.length > 1 ? sD = xD.j.create([kD.main]) : kD.main.empty || (sD = xD.j.create([xD.j.cursor(kD.main.head)])), !!sD && (FD(oD(JD, sD)), !0)
        }
      }, {
        key: "Mod-Enter",
        run: YJ(!0)
      }, {
        key: "Alt-l",
        mac: "Ctrl-l",
        run: DD => {
          let {
            state: JD,
            dispatch: FD
          } = DD, kD = iJ(JD).map((DD => {
            let {
              from: FD,
              to: kD
            } = DD;
            return xD.j.range(FD, Math.min(kD + 1, JD.doc.length))
          }));
          return FD(JD.update({
            selection: xD.j.create(kD),
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Mod-i",
        run: DD => {
          let {
            state: JD,
            dispatch: FD
          } = DD, kD = HD(JD.selection, (DD => {
            let FD = (0, uD.tb)(JD),
              kD = FD.resolveStack(DD.from, 1);
            if (DD.empty) {
              let JD = FD.resolveStack(DD.from, -1);
              JD.node.from >= kD.node.from && JD.node.to <= kD.node.to && (kD = JD)
            }
            for (let JD = kD; JD; JD = JD.next) {
              let {
                node: FD
              } = JD;
              if ((FD.from < DD.from && FD.to >= DD.to || FD.to > DD.to && FD.from <= DD.from) && JD.next) return xD.j.range(FD.to, FD.from)
            }
            return DD
          }));
          return !kD.eq(JD.selection) && (FD(oD(JD, kD)), !0)
        },
        preventDefault: !0
      }, {
        key: "Mod-[",
        run: aJ
      }, {
        key: "Mod-]",
        run: NJ
      }, {
        key: "Mod-Alt-\\",
        run: DD => {
          let {
            state: JD,
            dispatch: FD
          } = DD;
          if (JD.readOnly) return !1;
          let kD = Object.create(null),
            sD = new uD.f(JD, {
              overrideIndentation: DD => {
                let JD = kD[DD];
                return null == JD ? -1 : JD
              }
            }),
            UD = MJ(JD, ((DD, FD, UD) => {
              let xD = (0, uD.R)(sD, DD.from);
              if (null == xD) return;
              /\S/.test(DD.text) || (xD = 0);
              let dD = /^\s*/.exec(DD.text)[0],
                pD = (0, uD.ab)(JD, xD);
              (dD != pD || UD.from < DD.from + dD.length) && (kD[DD.from] = xD, FD.push({
                from: DD.from,
                to: DD.from + dD.length,
                insert: pD
              }))
            }));
          return UD.changes.empty || FD(JD.update(UD, {
            userEvent: "indent"
          })), !0
        }
      }, {
        key: "Shift-Mod-k",
        run: DD => {
          if (DD.state.readOnly) return !1;
          let {
            state: JD
          } = DD, FD = JD.changes(iJ(JD).map((DD => {
            let {
              from: FD,
              to: kD
            } = DD;
            return FD > 0 ? FD-- : kD < JD.doc.length && kD++, {
              from: FD,
              to: kD
            }
          }))), kD = HD(JD.selection, (JD => {
            let FD;
            if (DD.lineWrapping) {
              let kD = DD.lineBlockAt(JD.head),
                sD = DD.coordsAtPos(JD.head, JD.assoc || 1);
              sD && (FD = kD.bottom + DD.documentTop - sD.bottom + DD.defaultLineHeight / 2)
            }
            return DD.moveVertically(JD, !0, FD)
          })).map(FD);
          return DD.dispatch({
            changes: FD,
            selection: kD,
            scrollIntoView: !0,
            userEvent: "delete.line"
          }), !0
        }
      }, {
        key: "Shift-Mod-\\",
        run: DD => {
          let {
            state: JD,
            dispatch: FD
          } = DD;
          return dJ(JD, FD, !1)
        }
      }, {
        key: "Mod-/",
        run: DD => {
          let {
            state: JD
          } = DD, FD = JD.doc.lineAt(JD.selection.main.from), kD = yD(DD.state, FD.from);
          return kD.line ? jD(DD) : !!kD.block && eD(DD)
        }
      }, {
        key: "Alt-A",
        run: tD
      }, {
        key: "Ctrl-m",
        mac: "Shift-Alt-m",
        run: DD => (DD.setTabFocusMode(), !0)
      }].concat([{
        key: "ArrowLeft",
        run: OD,
        shift: zJ,
        preventDefault: !0
      }, {
        key: "Mod-ArrowLeft",
        mac: "Alt-ArrowLeft",
        run: DD => XD(DD, !lD(DD)),
        shift: DD => tJ(DD, !lD(DD)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowLeft",
        run: DD => gD(DD, (JD => xJ(DD, JD, !lD(DD)))),
        shift: DD => uJ(DD, (JD => xJ(DD, JD, !lD(DD)))),
        preventDefault: !0
      }, {
        key: "ArrowRight",
        run: QD,
        shift: jJ,
        preventDefault: !0
      }, {
        key: "Mod-ArrowRight",
        mac: "Alt-ArrowRight",
        run: DD => XD(DD, lD(DD)),
        shift: DD => tJ(DD, lD(DD)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowRight",
        run: DD => gD(DD, (JD => xJ(DD, JD, lD(DD)))),
        shift: DD => uJ(DD, (JD => xJ(DD, JD, lD(DD)))),
        preventDefault: !0
      }, {
        key: "ArrowUp",
        run: DJ,
        shift: yJ,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowUp",
        run: LJ,
        shift: fJ
      }, {
        mac: "Ctrl-ArrowUp",
        run: sJ,
        shift: GJ
      }, {
        key: "ArrowDown",
        run: JJ,
        shift: hJ,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowDown",
        run: SJ,
        shift: nJ
      }, {
        mac: "Ctrl-ArrowDown",
        run: UJ,
        shift: BJ
      }, {
        key: "PageUp",
        run: sJ,
        shift: GJ
      }, {
        key: "PageDown",
        run: UJ,
        shift: BJ
      }, {
        key: "Home",
        run: DD => gD(DD, (JD => xJ(DD, JD, !1))),
        shift: DD => uJ(DD, (JD => xJ(DD, JD, !1))),
        preventDefault: !0
      }, {
        key: "Mod-Home",
        run: LJ,
        shift: fJ
      }, {
        key: "End",
        run: DD => gD(DD, (JD => xJ(DD, JD, !0))),
        shift: DD => uJ(DD, (JD => xJ(DD, JD, !0))),
        preventDefault: !0
      }, {
        key: "Mod-End",
        run: SJ,
        shift: nJ
      }, {
        key: "Enter",
        run: EJ,
        shift: EJ
      }, {
        key: "Mod-a",
        run: DD => {
          let {
            state: JD,
            dispatch: FD
          } = DD;
          return FD(JD.update({
            selection: {
              anchor: 0,
              head: JD.doc.length
            },
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Backspace",
        run: ZJ,
        shift: ZJ,
        preventDefault: !0
      }, {
        key: "Delete",
        run: VJ,
        preventDefault: !0
      }, {
        key: "Mod-Backspace",
        mac: "Alt-Backspace",
        run: TJ,
        preventDefault: !0
      }, {
        key: "Mod-Delete",
        mac: "Alt-Delete",
        run: DD => bJ(DD, !0),
        preventDefault: !0
      }, {
        mac: "Mod-Backspace",
        run: DD => IJ(DD, (JD => {
          let FD = DD.moveToLineBoundary(JD, !1).head;
          return JD.head > FD ? FD : Math.max(0, JD.head - 1)
        })),
        preventDefault: !0
      }, {
        mac: "Mod-Delete",
        run: DD => IJ(DD, (JD => {
          let FD = DD.moveToLineBoundary(JD, !0).head;
          return JD.head < FD ? FD : Math.min(DD.state.doc.length, JD.head + 1)
        })),
        preventDefault: !0
      }].concat([{
        key: "Ctrl-b",
        run: OD,
        shift: zJ,
        preventDefault: !0
      }, {
        key: "Ctrl-f",
        run: QD,
        shift: jJ
      }, {
        key: "Ctrl-p",
        run: DJ,
        shift: yJ
      }, {
        key: "Ctrl-n",
        run: JJ,
        shift: hJ
      }, {
        key: "Ctrl-a",
        run: DD => gD(DD, (JD => xD.j.cursor(DD.lineBlockAt(JD.head).from, 1))),
        shift: DD => uJ(DD, (JD => xD.j.cursor(DD.lineBlockAt(JD.head).from)))
      }, {
        key: "Ctrl-e",
        run: DD => gD(DD, (JD => xD.j.cursor(DD.lineBlockAt(JD.head).to, -1))),
        shift: DD => uJ(DD, (JD => xD.j.cursor(DD.lineBlockAt(JD.head).to)))
      }, {
        key: "Ctrl-d",
        run: VJ
      }, {
        key: "Ctrl-h",
        run: ZJ
      }, {
        key: "Ctrl-k",
        run: DD => IJ(DD, (JD => {
          let FD = DD.lineBlockAt(JD.head).to;
          return JD.head < FD ? FD : Math.min(DD.state.doc.length, JD.head + 1)
        }))
      }, {
        key: "Ctrl-Alt-h",
        run: TJ
      }, {
        key: "Ctrl-o",
        run: DD => {
          let {
            state: JD,
            dispatch: FD
          } = DD;
          if (JD.readOnly) return !1;
          let kD = JD.changeByRange((DD => ({
            changes: {
              from: DD.from,
              to: DD.to,
              insert: xD.I.of(["", ""])
            },
            range: xD.j.cursor(DD.from)
          })));
          return FD(JD.update(kD, {
            scrollIntoView: !0,
            userEvent: "input"
          })), !0
        }
      }, {
        key: "Ctrl-t",
        run: DD => {
          let {
            state: JD,
            dispatch: FD
          } = DD;
          if (JD.readOnly) return !1;
          let kD = JD.changeByRange((DD => {
            if (!DD.empty || 0 == DD.from || DD.from == JD.doc.length) return {
              range: DD
            };
            let FD = DD.from,
              kD = JD.doc.lineAt(FD),
              sD = FD == kD.from ? FD - 1 : (0, xD.T)(kD.text, FD - kD.from, !1) + kD.from,
              UD = FD == kD.to ? FD + 1 : (0, xD.T)(kD.text, FD - kD.from, !0) + kD.from;
            return {
              changes: {
                from: sD,
                to: UD,
                insert: JD.doc.slice(FD, UD).append(JD.doc.slice(sD, FD))
              },
              range: xD.j.cursor(UD)
            }
          }));
          return !kD.changes.empty && (FD(JD.update(kD, {
            scrollIntoView: !0,
            userEvent: "move.character"
          })), !0)
        }
      }, {
        key: "Ctrl-v",
        run: UJ
      }].map((DD => ({
        mac: DD.key,
        run: DD.run,
        shift: DD.shift
      }))))),
      HJ = {
        key: "Tab",
        run: NJ,
        shift: aJ
      };
    var oJ = FD(55494),
      gJ = FD(55423),
      vJ = FD(55502),
      PJ = function(DD) {
        void 0 === DD && (DD = {});
        var {
          crosshairCursor: JD = !1
        } = DD, FD = [];
        !1 !== DD.closeBracketsKeymap && (FD = FD.concat(gJ.d)), !1 !== DD.defaultKeymap && (FD = FD.concat(RJ)), !1 !== DD.searchKeymap && (FD = FD.concat(oJ.i)), !1 !== DD.historyKeymap && (FD = FD.concat(RD)), !1 !== DD.foldKeymap && (FD = FD.concat(uD.I)), !1 !== DD.completionKeymap && (FD = FD.concat(gJ.n)), !1 !== DD.lintKeymap && (FD = FD.concat(vJ.e));
        var kD = [];
        return !1 !== DD.lineNumbers && kD.push((0, dD.O)()), !1 !== DD.highlightActiveLineGutter && kD.push((0, dD.E)()), !1 !== DD.highlightSpecialChars && kD.push((0, dD.K)()), !1 !== DD.history && kD.push(function() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return [nD, fD.of(DD), dD.h.domEventHandlers({
            beforeinput(DD, JD) {
              let FD = "historyUndo" == DD.inputType ? ID : "historyRedo" == DD.inputType ? cD : null;
              return !!FD && (DD.preventDefault(), FD(JD))
            }
          })]
        }()), !1 !== DD.foldGutter && kD.push((0, uD.D)()), !1 !== DD.drawSelection && kD.push((0, dD.v)()), !1 !== DD.dropCursor && kD.push((0, dD.y)()), !1 !== DD.allowMultipleSelections && kD.push(xD.l.allowMultipleSelections.of(!0)), !1 !== DD.indentOnInput && kD.push((0, uD.Z)()), !1 !== DD.syntaxHighlighting && kD.push((0, uD.ob)(uD.r, {
          fallback: !0
        })), !1 !== DD.bracketMatching && kD.push((0, uD.n)()), !1 !== DD.closeBrackets && kD.push((0, gJ.h)()), !1 !== DD.autocompletion && kD.push((0, gJ.b)()), !1 !== DD.rectangularSelection && kD.push((0, dD.V)()), !1 !== JD && kD.push((0, dD.r)()), !1 !== DD.highlightActiveLine && kD.push((0, dD.G)()), !1 !== DD.highlightSelectionMatches && kD.push((0, oJ.e)()), DD.tabSize && "number" === typeof DD.tabSize && kD.push(uD.db.of(" ".repeat(DD.tabSize))), kD.concat([dD.N.of(FD.flat())]).filter(Boolean)
      },
      lJ = FD(55474);
    const OJ = "#e5c07b",
      QJ = "#e06c75",
      XJ = "#56b6c2",
      wJ = "#ffffff",
      WJ = "#abb2bf",
      AJ = "#7d8799",
      DF = "#61afef",
      JF = "#98c379",
      FF = "#d19a66",
      kF = "#c678dd",
      sF = "#21252b",
      UF = "#2c313a",
      xF = "#282c34",
      dF = "#353a42",
      uF = "#3E4451",
      pF = "#528bff",
      zF = dD.h.theme({
        "&": {
          color: WJ,
          backgroundColor: xF
        },
        ".cm-content": {
          caretColor: pF
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: pF
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: uF
        },
        ".cm-panels": {
          backgroundColor: sF,
          color: WJ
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
          backgroundColor: xF,
          color: AJ,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: UF
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#ddd"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: dF
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: dF,
          borderBottomColor: dF
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: UF,
            color: WJ
          }
        }
      }, {
        dark: !0
      }),
      jF = uD.b.define([{
        tag: lJ.g.keyword,
        color: kF
      }, {
        tag: [lJ.g.name, lJ.g.deleted, lJ.g.character, lJ.g.propertyName, lJ.g.macroName],
        color: QJ
      }, {
        tag: [lJ.g.function(lJ.g.variableName), lJ.g.labelName],
        color: DF
      }, {
        tag: [lJ.g.color, lJ.g.constant(lJ.g.name), lJ.g.standard(lJ.g.name)],
        color: FF
      }, {
        tag: [lJ.g.definition(lJ.g.name), lJ.g.separator],
        color: WJ
      }, {
        tag: [lJ.g.typeName, lJ.g.className, lJ.g.number, lJ.g.changed, lJ.g.annotation, lJ.g.modifier, lJ.g.self, lJ.g.namespace],
        color: OJ
      }, {
        tag: [lJ.g.operator, lJ.g.operatorKeyword, lJ.g.url, lJ.g.escape, lJ.g.regexp, lJ.g.link, lJ.g.special(lJ.g.string)],
        color: XJ
      }, {
        tag: [lJ.g.meta, lJ.g.comment],
        color: AJ
      }, {
        tag: lJ.g.strong,
        fontWeight: "bold"
      }, {
        tag: lJ.g.emphasis,
        fontStyle: "italic"
      }, {
        tag: lJ.g.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: lJ.g.link,
        color: AJ,
        textDecoration: "underline"
      }, {
        tag: lJ.g.heading,
        fontWeight: "bold",
        color: QJ
      }, {
        tag: [lJ.g.atom, lJ.g.bool, lJ.g.special(lJ.g.variableName)],
        color: FF
      }, {
        tag: [lJ.g.processingInstruction, lJ.g.string, lJ.g.inserted],
        color: JF
      }, {
        tag: lJ.g.invalid,
        color: wJ
      }]),
      tF = [zF, (0, uD.ob)(jF)];
    var eF = dD.h.theme({
      "&": {
        backgroundColor: "#fff"
      }
    }, {
      dark: !1
    });
    class yF {
      constructor(DD, JD) {
        this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = JD, this.timeoutMS = JD, this.callbacks.push(DD)
      }
      Yj() {
        if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
          this.isTimeExhausted = !0;
          var DD = this.callbacks.slice();
          this.callbacks.length = 0, DD.forEach((DD => {
            try {
              DD()
            } catch (JD) {
              console.error("TimeoutLatch callback error:", JD)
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
    class hF {
      constructor() {
        this.interval = null, this.latches = new Set
      }
      add(DD) {
        this.latches.add(DD), this.start()
      }
      remove(DD) {
        this.latches.delete(DD), 0 === this.latches.size && this.stop()
      }
      start() {
        null === this.interval && (this.interval = setInterval((() => {
          this.latches.forEach((DD => {
            DD.Yj(), DD.isDone && this.remove(DD)
          }))
        }), 1))
      }
      stop() {
        null !== this.interval && (clearInterval(this.interval), this.interval = null)
      }
    }
    var rF = null,
      GF = xD.d.define(),
      BF = [];

    function LF(DD) {
      var {
        value: JD,
        selection: FD,
        onChange: kD,
        onStatistics: sD,
        onCreateEditor: uD,
        onUpdate: pD,
        extensions: zD = BF,
        autoFocus: jD,
        theme: tD = "light",
        height: eD = null,
        minHeight: yD = null,
        maxHeight: hD = null,
        width: rD = null,
        minWidth: GD = null,
        maxWidth: BD = null,
        placeholder: LD = "",
        editable: SD = !0,
        readOnly: fD = !1,
        indentWithTab: nD = !0,
        basicSetup: qD = !0,
        root: ID,
        initialState: cD
      } = DD, [CD, ZD] = (0, UD.useState)(), [VD, bD] = (0, UD.useState)(), [TD, iD] = (0, UD.useState)(), mD = (0, UD.useState)((() => ({
        current: null
      })))[0], KD = (0, UD.useState)((() => ({
        current: null
      })))[0], ED = dD.h.theme({
        "&": {
          height: eD,
          minHeight: yD,
          maxHeight: hD,
          width: rD,
          minWidth: GD,
          maxWidth: BD
        },
        "& .cm-scroller": {
          height: "100% !important"
        }
      }), YD = dD.h.updateListener.of((DD => {
        if (DD.docChanged && "function" === typeof kD && !DD.transactions.some((DD => DD.annotation(GF)))) {
          mD.current ? mD.current.reset() : (mD.current = new yF((() => {
            if (KD.current) {
              var DD = KD.current;
              KD.current = null, DD()
            }
            mD.current = null
          }), 200), ("undefined" === typeof window ? new hF : (rF || (rF = new hF), rF)).add(mD.current));
          var JD = DD.state.doc.toString();
          kD(JD, DD)
        }
        sD && sD((DD => ({
          line: DD.state.doc.lineAt(DD.state.selection.main.from),
          lineCount: DD.state.doc.lines,
          lineBreak: DD.state.lineBreak,
          length: DD.state.doc.length,
          readOnly: DD.state.readOnly,
          tabSize: DD.state.tabSize,
          selection: DD.state.selection,
          selectionAsSingle: DD.state.selection.asSingle().main,
          xt: DD.state.selection.xt,
          selectionCode: DD.state.sliceDoc(DD.state.selection.main.from, DD.state.selection.main.to),
          selections: DD.state.selection.xt.map((JD => DD.state.sliceDoc(JD.from, JD.to))),
          selectedText: DD.state.selection.xt.some((DD => !DD.empty))
        }))(DD))
      })), MD = function(DD) {
        void 0 === DD && (DD = {});
        var {
          indentWithTab: JD = !0,
          editable: FD = !0,
          readOnly: kD = !1,
          theme: sD = "light",
          placeholder: UD = "",
          basicSetup: uD = !0
        } = DD, pD = [];
        switch (JD && pD.unshift(dD.N.of([HJ])), uD && ("boolean" === typeof uD ? pD.unshift(PJ()) : pD.unshift(PJ(uD))), UD && pD.unshift((0, dD.S)(UD)), sD) {
          case "light":
            pD.push(eF);
            break;
          case "dark":
            pD.push(tF);
            break;
          case "none":
            break;
          default:
            pD.push(sD)
        }
        return !1 === FD && pD.push(dD.h.editable.of(!1)), kD && pD.push(xD.l.readOnly.of(!0)), [...pD]
      }({
        theme: tD,
        editable: SD,
        readOnly: fD,
        placeholder: LD,
        indentWithTab: nD,
        basicSetup: qD
      }), ND = [YD, ED, ...MD];
      return pD && "function" === typeof pD && ND.push(dD.h.updateListener.of(pD)), ND = ND.concat(zD), (0, UD.useLayoutEffect)((() => {
        if (CD && !TD) {
          var DD = {
              doc: JD,
              selection: FD,
              extensions: ND
            },
            kD = cD ? xD.l.fromJSON(cD.json, DD, cD.fields) : xD.l.create(DD);
          if (iD(kD), !VD) {
            var sD = new dD.h({
              state: kD,
              parent: CD,
              root: ID
            });
            bD(sD), uD && uD(sD, kD)
          }
        }
        return () => {
          VD && (iD(void 0), bD(void 0))
        }
      }), [CD, TD]), (0, UD.useEffect)((() => {
        DD.container && ZD(DD.container)
      }), [DD.container]), (0, UD.useEffect)((() => () => {
        VD && (VD.destroy(), bD(void 0)), mD.current && (mD.current.cancel(), mD.current = null)
      }), [VD]), (0, UD.useEffect)((() => {
        jD && VD && VD.focus()
      }), [jD, VD]), (0, UD.useEffect)((() => {
        VD && VD.dispatch({
          effects: xD.C.reconfigure.of(ND)
        })
      }), [tD, zD, eD, yD, hD, rD, GD, BD, LD, SD, fD, nD, qD, kD, pD]), (0, UD.useEffect)((() => {
        if (void 0 !== JD) {
          var DD = VD ? VD.state.doc.toString() : "";
          if (VD && JD !== DD) {
            var FD = () => {
              VD && JD !== VD.state.doc.toString() && VD.dispatch({
                changes: {
                  from: 0,
                  to: VD.state.doc.toString().length,
                  insert: JD || ""
                },
                annotations: [GF.of(!0)]
              })
            };
            mD.current && !mD.current.isDone ? KD.current = FD : FD()
          }
        }
      }), [JD, VD]), {
        state: TD,
        setState: iD,
        view: VD,
        setView: bD,
        container: CD,
        setContainer: ZD
      }
    }
    var SF = FD(1349),
      fF = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly", "root", "initialState"],
      nF = (0, UD.forwardRef)(((DD, JD) => {
        var {
          className: FD,
          value: xD = "",
          selection: dD,
          extensions: uD = [],
          onChange: pD,
          onStatistics: zD,
          onCreateEditor: jD,
          onUpdate: tD,
          autoFocus: eD,
          theme: yD = "light",
          height: hD,
          minHeight: rD,
          maxHeight: GD,
          width: BD,
          minWidth: LD,
          maxWidth: SD,
          basicSetup: fD,
          placeholder: nD,
          indentWithTab: qD,
          editable: ID,
          readOnly: cD,
          root: CD,
          initialState: ZD
        } = DD, VD = (0, sD.c)(DD, fF), bD = (0, UD.useRef)(null), {
          state: TD,
          view: iD,
          container: mD,
          setContainer: KD
        } = LF({
          root: CD,
          value: xD,
          autoFocus: eD,
          theme: yD,
          height: hD,
          minHeight: rD,
          maxHeight: GD,
          width: BD,
          minWidth: LD,
          maxWidth: SD,
          basicSetup: fD,
          placeholder: nD,
          indentWithTab: qD,
          editable: ID,
          readOnly: cD,
          selection: dD,
          onChange: pD,
          onStatistics: zD,
          onCreateEditor: jD,
          onUpdate: tD,
          extensions: uD,
          initialState: ZD
        });
        (0, UD.useImperativeHandle)(JD, (() => ({
          editor: bD.current,
          state: TD,
          view: iD
        })), [bD, mD, TD, iD]);
        var ED = (0, UD.useCallback)((DD => {
          bD.current = DD, KD(DD)
        }), [KD]);
        if ("string" !== typeof xD) throw new Error("value must be typeof string but got " + typeof xD);
        var YD = "string" === typeof yD ? "cm-theme-" + yD : "cm-theme";
        return (0, SF.jsx)("div", (0, kD.c)({
          ref: ED,
          className: YD + (FD ? " " + FD : "")
        }, VD))
      }));
    nF.displayName = "CodeMirror";
    const qF = nF
  },
  55450: (DD, JD, FD) => {
    function kD() {
      var DD = arguments[0];
      "string" == typeof DD && (DD = document.createElement(DD));
      var JD = 1,
        FD = arguments[1];
      if (FD && "object" == typeof FD && null == FD.nodeType && !Array.isArray(FD)) {
        for (var kD in FD)
          if (Object.prototype.hasOwnProperty.call(FD, kD)) {
            var UD = FD[kD];
            "string" == typeof UD ? DD.setAttribute(kD, UD) : null != UD && (DD[kD] = UD)
          } JD++
      }
      for (; JD < arguments.length; JD++) sD(DD, arguments[JD]);
      return DD
    }

    function sD(DD, JD) {
      if ("string" == typeof JD) DD.appendChild(document.createTextNode(JD));
      else if (null == JD);
      else if (null != JD.nodeType) DD.appendChild(JD);
      else {
        if (!Array.isArray(JD)) throw new RangeError("Unsupported child node: " + JD);
        for (var FD = 0; FD < JD.length; FD++) sD(DD, JD[FD])
      }
    }
    FD.d(JD, {
      e: () => kD
    })
  },
  55445: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => xD
    });
    const kD = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
      sD = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
      UD = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
    class xD {
      constructor(DD, JD) {
        this.rules = [];
        let {
          finish: FD
        } = JD || {};

        function kD(DD) {
          return /^@/.test(DD) ? [DD] : DD.split(/,\s*/)
        }

        function sD(DD, JD, UD, xD) {
          let dD = [],
            uD = /^@(\w+)\b/.exec(DD[0]),
            pD = uD && "keyframes" == uD[1];
          if (uD && null == JD) return UD.push(DD[0] + ";");
          for (let FD in JD) {
            let xD = JD[FD];
            if (/&/.test(FD)) sD(FD.split(/,\s*/).map((JD => DD.map((DD => JD.replace(/&/, DD))))).reduce(((DD, JD) => DD.concat(JD))), xD, UD);
            else if (xD && "object" == typeof xD) {
              if (!uD) throw new RangeError("The value of a property (" + FD + ") should be a primitive value.");
              sD(kD(FD), xD, dD, pD)
            } else null != xD && dD.push(FD.replace(/_.*/, "").replace(/[A-Z]/g, (DD => "-" + DD.toLowerCase())) + ": " + xD + ";")
          }(dD.length || pD) && UD.push((!FD || uD || xD ? DD : DD.map(FD)).join(", ") + " {" + dD.join(" ") + "}")
        }
        for (let UD in DD) sD(kD(UD), DD[UD], this.rules)
      }
      getRules() {
        return this.rules.join("\n")
      }
      static newName() {
        let DD = UD[kD] || 1;
        return UD[kD] = DD + 1, "\u037c" + DD.toString(36)
      }
      static mount(DD, JD, FD) {
        let kD = DD[sD],
          UD = FD && FD.nonce;
        kD ? UD && kD.setNonce(UD) : kD = new uD(DD, UD), kD.mount(Array.isArray(JD) ? JD : [JD], DD)
      }
    }
    let dD = new Map;
    class uD {
      constructor(DD, JD) {
        let FD = DD.ownerDocument || DD,
          kD = FD.defaultView;
        if (!DD.head && DD.adoptedStyleSheets && kD.CSSStyleSheet) {
          let JD = dD.get(FD);
          if (JD) return DD[sD] = JD;
          this.sheet = new kD.CSSStyleSheet, dD.set(FD, this)
        } else this.styleTag = FD.createElement("style"), JD && this.styleTag.setAttribute("nonce", JD);
        this.modules = [], DD[sD] = this
      }
      mount(DD, JD) {
        let FD = this.sheet,
          kD = 0,
          sD = 0;
        for (let UD = 0; UD < DD.length; UD++) {
          let JD = DD[UD],
            xD = this.modules.indexOf(JD);
          if (xD < sD && xD > -1 && (this.modules.splice(xD, 1), sD--, xD = -1), -1 == xD) {
            if (this.modules.splice(sD++, 0, JD), FD)
              for (let DD = 0; DD < JD.rules.length; DD++) FD.insertRule(JD.rules[DD], kD++)
          } else {
            for (; sD < xD;) kD += this.modules[sD++].rules.length;
            kD += JD.rules.length, sD++
          }
        }
        if (FD) JD.adoptedStyleSheets.indexOf(this.sheet) < 0 && (JD.adoptedStyleSheets = [this.sheet, ...JD.adoptedStyleSheets]);
        else {
          let DD = "";
          for (let JD = 0; JD < this.modules.length; JD++) DD += this.modules[JD].getRules() + "\n";
          this.styleTag.textContent = DD;
          let FD = JD.head || JD;
          this.styleTag.parentNode != FD && FD.insertBefore(this.styleTag, FD.firstChild)
        }
      }
      setNonce(DD) {
        this.styleTag && this.styleTag.getAttribute("nonce") != DD && this.styleTag.setAttribute("nonce", DD)
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);